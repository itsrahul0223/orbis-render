// Orbis Report ep05: scenes 2 (impacts, economy, outlook, sources, finale).
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {geoOrthographic, geoEquirectangular, geoPath, geoGraticule10} from 'd3-geo';
import {color as C, motion as M, space, radius, logo} from '../brand/orbis-report';
import {Camera, Kicker, Headline, SourceTag, Odometer, ein, eout, lerp, HEAD, BODY, TNUM, W, H, LAND, WORLD, countryFeat} from './kit';
import {SceneProps, cue, at, Tag, Words, Backdrop, Panel, rnd} from './parts';

// ---------- heat: thermometer + years chain ----------
export const HeatYears: React.FC<SceneProps & {id: string}> = ({cues, dur}) => {
  const f = useCurrentFrame(); const th = ein(at(cues, 'th', 10), at(cues, 'th', 10) + 60, f);
  const yrs = [{y: '2023', t: '2nd hottest year on record', k: 'y23', c: C.signal}, {y: '2024', t: 'The hottest year on record', k: 'y24', c: C.warm}, {y: '2026', t: 'On track for one of the hottest', k: 'y26', c: C.accent}, {y: '2027', t: 'El Niño adds to the heat', k: 'y27', c: C.accent}];
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <Backdrop x={25} y={50} c="rgba(255,74,58,0.14)" />
        <Kicker t="The air above land" y={96} />
        <svg width={620} height={820} style={{position: 'absolute', left: 150, top: 160}}>
          <rect x={90} y={40} width={64} height={640} rx={32} fill="rgba(234,242,255,0.08)" stroke={C.stroke} strokeWidth={2} />
          <rect x={90 + 8} y={680 - 600 * th * 0.78} width={48} height={600 * th * 0.78 + 8} rx={24} fill={`url(#tg)`} />
          <defs><linearGradient id="tg" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stopColor={C.warm} /><stop offset="100%" stopColor={C.accent} /></linearGradient></defs>
          <circle cx={122} cy={716} r={62} fill={C.accent} /><circle cx={122} cy={716} r={62} fill="none" stroke={C.accentDim} strokeWidth={14 + 6 * Math.sin(f / 9)} />
          {[0, 1, 2].map((i) => <g key={i}><line x1={170} x2={210} y1={680 - i * 190} y2={680 - i * 190} stroke={C.ink.tertiary} strokeWidth={2} /><text x={222} y={688 - i * 190} fontFamily={BODY} fontWeight={500} fontSize={26} fill={C.ink.tertiary} style={TNUM}>{i === 2 ? '+2°C' : i === 1 ? '+1°C' : 'normal'}</text></g>)}
        </svg>
        <div style={{position: 'absolute', left: 560, top: 190, fontFamily: BODY, fontWeight: 700, fontSize: 210, lineHeight: 1, color: C.accent, ...TNUM, letterSpacing: '-0.04em', opacity: ein(10, 30, f)}}>+<Odometer v={2} d={at(cues, 'th', 10)} size={210} c={C.accent} dur={46} />°C</div>
        <div style={{position: 'absolute', left: 560, top: 430, width: 700, fontFamily: BODY, fontWeight: 600, fontSize: 38, lineHeight: 1.3, color: C.ink.secondary, opacity: ein(30, 52, f)}}>November 2026 global temperature anomaly. First time above 2°C on record.</div>
        <div style={{position: 'absolute', left: 1160, top: 200, width: 640}}>
          {yrs.map((y, i) => { const p = cue(cues, y.k, f, 22); return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, marginBottom: 46, opacity: p, transform: `translateX(${(1 - p) * 40}px)`}}>
              <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 62, color: y.c, ...TNUM, width: 170}}>{y.y}</div>
              <div style={{width: 6, alignSelf: 'stretch', background: y.c, borderRadius: 3}} />
              <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 34, lineHeight: 1.25, color: C.ink.primary}}>{y.t}</div>
            </div>); })}
        </div>
        <SourceTag t="WMO / Down To Earth / Al Jazeera, Dec 2026" d={40} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- peak months ----------
