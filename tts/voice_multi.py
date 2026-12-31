# Voices several scripts per request (free quota counts requests). tts/batch/pN.txt -> tts/out/pN.wav + pN.json; finished parts are skipped.
import os,json,base64,wave,time,glob,hashlib,urllib.request,urllib.error
SPEC=("Say the following in a neutral American English documentary voice, fast and punchy short-form pace, playful commanding tone, "
      "short pauses after each sentence. Read only the sentences after the colon, nothing else: ")
ok=0
def vc(v): return {"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":v}}}
def SC(vs): return vc(vs[0]) if len(vs)==1 else {"multiSpeakerVoiceConfig":{"speakerVoiceConfigs":[dict(speaker="Speaker%d"%(i+1),**vc(v)) for i,v in enumerate(vs)]}}
for p in sorted(glob.glob("tts/multi/*.json")):
    n=os.path.basename(p)[:-5];J=json.load(open(p));text=J["prompt"];h=hashlib.md5(text.encode()).hexdigest()
    if os.path.exists(f"tts/out/{n}.md5") and open(f"tts/out/{n}.md5").read()==h: ok+=1;continue
    r=None
    for m in ("gemini-3.8-flash-tts","gemini-2.5-flash-preview-tts","gemini-2.5-pro-preview-tts"):
        for kn in ("GEMINI_API_KEY","GEMINI_API_KEY_2","GEMINI_API_KEY_3"):
            k=os.environ.get(kn)
            if not k: continue
            for a in range(3):
                body={"contents":[{"parts":[{"text":text}]}],
                      "generationConfig":{"responseModalities":["AUDIO"],"speechConfig":SC(J["voices"])}}
                try:
                    j=json.load(urllib.request.urlopen(urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent",data=json.dumps(body).encode(),headers={"x-goog-api-key":k,"Content-Type":"application/json"}),timeout=900))
                    r=base64.b64decode(j["candidates"][0]["content"]["parts"][0]["inlineData"]["data"]);print("used",n,m,kn);break
                except urllib.error.HTTPError as e:
                    print(n,m,kn,e.code,e.read()[:160])
                    if e.code!=400: break
                    time.sleep(4)
                except Exception as e: print(n,m,kn,repr(e)[:160]);break
            if r: break
        if r: break
    if not r: continue
    with wave.open(f"tts/out/{n}.wav","wb") as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(24000);w.writeframes(r)
    from faster_whisper import WhisperModel
    seg,_=WhisperModel("small",compute_type="int8").transcribe(f"tts/out/{n}.wav",word_timestamps=True)
    json.dump([{"w":w.word.strip(),"s":round(w.start,2),"e":round(w.end,2)} for s in seg for w in s.words],open(f"tts/out/{n}.json","w"))
    open(f"tts/out/{n}.md5","w").write(h);ok+=1;print("OK",n,len(r)/48000,"s")
if not ok: raise SystemExit("quota/error")
