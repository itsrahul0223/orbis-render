#!/usr/bin/env python3
"""Free word timings: run faster-whisper (local, no credits) on the voice MP3, then align the ASR words to the
KNOWN script words (Needleman-Wunsch on token similarity) so every script word gets start/end seconds.

usage: align_words.py VOICE.mp3 SCRIPT.md OUT.json [--lang en] [--model small.en]
OUT.json: {"duration": s, "words": [{"w","start","end","matched"}], "clauses": [{"ch","text","start","end"}]}
"""
import argparse, json, re, difflib


def script_words(path):
    chap, out = 0, []   # (word, chapter, clause_end_flag, sentence_end_flag)
    for line in open(path, encoding='utf-8'):
        p = line.strip()
        if not p: continue
        if p.startswith('#'): chap += 1; continue
        for m in re.finditer(r"[^.?!]+[.?!]+[\"”]?|[^.?!]+$", p):
            sent = m.group(0).strip()
            parts = re.split(r'(?<=[,:;])\s+', sent)
            for pi, part in enumerate(parts):
                toks = part.split()
                for ti, tok in enumerate(toks):
                    last = ti == len(toks) - 1
                    out.append(dict(w=tok, ch=chap, clause_end=last, sent_end=last and pi == len(parts) - 1))
    return out


def norm(t):
    t = t.lower().replace('’', "'")
    return re.sub(r"[^a-z0-9']+", '', t)


NUMW = {'twenty': '20', 'sixteen': '16', 'twentytwo': '22', 'twenty-two': '22'}


def sim(a, b):
    if not a or not b: return 0.0
    if a == b: return 1.0
    return difflib.SequenceMatcher(None, a, b).ratio()


def nw(script, asr):
    n, m = len(script), len(asr)
    G = -0.35
    S = [[0.0] * (m + 1) for _ in range(n + 1)]; B = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1): S[i][0] = i * G; B[i][0] = 1
    for j in range(1, m + 1): S[0][j] = j * G; B[0][j] = 2
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            s = sim(script[i - 1], asr[j - 1]); sc = (s * 2 - 0.9) if s >= 0.5 else -0.8
            best, b = S[i - 1][j - 1] + sc, 0
            if S[i - 1][j] + G > best: best, b = S[i - 1][j] + G, 1
            if S[i][j - 1] + G > best: best, b = S[i][j - 1] + G, 2
            S[i][j], B[i][j] = best, b
    i, j, pairs = n, m, {}
    while i > 0 or j > 0:
        b = B[i][j]
        if i > 0 and j > 0 and b == 0:
            if sim(script[i - 1], asr[j - 1]) >= 0.5: pairs[i - 1] = j - 1
            i -= 1; j -= 1
        elif i > 0 and (j == 0 or b == 1): i -= 1
        else: j -= 1
    return pairs


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('voice'); ap.add_argument('script'); ap.add_argument('out')
    ap.add_argument('--lang', default='en'); ap.add_argument('--model', default='small.en')
    a = ap.parse_args()
    from faster_whisper import WhisperModel
    model = WhisperModel(a.model, device='cpu', compute_type='int8')
    segs, info = model.transcribe(a.voice, language=a.lang, word_timestamps=True, beam_size=5, vad_filter=False,
                                  condition_on_previous_text=False)
    asr = []
    for s in segs:
        for w in s.words: asr.append((norm(w.word), w.start, w.end))
    asr = [x for x in asr if x[0]]
    sw = script_words(a.script)
    S = [norm(x['w']) for x in sw]
    # spoken numbers: script has digits, ASR has words or digits; compare loosely
    S2 = [NUMW.get(s, s) for s in S]
    pairs = nw(S2, [x[0] for x in asr])
    words = [dict(w=x['w'], ch=x['ch'], clause_end=x['clause_end'], sent_end=x['sent_end'], start=None, end=None, matched=False) for x in sw]
    for i, j in pairs.items():
        words[i]['start'], words[i]['end'], words[i]['matched'] = round(asr[j][1], 3), round(asr[j][2], 3), True
    # interpolate unmatched
    n = len(words); i = 0
    while i < n:
        if words[i]['start'] is None:
            k = i
            while k < n and words[k]['start'] is None: k += 1
            t0 = words[i - 1]['end'] if i > 0 else 0.0
            t1 = words[k]['start'] if k < n else info.duration
            step = (t1 - t0) / (k - i + 1)
            for q in range(i, k):
                words[q]['start'] = round(t0 + step * (q - i) + step * 0.1, 3); words[q]['end'] = round(t0 + step * (q - i + 1), 3)
            i = k
        else: i += 1
    clauses, cur = [], []
    for w in words:
        cur.append(w)
        if w['clause_end']:
            clauses.append(dict(ch=cur[0]['ch'], text=' '.join(x['w'] for x in cur), start=cur[0]['start'], end=cur[-1]['end'], sent_end=w['sent_end']))
            cur = []
    cov = sum(w['matched'] for w in words) / max(1, n)
    json.dump(dict(duration=round(info.duration, 2), coverage=round(cov, 3), words=words, clauses=clauses), open(a.out, 'w'), ensure_ascii=False, indent=0)
    print(f'{a.out}: {n} script words, {cov:.1%} matched to audio, duration {info.duration:.1f}s')


if __name__ == '__main__':
    main()
