import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, staticFile, Audio, OffthreadVideo, Img, random} from 'remotion';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/600.css';
import words from '../../public/fsu07/words.json';
type Wd = {w: string; s: number; e: number};
const W: Wd[] = words as any;
const FPS = 30;
const END = W[W.length - 1].e + 1.3;
export const FSU7_TOTAL = Math.round(END * FPS);
const F = "'Poppins', sans-serif";
const Y = '#FFD23F', P = '#FF4D8D', V = '#7C5CFF', G = '#3DDC84', INK = '#12062B', R = '#FF0033';
const f = (s: number) => Math.round(s * FPS);
const A = (n: string) => staticFile('fsu07/' + n);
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


const T_BAG = at('look', 0, 2.6) - 0.12;
const T_DEN = at('now', T_BAG, 5.5) - 0.12;
const T_CASE = at('case', T_DEN, 10.6) - 0.1;
const T_TEST = at('scientists', T_CASE, 12.7) - 0.12;
const T_RES = at('the', T_TEST + 5, 18.9) - 0.12;
const T_MEAN = at('so', T_RES, 23.1) - 0.12;
const T_FOLLOW = at('follow', T_MEAN, 27.4) - 0.15;
const Credit: React.FC = () => <div style={{position: 'absolute', left: 54, top: 1150, fontFamily: F, fontWeight: 600, fontSize: 28, color: '#fff', background: '#000b', borderRadius: 14, padding: '5px 18px'}}>Clip: Denver the Guilty Dog · YouTube</div>;
const Card: React.FC<{title: string; c: string; still?: boolean; children: React.ReactNode}> = ({title, c, still, children}) => { const fr = useCurrentFrame(); const s = still ? 1 : spring({frame: fr - 3, fps: FPS, config: {damping: 13}});
  return <div style={{position: 'absolute', left: 90, top: 1225, width: 900, height: 330, background: '#FFF8E1', borderRadius: 34, overflow: 'hidden', transform: `translateY(${(1 - s) * 600}px) rotate(-1.2deg)`, boxShadow: '0 16px 0 #0007', fontFamily: F, color: INK}}>
    <div style={{position: 'absolute', left: 40, top: 14, fontWeight: 800, fontSize: 36, color: c, letterSpacing: 3}}>{title}</div>{children}</div>; };
const Head: React.FC<{small: string; text: string; c?: string}> = ({small, text, c = Y}) => (<><Pill text={small} x={540} y={170} size={40} c="#fff" /><Pill text={text} x={540} y={258} size={70} c={c} fg={c === R ? '#fff' : INK} d={4} rot={2} /></>);
const Face: React.FC<{x: number; y: number; s?: number; sad?: boolean}> = ({x, y, s = 1, sad}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cx={-78} cy={5} rx={32} ry={72} fill="#b9772f" stroke={INK} strokeWidth={6} transform={`rotate(${sad ? 38 : 18} -78 -30)`} /><ellipse cx={78} cy={5} rx={32} ry={72} fill="#b9772f" stroke={INK} strokeWidth={6} transform={`rotate(${sad ? -38 : -18} 78 -30)`} />
  <circle r={80} fill="#f0c27a" stroke={INK} strokeWidth={7} />
  {sad ? <path d="M-46 -20 q16 16 32 0 M14 -20 q16 16 32 0" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /> : <><circle cx={-30} cy={-20} r={12} fill={INK} /><circle cx={30} cy={-20} r={12} fill={INK} /></>}
  <ellipse cy={18} rx={22} ry={16} fill={INK} /><path d={sad ? 'M-30 52 Q0 40 30 52' : 'M-30 44 Q0 66 30 44'} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /></g>;

const Hook: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const not = at('not', 0, 0.7);
  return (<AbsoluteFill><Bg c="#8a1f3c" /><Clip file="grin.mp4" start={0} end={T_BAG} y={480} h={760} shots={[{t: 0, from: 3.0, z: 1.05, x: 0, rate: 0.7}, {t: at('even', 0, 1.7) - 0.15, from: 4.3, z: 1.18, x: 0, rate: 0.6}]} />
    <Pill text="YOUR DOG IS" x={540} y={190} c="#fff" size={70} d={-20} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', fontFamily: F, fontWeight: 800, color: Y, fontSize: 120, lineHeight: 1.45, textShadow: '0 12px 0 #000a', whiteSpace: 'nowrap', transform: `scale(${pop(fr, -8)})`}}>{t < not - 0.05 ? 'SORRY?' : 'NOT SORRY'}</div>
    <Card title="GUILT-O-METER" c={R} still><div style={{position: 'absolute', left: 70, top: 120, width: 760, height: 70, borderRadius: 40, background: '#0000001a', overflow: 'hidden'}}><div style={{height: '100%', width: `${t < not ? 88 : interpolate(t, [not, not + 0.6], [88, 3], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}%`, background: `linear-gradient(90deg, ${G}, ${Y}, ${R})`}} /></div><div style={{position: 'absolute', left: 70, right: 70, top: 215, textAlign: 'center', fontWeight: 800, fontSize: 62}}>{t > not + 0.5 ? 'ZERO?!' : 'looks very sorry...'}</div></Card>
    <Sequence from={f(at('little', 0, 2.07))}><Stamp text="NOT EVEN A LITTLE" x={540} y={1170} size={66} /></Sequence>
  </AbsoluteFill>); };

