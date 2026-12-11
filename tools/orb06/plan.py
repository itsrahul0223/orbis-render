# Orbis Report ep06 scene plan: one source of truth for src/orb06/plan.json (composition timeline) and the G4 beat sheet.
# Anchors are SCRIPT PHRASES; they are mapped onto the aligned words.json (faster-whisper on the English master) with difflib, so
# small transcription differences (digits, punctuation) do not break the plan.  anchor = 'phrase' | ('phrase', +seconds) | 'sec:123.4'
import json, re, difflib, sys
EP = 'ep/orb-06-brahmastra'; FPS = 30
WS = json.load(open(f'{EP}/words.json'))
SCRIPT = [p for p in open(f'{EP}/script.md', encoding='utf-8').read().split('\n') if p.strip() and not p.startswith('##')]
STOK = [w for line in SCRIPT for w in line.split()]
def norm(w): return re.sub(r'[^a-z0-9]', '', w.lower())
SN = [norm(w) for w in STOK]; WN = [norm(x['w']) for x in WS]
# numbers: script "3.6" -> "36"; whisper may say "3.6" -> "36" too. Map script idx -> whisper idx with SequenceMatcher blocks.
sm = difflib.SequenceMatcher(None, SN, WN, autojunk=False); MAP = {}
for a, b, n in sm.get_matching_blocks():
    for k in range(n): MAP[a + k] = b + k
KEYS = sorted(MAP)
def s2w(i):
    if i in MAP: return MAP[i]
    lo = max([k for k in KEYS if k < i], default=None); hi = min([k for k in KEYS if k > i], default=None)
    if lo is None: return MAP[hi]
    if hi is None: return MAP[lo]
    return round(MAP[lo] + (MAP[hi] - MAP[lo]) * (i - lo) / (hi - lo))
def find_phrase(ph, after=0):
    toks = [norm(w) for w in ph.split()]; toks = [t for t in toks if t]
    for i in range(after, len(SN) - len(toks) + 1):
        if SN[i:i + len(toks)] == toks: return i
    raise SystemExit(f'phrase not found in script: {ph!r} (after word {after})')
_last = [0]
def T(spec):
    off = 0.0
    if isinstance(spec, tuple): spec, off = spec
    if spec.startswith('sec:'): return float(spec[4:]) + off
    i = find_phrase(spec, _last[0]); _last[0] = i
    return WS[s2w(i)]['s'] + off
