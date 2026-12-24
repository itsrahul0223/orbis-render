import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, staticFile, Audio, OffthreadVideo, Img, random} from 'remotion';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/600.css';
import words from '../../public/fsu30/words.json';
type Wd = {w: string; s: number; e: number};
const W: Wd[] = words as any;
const FPS = 30;
const END = W[W.length - 1].e + 1.3;
export const FSU30_TOTAL = Math.round(END * FPS);
const F = "'Poppins', sans-serif";
const Y = '#FFD23F', P = '#FF4D8D', V = '#7C5CFF', G = '#3DDC84', INK = '#12062B', R = '#FF0033';
const f = (s: number) => Math.round(s * FPS);
const A = (n: string) => staticFile('fsu30/' + n);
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


const T1 = 4.57, T2 = 20.62, T3 = 35.4, T4 = 48.3, T_OUT = 65.35;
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
  return (<AbsoluteFill><Bg c={bg} /><Head small={'MIRROR ' + num} text={name} /><Frame cuts={cuts} start={a} end={b} y={340} h={900} cam={'MIRROR ' + num} /><Cred who={who} top={1256} />
    <CaseFile charge={charge} label={cuts[i].label} since={f(cuts[i].t) - f(a)} n={i} total={cuts.length} />
    <Sequence from={0} durationInFrames={24}><Stamp text={'MIRROR ' + num} x={330} y={1140} c={R} size={86} /></Sequence>
    <Sequence from={f(vt) - f(a)}><Stamp text={verdict} x={560} y={1120} c={vc} size={96} /></Sequence></AbsoluteFill>); };
const clip1: C16[] = [
  {t: 4.57, file: 'mlab.mp4', from: 4.2, rate: 0.917, p: 0.15, q: 0.4, z: 1.1, label: '🐕 Hello, Labrador'},
  {t: 5.66, file: 'mlab.mp4', from: 9.0, rate: 0.923, p: 0.25, q: 0.55, z: 1.1, label: '👋 This is Buddy'},
  {t: 6.96, file: 'mlab.mp4', from: 12.6, rate: 0.628, p: 0.35, q: 0.4, z: 1.1, label: '🪞 A mirror!'},
  {t: 8.95, file: 'mlabb.mp4', from: 4.1, rate: 1.25, p: 0.42, q: 0.4, z: 1.05, label: '😮 Another dog!'},
  {t: 10.08, file: 'mlabb.mp4', from: 19.0, rate: 0.99, p: 0.35, q: 0.5, z: 1.1, label: '👃 Sniff sniff'},
  {t: 12.1, file: 'mlabb.mp4', from: 25.0, rate: 0.899, p: 0.4, q: 0.45, z: 1.4, label: '👃 Same nose'},
  {t: 13.88, file: 'mlabb.mp4', from: 36.0, rate: 0.876, p: 0.42, q: 0.45, z: 1.2, label: '🔵 Same blue collar'},
  {t: 15.82, file: 'mlabb.mp4', from: 41.0, rate: 1.105, p: 0.5, q: 0.5, z: 1.05, label: '🤔 Thinking'},
  {t: 17.63, file: 'mlabb.mp4', from: 49.2, rate: 1.25, p: 0.38, q: 0.35, z: 1.2, label: '👆 Up there?'},
  {t: 19.44, file: 'mlabb.mp4', from: 54.0, rate: 1.25, p: 0.4, q: 0.45, z: 1.05, label: '🤷 Nobody there'}];
