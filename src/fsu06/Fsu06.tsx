import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, staticFile, Audio, OffthreadVideo, Img, random} from 'remotion';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/600.css';
import words from '../../public/fsu06/words.json';
type Wd = {w: string; s: number; e: number};
const W: Wd[] = words as any;
const FPS = 30;
const END = W[W.length - 1].e + 1.3;
export const FSU6_TOTAL = Math.round(END * FPS);
const F = "'Poppins', sans-serif";
const Y = '#FFD23F', P = '#FF4D8D', V = '#7C5CFF', G = '#3DDC84', INK = '#12062B', R = '#FF0033';
const f = (s: number) => Math.round(s * FPS);
const A = (n: string) => staticFile('fsu06/' + n);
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


const T_MARU = at('this', 0, 3.3) - 0.15;
const T_PAW = at('one', T_MARU, 8.4) - 0.15;
const T_R1 = at('why', T_PAW, 11.9) - 0.12;
const T_R2 = at('reason', T_R1 + 2, 14.7) - 0.12;
const T_R3 = at('reason', T_R2 + 2, 19.9) - 0.12;
const T_THIN = at('but', T_R3, 24.5) - 0.12;
const T_KEEP = at('so', T_THIN, 29) - 0.1;
const T_FOLLOW = at('follow', T_KEEP, 31.9) - 0.15;
const Credit: React.FC = () => <div style={{position: 'absolute', left: 54, top: 1150, fontFamily: F, fontWeight: 600, fontSize: 28, color: '#fff', background: '#000b', borderRadius: 14, padding: '5px 18px'}}>Clip: mugumogu · I am Maru · YouTube</div>;
const Card: React.FC<{title: string; c: string; still?: boolean; children: React.ReactNode}> = ({title, c, still, children}) => { const fr = useCurrentFrame(); const s = still ? 1 : spring({frame: fr - 3, fps: FPS, config: {damping: 13}});
  return <div style={{position: 'absolute', left: 90, top: 1225, width: 900, height: 330, background: '#FFF8E1', borderRadius: 34, overflow: 'hidden', transform: `translateY(${(1 - s) * 600}px) rotate(-1.2deg)`, boxShadow: '0 16px 0 #0007', fontFamily: F, color: INK}}>
    <div style={{position: 'absolute', left: 40, top: 14, fontWeight: 800, fontSize: 36, color: c, letterSpacing: 3}}>{title}</div>{children}</div>; };
const Gift: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-90} y={-40} width={180} height={140} rx={12} fill={R} stroke={INK} strokeWidth={7} /><rect x={-105} y={-75} width={210} height={45} rx={10} fill="#ff4d6d" stroke={INK} strokeWidth={7} /><rect x={-18} y={-75} width={36} height={175} fill={Y} /><path d="M0 -75 C-70 -150 -100 -70 0 -75 C100 -70 70 -150 0 -75" fill={Y} stroke={INK} strokeWidth={6} /></g>;
const Carton: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-95 -30 L-135 -80 L-40 -70 Z M95 -30 L135 -80 L40 -70 Z" fill="#d9a066" stroke={INK} strokeWidth={6} /><rect x={-95} y={-35} width={190} height={130} rx={8} fill="#c98a4b" stroke={INK} strokeWidth={7} /><rect x={-16} y={-35} width={32} height={55} fill="#e8c08a" /></g>;
const Head: React.FC<{small: string; text: string; c?: string}> = ({small, text, c = Y}) => (<><Pill text={small} x={540} y={170} size={40} c="#fff" /><Pill text={text} x={540} y={258} size={70} c={c} fg={c === R ? '#fff' : INK} d={4} rot={2} /></>);

