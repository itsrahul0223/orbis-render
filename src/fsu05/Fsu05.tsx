import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, staticFile, Audio, OffthreadVideo, Img, random} from 'remotion';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/600.css';
import words from '../../public/fsu05/words.json';
type Wd = {w: string; s: number; e: number};
const W: Wd[] = words as any;
const FPS = 30;
const END = W[W.length - 1].e + 1.3;
export const FSU5_TOTAL = Math.round(END * FPS);
const F = "'Poppins', sans-serif";
const Y = '#FFD23F', P = '#FF4D8D', V = '#7C5CFF', G = '#3DDC84', INK = '#12062B', R = '#FF0033';
const f = (s: number) => Math.round(s * FPS);
const A = (n: string) => staticFile('fsu05/' + n);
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

const T_WATCH = at('watch', 0, 4.4) - 0.15;
const T_R1 = at('reason', T_WATCH, 8.5) - 0.12;
const T_R2 = at('reason', T_R1 + 1.5, 12.8) - 0.12;
const T_R3 = at('reason', T_R2 + 1.5, 17.8) - 0.12;
const T_VET = at('but', T_R3, 21.2) - 0.12;
const T_TIPS = at('so', T_VET, 26.6) - 0.12;
const T_FOLLOW = at('follow', T_TIPS, 30.2) - 0.15;

const Credit: React.FC = () => <div style={{position: 'absolute', left: 54, top: 1150, fontFamily: F, fontWeight: 600, fontSize: 28, color: '#fff', background: '#000b', borderRadius: 14, padding: '5px 18px'}}>Clip: Sho Ko · YouTube</div>;
const Card: React.FC<{title: string; c: string; children: React.ReactNode}> = ({title, c, children}) => { const fr = useCurrentFrame(); const s = spring({frame: fr - 3, fps: FPS, config: {damping: 13}});
  return <div style={{position: 'absolute', left: 90, top: 1225, width: 900, height: 330, background: '#FFF8E1', borderRadius: 34, overflow: 'hidden', transform: `translateY(${(1 - s) * 600}px) rotate(-1.2deg)`, boxShadow: '0 16px 0 #0007', fontFamily: F, color: INK}}>
    <div style={{position: 'absolute', left: 40, top: 14, fontWeight: 800, fontSize: 36, color: c, letterSpacing: 3}}>{title}</div>{children}</div>; };
