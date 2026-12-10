# Orbis Report ep05 audio: original synthesized score + SFX kit (numpy, no third-party audio), ducked under voice,
# two-pass loudnorm to -14 LUFS / -1 dBTP. Writes ep/st-01.../mix_en.wav and mix_hi.wav (Hindi time-fitted by atempo).
import json, subprocess, sys
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile

SR = 48000; EP = 'ep/orb-05-el-nino'; OUT = '/tmp/orb05audio'
subprocess.run(['mkdir', '-p', OUT])
plan = json.load(open('src/orb05/plan.json')); FPS = plan['fps']; TOT = plan['total'] / FPS
rng = np.random.default_rng(7)
HI_TEMPO = float(__import__('os').environ.get('HI_TEMPO', '1.085'))  # Hindi master is ~77 s longer than the English; fit it to the video

def bp(x, lo, hi, order=2): return sosfilt(butter(order, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, hi, order=2): return sosfilt(butter(order, hi, 'low', fs=SR, output='sos'), x)
def env(n, a, d):
    t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d)
def norm(x, peak=0.5): return x / (np.max(np.abs(x)) + 1e-9) * peak

# ---------- SFX kit ----------
def whoosh(dur=0.45):
    n = int(dur * SR); t = np.arange(n) / SR; x = rng.standard_normal(n)
    # sweep band centre up then down
    out = np.zeros(n); seg = 64
    for i in range(0, n, seg * 16):
        c = 400 + 3200 * np.sin(np.pi * min(1, i / n)) ** 2
        out[i:i + seg * 16] = bp(x[i:i + seg * 16], c * 0.6, min(c * 1.6, 20000))
    e = np.sin(np.pi * t / dur) ** 2
    return norm(lp(out * e, 9000), 0.5)
def tick():
    n = int(0.09 * SR); t = np.arange(n) / SR
    return norm(np.sin(2 * np.pi * 2400 * t) * env(n, 0.001, 0.012) + 0.4 * np.sin(2 * np.pi * 1200 * t) * env(n, 0.001, 0.02), 0.45)
def hit():
    n = int(1.6 * SR); t = np.arange(n) / SR; f = 48 + 30 * np.exp(-t / 0.08)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.004, 0.45)
    click = lp(rng.standard_normal(n), 2500) * env(n, 0.001, 0.03) * 0.3
    return norm(body + click, 0.7)
def riser(dur=2.2):
    n = int(dur * SR); t = np.arange(n) / SR; ramp = (t / dur) ** 2
    tone = sum(np.sin(2 * np.pi * np.cumsum(f0 * (1 + 1.5 * t / dur)) / SR) for f0 in (220, 330.5, 441.2)) / 3
    noise = bp(rng.standard_normal(n), 1500, 8000) * 0.5
    return norm((tone + noise) * ramp * (1 - np.exp(-(dur - t) / 0.02)), 0.45)
def shimmer():
    n = int(0.9 * SR); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * t + i) for i, f in enumerate((1760, 2217, 2637, 3520))) / 4
    return norm(x * env(n, 0.03, 0.25), 0.3)
def paper():
    n = int(0.35 * SR); t = np.arange(n) / SR; x = bp(rng.standard_normal(n), 1800, 7000)
    return norm(x * env(n, 0.01, 0.07) * (1 + 0.5 * np.sin(2 * np.pi * 37 * t)), 0.35)
KIT = {'whoosh': whoosh(), 'whoosh_fast': whoosh(0.25), 'tick': tick(), 'hit': hit(), 'riser': riser(), 'shimmer': shimmer(), 'paper': paper()}

# ---------- events from the plan ----------
S = {s['id']: s for s in plan['scenes']}
T = lambda sid, k=None: (S[sid]['from_'] + (S[sid]['cues'][k] if k else 0)) / FPS
ev = []
for s in plan['scenes']:
    t0 = s['from_'] / FPS
    if s['tr'] == 'wipe': ev += [('whoosh', t0 - 0.2, 0.32), ('hit', t0 + 0.15, 0.42)]
    elif s['tr'] == 'zoom': ev.append(('whoosh_fast', t0 - 0.1, 0.25))
    elif t0 > 1: ev.append(('whoosh_fast', t0 - 0.08, 0.13))
    if s['comp'] == 'Doc': ev.append(('paper', t0 + 0.1, 0.30))
    if s['comp'] == 'Doc':
        for k in ('hl',):
            if k in s['cues']: ev.append(('shimmer', T(s['id'], k) + 0.3, 0.16))
# number landings (odometer settles ~1 s after its cue)
for sid, k in [('hook_oni2', 'now'), ('hook_stat', 'a'), ('hook_stat', 'b'), ('hook_stat', 'c'), ('ch2_cmp', 'a'), ('ch2_cmp', 'b'), ('ch4_ec', 'a'), ('ch4_ec', 'b'), ('ch3_peak', 'd'), ('ch3_peak', 'j'), ('ch7_cost', 'b'), ('ch7_dots', 'fill')]:
    if sid in S and k in S[sid]['cues']: ev.append(('tick', T(sid, k) + 1.0, 0.22))
