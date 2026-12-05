#!/usr/bin/env python3
"""Sentence/clause timing from silence boundaries (no paid transcription).
usage: align.py SCRIPT.md SILENCES.txt DURATION [chunk_edges comma list] > timings.json
Clause ends (. ? ! , : ;) are matched to detected silences by DP; each clause gets start/end seconds."""
import re, sys, json
script, sil_f, dur = sys.argv[1], sys.argv[2], float(sys.argv[3])
# optional: chunk start markers as "text-prefix@start_seconds;..." (exact chunk joins, from the voice flow)
marks = []
if len(sys.argv) > 4:
    for item in sys.argv[4].split(';'):
        pre, at = item.rsplit('@', 1); marks.append((pre, float(at)))
sil = [tuple(map(float, l.split())) for l in open(sil_f) if l.strip()]
text = open(script).read()
chap = 0; units = []   # (chapter, clause_text, strong)
for para in text.split('\n'):
    p = para.strip()
    if not p: continue
    if p.startswith('#'):
        chap += 1; continue
    for m in re.finditer(r'[^.?!]+[.?!]+["”]?', p):
        s = m.group(0).strip()
        parts = re.split(r'(?<=[,:;])\s+', s)
        for i, c in enumerate(parts):
            units.append(dict(ch=chap, text=c, strong=(i == len(parts) - 1)))
    units[-1]['para_end'] = True
W = [max(1, len(re.findall(r"[\w'’-]+", u['text']))) for u in units]
# chunk assignment
starts = [0.0]; first_idx = [0]
for pre, at in marks:
    k = next(i for i, u in enumerate(units) if u['text'].startswith(pre)); starts.append(at); first_idx.append(k)
starts.append(dur); first_idx.append(len(units))
INF = 1e9
ends = [None] * len(units); matched = set(); out_start = {}
def run(lo, hi, t0, t1):
    idx = list(range(lo, hi)); n = len(idx)
    S = [x for x in sil if x[0] > t0 + 0.2 and x[1] < t1 - 0.2]
    S = [(t0, t0)] + S + [(t1, t1)]          # virtual start and end
    m = len(S)
    cw = [0]
    for i in idx: cw.append(cw[-1] + W[i])   # cumulative words
    inner = [0.0]
    for j in range(1, m): inner.append(inner[-1] + (S[j][1] - S[j][0]))
    speech = (t1 - t0) - inner[-1]
    r = speech / cw[-1]
    # state (i, j): clause i (0-based; -1 = virtual start) ends at silence j. cost[i+1][j]
    best = {(-1, 0): 0.0}; back = {}
    for i in range(-1, n):
        for j in range(0, m):
            if (i, j) not in best: continue
            c0 = best[(i, j)]
            for i2 in range(i + 1, min(n, i + 4)):
                for j2 in range(j + 1, m):
                    if i2 < n - 1 and j2 == m - 1: continue
                    if i2 == n - 1 and j2 != m - 1: continue
                    skipped = inner[j2 - 1] - inner[j] if j2 - 1 >= j else 0.0   # lengths of silences strictly between
                    E = (S[j2][0] - S[j][1]) - skipped
                    words = cw[i2 + 1] - cw[i + 1]
                    exp = words * r
                    cost = (E - exp) ** 2 / (exp + 1.0)
                    cost += 0.25 * (j2 - j - 1) + 0.9 * (i2 - i - 1)   # skipped silences / clause ends
                    L = S[j2][1] - S[j2][0]
                    if j2 < m - 1:
                        if units[idx[i2]]['strong'] and L < 0.45: cost += 1.5
                        if (not units[idx[i2]]['strong']) and L > 0.8: cost += 1.0
                    key = (i2, j2)
                    if c0 + cost < best.get(key, INF): best[key] = c0 + cost; back[key] = (i, j)
    key = (n - 1, m - 1); mt = {}
    while key != (-1, 0):
        pi, pj = back[key]
        if key[0] >= 0 and key[1] != m - 1: mt[key[0]] = S[key[1]]
        key = (pi, pj)
    for q in range(n):
        gi = idx[q]
        if q in mt: ends[gi] = mt[q][0]; matched.add(gi); out_start[gi] = mt[q][1]
    last = t0
    for q in range(n):
        gi = idx[q]
        if ends[gi] is None:
            k = q
            while k < n and ends[idx[k]] is None: k += 1
            nxt = ends[idx[k]] if k < n else t1
            ws = sum(W[idx[x]] for x in range(q, min(k + 1, n))); acc = 0
            for x in range(q, k):
                acc += W[idx[x]]; ends[idx[x]] = last + (nxt - last) * acc / ws * 0.97
        last = out_start.get(gi, ends[gi])
for c in range(len(starts) - 1):
    run(first_idx[c], first_idx[c + 1], starts[c], starts[c + 1] - (0.6 if c + 2 < len(starts) else 0))
out = []; st = 0.0
for i, u in enumerate(units):
    if i in first_idx[1:-1]: st = starts[first_idx.index(i)]
    e = ends[i]
    out.append(dict(ch=u['ch'], text=u['text'], start=round(st, 2), end=round(e, 2), matched=i in matched, strong=u['strong']))
    st = out_start.get(i, e)
print(json.dumps(dict(duration=dur, units=out), indent=0, ensure_ascii=False))