const Stamp: React.FC<{text: string; x: number; y: number; c?: string; size?: number}> = ({text, x, y, c = R, size = 70}) => { const fr = useCurrentFrame(); const s = spring({frame: fr, fps: FPS, config: {damping: 9, stiffness: 240}});
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${2.2 - 1.2 * s}) rotate(-7deg)`, opacity: Math.min(1, s * 2), fontFamily: F, fontWeight: 800, fontSize: size, color: '#fff', background: c, border: '8px solid #fff', borderRadius: 26, padding: '0 34px', whiteSpace: 'nowrap', boxShadow: '0 14px 30px #000a'}}>{text}</div>; };
const Ball: React.FC<{x: number; y: number; r: number; c: string; len: number; ang: number}> = ({x, y, r, c, len, ang}) => (<g transform={`rotate(${ang} ${x} ${y})`}><line x1={x} y1={y} x2={x} y2={y + len} stroke={INK} strokeWidth={5} /><rect x={x - 14} y={y + len - 4} width={28} height={20} rx={4} fill="#B8860B" /><circle cx={x} cy={y + len + r + 12} r={r} fill={c} stroke={INK} strokeWidth={6} /><circle cx={x - r * 0.35} cy={y + len + r} r={r * 0.22} fill="#fff" opacity={0.8} /></g>);
const Eyes: React.FC<{x: number; y: number; look: number; s?: number}> = ({x, y, look, s = 1}) => { const fr = useCurrentFrame(); const blink = fr % 70 > 65 ? 0.12 : 1;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>{[-62, 62].map(dx => <g key={dx} transform={`translate(${dx} 0) scale(1 ${blink})`}><ellipse rx={48} ry={40} fill="#B6F23A" stroke={INK} strokeWidth={6} /><ellipse cx={look} rx={14} ry={33} fill={INK} /><circle cx={look - 5} cy={-14} r={7} fill="#fff" /></g>)}</g>); };

const Hook: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const enemy = at('enemy', 0, 1.5), lives = at('lives', 0, 3);
  const sh = t > enemy && t < enemy + 0.3 ? Math.sin(fr * 3) * 10 : 0;
  return (<AbsoluteFill><Bg c="#0f6b45" /><Clip file="eyes.mp4" start={0} end={T_WATCH} y={520} h={900} shots={[{t: 0, from: 0.1, z: 1.12, x: 90, rate: 0.55}, {t: enemy - 0.1, from: 1.0, z: 1.55, x: 110, rate: 0.4}, {t: lives - 0.45, from: 0.3, z: 1.3, x: 100, rate: 0.5}]} />
    <Pill text="YOUR CHRISTMAS TREE HAS" x={540} y={185} c={R} fg="#fff" size={58} d={-20} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: F, fontWeight: 800, color: Y, fontSize: 190, lineHeight: 1.1, textShadow: '0 14px 0 #000a', transform: `translateX(${sh}px) scale(${pop(fr, -8)})`, whiteSpace: 'nowrap'}}>1 ENEMY</div>
    <Sequence from={f(lives)}><Stamp text="HE LIVES WITH YOU" x={540} y={1360} size={66} /></Sequence>
  </AbsoluteFill>); };

const Hunt: React.FC = () => { const a = T_WATCH, b = T_R1; const dec = at('decorating', a, a + 1.9), hu = at('hunting', a, a + 3.1); const fr = useCurrentFrame(); const t = a + fr / FPS;
  return (<AbsoluteFill><Bg c="#8a1f3c" /><Clip file="swat.mp4" start={a} end={b} y={290} h={900} shots={[{t: a, from: 0.2, z: 1.1, x: 100, rate: 0.7}, {t: dec - 0.3, from: 1.4, z: 1.55, x: 190, rate: 0.5}, {t: at('he', dec, hu - 0.6) - 0.1, from: 2.9, z: 1.15, x: 0, rate: 0.7}]} />
    <Pill text={t < hu ? 'WATCH THE PAW' : 'HUNT MODE: ON'} x={540} y={215} size={66} c={t < hu ? Y : R} fg={t < hu ? INK : '#fff'} />
    <Credit />
    <Card title="WHAT IS HE DOING?" c={P}>
      {[['Decorating', dec, false], ['Hunting', hu, true]].map(([n, when, yes], i) => { const on = t >= (when as number); return <div key={n as string} style={{position: 'absolute', left: 40, top: 85 + i * 110, width: 820, height: 92, borderRadius: 24, background: on ? (yes ? G : '#ffd6dc') : '#00000010', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px', boxSizing: 'border-box', fontWeight: 800, fontSize: 52, transform: `scale(${on ? 1.02 : 1})`}}><span style={{textDecoration: on && !yes ? 'line-through' : 'none'}}>{n}</span><span style={{fontSize: 64, color: yes ? INK : R}}>{on ? (yes ? '✓' : '✗') : '?'}</span></div>; })}
    </Card>
    <Sequence from={f(hu - a)} durationInFrames={f(1.2)}><Callout text="TARGET LOCKED" x={730} y={430} ax={330} ay={690} /></Sequence>
  </AbsoluteFill>); };

const Head: React.FC<{n: number; text: string; d?: number}> = ({n, text}) => (<><Pill text={`REASON ${n} OF 3`} x={540} y={170} size={40} c="#fff" /><Pill text={text} x={540} y={258} size={74} c={Y} d={4} rot={2} /></>);

const R1: React.FC = () => { const a = T_R1, b = T_R2; const fr = useCurrentFrame(); const prey = at('prey', a, a + 3.4); const sw = Math.sin(fr / 7) * 26;
  return (<AbsoluteFill><Bg c="#155ea8" /><Clip file="bat.mp4" start={a} end={b} y={340} h={850} shots={[{t: a, from: 0.1, z: 1.05, x: -60, rate: 0.8}, {t: at('cat', a, a + 1.8) - 0.1, from: 1.6, z: 1.4, x: -120, rate: 0.6}, {t: at('moves', a, a + 2.8) - 0.1, from: 2.5, z: 1.15, x: -80}]} />
    <Head n={1} text="IT SWINGS" /><Credit />
    <Card title="WHAT HE SEES" c={V}><svg width={900} height={330}><Ball x={230} y={55} r={54} c={R} len={90} ang={sw} /><Eyes x={650} y={190} look={-sw * 0.9} /></svg></Card>
    <Sequence from={f(prey - a)}><Stamp text="= PREY" x={820} y={1215} /></Sequence>
  </AbsoluteFill>); };

const R2: React.FC = () => { const a = T_R2, b = T_R3; const fr = useCurrentFrame(); const t = a + fr / FPS; const hide = at('hide', a, a + 3), watch = at('watch', a + 1, a + 3.8);
  const lvl = interpolate(t, [a + 0.3, hide, watch], [0.1, 0.75, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (<AbsoluteFill><Bg c="#8a4b0f" /><Clip file="under.mp4" start={a} end={hide - 0.1} y={340} h={850} shots={[{t: a, from: 0.1, z: 1.05, x: 60, rate: 0.6}, {t: at('perfect', a, a + 2.3) - 0.1, from: 1.6, z: 1.5, x: 40, rate: 0.5}]} />
    <Sequence from={f(hide - 0.1 - a)}><Clip file="eyes.mp4" start={hide - 0.1} end={b} y={340} h={850} shots={[{t: hide - 0.1, from: 1.2, z: 1.3, x: 110, rate: 0.35}]} /></Sequence>
    <Head n={2} text="IT IS A TOWER" /><Credit />
    <Sequence from={8} durationInFrames={f(2.2)}><Callout text="SPOT THE CAT" x={780} y={440} ax={560} ay={760} /></Sequence>
    <Card title="SPY BASE RATING" c={'#c26a00'}>
      <div style={{position: 'absolute', left: 40, top: 100, width: 820, height: 80, borderRadius: 50, background: '#0000001a', overflow: 'hidden'}}><div style={{width: `${lvl * 100}%`, height: '100%', background: `linear-gradient(90deg, ${Y}, ${P})`}} /></div>
      {[['HIDE', hide], ['WATCH YOU', watch]].map(([n, when], i) => t >= (when as number) ? <Sequence key={n as string} from={f((when as number) - a)}><Stamp text={n as string} x={250 + i * 390} y={255} c={i ? P : V} size={54} /></Sequence> : null)}
    </Card>
  </AbsoluteFill>); };

const R3: React.FC = () => { const a = T_R3, b = T_VET; const fr = useCurrentFrame(); const sm = at('smells', a, a + 2.2);
  return (<AbsoluteFill><Bg c="#1d7a4f" /><Clip file="under.mp4" start={a} end={b} y={340} h={850} shots={[{t: a, from: 3.55, z: 1.1, x: 150, rate: 0.7}, {t: sm - 0.1, from: 4.4, z: 1.45, x: 170, rate: 0.5}]} />
    <Head n={3} text="IT IS BRAND NEW" /><Credit />
    <Card title="SNIFF REPORT" c={'#1d7a4f'}><svg width={900} height={330}>
      <path d="M150 90 L95 180 H120 L75 250 H225 L180 180 H205 Z" fill="#1d7a4f" stroke={INK} strokeWidth={6} /><rect x={135} y={250} width={30} height={35} fill="#7a4a1d" />
      {[0, 1, 2].map(i => <path key={i} d={`M250 ${140 + i * 50} q 60 -35 120 0 t 120 0 t 120 0`} stroke={[G, Y, P][i]} strokeWidth={12} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="0.35 0.15" strokeDashoffset={-fr / 40 - i * 0.1} />)}
      <g transform={`translate(740 185) scale(${1 + 0.06 * Math.sin(fr / 3)})`}><path d="M-95 -20 L-85 -105 L-30 -70 Q0 -80 30 -70 L85 -105 L95 -20 Q95 75 0 80 Q-95 75 -95 -20 Z" fill="#2b2b33" stroke={INK} strokeWidth={6} /><ellipse cx={-38} cy={-14} rx={20} ry={17} fill="#B6F23A" /><ellipse cx={38} cy={-14} rx={20} ry={17} fill="#B6F23A" /><ellipse cx={-38} cy={-14} rx={6} ry={15} fill={INK} /><ellipse cx={38} cy={-14} rx={6} ry={15} fill={INK} /><path d="M-18 24 H18 L0 44 Z" fill="#FF8FB0" /><path d="M-30 38 L-110 26 M-30 48 L-108 60 M30 38 L110 26 M30 48 L108 60" stroke="#999" strokeWidth={5} /></g></svg></Card>
    <Sequence from={f(sm - a)}><Stamp text="SMELLS LIKE OUTSIDE" x={540} y={1150} c="#1d7a4f" size={56} /></Sequence>
  </AbsoluteFill>); };

const Vet: React.FC = () => { const a = T_VET, b = T_TIPS; const fr = useCurrentFrame(); const t = a + fr / FPS; const tin = at('tinsel', a, a + 2.6), block = at('block', a, a + 4.2);
  const flash = 0.25 + 0.2 * Math.sin(fr / 4);
  return (<AbsoluteFill><Bg c="#8a0018" /><Clip file="eyes.mp4" start={a} end={tin - 0.1} y={340} h={850} shots={[{t: a, from: 0.2, z: 1.5, x: 120, rate: 0.35}]} />
    <Sequence from={f(tin - 0.1 - a)}><Clip file="bat.mp4" start={tin - 0.1} end={b} y={340} h={850} shots={[{t: tin - 0.1, from: 0.4, z: 1.45, x: -100, rate: 0.5}, {t: block - 0.1, from: 5.0, z: 1.6, x: -80, rate: 0.4}]} /></Sequence>
    <AbsoluteFill style={{boxShadow: `inset 0 0 160px rgba(255,0,51,${flash})`}} />
    <Pill text="BUT WAIT..." x={540} y={170} size={46} c="#fff" /><Pill text={t < tin ? '1 THING CAN HURT HIM' : 'DANGER: TINSEL'} x={540} y={258} size={62} c={R} fg="#fff" d={4} />
    <Credit />
    <Card title="VET ALERT" c={R}><svg width={900} height={330}>
      {Array.from({length: 7}).map((_, i) => <path key={i} d={`M${60 + i * 46} 75 q ${22 + Math.sin(fr / 6 + i) * 14} 45 0 90 t 0 90`} stroke={i % 2 ? '#B9C4D0' : '#E5B800'} strokeWidth={9} fill="none" strokeLinecap="round" />)}
    </svg><div style={{position: 'absolute', left: 420, top: 100, width: 440, fontWeight: 800, fontSize: 58, lineHeight: 1.15, opacity: interpolate(t, [tin, tin + 0.4], [0.3, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>Swallowed,<br />it can <span style={{color: R}}>block<br />the gut</span></div></Card>
    <Sequence from={f(tin - a)} durationInFrames={f(1.4)}><Stamp text="TINSEL" x={540} y={760} size={130} /></Sequence>
  </AbsoluteFill>); };

const Tips: React.FC = () => { const a = T_TIPS; const fr = useCurrentFrame(); const t = a + fr / FPS;
  const rows: [string, number, string][] = [['SKIP THE TINSEL', at('skip', a, a + 0.3), R], ['COVER THE WATER', at('cover', a, a + 1.4), '#1d6fd1'], ['TIE THE TREE', at('tie', a, a + 2.4), '#1f9e5a']];
  return (<AbsoluteFill><Bg c="#4a1b8f" />
    <Pill text="CAT-PROOF YOUR TREE" x={540} y={215} size={68} />
    <div style={{position: 'absolute', left: 40, top: 320, width: 1000, height: 640, borderRadius: 40, overflow: 'hidden', border: `8px solid ${Y}`, boxShadow: '0 25px 50px #000b'}}><div style={{position: 'absolute', left: (1000 - 1138) / 2, width: 1138, height: 640, transform: `scale(${1.05 + fr / 900})`}}><OffthreadVideo src={A('under.mp4')} startFrom={f(0.1)} playbackRate={0.5} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div></div>
    {rows.map(([n, when, c], i) => { const on = t >= when; const q = on ? spring({frame: fr - f(when - a), fps: FPS, config: {damping: 9, stiffness: 200}}) : 0;
      return <div key={n} style={{position: 'absolute', left: 60, top: 1040 + i * 170, width: 960, height: 140, borderRadius: 34, background: on ? c : '#ffffff18', border: `5px solid ${on ? Y : '#ffffff33'}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', boxSizing: 'border-box', fontFamily: F, fontWeight: 800, fontSize: 60, color: '#fff', transform: `scale(${on ? 0.92 + 0.08 * q : 0.92})`, opacity: on ? 1 : 0.55}}><span>{n}</span><span style={{color: Y, fontSize: 80}}>{on ? '✓' : ''}</span></div>; })}
    <div style={{position: 'absolute', left: 54, top: 985, fontFamily: F, fontWeight: 600, fontSize: 26, color: '#fffc'}}>Clip: Sho Ko · Safety source: ASPCA</div>
  </AbsoluteFill>); };

