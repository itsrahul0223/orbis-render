import React from 'react';
import {AbsoluteFill, Img, Audio, staticFile, useCurrentFrame, Sequence, OffthreadVideo, random} from 'remotion';
import {Fonts, Logo, Captions, Vignette, SubPill, QrAd, Label, Arrow, SENT, FPS, ez, pop, C, HEAD, BODY, W, H} from './kit';

const N = SENT.length;
export const ST10_FRAMES = Math.ceil((SENT[N - 1][2] + 3) * FPS);
const dur = (i: number) => (i + 1 < N ? SENT[i + 1][1] : SENT[i][2] + 3) - SENT[i][1];
export const ELEC = '#6FE3FF';

const Title: React.FC<{text?: string; sub?: string; credit?: string; t: number}> = ({text, sub, credit, t}) => (
  <>
    {text && <AbsoluteFill style={{background: 'linear-gradient(105deg, rgba(4,9,22,0.88) 0%, rgba(4,9,22,0.5) 34%, transparent 58%)'}} />}
    {text && <div style={{position: 'absolute', left: 90, top: 180, maxWidth: 860, opacity: ez(0.15, 0.6, t)}}>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 82, lineHeight: 1.08, color: C.ice, textShadow: '0 4px 24px #000'}}>{text}</div>
      {sub && <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 42, color: C.amber, marginTop: 18, textShadow: '0 3px 16px #000'}}>{sub}</div>}
    </div>}
    {credit && <div style={{position: 'absolute', right: 60, top: 40, fontFamily: BODY, fontSize: 24, color: '#fff', background: 'rgba(3,7,18,0.62)', padding: '6px 14px', borderRadius: 10}}>{credit}</div>}
  </>
);
// each footage file and photo is used by one scene only and never loops
const V: React.FC<{n: string; t: number; text?: string; sub?: string; credit?: string; from?: number}> = ({n, t, from = 0, ...p}) => (
  <AbsoluteFill style={{background: '#000'}}><OffthreadVideo src={staticFile(`st10/clips/${n}.mp4`)} startFrom={Math.round(from * FPS)} muted style={{width: W, height: H, objectFit: 'cover'}} /><Title t={t} {...p} /></AbsoluteFill>
);
const P: React.FC<{n: string; t: number; text?: string; sub?: string; credit?: string; fit?: 'cover' | 'contain'; pos?: string; out?: boolean; z?: number}> = ({n, t, z = 1, fit = 'cover', pos = '50% 50%', out, ...p}) => (
  <AbsoluteFill style={{background: '#04070F'}}>
    {fit === 'contain' && <Img src={staticFile(`st10/img/${n}.jpg`)} style={{position: 'absolute', width: W, height: H, objectFit: 'cover', filter: 'blur(40px) brightness(0.45)', transform: 'scale(1.15)'}} />}
    <Img src={staticFile(`st10/img/${n}.jpg`)} style={{width: W, height: H, objectFit: fit, objectPosition: pos, transformOrigin: pos, transform: `scale(${out ? 1.14 - 0.012 * t : z * (1.02 + 0.014 * t)})`}} />
    <Title t={t} {...p} />
  </AbsoluteFill>
);

/** winter-night stage for drawn scenes: indigo, soft bokeh, fine snow. warm=fuel scenes */
const SNOW = Array.from({length: 60}, (_, i) => ({x: random('sx' + i) * W, y: random('sy' + i) * H, r: 1.5 + random('sr' + i) * 3.5, v: 24 + random('sv' + i) * 40, p: random('sp' + i) * 6}));
export const Stage: React.FC<{t: number; children?: React.ReactNode; svg?: React.ReactNode; warm?: boolean; dark?: boolean}> = ({t, children, svg, warm, dark}) => (
  <AbsoluteFill style={{overflow: 'hidden', background: dark ? 'radial-gradient(1100px 700px at 50% 55%, #0d1430, #02040a 75%)' : warm ? 'radial-gradient(1300px 900px at 50% 50%, #8a3b12, #3a1208 60%, #160504)' : 'radial-gradient(1300px 900px at 50% 46%, #2b3fa8, #141d5c 55%, #070a24)'}}>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {!dark && Array.from({length: 7}, (_, i) => <circle key={i} cx={(random('bo' + i) * W + t * 9) % W} cy={random('bp' + i) * H} r={70 + random('bq' + i) * 130} fill={warm ? '#ffb45c' : '#8fb4ff'} opacity={0.06} />)}
      {!warm && !dark && SNOW.map((s, i) => <circle key={i} cx={s.x + Math.sin(t + s.p) * 14} cy={(s.y + t * s.v) % H} r={s.r} fill="#fff" opacity={0.35} />)}
      {svg}
    </svg>{children}
  </AbsoluteFill>
);
/** jagged electric arc between two points, redrawn every 2 frames */
const Arc: React.FC<{x1: number; y1: number; x2: number; y2: number; t: number; o?: number; w?: number; k?: string}> = ({x1, y1, x2, y2, t, o = 1, w = 7, k = 'a'}) => {
  if (o <= 0) return null;
  const q = Math.floor(t * 15), n = 9, L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L, ny = (x2 - x1) / L;
  const line = (s: string, amp: number) => Array.from({length: n + 1}, (_, i) => { const f = i / n, j = i === 0 || i === n ? 0 : (random(`${k}${s}${q}${i}`) - 0.5) * L * amp; return `${x1 + (x2 - x1) * f + nx * j},${y1 + (y2 - y1) * f + ny * j}`; }).join(' ');
  return <g opacity={o} fill="none" strokeLinejoin="round" strokeLinecap="round">
    <circle cx={(x1 + x2) / 2} cy={(y1 + y2) / 2} r={L * 0.75} fill={ELEC} opacity={0.12} /><circle cx={(x1 + x2) / 2} cy={(y1 + y2) / 2} r={L * 0.45} fill={ELEC} opacity={0.16} />
    <polyline points={line('m', 0.34)} stroke={ELEC} strokeWidth={w * 3.4} opacity={0.35} /><polyline points={line('m', 0.34)} stroke="#fff" strokeWidth={w} /><polyline points={line('n', 0.55)} stroke={ELEC} strokeWidth={w * 0.5} />
  </g>;
};
export const El: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 15, o = 1}) => <g opacity={o} transform={`translate(${x},${y})`}><circle r={r * 1.9} fill={ELEC} opacity={0.22} /><circle r={r} fill={ELEC} /><rect x={-r * 0.55} y={-r * 0.13} width={r * 1.1} height={r * 0.26} fill="#062338" /></g>;

