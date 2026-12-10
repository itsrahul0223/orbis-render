// Orbis Report ep05 "The strongest El Niño ever recorded": scenes 1 (hook, mechanism, scale). Cues = frame offsets set by tools/orb05/plan.py.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {geoEquirectangular, geoPath, geoGraticule10} from 'd3-geo';
import {color as C, motion as M, space, radius, shadow, logo} from '../brand/orbis-report';
import {Camera, Kicker, Headline, Body, SourceTag, DocCard, Odometer, BigStat, RingCallout, ein, eout, emove, lerp, HEAD, BODY, TNUM, W, H, LAND} from './kit';
import {SceneProps, cue, at, Tag, Words, Backdrop, Panel, rnd} from './parts';
import oniData from './oni.json';

const ONI: number[] = (oniData as any).vals;
const t0 = 1950; const xOf = (yr: number, x0: number, w: number) => x0 + ((yr - 1950) / (2027.2 - 1950)) * w;
const peakOf = (a: number, b: number) => { let bi = -1, bv = -9; ONI.forEach((v, i) => { const t = t0 + i / 12; if (t >= a && t < b && v > bv) { bv = v; bi = i; } }); return {v: bv, t: t0 + bi / 12}; };
export const PEAKS = {p82: peakOf(1982.3, 1983.6), p97: peakOf(1997.3, 1998.6), p15: peakOf(2015.2, 2016.6), p26: peakOf(2026, 2027)};

// ---------- chapter cards ----------
const CH: Record<string, [number, string]> = {
  ch1_card: [1, 'The engine under the Pacific'], ch2_card: [2, 'Why this one breaks the scale'], ch3_card: [3, 'A planet with a fever'], ch4_card: [4, 'Floods, fires and failing rain'],
  ch5_card: [5, 'When a monsoon becomes a global problem'], ch6_card: [6, 'The grocery bill'], ch7_card: [7, 'The bill that arrives later'], ch8_card: [8, 'The warning with a date on it'],
};
export const Chapter: React.FC<SceneProps & {id: string}> = ({id}) => {
  const f = useCurrentFrame(); const [n, title] = CH[id]; const p = ein(0, M.l, f); const sweep = ein(4, 54, f);
  const proj = geoEquirectangular().rotate([-180, 0]).scale(250).translate([1400, 540]); const path = geoPath(proj);
  const warm = ein(10, 70, f);
  return (
    <AbsoluteFill>
      <Backdrop x={72} y={50} c="rgba(255,74,58,0.10)" />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="cw"><stop offset="0%" stopColor={C.accent} stopOpacity={0.7} /><stop offset="100%" stopColor={C.accent} stopOpacity={0} /></radialGradient>
          <clipPath id="cc"><circle cx={1400} cy={540} r={330} /></clipPath>
        </defs>
        <circle cx={1400} cy={540} r={330} fill={C.bg.raised} opacity={p} />
        <g clipPath="url(#cc)" opacity={p}>
          <ellipse cx={1400 + (n - 4) * 36 + lerp(-120, 70, warm)} cy={560} rx={260} ry={110} fill="url(#cw)" />
          <path d={path(geoGraticule10()) || ''} fill="none" stroke={C.stroke} strokeWidth={1} />
          <path d={path(LAND) || ''} fill="rgba(234,242,255,0.10)" stroke="rgba(234,242,255,0.55)" strokeWidth={1.4} />
        </g>
        {[0, 1].map((k) => { const rr = 330 + 40 + k * 56; const c = 2 * Math.PI * rr; return <circle key={k} cx={1400} cy={540} r={rr} fill="none" stroke={k === 0 ? C.signal : 'rgba(143,188,255,0.3)'} strokeWidth={k === 0 ? 2.5 : 1.5} strokeDasharray={c} strokeDashoffset={c * (1 - sweep)} transform={`rotate(${-90 + k * 30} 1400 540)`} />; })}
      </svg>
      <div style={{position: 'absolute', left: space.margin, top: 300, fontFamily: BODY, fontWeight: 700, fontSize: 160, color: C.accent, ...TNUM, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, letterSpacing: '-0.04em'}}>{String(n).padStart(2, '0')}</div>
      <Headline t={title} x={space.margin} y={500} w={980} size={92} d={6} />
      <div style={{position: 'absolute', left: space.margin, top: 800, display: 'flex', gap: 14, opacity: ein(14, 14 + M.m, f)}}>
        {Array.from({length: 8}).map((_, i) => <div key={i} style={{width: i + 1 === n ? 56 : 18, height: 6, borderRadius: 3, background: i + 1 === n ? C.accent : i + 1 < n ? C.signal : C.stroke}} />)}
      </div>
    </AbsoluteFill>
  );
};

