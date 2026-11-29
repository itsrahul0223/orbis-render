# Science Today ep01 — scene plan. One source of truth for the composition timeline (src/st01/plan.json)
# and the G4 beat sheet (ep/.../beats.md). Every scene and cue is anchored to a spoken word (words.json).
import json, re, sys

EP = 'ep/st-01-south-atlantic-anomaly'
FPS = 30
WS = json.load(open(f'{EP}/words.json'))
NORM = [re.sub(r'[^a-z0-9]', '', w['w'].lower()) for w in WS]
VIDEO_END = 640.0  # hold the end card past the Hindi track (636.6 s)


def at(a):
    """anchor -> word index. int = index; 'tok@i' = first word at/after i starting with tok."""
    if isinstance(a, int): return a
    tok, i = a.split('@'); i = int(i); tok = re.sub(r'[^a-z0-9]', '', tok.lower())
    for k in range(i, len(NORM)):
        if NORM[k].startswith(tok): return k
    raise SystemExit(f'anchor not found: {a}')


def t(a): return WS[at(a)]['s']


SC = []  # scenes


def S(sid, ch, anchor, typ, comp, visual, cues=(), tr='cut', asset='', sfx='', gfx='yes', onscreen='', clip=None, lead=0.12):
    SC.append(dict(id=sid, ch=ch, anchor=anchor, type=typ, comp=comp, visual=visual, cues=list(cues), tr=tr,
                   asset=asset, sfx=sfx, gfx=gfx, onscreen=onscreen, clip=clip, lead=lead))


def C(anchor, key, visual, typ=None, onscreen='', sfx=''):
    return dict(anchor=anchor, key=key, visual=visual, type=typ, onscreen=onscreen, sfx=sfx)


# ---------------- 0 · HOOK ----------------
S('hook_orbits', '0', 0, 'HERO', 'GlobeOrbits', 'Night-side globe turns; AstroSat orbit (6° tilt, 650 km) draws in teal', [
    C('650@0', 'alt', '“650 km up” altitude tick lifts off the surface', 'DATA', '650 km'),
    C('astrosat@0', 'astro', 'AstroSat label + India flag-free tag “ISRO”', None, 'AstroSat'),
    C('voltage@0', 'hv', 'HV gauge on AstroSat drops (voltage lowered)', 'METAPHOR'),
    C('hubble@0', 'hubble', 'Second orbit (Hubble) draws; label', None, 'Hubble'),
    C('pictures@0', 'pause', 'Camera icon on Hubble greys out: “observations paused”', 'METAPHOR'),
    C('both@21', 'both', 'Both satellites slide into the same patch; crossing points flash', 'HERO'),
    C('invisible@21', 'field', 'Real IGRF-14 field fades onto the globe — the weak patch glows', 'MAP'),
    C('dent@21', 'dent', 'Gold 26,000 nT ring draws; callout “a growing dent”', 'MAP'),
], tr='cut', asset='IGRF-14 field.json; world-atlas', sfx='low drone + orbit whoosh')
S('hook_growth', '0', 41, 'DATA', 'MapScrub', 'Zoom-through into flat map: 2014 ring (dashed) → year odometer runs to 2025 as the gold ring expands', [
    C('half@41', 'half', 'Stat chip “+ ≈ ½ of continental Europe” slides in', 'DATA', '2014 · 2025 · half of Europe'),
    C('splitting@53', 'split', 'Two weak cells pulse apart; title lockup “The South Atlantic Anomaly”', 'MAP', ''),
], tr='zoom', asset='IGRF-14 2014/2025 grids', sfx='tick per year', onscreen='2014')

# ---------------- 1 · THE DENT IN THE SHIELD ----------------
S('ch1_card', '1', 60, 'STATEMENT', 'Chapter', 'Chapter card 01 — The dent in the shield (mini globe)', tr='wipe', sfx='sub hit')
S('ch1_ocean', '1', 72, 'LITERAL', 'Clip', 'Aerial open ocean; lower-third “South Atlantic Ocean”', clip='ocean_dark', asset='Pexels 19302786', gfx='yes')
S('ch1_bruise', '1', 81, 'MAP', 'MagReveal', 'Plain dark map of the South Atlantic — magnetic layer wipes on like a bruise', [
    C('bruise@81', 'bruise', 'Field colour blooms; legend draws', 'MAP')], asset='IGRF-14')
