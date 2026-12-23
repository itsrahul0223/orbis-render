import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, staticFile, Audio, OffthreadVideo, Img, random} from 'remotion';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/600.css';
import words from '../../public/fsu16/words.json';
type Wd = {w: string; s: number; e: number};
const W: Wd[] = words as any;
const FPS = 30;
const END = W[W.length - 1].e + 1.3;
export const FSU16_TOTAL = Math.round(END * FPS);
const F = "'Poppins', sans-serif";
const Y = '#FFD23F', P = '#FF4D8D', V = '#7C5CFF', G = '#3DDC84', INK = '#12062B', R = '#FF0033';
const f = (s: number) => Math.round(s * FPS);
const A = (n: string) => staticFile('fsu16/' + n);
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


const T1 = 3.8, T2 = 13.08, T3 = 21.45, T4 = 29.45, T_OUT = 37.05;
type C16 = {t: number; file: string; from: number; rate?: number; p: number; q: number; z: number; label: string; img?: boolean};
const arOf = (n: string) => (n[0] === 'v' || n === 's4.jpg' ? 1 : 4 / 3);
const V16: React.FC<{c: C16; d: number; w: number; h: number}> = ({c, d, w, h}) => { const fr = useCurrentFrame(); const ar = arOf(c.file); const z = c.z * (1 + 0.08 * fr / d); const bh = Math.max(h, w / ar), bw = bh * ar;
  const left = Math.min(0, Math.max(w - bw * z, w / 2 - c.p * bw * z)), top = Math.min(0, Math.max(h - bh * z, h / 2 - c.q * bh * z)); const st: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};
  return <div style={{position: 'absolute', left, top, width: bw * z, height: bh * z, filter: c.img ? 'grayscale(1) contrast(1.15)' : 'contrast(1.06) saturate(1.12)'}}>{c.img ? <Img src={A(c.file)} style={st} /> : <OffthreadVideo src={A(c.file)} startFrom={f(c.from)} playbackRate={c.rate ?? 1} muted style={st} />}</div>; };
const Cctv: React.FC<{cam: string}> = ({cam}) => { const fr = useCurrentFrame(); const pad = (n: number) => String(n).padStart(2, '0'); return <AbsoluteFill style={{fontFamily: 'monospace', fontWeight: 700, color: '#fff', fontSize: 34, textShadow: '0 0 8px #000'}}>
  <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, #0003 0 2px, transparent 2px 7px)'}} /><AbsoluteFill style={{boxShadow: 'inset 0 0 130px #000b'}} />
  <div style={{position: 'absolute', left: 0, right: 0, height: 90, top: (fr * 9) % 1100 - 100, background: 'linear-gradient(#fff0, #ffffff1c, #fff0)'}} />
  <div style={{position: 'absolute', left: 28, top: 22, display: 'flex', alignItems: 'center', gap: 12}}><div style={{width: 24, height: 24, borderRadius: 20, background: R, opacity: fr % 30 < 18 ? 1 : 0.15}} />REC</div>
  <div style={{position: 'absolute', right: 28, top: 22}}>{cam}</div><div style={{position: 'absolute', right: 28, bottom: 22}}>03:{pad(12 + Math.floor(fr / 1800))}:{pad(Math.floor(fr / 30) % 60)}:{pad(fr % 30)}</div></AbsoluteFill>; };
const Frame: React.FC<{cuts: C16[]; start: number; end: number; y: number; h: number; cam?: string}> = ({cuts, start, end, y, h, cam = 'CAM 00'}) => (
  <div style={{position: 'absolute', left: 30, top: y, width: 1020, height: h, overflow: 'hidden', borderRadius: 44, border: `8px solid ${Y}`, boxShadow: `0 30px 70px #000c, 0 0 50px ${V}88`, background: '#000'}}>
    {cuts.map((c, i) => { const next = i + 1 < cuts.length ? cuts[i + 1].t : end; return <Sequence key={i} from={f(c.t) - f(start)} durationInFrames={Math.max(1, f(next) - f(c.t))}><V16 c={c} d={f(next) - f(c.t)} w={1004} h={h - 16} /></Sequence>; })}<Cctv cam={cam} />
  </div>);
