// Science Today ep02 — "The gravity dip south of India". Scenes are driven by cues (frame offsets inside the scene, set by tools/st02/plan.py from word timings).
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {geoCircle, geoPath} from 'd3-geo';
import {color as C, motion as M, space, radius, shadow, logo} from '../brand/science-today';
import {Camera, Kicker, Headline, Body, SourceTag, ChapterCard, DocCard, ein, eout, emove, lerp, HEAD, BODY, TNUM, W, H} from '../st01/kit';
import {SceneProps, cue, at, Tag, Words} from '../st01/parts';
import {GeoidGlobe, GeoidMap, GeoidLegend, useGeoid, sampleGeoid, KK} from './geo';

const MIN: [number, number] = [78.75, 4.67]; // EGM2008 global minimum, −106.9 m
const rnd = (s: number) => { const x = Math.sin(s * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const BLUE = '#8fb0ff', INDIGO = '#5a4be0';

// ---------- chapter cards ----------
const CH: Record<string, [number, string]> = {
  ch1_card: [1, 'A dent you cannot see'], ch2_card: [2, 'What the geoid really is'], ch3_card: [3, 'From ship tracks to satellites'],
  ch4_card: [4, 'What is missing underneath?'], ch5_card: [5, 'Rewinding 140 million years'], ch6_card: [6, 'What we still do not know'],
};
export const Chapter: React.FC<SceneProps & {id: string}> = ({id}) => {
  const f = useCurrentFrame(); const [n, title] = CH[id]; const p = ein(0, M.l, f); const sweep = ein(4, 54, f);
  const cx = 1380, cy = 540, R = 270;
  return (
    <AbsoluteFill>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {[0, 1].map((k) => { const rr = R + 70 + k * 70; const c = 2 * Math.PI * rr; return <ellipse key={k} cx={cx} cy={cy} rx={rr} ry={rr * 0.38} fill="none" stroke={k === 0 ? C.signal : 'rgba(143,176,255,0.35)'} strokeWidth={k === 0 ? 2.5 : 1.5} strokeDasharray={c} strokeDashoffset={c * (1 - sweep)} transform={`rotate(${-18 + k * 8} ${cx} ${cy})`} />; })}
      </svg>
      <div style={{position: 'absolute', inset: 0, opacity: p}}><GeoidGlobe cx={cx} cy={cy} r={R} rot={[-(KK[0] - 8 * n) + f * -0.2, -8 - n]} /></div>
      <div style={{position: 'absolute', left: space.margin, top: 330, fontFamily: HEAD, fontWeight: 700, fontSize: 150, color: C.accent, ...TNUM, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, letterSpacing: '-0.04em'}}>{String(n).padStart(2, '0')}</div>
      <Headline t={title} x={space.margin} y={520} w={960} size={84} d={6} />
      <div style={{position: 'absolute', left: space.margin, top: 760, display: 'flex', gap: 14, opacity: ein(14, 14 + M.m, f)}}>
        {Array.from({length: 6}).map((_, i) => <div key={i} style={{width: i + 1 === n ? 56 : 18, height: 6, borderRadius: 3, background: i + 1 === n ? C.accent : i + 1 < n ? C.signal : C.stroke}} />)}
      </div>
    </AbsoluteFill>
  );
};

// ---------- statements / questions ----------
const ST: Record<string, {t: string; hi: number[]; sub?: string; key?: string}> = {
  hook_q: {t: 'How can a planet of rock and iron carry a continent-sized dent in its ocean?', hi: [8, 9], sub: 'And what is hiding deep below it?', key: 'hid'},
  ch1_myth: {t: 'The ocean does not look like a giant bowl.', hi: [5, 6], sub: 'Waves still roll. Tides still rise and fall.', key: 'waves'},
  ch2_real: {t: 'The dent is real. But it is a dent in gravity, not a visible pit in the water.', hi: [6, 7, 12, 13], key: 'x'},
  ch4_why: {t: 'Why there? Why so wide? Why so deep, right next to India?', hi: [2, 5, 8], key: 'x'},
  ch5_ask: {t: 'Which models end up with a gravity hole in the right place, with the right depth?', hi: [6, 7, 8], key: 'x'},
  ch6_careful: {t: 'Be careful what this proves.', hi: [3, 4], sub: 'A model-based reconstruction. Nobody has watched the slabs sink.', key: 'nobody'},
  ch2_ref: {t: 'The geoid is the true reference for height on Earth.', hi: [1, 6, 7], sub: '“Metres above sea level” quietly depends on a model of gravity.', key: 'sea'},
  ch4_snap: {t: 'Snapshots show what is there now. They cannot show how it got there.', hi: [4, 5, 6, 12, 13], key: 'x'},
  fin_q: {t: 'What else is the deep Earth quietly writing onto the surface that we have not learned to read yet?', hi: [13, 14, 15, 16], key: 'x'},
};
const GLOBE_IDS = ['ch2_ref', 'ch6_careful', 'ch4_snap'];
export const Statement: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const s = ST[id]; const sub = s.key ? cue(cues, s.key, f) : 0;
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.03}>
        <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, background: 'radial-gradient(ellipse at 70% 40%, rgba(40,70,205,0.20), transparent 60%)'}} />
        {GLOBE_IDS.includes(id) ? <GeoidGlobe cx={1640} cy={540} r={230} rot={[-70 + f * 0.35, -12]} /> : null}
        <Words t={s.t} y={id === 'fin_q' ? 300 : 340} w={GLOBE_IDS.includes(id) ? 1000 : 1500} size={GLOBE_IDS.includes(id) ? 76 : id === 'fin_q' ? 88 : 96} hi={s.hi} d={3} />
        {s.sub ? <div style={{position: 'absolute', left: space.margin, top: 700, maxWidth: GLOBE_IDS.includes(id) ? 1080 : 1700, fontFamily: BODY, fontWeight: 600, fontSize: 44, color: C.ink.secondary, opacity: sub, transform: `translateY(${(1 - sub) * 16}px)`}}>{s.sub}</div> : null}
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- hero globe: the real geoid on a rotating globe ----------
export const HeroGlobe: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const turn = cue(cues, 'turn', f, 70); const gd = useGeoid();
  const rot: [number, number] = id === 'hook_globe' ? [lerp(-20, -80, Math.min(1, ein(0, dur, f) * 0.8 + turn * 0.4)), lerp(-8, -4, turn)] : [-78 + Math.sin(f / 90) * 4, -4];
  const cx = 1180, cy = 540, r = 430; const min = cue(cues, 'min', f); const kk = cue(cues, 'kk', f, 30); const area = cue(cues, 'area', f, 40);
  const ring = geoCircle().center(KK).radius(1200 / 111.2).precision(2)();
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <GeoidGlobe cx={cx} cy={cy} r={r} rot={rot}>
          {(p) => {
            const pm = p(MIN), pk = p(KK); const path = geoPath(p);
            return (
              <g>
                {kk > 0 ? <path d={path(ring) || ''} fill="none" stroke={C.accent} strokeWidth={3} strokeDasharray="14 10" opacity={kk} /> : null}
                {pk ? <g opacity={kk}><circle cx={pk[0]} cy={pk[1]} r={7} fill={C.accent} /></g> : null}
                {pm ? <g opacity={min}><circle cx={pm[0]} cy={pm[1]} r={10 + (1 - min) * 40} fill="none" stroke="#fff" strokeWidth={4} /><circle cx={pm[0]} cy={pm[1]} r={4} fill="#fff" /></g> : null}
              </g>
            );
          }}
        </GeoidGlobe>
      </Camera>
      <Kicker t={id === 'hook_globe' ? 'Indian Ocean · geoid height' : 'The dent, from space'} y={150} />
      {id === 'hook_globe' ? <Headline t="106 metres lower than it should be" y={210} w={700} size={80} d={6} hi={[0, 1]} /> : null}
      <Tag t="≈ 1,200 km from Kanyakumari" x={space.margin} y={500} p={kk} c={C.accent} />
      <Tag t="Lowest point in the data: −106.9 m" x={space.margin} y={570} p={min} c="#fff" />
      <Tag t="≈ 3 million km² · about the size of India" x={space.margin} y={640} p={area} c={BLUE} />
      <GeoidLegend x={space.margin} y={780} d={20} h={200} />
      <SourceTag t="EGM2008 geoid (NGA) · colour bands every 10 m · vertical range exaggerated by colour, not by shape" d={10} />
    </AbsoluteFill>
  );
};

