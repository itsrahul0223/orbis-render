# Orbis Report ep05 voice (HOUSE-STANDARD VOICE RULE): ONE locked spec per language, pasted verbatim in every call.
# en = Indian English narrator, hi = Devanagari Hindi (same narrator character), both Gemini TTS, free tier.
# Keys: GEMINI_API_KEY first, then _2, then _3. When a key is rejected (quota) the next key takes over the SAME chunk.
# Finished parts (tts/out/<lang>/partNN.wav) are kept and skipped on re-run, so a later re-run only fills the gaps.
import os, json, base64, wave, time, urllib.request, urllib.error
KEYS = [os.environ[n] for n in ("GEMINI_API_KEY", "GEMINI_API_KEY_2", "GEMINI_API_KEY_3") if os.environ.get(n)]
MODELS = os.environ.get("TTS_MODEL", "models/gemini-3.8-flash-tts models/gemini-2.5-pro-preview-tts models/gemini-2.5-flash-preview-tts").split(); MODEL = MODELS[0]; VOICE = os.environ.get("TTS_VOICE", "Charon")
CH = int(os.environ.get("CHUNK", "1800"))
STYLE = {
 "en": "VOICE SPEC (locked, same for every part): voice Charon. Accent: Indian English, North-Indian educated newsreader accent, consistent throughout. "
       "Pace: measured, about 150 words per minute, a short pause before key numbers. Tone: calm, sharp, curious documentary narrator. "
       "Pronounce every number and place name the same way each time. Continue in exactly the same accent, pace and tone as every other part. "
       "Do not read this spec aloud. Read only the narration text that follows:",
 "hi": "Narrate the following in natural Delhi Hindi, as a calm, sharp, curious documentary narrator with an educated newsreader tone and a measured pace. "
       "Say English words (Tejas, Kaveri, squadron, engine, kilonewton) the way Indians say them:",
}
def chunks(lang):
    paras = [p.strip() for p in open(f"tts/script_{lang}.txt", encoding="utf-8").read().split("\n\n") if p.strip()]
    out, cur = [], ""
    for p in paras:
        if cur and len(cur) + len(p) + 2 > (1500 if lang == "en" else CH): out.append(cur); cur = p
        else: cur = (cur + "\n\n" + p).strip()
    if cur: out.append(cur)
    return out
if __name__ == "__main__":
    assert KEYS, "no Gemini key secret set"; k = 0; left = []
    for lang in os.environ.get("LANGS", "en hi").split():
        k = 0; MODEL = MODELS[0]; cs = chunks(lang); d = f"tts/out/{lang}"; os.makedirs(d, exist_ok=True); mf = f"{d}/model.txt"; MODEL = open(mf).read().strip() if os.path.exists(mf) else MODEL; print(lang, "chunks:", [len(c) for c in cs], flush=True)
        for i, c in enumerate(cs):
            out = f"{d}/part{i:02d}.wav"
            if os.path.exists(out): continue
            body = {"contents": [{"parts": [{"text": STYLE[lang] + "\n\n" + c}]}], "generationConfig": {"responseModalities": ["AUDIO"],
                    "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": VOICE}}}}}
            empty = 0; waits = 0; k = 0
            while True:
                try:
                    r = json.load(urllib.request.urlopen(urllib.request.Request(
                        f"https://generativelanguage.googleapis.com/v1beta/{MODEL}:generateContent", data=json.dumps(body).encode(),
                        headers={"x-goog-api-key": KEYS[k], "Content-Type": "application/json"}), timeout=600))
                    if r["candidates"][0].get("content", {}).get("parts"): break
                    empty += 1; print("EMPTY", r["candidates"][0].get("finishReason"), empty, flush=True)
                    if empty > 3: raise SystemExit(f"STOPPED at {lang} part {i}: empty answers")
                    time.sleep(30); continue
                except urllib.error.HTTPError as e:
                    raw = e.read().decode("utf-8", "replace"); import re as _r
                    q = _r.findall(r'"quotaId":\s*"([^"]+)"', raw); lim = _r.findall(r'"quotaValue":\s*"([^"]+)"', raw); w = _r.findall(r'"retryDelay":\s*"([\d.]+)s"', raw)
                    print("HTTP", e.code, "key", k, "quota", q, "limit", lim, "retry", w, "" if q else raw[:200], flush=True)
                    # a per-minute limit only needs a short wait on the same key; a per-day limit moves to the next key
                    if e.code == 429 and q and not any("PerDay" in x for x in q) and waits < 12: waits += 1; time.sleep(min(90, float(w[0]) + 5 if w else 65)); continue
                    if e.code >= 500 and waits < 12: waits += 1; time.sleep(30); continue
                    if k + 1 < len(KEYS): k += 1; print("switching to key", k, flush=True); continue
                    # One model per language, so the voice does not change inside a video.
                    if i == 0 and MODELS.index(MODEL) + 1 < len(MODELS): MODEL = MODELS[MODELS.index(MODEL) + 1]; k = 0; print("switching to", MODEL, flush=True); continue
                    print(f"STOPPED at {lang} part {i}: all keys out of quota/error. Finished parts are committed; re-run after the daily reset.", flush=True); left.append(lang); break
                except Exception as e:
                    print("ERR", repr(e)[:160], flush=True); time.sleep(20); continue
            if lang in left: break
            open(mf, "w").write(MODEL)
            pcm = base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
            with wave.open(out, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)
            print("OK", lang, i, f"{len(pcm)/48000:.0f}s key{k} {MODEL}", flush=True); time.sleep(25)
    if left: raise SystemExit(f"unfinished: {left}")