const Cred: React.FC<{who: string; top: number}> = ({who, top}) => <div style={{position: 'absolute', left: 54, top, fontFamily: F, fontWeight: 600, fontSize: 28, color: '#fff', background: '#000b', borderRadius: 14, padding: '5px 18px'}}>Clip: {who} · YouTube</div>;
const CaseFile: React.FC<{charge: string; label: string; since: number; n: number; total: number}> = ({charge, label, since, n, total}) => { const fr = useCurrentFrame(); const k = spring({frame: fr - since, fps: FPS, config: {damping: 9, stiffness: 220}});
  return <div style={{position: 'absolute', left: 60, top: 1320, width: 960, height: 250, borderRadius: 30, background: '#F3DDA8', boxShadow: '0 16px 0 #0007', fontFamily: F, fontWeight: 800, color: INK}}>
    <div style={{position: 'absolute', right: 40, top: -38, height: 44, padding: '0 30px', lineHeight: '44px', borderRadius: '18px 18px 0 0', background: '#F3DDA8', fontSize: 28, letterSpacing: 3}}>CASE FILE</div>
    <div style={{position: 'absolute', left: 40, top: 22, fontSize: 38, whiteSpace: 'nowrap'}}>CHARGE: <span style={{color: '#c1002a'}}>{charge}</span></div>
    <div style={{position: 'absolute', left: 30, right: 30, top: 90, height: 1, borderTop: `5px dashed ${INK}55`}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 108, textAlign: 'center', fontSize: 62, whiteSpace: 'nowrap', transform: `scale(${0.8 + 0.2 * k})`}}>{label}</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 16, display: 'flex', justifyContent: 'center', gap: 12}}>{Array.from({length: total}).map((_, i) => <div key={i} style={{width: 54, height: 12, borderRadius: 9, background: i <= n ? '#c1002a' : '#0002'}} />)}</div></div>; };
const Seg: React.FC<{a: number; b: number; bg: string; num: string; name: string; who: string; charge: string; verdict: string; vc: string; vt: number; cuts: C16[]}> = ({a, b, bg, num, name, who, charge, verdict, vc, vt, cuts}) => { const fr = useCurrentFrame();
  let i = 0; cuts.forEach((c, k) => { if (f(c.t) - f(a) <= fr) i = k; });
  return (<AbsoluteFill><Bg c={bg} /><Head small={'CASE ' + num} text={name} /><Frame cuts={cuts} start={a} end={b} y={340} h={900} cam={'CAM 0' + num} /><Cred who={who} top={1256} />
    <CaseFile charge={charge} label={cuts[i].label} since={f(cuts[i].t) - f(a)} n={i} total={cuts.length} />
    <Sequence from={0} durationInFrames={24}><Stamp text={'CASE ' + num} x={250} y={1140} c={R} size={86} /></Sequence>
    <Sequence from={f(vt) - f(a)}><Stamp text={verdict} x={560} y={1120} c={vc} size={96} /></Sequence></AbsoluteFill>); };
const gull: C16[] = [
  {t: T1, file: 'g.mp4', from: 0.1, rate: 0.7, p: 0.5, q: 0.5, z: 1.2, label: '👀 The suspect'},
  {t: 6.2, file: 'g.mp4', from: 1.85, rate: 0.6, p: 0.54, q: 0.52, z: 2.0, label: '😇 Looks innocent'},
  {t: 7.42, file: 'g.mp4', from: 4.9, rate: 1, p: 0.5, q: 0.5, z: 1.6, label: '🚪 In it goes'},
  {t: 8.36, file: 'g.mp4', from: 6.55, rate: 0.46, p: 0.5, q: 0.52, z: 1.6, label: '🏃 And out'},
  {t: 9.95, file: 'g.mp4', from: 7.3, rate: 0.95, p: 0.52, q: 0.53, z: 1.7, label: '🍟 Bag of chips'},
  {t: 10.95, file: 's1.jpg', img: true, from: 0, p: 0.57, q: 0.5, z: 2.2, label: '💸 Did not pay'}];