const Outro: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const press = t > 1.0 && t < 1.25; const heart = 1 + 0.08 * Math.sin(fr / 4);
  return (<AbsoluteFill><Bg c="#0f6b45" />
    <Pill text="IS YOUR TREE SAFE?" x={540} y={260} size={76} />
    {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: i ? 930 + Math.sin(fr / 3) * 18 : 40 - Math.sin(fr / 3) * 18, top: 470, fontFamily: F, fontWeight: 800, fontSize: 110, color: Y}}>{i ? '◀' : '▶'}</div>)}
    <div style={{position: 'absolute', left: 540, top: 540, transform: `translate(-50%,-50%) scale(${pop(fr, 2) * (press ? 0.9 : 1)})`, background: R, color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 108, padding: '24px 70px', whiteSpace: 'nowrap', borderRadius: 100, boxShadow: '0 16px 0 #8a001c'}}>{t > 1.2 ? 'FOLLOWING ✓' : 'FOLLOW'}</div>
    <div style={{position: 'absolute', left: 540, top: 770, transform: `translate(-50%,-50%) scale(${pop(fr, f(1.3)) * heart})`, background: Y, color: INK, fontFamily: F, fontWeight: 800, fontSize: 80, padding: '18px 76px', borderRadius: 100, boxShadow: '0 12px 0 #0007'}}>SHARE ➜</div>
    <Pill text="TO A FRIEND WITH A TREE" x={540} y={940} c="#fff" size={54} d={f(1.8)} rot={2} />
    <div style={{position: 'absolute', left: 40, top: 1250, width: 1000, height: 440, overflow: 'hidden', borderRadius: 40, border: `8px solid ${Y}`, transform: `scale(${pop(fr, 8)})`, boxShadow: '0 20px 40px #000a'}}><OffthreadVideo src={A('eyes.mp4')} startFrom={f(0.1)} playbackRate={0.4} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1760, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 30, color: '#ffffffcc'}}>Clips: Sho Ko · YouTube</div>
  </AbsoluteFill>); };

