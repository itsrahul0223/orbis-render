# Science Today ep02 — scene plan: one source of truth for the composition timeline (src/st02/plan.json) and the G4 beat sheet (ep/.../beats.md).
# Every scene and cue is anchored to a spoken word (words.json, forced from the English master) or to a time ('sec:445.0').
import json, re

EP = 'ep/st-02-indian-ocean-geoid-low'
FPS = 30
WS = json.load(open(f'{EP}/words.json'))
VIDEO_END = 482.0  # long profile needs >= 480 s; English narration ends at ~439 s, Hindi track is time-fitted to the video


def at(a):
    return a if isinstance(a, int) else None


def t(a):
    if isinstance(a, str) and a.startswith('sec:'): return float(a[4:])
    return WS[a]['s']


def wi(a):
    if isinstance(a, str):
        s = float(a[4:]); return min(range(len(WS)), key=lambda i: abs(WS[i]['s'] - s))
    return a


SC = []


def S(sid, ch, anchor, typ, comp, visual, cues=(), tr='cut', asset='', sfx='', gfx='yes', onscreen='', lead=0.12):
    SC.append(dict(id=sid, ch=ch, anchor=anchor, type=typ, comp=comp, visual=visual, cues=list(cues), tr=tr, asset=asset, sfx=sfx, gfx=gfx, onscreen=onscreen, clip=None, lead=lead))


def C(anchor, key, visual, typ=None, onscreen='', sfx=''):
    return dict(anchor=anchor, key=key, visual=visual, type=typ, onscreen=onscreen, sfx=sfx)


SC_CHIPS = []
EG = 'EGM2008 geoid (NGA) via PROJ-data grid'
# ---------------- 0 · HOOK ----------------
S('hook_globe', '0', 0, 'HERO', 'HeroGlobe', 'Real EGM2008 geoid on a turning globe: the blue pocket south of India slides into view', [
    C(2, 'turn', 'Globe swings to the Indian Ocean', 'MAP'),
    C(5, 'kk', 'Kanyakumari dot + 1,200 km dashed ring', 'MAP', '≈ 1,200 km'),
    C(11, 'x1', 'Indian Ocean label pulses', 'MAP'),
    C(19, 'min', 'White marker on the lowest point; legend', 'DATA', '106 m'),
], asset=EG, sfx='low drone + whoosh')
S('hook_map', '0', 25, 'MAP', 'FlatMap', 'Flat map, plain blue sea: a ship crosses; nothing looks wrong', [
    C(27, 'kk', 'Kanyakumari anchors the map', 'MAP'),
    C(45, 'field', 'The hidden geoid colour field blooms across the ocean', 'MAP'),
    C(54, 'area', 'White −90 m contour draws: ≈ 3.1 million km²', 'DATA', '3 million km²'),
    C(63, 'min', 'Size comparison tag: about the size of India', 'DATA'),
], asset=EG, tr='zoom')
S('hook_q', '0', 78, 'STATEMENT', 'Statement', 'Kinetic question: how can a planet of rock and iron carry a dent in its ocean?', [
    C(86, 'x', 'Question words rise', 'STATEMENT'), C(104, 'hid', 'Sub-line: what is hiding deep below it?', 'STATEMENT')])
# ---------------- 1 · A DENT YOU CANNOT SEE ----------------
S('ch1_card', '1', 111, 'STATEMENT', 'Chapter', 'Chapter card 01 — A dent you cannot see', tr='wipe', sfx='sub hit')
S('ch1_myth', '1', 123, 'STATEMENT', 'Statement', 'Not a giant bowl: waves still roll, tides still rise and fall', [
    C(131, 'bowl', 'Bowl struck through', 'STATEMENT'), C(143, 'waves', 'Sub-line: waves and tides', 'STATEMENT')])
