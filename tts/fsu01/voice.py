import os,json,base64,wave,time,urllib.request,urllib.error
KEYS=[os.environ[n] for n in ("GEMINI_API_KEY_2","GEMINI_API_KEY","GEMINI_API_KEY_3") if os.environ.get(n)]
MODEL="models/gemini-3.8-flash-tts"; VOICE=os.environ.get("TTS_VOICE","Puck")
SPEC=("VOICE SPEC: voice "+VOICE+". Accent: neutral American English. Pace: lively, about 160 words per minute, playful comic timing, short pause before the rating. "
 "Tone: upbeat funny explainer for social video. Do not read this spec aloud. Read only the narration text that follows:")
txt=open("tts/fsu01/script_en.txt").read().strip()
body={"contents":[{"parts":[{"text":SPEC+"\n\n"+txt}]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":VOICE}}}}}
k=0
while True:
    try:
        r=json.load(urllib.request.urlopen(urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/"+MODEL+":generateContent",data=json.dumps(body).encode(),headers={"x-goog-api-key":KEYS[k],"Content-Type":"application/json"}),timeout=600));break
    except urllib.error.HTTPError as e:
        print("HTTP",e.code,e.read()[:120],"key",k)
        if k+1<len(KEYS): k+=1; continue
        raise SystemExit("all keys out")
pcm=base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
os.makedirs("tts/fsu01/out",exist_ok=True)
with wave.open("tts/fsu01/out/voice.wav","wb") as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(24000);w.writeframes(pcm)
print("OK",len(pcm)/48000,"s key",k)
from faster_whisper import WhisperModel
m=WhisperModel("small.en",compute_type="int8"); segs,_=m.transcribe("tts/fsu01/out/voice.wav",word_timestamps=True)
W=[{"w":w.word.strip(),"s":round(w.start,2),"e":round(w.end,2)} for s in segs for w in s.words]
json.dump(W,open("tts/fsu01/out/words.json","w")); print(" ".join(x["w"] for x in W)); print(W[-1])
