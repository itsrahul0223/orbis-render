import json, re, subprocess, sys
src = open('src/ep02t.ts').read()
P = json.loads(re.search(r'P: number\[\] = (\[.*?\]);', src).group(1)); END = float(re.search(r'END = ([\d.]+)', src).group(1))
W = json.loads(re.search(r'W: \[string, number\]\[\]\[\] = (\[.*\]);', src, re.S).group(1))
def kw(i, w, fb=0, nth=0):
    n = 0
    for x, t in W[i]:
        if x == w:
            if n == nth: return t
            n += 1
    return fb
A = lambda i, w, fb=0, nth=0: P[i] + kw(i, w, fb, nth)
TAIL = 12; TOT = END + TAIL
ev = []  # (sfx, t, gain)
for i in (3, 6, 20, 27, 35):
    ev += [('whoosh', P[i] - 0.15, 0.5), ('hit', P[i] + 0.2, 0.55)]
for t in [A(0, 'one', 1.6) + 0.9, A(3, 'fortyone', 7) + 0.9, A(3, 'thirtyseven', 10) + 0.9, A(15, 'fifteen', 9) + 0.9, A(15, 'fourteen', 17) + 0.9,
          A(24, 'twentytwo', 4) + 0.9, A(26, 'six', 22) + 0.9, A(28, 'thirtysix', 7) + 0.9, A(14, 'zero', 9) + 1.0]:
    ev.append(('tick', t, 0.35))
ev += [('coin', A(12, 'billion', 7.5) + 0.9, 0.3), ('coin', A(24, 'hundred', 9, 1) + 0.9, 0.3)]
ev += [('riser', A(2, 'bank', 5.5) - 2.0, 0.35), ('riser', P[19] + kw(19, 'what', 3) - 2.0, 0.3), ('riser', P[38] - 2.0, 0.3)]
ev += [('whoosh', P[i] + 0.3, 0.35) for i in (8, 11, 13, 16, 21, 31, 36)]
ev += [('whoosh', P[40], 0.4)]
ev.sort(key=lambda e: e[1])
# music: pad looped, ducked under voice, silent 1s before the two big reveals, out at the final line
cuts = [(A(2, 'bank', 5.5) - 1.0, A(2, 'bank', 5.5) + 0.2), (P[38] - 0.6, P[39])]
vol = '*'.join(f'(1-between(t,{a:.2f},{b:.2f}))' for a, b in cuts)
inp = ['-i', 'ep02/voice.mp3', '-stream_loop', '-1', '-i', '/home/claude/sfx/pad.wav']
fc = [f"[0:a]aresample=48000,highpass=f=75,acompressor=threshold=0.125:ratio=2.5:attack=8:release=120,apad=whole_dur={TOT}[v]",
      f"[1:a]atrim=0:{TOT},volume='0.3*{vol}':eval=frame,afade=t=in:d=2,afade=t=out:st={END+TAIL-4}:d=4[mu]",
      "[v]asplit=2[v1][vk]", "[mu][vk]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[md]"]
labels = ['[v1]', '[md]']
for k, (n, t, g) in enumerate(ev):
    inp += ['-i', f'/home/claude/sfx/{n}.wav']; ms = int(max(0, t) * 1000)
    fc.append(f"[{k+2}:a]adelay={ms}|{ms},volume={g}[e{k}]"); labels.append(f'[e{k}]')
fc.append(''.join(labels) + f"amix=inputs={len(labels)}:normalize=0,atrim=0:{TOT}[mix]")
open('/tmp/fc.txt', 'w').write(';'.join(fc))
print(len(ev), 'sfx', 'total', TOT)
subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', *inp, '-filter_complex_script', '/tmp/fc.txt', '-map', '[mix]', '-ac', '2', '-ar', '48000', '/tmp/premix.wav'], check=True)
m = subprocess.run(['ffmpeg', '-nostdin', '-i', '/tmp/premix.wav', '-af', 'loudnorm=I=-14:TP=-1:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
j = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', '/tmp/premix.wav', '-af', f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true", '-ar', '48000', '-c:a', 'pcm_s16le', 'ep02/mix.wav'], check=True)
print(subprocess.run(['ffmpeg', '-nostdin', '-i', 'ep02/mix.wav', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[-1])
