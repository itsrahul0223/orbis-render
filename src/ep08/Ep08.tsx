import React from 'react';
import {AbsoluteFill, Sequence, OffthreadVideo, Img, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {FontLoader, C, SERIF, SANS} from '../lib';
import beats from './beats.json';

const F = 30;
export const EP8 = Math.ceil((beats[beats.length - 1] as any).e * F);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const useT = () => useCurrentFrame() / F;
const ap = (t: number, d = 0, len = 0.6) => interpolate(t, [d, d + len], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
const rise = (t: number, d = 0): React.CSSProperties => ({opacity: ap(t, d), transform: `translateY(${(1 - ap(t, d)) * 36}px)`});

const BGV = ['c3_radar', 'c5_control_room', 'c4_layers', 'c10_night_network', 'd1_hands', 'd8_runway', 'c1_launch', 'd2_lids', 'd4_dock', 'd7_tent', 'c8_factory'];
const Bg: React.FC<{red?: boolean; v?: number}> = ({red, v = 0}) => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at ${30 + t * 3}% 25%, ${red ? '#3a1220' : '#15305c'}, #050b1a 68%)`}}>
      <AbsoluteFill style={{opacity: 0.62, transform: `scale(${1.14 + t * 0.006})`, transformOrigin: '20% 20%'}}><OffthreadVideo src={staticFile(`ep08/clips/${BGV[v % BGV.length]}.mp4`)} playbackRate={0.5} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(.8) blur(1px)'}} /></AbsoluteFill>
      <AbsoluteFill style={{background: red ? 'linear-gradient(90deg, rgba(40,8,20,.85), rgba(40,8,20,.45))' : 'linear-gradient(90deg, rgba(5,11,26,.84), rgba(5,11,26,.22))'}} />
      <div style={{position: 'absolute', top: -200, height: 1500, width: 260, left: ((t * 700) % 2900) - 500, transform: 'rotate(18deg)', background: 'linear-gradient(90deg, transparent, rgba(143,188,255,.10), transparent)'}} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {Array.from({length: 22}).map((_, i) => <line key={'v' + i} x1={i * 100 - (t * 14) % 100} y1={0} x2={i * 100 - (t * 14) % 100} y2={1080} stroke="rgba(143,188,255,.08)" />)}
        {Array.from({length: 12}).map((_, i) => <line key={'h' + i} x1={0} y1={i * 100} x2={1920} y2={i * 100} stroke="rgba(143,188,255,.08)" />)}
        {[0, 1, 2].map((i) => <circle key={i} cx={1600} cy={260} r={((t * 70 + i * 160) % 480) + 10} fill="none" stroke="rgba(143,188,255,.13)" strokeWidth={2} />)}
      </svg>
    </AbsoluteFill>
  );
};
const Head: React.FC<{k?: string; title?: string; red?: boolean; y?: number; size?: number; x?: number; w?: number}> = ({k, title, red, y = 110, size = 84, x = 130, w = 1500}) => {
  const t = useT();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w}}>
      {k && <div style={{fontFamily: SANS, fontWeight: 700, letterSpacing: 6, fontSize: 30, color: red ? C.red : C.blue, ...rise(t, 0.05)}}>{k}</div>}
      {title && <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: size, lineHeight: 1.08, color: C.ice, marginTop: 12, ...rise(t, 0.2)}}>{title}</div>}
      <div style={{height: 5, width: 260 * ap(t, 0.5, 0.8), background: C.red, marginTop: 22}} />
    </div>
  );
};
const Card: React.FC<{x: number; y: number; w: number; h: number; on?: number; hot?: boolean; children?: React.ReactNode}> = ({x, y, w, h, on = 1, hot, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: on, transform: `translateY(${(1 - on) * 30}px)`, borderRadius: 22, border: `2px solid ${hot ? C.red : 'rgba(143,188,255,.35)'}`, background: hot ? 'rgba(255,74,58,.14)' : 'rgba(20,40,80,.55)', boxShadow: '0 20px 60px rgba(0,0,0,.45)', display: 'flex', alignItems: 'center', padding: '0 40px', boxSizing: 'border-box', fontFamily: SANS, fontWeight: 600, fontSize: 56, color: C.ice}}>{children}</div>
);