S('ch1_magneto', '1', 93, 'METAPHOR', 'Magnetosphere', 'Earth with dipole field lines; solar-wind particles stream in and deflect around the shield', [
    C('deflects@93', 'deflect', 'Particles bend around the field lines', 'METAPHOR')])
S('ch1_globe', '1', 115, 'MAP', 'GlobeTour', 'Globe turned to India: field strong and steady (teal), label', [
    C('south@129', 'turn', 'Globe swings west to the South Atlantic', 'MAP'),
    C('22@129', 'min', 'Ring callout 22,094 nT — weakest point, 2025', 'DATA', '22,094 nT'),
], asset='IGRF-14')
S('ch1_name', '1', 150, 'STATEMENT', 'NameCard', 'Kinetic title “South Atlantic Anomaly” over the slowly turning field', onscreen='')
S('ch1_years', '1', 158, 'DATA', 'YearGrid', 'One faded map labelled “known for decades”', [
    C('lacked@158', 'grid', 'Grid of 12 small yearly maps (2014–2025) appears', 'DATA', '2014 · 2025'),
    C('changing@169', 'fill', 'Cells fill one by one, each with its real IGRF ring', 'DATA')], asset='IGRF-14 yearly rings')
S('ch1_swarm', '1', 184, 'METAPHOR', 'SwarmSats', 'Three Swarm satellites trace polar orbits round the globe, sampling the field (dots trail)', [
    C('three@184', 'three', 'Three labelled satellites; sampling dots paint the field', 'METAPHOR')])
S('ch1_finlay', '1', 202, 'EVIDENCE', 'Doc', 'DocCard: Finlay et al. 2025, Phys. Earth Planet. Inter. — Swarm 2014–2025', [
    C('11@202', 'hl', 'Highlighter over “eleven years of Swarm data”', 'EVIDENCE', '11 years'),
    C('striking@215', 'push', 'Push-in to the key line', 'EVIDENCE')], asset='doi.org/10.1016/j.pepi.2025.107447')
S('ch1_growhero', '1', 219, 'HERO', 'MapScrub', 'HERO: year odometer 2014→2025, weak area swells; half-Europe silhouette slides beside it for scale', [
    C('half@219', 'half', 'Europe outline halves and docks next to the growth area', 'HERO', 'half of Europe')], onscreen='2014 · 2025')
S('ch1_split', '1', 236, 'MAP', 'SplitMap', 'NASA-style split: minimum track on the map', [
    C('2015@242', 'years', 'Timeline 2015 → 2020 scrubs; two cells separate', 'DATA', '2015 · 2020'),
    C('southwest@254', 'africa', 'Second cell southwest of Africa pulses', 'MAP'),
    C('sped@265', 'fast', 'Badge “weakening faster since 2020”', 'DATA', '2020')], asset='IGRF-14 local minima')
S('ch1_rio', '1', 279, 'LITERAL', 'Clip', 'Copacabana beach aerial — lower-third “Rio de Janeiro · inside the anomaly”', [
    C('cape@279', 'cape', 'Cut to Cape Town skyline — lower-third', 'LITERAL')], clip='rio_copacabana|capetown_sunset', asset='Pexels 18420377, 5664987')
S('ch1_compass', '1', 303, 'LITERAL', 'Clip', 'Compass close-up; tag “on the ground: no effect”', clip='compass', asset='Pexels 1793508')
S('ch1_question', '1', 315, 'STATEMENT', 'Question', 'Dark ocean; question types on: “Why treat empty ocean like a minefield?”', clip='ocean_calm', asset='Pexels 32760154')
S('ch1_ceiling', '1', 329, 'METAPHOR', 'Ceiling', 'Radiation “ceiling” line lowers from space down onto a ring of orbits', [
    C('drops@329', 'drop', 'Ceiling touches the orbit band; orbit turns coral', 'METAPHOR')])