const clip2: C16[] = [
  {t: 20.62, file: 'mkit.mp4', from: 0, rate: 0.833, p: 0.42, q: 0.6, z: 1.3, label: '🐈 Hello, kitten'},
  {t: 21.7, file: 'mkitb.mp4', from: 5.0, rate: 1.005, p: 0.42, q: 0.45, z: 1.4, label: '😾 A rival!'},
  {t: 23.69, file: 'mkit.mp4', from: 0.95, rate: 0.587, p: 0.42, q: 0.4, z: 1.4, label: '🥊 Paws up!'},
  {t: 25.48, file: 'mkit.mp4', from: 3.2, rate: 0.8, p: 0.4, q: 0.45, z: 1.0, label: '🚀 He jumps'},
  {t: 26.48, file: 'mkit.mp4', from: 4.05, rate: 0.5, p: 0.45, q: 0.4, z: 1.0, label: '🪞 It jumps too'},
  {t: 28.38, file: 'mkit.mp4', from: 5.5, rate: 1.048, p: 0.42, q: 0.5, z: 1.6, label: '🫸 Push'},
  {t: 29.43, file: 'mkit.mp4', from: 6.7, rate: 1.119, p: 0.42, q: 0.5, z: 1.6, label: '🫷 Push back!'},
  {t: 30.77, file: 'mkitb.mp4', from: 23.6, rate: 1.25, p: 0.38, q: 0.6, z: 1.2, label: '🥷 Sneaky walk'},
  {t: 32.41, file: 'mkitb.mp4', from: 26.2, rate: 0.915, p: 0.42, q: 0.4, z: 1.0, label: '🦸 Flying attack!'},
  {t: 34.05, file: 'mkitb.mp4', from: 31.0, rate: 1.185, p: 0.35, q: 0.5, z: 1.0, label: '🤝 A draw'}];
const clip3: C16[] = [
  {t: 35.4, file: 'mpar.mp4', from: 0, rate: 0.94, p: 0.5, q: 0.45, z: 1.1, label: '🦜 Hello, parrot'},
  {t: 36.57, file: 'mpar.mp4', from: 1.2, rate: 0.936, p: 0.55, q: 0.45, z: 1.1, label: '🤝 A new friend'},
  {t: 38.6, file: 'mpar.mp4', from: 7.0, rate: 1.029, p: 0.5, q: 0.6, z: 1.1, label: '🗣️ Blah blah blah'},
  {t: 40.35, file: 'mpar.mp4', from: 12.0, rate: 0.939, p: 0.6, q: 0.6, z: 1.4, label: '🤐 Says nothing'},
  {t: 42.16, file: 'mparb.mp4', from: 6.6, rate: 1.071, p: 0.6, q: 0.45, z: 1.1, label: '🔍 Behind the mirror?'},
  {t: 44.4, file: 'mparb.mp4', from: 9.2, rate: 1.25, p: 0.6, q: 0.45, z: 1.3, label: '🤷 Nobody there'},
  {t: 45.95, file: 'mparb.mp4', from: 17.0, rate: 0.917, p: 0.55, q: 0.45, z: 1.1, label: '😌 Never mind'},
  {t: 47.04, file: 'mparb.mp4', from: 18.2, rate: 1.25, p: 0.55, q: 0.5, z: 1.2, label: '💋 One big kiss!'}];
const clip4: C16[] = [
  {t: 48.3, file: 'mcata.mp4', from: 2.4, rate: 0.973, p: 0.2, q: 0.5, z: 1.15, label: '🐈 The last one'},
  {t: 49.43, file: 'mcata.mp4', from: 3.6, rate: 0.714, p: 0.2, q: 0.5, z: 1.25, label: '👋 This is Yumi'},
  {t: 50.69, file: 'mcata.mp4', from: 5.0, rate: 0.965, p: 0.32, q: 0.5, z: 1.1, label: '💻 A cat in the laptop!'},
  {t: 52.97, file: 'mcatb.mp4', from: 1.0, rate: 1.101, p: 0.5, q: 0.4, z: 1.05, label: '👀 She stares'},
  {t: 54.06, file: 'mcatb.mp4', from: 4.0, rate: 1.045, p: 0.6, q: 0.35, z: 1.4, label: '👀 It stares back'},
  {t: 55.4, file: 'mcatb.mp4', from: 14.0, rate: 1.053, p: 0.4, q: 0.5, z: 1.05, label: '📈 Back goes up'},
  {t: 56.92, file: 'mcatb.mp4', from: 27.0, rate: 1.25, p: 0.4, q: 0.5, z: 1.1, label: '👣 One step back'},
  {t: 58.22, file: 'mcatb.mp4', from: 34.6, rate: 1.124, p: 0.35, q: 0.55, z: 1.1, label: '⚠️ The chair is ending'},
  {t: 60.89, file: 'mcatb.mp4', from: 39.05, rate: 0.632, p: 0.05, q: 0.6, z: 1.0, label: '😱 OH NO!'},
  {t: 61.76, file: 'mcatb.mp4', from: 39.7, rate: 0.567, p: 0.5, q: 0.5, z: 1.0, label: '🪑 Bye bye, Yumi'},
  {t: 63.17, file: 'mcata.mp4', from: 9.0, rate: 0.917, p: 0.25, q: 0.5, z: 1.15, label: '✅ She is fine'}];