// ---------- flat map of the Indian Ocean ----------
export const FlatMap: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const field = cue(cues, 'field', f, 40); const min = cue(cues, 'min', f); const kk = cue(cues, 'kk', f, 30); const area = cue(cues, 'area', f, 50); const ship = cue(cues, 'ship', f, 60);
  const x = 120, y = 150, w = 1680, h = 800; const ring = geoCircle().center(KK).radius(1200 / 111.2).precision(2)();
  const gd = useGeoid();
  // −90 m contour as marching squares on the 0.25° grid (our own area check: ≈ 3.1 million km²)
  const cont = React.useMemo(() => {
    if (!gd) return [] as number[][][]; const g = gd.region; const segs: number[][][] = []; const th = -90; const z = (i: number, j: number) => g.z[j * g.nlon + i];
    for (let j = 40; j < 200; j++) for (let i = 120; i < 300; i++) {
      const v = [z(i, j), z(i + 1, j), z(i + 1, j + 1), z(i, j + 1)]; const pts: number[][] = [];
      const lonL = g.lon0 + i * g.step, latT = g.lat0 - j * g.step;
      const E = [[lonL, latT, lonL + g.step, latT, v[0], v[1]], [lonL + g.step, latT, lonL + g.step, latT - g.step, v[1], v[2]], [lonL, latT - g.step, lonL + g.step, latT - g.step, v[3], v[2]], [lonL, latT, lonL, latT - g.step, v[0], v[3]]];
      for (const [x1, y1, x2, y2, a, b] of E) if ((a < th) !== (b < th)) { const t = (th - a) / (b - a); pts.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t]); }
      if (pts.length === 2) segs.push(pts);
    } return segs;
  }, [gd]);
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.03}>
        <GeoidMap x={x} y={y} w={w} h={h} field={field}>
          {(p) => {
            const pm = p(MIN), pk = p(KK); const path = geoPath(p);
            return (
              <g>
                {area > 0 ? <g opacity={area}>{cont.map((s, i) => { const a = p(s[0] as any), b = p(s[1] as any); return a && b ? <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#fff" strokeWidth={3} /> : null; })}</g> : null}
                {kk > 0 ? <path d={path(ring) || ''} fill="none" stroke={C.accent} strokeWidth={3} strokeDasharray="14 10" opacity={kk} /> : null}
                {pk ? <g opacity={kk}><circle cx={pk[0]} cy={pk[1]} r={8} fill={C.accent} /><text x={pk[0] + 16} y={pk[1] - 12} fill={C.accent} fontFamily={HEAD} fontWeight={700} fontSize={28}>Kanyakumari</text></g> : null}
                {pm ? <g opacity={min}><circle cx={pm[0]} cy={pm[1]} r={12 + (1 - min) * 50} fill="none" stroke="#fff" strokeWidth={4} /><circle cx={pm[0]} cy={pm[1]} r={5} fill="#fff" /></g> : null}
                {ship > 0 ? <g opacity={ship}>{[[-20, 62], [-6, 50], [8, 57], [14, 75], [-12, 98], [2, 90]].map((a, i) => <path key={i} d={`M${p([a[1] - 14, a[0] + 3])![0]},${p([a[1] - 14, a[0] + 3])![1]} L${p([a[1] + 14, a[0] - 3])![0]},${p([a[1] + 14, a[0] - 3])![1]}`} stroke={C.accent} strokeWidth={3} strokeDasharray="4 9" />)}</g> : null}
              </g>
            );
          }}
        </GeoidMap>
      </Camera>
      <Kicker t={id === 'ship_tracks' ? 'Ship gravity surveys · schematic tracks' : 'Indian Ocean · geoid height'} y={70} />
      {min > 0 ? <Tag t="−106.9 m · lowest point in the EGM2008 grid" x={1850} y={900} p={min} c="#fff" anchor="right" /> : null}
      {area > 0 ? <Tag t="Inside the −90 m line: ≈ 3.1 million km²" x={1850} y={830} p={area} c={BLUE} anchor="right" /> : null}
      <GeoidLegend x={space.margin} y={600} d={60} h={230} />
      <SourceTag t="EGM2008 (NGA) · −90 m contour and area computed by us from the 0.25° grid" d={10} />
    </AbsoluteFill>
  );
};

// ---------- geoid profile along 4.7°N: true data, exaggerated vs true scale ----------
export const Profile: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const gd = useGeoid(); const draw = cue(cues, 'draw', f, 60); const dip = cue(cues, 'dip', f); const tr = cue(cues, 'true', f, 50); const sl = cue(cues, 'slope', f);
  const x0 = 160, x1 = 1760, yb = 640; const lo = 55, hi = 105;
  const pts = React.useMemo(() => !gd ? [] : Array.from({length: 161}, (_, i) => { const lon = lo + (i / 160) * (hi - lo); return [lon, sampleGeoid(gd, lon, 4.67)]; }), [gd]);
  const X = (lon: number) => x0 + ((lon - lo) / (hi - lo)) * (x1 - x0);
  const Ye = (v: number) => yb - 150 - v * 3.2; const Yt = (v: number) => yb - 150 - v * 3.2 * (1 - tr) - v * 0.012 * tr * 3.2 * 0; // true scale flattens towards the reference line
  const Y = (v: number) => yb - 150 - v * 3.2 * (1 - tr * 0.985);
  const n = Math.round(pts.length * draw); const d = pts.slice(0, n).map((p, i) => `${i ? 'L' : 'M'}${X(p[0])},${Y(p[1])}`).join(' ');
  const mi = pts.length ? pts.reduce((a, p, i) => (p[1] < pts[a][1] ? i : a), 0) : 0;
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.08}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <line x1={x0} y1={Y(0)} x2={x1} y2={Y(0)} stroke={C.ink.tertiary} strokeWidth={2} strokeDasharray="10 10" />
          <text x={x1} y={Y(0) - 14} textAnchor="end" fill={C.ink.tertiary} fontFamily={BODY} fontWeight={600} fontSize={26}>reference ellipsoid</text>
          {d ? <><path d={`${d} L${X(pts[n - 1][0])},${Y(0)} L${x0},${Y(0)} Z`} fill="rgba(60,90,230,0.28)" /><path d={d} fill="none" stroke={BLUE} strokeWidth={5} strokeLinejoin="round" /></> : null}
          {pts.length && dip > 0 ? <g opacity={dip}><line x1={X(pts[mi][0])} y1={Y(0)} x2={X(pts[mi][0])} y2={Y(pts[mi][1])} stroke="#fff" strokeWidth={3} /><circle cx={X(pts[mi][0])} cy={Y(pts[mi][1])} r={9} fill="#fff" /></g> : null}
          {[60, 70, 80, 90, 100].map((l) => <g key={l}><line x1={X(l)} y1={yb + 70} x2={X(l)} y2={yb + 82} stroke={C.ink.tertiary} /><text x={X(l)} y={yb + 120} textAnchor="middle" fill={C.ink.tertiary} fontFamily={BODY} fontSize={26}>{l}°E</text></g>)}
        </svg>
        {dip > 0 ? <Tag t="−106.9 m at 78.75°E" x={X(78.75) + 24} y={Y(-106.9) - 70} p={dip} c="#fff" /> : null}
        {sl > 0 ? <Tag t={tr > 0.5 ? 'True scale: a slope far too gentle to see' : 'Vertical scale exaggerated'} x={space.margin} y={170} p={sl} c={tr > 0.5 ? C.accent : C.ink.secondary} /> : null}
      </Camera>
      <Kicker t="Geoid height along 4.7°N" y={100} />
      <SourceTag t="EGM2008 (NGA), sampled along 4.67°N · the shape flattens toward true scale" d={8} />
    </AbsoluteFill>
  );
};