# ---------------- 2 · WHERE RADIATION TOUCHES ORBIT ----------------
S('ch2_card', '2', 346, 'STATEMENT', 'Chapter', 'Chapter card 02 — Where radiation touches orbit', tr='wipe', sfx='sub hit')
S('ch2_belts', '2', 355, 'HERO', 'VanAllen', 'HERO: side-view Earth, dipole field lines; inner and outer belts fill as glowing toroids', [
    C('trapped@355', 'trap', 'Particles spiral along field lines inside the belts', 'METAPHOR'),
    C('normally@370', 'leo', 'Low-orbit ring drawn well below the inner belt', 'DATA'),
    C('sags@381', 'sag', 'Over the South Atlantic side the inner belt sags toward the surface', 'HERO'),
    C('200@381', 'k200', 'Depth tag “~200 km”', 'DATA', '200 km')])
S('ch2_ladder', '2', 403, 'DATA', 'Ladder', 'Altitude ladder: belt sag curve, ISS 420 km and AstroSat 650 km inside it', [
    C('telescopes@403', 'items', 'Satellite markers rise into the coral band', 'DATA', '420 km · 650 km · 200 km')])
S('ch2_seu', '2', 419, 'METAPHOR', 'BitFlip', 'Macro chip grid of bits; a proton streak strikes', [
    C('flip@419', 'flip', 'One bit flips 0 → 1 with a flash', 'METAPHOR'),
    C('single@439', 'name', 'Label “single-event upset”', 'STATEMENT'),
    C('corrupts@446', 'data', 'Row of data glitches', 'METAPHOR'),
    C('confuses@452', 'cpu', 'Flight-computer box flickers', 'METAPHOR')])
S('ch2_hubble', '2', 459, 'MAP', 'HubbleOrbit', 'Globe with Hubble orbit; each pass through the gold ring turns coral', [
    C('95@464', 'period', 'Orbit timer “every 95 min”', 'DATA', '95 min'),
    C('passes@464', 'pass', 'Satellite crosses the anomaly; segment glows', 'MAP')], asset='IGRF-14')
S('ch2_stsci', '2', 476, 'EVIDENCE', 'Doc', 'DocCard: STScI HST Primer — orbital constraints (no observations in the SAA)', [
    C('possible@476', 'hl', 'Highlight on the SAA restriction line', 'EVIDENCE')], asset='hst-docs.stsci.edu primer')
S('ch2_orbits', '2', 494, 'DATA', 'OrbitTiles', '15 orbit tiles for one day; most get a coral SAA notch, 5–6 stay clean', [
    C('five@494', 'free', 'Clean tiles light gold: “5–6 SAA-free orbits a day”', 'DATA', '15 · 5–6')])
S('ch2_iss', '2', 515, 'LITERAL', 'Clip', 'Earth at night from orbit; tag “International Space Station”', clip='earth_night', asset='Pexels 854913')
S('ch2_issalt', '2', 522, 'DATA', 'Ladder', 'Ladder: ISS marker at 420 km sits inside the sagging belt', onscreen='420 km')
S('ch2_dose', '2', 534, 'DATA', 'Dose', 'Big stat ~280 µGy per day (in silicon) counts up', [
    C('280@534', 'stat', 'Number lands; unit slides in', 'DATA', '280 µGy'),
    C('spikes@534', 'spikes', 'ISS ground track: crossings of the gold ring flare coral', 'MAP'),
    C('crosses@534', 'src', 'Source chip: Meier et al.', 'EVIDENCE')], asset='doi.org/10.1038/s41598-023-36190-5')
S('ch2_india', '2', 568, 'MAP', 'AstroSat', 'Globe turns to India; ISRO pin', [
    C('astrosat@578', 'name', 'AstroSat card: India’s first multi-wavelength observatory', 'STATEMENT', 'AstroSat'),
    C('650@578', 'alt', '650 km orbit ring draws', 'DATA', '650 km'),
    C('six@578', 'incl', 'Equatorial band ±6° shades; tilt angle drawn', 'DATA', '6°'),
    C('avoids@601', 'avoid', 'Band slides past the core of the gold ring', 'MAP'),
    C('cannot@613', 'clip', 'Band still clips the ring edge — overlap glows coral', 'MAP'),
    C('15@619', 'bar', 'Orbit bar: 15–20 min inside the SAA on two of every three orbits', 'DATA', '15–20 min · 2/3')], asset='IGRF-14; HEASARC')