// ---------- statement scenes ----------
const ST: Record<string, {t: string; hi: number[]; sub?: string; key?: string}> = {
  hook_q: {t: 'What is hiding in the ocean that can reach your grocery shelf?', hi: [3, 4, 5, 10, 11], sub: 'It starts with water you cannot see.', key: 'sub'},
  s2_loop: {t: 'Weaker winds. Warmer water. Weaker winds.', hi: [0, 1, 3, 4], sub: 'A feedback loop that snowballs into a planet-wide event.', key: 'sub'},
  s3_lingers: {t: 'This event does not fade after Christmas. It lingers.', hi: [8, 9], sub: 'About 100% through March · 90% February to April · 80% March to May', key: 'sub'},
  s3_two: {t: 'Two numbers in the headlines. Both are real.', hi: [1, 2], sub: 'They answer different questions.', key: 'sub'},
  s5_stone: {t: 'A stone dropped in a pond. Drought in some places, floods in others.', hi: [1, 2, 3, 8, 11], sub: 'Celeste Saulo, WMO Secretary-General', key: 'sub'},
  s5_next: {t: 'Different places. One cause. Next on the list: your grocery bill.', hi: [3, 4, 10, 11], key: 'sub'},
  s7_first: {t: 'Higher grocery receipts are only the opening shock.', hi: [5, 6], key: 'sub'},
  s8_change: {t: 'So how much of this can still be changed?', hi: [4, 5, 6, 7], key: 'sub'},
  fin_q: {t: 'This was not a surprise. It is a warning with a date on it.', hi: [8, 9, 10, 11, 12], sub: 'The only open question: will the world use the notice it was given?', key: 'sub'},
};
ST.hook_gov = {t: 'Governments are already declaring states of emergency.', hi: [3, 4, 5, 6], sub: 'And the peak has not even arrived.', key: 'sub'};
ST.ch1_loop = ST.s2_loop; ST.ch2_linger = ST.s3_lingers; ST.ch2_two = ST.s3_two; ST.ch4_stone = ST.s5_stone; ST.ch4_next = ST.s5_next; ST.ch6_first = ST.s7_first; ST.ch7_change = ST.s8_change;
ST.ch2_start = {t: 'Began June 2026. Very strong by August to October.', hi: [1, 2, 3, 6, 7, 8], sub: 'Strong already; the peak is still ahead.', key: 'sub'};
export const Statement: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const s = ST[id]; const sub = s.key ? cue(cues, s.key, f) : 0; const wide = !s.sub || s.t.length > 50;
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.035}>
        <Backdrop x={72} y={40} c="rgba(255,74,58,0.10)" />
        <Words t={s.t} y={wide ? 300 : 340} w={1560} size={wide ? 104 : 120} hi={s.hi} d={3} />
        {s.sub ? <div style={{position: 'absolute', left: space.margin, top: 760, maxWidth: 1600, fontFamily: BODY, fontWeight: 600, fontSize: 44, color: C.ink.secondary, opacity: sub, transform: `translateY(${(1 - sub) * 16}px)`}}>{s.sub}</div> : null}
        <div style={{position: 'absolute', left: space.margin, top: 700, width: 220 * sub, height: 4, background: C.accent}} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- quote card (UN / WMO voices) ----------
