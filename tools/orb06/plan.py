# Orbis Report ep06 scene plan: one source of truth for src/orb06/plan.json (composition timeline) and the G4 beat sheet.
# Anchors are SCRIPT PHRASES; they are mapped onto the aligned words.json (faster-whisper on the English master) with difflib, so
# small transcription differences (digits, punctuation) do not break the plan.  anchor = 'phrase' | ('phrase', +seconds) | 'sec:123.4'
import json, re, difflib, sys
EP = 'ep/orb-06-brahmastra'; FPS = 30
WS = json.load(open(f'{EP}/words.json'))
import unicodedata
def norm(w):
    w = unicodedata.normalize('NFC', w.lower())
    return ''.join(ch for ch in w if ch.isalnum() or unicodedata.category(ch).startswith('M'))
def paras(fn):
    return [[l for l in p.split('\n') if l.strip()] for p in open(f'{EP}/{fn}', encoding='utf-8').read().split('\n\n') if p.strip() and not p.startswith('##')]
def toks_of(P): return [w for p in P for w in ' '.join(p).split()]
PEN, PHI = paras('script.md'), paras('script_hinglish.md')
STOK = toks_of(PEN); SN = [norm(w) for w in STOK]
HTOK = toks_of(PHI); HN = [norm(w) for w in HTOK]; WN = [norm(x['w']) for x in WS]
SCRIPT = [l for p in PEN for l in p]
_E = [re.sub(r'[^a-z0-9]', '', w.lower()) for w in STOK]; _H = [re.sub(r'[^a-z0-9]', '', w.lower()) for w in HTOK]
_E2 = [(i, x) for i, x in enumerate(_E) if x]; _H2 = [(j, x) for j, x in enumerate(_H) if x]
_sm = difflib.SequenceMatcher(None, [x for _, x in _E2], [x for _, x in _H2], autojunk=False)
ANCH = []
for a_, b_, n_ in _sm.get_matching_blocks():
    for k in range(n_): ANCH.append((_E2[a_ + k][0], _H2[b_ + k][0]))
print('EN<->Hinglish anchors:', len(ANCH))
def en2hi(i):
    lo = [a for a in ANCH if a[0] <= i]; hi = [a for a in ANCH if a[0] >= i]
    l = lo[-1] if lo else (0, 0); h = hi[0] if hi else (len(STOK) - 1, len(HTOK) - 1)
    if h[0] == l[0]: return l[1]
    return round(l[1] + (h[1] - l[1]) * (i - l[0]) / (h[0] - l[0]))
sm = difflib.SequenceMatcher(None, HN, WN, autojunk=False); MAP = {}
for a_, b_, n_ in sm.get_matching_blocks():
    for k in range(n_): MAP[a_ + k] = b_ + k
KEYS = sorted(MAP)
print('hinglish tokens matched to whisper:', len(MAP), '/', len(HN))
def s2w(i):
    if i in MAP: return MAP[i]
    lo = max([k for k in KEYS if k < i], default=None); hi = min([k for k in KEYS if k > i], default=None)
    if lo is None: return MAP[hi]
    if hi is None: return MAP[lo]
    return round(MAP[lo] + (MAP[hi] - MAP[lo]) * (i - lo) / (hi - lo))
def find_phrase(ph, after=0):
    toks = [norm(w) for w in ph.split()]; toks = [t for t in toks if t]
    en = [re.sub(r'[^a-z0-9]', '', w.lower()) for w in STOK]
    toks = [re.sub(r'[^a-z0-9]', '', t) for t in toks]
    for i in range(after, len(en) - len(toks) + 1):
        if en[i:i + len(toks)] == toks: return i
    raise SystemExit(f'phrase not found in script: {ph!r} (after word {after})')
_last = [0]
def T(spec):
    off = 0.0
    if isinstance(spec, tuple): spec, off = spec
    if spec.startswith('sec:'): return float(spec[4:]) + off
    i = find_phrase(spec, _last[0]); _last[0] = i
    return WS[s2w(en2hi(i))]['s'] + off
def widx(spec):
    if isinstance(spec, tuple): spec = spec[0]
    if spec.startswith('sec:'): return min(range(len(WS)), key=lambda i: abs(WS[i]['s'] - float(spec[4:])))
    return s2w(en2hi(find_phrase(spec, 0)))
VIDEO_END = max(WS[-1]['e'] + 14.0, 482.0)