S('ch2_cpm', '2', 639, 'METAPHOR', 'CPM', 'Schematic: charged particle monitor beside the X-ray detectors', [
    C('rises@648', 'rise', 'Particle counter climbs; alert', 'METAPHOR'),
    C('lower@648', 'lower', 'HV dial winds down; detectors dim', 'METAPHOR'),
    C('clears@648', 'clear', 'Counter falls; HV restores', 'METAPHOR')])
S('ch2_glitch', '2', 673, 'STATEMENT', 'Statement', '“A small glitch… a much bigger disaster”', onscreen='')
S('ch2_hitomi', '2', 687, 'DATA', 'Hitomi', 'Hitomi silhouette (generic) + dual stat ¥31 billion ≈ $286 million', [
    C('hitomi@687', 'name', 'Label “Hitomi · JAXA X-ray observatory · March 2016”', 'STATEMENT', '2016'),
    C('31@687', 'yen', '¥31 billion counts up', 'DATA', '¥31 billion'),
    C('286@687', 'usd', '≈ $286 million slides under', 'DATA', '$286M')])
S('ch2_chain', '2', 711, 'METAPHOR', 'Chain', 'Chain of failure: star tracker glitch in the SAA', [
    C('chain@723', 'chain', 'Nodes light in sequence', 'METAPHOR')])
S('ch2_jaxa', '2', 735, 'EVIDENCE', 'Doc', 'DocCard: JAXA Hitomi anomaly investigation report', [
    C('spin@735', 'spin', 'Highlight: spun faster instead of steadying', 'EVIDENCE'),
    C('panels@735', 'panels', 'Highlight: solar panels broke away', 'EVIDENCE')], asset='global.jaxa.jp report')
S('ch2_trigger', '2', 763, 'STATEMENT', 'Statement', '“It didn’t kill Hitomi — it pulled the trigger”')
S('ch2_flyq', '2', 777, 'LITERAL', 'Clip', 'Airliner window above clouds; question on screen', [
    C('passengers@789', 'q', 'Question “What about passengers?”', 'STATEMENT')], clip='plane_window', asset='Pexels 9843125')

# ---------------- 3 · THE MYTH AND THE ANCIENT LAVA ----------------
S('ch3_card', '3', 804, 'STATEMENT', 'Chapter', 'Chapter card 03 — The myth and the ancient lava', tr='wipe', sfx='sub hit')
S('ch3_claims', '3', 819, 'METAPHOR', 'Claims', 'Two generic social-post cards (no platform logos) with the two claims', [
    C('two@834', 'c2', 'Claim 2 card stacks in', 'METAPHOR'),
    C('test@848', 'test', '“Test against the evidence” stamp', 'STATEMENT'),
    C('first@855', 'f1', 'Claim 1 isolates', 'STATEMENT')])
S('ch3_plane', '3', 858, 'LITERAL', 'Clip', 'Wing above clouds; tag “Atlantic Kiss flight · 13 km”', clip='plane_window', asset='Pexels 9843125 (later section)', onscreen='13 km')
S('ch3_meier', '3', 877, 'EVIDENCE', 'Doc', 'DocCard: Meier et al. 2023, Scientific Reports 13:9348', [
    C('conclusion@895', 'hl', 'Highlighter: no indication of increased radiation exposure', 'EVIDENCE')], asset='doi.org/10.1038/s41598-023-36190-5', onscreen='2023 · 13')
S('ch3_air', '3', 905, 'METAPHOR', 'AirShield', 'Altitude column: protons stop high in the thick atmosphere, far above the 13 km jet', onscreen='13 km · 200 km')
S('ch3_claim2', '3', 918, 'STATEMENT', 'Claims', 'Claim 2 card isolates: pole flip?')
S('ch3_scale', '3', 922, 'DATA', 'TimeScale', 'Decade of Swarm maps flickers, then a timeline zooms out', [
    C('collapsing@922', 'alarm', 'Alarm word “collapsing?” with strike-ready underline', 'STATEMENT'),
    C('blink@922', 'zoom', '11 years of Swarm maps shrink to a sliver on an 11-million-year scale', 'DATA', '11 years · 11 million')])
