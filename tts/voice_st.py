# Science Today production voice (Rahul, 29 Nov 2026): same model as Money Machine (Gemini 3.8 Flash TTS, free tier),
# different voice (Charon). Two tracks from one run:
#   en = Indian English narrator  (tts/script_en.txt)
#   hi = Devanagari Hinglish       (tts/script_hi.txt)
# Writes tts/out/<lang>/partNN.wav. Finished parts are kept and skipped on re-run (quota-safe).
import os, json, base64, wave, time, urllib.request, urllib.error
KEY = os.environ.get("GEMINI_API_KEY", ""); H = {"x-goog-api-key": KEY, "Content-Type": "application/json"}
MODEL = os.environ.get("TTS_MODEL", "models/gemini-3.8-flash-tts"); VOICE = os.environ.get("TTS_VOICE", "Charon")
CH = int(os.environ.get("CHUNK", "1800"))  # bigger chunks = fewer requests (free tier: 10/day)
STYLE = {  # LOCKED voice spec (HOUSE-STANDARD VOICE RULE): pasted verbatim into every call, never paraphrased
 "en": "VOICE SPEC (locked, same for every part): voice Charon. Accent: Indian English, North-Indian educated newsreader accent, consistent throughout. "
       "Pace: measured, about 150 words per minute. Tone: calm, curious, confident documentary narrator. Let numbers land with a tiny pause. "
       "Continue in exactly the same accent, pace and tone as every other part. Do not read this spec aloud. Read only the narration text that follows:",
 "hi": "VOICE SPEC (locked, same for every part): voice Charon. Natural spoken Hindi as in Delhi, with English science words pronounced exactly the way Indians say them, "
       "same narrator character as the English track, educated newsreader tone, consistent throughout. Pace: measured. Tone: calm, curious, confident documentary narrator. "
       "Continue in exactly the same accent, pace and tone as every other part. Do not read this spec aloud. Read only the narration text that follows:",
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
            r = None; dead = globals().setdefault("DEAD", set())
            keys = [k for k in (os.environ.get("K1"), os.environ.get("K2"), os.environ.get("K3")) if k]
            for attempt in range(14):  # rotate keys and models; a per-minute 429 clears after a wait, a per-day one is skipped
                for m in os.environ.get("TTS_MODELS", MODEL).split():
                    for n, k in enumerate(keys):
                        if (m, n) in dead: continue
                        try:
                            r = json.load(urllib.request.urlopen(urllib.request.Request(
                                f"https://generativelanguage.googleapis.com/v1beta/{m}:generateContent",
                                data=json.dumps(body).encode(), headers={"x-goog-api-key": k, "Content-Type": "application/json"}), timeout=600))
                            r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"]; print("model", m, "key", n + 1, flush=True); break
                        except urllib.error.HTTPError as e:
                            t = e.read().decode("utf8", "ignore"); day = "PerDay" in t; r = None
                            print(lang, i, m, "key", n + 1, e.code, "PerDay" if day else "PerMinute", flush=True)
                            if day: dead.add((m, n))
                        except Exception as e: r = None; print(lang, i, m, type(e).__name__, flush=True)
                    if r: break
                if r: break
                if len(dead) >= len(keys) * len(os.environ.get("TTS_MODELS", MODEL).split()): break
                time.sleep(45)
            if not r: raise SystemExit(f"STOPPED at {lang} chunk {i}: quota/error. Finished parts are committed; re-run after the reset.")
            pcm = base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
            with wave.open(out, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)
            print("OK", lang, i, f"{len(pcm)/48000:.0f}s"); time.sleep(25)  # 3 requests/minute
