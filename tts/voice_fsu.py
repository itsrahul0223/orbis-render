import os, json, base64, wave, time, urllib.request, urllib.error
KEY=os.environ["GEMINI_API_KEY"]; H={"x-goog-api-key":KEY,"Content-Type":"application/json"}
MODEL=os.environ.get("TTS_MODEL","models/gemini-3.8-flash-tts"); VOICE="Puck"
SPEC=("Say the following in a neutral American English documentary voice, fast and punchy short-form pace, playful commanding tone, "
      "short pauses after each sentence. Read only the sentences after the colon, nothing else: ")
text=open("tts/script_en.txt").read().strip()
body={"contents":[{"parts":[{"text":SPEC+text}]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":VOICE}}}}}
os.makedirs("tts/out",exist_ok=True)
r=None
for m in (MODEL,"models/gemini-2.5-flash-preview-tts","models/gemini-2.5-pro-preview-tts"):
    for n in ("GEMINI_API_KEY","GEMINI_API_KEY_2","GEMINI_API_KEY_3"):
        k=os.environ.get(n)
        if not k: continue
        for a in range(4):
          try:
            if a: body["contents"][0]["parts"][0]["text"]="Read this aloud in a fast, playful, commanding voice:\n\n"+text
            r=json.load(urllib.request.urlopen(urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/{m}:generateContent",data=json.dumps(body).encode(),headers={"x-goog-api-key":k,"Content-Type":"application/json"}),timeout=600));print("used",m,n);break
          except urllib.error.HTTPError as e:
            print(m,n,e.code,e.read()[:200])
            if e.code!=400: break
            time.sleep(4)
        if r: break
    if r: break
if not r: raise SystemExit("quota/error")
pcm=base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
with wave.open("tts/out/voice.wav","wb") as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(24000);w.writeframes(pcm)
print("OK",len(pcm)/48000,"s")
