import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, staticFile, Audio, OffthreadVideo, Img, random} from 'remotion';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/600.css';
import words from '../../public/fsu29/words.json';
type Wd = {w: string; s: number; e: number};
const W: Wd[] = words as any;
const FPS = 30;
const END = W[W.length - 1].e + 1.3;
export const FSU29_TOTAL = Math.round(END * FPS);
const F = "'Poppins', sans-serif";
const Y = '#FFD23F', P = '#FF4D8D', V = '#7C5CFF', G = '#3DDC84', INK = '#12062B', R = '#FF0033';
const f = (s: number) => Math.round(s * FPS);
const A = (n: string) => staticFile('fsu29/' + n);
const norm = (x: string) => x.toLowerCase().replace(/[^a-z0-9]/g, '');
const at = (word: string, after = 0, fallback = after) => { const h = W.find(w => w.s >= after && norm(w.w).startsWith(word)); return h ? h.s : fallback; };
const pop = (fr: number, d = 0) => spring({frame: fr - d, fps: FPS, config: {damping: 10, stiffness: 190, mass: 0.6}});
const Bg: React.FC<{c: string}> = ({c}) => { const fr = useCurrentFrame(); return (<AbsoluteFill style={{background: `radial-gradient(ellipse at ${50 + Math.sin(fr / 38) * 22}% 30%, ${c} 0%, ${INK} 74%)`}}>
  {Array.from({length: 26}).map((_, i) => { const x = random('x' + i) * 1080, y = (random('y' + i) * 1920 - fr * (0.6 + random('s' + i) * 1.6) + 6000) % 1920, z = 8 + random('r' + i) * 22;
    return <div key={i} style={{position: 'absolute', left: x, top: y, width: z, height: z, borderRadius: i % 2 ? 99 : 5, background: [Y, P, V][i % 3], opacity: 0.18, transform: `rotate(${fr * 2 + i * 30}deg)`}} />; })}
</AbsoluteFill>); };

type Shot = {t: number; from: number; z: number; x: number; y?: number; rate?: number};
const Clip: React.FC<{file: string; shots: Shot[]; start: number; end: number; y?: number; h?: number; tilt?: boolean}> = ({file, shots, start, end, y = 330, h = 900}) => {
  const fr = useCurrentFrame(); const t = start + fr / FPS;
  return (<>{shots.map((s, i) => { const next = i + 1 < shots.length ? shots[i + 1].t : end; const d = Math.max(1, f(next - s.t));
    return (<Sequence key={i} from={f(s.t - start)} durationInFrames={d}><ShotView file={file} s={s} d={d} y={y} h={h} idx={i} /></Sequence>); })}</>);
};
const ShotView: React.FC<{file: string; s: Shot; d: number; y: number; h: number; idx: number}> = ({file, s, d, y, h, idx}) => {
  const fr = useCurrentFrame(); const k = fr / d;
  const whip = s.t === 0 ? 0 : 1 - spring({frame: fr, fps: FPS, config: {damping: 20, stiffness: 320, mass: 0.5}, durationInFrames: 7});
  const dir = idx % 2 ? -1 : 1; const z = s.z * (1 + 0.07 * k); const w = h * 16 / 9;
  const vid = <OffthreadVideo src={A(file)} startFrom={f(s.from)} playbackRate={s.rate ?? 1} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />;
  return (<AbsoluteFill>
    <div style={{position: 'absolute', left: (1080 - 1920 * 16 / 9) / 2 - dir * 60 * k, top: 0, width: 1920 * 16 / 9, height: 1920, filter: 'blur(34px) brightness(0.42) saturate(1.3)', transform: 'scale(1.1)'}}>{vid}</div>
    <div style={{position: 'absolute', left: 30, top: y, width: 1020, height: h, overflow: 'hidden', borderRadius: 44, border: `8px solid ${Y}`, boxShadow: `0 30px 70px #000c, 0 0 50px ${V}88`, transform: `translateX(${whip * dir * 420}px) rotate(${whip * dir * 8 + dir * 0.6}deg)`, filter: `blur(${whip * 9}px)`, background: '#000'}}>
      <div style={{position: 'absolute', left: (1020 - w) / 2 + s.x * (1 - 0.25 * k), top: s.y ?? 0, width: w, height: h, transform: `scale(${z})`, transformOrigin: `${50 - s.x / 30}% 60%`}}>{vid}</div>
      <AbsoluteFill style={{boxShadow: 'inset 0 0 120px #0009'}} />
    </div>
  </AbsoluteFill>);
};