const GROUPS: number[][] = (() => { const g: number[][] = []; let c: number[] = []; W.forEach((w, i) => { c.push(i); if (/[.,?!]$/.test(w.w) || c.length >= 3) { g.push(c); c = []; } }); if (c.length) g.push(c); return g; })();
const Captions: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS;
  const gi = GROUPS.findIndex(g => t >= W[g[0]].s - 0.05 && t < W[g[g.length - 1]].e + 0.2); if (gi < 0) return null;
  const grp = GROUPS[gi]; const cur = grp.filter(i => W[i].s <= t).pop() ?? grp[0];
  const top = t >= T_FOLLOW ? 1050 : t >= T_TIPS ? 1580 : t < T_WATCH ? 1500 : 1600;
  return (<div style={{position: 'absolute', left: 50, right: 50, top, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 30, fontFamily: F, fontWeight: 800, fontSize: 80, lineHeight: 1.1, color: '#fff', WebkitTextStroke: '10px #12062B', paintOrder: 'stroke fill', textTransform: 'uppercase'}}>
    {grp.map(i => { const on = i === cur; const sp = on ? spring({frame: fr - f(W[i].s), fps: FPS, config: {damping: 8, stiffness: 220, mass: 0.5}}) : 1;
      return <span key={i} style={{display: 'inline-block', color: on ? Y : '#fff', opacity: W[i].s <= t + 0.03 ? 1 : 0, transform: `scale(${on ? 1 + 0.12 * Math.min(1, sp) : 1})`}}>{W[i].w.replace(/[.,?!]/g, '')}</span>; })}</div>); };