const QUOTES: Record<string, {q: string; who: string; role: string; hi: string[]}> = {
  q_un: {q: 'The strongest El Niño on record is turning an already overheated world into a planetary pressure cooker.', who: 'António Guterres', role: 'UN Secretary-General · 3 Dec 2026', hi: ['planetary', 'pressure', 'cooker.']},
  q_saulo: {q: 'It is the strongest El Niño since the start of modern datasets in 1950.', who: 'Celeste Saulo', role: 'WMO Secretary-General · 3 Dec 2026', hi: ['strongest', 'since', '1950.']},
  q_maycock: {q: 'Indian monsoon rainfall was 10% to 15% lower this summer.', who: 'Amanda Maycock', role: 'Climate scientist, University of Leeds · via Newsweek, Sep 2026', hi: ['10%', 'to', '15%', 'lower']},
};
QUOTES.hook_un = QUOTES.q_un; QUOTES.ch5_quote = QUOTES.q_maycock;
QUOTES.ch8_notice = {q: 'Accurate advance forecasts gave us months of notice to prepare for this event.', who: 'Celeste Saulo', role: 'WMO Secretary-General · 3 Dec 2026', hi: ['Accurate', 'months', 'notice']};
export const Quote: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const Q = QUOTES[id]; const p = ein(0, M.l, f);
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <Backdrop x={30} y={50} c="rgba(143,188,255,0.12)" />
        <div style={{position: 'absolute', left: space.margin, top: 150, fontFamily: HEAD, fontStyle: 'italic', fontWeight: 700, fontSize: 420, lineHeight: 1, color: C.accent, opacity: 0.9 * p, transform: `translateY(${(1 - p) * 30}px)`}}>“</div>
        <div style={{position: 'absolute', left: 260, top: 300, width: 1400, fontFamily: HEAD, fontWeight: 600, fontSize: 80, lineHeight: 1.1, color: C.ink.primary, letterSpacing: '-0.01em'}}>
          {Q.q.split(' ').map((w, i) => { const pp = ein(6 + i * 2, 6 + i * 2 + M.m, f); return <span key={i} style={{display: 'inline-block', marginRight: '0.24em', opacity: pp, transform: `translateY(${(1 - pp) * 20}px)`, color: Q.hi.includes(w) ? C.accent : undefined}}>{w}</span>; })}
        </div>
        <div style={{position: 'absolute', left: 260, top: 760, opacity: cue(cues, 'who', f, 18, 0) || ein(60, 80, f)}}>
          <div style={{width: 120, height: 4, background: C.accent, marginBottom: 20}} />
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 44, color: C.ink.primary}}>{Q.who}</div>
          <div style={{fontFamily: BODY, fontWeight: 500, fontSize: 32, color: C.ink.secondary, marginTop: 6}}>{Q.role}</div>
        </div>
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- ONI chart: the real NOAA series, 1950 to Sep-Nov 2026 ----------
export const OniChart: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const hook = id === 'hook_oni';
  const X0 = 170, CW = 1580, Y0 = 250, CH_ = 560; const yMin = -2.5, yMax = 3.2;
  const yOf = (v: number) => Y0 + CH_ - ((v - yMin) / (yMax - yMin)) * CH_;
  const draw = hook ? ein(at(cues, 'draw', 10), at(cues, 'draw', 10) + 110, f) : ein(0, 70, f);
  const n = Math.max(2, Math.round(ONI.length * draw));
  const pts = ONI.slice(0, n).map((v, i) => `${i ? 'L' : 'M'}${xOf(t0 + i / 12, X0, CW).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');
  const tip = ONI[n - 1]; const tipX = xOf(t0 + (n - 1) / 12, X0, CW), tipY = yOf(tip);
  const m97 = cue(cues, 'm97', f), m15 = cue(cues, 'm15', f), now = cue(cues, 'now', f), rec = cue(cues, 'rec', f);
  const lines: {v: number; lab: string; p: number; x: number; c: string}[] = [
    {v: PEAKS.p97.v, lab: `1997–98 · +${PEAKS.p97.v.toFixed(2)}`, p: m97, x: PEAKS.p97.t, c: C.signal},
    {v: PEAKS.p15.v, lab: `2015–16 · +${PEAKS.p15.v.toFixed(2)}`, p: m15, x: PEAKS.p15.t, c: C.signal},
  ];
  const yGrid = [-2, -1, 0, 1, 2, 3];
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.03}>
        <Backdrop x={60} y={60} c="rgba(143,188,255,0.10)" />
        <Kicker t="NOAA Oceanic Niño Index · 1950 to Sep–Nov 2026" y={96} />
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
          {yGrid.map((g) => <g key={g} opacity={ein(0, 14, f)}><line x1={X0} x2={X0 + CW} y1={yOf(g)} y2={yOf(g)} stroke={g === 0 ? 'rgba(234,242,255,0.35)' : C.stroke} strokeWidth={g === 0 ? 2 : 1} /><text x={X0 - 18} y={yOf(g) + 9} textAnchor="end" fontFamily={BODY} fontWeight={500} fontSize={26} fill={C.ink.tertiary} style={TNUM}>{g > 0 ? `+${g}` : g}°C</text></g>)}
          {[1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020].map((y) => <text key={y} x={xOf(y, X0, CW)} y={Y0 + CH_ + 44} textAnchor="middle" fontFamily={BODY} fontWeight={500} fontSize={26} fill={C.ink.tertiary} style={TNUM}>{y}</text>)}
          <rect x={X0} y={yOf(0.5)} width={CW} height={yOf(-0.5) - yOf(0.5)} fill="rgba(143,188,255,0.05)" />
          {lines.map((l, i) => <g key={i} opacity={l.p}><line x1={xOf(l.x, X0, CW)} x2={X0 + CW} y1={yOf(l.v)} y2={yOf(l.v)} stroke={l.c} strokeWidth={2} strokeDasharray="10 8" /><circle cx={xOf(l.x, X0, CW)} cy={yOf(l.v)} r={9} fill={l.c} /><text x={xOf(l.x, X0, CW) - 14} y={yOf(l.v) - 22} textAnchor="end" fontFamily={BODY} fontWeight={700} fontSize={30} fill={C.ink.primary} style={TNUM}>{l.lab}</text></g>)}
          <path d={pts} fill="none" stroke={C.signal} strokeWidth={3.2} strokeLinejoin="round" />
          {draw > 0.97 ? <path d={ONI.slice(ONI.length - 14).map((v, i) => `${i ? 'L' : 'M'}${xOf(t0 + (ONI.length - 14 + i) / 12, X0, CW).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ')} fill="none" stroke={C.accent} strokeWidth={5} /> : null}
          <circle cx={tipX} cy={tipY} r={10} fill={draw > 0.97 ? C.accent : C.signal} />
          {now > 0 ? <g opacity={now}><circle cx={tipX} cy={tipY} r={22 + 8 * Math.sin(f / 7)} fill="none" stroke={C.accent} strokeWidth={3} /><line x1={tipX} y1={tipY - 24} x2={tipX} y2={150} stroke={C.accent} strokeWidth={3} /><line x1={tipX} y1={150} x2={tipX - 40} y2={150} stroke={C.accent} strokeWidth={3} /></g> : null}
        </svg>
        {now > 0 ? <div style={{position: 'absolute', left: tipX - 790, top: 92, width: 740, textAlign: 'right', opacity: now}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 112, color: C.accent, ...TNUM, letterSpacing: '-0.03em', lineHeight: 1}}>+<Odometer v={PEAKS.p26.v} dec={2} d={at(cues, 'now', 120)} size={112} c={C.accent} dur={26} /></div>
          <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.ink.primary, marginTop: 4}}>SEP–NOV 2026 · HIGHEST SINCE 1950</div>
        </div> : null}
        {hook && now === 0 ? <div style={{position: 'absolute', right: 170, top: 92, textAlign: 'right', opacity: ein(14, 34, f)}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 112, color: C.accent, ...TNUM, letterSpacing: '-0.03em', lineHeight: 1}}>+2.73</div>
          <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.ink.primary, marginTop: 4}}>2026 · HIGHEST SINCE 1950</div>
        </div> : null}
        <Tag t="922 overlapping 3-month seasons · NOAA CPC" x={X0} y={Y0 - 66} p={ein(20, 36, f)} size={26} c={C.ink.secondary} />
        <SourceTag t="NOAA Climate Prediction Center, oni.ascii.txt (fetched 10 Dec 2026)" d={30} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- stat cards ----------