SC = []
def S(sid, ch, anchor, typ, comp, visual, cues=(), tr='cut', asset='NOAA/WMO', sfx='', gfx='yes', onscreen='', lead=0.10):
    SC.append(dict(id=sid, ch=ch, anchor=anchor, type=typ, comp=comp, visual=visual, cues=list(cues), tr=tr, asset=asset, sfx=sfx, gfx=gfx, onscreen=onscreen, lead=lead))
def C(anchor, key, visual, typ=None, onscreen='', sfx=''):
    return dict(anchor=anchor, key=key, visual=visual, type=typ, onscreen=onscreen, sfx=sfx)
ONI = 'NOAA CPC ONI (oni.ascii.txt)'
def H(sid, anchor, comp, typ, visual, cues=(), tr='cut', asset='designed', lead=0.10):
    S(sid, '0', anchor, typ, comp, visual, list(cues), tr=tr, asset=asset, lead=lead)
SRC1 = 'MoD / DRDO / PIB / AIR releases'
S('hook_timer', '0', 'In May 2026', 'HERO', 'Timer', 'Clock counts to 1,200 s of continuous scramjet burn', [C('That is twenty full minutes', 'min', 'Twenty minutes tag', 'DATA', '1,200 s')], asset=SRC1)
S('hook_claim', '0', 'A few days ago', 'STATEMENT', 'Statement', 'Bigger brother of BrahMos, 1,000 km in 500 s', [C('Headlines have already', 'sub', 'Sub-line', 'STATEMENT')])
S('hook_gap', '0', 'But look at the gap', 'STATEMENT', 'Statement', '20 seconds in 2020, 20 minutes in 2026', [C('That is roughly sixty times', 'sub', 'Sixty times', 'DATA', '60')])
S('hook_q', '0', 'So how does an engine', 'STATEMENT', 'Statement', 'Three questions for the video', [C('Let us take it one step', 'sub', 'Sub-line', 'STATEMENT')])
S('c2', '1', 'Start with the number', 'STATEMENT', 'Chapter', 'Chapter 01', tr='wipe', sfx='sub hit')
S('math', '1', 'Covering it in 500 seconds', 'DATA', 'MathCards', 'Three math cards: 2 km/s, 7,200 km/h, Mach 6', [C('means 2 kilometres every second', 'a', '2 km/s', 'DATA', '2'), C('about 7,200 kilometres per hour', 'b', '7,200 km/h', 'DATA', '7,200'), C('around Mach 6', 'c', 'Mach 6', 'DATA', '6')])
S('race', '1', 'BrahMos flies at roughly Mach 2.8, about', 'HERO', 'Race', 'HERO race: BrahMos ~17 min vs <9 min over 1,000 km', [C('it would need about 17 minutes', 'a', 'Race starts', 'HERO', '17'), C('The new missile would need', 'b', 'Under 9 label', 'HERO', '9')])
S('ledger', '1', 'Now ask who said it', 'EVIDENCE', 'Ledger', 'Ledger: projected / nickname / shown in flight', [C('came from a DRDL scientist', 'p', 'Projected row', 'EVIDENCE'), C('The name Brahmastra is', 'n', 'Nickname row', 'EVIDENCE'), C('Nobody has shown any of it', 'f', 'Flight row', 'EVIDENCE')])
S('promise', '1', 'So treat it as a promise', 'STATEMENT', 'Statement', 'Treat it as a promise', [])
S('window', '2', 'A defence system has a short window', 'HERO', 'Window', 'HERO: detect/decide/intercept window shrinks; low flight hides behind horizon', [C('Cut the flight time in half', 'shrink', 'Window shrinks', 'HERO'), C('Add a low flight altitude', 'low', 'Low track', 'HERO'), C('horizon hides it', 'hor', 'Horizon', 'HERO')])
S('notmagic', '2', 'Hypersonic cruise missiles are hard', 'STATEMENT', 'Statement', 'Hard to stop, not impossible', [C('What speed really buys', 'sub', 'Sub-line', 'STATEMENT')])
S('problem', '2', 'There is just one problem', 'STATEMENT', 'Statement', 'A normal jet engine would destroy itself', [])
S('c4', '3', 'BrahMos is the supersonic cruise missile', 'STATEMENT', 'Chapter', 'Chapter 02', tr='wipe', sfx='sub hit')
S('speed', '3', 'flying at roughly Mach 2.8 in service', 'DATA', 'SpeedBars', 'Mach bars: sound, BrahMos 2.8, hypersonic 5+', [C('Army, Navy and Air Force', 'svc', 'Service pills', 'EVIDENCE'), C('Army, Navy and Air Force', 'b', 'Hypersonic bar', 'DATA', 'Mach 5')])
S('ramjet', '3', 'Its engine is a ramjet', 'HERO', 'Engine', 'HERO ramjet cross-section', [C('uses the missiles', 'burn', 'Burn glow', 'HERO'), C('slows that air below', 'slow', 'Slowdown label', 'HERO'), C('wastes enormous energy', 'limit', 'Limit label', 'HERO')])
S('ramjet_need', '3', 'To go faster you need an engine', 'STATEMENT', 'Statement', 'Engine where the air never slows down')
S('c5', '4', 'That engine is a scramjet', 'STATEMENT', 'Chapter', 'Chapter 03', tr='wipe', sfx='sub hit')
S('scram', '4', 'The air stays supersonic', 'HERO', 'Engine', 'HERO scramjet: air stays supersonic, fuel burns in the flow', [C('lighting a match', 'match', 'Flame lights', 'HERO'), C('The air spends only', 'ms', 'Few ms label', 'HERO'), C('In that time the fuel', 'boost', 'Mix-ignite-burn label', 'HERO')])
S('booster', '4', 'And there is a catch', 'STATEMENT', 'Statement', 'No moving parts, no standing start, booster first', [C('After that, it breathes', 'sub', 'Sub-line', 'STATEMENT')])
S('c6', '5', 'India already flew one', 'STATEMENT', 'Chapter', 'Chapter 04', tr='wipe', sfx='sub hit')
S('doc_pib', '5', 'On 7 September 2020', 'EVIDENCE', 'Doc', 'PIB document card: HSTDV flight 7 Sep 2020', [C('A solid rocket carried', 'a', 'Highlight 30 km', 'EVIDENCE'), C('Then the scramjet cruised', 'b', 'Highlight 20 s', 'EVIDENCE'), C('at roughly six times', 'c', 'Highlight six times', 'EVIDENCE')], asset='PIB PRID 1651956')
S('twenty', '5', 'In missile warfare, twenty seconds', 'STATEMENT', 'Statement', 'Twenty seconds is useless for a weapon', [C('A weapon needs an engine', 'sub', 'Sub-line', 'STATEMENT')])
S('c6b', '6', 'So DRDO went to the ground', 'STATEMENT', 'Chapter', 'Chapter 05', tr='wipe', sfx='sub hit')
S('tests', '6', 'In April 2025', 'DATA', 'TestBars', 'Run-time bars 2025, 2026 vs the 2020 flight', [C('In April 2025', 'apr', 'Apr 2025 bar', 'DATA', '1,000'), C('In January 2026', 'jan', 'Jan 2026 bar', 'DATA', '700'), C('And in May 2026', 'may', 'May 2026 bar', 'DATA', '1,200')])
S('rungs', '6', 'Think of it as three rungs', 'HERO', 'Rungs', 'HERO ladder: demonstrator, endurance, real missile', [C('The 2020 vehicle was a demonstrator', 'r1', 'Rung 1', 'HERO'), C('The ground tests are about endurance', 'r2', 'Rung 2', 'HERO'), C('The third rung', 'r3', 'Rung 3', 'HERO')])
S('doc_air', '6', 'Actively cooled means', 'EVIDENCE', 'Doc', 'AIR document card: May 2026 test details', [C('DRDO also says the combustor', 'a', 'Highlight 1,200 s', 'EVIDENCE'), C('indigenous liquid hydrocarbon fuel', 'b', 'Highlight fuel', 'EVIDENCE'), C('an advanced thermal barrier', 'c', 'Highlight coating', 'EVIDENCE'), C('Defence Minister Rajnath Singh', 'd', 'Highlight quote', 'EVIDENCE')], asset='News On AIR 10 May 2026')
S('c7', '7', 'Back to that gap', 'STATEMENT', 'Chapter', 'Chapter 06', tr='wipe', sfx='sub hit')
S('margin', '7', 'At the envisioned speed of 2', 'DATA', 'Margin', 'Bars: 1,000 km range vs 2,400 km of burn margin', [C('That is more than twice', 'a', '2,400 km bar', 'DATA', '2,400')])
S('heat', '7', 'The enemy is heat', 'STATEMENT', 'Statement', 'Heat over 1,000 C, cooled by its own fuel', [C('The combustor is exposed', 'sub', 'Sub-line', 'STATEMENT')])
S('notflight', '7', 'But notice what was tested', 'STATEMENT', 'Statement', 'Combustor, ground, controlled cell', [C('Vibration, changing altitude', 'sub', 'Sub-line', 'STATEMENT')])
S('c8', '8', 'If scramjets are this good', 'STATEMENT', 'Chapter', 'Chapter 07', tr='wipe', sfx='sub hit')
S('cards', '8', 'Russia says its Zircon', 'DATA', 'Cards', 'Four cards: India, Russia Zircon, USA, China glide', [C('The United States is developing', 'us', 'USA card', 'DATA'), C('China has tested', 'cn', 'China card', 'DATA'), C('Russia says its Zircon', 'ru', 'Russia card', 'DATA')])
S('hard', '8', 'Only a handful of countries', 'STATEMENT', 'Statement', 'Few have tried, several failed', [C('India is in a small', 'sub', 'Sub-line', 'STATEMENT')])
S('c9', '9', 'Be honest about the gap', 'STATEMENT', 'Chapter', 'Chapter 08', tr='wipe', sfx='sub hit')
S('check', '9', 'The engine must now be integrated', 'HERO', 'Checklist', 'HERO checklist', [C('It must then fly', 'fly', 'Not-yet tag', 'HERO'), C('No flight test of this missile', 'nf', 'Not-yet tag', 'HERO'), C('No service date has been given', 'ns', 'Not-yet tag', 'HERO')])
S('bm', '9', 'India\'s own history', 'STATEMENT', 'Statement', 'BrahMos itself took years', [C('That is how', 'sub', 'Sub-line', 'STATEMENT')] if False else [])
S('no', '9', 'So is it a Brahmastra', 'STATEMENT', 'Statement', 'Not yet. The name belongs to headlines', [C('The name belongs', 'sub', 'Sub-line', 'STATEMENT')])
S('watch', '9', 'Watch for three things next', 'EVIDENCE', 'Watch', 'Three watch cards', [C('A flight test with a booster', 'a', 'Card 1', 'EVIDENCE'), C('A full cruise at hypersonic', 'b', 'Card 2', 'EVIDENCE'), C('And an official service date', 'c', 'Card 3', 'EVIDENCE')])
S('fin', '9', 'Until those arrive, always ask', 'STATEMENT', 'Statement', 'Measured, announced or only imagined', [C('Subscribe to Orbis Report', 'sub', 'Sub-line', 'STATEMENT')])
S('src', '9', ('sec:%.1f' % (WS[-1]['e'] + 0.6)), 'EVIDENCE', 'Sources', 'Sources card', [C(('sec:%.1f' % (WS[-1]['e'] + 2.8)), 'a', 'Source lines', 'EVIDENCE')])
S('end', '9', ('sec:%.1f' % (VIDEO_END - 4.5)), 'STATEMENT', 'Finale', 'End card: Orbis Report logo and tagline', [], tr='wipe')