export const Fsu05: React.FC = () => {
  const S = (a: number, b: number, C: React.FC) => <Sequence from={f(a)} durationInFrames={f(b) - f(a)}><C /></Sequence>;
  const cuts = [T_WATCH, T_R1, T_R2, T_R3, T_VET, T_TIPS, T_FOLLOW];
  return (<AbsoluteFill style={{background: INK}}>
    <Audio src={A('mix.wav')} />
    <Punch times={[at('enemy', 0, 1.5), at('hunting', 0, 7.4), at('prey', 0, 12), at('watch', T_R2 + 1, 16.6), at('tinsel', T_VET, 23.7), at('block', T_VET, 25.4)]}>{S(0, T_WATCH, Hook)}{S(T_WATCH, T_R1, Hunt)}{S(T_R1, T_R2, R1)}{S(T_R2, T_R3, R2)}{S(T_R3, T_VET, R3)}{S(T_VET, T_TIPS, Vet)}{S(T_TIPS, T_FOLLOW, Tips)}{S(T_FOLLOW, END, Outro)}</Punch>
    {cuts.map(x => <Sequence key={x} from={f(x) - 2} durationInFrames={9}><Flash /></Sequence>)}
    <Sequence from={f(T_R2 + 0.4)} durationInFrames={f(3.2)}><Mid /></Sequence>
    <Sequence from={f(T_R1 + 0.5)} durationInFrames={f(9)}><Qr /></Sequence>
    <Sequence from={f(at('tie', T_TIPS, 29.2) + 0.2)} durationInFrames={24}><Confetti /></Sequence>
    <Logo /><Captions />
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 14, width: `${(useCurrentFrame() / FSU5_TOTAL) * 100}%`, background: `linear-gradient(90deg, ${Y}, ${P})`}} />
  </AbsoluteFill>);
};

