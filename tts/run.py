# Science Today voice bake-off (29 Nov 2026). Free sources only.
# English track: Indian English narrator. Hindi track: Devanagari Hinglish (Hindi + everyday English words).
# Gemini Flash TTS (free tier, 4 requests total) + Kokoro-82M (no key, runs on the CI CPU).
import os, sys, json, base64, wave, time, urllib.request
import soundfile as sf, numpy as np

EN = ("Every ninety minutes, the Hubble Space Telescope flies through a hole in Earth's invisible shield. "
      "Over the South Atlantic, our planet's magnetic field is so weak that radiation from space dips to within "
      "a few hundred kilometres of the ground. And since 2014, that weak spot has grown by an area nearly half "
      "the size of continental Europe. So what is happening deep inside our planet?")
HI = ("हर नब्बे मिनट में, Hubble Space Telescope धरती की invisible ढाल में बने एक छेद से होकर गुज़रता है। "
      "South Atlantic के ऊपर हमारी planet का magnetic field इतना कमज़ोर है कि space से आने वाली radiation "
      "ज़मीन से बस कुछ सौ किलोमीटर ऊपर तक आ जाती है। और 2014 से अब तक, ये weak spot लगभग आधे Europe "
      "जितना बड़ा हो चुका है। तो आख़िर हमारी धरती के अंदर चल क्या रहा है?")
os.makedirs("tts/out", exist_ok=True)
open("tts/out/samples.json", "w").write(json.dumps({"en": EN, "hi": HI}, ensure_ascii=False, indent=1))

# --- Kokoro (no key) ---
from kokoro import KPipeline
def kok(lang, text, voices, tag):
    pipe = KPipeline(lang_code=lang)
    for v in voices:
        try:
            parts = [a for _, _, a in pipe(text, voice=v, speed=1.0)]
            sf.write(f"tts/out/{tag}_kokoro_{v}.wav", np.concatenate(parts), 24000); print("OK kokoro", tag, v)
        except Exception as e:
            print("FAIL kokoro", tag, v, type(e).__name__, str(e)[:200])
kok("h", HI, ["hm_omega", "hm_psi", "hf_alpha", "hf_beta"], "hi")
kok("b", EN, ["bm_george", "bm_fable"], "en")  # Kokoro has no Indian-English voice; British as the closest free option

# --- Gemini Flash TTS (free tier: 3/min, 10/day) ---
key = os.environ.get("GEMINI_API_KEY")
if not key:
    print("SKIP gemini: no secret"); sys.exit(0)
H = {"x-goog-api-key": key, "Content-Type": "application/json"}
model = os.environ.get("TTS_MODEL", "models/gemini-3.8-flash-tts")
STY = {
 "en": "Read in a clear, warm Indian English accent, like a premium Indian science documentary narrator. "
       "Curious, confident, measured pace; let numbers land with a tiny pause: ",
 "hi": "Read in natural conversational Hindi as spoken in Delhi, mixing the English words exactly as Indians say them "
       "(Hinglish), like a premium Indian science documentary narrator. Curious, confident, measured pace: ",
}
for v in ["Charon", "Fenrir"]:
    for lang, text in (("en", EN), ("hi", HI)):
        body = {"contents": [{"parts": [{"text": STY[lang] + text}]}],
                "generationConfig": {"responseModalities": ["AUDIO"],
                  "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": v}}}}}
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(
                f"https://generativelanguage.googleapis.com/v1beta/{model}:generateContent",
                data=json.dumps(body).encode(), headers=H), timeout=300))
            pcm = base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
            with wave.open(f"tts/out/{lang}_gemini_{v}.wav", "wb") as w:
                w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)
            print("OK gemini", lang, v)
        except Exception as e:
            print("FAIL gemini", lang, v, type(e).__name__, str(e)[:300])
        time.sleep(25)