S('ch3_helena', '3', 963, 'HERO', 'Helena', 'HERO: map fly-to from the South Atlantic to Saint Helena island pin', [
    C('helena@982', 'pin', 'Pin + label “Saint Helena · volcanic island”', 'MAP')], tr='zoom')
S('ch3_lava', '3', 995, 'LITERAL', 'Clip', 'Lava flow footage', [
    C('minerals@995', 'xtal', 'Overlay: iron-rich grains rotate and lock to the field arrow as the lava cools', 'METAPHOR')], clip='lava_flow', asset='Pexels 30401545')
S('ch3_engbers', '3', 1017, 'EVIDENCE', 'Doc', 'DocCard: Engbers et al. 2020, PNAS — Saint Helena lavas', [
    C('34@1017', 'n', 'Stat chips “34 eruptions”', 'DATA', '34'),
    C('8@1042', 'age', '“8–11 million years old”', 'DATA', '8–11 million')], asset='doi.org/10.1073/pnas.2001217117', onscreen='2020')
S('ch3_head', '3', 1049, 'STATEMENT', 'Statement', '“…turned the doomsday story on its head” — card flips')
S('ch3_ancient', '3', 1059, 'MAP', 'Ancient', 'Map of St Helena with jittering ancient field arrows: unstable 8–11 million years ago', onscreen='8–11 million')
S('ch3_recur', '3', 1081, 'DATA', 'Recur', 'Timeline: weak-field episodes come and go (illustrative), poles stay put', [
    C('recurring@1093', 'recur', 'Episodes pulse along the line; label “recurring feature”', 'METAPHOR')])
S('ch3_core', '3', 1118, 'HERO', 'Cutaway', 'HERO: Earth cutaway — crust, mantle, liquid outer core swirling', [
    C('swirling@1128', 'swirl', 'Liquid-iron flow lines animate in the outer core', 'HERO'),
    C('why@1143', 'q', 'Question: why the same corner?', 'STATEMENT'),
    C('corner@1143', 'pin', 'South Atlantic sector of the cutaway glows', 'MAP')])

# ---------------- 4 · THE ENGINE BENEATH AFRICA ----------------
S('ch4_card', '4', 1164, 'STATEMENT', 'Chapter', 'Chapter card 04 — The engine beneath Africa', tr='wipe', sfx='sub hit')
S('ch4_split', '4', 1182, 'STATEMENT', 'TwoCol', 'Two columns: “Established” (lit) | “Hypothesis” (dim)')
S('ch4_dipole', '4', 1186, 'METAPHOR', 'Dipole', 'Bar magnet in Earth’s centre', [
    C('tilted@1205', 'tilt', 'Magnet tilts', 'METAPHOR'),
    C('shifted@1205', 'shift', 'Magnet slides off-centre toward the Pacific', 'METAPHOR'),
    C('weaker@1225', 'weak', 'Far side (South Atlantic) field lines thin out; label “weaker”', 'METAPHOR')])
S('ch4_cmb', '4', 1243, 'HERO', 'Cutaway', 'Cutaway pushes in to the core–mantle boundary; depth tag', [
    C('kilometers@1243', 'depth', 'Depth tag “~2,900 km”', 'DATA', '2,900 km')])
S('ch4_flux', '4', 1270, 'MAP', 'CmbMap', 'Real IGRF-14 radial field at the core–mantle boundary (teal out / coral in)', [
    C('opposite@1283', 'rev', 'Reversed patches under the South Atlantic outline in gold', 'MAP'),
    C('plunge@1301', 'arrows', 'Field-line arrows dive back into the core', 'METAPHOR'),
    C('cancel@1307', 'link', 'Link line from patches up to the surface dent', 'MAP'),
    C('westward@1325', 'drift', 'Patch beneath Africa drifts west (arrow)', 'MAP')], asset='IGRF-14 Br at CMB (cmb.json)')
S('ch4_hyp', '4', 1340, 'STATEMENT', 'TwoCol', 'Hypothesis column lights; question “Why beneath southern Africa?”')
S('ch4_tarduno', '4', 1353, 'EVIDENCE', 'Doc', 'DocCard: Tarduno et al. 2015, Nature Communications', [
    C('gigantic@1353', 'hl', 'Highlight on the deep-mantle structure line', 'EVIDENCE')], asset='doi.org/10.1038/ncomms8865', onscreen='2015')