export const MonthlyPeak: React.FC<SceneProps & {id: string}> = ({cues, dur}) => {
  const f = useCurrentFrame(); const cols = [{m: 'Dec', v: 3.7, k: 'd'}, {m: 'Jan', v: 3.8, k: 'j'}, {m: 'Feb', v: 3.4, k: 'f'}];
  const base = 880, sc = 130;
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <Backdrop x={60} y={45} c="rgba(255,74,58,0.10)" />
        <Kicker t="WMO forecast · central & eastern Pacific · above normal" y={96} />
        <Headline t="The peak is still ahead" x={space.margin} y={150} w={1300} size={84} d={2} hi={[3, 4]} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <line x1={400} x2={1500} y1={base} y2={base} stroke={C.ink.secondary} strokeWidth={2} />
          {cols.map((c, i) => { const p = cue(cues, c.k, f, 34) || ein(10 + i * 20, 44 + i * 20, f) * 0; const h = c.v * sc * p; const x = 480 + i * 340; return (
            <g key={c.m}><rect x={x} y={base - h} width={220} height={h} rx={12} fill={c.v === 3.8 ? C.accent : 'rgba(255,74,58,0.55)'} />
              <text x={x + 110} y={base - h - 22} textAnchor="middle" fontFamily={BODY} fontWeight={700} fontSize={72} fill={C.ink.primary} style={TNUM} opacity={p}>+{(c.v * p).toFixed(1)}°C</text>
              <text x={x + 110} y={base + 52} textAnchor="middle" fontFamily={BODY} fontWeight={600} fontSize={36} fill={C.ink.secondary}>{c.m}</text></g>); })}
        </svg>
        <Tag t="December–February average: a record 3.6°C" x={1650} y={300} p={cue(cues, 'avg', f, 20)} anchor="right" c={C.accent} size={36} />
        <SourceTag t="WMO news release, 3 Dec 2026" d={30} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- impact globe (HERO): pins that follow the rain ----------
const PINS: Record<string, {ll: [number, number]; lab: string; sub: string; col: string; rot: [number, number]}> = {
  ec: {ll: [-78.5, -1.5], lab: 'Peru & Ecuador', sub: 'Torrential rain → flooding', col: C.signal, rot: [95, -4]},
  ca: {ll: [-120, 37], lab: 'California', sub: 'Powerful storms · king tides', col: C.signal, rot: [110, -20]},
  id: {ll: [113, -1], lab: 'Indonesia', sub: 'Unprecedented wildfires', col: C.accent, rot: [-105, -2]},
  bb: {ll: [88, 14], lab: 'Bay of Bengal', sub: 'More cyclone activity', col: C.warm, rot: [-92, -12]},
  in: {ll: [79, 22], lab: 'India', sub: 'Below-normal monsoon', col: C.accent, rot: [-80, -18]},
};
export const ImpactGlobe: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const order = id === 'ch4_globe1' ? ['ec'] : ['ec', 'ca', 'id', 'bb', 'in']; const t = order.map((k) => at(cues, k, 20 + order.indexOf(k) * 100));
  // rotation eases between pin rotations at each cue
  let rot: [number, number] = PINS.ec.rot;
  order.forEach((k, i) => { const p = ein(t[i] - 30, t[i] + 20, f); const prev = i ? PINS[order[i - 1]].rot : [PINS.ec.rot[0] - 20, -6]; rot = [lerp(prev[0], PINS[k].rot[0], p), lerp(prev[1], PINS[k].rot[1], p)] as [number, number]; if (f < t[i] - 30) rot = (i ? [PINS[order[i - 1]].rot[0], PINS[order[i - 1]].rot[1]] : [PINS.ec.rot[0] - 20, -6]) as [number, number]; });
  // choose rotation based on the latest active pin
  const act = order.map((k, i) => (f >= t[i] - 30 ? i : -1)).reduce((a, b) => Math.max(a, b), -1);
  const cur = act < 0 ? [PINS.ec.rot[0] - 20, -6] : PINS[order[act]].rot; const prev = act <= 0 ? [PINS.ec.rot[0] - 20, -6] : PINS[order[act - 1]].rot; const pp = act < 0 ? 0 : ein(t[act] - 30, t[act] + 24, f);
  const R: [number, number] = [lerp(prev[0], cur[0], pp) + 3 * Math.sin(f / 80), lerp(prev[1], cur[1], pp)];
  const cx = 1130, cy = 540, r = 430; const proj = geoOrthographic().scale(r).translate([cx, cy]).rotate([R[0], R[1]]).clipAngle(90); const path = geoPath(proj);
  const centre: [number, number] = [-R[0], -R[1]];
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.03}>
        <Backdrop x={65} y={50} c="rgba(143,188,255,0.12)" />
        <Kicker t="El Niño, in the news, right now" y={96} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <circle cx={cx} cy={cy} r={r * 1.18} fill="none" stroke="rgba(143,188,255,0.12)" strokeWidth={26} />
          <circle cx={cx} cy={cy} r={r} fill={C.bg.raised} />
          <path d={path(geoGraticule10()) || ''} fill="none" stroke={C.stroke} strokeWidth={1} />
          <path d={path(LAND) || ''} fill="rgba(234,242,255,0.12)" stroke="rgba(234,242,255,0.6)" strokeWidth={1.4} />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(143,188,255,0.55)" strokeWidth={2.5} />
          {order.map((k, i) => { const P = PINS[k]; const p = ein(t[i], t[i] + 20, f); const xy = proj(P.ll); if (!xy || p <= 0) return null; const d = Math.hypot(xy[0] - cx, xy[1] - cy); if (d > r - 4) return null; return (
            <g key={k} opacity={p}><circle cx={xy[0]} cy={xy[1]} r={10} fill={P.col} /><circle cx={xy[0]} cy={xy[1]} r={26 + 10 * Math.sin(f / 7 + i)} fill="none" stroke={P.col} strokeWidth={3} /></g>); })}
          {id === 'ch4_globe1' ? (() => { const P = PINS.ec; const xy = proj(P.ll); const p = ein(t[0], t[0] + 24, f); if (!xy || p <= 0) return null; return <g opacity={p}><circle cx={xy[0]} cy={xy[1]} r={52} fill="rgba(255,74,58,0.22)" stroke={C.accent} strokeWidth={4} /><line x1={space.margin + 700} y1={470} x2={xy[0] - 52} y2={xy[1]} stroke={C.accent} strokeWidth={4} /></g>; })() : null}
        </svg>
        <div style={{position: 'absolute', left: space.margin, top: id === 'ch4_globe1' ? 400 : 250, width: 640}}>
          {order.map((k, i) => { const P = PINS[k]; const p = ein(t[i], t[i] + 22, f); return (
            <div key={k} style={{marginBottom: 30, opacity: p, transform: `translateX(${(1 - p) * -30}px)`, borderLeft: `6px solid ${P.col}`, paddingLeft: 24}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: id === 'ch4_globe1' ? 72 : 56, color: C.ink.primary, lineHeight: 1}}>{P.lab}</div>
              <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 32, color: C.ink.secondary, marginTop: 8}}>{P.sub}</div>
            </div>); })}
        </div>
        <SourceTag t="WMO · Down To Earth · Al Jazeera (3 Dec 2026)" d={30} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- India monsoon (HERO) ----------