# ---------------- 2 · WHAT THE GEOID REALLY IS ----------------
S('ch2_card', '2', 153, 'STATEMENT', 'Chapter', 'Chapter card 02 — What the geoid really is', tr='wipe', sfx='sub hit')
S('ch2_strip', '2', 163, 'METAPHOR', 'StripAway', 'Water covers the whole Earth; winds, tides and currents are struck away; the geoid remains', [
    C(172, 'water', 'A water-covered globe fades in', 'METAPHOR'), C(188, 'winds', 'Winds struck out', 'METAPHOR', 'winds'),
    C(190, 'tides', 'Tides struck out', 'METAPHOR', 'tides'), C(192, 'cur', 'Currents struck out', 'METAPHOR', 'currents'), C(194, 'geoid', 'What remains: the geoid', 'STATEMENT')])
S('ch2_ellip', '2', 201, 'HERO', 'EllipsoidDiagram', 'HERO: smooth reference ellipsoid vs the lumpy geoid; bulge over dense rock, sag over light rock', [
    C(205, 'ell', 'Dashed ellipsoid draws', 'METAPHOR'), C(211, 'geoid', 'Blue geoid line traces the planet', 'METAPHOR'),
    C(222, 'lumpy', 'Real Earth is lumpy: the line wobbles', 'METAPHOR'), C(228, 'bulge', 'Bulge over dense rock', 'METAPHOR'), C(243, 'sink', 'Sag over lighter, hotter rock', 'METAPHOR')])
S('ch2_stat', '2', 254, 'DATA', 'StatCards', 'Big numbers: 50 mGal weaker, 0.005 % of normal pull', [
    C(264, 'a', '50 mGal rises', 'DATA', '50 mGal'), C(270, 'b', '0.005 % rises', 'DATA', '0.005 %')], asset='Rao & Silpa 2023')
S('ch2_prof', '2', 281, 'DATA', 'Profile', 'Real EGM2008 profile along 4.7°N draws; the dip to −106.9 m is marked', [
    C(283, 'draw', 'Profile line draws west to east', 'DATA'), C(298, 'dip', 'Marker at −106.9 m, 78.75°E', 'DATA', '106 m')], asset=EG)
S('ch2_real', '2', 304, 'STATEMENT', 'Statement', 'A dent in gravity, not a visible pit in the water', [
    C(308, 'x', 'Statement rises', 'STATEMENT'), C(313, 'y', 'Key words gold', 'STATEMENT')])
S('ch2_prof2', '2', 323, 'DATA', 'Profile', 'Same profile flattens to true scale: 106 m over a thousand km is too gentle to see', [
    C(324, 'draw', 'Profile redraws', 'DATA'), C(328, 'slope', 'Tag: vertical scale exaggerated', 'DATA'), C(337, 'true', 'Squashes to true scale', 'HERO', 'true scale'), C(346, 'dip', 'Satellites can still measure it', 'DATA')], asset=EG)
S('ch2_ref', '2', 359, 'STATEMENT', 'Statement', 'The geoid is the true reference for height: “metres above sea level” depends on a gravity model', [
    C(366, 'x', 'Statement rises', 'STATEMENT'), C(374, 'sea', 'Sub-line: height on every map', 'STATEMENT')])
# ---------------- 3 · FROM SHIP TRACKS TO SATELLITES ----------------
S('ch3_card', '3', 409, 'STATEMENT', 'Chapter', 'Chapter card 03 — From ship tracks to satellites', tr='wipe', sfx='sub hit')
S('ch3_ship', '3', 417, 'ARCHIVE', 'ShipYear', 'Illustrated survey ship; 1948 and the name Vening Meinesz', [
    C(417, 'year', '1948 odometer', 'DATA', '1948'), C(421, 'name', 'Name tag: Dutch geophysicist', 'STATEMENT'), C(427, 'survey', 'Ship sails in', 'METAPHOR'), C(448, 'odd', 'Tag: gravity weaker than the rest of his data', 'STATEMENT')])
S('ch3_tracks', '3', 460, 'MAP', 'FlatMap', 'Dotted ship tracks across the Indian Ocean: a handful of lines and a puzzle', [
    C(466, 'ship', 'Ship tracks (schematic) draw in', 'MAP'), C(474, 'x2', 'Pause: then satellites', 'STATEMENT')], asset='illustration')
