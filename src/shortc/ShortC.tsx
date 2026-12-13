import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Sequence, Audio, Img, staticFile, useCurrentFrame, Easing, delayRender, continueRender} from 'remotion';
import {K, FPS, ez, FontLoader2} from '../statins/kit';

export const T3 = 55.41;
export const SCDUR = Math.round(T3 * FPS);
const HI = "'ND','SG',sans-serif";
const SG = "'SG','Helvetica',sans-serif";

const Fonts: React.FC = () => {
  const [h] = useState(() => delayRender('shortc-fonts'));
  useEffect(() => {
    Promise.all([
      new FontFace('ND', `url(${staticFile('shortc/nd800.woff2')})`, {weight: '800'}).load(),
      new FontFace('ND', `url(${staticFile('shortc/nd600.woff2')})`, {weight: '600'}).load(),
    ]).then((fs) => { fs.forEach((f) => (document.fonts as any).add(f)); continueRender(h); }).catch(() => continueRender(h));
  }, [h]);
  return null;
};

type Sc = {a: number; b: number; h1: string; h2: string; viz: string};
const SC: Sc[] = [
  {a: 0, b: 4.6, h1: 'सावधान!', h2: 'ठंड और बुज़ुर्गों का दिल', viz: 'cold'},
  {a: 4.6, b: 9.1, h1: 'खतरा दोगुना', h2: 'हार्ट अटैक · स्ट्रोक', viz: 'double'},
  {a: 9.1, b: 13.9, h1: 'नसें सिकुड़ती हैं', h2: 'ठंड में खून की नसें', viz: 'vessel'},
  {a: 13.9, b: 18.6, h1: 'दबाव बढ़ता है', h2: 'दिल को ज़्यादा ज़ोर', viz: 'bp'},
  {a: 18.6, b: 23.6, h1: 'खून गाढ़ा', h2: 'थक्का बनने का खतरा', viz: 'clot'},
  {a: 23.6, b: 35.2, h1: '60+ साल · 4+ दिन ठंड', h2: 'अचानक गिरता तापमान', viz: 'study'},
  {a: 35.2, b: 41.7, h1: 'गर्म कपड़े पहनें', h2: 'सीने में दर्द = एंजाइना', viz: 'warm'},
  {a: 41.7, b: 44.2, h1: 'ठंडी हवा में कसरत नहीं', h2: 'घर के अंदर हल्का चलें', viz: 'noex'},
  {a: 44.2, b: 48.9, h1: 'दर्द · साँस फूलना · पसीना', h2: 'तुरंत अस्पताल', viz: 'sos'},
  {a: 48.9, b: T3, h1: 'माता-पिता को भेजें', h2: 'सब्सक्राइब · सेव · शेयर', viz: 'end'},
];

const IMG = (n: string) => staticFile(`shortc/${n}.png`);
const HEART = 'M0 -34 C -62 -96 -156 -22 0 108 C 156 -22 62 -96 0 -34 Z';
const Defs: React.FC = () => <svg width={0} height={0} style={{position: 'absolute'}}><defs>
  <linearGradient id="gHeart" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#ff8fa3" /><stop offset="1" stopColor="#e11d48" /></linearGradient>
  <linearGradient id="gTeal" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#5eead4" /><stop offset="1" stopColor="#0f9e8e" /></linearGradient>
  <linearGradient id="gBlue" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#a5d8ff" /><stop offset="1" stopColor="#3b82f6" /></linearGradient>
  <linearGradient id="gAmber" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#ffd08a" /><stop offset="1" stopColor="#f08a1c" /></linearGradient>
  <linearGradient id="gVes" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(251,113,133,.55)" /><stop offset="1" stopColor="rgba(190,30,60,.35)" /></linearGradient>
  <radialGradient id="gCell" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffb3bf" /><stop offset="1" stopColor="#e11d48" /></radialGradient>
  <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#000" floodOpacity=".45" /></filter>
  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
</defs></svg>;
const Snow: React.FC<{f: number}> = ({f}) => <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
  {Array.from({length: 46}, (_, i) => { const sp = 30 + (i * 37) % 60; const x = ((i * 193) % 1080) + Math.sin(f * 0.9 + i) * 24; const y = ((f * sp + i * 311) % 2000) - 40; return <circle key={i} cx={x} cy={y} r={2 + (i % 4)} fill="#fff" opacity={0.18 + (i % 5) * 0.06} />; })}</svg>;