// ---------- ellipsoid vs geoid diagram ----------
export const EllipsoidDiagram: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const ell = cue(cues, 'ell', f, 40); const geo = cue(cues, 'geoid', f, 60); const bulge = cue(cues, 'bulge', f); const sink = cue(cues, 'sink', f); const lumpy = cue(cues, 'lumpy', f, 40);
  const cx = 960, cy = 620, rx = 640, ry = 380;
  const pathAt = (amp: number) => { const pts: string[] = []; for (let a = 0; a <= 360; a += 2) { const t = (a * Math.PI) / 180; const bump = lumpy * (Math.sin(t * 5) * 18 + Math.sin(t * 3 + 1) * 14) + (bulge * Math.exp(-((a - 300) ** 2) / 500) * 46) - sink * Math.exp(-((a - 70) ** 2) / 700) * 54; pts.push(`${cx + (rx + bump) * Math.cos(t) * amp},${cy + (ry + bump) * Math.sin(t) * amp}`); } return 'M' + pts.join(' L') + 'Z'; };
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.08}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={C.ink.tertiary} strokeWidth={3} strokeDasharray="14 12" opacity={ell} />
          <path d={pathAt(1)} fill="none" stroke={BLUE} strokeWidth={6} strokeDasharray={5200} strokeDashoffset={5200 * (1 - geo)} />
          <circle cx={cx} cy={cy} r={170} fill={C.deep} stroke={C.signal} strokeWidth={2} opacity={ell} />
        </svg>
        <Tag t="Reference ellipsoid: a smooth mathematical oval" x={space.margin} y={190} p={ell} c={C.ink.secondary} />
        <Tag t="Geoid: sea level under gravity alone" x={space.margin} y={260} p={geo} c={BLUE} />
        {bulge > 0 ? <Tag t="Dense rock pulls extra water → bulge" x={1840} y={175} p={bulge} c={C.accent} anchor="right" /> : null}
        {sink > 0 ? <Tag t="Lighter, hotter rock → sag" x={1280} y={930} p={sink} c="#fff" /> : null}
      </Camera>
      <Kicker t="Geoid vs ellipsoid" y={100} />
      <SourceTag t="Schematic, vertical size exaggerated" d={10} />
    </AbsoluteFill>
  );
};