const BagS: React.FC = () => { const a = T_BAG, b = T_DEN; const one = at('one', a, a + 1.2);
  return (<AbsoluteFill><Bg c="#155ea8" /><Clip file="bag.mp4" start={a} end={b} y={340} h={850} shots={[{t: a, from: 0, z: 1.0, x: -60}, {t: one - 0.1, from: 1.6, z: 1.45, x: -90}]} />
    <Head small="THE CRIME SCENE" text="EXHIBIT A" /><Credit />
    <Card title="CASE FILE" c="#155ea8"><div style={{position: 'absolute', left: 50, top: 90, fontWeight: 800, fontSize: 56, lineHeight: 1.45}}>SNACKS: GONE<br />BAG: EMPTY<br />SUSPECT: ???</div></Card>
    <Sequence from={f(at('empty', a, a + 1.5) - a)}><Stamp text="EMPTY!" x={750} y={520} size={90} /></Sequence>
  </AbsoluteFill>); };

const Den: React.FC = () => { const a = T_DEN, b = T_CASE; const fr = useCurrentFrame(); const t = a + fr / FPS;
  const eyes = at('eyes', a, a + 1.3), ears = at('ears', a, a + 2.2), smile = at('that', a, a + 3.1);
  const rows: [string, number][] = [['EYES SHUT', eyes], ['EARS DOWN', ears], ['GUILTY SMILE', at('guilty', a, a + 3.7)]];
  return (<AbsoluteFill><Bg c="#4a1b8f" /><Clip file="door.mp4" start={a} end={eyes - 0.1} y={340} h={850} shots={[{t: a, from: 0.3, z: 1.00, x: 120}, {t: at('denver', a, a + 0.5) - 0.1, from: 2.0, z: 1.18, x: 130}]} />
    <Sequence from={f(eyes - 0.1 - a)}><Clip file="squint.mp4" start={eyes - 0.1} end={b} y={340} h={850} shots={[{t: eyes - 0.1, from: 0, z: 1.05, x: 140, rate: 0.7}, {t: ears - 0.1, from: 4.6, z: 1.05, x: 60, rate: 0.6}, {t: smile - 0.1, from: 7.8, z: 1.1, x: 40, rate: 0.4}]} /></Sequence>
    <Head small="MEET THE SUSPECT" text="DENVER" /><Credit />
    <Card title="GUILTY SIGNS" c={V}>{rows.map(([n, when], i) => { const on = t >= when; return <div key={n} style={{position: 'absolute', left: 50, top: 80 + i * 78, width: 800, height: 68, borderRadius: 20, background: on ? Y : '#00000010', opacity: on ? 1 : 0.35, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px', boxSizing: 'border-box', fontWeight: 800, fontSize: 44, transform: `scale(${on ? 0.9 + 0.1 * spring({frame: fr - f(when - a), fps: FPS, config: {damping: 8, stiffness: 220}}) : 0.9})`}}><span>{n}</span><span>{on ? '✓' : ''}</span></div>; })}</Card>
  </AbsoluteFill>); };

const Case: React.FC = () => { const a = T_CASE, b = T_TEST; const wrong = at('wrong', a, a + 1.3);
  return (<AbsoluteFill><Bg c="#8a0018" /><Clip file="squint.mp4" start={a} end={b} y={340} h={850} shots={[{t: a, from: 9.9, z: 1.0, x: 40, rate: 0.25}, {t: wrong - 0.1, from: 10.2, z: 1.18, x: 40, rate: 0.3}]} />
    <Head small="THE VERDICT" text="CASE CLOSED?" /><Credit />
    <Sequence from={f(at('closed', a, a + 0.3) - a)} durationInFrames={f(wrong - at('closed', a, a + 0.3))}><Stamp text="GUILTY" x={540} y={1330} size={130} /></Sequence>
    <Sequence from={f(wrong - a)}><Stamp text="WRONG!" x={540} y={1330} size={170} /></Sequence>
  </AbsoluteFill>); };

const Test: React.FC = () => { const a = T_TEST, b = T_RES; const fr = useCurrentFrame(); const t = a + fr / FPS;
  const told = at('owners', a, a + 1.1), ate = at('eaten', a, a + 2.9), lie = at('lie', a, a + 5.4), some = at('sometimes', a, a + 4.5);
  const bob = Math.sin(fr / 8) * 8;
  return (<AbsoluteFill><Bg c="#0f5c6b" />
    <Head small="A REAL STUDY" text="THE DOG TEST" />
    <div style={{position: 'absolute', left: 60, top: 360, width: 960, height: 1180, borderRadius: 46, background: '#FFF8E1', boxShadow: '0 20px 0 #0007', transform: `scale(${pop(fr, 1)})`}}>
      <svg width={960} height={1180}>
        <g transform={`translate(250 ${660 + bob})`}><circle r={100} fill="#ffd9b0" stroke={INK} strokeWidth={8} /><path d="M-100 -20 Q-60 -150 60 -105 Q110 -80 100 -20 Q20 -80 -100 -20Z" fill="#5a3825" /><circle cx={-32} cy={5} r={10} fill={INK} /><circle cx={32} cy={5} r={10} fill={INK} /><ellipse cy={50} rx={24} ry={t > told && t < lie ? 10 + 8 * Math.abs(Math.sin(fr / 3)) : 6} fill={INK} /><path d="M-130 290 Q-120 110 0 110 Q120 110 130 290Z" fill={V} stroke={INK} strokeWidth={8} /></g>
        <Face x={710} y={730 + bob} s={1.55} sad={t > ate + 0.3} />
        <g transform="translate(480 990)"><ellipse rx={130} ry={28} fill="#cfd8e3" stroke={INK} strokeWidth={7} />{t < ate ? <path d="M-45 -22 a18 18 0 1 1 8 -28 h74 a18 18 0 1 1 8 28 a18 18 0 1 1 -16 22 h-58 a18 18 0 1 1 -16 -22Z" fill="#c98a4b" stroke={INK} strokeWidth={6} /> : null}</g>
      </svg>
      <div style={{position: 'absolute', left: 40, top: 30, fontWeight: 800, fontFamily: F, fontSize: 40, color: '#0f5c6b'}}>14 dogs · Horowitz, 2009</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1060, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 46, color: INK}}>The owners left the room first.</div>
      {t > ate - 0.6 ? <div style={{position: 'absolute', left: 70, top: 150, width: 640, background: '#fff', border: `8px solid ${INK}`, borderRadius: 50, padding: '22px 36px', fontFamily: F, fontWeight: 800, fontSize: 56, lineHeight: 1.2, color: INK, transform: `scale(${pop(fr, f(ate - 0.6 - a))})`, transformOrigin: '20% 100%'}}>"Your dog ate<br />the treat!"</div> : null}
      {t > some - 0.1 ? <div style={{position: 'absolute', left: 300, top: 420, transform: `scale(${pop(fr, f(some - 0.1 - a))}) rotate(-6deg)`, background: R, color: '#fff', borderRadius: 30, border: '8px solid #fff', fontFamily: F, fontWeight: 800, fontSize: t > lie - 0.1 ? 76 : 56, padding: '0 34px', whiteSpace: 'nowrap', boxShadow: '0 12px 24px #0006'}}>{t > lie - 0.1 ? 'IT WAS A LIE' : 'SOMETIMES...'}</div> : null}
    </div>
  </AbsoluteFill>); };

const Res: React.FC = () => { const a = T_RES, b = T_MEAN; const fr = useCurrentFrame(); const t = a + fr / FPS;
  const more = at('more', a, a + 1.0), sc = at('scolded', a, a + 1.8), inn = at('innocent', a, a + 3);
  const h = (s: number, to: number) => to * interpolate(t, [s, s + 0.7], [0.04, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (<AbsoluteFill><Bg c="#4a1b8f" />
    <Head small="THE RESULT" text="GUILTY LOOK" />
    <div style={{position: 'absolute', left: 60, top: 360, width: 960, height: 1180, borderRadius: 46, background: '#FFF8E1', boxShadow: '0 20px 0 #0007', fontFamily: F, fontWeight: 800, color: INK}}>
      <div style={{position: 'absolute', left: 110, bottom: 190, width: 300, height: h(a + 0.2, 230), background: '#8a8275', border: `8px solid ${INK}`, borderRadius: 24}} />
      <div style={{position: 'absolute', left: 550, bottom: 190, width: 300, height: h(more - 0.1, 640), background: R, border: `8px solid ${INK}`, borderRadius: 24}} />
      <div style={{position: 'absolute', left: 70, width: 380, bottom: 60, textAlign: 'center', fontSize: 50}}>NOT scolded</div><div style={{position: 'absolute', left: 510, width: 380, bottom: 60, textAlign: 'center', fontSize: 56, color: R}}>SCOLDED</div>
      <div style={{position: 'absolute', left: 40, top: 30, fontSize: 36, color: V}}>more guilty look = taller bar (sketch)</div>
      {t > inn - 0.1 ? <div style={{position: 'absolute', left: 480, top: 130, transform: `translate(-50%,0) scale(${pop(fr, f(inn - 0.1 - a))}) rotate(-5deg)`, background: Y, borderRadius: 30, border: `8px solid ${INK}`, fontSize: 62, padding: '2px 34px', whiteSpace: 'nowrap'}}>EVEN INNOCENT DOGS!</div> : null}
      <svg width={960} height={1180} style={{position: 'absolute', left: 0, top: 0}}><Face x={260} y={1180 - 190 - h(a + 0.2, 230) - 100} s={0.9} /><Face x={700} y={1180 - 190 - h(more - 0.1, 640) + 120} s={0.95} sad={t > sc - 0.2} /></svg>
    </div>
  </AbsoluteFill>); };

const Mean: React.FC = () => { const a = T_MEAN, b = T_FOLLOW; const fr = useCurrentFrame(); const t = a + fr / FPS; const means = at('means', a, a + 2.2), please = at('please', a, a + 2.4);
  return (<AbsoluteFill><Bg c="#a8501b" /><Clip file="grin.mp4" start={a} end={b} y={340} h={850} shots={[{t: a, from: 3.2, z: 1.05, x: 0, rate: 0.5}, {t: means - 0.1, from: 4.6, z: 1.18, x: 0, rate: 0.4}]} />
    <Head small="WHAT THAT FACE IS" text={t < means ? 'NOT A CONFESSION' : 'IT IS A PLEA'} /><Credit />
    <Card title="DOG TRANSLATOR" c="#c25a00"><div style={{position: 'absolute', left: 40, right: 40, top: 100, textAlign: 'center', fontWeight: 800, fontSize: 68, lineHeight: 1.3}}>{t < please - 0.1 ? <span>listening{'.'.repeat(1 + Math.floor(fr / 6) % 3)}</span> : <span style={{display: 'inline-block', transform: `scale(${pop(fr, f(please - 0.1 - a))})`}}>"Please stop being<br />mad at me."</span>}</div></Card>
    <Sequence from={f(at('confession', a, a + 1.4) - a)} durationInFrames={f(1.2)}><Stamp text="NOT GUILTY" x={750} y={520} c="#16a34a" size={70} /></Sequence>
  </AbsoluteFill>); };

const Outro: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const press = t > 1.0 && t < 1.25; const heart = 1 + 0.08 * Math.sin(fr / 4);
  return (<AbsoluteFill><Bg c="#8a1f3c" />
    <Pill text="SORRY OR NOT?" x={540} y={260} size={84} />
    {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: i ? 930 + Math.sin(fr / 3) * 18 : 40 - Math.sin(fr / 3) * 18, top: 470, fontFamily: F, fontWeight: 800, fontSize: 110, color: Y}}>{i ? '◀' : '▶'}</div>)}
    <div style={{position: 'absolute', left: 540, top: 540, transform: `translate(-50%,-50%) scale(${pop(fr, 2) * (press ? 0.9 : 1)})`, background: R, color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 108, padding: '24px 70px', whiteSpace: 'nowrap', borderRadius: 100, boxShadow: '0 16px 0 #8a001c'}}>{t > 1.2 ? 'FOLLOWING ✓' : 'FOLLOW'}</div>
    <div style={{position: 'absolute', left: 540, top: 770, transform: `translate(-50%,-50%) scale(${pop(fr, f(1.1)) * heart})`, background: Y, color: INK, fontFamily: F, fontWeight: 800, fontSize: 80, padding: '18px 76px', borderRadius: 100, boxShadow: '0 12px 0 #0007'}}>SHARE ➜</div>
    <Pill text="TO A SORRY DOG'S HUMAN" x={540} y={940} c="#fff" size={50} d={f(1.6)} rot={2} />
    <div style={{position: 'absolute', left: 40, top: 1250, width: 1000, height: 440, overflow: 'hidden', borderRadius: 40, border: `8px solid ${Y}`, transform: `scale(${pop(fr, 8)})`, boxShadow: '0 20px 40px #000a'}}><OffthreadVideo src={A('grin.mp4')} startFrom={f(3.0)} playbackRate={0.6} muted style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 12%'}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1760, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 30, color: '#ffffffcc'}}>Clips: Denver the Guilty Dog</div>
  </AbsoluteFill>); };
const Stamp: React.FC<{text: string; x: number; y: number; c?: string; size?: number}> = ({text, x, y, c = R, size = 70}) => { const fr = useCurrentFrame(); const s = spring({frame: fr, fps: FPS, config: {damping: 9, stiffness: 240}});
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${2.2 - 1.2 * s}) rotate(-7deg)`, opacity: Math.min(1, s * 2), fontFamily: F, fontWeight: 800, fontSize: size, color: '#fff', background: c, border: '8px solid #fff', borderRadius: 26, padding: '0 34px', whiteSpace: 'nowrap', boxShadow: '0 14px 30px #000a'}}>{text}</div>; };
const GROUPS: number[][] = (() => { const g: number[][] = []; let c: number[] = []; W.forEach((w, i) => { c.push(i); if (/[.,?!]$/.test(w.w) || c.length >= 3) { g.push(c); c = []; } }); if (c.length) g.push(c); return g; })();
const Captions: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS;
  const gi = GROUPS.findIndex(g => t >= W[g[0]].s - 0.05 && t < W[g[g.length - 1]].e + 0.2); if (gi < 0) return null;
  const grp = GROUPS[gi]; const cur = grp.filter(i => W[i].s <= t).pop() ?? grp[0];
  const top = t >= T_FOLLOW ? 1050 : t >= T_TEST && t < T_MEAN ? 1620 : 1600;
  return (<div style={{position: 'absolute', left: 50, right: 50, top, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 44, fontFamily: F, fontWeight: 800, fontSize: 80, lineHeight: 1.1, color: '#fff', WebkitTextStroke: '10px #12062B', paintOrder: 'stroke fill', textTransform: 'uppercase'}}>
    {grp.map(i => { const on = i === cur; const sp = on ? spring({frame: fr - f(W[i].s), fps: FPS, config: {damping: 8, stiffness: 220, mass: 0.5}}) : 1;
      return <span key={i} style={{display: 'inline-block', color: on ? Y : '#fff', opacity: W[i].s <= t + 0.03 ? 1 : 0, transform: `scale(${on ? 1 + 0.12 * Math.min(1, sp) : 1})`}}>{W[i].w.replace(/[.,?!]/g, '')}</span>; })}</div>); };

export const Fsu07: React.FC = () => {
  const S = (a: number, b: number, C: React.FC) => <Sequence from={f(a)} durationInFrames={f(b) - f(a)}><C /></Sequence>;
  const cuts = [T_BAG, T_DEN, T_CASE, T_TEST, T_RES, T_MEAN, T_FOLLOW];
  return (<AbsoluteFill style={{background: INK}}>
    <Audio src={A('mix.wav')} />
    <Punch times={[at('not', 0, 0.7), at('empty', T_BAG, 4), at('denver', T_DEN, 6.1), at('wrong', T_CASE, 11.9), at('lie', T_TEST, 18.2), at('innocent', T_RES, 22), at('please', T_MEAN, 25.5)]}>{S(0, T_BAG, Hook)}{S(T_BAG, T_DEN, BagS)}{S(T_DEN, T_CASE, Den)}{S(T_CASE, T_TEST, Case)}{S(T_TEST, T_RES, Test)}{S(T_RES, T_MEAN, Res)}{S(T_MEAN, T_FOLLOW, Mean)}{S(T_FOLLOW, END, Outro)}</Punch>
    {cuts.map(x => <Sequence key={x} from={f(x) - 2} durationInFrames={9}><Flash /></Sequence>)}
    <Sequence from={f(T_TEST + 0.4)} durationInFrames={f(3.2)}><Mid /></Sequence>
    <Sequence from={f(T_DEN + 0.3)} durationInFrames={f(9)}><Qr /></Sequence>
    <Sequence from={f(at('please', T_MEAN, 25.5))} durationInFrames={24}><Confetti /></Sequence>
    <Logo /><Captions />
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 14, width: `${(useCurrentFrame() / FSU7_TOTAL) * 100}%`, background: `linear-gradient(90deg, ${Y}, ${P})`}} />
  </AbsoluteFill>);
};

export const FsuThumb7: React.FC = () => (<AbsoluteFill style={{background: INK}}><Bg c="#8a1f3c" />
  <div style={{position: 'absolute', left: 30, top: 470, width: 1020, height: 1100, overflow: 'hidden', borderRadius: 50, border: `14px solid ${Y}`, boxShadow: '0 30px 60px #000c'}}><div style={{position: 'absolute', left: (1020 - 1956) / 2 + 20, width: 1956, height: 1100, transform: 'scale(1.15)', transformOrigin: '50% 10%'}}><OffthreadVideo src={A('grin.mp4')} startFrom={f(4.2)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 150, color: Y, WebkitTextStroke: '18px #12062B', paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>GUILTY?</div>
  <div style={{position: 'absolute', left: 540, top: 390, transform: 'translate(-50%,-50%) rotate(-4deg)', fontFamily: F, fontWeight: 800, fontSize: 140, color: '#fff', background: R, borderRadius: 44, padding: '0 40px', border: '10px solid #fff', whiteSpace: 'nowrap'}}>NOPE!</div>
  <div style={{position: 'absolute', left: 540, top: 1720, transform: 'translate(-50%,-50%)', fontFamily: F, fontWeight: 800, fontSize: 80, color: INK, background: Y, borderRadius: 34, padding: '4px 44px', whiteSpace: 'nowrap'}}>SCIENCE SAYS</div>
</AbsoluteFill>);
