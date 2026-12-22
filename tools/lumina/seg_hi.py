import sys, json
from faster_whisper import WhisperModel
m = WhisperModel("medium", device="cpu", compute_type="int8")
seg, _ = m.transcribe(sys.argv[1], language="hi", word_timestamps=True, condition_on_previous_text=False)
out = []
for s in seg:
    out.append({"start": round(s.start,2), "end": round(s.end,2), "text": s.text.strip(),
                "words": [[round(w.start,2), round(w.end,2), w.word] for w in s.words]})
json.dump(out, open(sys.argv[2], "w"), ensure_ascii=False, indent=0)