const STATS: Record<string, {a: [number, string, string, number]; b: [number, string, string, number]; c: [number, string, string, number]; src: string}> = {
  hook_stat: {a: [3.6, '°C', 'WMO forecast, winter average above normal', 1], b: [2.73, '', 'NOAA ONI Sep–Nov, highest since 1950', 2], c: [100, '%', 'odds El Niño lasts through March', 0], src: 'WMO news release 3 Dec 2026 · NOAA CPC'},
  s5_ec: {a: [47000, '', 'people affected in Ecuador', 0], b: [34, '', 'deaths reported in Ecuador', 0], c: [0, '', '', 0], src: 'Al Jazeera, 3 Dec 2026'},
};
STATS.ch4_ec = STATS.s5_ec;
STATS.ch2_cmp = {a: [3.6, '°C', 'WMO forecast · winter average · whole central and eastern Pacific', 1], b: [2.73, '', 'NOAA measured · 3-month average · Niño three point four box', 2], c: [0, '', '', 0], src: 'WMO news release 3 Dec 2026 · NOAA CPC'};
export const StatCards: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const S = STATS[id]; const items = [S.a, S.b, S.c].filter((x) => x[2]);
  const w = items.length === 3 ? 520 : 700;
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.03}>
        <Backdrop x={50} y={50} c="rgba(255,74,58,0.08)" />
        {items.map(([v, u, lab, dec], i) => { const k = ['a', 'b', 'c'][i]; const p = cue(cues, k, f, 24) || ein(8 + i * 22, 32 + i * 22, f); const x = (W - (items.length * w + (items.length - 1) * 40)) / 2 + i * (w + 40); return (
          <Panel key={i} x={x} y={260} w={w} h={520} p={p}>
            <div style={{position: 'absolute', left: 44, top: 60, fontFamily: BODY, fontWeight: 700, fontSize: items.length === 3 ? 170 : 200, color: C.ink.primary, ...TNUM, letterSpacing: '-0.04em', lineHeight: 1}}>
              {i === 1 && (id === 'hook_stat' || id === 'ch2_cmp') ? <span style={{color: C.accent}}>+</span> : ''}<Odometer v={v} dec={dec} d={(at(cues, k, 8 + i * 22))} size={items.length === 3 ? 170 : 200} c={C.ink.primary} dur={30} />
              <span style={{fontSize: 80, color: C.accent, marginLeft: 8}}>{u}</span>
            </div>
            <div style={{position: 'absolute', left: 44, bottom: 56, right: 44}}><div style={{width: 120, height: 4, background: C.accent, marginBottom: 18}} /><div style={{fontFamily: BODY, fontWeight: 600, fontSize: 36, lineHeight: 1.25, color: C.ink.secondary}}>{lab}</div></div>
          </Panel>); })}
        <SourceTag t={S.src} d={40} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- Pacific map with Niño boxes (MAP) ----------