// ---------- "no winds, no tides, no currents" ----------
export const StripAway: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const items = [['winds', 'Winds'], ['tides', 'Tides'], ['cur', 'Currents']] as const; const g = cue(cues, 'geoid', f, 50); const w = cue(cues, 'water', f, 40);
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.08}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <defs><radialGradient id="pl" cx="35%" cy="30%" r="75%"><stop offset="0%" stopColor="#6f95ff" /><stop offset="55%" stopColor="#2a4fc0" /><stop offset="100%" stopColor="#0b1a4a" /></radialGradient></defs>
          <circle cx={1300} cy={540} r={330} fill="url(#pl)" stroke={BLUE} strokeWidth={4} opacity={w} />
          <circle cx={1300} cy={540} r={330} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="8 10" opacity={g} />
        </svg>
        {items.map(([k, l], i) => { const p = cue(cues, k, f, 24); const s = ein(at(cues, k) + 14, at(cues, k) + 30, f); return (
          <div key={k} style={{position: 'absolute', left: space.margin, top: 250 + i * 150, opacity: p, fontFamily: HEAD, fontWeight: 700, fontSize: 88, color: C.ink.primary, transform: `translateX(${(1 - p) * -30}px)`}}>
            <span style={{position: 'relative'}}>{l}<span style={{position: 'absolute', left: 0, top: '54%', height: 8, width: `${s * 100}%`, background: C.down}} /></span>
          </div>); })}
        {g > 0 ? <Tag t="What remains: the geoid" x={1300} y={880} p={g} c="#fff" anchor="center" /> : null}
      </Camera>
      <Kicker t="Remove everything that moves" y={100} />
      <SourceTag t="Schematic" d={10} />
    </AbsoluteFill>
  );
};

// ---------- big numbers ----------
const STATS: Record<string, {n: string; u: string; l: string; c?: string}[]> = {
  stat_mgal: [{n: '50', u: 'mGal', l: 'weaker gravity'}, {n: '0.005', u: '%', l: 'of normal pull'}],
  stat_loc: [{n: '3', u: 'million km²', l: 'about the size of India'}, {n: '106', u: 'm', l: 'below the reference ellipsoid'}],
  stat_1948: [{n: '1948', u: '', l: 'Vening Meinesz reports the low'}],
  stat_220: [{n: '220', u: 'km', l: 'between the two GRACE satellites'}],
  stat_140: [{n: '140', u: 'million years', l: 'rewound in the models'}, {n: '20', u: 'million years', l: 'when the low took its present shape'}],
};
export const StatCards: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const it = STATS[id === 'ch2_stat' ? 'stat_mgal' : id]; const k = ['a', 'b'];
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.08}>
        <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, background: 'radial-gradient(ellipse at 30% 50%, rgba(40,70,205,0.22), transparent 60%)'}} />
        <Kicker t={id === 'stat_220' ? 'Two satellites, 220 km apart' : id === 'stat_140' ? 'Rewinding the mantle' : 'How weak is the pull?'} y={150} />
        {it.map((s, i) => { const p = cue(cues, k[i], f, 30, i === 0 && cues.a === undefined ? 0 : 0) || (i === 0 && cues.a === undefined ? ein(4, 30, f) : 0); return (
          <div key={i} style={{position: 'absolute', left: space.margin + i * 860, top: 330, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: s.n.length > 4 ? 190 : 250, letterSpacing: '-0.04em', color: i === 0 ? '#fff' : BLUE, lineHeight: 0.95, ...TNUM}}>{s.n}<span style={{fontSize: 72, marginLeft: 16, color: C.ink.secondary, letterSpacing: 0}}>{s.u}</span></div>
            <div style={{marginTop: 20, fontFamily: BODY, fontWeight: 600, fontSize: 44, color: C.ink.secondary, maxWidth: 760}}>{s.l}</div>
            <div style={{marginTop: 22, width: 220 * p, height: 4, background: C.accent}} />
          </div>); })}
      </Camera>
      <SourceTag t={id === 'stat_220' ? 'NASA / DLR GRACE mission' : id === 'stat_140' ? 'Pal & Ghosh, GRL, 2023 (model-based)' : 'Rao & Silpa 2023 · EGM2008 (NGA)'} d={10} />
    </AbsoluteFill>
  );
};

