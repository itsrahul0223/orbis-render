import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, staticFile, Audio, OffthreadVideo, random} from 'remotion';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/600.css';
import words from '../../public/fsu02/words.json';
export const FSU2_FPS = 30;
export const FSU2_TOTAL = Math.round(37.7 * FSU2_FPS);
const F = "'Poppins', sans-serif";
const Y = '#FFD23F', P = '#FF4D8D', V = '#7C5CFF', G = '#3DDC84', INK = '#12062B';
const f = (s: number) => Math.round(s * FSU2_FPS);
const W: {w: string; s: number; e: number}[] = words as any;
const A = (n: string) => staticFile('fsu02/' + n);
const pop = (frame: number, delay = 0) => spring({frame: frame - delay, fps: FSU2_FPS, config: {damping: 9, stiffness: 180, mass: 0.7}});
// scene bounds in seconds (from word timings): hook, cat, dogs, goats, outro
const B = [0, 4.9, 13.85, 24.9, 33.85, 37.7];

const Bg: React.FC<{c1?: string}> = ({c1 = '#3a1b8f'}) => {
  const fr = useCurrentFrame();
  return (<AbsoluteFill style={{background: `radial-gradient(ellipse at ${50 + Math.sin(fr / 40) * 20}% 28%, ${c1} 0%, ${INK} 72%)`}}>
    {Array.from({length: 22}).map((_, i) => { const x = random('x' + i) * 1080, y0 = random('y' + i) * 1920, sp = 0.3 + random('s' + i) * 0.8; const y = (y0 - fr * sp * 2 + 4000) % 1920;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: 10 + random('r' + i) * 18, height: 10 + random('r' + i) * 18, borderRadius: 99, background: [Y, P, V][i % 3], opacity: 0.16}} />; })}
  </AbsoluteFill>);
};
const Pill: React.FC<{text: string; x: number; y: number; color?: string; delay?: number; rot?: number; size?: number; fg?: string}> = ({text, x, y, color = Y, delay = 0, rot = -3, size = 64, fg = INK}) => {
  const fr = useCurrentFrame(); const s = pop(fr, delay);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`, fontFamily: F, fontWeight: 800, fontSize: size, color: fg, background: color, padding: '8px 34px', borderRadius: 26, boxShadow: '0 10px 0 rgba(0,0,0,0.35)', whiteSpace: 'nowrap'}}>{text}</div>;
};

// framed clip box with push-in, enter slide and a glow border
const VBox: React.FC<{file: string; from: number; rate?: number; panX?: number; push?: number; y?: number; h?: number; punch?: number}> = ({file, from, rate = 1, panX = 0, push = 0.08, y = 290, h = 1010, punch}) => {
  const fr = useCurrentFrame();
  const enter = spring({frame: fr, fps: FSU2_FPS, config: {damping: 14, stiffness: 120, mass: 0.8}});
  const x = (1 - enter) * 1100;
  const pz = punch === undefined ? 0 : 0.09 * Math.max(0, 1 - Math.abs(fr / FSU2_FPS - punch) / 0.35);
  const z = 1.02 + push * Math.min(1, fr / 240) + pz;
  const px = panX * Math.min(1, fr / 240);
  return (<div style={{position: 'absolute', left: 0, top: y, width: 1080, height: h, transform: `translateX(${x}px)`, overflow: 'hidden', borderTop: `8px solid ${Y}`, borderBottom: `8px solid ${P}`, boxShadow: '0 0 60px rgba(124,92,255,0.55)', background: '#000'}}>
    <div style={{position: 'absolute', left: (1080 - h * 16 / 9) / 2 + px, top: 0, width: h * 16 / 9, height: h, transform: `scale(${z})`, transformOrigin: '50% 50%'}}>
      <OffthreadVideo src={A(file)} startFrom={f(from)} playbackRate={rate} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </div>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.78) 100%)'}} />
  </div>);
};

const Meter: React.FC<{at: number; score: number; label: string; showQr?: boolean}> = ({at, score, label}) => {
  const fr = useCurrentFrame(); const t = fr / FSU2_FPS;
  const shown = Math.min(score, Math.floor(interpolate(t, [at, at + 1.3], [0, score + 0.99], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})));
  const on = t >= at - 0.2; const s = pop(fr, f(at - 0.2));
  return (<div style={{position: 'absolute', left: 40, top: 1345, width: 1000, transform: `scale(${on ? s : 0.0})`, transformOrigin: '50% 0%'}}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: F, fontWeight: 800, color: '#fff'}}>
      <span style={{fontSize: 40, letterSpacing: 2, color: Y}}>FUNNY METER</span>
      <span style={{fontSize: 40, color: '#fff'}}>{label}</span>
      <span style={{fontSize: 96, lineHeight: 1, color: Y, textShadow: '0 6px 0 #0009'}}>{shown}<span style={{fontSize: 48, color: '#fff'}}>/10</span></span></div>
    <div style={{display: 'flex', gap: 8, marginTop: 6}}>
      {Array.from({length: 10}).map((_, i) => { const o = i < shown; const bump = o ? 1 + 0.35 * Math.max(0, 1 - (fr - f(at + i * 0.13)) / 6) : 1; return <div key={i} style={{flex: 1, height: 46, borderRadius: 14, background: o ? `linear-gradient(180deg, ${Y}, ${P})` : '#ffffff26', transform: `scaleY(${bump})`, boxShadow: o ? '0 0 20px rgba(255,210,63,0.6)' : 'none'}} />; })}
    </div></div>);
};

const Laugh: React.FC<{at: number; big: number}> = ({at, big}) => { const fr = useCurrentFrame(); const t = fr / FSU2_FPS; if (t < at) return null; const q = pop(fr, f(at)); const wob = Math.sin((fr - f(at)) / 3) * 8; const sz = 130 + big * 6;
  return (<div style={{position: 'absolute', right: 30, top: 980, transform: `scale(${q}) rotate(${wob}deg)`}}><svg width={sz} height={sz} viewBox="0 0 100 100"><circle cx={50} cy={50} r={46} fill={Y} stroke={INK} strokeWidth={5} /><path d="M24 38 Q32 28 40 38" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M60 38 Q68 28 76 38" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M24 56 Q50 92 76 56 Z" fill={INK} /><path d="M34 72 Q50 84 66 72 Q50 66 34 72Z" fill={P} /><path d="M82 52 Q92 62 84 72 Q80 62 82 52Z" fill="#6cf" /></svg></div>); };
const Stat: React.FC<{text: string; at: number}> = ({text, at}) => { const fr = useCurrentFrame(); const t = fr / FSU2_FPS; if (t < at) return null; const s = pop(fr, f(at));
  return <div style={{position: 'absolute', right: 30, top: 330, transform: `scale(${s}) rotate(3deg)`, fontFamily: F, fontWeight: 800, fontSize: 54, color: '#fff', background: 'linear-gradient(135deg,#FF0033,#c0002a)', padding: '8px 30px', borderRadius: 24, boxShadow: '0 8px 0 #0007'}}>{text}</div>; };

const ClipScene: React.FC<{num: number; file: string; from: number; rate?: number; panX?: number; src: string; meterAt: number; score: number; label: string; stat?: [string, number]; c1: string; tag: string; segs?: [number, number, number][]}> = (p) => {
  const fr = useCurrentFrame(); const bd = pop(fr, 4);
  return (<AbsoluteFill><Bg c1={p.c1} />
    <div style={{position: 'absolute', left: 54, top: 150, transform: `scale(${bd}) rotate(-6deg)`, transformOrigin: 'left center', fontFamily: F, fontWeight: 800, fontSize: 92, color: INK, background: Y, borderRadius: 24, padding: '0 34px', boxShadow: '0 9px 0 rgba(0,0,0,0.4)'}}>#{p.num}</div>
    <div style={{position: 'absolute', left: 300, top: 172, transform: `scale(${bd})`, transformOrigin: 'left center', fontFamily: F, fontWeight: 800, fontSize: 54, color: '#fff', textShadow: '0 6px 0 #0008', textTransform: 'uppercase'}}>{p.tag}</div>
    {p.segs ? p.segs.map(([a, fromS, rt], i) => <Sequence key={i} from={f(a)} durationInFrames={f((p.segs![i + 1] ? p.segs![i + 1][0] : 9.0) - a)}><VBox file={p.file} from={fromS} rate={rt} panX={p.panX} push={0.05} punch={p.meterAt - 0.1 - a} /></Sequence>) : <VBox file={p.file} from={p.from} rate={p.rate} panX={p.panX} punch={p.meterAt - 0.1} />}
    <div style={{position: 'absolute', left: 24, top: 1226, fontFamily: F, fontWeight: 600, fontSize: 26, color: '#fff', background: 'rgba(0,0,0,0.6)', borderRadius: 14, padding: '6px 18px'}}>Clip: {p.src} · YouTube</div>
    {p.stat ? <Stat text={p.stat[0]} at={p.stat[1]} /> : null}
    <Laugh at={p.meterAt + 0.6} big={p.score} />
    <Meter at={p.meterAt} score={p.score} label={p.label} />
  </AbsoluteFill>);
};

const Hook: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FSU2_FPS;
  const idx = t < 1.65 ? 0 : t < 3.3 ? 1 : 2; const files = [['k1.mp4', 3.0], ['k2.mp4', 3.5], ['k3.mp4', 3.5]] as const;
  const loc = fr - [0, f(1.65), f(3.3)][idx];
  return (<AbsoluteFill><Bg c1="#5a1b8f" />
    <Sequence from={[0, f(1.65), f(3.3)][idx]} key={idx}><VBox file={files[idx][0]} from={files[idx][1]} y={380} h={880} push={0.1} /></Sequence>
    <Pill text="3 VIRAL ANIMAL CLIPS" x={540} y={250} delay={3} size={66} />
    <Pill text="HOW FUNNY?" x={540} y={1440} color={P} delay={f(2.4)} size={96} rot={3} fg="#fff" />
    <div style={{position: 'absolute', left: 0, right: 0, top: 1290, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 52, color: Y, opacity: interpolate(loc, [0, 6], [0, 1], {extrapolateRight: 'clamp'})}}>{['#1 THE CAT', '#2 THE DOGS', '#3 THE GOAT'][idx]}</div>
  </AbsoluteFill>); };

const Outro: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FSU2_FPS; const s = pop(fr, 4); const press = t > 1.7 && t < 2.0; const bell = Math.sin(fr / 2.2) * 18 * Math.min(1, Math.max(0, t - 1.0)); const sh = pop(fr, f(2.4));
  return (<AbsoluteFill><Bg c1="#6a1b8f" />
    <Pill text="YOUR PICK?" x={540} y={300} delay={2} size={100} color={P} fg="#fff" />
    <div style={{position: 'absolute', left: 0, right: 0, top: 440, display: 'flex', justifyContent: 'center', gap: 22, fontFamily: F, fontWeight: 800, fontSize: 40, color: INK}}>
      {['#1 CAT', '#2 DOGS', '#3 GOAT'].map((x, i) => { const q = pop(fr, 8 + i * 5); return <span key={x} style={{background: [Y, '#fff', G][i], borderRadius: 40, padding: '14px 34px', transform: `scale(${q})`, boxShadow: '0 8px 0 #0006'}}>{x}</span>; })}</div>
    <div style={{position: 'absolute', left: 540, top: 720, transform: `translate(-50%,-50%) scale(${s * (press ? 0.92 : 1)})`, background: '#FF0033', color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 92, padding: '26px 84px', borderRadius: 100, boxShadow: '0 14px 0 #8a001c'}}>SUBSCRIBE</div>
    <div style={{position: 'absolute', left: 540, top: 910, transform: `translate(-50%,-50%) rotate(${bell}deg)`}}><svg width={120} height={120} viewBox="0 0 24 24"><path d="M12 2a6 6 0 0 0-6 6v4l-2 3h16l-2-3V8a6 6 0 0 0-6-6zm-2 17a2 2 0 0 0 4 0z" fill={Y} /></svg></div>
    <div style={{position: 'absolute', left: 540, top: 1070, transform: `translate(-50%,-50%) scale(${sh})`, display: 'flex', gap: 28, fontFamily: F, fontWeight: 800, fontSize: 56, color: INK}}>
      <span style={{background: '#fff', borderRadius: 60, padding: '12px 40px'}}>SHARE</span><span style={{background: Y, borderRadius: 60, padding: '12px 40px'}}>SAVE</span></div>
    <div style={{position: 'absolute', left: 90, right: 90, top: 1120, textAlign: 'center', transform: `scale(${pop(fr, f(1.2))}) rotate(-2deg)`, fontFamily: F, fontWeight: 800, fontSize: 50, color: INK, background: Y, borderRadius: 30, padding: '12px 0', boxShadow: '0 9px 0 #0006'}}>WINNER: THE DOGS 9/10</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1720, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 30, color: '#ffffffcc'}}>Clips © their owners · credited on screen</div>
  </AbsoluteFill>); };

const Board: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FSU2_FPS;
  const rows = [['CAT', 8, 13.0, B[1], B[2], '#2b5aa8'], ['DOGS', 9, 23.9, B[2], B[3], '#a8402b'], ['GOAT', 8, 32.9, B[3], B[4], '#2b8a4a']] as const;
  if (t < B[1] || t > B[4]) return null;
  return (<div style={{position: 'absolute', left: 40, top: 1500, width: 1000, display: 'flex', gap: 16}}>
    {rows.map(([n, sc, at, a, b, c], i) => { const cur = t >= a && t < b; const done = t >= at; const q = done ? pop(fr, f(at)) : 1;
      return <div key={n} style={{flex: 1, borderRadius: 26, padding: '12px 0', textAlign: 'center', fontFamily: F, fontWeight: 800, color: '#fff', background: cur ? `linear-gradient(135deg, ${c}, ${P})` : '#ffffff1f', border: cur ? `4px solid ${Y}` : '4px solid #ffffff22', transform: `scale(${cur ? 1.06 : 1})`, boxShadow: cur ? '0 0 30px rgba(255,210,63,0.5)' : 'none'}}>
        <div style={{fontSize: 30, opacity: 0.9}}>#{i + 1} {n}</div>
        <div style={{fontSize: 64, lineHeight: 1.1, color: done ? Y : '#ffffff55', transform: `scale(${q})`}}>{done ? sc : '?'}<span style={{fontSize: 30, color: '#fff'}}>{done ? '/10' : ''}</span></div></div>; })}
  </div>); };
const Logo: React.FC = () => (
  <div style={{position: 'absolute', left: 36, top: 54, display: 'flex', alignItems: 'center', gap: 14, fontFamily: F, fontWeight: 800, color: '#fff', fontSize: 38}}>
    <svg width={84} height={84} viewBox="0 0 84 84"><circle cx={42} cy={42} r={40} fill={Y} stroke={INK} strokeWidth={5} /><circle cx={30} cy={34} r={6} fill={INK} /><circle cx={54} cy={34} r={6} fill={INK} /><path d="M24 50 Q42 72 60 50" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /></svg>
    <span style={{textShadow: '0 4px 0 #0008'}}>Funny Side Up</span></div>);
const GROUPS: number[][] = (() => { const g: number[][] = []; let cur: number[] = []; W.forEach((w, i) => { cur.push(i); if (/[.,?!]$/.test(w.w) || cur.length >= 3) { g.push(cur); cur = []; } }); if (cur.length) g.push(cur); return g; })();
const Captions: React.FC = () => {
  const fr = useCurrentFrame(); const t = fr / FSU2_FPS;
  const gi = GROUPS.findIndex(g => t >= W[g[0]].s - 0.05 && t < W[g[g.length - 1]].e + 0.25);
  if (gi < 0) return null;
  const grp = GROUPS[gi]; const cur = grp.filter(i => W[i].s <= t).pop() ?? grp[0];
  const outro = t > B[4]; const top = t < B[1] ? 1560 : outro ? 1300 : 1085;
  return (<div style={{position: 'absolute', left: 40, right: 40, top, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 24, rowGap: 4, fontFamily: F, fontWeight: 800, fontSize: 80, lineHeight: 1.1, color: '#fff', textShadow: '0 8px 0 #000a, 0 0 30px #0008', textTransform: 'uppercase'}}>
    {grp.map(i => { const on = i === cur; const sp = on ? spring({frame: fr - Math.round(W[i].s * FSU2_FPS), fps: FSU2_FPS, config: {damping: 8, stiffness: 220, mass: 0.5}}) : 1; const vis = W[i].s <= t + 0.02;
      return <span key={i} style={{color: on ? Y : '#fff', display: 'inline-block', margin: '0 10px', opacity: vis ? 1 : 0, transform: `scale(${on ? 1 + 0.18 * Math.min(1, sp) : 1}) translateY(${on ? (1 - Math.min(1, sp)) * 14 : 0}px)`}}>{W[i].w.replace(/[.,?!]/g, '')}</span>; })}</div>);
};
const MidSub: React.FC = () => { const fr = useCurrentFrame(); const s = pop(fr, 2); const press = fr > 40 && fr < 50;
  return <div style={{position: 'absolute', right: 36, top: 62, transform: `scale(${s * (press ? 0.9 : 1)})`, background: '#FF0033', color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 40, padding: '12px 34px', borderRadius: 60, boxShadow: '0 7px 0 #8a001c'}}>▶ SUBSCRIBE</div>; };
const Qr: React.FC = () => { const fr = useCurrentFrame(); const s = pop(fr, 2);
  return <div style={{position: 'absolute', right: 36, top: 1690, transform: `scale(${s})`, transformOrigin: 'right center', background: '#fff', borderRadius: 22, padding: 10, display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 8px 0 #0006'}}>
    <img src={A('qr.png')} width={130} height={130} />
    <div style={{fontFamily: F, fontWeight: 800, fontSize: 26, color: INK, lineHeight: 1.15, width: 190}}>FREE health tips<br /><span style={{fontWeight: 600, fontSize: 21}}>Lumina Care on WhatsApp</span></div></div>; };
const Progress: React.FC = () => { const fr = useCurrentFrame(); return <div style={{position: 'absolute', left: 0, bottom: 0, height: 14, width: `${(fr / FSU2_TOTAL) * 100}%`, background: `linear-gradient(90deg, ${Y}, ${P})`}} />; };

export const Fsu02: React.FC = () => {
  const Fd: React.FC<{C: React.FC}> = ({C}) => { const fr = useCurrentFrame(); const o = interpolate(fr, [0, 6], [0, 1], {extrapolateRight: 'clamp'}); const fl = interpolate(fr, [0, 3, 9], [0.0, 0.55, 0], {extrapolateRight: 'clamp'}); return <AbsoluteFill style={{opacity: o}}><C /><AbsoluteFill style={{background: '#FFF4D6', opacity: fl, mixBlendMode: 'screen'}} /></AbsoluteFill>; };
  const S = (a: number, b: number, C: React.FC) => { const st = a === 0 ? 0 : f(a) - 6; return <Sequence from={st} durationInFrames={f(b) - st}><Fd C={C} /></Sequence>; };
  const Cat: React.FC = () => <ClipScene num={1} file="k1.mp4" from={0.5} src="Aaron's Animals" tag="The Cat" meterAt={7.4} score={8} label="Cat" c1="#2b5aa8" />;
  const Dogs: React.FC = () => <ClipScene num={2} file="k2.mp4" from={0} rate={0.92} src="Maymo" tag="The Dogs" meterAt={9.45} score={9} label="Dogs" stat={['400M+ VIEWS', 4.9]} c1="#a8402b" />;
  const Goat: React.FC = () => <ClipScene num={3} file="k3.mp4" from={0.5} segs={[[0, 0.3, 1], [4.2, 1.0, 0.5]]} src="Your Daily Laugh" tag="The Goat" meterAt={7.45} score={8} label="Goat" stat={['49M VIEWS', 2.9]} c1="#2b8a4a" />;
  return (<AbsoluteFill style={{background: INK}}>
    <Audio src={A('mix.wav')} />
    {S(B[0], B[1], Hook)}{S(B[1], B[2], Cat)}{S(B[2], B[3], Dogs)}{S(B[3], B[4], Goat)}{S(B[4], B[5], Outro)}
    <Sequence from={f(14.2)} durationInFrames={f(2.6)}><MidSub /></Sequence>
    <Sequence from={f(16.5)} durationInFrames={f(6.5)}><Qr /></Sequence>
    <Board /><Logo /><Captions /><Progress />
  </AbsoluteFill>);
};

export const FsuThumb2: React.FC = () => (<AbsoluteFill style={{background: INK}}>
  <Bg c1="#5a1b8f" />
  <div style={{position: 'absolute', left: 0, top: 330, width: 1080, height: 760, overflow: 'hidden', borderTop: `8px solid ${Y}`, borderBottom: `8px solid ${P}`}}>
    <div style={{position: 'absolute', left: (1080 - 760 * 16 / 9) / 2, top: 0, width: 760 * 16 / 9, height: 760}}><OffthreadVideo src={A('k2.mp4')} startFrom={f(3.5)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div></div>
  <Pill text="3 ANIMALS" x={540} y={200} size={96} delay={-30} />
  <Pill text="RATED /10" x={540} y={1240} color={P} fg="#fff" size={110} rot={3} delay={-30} />
  <Pill text="400M+ VIEWS" x={540} y={1450} color="#FF0033" fg="#fff" size={70} rot={-2} delay={-30} />
  <Logo />
</AbsoluteFill>);