const Hook: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const wants = at('wants', 0, 2.1);
  return (<AbsoluteFill><Bg c="#8a1f3c" /><Clip file="sit.mp4" start={0} end={T_MARU} y={520} h={700} shots={[{t: 0, from: 2.6, z: 1.2, x: 0}, {t: wants - 0.15, from: 4.0, z: 1.55, x: 0, rate: 0.7}]} />
    <Pill text="YOU BOUGHT A PRESENT" x={540} y={190} c={R} fg="#fff" size={62} d={-20} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontFamily: F, fontWeight: 800, color: Y, fontSize: 116, lineHeight: 1.5, textShadow: '0 12px 0 #000a', transform: `scale(${pop(fr, -8)})`, whiteSpace: 'nowrap'}}>{t < wants - 0.1 ? 'FOR YOUR CAT' : 'HE WANTS'}</div>
    <Card title="CAT'S CHOICE" c={P} still><svg width={900} height={330}><Gift x={220} y={190} s={t > wants ? 0.8 : 1} /><Carton x={680} y={195} s={t > wants ? 1.2 + 0.05 * Math.sin(fr / 3) : 1} /></svg>
      {t > wants + 0.2 ? <><div style={{position: 'absolute', left: 190, top: 100, fontSize: 130, fontWeight: 800, color: INK}}>✗</div><div style={{position: 'absolute', left: 760, top: 40, fontSize: 130, fontWeight: 800, color: '#16a34a'}}>✓</div></> : null}</Card>
    <Sequence from={f(at('box', 0, 2.5))}><Stamp text="THE BOX!" x={540} y={1170} size={90} /></Sequence>
  </AbsoluteFill>); };

