# G2b voice-consistency check: Gemini (API, audio input) scores every trimmed chunk's accent/pronunciation/pace vs chunk 1.
# Writes tts/out/voice_check_<lang>.json. Does not use the TTS model; uses the text model with audio parts.
import os, json, glob, base64, time, urllib.request, urllib.error
KEYS = [os.environ[n] for n in ("GEMINI_API_KEY_2", "GEMINI_API_KEY") if os.environ.get(n)]
MODEL = os.environ.get("CHECK_MODEL", "models/gemini-3.8-flash")
def call(parts, key):
    body = {"contents": [{"parts": parts}], "generationConfig": {"responseMimeType": "application/json", "temperature": 0}}
    r = json.load(urllib.request.urlopen(urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/{MODEL}:generateContent",
        data=json.dumps(body).encode(), headers={"x-goog-api-key": key, "Content-Type": "application/json"}), timeout=600))
    return json.loads(r["candidates"][0]["content"]["parts"][0]["text"])
for lang in os.environ.get("LANGS", "en hi").split():
    fs = sorted(glob.glob(f"tts/out/{lang}/trim/part*.mp3")) or sorted(glob.glob(f"tts/out/{lang}/trim/part*.wav")); res = []
    ref = fs[0]
    def aud(f): return {"inlineData": {"mimeType": "audio/mpeg" if f.endswith("mp3") else "audio/wav", "data": base64.b64encode(open(f, "rb").read()).decode()}}
    for i, f in enumerate(fs):
        if i == 0: res.append(dict(part=0, accent=10, pace=10, pronunciation=10, flagged=[], note="reference")); continue
        q = ("You are an audio QC engineer. Audio A is the reference narrator (chunk 1). Audio B is a later chunk of the same narration, language: "
             + ("Indian English" if lang == "en" else "Hindi") + ". Score B against A from 1 to 10 for: accent consistency, pronunciation consistency (numbers, places, English words), "
             "pace consistency, and voice/timbre identity. List any timestamp (mm:ss) in B where the accent or voice clearly changes. "
             'Reply JSON only: {"accent":n,"pronunciation":n,"pace":n,"voice":n,"flagged":["mm:ss reason"],"note":"..."}')
        prev = {r.get("part"): r for r in (json.load(open(f"tts/out/voice_check_{lang}.json")) if os.path.exists(f"tts/out/voice_check_{lang}.json") else []) if "error" not in r}
        if i in prev and os.environ.get("RESCORE") != "1": res.append(prev[i]); print(lang, 'kept', i, flush=True); continue
        done = False
        for attempt in range(8):
            for key in KEYS:
                try: j = call([{"text": q}, {"text": "Audio A:"}, aud(ref), {"text": "Audio B:"}, aud(f)], key); j["part"] = i; done = True; break
                except Exception as e: j = dict(part=i, error=repr(e)[:200])
            if done: break
            time.sleep(25)
        res.append(j)
        print(lang, res[-1], flush=True)
    json.dump(res, open(f"tts/out/voice_check_{lang}.json", "w"), indent=1, ensure_ascii=False)