export const PacificMap: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const proj = geoEquirectangular().rotate([165, 0]).scale(500).translate([960, 560]); const path = geoPath(proj);
  const box = (a: [number, number], b: [number, number]) => { const p1 = proj([a[0], a[1]])!, p2 = proj([b[0], b[1]])!; return {x: Math.min(p1[0], p2[0]), y: Math.min(p1[1], p2[1]), w: Math.abs(p2[0] - p1[0]), h: Math.abs(p2[1] - p1[1])}; };
  const b34 = box([-170, 5], [-120, -5]), b3 = box([-150, 5], [-90, -5]), b12 = box([-90, 0], [-80, -10]);
  const warm = ein(at(cues, 'warm', 40), at(cues, 'warm', 40) + 70, f); const k34 = cue(cues, 'b34', f, 18), k3 = cue(cues, 'b3', f, 18), k12 = cue(cues, 'b12', f, 18);
  const pool = proj([lerp(135, -125, warm), 0])!;
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.05}>
        <Backdrop x={50} y={55} c="rgba(143,188,255,0.10)" />
        <Kicker t="Equatorial Pacific · where El Niño is measured" y={96} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <defs><radialGradient id="pw"><stop offset="0%" stopColor={C.accent} stopOpacity={0.85} /><stop offset="55%" stopColor={C.warm} stopOpacity={0.35} /><stop offset="100%" stopColor={C.warm} stopOpacity={0} /></radialGradient>
            <clipPath id="pm"><rect x={100} y={230} width={1720} height={640} rx={24} /></clipPath></defs>
          <rect x={100} y={230} width={1720} height={640} rx={24} fill={C.bg.raised} stroke={C.stroke} strokeWidth={1.5} />
          <g clipPath="url(#pm)">
            <ellipse cx={pool[0]} cy={pool[1]} rx={380 + 120 * warm} ry={120} fill="url(#pw)" />
            <path d={path(geoGraticule10()) || ''} fill="none" stroke={C.stroke} strokeWidth={1} />
            <path d={path(LAND) || ''} fill="rgba(234,242,255,0.12)" stroke="rgba(143,188,255,0.55)" strokeWidth={1.8} />
            <line x1={100} x2={1820} y1={proj([0, 0])![1]} y2={proj([0, 0])![1]} stroke="rgba(234,242,255,0.3)" strokeDasharray="6 8" />
            <rect x={b34.x} y={b34.y} width={b34.w} height={b34.h} fill="rgba(255,74,58,0.14)" stroke={C.accent} strokeWidth={4} opacity={k34} />
            <rect x={b3.x} y={b3.y - 30} width={b3.w} height={b3.h + 60} fill="none" stroke={C.signal} strokeWidth={3} strokeDasharray="10 8" opacity={k3} />
            <rect x={b12.x - 6} y={b12.y} width={b12.w + 12} height={b12.h} fill="rgba(255,74,58,0.2)" stroke={C.accent} strokeWidth={4} opacity={k12} />
          </g>
        </svg>
        <Tag t="Niño three point four · +2.73 (Sep–Nov)" x={b34.x + b34.w / 2} y={b34.y - 120} p={k34} anchor="center" c={C.accent} />
        <Tag t="Niño 3 · +3.6" x={b3.x + 260} y={b3.y + b3.h + 60} p={k3} anchor="center" c={C.signal} />
        <svg width={W} height={H} style={{position: 'absolute'}}><line x1={b12.x + b12.w / 2} y1={b12.y + b12.h + 4} x2={b12.x + b12.w / 2} y2={b12.y + b12.h + 100} stroke={C.accent} strokeWidth={3} opacity={k12} /></svg><Tag t="Peru coast · +4.4" x={b12.x - 40} y={b12.y + b12.h + 150} p={k12} anchor="center" c={C.accent} />
        <Tag t="SCHEMATIC warm pool · not satellite data" x={1780} y={1010} anchor="right" p={ein(30, 46, f)} size={24} c={C.ink.tertiary} />
        <SourceTag t="NOAA CPC · ENSO discussion 12 Nov 2026 · region definitions: NOAA" d={30} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- cross-section: normal vs El Niño (METAPHOR/HERO) ----------