const Maru: React.FC = () => { const a = T_MARU, b = T_PAW; const small = at('small', a, a + 3), care = at('he', small, small + 0.7); const fr = useCurrentFrame(); const t = a + fr / FPS;
  return (<AbsoluteFill><Bg c="#155ea8" /><Clip file="try.mp4" start={a} end={b} y={290} h={900} shots={[{t: a, from: 0, z: 1.0, x: 0, rate: 0.7}, {t: at('clearly', a, a + 2) - 0.1, from: 1.2, z: 1.18, x: 0, rate: 0.5}, {t: care - 0.1, from: 3, z: 1.0, x: -40}]} />
    <Head small="MEET THE EXPERT" text="THIS IS MARU" /><Credit />
    <Card title="SIZE CHECK" c={'#155ea8'}><svg width={900} height={330}>
      <rect x={90} y={95} width={560} height={70} rx={35} fill="#4b4b55" stroke={INK} strokeWidth={6} /><rect x={90} y={215} width={interpolate(t, [a + 0.3, small], [0, 190], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} height={70} rx={20} fill="#c98a4b" stroke={INK} strokeWidth={6} /></svg>
      <div style={{position: 'absolute', left: 680, top: 100, fontWeight: 800, fontSize: 48}}>CAT</div><div style={{position: 'absolute', left: 310, top: 225, fontWeight: 800, fontSize: 48}}>BOX</div></Card>
    <Sequence from={f(small - a)} durationInFrames={f(1.3)}><Stamp text="TOO SMALL" x={540} y={640} size={100} /></Sequence>
    <Sequence from={f(care - a)}><Callout text="DOES NOT CARE" x={730} y={430} ax={540} ay={650} /></Sequence>
  </AbsoluteFill>); };

const Paw: React.FC = () => { const a = T_PAW, b = T_R1; const fr = useCurrentFrame(); const t = a + fr / FPS;
  const steps: [string, number][] = [['1 PAW', at('one', a, a + 0.2)], ['2 PAWS', at('two', a, a + 1.2)], ['WHOLE CAT', at('whole', a, a + 2.4)]];
  return (<AbsoluteFill><Bg c="#1d7a4f" /><Clip file="push.mp4" start={a} end={steps[2][1] - 0.1} y={290} h={900} shots={[{t: a, from: 0.1, z: 1.4, x: 180, rate: 0.6}, {t: steps[1][1] - 0.1, from: 2.6, z: 1.45, x: 180, rate: 0.6}]} />
    <Sequence from={f(steps[2][1] - 0.1 - a)}><Clip file="sit.mp4" start={steps[2][1] - 0.1} end={b} y={290} h={900} shots={[{t: steps[2][1] - 0.1, from: 4.5, z: 1.25, x: 0}]} /></Sequence>
    <Head small="WATCH CLOSELY" text="LOADING CAT..." /><Credit />
    <Card title="BOX ENTRY" c={'#1d7a4f'}>{steps.map(([n, when], i) => { const on = t >= when; return <div key={n} style={{position: 'absolute', left: 40 + i * 280, top: 110, width: 260, height: 160, borderRadius: 30, background: on ? G : '#00000012', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontWeight: 800, fontSize: 52, lineHeight: 1.1, transform: `scale(${on ? 0.9 + 0.1 * spring({frame: fr - f(when - a), fps: FPS, config: {damping: 8, stiffness: 220}}) : 0.9})`, opacity: on ? 1 : 0.4}}>{n}</div>; })}</Card>
  </AbsoluteFill>); };

const R1: React.FC = () => { const a = T_R1, b = T_R2; const fr = useCurrentFrame(); const hid = at('hiding', a, a + 2.3);
  return (<AbsoluteFill><Bg c="#4a1b8f" /><Clip file="sit.mp4" start={a} end={b} y={340} h={850} shots={[{t: a, from: 0.2, z: 1.3, x: 120, rate: 0.6}, {t: at('box', a, a + 1.9) - 0.1, from: 3.2, z: 1.5, x: 0, rate: 0.5}]} />
    <Head small="REASON 1 OF 3" text="HIDING PLACE" /><Credit />
    <Card title="CAT BUNKER" c={V}><svg width={900} height={330}><g transform={`translate(450 ${230 - 35 * Math.max(0, Math.sin(fr / 9))})`}><path d="M-80 0 L-70 -110 L-30 -75 Q0 -85 30 -75 L70 -110 L80 0 Z" fill="#2b2b33" stroke={INK} strokeWidth={6} /><ellipse cx={-30} cy={-40} rx={17} ry={15} fill="#B6F23A" /><ellipse cx={30} cy={-40} rx={17} ry={15} fill="#B6F23A" /></g><Carton x={450} y={235} s={1.15} /></svg></Card>
    <Sequence from={f(hid - a)}><Stamp text="SAFE SPOT" x={790} y={1215} c="#16a34a" /></Sequence>
  </AbsoluteFill>); };

const R2: React.FC = () => { const a = T_R2, b = T_R3; const fr = useCurrentFrame(); const t = a + fr / FPS; const st = at('stress', a, a + 3.4), fell = at('fell', a, a + 3.8);
  const k = interpolate(t, [a + 1, fell + 0.6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (<AbsoluteFill><Bg c="#0f5c6b" /><Clip file="try.mp4" start={a} end={b} y={340} h={850} shots={[{t: a, from: 3.5, z: 1.05, x: 0, rate: 0.6}, {t: at('gave', a, a + 1.7) - 0.1, from: 5.6, z: 1.2, x: 0, rate: 0.5}, {t: st - 0.1, from: 7.2, z: 1.15, x: -60, rate: 0.6}]} />
    <Head small="REASON 2 OF 3" text="LESS STRESS" /><Credit />
    <Card title="SHELTER CAT STUDY" c={'#0f5c6b'}><svg width={900} height={330}>
      <path d="M80 80 V270 H840" stroke={INK} strokeWidth={6} fill="none" />
      <path d="M90 95 C330 110 520 140 830 200" stroke="#b0a89a" strokeWidth={12} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
      <path d="M90 95 C220 190 360 240 830 250" stroke={G} strokeWidth={16} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} /></svg>
      <div style={{position: 'absolute', left: 560, top: 85, fontWeight: 800, fontSize: 30, color: '#8a8275'}}>no box</div><div style={{position: 'absolute', left: 560, top: 195, fontWeight: 800, fontSize: 34, color: '#16a34a'}}>with box</div><div style={{position: 'absolute', left: 100, top: 280, fontWeight: 600, fontSize: 26}}>stress over days (sketch of the finding)</div></Card>
    <Sequence from={f(fell - a)}><Stamp text="CALMER, FASTER" x={540} y={1150} c="#16a34a" size={60} /></Sequence>
  </AbsoluteFill>); };

const R3: React.FC = () => { const a = T_R3, b = T_THIN; const fr = useCurrentFrame(); const t = a + fr / FPS; const wm = at('warmth', a, a + 1.8), love = at('love', a, a + 2.7);
  const k = interpolate(t, [a + 0.5, love + 0.4], [0.15, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (<AbsoluteFill><Bg c="#a8501b" /><Clip file="sit.mp4" start={a} end={b} y={340} h={850} shots={[{t: a, from: 5.2, z: 1.2, x: 0, rate: 0.5}, {t: wm - 0.1, from: 3.0, z: 1.6, x: 0, rate: 0.4}]} />
    <Head small="REASON 3 OF 3" text="IT IS WARM" /><Credit />
    <Card title="COZY METER" c={'#c25a00'}><svg width={900} height={330}>
      <rect x={120} y={80} width={60} height={190} rx={30} fill="#fff" stroke={INK} strokeWidth={6} /><rect x={135} y={255 - 160 * k} width={30} height={160 * k} rx={12} fill={R} /><circle cx={150} cy={265} r={45} fill={R} stroke={INK} strokeWidth={6} />
      <Carton x={520} y={195} s={1.1} />{[0, 1, 2].map(i => <path key={i} d={`M${440 + i * 80} 135 q 22 -28 0 -52`} stroke={[R, '#ff8c1a', Y][i]} strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(fr / 4 + i * 2)} />)}</svg></Card>
    <Sequence from={f(love - a)}><Stamp text="TOASTY" x={800} y={1215} c="#c25a00" /></Sequence>
  </AbsoluteFill>); };

const Thin: React.FC = () => { const a = T_THIN, b = T_KEEP; const fr = useCurrentFrame(); const t = a + fr / FPS; const thin = at('thinner', a, a + 1.7), still = at('still', a, a + 2.9), climbs = at('climbs', a, a + 3.3);
  return (<AbsoluteFill><Bg c="#8a0018" /><Clip file="thin.mp4" start={a} end={b} y={340} h={850} shots={[{t: a, from: 3.3, z: 1.0, x: 40, rate: 0.7}, {t: thin - 0.1, from: 4.5, z: 1.12, x: 20, rate: 0.7}, {t: climbs - 0.15, from: 6.0, z: 1.3, x: 0, rate: 0.6}]} />
    <Head small="FINAL BOSS" text={t < still ? 'EVEN THINNER?!' : 'STILL GOES IN'} c={R} /><Credit />
    <Card title="BOX HEIGHT" c={R}>{[['normal', 170], ['small', 95], ['thin', 22]].map(([n, h], i) => <React.Fragment key={n as string}><div style={{position: 'absolute', left: 80 + i * 270, bottom: 60, width: 200, height: (h as number) * interpolate(fr, [6 + i * 10, 18 + i * 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), background: i === 2 ? R : '#c98a4b', border: `6px solid ${INK}`, borderRadius: 14}} /><div style={{position: 'absolute', left: 80 + i * 270, bottom: 10, width: 212, textAlign: 'center', fontWeight: 800, fontSize: 34}}>{n}</div></React.Fragment>)}</Card>
    <Sequence from={f(climbs - a)}><Stamp text="LEGEND" x={780} y={450} size={90} /></Sequence>
  </AbsoluteFill>); };

const Keep: React.FC = () => { const a = T_KEEP; const fr = useCurrentFrame(); const t = a + fr / FPS;
  const rows: [string, number, string][] = [['KEEP THE BOX', at('keep', a, a + 0.2), '#1f9e5a'], ['PULL OFF TAPE', at('tape', a, a + 1.4), R], ['REMOVE STAPLES', at('staples', a, a + 1.9), '#1d6fd1']];
  return (<AbsoluteFill><Bg c="#4a1b8f" />
    <Pill text="BEST FREE PRESENT" x={540} y={215} size={68} />
    <div style={{position: 'absolute', left: 40, top: 320, width: 1000, height: 640, borderRadius: 40, overflow: 'hidden', border: `8px solid ${Y}`, boxShadow: '0 25px 50px #000b'}}><div style={{position: 'absolute', left: (1000 - 1138) / 2, width: 1138, height: 640, transform: `scale(${1.1 + fr / 700})`}}><OffthreadVideo src={A('sit.mp4')} startFrom={f(2.8)} playbackRate={0.6} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div></div>
    {rows.map(([n, when, c], i) => { const on = t >= when; const q = on ? spring({frame: fr - f(when - a), fps: FPS, config: {damping: 9, stiffness: 200}}) : 0;
      return <div key={n} style={{position: 'absolute', left: 60, top: 1040 + i * 170, width: 960, height: 140, borderRadius: 34, background: on ? c : '#ffffff18', border: `5px solid ${on ? Y : '#ffffff33'}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', boxSizing: 'border-box', fontFamily: F, fontWeight: 800, fontSize: 60, color: '#fff', transform: `scale(${on ? 0.92 + 0.08 * q : 0.92})`, opacity: on ? 1 : 0.55}}><span>{n}</span><span style={{color: Y, fontSize: 80}}>{on ? '✓' : ''}</span></div>; })}
  </AbsoluteFill>); };

const Outro: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const press = t > 1.0 && t < 1.25; const heart = 1 + 0.08 * Math.sin(fr / 4);
  return (<AbsoluteFill><Bg c="#8a1f3c" />
    <Pill text="TEAM BOX?" x={540} y={260} size={90} />
    {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: i ? 930 + Math.sin(fr / 3) * 18 : 40 - Math.sin(fr / 3) * 18, top: 470, fontFamily: F, fontWeight: 800, fontSize: 110, color: Y}}>{i ? '◀' : '▶'}</div>)}
    <div style={{position: 'absolute', left: 540, top: 540, transform: `translate(-50%,-50%) scale(${pop(fr, 2) * (press ? 0.9 : 1)})`, background: R, color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 108, padding: '24px 70px', whiteSpace: 'nowrap', borderRadius: 100, boxShadow: '0 16px 0 #8a001c'}}>{t > 1.2 ? 'FOLLOWING ✓' : 'FOLLOW'}</div>
    <div style={{position: 'absolute', left: 540, top: 770, transform: `translate(-50%,-50%) scale(${pop(fr, f(1.1)) * heart})`, background: Y, color: INK, fontFamily: F, fontWeight: 800, fontSize: 80, padding: '18px 76px', borderRadius: 100, boxShadow: '0 12px 0 #0007'}}>SHARE ➜</div>
    <Pill text="TO A BOX OWNER" x={540} y={940} c="#fff" size={54} d={f(1.6)} rot={2} />
    <div style={{position: 'absolute', left: 40, top: 1250, width: 1000, height: 440, overflow: 'hidden', borderRadius: 40, border: `8px solid ${Y}`, transform: `scale(${pop(fr, 8)})`, boxShadow: '0 20px 40px #000a'}}><OffthreadVideo src={A('sit.mp4')} startFrom={f(2.5)} playbackRate={0.7} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1760, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 30, color: '#ffffffcc'}}>Clips: mugumogu · I am Maru</div>
  </AbsoluteFill>); };
const Stamp: React.FC<{text: string; x: number; y: number; c?: string; size?: number}> = ({text, x, y, c = R, size = 70}) => { const fr = useCurrentFrame(); const s = spring({frame: fr, fps: FPS, config: {damping: 9, stiffness: 240}});
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${2.2 - 1.2 * s}) rotate(-7deg)`, opacity: Math.min(1, s * 2), fontFamily: F, fontWeight: 800, fontSize: size, color: '#fff', background: c, border: '8px solid #fff', borderRadius: 26, padding: '0 34px', whiteSpace: 'nowrap', boxShadow: '0 14px 30px #000a'}}>{text}</div>; };
const GROUPS: number[][] = (() => { const g: number[][] = []; let c: number[] = []; W.forEach((w, i) => { c.push(i); if (/[.,?!]$/.test(w.w) || c.length >= 3) { g.push(c); c = []; } }); if (c.length) g.push(c); return g; })();
const Captions: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS;
  const gi = GROUPS.findIndex(g => t >= W[g[0]].s - 0.05 && t < W[g[g.length - 1]].e + 0.2); if (gi < 0) return null;
  const grp = GROUPS[gi]; const cur = grp.filter(i => W[i].s <= t).pop() ?? grp[0];
  const top = t >= T_FOLLOW ? 1050 : t >= T_KEEP ? 1600 : t < T_MARU ? 1620 : 1600;
  return (<div style={{position: 'absolute', left: 50, right: 50, top, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 30, fontFamily: F, fontWeight: 800, fontSize: 80, lineHeight: 1.1, color: '#fff', WebkitTextStroke: '10px #12062B', paintOrder: 'stroke fill', textTransform: 'uppercase'}}>
    {grp.map(i => { const on = i === cur; const sp = on ? spring({frame: fr - f(W[i].s), fps: FPS, config: {damping: 8, stiffness: 220, mass: 0.5}}) : 1;
      return <span key={i} style={{display: 'inline-block', color: on ? Y : '#fff', opacity: W[i].s <= t + 0.03 ? 1 : 0, transform: `scale(${on ? 1 + 0.12 * Math.min(1, sp) : 1})`}}>{W[i].w.replace(/[.,?!]/g, '')}</span>; })}</div>); };

export const Fsu06: React.FC = () => {
  const S = (a: number, b: number, C: React.FC) => <Sequence from={f(a)} durationInFrames={f(b) - f(a)}><C /></Sequence>;
  const cuts = [T_MARU, T_PAW, T_R1, T_R2, T_R3, T_THIN, T_KEEP, T_FOLLOW];
  return (<AbsoluteFill style={{background: INK}}>
    <Audio src={A('mix.wav')} />
    <Punch times={[at('box', 0, 2.5), at('small', T_MARU, 6.1), at('whole', T_PAW, 10.7), at('hiding', T_R1, 14.3), at('fell', T_R2, 18.6), at('thinner', T_THIN, 26.2), at('climbs', T_THIN, 27.7)]}>{S(0, T_MARU, Hook)}{S(T_MARU, T_PAW, Maru)}{S(T_PAW, T_R1, Paw)}{S(T_R1, T_R2, R1)}{S(T_R2, T_R3, R2)}{S(T_R3, T_THIN, R3)}{S(T_THIN, T_KEEP, Thin)}{S(T_KEEP, T_FOLLOW, Keep)}{S(T_FOLLOW, END, Outro)}</Punch>
    {cuts.map(x => <Sequence key={x} from={f(x) - 2} durationInFrames={9}><Flash /></Sequence>)}
    <Sequence from={f(T_R1 + 0.4)} durationInFrames={f(3.2)}><Mid /></Sequence>
    <Sequence from={f(T_PAW + 0.3)} durationInFrames={f(9)}><Qr /></Sequence>
    <Sequence from={f(at('climbs', T_THIN, 27.7))} durationInFrames={24}><Confetti /></Sequence>
    <Logo /><Captions />
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 14, width: `${(useCurrentFrame() / FSU6_TOTAL) * 100}%`, background: `linear-gradient(90deg, ${Y}, ${P})`}} />
  </AbsoluteFill>);
};

export const FsuThumb6: React.FC = () => (<AbsoluteFill style={{background: INK}}><Bg c="#8a1f3c" />
  <div style={{position: 'absolute', left: 30, top: 470, width: 1020, height: 1100, overflow: 'hidden', borderRadius: 50, border: `14px solid ${Y}`, boxShadow: '0 30px 60px #000c'}}><div style={{position: 'absolute', left: (1020 - 1956) / 2, width: 1956, height: 1100, transform: 'scale(1.15)'}}><OffthreadVideo src={A('sit.mp4')} startFrom={f(1.0)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 140, color: Y, WebkitTextStroke: '18px #12062B', paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>NOT THE GIFT</div>
  <div style={{position: 'absolute', left: 540, top: 385, transform: 'translate(-50%,-50%) rotate(-4deg)', fontFamily: F, fontWeight: 800, fontSize: 135, color: '#fff', background: R, borderRadius: 44, padding: '0 40px', border: '10px solid #fff', whiteSpace: 'nowrap'}}>THE BOX!</div>
  <div style={{position: 'absolute', left: 540, top: 1720, transform: 'translate(-50%,-50%)', fontFamily: F, fontWeight: 800, fontSize: 90, color: INK, background: Y, borderRadius: 34, padding: '4px 44px', whiteSpace: 'nowrap'}}>3 REASONS</div>
</AbsoluteFill>);
