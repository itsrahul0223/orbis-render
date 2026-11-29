import os, sys, json, base64, wave, urllib.request, subprocess
text = open("tts/text.txt").read().strip()
os.makedirs("tts/out", exist_ok=True)
# --- Kokoro (no key) ---
from kokoro import KPipeline
import soundfile as sf, numpy as np
pipe = KPipeline(lang_code="a")
for v in ["am_michael", "am_fenrir", "am_puck", "af_heart"]:
    parts = [a for _, _, a in pipe(text, voice=v, speed=1.0)]
    sf.write(f"tts/out/kokoro_{v}.wav", np.concatenate(parts), 24000)
    print("OK kokoro", v)
# --- Gemini (only if the user stored the GEMINI_API_KEY secret) ---
key = os.environ.get("GEMINI_API_KEY")
if not key:
    print("SKIP gemini: no secret"); sys.exit(0)
H = {"x-goog-api-key": key, "Content-Type": "application/json"}
req = urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", headers=H)
names = [m["name"] for m in json.load(urllib.request.urlopen(req))["models"] if "tts" in m["name"]]
print("TTS models:", names)
model = sorted([n for n in names if "flash" in n and "lite" not in n] or names)[-1]
style = "Read as a calm, sharp American documentary narrator. Measured pace, slight skepticism, clear emphasis on numbers: "
for v in ["Charon", "Orus", "Iapetus"]:
    body = {"contents": [{"parts": [{"text": style + text}]}],
            "generationConfig": {"responseModalities": ["AUDIO"],
              "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": v}}}}}
    try:
        r = json.load(urllib.request.urlopen(urllib.request.Request(
            f"https://generativelanguage.googleapis.com/v1beta/{model}:generateContent",
            data=json.dumps(body).encode(), headers=H), timeout=300))
        pcm = base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
        with wave.open(f"tts/out/gemini_{v}.wav", "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)
        print("OK gemini", v, model)
    except Exception as e:
        print("FAIL gemini", v, type(e).__name__, str(e)[:200])