/** the one character of this video: teal cap, mustard sweater, always the same. feet at 0,0, about 640 tall, faces right */
const CH = [[0, -330], [-34, -270], [36, -262], [2, -210], [-46, -350], [44, -345], [-22, -150], [24, -140], [-24, -80], [26, -70], [0, -400], [-52, -400], [50, -398], [-10, -235], [-58, -300], [60, -300], [-40, -205], [42, -200], [-22, -30], [24, -25]];
const Person: React.FC<{x: number; y: number; s?: number; t: number; n?: number; arm?: number; flip?: boolean; walk?: boolean; face?: 'calm' | 'ouch'; glow?: number; col?: string; cap?: string; children?: React.ReactNode}> = ({x, y, s = 1, t, n = 0, arm = 70, flip, walk, face = 'calm', glow = 0, col = '#F2B233', cap = '#17B8A6', children}) => {
  const w = walk ? Math.sin(t * 7) * 24 : 0;
  const leg = (a: number, c: string) => <g transform={`translate(0,-205) rotate(${a})`}><rect x={-26} y={0} width={52} height={185} rx={22} fill={c} /><path d="M-26 176 H34 Q66 180 66 205 H-26Z" fill="#fff" /><rect x={-26} y={197} width={92} height={10} rx={5} fill="#c43d4b" /></g>;
  const limb = (a: number, c: string) => <g transform={`translate(0,-405) rotate(${a})`}><rect x={-23} y={-14} width={46} height={150} rx={23} fill={c} /><rect x={-20} y={122} width={40} height={62} rx={18} fill="#c98a5e" /><rect x={-25} y={112} width={50} height={24} rx={10} fill="#fff" opacity={0.85} /></g>;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      {glow > 0 && <ellipse cx={0} cy={-310} rx={210} ry={370} fill={ELEC} opacity={glow * (0.13 + 0.04 * Math.sin(t * 9))} />}
      <ellipse cx={0} cy={6} rx={120} ry={16} fill="#000" opacity={0.35} />
      {limb(walk ? -w * 1.2 : 12, '#c88a14')}
      <g transform="translate(-20,0)">{leg(-w, '#26315f')}</g><g transform="translate(22,0)">{leg(w, '#31407a')}</g>
      <path d="M-74 -420 Q-70 -455 0 -458 Q70 -455 74 -420 L66 -190 Q0 -172 -66 -190Z" fill={col} />
      {[-385, -340, -295].map((yy, j) => <path key={yy} d={`M-70 ${yy} ${Array.from({length: 7}, (_, i) => `L${-60 + i * 20} ${yy + (i % 2 ? 14 : 0)}`).join(' ')} L70 ${yy}`} fill="none" stroke={j % 2 ? '#fff' : '#b3452c'} strokeWidth={8} />)}
      <path d="M-66 -212 Q0 -194 66 -212 L66 -190 Q0 -172 -66 -190Z" fill="#fff" opacity={0.8} />
      <rect x={-26} y={-484} width={52} height={48} rx={18} fill="#b5774d" />
      <ellipse cx={4} cy={-532} rx={62} ry={68} fill="#d39a6c" /><circle cx={64} cy={-524} r={12} fill="#c98a5e" />
      <path d="M-60 -545 Q-66 -625 4 -628 Q74 -622 68 -545 Q4 -570 -60 -545Z" fill={cap} /><rect x={-66} y={-566} width={138} height={28} rx={14} fill="#fff" /><circle cx={4} cy={-636} r={20} fill="#fff" />
      {face === 'calm' ? <><circle cx={24} cy={-522} r={7} fill="#1b2140" /><circle cx={52} cy={-522} r={7} fill="#1b2140" /><path d="M22 -492 Q38 -480 52 -493" fill="none" stroke="#1b2140" strokeWidth={6} strokeLinecap="round" /></>
        : <><circle cx={22} cy={-524} r={12} fill="#fff" /><circle cx={52} cy={-524} r={12} fill="#fff" /><circle cx={25} cy={-524} r={5} fill="#1b2140" /><circle cx={55} cy={-524} r={5} fill="#1b2140" /><ellipse cx={38} cy={-488} rx={11} ry={14} fill="#5a1b20" /></>}
      <path d="M-58 -462 Q0 -430 60 -462 L62 -436 Q0 -404 -60 -436Z" fill="#c43d4b" />
      {limb(walk ? w * 1.2 : -arm, '#dda01f')}
      {CH.slice(0, Math.round(n)).map(([a, b], i) => <El key={i} x={a + Math.sin(t * 3 + i) * 4} y={b + Math.cos(t * 2.4 + i * 2) * 4} r={12} />)}
      {children}
    </g>
  );
};
/** door slab with a metal knob at 0,0 */
const Door: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x},${y}) scale(0.84)`}><rect x={-20} y={-470} width={360} height={840} rx={10} fill="#7a4524" /><rect x={-20} y={-470} width={360} height={840} rx={10} fill="none" stroke="#4d2812" strokeWidth={12} /><rect x={50} y={-400} width={220} height={300} rx={8} fill="#8e5530" /><rect x={50} y={60} width={220} height={260} rx={8} fill="#8e5530" /><rect x={-4} y={-54} width={38} height={108} rx={10} fill="#d7dde8" /><circle r={30} fill="#eef2f8" /><circle cx={-8} cy={-9} r={10} fill="#fff" /></g>;
/** close-up pointing hand, fingertip at 0,0 pointing right */
const Hand: React.FC<{x: number; y: number; s?: number; n?: number; t: number; hold?: React.ReactNode}> = ({x, y, s = 1, n = 0, t, hold}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {hold}
    <path d="M-700 -70 H-420 V190 H-700Z" fill="#F2B233" /><rect x={-440} y={-84} width={70} height={288} rx={24} fill="#fff" />
    <path d="M-380 -50 Q-300 -84 -230 -40 L-34 -34 Q0 -30 0 0 Q0 30 -34 34 L-196 40 Q-150 60 -160 96 Q-150 132 -186 150 Q-196 184 -250 178 L-380 168Z" fill="#d39a6c" />
    <path d="M-196 40 L-262 44 M-160 96 Q-200 88 -250 94 M-186 150 Q-220 140 -262 146" stroke="#a96f45" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-30 -30 Q-4 -26 -4 0 Q-22 6 -40 -4Z" fill="#f3c9a6" />
    {Array.from({length: n}, (_, i) => <El key={i} x={-70 - (i % 5) * 72 + Math.sin(t * 4 + i) * 5} y={(i < 5 ? 0 : 70) + (i < 5 ? 0 : 30) * 0.6 + Math.cos(t * 3 + i) * 5} r={15} o={i >= 5 && i % 5 < 2 ? 0 : 1} />)}
  </g>
);
const Knob: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><rect x={120} y={-900} width={900} height={1800} fill="#7a4524" /><rect x={70} y={-170} width={64} height={340} rx={16} fill="#aab4c6" /><rect x={20} y={-44} width={90} height={88} fill="#c4ccda" /><ellipse cx={0} cy={0} rx={74} ry={112} fill="#dfe5ef" /><ellipse cx={-22} cy={-38} rx={20} ry={36} fill="#fff" /></g>;
const Flame: React.FC<{x: number; y: number; s: number; t: number; k?: number}> = ({x, y, s, t, k = 0}) => <g transform={`translate(${x},${y}) scale(${s * (1 + 0.05 * Math.sin(t * 11 + k))},${s * (1 + 0.09 * Math.sin(t * 13 + k * 2))})`}><path d="M0 0 C-60 0 -70 -60 -40 -100 C-30 -70 -14 -78 -18 -120 C-20 -160 10 -190 20 -210 C22 -160 74 -130 68 -60 C64 -20 40 0 0 0Z" fill="#ff6a2b" /><path d="M4 0 C-30 0 -36 -36 -14 -66 C-4 -46 14 -70 14 -104 C40 -70 46 -40 38 -20 C32 -4 20 0 4 0Z" fill="#ffd257" /></g>;
const Big: React.FC<{t: number; top?: string; big: string; size?: number; color?: string; warm?: boolean; svg?: React.ReactNode}> = ({t, top, big, size = 170, color = C.amber, warm, svg}) => (
  <Stage t={t} warm={warm} svg={svg}>
    {top && <Label x={0} y={290} align="center" text={top} at={0} abs={t + 0.2} size={62} />}
    <div style={{position: 'absolute', left: 0, right: 0, top: 410, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: size, color, transform: `scale(${0.7 + 0.3 * pop(t, 0.05)})`, opacity: ez(0, 0.25, t), textShadow: `0 0 60px ${color}66`}}>{big}</div>
  </Stage>
);
export const T: React.FC<{t: number; a: string; b?: string; at?: number; y?: number; col?: string}> = ({t, a, b, at = 0, y = 110, col = C.ice}) => <><Label x={0} y={y} align="center" text={a} at={at} abs={t + 0.15} size={82} font={HEAD} color={col} />{b && <Label x={0} y={y + 104} align="center" text={b} at={at + 0.3} abs={t} size={44} color={C.amber} />}</>;
const X: React.FC<{x: number; y: number; r: number; p: number}> = ({x, y, r, p}) => p > 0 ? <g transform={`translate(${x},${y}) scale(${p})`} stroke={C.red} strokeWidth={26} strokeLinecap="round"><path d={`M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`} /></g> : null;
const Txt: React.FC<{x: number; y: number; s?: number; c?: string; children: React.ReactNode; f?: string; o?: number}> = ({x, y, s = 44, c = C.ice, children, f = 'IN', o = 1}) => <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight={700} fill={c} opacity={o} fontFamily={`${f},sans-serif`}>{children}</text>;

// ---- scenes ----
const Sting: React.FC<{t: number}> = ({t}) => { const k = dur(33) * 0.5; return <Stage t={t} svg={<><Knob x={1450} y={600} s={1.25} /><Hand x={1190 - (t > k ? 130 * ez(k, k + 0.15, t) : 0)} y={590} s={1.25} t={t} /><Arc x1={1196} y1={590} x2={1362} y2={596} t={t} o={t < k ? 1 : 0} w={12} />{t > k && <g transform={`translate(${1070 + Math.sin(t * 40) * 4},590) scale(${pop(t, k)})`}>{Array.from({length: 10}, (_, i) => <line key={i} x1={0} y1={-46} x2={0} y2={-120} stroke={C.red} strokeWidth={14} strokeLinecap="round" transform={`rotate(${i * 36})`} />)}</g>}</>}><T t={t} a={t < k ? 'That is the spark' : 'And that is the sting'} y={70} col={t < k ? ELEC : '#ff9aa3'} /></Stage>; };
const DoorBite: React.FC<{t: number}> = ({t}) => { const k = dur(0) * 0.55; return <AbsoluteFill><P n="door" t={t} pos="70% 50%" text="It bites" credit="Photo: Shixart1985, CC BY 2.0" /><svg width={W} height={H} style={{position: 'absolute'}}><Arc x1={1060} y1={600} x2={1250} y2={560} t={t} o={t > k && t < k + 0.8 ? 1 : 0} w={9} /></svg><AbsoluteFill style={{background: '#cfefff', opacity: t > k ? 0.75 * (1 - ez(k, k + 0.35, t)) : 0}} /></AbsoluteFill>; };
const Friends: React.FC<{t: number; i: number; title: string; sub?: string}> = ({t, i, title, sub}) => { const k = i === 1 ? dur(1) * 0.5 : 0.5, hit = t > k, j = hit ? Math.abs(Math.sin((t - k) * 8)) * 70 * Math.exp(-(t - k) * 1.6) : 0, d = 110 * (1 - ez(0, k, t)); return (
  <Stage t={t} svg={<><rect x={0} y={960} width={W} height={120} fill="#0b1138" /><Person x={735 - d} y={960 - j} s={1.05} t={t} arm={84} n={hit ? 4 : 14} face={hit ? 'ouch' : 'calm'} glow={hit ? 0 : 1} /><Person x={1185 + d} y={960 - j * 0.9} s={1.05} t={t} arm={84} flip face={hit ? 'ouch' : 'calm'} col="#E2607A" cap="#7C5CFF" /><Arc x1={925} y1={525 - j} x2={995} y2={525 - j} t={t} o={hit && t < k + 1 ? 1 : 0} w={9} /></>}><T t={t} a={title} b={sub} y={70} /></Stage>); };
const Blanket: React.FC<{t: number}> = ({t}) => (
  <Stage t={t} dark svg={<>
    <rect x={250} y={640} width={1420} height={260} rx={40} fill="#1a2145" /><rect x={300} y={560} width={360} height={140} rx={60} fill="#39457c" />
    <path d={`M520 900 L560 ${560 + Math.sin(t * 3) * 12} Q760 ${430 + Math.sin(t * 3) * 34} 980 ${540 + Math.sin(t * 3 + 1) * 22} T1480 ${560 + Math.sin(t * 3 + 2) * 16} Q1640 590 1650 900Z`} fill="#5a3a8f" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${700 + i * 230} ${520 + Math.sin(t * 3 + i) * 18} Q${660 + i * 240} 700 ${690 + i * 235} 890`} stroke="#452b72" strokeWidth={16} fill="none" />)}
    {Array.from({length: 9}, (_, i) => { const q = Math.floor(t * 5), on = random('bl' + q + i) > 0.55, a = 600 + i * 112, b = 560 + random('by' + i) * 230; return <Arc key={i} k={'b' + i} x1={a} y1={b} x2={a + 70} y2={b - 60} t={t} w={5} o={on ? 1 : 0} />; })}
  </>}><T t={t} a="Sparks in the dark" /></Stage>
);
const NoWire: React.FC<{t: number}> = ({t}) => { const D = dur(3), at = [0, D * 0.34, D * 0.64]; const n = ['No wire', 'No battery', 'No switch']; return (
  <Stage t={t} svg={[0, 1, 2].map((i) => { const x = 420 + i * 540, p = pop(t, at[i]); return <g key={i} transform={`translate(${x},520) scale(${p})`}><circle r={200} fill="#0b1138" stroke="#5a78e0" strokeWidth={6} />
    {i === 0 && <><path d="M-150 60 Q-70 -70 0 20 T70 -20" fill="none" stroke="#ff8a3c" strokeWidth={20} strokeLinecap="round" /><rect x={60} y={-62} width={64} height={78} rx={12} fill="#e9eefb" /><path d="M124 -42 h30 M124 -6 h30" stroke="#e9eefb" strokeWidth={12} strokeLinecap="round" /></>}
    {i === 1 && <><rect x={-62} y={-96} width={124} height={204} rx={18} fill="#2f9e6a" /><rect x={-26} y={-120} width={52} height={28} rx={6} fill="#d7dde8" /><rect x={-62} y={-96} width={124} height={62} rx={18} fill="#e6b13a" /><Txt x={0} y={40} s={76} c="#fff">+</Txt></>}
    {i === 2 && <><rect x={-80} y={-110} width={160} height={220} rx={20} fill="#eef2f8" /><rect x={-34} y={-56} width={68} height={112} rx={10} fill="#c9d2e2" /><rect x={-34} y={-56} width={68} height={54} rx={10} fill="#fff" /></>}
    <X x={0} y={0} r={110} p={pop(t, at[i] + 0.35)} /><Txt x={0} y={300} s={62}>{n[i]}</Txt></g>; })} />); };
