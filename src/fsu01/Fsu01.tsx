import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate, spring, Easing, staticFile, Audio, OffthreadVideo, random} from 'remotion';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/600.css';
import words from '../../public/fsu01/words.json';
export const FSU_FPS = 30;
export const FSU_TOTAL = Math.round(37.6 * FSU_FPS);
const F = "'Poppins', sans-serif";
const Y = '#FFD23F', P = '#FF4D8D', V = '#7C5CFF', G = '#3DDC84', INK = '#12062B';
const f = (s: number) => Math.round(s * FSU_FPS);
// BEAT TABLE (seconds from word timings, voice trimmed): [start,end,words,visual]
export const BEATS: [number, number, string, string][] = [
  [0.1, 4.2, 'This cat just saw a cucumber and completely lost its mind. Why?', 'Flow C2 jump teaser + slam title'],
  [4.3, 8.5, 'A cat is calmly eating. Someone quietly puts a cucumber behind him.', 'Flow C1 eating + arrow to cucumber'],
  [8.5, 12.0, 'He turns around, sees it, launches like a rocket.', 'Flow C2 jump + speed lines'],
  [12.0, 17.4, 'Scientists think the cucumber looks like a snake. Wired to jump first, think later.', 'SVG cucumber morphs to snake, brain reflex bar'],
  [17.5, 22.7, 'It appeared silently behind his back. Cats hate surprises.', 'SVG cat face eyes dilate, behind-the-back radar'],
  [22.8, 27.9, 'Vets say please stop. It stresses your cat.', 'Stop sign + heartbeat ECG race'],
  [28.0, 32.4, 'Rating: funny nine out of ten. Cat opinion zero.', 'Stars fill 9/10, cat vote 0'],
  [32.5, 37.6, 'Follow Funny Side Up. Share with a cat person.', 'CTA subscribe, bell, share'],
];
const W: {w: string; s: number; e: number}[] = (words as any);
const clip = (name: string) => staticFile('fsu01/' + name);
const useT = () => useCurrentFrame() / FSU_FPS;
const pop = (frame: number, delay = 0) => spring({frame: frame - delay, fps: FSU_FPS, config: {damping: 9, stiffness: 180, mass: 0.7}});

const Bg: React.FC<{hue?: number}> = ({hue = 0}) => {
  const fr = useCurrentFrame();
  return (<AbsoluteFill style={{background: `radial-gradient(ellipse at ${50 + Math.sin(fr / 40) * 15}% 30%, #3a1b8f 0%, ${INK} 70%)`}}>
    {Array.from({length: 26}).map((_, i) => {
      const x = random('x' + i) * 1080, y0 = random('y' + i) * 1920, sp = 0.3 + random('s' + i) * 0.8;
      const y = (y0 - fr * sp * 2 + 4000) % 1920;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: 10 + random('r' + i) * 18, height: 10 + random('r' + i) * 18, borderRadius: 99, background: [Y, P, V][i % 3], opacity: 0.18}} />;
    })}
  </AbsoluteFill>);
};