export const FsuThumb5: React.FC = () => (<AbsoluteFill style={{background: INK}}><Bg c="#0f6b45" />
  <div style={{position: 'absolute', left: 30, top: 470, width: 1020, height: 1100, overflow: 'hidden', borderRadius: 50, border: `14px solid ${Y}`, boxShadow: '0 30px 60px #000c'}}><div style={{position: 'absolute', left: (1020 - 1956) / 2 + 130, width: 1956, height: 1100, transform: 'scale(1.2)'}}><OffthreadVideo src={A('eyes.mp4')} startFrom={f(1.0)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 150, color: Y, WebkitTextStroke: '18px #12062B', paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>HE HATES</div>
  <div style={{position: 'absolute', left: 540, top: 385, transform: 'translate(-50%,-50%) rotate(-4deg)', fontFamily: F, fontWeight: 800, fontSize: 130, color: '#fff', background: R, borderRadius: 44, padding: '0 40px', border: '10px solid #fff', whiteSpace: 'nowrap'}}>YOUR TREE?</div>
  <div style={{position: 'absolute', left: 540, top: 1720, transform: 'translate(-50%,-50%)', fontFamily: F, fontWeight: 800, fontSize: 90, color: INK, background: Y, borderRadius: 34, padding: '4px 44px', whiteSpace: 'nowrap'}}>3 REASONS</div>
</AbsoluteFill>);