const Source: React.FC<{t: number; you?: boolean}> = ({t, you}) => (
  <Stage t={t} svg={<><rect x={0} y={960} width={W} height={120} fill="#0b1138" />{you ? <><Person x={960} y={960} s={1.15} t={t} n={20 * ez(0, 1, t)} glow={1.6} arm={18} /></> : <><Person x={650} y={960} s={1.05} t={t} arm={84} /><Door x={1130} y={545} /><Arc x1={850} y1={525} x2={1095} y2={540} t={t} o={1} w={9} /></>}</>}>
    {you ? <><Label x={150} y={360} text="It is coming" at={0} abs={t + 0.2} size={92} font={HEAD} /><Label x={1280} y={360} text="from you" at={0.1} abs={t + 0.1} size={110} font={HEAD} color={C.amber} /></> : <T t={t} a="Where is it coming from?" y={34} />}
  </Stage>
);
const Fuel: React.FC<{t: number}> = ({t}) => { const D = dur(6), k = D * 0.38, h = D * 0.68; return t < k ? <P n="pump1" t={t} text="At a petrol pump" credit="Petrol pump, Nagpur. Photo: Ganesh Dhamodkar, CC BY 1.0" /> : <Stage t={t} warm svg={<><rect x={0} y={900} width={W} height={180} fill="#2a0d06" /><g transform="translate(720,790) scale(1.55)"><Pump x={0} y={0} /></g><Arc x1={1170} y1={735} x2={1330} y2={720} t={t} o={t < h ? 1 : 0} w={12} />{t > h && [0, 1, 2, 3, 4].map((i) => <Flame key={i} x={1130 + i * 110} y={905} s={(1.7 + (i % 2) * 0.9) * ez(h + i * 0.06, h + 0.5 + i * 0.06, t)} t={t} k={i} />)}</>}><T t={t - k} a={t < h ? 'The same tiny spark' : 'can start a fire'} y={70} /></Stage>; };
const OnCarpet: React.FC<{t: number}> = ({t}) => <Stage t={t} svg={<><rect x={0} y={800} width={W} height={280} fill="#8c2f3c" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${((i * 230 - t * 260) % 2760 + 2760) % 2760 - 300} 930 l100 -60 l100 60 l-100 60Z`} fill="#e6b13a" opacity={0.75} />)}<Person x={1180} y={850} s={2.7} t={t} walk />{Array.from({length: 12}, (_, i) => { const p = (t * 0.7 + i / 12) % 1; return <El key={i} x={1040 + (i * 73) % 330} y={850 - p * 330} r={20} o={Math.sin(p * Math.PI)} />; })}</>}><Label x={90} y={200} text="Shoes on carpet" at={0} abs={t + 0.2} size={82} font={HEAD} /></Stage>;
const Watch: React.FC<{t: number}> = ({t}) => { const p = ez(0.4, dur(7) - 0.4, t, (x) => x), a = p * Math.PI * 2; return (
  <Stage t={t} svg={<g transform="translate(560,590)"><rect x={-26} y={-330} width={52} height={60} rx={10} fill="#d7dde8" /><circle r={270} fill="#eef2f8" /><circle r={232} fill="#0b1138" /><path d={`M0 0 L0 -220 A220 220 0 ${a > Math.PI ? 1 : 0} 1 ${Math.sin(a) * 220} ${-Math.cos(a) * 220}Z`} fill={C.amber} opacity={0.9} />{Array.from({length: 10}, (_, i) => <line key={i} x1={0} y1={-220} x2={0} y2={-192} stroke="#fff" strokeWidth={8} transform={`rotate(${i * 36})`} />)}<circle r={104} fill="#0b1138" /><Txt x={0} y={40} s={112} f="CD">10</Txt></g>}>
    <Label x={960} y={400} text="A 10 second trick" at={0.1} abs={t} size={94} font={HEAD} /><Label x={960} y={530} text="that stops the shock" at={0.6} abs={t} size={64} color={C.amber} /><Label x={960} y={630} text="At the end of this video" at={0.9} abs={t} size={44} color={ELEC} /></Stage>); };
export const Atom: React.FC<{x: number; y: number; s: number; t: number; big?: boolean}> = ({x, y, s, t, big}) => <g transform={`translate(${x},${y}) scale(${s})`}>{[0, 60, 120].map((a, i) => { const q = t * 2.2 + i * 2; return <g key={a} transform={`rotate(${a})`}><ellipse rx={230} ry={78} fill="none" stroke="#8fb4ff" strokeOpacity={0.6} strokeWidth={big ? 4 : 10} /><El x={Math.cos(q) * 230} y={Math.sin(q) * 78} r={big ? 19 : 30} /></g>; })}{[[0, -24], [22, 12], [-22, 12], [0, 2]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={26} fill={i % 2 ? '#ff7a6b' : '#ffc24a'} />)}</g>;
const Lens: React.FC<{t: number}> = ({t}) => <AbsoluteFill><P n="room" t={t} credit="Photo: Kinna2, CC BY-SA 4.0" /><AbsoluteFill style={{background: 'rgba(4,9,22,0.35)'}} /><svg width={W} height={H} style={{position: 'absolute'}}><g transform={`translate(${760 + t * 90},600) scale(${pop(t, 0.2)})`}><rect x={250} y={250} width={70} height={260} rx={30} fill="#2a2f3d" transform="rotate(-45 285 250)" /><clipPath id="lz"><circle r={330} /></clipPath><circle r={330} fill="#0a1040" /><g clipPath="url(#lz)">{Array.from({length: 25}, (_, i) => <Atom key={i} x={-320 + (i % 5) * 160} y={-320 + Math.floor(i / 5) * 160} s={0.27} t={t + i} />)}</g><circle r={330} fill="none" stroke="#e9eefb" strokeWidth={26} /></g></svg><T t={t} a="Everything is made of atoms" y={70} /></AbsoluteFill>;
export const OneAtom: React.FC<{t: number}> = ({t}) => <Stage t={t} svg={<><Atom x={960} y={600} s={1.5 * pop(t, 0)} t={t} big /><path d="M1420 420 L1330 480" stroke={ELEC} strokeWidth={6} /></>}><T t={t} a="Every atom carries electrons" y={70} /><Label x={1430} y={370} text="Electrons" at={0.8} abs={t} size={50} color={ELEC} /></Stage>;
const Rub: React.FC<{t: number}> = ({t}) => { const D = dur(10), q = Math.sin(t * 5) * 90; return (
  <Stage t={t} svg={<><g transform={`translate(${q},0)`}><rect x={460} y={330} width={1000} height={210} rx={30} fill="#E2607A" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${490 + i * 80} 350 q30 90 0 170`} stroke="#c84863" strokeWidth={10} fill="none" />)}</g><g transform={`translate(${-q},0)`}><rect x={460} y={545} width={1000} height={210} rx={30} fill="#F2B233" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${490 + i * 80} 565 q-30 90 0 170`} stroke="#d0901a" strokeWidth={10} fill="none" />)}</g>
    {Array.from({length: 10}, (_, i) => { const s = D * 0.3 + i * D * 0.055, p = ez(s, s + 0.7, t); return <El key={i} x={540 + i * 92 + q * (1 - 2 * p)} y={440 + p * 215 - Math.sin(p * Math.PI) * 30} r={24} />; })}</>}>
    <T t={t} a="Two things rub" b="Electrons jump across" y={70} /><Label x={0} y={800} align="center" text="This side now has extra electrons" at={D * 0.8} abs={t} size={44} color={ELEC} /></Stage>); };
/** electrons drifting up out of a real photo */
const Drift: React.FC<{t: number; x: number; y: number; w: number}> = ({t, x, y, w}) => <svg width={W} height={H} style={{position: 'absolute'}}>{Array.from({length: 12}, (_, i) => { const p = (t * 0.45 + random('dr' + i)) % 1; return <El key={i} x={x + random('dx' + i) * w} y={y - p * 230} r={17} o={Math.sin(p * Math.PI)} />; })}</svg>;
const Collect: React.FC<{t: number}> = ({t}) => { const p = ez(0.2, dur(14) - 0.5, t, (x) => x); return <Stage t={t} svg={<><rect x={0} y={960} width={W} height={120} fill="#a23b46" /><Person x={760} y={960} s={1.1} t={t} n={20 * p} glow={p * 1.2} arm={16} /><rect x={1220} y={330} width={120} height={560} rx={30} fill="#0b1138" stroke="#e9eefb" strokeWidth={8} /><rect x={1234} y={344 + 532 * (1 - p * 0.92)} width={92} height={532 * p * 0.92} rx={20} fill={ELEC} /></>}><T t={t} a="A little extra charge, each time" y={70} /><Label x={1380} y={570} text="Charge on you" at={0.4} abs={t} size={48} color={ELEC} /></Stage>; };
const AirScene: React.FC<{t: number}> = ({t}) => <Stage t={t} svg={Array.from({length: 8}, (_, i) => <path key={i} d={`M-200 ${330 + i * 85} ${Array.from({length: 12}, (_, j) => `q100 ${j % 2 ? 50 : -50} 200 0`).join(' ')}`} transform={`translate(${((t * (190 + i * 26)) % 400) - 300},0)`} fill="none" stroke="#bcd3ff" strokeOpacity={0.2 + (i % 3) * 0.14} strokeWidth={9} strokeLinecap="round" />)}><Label x={0} y={270} align="center" text="The answer is" at={0} abs={t + 0.2} size={64} /><div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 230, color: '#fff', textShadow: '0 0 70px #7fb0ff', opacity: ez(0.15, 0.6, t), letterSpacing: 20 * (1 - ez(0.15, 1, t))}}>the air</div></Stage>;
const Leak: React.FC<{t: number; dry?: boolean}> = ({t, dry}) => { const D = dur(dry ? 23 : 20); return <Stage t={t} svg={<><rect x={0} y={960} width={W} height={120} fill="#0b1138" />
  {!dry && Array.from({length: 46}, (_, i) => <path key={i} transform={`translate(${random('wx' + i) * W + Math.sin(t + i) * 12},${250 + random('wy' + i) * 660}) scale(${0.5 + random('ws' + i) * 0.7})`} d="M0 -24 Q20 4 0 18 Q-20 4 0 -24Z" fill="#7cc4ff" opacity={0.6} />)}
  <Person x={960} y={960} s={1.1} t={t} n={dry ? 20 : 20 * (1 - ez(0.3, D * 0.75, t, (x) => x))} glow={dry ? 1.5 : 0} arm={16} />
  {!dry && <path d="M860 270 Q800 560 870 960 M1060 270 Q1120 560 1050 960" stroke="#7cc4ff" strokeWidth={12} strokeOpacity={0.6} fill="none" />}
  {!dry && Array.from({length: 14}, (_, i) => { const p = (t * 0.6 + i / 14) % 1, l = i % 2 ? 1 : -1; return <El key={i} x={960 + l * (90 + p * 420)} y={420 + (i * 37) % 420 + p * 60} r={15} o={Math.sin(p * Math.PI) * (1 - ez(D * 0.7, D * 0.95, t))} />; })}
  {dry && [-1, 1].map((l) => <g key={l} opacity={0.6 + 0.4 * Math.sin(t * 6)}><line x1={960 + l * 250} y1={300} x2={960 + l * 250} y2={940} stroke={C.red} strokeWidth={14} strokeDasharray="40 22" strokeLinecap="round" /></g>)}</>}>
  <T t={t} a={dry ? 'Dry air: no way out' : 'Humid air: charge leaks away'} y={70} /><Label x={1290} y={dry ? 520 : 250} text={dry ? 'It waits on you' : 'You feel nothing'} at={D * 0.55} abs={t} size={54} color={C.amber} /></Stage>; };
const Cubes: React.FC<{t: number}> = ({t}) => <Stage t={t} svg={[[560, 'Cold air, 5°C', 7, '#6fa8ff', 'about 7 g of water'], [1360, 'Warm air, 30°C', 30, '#ff9d5c', 'about 30 g of water']].map(([x, a, n, c, b], j) => <g key={j} transform={`translate(${x},530) scale(${pop(t, 0.1 + j * 0.35)})`}><path d="M-200 -160 L-120 -240 H280 L200 -160Z" fill={c as string} opacity={0.35} /><path d="M200 -160 L280 -240 V160 L200 240Z" fill={c as string} opacity={0.22} /><rect x={-200} y={-160} width={400} height={400} fill={c as string} opacity={0.18} stroke={c as string} strokeWidth={6} />{Array.from({length: n as number}, (_, i) => <path key={i} transform={`translate(${-160 + random('cx' + j + i) * 320},${-110 + random('cy' + j + i) * 310 + Math.sin(t * 2 + i) * 8})`} d="M0 -24 Q22 6 0 20 Q-22 6 0 -24Z" fill="#8fd0ff" />)}<Txt x={0} y={300} s={50}>{a}</Txt><Txt x={0} y={350} s={38} c={C.amber}>{b}</Txt></g>)}><T t={t} a="Cold air holds very little water" y={70} /><Label x={0} y={1034} align="center" text="Most water vapour one cubic metre of air can hold" at={0.5} abs={t} size={24} color="#b8c6ea" /></Stage>;
const Warm: React.FC<{t: number}> = ({t}) => { const p = ez(dur(22) * 0.15, dur(22) * 0.8, t, (x) => x), g = (x: number, l: string, v: string, f: number, c: string) => <g transform={`translate(${x},600)`}><rect x={-50} y={-280} width={100} height={440} rx={50} fill="#0b1138" stroke="#e9eefb" strokeWidth={8} /><rect x={-30} y={130 - 370 * f} width={60} height={370 * f + 40} rx={30} fill={c} /><circle cy={180} r={72} fill={c} stroke="#e9eefb" strokeWidth={8} /><Txt x={230} y={-90} s={46}>{l}</Txt><Txt x={230} y={30} s={110} c={c} f="CD">{v}</Txt></g>; return <Stage t={t} warm svg={<>{g(430, 'Room', `${Math.round(5 + 17 * p)}°C`, 0.2 + 0.6 * p, '#ff7a4b')}{g(1180, 'Humidity', `${Math.round(90 - 59 * p)}%`, 0.9 - 0.6 * p, '#6fc3ff')}</>}><T t={t} a="Warm the same air: it turns dry" y={70} /><Label x={0} y={1034} align="center" text="Example: 5°C air at 90% humidity, heated to 22°C with no water added" at={0.4} abs={t} size={24} color="#ffd9bd" /></Stage>; };
const Carpet: React.FC<{t: number}> = ({t}) => { const D = dur(24), p = ez(0.2, D * 0.82, t, (x) => x); return <Stage t={t} svg={<><rect x={0} y={900} width={W} height={180} fill="#8c2f3c" />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${((i * 140 - t * 240) % 2240 + 2240) % 2240 - 160} 990 l50 -34 l50 34 l-50 34Z`} fill="#e6b13a" opacity={0.75} />)}<Person x={520} y={930} s={1} t={t} walk n={20 * p} glow={p * 1.5} /></>}><T t={t} a="Walk on a carpet in dry air" y={70} /><div style={{position: 'absolute', left: 900, top: 390, width: 860, borderRadius: 40, background: '#0b1138', border: `6px solid ${ELEC}`, padding: '34px 0 44px', textAlign: 'center', boxShadow: `0 0 ${80 * p}px ${ELEC}77`}}><div style={{fontFamily: BODY, fontWeight: 700, fontSize: 44, color: '#b8c6ea'}}>{p > 0.98 ? 'More than' : 'Voltage on you'}</div><div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 176, color: ELEC, fontVariantNumeric: 'tabular-nums', lineHeight: 1.1}}>{(Math.round(p * 100) * 100).toLocaleString('en-US')}</div><div style={{fontFamily: BODY, fontWeight: 700, fontSize: 54, color: '#fff'}}>volts</div></div></Stage>; };
const Tanks: React.FC<{t: number; mode: 'push' | 'tiny' | 'river'}> = ({t, mode}) => { const D = dur(mode === 'push' ? 27 : mode === 'tiny' ? 28 : 29); const fall = mode === 'tiny' ? ez(D * 0.45, D * 0.62, t, (x) => x * x) : 0; return <Stage t={t} svg={<>
  <rect x={0} y={920} width={W} height={160} fill="#0b1138" />
  {mode !== 'river' ? <><path d="M560 300 h180 v620 h-180Z" fill="#5a78e0" /><rect x={520} y={270} width={260} height={36} rx={10} fill="#e9eefb" />
    {mode === 'push' ? <><Arrow x1={960} y1={300} x2={960} y2={880} p={ez(0.2, 1.2, t)} w={20} color={C.amber} /><Txt x={1230} y={600} s={74} c={C.amber} f="CD">Height = push</Txt><Txt x={1230} y={680} s={46}>That is voltage</Txt><path d="M650 200 Q684 246 650 268 Q616 246 650 200Z" fill={ELEC} /></>
      : <><path transform={`translate(860,${230 + fall * 670})`} opacity={fall < 1 ? 1 : 0} d="M0 -50 Q44 14 0 40 Q-44 14 0 -50Z" fill={ELEC} />{fall >= 1 && [-1, 0, 1].map((i) => <circle key={i} cx={860 + i * 60 * (1 + ez(D * 0.62, D * 0.8, t))} cy={890 - 50 * Math.sin(ez(D * 0.62, D * 0.8, t) * Math.PI)} r={9} fill={ELEC} opacity={1 - ez(D * 0.7, D * 0.85, t)} />)}<Txt x={1330} y={520} s={82} c={ELEC} f="CD">One tiny drop</Txt><Txt x={1330} y={650} s={62} c={C.amber} o={ez(D * 0.62, D * 0.72, t)}>Gone in less than a blink</Txt></>}</>
    : <><rect x={260} y={390} width={300} height={400} rx={36} fill="#eef2f8" />{[[-50, 0], [50, 0], [0, -84]].map(([a, b], i) => <circle key={i} cx={410 + a} cy={620 + b} r={i === 2 ? 28 : 21} fill="#1b2140" />)}<rect x={560} y={520} width={1360} height={170} fill="#ff8a3c" opacity={0.25} />{Array.from({length: 26}, (_, i) => <El key={i} x={570 + ((i * 53 + t * 620) % 1360)} y={550 + (i * 47) % 116} r={19} />)}<Person x={1560} y={920} s={0.95} t={t} face="ouch" arm={86} flip /><Txt x={980} y={790} s={56} c={C.red}>It never stops pushing</Txt></>}</>}>
  <T t={t} a={mode === 'push' ? 'Voltage is only the push' : mode === 'tiny' ? 'The amount of charge is tiny' : 'The wall socket keeps going'} y={70} /></Stage>; };
