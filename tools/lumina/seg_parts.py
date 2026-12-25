"""Transcribe a voice file in overlapping 20 s pieces so no stretch is skipped.
usage: seg_parts.py in.mp3 out.json [start end step], seconds; pieces are step + 2 s long"""
import json, sys
from faster_whisper import WhisperModel
from faster_whisper.audio import decode_audio
SR = 16000
audio = decode_audio(sys.argv[1], sampling_rate=SR)
m = WhisperModel('medium', device='cpu', compute_type='int8')
start, end, step = [float(x) for x in sys.argv[3:6]] if len(sys.argv) > 5 else (0, len(audio) / SR, 18)
res = []
for a in range(int(start * SR), min(int(end * SR), len(audio)), int(step * SR)):
    t = a / SR
    seg, _ = m.transcribe(audio[a:a + int((step + 2) * SR)], language='hi', word_timestamps=True, condition_on_previous_text=False)
    words = [[round(t + w.start, 2), round(t + w.end, 2), w.word] for s in seg for w in (s.words or [])]
    res.append({'from': t, 'words': words})
json.dump(res, open(sys.argv[2], 'w'), ensure_ascii=False)
# gaps