const Glass: React.FC<{children: React.ReactNode; top: number; h: number}> = ({children, top, h}) => <div style={{position: 'absolute', left: 50, right: 50, top, height: h, borderRadius: 48, background: 'linear-gradient(160deg, rgba(255,255,255,.10), rgba(255,255,255,.03))', border: '1.5px solid rgba(255,255,255,.18)', boxShadow: '0 20px 80px rgba(0,0,0,.35)', backdropFilter: 'blur(6px)'}}>{children}</div>;

const HeartI: React.FC<{x: number; y: number; s: number; c?: string; beat?: number}> = ({x, y, s, c = K.coral, beat = 1}) => <g transform={`translate(${x} ${y}) scale(${s * beat})`} filter="url(#shadow)"><circle r={150} fill="rgba(251,113,133,.16)" /><path d={HEART} fill={c === K.coral ? "url(#gHeart)" : c} stroke="#fff" strokeWidth={5} strokeLinejoin="round" /><path d="M-70 -30 C-50 -62 -20 -66 -6 -52" stroke="rgba(255,255,255,.55)" strokeWidth={9} fill="none" strokeLinecap="round" /></g>;

const Person: React.FC<{x: number; y: number; s?: number; shiver?: number}> = ({x, y, s = 1, shiver = 0}) => <g transform={`translate(${x + shiver} ${y}) scale(${s})`}>
  <path d="M-70 200 C-70 80 -40 40 0 40 C40 40 70 80 70 200 Z" fill="#334e7a" stroke="#fff" strokeWidth={4} />
  <circle cx={0} cy={-8} r={46} fill="#f2c9a0" stroke="#fff" strokeWidth={4} />
  <path d="M-46 -20 C-40 -62 40 -62 46 -20 C30 -40 -30 -40 -46 -20Z" fill="#cfd8e6" />
  <path d="M-62 36 C-30 70 30 70 62 36 L58 62 C26 92 -26 92 -58 62 Z" fill={K.coral} stroke="#fff" strokeWidth={3} />
  <circle cx={-16} cy={-6} r={4} fill="#223" /><circle cx={16} cy={-6} r={4} fill="#223" />
  <path d="M-14 18 C-4 12 4 12 14 18" stroke="#8a4b2d" strokeWidth={4} fill="none" strokeLinecap="round" />
</g>;

const Cell: React.FC<{x: number; y: number; r?: number; c?: string}> = ({x, y, r = 18, c = K.coral}) => <g><circle cx={x} cy={y} r={r} fill={c === K.coral ? "url(#gCell)" : c} stroke="#fff" strokeWidth={3} /><circle cx={x} cy={y} r={r * 0.4} fill="rgba(0,0,0,.18)" /></g>;

const Vessel: React.FC<{f: number; narrow: number; clump?: number; w0?: number}> = ({f, narrow, clump = 0, w0 = 130}) => {
  const w = w0 - (w0 - 46) * narrow; const cy = 450;
  return <g>
    <path d={`M110 ${cy - w} Q540 ${cy - w * 0.2} 970 ${cy - w} L970 ${cy + w} Q540 ${cy + w * 0.2} 110 ${cy + w} Z`} fill="url(#gVes)" stroke={K.coral} strokeWidth={7} filter="url(#shadow)" />
    {Array.from({length: 9}, (_, i) => { const base = (f * (150 - 70 * clump) + i * 120) % 820; const x = 120 + base; const stuck = clump > 0.6 && i % 2 === 0; const xx = stuck ? 520 + (i % 5) * 26 : x; const yy = cy + (stuck ? ((i * 17) % 40) - 20 : Math.sin(i * 2.1 + f * 2) * w * 0.35); return <Cell key={i} x={xx} y={yy} r={stuck ? 24 : 20} c={stuck ? '#b4233a' : K.coral} />; })}
  </g>;
};

const Gauge: React.FC<{v: number}> = ({v}) => { const ang = -120 + 240 * v; const rad = (ang - 90) * Math.PI / 180;
  return <g transform="translate(540 430)"><path d="M-220 120 A260 260 0 1 1 220 120" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth={40} strokeLinecap="round" /><path d="M-220 120 A260 260 0 1 1 220 120" fill="none" stroke={v > 0.55 ? K.coral : K.teal} strokeWidth={40} strokeLinecap="round" strokeDasharray={`${v * 1130} 2000`} />
    <line x1={0} y1={0} x2={Math.cos(rad) * 190} y2={Math.sin(rad) * 190} stroke="#fff" strokeWidth={12} strokeLinecap="round" /><circle r={22} fill="#fff" />
    <text y={190} textAnchor="middle" fill="#fff" fontSize={120} fontFamily={SG} fontWeight={800}>{Math.round(120 + 45 * v)}</text><text y={250} textAnchor="middle" fill={K.dim} fontSize={44} fontFamily={SG} fontWeight={600}>BP</text></g>; };