const beagle: C16[] = [
  {t: T2, file: 'b.mp4', from: 4.0, rate: 0.5, p: 0.35, q: 0.5, z: 1.05, label: '🪑 The chair'},
  {t: 14.4, file: 'b.mp4', from: 4.7, rate: 0.55, p: 0.35, q: 0.5, z: 1.25, label: '❓ Who moves it?'},
  {t: 15.98, file: 'b.mp4', from: 7.4, rate: 1, p: 0.3, q: 0.48, z: 1.6, label: '🐶 The beagle'},
  {t: 17.18, file: 'b.mp4', from: 12.3, rate: 1, p: 0.28, q: 0.5, z: 1.2, label: '💪 One push'},
  {t: 18.08, file: 'b.mp4', from: 14.0, rate: 1, p: 0.28, q: 0.5, z: 1.3, label: '💪 Another push'},
  {t: 19.02, file: 'b.mp4', from: 19.4, rate: 1.4, p: 0.35, q: 0.45, z: 1.1, label: '⬆️ Then up'},
  {t: 20.1, file: 'b.mp4', from: 23.0, rate: 1, p: 0.45, q: 0.25, z: 1.6, label: '🍗 Straight to the food'}];
const coon: C16[] = [
  {t: T3, file: 'r.mp4', from: 1.9, p: 0.55, q: 0.4, z: 1.05, label: '🔦 Night visitor'},
  {t: 22.55, file: 'r.mp4', from: 3.1, p: 0.5, q: 0.4, z: 1.2, label: '🦝 In the door flap'},
  {t: 24.08, file: 'r.mp4', from: 7.6, p: 0.42, q: 0.45, z: 1.25, label: '👀 Checks the room'},
  {t: 25.2, file: 'r.mp4', from: 19.2, p: 0.5, q: 0.5, z: 1.15, label: '✊ Grabs the rug'},
  {t: 26.98, file: 'r.mp4', from: 24.4, p: 0.45, q: 0.45, z: 1.35, label: '😱 The WHOLE rug'},
  {t: 28.2, file: 'r.mp4', from: 34.2, p: 0.48, q: 0.5, z: 1.15, label: '💨 Gone'}];
const vase: C16[] = [
  {t: T4, file: 'v.mp4', from: 0.05, p: 0.52, q: 0.36, z: 1.35, label: '🏺 The vase'},
  {t: 30.5, file: 'v.mp4', from: 1.15, rate: 0.8, p: 0.55, q: 0.5, z: 1.6, label: '🐾 About to push'},
  {t: 32.68, file: 'v.mp4', from: 3.4, rate: 1, p: 0.55, q: 0.47, z: 2.3, label: '📸 Sees the camera'},
  {t: 34.2, file: 'v.mp4', from: 6.15, rate: 0.68, p: 0.56, q: 0.5, z: 1.7, label: '😇 Puts it back'}];
const Hook: React.FC = () => { const fr = useCurrentFrame(); const ts = [0, 1.1, 2.1, 2.95];
  const cuts: C16[] = [
    {t: ts[0], file: 'r.mp4', from: 11.0, p: 0.45, q: 0.4, z: 1.35, label: ''},
    {t: ts[1], file: 'b.mp4', from: 26.0, p: 0.4, q: 0.35, z: 1.3, label: ''},
    {t: ts[2], file: 'g.mp4', from: 3.2, p: 0.52, q: 0.5, z: 1.9, label: ''},
    {t: ts[3], file: 'v.mp4', from: 5.05, p: 0.55, q: 0.5, z: 1.8, label: ''}];
  return (<AbsoluteFill><Bg c="#8a0018" /><Frame cuts={cuts} start={0} end={T1} y={520} h={950} cam="ALL CAMS" />
    <Pill text="CAUGHT ON CAMERA 🚨" x={540} y={200} c="#fff" size={58} d={-20} />
    <div style={{...big(262, Y, 108), transform: `scale(${pop(fr, -8)})`}}>4 ANIMAL CRIMES</div>
    {[1, 2, 3, 4].map(n => <Sequence key={n} from={f(ts[n - 1])}><Pill text={String(n)} x={150 + n * 156} y={1545} size={56} c={[P, G, Y, '#fff'][n - 1]} /></Sequence>)}
  </AbsoluteFill>); };