# reveals: riser into the biggest moments
for sid, k in [('hook_oni2', 'now'), ('ch1_sub', 'plume'), ('ch2_rank', 'r0'), ('ch7_dots', 'fill'), ('fin_q', None)]:
    if sid in S and (k is None or k in S[sid]['cues']):
        t = T(sid, k); ev += [('riser', t - 2.2, 0.22), ('hit', t, 0.3)]
ev = sorted([e for e in ev if 0 <= e[1] < TOT], key=lambda e: e[1])
print(len(ev), 'sfx events')

# ---------- original score: slow pad, one harmonic colour per chapter ----------
ch_starts = [0] + [T(f'ch{i}_card') for i in range(1, 9)] + [T('end')]
# chord roots (Hz) per section: hook, ch1..ch6, end — D minor world, lifts at the end
CH = [[146.8, 174.6, 220.0], [146.8, 174.6, 220.0, 261.6], [116.5, 146.8, 174.6, 220.0], [130.8, 155.6, 196.0, 233.1],
      [110.0, 130.8, 164.8, 196.0], [116.5, 146.8, 174.6, 220.0], [123.5, 146.8, 185.0, 220.0], [110.0, 130.8, 164.8, 196.0], [116.5, 146.8, 174.6, 220.0], [146.8, 185.0, 220.0, 277.2]]
n = int((TOT + 1) * SR); t = np.arange(n) / SR; music = np.zeros((n, 2))
for i, chord in enumerate(CH):
    a = ch_starts[i]; b = ch_starts[i + 1] if i + 1 < len(ch_starts) else TOT + 1
    sl = slice(max(0, int((a - 1.5) * SR)), min(n, int((b + 1.5) * SR))); tt = t[sl]
    fade = np.clip((tt - (a - 1.5)) / 3, 0, 1) * np.clip(((b + 1.5) - tt) / 3, 0, 1)
    for j, f in enumerate(chord):
        for side, det in ((0, -0.18), (1, 0.21)):
            lfo = 0.6 + 0.4 * np.sin(2 * np.pi * (0.03 + 0.011 * j) * tt + j)
            music[sl, side] += np.sin(2 * np.pi * (f + det) * tt) * lfo * fade * 0.12 + 0.03 * np.sin(2 * np.pi * 2 * (f + det) * tt) * lfo * fade
    # low drone an octave under the root
    music[sl, :] += (np.sin(2 * np.pi * chord[0] / 2 * tt) * 0.08 * fade)[:, None]
air = lp(rng.standard_normal(n), 900) * 0.02
music += np.stack([air, np.roll(air, 4800)], 1)
# silence before the two big reveals, fade out under the last line
for sid in ('hook_oni2', 'fin_q'):
    a = T(sid) - 1.2; b = T(sid) + 0.2
    g = 1 - np.clip(np.minimum((t - (a - 0.4)) / 0.4, ((b + 0.8) - t) / 0.8), 0, 1); music *= g[:, None]
music *= np.clip((TOT + 1 - t) / 4, 0, 1)[:, None] * np.clip(t / 2, 0, 1)[:, None]
music = norm(music, 0.6)
fx = np.zeros(n)
for name, at, g in ev:
    x = KIT[name]; i = int(at * SR); j = min(n, i + len(x)); fx[i:j] += x[:j - i] * g
wavfile.write(f'{OUT}/music.wav', SR, (music * 32767).astype(np.int16))
wavfile.write(f'{OUT}/sfx.wav', SR, (np.stack([fx, fx], 1) * 32767).clip(-32767, 32767).astype(np.int16))

def mix(lang):
    voice = f'{EP}/voice_{lang}.mp3'; pre = f'{OUT}/pre_{lang}.wav'; dst = f'{EP}/mix_{lang}.wav'
    tempo = f"atempo={HI_TEMPO}," if lang == 'hi' else ''
    fc = (f"[0:a]aresample=48000,{tempo}highpass=f=75,acompressor=threshold=0.125:ratio=2.5:attack=8:release=120,apad=whole_dur={TOT:.3f},asplit=2[v1][vk];"
          f"[1:a]volume=0.12[mu];[mu][vk]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[md];"
          f"[2:a]volume=1.0[fx];[v1][md][fx]amix=inputs=3:normalize=0,atrim=0:{TOT:.3f}[mix]")
    subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', voice, '-i', f'{OUT}/music.wav', '-i', f'{OUT}/sfx.wav',
                    '-filter_complex', fc, '-map', '[mix]', '-ac', '2', '-ar', '48000', pre], check=True)
    m = subprocess.run(['ffmpeg', '-nostdin', '-i', pre, '-af', 'loudnorm=I=-14:TP=-1.6:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    j = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
    subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', pre, '-af',
                    f"loudnorm=I=-14:TP=-1.6:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true",
                    '-ar', '48000', '-c:a', 'pcm_s16le', dst], check=True)
    r = subprocess.run(['ffmpeg', '-nostdin', '-i', dst, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[-1]
    print(lang, ' '.join(r.split()))

for lang in sys.argv[1:] or ['en', 'hi']: mix(lang)