const Hook: React.FC = () => { const fr = useCurrentFrame(); const ts = [0, 0.86, 1.42, 2.76];
  const cuts: C16[] = [
    {t: ts[0], file: 'd1.jpg', from: 0, p: 0.5, q: 0.4, z: 1.05, label: '', img: true},
    {t: ts[1], file: 'd2.jpg', from: 0, p: 0.42, q: 0.5, z: 1.02, label: '', img: true},
    {t: ts[2], file: 'd3.jpg', from: 0, p: 0.55, q: 0.6, z: 1.1, label: '', img: true},
    {t: ts[3], file: 'd4.jpg', from: 0, p: 0.5, q: 0.5, z: 1.1, label: '', img: true}];
  return (<AbsoluteFill><Bg c="#14508f" /><Frame cuts={cuts} start={0} end={T1} y={520} h={950} cam="MIRROR CAM" />
    <Pill text="WAIT FOR NUMBER 4 😂" x={540} y={200} c="#fff" size={58} d={-20} />
    <div style={{...big(268, Y, 96), transform: `scale(${pop(fr, -8)})`}}>4 PETS VS MIRROR</div>
    {[1, 2, 3, 4].map(n => <Sequence key={n} from={f(ts[n - 1])}><Pill text={String(n)} x={150 + n * 156} y={1545} size={56} c={[P, G, Y, '#fff'][n - 1]} /></Sequence>)}
  </AbsoluteFill>); };