const Pill: React.FC<{text: string; x: number; y: number; c?: string; fg?: string; size?: number; d?: number; rot?: number}> = ({text, x, y, c = Y, fg = INK, size = 64, d = 0, rot = -3}) => { const fr = useCurrentFrame(); return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${pop(fr, d)}) rotate(${rot + Math.sin((fr - d) / 12) * 1.2}deg)`, fontFamily: F, fontWeight: 800, fontSize: size, color: fg, background: c, borderRadius: 28, padding: '6px 34px', boxShadow: '0 10px 0 #0007', whiteSpace: 'nowrap'}}>{text}</div>; };

const Callout: React.FC<{text: string; x: number; y: number; ax: number; ay: number; c?: string}> = ({text, x, y, ax, ay, c = '#fff'}) => { const fr = useCurrentFrame(); const d = interpolate(fr, [2, 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}); const wob = Math.sin(fr / 4) * 4;
  return (<AbsoluteFill><svg width={1080} height={1920}><path d={`M${x} ${y} Q ${(x + ax) / 2 + 80} ${(y + ay) / 2} ${ax} ${ay}`} stroke={Y} strokeWidth={12} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} /><circle cx={ax} cy={ay} r={18 + wob} fill={Y} opacity={d} /></svg><Pill text={text} x={x} y={y + wob} c={c} size={54} rot={-5} /></AbsoluteFill>); };
const Confetti: React.FC = () => { const fr = useCurrentFrame(); return <AbsoluteFill>{Array.from({length: 40}).map((_, i) => { const a = random('a' + i) * Math.PI * 2, v = 14 + random('v' + i) * 30; const x = 540 + Math.cos(a) * v * fr * 0.9, y = 1000 + Math.sin(a) * v * fr * 0.9 + fr * fr * 0.9; return <div key={i} style={{position: 'absolute', left: x, top: y, width: 18, height: 30, background: [Y, P, V, G][i % 4], transform: `rotate(${fr * 14 + i * 40}deg)`, opacity: interpolate(fr, [14, 28], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />; })}</AbsoluteFill>; };
const Logo: React.FC = () => (<div style={{position: 'absolute', left: 36, top: 50, display: 'flex', alignItems: 'center', gap: 14, fontFamily: F, fontWeight: 800, color: '#fff', fontSize: 38, textShadow: '0 4px 0 #000a'}}>
  <svg width={80} height={80} viewBox="0 0 84 84"><circle cx={42} cy={42} r={40} fill={Y} stroke={INK} strokeWidth={5} /><circle cx={30} cy={34} r={6} fill={INK} /><circle cx={54} cy={34} r={6} fill={INK} /><path d="M24 50 Q42 72 60 50" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /></svg>Funny Side Up</div>);
const Mid: React.FC = () => { const fr = useCurrentFrame(); const s = pop(fr, 2); const press = fr > 40 && fr < 48;
  return (<div style={{position: 'absolute', right: 30, top: 48, display: 'flex', gap: 10, transform: `scale(${s * (press ? 0.9 : 1)})`, transformOrigin: 'right center'}}><div style={{background: '#FF0033', color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 36, padding: '12px 28px', borderRadius: 60, boxShadow: '0 6px 0 #8a001c'}}>{fr > 45 ? 'FOLLOWING ✓' : '+ FOLLOW'}</div><div style={{background: Y, color: INK, fontFamily: F, fontWeight: 800, fontSize: 36, padding: '12px 24px', borderRadius: 60}}>SHARE</div></div>); };
const Qr: React.FC = () => { const fr = useCurrentFrame(); return (<div style={{position: 'absolute', right: 30, top: 1738, transform: `translateX(${(1 - pop(fr, 2)) * 500}px)`, background: '#fff', borderRadius: 22, padding: 10, display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 8px 0 #0006'}}><Img src={A('qr.png')} style={{width: 140, height: 140}} /><div style={{fontFamily: F, fontWeight: 800, fontSize: 26, color: INK, lineHeight: 1.15, width: 200}}>Lumina Care<br /><span style={{fontWeight: 600, fontSize: 21}}>free health tips on WhatsApp</span></div></div>); };
const Punch: React.FC<{times: number[]; children: React.ReactNode}> = ({times, children}) => { const fr = useCurrentFrame(); const k = times.reduce((m, x) => { const d = fr - f(x); return d >= 0 && d < 9 ? Math.max(m, 1 - d / 9) : m; }, 0);
  return <AbsoluteFill style={{transform: `scale(${1 + 0.05 * k}) translate(${Math.sin(fr * 2.6) * 14 * k}px, ${Math.cos(fr * 3.1) * 10 * k}px)`}}>{children}</AbsoluteFill>; };
const Burst: React.FC<{kind: string}> = ({kind}) => { const fr = useCurrentFrame(); return <AbsoluteFill>{[0, 1, 2, 3, 4].map(i => { const s2 = pop(fr, i * 2); const x = 130 + i * 205 + Math.sin((fr + i * 9) / 5) * 24; const y = 1780 - fr * (9 + i * 2); return <div key={i} style={{position: 'absolute', left: x - 50, top: y, fontFamily: F, fontWeight: 800, fontSize: 96 + (i % 2) * 30, color: [Y, P, '#fff', G, Y][i], WebkitTextStroke: '10px #12062B', paintOrder: 'stroke fill', transform: `scale(${s2}) rotate(${(i - 2) * 9 + Math.sin(fr / 4 + i) * 10}deg)`, opacity: interpolate(fr, [18, 30], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>{kind}</div>; })}</AbsoluteFill>; };
const Flash: React.FC = () => { const fr = useCurrentFrame(); return <AbsoluteFill style={{background: '#FFF4D6', opacity: interpolate(fr, [0, 2, 8], [0, 0.6, 0], {extrapolateRight: 'clamp'}), mixBlendMode: 'screen'}} />; };


const big = (top: number, c = Y, size = 112): React.CSSProperties => ({position: 'absolute', left: 0, right: 0, top, textAlign: 'center', fontFamily: F, fontWeight: 800, color: c, fontSize: size, lineHeight: 1.4, textShadow: '0 12px 0 #000a', whiteSpace: 'nowrap'});
const Head: React.FC<{small: string; text: string}> = ({small, text}) => (<><Pill text={small} x={540} y={170} size={40} c="#fff" /><Pill text={text} x={540} y={258} size={70} d={4} rot={2} /></>);


const T1 = 4.74, T2 = 18.21, T3 = 33.16, T4 = 46.23, T_OUT = 60.52;
type C16 = {t: number; file: string; from: number; rate?: number; p: number; q: number; z: number; label: string; img?: boolean; fx?: string};
const arOf = (n: string) => (n[0] === 'k' ? 608 / 1080 : n[0] === 's' ? 1 : 16 / 9);
const V16: React.FC<{c: C16; d: number; w: number; h: number}> = ({c, d, w, h}) => { const fr = useCurrentFrame(); const ar = arOf(c.file); const z = c.z * (1 + 0.08 * fr / d); const bh = Math.max(h, w / ar), bw = bh * ar;
  const left = Math.min(0, Math.max(w - bw * z, w / 2 - c.p * bw * z)), top = Math.min(0, Math.max(h - bh * z, h / 2 - c.q * bh * z)); const st: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};
  return <div style={{position: 'absolute', left, top, width: bw * z, height: bh * z, filter: c.img ? 'contrast(1.06) saturate(1.12)' : 'contrast(1.06) saturate(1.12)'}}>{c.img ? <Img src={A(c.file)} style={st} /> : <OffthreadVideo src={A(c.file)} startFrom={f(c.from)} playbackRate={c.rate ?? 1} muted style={st} />}</div>; };
const Cctv: React.FC<{cam: string}> = ({cam}) => { const fr = useCurrentFrame(); return <AbsoluteFill style={{fontFamily: F, fontWeight: 800, color: '#fff', fontSize: 30}}>
  <AbsoluteFill style={{boxShadow: 'inset 0 0 120px #0009'}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 58, background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px'}}><span>🎬 {cam}</span><span style={{color: Y}}>● REC</span></div>
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 34, background: '#000', overflow: 'hidden'}}>{Array.from({length: 24}).map((_, i) => <div key={i} style={{position: 'absolute', top: 8, left: i * 60 - (fr * 3) % 60, width: 30, height: 18, borderRadius: 5, background: '#fff8'}} />)}</div></AbsoluteFill>; };
const Fx: React.FC<{kind: string}> = ({kind}) => { const fr = useCurrentFrame(); if (kind === 'ghost') return <div style={{position: 'absolute', left: 560 + Math.sin(fr / 10) * 26, top: 420 + Math.cos(fr / 8) * 16, fontSize: 300, lineHeight: 1.2, opacity: Math.min(0.88, fr / 10) * (0.85 + 0.15 * Math.sin(fr / 3)), filter: 'drop-shadow(0 0 26px #9ff) drop-shadow(0 0 60px #6cf)'}}>🐈‍⬛<span style={{position: 'absolute', left: 190, top: -90, fontSize: 130}}>👻</span></div>;
  return <>{[0, 1, 2, 3].map(i => { const a = fr - i * 6; return a < 0 ? null : <div key={i} style={{position: 'absolute', left: 300 - a * (5 + i * 2), top: 520 - i * 46 - a * 2, fontSize: 130 + i * 24, opacity: interpolate(a, [0, 5, 30], [0, 1, 0], {extrapolateRight: 'clamp'}), transform: 'scaleX(1)'}}>💨</div>; })}</>; };
const Frame: React.FC<{cuts: C16[]; start: number; end: number; y: number; h: number; cam?: string}> = ({cuts, start, end, y, h, cam = 'CAM 00'}) => (
  <div style={{position: 'absolute', left: 30, top: y, width: 1020, height: h, overflow: 'hidden', borderRadius: 44, border: `8px solid ${Y}`, boxShadow: `0 30px 70px #000c, 0 0 50px ${V}88`, background: '#000'}}>
    {cuts.map((c, i) => { const next = i + 1 < cuts.length ? cuts[i + 1].t : end; return <Sequence key={i} from={f(c.t) - f(start)} durationInFrames={Math.max(1, f(next) - f(c.t))}><V16 c={c} d={f(next) - f(c.t)} w={1004} h={h - 16} />{c.fx ? <Fx kind={c.fx} /> : null}</Sequence>; })}<Cctv cam={cam} />
  </div>);