S('ch3_alt', '3', 478, 'METAPHOR', 'Altimeter', 'Radar altimeter satellite pings the sea surface; tides and currents removed; the geoid map appears', [
    C(478, 'sat', 'Satellite enters', 'METAPHOR'), C(481, 'pulse', 'Radar pulses', 'METAPHOR'), C(490, 'remove', 'Tides and currents removed', 'METAPHOR'), C(507, 'map', 'Continuous global map card', 'MAP')])
S('ch3_map', '3', 511, 'HERO', 'FlatMap', 'HERO: the real geoid colour map snaps on: the dent south of India stands out', [
    C(512, 'field', 'Real EGM2008 colours bloom', 'MAP'), C(516, 'min', 'Lowest point ring', 'MAP', '−106.9 m'), C(520, 'kk', 'Kanyakumari for scale', 'MAP')], asset=EG)
S('ch3_grace', '3', 523, 'METAPHOR', 'Grace', 'GRACE twin satellites fly one behind the other; the gap stretches over extra mass and behaves differently over weak gravity', [
    C(532, 'pair', 'NASA + Germany twin satellites', 'METAPHOR'), C(545, 'gap', '≈ 220 km gap line', 'DATA', '220 km'),
    C(553, 'mass', 'Extra mass below: leader pulled ahead', 'METAPHOR'), C(570, 'weak', 'Weaker gravity: the gap behaves differently', 'METAPHOR'), C(588, 'x3', 'Tracking tiny changes again and again', 'DATA')])
# ---------------- 4 · WHAT IS MISSING UNDERNEATH ----------------
S('ch4_card', '4', 602, 'STATEMENT', 'Chapter', 'Chapter card 04 — What is missing underneath?', tr='wipe', sfx='sub hit')
S('ch4_mass', '4', 614, 'METAPHOR', 'MassPull', 'Gravity follows mass: dense rock bulges the sea, light hot rock lets it sag', [
    C(619, 'dense', 'Dense blob lifts the water line', 'METAPHOR'), C(628, 'light', 'Light, hot blob lets it sag', 'METAPHOR')])
S('ch4_why', '4', 650, 'STATEMENT', 'Statement', 'Why there? Why so wide? Why so deep, next to India?', [
    C(652, 'x', 'Question words rise', 'STATEMENT'), C(656, 'y', 'Gold on key words', 'STATEMENT')])
S('ch4_tomo', '4', 666, 'HERO', 'Tomography', 'HERO: Earth cross-section scanned by earthquake waves like a CT scan; the African blob lights up at the core', [
    C(667, 'scan', 'Wave rays sweep through the Earth', 'METAPHOR'), C(680, 'ct', 'CT-scan comparison', 'METAPHOR'), C(699, 'blob', 'Blob rises at the core boundary under Africa', 'HERO'),
    C(722, 'label', 'African LLVP label', 'STATEMENT', 'African LLVP'), C(740, 'alias', 'Also called the African blob', 'STATEMENT')])
S('ch4_snap', '4', 744, 'STATEMENT', 'Statement', 'Snapshots show what is there now, not how it got there', [
    C(745, 'x', 'Statement rises', 'STATEMENT'), C(759, 'snap', 'Sub-line', 'STATEMENT')])
# ---------------- 5 · REWINDING 140 MILLION YEARS ----------------
S('ch5_card', '5', 773, 'STATEMENT', 'Chapter', 'Chapter card 05 — Rewinding 140 million years', tr='wipe', sfx='sub hit')
S('ch5_doc', '5', 780, 'EVIDENCE', 'Doc', 'Document card: Pal & Ghosh, GRL, 2023 (IISc Bengaluru)', [
    C(782, 'hl', 'Highlighter over the method line', 'EVIDENCE'), C(795, 'push', 'Push-in on the result line', 'EVIDENCE')], asset='doi.org/10.1029/2022GL102694')
S('ch5_models', '5', 804, 'METAPHOR', 'Models', 'A grid of more than a dozen supercomputer models; only some match the gravity hole', [
    C(807, 'grid', 'Model tiles fill in', 'METAPHOR'), C(821, 'x4', '140 million years tag', 'DATA', '140 million years'), C(838, 'match', 'Matching models glow, the rest cross out', 'METAPHOR')])