// ---------- gravity and mass: dense vs light rock ----------
export const MassPull: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const dn = cue(cues, 'dense', f, 40); const lt = cue(cues, 'light', f, 40);
  const col = (x: number, heavy: boolean, p: number) => (
    <g>
      <path d={`M${x - 330},${520 - (heavy ? 1 : -1) * 70 * p} Q${x},${520 - (heavy ? 1 : -1) * 120 * p - (heavy ? 0 : 0)} ${x + 330},${520 - (heavy ? 1 : -1) * 70 * p}`} fill="none" stroke={BLUE} strokeWidth={6} />
      <path d={`M${x - 330},${520} L${x + 330},${520}`} stroke={C.ink.tertiary} strokeDasharray="10 10" strokeWidth={2} />
      <rect x={x - 330} y={640} width={660} height={260} rx={14} fill={heavy ? 'rgba(245,200,76,0.20)' : 'rgba(255,107,90,0.14)'} stroke={C.stroke} />
      <circle cx={x} cy={770} r={(heavy ? 100 : 70) * p} fill={heavy ? C.accent : C.down} opacity={0.85} />
    </g>
  );
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.08}>
        <svg width={W} height={H} style={{position: 'absolute'}}>{col(500, true, dn)}{col(1420, false, lt)}</svg>
        <Tag t="Dense rock pulls more water: geoid bulges" x={500} y={250} p={dn} c={C.accent} anchor="center" />
        <Tag t="Lighter, hotter rock pulls less: geoid sinks" x={1420} y={250} p={lt} c="#fff" anchor="center" />
      </Camera>
      <Kicker t="Gravity follows mass" y={100} />
      <SourceTag t="Schematic, not to scale" d={10} />
    </AbsoluteFill>
  );
};

// ---------- ship survey (1948) ----------
export const ShipYear: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const y = cue(cues, 'year', f, 40); const nm = cue(cues, 'name', f, 30); const sv = cue(cues, 'survey', f, 40); const od = cue(cues, 'odd', f, 30);
  const wob = Math.sin(f / 14) * 6;
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.08}>
        <div style={{position: 'absolute', left: space.margin, top: 190, fontFamily: HEAD, fontWeight: 700, fontSize: 280, letterSpacing: '-0.04em', color: '#fff', opacity: y, transform: `translateY(${(1 - y) * 40}px)`, ...TNUM}}>1948</div>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <path d={`M0,${760 + wob} Q480,${740 - wob} 960,${760 + wob} T1920,${760 + wob} V1080 H0Z`} fill="rgba(40,90,205,0.30)" />
          <g transform={`translate(${900 + sv * 360 + f * 0.9},${700 + wob}) rotate(${wob * 0.3})`} opacity={sv}>
            <path d="M-170,0 L170,0 L130,56 L-130,56 Z" fill={C.ink.primary} /><rect x={-50} y={-50} width={90} height={50} fill={C.ink.primary} /><rect x={-12} y={-90} width={18} height={40} fill={C.ink.primary} />
          </g>
        </svg>
        {nm > 0 ? <Tag t="Felix Andries Vening Meinesz · Dutch geophysicist" x={space.margin} y={520} p={nm} c={C.accent} /> : null}
        {od > 0 ? <Tag t="Gravity here was weaker than the rest of his data suggested" x={space.margin} y={590} p={od} c="#fff" /> : null}
      </Camera>
      <SourceTag t="Vening Meinesz, 1948 · illustration" d={10} />
    </AbsoluteFill>
  );
};

// ---------- radar altimeter ----------
export const Altimeter: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const sat = cue(cues, 'sat', f, 30); const pulse = cue(cues, 'pulse', f, 60); const rm = cue(cues, 'remove', f, 40); const mp = cue(cues, 'map', f, 50);
  const t = (f % 40) / 40;
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.08}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <path d={`M0,820 Q480,${790 + 40 * Math.sin(f / 30)} 960,820 T1920,820 V1080 H0Z`} fill="rgba(40,90,205,0.32)" stroke={BLUE} strokeWidth={4} />
          <g opacity={sat} transform="translate(1500,230)"><rect x={-60} y={-24} width={120} height={48} rx={8} fill={C.ink.primary} /><rect x={-200} y={-12} width={110} height={24} fill={C.signal} /><rect x={90} y={-12} width={110} height={24} fill={C.signal} /></g>
          {pulse > 0 ? [0, 0.5].map((o, i) => { const q = (t + o) % 1; return <g key={i} opacity={pulse * (1 - q * 0.4)}><circle cx={1500} cy={260 + q * 540} r={22 + q * 160} fill="none" stroke={C.accent} strokeWidth={4} opacity={1 - q} /></g>; }) : null}
          {mp > 0 ? <g opacity={mp}><rect x={140} y={520} width={420} height={230} rx={12} fill="rgba(5,24,30,0.7)" stroke={C.stroke} /><path d="M160,650 Q250,720 340,720 T540,640" fill="none" stroke={BLUE} strokeWidth={6} /></g> : null}
        </svg>
        <Tag t="Radar altimeter: height of the sea surface from orbit" x={space.margin} y={150} p={sat} c={C.ink.primary} />
        {rm > 0 ? <Tag t="Remove tides and currents → what remains traces the geoid" x={space.margin} y={220} p={rm} c={C.accent} /> : null}
      </Camera>
      <Kicker t="Satellite altimetry" y={80} />
      <SourceTag t="Schematic" d={10} />
    </AbsoluteFill>
  );
};