const Outro: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const fol = 67.21 - T_OUT; const press = t > fol + 0.5 && t < fol + 0.75;
  return (<AbsoluteFill><Bg c="#14508f" /><Pill text="WHO LOST?" x={540} y={200} size={66} />
    {([['d1.jpg', '1 · BUDDY', 45, 1.0], ['d2.jpg', '2 · THE KITTEN', 62, 1.3], ['d3.jpg', '3 · THE PARROT', 55, 1.1], ['d6.jpg', '4 · YUMI', 22, 1.2]] as [string, string, number, number][]).map(([file, n, px, z], i) => <div key={i} style={{position: 'absolute', left: 50 + (i % 2) * 500, top: 290 + Math.floor(i / 2) * 420, width: 480, height: 400, borderRadius: 34, overflow: 'hidden', border: `8px solid ${[P, G, Y, '#fff'][i]}`, transform: `scale(${pop(fr, i * 3)}) rotate(${(i % 2 ? 1 : -1) * 1.2}deg)`}}>
      <Img src={A(file)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${px}% 52%`, transformOrigin: `${px}% ${[45, 50, 55, 50][i]}%`, transform: `scale(${z + fr * 0.0006})`}} />
      <div style={{position: 'absolute', left: 16, bottom: 12, fontFamily: F, fontWeight: 800, fontSize: 40, color: INK, background: Y, borderRadius: 18, padding: '2px 20px'}}>{n}</div></div>)}
    <div style={{position: 'absolute', left: 540, top: 1200, fontFamily: F, fontWeight: 800, fontSize: 54, color: '#fff', whiteSpace: 'nowrap', transform: 'translate(-50%,-50%)'}}>VOTE 1, 2, 3 or 4 👇</div>
    <Sequence from={f(fol)}><div style={{position: 'absolute', left: 540, top: 1360, transform: `translate(-50%,-50%) scale(${press ? 0.9 : 1})`, background: R, color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 84, padding: '14px 60px', whiteSpace: 'nowrap', borderRadius: 100, boxShadow: '0 14px 0 #8a001c'}}>{t > fol + 0.7 ? 'FOLLOWING ✓' : 'FOLLOW'}</div>
      <Pill text="SEND TO A MIRROR LOVER 📤" x={540} y={1500} size={31} c="#fff" /></Sequence>
    <div style={{position: 'absolute', left: 30, right: 30, top: 1850, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 24, color: '#fff'}}>Clips: Furry Friend · Holley Muraco · Pablo 2.0 · pluscachangeable</div></AbsoluteFill>); };
const Stamp: React.FC<{text: string; x: number; y: number; c?: string; size?: number}> = ({text, x, y, c = R, size = 70}) => { const fr = useCurrentFrame(); const s = spring({frame: fr, fps: FPS, config: {damping: 9, stiffness: 240}});
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${2.2 - 1.2 * s}) rotate(-7deg)`, opacity: Math.min(1, s * 2), fontFamily: F, fontWeight: 800, fontSize: size, color: '#fff', background: c, border: '8px solid #fff', borderRadius: 26, padding: '0 34px', whiteSpace: 'nowrap', boxShadow: '0 14px 30px #000a'}}>{text}</div>; };
const GROUPS: number[][] = (() => { const g: number[][] = []; let c: number[] = []; W.forEach((w, i) => { c.push(i); if (/[.,?!]$/.test(w.w) || c.length >= 3) { g.push(c); c = []; } }); if (c.length) g.push(c); return g; })();
const Captions: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS;
  const gi = GROUPS.findIndex(g => t >= W[g[0]].s - 0.05 && t < W[g[g.length - 1]].e + 0.2); if (gi < 0) return null;
  const grp = GROUPS[gi]; const cur = grp.filter(i => W[i].s <= t).pop() ?? grp[0];
  const top = 1610;
  return (<div style={{position: 'absolute', left: 50, right: 50, top, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 44, fontFamily: F, fontWeight: 800, fontSize: grp.reduce((n, i) => n + W[i].w.length, 0) > 17 && t > 21.92 && t < 29.72 ? 62 : 80, lineHeight: 1.1, whiteSpace: 'nowrap', color: '#fff', WebkitTextStroke: '10px #12062B', paintOrder: 'stroke fill', textTransform: 'uppercase'}}>
    {grp.map(i => { const on = i === cur; const sp = on ? spring({frame: fr - f(W[i].s), fps: FPS, config: {damping: 8, stiffness: 220, mass: 0.5}}) : 1;
      return <span key={i} style={{display: 'inline-block', color: on ? Y : '#fff', opacity: W[i].s <= t + 0.03 ? 1 : 0, transform: `scale(${on ? 1 + 0.12 * Math.min(1, sp) : 1})`}}>{W[i].w.replace(/[.,?!]/g, '')}</span>; })}</div>); };