const Tag: React.FC<{text: string; x: number; y: number; color?: string; delay?: number; rot?: number; size?: number}> = ({text, x, y, color = Y, delay = 0, rot = -4, size = 74}) => {
  const fr = useCurrentFrame(); const s = pop(fr, delay);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`, fontFamily: F, fontWeight: 800, fontSize: size, color: INK, background: color, padding: '10px 36px', borderRadius: 28, boxShadow: '0 12px 0 rgba(0,0,0,0.35)', whiteSpace: 'nowrap'}}>{text}</div>;
};

// ---- scenes: every beat sits on a Flow clip of Mango (same kitchen, same grade); vector graphics are overlays only ----
const Clip: React.FC<{file: string; from: number; rate?: number; push?: number; shake?: number; zoom?: number}> = ({file, from, rate = 1, push = 0.07, shake = 0, zoom = 1.1}) => {
  const fr = useCurrentFrame(); const {durationInFrames} = useVideoConfig();
  const z = zoom * (1 + push * (fr / durationInFrames)); const sx = shake ? Math.sin(fr * 2.1) * shake : 0, sy = shake ? Math.cos(fr * 2.7) * shake : 0;
  return (<AbsoluteFill style={{overflow: 'hidden', background: INK}}>
    <AbsoluteFill style={{transform: `scale(${z}) translate(${sx}px,${sy}px)`, transformOrigin: '50% 30%'}}>
      <OffthreadVideo src={clip(file)} startFrom={f(from)} playbackRate={rate} muted style={{width: 1080, height: 1920, objectFit: 'cover'}} />
    </AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(18,6,43,0.5) 0%, rgba(18,6,43,0) 20%, rgba(18,6,43,0) 52%, rgba(18,6,43,0.88) 100%)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)'}} />
  </AbsoluteFill>);
};
const SceneHook: React.FC = () => (<AbsoluteFill><Clip file="c2_jump.mp4" from={3.4} shake={5} />
  <Tag text="CAT vs CUCUMBER" x={540} y={300} delay={2} rot={-3} size={84} />
  <Tag text="WHY?!" x={540} y={470} color={P} delay={f(2.9)} rot={4} size={110} /></AbsoluteFill>);
const SceneEat: React.FC = () => { const fr = useCurrentFrame(); const a = pop(fr, f(1.6));
  return (<AbsoluteFill><Clip file="c4_eat.mp4" from={0} />
    <Tag text="CALM CAT" x={290} y={300} delay={4} rot={-4} />
    <div style={{position: 'absolute', left: 640, top: 930, transform: `scale(${a}) rotate(${Math.sin(fr / 6) * 6}deg)`, fontFamily: F, fontWeight: 800, fontSize: 62, color: G, textShadow: '0 6px 0 #000a'}}>CUCUMBER &#8595;</div></AbsoluteFill>); };
const SceneJump: React.FC = () => { const fr = useCurrentFrame();
  return (<AbsoluteFill><Clip file="c2_jump.mp4" from={0} shake={4} push={0.1} />
    {Array.from({length: 12}).map((_, i) => <div key={i} style={{position: 'absolute', left: 50 + i * 85, top: ((fr * 46 + i * 190) % 1500), width: 5, height: 150, background: '#fff', opacity: 0.22, borderRadius: 4}} />)}
    <Tag text="LAUNCH!" x={540} y={300} color={P} delay={f(0.8)} rot={-5} size={110} /></AbsoluteFill>); };
const SceneSnake: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FSU_FPS;
  const reflex = interpolate(t, [3.0, 5.0], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (<AbsoluteFill><Clip file="c3_snake.mp4" from={0} />
    <Tag text={t < 1.6 ? 'A CUCUMBER...' : 'OR A SNAKE?'} x={540} y={300} color={t < 1.6 ? G : '#FF5A5A'} delay={2} />
    <div style={{position: 'absolute', left: 90, top: 1090, width: 900, fontFamily: F, fontWeight: 800, fontSize: 44, color: '#fff', textShadow: '0 5px 0 #0008'}}>JUMP-FIRST REFLEX
      <div style={{marginTop: 12, height: 40, borderRadius: 30, background: '#ffffff33', overflow: 'hidden'}}><div style={{width: `${reflex * 100}%`, height: '100%', background: `linear-gradient(90deg, ${Y}, ${P})`}} /></div></div></AbsoluteFill>); };
const SceneSilent: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FSU_FPS; const ring = (t * 1.4) % 1;
  return (<AbsoluteFill><Clip file="c4_eat.mp4" from={4.0} />
    <Tag text="SILENT + BEHIND" x={540} y={300} delay={4} rot={-3} size={80} color={P} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}><circle cx={900} cy={560} r={30 + ring * 150} fill="none" stroke={P} strokeWidth={8} opacity={1 - ring} /><circle cx={900} cy={560} r={22} fill={P} /></svg>
    {t > 2.2 ? <Tag text="!!" x={830} y={470} delay={f(2.3)} rot={8} size={130} /> : null}</AbsoluteFill>); };
const SceneVet: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FSU_FPS; const s = pop(fr, 3);
  const bpm = Math.round(interpolate(t, [0, 5], [70, 190], {extrapolateRight: 'clamp'}));
  const ecg = Array.from({length: 60}).map((_, i) => { const x = 60 + i * 16; const ph = ((i + fr * 0.9 * (1 + t * 0.3)) % 10); const y = 1190 + (ph < 1 ? -120 : ph < 2 ? 90 : ph < 3 ? -26 : 0); return `${i ? 'L' : 'M'}${x} ${y}`; }).join(' ');
  return (<AbsoluteFill><Clip file="c5_sofa.mp4" from={0} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(880,430) scale(${s})`}><polygon points="-170,-420 170,-420 420,-170 420,170 170,420 -170,420 -420,170 -420,-170" transform="scale(0.36)" fill="#E02B3A" stroke="#fff" strokeWidth={26} /><text x={0} y={22} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={74} fill="#fff">STOP</text></g>
      <path d={ecg} stroke={G} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    <Tag text="VETS SAY NO" x={400} y={300} delay={2} rot={-3} size={80} color={Y} />
    <div style={{position: 'absolute', left: 60, top: 470, fontFamily: F, fontWeight: 800, fontSize: 90, color: '#fff', textShadow: '0 6px 0 #000a'}}>{bpm}<span style={{fontSize: 40, color: P}}> BPM STRESS</span></div></AbsoluteFill>); };