const Clip: React.FC<any> = ({src, k, title, sub, start = 0, len}) => {
  const t = useT();
  const rate = Math.min(1, (7.9 - start) / len);
  const shots = Math.max(1, Math.round(len / 2.8));
  const shot = Math.min(shots - 1, Math.floor((t / len) * shots));
  const [z, o] = ([[1.1, '50% 45%'], [1.38, '30% 40%'], [1.22, '72% 55%']] as const)[shot % 3];
  return (
    <AbsoluteFill style={{background: '#050b1a'}}>
      <AbsoluteFill style={{transform: `scale(${z + 0.07 * (t / len)})`, transformOrigin: o}}>
        <OffthreadVideo src={staticFile(`ep08/clips/${src}.mp4`)} startFrom={Math.round(start * F)} playbackRate={rate} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.07) saturate(.95)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(5,11,26,.88) 0%, rgba(5,11,26,0) 45%)'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,8,.55))'}} />
      <div style={{position: 'absolute', left: 120, bottom: 110, width: 1500}}>
        {k && <div style={{display: 'inline-block', background: C.red, color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 4, padding: '8px 20px', ...rise(t, 0.2)}}>{k}</div>}
        {title && <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 82, color: C.ice, textShadow: '0 4px 24px #000', marginTop: 12, ...rise(t, 0.4)}}>{title}</div>}
        {sub && <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: C.amber, textShadow: '0 2px 12px #000', marginTop: 8, ...rise(t, Math.min(2.2, len / 2))}}>{sub}</div>}
      </div>
    </AbsoluteFill>
  );
};
const Stat: React.FC<any> = ({v, k, big, sub, red}) => {
  const t = useT();
  return (<AbsoluteFill><Bg red={red} v={v} /><Head k={k} /><div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 340, color: red ? C.red : C.ice, transform: `scale(${0.85 + 0.15 * ap(t, 0.1, 1) + t * 0.008})`, opacity: ap(t, 0.1)}}>{big}</div><div style={{position: 'absolute', top: 720, width: '100%', textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 52, color: C.amber, ...rise(t, 1.2)}}>{sub}</div></AbsoluteFill>);
};
// stroke icons, drawn on with dashoffset
const IC: Record<string, string[]> = {
  missile: ['M50 8 C62 22 62 40 60 62 L40 62 C38 40 38 22 50 8 Z', 'M40 50 L26 76 L40 68 M60 50 L74 76 L60 68', 'M44 72 L44 88 M56 72 L56 92 M50 70 L50 80'],
  radar: ['M20 20 C20 62 48 82 82 72 Z', 'M50 52 L70 30', 'M36 72 L28 92 L64 92 L54 77', 'M70 16 C80 20 86 28 88 38 M74 26 C78 28 80 32 82 36'],
  truck: ['M8 62 H92 V76 H8 Z', 'M66 62 V42 H82 L92 62', 'M14 62 L44 22 L56 30 L30 62', 'M22 84 a8 8 0 1 0 .1 0 M50 84 a8 8 0 1 0 .1 0 M76 84 a8 8 0 1 0 .1 0'],
  screen: ['M10 18 H90 V68 H10 Z', 'M36 86 H64 M50 68 V86', 'M20 54 L34 40 L46 50 L62 30 L80 44'],
  code: ['M32 28 L10 50 L32 72', 'M68 28 L90 50 L68 72', 'M58 18 L42 82'],
  people: ['M36 34 a12 12 0 1 0 .1 0', 'M14 82 C14 56 58 56 58 82', 'M68 38 a10 10 0 1 0 .1 0', 'M62 62 C78 56 90 66 90 82'],
  clock: ['M50 12 a38 38 0 1 0 .1 0', 'M50 26 V50 L68 60'],
  gear: ['M50 34 a16 16 0 1 0 .1 0', 'M50 10 V24 M50 76 V90 M10 50 H24 M76 50 H90 M22 22 L32 32 M68 68 L78 78 M78 22 L68 32 M32 68 L22 78'],
  doc: ['M24 8 H62 L78 24 V92 H24 Z', 'M62 8 V24 H78', 'M36 44 H66 M36 58 H66 M36 72 H54'],
  target: ['M50 10 a40 40 0 1 0 .1 0', 'M50 28 a22 22 0 1 0 .1 0', 'M50 46 a4 4 0 1 0 .1 0', 'M50 2 V20 M50 80 V98 M2 50 H20 M80 50 H98'],
  check: ['M50 8 L86 22 V50 C86 72 68 86 50 94 C32 86 14 72 14 50 V22 Z', 'M32 50 L46 64 L70 38'],
  wave: ['M8 50 C20 14 30 14 40 50 S60 86 70 50 S86 24 92 40', 'M10 82 L90 14'],
  many: ['M26 20 L38 44 H14 Z', 'M62 36 L74 60 H50 Z', 'M36 60 L48 84 H24 Z', 'M82 12 L92 32 H72 Z'],
};
const ICONMAP: Record<string, string> = {Missile: 'missile', Radar: 'radar', Launcher: 'truck', 'Command centre': 'screen', Software: 'code', People: 'people', 'Late deliveries': 'clock', 'Spare parts held': 'gear', 'Rules change': 'doc', 'Bharat Electronics: system': 'screen', 'Bharat Dynamics: missiles': 'missile', 'First flight worked': 'check', 'Radar to missile as one unit': 'radar', 'Designed in India': 'gear', 'Long-range versions': 'missile', 'Many targets at once': 'many', Jamming: 'wave', 'Ballistic missiles': 'target', 'Which version?': 'missile', 'How many tests?': 'check', 'What target?': 'target', 'When does it join?': 'clock', 'Shortest version': 'missile', 'One test': 'check', 'Simulated target': 'target', '2028–2030': 'clock', 'Many conditions': 'wave', 'Many target types': 'many', Seekers: 'target', 'Rocket motors': 'missile', 'Schedules: 2030 can become 2031': 'clock'};
const Icon: React.FC<{n: string; c: string; d: number}> = ({n, c, d}) => { const t = useT(); const p = ap(t, d, 1.1); return <svg width={170} height={170} viewBox="0 0 100 100">{IC[n].map((q, i) => <path key={i} d={q} fill="none" stroke={c} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />)}</svg>; };
const List: React.FC<any> = ({v, k, title, items, red, len}) => {
  const t = useT();
  const gap = Math.min(2, (len - 1.2) / items.length);
  const n = items.length, w = Math.min(540, (1660 - (n - 1) * 36) / n), x0 = (1920 - (n * w + (n - 1) * 36)) / 2;
  return (<AbsoluteFill><Bg red={red} v={v} /><Head k={k} title={title} red={red} />{items.map((it: string, i: number) => { const on = 0.16 + 0.84 * ap(t, 0.5 + i * gap); const col = red ? '#ff7a6c' : C.cyan; return <div key={it} style={{position: 'absolute', left: x0 + i * (w + 36), top: 410, width: w, height: 470, opacity: on, transform: `translateY(${(1 - on) * 60 + Math.sin(t * 1.4 + i) * 6}px) scale(${0.94 + 0.06 * on})`, borderRadius: 30, border: `2px solid ${red ? C.red : 'rgba(143,188,255,.45)'}`, background: red ? 'linear-gradient(160deg, rgba(120,30,30,.55), rgba(20,8,20,.75))' : 'linear-gradient(160deg, rgba(40,80,150,.55), rgba(8,18,40,.78))', boxShadow: '0 30px 70px rgba(0,0,0,.5)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36, padding: 26, boxSizing: 'border-box'}}><Icon n={ICONMAP[it] || 'check'} c={col} d={0.6 + i * gap} /><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: 1.15, textAlign: 'center', color: C.ice}}>{it}</div><div style={{height: 6, width: 90 * on, background: col, borderRadius: 4}} /></div>; })}</AbsoluteFill>);
};
const Win: React.FC<{v: number; len: number}> = ({v, len}) => {
  const t = useT();
  const shots = Math.max(1, Math.round(len / 3));
  const shot = Math.min(shots - 1, Math.floor((t / len) * shots));
  const src = BGV[(v + 4 + shot * 3) % BGV.length];
  return <div style={{position: 'absolute', left: 1120, top: 300, width: 680, height: 420, borderRadius: 26, overflow: 'hidden', border: '2px solid rgba(143,188,255,.5)', boxShadow: '0 40px 90px rgba(0,0,0,.6)', opacity: ap(t, 0.3), transform: `translateX(${(1 - ap(t, 0.3, 0.9)) * 120}px)`}}><Sequence key={shot} from={Math.round((shot * len * F) / shots)} layout="none"><OffthreadVideo src={staticFile(`ep08/clips/${src}.mp4`)} playbackRate={0.8} muted style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.15 + t * 0.012})`}} /></Sequence></div>;
};
const Quote: React.FC<any> = ({v, k, title, sub, red, len}) => {
  const t = useT();
  return (<AbsoluteFill><Bg red={red} v={v} /><Head k={k} /><div style={{position: 'absolute', left: 130, top: 300, width: 920, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 100, lineHeight: 1.12, color: C.ice, }}>{String(title).split(' ').map((w, i, a) => <span key={i} style={{display: 'inline-block', marginRight: 28, ...rise(t, 0.2 + i * Math.min(0.6, 3 / a.length))}}>{w}</span>)}</div><div style={{position: 'absolute', left: 130, top: 780, height: 8, width: 800 * ap(t, 2.8, 1.5), background: C.amber}} /><div style={{position: 'absolute', left: 130, top: 820, width: 920, fontFamily: SANS, fontWeight: 600, fontSize: 44, color: C.amber, ...rise(t, 1.8)}}>{sub}</div><Win v={v} len={len} /></AbsoluteFill>);
};
const TitleCard: React.FC<any> = ({v, k, title, len}) => (<AbsoluteFill><Bg v={v} /><div style={{position: 'absolute', width: 960, height: 1080, overflow: 'visible'}}><Head k={k} title={title} y={340} size={110} w={920} /></div><Win v={v} len={len} /></AbsoluteFill>);
const Floors: React.FC<any> = ({v, step, len}) => {
  const t = useT();
  const rows = [['TOP FLOOR', 'S-400: up to 400 km', 2], ['THE GAP', 'Kusha is built to fill it', 3], ['GROUND FLOOR', 'Akash, Barak-8: up to ~80 km', 1]] as const;
  return (<AbsoluteFill><Bg v={v} /><Head k="INDIA'S SKY" title="Three floors of defence" />{rows.map(([a, b, s], i) => { const seen = step >= s || (s === 2 && step === 3); const hot = step === s; return <Card key={i} x={260} y={400 + i * 185} w={1400} h={160} on={seen ? (hot ? ap(t, 0.3) : 0.8) : 0.55} hot={hot && s === 3}><span style={{width: 460, color: C.blue, letterSpacing: 4, fontSize: 36}}>{a}</span><span style={{fontSize: 52}}>{seen ? b : ''}</span></Card>; })}</AbsoluteFill>);
};
const Steps: React.FC<any> = ({v, step, len}) => {
  const t = useT();
  const s = [['RADAR', 'Spots and tracks'], ['MIDCOURSE', 'Radar sends corrections'], ['SEEKER', 'Nose sensor steers the final metres']];
  return (<AbsoluteFill><Bg v={v} /><Head k="HOW IT WORKS" title={s[step - 1][1]} />{s.map(([a], i) => <Card key={i} x={130 + i * 570} y={430} w={520} h={170} on={i < step ? (i === step - 1 ? ap(t, 0.2) : 0.7) : 0.2} hot={i === step - 1}><span style={{margin: '0 auto'}}>{i + 1}. {a}</span></Card>)}
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <path d="M 300 960 Q 900 560 1600 720" fill="none" stroke="rgba(143,188,255,.35)" strokeWidth={4} strokeDasharray="14 14" />
      {(() => { const p = Math.min(1, (step - 1) / 3 + (t / len) / 3); const x = (1 - p) * (1 - p) * 300 + 2 * (1 - p) * p * 900 + p * p * 1600; const y = (1 - p) * (1 - p) * 960 + 2 * (1 - p) * p * 560 + p * p * 720; return <><circle cx={x} cy={y} r={16} fill={C.red} /><circle cx={x} cy={y} r={16 + ((t * 40) % 40)} fill="none" stroke={C.red} opacity={0.5} /></>; })()}
      <circle cx={300} cy={960} r={24} fill={C.cyan} /><circle cx={1600} cy={720} r={22} fill="none" stroke={C.amber} strokeWidth={6} />
    </svg></AbsoluteFill>);
};
const Bars: React.FC<any> = ({v, step, note}) => {
  const t = useT();
  const r = [['M1', 150, '~150 km'], ['M2', 250, '~250 km'], ['M3', 400, '350–400 km']] as const;
  return (<AbsoluteFill><Bg v={v} /><Head k="THE KUSHA FAMILY" title="Three missiles, one name" />{r.map(([n, v, lab], i) => { const on = ap(t, 0.3 + i * 0.6, 0.9); const hot = step === 1 && i === 0; return <React.Fragment key={n}><div style={{position: 'absolute', left: 130, top: 420 + i * 160, fontFamily: SERIF, fontSize: 80, fontWeight: 700, color: C.ice}}>{n}</div><div style={{position: 'absolute', left: 340, top: 432 + i * 160, height: 80, width: (v / 400) * 950 * on, borderRadius: 14, background: hot ? C.red : 'linear-gradient(90deg,#2b5aa8,#8fbcff)', opacity: step === 1 && i > 0 ? 0.3 : 1}} /><div style={{position: 'absolute', left: 370 + (v / 400) * 950 * on, top: 448 + i * 160, fontFamily: SANS, fontWeight: 700, fontSize: 38, color: C.amber}}>{lab}</div></React.Fragment>; })}<div style={{position: 'absolute', left: 130, top: 930, fontFamily: SANS, fontSize: 36, color: C.dim, ...rise(t, 2)}}>{note || 'Reported ranges'}</div></AbsoluteFill>);
};
const Timeline: React.FC<any> = ({v, step}) => {
  const t = useT();
  const m = [['2026', 'M1 first flight'], ['2027', 'M2 trials planned'], ['2028', 'M3 trials planned'], ['2028–30', 'Service (planned)']];
  return (<AbsoluteFill><Bg v={v} /><Head k="ROAD AHEAD" title="Plans, not promises" /><div style={{position: 'absolute', left: 160, top: 675, height: 6, width: 1600 * ap(t, 0.2, 2), background: C.blue}} />{m.map(([y, d], i) => { const hot = step === 4 ? i === 1 || i === 2 : i === step - 1 || (step === 2 && i === 2); const on = ap(t, 0.4 + i * 0.7); return <div key={y} style={{position: 'absolute', left: 130 + i * 450, top: 530, width: 400, opacity: on}}><div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 96, color: hot ? C.red : C.ice}}>{y}</div><div style={{width: 34, height: 34, borderRadius: 20, background: hot ? C.red : C.blue, marginTop: 14, transform: `scale(${hot ? 1 + 0.25 * Math.sin(t * 5) : 1})`}} /><div style={{fontFamily: SANS, fontWeight: 600, fontSize: 44, color: C.ice, marginTop: 24}}>{d}</div></div>; })}</AbsoluteFill>);
};
const Vs: React.FC<any> = ({v, step}) => {
  const t = useT();
  return (<AbsoluteFill><Bg v={v} /><Head k="HONEST COMPARISON" title="S-400 vs Kusha" />{[['S-400', ['Already built', 'Sold to several countries', 'Years of use']], ['KUSHA', ['M1 flown once', 'M3 still on paper', 'Still in the making']]].map(([n, l]: any, c) => { const show = c === 0 ? step >= 2 || step === 1 : step >= 3; return <React.Fragment key={n}><Card x={130 + c * 850} y={380} w={800} h={130} on={ap(t, 0.3 + c * 0.6)} hot={c === 1}><span style={{margin: '0 auto', fontFamily: SERIF, fontSize: 72}}>{n}</span></Card>{l.map((x: string, i: number) => <Card key={x} x={130 + c * 850} y={540 + i * 130} w={800} h={108} on={show ? ap(t, 0.8 + i * 1.2) : 0.12}>{show ? x : ''}</Card>)}</React.Fragment>; })}</AbsoluteFill>);
};
const Shield: React.FC<any> = ({v, step}) => {
  const t = useT();
  const nodes = [[360, 830, 'Short-range guns'], [700, 640, 'Akash-NG / MRSAM'], [1220, 640, 'S-400'], [1560, 830, 'Kusha']] as const;
  return (<AbsoluteFill><Bg v={v} /><Head k={step === 1 ? 'LAYERED SHIELD' : 'IACCS NETWORK'} title={step === 1 ? 'Kusha is one layer' : 'One network joins every radar'} /><svg width={1920} height={1080} style={{position: 'absolute'}}>{[220, 420, 620].map((r, i) => <path key={r} d={`M ${960 - r} 1000 A ${r} ${r} 0 0 1 ${960 + r} 1000`} fill="none" stroke={C.blue} strokeWidth={4} opacity={ap(t, 0.3 + i * 0.6) * 0.7} />)}{step === 2 && nodes.map(([x, y], i) => <line key={i} x1={960} y1={470} x2={x} y2={y} stroke={C.amber} strokeWidth={5} strokeDasharray="18 12" strokeDashoffset={-t * 60} opacity={ap(t, 0.3 + i * 0.3)} />)}</svg>{nodes.map(([x, y, n], i) => <Card key={n} x={x - 220} y={y - 45} w={440} h={90} on={ap(t, 0.6 + i * 0.6)} hot={n === 'Kusha'}><span style={{margin: '0 auto', fontSize: 36, whiteSpace: 'nowrap'}}>{n}</span></Card>)}{step === 2 && <Card x={770} y={425} w={380} h={90} on={ap(t, 0.2)}><span style={{margin: '0 auto', fontSize: 32}}>Command network</span></Card>}</AbsoluteFill>);
};
const Pill: React.FC<{text: string; bg: string; d: number}> = ({text, bg, d}) => { const t = useT(); return <div style={{padding: '22px 46px', borderRadius: 60, background: bg, fontFamily: SANS, fontWeight: 700, fontSize: 44, color: '#fff', opacity: ap(t, d), transform: `scale(${ap(t, d) * (1 + 0.04 * Math.sin(t * 6))})`, boxShadow: '0 12px 40px rgba(0,0,0,.5)'}}>{text}</div>; };
const End: React.FC = () => (<AbsoluteFill><Bg /><Head k="NEXT WEEK: ANOTHER CLAIM, CHECKED" title="Cut through the hype" y={260} size={100} w={920} /><div style={{position: 'absolute', left: 130, top: 640, display: 'flex', gap: 40}}><Pill text="FOLLOW Orbis Report" bg="#e53529" d={0.5} /><Pill text="SHARE" bg="#2b5aa8" d={1} /></div><Win v={2} len={13.6} /></AbsoluteFill>);

const MAP: Record<string, React.FC<any>> = {clip: Clip, stat: Stat, list: List, quote: Quote, title: TitleCard, floors: Floors, steps: Steps, bars: Bars, timeline: Timeline, vs: Vs, shield: Shield, end: End};

const Fade: React.FC<{children: React.ReactNode}> = ({children}) => { const f = useCurrentFrame(); return <AbsoluteFill style={{opacity: interpolate(f, [0, 8], [0, 1], cl)}}>{children}</AbsoluteFill>; };
// mid-video follow/share prompt and QR card
const Nudge: React.FC = () => { const t = useT(); return <div style={{position: 'absolute', right: 70, top: 190, display: 'flex', gap: 18, transform: `translateX(${(1 - ap(t, 0) + ap(t, 5.4)) * 700}px)`}}><Pill text="FOLLOW" bg="#e53529" d={0} /><Pill text="SHARE" bg="#2b5aa8" d={0.3} /></div>; };
const Qr: React.FC = () => { const t = useT(); return <div style={{position: 'absolute', right: 60, bottom: 60, width: 250, padding: 14, borderRadius: 18, background: '#fff', textAlign: 'center', opacity: ap(t, 0) - ap(t, 11.4)}}><Img src={staticFile('ep08/qr.png')} style={{width: 222, height: 222}} /><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 21, color: '#0a1630'}}>Lumina Care on WhatsApp</div></div>; };

export const Ep08: React.FC = () => (
  <AbsoluteFill style={{background: '#050b1a'}}>
    <FontLoader />
    {(beats as any[]).map((b, i) => { const from = Math.round(b.a * F); const dur = Math.round(b.e * F) - from; const Comp = MAP[b.t]; return <Sequence key={i} from={from} durationInFrames={dur + 8}><Fade><Comp {...b} v={i} len={(dur + 8) / F} /></Fade></Sequence>; })}
    {[75, 215, 345].map((s) => <Sequence key={s} from={s * F} durationInFrames={6 * F}><Nudge /></Sequence>)}
    {[130, 290].map((s) => <Sequence key={s} from={s * F} durationInFrames={12 * F}><Qr /></Sequence>)}
    <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 50, top: 44, width: 110, height: 110, opacity: 0.95}} />
  </AbsoluteFill>
);
export const Ep08Thumb: React.FC = () => (
  <AbsoluteFill style={{background: '#050b1a'}}>
    <FontLoader />
    <Img src={staticFile('ep08/thumb_bg.jpg')} style={{transform: 'scale(1.09)', transformOrigin: '0% 0%', width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.15) saturate(1.1) brightness(1.08)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,11,26,.92) 0%, rgba(5,11,26,.55) 45%, transparent 70%)'}} />
    <div style={{position: 'absolute', left: 56, top: 150, fontFamily: SANS, fontWeight: 700, fontSize: 150, lineHeight: 1.02, color: '#fff', textShadow: '0 6px 30px #000'}}>INDIA’S<br /><span style={{color: '#ffb347'}}>DESI S-400?</span></div>
    <div style={{position: 'absolute', left: 60, top: 500, background: '#e53529', color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 56, padding: '16px 34px', borderRadius: 12}}>What is real?</div>
    <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 30, top: 24, width: 100}} />
  </AbsoluteFill>
);
