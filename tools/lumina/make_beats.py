#!/usr/bin/env python3
"""Spec + free word timings -> ep/<id>/beats.md (for gate G4/G1) and src/lumina/data/<id>.json (for Remotion).
usage: make_beats.py SPEC_MODULE EP_ID [--gap 5.0] [--tail 0.5]"""
import sys, json, importlib, re, os
sys.path.insert(0, os.path.dirname(__file__))
mod, ep = sys.argv[1], sys.argv[2]
gap_max = float(sys.argv[sys.argv.index('--gap') + 1]) if '--gap' in sys.argv else 5.0
tail = float(sys.argv[sys.argv.index('--tail') + 1]) if '--tail' in sys.argv else 0.5
short = ep.endswith(('-s1', '-s2', '-s3'))
spec = importlib.import_module(mod).SPEC
W = json.load(open(f'ep/{ep}/words.json'))
words = W['words']; dur = W['duration']
# clause -> first word index
first, i = [], 0
cl_of_word = []
c = 0
for k, w in enumerate(words):
    if len(first) == c: first.append(k)
    cl_of_word.append(c)
    if w['clause_end']: c += 1
nclause = len(first)

def at(a):
    if a.startswith('@'):   # absolute seconds (used only where the ASR alignment is known to be poor, e.g. Hinglish)
        t = float(a[1:]); ci = max(i for i in range(nclause) if words[first[i]]['start'] <= t + 0.01) if t > 0 else 0
        return t, ci, first[ci]
    if '+' in a: ci, wo = a.split('+'); ci, wo = int(ci), int(wo)
    else: ci, wo = int(a), 0
    k = first[ci] + wo
    return words[k]['start'], ci, k

SKIP = {'hl', 'hlc', 'hue', 'stage', 'mode', 'kind', 'kc', 'c2', 'step', 'upto', 'focus', 'total', 'tilt', 'bpm', 'calm', 'msgd', 'rd', 'hiAt', 'hi', 'stampc', 'rule', 'fast', 'danger', 'green', 'ok', 'd', 'v', 'c', 'noted', 'midd', 'tr'}
def strings(o, key=''):
    if isinstance(o, str):
        if key not in SKIP and not o.startswith('#'): yield o
    elif isinstance(o, dict):
        for k, v in o.items(): yield from strings(v, k)
    elif isinstance(o, list):
        for v in o: yield from strings(v, key)

beats = []
for b in spec:
    t, ci, k = at(b['a'])
    ch = '0' if short else str(words[first[ci]]['ch'])
    txt = ' / '.join(dict.fromkeys(list(strings(b['p'])) + ([b['on']] if b['on'] else [])))
    beats.append(dict(t=round(t, 2), ch=ch, clause=ci, **b, onscreen=txt))
beats.sort(key=lambda x: x['t'])
beats[0]['t'] = 0.0
end = dur + tail
for i, b in enumerate(beats): b['end'] = round(beats[i + 1]['t'] if i + 1 < len(beats) else end, 2)

errs = []
for i, b in enumerate(beats[:-1]):
    d = beats[i + 1]['t'] - b['t']
    if d > gap_max + 1e-6: errs.append(f"gap {d:.1f}s at {b['t']:.1f}s ({b['a']}): {b['vis']}")
    if d < 0.8: errs.append(f"short beat {d:.2f}s at {b['t']:.1f}s ({b['a']})")
if beats[-1]['end'] - beats[-1]['t'] > gap_max + tail + 1e-6: errs.append('last beat too long')

def tm(s): return f"{int(s//60)}:{s%60:04.1f}"
lines = [f"# Beat sheet — {ep}", "Times come from the voice's free word timings (faster-whisper + script alignment, ep/%s/words.json)." % ep,
         "", "| t | ch | words | visual | type | component | asset | transition | sfx | gfx | onscreen |", "|---|---|---|---|---|---|---|---|---|---|---|"]
for b in beats:
    ci = b['clause']; k0 = at(b['a'])[2]
    wtxt = ' '.join(w['w'] for w in words[k0:k0 + 6]).replace('|', '/')
    onscreen = b['onscreen'].replace('|', '/')
    lines.append(f"| {tm(b['t'])} | {b['ch']} | {wtxt}… | {b['vis']} | {b['type']} | {b['comp']} | built in Remotion (no stock) | {b['tr']} | {b['sfx'] or '-'} | yes | {onscreen} |")
open(f'ep/{ep}/beats.md', 'w').write('\n'.join(lines) + '\n')
data = dict(id=ep, fps=30, duration=round(dur, 2), frames=int(round(end * 30)), vertical=short,
            beats=[dict(t=b['t'], end=b['end'], ch=b['ch'], comp=b['comp'], p=b['p'], tr=b['tr']) for b in beats])
os.makedirs('src/lumina/data', exist_ok=True)
json.dump(data, open(f'src/lumina/data/{ep}.json', 'w'), ensure_ascii=False)
print(f"{ep}: {len(beats)} beats, {data['frames']} frames, max gap {max(beats[i+1]['t']-beats[i]['t'] for i in range(len(beats)-1)):.1f}s")
for e in errs: print('  !', e)
