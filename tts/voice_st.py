# Science Today production voice (Rahul, 29 Nov 2026): same model as Money Machine (Gemini 3.8 Flash TTS, free tier),
# different voice (Charon). Two tracks from one run:
#   en = Indian English narrator  (tts/script_en.txt)
#   hi = Devanagari Hinglish       (tts/script_hi.txt)
# Writes tts/out/<lang>/partNN.wav. Finished parts are kept and skipped on re-run (quota-safe).
import os, json, base64, wave, time, urllib.request, urllib.error
KEY = os.environ.get("GEMINI_API_KEY", ""); H = {"x-goog-api-key": KEY, "Content-Type": "application/json"}
MODEL = os.environ.get("TTS_MODEL", "models/gemini-3.8-flash-tts"); VOICE = os.environ.get("TTS_VOICE", "Charon")
CH = int(os.environ.get("CHUNK", "3600"))  # bigger chunks = fewer requests (free tier: 10/day)
STYLE = {
 "en": "Read in a clear, warm Indian English accent, like a premium Indian science documentary narrator. "
       "Curious and confident, measured pace, let numbers land with a tiny pause:",
 "hi": "Read in natural spoken Hindi as in Delhi, saying the English words exactly the way Indians say them, "
       "like a premium Indian science documentary narrator. Curious and confident, measured pace:",
}
def chunks(lang):
    paras = [p.strip() for p in open(f"tts/script_{lang}.txt", encoding="utf-8").read().split("\n\n") if p.strip()]
    out, cur = [], ""
    for p in paras:
        if cur and len(cur) + len(p) > CH: out.append(cur); cur = p
        else: cur = (cur + "\n\n" + p).strip()
    if cur: out.append(cur)
    return out
if __name__ == "__main__":
    for lang in os.environ.get("LANGS", "en hi").split():
        cs = chunks(lang); d = f"tts/out/{lang}"; os.makedirs(d, exist_ok=True); print(lang, "chunks:", len(cs))
        for i, c in enumerate(cs):
            out = f"{d}/part{i:02d}.wav"
            if os.path.exists(out): continue
            body = {"contents": [{"parts": [{"text": STYLE[lang] + "\n\n" + c}]}], "generationConfig": {"responseModalities": ["AUDIO"],
                    "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": VOICE}}}}}
            for attempt in range(2):  # at most one retry: every started request counts against the daily quota
                try:
                    r = json.load(urllib.request.urlopen(urllib.request.Request(
                        f"https://generativelanguage.googleapis.com/v1beta/{MODEL}:generateContent",
                        data=json.dumps(body).encode(), headers=H), timeout=600)); break
                except urllib.error.HTTPError as e:
                    print("retry", lang, i, e.code, e.read()[:200]); time.sleep(60)
            else:
                raise SystemExit(f"STOPPED at {lang} chunk {i}: quota/error. Finished parts are committed; re-run after the reset.")
            pcm = base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
            with wave.open(out, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)
            print("OK", lang, i, f"{len(pcm)/48000:.0f}s"); time.sleep(25)  # 3 requests/minute