const SceneRate: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FSU_FPS;
  const filled = Math.min(9, Math.floor(interpolate(t, [0.3, 2.0], [0, 9.99], {extrapolateRight: 'clamp'})));
  const vote = pop(fr, f(2.5));
  const star = (cx: number, cy: number, r: number) => Array.from({length: 10}).map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; return `${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`; }).join(' ');
  return (<AbsoluteFill><Clip file="c6_trophy.mp4" from={4.0} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      {Array.from({length: 10}).map((_, i) => { const cx = 75 + i * 103, cy = 400; const on = i < filled; const sc = on ? 1 + 0.3 * Math.max(0, 1 - ((fr - f(0.3 + i * 0.18)) / 6)) : 1; return <polygon key={i} points={star(cx, cy, 46)} fill={on ? Y : '#ffffff33'} stroke={on ? '#fff' : '#ffffff55'} strokeWidth={4} transform={`translate(${cx},${cy}) scale(${sc}) translate(${-cx},${-cy})`} />; })}
      {filled >= 9 ? Array.from({length: 40}).map((_, i) => { const a = random('c' + i) * 6.28, d = ((fr - f(1.9)) * (6 + random('d' + i) * 8)); return <rect key={i} x={540 + Math.cos(a) * d} y={900 + Math.sin(a) * d + d * d / 260} width={14} height={22} fill={[Y, P, V, G][i % 4]} opacity={Math.max(0, 1 - d / 700)} />; }) : null}</svg>
    <Tag text="FUNNY RATING" x={540} y={300} delay={2} size={74} rot={-2} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 880, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 170, color: Y, textShadow: '0 10px 0 #0009'}}>{filled}<span style={{fontSize: 90, color: '#fff'}}>/10</span></div>
    {t > 2.4 ? <div style={{position: 'absolute', left: 0, right: 0, top: 1120, textAlign: 'center', transform: `scale(${vote}) rotate(-3deg)`, fontFamily: F, fontWeight: 800, fontSize: 60, color: '#fff', background: '#E02B3A', margin: '0 140px', borderRadius: 24, padding: '8px 0'}}>CAT'S VOTE: 0/10</div> : null}</AbsoluteFill>); };
const SceneCta: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FSU_FPS;
  const s = pop(fr, 4); const press = t > 1.8 && t < 2.1; const bell = Math.sin(fr / 2.2) * 18 * Math.min(1, Math.max(0, t - 1.2)); const sh = pop(fr, f(2.8));
  return (<AbsoluteFill><Clip file="c5_sofa.mp4" from={4.6} rate={0.65} push={0.05} />
    <Tag text="LIKED IT?" x={540} y={290} delay={2} size={90} color={P} />
    <div style={{position: 'absolute', left: 540, top: 560, transform: `translate(-50%,-50%) scale(${s * (press ? 0.92 : 1)})`, background: '#FF0033', color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 88, padding: '26px 80px', borderRadius: 100, boxShadow: '0 14px 0 #8a001c'}}>SUBSCRIBE</div>
    <div style={{position: 'absolute', left: 540, top: 740, transform: `translate(-50%,-50%) rotate(${bell}deg)`}}><svg width={120} height={120} viewBox="0 0 24 24"><path d="M12 2a6 6 0 0 0-6 6v4l-2 3h16l-2-3V8a6 6 0 0 0-6-6zm-2 17a2 2 0 0 0 4 0z" fill={Y} /></svg></div>
    <div style={{position: 'absolute', left: 540, top: 900, transform: `translate(-50%,-50%) scale(${sh})`, display: 'flex', gap: 28, fontFamily: F, fontWeight: 800, fontSize: 56, color: INK}}>
      <span style={{background: '#fff', borderRadius: 60, padding: '12px 40px'}}>SHARE</span><span style={{background: Y, borderRadius: 60, padding: '12px 40px'}}>SAVE</span></div></AbsoluteFill>); };