// ---------- GRACE twin satellites ----------
export const Grace: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const pr = cue(cues, 'pair', f, 30); const mass = cue(cues, 'mass', f, 40); const weak = cue(cues, 'weak', f, 40); const gp = cue(cues, 'gap', f, 30);
  const sx = ((f * 6) % 2400) - 200; const gapBase = 300; const near = Math.exp(-(((sx + 150) - 1000) ** 2) / 90000);
  const gap = gapBase + 70 * mass * near * (1 - weak) - 70 * weak * near; const pt = (x: number) => 270 + 20 * Math.sin(x / 300);
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.08}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <path d="M-200,1250 Q960,640 2120,1250" fill="rgba(40,90,205,0.22)" stroke={BLUE} strokeWidth={4} />
          <circle cx={1000} cy={930} r={(70 + 40 * (1 - weak)) * (weak > 0 ? 0.5 : mass)} fill={weak > 0 ? C.down : C.accent} opacity={Math.max(mass, weak) * 0.85} />
          {[sx, sx - gap].map((x, i) => <g key={i} opacity={pr} transform={`translate(${x},${pt(x)}) scale(1.8)`}><rect x={-34} y={-16} width={68} height={32} rx={6} fill={C.ink.primary} /><rect x={-86} y={-8} width={44} height={16} fill={C.signal} /><rect x={42} y={-8} width={44} height={16} fill={C.signal} /></g>)}
          <line x1={sx - gap + 40} y1={pt(sx) + 40} x2={sx - 40} y2={pt(sx) + 40} stroke={C.accent} strokeWidth={4} opacity={gp} /><text x={sx - gap / 2} y={pt(sx) + 90} fill={C.accent} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={46} opacity={gp}>≈ 220 km</text>
        </svg>
        <Tag t="Two satellites, one following the other" x={space.margin} y={470} p={pr} c={C.ink.primary} />
        {mass > 0 && weak === 0 ? <Tag t="Extra mass below: the leader is pulled ahead, the gap stretches" x={space.margin} y={550} p={mass} c={C.accent} /> : null}
        {weak > 0 ? <Tag t="Weaker pull: the gap behaves differently" x={space.margin} y={550} p={weak} c="#fff" /> : null}
      </Camera>
      <Kicker t="GRACE · NASA and Germany" y={80} />
      <SourceTag t="Schematic, not to scale · simplified" d={10} />
    </AbsoluteFill>
  );
};

// ---------- seismic CT view of the Earth ----------
export const Tomography: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const sc = cue(cues, 'scan', f, 50); const bl = cue(cues, 'blob', f, 50); const lb = cue(cues, 'label', f, 30); const alt = cue(cues, 'alias', f, 30);
  const cx = 1180, cy = 560, R = 420;
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.08}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <circle cx={cx} cy={cy} r={R} fill={C.bg.raised} stroke={C.signal} strokeWidth={3} />
          <circle cx={cx} cy={cy} r={R * 0.55} fill="rgba(255,150,70,0.20)" stroke="rgba(255,150,70,0.5)" strokeWidth={2} />
          <circle cx={cx} cy={cy} r={R * 0.28} fill="rgba(255,210,120,0.3)" />
          {sc > 0 ? Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2 + f / 120; return <line key={i} x1={cx + R * 1.12 * Math.cos(a)} y1={cy + R * 1.12 * Math.sin(a)} x2={cx + R * 0.1 * Math.cos(a + 0.3)} y2={cy + R * 0.1 * Math.sin(a + 0.3)} stroke={C.accent} strokeWidth={2} strokeDasharray="6 12" opacity={0.5 * sc} />; }) : null}
          {sc > 0 ? [0, 1, 2].map((k) => { const q = ((f / 70) + k / 3) % 1; return <circle key={k} cx={cx + 300} cy={cy - 330} r={q * R * 1.1} fill="none" stroke={C.accent} strokeWidth={3} opacity={(1 - q) * 0.6 * sc} />; }) : null}
          <path d={`M${cx - 250},${cy + R * 0.56} Q${cx - 170},${cy + R * 0.56 - 190 * bl} ${cx},${cy + R * 0.56 - 120 * bl} T${cx + 250},${cy + R * 0.56} Z`} fill="rgba(255,107,90,0.55)" stroke={C.down} strokeWidth={3} opacity={bl} />
        </svg>
        <Tag t="Earthquake waves work like a CT scan" x={space.margin} y={190} p={sc} c={C.ink.primary} />
        {lb > 0 ? <><Tag t="African LLVP: hot, dense rock" x={space.margin} y={260} p={lb} c={C.down} /><Tag t="where waves slow down" x={space.margin} y={330} p={lb} c={C.down} /></> : null}
        {alt > 0 ? <Tag t="Also called the African blob" x={space.margin} y={420} p={alt} c={C.ink.secondary} /> : null}
      </Camera>
      <Kicker t="Seismic tomography" y={100} />
      <SourceTag t="Schematic cross-section, not to scale · LLVP = Large Low Shear Velocity Province" d={10} />
    </AbsoluteFill>
  );
};

// ---------- 140 Ma counter and India drifting north (schematic) ----------
export const Rewind: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const st = cue(cues, 'start', f, 30); const mv = cue(cues, 'move', f, 120); const sub = cue(cues, 'subduct', f, 50); const tdy = cue(cues, 'today', f, 40);
  const ma = Math.round(140 * (1 - mv)); const iy = lerp(820, 470, mv);
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.08}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <rect x={900} y={120} width={900} height={330} rx={16} fill="rgba(255,255,255,0.10)" stroke={C.stroke} opacity={st} /><text x={1350} y={300} textAnchor="middle" fill={C.ink.secondary} fontFamily={HEAD} fontWeight={700} fontSize={64} opacity={st}>Eurasian plate</text>
          <rect x={900} y={450} width={900} height={170} fill="rgba(40,90,205,0.28)" opacity={st} /><text x={915} y={548} textAnchor="start" fill={BLUE} fontFamily={HEAD} fontWeight={700} fontSize={44} opacity={st * (1 - mv)}>Tethys Ocean</text>
          <path d={`M1180,${iy} Q1300,${iy - 90} 1420,${iy - 150} Q1380,${iy + 30} 1300,${iy + 190} Q1220,${iy + 120} 1180,${iy}Z`} fill={C.accent} opacity={0.9 * st} />
          <text x={1300} y={iy + 70} textAnchor="middle" stroke={C.bg.base} strokeWidth={0} fill={C.bg.base} fontFamily={HEAD} fontWeight={700} fontSize={50} opacity={st}>India</text>
          {sub > 0 ? <path d="M1350,620 Q1420,760 1460,900" stroke={C.down} strokeWidth={10} fill="none" opacity={sub} strokeDasharray="14 10" /> : null}
        </svg>
        <div style={{position: 'absolute', left: space.margin, top: 240, fontFamily: HEAD, fontWeight: 700, fontSize: 220, letterSpacing: '-0.04em', color: '#fff', opacity: st, ...TNUM}}>{ma}<span style={{fontSize: 56, color: C.ink.secondary, marginLeft: 14, letterSpacing: 0}}>million years ago</span></div>
        {sub > 0 ? <Tag t="Tethys seafloor slides down into the mantle: subduction" x={space.margin} y={600} p={sub} c={C.down} /> : null}
        {tdy > 0 ? <Tag t="India is now attached to Asia" x={space.margin} y={670} p={tdy} c={C.accent} /> : null}
      </Camera>
      <Kicker t="Rewind" y={100} />
      <SourceTag t="Schematic positions, not a reconstruction" d={10} />
    </AbsoluteFill>
  );
};

