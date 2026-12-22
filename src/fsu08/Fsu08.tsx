import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, staticFile, Audio, OffthreadVideo, Img, random} from 'remotion';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/600.css';
import words from '../../public/fsu08/words.json';
type Wd = {w: string; s: number; e: number};
const W: Wd[] = words as any;
const FPS = 30;
const END = W[W.length - 1].e + 1.3;
export const FSU8_TOTAL = Math.round(END * FPS);
const F = "'Poppins', sans-serif";
const Y = '#FFD23F', P = '#FF4D8D', V = '#7C5CFF', G = '#3DDC84', INK = '#12062B', R = '#FF0033';
const f = (s: number) => Math.round(s * FPS);
const A = (n: string) => staticFile('fsu08/' + n);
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


const T_PUPS = at('three', 0, 3.7) - 0.12;
const T_BUT = at('but', T_PUPS, 8.2) - 0.1;
const T_TEST = at('they', T_BUT, 10.3) - 0.1;
const T_RES = at('those', T_TEST, 15.2) - 0.12;
const T_MEAN = at('so', T_RES + 3, 22.8) - 0.12;
const T_SMALL = at('it', T_MEAN + 4, 27.9) - 0.1;
const T_OUT = at('follow', T_SMALL, 30.1) - 0.15;
const Credit: React.FC<{top?: number}> = ({top = 1140}) => <div style={{position: 'absolute', left: 54, top, fontFamily: F, fontWeight: 600, fontSize: 28, color: '#fff', background: '#000b', borderRadius: 14, padding: '5px 18px'}}>Clip: Shiba Inu Tama and friends · YouTube</div>;
// cut: show point (p,q) of the 16:9 source, at zoom z, from second `from`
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

const Hook: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const g = at('genius', 0, 2.4);
  return (<AbsoluteFill><Bg c="#4a1b8f" />
    <Box file="d.mp4" start={0} end={1.0} y={440} h={750} cuts={[{t: 0, from: 0, p: 0.57, q: 0.4, z: 1.15, rate: 0.6}]} />
    <Sequence from={f(1.0)}><Box file="b.mp4" start={1.0} end={T_PUPS} y={440} h={750} cuts={[{t: 1.0, from: 1.4, p: 0.25, q: 0.35, z: 1.8, rate: 0.6}, {t: g - 0.3, from: 3.6, p: 0.72, q: 0.42, z: 1.8, rate: 0.6}]} /></Sequence>
    <Pill text="THIS HEAD TILT..." x={540} y={200} c="#fff" size={66} d={-20} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 285, textAlign: 'center', fontFamily: F, fontWeight: 800, color: Y, fontSize: 118, lineHeight: 1.4, textShadow: '0 12px 0 #000a', whiteSpace: 'nowrap', transform: `scale(${pop(fr, -8)})`}}>{t < g - 0.05 ? 'MEANS WHAT?' : 'GENIUS DOG?'}</div>
    <Credit top={1130} />
    <Card title="TILT-O-METER" c={P} still><div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontWeight: 800, fontSize: 170, lineHeight: 1.3, color: V, transform: `rotate(${Math.sin(fr / 6) * 14}deg)`}}>🐶 ↻ ?</div></Card>
    <Sequence from={f(g)}><Stamp text="🧠 MAYBE!" x={780} y={520} c="#16a34a" size={72} /></Sequence>
  </AbsoluteFill>); };

