# Money Machine production voice: Gemini 3.8 Flash TTS, voice Iapetus (picked 29 Nov 2026).
# Reads tts/script.txt (blank line = paragraph), writes tts/out/voice.mp3 + per-chunk wavs.
import os, json, base64, wave, time, urllib.request, urllib.error
KEY = os.environ["GEMINI_API_KEY"]; H = {"x-goog-api-key": KEY, "Content-Type": "application/json"}
MODEL = os.environ.get("TTS_MODEL", "models/gemini-3.8-flash-tts"); VOICE = os.environ.get("TTS_VOICE", "Iapetus")
STYLE = ("Read as a calm, sharp American documentary narrator for a premium business channel. "
         "Measured pace, slight skepticism, let numbers land with a tiny pause before them: ")
import datetime as _dt
_w = os.environ.get("WAIT_UNTIL_UTC")  # "YYYY-MM-DD HH:MM" UTC; free-tier daily quota resets at midnight Pacific
if _w:
    now = _dt.datetime.utcnow(); t = _dt.datetime.strptime(_w, "%Y-%m-%d %H:%M")  # one-off date, ignored once past
    if t > now: print("waiting for quota reset until", t); time.sleep((t - now).total_seconds())
paras = [p.strip() for p in open("tts/script.txt").read().split("\n\n") if p.strip()]
chunks, cur = [], ""
for p in paras:
    if cur and len(cur) + len(p) > int(os.environ.get('CHUNK', '2400')): chunks.append(cur); cur = p
    else: cur = (cur + "\n\n" + p).strip()
if cur: chunks.append(cur)
os.makedirs("tts/out", exist_ok=True); print("chunks:", len(chunks))
for i, c in enumerate(chunks):
    out = f"tts/out/part{i:02d}.wav"
    if os.path.exists(out): continue
    body = {"contents": [{"parts": [{"text": STYLE + c}]}], "generationConfig": {"responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": VOICE}}}}}
    for attempt in range(3):
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(
                f"https://generativelanguage.googleapis.com/v1beta/{MODEL}:generateContent",
                data=json.dumps(body).encode(), headers=H), timeout=300)); break
        except urllib.error.HTTPError as e:
            print("retry", i, e.code); time.sleep(40 * (attempt + 1))
    else:
        raise SystemExit(f"STOPPED at chunk {i}: quota. Re-run later; finished chunks are kept.")
    pcm = base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
    with wave.open(out, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)
    print("OK chunk", i); time.sleep(25)  # free tier: 3 requests/minute