// ---- overlay: logo, captions, mid subscribe, QR ----
const Logo: React.FC = () => (
  <div style={{position: 'absolute', left: 36, top: 54, display: 'flex', alignItems: 'center', gap: 14, fontFamily: F, fontWeight: 800, color: '#fff', fontSize: 38}}>
    <svg width={84} height={84} viewBox="0 0 84 84"><circle cx={42} cy={42} r={40} fill={Y} stroke={INK} strokeWidth={5} /><circle cx={30} cy={34} r={6} fill={INK} /><circle cx={54} cy={34} r={6} fill={INK} /><path d="M24 50 Q42 72 60 50" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /></svg>
    <span style={{textShadow: '0 4px 0 #0008'}}>Funny Side Up</span></div>);
const GROUPS: number[][] = (() => { const g: number[][] = []; let cur: number[] = []; W.forEach((w, i) => { cur.push(i); if (/[.,?!]$/.test(w.w) || cur.length >= 3) { g.push(cur); cur = []; } }); if (cur.length) g.push(cur); return g; })();
const Captions: React.FC = () => {
  const t = useT(); const fr = useCurrentFrame();
  let gi = GROUPS.findIndex(g => t >= W[g[0]].s - 0.05 && t < W[g[g.length - 1]].e + 0.25);
  if (gi < 0) return null;
  const grp = GROUPS[gi]; const cur = grp.filter(i => W[i].s <= t).pop() ?? grp[0];
  return (<div style={{position: 'absolute', left: 40, right: 40, top: 1290, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 26, rowGap: 4, fontFamily: F, fontWeight: 800, fontSize: 90, lineHeight: 1.1, color: '#fff', textShadow: '0 8px 0 #000a, 0 0 30px #0008', textTransform: 'uppercase'}}>
    {grp.map(i => { const on = i === cur; const sp = on ? spring({frame: fr - Math.round(W[i].s * FSU_FPS), fps: FSU_FPS, config: {damping: 8, stiffness: 220, mass: 0.5}}) : 1; const vis = W[i].s <= t + 0.02;
      return <span key={i} style={{color: on ? Y : '#fff', display: 'inline-block', margin: '0', opacity: vis ? 1 : 0.0, transform: `scale(${on ? 1 + 0.18 * Math.min(1, sp) : 1}) translateY(${on ? (1 - Math.min(1, sp)) * 14 : 0}px)`}}>{W[i].w.replace(/[.,?!]/g, '')}</span>; })}</div>);
};
const MidSub: React.FC = () => { const fr = useCurrentFrame(); const s = pop(fr, 2); const press = fr > 40 && fr < 50;
  return <div style={{position: 'absolute', right: 36, top: 62, transform: `scale(${s * (press ? 0.9 : 1)})`, background: '#FF0033', color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 40, padding: '12px 34px', borderRadius: 60, boxShadow: '0 7px 0 #8a001c'}}>▶ SUBSCRIBE</div>; };