export const IndiaMonsoon: React.FC<SceneProps & {id: string}> = ({cues, dur}) => {
  const f = useCurrentFrame(); const proj = geoEquirectangular().rotate([-80, 0]).center([0, 22]).scale(760).translate([520, 540]); const path = geoPath(proj);
  const india = countryFeat('356'); const dry = ein(at(cues, 'dry', 40), at(cues, 'dry', 40) + 60, f); const g = cue(cues, 'gauge', f, 40);
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <Backdrop x={30} y={50} c="rgba(255,143,126,0.10)" />
        <Kicker t="India · southwest monsoon 2026" y={96} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <defs><linearGradient id="indg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.signal} /><stop offset="100%" stopColor={C.warm} /></linearGradient></defs>
          <path d={path(india) || ''} fill={`rgba(255,143,126,${0.15 + 0.5 * dry})`} stroke={C.warm} strokeWidth={3} />
          <path d={path(geoGraticule10()) || ''} fill="none" stroke={C.stroke} strokeWidth={1} />
          {Array.from({length: 18}).map((_, i) => { const x = 380 + rnd(i) * 340, y = 300 + rnd(i + 40) * 520; const a = (1 - dry) * 0.9; return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 34} stroke={C.signal} strokeWidth={3} strokeLinecap="round" opacity={a * (0.4 + 0.6 * rnd(i + 9))} />; })}
        </svg>
        <div style={{position: 'absolute', left: 980, top: 240, fontFamily: BODY, fontWeight: 700, fontSize: 190, lineHeight: 1, color: C.warm, ...TNUM, letterSpacing: '-0.04em', opacity: ein(30, 50, f)}}>10–15%</div>
        <div style={{position: 'absolute', left: 980, top: 450, width: 780, fontFamily: HEAD, fontWeight: 700, fontSize: 70, lineHeight: 1.04, color: C.ink.primary, opacity: ein(40, 62, f)}}>lower rainfall this summer</div>
        <div style={{position: 'absolute', left: 980, top: 640, width: 780, opacity: g}}>
          <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 26, color: C.ink.tertiary, letterSpacing: 2, marginBottom: 10}}>RAINFALL AS % OF NORMAL</div>
          <div style={{position: 'relative', height: 40, borderRadius: 20, background: 'rgba(234,242,255,0.1)'}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${85 * g}%`, borderRadius: 20, background: `linear-gradient(90deg, ${C.signal}, ${C.warm})`}} />
            <div style={{position: 'absolute', left: '100%', top: -8, bottom: -8, width: 4, background: C.ink.primary}} />
            <div style={{position: 'absolute', left: '85%', top: -8, bottom: -8, width: 3, background: C.warm}} />
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10, fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.ink.secondary}}><span style={{color: C.warm}}>85–90%</span><span>normal</span></div>
        </div>
        <Tag t="Amanda Maycock, University of Leeds" x={980} y={840} p={cue(cues, 'who', f, 20)} c={C.ink.secondary} size={28} />
        <SourceTag t="Newsweek (Sep 2026) citing A. Maycock · Down To Earth (Dec 2026)" d={30} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- rice pressure points (MAP) ----------
export const RiceMap: React.FC<SceneProps & {id: string}> = ({cues, dur}) => {
  const f = useCurrentFrame(); const proj = geoEquirectangular().rotate([-98, 0]).center([0, 16]).scale(520).translate([620, 580]); const path = geoPath(proj);
  const ids = [['356', 'India', 'in'], ['764', 'Thailand', 'th'], ['704', 'Vietnam', 'vn']]; const buf = cue(cues, 'buf', f, 30);
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.05}>
        <Backdrop x={35} y={50} c="rgba(255,143,126,0.10)" />
        <Kicker t="Rice imports under threat · drought risk" y={96} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <path d={path(LAND) || ''} fill="rgba(234,242,255,0.07)" stroke="rgba(234,242,255,0.35)" strokeWidth={1.2} />
          {ids.map(([id, n, k]) => { const p = cue(cues, k, f, 24) || ein(20, 44, f) * 0; const ft = countryFeat(id); return <path key={id} d={path(ft) || ''} fill={`rgba(255,74,58,${0.1 + 0.55 * p})`} stroke={C.accent} strokeWidth={2 + 2 * p} />; })}
          {ids.map(([id, n, k]) => { const ft = countryFeat(id); const c = ft ? path.centroid(ft) : [0, 0]; const p = cue(cues, k, f, 24); return <g key={id} opacity={p}><circle cx={c[0]} cy={c[1]} r={9} fill={C.accent} /><text x={k === 'th' ? c[0] - 22 : k === 'vn' ? c[0] + 46 : c[0] + 22} y={c[1] + (k === 'vn' ? -46 : k === 'th' ? 40 : 10)} textAnchor={k === 'th' ? 'end' : 'start'} fontFamily={BODY} fontWeight={700} fontSize={36} fill={C.ink.primary} paintOrder="stroke" stroke={C.bg.base} strokeWidth={8}>{n}</text></g>; })}
        </svg>
        <div style={{position: 'absolute', left: 1290, top: 250, width: 520, opacity: buf, transform: `translateY(${(1 - buf) * 20}px)`}}>
          <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 26, letterSpacing: 2, color: C.ink.tertiary, marginBottom: 14}}>THE BUFFERS</div>
          {['Reservoirs', 'Stored foodgrain'].map((b, i) => <div key={b} style={{marginBottom: 22, padding: '22px 28px', borderRadius: 16, background: 'rgba(16,34,74,0.85)', border: `1.5px solid ${C.stroke}`, fontFamily: HEAD, fontWeight: 700, fontSize: 52, color: C.ink.primary}}>{b}</div>)}
          <div style={{marginTop: 30, fontFamily: HEAD, fontStyle: 'italic', fontWeight: 600, fontSize: 48, lineHeight: 1.1, color: C.warm}}>How long will they last if El Niño persists into spring?</div>
        </div>
        <SourceTag t="Newsweek (26 Sep 2026) · expert warning on rice imports" d={30} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- food price bars (HERO) ----------
export const FoodBars: React.FC<SceneProps & {id: string}> = ({cues, dur}) => {
  const f = useCurrentFrame(); const bars = [{l: 'Mohaddes (Cambridge)', v: 15, t: 'mid-teens %', k: 'a', note: 'global food prices, effects up to 2 years'}, {l: 'Goldman Sachs', v: 16, t: '~16%', k: 'b', note: 'global food commodity prices'}];
  const fao = cue(cues, 'fao', f, 26);
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <Backdrop x={45} y={50} c="rgba(255,74,58,0.10)" />
        <Kicker t="Expected rise in global food prices" y={96} />
        <div style={{position: 'absolute', left: space.margin, top: 170, opacity: fao, transform: `translateY(${(1 - fao) * 20}px)`}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 68, color: C.ink.primary}}>FAO: August food prices <span style={{color: C.accent}}>highest since 2022</span></div>
        </div>
        {bars.map((b, i) => { const p = cue(cues, b.k, f, 40); return (
          <div key={b.k} style={{position: 'absolute', left: space.margin, top: 400 + i * 200, width: 1700}}>
            <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 32, color: '#CBD5E1', marginBottom: 12, opacity: p}}>{b.l} · {b.note}</div>
            <div style={{height: 84, width: 1230 * (b.v / 20) * p, borderRadius: 12, background: i === 1 ? `linear-gradient(90deg, ${C.warm}, ${C.accent})` : 'linear-gradient(90deg, rgba(255,143,126,0.5), rgba(255,74,58,0.8))', position: 'relative'}}>
              <div style={{position: 'absolute', left: '100%', marginLeft: 24, top: 0, fontFamily: BODY, fontWeight: 700, fontSize: 70, color: C.ink.primary, whiteSpace: 'nowrap', ...TNUM}}>{b.t}</div>
            </div>
          </div>); })}
        <SourceTag t="Newsweek, 26 Sep 2026 (FAO, K. Mohaddes, Goldman Sachs via The Guardian)" d={30} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- which goods move first + lag ----------
export const LagBar: React.FC<SceneProps & {id: string}> = ({cues, dur}) => {
  const f = useCurrentFrame(); const X0 = 300, CWd = 1400; const first = cue(cues, 'first', f, 24); const lag = cue(cues, 'lag', f, 40); const reg = cue(cues, 'reg', f, 24);
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <Backdrop x={55} y={55} c="rgba(255,143,126,0.10)" />
        <Kicker t="What moves first, and what lags" y={96} />
        <div style={{position: 'absolute', left: space.margin, top: 170, display: 'flex', gap: 24, opacity: first, transform: `translateY(${(1 - first) * 20}px)`}}>
          {['Chocolate', 'Sugar'].map((g) => <div key={g} style={{padding: '20px 40px', borderRadius: 18, background: 'rgba(255,74,58,0.18)', border: `2px solid ${C.accent}`, fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: C.ink.primary}}>{g}</div>)}
          <div style={{alignSelf: 'center', fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.ink.secondary}}>expected to move first · thin global buffers</div>
        </div>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          {Array.from({length: 19}).map((_, i) => <g key={i} opacity={lag}><line x1={X0 + (i / 18) * CWd} x2={X0 + (i / 18) * CWd} y1={470} y2={620} stroke={C.stroke} strokeWidth={i % 3 === 0 ? 2 : 1} />{i % 3 === 0 ? <text x={X0 + (i / 18) * CWd} y={660} textAnchor="middle" fontFamily={BODY} fontWeight={500} fontSize={26} fill={C.ink.tertiary} style={TNUM}>{i}</text> : null}</g>)}
          <rect x={X0 + (3 / 18) * CWd} y={500} width={(13 / 18) * CWd * lag} height={90} rx={14} fill={C.warm} opacity={0.9} />
          <text x={X0 + (3 / 18) * CWd + 24} y={560} fontFamily={BODY} fontWeight={700} fontSize={44} fill={C.bg.base} opacity={lag}>Coffee · palm oil: 3 to 16 months</text>
          <text x={X0 + CWd / 2} y={700} textAnchor="middle" fontFamily={BODY} fontWeight={600} fontSize={28} fill={C.ink.tertiary} opacity={lag}>MONTHS AFTER THE CLIMATE SIGNAL → price spikes can land well into 2027</text>
        </svg>
        <div style={{position: 'absolute', left: space.margin, top: 780, display: 'flex', gap: 22, opacity: reg}}>
          {['South Asia', 'Southeast Asia', 'Western Africa'].map((r) => <Tag key={r} t={r + ' · most severe'} x={0} y={0} p={1} c={C.accent} size={32} />)}
          <Tag t="United States · expected to avoid major shortages" x={0} y={0} p={1} c={C.signal} size={32} />
        </div>
        <SourceTag t="Newsweek, 26 Sep 2026 (K. Mohaddes, M. Qaim, A. Maycock)" d={30} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- cost bars: Dartmouth (HERO) ----------
export const CostBars: React.FC<SceneProps & {id: string}> = ({cues, dur}) => {
  const f = useCurrentFrame(); const a = cue(cues, 'a', f, 44) || ein(10, 54, f), b = cue(cues, 'b', f, 44), tail = cue(cues, 'tail', f, 50);
  const bar = (x: number, v: number, p: number, lab: string, c: string) => <g key={lab}><rect x={x} y={780 - 480 * (v / 6) * p} width={300} height={480 * (v / 6) * p} rx={12} fill={c} /><text x={x + 150} y={760 - 480 * (v / 6) * p} textAnchor="middle" fontFamily={BODY} fontWeight={700} fontSize={84} fill={C.ink.primary} style={TNUM}>${(v * p).toFixed(1)}T</text><text x={x + 150} y={840} textAnchor="middle" fontFamily={BODY} fontWeight={600} fontSize={36} fill={C.ink.secondary}>{lab}</text></g>;
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <Backdrop x={35} y={55} c="rgba(255,74,58,0.10)" />
        <Kicker t="Global economic cost over the following five years" y={96} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <line x1={300} x2={1060} y1={780} y2={780} stroke={C.ink.secondary} strokeWidth={2} />
          {bar(380, 4.1, a, '1982–83', 'rgba(143,188,255,0.85)')}
          {bar(740, 5.7, b, '1997–98', C.accent)}
        </svg>
        <div style={{position: 'absolute', left: 1180, top: 300, width: 640, opacity: tail, transform: `translateY(${(1 - tail) * 20}px)`}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 200, lineHeight: 1, color: C.accent, ...TNUM, letterSpacing: '-0.04em'}}>14</div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 60, lineHeight: 1.05, color: C.ink.primary, marginTop: 6}}>years: how long the growth slowdown could last</div>
          <div style={{marginTop: 28, fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.ink.secondary}}>Most losses fall on the poorest tropical countries.</div>
        </div>
        <SourceTag t="Callahan & Mankin, Science (2023), Dartmouth · via NSF" d={30} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- 450,000 dot grid (DATA, model estimate) ----------
export const DotGrid: React.FC<SceneProps & {id: string}> = ({cues, dur}) => {
  const f = useCurrentFrame(); const n = Math.round(450 * ein(at(cues, 'fill', 14), at(cues, 'fill', 14) + 90, f)); const stamp = cue(cues, 'est', f, 20);
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <Backdrop x={40} y={50} c="rgba(255,74,58,0.10)" />
        <Kicker t="Heat deaths could exceed · one University of Chicago estimate" y={96} />
        <div style={{position: 'absolute', left: space.margin, top: 150, fontFamily: BODY, fontWeight: 700, fontSize: 170, lineHeight: 1, color: C.accent, ...TNUM, letterSpacing: '-0.04em'}}>{(n * 1000).toLocaleString('en-US')}</div>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          {Array.from({length: 450}).map((_, i) => { const col = i % 45, row = Math.floor(i / 45); return <circle key={i} cx={150 + col * 37} cy={440 + row * 40} r={12} fill={i < n ? C.accent : 'rgba(234,242,255,0.10)'} opacity={i < n ? 0.92 : 1} />; })}
        </svg>
        <div style={{position: 'absolute', left: 1130, top: 168, opacity: stamp, transform: `rotate(-4deg) scale(${1.1 - 0.1 * stamp})`, padding: '14px 28px', border: `4px solid ${C.warm}`, borderRadius: 12, fontFamily: BODY, fontWeight: 700, fontSize: 40, letterSpacing: 3, color: C.warm}}>MODEL ESTIMATE · NOT A COUNT</div>
        <Tag t="1 dot = 1,000 people" x={150} y={880} p={ein(20, 36, f)} size={28} c={C.ink.secondary} />
        <SourceTag t="Michael Greenstone, University of Chicago · via Newsweek, 26 Sep 2026" d={30} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- outlook timeline (HERO) + watch cards (EVIDENCE) ----------
export const Outlook: React.FC<SceneProps & {id: string}> = ({cues, dur}) => {
  const f = useCurrentFrame(); const X0 = 200, CWd = 1520; const mons = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']; const pk = cue(cues, 'peak', f, 40), wk = cue(cues, 'weak', f, 40), tl = cue(cues, 'tail', f, 40);
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <Backdrop x={50} y={55} c="rgba(255,74,58,0.10)" />
        <Kicker t="What happens next" y={96} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <defs><linearGradient id="ol" x1="0" x2="1"><stop offset="0%" stopColor={C.accent} /><stop offset="45%" stopColor={C.accent} /><stop offset="100%" stopColor="rgba(143,188,255,0.5)" /></linearGradient></defs>
          {mons.map((m, i) => <g key={m}><line x1={X0 + (i / 6.5) * CWd} x2={X0 + (i / 6.5) * CWd} y1={330} y2={720} stroke={C.stroke} strokeWidth={1.5} /><text x={X0 + ((i + 0.4) / 6.5) * CWd} y={770} textAnchor="middle" fontFamily={BODY} fontWeight={600} fontSize={32} fill={C.ink.secondary}>{m}</text></g>)}
          <path d={`M${X0},620 C${X0 + 200},620 ${X0 + 260},360 ${X0 + 420},352 S${X0 + 700},420 ${X0 + 900},520 S${X0 + 1200},650 ${X0 + CWd},690`} fill="none" stroke="url(#ol)" strokeWidth={10} strokeLinecap="round" strokeDasharray={2200} strokeDashoffset={2200 * (1 - ein(6, 90, f))} />
          <rect x={X0} y={320} width={(2 / 6.5) * CWd * pk} height={410} fill="rgba(255,74,58,0.10)" />
        </svg>
        <Tag t="Peak: December and January" x={X0 + (1 / 6.5) * CWd} y={290} p={pk} anchor="center" c={C.accent} />
        <Tag t="Weakens in early 2027 (NOAA)" x={X0 + (3.3 / 6.5) * CWd} y={440} p={wk} anchor="center" c={C.ink.primary} />
        <Tag t="Effects on temperature, rain, oceans continue after" x={X0 + (5.2 / 6.5) * CWd} y={610} p={tl} anchor="center" c={C.signal} />
        <SourceTag t="NOAA CPC (12 Nov 2026) · WMO (3 Dec 2026)" d={30} />
      </Camera>
    </AbsoluteFill>
  );
};
export const Watch: React.FC<SceneProps & {id: string}> = ({cues, dur}) => {
  const f = useCurrentFrame(); const cards = [{k: 'w1', h: '10 Dec 2026', t: 'NOAA next ENSO update', c: C.signal}, {k: 'w2', h: 'Monthly', t: 'WMO El Niño / La Niña bulletins', c: C.warm}, {k: 'w3', h: 'FAO', t: 'Food price index: are warnings turning into receipts?', c: C.accent}];
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <Backdrop x={50} y={50} c="rgba(143,188,255,0.12)" />
        <Kicker t="Three things that will tell us how bad it gets" y={96} />
        <Headline t="What to watch" x={space.margin} y={150} w={1000} size={84} d={2} hi={[2]} />
        {cards.map((c, i) => { const p = cue(cues, c.k, f, 26) || 0; return <Panel key={c.k} x={space.margin + i * 600} y={340} w={560} h={520} p={p}>
          <div style={{position: 'absolute', left: 40, top: 46, fontFamily: BODY, fontWeight: 700, fontSize: 64, color: c.c, ...TNUM, letterSpacing: '-0.02em'}}>{c.h}</div>
          <div style={{position: 'absolute', left: 40, top: 150, width: 120, height: 4, background: c.c}} />
          <div style={{position: 'absolute', left: 40, top: 190, right: 40, fontFamily: HEAD, fontWeight: 700, fontSize: 60, lineHeight: 1.08, color: C.ink.primary}}>{c.t}</div>
        </Panel>; })}
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- sources + finale ----------
export const Sources: React.FC<SceneProps> = ({cues}) => {
  const f = useCurrentFrame();
  const L: [string, string][] = [['a', 'WMO, "Record-breaking El Niño set to continue until at least March 2027", 3 Dec 2026 · WMO El Niño/La Niña Update, Nov 2026'], ['a', 'NOAA Climate Prediction Center: ENSO Diagnostic Discussion (12 Nov 2026) · Oceanic Niño Index series, oni.ascii.txt (10 Dec 2026)'], ['b', 'Down To Earth and Al Jazeera, 3 Dec 2026 · Newsweek, 26 Sep 2026 (FAO, Mohaddes, Goldman Sachs, Maycock, Greenstone)'], ['c', 'Callahan & Mankin, Science (2023), Dartmouth, via NSF · Peru/Ecuador figures: Al Jazeera, 3 Dec 2026'], ['d', 'Narration is an AI voice. Charts use NOAA data; the ocean cross-sections and the warm-pool map are schematic.']];
  return (
    <AbsoluteFill>
      <Backdrop x={30} y={40} c="rgba(143,188,255,0.10)" />
      <Kicker t="Sources" y={110} />
      {L.map(([k, t], i) => { const p = cue(cues, k, f, 24) || ein(10 + i * 40, 34 + i * 40, f); return <div key={i} style={{position: 'absolute', left: space.margin, top: 230 + i * 148, width: 1640, opacity: p, transform: `translateY(${(1 - p) * 20}px)`, fontFamily: BODY, fontWeight: 600, fontSize: 38, lineHeight: 1.28, color: i === 4 ? '#94A3B8' : C.ink.primary}}>{t}</div>; })}
    </AbsoluteFill>
  );
};
export const Finale: React.FC<SceneProps> = () => {
  const f = useCurrentFrame(); const p = ein(10, 50, f);
  return (
    <AbsoluteFill>
      <Backdrop x={50} y={45} c="rgba(255,74,58,0.12)" />
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, opacity: p}}>
        <Img src={staticFile(logo.src)} style={{width: logo.endCard.size, height: logo.endCard.size, borderRadius: 52}} />
        <div style={{fontFamily: HEAD, fontStyle: 'italic', fontWeight: 600, fontSize: 120, color: C.ink.primary, letterSpacing: '-0.01em'}}>Orbis Report</div>
        <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 38, color: C.ink.secondary, letterSpacing: 4}}>THE WORLD, BRIEFED</div>
      </div>
    </AbsoluteFill>
  );
};
