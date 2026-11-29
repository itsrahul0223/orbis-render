# Cut any spoken style-instruction from the start of each TTS part.
# Finds where the real script chunk begins (first words) with faster-whisper word timestamps.
import os, re, glob, subprocess
from faster_whisper import WhisperModel
CH = int(os.environ.get("CHUNK", "2400"))
paras = [p.strip() for p in open("tts/script.txt").read().split("\n\n") if p.strip()]
chunks, cur = [], ""
for p in paras:
    if cur and len(cur) + len(p) > CH: chunks.append(cur); cur = p
    else: cur = (cur + "\n\n" + p).strip()
if cur: chunks.append(cur)
norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
m = WhisperModel("base.en", device="cpu", compute_type="int8")
os.makedirs("tts/out/trim", exist_ok=True)
for i, f in enumerate(sorted(glob.glob("tts/out/part*.wav"))):
    target = [norm(w) for w in chunks[i].split()[:4]]
    segs, _ = m.transcribe(f, word_timestamps=True, language="en", clip_timestamps=[0, 45])
    words = [(norm(w.word), w.start) for s in segs for w in s.words]
    start = 0.0
    for k in range(len(words)):
        got = [w for w, _ in words[k:k + 4]]
        if sum(a == b for a, b in zip(got, target)) >= 3:
            start = max(0.0, words[k][1] - 0.12); break
    else:
        print("WARN no match", f, target, [w for w, _ in words[:25]])
    print(f"{f}: cut {start:.2f}s  heard-before: {' '.join(w for w, t in words if t < start)}")
    subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-ss", f"{start:.2f}", "-i", f,
                    "-af", "afade=t=in:d=0.04", f"tts/out/trim/{os.path.basename(f)}"], check=True)
