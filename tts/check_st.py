# Print what each trimmed part says in its first and last seconds, so a leftover spoken instruction is visible in the log.
import glob, subprocess
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8")
for lang in ("en", "hi"):
    for f in sorted(glob.glob(f"tts/out/{lang}/trim/part*.wav")):
        d = float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f],capture_output=True,text=True).stdout)
        head = " ".join(s.text for s in m.transcribe(f, language=lang, clip_timestamps=[0, 14])[0])
        tail = " ".join(s.text for s in m.transcribe(f, language=lang, clip_timestamps=[max(0, d - 8), d])[0])
        print(f"CHECK {f} {d:.0f}s\n  HEAD: {head.strip()}\n  TAIL: {tail.strip()}")