export const Fsu30: React.FC = () => {
  const S = (a: number, b: number, c: React.ReactNode) => <Sequence from={f(a)} durationInFrames={f(b) - f(a)}>{c}</Sequence>;
  const cuts = [T1, T2, T3, T4, T_OUT];
  return (<AbsoluteFill style={{background: INK}}>
    <Audio src={A('mix.wav')} />
    <Punch times={[8.95, 23.69, 32.41, 47.04, 60.89]}>{S(0, T1, <Hook />)}
      {S(T1, T2, <Seg a={T1} b={T2} bg="#7a4a12" num="1" name="BUDDY" who="Furry Friend" charge="CONFUSION" verdict="TWO BUDDIES? 🐶" vc="#a8650a" vt={19.64} cuts={clip1} />)}
      {S(T2, T3, <Seg a={T2} b={T3} bg="#1f5a6b" num="2" name="THE BOXING KITTEN" who="Holley Muraco" charge="CONFUSION" verdict="IT IS A DRAW 🥊" vc="#137a96" vt={34.15} cuts={clip2} />)}
      {S(T3, T4, <Seg a={T3} b={T4} bg="#1d6b2f" num="3" name="THE PARROT" who="Pablo 2.0" charge="CONFUSION" verdict="BEST FRIENDS 💋" vc="#1d8b3f" vt={47.44} cuts={clip3} />)}
      {S(T4, T_OUT, <Seg a={T4} b={T_OUT} bg="#6b2020" num="4" name="YUMI" who="pluscachangeable" charge="CONFUSION" verdict="MIRROR WINS 🏆" vc="#b02a2a" vt={61.86} cuts={clip4} />)}
      {S(T_OUT, END, <Outro />)}</Punch>
    {cuts.map(x => <Sequence key={x} from={f(x) - 2} durationInFrames={9}><Flash /></Sequence>)}
    <Sequence from={f(36.60)} durationInFrames={f(3.2)}><Mid /></Sequence>
    <Sequence from={f(22.02)} durationInFrames={f(7.6)}><Qr /></Sequence>
    <Sequence from={f(61.86)} durationInFrames={24}><Confetti /></Sequence>
    <Logo /><Captions />
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 14, width: `${(useCurrentFrame() / FSU30_TOTAL) * 100}%`, background: `linear-gradient(90deg, ${Y}, ${P})`}} />
  </AbsoluteFill>);
};
export const FsuThumb30: React.FC = () => (<AbsoluteFill style={{background: INK}}><Bg c="#14508f" />
  <div style={{position: 'absolute', left: 40, top: 310, width: 1000, height: 650, borderRadius: 46, overflow: 'hidden', border: `12px solid ${Y}`, boxShadow: '0 30px 60px #000c'}}><Img src={A('d2.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '45% 50%', transformOrigin: '45% 50%', transform: 'scale(1.3)', filter: 'contrast(1.08) saturate(1.15)'}} /></div>
  <div style={{position: 'absolute', left: 40, top: 980, width: 1000, height: 680, borderRadius: 46, overflow: 'hidden', border: `12px solid ${Y}`, boxShadow: '0 30px 60px #000c'}}><Img src={A('d1.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '45% 40%', transformOrigin: '45% 40%', transform: 'scale(1.0)', filter: 'contrast(1.08) saturate(1.15)'}} /></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 118, color: Y, WebkitTextStroke: '20px #12062B', paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>HELLO, ME 🪞</div>
  <div style={{position: 'absolute', left: 410, top: 890, transform: 'translate(-50%,-50%) rotate(-4deg)', fontFamily: F, fontWeight: 800, fontSize: 84, color: '#fff', background: '#E0203A', borderRadius: 38, padding: '0 38px', border: '9px solid #fff', whiteSpace: 'nowrap'}}>WHO IS THAT?! 😾</div>
  <div style={{position: 'absolute', left: 700, top: 1590, transform: 'translate(-50%,-50%) rotate(-4deg)', fontFamily: F, fontWeight: 800, fontSize: 84, color: '#fff', background: '#1a63d8', borderRadius: 38, padding: '0 38px', border: '9px solid #fff', whiteSpace: 'nowrap'}}>SAME DOG?! 😮</div>
  <div style={{position: 'absolute', left: 540, top: 1735, transform: 'translate(-50%,-50%)', fontFamily: F, fontWeight: 800, fontSize: 66, color: INK, background: Y, borderRadius: 34, padding: '4px 44px', whiteSpace: 'nowrap'}}>4 PETS VS MIRROR</div>
</AbsoluteFill>);