S('ch4_llsvp', '4', 1376, 'HERO', 'Cutaway', 'Cutaway: continent-sized hot, dense blob at the base of the mantle beneath Africa', [
    C('earthquake@1376', 'quake', 'Seismic rays slow as they cross the blob', 'METAPHOR'),
    C('edges@1399', 'edges', 'Blob edges glow', 'METAPHOR'),
    C('heat@1399', 'heat', 'Uneven heat-flow arrows from the core', 'METAPHOR'),
    C('lopsided@1419', 'lop', 'Core flow swirls lopsided', 'METAPHOR'),
    C('spawning@1419', 'spawn', 'Reversed patches bud at the blob edge', 'METAPHOR')])
S('ch4_synth', '4', 1439, 'STATEMENT', 'Triad', 'Three linked icons: deep Earth · ancient lava · satellite maps', [
    C('lava@1439', 'b', 'Lava icon links', 'STATEMENT'),
    C('modern@1439', 'c', 'Satellite icon links', 'STATEMENT'),
    C('hypothesis@1456', 'hyp', 'Stamp “still a hypothesis”', 'STATEMENT')])

# ---------------- 5 · LIVING WITH A GROWING DENT ----------------
S('ch5_card', '5', 1468, 'STATEMENT', 'Chapter', 'Chapter card 05 — Living with a growing dent', [
    C('why@1468', 'q', 'Question line types under the card', 'STATEMENT')], tr='wipe', sfx='sub hit')
S('ch5_leo', '5', 1493, 'HERO', 'Leo', 'HERO: globe wrapped in low-orbit traffic (illustrative dots), gold SAA ring underneath', [
    C('weather@1512', 'a', 'Tag: weather satellites', 'METAPHOR'),
    C('observation@1512', 'b', 'Tag: Earth-observation cameras', 'METAPHOR'),
    C('telescopes@1512', 'c', 'Tag: space telescopes', 'METAPHOR'),
    C('station@1512', 'd', 'Tag: the space station', 'METAPHOR'),
    C('anything@1522', 'e', 'Every orbit crossing the ring flickers coral', 'MAP')])
S('ch5_map', '5', 1537, 'MAP', 'MapScrub', 'Map scrub 2014→2025 again: outline grows and splits', [
    C('old@1553', 'old', 'Old (2014) map greys out, stamped “out of date”', 'STATEMENT')], onscreen='2014 · 2025')
S('ch5_esa', '5', 1563, 'EVIDENCE', 'Doc', 'ESA Swarm news page card: “Swarm reveals growing weak spot…”', [
    C('software@1563', 'b', 'Safeguard card 2: smarter software', 'METAPHOR'),
    C('safeguards@1563', 'c', 'Safeguard card 3: onboard particle monitors', 'METAPHOR')], asset='esa.int Swarm news')
S('syn_rev', 'end', 1587, 'DATA', 'Reversals', 'Polarity barcode (illustrative) — reversals happen over thousands of years', [
    C('thousands@1594', 'slow', 'One reversal stretches across a long ramp: “thousands of years, not overnight”', 'DATA')])
S('syn_clock', 'end', 1618, 'STATEMENT', 'Statement', '“Not a countdown clock” — clock icon struck out', [
    C('local@1627', 'local', 'Second line: “a local change in the deep Earth”', 'STATEMENT')])
S('syn_bermuda', 'end', 1641, 'STATEMENT', 'Statement', '“Bermuda Triangle of space?” — triangle draws, then fades', [
    C('sinister@1654', 'x', 'Label strikes through', 'STATEMENT')])
S('syn_engine', 'end', 1659, 'HERO', 'Cutaway', 'Cutaway glows: a window into the engine ~3,000 km down', [
    C('3@1665', 'depth', 'Depth tag “nearly 3,000 km”', 'DATA', '3,000')])
S('syn_final', 'end', 1679, 'HERO', 'Finale', 'Globe pulls back with orbits; field fades to the gold ring; end card with Science Today logo', [
    C('chips@1679', 'end', 'Logo + title end card', 'STATEMENT')])


