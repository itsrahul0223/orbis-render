import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, staticFile, Audio, OffthreadVideo, Img, random} from 'remotion';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/600.css';
import words from '../../public/fsu09/words.json';
type Wd = {w: string; s: number; e: number};
const W: Wd[] = words as any;
const FPS = 30;
const END = W[W.length - 1].e + 1.3;
export const FSU9_TOTAL = Math.round(END * FPS);
const F = "'Poppins', sans-serif";
const Y = '#FFD23F', P = '#FF4D8D', V = '#7C5CFF', G = '#3DDC84', INK = '#12062B', R = '#FF0033';
const f = (s: number) => Math.round(s * FPS);
const A = (n: string) => staticFile('fsu09/' + n);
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


const T_EYES = at('watch', 0, 4.0) - 0.12;
const T_STUDY = at('scientists', T_EYES, 9.9) - 0.12;
const T_STR = at('and', T_STUDY + 3, 14.9) - 0.1;
const T_TRY = at('so', T_STR + 3, 20.2) - 0.12;
const T_SMALL = at('it', T_TRY + 3, 25.7) - 0.1;
const T_OUT = at('follow', T_SMALL, 29.0) - 0.15;
const Credit: React.FC<{top?: number}> = ({top = 1140}) => <div style={{position: 'absolute', left: 54, top, fontFamily: F, fontWeight: 600, fontSize: 28, color: '#fff', background: '#000b', borderRadius: 14, padding: '5px 18px'}}>Clip: Bobbie &amp; Fos · YouTube</div>;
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


const Eye: React.FC<{open: number; x: number; y: number}> = ({open, x, y}) => { const h = 6 + 58 * open; return <g transform={`translate(${x} ${y})`}><path d={`M-90 0 Q0 ${-h * 1.3} 90 0 Q0 ${h * 1.3} -90 0 Z`} fill="#FFE27A" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><ellipse rx={14} ry={Math.max(2, h * 0.75)} fill={INK} /></g>; };
const CatFace: React.FC<{x: number; y: number; s?: number; open: number}> = ({x, y, s = 1, open}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-150 -60 L-130 -200 L-40 -125 Z M150 -60 L130 -200 L40 -125 Z" fill="#E8A860" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <ellipse rx={175} ry={145} fill="#F4C27E" stroke={INK} strokeWidth={10} />
  {[-68, 68].map(ex => open > 0.12 ? <g key={ex} transform={`translate(${ex} -20)`}><ellipse rx={34} ry={34 * open} fill={INK} /></g> : <path key={ex} d={`M${ex - 36} -20 Q${ex} 8 ${ex + 36} -20`} stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" />)}
  <path d="M-16 34 L16 34 L0 52 Z" fill={P} /><path d="M0 52 Q-20 84 -44 66 M0 52 Q20 84 44 66 M-90 40 L-200 28 M-90 62 L-195 78 M90 40 L200 28 M90 62 L195 78" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
// one slow blink: 1 = open, 0 = shut
const blink = (t: number, c: number, o: number) => t < c ? 1 : t < o ? Math.max(0, 1 - (t - c) / 0.9) : Math.min(1, (t - o) / 0.9);

const Hook: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const miss = at('and', 0, 2.5);
  return (<AbsoluteFill><Bg c="#4a1b8f" />
    <Box file="b.mp4" start={0} end={miss - 0.1} y={480} h={870} cuts={[{t: 0, from: 1.9, p: 0.47, q: 0.45, z: 1.35, rate: 0.6}]} />
    <Sequence from={f(miss - 0.1)}><Box file="c.mp4" start={miss - 0.1} end={T_EYES} y={480} h={870} cuts={[{t: miss - 0.1, from: 4.4, p: 0.58, q: 0.38, z: 1.55, rate: 0.6}]} /></Sequence>
    <Pill text="YOUR CAT MAY BE SAYING" x={540} y={200} c="#fff" size={58} d={-20} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 265, textAlign: 'center', fontFamily: F, fontWeight: 800, color: Y, fontSize: 122, lineHeight: 1.4, textShadow: '0 12px 0 #000a', whiteSpace: 'nowrap', transform: `scale(${pop(fr, -8)})`}}>{t < miss - 0.05 ? 'I LOVE YOU' : 'DID YOU SEE IT?'}</div>
    <Credit top={1370} />
    <Sequence from={f(1.2)}><Stamp text="❤️ ...HOW?" x={790} y={520} c={R} size={70} /></Sequence>
  </AbsoluteFill>); };

