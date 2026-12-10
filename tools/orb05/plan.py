# Orbis Report ep05 scene plan: one source of truth for src/orb05/plan.json (composition timeline) and the G4 beat sheet.
# Anchors are SCRIPT PHRASES; they are mapped onto the aligned words.json (faster-whisper on the English master) with difflib, so
# small transcription differences (digits, punctuation) do not break the plan.  anchor = 'phrase' | ('phrase', +seconds) | 'sec:123.4'
import json, re, difflib, sys
EP = 'ep/orb-05-el-nino'; FPS = 30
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
# ---------------- 0 · HOOK ----------------
S('hook_oni', '0', 'A patch of the Pacific', 'HERO', 'OniChart', 'The real NOAA ONI line 1950 to 2026 draws across the screen', [C(('A patch of the Pacific', 0.8), 'draw', 'Line draws', 'DATA', '1950 to 2026')], asset=ONI, sfx='low drone + whoosh')
S('hook_un', '0', 'The UN Secretary-General', 'EVIDENCE', 'Quote', 'UN quote card: planetary pressure cooker', [C(('The UN Secretary-General', 2.4), 'who', 'Name and role card', 'EVIDENCE', 'António Guterres')], asset='UN SG, 3 Dec 2026')
S('hook_oni2', '0', 'And NOAA\'s measured index', 'HERO', 'OniChart', 'The line reaches 2026: +2.73 lights up above the 2015-16 and 1997-98 peaks', [C('just hit', 'now', 'Red tip pulses; +2.73 odometer', 'DATA', '+2.73'), C('beating 2015\'s', 'm15', '2015-16 peak line +2.59', 'DATA', '+2.59'), C('and 1997\'s', 'm97', '1997-98 peak line +2.37', 'DATA', '+2.37')], asset=ONI, sfx='riser into hit')
S('hook_stat', '0', 'On 3 December 2026', 'DATA', 'StatCards', 'Three stat cards: 3.6°C forecast, +2.73 measured, ~100% odds', [C('World Meteorological Organization', 'a', '3.6°C card', 'DATA', '3.6'), C('put the odds', 'b', '+2.73 card', 'DATA', '2.73'), C('close to 100 percent', 'c', '100% card', 'DATA', '100')], asset='WMO, NOAA', tr='zoom')
S('hook_gov', '0', 'Governments are already', 'STATEMENT', 'Statement', 'Governments are already declaring states of emergency; the peak has not even arrived', [C('and the peak has', 'sub', 'Sub-line', 'STATEMENT')])
S('hook_q', '0', 'So what is hiding', 'STATEMENT', 'Statement', 'Kinetic question: what is hiding in the ocean that can reach your grocery shelf?', [C('The answer starts', 'sub', 'Sub-line: water you cannot see', 'STATEMENT')])
# ---------------- 1 · THE ENGINE UNDER THE PACIFIC ----------------
S('ch1_card', '1', 'Normally, trade winds', 'STATEMENT', 'Chapter', 'Chapter card 01: the engine under the Pacific', tr='wipe', sfx='sub hit')
S('ch1_walker', '1', ('Normally, trade winds', 3.2), 'HERO', 'Walker', 'HERO cross-section: trade winds push warm water west; the thermocline tilts; then the winds weaken and the warm water slides east', [
    C('Cold water rises', 'cold', 'Cold water rises off South America', 'METAPHOR'), C('That tilt in the ocean', 'tilt', 'Tilt tag', 'METAPHOR'), C('those winds weaken', 'weak', 'Winds weaken; warm water slides east', 'HERO')], asset='schematic', sfx='whoosh')
S('ch1_map', '1', 'NOAA\'s standard yardstick', 'MAP', 'PacificMap', 'Pacific map: the Niño boxes light up, the warm pool drifts east', [
    C('tracks a box', 'b34', 'Niño three point four box', 'MAP', '+2.73'), C('Closer to South America', 'warm', 'Warm pool slides east', 'MAP'), C('in the Niño three box', 'b3', 'Niño 3 box +3.6', 'MAP', '3.6'), C('hugging the coast', 'b12', 'Peru coast box +4.4', 'MAP', '4.4')], asset='NOAA region definitions')