# extra cues so a new visual change lands at least every 5 s
EXTRA = {
 'ch1_globe': [('strong@115', 'strong', 'Callout “strong and steady” over India', 'MAP')],
 'ch1_split': [('splitting@242', 'sep', 'Minimum track forks into two branches', 'MAP')],
 'ch1_question': [('minefield@315', 'mf', 'Word “minefield” lands in gold', 'STATEMENT')],
 'ch2_belts': [('south@381', 'south', 'South Atlantic side of the globe tints gold', 'MAP')],
 'ch2_issalt': [('sagging@522', 'sag', 'Coral belt edge pulses around the ISS marker', 'DATA')],
 'ch2_india': [('three@619', 'three', 'Three orbit pills appear', 'DATA')],
 'ch2_hitomi': [('jaxa@687', 'jaxa', 'Agency tag “JAXA” under the silhouette', 'STATEMENT')],
 'ch2_chain': [('star@711', 'star', 'Node 1: star tracker glitches in the SAA', 'METAPHOR')],
 'ch2_jaxa': [('software@735', 'soft', 'Highlight: software and commanding error', 'EVIDENCE')],
 'ch2_flyq': [('dips@789', 'dip', 'Radiation line dips toward the cloud layer', 'METAPHOR')],
 'ch3_card': [('claims@804', 'claims', 'Sub-line “two alarming claims”', 'STATEMENT')],
 'ch3_claims': [('soaking@819', 'c1', 'Claim 1 text highlights', 'METAPHOR')],
 'ch3_plane': [('team@858', 'team', 'Tag “Meier et al.”', 'STATEMENT'), ('atlantic@858', 'name', 'Flight name tag “Atlantic Kiss”', 'STATEMENT')],
 'ch3_meier': [('13@877', 'alt', 'Highlight: 13 km altitude', 'EVIDENCE')],
 'ch3_air': [('protons@905', 'p', 'Proton streaks stop in the upper atmosphere', 'METAPHOR')],
 'ch3_scale': [('growing@922', 'grow', 'Ring grows across the decade maps', 'MAP')],
 'ch3_helena': [('older@963', 'old', 'Tag “a far older record”', 'STATEMENT')],
 'ch3_engbers': [('proceedings@1017', 'pnas', 'Journal line highlights (PNAS)', 'EVIDENCE')],
 'ch3_ancient': [('strangely@1059', 'strange', 'Arrows jitter harder: “unstable”', 'MAP')],
 'ch3_recur': [('ever@1081', 'ever', 'Single dent marker fades — not one permanent dent', 'METAPHOR'),
               ('poles@1093', 'poles', 'Pole markers stay fixed', 'METAPHOR')],
 'ch3_core': [('generated@1128', 'gen', 'Outer core lights up', 'HERO'), ('thousands@1128', 'deep', 'Depth ruler “thousands of km below”', 'DATA'), ('churning@1143', 'churn', 'Flow speeds up', 'HERO')],
 'ch4_card': [('geophysicists@1164', 'sure', 'Sub-line part 1: what we know for sure', 'STATEMENT'), ('hypothesis@1164', 'hyp', 'Sub-line: know for sure vs still a hypothesis', 'STATEMENT')],
 'ch4_dipole': [('bar@1186', 'bar', 'Textbook picture: magnet centred and upright', 'METAPHOR'), ('exact@1186', 'centre', 'Centre crosshair locks on', 'METAPHOR'),
                ('pushed@1225', 'push', 'Offset arrow away from the South Atlantic', 'METAPHOR')],
 'ch4_cmb': [('boundary@1243', 'cmb', 'Boundary shell highlights gold', 'HERO'), ('mantle@1243', 'mantle', 'Labels: rocky mantle / liquid outer core', 'STATEMENT')],
 'ch4_flux': [('core@1270', 'out', 'Arrows leave the core in the south (normal)', 'METAPHOR'), ('beneath@1283', 'south', 'Camera drifts to the South Atlantic sector', 'MAP'),
              ('dent@1307', 'dent', 'Surface dent ring echoes above', 'MAP')],
 'ch4_hyp': [('why@1343', 'q', 'Question types on', 'STATEMENT')],
 'ch4_llsvp': [('continent@1376', 'size', 'Scale tag “continent-sized”', 'METAPHOR'), ('uneven@1419', 'uneven', 'Heat arrows of uneven length', 'METAPHOR')],
 'ch4_synth': [('deep@1439', 'a', 'Deep-Earth icon lights', 'STATEMENT')],
 'ch5_card': [('passengers@1468', 'safe', 'Check marks: no flip tomorrow, passengers safe', 'STATEMENT')],
 'ch5_leo': [('modern@1493', 'mod', 'Orbit traffic thickens', 'HERO'), ('deal@1522', 'deal', 'Gold SAA ring pulses beneath the traffic', 'MAP')],
 'ch5_map': [('map@1537', 'map', 'Danger outline redraws', 'MAP')],
 'syn_rev': [('reversed@1594', 'rev', 'Barcode stripes flip colour in sequence', 'DATA')],
 'syn_bermuda': [('triangle@1641', 'tri', 'Triangle draws over the South Atlantic', 'STATEMENT')],
 'syn_engine': [('window@1659', 'win', 'Window frame opens onto the core', 'HERO')],
 'syn_final': [('unnoticed@1679', 'hist', 'Globe pulls back; orbits multiply', 'HERO')],
}
for sc in SC:
    for a, k, v, ty in EXTRA.get(sc['id'], []): sc['cues'].append(C(a, k, v, ty))


