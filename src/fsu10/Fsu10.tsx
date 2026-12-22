import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, staticFile, Audio, OffthreadVideo, Img, random} from 'remotion';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/600.css';
import words from '../../public/fsu10/words.json';
type Wd = {w: string; s: number; e: number};
const W: Wd[] = words as any;
const FPS = 30;
const END = W[W.length - 1].e + 1.3;
export const FSU10_TOTAL = Math.round(END * FPS);
const F = "'Poppins', sans-serif";
const Y = '#FFD23F', P = '#FF4D8D', V = '#7C5CFF', G = '#3DDC84', INK = '#12062B', R = '#FF0033';
const f = (s: number) => Math.round(s * FPS);
const A = (n: string) => staticFile('fsu10/' + n);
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


const T_JOIN = at('paws', 0, 3.5) - 0.12;
const T_WHY = at('but', T_JOIN, 5.9) - 0.1;
const T_VET = at('vets', T_WHY, 13.8) - 0.12;
const T_SECRET = at('there', T_VET, 16.9) - 0.12;
const T_SURE = at('nobody', T_SECRET, 22.5) - 0.15;
const T_OUT = at('follow', T_SURE, 28.2) - 0.15;
const Credit: React.FC<{top?: number}> = ({top = 1140}) => <div style={{position: 'absolute', left: 54, top, fontFamily: F, fontWeight: 600, fontSize: 28, color: '#fff', background: '#000b', borderRadius: 14, padding: '5px 18px'}}>Clip: Torauni Biyori · YouTube</div>;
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