const Cred: React.FC<{who: string; top: number}> = ({who, top}) => <div style={{position: 'absolute', left: 54, top, fontFamily: F, fontWeight: 600, fontSize: 28, color: '#fff', background: '#000b', borderRadius: 14, padding: '5px 18px'}}>Clip: {who} · YouTube</div>;
const CaseFile: React.FC<{charge: string; label: string; since: number; n: number; total: number}> = ({charge, label, since, n, total}) => { const fr = useCurrentFrame(); const k = spring({frame: fr - since, fps: FPS, config: {damping: 9, stiffness: 220}}); const full = 5; const v = (n + Math.min(1, Math.max(0, k))) / total * full;
  return <div style={{position: 'absolute', left: 60, top: 1320, width: 960, height: 250, borderRadius: 40, background: 'linear-gradient(120deg, #FFF8E1, #FFE08A)', boxShadow: '0 16px 0 #0007', fontFamily: F, fontWeight: 800, color: INK}}>
    <div style={{position: 'absolute', left: 40, top: 20, fontSize: 36, letterSpacing: 2}}>{charge}</div>
    <div style={{position: 'absolute', right: 30, top: 14, fontSize: 46, lineHeight: '66px', padding: '0 20px', borderRadius: 40, background: INK, whiteSpace: 'nowrap', letterSpacing: 4}}>{Array.from({length: full}).map((_, i) => <span key={i} style={{opacity: v >= i + 0.95 ? 1 : 0.18, display: 'inline-block', transform: `scale(${v >= i + 0.95 ? 1 : 0.8})`}}>💥</span>)}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', fontSize: 66, whiteSpace: 'nowrap', transform: `scale(${0.8 + 0.2 * k})`}}>{label}</div></div>; };
const Seg: React.FC<{a: number; b: number; bg: string; num: string; name: string; who: string; charge: string; verdict: string; vc: string; vt: number; cuts: C16[]}> = ({a, b, bg, num, name, who, charge, verdict, vc, vt, cuts}) => { const fr = useCurrentFrame();
  let i = 0; cuts.forEach((c, k) => { if (f(c.t) - f(a) <= fr) i = k; });
  return (<AbsoluteFill><Bg c={bg} /><Head small={'SLEEP ' + num} text={name} /><Frame cuts={cuts} start={a} end={b} y={340} h={900} cam={'SLEEP ' + num} /><Cred who={who} top={1256} />
    <CaseFile charge={charge} label={cuts[i].label} since={f(cuts[i].t) - f(a)} n={i} total={cuts.length} />
    <Sequence from={0} durationInFrames={24}><Stamp text={'SLEEP ' + num} x={330} y={1140} c={R} size={86} /></Sequence>
    <Sequence from={f(vt) - f(a)}><Stamp text={verdict} x={560} y={1120} c={vc} size={96} /></Sequence></AbsoluteFill>); };
const clip1: C16[] = [
  {t: 4.74, file: 'zbowl.mp4', from: 0, rate: 0.367, p: 0.72, q: 0.55, z: 1.1, label: '🐶 A tiny bulldog'},
  {t: 5.83, file: 'zbowl.mp4', from: 1.5, rate: 0.854, p: 0.55, q: 0.55, z: 1.05, label: '👑 This is Lord Brutus'},
  {t: 7.47, file: 'zbowl.mp4', from: 3.0, rate: 0.69, p: 0.55, q: 0.5, z: 1.1, label: '🏠 First day home'},
  {t: 9.5, file: 'zbowl.mp4', from: 7.0, rate: 0.526, p: 0.4, q: 0.5, z: 1.0, label: '💧 Face in the water'},
  {t: 11.78, file: 'zbowl.mp4', from: 8.3, rate: 0.733, p: 0.4, q: 0.45, z: 1.15, label: '🌙 Good night!'},
  {t: 13.28, file: 'zbowl.mp4', from: 9.5, rate: 0.591, p: 0.5, q: 0.5, z: 1.05, label: '😴 Asleep in the bowl'},
  {t: 15.31, file: 'zbowl.mp4', from: 12.7, rate: 0.884, p: 0.45, q: 0.5, z: 1.0, label: '🥣 Water bowl?'},
  {t: 16.78, file: 'zbowl.mp4', from: 15.9, rate: 0.629, p: 0.45, q: 0.5, z: 1.0, label: '🛏️ Or water bed?'}];
const clip2: C16[] = [
  {t: 18.21, file: 'zkita.mp4', from: 0, rate: 0.917, p: 0.5, q: 0.45, z: 1.05, label: '🐱 Hello, kitten'},
  {t: 19.3, file: 'zkita.mp4', from: 1.1, rate: 0.758, p: 0.5, q: 0.45, z: 1.35, label: '🙅 Not sleepy'},
  {t: 21.28, file: 'zkita.mp4', from: 2.7, rate: 0.763, p: 0.5, q: 0.4, z: 1.7, label: '🙅 Not at all'},
  {t: 22.46, file: 'zkita.mp4', from: 3.7, rate: 0.884, p: 0.5, q: 0.4, z: 2.0, label: '👀 Just resting his eyes'},
  {t: 24.61, file: 'zkita.mp4', from: 5.7, rate: 0.957, p: 0.52, q: 0.45, z: 1.4, label: '😵 There goes his head'},
  {t: 26.7, file: 'zkita.mp4', from: 7.8, rate: 1.119, p: 0.52, q: 0.45, z: 1.3, label: '✨ And he is back!'},
  {t: 28.13, file: 'zkita.mp4', from: 9.5, rate: 1.079, p: 0.52, q: 0.4, z: 1.8, label: '🤫 Nobody saw that'},
  {t: 29.52, file: 'zkitb.mp4', from: 1.5, rate: 1.25, p: 0.5, q: 0.45, z: 1.3, label: '😵 Oops, again!'},
  {t: 30.76, file: 'zkitb.mp4', from: 6.0, rate: 1.083, p: 0.52, q: 0.45, z: 1.15, label: '🛌 Bring a pillow'}];
const clip3: C16[] = [
  {t: 33.16, file: 'zbed.mp4', from: 0, rate: 0.855, p: 0.62, q: 0.5, z: 1.0, label: '😼 What a face'},
  {t: 34.33, file: 'zbed.mp4', from: 1.1, rate: 0.794, p: 0.62, q: 0.5, z: 1.1, label: '👋 This is Toonie'},
  {t: 37.1, file: 'zbed.mp4', from: 3.4, rate: 1.03, p: 0.6, q: 0.5, z: 1.0, label: '❓ Where is Loonie?'},
  {t: 38.75, file: 'zbed.mp4', from: 7.3, rate: 0.694, p: 0.35, q: 0.6, z: 1.05, label: '🛏️ Look at the bed'},
  {t: 40.48, file: 'zbed.mp4', from: 8.55, rate: 0.742, p: 0.28, q: 0.5, z: 1.5, label: '🙃 Upside down'},
  {t: 42.03, file: 'zbed.mp4', from: 9.75, rate: 0.625, p: 0.27, q: 0.62, z: 2.5, label: '🐾 Little paws!'},
  {t: 43.87, file: 'zbed.mp4', from: 10.95, rate: 0.699, p: 0.33, q: 0.6, z: 1.2, label: '😴 Loonie is in there'}];
const clip4: C16[] = [
  {t: 46.23, file: 'zlab.mp4', from: 0, rate: 0.885, p: 0.57, q: 0.45, z: 1.05, label: '🐕 Good dog'},
  {t: 47.36, file: 'zlab.mp4', from: 1.1, rate: 0.905, p: 0.57, q: 0.45, z: 1.15, label: '🦮 Two long walks'},
  {t: 49.68, file: 'zlab.mp4', from: 5.0, rate: 0.879, p: 0.6, q: 0.45, z: 1.1, label: '💂 On guard'},
  {t: 51.5, file: 'zlab.mp4', from: 7.3, rate: 0.893, p: 0.58, q: 0.38, z: 1.9, label: '😪 Eyes closing'},
  {t: 53.18, file: 'zlab.mp4', from: 12.2, rate: 0.828, p: 0.54, q: 0.42, z: 1.6, label: '📉 Head dropping'},
  {t: 54.87, file: 'zlab.mp4', from: 13.62, rate: 0.715, p: 0.5, q: 0.5, z: 1.2, label: '🌲 TIMBER!'},
  {t: 56.1, file: 'zlab.mp4', from: 14.52, rate: 0.519, p: 0.5, q: 0.55, z: 1.25, label: '💥 Down she goes'},
  {t: 57.41, file: 'zlab.mp4', from: 15.25, rate: 0.629, p: 0.5, q: 0.5, z: 1.2, label: '😳 Back up!'},
  {t: 58.92, file: 'zlab.mp4', from: 16.3, rate: 1.125, p: 0.5, q: 0.25, z: 1.25, label: '😇 "I was not sleeping!"'}];
const Hook: React.FC = () => { const fr = useCurrentFrame(); const ts = [0, 0.86, 1.67, 2.93];
  const cuts: C16[] = [
    {t: ts[0], file: 'd1.jpg', from: 0, p: 0.7, q: 0.6, z: 1.1, label: '', img: true},
    {t: ts[1], file: 'd2.jpg', from: 0, p: 0.5, q: 0.4, z: 1.3, label: '', img: true},
    {t: ts[2], file: 'd3.jpg', from: 0, p: 0.62, q: 0.5, z: 1.05, label: '', img: true},
    {t: ts[3], file: 'd5.jpg', from: 0, p: 0.57, q: 0.4, z: 1.3, label: '', img: true}];
  return (<AbsoluteFill><Bg c="#2a2470" /><Frame cuts={cuts} start={0} end={T1} y={520} h={950} cam="SLEEP CAM" />
    <Pill text="WAIT FOR NUMBER 4 😂" x={540} y={200} c="#fff" size={58} d={-20} />
    <div style={{...big(268, Y, 100), transform: `scale(${pop(fr, -8)})`}}>4 PETS VS SLEEP</div>
    {[1, 2, 3, 4].map(n => <Sequence key={n} from={f(ts[n - 1])}><Pill text={String(n)} x={150 + n * 156} y={1545} size={56} c={[P, G, Y, '#fff'][n - 1]} /></Sequence>)}
  </AbsoluteFill>); };
const Outro: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const fol = 62.46 - T_OUT; const press = t > fol + 0.5 && t < fol + 0.75;
  return (<AbsoluteFill><Bg c="#2a2470" /><Pill text="SLEEPIEST PET?" x={540} y={200} size={66} />
    {([['d1.jpg', '1 · LORD BRUTUS', 70, 1.2], ['d2.jpg', '2 · THE KITTEN', 50, 1.4], ['d3.jpg', '3 · TOONIE + LOONIE', 68, 1.0], ['d5.jpg', '4 · CALLIE', 57, 1.3]] as [string, string, number, number][]).map(([file, n, px, z], i) => <div key={i} style={{position: 'absolute', left: 50 + (i % 2) * 500, top: 290 + Math.floor(i / 2) * 420, width: 480, height: 400, borderRadius: 34, overflow: 'hidden', border: `8px solid ${[P, G, Y, '#fff'][i]}`, transform: `scale(${pop(fr, i * 3)}) rotate(${(i % 2 ? 1 : -1) * 1.2}deg)`}}>
      <Img src={A(file)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${px}% 52%`, transformOrigin: `${px}% ${[60, 45, 45, 40][i]}%`, transform: `scale(${z + fr * 0.0006})`}} />
      <div style={{position: 'absolute', left: 16, bottom: 12, fontFamily: F, fontWeight: 800, fontSize: 40, color: INK, background: Y, borderRadius: 18, padding: '2px 20px'}}>{n}</div></div>)}
    <div style={{position: 'absolute', left: 540, top: 1200, fontFamily: F, fontWeight: 800, fontSize: 54, color: '#fff', whiteSpace: 'nowrap', transform: 'translate(-50%,-50%)'}}>VOTE 1, 2, 3 or 4 👇</div>
    <Sequence from={f(fol)}><div style={{position: 'absolute', left: 540, top: 1360, transform: `translate(-50%,-50%) scale(${press ? 0.9 : 1})`, background: R, color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 84, padding: '14px 60px', whiteSpace: 'nowrap', borderRadius: 100, boxShadow: '0 14px 0 #8a001c'}}>{t > fol + 0.7 ? 'FOLLOWING ✓' : 'FOLLOW'}</div>
      <Pill text="SEND TO A SLEEPY FRIEND 📤" x={540} y={1500} size={31} c="#fff" /></Sequence>
    <div style={{position: 'absolute', left: 30, right: 30, top: 1850, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 24, color: '#fff'}}>Clips: CamacooVideos · Kenneth Chan · mysmellycatvideos · ssbooker</div></AbsoluteFill>); };
const Stamp: React.FC<{text: string; x: number; y: number; c?: string; size?: number}> = ({text, x, y, c = R, size = 70}) => { const fr = useCurrentFrame(); const s = spring({frame: fr, fps: FPS, config: {damping: 9, stiffness: 240}});
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${2.2 - 1.2 * s}) rotate(-7deg)`, opacity: Math.min(1, s * 2), fontFamily: F, fontWeight: 800, fontSize: size, color: '#fff', background: c, border: '8px solid #fff', borderRadius: 26, padding: '0 34px', whiteSpace: 'nowrap', boxShadow: '0 14px 30px #000a'}}>{text}</div>; };
const GROUPS: number[][] = (() => { const g: number[][] = []; let c: number[] = []; W.forEach((w, i) => { c.push(i); if (/[.,?!]$/.test(w.w) || c.length >= 3) { g.push(c); c = []; } }); if (c.length) g.push(c); return g; })();
const Captions: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS;
  const gi = GROUPS.findIndex(g => t >= W[g[0]].s - 0.05 && t < W[g[g.length - 1]].e + 0.2); if (gi < 0) return null;
  const grp = GROUPS[gi]; const cur = grp.filter(i => W[i].s <= t).pop() ?? grp[0];
  const top = 1610;
  return (<div style={{position: 'absolute', left: 50, right: 50, top, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 44, fontFamily: F, fontWeight: 800, fontSize: grp.reduce((n, i) => n + W[i].w.length, 0) > 17 && t > 19.51 && t < 27.31 ? 62 : 80, lineHeight: 1.1, whiteSpace: 'nowrap', color: '#fff', WebkitTextStroke: '10px #12062B', paintOrder: 'stroke fill', textTransform: 'uppercase'}}>
    {grp.map(i => { const on = i === cur; const sp = on ? spring({frame: fr - f(W[i].s), fps: FPS, config: {damping: 8, stiffness: 220, mass: 0.5}}) : 1;
      return <span key={i} style={{display: 'inline-block', color: on ? Y : '#fff', opacity: W[i].s <= t + 0.03 ? 1 : 0, transform: `scale(${on ? 1 + 0.12 * Math.min(1, sp) : 1})`}}>{W[i].w.replace(/[.,?!]/g, '')}</span>; })}</div>); };

export const Fsu29: React.FC = () => {
  const S = (a: number, b: number, c: React.ReactNode) => <Sequence from={f(a)} durationInFrames={f(b) - f(a)}>{c}</Sequence>;
  const cuts = [T1, T2, T3, T4, T_OUT];
  return (<AbsoluteFill style={{background: INK}}>
    <Audio src={A('mix.wav')} />
    <Punch times={[11.78, 24.61, 29.52, 42.03, 54.87]}>{S(0, T1, <Hook />)}
      {S(T1, T2, <Seg a={T1} b={T2} bg="#7a4a12" num="1" name="LORD BRUTUS" who="CamacooVideos" charge="SLEEP LEVEL" verdict="WATER BED 🛏️" vc="#a8650a" vt={16.78} cuts={clip1} />)}
      {S(T2, T3, <Seg a={T2} b={T3} bg="#1f5a6b" num="2" name="THE SLEEPY KITTEN" who="Kenneth Chan" charge="SLEEP LEVEL" verdict="NEEDS A PILLOW 🛌" vc="#137a96" vt={30.76} cuts={clip2} />)}
      {S(T3, T4, <Seg a={T3} b={T4} bg="#4a2f8a" num="3" name="TOONIE AND LOONIE" who="mysmellycatvideos" charge="SLEEP LEVEL" verdict="WRONG WAY UP 🙃" vc="#5a3fd0" vt={43.87} cuts={clip3} />)}
      {S(T4, T_OUT, <Seg a={T4} b={T_OUT} bg="#6b2020" num="4" name="CALLIE" who="ssbooker" charge="SLEEP LEVEL" verdict="WIDE AWAKE 😇" vc="#b02a2a" vt={59.22} cuts={clip4} />)}
      {S(T_OUT, END, <Outro />)}</Punch>
    {cuts.map(x => <Sequence key={x} from={f(x) - 2} durationInFrames={9}><Flash /></Sequence>)}
    <Sequence from={f(34.36)} durationInFrames={f(3.2)}><Mid /></Sequence>
    <Sequence from={f(19.61)} durationInFrames={f(7.6)}><Qr /></Sequence>
    <Sequence from={f(59.22)} durationInFrames={24}><Confetti /></Sequence>
    <Logo /><Captions />
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 14, width: `${(useCurrentFrame() / FSU29_TOTAL) * 100}%`, background: `linear-gradient(90deg, ${Y}, ${P})`}} />
  </AbsoluteFill>);
};
export const FsuThumb29: React.FC = () => (<AbsoluteFill style={{background: INK}}><Bg c="#2a2470" />
  <div style={{position: 'absolute', left: 40, top: 310, width: 1000, height: 650, borderRadius: 46, overflow: 'hidden', border: `12px solid ${Y}`, boxShadow: '0 30px 60px #000c'}}><Img src={A('d6.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '40% 45%', transformOrigin: '40% 45%', transform: 'scale(1.0)', filter: 'contrast(1.08) saturate(1.15)'}} /></div>
  <div style={{position: 'absolute', left: 40, top: 980, width: 1000, height: 680, borderRadius: 46, overflow: 'hidden', border: `12px solid ${Y}`, boxShadow: '0 30px 60px #000c'}}><Img src={A('d2.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 40%', transformOrigin: '50% 40%', transform: 'scale(1.5)', filter: 'contrast(1.08) saturate(1.15)'}} /></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 118, color: Y, WebkitTextStroke: '20px #12062B', paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>GOOD NIGHT 🌙</div>
  <div style={{position: 'absolute', left: 410, top: 890, transform: 'translate(-50%,-50%) rotate(-4deg)', fontFamily: F, fontWeight: 800, fontSize: 84, color: '#fff', background: '#E0203A', borderRadius: 38, padding: '0 38px', border: '9px solid #fff', whiteSpace: 'nowrap'}}>IN HIS BOWL?! 🥣</div>
  <div style={{position: 'absolute', left: 700, top: 1590, transform: 'translate(-50%,-50%) rotate(-4deg)', fontFamily: F, fontWeight: 800, fontSize: 84, color: '#fff', background: '#1a63d8', borderRadius: 38, padding: '0 38px', border: '9px solid #fff', whiteSpace: 'nowrap'}}>OOPS... 😴</div>
  <div style={{position: 'absolute', left: 540, top: 1735, transform: 'translate(-50%,-50%)', fontFamily: F, fontWeight: 800, fontSize: 66, color: INK, background: Y, borderRadius: 34, padding: '4px 44px', whiteSpace: 'nowrap'}}>4 SLEEPY PETS</div>
</AbsoluteFill>);
