# Cut any spoken style instruction from the start of each part (English and Devanagari Hinglish),
# then join each track and normalise. Uses faster-whisper word timestamps (multilingual model).
import os, re, glob, subprocess, unicodedata
from faster_whisper import WhisperModel
from orb05_voice import chunks
def norm(w):
    w = unicodedata.normalize("NFC", w.lower())
    return "".join(ch for ch in w if ch.isalnum() or unicodedata.category(ch).startswith("M"))
m = WhisperModel("small", device="cpu", compute_type="int8")
for lang in os.environ.get("LANGS", "en hi").split():
    cs = chunks(lang); parts = sorted(glob.glob(f"tts/out/{lang}/part*.wav")); td = f"tts/out/{lang}/trim"; os.makedirs(td, exist_ok=True)
    for i, f in enumerate(parts):
        target = [norm(w) for w in cs[i].split()[:4]]
        segs, _ = m.transcribe(f, word_timestamps=True, language=lang, clip_timestamps=[0, 45])
        words = [(norm(w.word), w.start) for s in segs for w in s.words]
        start = 0.0
        for k in range(len(words)):
            got = [w for w, _ in words[k:k + 4]]
            if sum(a == b for a, b in zip(got, target)) >= 2:
                start = max(0.0, words[k][1] - 0.12); break
        if start > 0:
            det = subprocess.run(["ffmpeg", "-hide_banner", "-t", f"{start + 2:.2f}", "-i", f, "-af", "silencedetect=n=-45dB:d=0.1", "-f", "null", "-"],
                                 capture_output=True, text=True).stderr
            ends = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", det) if start - 1.5 <= float(x) <= start + 0.2]
            if ends: start = max(0.0, max(ends) - 0.05)
        ov = dict(x.split("=") for x in os.environ.get("CUT_OVERRIDE", "").split() if "=" in x)
        key = f"{lang}/{os.path.basename(f)[:-4]}"
        if key in ov: start = float(ov[key])  # manual cut, checked by ear/transcript (check_st.py)
        print(f"{lang} {f}: cut {start:.2f}s")
        subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-ss", f"{start:.2f}", "-i", f, "-af", "afade=t=in:d=0.04",
                        f"{td}/{os.path.basename(f)}"], check=True)
    lst = f"{td}/l.txt"; open(lst, "w").write("".join(f"file '{os.path.basename(p)}'\n" for p in sorted(glob.glob(f"{td}/part*.wav"))))
    subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst,
                    "-af", "silenceremove=start_periods=1:start_threshold=-50dB,loudnorm=I=-16:TP=-1.5", "-c:a", "libmp3lame", "-b:a", "192k",
                    f"tts/out/voice_{lang}.mp3"], check=True)
    print("WROTE", f"tts/out/voice_{lang}.mp3")
