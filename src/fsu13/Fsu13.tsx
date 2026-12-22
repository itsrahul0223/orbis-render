import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, staticFile, Audio, OffthreadVideo, Img, random} from 'remotion';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/600.css';
import words from '../../public/fsu13/words.json';
type Wd = {w: string; s: number; e: number};
const W: Wd[] = words as any;
const FPS = 30;
const END = W[W.length - 1].e + 1.3;
export const FSU13_TOTAL = Math.round(END * FPS);
const F = "'Poppins', sans-serif";
const Y = '#FFD23F', P = '#FF4D8D', V = '#7C5CFF', G = '#3DDC84', INK = '#12062B', R = '#FF0033';
const f = (s: number) => Math.round(s * FPS);
const A = (n: string) => staticFile('fsu13/' + n);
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
const Qr: React.FC = () => { const fr = useCurrentFrame(); return (<div style={{position: 'absolute', right: 30, top: 1760, transform: `translateX(${(1 - pop(fr, 2)) * 500}px)`, background: '#fff', borderRadius: 22, padding: 10, display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 8px 0 #0006'}}><Img src={A('qr.png')} style={{width: 140, height: 140}} /><div style={{fontFamily: F, fontWeight: 800, fontSize: 26, color: INK, lineHeight: 1.15, width: 200}}>Lumina Care<br /><span style={{fontWeight: 600, fontSize: 21}}>free health tips on WhatsApp</span></div></div>); };
const Punch: React.FC<{times: number[]; children: React.ReactNode}> = ({times, children}) => { const fr = useCurrentFrame(); const k = times.reduce((m, x) => { const d = fr - f(x); return d >= 0 && d < 9 ? Math.max(m, 1 - d / 9) : m; }, 0);
  return <AbsoluteFill style={{transform: `scale(${1 + 0.05 * k}) translate(${Math.sin(fr * 2.6) * 14 * k}px, ${Math.cos(fr * 3.1) * 10 * k}px)`}}>{children}</AbsoluteFill>; };
const Burst: React.FC<{kind: string}> = ({kind}) => { const fr = useCurrentFrame(); return <AbsoluteFill>{[0, 1, 2, 3, 4].map(i => { const s2 = pop(fr, i * 2); const x = 130 + i * 205 + Math.sin((fr + i * 9) / 5) * 24; const y = 1780 - fr * (9 + i * 2); return <div key={i} style={{position: 'absolute', left: x - 50, top: y, fontFamily: F, fontWeight: 800, fontSize: 96 + (i % 2) * 30, color: [Y, P, '#fff', G, Y][i], WebkitTextStroke: '10px #12062B', paintOrder: 'stroke fill', transform: `scale(${s2}) rotate(${(i - 2) * 9 + Math.sin(fr / 4 + i) * 10}deg)`, opacity: interpolate(fr, [18, 30], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>{kind}</div>; })}</AbsoluteFill>; };
const Flash: React.FC = () => { const fr = useCurrentFrame(); return <AbsoluteFill style={{background: '#FFF4D6', opacity: interpolate(fr, [0, 2, 8], [0, 0.6, 0], {extrapolateRight: 'clamp'}), mixBlendMode: 'screen'}} />; };


const T_HEAD = at('so', 0, 7) - 0.12;
const T_NECK = at('but', T_HEAD, 13.9) - 0.12;
const T_EARS = at('now', T_NECK, 21.1) - 0.12;
const T_CALM = at('lip', T_EARS, 25.1) - 0.12;
const T_OUT = at('follow', T_CALM, 30.2) - 0.15;
const Credit: React.FC<{top?: number}> = ({top = 1140}) => <div style={{position: 'absolute', left: 54, top, fontFamily: F, fontWeight: 600, fontSize: 28, color: '#fff', background: '#000b', borderRadius: 14, padding: '5px 18px'}}>Clip: Get Busy Living · YouTube</div>;
type Cut = {t: number; from: number; p: number; q: number; z: number; rate?: number};
const CutView: React.FC<{file: string; c: Cut; d: number; w: number; h: number}> = ({file, c, d, w, h}) => { const fr = useCurrentFrame(); const z = c.z * (1 + 0.07 * fr / d); const bh = Math.max(h, w * 9 / 16), bw = bh * 16 / 9;
  const left = Math.min(0, Math.max(w - bw * z, w / 2 - c.p * bw * z)), top = Math.min(0, Math.max(h - bh * z, h / 2 - c.q * bh * z));
  return <div style={{position: 'absolute', left, top, width: bw * z, height: bh * z}}><OffthreadVideo src={A(file)} startFrom={f(c.from)} playbackRate={c.rate ?? 1} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>; };
const Box: React.FC<{file: string; start: number; end: number; cuts: Cut[]; y?: number; h?: number}> = ({file, start, end, cuts, y = 350, h = 760}) => (
  <div style={{position: 'absolute', left: 30, top: y, width: 1020, height: h, overflow: 'hidden', borderRadius: 44, border: `8px solid ${Y}`, boxShadow: `0 30px 70px #000c, 0 0 50px ${V}88`, background: '#000'}}>
    {cuts.map((c, i) => { const next = i + 1 < cuts.length ? cuts[i + 1].t : end; const d = Math.max(1, f(next - c.t)); return <Sequence key={i} from={f(c.t - start)} durationInFrames={d}><CutView file={file} c={c} d={d} w={1004} h={h - 16} /></Sequence>; })}
  </div>);

const Card: React.FC<{title: string; c: string; still?: boolean; children: React.ReactNode}> = ({title, c, still, children}) => { const fr = useCurrentFrame(); const s = still ? 1 : spring({frame: fr - 3, fps: FPS, config: {damping: 13}});
  return <div style={{position: 'absolute', left: 90, top: 1225, width: 900, height: 330, background: '#FFF8E1', borderRadius: 34, overflow: 'hidden', transform: `translateY(${(1 - s) * 600}px) rotate(-1.2deg)`, boxShadow: '0 16px 0 #0007', fontFamily: F, color: INK}}>
    <div style={{position: 'absolute', left: 40, top: 14, fontWeight: 800, fontSize: 36, color: c, letterSpacing: 3}}>{title}</div>{children}</div>; };
const Head: React.FC<{small: string; text: string; c?: string}> = ({small, text, c = Y}) => (<><Pill text={small} x={540} y={170} size={40} c="#fff" /><Pill text={text} x={540} y={258} size={70} c={c} fg={c === R ? '#fff' : INK} d={4} rot={2} /></>);
const Face: React.FC<{x: number; y: number; s?: number; sad?: boolean}> = ({x, y, s = 1, sad}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cx={-78} cy={5} rx={32} ry={72} fill="#b9772f" stroke={INK} strokeWidth={6} transform={`rotate(${sad ? 38 : 18} -78 -30)`} /><ellipse cx={78} cy={5} rx={32} ry={72} fill="#b9772f" stroke={INK} strokeWidth={6} transform={`rotate(${sad ? -38 : -18} 78 -30)`} />
  <circle r={80} fill="#f0c27a" stroke={INK} strokeWidth={7} />
  {sad ? <path d="M-46 -20 q16 16 32 0 M14 -20 q16 16 32 0" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /> : <><circle cx={-30} cy={-20} r={12} fill={INK} /><circle cx={30} cy={-20} r={12} fill={INK} /></>}
  <ellipse cy={18} rx={22} ry={16} fill={INK} /><path d={sad ? 'M-30 52 Q0 40 30 52' : 'M-30 44 Q0 66 30 44'} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /></g>;



const big = (top: number, c = Y, size = 112): React.CSSProperties => ({position: 'absolute', left: 0, right: 0, top, textAlign: 'center', fontFamily: F, fontWeight: 800, color: c, fontSize: size, lineHeight: 1.4, textShadow: '0 12px 0 #000a', whiteSpace: 'nowrap'});
const Panel: React.FC<{children: React.ReactNode; h?: number; top?: number}> = ({children, h = 700, top = 880}) => { const fr = useCurrentFrame(); return <div style={{position: 'absolute', left: 60, top, width: 960, height: h, borderRadius: 46, background: '#FFF8E1', boxShadow: '0 18px 0 #0007', transform: `scale(${pop(fr, 2)})`, fontFamily: F, fontWeight: 800, color: INK}}>{children}</div>; };
const Row: React.FC<{icon: string; text: string; on: boolean; y: number; c?: string}> = ({icon, text, on, y, c = Y}) => <div style={{position: 'absolute', left: 40, right: 40, top: y, height: 116, display: 'flex', alignItems: 'center', gap: 30, paddingLeft: 30, borderRadius: 30, background: on ? c : '#eee8d8', opacity: on ? 1 : 0.35, fontSize: 56, transform: `scale(${on ? 1 : 0.95})`}}><span style={{fontSize: 68}}>{icon}</span>{text}</div>;
const Hook: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const n = at('new', 0, 2.5), th = at('fifty', 0, 4.7);
  return (<AbsoluteFill><Bg c="#1b2a7a" /><Box file="a.mp4" start={0} end={T_HEAD} y={480} h={870} cuts={[{t: 0, from: 2.5, p: 0.48, q: 0.5, z: 1.1}, {t: n - 0.15, from: 0.2, p: 0.4, q: 0.55, z: 1.5, rate: 0.8}, {t: th - 0.3, from: 6.0, p: 0.5, q: 0.5, z: 1.05}]} />
    <Pill text={t < n - 0.15 ? 'CAT OWNERS 👀' : 'NEW 2026 STUDY 🔬'} x={540} y={200} c="#fff" size={60} d={-20} />
    <div style={{...big(265, Y, 88), transform: `scale(${pop(fr, -8)})`}}>{t < th - 0.3 ? 'NOT ALWAYS LOVE' : '53 TWO-CAT HOMES'}</div><Credit top={1370} />
    <Sequence from={f(0.4)} durationInFrames={f(2.2)}><Stamp text="👅 LOVE?" x={780} y={520} c={R} size={80} /></Sequence></AbsoluteFill>); };
const Licks: React.FC = () => { const a = T_HEAD, b = T_NECK; const fr = useCurrentFrame(); const t = a + fr / FPS; const hd = at('head', a, a + 1.7), ea = at('ears', a, a + 2.1), bo = at('bonding', a, a + 3.5), sa = at('sitting', a, a + 4.3);
  return (<AbsoluteFill><Bg c="#0f5c6b" /><Head small="WATCH THE TONGUE" text={t < bo - 0.2 ? 'WHERE DOES IT GO?' : 'OFTEN BONDING 💛'} />
    <Box file="a.mp4" start={a} end={b} y={340} h={620} cuts={[{t: a, from: 1.0, p: 0.45, q: 0.5, z: 1.15, rate: 0.8}, {t: hd - 0.2, from: 4.0, p: 0.4, q: 0.55, z: 1.55, rate: 0.6}, {t: sa - 0.2, from: 6.0, p: 0.5, q: 0.5, z: 1.05, rate: 0.6}]} /><Credit top={980} />
    <Panel top={1045} h={500}><Row icon="🐱" text="Head" on={t > hd - 0.15} y={40} c="#9df0bd" /><Row icon="👂" text="Ears" on={t > ea - 0.15} y={190} c="#9df0bd" /><Row icon="🪞" text="Same pose" on={t > sa - 0.15} y={340} c="#9df0bd" /></Panel></AbsoluteFill>); };
const Neck: React.FC = () => { const a = T_NECK, b = T_EARS; const fr = useCurrentFrame(); const t = a + fr / FPS; const nk = at('neck', a, a + 1.4), pl = at('playtime', a, a + 3.8), sp = at('or', a + 3, a + 5.1);
  return (<AbsoluteFill><Bg c="#8a0018" /><Head small="BUT WAIT ✋" text={t < nk - 0.2 ? 'WHEN IT MOVES...' : 'NECK IS DIFFERENT'} />
    <Box file="b.mp4" start={a} end={b} y={340} h={700} cuts={[{t: a, from: 1.0, p: 0.45, q: 0.5, z: 1.1}, {t: nk - 0.15, from: 11.0, p: 0.45, q: 0.45, z: 1.55, rate: 0.6}, {t: pl - 0.15, from: 4.0, p: 0.5, q: 0.5, z: 1.15, rate: 0.8}, {t: sp - 0.1, from: 13.5, p: 0.45, q: 0.45, z: 1.3, rate: 0.7}]} /><Credit top={1060} />
    <Panel top={1125} h={450}><Row icon="🤼" text="Playtime coming" on={t > pl - 0.15} y={90} /><Row icon="🛋️" text="Wants that spot" on={t > sp - 0.1} y={260} /></Panel></AbsoluteFill>); };
const Ears: React.FC = () => { const a = T_EARS, b = T_CALM; const fr = useCurrentFrame(); const t = a + fr / FPS; const fl = at('flatten', a, a + 1.4), sw = at('swipe', a, a + 2.4), bt = at('bite', a, a + 2.9);
  return (<AbsoluteFill><Bg c="#a8501b" /><Head small="NOW CHECK" text="THE EARS 👂" />
    <Box file="c.mp4" start={a} end={b} y={340} h={700} cuts={[{t: a, from: 2.0, p: 0.55, q: 0.4, z: 1.35, rate: 0.7}, {t: sw - 0.2, from: 5.0, p: 0.5, q: 0.5, z: 1.15, rate: 0.8}]} /><Credit top={1060} />
    <Panel top={1125} h={450}><Row icon="⚠️" text="Flat ears" on={t > fl - 0.15} y={40} c="#ffb3b3" /><Row icon="🐾" text="A swipe next?" on={t > sw - 0.15} y={175} c="#ffb3b3" /><Row icon="🦷" text="Or a bite" on={t > bt - 0.15} y={310} c="#ffb3b3" /></Panel></AbsoluteFill>); };
const Calm: React.FC = () => { const a = T_CALM, b = T_OUT; const fr = useCurrentFrame(); const t = a + fr / FPS; const hd = at('head', a, a + 0.7), rl = at('two', a, a + 3);
  return (<AbsoluteFill><Bg c="#4a1b8f" /><Head small={t < rl - 0.2 ? 'ALSO WATCH FOR' : 'BOTH RELAXED?'} text={t < rl - 0.2 ? 'STRESS SIGNS' : 'LET THEM BE 😌'} />
    <Box file="d.mp4" start={a} end={b} y={340} h={700} cuts={[{t: a, from: 2.5, p: 0.5, q: 0.45, z: 1.35, rate: 0.7}, {t: rl - 0.15, from: 0.2, p: 0.45, q: 0.5, z: 1.05, rate: 0.8}]} /><Credit top={1060} />
    <Panel top={1125} h={450}><Row icon="👅" text="Lip licking" on={t > a + 0.1} y={40} /><Row icon="↔️" text="Head shaking" on={t > hd - 0.15} y={175} /><Row icon="💛" text="Relaxed: leave them" on={t > rl - 0.15} y={310} c="#9df0bd" /></Panel></AbsoluteFill>); };
const Outro: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const say = at('send', T_OUT, T_OUT + 1.4) - T_OUT; const press = t > 0.9 && t < 1.15;
  return (<AbsoluteFill><Bg c="#8a1f3c" /><Pill text="SEND THIS 📤" x={540} y={200} size={84} />
    <div style={{position: 'absolute', left: 540, top: 380, transform: `translate(-50%,-50%) scale(${pop(fr, 2) * (press ? 0.9 : 1)})`, background: R, color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 90, padding: '16px 60px', whiteSpace: 'nowrap', borderRadius: 100, boxShadow: '0 14px 0 #8a001c'}}>{t > 1.1 ? 'FOLLOWING ✓' : 'FOLLOW'}</div>
    <div style={{position: 'absolute', left: 70, top: 500, width: 940, borderRadius: 44, background: '#fff', padding: '26px 0', textAlign: 'center', fontFamily: F, fontWeight: 800, color: INK, fontSize: 58, lineHeight: 1.35, transform: `scale(${pop(fr, f(say))})`}}>Does your cat lick<br />then bite? 😼<br /><span style={{color: R}}>COMMENT 👇</span></div>
    <Box file="a.mp4" start={T_OUT} end={END} y={1210} h={520} cuts={[{t: T_OUT, from: 2.0, p: 0.45, q: 0.5, z: 1.0, rate: 0.8}]} /><Credit top={1750} /></AbsoluteFill>); };
const Stamp: React.FC<{text: string; x: number; y: number; c?: string; size?: number}> = ({text, x, y, c = R, size = 70}) => { const fr = useCurrentFrame(); const s = spring({frame: fr, fps: FPS, config: {damping: 9, stiffness: 240}});
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${2.2 - 1.2 * s}) rotate(-7deg)`, opacity: Math.min(1, s * 2), fontFamily: F, fontWeight: 800, fontSize: size, color: '#fff', background: c, border: '8px solid #fff', borderRadius: 26, padding: '0 34px', whiteSpace: 'nowrap', boxShadow: '0 14px 30px #000a'}}>{text}</div>; };
const GROUPS: number[][] = (() => { const g: number[][] = []; let c: number[] = []; W.forEach((w, i) => { c.push(i); if (/[.,?!]$/.test(w.w) || c.length >= 3) { g.push(c); c = []; } }); if (c.length) g.push(c); return g; })();
const Captions: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS;
  const gi = GROUPS.findIndex(g => t >= W[g[0]].s - 0.05 && t < W[g[g.length - 1]].e + 0.2); if (gi < 0) return null;
  const grp = GROUPS[gi]; const cur = grp.filter(i => W[i].s <= t).pop() ?? grp[0];
  const top = t >= T_OUT ? 1110 : 1620;
  return (<div style={{position: 'absolute', left: 50, right: 50, top, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 44, fontFamily: F, fontWeight: 800, fontSize: 80, lineHeight: 1.1, color: '#fff', WebkitTextStroke: '10px #12062B', paintOrder: 'stroke fill', textTransform: 'uppercase'}}>
    {grp.map(i => { const on = i === cur; const sp = on ? spring({frame: fr - f(W[i].s), fps: FPS, config: {damping: 8, stiffness: 220, mass: 0.5}}) : 1;
      return <span key={i} style={{display: 'inline-block', color: on ? Y : '#fff', opacity: W[i].s <= t + 0.03 ? 1 : 0, transform: `scale(${on ? 1 + 0.12 * Math.min(1, sp) : 1})`}}>{W[i].w.replace(/[.,?!]/g, '')}</span>; })}</div>); };

export const Fsu13: React.FC = () => {
  const S = (a: number, b: number, C: React.FC) => <Sequence from={f(a)} durationInFrames={f(b) - f(a)}><C /></Sequence>;
  const cuts = [T_HEAD, T_NECK, T_EARS, T_CALM, T_OUT];
  return (<AbsoluteFill style={{background: INK}}>
    <Audio src={A('mix.wav')} />
    <Punch times={[at('love', 0, 1.6), at('head', T_HEAD, 8.7), at('neck', T_NECK, 15.3), at('flatten', T_EARS, 22.5), at('two', T_CALM, 28)]}>{S(0, T_HEAD, Hook)}{S(T_HEAD, T_NECK, Licks)}{S(T_NECK, T_EARS, Neck)}{S(T_EARS, T_CALM, Ears)}{S(T_CALM, T_OUT, Calm)}{S(T_OUT, END, Outro)}</Punch>
    {cuts.map(x => <Sequence key={x} from={f(x) - 2} durationInFrames={9}><Flash /></Sequence>)}
    <Sequence from={f(T_HEAD + 3.0)} durationInFrames={f(3.0)}><Mid /></Sequence>
    <Sequence from={f(T_HEAD + 0.3)} durationInFrames={f(7)}><Qr /></Sequence>
    <Sequence from={f(at('love', 0, 1.6))} durationInFrames={24}><Confetti /></Sequence>
    <Logo /><Captions />
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 14, width: `${(useCurrentFrame() / FSU13_TOTAL) * 100}%`, background: `linear-gradient(90deg, ${Y}, ${P})`}} />
  </AbsoluteFill>);
};
export const FsuThumb13: React.FC = () => (<AbsoluteFill style={{background: INK}}><Bg c="#155ea8" />
  <div style={{position: 'absolute', left: 30, top: 470, width: 1020, height: 1100, overflow: 'hidden', borderRadius: 50, border: `14px solid ${Y}`, boxShadow: '0 30px 60px #000c'}}><CutView file="a.mp4" c={{t: 0, from: 5.2, p: 0.5, q: 0.52, z: 1.05}} d={1000} w={992} h={1072} /></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 140, color: Y, WebkitTextStroke: '18px #12062B', paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>CAT LICKS?</div>
  <div style={{position: 'absolute', left: 540, top: 380, transform: 'translate(-50%,-50%) rotate(-4deg)', fontFamily: F, fontWeight: 800, fontSize: 96, color: '#fff', background: R, borderRadius: 44, padding: '0 40px', border: '10px solid #fff', whiteSpace: 'nowrap'}}>NOT LOVE?</div>
  <div style={{position: 'absolute', left: 540, top: 1720, transform: 'translate(-50%,-50%)', fontFamily: F, fontWeight: 800, fontSize: 80, color: INK, background: Y, borderRadius: 34, padding: '4px 44px', whiteSpace: 'nowrap'}}>CHECK THIS 👂</div>
</AbsoluteFill>);
