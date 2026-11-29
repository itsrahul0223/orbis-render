# Orbis Report voice (G2b locked spec). Reads tts/script.txt, writes tts/out/part*.wav + voice.mp3. Re-runs keep finished parts.
import os, json, base64, wave, time, subprocess, urllib.request, urllib.error
H = {"x-goog-api-key": os.environ["GEMINI_API_KEY"], "Content-Type": "application/json"}
MODEL = "models/gemini-3.8-flash-tts"; VOICE = "Charon"
SPEC = ("Voice: Charon. Indian English, North-Indian educated newsreader accent, consistent throughout. "
        "Pace: measured, about 150 words per minute, short pause before key numbers. Tone: calm, sharp, curious documentary. ")
CONT = "Continue in exactly the same accent and pace. "
chunks, cur = [], ""
for p in [p.strip() for p in open("tts/script.txt").read().split("\n\n") if p.strip() and not p.startswith("##")]:
    if cur and len(cur) + len(p) + 2 > 1800: chunks.append(cur); cur = p
    else: cur = (cur + "\n\n" + p).strip()
chunks.append(cur)
print("chunks:", [len(c) for c in chunks]); assert len(chunks) <= 10, "over free daily quota"
os.makedirs("tts/out", exist_ok=True)
for i, c in enumerate(chunks):
    out = f"tts/out/part{i:02d}.wav"
    if os.path.exists(out): continue
    body = {"contents": [{"parts": [{"text": SPEC + (CONT if i else "") + "Read this:\n" + c}]}],
            "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": VOICE}}}}}
    try:
        r = json.load(urllib.request.urlopen(urllib.request.Request(
            f"https://generativelanguage.googleapis.com/v1beta/{MODEL}:generateContent", data=json.dumps(body).encode(), headers=H), timeout=300))
    except urllib.error.HTTPError as e:
        raise SystemExit(f"STOPPED at part {i}: HTTP {e.code}. No retries, to protect the daily quota.")
    pcm = base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
    with wave.open(out, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)
    print("OK part", i, flush=True); time.sleep(25)
open("tts/out/l.txt", "w").write("".join(f"file 'part{i:02d}.wav'\n" for i in range(len(chunks))))
subprocess.run("ffmpeg -y -f concat -safe 0 -i tts/out/l.txt -b:a 192k tts/out/voice.mp3", shell=True, check=True)