S('ch5_rewind', '5', 846, 'MAP', 'Rewind', 'Counter runs 140 → 0 million years; India drifts north across the Tethys Ocean (schematic)', [
    C(846, 'start', 'Counter at 140 Ma; India far south, Tethys between', 'DATA', '140 million years'), C(871, 'move', 'India drifts north; counter runs down', 'MAP'),
    C(879, 'subduct', 'Tethys floor slides into the mantle: subduction', 'METAPHOR'), C(894, 'today', 'Slabs sink deeper and deeper', 'METAPHOR')])
S('ch5_cut', '5', 901, 'HERO', 'Cutaway', 'HERO: sinking Tethys slabs disturb the edge of the African blob; plumes rise under the Indian Ocean; the geoid sags', [
    C(902, 'slab', 'Slab sinks through the mantle', 'HERO'), C(905, 'blob', 'African blob at the base', 'METAPHOR'), C(911, 'disturb', 'Disturbance at the blob edge', 'METAPHOR'),
    C(921, 'plume', 'Hot, low-density plumes rise and spread', 'HERO'), C(941, 'low', 'Less mass → weaker gravity → the surface line sags', 'HERO'), C(960, 'age', 'Badge: present shape ≈ 20 million years ago', 'DATA', '20 million years')], asset='schematic')
# ---------------- 6 · WHAT WE STILL DO NOT KNOW ----------------
S('ch6_card', '6', 972, 'STATEMENT', 'Chapter', 'Chapter card 06 — What we still do not know', tr='wipe', sfx='sub hit')
S('ch6_careful', '6', 981, 'STATEMENT', 'Statement', 'Be careful what this proves: model-based, nobody has watched the slabs sink', [
    C(988, 'x', 'Statement rises', 'STATEMENT'), C(998, 'y', 'model-based in gold', 'STATEMENT'), C(1001, 'nobody', 'Sub-line: nobody has watched the slabs sink', 'STATEMENT')])
S('ch6_caution', '6', 1021, 'EVIDENCE', 'Caution', 'Three bars: other mantle structures contribute; outside scientists call it careful; not the final word', [
    C(1027, 'm1', 'Other mantle structures contribute too', 'STATEMENT'), C(1040, 'm2', 'Outside scientists: careful', 'STATEMENT'), C(1054, 'm3', 'But not the final word', 'STATEMENT')])
S('ch6_open', '6', 1063, 'STATEMENT', 'Caution', 'Open questions: plume heat and density; slab rigidity; how long the gravity hole will last', [
    C(1067, 'q1', 'How hot and how dense are the plumes?', 'STATEMENT'), C(1076, 'q2', 'How rigid do slabs stay?', 'STATEMENT'),
    C(1091, 'q3', 'How long will the gravity hole last?', 'STATEMENT'), C(1105, 'lasts', 'Many millions of years, then it fades', 'DATA')])
S('ch6_close', '6', 1121, 'HERO', 'HeroGlobe', 'HERO: the geoid globe returns; the sea we call level is a map of what lies far below', [
    C(1127, 'turn', 'Globe turns back to the Indian Ocean', 'MAP'), C(1139, 'min', 'Lowest point ring', 'MAP', '−106.9 m'), C(1149, 'area', 'Dead ocean still tugging: the −90 m area tag', 'MAP')], asset=EG)
S('fin_q', '6', 1163, 'STATEMENT', 'Statement', 'Final question: what else is the deep Earth quietly writing onto the surface?', [
    C(1171, 'x', 'Question rises', 'STATEMENT'), C(1186, 'y', 'Gold on the key words', 'STATEMENT'), C('sec:441.0', 'z', 'Question holds; room tone', 'STATEMENT')])