export const Walker: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const sub = id === 'ch1_sub';
  const nino = sub ? 1 : ein(at(cues, 'weak', 70), at(cues, 'weak', 70) + 90, f); const loop = sub ? ein(at(cues, 'plume', 20) + 90, at(cues, 'plume', 20) + 120, f) : cue(cues, 'loop', f, 20); const plume = sub ? ein(at(cues, 'plume', 20), at(cues, 'plume', 20) + 60, f) : 0;
  const X0 = 150, X1 = 1770, SY = 430;
  const tilt = lerp(-70, 10, nino);        // surface height shift (west high in normal)
  const warmX = lerp(0.3, 0.72, nino);     // centre of the warm layer, 0=Asia .. 1=S. America
  const thermo = (u: number) => 600 + lerp(-120, 0, nino) * (1 - u) + lerp(0, -140, nino) * u + 30 * Math.sin(u * 5);
  const pts = Array.from({length: 41}, (_, i) => { const u = i / 40; return [X0 + u * (X1 - X0), thermo(u)]; });
  const thermoD = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ');
  const surfD = Array.from({length: 41}, (_, i) => { const u = i / 40; return `${i ? 'L' : 'M'}${X0 + u * (X1 - X0)},${SY - tilt * (0.5 - u)}`; }).join(' ');
  const warmCx = X0 + warmX * (X1 - X0);
  const wind = (k: number) => { const a = lerp(1, 0.12, nino); const y = 330; const x = 1500 - k * 330 - ((f * 3 * a) % 330) * 0 ; return {x, y, a}; };
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <Backdrop x={55} y={65} c="rgba(255,74,58,0.08)" />
        <Kicker t={sub ? 'Below the surface' : 'Cross-section of the equatorial Pacific'} y={96} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <defs>
            <linearGradient id="wl" x1="0" x2="1"><stop offset="0%" stopColor={C.accent} stopOpacity={0} /><stop offset="50%" stopColor={C.accent} stopOpacity={0.75} /><stop offset="100%" stopColor={C.accent} stopOpacity={0} /></linearGradient>
            <linearGradient id="cold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0a1c44" /><stop offset="100%" stopColor="#050b1a" /></linearGradient>
            <radialGradient id="pl"><stop offset="0%" stopColor="#ffd2a0" stopOpacity={0.95} /><stop offset="60%" stopColor={C.accent} stopOpacity={0.55} /><stop offset="100%" stopColor={C.accent} stopOpacity={0} /></radialGradient>
          </defs>
          <rect x={X0} y={SY - 40} width={X1 - X0} height={470} fill="url(#cold)" opacity={0.9} />
          <ellipse cx={warmCx} cy={SY + 60} rx={560} ry={110} fill="url(#wl)" />
          <path d={`${surfD} L${X1},${SY + 440} L${X0},${SY + 440} Z`} fill="rgba(143,188,255,0.10)" />
          <path d={surfD} fill="none" stroke={C.signal} strokeWidth={4} />
          <path d={thermoD} fill="none" stroke={C.ink.secondary} strokeWidth={2.5} strokeDasharray="12 9" />
          {sub ? <ellipse cx={X0 + (X1 - X0) * 0.58} cy={SY + 190} rx={460 * plume} ry={120 * plume} fill="url(#pl)" /> : null}
          {/* coasts */}
          <path d={`M${X0 - 80},${SY - 30} L${X0},${SY - 4} L${X0},${SY + 440} L${X0 - 80},${SY + 440} Z`} fill="rgba(143,188,255,0.16)" stroke="rgba(143,188,255,0.8)" strokeWidth={3} />
          <path d={`M${X1 + 80},${SY - 90} L${X1},${SY - 4} L${X1},${SY + 440} L${X1 + 80},${SY + 440} Z`} fill="rgba(143,188,255,0.16)" stroke="rgba(143,188,255,0.8)" strokeWidth={3} />
          {/* convection clouds over warm pool */}
          {[0, 1, 2, 3, 4].map((k) => { const ph = ((f * 1.6 + k * 40) % 200) / 200; const x = warmCx - 260 + k * 130; const y = SY - 40 - ph * 170; return <g key={k} opacity={Math.sin(Math.PI * ph) * 0.9}><path d={`M${x - 26},${y + 22} L${x},${y - 6} L${x + 26},${y + 22}`} fill="none" stroke={C.accent} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /><path d={`M${x - 26},${y + 52} L${x},${y + 24} L${x + 26},${y + 52}`} fill="none" stroke="#ff8a7a" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
          {/* trade winds: arrows pointing west, fading when weak */}
          {[0, 1, 2, 3].map((k) => { const a = lerp(1, 0.14, nino); const x = X1 - 200 - k * 340 - (f * 2.2 * a) % 340; const y = 312; return <g key={k} opacity={0.35 + 0.65 * a}><line x1={x} y1={y} x2={x - 150 * a - 20} y2={y} stroke={C.signal} strokeWidth={6} strokeLinecap="round" /><path d={`M${x - 150 * a - 20},${y} l22,-14 l0,28 z`} fill={C.signal} /></g>; })}
          <text x={X0 + 10} y={278} textAnchor="start" fontFamily={BODY} fontWeight={700} fontSize={28} fill={C.signal} letterSpacing={2}>TRADE WINDS {nino > 0.55 ? 'WEAKEN' : 'BLOW WEST'}</text>
          <text x={X0 + 10} y={SY + 150} fontFamily={BODY} fontWeight={600} fontSize={26} fill={C.ink.tertiary}>INDONESIA · ASIA</text>
          <text x={X1 - 10} y={SY + 150} textAnchor="end" fontFamily={BODY} fontWeight={600} fontSize={26} fill={C.ink.tertiary}>SOUTH AMERICA</text>
          <text x={X1 - 10} y={SY + 425} textAnchor="end" fontFamily={BODY} fontWeight={600} fontSize={32} fill={C.ink.secondary}>THERMOCLINE · warm / cold boundary</text>
          {/* feedback loop */}
          {loop > 0 ? <g opacity={loop} transform="translate(900,615)"><circle r={100} fill="rgba(5,11,26,0.8)" /><g transform={`rotate(${f * 0.8})`}><path d="M0,-120 A120,120 0 0 1 104,60" fill="none" stroke={C.accent} strokeWidth={7} strokeLinecap="round" /><path d="M104,60 l-4,-26 m4,26 l-26,-6" stroke={C.accent} strokeWidth={7} strokeLinecap="round" fill="none" /><path d="M0,120 A120,120 0 0 1 -104,-60" fill="none" stroke={C.signal} strokeWidth={7} strokeLinecap="round" /><path d="M-104,-60 l4,26 m-4,-26 l26,6" stroke={C.signal} strokeWidth={7} strokeLinecap="round" fill="none" /></g><text textAnchor="middle" y={-6} fontFamily={BODY} fontWeight={700} fontSize={26} fill={C.ink.primary}>WEAKER WINDS</text><text textAnchor="middle" y={28} fontFamily={BODY} fontWeight={700} fontSize={26} fill={C.accent}>WARMER EAST</text></g> : null}
        </svg>
        <div style={{position: 'absolute', left: 150, top: 160, display: 'flex', gap: 14}}>
          <Tag t="NORMAL" x={0} y={0} p={1 - nino} c={C.signal} size={30} />
          <Tag t="EL NIÑO" x={0} y={0} p={nino} c={C.accent} size={30} />
        </div>
        {sub ? <Tag t="Parts of the equatorial Pacific: more than 8°C above average" x={X0 + (X1 - X0) * 0.58} y={SY + 330} p={plume} anchor="center" c={C.ink.primary} /> : null}
        <Tag t="SCHEMATIC · not to scale" x={X1 - 20} y={930} p={ein(20, 36, f)} anchor="right" size={32} c={C.ink.tertiary} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- ranking bars: peak ONI per El Niño ----------
export const RankBars: React.FC<SceneProps & {id: string}> = ({cues, dur}) => {
  const f = useCurrentFrame();
  const rows = [{l: '2026 (so far)', v: PEAKS.p26.v, c: C.accent}, {l: '2015–16', v: PEAKS.p15.v, c: C.signal}, {l: '1997–98', v: PEAKS.p97.v, c: C.signal}, {l: '1982–83', v: PEAKS.p82.v, c: C.signal}, {l: '1972–73', v: peakOf(1972.3, 1973.3).v, c: C.signal}];
  const X0 = 560, BW = 1100;
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.03}>
        <Backdrop x={40} y={50} c="rgba(255,74,58,0.08)" />
        <Kicker t="Peak Oceanic Niño Index per event · NOAA" y={96} />
        <Headline t="Five strongest El Niños since 1950" x={space.margin} y={150} w={1500} size={72} d={2} hi={[1, 2]} />
        {rows.map((r, i) => { const d = at(cues, 'r' + i, 20 + i * 22); const p = ein(d, d + 40, f); return (
          <div key={i} style={{position: 'absolute', left: space.margin, top: 330 + i * 114, width: 1700, height: 84}}>
            <div style={{position: 'absolute', left: 0, top: 18, width: 400, fontFamily: BODY, fontWeight: 600, fontSize: 40, color: i === 0 ? '#ff7a6b' : C.ink.secondary}}>{r.l}</div>
            <div style={{position: 'absolute', left: X0 - space.margin, top: 6, width: BW * (r.v / 3) * p, height: 72, borderRadius: 10, background: i === 0 ? `linear-gradient(90deg, #b3261a, ${C.accent})` : 'linear-gradient(90deg, rgba(143,188,255,0.4), rgba(143,188,255,0.8))'}} />
            <div style={{position: 'absolute', left: X0 - space.margin + BW * (r.v / 3) * p + 20, top: 12, fontFamily: BODY, fontWeight: 700, fontSize: 52, color: i === 0 ? C.accent : C.ink.primary, ...TNUM, opacity: p}}>+{(r.v * p).toFixed(2)}</div>
          </div>); })}
        <SourceTag t="NOAA CPC Oceanic Niño Index (3-month running mean of Niño three point four)" d={40} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- WMO category ladder: nothing above "very strong" ----------
export const Ladder: React.FC<SceneProps & {id: string}> = ({cues, dur}) => {
  const f = useCurrentFrame(); const steps = ['Weak', 'Moderate', 'Strong', 'Very strong']; const top = cue(cues, 'top', f, 24); const sup = cue(cues, 'sup', f, 24);
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.03}>
        <Backdrop x={35} y={55} c="rgba(143,188,255,0.12)" />
        <Kicker t="WMO classification of El Niño strength" y={96} />
        {steps.map((s, i) => { const p = ein(8 + i * 14, 30 + i * 14, f); return (
          <div key={i} style={{position: 'absolute', left: space.margin + i * 230, top: 700 - i * 120, width: 210, height: 110 + i * 120, borderRadius: '14px 14px 0 0', background: i === 3 ? `linear-gradient(180deg, ${C.accent}, rgba(255,74,58,0.35))` : 'linear-gradient(180deg, rgba(143,188,255,0.55), rgba(143,188,255,0.12))', opacity: p, transformOrigin: 'bottom', transform: `scaleY(${0.2 + 0.8 * p})`}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: -50, textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 30, color: i === 3 ? C.accent : C.ink.secondary, whiteSpace: 'nowrap'}}>{s}</div>
          </div>); })}
        <div style={{position: 'absolute', left: 1160, top: 250, width: 640, opacity: top, transform: `translateY(${(1 - top) * 20}px)`}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 84, lineHeight: 1.02, color: C.ink.primary}}>Nothing above <span style={{color: C.accent}}>very strong</span>.</div>
        </div>
        <div style={{position: 'absolute', left: 1160, top: 560, width: 640, opacity: sup, transform: `translateY(${(1 - sup) * 20}px)`}}>
          <div style={{fontFamily: HEAD, fontStyle: 'italic', fontWeight: 600, fontSize: 52, lineHeight: 1.12, color: C.ink.secondary}}>“We are running out of superlatives for this event.”</div>
          <div style={{marginTop: 18, fontFamily: BODY, fontWeight: 600, fontSize: 30, color: C.ink.tertiary}}>Celeste Saulo, WMO Secretary-General</div>
        </div>
        <SourceTag t="WMO / Al Jazeera, 3 Dec 2026" d={40} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- probability timeline (Dec to May) ----------
export const ProbTimeline: React.FC<SceneProps & {id: string}> = ({cues, dur}) => {
  const f = useCurrentFrame(); const mons = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May']; const X0 = 220, CWd = 1480;
  const blocks = [{a: 0, b: 3.7, p: '~100%', t: 'through March', k: 'p1', c: C.accent, y: 400}, {a: 2, b: 5, p: '90%', t: 'February to April', k: 'p2', c: C.warm, y: 520}, {a: 3, b: 6, p: '80%', t: 'March to May', k: 'p3', c: C.signal, y: 640}];
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.03}>
        <Backdrop x={50} y={55} c="rgba(255,74,58,0.08)" />
        <Kicker t="WMO probability that El Niño persists · 2026/27" y={96} />
        <Headline t="Not a blip. Months." x={space.margin} y={150} w={1200} size={84} d={2} hi={[3]} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          {mons.map((m, i) => <g key={m} opacity={ein(0, 16, f)}><line x1={X0 + (i / 6) * CWd} x2={X0 + (i / 6) * CWd} y1={340} y2={760} stroke={C.stroke} strokeWidth={1.5} /><text x={X0 + ((i + 0.5) / 6) * CWd} y={800} textAnchor="middle" fontFamily={BODY} fontWeight={600} fontSize={30} fill={C.ink.secondary}>{m}</text></g>)}
          <text x={X0} y={836} fontFamily={BODY} fontWeight={500} fontSize={24} fill={C.ink.tertiary}>2026</text><text x={X0 + (1 / 6) * CWd + 20} y={836} fontFamily={BODY} fontWeight={500} fontSize={24} fill={C.ink.tertiary}>2027</text>
          {blocks.map((b) => { const p = cue(cues, b.k, f, 30) || ein(20, 50, f) * 0; return <g key={b.k}><rect x={X0 + (b.a / 6) * CWd} y={b.y} width={((b.b - b.a) / 6) * CWd * p} height={90} rx={14} fill={b.c} opacity={0.88} />
            <text x={X0 + (b.a / 6) * CWd + 24} y={b.y + 60} fontFamily={BODY} fontWeight={700} fontSize={50} fill={C.bg.base} opacity={p} style={TNUM}>{b.p}</text>
            <text x={X0 + (b.a / 6) * CWd + 230} y={b.y + 58} fontFamily={BODY} fontWeight={600} fontSize={32} fill={C.bg.base} opacity={p}>{b.t}</text></g>; })}
        </svg>
        <Tag t="WMO had never issued a near-100% forecast for an El Niño" x={W / 2} y={900} p={cue(cues, 'never', f, 20)} anchor="center" c={C.accent} />
        <SourceTag t="WMO El Niño/La Niña Update, Nov 2026 · release 3 Dec 2026" d={30} />
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- doc card scenes (EVIDENCE) ----------
const DOCS: Record<string, {j: string; m: string; t: string; l: string[]; hi: number[]}> = {
  doc_noaa: {j: 'NOAA Climate Prediction Center', m: 'ENSO Diagnostic Discussion · 12 November 2026', t: 'El Niño Advisory', l: ['El Niño continues to strengthen, with a strong-to-very strong El Niño likely through January–March 2027.', 'Sea surface temperature anomalies exceeded 4.0°C and extended farther west than last month.', 'Niño-3: +3.6°C · Niño-1+2: +4.4°C', 'Subsurface anomalies exceeded +10.0°C at depth in the eastern Pacific.', 'Historic event odds: better than even.'], hi: [0, 1, 2]},
  doc_wmo: {j: 'World Meteorological Organization', m: 'News release · 3 December 2026', t: 'Record-breaking El Niño set to continue until at least March 2027', l: ['El Niño conditions are close to 100% certain to persist through March 2027.', 'Probability is 90% for February–April and 80% for March–May.', 'December–February is forecast at a record 3.6°C above normal.', 'WMO had never before issued such a near-100% forecast for an El Niño.', 'Governments have declared states of emergency.'], hi: [0, 2, 3]},
  doc_heat: {j: 'World Meteorological Organization', m: 'State of the climate · Nov–Dec 2026', t: 'Global temperatures', l: ['Global daily temperature records have been broken multiple times since 18 November 2026.', 'November 2026 anomaly crossed 2°C for the first time on record.', '2026 is on track to be one of the hottest years on record.', 'El Niño is expected to add to the heat in 2027.'], hi: [0, 1]},
};
DOCS.ch1_doc = DOCS.doc_noaa; DOCS.ch2_doc = DOCS.doc_wmo; DOCS.ch3_doc = DOCS.doc_heat;
DOCS.ch6_doc = {j: 'Newsweek', m: '26 September 2026 · El Niño and food prices', t: 'Where the food-price shock lands first', l: ['The most severe effects are expected in South Asia, Southeast Asia and Western Africa.', 'Chocolate and sugar are expected to move first because global buffers are unusually thin.', 'Coffee and palm oil lag the climate signal by 3 to 16 months.', 'The United States is expected to avoid major shortages.'], hi: [0, 2]};
DOCS.ch7_doc = {j: 'Dartmouth College · Science', m: 'Peer-reviewed study · 2023 (NSF-funded)', t: 'The long economic shadow of El Niño', l: ['The 1982 to 1983 El Niño cost the global economy 4.1 trillion dollars over the following five years.', 'The 1997 to 1998 El Niño cost 5.7 trillion dollars.', 'Growth slowdowns can last as long as 14 years.', 'Most of the losses fall on tropical countries.'], hi: [0, 1, 2]};
export const Doc: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const D = DOCS[id]; const hiAts = D.hi.map((_, i) => at(cues, 'h' + i, 40 + i * 50));
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.06}>
        <Backdrop x={30} y={50} c="rgba(143,188,255,0.10)" />
        <Kicker t="Primary source" y={110} />
        <Headline t="Straight from the source" x={space.margin} y={170} w={700} size={80} d={2} hi={[2]} />
        <DocCard x={900} y={130} w={880} journal={D.j} meta={D.m} title={D.t} lines={D.l} hi={D.hi} hiAts={hiAts} />
      </Camera>
    </AbsoluteFill>
  );
};