const Eyes: React.FC = () => { const a = T_EYES, b = T_STUDY; const fr = useCurrentFrame(); const t = a + fr / FPS;
  const close = at('closing', a, a + 1.6) - 0.45, open = at('opening', a, a + 3.1) - 0.45, sl = at('sleepy', a, a + 4.0), may = at('maybe', a, a + 4.8);
  const o = blink(t, close, open);
  return (<AbsoluteFill><Bg c="#155ea8" /><Box file="c.mp4" start={a} end={b} cuts={[{t: a, from: 0.8, p: 0.58, q: 0.36, z: 1.75, rate: 0.5}, {t: sl - 0.1, from: 4.2, p: 0.56, q: 0.38, z: 1.6, rate: 0.5}]} />
    <Head small="THE SIGNAL" text="WATCH THE EYES" /><Credit />
    <Card title="BLINK METER" c="#155ea8"><svg width={960} height={300} style={{position: 'absolute', left: 0, top: 40}}><Eye open={o} x={300} y={100} /><Eye open={o} x={660} y={100} /></svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 208, textAlign: 'center', fontWeight: 800, fontSize: 50}}>{t >= open ? 'OPENING...' : t >= close ? 'CLOSING...' : 'ready?'}</div></Card>
    <Sequence from={f(sl - a)} durationInFrames={f(b - sl)}><Stamp text={'💤 SLEEPY?'} x={730} y={450} c={V} size={70} /></Sequence>
    <Sequence from={f(may - a)}><Stamp text="🤔 MAYBE NOT!" x={540} y={1030} c={R} size={72} /></Sequence>
  </AbsoluteFill>); };

const Study: React.FC = () => { const a = T_STUDY, b = T_STR; const fr = useCurrentFrame(); const t = a + fr / FPS;
  const ppl = at('people', a, a + 1.8), cats = at('narrowed', a, a + 4.2);
  const human = blink(t, ppl + 0.1, ppl + 1.3); const cat = t < cats - 0.2 ? 1 : interpolate(t, [cats - 0.2, cats + 0.5], [1, 0.25], {extrapolateRight: 'clamp'});
  return (<AbsoluteFill><Bg c="#0f5c6b" /><Head small="A REAL STUDY" text="THE BLINK TEST" />
    <div style={{position: 'absolute', left: 60, top: 360, width: 960, height: 1230, borderRadius: 46, background: '#FFF8E1', boxShadow: '0 20px 0 #0007', transform: `scale(${pop(fr, 1)})`, fontFamily: F, fontWeight: 800, color: INK}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontSize: 44, color: '#0f5c6b'}}>Humphrey et al., 2020</div>
      <div style={{position: 'absolute', left: 60, top: 110, fontSize: 58}}>1. Person slow blinks</div>
      <svg width={960} height={1230} style={{position: 'absolute', left: 0, top: 0}}>
        <ellipse cx={480} cy={370} rx={300} ry={150} fill="#f2c29a" stroke={INK} strokeWidth={8} /><Eye open={human} x={365} y={355} /><Eye open={human} x={595} y={355} />
        <path d="M410 455 Q480 500 550 455" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
        <g opacity={t < cats - 0.6 ? 0.25 : 1}><CatFace x={480} y={880} s={1.05} open={cat} /></g></svg>
      <div style={{position: 'absolute', left: 60, top: 580, fontSize: 58, opacity: t < cats - 0.6 ? 0.25 : 1}}>2. Cat narrows its eyes</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1100, textAlign: 'center', fontSize: 66, color: '#16a34a'}}>{t > cats + 0.3 ? 'MORE BLINK-BACKS ✓' : 'watching...'}</div>
    </div>
  </AbsoluteFill>); };