const Pups: React.FC = () => { const a = T_PUPS, b = T_BUT; const fr = useCurrentFrame(); const t = a + fr / FPS;
  const snd = at('one', a, a + 1.1), watch = at('watch', a, a + 2.3), cute = at('cute', a, a + 3.5);
  return (<AbsoluteFill><Bg c="#155ea8" /><Box file="a.mp4" start={a} end={watch - 0.1} cuts={[{t: a, from: 0.2, p: 0.5, q: 0.5, z: 1.0}]} />
    <Sequence from={f(watch - 0.1 - a)}><Box file="b.mp4" start={watch - 0.1} end={b} cuts={[{t: watch - 0.1, from: 1.5, p: 0.3, q: 0.4, z: 1.45, rate: 0.6}, {t: cute - 0.1, from: 3.8, p: 0.62, q: 0.45, z: 1.3, rate: 0.6}]} /></Sequence>
    <Head small="THE PANEL" text={t < watch ? '3 PUPPIES' : 'WATCH THE HEADS'} /><Credit />
    <Card title={t < watch - 0.1 ? 'ROLL CALL' : 'TILT DETECTOR'} c="#155ea8">
      {t < watch - 0.1 ? <div style={{position: 'absolute', left: 0, right: 0, top: 85, display: 'flex', justifyContent: 'center', gap: 46}}>{[0, 1, 2].map(i => <div key={i} style={{textAlign: 'center', transform: `scale(${pop(fr, 4 + i * 8)})`}}><svg width={180} height={160}><Face x={90} y={82} s={0.8} /></svg><div style={{fontWeight: 800, fontSize: 40}}>#{i + 1}</div></div>)}</div>
        : <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center'}}><div style={{display: 'inline-block', fontWeight: 800, fontSize: 100, transform: `rotate(${Math.sin(fr / 5) * 22}deg)`, color: P}}>?</div><div style={{fontWeight: 800, fontSize: 46, marginTop: 0}}>{t > cute - 0.1 ? 'CUTE, RIGHT?' : 'listening...'}</div></div>}
    </Card>
    <Sequence from={f(snd - a)} durationInFrames={f(1.4)}><Stamp text="♪ BOOP? ♪" x={760} y={470} c="#7C5CFF" size={70} /></Sequence>
  </AbsoluteFill>); };

const But: React.FC = () => { const a = T_BUT, b = T_TEST; const n = at('noticed', a, a + 0.6);
  return (<AbsoluteFill><Bg c="#8a0018" /><Box file="c.mp4" start={a} end={b} y={420} h={860} cuts={[{t: a, from: 9.0, p: 0.25, q: 0.35, z: 1.7, rate: 0.6}, {t: n - 0.1, from: 0, p: 0.25, q: 0.35, z: 1.8, rate: 0.5}]} />
    <Head small="BUT WAIT" text="SCIENCE NOTICED" c={R} /><Credit top={1300} />
    <Sequence from={f(n - a)}><Stamp text="🔬 CLUE!" x={540} y={1420} size={96} c={V} /></Sequence>
  </AbsoluteFill>); };

const Toy: React.FC<{x: number; y: number; c: string; n: string; d: number}> = ({x, y, c, n, d}) => { const fr = useCurrentFrame(); return <div style={{position: 'absolute', left: x, top: y, width: 250, textAlign: 'center', transform: `scale(${pop(fr, d)}) rotate(${Math.sin((fr - d) / 9) * 4}deg)`, fontFamily: F, fontWeight: 800, color: INK}}><div style={{width: 130, height: 130, margin: '0 auto', borderRadius: 70, background: c, border: `8px solid ${INK}`, boxSizing: 'border-box'}} /><div style={{fontSize: 40, background: '#fff', border: `5px solid ${INK}`, borderRadius: 20, marginTop: 10}}>"{n}"</div></div>; };
const Test: React.FC = () => { const a = T_TEST, b = T_RES; const fr = useCurrentFrame(); const t = a + fr / FPS;
  const forty = at('40', a, a + 0.4), seven = at('seven', a, a + 2.8), gifted = at('gifted', a, a + 3.5), names = at('names', a, a + 4.7);
  return (<AbsoluteFill><Bg c="#0f5c6b" /><Head small="A REAL STUDY" text="THE TOY TEST" />
    <div style={{position: 'absolute', left: 60, top: 360, width: 960, height: 1200, borderRadius: 46, background: '#FFF8E1', boxShadow: '0 20px 0 #0007', transform: `scale(${pop(fr, 1)})`, fontFamily: F, fontWeight: 800, color: INK}}>
      <div style={{position: 'absolute', left: 40, top: 26, fontSize: 40, color: '#0f5c6b'}}>Sommese et al., 2021</div>
      <Toy x={60} y={100} c={R} n="Rope" d={8} /><Toy x={355} y={100} c={V} n="Ring" d={14} /><Toy x={650} y={100} c={G} n="Frog" d={20} />
      <svg width={960} height={1200} style={{position: 'absolute', left: 0, top: 0}}>{Array.from({length: 40}).map((_, i) => { const on = t >= forty - 0.3 + i * 0.02; const star = t >= seven - 0.1 && i % 6 === 1; const x = 105 + (i % 8) * 107, y = 460 + Math.floor(i / 8) * 112; return on ? <g key={i}>{star ? <circle cx={x} cy={y} r={55} fill={Y} stroke={INK} strokeWidth={5} /> : null}<g opacity={t >= seven && !star ? 0.3 : 1}><Face x={x} y={y} s={star ? 0.46 + 0.03 * Math.sin(fr / 4) : 0.4} /></g></g> : null; })}</svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1040, textAlign: 'center', fontSize: t >= seven - 0.1 ? 76 : 70, color: t >= seven - 0.1 ? '#c25a00' : INK}}>{t >= names - 0.2 ? '7 KNEW THE NAMES' : t >= seven - 0.1 ? '7 WERE GIFTED' : '40 DOGS'}</div>
    </div>
    <Sequence from={f(gifted - a)} durationInFrames={f(1.2)}><Stamp text="⭐ GIFTED" x={780} y={350} c="#c25a00" size={64} /></Sequence>
  </AbsoluteFill>); };

const Res: React.FC = () => { const a = T_RES, b = T_MEAN; const fr = useCurrentFrame(); const t = a + fr / FPS;
  const g = at('43', a, a + 2.5), o = at('ordinary', a, a + 4.9), two = at('2', o, a + 6.4);
  const num = (s: number, to: number) => Math.round(to * interpolate(t, [s - 0.2, s + 0.6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  return (<AbsoluteFill><Bg c="#4a1b8f" /><Head small="HOW OFTEN THE HEAD TILTED" text="THE RESULT" />
    <div style={{position: 'absolute', left: 60, top: 360, width: 960, height: 1200, borderRadius: 46, background: '#FFF8E1', boxShadow: '0 20px 0 #0007', fontFamily: F, fontWeight: 800, color: INK}}>
      <div style={{position: 'absolute', left: 110, bottom: 190, width: 300, height: 10 + num(g, 43) * 11, background: '#16a34a', border: `8px solid ${INK}`, borderRadius: 24}} />
      <div style={{position: 'absolute', left: 550, bottom: 190, width: 300, height: 10 + num(two, 2) * 15, background: R, border: `8px solid ${INK}`, borderRadius: 14}} />
      {t > g - 0.2 ? <div style={{position: 'absolute', left: 70, width: 380, bottom: 215 + num(g, 43) * 11, textAlign: 'center', fontSize: 130}}>{num(g, 43)}%</div> : null}
      {t > o - 0.1 ? <div style={{position: 'absolute', left: 510, width: 380, bottom: 230 + num(two, 2) * 15, textAlign: 'center', fontSize: 130, color: R}}>{t > two - 0.2 ? num(two, 2) + '%' : '...'}</div> : null}
      {t < g - 0.2 ? <div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', fontSize: 96, lineHeight: 1.3, color: V, transform: `scale(${pop(fr, 4) * (1 + 0.04 * Math.sin(fr / 4))})`}}>WHO TILTS<br />MORE?</div> : null}
      <svg width={960} height={1200} style={{position: 'absolute', left: 0, top: 0}}><g transform={`rotate(${t > g ? Math.sin(fr / 7) * 18 : 0} 260 200)`}><Face x={260} y={200} s={1.15} /></g>{t > o - 0.1 ? <Face x={700} y={620} s={1.0} /> : null}</svg>
      <div style={{position: 'absolute', left: 70, width: 380, bottom: 70, textAlign: 'center', fontSize: 56, color: '#16a34a'}}>GIFTED</div><div style={{position: 'absolute', left: 510, width: 380, bottom: 70, textAlign: 'center', fontSize: 56}}>ORDINARY</div>
    </div>
  </AbsoluteFill>); };

const Mean: React.FC = () => { const a = T_MEAN, b = T_SMALL; const fr = useCurrentFrame(); const t = a + fr / FPS; const may = at('may', a, a + 2), think = at('let', a, a + 3.9);
  return (<AbsoluteFill><Bg c="#a8501b" /><Box file="c.mp4" start={a} end={b} cuts={[{t: a, from: 3.5, p: 0.5, q: 0.45, z: 1.2, rate: 0.6}, {t: may - 0.1, from: 8.8, p: 0.26, q: 0.35, z: 1.8, rate: 0.5}, {t: think - 0.1, from: 0.2, p: 0.25, q: 0.35, z: 1.6, rate: 0.5}]} />
    <Head small="WHAT THE TILT IS" text={t < may - 0.1 ? 'NOT CONFUSION' : 'MAYBE THINKING'} /><Credit />
    <Card title="PUPPY TRANSLATOR" c="#c25a00"><div style={{position: 'absolute', left: 40, right: 40, top: 100, textAlign: 'center', fontWeight: 800, fontSize: 68, lineHeight: 1.3}}>{t < may + 0.3 ? <span>translating{'.'.repeat(1 + Math.floor(fr / 6) % 3)}</span> : <span style={{display: 'inline-block', transform: `scale(${pop(fr, f(may + 0.3 - a))})`}}>"I know this word.<br />{t > think - 0.1 ? 'Let me think."' : '...'}</span>}</div></Card>
  </AbsoluteFill>); };

const Small: React.FC = () => { const a = T_SMALL, b = T_OUT;
  return (<AbsoluteFill><Bg c="#0f5c6b" /><Box file="c.mp4" start={a} end={b} cuts={[{t: a, from: 5.0, p: 0.5, q: 0.5, z: 1.0, rate: 0.6}]} />
    <Head small="HONEST NOTE" text="SMALL STUDY" /><Credit />
    <Card title="FINE PRINT" c="#0f5c6b"><div style={{position: 'absolute', left: 0, right: 0, top: 95, textAlign: 'center', fontWeight: 800, fontSize: 62, lineHeight: 1.35}}>Only 7 gifted dogs.<br />A clue, not proof.</div></Card>
  </AbsoluteFill>); };

const Outro: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const say = at('say', T_OUT, T_OUT + 1.3) - T_OUT; const press = t > 0.9 && t < 1.15;
  return (<AbsoluteFill><Bg c="#8a1f3c" />
    <Pill text="TRY IT NOW" x={540} y={200} size={88} />
    <div style={{position: 'absolute', left: 540, top: 380, transform: `translate(-50%,-50%) scale(${pop(fr, 2) * (press ? 0.9 : 1)})`, background: R, color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 90, padding: '16px 60px', whiteSpace: 'nowrap', borderRadius: 100, boxShadow: '0 14px 0 #8a001c'}}>{t > 1.1 ? 'FOLLOWING ✓' : 'FOLLOW'}</div>
    <div style={{position: 'absolute', left: 70, top: 500, width: 940, borderRadius: 44, background: '#fff', padding: '26px 0', textAlign: 'center', fontFamily: F, fontWeight: 800, color: INK, fontSize: 58, lineHeight: 1.35, transform: `scale(${pop(fr, f(say))})`}}>Say the favourite word 🗣️<br />Did the head move? 👇<br /><span style={{color: R}}>COMMENT: YES or NO</span></div>
    <Box file="a.mp4" start={T_OUT} end={END} y={1250} h={480} cuts={[{t: T_OUT, from: 3.0, p: 0.5, q: 0.45, z: 1.0, rate: 0.6}]} />
    <Credit top={1750} />
  </AbsoluteFill>); };
const Stamp: React.FC<{text: string; x: number; y: number; c?: string; size?: number}> = ({text, x, y, c = R, size = 70}) => { const fr = useCurrentFrame(); const s = spring({frame: fr, fps: FPS, config: {damping: 9, stiffness: 240}});
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${2.2 - 1.2 * s}) rotate(-7deg)`, opacity: Math.min(1, s * 2), fontFamily: F, fontWeight: 800, fontSize: size, color: '#fff', background: c, border: '8px solid #fff', borderRadius: 26, padding: '0 34px', whiteSpace: 'nowrap', boxShadow: '0 14px 30px #000a'}}>{text}</div>; };
const GROUPS: number[][] = (() => { const g: number[][] = []; let c: number[] = []; W.forEach((w, i) => { c.push(i); if (/[.,?!]$/.test(w.w) || c.length >= 3) { g.push(c); c = []; } }); if (c.length) g.push(c); return g; })();
const Captions: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS;
  const gi = GROUPS.findIndex(g => t >= W[g[0]].s - 0.05 && t < W[g[g.length - 1]].e + 0.2); if (gi < 0) return null;
  const grp = GROUPS[gi]; const cur = grp.filter(i => W[i].s <= t).pop() ?? grp[0];
  const top = t >= T_OUT ? 1080 : (t >= T_TEST && t < T_MEAN) ? 1640 : 1600;
  return (<div style={{position: 'absolute', left: 50, right: 50, top, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 44, fontFamily: F, fontWeight: 800, fontSize: 80, lineHeight: 1.1, color: '#fff', WebkitTextStroke: '10px #12062B', paintOrder: 'stroke fill', textTransform: 'uppercase'}}>
    {grp.map(i => { const on = i === cur; const sp = on ? spring({frame: fr - f(W[i].s), fps: FPS, config: {damping: 8, stiffness: 220, mass: 0.5}}) : 1;
      return <span key={i} style={{display: 'inline-block', color: on ? Y : '#fff', opacity: W[i].s <= t + 0.03 ? 1 : 0, transform: `scale(${on ? 1 + 0.12 * Math.min(1, sp) : 1})`}}>{W[i].w.replace(/[.,?!]/g, '')}</span>; })}</div>); };

export const Fsu08: React.FC = () => {
  const S = (a: number, b: number, C: React.FC) => <Sequence from={f(a)} durationInFrames={f(b) - f(a)}><C /></Sequence>;
  const cuts = [T_PUPS, T_BUT, T_TEST, T_RES, T_MEAN, T_SMALL, T_OUT];
  return (<AbsoluteFill style={{background: INK}}>
    <Audio src={A('mix.wav')} />
    <Punch times={[at('genius', 0, 2.4), at('watch', T_PUPS, 6), at('noticed', T_BUT, 8.7), at('seven', T_TEST, 13), at('43', T_RES, 17.7), at('2', at('ordinary', T_RES, 20.1), 21.6), at('know', T_MEAN, 25.6)]}>{S(0, T_PUPS, Hook)}{S(T_PUPS, T_BUT, Pups)}{S(T_BUT, T_TEST, But)}{S(T_TEST, T_RES, Test)}{S(T_RES, T_MEAN, Res)}{S(T_MEAN, T_SMALL, Mean)}{S(T_SMALL, T_OUT, Small)}{S(T_OUT, END, Outro)}</Punch>
    {cuts.map(x => <Sequence key={x} from={f(x) - 2} durationInFrames={9}><Flash /></Sequence>)}
    <Sequence from={f(T_RES + 0.4)} durationInFrames={f(3.2)}><Mid /></Sequence>
    <Sequence from={f(T_PUPS + 0.3)} durationInFrames={f(6)}><Qr /></Sequence>
    <Sequence from={f(at('43', T_RES, 17.7))} durationInFrames={24}><Confetti /></Sequence>
    <Logo /><Captions />
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 14, width: `${(useCurrentFrame() / FSU8_TOTAL) * 100}%`, background: `linear-gradient(90deg, ${Y}, ${P})`}} />
  </AbsoluteFill>);
};

export const FsuThumb8: React.FC = () => (<AbsoluteFill style={{background: INK}}><Bg c="#4a1b8f" />
  <div style={{position: 'absolute', left: 30, top: 470, width: 1020, height: 1100, overflow: 'hidden', borderRadius: 50, border: `14px solid ${Y}`, boxShadow: '0 30px 60px #000c'}}><CutView file="d.mp4" c={{t: 0, from: 0.1, p: 0.57, q: 0.38, z: 1.05}} d={1000} w={992} h={1072} /></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 130, color: Y, WebkitTextStroke: '18px #12062B', paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>HEAD TILT?</div>
  <div style={{position: 'absolute', left: 540, top: 380, transform: 'translate(-50%,-50%) rotate(-4deg)', fontFamily: F, fontWeight: 800, fontSize: 140, color: '#fff', background: R, borderRadius: 44, padding: '0 40px', border: '10px solid #fff', whiteSpace: 'nowrap'}}>GENIUS!?</div>
  <div style={{position: 'absolute', left: 540, top: 1720, transform: 'translate(-50%,-50%)', fontFamily: F, fontWeight: 800, fontSize: 80, color: INK, background: Y, borderRadius: 34, padding: '4px 44px', whiteSpace: 'nowrap'}}>43% vs 2%</div>
</AbsoluteFill>);
