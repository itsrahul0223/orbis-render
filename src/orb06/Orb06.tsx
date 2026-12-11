// Orbis Report ep06 "India's scramjet missile: what is real, what is hype". Scenes + composition. plan.json from tools/orb06/plan.py (word-synced).
// No maps on purpose: the India official-map rule applies to any map, this episode uses none.
import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {color as C, motion as M, space, radius, logo} from '../brand/orbis-report';
import {Camera, Kicker, Headline, DocCard, SourceTag, Fonts, Room, Finish, LogoBug, ein, eout, lerp, HEAD, BODY, TNUM, W, H} from '../orb05/kit';
import {SceneProps, cue, at, Tag, Words, Backdrop, Panel, ChipLayer} from '../orb05/parts';
import plan from './plan.json';

export const ORB06_TOTAL: number = (plan as any).total;
const CH: Record<string, [number, string]> = {
  c2: [1, 'The maths behind the headline'], c4: [2, 'Why BrahMos cannot do it'], c5: [3, 'The scramjet idea'], c6: [4, 'Twenty seconds, then twenty minutes'],
  c6b: [5, 'Twenty minutes on the ground'], c7: [6, 'So why twenty minutes?'], c8: [7, 'Who else is in the race'], c9: [8, 'What still has to happen'],
};
const CHP: Record<string, [string, string]> = {c2: ['bm_launch.jpg', 'BrahMos: today\'s supersonic benchmark'], c4: ['bm_su30.jpg', 'BrahMos on a Su-30MKI'], c5: ['scram_engine.jpg', 'DRDO scramjet combustor test'], c6: ['hstdv_booster.jpg', 'HSTDV on its booster, 7 Sep 2020'], c6b: ['scram_engine.jpg', 'The 1,200 s ground-test engine'], c7: ['scram_engine.jpg', 'Ground test is not a flight'], c8: ['hstdv_render.jpg', 'Others have tried; several failed'], c9: ['bm_launch.jpg', 'BrahMos took years too']};
const Chapter: React.FC<SceneProps & {id: string}> = ({id, dur}) => {
  const f = useCurrentFrame(); const [n, title] = CH[id]; const p = ein(0, M.l, f); const sweep = ein(2, 46, f);
  return (
    <AbsoluteFill>
      <Backdrop x={72} y={50} c="rgba(143,188,255,0.12)" />
      <PhotoCard src={CHP[id][0]} cap={CHP[id][1]} dur={dur} />
      <div style={{position: 'absolute', left: space.margin, top: 640, width: 520 * sweep, height: 5, background: C.accent}} />
      <div style={{position: 'absolute', left: space.margin, top: 300, fontFamily: BODY, fontWeight: 700, fontSize: 160, color: C.accent, ...TNUM, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>{String(n).padStart(2, '0')}</div>
      <Headline t={title} x={space.margin} y={500} w={980} size={92} d={6} />
    </AbsoluteFill>
  );
};
const ST: Record<string, {t: string; hi: number[]; sub?: string; key?: string}> = {
  hook_claim: {t: 'The bigger brother of BrahMos? 1,000 km in about 500 seconds.', hi: [3, 4, 8, 9, 10, 11], sub: 'Headlines have already named it: Brahmastra.', key: 'sub'},
  hook_gap: {t: 'Twenty seconds in 2020. Twenty minutes in 2026.', hi: [0, 1, 4, 5, 6], sub: 'Roughly sixty times longer.', key: 'sub'},
  hook_q: {t: 'How does an engine survive that heat? What would it change? How far from a real weapon?', hi: [3, 4, 10, 11, 12, 13, 14], sub: 'One step at a time.', key: 'sub'},
  promise: {t: 'Treat it as a promise. Then ask what it would change.', hi: [3, 4, 5, 6, 7], key: 'sub'},
  notmagic: {t: 'Hard to stop. Not impossible. No weapon is unstoppable.', hi: [0, 1, 2, 3, 4, 5, 6], sub: 'Speed buys time pressure on the other side.', key: 'sub'},
  problem: {t: 'One problem: at that speed a normal jet engine would destroy itself.', hi: [0, 1, 9, 10, 11, 12], key: 'sub'},
  ramjet_need: {t: 'To go faster you need an engine where the air never slows down.', hi: [6, 7, 8, 9, 10, 11, 12]},
  booster: {t: 'No moving parts. No standing start. A rocket booster goes first.', hi: [0, 1, 2, 3, 4, 8, 9], sub: 'After that, it breathes air for as long as it has fuel.', key: 'sub'},
  twenty: {t: 'In missile warfare, twenty seconds is useless.', hi: [1, 2, 3, 4, 5, 6], sub: 'A weapon needs an engine that runs for minutes.', key: 'sub'},
  heat: {t: 'The enemy is heat. Well over 1,000 degrees at the leading edges.', hi: [2, 3, 4, 5, 6, 7], sub: 'The combustor is cooled by the very fuel it is about to burn.', key: 'sub'},
  notflight: {t: 'A combustor. On the ground. In a controlled cell.', hi: [4, 5, 6, 7, 8, 9], sub: 'Vibration, altitude, manoeuvres and booster separation arrive only in flight.', key: 'sub'},
  ifgood: {t: 'If scramjets are this good, why has nobody replaced every cruise missile?', hi: [3, 4, 5, 10, 11, 12], sub: 'Because they are very hard to build.', key: 'sub'},
  hard: {t: 'Only a handful of countries have tried. Several have failed.', hi: [0, 1, 2, 3, 4, 5, 6, 7], sub: 'India is in a small and difficult club.', key: 'sub'},
  bm: {t: 'BrahMos itself took years of development and testing.', hi: [0, 1, 2, 3, 4], sub: 'That is how long this road usually is.', key: 'sub'},
  no: {t: 'So is it a Brahmastra? Not yet.', hi: [5, 6, 7], sub: 'The name belongs to headlines, not to DRDO.', key: 'sub'},
  fin: {t: 'Measured. Announced. Or only imagined?', hi: [0, 1, 2, 3, 4, 5], sub: 'Ask it of every number you read.', key: 'sub'},
};
const PH: Record<string, [string, string]> = {
  booster: ['hstdv_booster.jpg', 'HSTDV on its solid booster at the launch site (2020)'], hook_q: ['scram_engine.jpg', 'DRDO scramjet combustor under test'], notflight: ['scram_engine.jpg', 'DRDO scramjet combustor, ground test cell'], twenty: ['scram_engine.jpg', 'Ground test: the engine burns, nothing flies'],
  bm: ['bm_launch.jpg', 'BrahMos fired from INS Delhi, 20 April 2022'], no: ['bm_su30.jpg', 'BrahMos carried by a Su-30MKI'], hard: ['hstdv_render.jpg', 'HSTDV: the 2020 scramjet demonstrator (render)'],
  problem: ['bm_su30.jpg', 'A conventional jet engine cannot survive these speeds'], notmagic: ['hstdv_render.jpg', 'HSTDV demonstrator (render)'], promise: ['scram_engine.jpg', 'DRDO scramjet test'], fin: ['bm_launch.jpg', 'BrahMos launch: the benchmark']};
const PhotoCard: React.FC<{src: string; cap: string; dur: number}> = ({src, cap, dur}) => {
  const f = useCurrentFrame(); const p = ein(10, 34, f); const t = Math.min(1, f / Math.max(1, dur)); const sc = 1.04 + 0.1 * t; const px = -30 * t;
  return (
    <div style={{position: 'absolute', left: 1020, top: 170, width: 800, height: 600, borderRadius: radius.lg, overflow: 'hidden', border: `1.5px solid ${C.stroke}`, opacity: p, transform: `translateX(${(1 - p) * 60}px)`, boxShadow: '0 30px 80px rgba(0,0,0,0.5)'}}>
      <Img src={staticFile(`ep06/${src}`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${sc}) translateX(${px}px)`, filter: 'brightness(1.12) contrast(1.08)'}} />
      <div style={{position: 'absolute', top: 0, bottom: 0, left: `${-20 + 140 * ((f % 150) / 150)}%`, width: '14%', background: 'linear-gradient(90deg, transparent, rgba(143,188,255,0.22), transparent)'}} />
      <div style={{position: 'absolute', left: 28, top: 24, padding: '6px 16px', borderRadius: 999, background: 'rgba(255,74,58,0.92)', color: '#fff', fontFamily: BODY, fontWeight: 700, fontSize: 22, letterSpacing: '0.08em', opacity: ein(30, 44, f)}}>OFFICIAL PHOTO</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '60px 24px 18px', background: 'linear-gradient(transparent, rgba(5,11,26,0.92))', fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.ink.primary}}>{cap}<div style={{fontWeight: 500, fontSize: 20, color: C.ink.secondary, marginTop: 4}}>Image: DRDO / Govt. of India (GODL-India), via Wikimedia Commons</div></div>
    </div>
  );
};
const SWords: React.FC<{t: string; y: number; w: number; size: number; hi: number[]; dur: number}> = ({t, y, w, size, hi, dur}) => {
  const f = useCurrentFrame(); const ws = t.split(' '); const step = Math.max(4, Math.min(16, (dur * 0.55) / ws.length));
  return (
    <div style={{position: 'absolute', left: space.margin, top: y, width: w, fontFamily: HEAD, fontWeight: 700, fontSize: size, lineHeight: 1.04, letterSpacing: '-0.015em', color: C.ink.primary}}>
      {ws.map((wd, i) => { const f0 = 4 + i * step; const p = ein(f0, f0 + 12, f); const lit = hi.includes(i); const pulse = lit ? 1 + 0.04 * Math.sin((f - f0) / 9) * p : 1; const dim = i < ws.length - 1 && f > f0 + step * 3 && !lit ? 0.72 : 1; return (
        <span key={i} style={{display: 'inline-block', marginRight: '0.26em', opacity: p * dim, transform: `translateY(${(1 - p) * 40}px) scale(${pulse})`, filter: `blur(${(1 - p) * 6}px)`, color: lit ? C.accent : undefined, textShadow: lit ? `0 0 ${24 * p}px rgba(255,74,58,0.35)` : undefined}}>{wd}</span>); })}
    </div>
  );
};
const Statement: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const s = ST[id]; const sub = s.key ? cue(cues, s.key, f) : 0; const wide = !s.sub || s.t.length > 50;
  const prog = Math.min(1, f / Math.max(1, dur)); const ring = 260 + 40 * Math.sin(f / 40);
  return (
    <AbsoluteFill><Camera len={dur} from={1} to={1.06}>
      <Backdrop x={30 + 50 * prog} y={40} c="rgba(143,188,255,0.14)" />
      {PH[id] ? <PhotoCard src={PH[id][0]} cap={PH[id][1]} dur={dur} /> : null}
      {false && id === 'booster' ? (() => { const sep = ein(dur * 0.45, dur * 0.7, f); const fx = 1180 + prog * 360; return (
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <g transform={`translate(${fx},${620 - prog * 40}) rotate(-8)`}>
            <rect x={-150 - sep * 60} y={-16 + sep * 70} width={130} height={32} rx={8} fill={C.signal} opacity={1 - sep * 0.6} />
            <path d={`M${-150 - sep * 60} ${sep * 70} l-${60 * (1 - sep) + 20} -${14 * (1 - sep)} l0 ${28 * (1 - sep)} z`} fill={C.accent} opacity={1 - sep} />
            <path d="M-20 -14 L170 -14 L260 0 L170 14 L-20 14 Z" fill={C.ink.primary} />
            <path d={`M-20 0 L${-60 - 80 * sep} 0`} stroke={C.accent} strokeWidth={10 + 6 * sep} opacity={0.4 + 0.6 * sep} strokeLinecap="round" />
          </g>
        </svg>); })() : null}
      <SWords t={s.t} y={PH[id] ? 250 : wide ? 300 : 340} w={PH[id] ? 880 : 1560} size={PH[id] ? 74 : wide ? 100 : 120} hi={s.hi} dur={dur} />
      {s.sub ? <div style={{position: 'absolute', left: space.margin, top: 780, maxWidth: PH[id] ? 880 : 1600, fontFamily: BODY, fontWeight: 600, fontSize: PH[id] ? 38 : 44, color: C.ink.secondary, opacity: sub, transform: `translateY(${(1 - sub) * 16}px)`}}>{s.sub}</div> : null}
      <div style={{position: 'absolute', left: space.margin, top: 720, width: 220 * sub + 1400 * prog * 0.0, height: 4, background: C.accent}} />
      <div style={{position: 'absolute', left: 0, bottom: 0, width: W * prog, height: 5, background: C.accent, opacity: 0.8}} />
    </Camera></AbsoluteFill>
  );
};
// ---- HERO: the 1,200 s clock ----
const Timer: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const p = ein(8, 8 + Math.min(150, dur - 40), f); const sec = Math.round(1200 * p); const m = Math.floor(sec / 60), s = sec % 60;
  const r = 300, c = 2 * Math.PI * r; const m20 = cue(cues, 'min', f);
  return (
    <AbsoluteFill><Camera len={dur} from={1} to={1.04}>
      <Backdrop x={68} y={50} c="rgba(255,74,58,0.10)" />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <circle cx={1330} cy={540} r={r} fill="none" stroke={C.stroke} strokeWidth={14} />
        <circle cx={1330} cy={540} r={r} fill="none" stroke={C.accent} strokeWidth={14} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - p)} transform="rotate(-90 1330 540)" />
        <circle cx={1330} cy={540} r={r + 44 + 10 * Math.sin(f / 8)} fill="none" stroke={C.accentDim} strokeWidth={2} opacity={p} />
      </svg>
      <div style={{position: 'absolute', left: 1330 - 260, top: 540 - 100, width: 520, textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 168, color: C.ink.primary, ...TNUM, letterSpacing: '-0.03em'}}>{String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}</div>
      <div style={{position: 'absolute', left: 1330 - 260, top: 540 + 80, width: 520, textAlign: 'center', fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.ink.secondary}}>of continuous burn</div>
      <Kicker t="Hyderabad · May 2026" y={170} />
      <Headline t="Twenty minutes inside a jet engine with no moving parts" x={space.margin} y={250} w={820} size={86} d={4} hi={[0, 1, 8, 9]} />
      <Tag t="1,200 seconds · ground test · DRDO / DRDL" x={space.margin} y={760} p={m20 || ein(60, 80, f)} />
      <SourceTag t="Ministry of Defence / DRDO release, 10 May 2026" d={30} />
    </Camera></AbsoluteFill>
  );
};
// ---- Mach bars ----
const SpeedBars: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const rows: [string, number, string, string][] = [['Speed of sound', 1, C.signalDim, 'Mach 1'], ['BrahMos (supersonic, ramjet)', 2.8, C.signal, '≈ Mach 2.8'], ['Hypersonic: above', 5, C.accent, 'Mach 5+']];
  const b = cue(cues, 'b', f), svc = cue(cues, 'svc', f); const x0 = 520, wMax = 1150;
  return (
    <AbsoluteFill><Camera len={dur} from={1} to={1.03}>
      <Backdrop x={60} y={50} c="rgba(143,188,255,0.10)" /><Kicker t="Speed, in Mach" y={110} />
      {rows.map(([lab, v, col, txt], i) => { const p = ein(6 + i * 10, 34 + i * 10, f) * (i === 2 ? Math.max(b, 0.35) : 1); return (
        <div key={i}>
          <div style={{position: 'absolute', left: space.margin, top: 260 + i * 190, width: 380, fontFamily: BODY, fontWeight: 600, fontSize: 32, color: C.ink.secondary}}>{lab}</div>
          <div style={{position: 'absolute', left: x0, top: 250 + i * 190, width: (v / 6) * wMax * p, height: 74, borderRadius: 14, background: col, boxShadow: i === 1 ? '0 0 40px rgba(143,188,255,0.35)' : 'none'}} />
          <div style={{position: 'absolute', left: x0 + (v / 6) * wMax * p + 24, top: 262 + i * 190, fontFamily: BODY, fontWeight: 700, fontSize: 46, color: C.ink.primary, ...TNUM, opacity: p}}>{txt}</div>
        </div>); })}
      <div style={{position: 'absolute', left: space.margin, top: 840, display: 'flex', gap: 16, opacity: svc}}>{['Army', 'Navy', 'Air Force'].map((t) => <div key={t} style={{padding: '10px 26px', borderRadius: 999, border: `2px solid ${C.accent}`, fontFamily: BODY, fontWeight: 600, fontSize: 32, color: C.ink.primary}}>{t}</div>)}<div style={{alignSelf: 'center', fontFamily: BODY, fontSize: 30, color: C.ink.secondary}}>BrahMos is in service with all three</div></div>
    </Camera></AbsoluteFill>
  );
};
// ---- HERO: engine cross-section (ramjet vs scramjet) ----
const Engine: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const scram = id !== 'ramjet'; const cx = 150, cw = 1620; const mid = 560;
  const hAt = (x: number) => (x < 0.28 ? lerp(300, 110, x / 0.28) : x < 0.7 ? 110 : lerp(110, 260, (x - 0.7) / 0.3)); // half-height at fraction x
  const speed = (x: number) => (scram ? (x < 0.28 ? 9 : x < 0.7 ? 7 : 11) : (x < 0.28 ? 9 : x < 0.7 ? 2.6 : 8));
  const parts = Array.from({length: 46}, (_, i) => { let x = ((i * 0.137) % 1) * 0.02 - ((i % 23) / 23) * 0.0; let pos = -(i / 46) * 1.0; let k = 0; for (let t = 0; t < f; t++) { pos += speed(Math.max(0, pos)) / 1400; if (pos > 1.02) pos -= 1.1; k++; } return {pos, lane: ((i * 37) % 100) / 100}; });
  const up: string[] = [], lo: string[] = []; for (let i = 0; i <= 40; i++) { const x = i / 40; up.push(`${cx + x * cw},${mid - hAt(x)}`); lo.push(`${cx + x * cw},${mid + hAt(x)}`); }
  const burn = cue(cues, scram ? 'match' : 'burn', f, 30) || ein(70, 110, f); const lab1 = cue(cues, scram ? 'ms' : 'slow', f), lab2 = cue(cues, scram ? 'boost' : 'limit', f);
  return (
    <AbsoluteFill><Camera len={dur} from={1} to={1.03}>
      <Backdrop x={50} y={55} c="rgba(143,188,255,0.10)" /><Kicker t={scram ? 'Scramjet · air stays supersonic' : 'Ramjet · air slowed below the speed of sound'} y={110} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <polygon points={[...up, ...lo.reverse()].join(' ')} fill="rgba(16,34,74,0.7)" stroke={C.signal} strokeWidth={4} />
        <ellipse cx={cx + cw * 0.5} cy={mid} rx={cw * 0.17} ry={70} fill={C.accent} opacity={0.55 * burn} filter="blur(26px)" />
        <ellipse cx={cx + cw * 0.5} cy={mid} rx={cw * 0.1} ry={34} fill="#FFD2B8" opacity={0.7 * burn} filter="blur(14px)" />
        {parts.map((q, i) => { const x = Math.max(0, Math.min(1, q.pos)); if (q.pos < 0 || q.pos > 1) return null; const hy = hAt(x) * 0.8; const hot = x > 0.45 && x < 0.75 ? burn : 0; return <circle key={i} cx={cx + x * cw} cy={mid + (q.lane - 0.5) * 2 * hy} r={6} fill={hot > 0.4 ? '#FFB199' : C.ink.primary} opacity={0.85} />; })}
      </svg>
      <Tag t="Air in" x={cx} y={mid - 380} p={ein(10, 24, f)} /><Tag t={scram ? 'Fuel burns in supersonic air' : 'Subsonic zone: fuel burns'} x={cx + cw * 0.5} y={mid - 260} p={burn} anchor="center" /><Tag t="Thrust out" x={cx + cw} y={mid - 380} p={ein(14, 28, f)} anchor="right" />
      <Tag t={scram ? 'A few thousandths of a second in the combustor' : 'Air slowed to subsonic: the squeeze'} x={W / 2} y={mid + 300} p={lab1} anchor="center" c={C.accent} />
      <Tag t={scram ? 'Cannot start from standstill: needs a rocket booster' : 'Past ≈ Mach 5 the slowdown wastes energy and heats the air'} x={W / 2} y={mid + 380} p={lab2} anchor="center" c={C.signal} />
    </Camera></AbsoluteFill>
  );
};
// ---- evidence docs ----
const DOCS: Record<string, {j: string; m: string; t: string; l: string[]; hi: number[]; k: string[]}> = {
  pib: {j: 'Press Information Bureau · Ministry of Defence', m: '7 September 2020', t: 'DRDO flight-tests the Hypersonic Technology Demonstrator Vehicle', l: ['Flown from Dr APJ Abdul Kalam Launch Complex, Wheeler Island, Odisha.', 'A solid rocket motor took the vehicle to 30 km.', 'The scramjet then cruised for more than 20 seconds.', 'Speed: about six times the speed of sound.'], hi: [1, 2, 3], k: ['a', 'b', 'c']},
  air: {j: 'News On AIR · Ministry of Defence', m: '10 May 2026', t: 'DRDO conducts long-duration scramjet combustor test in Hyderabad', l: ['Actively cooled full-scale combustor, run time over 1,200 seconds.', 'Indigenous liquid hydrocarbon fuel.', 'Advanced thermal barrier coating.', 'Defence Minister: "a solid foundation" for the hypersonic cruise missile programme.'], hi: [0, 1, 2, 3], k: ['a', 'b', 'c', 'd']},
};
const Doc: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const D = DOCS[id === 'doc_pib' ? 'pib' : 'air']; const keys = D.k;
  return (
    <AbsoluteFill><Camera len={dur} from={1} to={1.03}>
      <Backdrop x={40} y={50} c="rgba(143,188,255,0.10)" /><Kicker t="On the record" y={110} />
      <DocCard x={420} y={170} w={1080} d={2} journal={D.j} meta={D.m} title={D.t} lines={D.l} hi={D.hi} hiAts={D.hi.map((_, i) => at(cues, keys[i], 40 + i * 40))} />
    </Camera></AbsoluteFill>
  );
};
// ---- test durations ----
const TestBars: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const rows: [string, number, boolean, string, string][] = [['Sep 2020', 20, true, 'a', 'Flight · HSTDV · 20 s'], ['Apr 2025', 1000, false, 'apr', 'Ground · 1,000+ s'], ['Jan 2026', 700, false, 'jan', 'Ground · full-scale, actively cooled · 700+ s'], ['May 2026', 1200, false, 'may', 'Ground · 1,200+ s']];
  return (
    <AbsoluteFill><Camera len={dur} from={1} to={1.03}>
      <Backdrop x={60} y={50} c="rgba(143,188,255,0.10)" /><Kicker t="Run time, seconds" y={110} />
      {rows.map(([lab, v, flight, k, txt], i) => { const p = k === 'a' ? ein(4, 30, f) * 0.6 : ein(at(cues, k, 6 + i * 40), at(cues, k, 6 + i * 40) + 34, f); return (
        <div key={i}>
          <div style={{position: 'absolute', left: space.margin, top: 262 + i * 170, fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.ink.primary}}>{lab}</div>
          <div style={{position: 'absolute', left: 400, top: 250 + i * 170, width: Math.max(10, (v / 1300) * 1200 * p), height: 70, borderRadius: 12, background: flight ? C.signalDim : i === 3 ? C.accent : C.signal}} />
          <div style={{position: 'absolute', left: 400, top: 330 + i * 170, fontFamily: BODY, fontWeight: 500, fontSize: 28, color: C.ink.secondary, opacity: p}}>{txt}</div>
        </div>); })}
      <SourceTag t="MoD / DRDO / PIB releases" d={20} />
    </Camera></AbsoluteFill>
  );
};
// ---- math ----
const MathCards: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const cards: [string, string, string, string][] = [['a', '1,000 km ÷ 500 s', '2 km/s', 'distance over time'], ['b', '2 km/s × 3,600', '7,200 km/h', 'about'], ['c', '≈ 1.2 km/s per Mach 3.5…', '≈ Mach 6', 'around hypersonic']];
  return (
    <AbsoluteFill><Camera len={dur} from={1} to={1.03}>
      <Backdrop x={50} y={50} c="rgba(255,74,58,0.08)" /><Kicker t="The arithmetic" y={110} />
      {[0, 1, 2].map((i) => { const k = ['a', 'b', 'c'][i]; const p = cue(cues, k, f, 24) || ein(10 + i * 60, 34 + i * 60, f); const it = [['1,000 km ÷ 500 s', '2 km/s', 'distance ÷ time'], ['2 km/s × 3,600 s', '7,200 km/h', 'per hour'], ['7,200 km/h ÷ ≈1,225', '≈ Mach 6', 'sea-level speed of sound']][i]; return (
        <Panel key={i} x={space.margin + i * 560} y={300} w={520} h={520} p={p}>
          <div style={{padding: 40}}><div style={{fontFamily: BODY, fontWeight: 600, fontSize: 32, color: C.ink.secondary}}>{it[0]}</div>
            <div style={{fontFamily: BODY, fontWeight: 700, fontSize: i === 0 ? 150 : 108, color: i === 2 ? C.accent : C.ink.primary, ...TNUM, marginTop: 70, letterSpacing: '-0.03em'}}>{it[1]}</div>
            <div style={{marginTop: 30, width: 160, height: 3, background: C.accent}} /><div style={{marginTop: 20, fontFamily: BODY, fontWeight: 500, fontSize: 30, color: C.ink.secondary}}>{it[2]}</div></div>
        </Panel>); })}
    </Camera></AbsoluteFill>
  );
};
// ---- race over 1,000 km ----
const Race: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const go = at(cues, 'a', 20); const t = Math.max(0, f - go);
  const bm = Math.min(1, t / 210), nw = Math.min(1, t / 100); const x0 = 260, x1 = 1660;
  const mm = (p: number, total: number) => { const s = p * total; return `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`; };
  return (
    <AbsoluteFill><Camera len={dur} from={1} to={1.03}>
      <Backdrop x={50} y={50} c="rgba(143,188,255,0.10)" /><Kicker t="Hypothetical 1,000 km run" y={110} />
      {[['BrahMos · Mach 2.8', bm, 17.5 * 60, C.signal, 380], ['Scramjet missile · envisioned', nw, 500, C.accent, 640]].map(([lab, p, tot, col, y]: any, i) => (
        <div key={i}>
          <div style={{position: 'absolute', left: x0, top: y - 60, fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.ink.secondary}}>{lab}</div>
          <div style={{position: 'absolute', left: x0, top: y, width: x1 - x0, height: 6, background: C.stroke}} />
          <div style={{position: 'absolute', left: x0, top: y, width: (x1 - x0) * p, height: 6, background: col}} />
          <div style={{position: 'absolute', left: x0 + (x1 - x0) * p - 20, top: y - 17, width: 40, height: 40, borderRadius: 20, background: col, boxShadow: `0 0 30px ${col}`}} />
          <div style={{position: 'absolute', left: x0 + (x1 - x0) * p - 70, top: y + 40, width: 140, textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.ink.primary, ...TNUM}}>{mm(p, tot)}</div>
        </div>))}
      <Tag t="0 km" x={x0} y={820} p={1} /><Tag t="1,000 km" x={x1} y={820} p={1} anchor="right" />
      <Tag t="≈ 17 min" x={space.margin} y={920} p={cue(cues, 'a', f, 20)} c={C.signal} /><Tag t="< 9 min" x={520} y={920} p={cue(cues, 'b', f, 20)} c={C.accent} />
      <SourceTag t="Orbis calculation; envisioned figures per DRDL (not demonstrated)" d={30} x={900} y={H - 92} />
    </Camera></AbsoluteFill>
  );
};
// ---- detection window ----
const Window: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const sh = cue(cues, 'shrink', f, 40), low = cue(cues, 'low', f, 30), hor = cue(cues, 'hor', f, 30); const full = 1300; const w = full * lerp(1, 0.45, sh);
  return (
    <AbsoluteFill><Camera len={dur} from={1} to={1.03}>
      <Backdrop x={50} y={50} c="rgba(143,188,255,0.10)" /><Kicker t="The defender's window" y={110} />
      <div style={{position: 'absolute', left: 300, top: 300, width: w, height: 90, borderRadius: 16, display: 'flex', overflow: 'hidden', border: `2px solid ${C.stroke}`, opacity: ein(6, 24, f)}}>
        {[['Detect', C.signal], ['Decide', C.signalDim], ['Intercept', C.accent]].map(([t, c]: any, i) => <div key={i} style={{flex: 1, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 34, color: '#050B1A'}}>{t}</div>)}
      </div>
      <Tag t="Faster missile = shorter window" x={300} y={430} p={sh} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <path d="M 200 900 Q 960 760 1720 900 L 1720 1000 L 200 1000 Z" fill="rgba(16,34,74,0.9)" stroke={C.signal} strokeWidth={3} opacity={hor} />
        <line x1={200} y1={820} x2={1720 * 0.99} y2={820} stroke={C.accent} strokeWidth={4} strokeDasharray="14 12" opacity={low} />
        <circle cx={1100} cy={820} r={14} fill={C.accent} opacity={low} />
      </svg>
      <Tag t="Low flight: the horizon hides it for longer" x={300} y={640} p={hor} c={C.signal} />
    </Camera></AbsoluteFill>
  );
};
// ---- global race: four cards ----
const Cards: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const it = [['India', 'Scramjet cruise missile in development', 'Ground-tested combustor, no flight test of the missile yet', 'in'], ['Russia', 'Zircon scramjet cruise missile', 'Says it flies at around Mach 9 (Russian claim)', 'ru'], ['United States', 'Air-breathing hypersonic weapons', 'Under development', 'us'], ['China', 'Hypersonic glide vehicles', 'A different method: rocket momentum, not an engine', 'cn']];
  return (
    <AbsoluteFill><Camera len={dur} from={1} to={1.03}>
      <Backdrop x={50} y={50} c="rgba(143,188,255,0.10)" /><Kicker t="The global race" y={110} />
      {it.map(([n, a, b, k], i) => { const p = i === 0 ? ein(6, 30, f) : cue(cues, k, f, 24); return (
        <Panel key={i} x={space.margin + (i % 2) * 830} y={240 + Math.floor(i / 2) * 400} w={790} h={360} p={p}>
          <div style={{padding: '36px 44px'}}><div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 70, color: i === 0 ? C.accent : C.ink.primary}}>{n}</div>
            <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 38, color: C.ink.primary, marginTop: 14}}>{a}</div>
            <div style={{fontFamily: BODY, fontWeight: 500, fontSize: 30, color: C.ink.secondary, marginTop: 14, lineHeight: 1.3}}>{b}</div></div>
        </Panel>); })}
    </Camera></AbsoluteFill>
  );
};
// ---- ledger: measured / announced / projected / nickname ----
const Ledger: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const rows: [string, string, string, string, string][] = [['PROJECTED', '1,000 km in 500 s, "bigger brother"', 'DRDL scientist, on a news channel', 'p', C.accent], ['NICKNAME', '"Brahmastra"', 'Media, not DRDO', 'n', C.accent], ['SHOWN IN FLIGHT', 'None of it yet', 'No flight test announced', 'f', C.signal]];
  return (
    <AbsoluteFill><Camera len={dur} from={1} to={1.03}>
      <Backdrop x={50} y={50} c="rgba(143,188,255,0.10)" /><Kicker t="Where each claim comes from" y={110} />
      {rows.map(([tag, what, src, k, col], i) => { const p = cue(cues, k, f, 24); return (
        <div key={i} style={{position: 'absolute', left: space.margin, top: 250 + i * 185, width: 1680, height: 150, borderRadius: radius.lg, border: `1.5px solid ${C.stroke}`, background: 'rgba(10,22,48,0.8)', opacity: p, transform: `translateX(${(1 - p) * 60}px)`, display: 'flex', alignItems: 'center', gap: 40, padding: '0 44px'}}>
          <div style={{width: 280, fontFamily: HEAD, fontWeight: 700, fontSize: 40, letterSpacing: '0.08em', color: col}}>{tag}</div>
          <div style={{flex: 1}}><div style={{fontFamily: BODY, fontWeight: 700, fontSize: 44, color: C.ink.primary}}>{what}</div><div style={{fontFamily: BODY, fontWeight: 500, fontSize: 30, color: C.ink.secondary, marginTop: 6}}>{src}</div></div>
        </div>); })}
    </Camera></AbsoluteFill>
  );
};
const Checklist: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const rows: [string, boolean, string][] = [['Combustor ground test, 1,200 s', true, ''], ['Integrate booster, guidance and heat-resistant airframe', false, 'fly'], ['Fly repeatedly and hit the target', false, 'fly'], ['Announced flight test of this missile', false, 'nf'], ['Official service date', false, 'ns']];
  return (
    <AbsoluteFill><Camera len={dur} from={1} to={1.03}>
      <Backdrop x={50} y={50} c="rgba(143,188,255,0.10)" /><Kicker t="From test cell to battlefield" y={110} />
      {rows.map(([t, done, k], i) => { const p = ein(6 + i * 14, 30 + i * 14, f); return (
        <div key={i} style={{position: 'absolute', left: space.margin, top: 250 + i * 150, display: 'flex', alignItems: 'center', gap: 30, opacity: p, transform: `translateX(${(1 - p) * 40}px)`}}>
          <div style={{width: 70, height: 70, borderRadius: 18, border: `3px solid ${done ? C.signal : C.accent}`, background: done ? C.signal : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 44, color: '#050B1A'}}>{done ? '✓' : ''}</div>
          <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 48, color: done ? C.ink.primary : C.ink.secondary}}>{t}</div>
          {!done && k ? <Tag t="not yet" x={1500} y={0} p={cue(cues, k, f, 20)} c={C.accent} size={28} /> : null}
        </div>); })}
    </Camera></AbsoluteFill>
  );
};
const Rungs: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const it: [string, string, string, string, boolean][] = [['r1', '1', 'Demonstrator', '2020 flight: the idea works', true], ['r2', '2', 'Endurance', 'Ground tests: the engine can last', true], ['r3', '3', 'Real missile', 'Booster, guidance, airframe: not shown yet', false]];
  return (
    <AbsoluteFill><Camera len={dur} from={1} to={1.03}>
      <Backdrop x={50} y={50} c="rgba(143,188,255,0.10)" /><Kicker t="Three rungs on the ladder" y={110} />
      {it.map(([k, n, a, b, done], i) => { const p = cue(cues, k, f, 24); return (
        <div key={i} style={{position: 'absolute', left: space.margin + i * 420, top: 700 - i * 190, width: 1000, height: 150, borderRadius: radius.lg, border: `2px solid ${done ? C.signal : C.accent}`, background: 'rgba(10,22,48,0.85)', opacity: p, transform: `translateY(${(1 - p) * 40}px)`, display: 'flex', alignItems: 'center', gap: 30, padding: '0 40px'}}>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 90, color: done ? C.signal : C.accent, ...TNUM}}>{n}</div>
          <div><div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 56, color: C.ink.primary}}>{a}</div><div style={{fontFamily: BODY, fontWeight: 500, fontSize: 30, color: C.ink.secondary, marginTop: 4}}>{b}</div></div>
        </div>); })}
    </Camera></AbsoluteFill>
  );
};
const Margin: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const a = ein(6, 40, f), b = cue(cues, 'a', f, 40); const full = 1300;
  return (
    <AbsoluteFill><Camera len={dur} from={1} to={1.03}>
      <Backdrop x={50} y={50} c="rgba(255,74,58,0.08)" /><Kicker t="Margin, in kilometres of flight" y={110} />
      <div style={{position: 'absolute', left: space.margin, top: 300, fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.ink.secondary}}>Missile range (envisioned)</div>
      <div style={{position: 'absolute', left: space.margin, top: 350, width: (1000 / 2400) * full * a, height: 80, borderRadius: 14, background: C.signal}} />
      <div style={{position: 'absolute', left: space.margin + (1000 / 2400) * full * a + 24, top: 362, fontFamily: BODY, fontWeight: 700, fontSize: 52, color: C.ink.primary, ...TNUM, opacity: a}}>1,000 km</div>
      <div style={{position: 'absolute', left: space.margin, top: 560, fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.ink.secondary, opacity: b}}>1,200 s of burn at 2 km/s</div>
      <div style={{position: 'absolute', left: space.margin, top: 610, width: full * b, height: 80, borderRadius: 14, background: C.accent}} />
      <div style={{position: 'absolute', left: space.margin + full * b + 24, top: 622, fontFamily: BODY, fontWeight: 700, fontSize: 52, color: C.ink.primary, ...TNUM, opacity: b}}>2,400 km</div>
      <Tag t="More than twice the distance: that is margin" x={space.margin} y={800} p={b} />
      <SourceTag t="Orbis calculation from MoD figures and DRDL's envisioned speed" d={30} />
    </Camera></AbsoluteFill>
  );
};
const Watch: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const it = [['a', '1', 'A flight test', 'with a booster'], ['b', '2', 'A full cruise', 'at hypersonic speed, beyond a minute'], ['c', '3', 'An official', 'service date']];
  return (
    <AbsoluteFill><Camera len={dur} from={1} to={1.03}>
      <Backdrop x={50} y={50} c="rgba(255,74,58,0.08)" /><Kicker t="Watch for three things" y={110} />
      {it.map(([k, n, a, b], i) => <Panel key={i} x={space.margin + i * 570} y={300} w={530} h={520} p={cue(cues, k, f, 24)}>
        <div style={{padding: 44}}><div style={{fontFamily: BODY, fontWeight: 700, fontSize: 150, color: C.accent, ...TNUM}}>{n}</div><div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: C.ink.primary, marginTop: 20}}>{a}</div><div style={{fontFamily: BODY, fontWeight: 500, fontSize: 36, color: C.ink.secondary, marginTop: 10}}>{b}</div></div>
      </Panel>)}
    </Camera></AbsoluteFill>
  );
};
const Sources: React.FC<SceneProps> = ({cues}) => {
  const f = useCurrentFrame();
  const L = ['Ministry of Defence / DRDO: long-duration scramjet combustor test, Hyderabad, 10 May 2026 (News On AIR) · full-scale actively cooled test, 9 Jan 2026 · 1,000-second test, 26 Apr 2025', 'Press Information Bureau: HSTDV flight test, 7 September 2020 (PRID 1651956)', 'The Hitavada / NDTV (11 Dec 2026) and The Daily Jagran (10 Dec 2026): statements by DRDL scientist G Sai Krishna Prasad · BrahMos: Wikipedia / BrahMos Aerospace', 'Calculations by Orbis Report: 1,000 km ÷ 500 s = 2 km/s. Audio is AI-generated narration.'];
  return (
    <AbsoluteFill><Backdrop x={30} y={40} c="rgba(143,188,255,0.10)" /><Kicker t="Sources" y={110} />
      {L.map((t, i) => { const p = ein(10 + i * 30, 34 + i * 30, f); return <div key={i} style={{position: 'absolute', left: space.margin, top: 230 + i * 190, width: 1640, opacity: p, transform: `translateY(${(1 - p) * 20}px)`, fontFamily: BODY, fontWeight: 600, fontSize: 34, lineHeight: 1.3, color: C.ink.secondary}}>{t}</div>; })}
    </AbsoluteFill>
  );
};
const Finale: React.FC<SceneProps> = () => {
  const f = useCurrentFrame(); const p = ein(10, 50, f);
  return (
    <AbsoluteFill><Backdrop x={50} y={45} c="rgba(143,188,255,0.12)" />
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, opacity: p}}>
        <Img src={staticFile(logo.src)} style={{width: logo.endCard.size, height: logo.endCard.size, borderRadius: 52}} />
        <div style={{fontFamily: HEAD, fontStyle: 'italic', fontWeight: 600, fontSize: 120, color: C.ink.primary}}>Orbis Report</div>
        <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 38, color: C.ink.secondary, letterSpacing: 4}}>THE WORLD, BRIEFED</div>
      </div>
    </AbsoluteFill>
  );
};
type Scene = {id: string; comp: string; from_: number; dur: number; cues: Record<string, number>; chips: [number, string][]; tr: string};
const SCENES: Scene[] = (plan as any).scenes;
const REG: Record<string, React.FC<any>> = {Chapter, Statement, Timer, SpeedBars, Engine, Doc, TestBars, MathCards, Race, Window, Cards, Ledger, Checklist, Rungs, Margin, Watch, Sources, Finale};
const Wipe: React.FC = () => { const f = useCurrentFrame(); const p = ein(0, 14, f); if (f > 16) return null; return (<AbsoluteFill style={{pointerEvents: 'none'}}><div style={{position: 'absolute', top: 0, bottom: 0, left: `${p * 110 - 10}%`, right: 0, background: C.bg.base}} /><div style={{position: 'absolute', top: 0, bottom: 0, left: `${p * 110 - 10}%`, width: 14, background: C.accent}} /></AbsoluteFill>); };
const Settle: React.FC<{children: React.ReactNode}> = ({children}) => { const f = useCurrentFrame(); const p = ein(0, 8, f); return <AbsoluteFill style={{opacity: 0.6 + 0.4 * p, transform: `scale(${1.012 - 0.012 * p})`}}>{children}</AbsoluteFill>; };
export const Orb06: React.FC = () => (
  <AbsoluteFill style={{background: C.bg.base}}><Fonts /><Room />
    {SCENES.map((s) => { const Comp = REG[s.comp]; return (
      <Sequence key={s.id} from={s.from_} durationInFrames={s.dur} name={s.id}><Settle><Comp id={s.id} cues={s.cues} dur={s.dur} /></Settle><ChipLayer chips={s.chips} />{s.tr === 'wipe' ? <Wipe /> : null}</Sequence>); })}
    <LogoBug /><Finish />
  </AbsoluteFill>
);