# key-term chips (bottom-left pills), each a real beat; text carries the spoken key term. (phrase, text)
CHIPS = []
STOP = set('a an the of and or if that to in on at is are was were be it its this these those for from by with as but so than then there their his her not no what which who how why when where while about into over after before also just only'.split())
def chip_text(toks):
    t = [x.strip(',.;:\u201c\u201d"') for x in toks[:12]]
    best, cur = [], []
    for x, raw in zip(t, toks[:12]):
        if norm(x) in STOP or re.search(r'[\d%]', x) or not norm(x): cur = []; continue
        cur.append(x)
        if raw.endswith(('.', '!', '?')): 
            if len(cur) > len(best): best = list(cur)
            cur = []; continue
        if len(cur) > len(best): best = list(cur)
        if len(cur) == 4: break
    if len(best) >= 2: return ' '.join(best[:4])
    t = t[:6]
    while len(t) > 2 and norm(t[-1]) in STOP: t.pop()
    return ' '.join(t)
def build():
    # resolve times in script order
    _last[0] = 0
    for s in SC:
        s['t0'] = T(s['anchor']) - (0 if s['anchor'] == s['anchor'] and isinstance(s['anchor'], tuple) else s['lead'])
        for c in s['cues']: c['t'] = T(c['anchor'])
    starts = [s['t0'] for s in SC]
    ends = starts[1:] + [VIDEO_END]
    scenes, rows = [], []
    # auto chips: fill any gap > 4.2 s between beats with a chip at the nearest sentence start, text = first words of that sentence
    beats = sorted([(s['t0'], s, None) for s in SC] + [(c['t'], s, c) for s in SC for c in s['cues']], key=lambda r: r[0])
    sent_starts = []
    i = 0
    for line in SCRIPT:
        for sent in re.split(r'(?<=[.!?:])\s+', line):
            toks = sent.split()
            if len(toks) >= 4 and not re.search(r'\d', ' '.join(toks[:6])): sent_starts.append((s2w(en2hi(i)), chip_text(toks), len(toks)))
            i += len(toks)
    extra = {}
    changed = True
    while changed:
        changed = False
        ts = sorted([b[0] for b in beats] + [e[0] for e in extra.values()]) if extra else sorted(b[0] for b in beats)
        ts = sorted(set(ts + [x for x in extra]))
        for a, b in zip(ts, ts[1:]):
            if b - a > 4.2:
                cand = [(abs(WS[w]['s'] - (a + 3.0)), w, txt) for w, txt, n in sent_starts if a + 1.8 < WS[w]['s'] < b - 1.2 and WS[w]['s'] not in extra]
                mid = a + (b - a) / 2
                if cand:
                    _, w, txt = min(cand); extra[WS[w]['s']] = (WS[w]['s'], txt)
                else:
                    wmid = min(range(len(WS)), key=lambda k: abs(WS[k]['s'] - mid))
                    ws12 = [x['w'] for x in WS[wmid:wmid + 14]]
                    txt = chip_text(ws12); ok = len([w for w in txt.split() if norm(w) not in STOP]) >= 2 and not re.search(r'[\d%]', txt)
                    extra[WS[wmid]['s']] = (WS[wmid]['s'], txt if ok else 'Key point')
                changed = True; break
    for s, a, b in zip(SC, starts, ends):
        f0, f1 = round(a * FPS), round(b * FPS)
        cues, chips = {}, []
        for c in s['cues']:
            if c['t'] < a - 0.25 or c['t'] >= b + 0.05: print('WARN cue outside scene', s['id'], c['key'], round(c['t'], 1), round(a, 1), round(b, 1))
            cues[c['key']] = max(0, round(c['t'] * FPS) - f0)
        for tc, txt in extra.values():
            if a <= tc < b: chips.append([max(0, round(tc * FPS) - f0), txt])
        scenes.append(dict(id=s['id'], comp=s['comp'], ch=s['ch'], from_=f0, dur=f1 - f0, cues=cues, chips=chips, tr=s['tr']))
    for tt, s, c in beats:
        i = widx(c['anchor'] if c else s['anchor'])
        words = ' '.join(w['w'] for w in WS[i:i + 7]).replace('|', '/')
        vis = (c['visual'] if c else s['visual']).replace('|', '/'); typ = (c['type'] if c and c['type'] else s['type']); on = (c['onscreen'] if c else s['onscreen']); tr = 'cut' if c else s['tr']
        if c and not vis.strip(): continue
        rows.append((tt, f"| {int(tt // 60)}:{tt % 60:04.1f} | {s['ch']} | {words}… | {vis} | {typ} | {s['comp']} | {s['asset'] or 'designed'} | {tr} | {(c['sfx'] if c else s['sfx']) or ''} | {s['gfx']} | {on} |"))
    for a, (tc, txt) in sorted(extra.items()):
        sc = next(s for s, x, y in zip(SC, starts, ends) if x <= tc < y)
        rows.append((tc, f"| {int(tc // 60)}:{tc % 60:04.1f} | {sc['ch']} | {txt}… | Key-term chip: {txt} | DATA | {sc['comp']} | designed | cut |  | yes | {txt.replace('|','/')} |"))
    rows.sort(key=lambda r: r[0])
    out = ['# Beat sheet: orb-06-brahmastra', 'Generated by tools/orb06/plan.py from words.json (do not edit by hand).', 'type: LITERAL | DATA | EVIDENCE | METAPHOR | MAP | ARCHIVE | STATEMENT | HERO', '',
           '| t | ch | words | visual | type | component | asset | transition | sfx | gfx | onscreen |', '|---|---|---|---|---|---|---|---|---|---|---|'] + [r[1] for r in rows]
    open(f'{EP}/beats.md', 'w').write('\n'.join(out) + '\n')
    ts = [r[0] for r in rows]; gaps = [(round(b - a, 1), round(a, 1)) for a, b in zip(ts, ts[1:]) if b - a > 5.0]
    print('scenes', len(scenes), 'beats', len(rows), 'chips', len(extra), 'max gap', round(max(b - a for a, b in zip(ts, ts[1:])), 1), 'gaps>5', gaps)
    json.dump({'fps': FPS, 'total': round(VIDEO_END * FPS), 'scenes': scenes}, open('src/orb06/plan.json', 'w'))
if __name__ == '__main__': build()