const Bar: React.FC<{x: number; v: number; k: number; c: string; l: string}> = ({x, v, k, c, l}) => <><div style={{position: 'absolute', left: x, bottom: 250, width: 300, height: 10 + v * 190 * k, background: c, border: `8px solid ${INK}`, borderRadius: 24, boxSizing: 'border-box'}} />
  <div style={{position: 'absolute', left: x, width: 300, bottom: 270 + v * 190 * k, textAlign: 'center', fontSize: 110, color: c, opacity: k > 0.05 ? 1 : 0}}>{(v * k).toFixed(2)}</div>
  <div style={{position: 'absolute', left: x - 20, width: 340, top: 990, textAlign: 'center', fontSize: 50, lineHeight: 1.2, color: INK}}>{l}</div></>;
const Stranger: React.FC = () => { const a = T_STR, b = T_TRY; const fr = useCurrentFrame(); const t = a + fr / FPS;
  const closer = at('closer', a, a + 2.0), blank = at('blank', a, a + 4.0);
  const k = (s: number) => interpolate(t, [s - 0.3, s + 0.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (<AbsoluteFill><Bg c="#4a1b8f" /><Head small="WITH A STRANGER" text="WHO GOT CLOSER?" />
    <div style={{position: 'absolute', left: 60, top: 360, width: 960, height: 1230, borderRadius: 46, background: '#FFF8E1', boxShadow: '0 20px 0 #0007', transform: `scale(${pop(fr, 1)})`, fontFamily: F, fontWeight: 800, color: INK}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', fontSize: 46}}>Approach score (1 to 3)</div>
      <Bar x={110} v={2.78} k={k(closer)} c="#16a34a" l="after a SLOW BLINK" /><Bar x={550} v={2.39} k={k(blank)} c="#8a8494" l="after a BLANK FACE" />
      <svg width={960} height={300} style={{position: 'absolute', left: 0, top: 120}}><CatFace x={480 - 220 * k(closer)} y={120} s={0.5} open={t > closer ? 0.2 : 1} /></svg>
    </div>
  </AbsoluteFill>); };

const Step: React.FC<{n: number; text: string; on: boolean; y: number}> = ({n, text, on, y}) => <div style={{position: 'absolute', left: 40, right: 40, top: y, height: 92, display: 'flex', alignItems: 'center', gap: 26, borderRadius: 26, background: on ? Y : '#eee8d8', opacity: on ? 1 : 0.45, fontSize: 52, fontWeight: 800, paddingLeft: 24, transform: `scale(${on ? 1 : 0.96})`}}><div style={{width: 64, height: 64, borderRadius: 40, background: INK, color: '#fff', textAlign: 'center', lineHeight: '64px', fontSize: 40}}>{n}</div>{text}</div>;
const Try: React.FC = () => { const a = T_TRY, b = T_SMALL; const fr = useCurrentFrame(); const t = a + fr / FPS;
  const s1 = at('look', a, a + 1.1), s2 = at('close', a, a + 2.1), s3 = at('open', a, a + 3.6), s4 = at('wait', a, a + 4.7);
  return (<AbsoluteFill><Bg c="#a8501b" /><Box file="a.mp4" start={a} end={b} y={350} h={680} cuts={[{t: a, from: 0.1, p: 0.66, q: 0.42, z: 1.5, rate: 0.6}, {t: s3 - 0.1, from: 6.4, p: 0.66, q: 0.45, z: 1.5, rate: 0.6}]} />
    <Head small="YOUR TURN" text="TRY IT TONIGHT" /><Credit top={1050} />
    <div style={{position: 'absolute', left: 60, top: 1100, width: 960, height: 470, borderRadius: 40, background: '#FFF8E1', boxShadow: '0 16px 0 #0007', fontFamily: F, color: INK}}>
      <Step n={1} text="Look softly" on={t > s1 - 0.1} y={24} /><Step n={2} text="Close eyes slowly" on={t > s2 - 0.1} y={132} /><Step n={3} text="Open them" on={t > s3 - 0.1} y={240} /><Step n={4} text="Wait..." on={t > s4 - 0.1} y={348} />
    </div>
  </AbsoluteFill>); };

const Small: React.FC = () => { const a = T_SMALL, b = T_OUT; const boss = at('boss', a, a + 1.4);
  return (<AbsoluteFill><Bg c="#0f5c6b" /><Box file="a.mp4" start={a} end={b} cuts={[{t: a, from: 4.6, p: 0.6, q: 0.45, z: 1.15, rate: 0.6}]} />
    <Head small="HONEST NOTE" text="SMALL STUDY" /><Credit />
    <Card title="FINE PRINT" c="#0f5c6b"><div style={{position: 'absolute', left: 0, right: 0, top: 95, textAlign: 'center', fontWeight: 800, fontSize: 62, lineHeight: 1.35}}>A clue, not a promise.<br />Boss cats may ignore you.</div></Card>
    <Sequence from={f(boss - a)}><Stamp text="😼 BOSS MODE" x={540} y={450} c={V} size={76} /></Sequence>
  </AbsoluteFill>); };

const Outro: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const say = at('tell', T_OUT, T_OUT + 1.6) - T_OUT; const press = t > 0.9 && t < 1.15;
  return (<AbsoluteFill><Bg c="#8a1f3c" />
    <Pill text="TRY IT TONIGHT" x={540} y={200} size={80} />
    <div style={{position: 'absolute', left: 540, top: 380, transform: `translate(-50%,-50%) scale(${pop(fr, 2) * (press ? 0.9 : 1)})`, background: R, color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 90, padding: '16px 60px', whiteSpace: 'nowrap', borderRadius: 100, boxShadow: '0 14px 0 #8a001c'}}>{t > 1.1 ? 'FOLLOWING ✓' : 'FOLLOW'}</div>
    <div style={{position: 'absolute', left: 70, top: 500, width: 940, borderRadius: 44, background: '#fff', padding: '26px 0', textAlign: 'center', fontFamily: F, fontWeight: 800, color: INK, fontSize: 58, lineHeight: 1.35, transform: `scale(${pop(fr, f(say))})`}}>Slow blink your cat 😺<br />Did it blink back? 👇<br /><span style={{color: R}}>COMMENT: YES or NO</span></div>
    <Box file="b.mp4" start={T_OUT} end={END} y={1210} h={520} cuts={[{t: T_OUT, from: 4.0, p: 0.5, q: 0.45, z: 1.0, rate: 0.6}]} />
    <Credit top={1750} />
  </AbsoluteFill>); };
const Stamp: React.FC<{text: string; x: number; y: number; c?: string; size?: number}> = ({text, x, y, c = R, size = 70}) => { const fr = useCurrentFrame(); const s = spring({frame: fr, fps: FPS, config: {damping: 9, stiffness: 240}});
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${2.2 - 1.2 * s}) rotate(-7deg)`, opacity: Math.min(1, s * 2), fontFamily: F, fontWeight: 800, fontSize: size, color: '#fff', background: c, border: '8px solid #fff', borderRadius: 26, padding: '0 34px', whiteSpace: 'nowrap', boxShadow: '0 14px 30px #000a'}}>{text}</div>; };
const GROUPS: number[][] = (() => { const g: number[][] = []; let c: number[] = []; W.forEach((w, i) => { c.push(i); if (/[.,?!]$/.test(w.w) || c.length >= 3) { g.push(c); c = []; } }); if (c.length) g.push(c); return g; })();
const Captions: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS;
  const gi = GROUPS.findIndex(g => t >= W[g[0]].s - 0.05 && t < W[g[g.length - 1]].e + 0.2); if (gi < 0) return null;
  const grp = GROUPS[gi]; const cur = grp.filter(i => W[i].s <= t).pop() ?? grp[0];
  const top = t >= T_OUT ? 1100 : (t >= T_STUDY && t < T_TRY) ? 1650 : 1600;
  return (<div style={{position: 'absolute', left: 50, right: 50, top, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 44, fontFamily: F, fontWeight: 800, fontSize: 80, lineHeight: 1.1, color: '#fff', WebkitTextStroke: '10px #12062B', paintOrder: 'stroke fill', textTransform: 'uppercase'}}>
    {grp.map(i => { const on = i === cur; const sp = on ? spring({frame: fr - f(W[i].s), fps: FPS, config: {damping: 8, stiffness: 220, mass: 0.5}}) : 1;
      return <span key={i} style={{display: 'inline-block', color: on ? Y : '#fff', opacity: W[i].s <= t + 0.03 ? 1 : 0, transform: `scale(${on ? 1 + 0.12 * Math.min(1, sp) : 1})`}}>{W[i].w.replace(/[.,?!]/g, '')}</span>; })}</div>); };

export const Fsu09: React.FC = () => {
  const S = (a: number, b: number, C: React.FC) => <Sequence from={f(a)} durationInFrames={f(b) - f(a)}><C /></Sequence>;
  const cuts = [T_EYES, T_STUDY, T_STR, T_TRY, T_SMALL, T_OUT];
  return (<AbsoluteFill style={{background: INK}}>
    <Audio src={A('mix.wav')} />
    <Punch times={[at('love', 0, 1.5), at('maybe', T_EYES, 8.8), at('narrowed', T_STUDY, 14), at('closer', T_STR, 17), at('wait', T_TRY, 24.8), at('boss', T_SMALL, 27)]}>{S(0, T_EYES, Hook)}{S(T_EYES, T_STUDY, Eyes)}{S(T_STUDY, T_STR, Study)}{S(T_STR, T_TRY, Stranger)}{S(T_TRY, T_SMALL, Try)}{S(T_SMALL, T_OUT, Small)}{S(T_OUT, END, Outro)}</Punch>
    {cuts.map(x => <Sequence key={x} from={f(x) - 2} durationInFrames={9}><Flash /></Sequence>)}
    <Sequence from={f(T_STUDY + 0.4)} durationInFrames={f(3.2)}><Mid /></Sequence>
    <Sequence from={f(T_EYES + 0.3)} durationInFrames={f(6)}><Qr /></Sequence>
    <Sequence from={f(at('closer', T_STR, 17) + 0.2)} durationInFrames={24}><Confetti /></Sequence>
    <Logo /><Captions />
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 14, width: `${(useCurrentFrame() / FSU9_TOTAL) * 100}%`, background: `linear-gradient(90deg, ${Y}, ${P})`}} />
  </AbsoluteFill>);
};

export const FsuThumb9: React.FC = () => (<AbsoluteFill style={{background: INK}}><Bg c="#4a1b8f" />
  <div style={{position: 'absolute', left: 30, top: 470, width: 1020, height: 1100, overflow: 'hidden', borderRadius: 50, border: `14px solid ${Y}`, boxShadow: '0 30px 60px #000c'}}><CutView file="b.mp4" c={{t: 0, from: 2.2, p: 0.47, q: 0.45, z: 1.15}} d={1000} w={992} h={1072} /></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 125, color: Y, WebkitTextStroke: '18px #12062B', paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>SLOW BLINK?</div>
  <div style={{position: 'absolute', left: 540, top: 380, transform: 'translate(-50%,-50%) rotate(-4deg)', fontFamily: F, fontWeight: 800, fontSize: 120, color: '#fff', background: R, borderRadius: 44, padding: '0 40px', border: '10px solid #fff', whiteSpace: 'nowrap'}}>I LOVE YOU!?</div>
  <div style={{position: 'absolute', left: 540, top: 1720, transform: 'translate(-50%,-50%)', fontFamily: F, fontWeight: 800, fontSize: 76, color: INK, background: Y, borderRadius: 34, padding: '4px 44px', whiteSpace: 'nowrap'}}>TRY IT TONIGHT</div>
</AbsoluteFill>);