def widx(spec):
    if isinstance(spec, tuple): spec = spec[0]
    if spec.startswith('sec:'): return min(range(len(WS)), key=lambda i: abs(WS[i]['s'] - float(spec[4:])))
    return s2w(find_phrase(spec, 0))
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
S('hook_claim', '0', 'A few days ago', 'STATEMENT', 'Statement', 'Bigger brother of BrahMos, 1,000 km in 500 s: a DRDL scientist', [C('bigger brother of BrahMos', 'sub', 'Sub-line', 'STATEMENT')])
S('hook_q', '0', 'Headlines have started', 'STATEMENT', 'Statement', 'Headlines call it Brahmastra. How much is real?', [C('Let us separate', 'sub', 'Sub-line', 'STATEMENT')])
S('c1', '1', 'BrahMos is the supersonic cruise missile', 'STATEMENT', 'Chapter', 'Chapter 01', tr='wipe', sfx='sub hit')
S('speed', '1', 'It flies at roughly Mach', 'DATA', 'SpeedBars', 'Mach bars: sound, BrahMos 2.8, hypersonic 5+', [C('close to three times', 'b', 'Hypersonic bar', 'DATA', 'Mach 5'), C('Army, Navy and Air Force', 'svc', 'Service pills', 'EVIDENCE')])
S('ramjet', '1', 'Its engine is a ramjet', 'HERO', 'Engine', 'HERO ramjet cross-section: air squeezed and slowed below sound, fuel burns', [C('slows that air down', 'slow', 'Slowdown label', 'HERO'), C('Past that point', 'limit', 'Limit label', 'HERO'), C('uses the missile', 'burn', 'Burn glow', 'HERO')])
S('ramjet_need', '1', 'To go faster, you need', 'STATEMENT', 'Statement', 'To go faster, you need a different engine')
S('c2', '2', 'A scramjet is a supersonic combustion', 'STATEMENT', 'Chapter', 'Chapter 02', tr='wipe', sfx='sub hit')
S('scram', '2', 'The air stays supersonic', 'HERO', 'Engine', 'HERO scramjet: air stays supersonic, fuel burns in the flow, needs a booster', [C('lighting a match', 'match', 'Flame lights', 'HERO'), C('The air spends only', 'ms', 'Few ms label', 'HERO'), C('There is one more catch', 'boost', 'Booster label', 'HERO')])
S('few_ms', '2', 'In that time the fuel', 'STATEMENT', 'Statement', 'A few thousandths of a second to mix, ignite and burn')
S('booster', '2', 'There is one more catch', 'STATEMENT', 'Statement', 'No moving parts, no standing start, booster first', [C('After that, it breathes', 'sub', 'Sub-line', 'STATEMENT')])
S('c3', '3', 'India\'s road to this engine', 'STATEMENT', 'Chapter', 'Chapter 03', tr='wipe', sfx='sub hit')
S('doc_pib', '3', 'On 7 September 2020', 'EVIDENCE', 'Doc', 'PIB document card: HSTDV flight 7 Sep 2020', [C('A solid rocket carried', 'a', 'Highlight 30 km', 'EVIDENCE'), C('Then the scramjet took over', 'b', 'Highlight 20 s', 'EVIDENCE'), C('at roughly six times', 'c', 'Highlight six times', 'EVIDENCE')], asset='PIB PRID 1651956')
S('twenty', '3', 'Twenty seconds proved the idea', 'STATEMENT', 'Statement', 'Twenty seconds proved the idea, not a weapon', [C('A weapon needs an engine', 'sub', 'Sub-line', 'STATEMENT')])
S('c4', '4', 'That is exactly what the next tests', 'STATEMENT', 'Chapter', 'Chapter 04', tr='wipe', sfx='sub hit')
S('tests', '4', 'In April 2025', 'DATA', 'TestBars', 'Run-time bars 2025, 2026 vs the 2020 flight', [C('In April 2025', 'apr', 'Apr 2025 bar', 'DATA', '1,000'), C('In January 2026', 'jan', 'Jan 2026 bar', 'DATA', '700'), C('Then in May 2026', 'may', 'May 2026 bar', 'DATA', '1,200')])
S('doc_air', '4', 'Actively cooled means', 'EVIDENCE', 'Doc', 'AIR document card: May 2026 test details', [C('DRDO also says', 'a', 'Highlight 1,200 s', 'EVIDENCE'), C('indigenous liquid hydrocarbon fuel', 'b', 'Highlight fuel', 'EVIDENCE'), C('an advanced thermal barrier', 'c', 'Highlight coating', 'EVIDENCE'), C('Defence Minister Rajnath Singh', 'd', 'Highlight quote', 'EVIDENCE')], asset='News On AIR 10 May 2026')
S('notflight', '4', 'Notice what was tested', 'STATEMENT', 'Statement', 'Combustor, ground, controlled cell, not a missile in flight', [C('It was not a missile', 'sub', 'Sub-line', 'STATEMENT')])
S('c5', '5', 'Now the maths', 'STATEMENT', 'Chapter', 'Chapter 05', tr='wipe', sfx='sub hit')
S('math', '5', 'If the missile covers', 'DATA', 'MathCards', 'Three math cards: 2 km/s, 7,200 km/h, Mach 6', [C('that is 2 kilometres per second', 'a', '2 km/s', 'DATA', '2'), C('about 7,200 kilometres per hour', 'b', '7,200 km/h', 'DATA', '7,200'), C('around Mach 6', 'c', 'Mach 6', 'DATA', '6')])
S('race', '5', 'BrahMos at Mach 2.8 moves', 'HERO', 'Race', 'HERO race: BrahMos ~17 min vs <9 min over 1,000 km', [C('it would need about 17 minutes', 'a', 'Race starts', 'HERO', '17'), C('The new missile would need', 'b', 'Under 9 label', 'HERO', '9')])
S('label', '5', 'Remember the label, though', 'STATEMENT', 'Statement', 'Envisioned specifications, not shown in flight', [C('DRDL scientist', 'sub', 'Sub-line', 'STATEMENT')])
S('c6', '6', 'Nobody has shown them in flight', 'STATEMENT', 'Chapter', 'Chapter 06', tr='wipe', sfx='sub hit')
S('window', '6', 'A defence system has a short window', 'HERO', 'Window', 'HERO: detect/decide/intercept window shrinks; low flight hides behind horizon', [C('Speed shrinks that window', 'shrink', 'Window shrinks', 'HERO'), C('Add a low flight altitude', 'low', 'Low track', 'HERO'), C('horizon hides it', 'hor', 'Horizon', 'HERO')])
S('notmagic', '6', 'This is not magic', 'STATEMENT', 'Statement', 'Hard to stop, not impossible, nothing unstoppable', [C('What speed really buys', 'sub', 'Sub-line', 'STATEMENT')])
S('cards', '6', 'India is not alone', 'DATA', 'Cards', 'Four cards: India, Russia Zircon, USA, China glide', [C('Russia has fielded', 'ru', 'Russia card', 'DATA'), C('The United States is developing', 'us', 'USA card', 'DATA'), C('China has tested', 'cn', 'China card', 'DATA')])
S('hard', '6', 'Scramjets are attractive', 'STATEMENT', 'Statement', 'Attractive, difficult, few have tried', [C('Only a handful', 'sub', 'Sub-line', 'STATEMENT')])
S('c8', '7', 'Here is how to read the news', 'STATEMENT', 'Chapter', 'Chapter 07', tr='wipe', sfx='sub hit')
S('ledger', '7', 'The test dates and durations', 'EVIDENCE', 'Ledger', 'Ledger: measured / announced / projected / nickname', [C('The 7 September 2020 flight', 'a', 'Announced row', 'EVIDENCE'), C('The 1,000 kilometres in 500 seconds figure', 'p', 'Projected row', 'EVIDENCE'), C('The name Brahmastra is', 'n', 'Nickname row', 'EVIDENCE')])
S('ask', '7', 'Always ask whether', 'STATEMENT', 'Statement', 'Measured, announced or only imagined?', [C('Always ask whether', 'sub', 'Sub-line', 'STATEMENT')])
S('c9', '8', 'Be honest about the gap', 'STATEMENT', 'Chapter', 'Chapter 08', tr='wipe', sfx='sub hit')
S('check', '8', 'The engine must now be integrated', 'HERO', 'Checklist', 'HERO checklist: ground test done; booster/guidance, flights, flight test, service date open', [C('It must then fly', 'fly', 'Not-yet tag', 'HERO'), C('No flight test of this missile', 'nf', 'Not-yet tag', 'HERO'), C('No service date has been given', 'ns', 'Not-yet tag', 'HERO')])
S('bm', '8', 'India\'s own history', 'STATEMENT', 'Statement', 'BrahMos itself took years', [C('That is how', 'sub', 'Sub-line', 'STATEMENT')] if False else [])
S('no', '8', 'So is it a Brahmastra', 'STATEMENT', 'Statement', 'Not yet. The name belongs to headlines', [C('The name belongs', 'sub', 'Sub-line', 'STATEMENT')])
S('real', '8', 'But the real story is quieter', 'STATEMENT', 'Statement', 'Twenty minutes of heat survived', [C('shows India has made real', 'sub', 'Sub-line', 'STATEMENT')])
S('watch', '8', 'Watch for three things next', 'EVIDENCE', 'Watch', 'Three watch cards', [C('A flight test with a booster', 'a', 'Card 1', 'EVIDENCE'), C('A full cruise at hypersonic', 'b', 'Card 2', 'EVIDENCE'), C('And an official service date', 'c', 'Card 3', 'EVIDENCE')])
S('fin', '8', 'Until those arrive', 'STATEMENT', 'Statement', 'Treat 500 seconds as a promise, not a fact', [C('Subscribe to Orbis Report', 'sub', 'Sub-line', 'STATEMENT')])
S('src', '8', ('sec:%.1f' % (WS[-1]['e'] + 0.6)), 'EVIDENCE', 'Sources', 'Sources card', [C(('sec:%.1f' % (WS[-1]['e'] + 2.8)), 'a', 'Source lines', 'EVIDENCE')])
S('end', '8', ('sec:%.1f' % (VIDEO_END - 4.5)), 'STATEMENT', 'Finale', 'End card: Orbis Report logo and tagline', [], tr='wipe')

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
            if len(toks) >= 4 and not re.search(r'\d', ' '.join(toks[:6])): sent_starts.append((s2w(i), chip_text(toks), len(toks)))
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