const Qr: React.FC = () => { const fr = useCurrentFrame(); const s = pop(fr, 2);
  return <div style={{position: 'absolute', right: 36, top: 1640, transform: `scale(${s})`, transformOrigin: 'right center', background: '#fff', borderRadius: 22, padding: 12, display: 'flex', alignItems: 'center', gap: 14, boxShadow: '0 8px 0 #0006'}}>
    <img src={staticFile('fsu01/qr.png')} width={150} height={150} />
    <div style={{fontFamily: F, fontWeight: 800, fontSize: 28, color: INK, lineHeight: 1.15, width: 190}}>FREE health tips<br /><span style={{fontWeight: 600, fontSize: 22}}>Lumina Care on WhatsApp</span></div></div>; };
const Progress: React.FC = () => { const fr = useCurrentFrame(); return <div style={{position: 'absolute', left: 0, bottom: 0, height: 14, width: `${(fr / FSU_TOTAL) * 100}%`, background: `linear-gradient(90deg, ${Y}, ${P})`}} />; };

export const Fsu01: React.FC = () => {
  const Fd: React.FC<{C: React.FC}> = ({C}) => { const fr = useCurrentFrame(); const o = interpolate(fr, [0, 8], [0, 1], {extrapolateRight: 'clamp'}); const k = interpolate(fr, [0, 8], [1.06, 1], {extrapolateRight: 'clamp'}); const fl = interpolate(fr, [0, 3, 9], [0.0, 0.5, 0], {extrapolateRight: 'clamp'}); return <AbsoluteFill style={{opacity: o, transform: `scale(${k})`}}><C /><AbsoluteFill style={{background: '#FFF4D6', opacity: fl, mixBlendMode: 'screen'}} /></AbsoluteFill>; };
  const S = (a: number, b: number, C: React.FC) => { const st = a === 0 ? 0 : f(a) - 8; return <Sequence from={st} durationInFrames={f(b) - st}><Fd C={C} /></Sequence>; };
  return (<AbsoluteFill style={{background: INK}}>
    <Audio src={staticFile('fsu01/mix.wav')} />
    {S(0, 4.3, SceneHook)}{S(4.3, 8.5, SceneEat)}{S(8.5, 12.0, SceneJump)}{S(12.0, 17.45, SceneSnake)}{S(17.45, 22.75, SceneSilent)}{S(22.75, 27.95, SceneVet)}{S(27.95, 32.45, SceneRate)}{S(32.45, 37.6, SceneCta)}
    <Sequence from={f(13.2)} durationInFrames={f(2.6)}><MidSub /></Sequence>
    <Sequence from={f(19.0)} durationInFrames={f(8.5)}><Qr /></Sequence>
    <Logo /><Captions /><Progress />
  </AbsoluteFill>);
};

export const FsuThumb: React.FC = () => (<AbsoluteFill style={{background: INK}}>
  <AbsoluteFill style={{transform: 'scale(1.12)', transformOrigin: '50% 40%'}}><OffthreadVideo src={clip('c2_jump.mp4')} startFrom={f(5.0)} muted style={{width: 1080, height: 1920, objectFit: 'cover'}} /></AbsoluteFill>
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(18,6,43,0.75) 0%, rgba(18,6,43,0) 30%, rgba(18,6,43,0) 55%, rgba(18,6,43,0.9) 100%)'}} />
  <Tag text="WHY CATS" x={540} y={260} size={120} rot={-3} delay={-30} />
  <Tag text="FEAR CUCUMBERS" x={540} y={430} size={96} rot={2} color={P} delay={-30} />
  <Tag text="FUNNY: 9/10" x={540} y={1650} size={100} rot={-2} color={G} delay={-30} />
  <Logo /></AbsoluteFill>);