const CatFace: React.FC<{x: number; y: number; s?: number; open: number}> = ({x, y, s = 1, open}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-150 -60 L-130 -200 L-40 -125 Z M150 -60 L130 -200 L40 -125 Z" fill="#E8A860" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <ellipse rx={175} ry={145} fill="#F4C27E" stroke={INK} strokeWidth={10} />
  {[-68, 68].map(ex => open > 0.12 ? <g key={ex} transform={`translate(${ex} -20)`}><ellipse rx={34} ry={34 * open} fill={INK} /></g> : <path key={ex} d={`M${ex - 36} -20 Q${ex} 8 ${ex + 36} -20`} stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" />)}
  <path d="M-16 34 L16 34 L0 52 Z" fill={P} /><path d="M0 52 Q-20 84 -44 66 M0 52 Q20 84 44 66 M-90 40 L-200 28 M-90 62 L-195 78 M90 40 L200 28 M90 62 L195 78" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /></g>;

const big = (top: number, c = Y, size = 112): React.CSSProperties => ({position: 'absolute', left: 0, right: 0, top, textAlign: 'center', fontFamily: F, fontWeight: 800, color: c, fontSize: size, lineHeight: 1.4, textShadow: '0 12px 0 #000a', whiteSpace: 'nowrap'});
const Hook: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const w = at('watch', 0, 2.1);
  return (<AbsoluteFill><Bg c="#1d6b3a" /><Box file="b.mp4" start={0} end={T_JOIN} y={480} h={870} cuts={[{t: 0, from: 1.0, p: 0.34, q: 0.42, z: 1.22}, {t: w - 0.1, from: 4.0, p: 0.46, q: 0.34, z: 1.9}]} />
    <Pill text="THE HUMAN MAKES BISCUITS" x={540} y={200} c="#fff" size={54} d={-20} />
    <div style={{...big(265), transform: `scale(${pop(fr, -8)})`}}>{t < w - 0.05 ? 'KITTEN SEES...' : 'WATCH ITS PAWS'}</div><Credit top={1370} /></AbsoluteFill>); };
const Join: React.FC = () => { const a = T_JOIN, b = T_WHY; const j = at('it', a + 0.5, a + 1.2);
  return (<AbsoluteFill><Bg c="#a8501b" /><Box file="b.mp4" start={a} end={b} y={420} h={900} cuts={[{t: a, from: 8.6, p: 0.46, q: 0.42, z: 2.0, rate: 0.7}, {t: j - 0.1, from: 17.6, p: 0.4, q: 0.42, z: 1.25}]} />
    <Head small="PAWS DOWN..." text="IT JOINS IN!" /><Credit top={1340} />
    <Sequence from={f(j - a)}><Stamp text="🍪 COPY CAT!" x={720} y={450} c={R} size={80} /></Sequence></AbsoluteFill>); };
const Paw: React.FC<{x: number; y: number; s?: number; c?: string; glow?: number}> = ({x, y, s = 1, c = '#F4C27E', glow = 0}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse rx={120} ry={130} fill={c} stroke={INK} strokeWidth={10} />{glow > 0 ? <ellipse cy={35} rx={90} ry={75} fill={V} opacity={0.35 * glow} /> : null}
  <path d="M-55 55 Q-60 5 0 8 Q60 5 55 55 Q45 92 0 80 Q-45 92 -55 55 Z" fill={P} stroke={INK} strokeWidth={7} />{[[-72, -35], [-27, -72], [27, -72], [72, -35]].map(([px, py]) => <ellipse key={px} cx={px} cy={py} rx={22} ry={28} fill={P} stroke={INK} strokeWidth={6} />)}</g>;
const Panel: React.FC<{children: React.ReactNode; h?: number; top?: number}> = ({children, h = 700, top = 880}) => { const fr = useCurrentFrame(); return <div style={{position: 'absolute', left: 60, top, width: 960, height: h, borderRadius: 46, background: '#FFF8E1', boxShadow: '0 18px 0 #0007', transform: `scale(${pop(fr, 2)})`, fontFamily: F, fontWeight: 800, color: INK}}>{children}</div>; };
const Why: React.FC = () => { const a = T_WHY, b = T_VET; const fr = useCurrentFrame(); const t = a + fr / FPS;
  const baby = at('babies', a, a + 2.5), push = at('kittens', a, a + 3.3), milk = at('milk', a, a + 5), stop = at('some', a, a + 6);
  const press = Math.sin(fr / 4);
  return (<AbsoluteFill><Bg c="#155ea8" /><Head small="WHY DO CATS KNEAD?" text={t < stop - 0.1 ? 'IT STARTS AS A BABY' : 'SOME NEVER STOP'} />
    <Box file="c.mp4" start={a} end={b} y={340} h={500} cuts={[{t: a, from: 0.2, p: 0.53, q: 0.42, z: 1.5, rate: 0.8}]} /><Credit top={850} />
    <Panel top={910} h={660}><svg width={960} height={660}>
      <ellipse cx={600} cy={250} rx={300} ry={170} fill="#c9c2d8" stroke={INK} strokeWidth={10} /><CatFace x={280} y={190} s={0.8} open={0.2} />
      <g opacity={t > push - 0.2 ? 1 : 0.15}><CatFace x={560} y={520} s={0.55} open={1} /><Paw x={500} y={400 + 24 * Math.max(0, press)} s={0.34} /><Paw x={625} y={400 + 24 * Math.max(0, -press)} s={0.34} /></g>
      {t > milk - 0.2 ? [0, 1, 2].map(i => <circle key={i} cx={730 + i * 55} cy={470 - ((fr * 4 + i * 30) % 90)} r={20} fill="#fff" stroke="#155ea8" strokeWidth={8} />) : null}
    </svg><div style={{position: 'absolute', left: 30, top: 580, fontSize: 50, opacity: t > push - 0.2 ? 1 : 0}}>PUSH = MORE MILK</div></Panel>
  </AbsoluteFill>); };
const Vet: React.FC = () => { const a = T_VET, b = T_SECRET; const fr = useCurrentFrame(); const t = a + fr / FPS; const happy = at('happy', a, a + 1.5), safe = at('safe', a, a + 2.1);
  const k = interpolate(t, [happy - 0.4, safe + 0.3], [0.12, 0.96], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (<AbsoluteFill><Bg c="#4a1b8f" /><Head small="WHAT VETS THINK" text="A GOOD SIGN" />
    <Box file="b.mp4" start={a} end={b} y={350} h={680} cuts={[{t: a, from: 12.6, p: 0.46, q: 0.42, z: 1.6, rate: 0.7}]} /><Credit top={1050} />
    <Panel top={1110} h={450}><div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', fontSize: 52}}>MOOD METER</div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 140, height: 90, borderRadius: 60, border: `8px solid ${INK}`, overflow: 'hidden', background: '#eee8d8'}}><div style={{width: `${k * 100}%`, height: '100%', background: G}} /></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 275, textAlign: 'center', fontSize: 82}}>{t > safe - 0.1 ? '😌 HAPPY + SAFE' : t > happy - 0.1 ? '😺 HAPPY' : '...'}</div></Panel>
  </AbsoluteFill>); };
const Secret: React.FC = () => { const a = T_SECRET, b = T_SURE; const fr = useCurrentFrame(); const t = a + fr / FPS;
  const scent = at('scent', a, a + 2), push = at('push', a, a + 3.3), mine = at('mine', a, a + 4.6);
  const glow = t > scent - 0.2 ? 0.7 + 0.3 * Math.sin(fr / 4) : 0; const tap = Math.sin(fr / 3.5);
  return (<AbsoluteFill><Bg c="#0f5c6b" /><Head small="THE SECRET" text="SCENT IN THE PAWS" />
    <Panel top={380} h={1210}><svg width={960} height={1210}>
      <Paw x={480} y={400} s={2.0 + 0.08 * Math.max(0, t > push - 0.2 ? tap : 0)} glow={glow} />
      {glow > 0 ? [0, 1, 2, 3, 4, 5].map(i => { const p = ((fr + i * 11) % 45) / 45; return <circle key={i} cx={480 + Math.cos(i) * (150 + 220 * p)} cy={480 + Math.sin(i * 2.3) * (60 + 200 * p)} r={20 * (1 - p) + 6} fill={V} opacity={1 - p} />; }) : null}
      {t > push - 0.2 ? [0, 1].map(i => <Paw key={i} x={330 + i * 300} y={900 + (i ? -tap : tap) * 18} s={0.55} />) : null}
    </svg><div style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', fontSize: 58}}>{t > scent - 0.2 ? 'SCENT GLANDS' : 'look closer...'}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1070, textAlign: 'center', fontSize: 76, color: R}}>{t > mine - 0.15 ? '"THIS IS MINE"' : ''}</div></Panel>
  </AbsoluteFill>); };
const Sure: React.FC = () => { const a = T_SURE, b = T_OUT; const fr = useCurrentFrame(); const t = a + fr / FPS; const comp = at('compliment', a, a + 3.6), claws = at('claws', a, a + 4.5);
  return (<AbsoluteFill><Bg c="#8a0018" /><Box file="a.mp4" start={a} end={b} cuts={[{t: a, from: 3.0, p: 0.45, q: 0.42, z: 1.3, rate: 0.7}, {t: comp - 1.2, from: 7.0, p: 0.4, q: 0.42, z: 1.4, rate: 0.7}]} />
    <Head small="HONEST ANSWER" text="NOBODY IS 100% SURE" /><Credit />
    <Card title="VERDICT" c="#8a0018"><div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center', fontWeight: 800, fontSize: 64, lineHeight: 1.35}}>{t > comp - 0.15 ? <>IF YOUR CAT KNEADS YOU,<br />IT&apos;S A COMPLIMENT</> : <span style={{fontSize: 130}}>🤔</span>}</div></Card>
    <Sequence from={f(claws - a)}><Stamp text="🐾 CLAWS INCLUDED" x={660} y={450} c={V} size={66} /></Sequence></AbsoluteFill>); };
const Outro: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const say = at('tell', T_OUT, T_OUT + 1.4) - T_OUT; const press = t > 0.9 && t < 1.15;
  return (<AbsoluteFill><Bg c="#8a1f3c" /><Pill text="YOUR TURN" x={540} y={200} size={84} />
    <div style={{position: 'absolute', left: 540, top: 380, transform: `translate(-50%,-50%) scale(${pop(fr, 2) * (press ? 0.9 : 1)})`, background: R, color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 90, padding: '16px 60px', whiteSpace: 'nowrap', borderRadius: 100, boxShadow: '0 14px 0 #8a001c'}}>{t > 1.1 ? 'FOLLOWING ✓' : 'FOLLOW'}</div>
    <div style={{position: 'absolute', left: 70, top: 500, width: 940, borderRadius: 44, background: '#fff', padding: '26px 0', textAlign: 'center', fontFamily: F, fontWeight: 800, color: INK, fontSize: 58, lineHeight: 1.35, transform: `scale(${pop(fr, f(say))})`}}>What does your cat knead? 🐾<br />Blanket, belly or YOU?<br /><span style={{color: R}}>COMMENT 👇</span></div>
    <Box file="b.mp4" start={T_OUT} end={END} y={1210} h={520} cuts={[{t: T_OUT, from: 6.0, p: 0.4, q: 0.42, z: 1.25, rate: 0.7}]} /><Credit top={1750} />
  </AbsoluteFill>); };
const Stamp: React.FC<{text: string; x: number; y: number; c?: string; size?: number}> = ({text, x, y, c = R, size = 70}) => { const fr = useCurrentFrame(); const s = spring({frame: fr, fps: FPS, config: {damping: 9, stiffness: 240}});
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${2.2 - 1.2 * s}) rotate(-7deg)`, opacity: Math.min(1, s * 2), fontFamily: F, fontWeight: 800, fontSize: size, color: '#fff', background: c, border: '8px solid #fff', borderRadius: 26, padding: '0 34px', whiteSpace: 'nowrap', boxShadow: '0 14px 30px #000a'}}>{text}</div>; };
const GROUPS: number[][] = (() => { const g: number[][] = []; let c: number[] = []; W.forEach((w, i) => { c.push(i); if (/[.,?!]$/.test(w.w) || c.length >= 3) { g.push(c); c = []; } }); if (c.length) g.push(c); return g; })();
const Captions: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS;
  const gi = GROUPS.findIndex(g => t >= W[g[0]].s - 0.05 && t < W[g[g.length - 1]].e + 0.2); if (gi < 0) return null;
  const grp = GROUPS[gi]; const cur = grp.filter(i => W[i].s <= t).pop() ?? grp[0];
  const top = t >= T_OUT ? 1110 : (t >= T_SECRET && t < T_SURE) ? 1650 : 1600;
  return (<div style={{position: 'absolute', left: 50, right: 50, top, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 44, fontFamily: F, fontWeight: 800, fontSize: 80, lineHeight: 1.1, color: '#fff', WebkitTextStroke: '10px #12062B', paintOrder: 'stroke fill', textTransform: 'uppercase'}}>
    {grp.map(i => { const on = i === cur; const sp = on ? spring({frame: fr - f(W[i].s), fps: FPS, config: {damping: 8, stiffness: 220, mass: 0.5}}) : 1;
      return <span key={i} style={{display: 'inline-block', color: on ? Y : '#fff', opacity: W[i].s <= t + 0.03 ? 1 : 0, transform: `scale(${on ? 1 + 0.12 * Math.min(1, sp) : 1})`}}>{W[i].w.replace(/[.,?!]/g, '')}</span>; })}</div>); };

export const Fsu10: React.FC = () => {
  const S = (a: number, b: number, C: React.FC) => <Sequence from={f(a)} durationInFrames={f(b) - f(a)}><C /></Sequence>;
  const cuts = [T_JOIN, T_WHY, T_VET, T_SECRET, T_SURE, T_OUT];
  return (<AbsoluteFill style={{background: INK}}>
    <Audio src={A('mix.wav')} />
    <Punch times={[at('joins', T_JOIN, 5), at('milk', T_WHY, 11), at('safe', T_VET, 16), at('mine', T_SECRET, 21.5), at('claws', T_SURE, 26.8)]}>{S(0, T_JOIN, Hook)}{S(T_JOIN, T_WHY, Join)}{S(T_WHY, T_VET, Why)}{S(T_VET, T_SECRET, Vet)}{S(T_SECRET, T_SURE, Secret)}{S(T_SURE, T_OUT, Sure)}{S(T_OUT, END, Outro)}</Punch>
    {cuts.map(x => <Sequence key={x} from={f(x) - 2} durationInFrames={9}><Flash /></Sequence>)}
    <Sequence from={f(T_VET + 0.2)} durationInFrames={f(3.0)}><Mid /></Sequence>
    <Sequence from={f(T_JOIN + 0.3)} durationInFrames={f(7)}><Qr /></Sequence>
    <Sequence from={f(at('joins', T_JOIN, 5))} durationInFrames={24}><Confetti /></Sequence>
    <Logo /><Captions />
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 14, width: `${(useCurrentFrame() / FSU10_TOTAL) * 100}%`, background: `linear-gradient(90deg, ${Y}, ${P})`}} />
  </AbsoluteFill>);
};
export const FsuThumb10: React.FC = () => (<AbsoluteFill style={{background: INK}}><Bg c="#1d6b3a" />
  <div style={{position: 'absolute', left: 30, top: 470, width: 1020, height: 1100, overflow: 'hidden', borderRadius: 50, border: `14px solid ${Y}`, boxShadow: '0 30px 60px #000c'}}><CutView file="b.mp4" c={{t: 0, from: 2.0, p: 0.4, q: 0.42, z: 1.3}} d={1000} w={992} h={1072} /></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 130, color: Y, WebkitTextStroke: '18px #12062B', paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>COPY CAT!</div>
  <div style={{position: 'absolute', left: 540, top: 380, transform: 'translate(-50%,-50%) rotate(-4deg)', fontFamily: F, fontWeight: 800, fontSize: 100, color: '#fff', background: R, borderRadius: 44, padding: '0 40px', border: '10px solid #fff', whiteSpace: 'nowrap'}}>MAKING BISCUITS</div>
  <div style={{position: 'absolute', left: 540, top: 1720, transform: 'translate(-50%,-50%)', fontFamily: F, fontWeight: 800, fontSize: 80, color: INK, background: Y, borderRadius: 34, padding: '4px 44px', whiteSpace: 'nowrap'}}>BUT WHY?</div>
</AbsoluteFill>);
