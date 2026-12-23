"""Transcribe a voice file in overlapping 20 s pieces so no stretch is skipped.
usage: seg_parts.py in.mp3 out.json"""
import json, sys
from faster_whisper import WhisperModel
from faster_whisper.audio import decode_audio
SR = 16000
audio = decode_audio(sys.argv[1], sampling_rate=SR)
m = WhisperModel('medium', device='cpu', compute_type='int8')
res = []
for a in range(0, len(audio), 18 * SR):
    t = a / SR
    seg, _ = m.transcribe(audio[a:a + 20 * SR], language='hi', word_timestamps=True, condition_on_previous_text=False)
    words = [[round(t + w.start, 2), round(t + w.end, 2), w.word] for s in seg for w in (s.words or [])]
    res.append({'from': t, 'words': words})
json.dump(res, open(sys.argv[2], 'w'), ensure_ascii=False)