// ---------- the models (more than a dozen) ----------
export const Models: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const gr = cue(cues, 'grid', f, 40); const mt = cue(cues, 'match', f, 50); const MATCH = new Set([4, 9]);
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.08}>
        <Tag t="More than a dozen supercomputer models" x={space.margin} y={170} p={gr} c={C.ink.primary} />
        {Array.from({length: 15}, (_, i) => { const col = i % 5, row = Math.floor(i / 5); const p = ein(8 + i * 3, 24 + i * 3, f) * gr; const ok = MATCH.has(i); return (
          <div key={i} style={{position: 'absolute', left: 140 + col * 330, top: 290 + row * 240, width: 290, height: 200, borderRadius: 14, background: C.bg.raised, border: `2px solid ${ok && mt > 0 ? C.signal : C.stroke}`, opacity: p, boxShadow: ok && mt > 0 ? '0 0 40px rgba(24,188,163,0.4)' : undefined, transform: `scale(${0.94 + 0.06 * p})`}}>
            <div style={{position: 'absolute', inset: 14, borderRadius: 8, background: `radial-gradient(circle at ${30 + rnd(i) * 40}% ${40 + rnd(i + 5) * 30}%, ${ok && mt > 0 ? 'rgba(60,90,230,0.9)' : 'rgba(60,90,230,0.25)'} 0%, rgba(14,62,72,0.8) 60%)`}} />
            <div style={{position: 'absolute', right: 18, bottom: 14, fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: ok && mt > 0 ? C.signal : C.down, opacity: mt}}>{ok ? '✓' : '✕'}</div>
          </div>); })}
        {mt > 0 ? <Tag t="Only some end with a gravity hole in the right place, at the right depth" x={space.margin} y={850} p={mt} c={C.signal} /> : null}
      </Camera>
      <Kicker t="Which models match reality?" y={90} />
      <SourceTag t="Pal & Ghosh, GRL, 2023 · illustration of the method, not the paper's results" d={10} />
    </AbsoluteFill>
  );
};

// ---------- the cutaway: sinking slab disturbs the African blob; plumes rise under the Indian Ocean ----------
export const Cutaway: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const sl = cue(cues, 'slab', f, 80); const bl = cue(cues, 'blob', f, 40); const ds = cue(cues, 'disturb', f, 50); const pl = cue(cues, 'plume', f, 70); const lo = cue(cues, 'low', f, 60); const ag = cue(cues, 'age', f, 30);
  const sag = 46 * lo;
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <rect x={120} y={260} width={1680} height={640} rx={20} fill={C.bg.raised} stroke={C.stroke} />
          <path d="M120,420 H1800" stroke="rgba(255,255,255,0.12)" strokeDasharray="8 10" /><rect x={120} y={780} width={1680} height={120} fill="rgba(255,150,70,0.12)" />
          <path d={`M120,300 H760 Q1100,${300 + sag} 1440,300 H1800`} fill="none" stroke={BLUE} strokeWidth={6} />
          <text x={140} y={290} fill={C.ink.tertiary} fontFamily={BODY} fontSize={24}>surface (geoid)</text>
          <path d={`M300,340 L${300 + 560 * sl},${340 + 440 * sl} L${340 + 560 * sl},${360 + 440 * sl} L340,360Z`} fill="rgba(143,176,255,0.55)" stroke={BLUE} strokeWidth={3} />
          <path d="M1250,900 Q1330,720 1520,740 Q1660,760 1710,900Z" fill="rgba(255,107,90,0.55)" stroke={C.down} strokeWidth={3} opacity={bl} />
          {ds > 0 ? <path d="M820,800 L1050,810" stroke="#fff" strokeWidth={6} strokeDasharray="10 8" opacity={ds} /> : null}
          {pl > 0 ? [0, 1, 2].map((i) => <path key={i} d={`M${1250 + i * 70},780 Q${1130 + i * 20},${600 - 80 * pl} ${1030 + i * 90},${470 - 60 * pl}`} stroke={C.down} strokeWidth={14} fill="none" opacity={0.7 * pl} strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - pl)} />) : null}
        </svg>
        <Tag t="Tethys slab sinks" x={320} y={560} p={sl} c={BLUE} />
        <Tag t="African LLVP" x={1500} y={930} p={bl} c="#ffc2b8" anchor="center" />
        {ds > 0 ? <Tag t="Slab disturbs the edge of the blob" x={620} y={840} p={ds} c="#fff" /> : null}
        {pl > 0 ? <Tag t="Hot plumes spread under the Indian Ocean" x={820} y={330} p={pl} c="#ffc2b8" /> : null}
        {lo > 0 ? <Tag t="Less mass → weaker gravity → geoid sags" x={1060} y={210} p={lo} c="#fff" anchor="center" /> : null}
        {ag > 0 ? <Tag t="Present shape ≈ 20 million years ago" x={1500} y={125} p={ag} c={C.accent} anchor="center" /> : null}
      </Camera>
      <Kicker t="The best current explanation" y={100} />
      <SourceTag t="Schematic cross-section · model-based (Pal & Ghosh, GRL, 2023) · not to scale" d={10} />
    </AbsoluteFill>
  );
};

