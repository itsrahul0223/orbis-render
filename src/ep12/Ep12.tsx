import React from 'react';
import {AbsoluteFill, Sequence, Img, OffthreadVideo, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {FontLoader, C, SERIF, SANS} from '../lib';
import timing from './timing.json';

const F = 30;
export const EP12 = Math.ceil(timing.total * F);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const useT = () => useCurrentFrame() / F;
const ap = (t: number, d = 0, len = 0.5) => interpolate(t, [d, d + len], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
const SH = '0 4px 26px rgba(0,0,0,.95)';
const BG = 'linear-gradient(180deg,#132a4d 0%,#06122a 55%,#02060f 100%)';
const GOLD = '#ffb347', RED = '#ff6a58', GREEN = '#6ff0a0', WATER = '#4fb6ff';

const Cap: React.FC<{k?: string; title: string; note?: string}> = ({k, title, note}) => {
  const t = useT();
  return (<div style={{position: 'absolute', left: 100, bottom: 80, width: 1600, opacity: ap(t, 0.05), transform: `translateY(${(1 - ap(t, 0.05)) * 30}px)`}}>
    {k && <div style={{display: 'inline-block', background: C.red, color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 4, padding: '7px 18px'}}>{k}</div>}
    <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 72, lineHeight: 1.12, color: C.ice, textShadow: SH, marginTop: 10}}>{title}</div>
    {note && <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.amber, textShadow: SH, marginTop: 6}}>{note}</div>}
  </div>);
};
// real photo with a slow push; the credit names the real place shown
const Photo: React.FC<any> = ({img, credit, len, k, title, note, i, bright, pos}) => {
  const t = useT(); const p = t / len;
  return (<AbsoluteFill style={{overflow: 'hidden', background: '#050b1a'}}>
    <Img src={staticFile(`ep12/img/${img}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos || 'center', transform: i % 2 ? `scale(${1.16 - 0.1 * p}) translateX(${-20 + 40 * p}px)` : `scale(${1.04 + 0.12 * p})`, filter: `contrast(1.08) saturate(1.05) brightness(${bright || 1})`}} />
    <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(4,9,22,.82) 0%, rgba(4,9,22,0) 45%)'}} />
    <Cap k={k} title={title} note={note} />
    <div style={{position: 'absolute', right: 30, bottom: 20, fontFamily: SANS, fontSize: 20, color: '#e8efff', background: 'rgba(4,9,22,.65)', padding: '4px 10px', borderRadius: 6}}>{credit}</div>
  </AbsoluteFill>);
};
// moving clip, used once; the credit says whether it is footage or an official animation
const Clip: React.FC<any> = ({clip, credit, k, title, note}) => <AbsoluteFill style={{overflow: 'hidden', background: '#050b1a'}}>
  <OffthreadVideo muted src={staticFile(`ep12/clip/${clip}.mp4`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
  <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(4,9,22,.82) 0%, rgba(4,9,22,0) 45%)'}} />
  <Cap k={k} title={title} note={note} />
  <div style={{position: 'absolute', right: 30, bottom: 20, fontFamily: SANS, fontSize: 20, color: '#e8efff', background: 'rgba(4,9,22,.65)', padding: '4px 10px', borderRadius: 6}}>{credit}</div>
</AbsoluteFill>;
const Frame: React.FC<{head?: string; children: React.ReactNode; foot?: string}> = ({head, children, foot}) => {
  const t = useT();
  return (<AbsoluteFill style={{background: BG}}>
    <svg width={1920} height={1080}>{Array.from({length: 36}).map((_, i) => <circle key={i} cx={(i * 211 + t * 25) % 1920} cy={(i * 137 + t * 9) % 1080} r={1 + (i % 3)} fill="#bfe0ff" opacity={0.18} />)}{children}</svg>
    {head && <div style={{position: 'absolute', left: 100, top: 80, width: 1600, fontFamily: SERIF, fontWeight: 700, fontSize: 70, color: C.ice, opacity: ap(t, 0.05)}}>{head}</div>}
    {foot && <div style={{position: 'absolute', left: 100, bottom: 56, fontFamily: SANS, fontSize: 30, color: C.dim}}>{foot}</div>}
  </AbsoluteFill>);
};
const T: React.FC<any> = ({x, y, s = 40, c = '#fff', a = 'middle', o = 1, children}) => <text x={x} y={y} textAnchor={a} fill={c} opacity={o} fontSize={s} fontWeight={700} fontFamily="sans-serif">{children}</text>;
const Big: React.FC<any> = ({k, big, sub}) => { const t = useT(); return (<Frame><Earth x={960} y={1500 - t * 8} r={620} o={0.5} /><T x={960} y={340} s={44} c={C.blue} o={ap(t)}>{k}</T><g transform={`translate(960 640) scale(${0.85 + 0.15 * ap(t, 0.1, 0.8) + t * 0.01})`}><T x={0} y={0} s={big.length > 9 ? 150 : 250} o={ap(t, 0.1)}>{big}</T></g><T x={960} y={800} s={48} c={GOLD} o={ap(t, 0.5)}>{sub}</T></Frame>); };
const Rows: React.FC<any> = ({head, rows}) => { const t = useT(); return (<Frame head={head}>{rows.map(([q, a, d]: any, i: number) => { const on = ap(t, d); return <g key={q} opacity={on} transform={`translate(${-(1 - on) * 80} ${rows.length < 4 ? 400 + (i - (rows.length - 1) / 2) * 170 + 60 : 250 + i * 140})`}><rect x={100} width={1720} height={112} rx={18} fill="#10223f" stroke="rgba(143,188,255,.45)" strokeWidth={2} /><T x={140} y={72} a="start" s={44}>{q}</T><T x={1780} y={72} a="end" s={44} c={/^REAL/.test(a) ? GREEN : /^(HYPE|NOT)/.test(a) ? RED : GOLD} o={ap(t, d + 0.4)}>{a}</T></g>; })}</Frame>); };
const Bars: React.FC<any> = ({head, items, foot}) => { const t = useT(); return (<Frame head={head} foot={foot}>{items.map(([n, v, c, lab]: any, i: number) => { const w = v * 1250 * ap(t, 0.3 + i * 0.6, 1.6); return <g key={n} transform={`translate(100 ${330 + i * 250})`}><T x={0} y={0} a="start" s={46}>{n}</T><rect y={28} width={w} height={110} rx={14} fill={c} /><T x={w + 30} y={104} a="start" s={60} c={GOLD}>{lab}</T></g>; })}</Frame>); };
const Pill: React.FC<{text: string; bg: string; d: number}> = ({text, bg, d}) => { const t = useT(); return <div style={{padding: '18px 40px', borderRadius: 60, background: bg, fontFamily: SANS, fontWeight: 700, fontSize: 40, color: '#fff', opacity: ap(t, d), transform: `scale(${ap(t, d) * (1 + 0.04 * Math.sin(t * 6))})`}}>{text}</div>; };
const Nudge: React.FC = () => <div style={{position: 'absolute', right: 60, top: 190, display: 'flex', gap: 18}}><Pill text="FOLLOW" bg="#e53529" d={0} /><Pill text="SHARE" bg="#2b5aa8" d={0.3} /></div>;
const Qr: React.FC = () => { const t = useT(); return <div style={{position: 'absolute', right: 56, top: 180, width: 230, padding: 14, borderRadius: 18, background: '#fff', textAlign: 'center', opacity: ap(t, 0) - ap(t, 9.4)}}><Img src={staticFile('ep10/qr.png')} style={{width: 202, height: 202}} /><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 20, color: '#0a1630'}}>Lumina Care on WhatsApp</div></div>; };

const SatI: React.FC<any> = ({x, y, s = 1, c = '#dfe6f0', p = C.blue, o = 1, r = 0}) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`} opacity={o}><rect x={-22} y={-26} width={44} height={52} rx={5} fill={c} /><rect x={-104} y={-16} width={74} height={32} fill={p} stroke="#fff" strokeWidth={2} /><rect x={30} y={-16} width={74} height={32} fill={p} stroke="#fff" strokeWidth={2} /><circle cx={0} cy={34} r={9} fill={GOLD} /></g>;
const Earth: React.FC<any> = ({x, y, r, spin, o = 1}) => { const t = useT(); const f = spin ? Math.min(2 + t * 1.5, 11.999) : 4; const a = Math.floor(f), m = Math.min(1, (f - a) / 0.7); const im = (k: number, op: number) => <foreignObject x={x - r * 1.01} y={y - r * 1.01} width={r * 2.02} height={r * 2.02} opacity={op}><Img src={staticFile(`ep12/img/globe${String(k).padStart(2, '0')}.jpg`)} style={{width: '100%', height: '100%', display: 'block', clipPath: 'circle(49% at 50% 50%)'}} /></foreignObject>; return <g opacity={o}><circle cx={x} cy={y} r={r * 1.05} fill="rgba(79,182,255,.22)" /><circle cx={x} cy={y} r={r} fill="#0a1c3a" />{im(a, 1)}{spin && im(Math.min(12, a + 1), m)}</g>; };
// many satellites circling the Earth
const Fleet: React.FC<any> = ({head, n = 160, c = RED, n2 = 0, label, label2, foot = 'Illustration, one dot is not one satellite'}) => { const t = useT(); const dot = (i: number, col: string, k: number) => { const a = i * 2.399 + t * (0.25 + (i % 7) * 0.03) * k, R = 290 + (i % 9) * 24, tilt = (i % 12) * 0.1 - 0.55; const px = Math.cos(a) * R, py = Math.sin(a) * R * 0.42; const front = Math.sin(a) > 0 || R * R > 0 && Math.hypot(px * Math.cos(tilt) - py * Math.sin(tilt), px * Math.sin(tilt) + py * Math.cos(tilt)) > 265; return front ? <circle key={col + i} cx={960 + px * Math.cos(tilt) - py * Math.sin(tilt)} cy={590 + px * Math.sin(tilt) + py * Math.cos(tilt)} r={col === GREEN ? 10 : 7} fill={col} opacity={ap(t, (i / (n + n2)) * 1.6, 0.3)} /> : null; };
  return <Frame head={head} foot={foot}><Earth x={960} y={590} r={260} />{Array.from({length: n}).map((_, i) => dot(i, c, 1))}{Array.from({length: n2}).map((_, i) => dot(i * 3 + 1, GREEN, -1))}
  {label && <T x={260} y={860} s={96} c={c} o={ap(t, 0.5)}>{label[0]}</T>}{label && <T x={260} y={915} s={36} o={ap(t, 0.5)}>{label[1]}</T>}{label2 && <T x={1650} y={860} s={96} c={GREEN} o={ap(t, 0.9)}>{label2[0]}</T>}{label2 && <T x={1650} y={915} s={36} o={ap(t, 0.9)}>{label2[1]}</T>}</Frame>; };
// true-count dot grid: 510 against 52
const Grid: React.FC<any> = ({head}) => { const t = useT(); return <Frame head={head} foot="One dot is one satellite. China: DIA count, July 2026. India: planned.">{Array.from({length: 510}).map((_, i) => <circle key={i} cx={130 + (i % 34) * 32} cy={300 + Math.floor(i / 34) * 38} r={11} fill={RED} opacity={ap(t, i / 510 * 1.1, 0.2)} />)}{Array.from({length: 52}).map((_, i) => <circle key={'b' + i} cx={1430 + (i % 13) * 32} cy={300 + Math.floor(i / 13) * 38} r={11} fill={GREEN} opacity={ap(t, 1 + i / 52 * 0.5, 0.2)} />)}<T x={660} y={950} s={64} c={RED}>China 510+</T><T x={1620} y={560} s={64} c={GREEN} o={ap(t, 1)}>India 52</T></Frame>; };
const ground = (y = 860) => <path d={`M 0 ${y} Q 960 ${y - 60} 1920 ${y} L 1920 1080 L 0 1080 Z`} fill="#24452f" />;
const Truck = ({x, y, o = 1, s = 1}: any) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><rect x={-50} y={-44} width={64} height={36} fill="#8a8f63" /><rect x={18} y={-34} width={32} height={26} fill="#a7ab7c" /><circle cx={-30} cy={-4} r={10} fill="#111" /><circle cx={28} cy={-4} r={10} fill="#111" /></g>;
// camera eye or radar eye
const Eye: React.FC<any> = ({head, radar, cloud, night, both, sub}) => { const t = useT(); const one = (x: number, rad: boolean) => { const blocked = !rad && (cloud || night); const by = blocked ? 560 : 850; return <g key={x}>
  {!rad && <path d={`M ${x} 370 L ${x - 190 * (by - 370) / 480} ${by} L ${x + 190 * (by - 370) / 480} ${by} Z`} fill="rgba(255,230,150,.28)" opacity={ap(t, 0.2)} />}
  {rad && Array.from({length: 7}).map((_, i) => { const p = (t * 0.55 + i / 7) % 1; const down = i % 2 === 0; const y = down ? 370 + p * 480 : 850 - p * 480; const w = 40 + (y - 370) * 0.36; return <path key={i} d={`M ${x - w} ${y} Q ${x} ${y + (down ? 40 : -40)} ${x + w} ${y}`} fill="none" stroke={down ? WATER : GREEN} strokeWidth={8} opacity={0.85} />; })}
  <SatI x={x} y={330} s={1.3} /><Truck x={x - 60} y={852} s={1.3} /><Truck x={x + 90} y={854} s={1.3} />
  {both && <T x={x} y={990} s={50} c={rad ? WATER : GOLD} o={ap(t, rad ? 0.9 : 0.2)}>{rad ? 'RADAR' : 'CAMERA'}</T>}</g>; };
  return <Frame head={head} foot={both ? undefined : 'Simplified diagram'}>{night && <rect y={200} width={1920} height={700} fill="#000" opacity={0.45} />}{ground()}{both ? [one(560, false), one(1360, true)] : one(960, radar)}
  {cloud && Array.from({length: 9}).map((_, i) => <ellipse key={i} cx={260 + i * 175 + Math.sin(t * 0.5 + i) * 20} cy={600 + (i % 3) * 22} rx={150} ry={58} fill="#cfd9e8" opacity={0.75 * ap(t, 0.2)} />)}{sub && <T x={960} y={240} s={46} c={GOLD} o={ap(t, 0.5)}>{sub}</T>}</Frame>; };
// one satellite on a low orbit; optional whole chain
const Orbit: React.FC<any> = ({head, chain = 1, sub, speed = 0.9, spin}) => { const t = useT(); return <Frame head={head} foot="Simplified diagram, not to scale"><Earth x={960} y={610} r={250} spin={spin} /><ellipse cx={960} cy={610} rx={330} ry={330} fill="none" stroke="#fff" strokeDasharray="10 14" opacity={0.4} />{Array.from({length: chain}).map((_, i) => { const a = -1.57 + t * speed - i * 0.55; return <SatI key={i} x={960 + Math.cos(a) * 330} y={610 + Math.sin(a) * 330} s={0.75} r={a * 57.3 + 90} o={i ? ap(t, 0.4 + i * 0.25) : 1} />; })}{sub && <T x={1580} y={600} s={54} c={GOLD} o={ap(t, 0.5)}>{sub[0]}</T>}{sub && <T x={1580} y={665} s={36} o={ap(t, 0.7)}>{sub[1]}</T>}</Frame>; };
// ground strips seen on successive rounds
const Strips: React.FC<any> = ({head, k, target, sub}) => { const t = useT(); return <Frame head={head} foot="Simplified diagram"><rect x={160} y={260} width={1600} height={600} fill="#24452f" />{[0, 1, 2, 3, 4].map((i) => { const show = i < k ? ap(t, i * 1.0, 0.8) : 0; return <g key={i} opacity={show}><rect x={180 + i * 320} y={260} width={150} height={600} fill="rgba(255,230,150,.42)" /><SatI x={255 + i * 320} y={860 - 600 * ap(t, i * 1.0, 1.6)} s={0.8} /><T x={255 + i * 320} y={910} s={34} c={GOLD}>round {i + 1}</T></g>; })}{target && <g><Truck x={260} y={600} s={1.3} /><circle cx={255} cy={575} r={90 + 8 * Math.sin(t * 5)} fill="none" stroke={RED} strokeWidth={7} /></g>}{sub && <T x={960} y={985} s={50} c={GOLD} o={ap(t, 0.6)}>{sub}</T>}</Frame>; };
const Convoy: React.FC<any> = ({head, hide, decoy, due, sub}) => { const t = useT(); const x = 250 + t * 190; const cov = hide ? ap(t, 1.6, 1) : 0; return <Frame head={head} foot="Simplified diagram">{ground()}{due && <g><SatI x={-120 + t * 420} y={360} s={1.2} /><path d="M 100 420 L 1820 420" stroke="#fff" strokeDasharray="12 16" opacity={0.4} /></g>}{hide && <g><path d="M 1180 850 L 1300 640 L 1660 640 L 1790 850 Z" fill="#16311f" /><T x={1480} y={610} s={34} c={C.dim}>cover</T></g>}{[0, 1, 2, 3].map((i) => <Truck key={i} x={Math.min(x - i * 130, hide ? 1640 - i * 110 : 9999)} y={850} s={1.2} o={hide && x - i * 130 > 1200 ? 1 - 0.8 * cov : 1} />)}{decoy && [0, 1, 2].map((i) => <g key={i} opacity={ap(t, decoy + i * 0.3)}><g strokeDasharray="6 6"><Truck x={1250 + i * 170} y={852} s={1.2} o={0.55} /></g><T x={1240 + i * 170} y={760} s={28} c={RED}>decoy</T></g>)}{sub && <T x={960} y={980} s={48} c={GOLD} o={ap(t, 0.6)}>{sub}</T>}</Frame>; };
// few snapshots or a film strip of a moving truck
const Film: React.FC<any> = ({head, n}) => { const t = useT(); const w = n > 4 ? 190 : 420, g = n > 4 ? 18 : 120; const tot = n * w + (n - 1) * g; return <Frame head={head} foot="Simplified diagram">{Array.from({length: n}).map((_, i) => { const x = (1920 - tot) / 2 + i * (w + g); return <g key={i} opacity={ap(t, i * (n > 4 ? 0.2 : 0.7))}><rect x={x} y={420} width={w} height={300} rx={8} fill="#24452f" stroke="#fff" strokeWidth={6} /><Truck x={x + 50 + (w - 100) * (n > 1 ? i / (n - 1) : 0.5)} y={600 + (i % 2) * (n > 4 ? 6 : 60)} s={n > 4 ? 0.7 : 1.2} />{n <= 4 && <T x={x + w / 2} y={790} s={36} c={C.dim}>{['pass 1', 'pass 2', 'pass 3'][i]}</T>}</g>; })}{n <= 4 && [0, 1].map((i) => <T key={i} x={(1920 - tot) / 2 + (i + 1) * (w + g) - g / 2} y={590} s={90} c={RED} o={ap(t, 1 + i * 0.6)}>?</T>)}</Frame>; };
// thousands of tiles, one changes, then goes to a commander
const Tiles: React.FC<any> = ({head, found, send}) => { const t = useT(); return <Frame head={head} foot="Simplified diagram">{Array.from({length: 98}).map((_, i) => { const hot = found && i === 45; return <rect key={i} x={120 + (i % 14) * (send ? 74 : 122)} y={270 + Math.floor(i / 14) * 88} width={send ? 64 : 110} height={76} fill={hot && t > 0.6 ? RED : ['#24452f', '#2f5a3c', '#3a5a45', '#1d3a2f'][(i * 7) % 4]} opacity={ap(t, (i % 23) * 0.04, 0.3)} stroke={hot ? '#fff' : 'none'} strokeWidth={5} />; })}{!found && <rect x={120 + ((t * 420) % 1580)} y={260} width={16} height={620} fill={GOLD} opacity={0.8} />}{send && <g><path d={`M 1180 560 L ${1180 + 260 * ap(t, 1, 0.8)} 560`} stroke={GOLD} strokeWidth={14} /><g opacity={ap(t, 1.6)}><circle cx={1610} cy={490} r={62} fill="#d8b58c" /><path d="M 1540 470 Q 1610 380 1680 470 Z" fill="#4a5a34" /><path d="M 1490 720 Q 1610 520 1730 720 Z" fill="#4a5a34" /><T x={1610} y={800} s={44}>COMMANDER</T></g></g>}</Frame>; };
const Quote: React.FC<any> = ({who, role, text, d = 0.4, bg}) => { const t = useT(); return <Frame>{bg && <foreignObject width={1920} height={1280} y={-100} opacity={0.65}><Img src={staticFile(`ep12/img/${bg}.jpg`)} style={{width: 1920, height: 1280}} /></foreignObject>}<rect x={150} y={250} width={12} height={520} fill={GOLD} opacity={ap(t)} /><g opacity={ap(t, 0.05)}><T x={210} y={320} a="start" s={58}>{who}</T><T x={210} y={380} a="start" s={36} c={C.dim}>{role}</T></g>{text.map((l: string, i: number) => <T key={i} x={210} y={540 + i * 110} a="start" s={84} c={GOLD} o={ap(t, d + i * 0.4)}>{l}</T>)}</Frame>; };
const Relay: React.FC<any> = ({head, foot = 'A claim by an Indian general, not independently proven'}) => { const t = useT(); return <Frame head={head} foot={foot}><SatI x={960} y={330} s={1.4} />{[[430, 'CHINA', RED], [1490, 'PAKISTAN', GOLD]].map(([x, l, c]: any) => <g key={l}><rect x={x - 210} y={700} width={420} height={130} rx={18} fill="#10223f" stroke={c} strokeWidth={5} /><T x={x} y={785} s={54} c={c}>{l}</T></g>)}<path d="M 880 400 L 520 680" stroke={WATER} strokeWidth={8} strokeDasharray="20 16" strokeDashoffset={-t * 120} /><path d="M 650 765 L 1270 765" stroke={GOLD} strokeWidth={10} strokeDasharray="24 18" strokeDashoffset={-t * 160} opacity={ap(t, 0.8)} /><T x={960} y={730} s={44} o={ap(t, 0.9)}>“live inputs”</T></Frame>; };
const Phases: React.FC<any> = ({head, on}) => { const t = useT(); return <Frame head={head}><line x1={200} y1={620} x2={200 + 1520 * ap(t, 0.1, 2.5)} y2={620} stroke={C.blue} strokeWidth={10} />{[[360, 'PHASE 1', '2001'], [960, 'PHASE 2', '2013'], [1560, 'PHASE 3', '2024']].map(([x, l, y]: any, i) => { const hot = on.includes(i + 1); const o = hot ? ap(t, on.length > 1 ? 0.6 + i * 1.7 : 0.1) : 0.35; const r = i === 2 && hot ? 70 : 44; return <g key={l} opacity={o}><circle cx={x} cy={620} r={r} fill={i === 2 ? GREEN : C.blue} /><T x={x} y={500} s={i === 2 && hot ? 74 : 54}>{l}</T><T x={x} y={i === 2 && hot ? 770 : 740} s={50} c={GOLD}>{'approved ' + y}</T></g>; })}</Frame>; };
// 52 icons split between builders
const Build: React.FC<any> = ({head, isro, priv, sub}) => { const t = useT(); return <Frame head={head}>{Array.from({length: 52}).map((_, i) => { const mine = i < 21; const show = mine ? isro : priv; return <SatI key={i} x={150 + (i % 13) * 116} y={330 + Math.floor(i / 13) * 125} s={0.5} c={mine ? '#ffe0b0' : '#c9f7d8'} p={mine ? GOLD : GREEN} o={show ? ap(t, 0.1 + (mine ? i : i - 21) * 0.04, 0.3) : 0.15} />; })}{isro && <T x={560} y={910} s={64} c={GOLD}>ISRO: 21</T>}{priv && <T x={1360} y={910} s={64} c={GREEN} o={ap(t, 0.5)}>Private: 31</T>}{sub && <T x={960} y={990} s={42}>{sub}</T>}</Frame>; };
const Threat: React.FC<any> = ({head, kind, foot = 'Simplified diagram', sub}) => { const t = useT(); const hit = 1.7; return <Frame head={head} foot={foot}>{ground()}{kind === 'aim' && <g><SatI x={960} y={480} s={1.7} /><g stroke={RED} strokeWidth={8} fill="none"><circle cx={960} cy={480} r={230 - 40 * ap(t, 0, 0.8)} /><line x1={680} y1={480} x2={820} y2={480} /><line x1={1100} y1={480} x2={1240} y2={480} /><line x1={960} y1={220} x2={960} y2={340} /><line x1={960} y1={620} x2={960} y2={740} /></g></g>}
  {kind === 'missile' && <g>{t < hit ? <g><SatI x={1200} y={400} s={1.5} /><g transform={`translate(${620 + 580 * t / hit} ${840 - 440 * t / hit}) rotate(53)`}><rect x={-14} y={-60} width={28} height={110} fill="#fff" /><path d="M -14 -60 L 0 -95 L 14 -60 Z" fill={RED} /><path d={`M -10 50 L 0 ${100 + 20 * Math.sin(t * 40)} L 10 50 Z`} fill={GOLD} /></g></g> : Array.from({length: 26}).map((_, i) => { const a = i * 0.83, d = (t - hit) * (60 + (i % 5) * 45); return <rect key={i} x={1200 + Math.cos(a) * d} y={400 + Math.sin(a) * d} width={14 + (i % 4) * 6} height={10} fill={i % 3 ? '#dfe6f0' : GOLD} transform={`rotate(${i * 40 + t * 60} ${1200 + Math.cos(a) * d} ${400 + Math.sin(a) * d})`} />; })}</g>}
  {kind === 'nomiss' && <g><g transform="translate(960 600)"><rect x={-30} y={-150} width={60} height={270} fill="#fff" /><path d="M -30 -150 L 0 -230 L 30 -150 Z" fill={RED} /></g><g stroke={RED} strokeWidth={30} opacity={ap(t, 0.5)}><line x1={760} y1={380} x2={1160} y2={780} /></g></g>}
  {kind === 'jam' && <g><SatI x={560} y={380} s={1.4} /><SatI x={1360} y={380} s={1.4} />{Array.from({length: 5}).map((_, i) => { const p = (t * 0.6 + i / 5) % 1; return <path key={i} d={`M ${560 - 60 - p * 90} ${830 - p * 380} q ${60 + p * 90} -50 ${120 + p * 180} 0`} fill="none" stroke={RED} strokeWidth={9} opacity={1 - p * 0.5} />; })}<g opacity={ap(t, 1.6)}><path d="M 1340 830 L 1360 430 L 1380 830 Z" fill="#fff6c0" opacity={0.6 + 0.3 * Math.sin(t * 20)} /><circle cx={1360} cy={420} r={50 + 10 * Math.sin(t * 20)} fill="#fff6c0" opacity={0.8} /></g><T x={560} y={960} s={54} c={RED}>JAMMED</T><T x={1360} y={960} s={54} c={GOLD} o={ap(t, 1.6)}>DAZZLED</T></g>}
  {sub && <T x={960} y={960} s={48} c={GOLD} o={ap(t, 0.5)}>{sub}</T>}</Frame>; };
const Swarm: React.FC<any> = ({head, lose, china}) => { const t = useT(); return <Frame head={head} foot="Simplified diagram">{ground()}{Array.from({length: china ? 16 : 7}).map((_, i) => { const n = china ? 16 : 7; const x = 200 + i * (1520 / (n - 1)), y = 380 + Math.sin(i * 0.9 + t) * 24; const dead = lose && i === 3; const o = dead ? 1 - ap(t, 0.6, 0.5) : ap(t, i * 0.08); return <g key={i}><path d={`M ${x} ${y + 40} L ${x - (china ? 70 : 150)} 845 L ${x + (china ? 70 : 150)} 845 Z`} fill={china ? 'rgba(255,106,88,.16)' : 'rgba(143,188,255,.2)'} opacity={o} /><SatI x={x} y={y + (dead ? ap(t, 0.6, 1.5) * 160 : 0)} s={china ? 0.55 : 0.95} p={china ? RED : C.blue} o={dead ? 0.25 + 0.75 * o : o} r={dead ? 60 * ap(t, 0.6, 1.5) : 0} />{dead && <T x={x} y={y - 60} s={60} c={RED} o={ap(t, 0.6)}>✕</T>}</g>; })}</Frame>; };
// time line with passes; more satellites, shorter gaps
const Gaps: React.FC<any> = ({head, a, b, foot = 'Illustration, not measured figures'}) => { const t = useT(); const row = (y: number, n: number, c: string, l: string, d: number) => <g opacity={ap(t, d)}><T x={140} y={y - 80} a="start" s={44} c={c}>{l}</T><line x1={140} y1={y} x2={1780} y2={y} stroke="#fff" opacity={0.35} strokeWidth={6} />{Array.from({length: n}).map((_, i) => <rect key={i} x={140 + (i + 0.5) * (1640 / n) - 12} y={y - 44} width={24} height={88} rx={6} fill={c} opacity={ap(t, d + i * 0.8 / n, 0.3)} />)}</g>; return <Frame head={head} foot={foot}>{row(480, a[0], a[1], a[2], 0)}{b && row(760, b[0], b[1], b[2], 0.8)}</Frame>; };
const Clock: React.FC<any> = ({head, year, sub}) => { const t = useT(); return <Frame head={head}><circle cx={600} cy={600} r={250} fill="#10223f" stroke={GOLD} strokeWidth={14} />{Array.from({length: 12}).map((_, i) => <line key={i} x1={600 + Math.sin(i * .5236) * 205} y1={600 - Math.cos(i * .5236) * 205} x2={600 + Math.sin(i * .5236) * 230} y2={600 - Math.cos(i * .5236) * 230} stroke="#fff" strokeWidth={8} />)}<line x1={600} y1={600} x2={600 + Math.sin(t * 1.6) * 190} y2={600 - Math.cos(t * 1.6) * 190} stroke={RED} strokeWidth={12} /><line x1={600} y1={600} x2={600 + Math.sin(t * .14 + 1) * 130} y2={600 - Math.cos(t * .14 + 1) * 130} stroke="#fff" strokeWidth={16} /><T x={1330} y={640} s={210} c={GOLD} o={ap(t, 0.2)}>{year}</T>{sub && <T x={1330} y={740} s={46} o={ap(t, 0.8)}>{sub}</T>}</Frame>; };

// upright photo shown whole on the right, with the sentence on the left
const Tall: React.FC<any> = ({img, credit, len, k, title, note}) => { const t = useT(); return <AbsoluteFill style={{background: BG, overflow: 'hidden'}}><Img src={staticFile(`ep12/img/${img}.jpg`)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(40px) brightness(.35)', transform: 'scale(1.2)'}} /><Img src={staticFile(`ep12/img/${img}.jpg`)} style={{position: 'absolute', left: 980, top: 60, height: 960, width: 680, objectFit: 'cover', borderRadius: 18, border: '4px solid rgba(255,255,255,.85)', transform: `scale(${1 + 0.04 * t / len})`}} /><div style={{position: 'absolute', left: 100, top: 360, width: 800, opacity: ap(t, 0.05)}}><div style={{display: 'inline-block', background: C.red, color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 4, padding: '7px 18px'}}>{k}</div><div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 84, lineHeight: 1.1, color: C.ice, marginTop: 18}}>{title}</div><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.amber, marginTop: 20}}>{note}</div></div><div style={{position: 'absolute', left: 100, bottom: 40, fontFamily: SANS, fontSize: 20, color: '#e8efff'}}>{credit}</div></AbsoluteFill>; };
const Duo: React.FC<any> = ({a, b, credit, title, len}) => { const t = useT(); return <AbsoluteFill style={{background: '#050b1a', overflow: 'hidden'}}>{[a, b].map(([img, l]: any, i: number) => <div key={img} style={{position: 'absolute', left: i * 965, top: 0, width: 955, height: 1080, overflow: 'hidden', opacity: ap(t, i * 1.2)}}><Img src={staticFile(`ep12/img/${img}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.05 + 0.08 * t / len})`}} /><div style={{position: 'absolute', left: i ? 60 : 100, bottom: 200, background: C.red, color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 40, padding: '10px 24px'}}>{l}</div></div>)}<AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(4,9,22,.85) 0%, rgba(4,9,22,0) 30%)'}} /><Cap title={title} /><div style={{position: 'absolute', right: 30, bottom: 20, fontFamily: SANS, fontSize: 20, color: '#e8efff'}}>{credit}</div></AbsoluteFill>; };
const End: React.FC = () => { const t = useT(); return <Frame><T x={960} y={400} s={64} o={ap(t)}>Should private companies build</T><T x={960} y={490} s={64} o={ap(t)}>India’s eyes in space?</T><T x={960} y={580} s={46} c={GOLD} o={ap(t, 0.4)}>Tell us in the comments</T><g opacity={ap(t, 0.8)}><rect x={520} y={690} width={560} height={110} rx={55} fill="#e53529" /><T x={800} y={760}>FOLLOW Orbis Report</T><rect x={1120} y={690} width={280} height={110} rx={55} fill="#2b5aa8" /><T x={1260} y={760}>SHARE</T></g></Frame>; };

const N = 'NASA', NI = 'NASA/JPL-Caltech and ISRO';
const P = (img: string, credit: string, title: string, k?: string, note?: string, x?: any) => [Photo, {img, credit, title, k, note, ...x}];
// one scene per sentence; order matches build/timing.py
const SC: any[] = [
  [Fleet, {head: '500+ Chinese satellites watch the Earth', n: 170, label: ['500+', 'CHINA']}],
  P('boats', N + ' · India’s west coast, from the Space Station', 'Some pass over India every day', 'INDIA, FROM ORBIT', undefined, {bright: 1.15}),
  [Build, {head: 'India’s answer: 52 military satellites', isro: true, priv: true, sub: 'planned'}],
  [Grid, {head: '500 against 52'}],
  [Big, {k: 'GAME OVER?', big: 'NOT SO SIMPLE', sub: ''}],
  [Rows, {head: 'The most important number?', rows: [['More than 500', 'NOT THIS', 1.2], ['52', 'NOT THIS', 1.8], ['A third number', '?', 2.5]]}],
  [Tall, {img: 'longmarch2d', k: 'CHINA: 500+', title: 'Start with the big one', note: 'Photo: a Chinese Long March 2D rocket, 2012', credit: 'Cristóbal Alvarado Minic · CC BY 2.0, Wikimedia Commons'}],
  [Rows, {head: '2026 report', rows: [['US Defense Intelligence Agency', 'CHALLENGES TO SPACE SECURITY', 0.6]]}],
  [Fleet, {head: 'Watching, tracking, scouting', n: 200, label: ['510+', 'in orbit by July 2026'], foot: 'Source: US Defense Intelligence Agency, 2026. Illustration.'}],
  [Bars, {head: 'China’s surveillance satellites', items: [['2018', 0.33, C.blue, 'about a third'], ['July 2026', 1, RED, '510+']], foot: 'Source: US Defense Intelligence Agency 2026 report, via Breaking Defense'}],
  [Fleet, {head: 'The count includes commercial ones', n: 130, n2: 45, label: ['MILITARY', 'and government'], label2: ['PRIVATE', 'commercial firms'], foot: 'Illustration. The report gives no exact split here.'}],
  [Big, {k: 'AT THE TOP', big: 'NOT ALONE', sub: 'China has company'}],
  [Rows, {head: 'A separate count', rows: [['American Enterprise Institute', 'THINK TANK', 0.5]]}],
  [Bars, {head: 'Surveillance and weather satellites', items: [['United States', 1, C.blue, '643'], ['China', 0.841, RED, '541']], foot: 'Source: Todd Harrison, AEI, 2026'}],
  P('chennai', N + ' · Chennai from the Space Station', 'Why should an ordinary Indian care?', 'CHENNAI, FROM ORBIT', undefined, {bright: 1.2}),
  [Eye, {head: 'Is a surprise still possible?', sub: 'These eyes decide'}],
  'WARN',
  [Tiles, {head: 'A warning, if somebody sees it in time', found: true}],
  [Clip, {clip: 's18', title: 'What can a spy satellite really do?', note: 'Shown: NISAR, a civilian India–US satellite', credit: 'NASA/JPL-Caltech animation of NISAR'}],
  [Eye, {head: 'Two kinds of eyes', both: true}],
  P('cartosat', 'ISRO · GODL-India, Wikimedia Commons', 'The first is a camera', 'CARTOSAT-2F, ISRO', undefined, {pos: '50% 30%'}),
  [Eye, {head: 'Clouds and darkness can blind it', cloud: true, night: true}],
  [Clip, {clip: 's22', title: 'Radar sends a signal and reads the echo', k: 'THE SECOND IS RADAR', credit: 'NASA/JPL-Caltech animation of NISAR'}],
  P('suez_ships', 'European Union, Copernicus Sentinel-1 imagery', 'It sees at night and through cloud', 'REAL RADAR IMAGE', 'The dots are ships waiting near Suez, 2021', {pos: '50% 40%'}),
  P('cyclone', N + ' · storm over the Bay of Bengal', 'In the monsoon, that matters', 'BAY OF BENGAL'),
  [Clip, {clip: 's25', title: 'It cannot stare at one place', credit: 'NASA/JPL-Caltech animation of NISAR'}],
  [Clip, {clip: 's26', title: 'It races past in minutes, and is gone', k: 'LOW ORBIT', credit: 'NASA/JPL-Caltech animation of NISAR'}],
  [Orbit, {head: 'Many satellites, one behind the other', chain: 9, speed: 0.6}],
  [Swarm, {head: 'That is why numbers matter'}],
  [Clip, {clip: 's29', title: 'Picture a simple case', k: 'ONE SATELLITE', credit: 'NASA/JPL-Caltech animation of NISAR'}],
  [Orbit, {head: 'One trip around the Earth', speed: 1.1, sub: ['1.5 to 2 hours', 'low orbit']}],
  [Orbit, {head: 'Meanwhile the Earth turns underneath', speed: 0.7, spin: true}],
  [Strips, {head: 'Next round, a different strip of ground', k: 3}],
  [Strips, {head: 'Hours or days before the same view', k: 5, target: true}],
  [Convoy, {head: 'A convoy needs far less time to hide', hide: true}],
  [Film, {head: 'Few satellites: snapshots', n: 3}],
  [Film, {head: 'Many satellites: almost a film', n: 8}],
  [Big, {k: 'PICTURES ALONE', big: 'NOT ENOUGH', sub: ''}],
  [Clip, {clip: 's38', title: 'Someone must study thousands of images', note: 'Example: radar data mapping a change in the ground', credit: 'NASA/JPL-Caltech animation of NISAR'}],
  [Tiles, {head: 'Spot the change, tell the commander', found: true, send: true}],
  [Rows, {head: 'A sharp photo, one day late', rows: [['It is history', 'TOO LATE', 1], ['It is intelligence', 'NOT ANY MORE', 2.4]]}],
  [Big, {k: 'OPERATION SINDOOR', big: 'MAY 2025', sub: ''}],
  [Quote, {who: 'Lt Gen Rahul Singh', role: 'Deputy Chief of Army Staff, July 2025', text: ['His claim about China:']}],
  [Relay, {head: 'Pakistan was getting live inputs, he said'}],
  [Quote, {who: 'Gen Anil Chauhan', role: 'Chief of Defence Staff at the time, July 2025', text: ['More careful']}],
  [Quote, {who: 'Gen Anil Chauhan', role: 'On the level of state support', text: ['“very difficult', 'to define”']}],
  [Rows, {head: 'Where could the pictures come from?', rows: [['Chinese state support', 'HARD TO DEFINE', 0], ['Commercial imagery firms', 'ALSO POSSIBLE', 0.8]]}],
  [Quote, {who: 'China', role: 'on the Indian claim · photo: Beijing at night, NASA', text: ['Played it down'], bg: 'beijing'}],
  [Rows, {head: 'How to read this claim', rows: [['Serious', 'YES', 0.4], ['Fully settled', 'NOT YET', 1.6]]}],
  [Big, {k: 'EITHER WAY', big: 'ONE LESSON', sub: ''}],
  [Swarm, {head: 'Whoever sees first, moves first'}],
  [Clip, {clip: 's51', title: 'India is not starting from zero', k: 'INDIA', credit: 'NASA/JPL-Caltech footage, India'}],
  [Phases, {head: 'India’s surveillance programme', on: [1, 2]}],
  [Tall, {img: 'risat_fairing', k: 'ALREADY LAUNCHED', title: 'Cartosat cameras, RISAT radar', note: 'Photo: RISAT-1A, also called EOS-04, before launch in 2022', credit: 'ISRO · GODL-India, Wikimedia Commons'}],
  [Phases, {head: 'Phase three is the big jump', on: [3]}],
  [Build, {head: 'This is where the 52 come in', isro: true, priv: true}],
  [Big, {k: 'SPACE BASED SURVEILLANCE', big: 'PHASE 3', sub: 'also called SBS-3'}],
  [Big, {k: 'CABINET COMMITTEE ON SECURITY', big: 'OCT 2024', sub: 'cleared'}],
  [Big, {k: 'BUDGET', big: '₹27,000 CR', sub: '₹26,968 crore'}],
  [Build, {head: 'ISRO is to build 21', isro: true}],
  [Build, {head: 'Private Indian companies: 31', priv: true}],
  [Big, {k: 'THE NEW NUMBER', big: '31', sub: 'private satellites for the military'}],
  [Clip, {clip: 's62', title: 'India’s military eyes, from private factories', note: 'Shown: a civilian satellite being built, for illustration', credit: 'NASA/JPL-Caltech footage'}],
  [Eye, {head: 'They will carry both', both: true}],
  [Clock, {head: 'Original target', year: '2029', sub: 'end of the year'}],
  [Clip, {clip: 's65', title: 'Who are the private builders?', note: 'Shown: satellite work at NASA, for illustration', credit: 'NASA/JPL-Caltech footage'}],
  [Rows, {head: 'Names in media reports', rows: [['Ananth Technologies', '15', 1], ['Centum Electronics', '8', 3], ['Alpha Design Technologies', '8', 4.2]]}],
  [Clock, {head: 'After Sindoor, the schedule was squeezed', year: 'FASTER', sub: 'according to reports'}],
  [Clip, {clip: 's68', title: 'First satellite was expected: April 2026', k: 'ACCORDING TO REPORTS', note: 'Shown: launch pad at Sriharikota', credit: 'NASA/JPL-Caltech animation of NISAR'}],
  [Rows, {head: 'Was it delivered?', rows: [['Public confirmation', 'NOT FOUND', 0.8]]}],
  [Big, {k: 'WHEN YOU HEAR A CONFIDENT DATE', big: 'REMEMBER', sub: 'we found no public confirmation'}],
  [Quote, {who: 'Gen Raja Subramani', role: 'Chief of Defence Staff, November 2026', text: ['Pakistan is gaining', 'Chinese space capabilities'], d: 2}],
  [Clip, {clip: 's72', title: 'India’s programme has begun', k: 'SRIHARIKOTA', credit: 'Aerial footage: ISRO, via NASA/JPL-Caltech'}],
  [Big, {k: 'THE', big: 'HARD PART', sub: 'this is uncomfortable'}],
  [Tall, {img: 'pslv_stage', k: 'ON THE GROUND', title: 'Useless until it reaches orbit', note: 'Photo: a PSLV stage before a 2018 launch', credit: 'ISRO · GODL-India, Wikimedia Commons'}],
  P('pslv', 'ISRO · GODL-India, Wikimedia Commons', 'PSLV failed: May 2025', 'INDIA’S WORKHORSE ROCKET', 'Photo: an earlier, successful PSLV launch'),
  [Rows, {head: 'PSLV, two failures in a row', rows: [['May 2025', 'FAILED', 0], ['January 2026', 'FAILED', 0.4]]}],
  [Eye, {head: 'Lost: EOS-09, which could see through cloud', radar: true, cloud: true}],
  [Rows, {head: 'The number to watch', rows: [['500', 'NOT THIS', 0.8], ['52', 'NOT THIS', 1.8]]}],
  [Clip, {clip: 's79', title: 'How many can India launch every year?', k: 'THE REAL NUMBER', credit: 'NASA/JPL-Caltech animation of NISAR'}],
  [Big, {k: 'AND', big: 'ONE MORE PROBLEM', sub: ''}],
  [Threat, {head: 'Satellites can be targets', kind: 'aim'}],
  [Threat, {head: '2007: China hit its own weather satellite', kind: 'missile'}],
  [Tall, {img: 'shakti', k: 'MISSION SHAKTI', title: 'India showed it could do the same', note: '27 March 2019', credit: 'DRDO · GODL-India, Wikimedia Commons'}],
  [Threat, {head: 'But a space war needs no missile', kind: 'nomiss'}],
  [Threat, {head: 'Signals jammed, cameras dazzled', kind: 'jam'}],
  [Convoy, {head: 'An army can learn when it is overhead', due: true}],
  [Convoy, {head: 'Move when the sky is empty, or use decoys', decoy: 1.6}],
  [Clip, {clip: 's88', title: 'A large group of small satellites helps', k: 'REAL FOOTAGE', note: 'A small satellite released into orbit', credit: 'NASA'}],
  [Swarm, {head: 'Knock out one, the others keep watching', lose: true}],
  [Big, {k: 'DOES INDIA NEED', big: '500?', sub: ''}],
  [Big, {k: '', big: 'PROBABLY NOT', sub: ''}],
  [Orbit, {head: 'India is not watching the whole planet', chain: 0, spin: true}],
  [Duo, {a: ['himalaya', 'BORDERS'], b: ['shipwake', 'SEAS'], title: 'Its first job: borders and seas', credit: N + ' · Himalayas; ship wake in the Bay of Bengal'}],
  [Gaps, {head: 'What India needs: short gaps', a: [4, C.blue, 'Few passes'], b: [14, GREEN, 'Many passes']}],
  'HIDE',
  [Gaps, {head: '52 can shrink those gaps a lot', a: [5, C.blue, 'Today'], b: [13, GREEN, 'With 52 more']}],
  [Gaps, {head: 'Smaller, but not gone', a: [13, GREEN, 'With 52 more']}],
  [Swarm, {head: 'China will still look more often', china: true}],
  [Big, {k: 'SO IS THE GAME OVER?', big: 'NO', sub: ''}],
  [Clip, {clip: 's100', title: 'The clock runs to 2029. Every launch counts.', credit: 'NASA/JPL-Caltech animation of NISAR'}],
  [Grid, {head: 'Numbers are not the whole story'}],
  [End, {}],
];
const Icons: React.FC<any> = ({head, items}) => { const t = useT(); return <Frame head={head}>{items.map(([k, l, d]: any, i: number) => <g key={l} opacity={ap(t, d)} transform={`translate(${360 + i * 600} 560)`}><rect x={-260} y={-230} width={520} height={470} rx={24} fill="#10223f" stroke={C.blue} strokeWidth={4} />{k === 'road' && <g><path d="M -240 160 L -60 -120 L 60 10 L 130 -80 L 240 160 Z" fill="#3b5273" /><path d="M -60 160 Q 40 80 -10 20 T 40 -60" stroke={GOLD} strokeWidth={18} fill="none" strokeDasharray={400} strokeDashoffset={400 - 400 * ap(t, d + 0.2, 1)} /></g>}{k === 'tents' && [0, 1, 2, 3, 4].map((j) => <path key={j} opacity={ap(t, d + j * 0.2)} d={`M ${-200 + j * 80} ${100 + (j % 2) * 40} l 45 -90 l 45 90 z`} fill="#8a8f63" />)}{k === 'ship' && <g transform={`translate(${-60 + 40 * ap(t, d, 2)} 0)`}><path d="M -160 60 L 170 60 L 130 120 L -130 120 Z" fill="#8a97ad" /><rect x={-60} y={0} width={110} height={60} fill="#aeb9cc" /><rect x={-15} y={-70} width={14} height={70} fill="#aeb9cc" /><path d="M -190 130 q 40 -20 80 0 t 80 0 t 80 0 t 80 0 t 80 0" stroke={WATER} strokeWidth={10} fill="none" /></g>}{k === 'column' && [0, 1, 2].map((j) => <Truck key={j} x={-160 + j * 120 + 8 * t} y={60 + j * 20} s={1.2} />)}{k === 'strip' && <g><rect x={-200} y={-20} width={400} height={80} fill="#555f73" /><line x1={-180} y1={20} x2={180} y2={20} stroke="#fff" strokeWidth={8} strokeDasharray="36 24" /></g>}<T x={0} y={215} s={42} c={GOLD}>{l}</T></g>)}</Frame>; };
const I = SC.map((s) => s === 'WARN' ? [Icons, {head: 'Signs that something is coming', items: [['road', 'new road', 0], ['tents', 'more tents', 1.5], ['ship', 'a ship leaves', 2.8]]}] : s === 'HIDE' ? [Icons, {head: 'So these cannot hide for long', items: [['column', 'moving column', 0.6], ['strip', 'new airstrip', 1.9], ['ship', 'warship', 2.9]]}] : s);

const AT = timing.starts as number[];
const from = (i: number) => (i < AT.length ? Math.round(AT[i] * F) : EP12);
if (I.length !== AT.length) throw new Error(`scenes ${I.length} vs timing ${AT.length}`);
export const Ep12: React.FC = () => (<AbsoluteFill style={{background: '#050b1a'}}>
  <FontLoader />
  {I.map(([Comp, p]: any, i: number) => { const d = from(i + 1) - from(i); return <Sequence key={i} from={from(i)} durationInFrames={d}><Comp {...p} len={d / F} i={i} /></Sequence>; })}
  {[49, 90].map((s) => <Sequence key={s} from={from(s)} durationInFrames={4 * F}><Nudge /></Sequence>)}
  {[58].map((s) => <Sequence key={s} from={from(s)} durationInFrames={9 * F}><Qr /></Sequence>)}
  <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 50, top: 44, width: 110, height: 110, opacity: 0.95}} />
</AbsoluteFill>);
export const Ep12Thumb: React.FC = () => (<AbsoluteFill style={{background: '#050b1a'}}>
  <FontLoader />
  <Img src={staticFile('ep12/img/nisarorbit.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.35) translateX(150px)', filter: 'contrast(1.2) saturate(1.2)'}} />
  <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,11,26,.95) 0%, rgba(5,11,26,.6) 45%, transparent 72%)'}} />
  <div style={{position: 'absolute', left: 52, top: 70, fontFamily: SANS, fontWeight: 700, lineHeight: 1.0, color: '#fff', textShadow: '0 6px 30px #000'}}><div style={{fontSize: 62}}>CHINA’S SPY SATELLITES</div><div style={{fontSize: 210, color: '#ff6a58'}}>500</div><div style={{fontSize: 62, marginTop: 8}}>INDIA’S PLAN</div><div style={{fontSize: 210, color: '#6ff0a0'}}>52</div></div>
  <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 36, top: 32, width: 110, height: 110}} />
</AbsoluteFill>);