S('src', '6', 'sec:445.0', 'EVIDENCE', 'Sources', 'Sources card: Pal & Ghosh 2023, Rao & Silpa 2023, EGM2008, GRACE, Vening Meinesz 1948', [
    C('sec:449.0', 'a', 'Source lines appear one by one', 'EVIDENCE'), C('sec:454.0', 'b', 'More sources', 'EVIDENCE'), C('sec:459.0', 'c', 'Last sources', 'EVIDENCE'), C('sec:463.0', 'd', 'AI voice note', 'EVIDENCE')])
S('end', '6', 'sec:468.0', 'STATEMENT', 'Finale', 'End card: Science Today logo and tagline', [C('sec:471.0', 'e', 'Tagline', 'STATEMENT'), C('sec:476.0', 'f', 'Hold', 'STATEMENT')], tr='wipe')

# key-term chips: small pills (top right) that carry the spoken key term; each is a real on-screen beat (cue key 'k…')
CHIPS = [
 (8, 'Middle of the Indian Ocean'), (21, 'Up to 106 m lower than it should be'), (39, 'A flat blue horizon'), (45, 'Nothing on the surface looks broken'), (69, 'Gravity slightly weaker'),
 (79, '75 years of puzzling'), (95, 'Rock and iron, yet a continent-sized dent'), (111, 'First, a common misunderstanding'), (133, 'Not visible from an aeroplane window'),
 (158, 'The geoid'), (178, 'Only gravity and the planet’s rotation'), (198, 'A smooth, imaginary surface'), (219, 'Reference ellipsoid'), (232, 'Dense rock: a little extra pull'),
 (246, 'Lighter, hotter rock: a little less'), (272, 'You would never feel it on a ship’s deck'), (282, 'Spread across thousands of km'), (330, 'More than 1,000 km wide'),
 (346, 'Satellites can measure it'), (352, 'Patient, never stop counting'), (361, 'Matters beyond curiosity'), (378, '“Metres above sea level”'), (397, 'Why the geoid dips, and where'),
 (419, 'Dutch geophysicist'), (431, 'Gravity surveys at sea'), (460, 'A handful of ship tracks'), (474, 'Then satellites changed everything'), (500, 'What remains traces the geoid'), (511, 'A continuous global map'),
 (523, 'A second kind of mission'), (536, 'Flew as a pair'), (556, 'Pulled slightly ahead'), (562, 'The gap stretched'), (573, 'Weaker pull, different gap'), (583, 'Tiny changes in distance'), (592, 'Mapping mass beneath the surface'),
 (606, 'Something deep inside Earth'), (614, 'Lighter than its surroundings'), (625, 'Hot, low-density mantle rock'), (640, 'A weaker pull at the surface'), (647, 'A harder question'), (660, 'Parked right next to India'),
 (669, 'Seismic waves from earthquakes'), (680, 'Like a CT scan of a body'), (704, 'Near the boundary with the core'), (710, 'Continent-sized'), (717, 'Earthquake waves slow down'), (754, 'Snapshots of today’s mantle'), (766, 'They cannot show how it got there'),
 (774, '2023 · IISc Bengaluru'), (785, 'Indian Institute of Science'), (794, 'Not just Earth today'), (800, 'Rewind it'), (814, 'Mantle convection and plate tectonics'), (826, 'A simple question'), (841, 'Right place, right depth'),
 (853, 'India: far in the south'), (868, 'The Tethys Ocean'), (887, 'Subduction'), (893, 'Cold, heavy slabs'), (914, 'The edge of the African blob'), (925, 'Plumes of hot, low-density rock'), (941, 'Less mass, weaker gravity'), (951, 'According to the simulations'), (971, '…and it has been there ever since'),
 (985, 'Institute of Science result'), (996, 'Model-based reconstruction'), (1012, 'Computer models vs measured gravity'), (1033, 'Other structures also contribute'), (1046, 'Scientists not part of the study'), (1057, 'Not the final word'),
 (1099, 'The researchers expect…'), (1112, 'Slowly fade'), (1127, 'Back to the surface'), (1142, 'A map of what lies far below'), (1155, 'Still tugging on the water'), (1170, 'The Tethys ocean, long gone'), (1190, 'Not yet learned to read'),
 (290, 'The ideal sea surface sags'), (389, 'Depends on a model of gravity'), (437, 'Crossing the Indian Ocean'), (673, 'Waves from earthquakes'), (689, 'Looking inside the Earth'), (731, 'African LLVP'), (861, 'Separated from Asia'), (934, 'Beneath the Indian Ocean'), (1086, 'Thousands of km towards the core'),
]
for _a, _t in CHIPS: SC_CHIPS.append((_a, _t))