const VZ: React.CSSProperties = {position: 'absolute', left: 0, top: 590, transformOrigin: '540px 450px', transform: 'scale(1.12)'};
const Viz: React.FC<{s: Sc; f: number}> = ({s, f}) => {
  const VZd: React.CSSProperties = {...VZ, transform: `scale(${1.1 + 0.025 * Math.min(f / 4, 1)}) translateY(${Math.sin(f * 1.6) * 6}px)`};
  const beat = 1 + 0.07 * Math.max(0, Math.sin(f * 7));
  if (s.viz === 'cold') { const th = ez(0.3, 3.6, f, Easing.inOut(Easing.cubic)); const col = th > 0.5 ? K.sky : K.amber;
    return <svg width={1080} height={900} style={VZd}>
      <Person x={500} y={150} s={2.1} shiver={Math.sin(f * 40) * 3 * th} /><HeartI x={500} y={250} s={0.55} beat={beat} />
      <rect x={860} y={120} width={52} height={520} rx={26} fill="rgba(255,255,255,.18)" /><rect x={866} y={120 + 520 * th * 0.8} width={40} height={520 - 520 * th * 0.8} rx={20} fill={col} /><circle cx={886} cy={680} r={62} fill={col} stroke="#fff" strokeWidth={4} />
      <text x={886} y={800} textAnchor="middle" fill={col} fontSize={86} fontFamily={SG} fontWeight={800}>{Math.round(26 - 22 * th)}°C</text></svg>; }
  if (s.viz === 'double') { const a = ez(0.2, 1.2, f, Easing.out(Easing.back(1.7))); const b = ez(2, 3, f, Easing.out(Easing.back(2))); const hb = 1 + 0.05 * Math.max(0, Math.sin(f * 7));
    return <svg width={1080} height={900} style={VZd}>
      <g transform={`translate(270 270) scale(${1.25 * a * hb})`} filter="url(#shadow)"><image href={IMG('heart')} x={-130} y={-141} width={260} height={282} /></g>
      <g transform={`translate(800 215) scale(${1.1 * a})`} filter="url(#shadow)"><image href={IMG('brain')} x={-210} y={-140} width={420} height={280} /></g>
      <text x={270} y={640} textAnchor="middle" fill="#fff" fontSize={44} fontFamily={HI} fontWeight={800} opacity={a}>हार्ट अटैक</text><text x={800} y={400} textAnchor="middle" fill="#fff" fontSize={44} fontFamily={HI} fontWeight={800} opacity={a}>स्ट्रोक</text>
      <text x={800} y={700} textAnchor="middle" fill={K.coral} fontSize={300} fontFamily={SG} fontWeight={800} opacity={b} transform={`translate(0 ${(1 - b) * 40})`} filter="url(#glow)">2x</text></svg>; }
  if (s.viz === 'vessel') { const n = ez(0.8, 4, f, Easing.inOut(Easing.cubic));
    return <svg width={1080} height={900} style={VZd}><Vessel f={f} narrow={n} />{Array.from({length: 5}, (_, i) => <text key={i} x={140 + i * 190} y={150 + (i % 2) * 40} fontSize={62} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f * 3 + i)}>❄</text>)}
      <text x={540} y={800} textAnchor="middle" fill={K.amber} fontSize={60} fontFamily={HI} fontWeight={800}>रास्ता तंग, खून तेज़ दबाव से</text></svg>; }
  if (s.viz === 'bp') { const v = ez(0.3, 3.6, f, Easing.inOut(Easing.cubic));
    return <svg width={1080} height={900} style={VZd}><Gauge v={v} /><g transform={`translate(540 790) scale(${0.62 * (1 + 0.1 * Math.max(0, Math.sin(f * (7 + 6 * v))))})`} filter="url(#shadow)"><image href={IMG('heart')} x={-130} y={-141} width={260} height={282} /></g></svg>; }
  if (s.viz === 'clot') { const c = ez(0.5, 3.6, f, Easing.inOut(Easing.cubic)); const z = 1 + 0.18 * c;
    return <svg width={1080} height={900} style={VZd}>
      <g transform={`translate(540 360) scale(${0.62 * z})`} filter="url(#shadow)"><image href={IMG('clot')} x={-390} y={-430} width={780} height={864} /></g>
      <circle cx={430} cy={470} r={90 + 12 * Math.sin(f * 6)} fill="none" stroke={K.coral} strokeWidth={10} opacity={c} filter="url(#glow)" />
      <text x={540} y={800} textAnchor="middle" fill={K.coral} fontSize={74} fontFamily={HI} fontWeight={800} opacity={c} filter="url(#glow)">खून चिपचिपा → थक्का</text></svg>; }
  if (s.viz === 'study') { const d = Math.min(4, Math.floor(f * 0.55)); const g = ez(5, 9, f, Easing.inOut(Easing.cubic));
    return <svg width={1080} height={900} style={VZd}>
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${130 + i * 210} 90)`} opacity={i < d ? 1 : 0.25}><rect width={170} height={170} rx={28} fill={i < d ? K.blue : 'rgba(255,255,255,.14)'} stroke="#fff" strokeWidth={3} /><text x={85} y={118} textAnchor="middle" fontSize={96} fill="#fff">❄</text></g>)}
      <text x={540} y={350} textAnchor="middle" fill="#fff" fontSize={70} fontFamily={HI} fontWeight={800}>लगातार 4+ दिन ठंड</text>
      <path d="M90 520 C300 520 420 540 560 560 L600 560 L640 760 L980 780" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth={8} />
      <path d="M90 520 C300 520 420 540 560 560 L600 560 L640 760 L980 780" fill="none" stroke={K.sky} strokeWidth={12} strokeLinecap="round" strokeDasharray={1200} strokeDashoffset={1200 * (1 - g)} />
      <text x={330} y={700} textAnchor="middle" fill={K.coral} fontSize={56} fontFamily={HI} fontWeight={800} opacity={g}>अचानक गिरावट!</text></svg>; }
  if (s.viz === 'warm') { const a = ez(0.3, 1.2, f, Easing.out(Easing.back(1.6))); const b = ez(2.8, 3.6, f);
    return <svg width={1080} height={900} style={VZd}>
      <g transform={`translate(300 360) scale(${1.9 * a})`} filter="url(#shadow)"><path d="M-70 -92 C-70 -150 70 -150 70 -92 L72 -60 L-72 -60Z" fill="url(#gTeal)" stroke="#fff" strokeWidth={5} /><path d="M-80 -90 L-30 -112 H30 L80 -90 L132 10 L94 36 L74 0 V150 H-74 V0 L-94 36 L-132 10 Z" fill="url(#gTeal)" stroke="#fff" strokeWidth={5} strokeLinejoin="round" /><path d="M0 -112 V150" stroke="#fff" strokeWidth={6} /><rect x={-58} y={70} width={42} height={36} rx={8} fill="rgba(0,0,0,.18)" /><rect x={16} y={70} width={42} height={36} rx={8} fill="rgba(0,0,0,.18)" /><path d="M-30 -112 C-20 -60 20 -60 30 -112" fill="rgba(0,0,0,.2)" /></g>
      <g opacity={b}><g transform={`translate(780 330) scale(${0.95 * beat})`} filter="url(#shadow)"><image href={IMG('heart')} x={-130} y={-141} width={260} height={282} /></g><g transform="translate(700 250)"><path d="M0 0 L30 30 M30 0 L0 30" stroke={K.amber} strokeWidth={12} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f * 9)} /></g></g>
      <text x={780} y={650} textAnchor="middle" fill={K.amber} fontSize={64} fontFamily={HI} fontWeight={800} opacity={b}>एंजाइना</text></svg>; }
  if (s.viz === 'noex') { const a = ez(0.1, 0.8, f, Easing.out(Easing.back(1.6)));
    return <svg width={1080} height={900} style={VZd} opacity={a}>
      <g transform="translate(280 300)"><circle cx={0} cy={-90} r={36} fill="#f2c9a0" stroke="#fff" strokeWidth={4} /><path d="M0 -50 V70 M0 0 L-50 40 M0 0 L50 30 M0 70 L-40 160 M0 70 L50 150" stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" /><circle cx={0} cy={0} r={200} fill="none" stroke={K.coral} strokeWidth={16} /><path d="M-141 -141 L141 141" stroke={K.coral} strokeWidth={16} /></g>
      <g transform="translate(790 300)"><path d="M-130 20 L0 -110 L130 20 V170 H-130 Z" fill={K.teal} stroke="#fff" strokeWidth={5} strokeLinejoin="round" /><rect x={-30} y={70} width={60} height={100} fill={K.navy} /><path d="M-50 -20 L-34 -4" stroke="#fff" strokeWidth={0} /></g>
      <text x={790} y={560} textAnchor="middle" fill={K.teal} fontSize={64} fontFamily={HI} fontWeight={800}>घर के अंदर</text></svg>; }
  if (s.viz === 'sos') { const i1 = ez(0.2, 0.8, f, Easing.out(Easing.back(2))); const i2 = ez(1.0, 1.6, f, Easing.out(Easing.back(2))); const i3 = ez(1.8, 2.4, f, Easing.out(Easing.back(2))); const h = ez(2.8, 3.6, f, Easing.out(Easing.back(2)));
    return <svg width={1080} height={900} style={VZd}>
      <g transform="translate(200 150)" opacity={i1}><HeartI x={0} y={40} s={0.7 * i1} beat={beat} /><text x={0} y={190} textAnchor="middle" fill="#fff" fontSize={50} fontFamily={HI} fontWeight={800}>सीने में दर्द</text></g>
      <g transform="translate(540 150)" opacity={i2}><g transform={`scale(${i2})`}><path d="M-12 -70 V-10" stroke="#fff" strokeWidth={10} /><path d="M-18 -10 C-90 -50 -110 40 -90 80 C-70 100 -30 90 -18 60 Z" fill={K.sky} stroke="#fff" strokeWidth={5} /><path d="M18 -10 C90 -50 110 40 90 80 C70 100 30 90 18 60 Z" fill={K.sky} stroke="#fff" strokeWidth={5} /></g><text x={0} y={190} textAnchor="middle" fill="#fff" fontSize={50} fontFamily={HI} fontWeight={800}>साँस फूलना</text></g>
      <g transform="translate(880 150)" opacity={i3}><path d="M0 -40 C-50 30 -50 90 0 90 C50 90 50 30 0 -40Z" fill={K.blue} stroke="#fff" strokeWidth={5} transform={`scale(${i3})`} /><text x={0} y={190} textAnchor="middle" fill="#fff" fontSize={50} fontFamily={HI} fontWeight={800}>पसीना</text></g>
      <g transform={`translate(540 600) scale(${h})`} opacity={h}><rect x={-230} y={-120} width={460} height={240} rx={40} fill={K.coral} stroke="#fff" strokeWidth={5} /><path d="M-60 -70 H-20 V-30 H20 V-70 H60 V-30 H100 V10 H60 V50 H20 V10 H-20 V50 H-60 V10 H-100 V-30 H-60 Z" fill="#fff" transform="scale(0.8) translate(-130 -10)" /><text x={90} y={20} textAnchor="middle" fill="#0a1424" fontSize={52} fontFamily={HI} fontWeight={800}>अस्पताल</text></g></svg>; }
  const p = ez(0.2, 0.9, f, Easing.out(Easing.back(1.8))); const q = ez(1.8, 2.5, f, Easing.out(Easing.back(1.8)));
  return <svg width={1080} height={900} style={VZd}>
    <g transform={`translate(290 230) scale(${p})`}><circle r={130} fill={K.teal} stroke="#fff" strokeWidth={5} /><path d="M-40 10 L50 -50 V70 Z M-40 10 L50 -50" fill="#0a1424" /><path d="M-50 -10 L40 -60 M-50 -10 L40 40" stroke="#0a1424" strokeWidth={14} strokeLinecap="round" /></g>
    <g transform={`translate(790 230) scale(${p})`}><rect x={-80} y={-130} width={160} height={250} rx={24} fill={K.amber} stroke="#fff" strokeWidth={5} /><path d="M-40 -130 V-20 L0 -50 L40 -20 V-130" fill="#0a1424" opacity={0.7} /></g>
    <g opacity={q} transform={`translate(0 ${(1 - q) * 40})`}><rect x={150} y={470} width={780} height={150} rx={75} fill="#e11d2e" stroke="#fff" strokeWidth={5} /><text x={540} y={568} textAnchor="middle" fill="#fff" fontSize={66} fontFamily={HI} fontWeight={800}>▶ सब्सक्राइब</text></g>
    <g opacity={q} transform={`translate(0 ${(1 - q) * 40})`}><text x={290} y={430} textAnchor="middle" fill="#fff" fontSize={54} fontFamily={HI} fontWeight={800}>शेयर</text><text x={790} y={430} textAnchor="middle" fill="#fff" fontSize={54} fontFamily={HI} fontWeight={800}>सेव</text></g></svg>;
};

const Scene: React.FC<{s: Sc; i: number}> = ({s, i}) => {
  const f = useCurrentFrame() / FPS;
  const w1 = ez(0.05, 0.55, f, Easing.out(Easing.back(1.8))); const w2 = ez(0.3, 0.8, f, Easing.out(Easing.back(1.8)));
  const small = s.h1.length > 16;
  return <AbsoluteFill>
    <Snow f={f + i * 3} />
    <div style={{position: 'absolute', left: 50, right: 50, top: 215, textAlign: 'center', fontFamily: HI, fontWeight: 800, lineHeight: 1.15}}>
      <div style={{fontSize: small ? 88 : 116, color: '#fff', opacity: w1, transform: `translateY(${(1 - w1) * 50}px)`, textShadow: '0 4px 30px rgba(0,0,0,.6)'}}>{s.h1}</div>
      <div style={{fontSize: 64, color: K.amber, opacity: w2, transform: `translateY(${(1 - w2) * 50}px)`, marginTop: 14, fontWeight: 600}}>{s.h2}</div></div>
    <Glass top={480} h={980}><span /></Glass>
    <Viz s={s} f={f} />
    {i === 4 && f > 2.2 && f < 5 && <Cta f={f - 2.2} kind="sub" />}
    {i === 6 && f > 2.5 && f < 5.5 && <Cta f={f - 2.5} kind="share" />}
  </AbsoluteFill>;
};

const Cta: React.FC<{f: number; kind: 'sub' | 'share'}> = ({f, kind}) => { const q = ez(0, 0.5, f, Easing.out(Easing.back(2))) * (1 - ez(2.4, 2.8, f)); const press = ez(1.1, 1.3, f) * (1 - ez(1.5, 1.7, f));
  return <div style={{position: 'absolute', left: '50%', marginLeft: -260, width: 520, top: 1580, opacity: q, transform: `translateY(${(1 - q) * 100}px) scale(${1 - 0.06 * press})`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, padding: '20px 30px', borderRadius: 70, background: kind === 'sub' ? '#e11d2e' : K.teal, fontFamily: HI, fontWeight: 800, fontSize: 52, color: kind === 'sub' ? '#fff' : '#0a1424', boxShadow: '0 12px 50px rgba(0,0,0,.55)', border: '3px solid rgba(255,255,255,.7)'}}>{kind === 'sub' ? '▶ सब्सक्राइब' : '↗ शेयर करें'}{press > 0.5 && <span>✓</span>}</div>; };

export const ShortC: React.FC<{audio?: boolean}> = ({audio = true}) => {
  const f = useCurrentFrame() / FPS;
  return <AbsoluteFill style={{background: `radial-gradient(1200px 1200px at 50% 30%, #12335f 0%, #0a1a33 45%, #050d1b 100%)`}}>
    <FontLoader2 /><Fonts /><Defs />
    {SC.map((s, i) => <Sequence key={i} from={Math.round(s.a * FPS)} durationInFrames={Math.round((s.b - s.a) * FPS)}><Scene s={s} i={i} /></Sequence>)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>
      <Img src={staticFile('shortc/emblem.png')} style={{height: 118}} />
      <div style={{fontFamily: SG, fontWeight: 700, fontSize: 46, letterSpacing: 10, color: K.teal}}>LUMINA <span style={{color: K.dim, fontWeight: 500}}>MEDICAL</span></div></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1520, textAlign: 'center', fontFamily: HI, fontWeight: 600, fontSize: 40, color: K.ice, opacity: 0.85}}>स्रोत: BHF · चित्र: Servier Medical Art (CC BY)</div>
    <div style={{position: 'absolute', left: 60, right: 60, top: 1690, height: 8, borderRadius: 4, background: 'rgba(255,255,255,.2)'}}><div style={{width: `${(f / T3) * 100}%`, height: 8, borderRadius: 4, background: K.teal}} /></div>
    {audio && <Audio src={staticFile('shortc/voice.mp3')} />}
  </AbsoluteFill>;
};