const Outro: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const fol = 38.8 - T_OUT; const press = t > fol + 0.5 && t < fol + 0.75;
  return (<AbsoluteFill><Bg c="#8a0018" /><Pill text="WHO IS THE WORST?" x={540} y={200} size={66} />
    {([['s1.jpg', '1 · CHIPS', 60, 2.0], ['s2.jpg', '2 · CHAIR', 45, 1.25], ['s3.jpg', '3 · RUG', 40, 1.2], ['s4.jpg', '4 · VASE', 60, 1.6]] as [string, string, number, number][]).map(([file, n, px, z], i) => <div key={i} style={{position: 'absolute', left: 50 + (i % 2) * 500, top: 290 + Math.floor(i / 2) * 420, width: 480, height: 400, borderRadius: 34, overflow: 'hidden', border: `8px solid ${[P, G, Y, '#fff'][i]}`, transform: `scale(${pop(fr, i * 3)}) rotate(${(i % 2 ? 1 : -1) * 1.2}deg)`}}>
      <Img src={A(file)} style={{width: '100%', height: '100%', objectFit: 'cover', transformOrigin: `${px}% ${i === 1 ? 20 : 52}%`, transform: `scale(${z + fr * 0.0006})`}} />
      <div style={{position: 'absolute', left: 16, bottom: 12, fontFamily: F, fontWeight: 800, fontSize: 40, color: INK, background: Y, borderRadius: 18, padding: '2px 20px'}}>{n}</div></div>)}
    <div style={{position: 'absolute', left: 540, top: 1200, fontFamily: F, fontWeight: 800, fontSize: 54, color: '#fff', whiteSpace: 'nowrap', transform: 'translate(-50%,-50%)'}}>VOTE 1, 2, 3 or 4 👇</div>
    <Sequence from={f(fol)}><div style={{position: 'absolute', left: 540, top: 1360, transform: `translate(-50%,-50%) scale(${press ? 0.9 : 1})`, background: R, color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 84, padding: '14px 60px', whiteSpace: 'nowrap', borderRadius: 100, boxShadow: '0 14px 0 #8a001c'}}>{t > fol + 0.7 ? 'FOLLOWING ✓' : 'FOLLOW'}</div>
      <Pill text="SEND TO YOUR PARTNER IN CRIME 📤" x={540} y={1500} size={42} c="#fff" /></Sequence>
    <div style={{position: 'absolute', left: 30, right: 30, top: 1850, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 24, color: '#fff'}}>Clips: meatswingproductionz · Cheng See · Sergey Grebnev · graced</div></AbsoluteFill>); };
