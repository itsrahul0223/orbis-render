#!/usr/bin/env python3
"""Map the 9 raw ElevenLabs MP3s (any file names that keep the first words) to the long + 3 Shorts voice tracks.
Long = 6 parts joined with 0.6 s gaps (same recipe the silence analysis used). Writes ep/<id>/voice.mp3.
usage: prep_voice.py RAW_DIR [LONG_EP_DIR]"""
import sys, os, re, subprocess, glob, tempfile
raw = sys.argv[1]
KEYS = [('doctors know ex', 'L1'), ('later that mont', 'L2'), ('that is the use', 'L3'), ('a convincing an', 'L4'),
        ('official uk pre', 'L5'), ('none of this sw', 'L6'), ('doctors are tak', 'S1'), ('a slower heart', 'S2'), ('dawai se haath', 'S3')]
found = {}
for f in glob.glob(os.path.join(raw, '*.mp3')):
    stem = os.path.splitext(os.path.basename(f))[0].upper()
    if stem in ('L1','L2','L3','L4','L5','L6','S1','S2','S3'): found[stem] = f; continue
    n = re.sub(r'(%20|_|-)+', ' ', os.path.basename(f)).lower()
    for k, tag in KEYS:
        if k in n: found[tag] = f
missing = [t for _, t in KEYS if t not in found]
if missing: sys.exit('MISSING parts: ' + ', '.join(missing) + ' (have ' + ', '.join(sorted(found)) + ')')
base = os.path.abspath((sys.argv[2] if len(sys.argv) > 2 else raw).rstrip('/'))  # ep/lumina-50-propranolol
def sh(*a): subprocess.run(a, check=True)
with tempfile.TemporaryDirectory() as td:
    gap = os.path.join(td, 'gap.mp3')
    sh('ffmpeg', '-v', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', '0.6', '-c:a', 'libmp3lame', '-b:a', '128k', gap)
    lst = os.path.join(td, 'l.txt')
    with open(lst, 'w') as fh:
        for i in range(1, 7):
            fh.write(f"file '{os.path.abspath(found['L%d' % i])}'\n")
            if i < 6: fh.write(f"file '{gap}'\n")
    sh('ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-ac', '1', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '192k', os.path.join(base, 'voice.mp3'))
for n in (1, 2, 3):
    d = os.path.join(os.path.dirname(base), f'lumina-50-propranolol-s{n}')
    sh('ffmpeg', '-v', 'error', '-y', '-i', found['S%d' % n], '-ac', '1', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '192k', os.path.join(d, 'voice.mp3'))
print('voice tracks written')