S('ch1_doc', '1', 'with sea surface anomalies', 'EVIDENCE', 'Doc', 'Document card: NOAA ENSO Diagnostic Discussion, 12 Nov 2026', [C(('with sea surface anomalies', 1.0), 'h0', 'Highlighter on strong-to-very strong', 'EVIDENCE'), C(('with sea surface anomalies', 2.6), 'h1', 'Highlighter on 4.0°C', 'EVIDENCE', '4.0')], asset='NOAA CPC 12 Nov 2026')
S('ch1_loop', '1', 'The mechanism feeds itself', 'STATEMENT', 'Statement', 'Weaker winds, warmer water, weaker winds: the feedback loop', [C('Meteorologists call that loop', 'sub', 'Sub-line', 'STATEMENT')])
S('ch1_sub', '1', 'And that is only the surface', 'HERO', 'Walker', 'HERO: below the surface a heat plume more than 8°C above average lights up', [C('Below it', 'plume', 'Subsurface plume glows', 'HERO', '8')], asset='schematic')
# ---------------- 2 · WHY THIS ONE BREAKS THE SCALE ----------------
S('ch2_card', '2', 'El Niño returns irregularly', 'STATEMENT', 'Chapter', 'Chapter card 02: why this one breaks the scale', tr='wipe', sfx='sub hit')
S('ch2_start', '2', 'This one began', 'STATEMENT', 'Statement', 'Began June 2026. Very strong by August to October.', [C('By August to October', 'sub', 'Sub-line', 'STATEMENT')])
S('ch2_ladder', '2', 'WMO\'s official categories', 'DATA', 'Ladder', 'Category ladder: nothing above very strong, Saulo quote', [C('stop at very strong', 'top', 'Nothing above very strong', 'DATA'), C('we are running out', 'sup', 'Saulo: running out of superlatives', 'EVIDENCE')], asset='WMO')
S('ch2_rank', '2', 'NOAA gives better than even', 'HERO', 'RankBars', 'HERO: five strongest El Niños since 1950, 2026 tops them all', [C('historic El Niño', 'r0', '2026 bar +2.73', 'DATA', '2.73'), C('one stronger than every', 'r1', '2015-16 bar', 'DATA'), C('back to 1950', 'r2', '1997-98 bar', 'DATA')], asset=ONI)
S('ch2_doc', '2', 'Here is the part that stands out', 'EVIDENCE', 'Doc', 'Document card: WMO news release, 3 Dec 2026', [C(('Here is the part that stands out', 1.5), 'h0', 'Highlighter on near 100%', 'EVIDENCE'), C('Its numbers', 'h1', 'Highlighter on 90% / 80%', 'EVIDENCE'), C(('Its numbers', 4.0), 'h2', 'Highlighter on record 3.6', 'EVIDENCE', '3.6')], asset='WMO 3 Dec 2026')
S('ch2_prob', '2', 'about 100 percent through March', 'DATA', 'ProbTimeline', 'Probability bars Dec to May: ~100%, 90%, 80%', [C('about 100 percent through March', 'p1', '~100% bar', 'DATA', '100'), C('90 percent for February', 'p2', '90% bar', 'DATA', '90'), C('80 percent for March', 'p3', '80% bar', 'DATA', '80'), C('If those odds hold', 'never', 'Tag: never issued before', 'STATEMENT')], asset='WMO')
S('ch2_linger', '2', 'does not fade after Christmas', 'STATEMENT', 'Statement', 'This event does not fade after Christmas. It lingers.', [C('It lingers', 'sub', 'Sub-line with probabilities', 'STATEMENT')])
S('ch2_two', '2', 'If you have seen two different', 'STATEMENT', 'Statement', 'Two numbers in the headlines. Both are real.', [C('here is why', 'sub', 'Sub-line', 'STATEMENT')])
S('ch2_cmp', '2', 'The 3.6 is WMO\'s forecast', 'DATA', 'StatCards', 'Two cards: WMO 3.6°C winter forecast (whole region) vs NOAA +2.73 measured (Niño three point four)', [C('The 3.6 is', 'a', '3.6 card', 'DATA', '3.6'), C('NOAA\'s plus 2.73', 'b', '+2.73 card', 'DATA', '2.73')], asset='WMO, NOAA')
# ---------------- 3 · A PLANET WITH A FEVER ----------------
S('ch3_card', '3', 'Those ocean numbers look distant', 'STATEMENT', 'Chapter', 'Chapter card 03: a planet with a fever', tr='wipe', sfx='sub hit')
S('ch3_doc', '3', 'Global daily temperature records', 'EVIDENCE', 'Doc', 'Document card: WMO / Down To Earth: records since 18 Nov, +2°C first time', [C(('Global daily temperature records', 1.0), 'h0', 'Highlighter on records since 18 Nov', 'EVIDENCE', '18'), C('crossed 2 degrees', 'h1', 'Highlighter on 2°C', 'EVIDENCE', '2')], asset='WMO, Down To Earth')
S('ch3_heat', '3', 'That should sound familiar', 'HERO', 'HeatYears', 'HERO thermometer to +2°C; years chain 2023, 2024, 2026, 2027', [C('The last El Niño', 'th', 'Thermometer rises, +2°C odometer', 'HERO', '2'), C('2023, the second hottest', 'y23', '2023 second hottest', 'DATA', '2023'), C('and then 2024', 'y24', '2024 hottest', 'DATA', '2024'), C('WMO now says 2026', 'y26', '2026 on track', 'DATA', '2026'), C('and that El Niño will add', 'y27', '2027 hotter', 'DATA', '2027')], asset='WMO', sfx='riser')
S('ch3_peak', '3', 'And the peak is still ahead', 'DATA', 'MonthlyPeak', 'Column chart: WMO forecast Dec 3.7, Jan 3.8, Feb 3.4', [C('about 3.7', 'd', 'December column', 'DATA', '3.7'), C('3.8 in January', 'j', 'January column', 'DATA', '3.8'), C('and 3.4', 'f', 'February column', 'DATA', '3.4')], asset='WMO')
# ---------------- 4 · FLOODS, FIRES AND FAILING RAIN ----------------
S('ch4_card', '4', 'So where does all that heat go', 'STATEMENT', 'Chapter', 'Chapter card 04: floods, fires and failing rain', tr='wipe', sfx='sub hit')
S('ch4_stone', '4', ('So where does all that heat go', 3.4), 'STATEMENT', 'Statement', 'A stone dropped in a pond: drought in some regions, floods in others (Saulo)', [C('The ripples are drought', 'sub', 'Sub-line: Saulo', 'STATEMENT')])
S('ch4_globe1', '4', 'Across the Pacific, that stone', 'HERO', 'ImpactGlobe', 'HERO globe turns to Peru and Ecuador: torrential rain turned into flooding', [C('Torrential rain turned', 'ec', 'Pin: Peru and Ecuador', 'MAP')], asset='WMO, Al Jazeera')
S('ch4_ec', '4', 'In Ecuador alone', 'EVIDENCE', 'StatCards', 'Stat cards: 47,000 people affected, 34 deaths in Ecuador', [C('about 47,000', 'a', '47,000 card', 'EVIDENCE', '47,000'), C('34 deaths', 'b', '34 card', 'EVIDENCE', '34')], asset='Al Jazeera 3 Dec 2026')
S('ch4_globe2', '4', 'Powerful storms and king tides', 'HERO', 'ImpactGlobe', 'HERO globe: California, then across the ocean to Indonesia, the Bay of Bengal and India', [C('Powerful storms', 'ca', 'Pin: California', 'MAP'), C('Unprecedented wildfires', 'id', 'Pin: Indonesia wildfires', 'MAP'), C('Cyclone activity', 'bb', 'Pin: Bay of Bengal', 'MAP'), C('And India\'s southwest monsoon', 'in', 'Pin: India monsoon', 'MAP')], asset='WMO, Down To Earth')
S('ch4_next', '4', 'Different places, one cause', 'STATEMENT', 'Statement', 'Different places. One cause. Next on the list: your grocery bill.', [C('And the next place', 'sub', 'Sub-line', 'STATEMENT')])
# ---------------- 5 · WHEN A MONSOON BECOMES A GLOBAL PROBLEM ----------------
S('ch5_card', '5', 'That shortfall in India', 'STATEMENT', 'Chapter', 'Chapter card 05: when a monsoon becomes a global problem', tr='wipe', sfx='sub hit')
S('ch5_india', '5', ('That shortfall in India', 3.4), 'HERO', 'IndiaMonsoon', 'HERO India map dries out; rainfall gauge falls to 85-90% of normal', [C('The southwest monsoon delivers', 'dry', 'Map dries out', 'HERO')], asset='Newsweek / Maycock')
S('ch5_quote', '5', 'and one climate scientist', 'EVIDENCE', 'Quote', 'Quote card: Amanda Maycock, University of Leeds', [C(('and one climate scientist', 3.0), 'who', 'Name card', 'EVIDENCE', 'Amanda Maycock')], asset='Newsweek, 26 Sep 2026')
S('ch5_rice', '5', 'Rice is the pressure point', 'MAP', 'RiceMap', 'Asia map: India, Thailand and Vietnam light up; reservoirs and foodgrain buffers', [C('India, Thailand and Vietnam', 'in', 'India highlights', 'MAP'), C('Thailand and Vietnam', 'th', 'Thailand highlights', 'MAP'), C('and Vietnam are', 'vn', 'Vietnam highlights', 'MAP'), C('When a monsoon weakens', 'buf', 'Buffer cards: reservoirs, stored foodgrain', 'STATEMENT')], asset='Newsweek')
# ---------------- 6 · THE GROCERY BILL ----------------
S('ch6_card', '6', 'This is where a weather event', 'STATEMENT', 'Chapter', 'Chapter card 06: the grocery bill', tr='wipe', sfx='sub hit')
S('ch6_food', '6', ('This is where a weather event', 3.6), 'HERO', 'FoodBars', 'HERO bars: FAO highest since 2022; mid-teens % (Mohaddes); ~16% (Goldman)', [C('FAO says world food prices', 'fao', 'FAO card', 'DATA', '2022'), C('Cambridge economist', 'a', 'Mohaddes bar', 'DATA', '15'), C('Goldman Sachs estimated', 'b', 'Goldman bar 16%', 'DATA', '16')], asset='Newsweek', sfx='riser')
S('ch6_lag', '6', 'Chocolate and sugar are expected', 'DATA', 'LagBar', 'Chocolate and sugar first; coffee and palm oil lag 3 to 16 months', [C('Chocolate and sugar', 'first', 'Chocolate, sugar chips', 'DATA'), C('Coffee and palm oil', 'lag', 'Lag bar 3 to 16 months', 'DATA', '16')], asset='Newsweek')
S('ch6_doc', '6', 'The most severe effects', 'EVIDENCE', 'Doc', 'Document card: Newsweek, 26 Sep 2026: regional severity', [C(('The most severe effects', 0.8), 'h0', 'Highlighter on South Asia, Southeast Asia, Western Africa', 'EVIDENCE'), C('Experts expect the United States', 'h1', 'Highlighter on US avoids shortages', 'EVIDENCE')], asset='Newsweek')
S('ch6_first', '6', 'But higher grocery receipts', 'STATEMENT', 'Statement', 'Higher grocery receipts are only the opening shock.', [C('only the opening', 'sub', 'Accent', 'STATEMENT')])
# ---------------- 7 · THE BILL THAT ARRIVES LATER ----------------
S('ch7_card', '7', 'Even after the Pacific cools', 'STATEMENT', 'Chapter', 'Chapter card 07: the bill that arrives later', tr='wipe', sfx='sub hit')
S('ch7_doc', '7', ('Even after the Pacific cools', 3.2), 'EVIDENCE', 'Doc', 'Document card: Dartmouth, Science 2023', [C('cost the global economy', 'h0', 'Highlighter on $4.1T', 'EVIDENCE', '4.1'), C('over the following five years', 'h1', 'Highlighter on $5.7T', 'EVIDENCE', '5.7')], asset='Science 2023, NSF')
S('ch7_cost', '7', 'The 1997 to 1998 El Niño', 'HERO', 'CostBars', 'HERO bars: $4.1T (1982-83) vs $5.7T (1997-98); 14-year slowdown', [C('The 1997 to 1998', 'b', '$5.7T bar', 'DATA', '5.7'), C('The growth slowdown', 'tail', '14 years', 'DATA', '14')], asset='Science 2023, NSF', sfx='riser')
S('ch7_dots', '7', 'On health', 'DATA', 'DotGrid', 'Dot grid: 450,000 heat deaths could be exceeded; model estimate stamp', [C('could exceed 450,000', 'fill', 'Dots fill to 450,000', 'DATA', '450,000'), C('That is a model estimate', 'est', 'Stamp: model estimate, not a count', 'STATEMENT')], asset='Newsweek / Greenstone')
S('ch7_change', '7', 'So how much of this can still', 'STATEMENT', 'Statement', 'So how much of this can still be changed?', [C('can still be changed', 'sub', 'Accent', 'STATEMENT')])
# ---------------- 8 · THE WARNING WITH A DATE ON IT ----------------
S('ch8_card', '8', 'The peak has not even arrived yet', 'STATEMENT', 'Chapter', 'Chapter card 08: the warning with a date on it', tr='wipe', sfx='sub hit')
S('ch8_outlook', '8', ('The peak has not even arrived yet', 3.0), 'HERO', 'Outlook', 'HERO timeline Dec to Jun: peak in December and January, weakens in early 2027, effects continue', [C('Temperatures crest', 'peak', 'Peak window glows', 'HERO'), C('NOAA expects El Niño', 'weak', 'Weakens in early 2027', 'DATA'), C('and WMO says the disruption', 'tail', 'Effects continue', 'DATA')], asset='NOAA, WMO')
S('ch8_watch', '8', 'Three things will tell us', 'EVIDENCE', 'Watch', 'Three watch cards: NOAA 10 Dec update, WMO monthly bulletins, FAO food price index', [C('NOAA\'s next update', 'w1', 'Card: NOAA 10 Dec', 'EVIDENCE', '10'), C('WMO\'s monthly bulletins', 'w2', 'Card: WMO monthly', 'EVIDENCE'), C('And the FAO food price index', 'w3', 'Card: FAO index', 'EVIDENCE')], asset='NOAA, WMO, FAO')
S('ch8_notice', '8', 'Saulo\'s point is the useful', 'EVIDENCE', 'Quote', 'Quote card: Saulo, accurate forecasts gave months of notice', [C(('Saulo\'s point is the useful', 4.0), 'who', 'Name card', 'EVIDENCE', 'Celeste Saulo')], asset='WMO 3 Dec 2026')
S('fin_q', '8', 'This was not a surprise', 'STATEMENT', 'Statement', 'This was not a surprise. It is a warning with a date on it.', [C('The only open question', 'sub', 'Sub-line', 'STATEMENT')])
S('src', '8', ('sec:%.1f' % (WS[-1]['e'] + 0.6)), 'EVIDENCE', 'Sources', 'Sources card', [C(('sec:%.1f' % (WS[-1]['e'] + 2.8)), 'a', 'Source lines', 'EVIDENCE'), C(('sec:%.1f' % (WS[-1]['e'] + 5.2)), 'b', 'More sources', 'EVIDENCE'), C(('sec:%.1f' % (WS[-1]['e'] + 7.0)), 'c', 'More sources', 'EVIDENCE'), C(('sec:%.1f' % (WS[-1]['e'] + 8.6)), 'd', 'AI voice note', 'EVIDENCE')], asset='sources')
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
    out = ['# Beat sheet: orb-05-el-nino', 'Generated by tools/orb05/plan.py from words.json (do not edit by hand).', 'type: LITERAL | DATA | EVIDENCE | METAPHOR | MAP | ARCHIVE | STATEMENT | HERO', '',
           '| t | ch | words | visual | type | component | asset | transition | sfx | gfx | onscreen |', '|---|---|---|---|---|---|---|---|---|---|---|'] + [r[1] for r in rows]
    open(f'{EP}/beats.md', 'w').write('\n'.join(out) + '\n')
    ts = [r[0] for r in rows]; gaps = [(round(b - a, 1), round(a, 1)) for a, b in zip(ts, ts[1:]) if b - a > 5.0]
    print('scenes', len(scenes), 'beats', len(rows), 'chips', len(extra), 'max gap', round(max(b - a for a, b in zip(ts, ts[1:])), 1), 'gaps>5', gaps)
    json.dump({'fps': FPS, 'total': round(VIDEO_END * FPS), 'scenes': scenes}, open('src/orb05/plan.json', 'w'))
if __name__ == '__main__': build()