const Stamp: React.FC<{text: string; x: number; y: number; c?: string; size?: number}> = ({text, x, y, c = R, size = 70}) => { const fr = useCurrentFrame(); const s = spring({frame: fr, fps: FPS, config: {damping: 9, stiffness: 240}});
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${2.2 - 1.2 * s}) rotate(-7deg)`, opacity: Math.min(1, s * 2), fontFamily: F, fontWeight: 800, fontSize: size, color: '#fff', background: c, border: '8px solid #fff', borderRadius: 26, padding: '0 34px', whiteSpace: 'nowrap', boxShadow: '0 14px 30px #000a'}}>{text}</div>; };
const GROUPS: number[][] = (() => { const g: number[][] = []; let c: number[] = []; W.forEach((w, i) => { c.push(i); if (/[.,?!]$/.test(w.w) || c.length >= 3) { g.push(c); c = []; } }); if (c.length) g.push(c); return g; })();
const Captions: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS;
  const gi = GROUPS.findIndex(g => t >= W[g[0]].s - 0.05 && t < W[g[g.length - 1]].e + 0.2); if (gi < 0) return null;
  const grp = GROUPS[gi]; const cur = grp.filter(i => W[i].s <= t).pop() ?? grp[0];
  const top = 1610;
  return (<div style={{position: 'absolute', left: 50, right: 50, top, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 44, fontFamily: F, fontWeight: 800, fontSize: 80, lineHeight: 1.1, color: '#fff', WebkitTextStroke: '10px #12062B', paintOrder: 'stroke fill', textTransform: 'uppercase'}}>
    {grp.map(i => { const on = i === cur; const sp = on ? spring({frame: fr - f(W[i].s), fps: FPS, config: {damping: 8, stiffness: 220, mass: 0.5}}) : 1;
      return <span key={i} style={{display: 'inline-block', color: on ? Y : '#fff', opacity: W[i].s <= t + 0.03 ? 1 : 0, transform: `scale(${on ? 1 + 0.12 * Math.min(1, sp) : 1})`}}>{W[i].w.replace(/[.,?!]/g, '')}</span>; })}</div>); };

export const Fsu16: React.FC = () => {
  const S = (a: number, b: number, c: React.ReactNode) => <Sequence from={f(a)} durationInFrames={f(b) - f(a)}>{c}</Sequence>;
  const cuts = [T1, T2, T3, T4, T_OUT];
  return (<AbsoluteFill style={{background: INK}}>
    <Audio src={A('mix.wav')} />
    <Punch times={[10.95, 15.98, 20.5, 26.98, 28.5, 32.68, 35.3]}>{S(0, T1, <Hook />)}
      {S(T1, T2, <Seg a={T1} b={T2} bg="#155ea8" num="1" name="THE SHOPLIFTER" who="meatswingproductionz" charge="STEALING CHIPS" verdict="GUILTY" vc={R} vt={11.4} cuts={gull} />)}
      {S(T2, T3, <Seg a={T2} b={T3} bg="#4a1b8f" num="2" name="THE CHAIR MOVER" who="Cheng See" charge="FOOD THEFT" verdict="GUILTY" vc={R} vt={20.6} cuts={beagle} />)}
      {S(T3, T4, <Seg a={T3} b={T4} bg="#0f5c6b" num="3" name="THE RUG BURGLAR" who="Sergey Grebnev" charge="STEALING A RUG" verdict="VERY GUILTY" vc={R} vt={28.4} cuts={coon} />)}
      {S(T4, T_OUT, <Seg a={T4} b={T_OUT} bg="#a8501b" num="4" name="THE VASE PUSHER" who="graced" charge="ATTEMPTED VASE" verdict="CHARGES DROPPED" vc="#0a8f4a" vt={35.5} cuts={vase} />)}
      {S(T_OUT, END, <Outro />)}</Punch>
    {cuts.map(x => <Sequence key={x} from={f(x) - 2} durationInFrames={9}><Flash /></Sequence>)}
    <Sequence from={f(22.6)} durationInFrames={f(3.0)}><Mid /></Sequence>
    <Sequence from={f(13.4)} durationInFrames={f(7.5)}><Qr /></Sequence>
    <Sequence from={f(35.5)} durationInFrames={24}><Confetti /></Sequence>
    <Logo /><Captions />
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 14, width: `${(useCurrentFrame() / FSU16_TOTAL) * 100}%`, background: `linear-gradient(90deg, ${Y}, ${P})`}} />
  </AbsoluteFill>);
};
export const FsuThumb16: React.FC = () => (<AbsoluteFill style={{background: INK}}><Bg c="#8a0018" />
  <div style={{position: 'absolute', left: 40, top: 520, width: 1000, height: 1130, borderRadius: 46, overflow: 'hidden', border: `14px solid ${Y}`, boxShadow: '0 30px 60px #000c'}}><Img src={A('s3.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '38% 40%', transform: 'scale(1.12)', filter: 'contrast(1.15) brightness(1.15)'}} /></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 170, color: Y, WebkitTextStroke: '20px #12062B', paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>IT STOLE</div>
  <div style={{position: 'absolute', left: 540, top: 420, transform: 'translate(-50%,-50%) rotate(-4deg)', fontFamily: F, fontWeight: 800, fontSize: 120, color: '#fff', background: R, borderRadius: 44, padding: '0 44px', border: '10px solid #fff', whiteSpace: 'nowrap'}}>THE RUG?! 🚨</div>
  <div style={{position: 'absolute', left: 540, top: 1735, transform: 'translate(-50%,-50%)', fontFamily: F, fontWeight: 800, fontSize: 72, color: INK, background: Y, borderRadius: 34, padding: '4px 44px', whiteSpace: 'nowrap'}}>4 ANIMAL CRIMES</div>
</AbsoluteFill>);