// ---------- evidence cards ----------
export const Doc: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const d = id === 'ch5_doc' ? {journal: 'Geophysical Research Letters', meta: '16 May 2023 · doi:10.1029/2022GL102694', title: 'How the Indian Ocean Geoid Low Was Formed', lines: ['Authors: Debanjan Pal, Attreyee Ghosh', 'Indian Institute of Science, Bengaluru', 'Method: mantle convection and plate-motion models, back 140 million years', 'Result: the low is linked to sunken Tethys slabs and plumes from the African LLVP'], hi: [2, 3]}
    : {journal: 'Earth-Science Reviews', meta: 'February 2023 · doi:10.1016/j.earscirev.2022.104309', title: 'A review of geophysical research: Perspective into the Indian Ocean Geoid Low', lines: ['Authors: Rao, Silpa', 'A review of the research on the Indian Ocean Geoid Low', 'Source for the size, depth and gravity numbers used in this video'], hi: [2]};
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.08}>
        <Headline t={id === 'ch5_doc' ? 'The 2023 IISc study' : 'The review paper'} y={200} w={820} size={80} d={2} hi={[1]} />
        <Body t={id === 'ch5_doc' ? 'Bengaluru researchers rewound the mantle.' : 'Where the headline numbers come from.'} y={420} w={760} d={10} />
        <DocCard x={980} y={170} w={760} d={4} journal={d.journal} meta={d.meta} title={d.title} lines={d.lines} hi={d.hi} hiAt={at(cues, 'hl', 40)} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- cautions and open questions ----------
export const Caution: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame();
  const items: [string, string][] = id === 'ch6_open' ? [['How hot and how dense are the plumes?', 'q1'], ['How rigid do sinking slabs stay on the way down?', 'q2'], ['How long will the gravity hole last?', 'q3']] : [['Other mantle structures contribute too', 'm1'], ['Outside scientists call the work careful', 'm2'], ['But not the final word', 'm3']];
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.08}>
        <Kicker t={id === 'ch6_open' ? 'Open questions' : 'What this does and does not prove'} y={120} />
        {items.map(([t, k], i) => { const p = cue(cues, k, f, 30); return (
          <div key={k} style={{position: 'absolute', left: space.margin, top: 250 + i * 190, opacity: p, transform: `translateX(${(1 - p) * -40}px)`, display: 'flex', alignItems: 'center', gap: 28}}>
            <div style={{width: 18, height: 100, background: id === 'ch6_open' ? C.accent : BLUE, borderRadius: 4}} />
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 62, color: C.ink.primary, letterSpacing: '-0.02em'}}>{t}</div>
          </div>); })}
        {id === 'ch6_open' && cues.lasts !== undefined ? <Tag t="Researchers expect it to last many millions of years, then fade" x={space.margin} y={900} p={cue(cues, 'lasts', f)} c={C.accent} /> : null}
      </Camera>
      <SourceTag t={id === 'ch6_open' ? 'Open questions named by the researchers and by us' : 'Pal & Ghosh 2023; Scientific American coverage, 2023'} d={10} />
    </AbsoluteFill>
  );
};

// ---------- finale / end card ----------
export const Finale: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const p = ein(10, 50, f);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, opacity: p}}>
        <Img src={staticFile(logo.src)} style={{width: logo.endCard.size, height: logo.endCard.size, borderRadius: '50%'}} />
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 96, color: C.ink.primary, letterSpacing: '-0.02em'}}>Science Today</div>
        <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 38, color: C.ink.secondary}}>Hidden planetary anomalies, explained</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- sources ----------
export const Sources: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const L: [string, string][] = [['a', 'Pal & Ghosh (2023). How the Indian Ocean Geoid Low Was Formed. Geophysical Research Letters · doi:10.1029/2022GL102694'], ['a', 'Rao & Silpa (2023). A review of geophysical research: Perspective into the Indian Ocean Geoid Low. Earth-Science Reviews · doi:10.1016/j.earscirev.2022.104309'], ['b', 'Vening Meinesz (1948), gravity surveys at sea · EGM2008 geoid model, NGA (data used for every map and profile)'], ['c', 'NASA / DLR GRACE mission · Scientific American (2023) coverage of the IISc study'], ['d', 'Narration is an AI voice. Maps are drawn from EGM2008 data; cross-sections and the Tethys drift are schematic.']];
  return (
    <AbsoluteFill>
      <Kicker t="Sources" y={110} />
      {L.map(([k, t], i) => { const p = cue(cues, k, f, 24); return <div key={i} style={{position: 'absolute', left: space.margin, top: 230 + i * 150, width: 1500, opacity: p, transform: `translateY(${(1 - p) * 20}px)`, fontFamily: BODY, fontWeight: 600, fontSize: 36, lineHeight: 1.3, color: i === 4 ? C.accent : C.ink.primary}}>{t}</div>; })}
    </AbsoluteFill>
  );
};

// ---------- key-term chip layer (generic beat marker) ----------
export const ChipLayer: React.FC<{chips: [number, string][]}> = ({chips}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {chips.map(([f0, txt], i) => { const p = ein(f0, f0 + 14, f) * (1 - ein(f0 + 78, f0 + 92, f)); if (p <= 0.01) return null; return (
        <div key={i} style={{position: 'absolute', right: 170, top: 58, opacity: p, transform: `translateY(${(1 - p) * -14}px)`, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 26px', borderRadius: radius.pill, background: 'rgba(5,24,30,0.78)', border: `1.5px solid ${C.stroke}`, fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.ink.primary}}>
          <span style={{width: 12, height: 12, borderRadius: 6, background: C.accent}} />{txt}
        </div>); })}
    </AbsoluteFill>
  );
};
