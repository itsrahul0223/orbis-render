"""Transcribe a voice file in overlapping 20 s pieces so no stretch is skipped.
usage: seg_parts.py in.mp3 out.json"""
import json, subprocess, sys
from faster_whisper import WhisperModel
src, out = sys.argv[1], sys.argv[2]
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src]))
m = WhisperModel('medium', device='cpu', compute_type='int8')
res, t = [], 0.0
while t < dur:
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(t), '-t', '20', '-i', src, '-ar', '16000', '-ac', '1', '/tmp/part.wav'], check=True)
    seg, _ = m.transcribe('/tmp/part.wav', language='hi', word_timestamps=True, condition_on_previous_text=False)
    words = [[round(t + w.start, 2), round(t + w.end, 2), w.word] for s in seg for w in (s.words or [])]
    res.append({'from': t, 'words': words})
    t += 18
json.dump(res, open(out, 'w'), ensure_ascii=False)