def build():
    ends = [t(s['anchor']) - s['lead'] for s in SC[1:]] + [VIDEO_END]
    scenes, rows = [], []
    starts = [0.0] + ends[:-1]
    for s, a, b in zip(SC, starts, ends):
        f0, f1 = round(a * FPS), round(b * FPS)
        cues = {}
        for c in s['cues']:
            tc = t(c['anchor'])
            assert a <= tc < b, (s['id'], c['anchor'], a, tc, b)
            cues[c['key']] = round(tc * FPS) - f0
        scenes.append(dict(id=s['id'], comp=s['comp'], ch=s['ch'], from_=f0, dur=f1 - f0, cues=cues, clip=s['clip'], tr=s['tr']))
        rows.append((t(s['anchor']) if s is not SC[0] else 0.0, s, None))
        for c in s['cues']: rows.append((t(c['anchor']), s, c))
    rows.sort(key=lambda r: r[0])
    out = ['# Beat sheet — st-01-south-atlantic-anomaly', 'Generated by tools/st01/plan.py from words.json (do not edit by hand).',
           'type: LITERAL | DATA | EVIDENCE | METAPHOR | MAP | ARCHIVE | STATEMENT | HERO', '',
           '| t | ch | words | visual | type | component | asset | transition | sfx | gfx | onscreen |', '|---|---|---|---|---|---|---|---|---|---|---|']
    for tt, s, c in rows:
        wi = at(c['anchor'] if c else s['anchor'])
        words = ' '.join(w['w'] for w in WS[wi:wi + 7]).replace('|', '/')
        vis = (c['visual'] if c else s['visual']).replace('|', '/')
        typ = (c['type'] if c and c['type'] else s['type'])
        on = (c['onscreen'] if c else s['onscreen'])
        tr = 'cut' if c else s['tr']
        out.append(f"| {int(tt // 60)}:{tt % 60:04.1f} | {s['ch']} | {words}… | {vis} | {typ} | {s['comp']} | {s['asset'] or 'designed'} | {tr} | {(c['sfx'] if c else s['sfx']) or ''} | {s['gfx']} | {on} |")
    open(f'{EP}/beats.md', 'w').write('\n'.join(out) + '\n')
    ts = [r[0] for r in rows]
    gaps = [(b - a, a) for a, b in zip(ts, ts[1:]) if b - a > 5.0]
    print('scenes', len(scenes), 'beats', len(rows), 'max gap', max(b - a for a, b in zip(ts, ts[1:])), 'gaps>5', gaps)
    json.dump({'fps': FPS, 'total': round(VIDEO_END * FPS), 'scenes': scenes}, open('src/st01/plan.json', 'w'))


if __name__ == '__main__':
    build()