def build():
    ends = [t(s['anchor']) - s['lead'] if isinstance(s['anchor'], int) else t(s['anchor']) for s in SC[1:]] + [VIDEO_END]
    scenes, rows = [], []
    starts = [0.0] + ends[:-1]
    # drop chips that fall within 1.3 s of a scene start or a real cue (no clutter) — keep the rest as beats
    real = sorted([t(s['anchor']) for s in SC] + [t(c['anchor']) for s in SC for c in s['cues']])
    for a, txt in SC_CHIPS:
        tc = t(a)
        if any(abs(tc - r) < 0.9 for r in real) or tc > 439.0: continue
        for s, a0, b0 in zip(SC, starts, ends):
            if a0 <= tc < b0: s['cues'].append(dict(anchor=a, key='k%d' % a, visual='Key-term chip: ' + txt, type='DATA', onscreen=txt, sfx='')); real.append(tc); break
    for s, a, b in zip(SC, starts, ends):
        f0, f1 = round(a * FPS), round(b * FPS)
        cues, chips = {}, []
        for c in s['cues']:
            tc = t(c['anchor'])
            assert a - 0.2 <= tc < b, (s['id'], c['anchor'], a, tc, b)
            if c['key'][0] == 'k' and c['key'][1:].isdigit(): chips.append([max(0, round(tc * FPS) - f0), c['onscreen']])
            else: cues[c['key']] = max(0, round(tc * FPS) - f0)
        scenes.append(dict(id=s['id'], comp=s['comp'], ch=s['ch'], from_=f0, dur=f1 - f0, cues=cues, chips=chips, clip=None, tr=s['tr']))
        rows.append((a if s is SC[0] else t(s['anchor']), s, None))
        for c in s['cues']: rows.append((t(c['anchor']), s, c))
    rows.sort(key=lambda r: r[0])
    out = ['# Beat sheet — st-02-indian-ocean-geoid-low', 'Generated by tools/st02/plan.py from words.json (do not edit by hand).',
           'type: LITERAL | DATA | EVIDENCE | METAPHOR | MAP | ARCHIVE | STATEMENT | HERO', '',
           '| t | ch | words | visual | type | component | asset | transition | sfx | gfx | onscreen |', '|---|---|---|---|---|---|---|---|---|---|---|']
    for tt, s, c in rows:
        i = wi(c['anchor'] if c else s['anchor'])
        words = ' '.join(w['w'] for w in WS[i:i + 7]).replace('|', '/')
        vis = (c['visual'] if c else s['visual']).replace('|', '/')
        typ = (c['type'] if c and c['type'] else s['type'])
        on = (c['onscreen'] if c else s['onscreen'])
        tr = 'cut' if c else s['tr']
        out.append(f"| {int(tt // 60)}:{tt % 60:04.1f} | {s['ch']} | {words}… | {vis} | {typ} | {s['comp']} | {s['asset'] or 'designed'} | {tr} | {(c['sfx'] if c else s['sfx']) or ''} | {s['gfx']} | {on} |")
    open(f'{EP}/beats.md', 'w').write('\n'.join(out) + '\n')
    ts = [r[0] for r in rows]
    gaps = [(round(b - a, 1), round(a, 1)) for a, b in zip(ts, ts[1:]) if b - a > 5.0]
    print('scenes', len(scenes), 'beats', len(rows), 'max gap', round(max(b - a for a, b in zip(ts, ts[1:])), 1), 'gaps>5', gaps)
    json.dump({'fps': FPS, 'total': round(VIDEO_END * FPS), 'scenes': scenes}, open('src/st02/plan.json', 'w'))


if __name__ == '__main__':
    build()