const Never: React.FC<{t: number}> = ({t}) => <Stage t={t} warm svg={<><rect x={1040} y={330} width={420} height={520} rx={46} fill="#eef2f8" />{[[-70, 90], [70, 90], [0, -40]].map(([a, b], i) => <circle key={i} cx={1250 + a} cy={590 + b} r={i === 2 ? 38 : 28} fill="#1b2140" />)}<Hand x={1010 - 60 * Math.abs(Math.sin(t * 3))} y={670} t={t} /><X x={1130} y={620} r={230} p={pop(t, 0.35)} /></>}><T t={t} a="Never test a socket" y={90} /></Stage>;
const Close: React.FC<{t: number}> = ({t}) => { const p = ez(0, dur(31) * 0.95, t, (x) => x); return <Stage t={t} svg={<><Knob x={1450} y={600} s={1.25} /><Hand x={820 + 340 * p} y={590} s={1.25} n={10} t={t} /></>}><T t={t} a="Your finger comes near metal" y={70} /></Stage>; };
const KeySpark: React.FC<{t: number}> = ({t}) => { const D = dur(41), on = t < D * 0.55; return <Stage t={t} svg={<><Knob x={1520} y={600} s={1.2} /><Hand x={950} y={560} s={1.15} n={on ? 10 : 2} t={t} hold={<g transform="translate(-30,40)"><circle cx={-30} cy={0} r={76} fill="none" stroke="#e6b13a" strokeWidth={34} /><rect x={40} y={-18} width={330} height={36} rx={10} fill="#e6b13a" /><path d="M250 18 v46 h34 v-46 M310 18 v60 h34 v-60" fill="#e6b13a" /></g>} /><Arc x1={1346} y1={606} x2={1430} y2={602} t={t} o={on ? 1 : 0} w={11} /></>}><T t={t} a="The spark hits the key" y={70} /><Label x={130} y={835} text="Your finger feels almost nothing" at={D * 0.5} abs={t} size={58} color={C.green} font={HEAD} /></Stage>; };
const Fires: React.FC<{t: number}> = ({t}) => { const p = ez(0.2, dur(36) * 0.7, t, (x) => x), n = Math.round(176 * p); return <Stage t={t} warm svg={Array.from({length: 176}, (_, i) => <Flame key={i} x={806 + (i % 22) * 47} y={400 + Math.floor(i / 22) * 70} s={i < n ? 0.27 : 0} t={t} k={i} />)}><div style={{position: 'absolute', left: 130, top: 330, fontFamily: HEAD, fontWeight: 700, fontSize: 290, color: C.amber, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{n}</div><Label x={140} y={640} text="fires reported" at={0.2} abs={t} size={62} /><Label x={140} y={720} text="USA, 2000 to 2010" at={0.5} abs={t} size={46} color={ELEC} /><Label x={0} y={1034} align="center" text="Source: Petroleum Equipment Institute reports, cited by Pharr" at={0.4} abs={t} size={24} color="#ffd9bd" /></Stage>; };
const Car: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#3f7be0'}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-430 60 Q-440 -40 -330 -60 L-210 -78 Q-130 -210 0 -214 H130 Q220 -206 290 -84 L400 -60 Q450 -40 440 60Z" fill={c} /><path d="M-170 -80 Q-110 -176 -10 -180 V-80Z M20 -180 H122 Q184 -170 236 -80 H20Z" fill="#cfe3ff" /><line x1={5} y1={-180} x2={5} y2={50} stroke="#234f9c" strokeWidth={8} /><rect x={-60} y={-46} width={50} height={14} rx={7} fill="#e9eefb" />{[-270, 270].map((q) => <g key={q}><circle cx={q} cy={66} r={74} fill="#12162c" /><circle cx={q} cy={66} r={34} fill="#b8c3d8" /></g>)}</g>;
const Pump: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x},${y})`}><rect x={-80} y={-330} width={160} height={400} rx={20} fill="#e2453c" /><rect x={-54} y={-296} width={108} height={90} rx={10} fill="#0b1138" /><path d="M80 -200 Q180 -200 170 -90 Q166 -30 230 -44" stroke="#12162c" strokeWidth={18} fill="none" /><path d="M220 -64 l70 14 l-6 26 l-70 -14Z" fill="#d7dde8" /></g>;
const Back: React.FC<{t: number}> = ({t}) => { const D = dur(37), a = [0, D * 0.33, D * 0.7]; const lab = ['About half', 'Sat back in the car', 'Then touched the nozzle']; return <Stage t={t} warm svg={<>
  <g transform={`translate(330,560) scale(${pop(t, a[0])})`}><circle r={190} fill="#0b1138" /><path d="M0 0 V-190 A190 190 0 0 1 0 190Z" fill={C.amber} /><rect x={-140} y={-44} width={280} height={88} rx={44} fill="#0b1138" /><Txt x={0} y={20} s={56} f="CD">87 / 176</Txt></g>
  <g transform={`translate(960,600) scale(${pop(t, a[1])})`}><Car x={0} y={60} s={0.58} /><circle cx={-32} cy={-6} r={26} fill="#d39a6c" /><path d="M-58 -10 Q-56 -46 -30 -44 Q-4 -44 -6 -10Z" fill="#17B8A6" /></g>
  <g transform={`translate(1560,600) scale(${pop(t, a[2])})`}><g transform="translate(50,60) scale(0.95)"><Pump x={-110} y={0} /></g><Hand x={-20} y={-10} s={0} t={t} /><Arc x1={150} y1={30} x2={220} y2={10} t={t} o={1} w={8} /><Flame x={210} y={10} s={0.7} t={t} /></g>
  {[330, 960, 1560].map((x, i) => <Txt key={x} x={x} y={850} s={46} o={ez(a[i], a[i] + 0.3, t)}>{lab[i]}</Txt>)}</>}><T t={t} a="The common mistake" y={70} /></Stage>; };
const TouchMetal: React.FC<{t: number}> = ({t}) => { const D = dur(38), k = D * 0.42; return t < k ? <Stage t={t} warm><div style={{position: 'absolute', left: 1130, top: 70, width: 500, height: 888, borderRadius: 36, overflow: 'hidden', border: '8px solid #fff', boxShadow: '0 40px 100px rgba(0,0,0,0.6)', transform: `rotate(2deg) scale(${0.85 + 0.15 * pop(t, 0)})`}}><OffthreadVideo src={staticFile('st10/clips/fill.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div><Label x={130} y={380} text="If you ever" at={0} abs={t + 0.2} size={92} font={HEAD} /><Label x={130} y={490} text="fill fuel yourself" at={0.1} abs={t + 0.1} size={92} font={HEAD} color={C.amber} /><Label x={130} y={620} text="Video: Isaacvp, CC BY-SA 4.0" at={0.3} abs={t} size={24} color="#ffd9bd" /></Stage> : <Stage t={t} warm svg={<><rect x={0} y={860} width={W} height={220} fill="#2a0d06" /><Car x={960} y={740} s={1.55} /><circle cx={1490} cy={640} r={42} fill="#0b1138" stroke={C.red} strokeWidth={10} /><X x={1490} y={640} r={52} p={pop(t, D * 0.78)} /><circle cx={905} cy={680} r={46 + 10 * Math.sin(t * 6)} fill="none" stroke={C.green} strokeWidth={12} /><Hand x={890} y={690} s={0.5 * pop(t, k + 0.1)} t={t} /></>}><T t={t - k} a="Touch bare metal first" y={70} /><Label x={905} y={330} align="center" text="Here" at={k + 0.2} abs={t} size={64} color={C.green} font={HEAD} /><Label x={1490} y={505} align="center" text="Not near the tank" at={D * 0.76} abs={t} size={44} color="#ffb3a8" /></Stage>; };
const Wear: React.FC<{t: number}> = ({t}) => { const k = dur(43) * 0.6; return t < k ? <Stage t={t} svg={<><g transform={`translate(600,560) scale(${1.3 * pop(t, 0)})`}><path d="M-90 -170 L-210 -100 L-170 -10 L-120 -36 V190 H120 V-36 L170 -10 L210 -100 L90 -170 Q0 -110 -90 -170Z" fill="#f7f3e6" /><path d="M0 -130 V190" stroke="#d8d0b8" strokeWidth={8} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={0} cy={-80 + i * 70} r={9} fill="#b8ab86" />)}</g><Txt x={600} y={880} s={56} c={C.green}>Cotton</Txt><g transform={`translate(1320,560) scale(${1.3 * pop(t, k * 0.45)})`}><path d="M-90 -170 L-210 -100 L-170 -10 L-120 -36 V190 H120 V-36 L170 -10 L210 -100 L90 -170 Q0 -110 -90 -170Z" fill="#8d6bff" /><path d="M-60 -60 L-20 150 M40 -90 L70 120" stroke="#c9b8ff" strokeWidth={12} strokeLinecap="round" /></g><X x={1320} y={560} r={150} p={pop(t, k * 0.6)} /><Txt x={1320} y={880} s={56} c="#ffb3b9">Synthetic</Txt></>}><T t={t} a="Choose cotton" y={90} /></Stage> : <P n="cream" t={t - k} text="Keep skin moist" credit="Photo: Moose Photos, CC0" />; };
const InYou: React.FC<{t: number}> = ({t}) => { const D = dur(45); return <Stage t={t} svg={<><rect x={0} y={960} width={W} height={120} fill="#0b1138" /><Person x={760} y={960} s={1.1} t={t} n={20} glow={1.8} arm={30 + 54 * ez(D * 0.35, D * 0.7, t)} /><Door x={1240} y={530} /><Arc x1={962} y1={510} x2={1206} y2={526} t={t} o={t > D * 0.7 ? 1 : 0} w={9} /></>}><T t={t} a="It was in you" y={34} /></Stage>; };

const LIST: [number, (t: number) => React.ReactNode][] = [
  [0, (t) => <DoorBite t={t} />],
  [1, (t) => <Friends t={t} i={1} title="You both jump" />],
  [2, (t) => <Blanket t={t} />],
  [3, (t) => <NoWire t={t} />],
  [4, (t) => <Source t={t} />],
  [5, (t) => <Source t={t} you />],
  [6, (t) => <Fuel t={t} />],
  [7, (t) => <Watch t={t} />],
  [8, (t) => <Lens t={t} />],
  [9, (t) => <OneAtom t={t} />],
  [10, (t) => <Rub t={t} />],
  [11, (t) => <AbsoluteFill><P n="sweater" t={t} fit="contain" pos="94% 50%" text="Sweater on shirt" credit="Photo: Menswear Market, CC BY 2.0" /><Drift t={t} x={1000} y={760} w={600} /></AbsoluteFill>],
  [12, (t) => <OnCarpet t={t} />],
  [13, (t) => <AbsoluteFill><P n="seat" t={t} z={1.55} pos="48% 36%" text="Clothes on a car seat" credit="Photo: Natalka Ukraine, CC BY 4.0" /><Drift t={t} x={850} y={760} w={600} /></AbsoluteFill>],
  [14, (t) => <Collect t={t} />],
  [15, (t) => <P n="balloon" t={t} text="Now the strange part" sub="Rubbing works all year" credit="Photo: MikeRun, CC BY-SA 4.0" />],
  [16, (t) => <AbsoluteFill><P n="summer" t={t} text="In summer too" credit="Photo: vikas bishnoi, CC BY 3.0" /><AbsoluteFill style={{background: 'radial-gradient(900px 700px at 74% 24%, rgba(255,196,60,0.75), rgba(255,130,20,0.28) 60%, transparent)'}} /><svg width={W} height={H} style={{position: 'absolute'}}><g transform="translate(1420,290)">{Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-140} x2={0} y2={-190} stroke="#fff3c4" strokeWidth={14} strokeLinecap="round" transform={`rotate(${i * 30 + t * 14})`} />)}<circle r={110} fill="#fff3c4" /></g></svg></AbsoluteFill>],
  [17, (t) => <P n="fog" t={t} text="Why only in winter?" credit="Photo: Rohit Agarwal, CC BY-SA 4.0" />],
  [18, (t) => <AirScene t={t} />],
  [19, (t) => <P n="drops" t={t} text="Humid air leaves water behind" sub="A very thin layer, on everything" credit="Photo: Tarasna0922, CC BY-SA 4.0" />],
  [20, (t) => <Leak t={t} />],
  [21, (t) => <Cubes t={t} />],
  [22, (t) => <Warm t={t} />],
  [23, (t) => <Leak t={t} dry />],
  [24, (t) => <Carpet t={t} />],
  [25, (t) => <P n="socket" t={t} text="230 volts" sub="The socket in your wall" credit="Photo: Sumita Roy Dutta, CC BY-SA 4.0" />],
  [26, (t) => <Stage t={t} svg={<><rect x={0} y={960} width={W} height={120} fill="#0b1138" /><Person x={1400} y={960} s={1.1} t={t} n={20} glow={1.5} face="ouch" arm={16} /></>}><Label x={150} y={400} text="So why are you" at={0} abs={t + 0.25} size={96} font={HEAD} /><Label x={150} y={520} text="still alive?" at={0.1} abs={t + 0.1} size={140} font={HEAD} color={C.amber} /></Stage>],
  [27, (t) => <Tanks t={t} mode="push" />],
  [28, (t) => <Tanks t={t} mode="tiny" />],
  [29, (t) => <Tanks t={t} mode="river" />],
  [30, (t) => <Never t={t} />],
  [31, (t) => <Close t={t} />],
  [32, (t) => <P n="spark1" t={t} text="The air glows" credit="Photo: Moses Nachman Newman, CC BY 4.0" />],
  [33, (t) => <Sting t={t} />],
  [34, (t) => <V n="storm" from={0} t={t} text="Lightning: the same thing" sub="On the scale of a cloud" credit="Video: WolfgangFaber, CC BY-SA 4.0" />],
  [35, (t) => <P n="pump2" t={t} text="Now, the petrol pump" credit="Photo: Slyronit, CC BY-SA 4.0" />],
  [36, (t) => <Fires t={t} />],
  [37, (t) => <Back t={t} />],
  [38, (t) => <TouchMetal t={t} />],
  [39, (t) => <Big t={t} top="Now" big="The trick" size={230} />],
  [40, (t) => <P n="key" t={t} fit="contain" pos="82% 50%" text="Touch it with a key first" credit="Photo: Shixart1985, CC BY 2.0" />],
  [41, (t) => <KeySpark t={t} />],
  [42, (t) => <P n="carout" t={t} text="Hold the metal frame" sub="While you stand up" credit="Photo: Shane T. McCoy, public domain" />],
  [43, (t) => <Wear t={t} />],
  [44, (t) => <P n="door2" t={t} text="Never in the door" credit="Photo: Dietmar Rabich, CC BY-SA 4.0" />],
  [45, (t) => <InYou t={t} />],
  [46, (t) => <Friends t={t} i={46} title="Save it. Share it." sub="With the friend who always shocks you" />],
  [47, (t) => <Big t={t} top="Follow" big="Science Today" size={190} />],
];
const starts = LIST.map(([i], k) => (k === 0 ? 0 : SENT[i][1]));
const Scene: React.FC<{k: number}> = ({k}) => {
  const f = useCurrentFrame();
  const e = k === 0 ? 1 : ez(0, 0.3, f / FPS);
  return <AbsoluteFill style={{opacity: e, transform: `scale(${1.08 - 0.08 * e})`, filter: e < 1 ? `blur(${(1 - e) * 14}px)` : undefined}}>{LIST[k][1](f / FPS)}</AbsoluteFill>;
};
export const St10: React.FC = () => {
  const f = useCurrentFrame();
  const abs = f / FPS;
  return (
    <AbsoluteFill style={{background: '#050A18'}}>
      <Fonts />
      <Audio src={staticFile('st10/voice.mp3')} />
      <Audio src={staticFile('st10/music.mp3')} loop volume={0.2} />
      {starts.slice(1).map((at, i) => <Sequence key={'w' + i} from={Math.max(0, Math.round(at * FPS) - 6)} durationInFrames={20}><Audio src={staticFile('st10/whoosh.mp3')} volume={0.14} /></Sequence>)}
      {LIST.map((_, k) => {
        const from = Math.round(starts[k] * FPS), to = k + 1 < LIST.length ? Math.round(starts[k + 1] * FPS) : ST10_FRAMES;
        return <Sequence key={k} from={from} durationInFrames={Math.max(1, to - from)}><Scene k={k} /></Sequence>;
      })}
      <AbsoluteFill style={{opacity: 0.45}}><Vignette /></AbsoluteFill>
      <Logo />
      <Captions abs={abs} />
      <SubPill abs={abs} at={SENT[13][1]} kind="subscribe" dur={4} y={850} />
      <SubPill abs={abs} at={SENT[30][1]} kind="share" dur={4} y={850} />
      <SubPill abs={abs} at={SENT[46][1]} kind="save" dur={3} y={850} />
      <SubPill abs={abs} at={SENT[47][1]} kind="subscribe" dur={4} y={850} />
      <QrAd abs={abs} at={SENT[19][1]} dur={5} />
      <QrAd abs={abs} at={SENT[34][1]} dur={4.6} />
    </AbsoluteFill>
  );
};
