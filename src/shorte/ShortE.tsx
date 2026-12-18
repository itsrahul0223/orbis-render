import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame, Img, staticFile} from 'remotion';
import {K, FPS, ez, rng, SANS, SERIF, FontLoader2} from '../statins/kit';
import {ShortD, Pill, Orb, Heart3D, SCN, TD} from '../shortd/ShortD';

export const SEDUR = Math.round(TD * FPS);
const W = 1080, H = 1920;
const win = (t: number, a: number, b: number, fi = 0.35, fo = 0.01) => ez(a, a + fi, t) * (1 - ez(b - fo, b, t));

const HeartAt: React.FC<{x: number; y: number; sz: number; t: number; pulse: number; warm?: boolean; op?: number}> = ({x, y, sz, t, pulse, warm, op = 1}) => { const k = sz / 520; return <div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0, transformOrigin: '0 0', transform: `translate(${x - 540 * k}px, ${y - 780 * k}px) scale(${k})`}}><Heart3D t={t} pulse={pulse} warm={warm} op={op} /></div>; };
// ---------- characters / props ----------
export const Elder: React.FC<{x: number; y: number; t: number; pose: 'walk' | 'stand' | 'run'; sc?: number; coat?: string; glow?: string}> = ({x, y, t, pose, sc = 1, coat = '#5b7fb8', glow}) => {
  const sp = pose === 'run' ? 11 : pose === 'walk' ? 6 : 0; const amp = pose === 'run' ? 42 : pose === 'walk' ? 24 : 0;
  const sw = Math.sin(t * sp) * amp; const bob = pose === 'stand' ? Math.sin(t * 2) * 2 : Math.abs(Math.sin(t * sp)) * -(pose === 'run' ? 14 : 7);
  const lean = pose === 'run' ? 10 : 0;
  const cid = 'cg' + coat.replace('#', ''); const blink = (t % 3.2) > 3.08 ? 0.1 : 1; const breathe = 1 + Math.sin(t * 2.2) * 0.012; const tilt = Math.sin(t * 1.3) * 2.5;
  return <g transform={`translate(${x} ${y + bob}) scale(${sc}) rotate(${lean})`}>
    <defs><linearGradient id={cid} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.08" /><stop offset="0.4" stopColor={coat} /><stop offset="1" stopColor="#000" stopOpacity="0.4" /></linearGradient><radialGradient id="skinG" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#f7d2b8" /><stop offset="1" stopColor="#d9a07e" /></radialGradient></defs>
    <ellipse cx={0} cy={250 - bob} rx={90} ry={14} fill="rgba(0,0,0,.35)" />
    {glow && <circle cx={0} cy={60} r={170} fill={glow} opacity={0.25} />}
    <g transform={`rotate(${sw} -14 130)`}><rect x={-30} y={128} width={30} height={118} rx={14} fill="#2b3550" /><rect x={-38} y={236} width={50} height={18} rx={9} fill="#141a2b" /></g>
    <g transform={`rotate(${-sw} 14 130)`}><rect x={2} y={128} width={30} height={118} rx={14} fill="#38446a" /><rect x={-6} y={236} width={50} height={18} rx={9} fill="#141a2b" /></g>
    <g transform={`rotate(${-sw * 0.9} 0 -4)`}><rect x={-16} y={-8} width={26} height={104} rx={13} fill={coat} opacity={0.75} /><circle cx={-3} cy={98} r={13} fill="#e8b999" /></g>
    <g transform={`scale(1 ${breathe})`}><rect x={-52} y={-30} width={104} height={170} rx={38} fill={coat} /><rect x={-52} y={-30} width={104} height={170} rx={38} fill={`url(#${cid})`} /><path d="M-52 60 Q0 90 52 60" stroke="rgba(0,0,0,.18)" strokeWidth={4} fill="none" /><path d="M-48 -4 Q-52 60 -40 130" stroke="rgba(255,255,255,.25)" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
    <rect x={-52} y={-30} width={104} height={64} rx={30} fill="rgba(255,255,255,.14)" />
    <rect x={-6} y={-24} width={12} height={160} fill="rgba(0,0,0,.18)" />
    <g transform={`rotate(${sw * 0.9} 0 -4)`}><rect x={-10} y={-8} width={26} height={104} rx={13} fill={coat} /><circle cx={3} cy={98} r={15} fill="#e0603a" /></g>
    <rect x={-44} y={-52} width={88} height={30} rx={15} fill="#e0603a" /><rect x={14} y={-40} width={22} height={74} rx={11} fill="#e0603a" transform={`rotate(${Math.sin(t * 3) * 4} 25 -40)`} />
    <g transform={`rotate(${tilt} 0 -50)`}><circle cx={0} cy={-84} r={40} fill="url(#skinG)" />
    <ellipse cx={14} cy={-88} rx={4.5} ry={4.5 * blink} fill="#2a2a2a" /><circle cx={24} cy={-72} r={9} fill="#ff8c7a" opacity={0.45} /><path d="M6 -100 Q15 -106 24 -100" stroke="#5b4636" strokeWidth={4} fill="none" strokeLinecap="round" /><circle cx={2} cy={-150} r={14} fill="#e0603a" /><path d="M6 -66 Q16 -60 26 -66" stroke="#9a5b45" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M-42 -96 Q-40 -150 4 -148 Q46 -148 44 -100 L40 -104 Q0 -120 -38 -102 Z" fill="#3a2f55" />
    <rect x={-40} y={-112} width={80} height={14} rx={7} fill="#cfd8ea" opacity={0.5} /></g>
  </g>;
};
export const City: React.FC<{t: number; speed: number}> = ({t, speed}) => {
  const layer = (k: number, base: number, hMin: number, col: string, win2: boolean) => {
    const r = rng(k * 31 + 5); const items: React.ReactNode[] = []; let x = -((t * speed * (k + 1) * 0.35) % 1400);
    while (x < W + 200) { const w = 110 + r() * 150, h = hMin + r() * 260; items.push(<g key={x}><rect x={x} y={base - h} width={w} height={h + 300} fill={col} />{win2 && Array.from({length: 14}, (_, i) => r() > 0.55 ? <rect key={i} x={x + 16 + (i % 4) * 30} y={base - h + 24 + Math.floor(i / 4) * 44} width={14} height={22} rx={3} fill="#ffcf7a" opacity={0.85} /> : null)}</g>); x += w + 14 + r() * 30; }
    return items;
  };
  return <svg width={W} height={H} style={{position: 'absolute'}}>
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1b3d" /><stop offset="0.6" stopColor="#2a4f86" /><stop offset="1" stopColor="#6c93c4" /></linearGradient><linearGradient id="gnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dcebfa" /><stop offset="1" stopColor="#8fb0d3" /></linearGradient></defs>
    <rect width={W} height={1300} fill="url(#sky)" />
    <circle cx={820} cy={320} r={90} fill="#eaf4ff" opacity={0.9} /><circle cx={820} cy={320} r={150} fill="#eaf4ff" opacity={0.12} />
    {layer(0, 1010, 200, '#16315c', false)}{layer(1, 1060, 220, '#1d3f73', true)}{layer(2, 1100, 160, '#264e8c', true)}
    <rect y={1090} width={W} height={900} fill="url(#gnd)" />
    {[0, 1, 2].map((k) => { const x = ((k * 420 - t * speed * 2.2) % 1500 + 1500) % 1500 - 200; return <g key={k}><rect x={x} y={760} width={10} height={340} fill="#0e1a33" /><circle cx={x + 5} cy={758} r={22} fill="#ffe3a3" /><path d={`M${x + 5} 780 L${x - 90} 1090 L${x + 100} 1090 Z`} fill="#ffe3a3" opacity={0.16} /></g>; })}
    <rect y={1090} width={W} height={10} fill="#ffffff" opacity={0.7} />
    {[0, 1].map((k) => { const x = ((k * 700 - t * speed * 3.2) % 1500 + 1500) % 1500 - 250; return <g key={'tr' + k} stroke="#0a1428" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.85}><path d={`M${x} 1100 L${x} 860 M${x} 930 L${x - 60} 870 M${x} 900 L${x + 55} 840 M${x} 980 L${x + 50} 930`} /></g>; })}
    <path d="M0 1180 Q300 1130 560 1170 T1080 1150 L1080 1300 L0 1300 Z" fill="#f4f9ff" opacity={0.9} />
  </svg>;
};
const Snow: React.FC<{t: number; n?: number; op?: number}> = ({t, n = 70, op = 0.9}) => <svg width={W} height={H} style={{position: 'absolute', opacity: op}}>{Array.from({length: n}, (_, k) => { const r = rng(k * 17 + 2); const sp = 90 + r() * 200; const y = ((r() * H + t * sp) % (H + 40)) - 20; const x = r() * W + Math.sin(t * 1.4 + k) * 36; return <circle key={k} cx={x} cy={y} r={2 + r() * 5} fill="#fff" opacity={0.4 + r() * 0.6} />; })}</svg>;
const Breath: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => <g>{Array.from({length: 4}, (_, k) => { const u = ((t * 0.9 + k / 4) % 1); return <circle key={k} cx={x - u * 90} cy={y - u * 40} r={10 + u * 38} fill="#fff" opacity={(1 - u) * 0.55} />; })}</g>;

// ---------- scenes ----------
const SceneCold: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <City t={t} speed={40} /><Snow t={t} />
  <svg width={W} height={H} style={{position: 'absolute'}}><Elder x={470} y={800} t={t} pose="walk" sc={1.55} /><Breath x={640} y={700} t={t} /></svg>
  <div style={{position: 'absolute', left: 60, top: 170, width: 90, height: 330, borderRadius: 45, background: 'rgba(10,26,51,.7)', border: '3px solid #7DD3FC'}}><div style={{position: 'absolute', left: 22, right: 22, bottom: 20, height: 40 + 150 * (1 - ez(0.4, 4.4, t)), borderRadius: 22, background: '#7DD3FC'}} /></div>
</AbsoluteFill>;

const Brain: React.FC<{x: number; y: number; s: number; glow: number}> = ({x, y, s, glow}) => <g transform={`translate(${x} ${y}) scale(${s})`} style={{filter: `drop-shadow(0 0 ${30 * glow}px rgba(167,139,250,.9))`}}>
  <defs><radialGradient id="brG" cx="35%" cy="28%" r="80%"><stop offset="0" stopColor="#e9d5ff" /><stop offset="0.5" stopColor="#a78bfa" /><stop offset="1" stopColor="#4c2a9a" /></radialGradient></defs>
  <path d="M-120 20 C-150 -40 -100 -110 -40 -100 C-20 -140 50 -140 70 -100 C130 -110 160 -40 120 20 C140 80 70 120 20 100 C-30 125 -110 90 -120 20 Z" fill="url(#brG)" />
  <g stroke="#3b1f7a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7}><path d="M-60 -40 C-30 -60 -10 -20 -40 0" /><path d="M10 -70 C40 -90 70 -50 40 -30" /><path d="M60 10 C90 -10 110 20 80 40" /><path d="M-70 40 C-40 20 -20 60 -50 70" /><path d="M0 20 C20 0 40 30 20 50" /></g>
</g>;
const SceneRisk: React.FC<{t: number; l: number; pulse: number}> = ({t, l, pulse}) => {
  const num = Math.min(2, 1 + ez(0.3, 2.2, l, Easing.out(Easing.cubic)));
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 38%, #1c2a52 0%, #0a1226 70%)'}}>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {[0, 1].map((i) => <rect key={i} x={70 + i * 480} y={300} width={460} height={520} rx={46} fill="rgba(255,255,255,.05)" stroke={i ? '#a78bfa' : '#ff4d6d'} strokeWidth={3} opacity={ez(0.2 + i * 0.3, 0.8 + i * 0.3, l)} />)}
      <Brain x={770} y={520} s={1.25} glow={0.5 + 0.5 * pulse} />
      <text x={300} y={760} textAnchor="middle" fontFamily="SG" fontWeight={700} fontSize={36} letterSpacing={6} fill="#ff9aa8">HEART ATTACK</text>
      <text x={770} y={760} textAnchor="middle" fontFamily="SG" fontWeight={700} fontSize={36} letterSpacing={6} fill="#c4b5fd">STROKE</text>
      <text x={CXs} y={1010} textAnchor="middle" fontFamily="IS" fontStyle="italic" fontSize={250} fill="#ffb347" style={{filter: 'drop-shadow(0 0 40px rgba(255,179,71,.7))'}}>{num.toFixed(1).replace('.0', '')}×</text>
      <path d={`M${CXs - 120} 1060 L${CXs} 1100 L${CXs + 120} 1060`} stroke="#ffb347" strokeWidth={0} fill="none" />
    </svg>
    <HeartAt x={300} y={520} sz={330} t={l} pulse={pulse} />
  </AbsoluteFill>;
};
const CXs = 540;

const SceneBP: React.FC<{t: number; l: number; pulse: number}> = ({t, l, pulse}) => {
  const lvl = 0.3 + 0.65 * ez(0.4, 4, l, Easing.out(Easing.cubic));
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #2a1230 0%, #090611 75%)'}}>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <defs><linearGradient id="skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c3b66" /><stop offset="1" stopColor="#141c38" /></linearGradient></defs>
      <path d="M540 230 C610 230 640 290 630 350 C700 380 800 400 860 470 L880 900 L200 900 L220 470 C280 400 380 380 450 350 C440 290 470 230 540 230 Z" fill="url(#skin)" stroke="#5b7fb8" strokeWidth={4} opacity={0.95} />
      {[[-1, 0], [1, 0]].map(([s]) => <path key={s} d={`M540 560 C${540 + s * 100} 520 ${540 + s * 200} 480 ${540 + s * 270} 450 M540 520 C${540 + s * 20} 440 ${540 + s * 40} 350 ${540 + s * 30} 300`} stroke="#ff4d6d" strokeWidth={10 + 6 * lvl * pulse} fill="none" strokeLinecap="round" opacity={0.85} style={{filter: 'drop-shadow(0 0 12px #ff4d6d)'}} />)}
      {Array.from({length: 4}, (_, k) => { const u = ((l * 1.2 + k / 4) % 1); return <circle key={k} cx={540} cy={600} r={90 + u * 380} fill="none" stroke="#ff4d6d" strokeWidth={5 * (1 - u) + 1} opacity={(1 - u) * 0.6} />; })}
    </svg>
    <HeartAt x={540} y={560} sz={300} t={l} pulse={pulse} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <rect x={90} y={300} width={70} height={460} rx={35} fill="rgba(255,255,255,.08)" stroke="#8fa8c4" strokeWidth={3} />
      <rect x={100} y={310 + 440 * (1 - lvl)} width={50} height={440 * lvl} rx={25} fill={lvl > 0.7 ? '#ff4d6d' : '#ffb347'} style={{filter: 'drop-shadow(0 0 18px #ff4d6d)'}} />
      <text x={125} y={810} textAnchor="middle" fontFamily="SG" fontWeight={700} fontSize={34} letterSpacing={4} fill="#ff9aa8">BP</text>
    </svg>
  </AbsoluteFill>;
};

const SceneStudy: React.FC<{t: number; l: number}> = ({l}) => {
  const days = 5; const gx = 120, gy = 330, gw = 840, gh = 560;
  const temp = [0.2, 0.28, 0.4, 0.62, 0.9]; const risk = [0.15, 0.22, 0.45, 0.7, 0.95];
  const tp = ez(0.6, 6, l, Easing.inOut(Easing.cubic));
  return <AbsoluteFill style={{background: 'linear-gradient(180deg,#0a1b3a,#050d1f)'}}>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {Array.from({length: 5}, (_, i) => <line key={i} x1={gx} x2={gx + gw} y1={gy + (i / 4) * gh} y2={gy + (i / 4) * gh} stroke="#2b4573" strokeWidth={2} />)}
      {risk.map((v, i) => { const h = gh * v * ez(1.2 + i * 0.5, 2.6 + i * 0.5, l, Easing.out(Easing.back(1.4))); return <rect key={i} x={gx + 40 + i * 160} y={gy + gh - h} width={90} height={h} rx={14} fill="url(#plaque)" opacity={0.95} style={{filter: 'drop-shadow(0 0 14px rgba(255,100,100,.6))'}} />; })}
      <defs><linearGradient id="plaque" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7a90" /><stop offset="1" stopColor="#b3203a" /></linearGradient></defs>
      <polyline points={temp.map((v, i) => `${gx + 85 + i * 160},${gy + v * gh * 0.9 * 1}`).join(' ')} fill="none" stroke="#7DD3FC" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1200} strokeDashoffset={1200 * (1 - tp)} style={{filter: 'drop-shadow(0 0 16px #7DD3FC)'}} />
      {temp.map((v, i) => tp > (i + 0.5) / 5 && <circle key={i} cx={gx + 85 + i * 160} cy={gy + v * gh * 0.9} r={14} fill="#eaf6ff" />)}
      {ez(5.2, 5.9, l) > 0 && <g opacity={ez(5.2, 5.9, l) * (0.7 + 0.3 * Math.sin(l * 6))}><rect x={gx + 40 + 2 * 160 - 15} y={gy - 10} width={160 * 3 - 10} height={gh + 30} rx={22} fill="rgba(255,77,109,.12)" stroke="#ff4d6d" strokeWidth={4} strokeDasharray="14 10" /><text x={gx + 40 + 3.5 * 160 - 25} y={gy + gh + 105} textAnchor="middle" fontFamily="SG" fontWeight={700} fontSize={40} letterSpacing={6} fill="#ff7a90">SUDDEN DROP</text></g>}
      {ez(8.4, 9, l) > 0 && <g opacity={ez(8.4, 9, l)}><path d={`M${gx + 40} ${gy - 62} H${gx + 40 + 4 * 160 + 90}`} stroke="#7DD3FC" strokeWidth={6} /><text x={gx + 600} y={gy - 82} textAnchor="middle" fontFamily="SG" fontWeight={700} fontSize={36} letterSpacing={5} fill="#7DD3FC">4+ COLD DAYS</text></g>}
      {['1', '2', '3', '4', '5'].map((d, i) => <text key={d} x={gx + 85 + i * 160} y={gy + gh + 50} textAnchor="middle" fontFamily="SG" fontWeight={700} fontSize={34} fill="#8fa8c4">DAY {d}</text>)}
      <text x={gx} y={gy - 30} fontFamily="SG" fontWeight={700} fontSize={34} letterSpacing={5} fill="#7DD3FC">TEMPERATURE ↓</text>
      <text x={gx + gw} y={gy - 30} textAnchor="end" fontFamily="SG" fontWeight={700} fontSize={34} letterSpacing={5} fill="#ff7a90">RISK ↑</text>
    </svg>
    <div style={{position: 'absolute', left: 120, top: 190, padding: '12px 30px', borderRadius: 50, background: 'linear-gradient(180deg,#a5d8ff,#3b82f6)', fontFamily: SANS, fontWeight: 700, fontSize: 38, letterSpacing: 5, color: '#06203f', opacity: ez(0.3, 0.9, l), boxShadow: '0 0 30px rgba(96,165,250,.7)'}}>AGE 60+</div>
  </AbsoluteFill>;
};

const SceneWarm: React.FC<{t: number; l: number; pulse: number}> = ({t, l, pulse}) => <AbsoluteFill style={{background: 'linear-gradient(180deg,#3a1d12,#140a08)'}}>
  <svg width={W} height={H} style={{position: 'absolute'}}>
    <defs><radialGradient id="fire" cx="50%" cy="60%" r="60%"><stop offset="0" stopColor="#ffb347" stopOpacity=".9" /><stop offset="1" stopColor="#ff6a3c" stopOpacity="0" /></radialGradient></defs>
    <circle cx={540} cy={760} r={520} fill="url(#fire)" opacity={0.55 + 0.1 * Math.sin(t * 9)} />
    <rect y={1010} width={W} height={300} fill="#2a140c" /><rect x={90} y={380} width={300} height={380} rx={20} fill="#1a0d08" stroke="#6b3a22" strokeWidth={6} /><path d="M240 700 C200 640 250 600 240 540 C300 590 300 650 280 700 Z" fill="#ffb347" opacity={0.95} transform={`scale(${1 + 0.05 * Math.sin(t * 10)})`} />
    <Elder x={650} y={780} t={t} pose="stand" sc={1.5} coat="#c0603a" glow="#ffb347" />
    {Array.from({length: 3}, (_, k) => { const u = ((t * 0.8 + k / 3) % 1); return <circle key={k} cx={700 + Math.sin(u * 6 + k) * 10} cy={860 - u * 120} r={8 + u * 14} fill="#fff" opacity={(1 - u) * 0.4} />; })}<rect x={690} y={860} width={44} height={38} rx={8} fill="#f4e6d8" /><rect x={730} y={870} width={14} height={20} rx={7} fill="none" stroke="#f4e6d8" strokeWidth={5} />
  </svg>
  <HeartAt x={650} y={760} sz={170} t={l} pulse={pulse} warm />
  <svg width={W} height={H} style={{position: 'absolute'}}><circle cx={650} cy={760} r={110 + 60 * ((l * 1.3) % 1)} fill="none" stroke="#ff4d6d" strokeWidth={5} opacity={(1 - ((l * 1.3) % 1)) * ez(3, 3.6, l)} /><text x={650} y={600} textAnchor="middle" fontFamily="SG" fontWeight={700} fontSize={40} letterSpacing={6} fill="#ff7a90" opacity={ez(3, 3.6, l)}>CHEST PAIN</text></svg>
</AbsoluteFill>;

const SceneNoRun: React.FC<{t: number; l: number}> = ({t, l}) => <AbsoluteFill>
  <City t={t} speed={110} /><Snow t={t} n={110} />
  <svg width={W} height={H} style={{position: 'absolute'}}><Elder x={470} y={800} t={t} pose="run" sc={1.5} /><Breath x={640} y={700} t={t * 2} />{Array.from({length: 8}, (_, k) => { const r2 = rng(k + 40); const y = 560 + r2() * 480; const u = ((t * 1.6 + r2()) % 1); return <line key={k} x1={80 + u * 300} y1={y} x2={200 + u * 300} y2={y} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.35 * (1 - u)} />; })}
    <g transform={`translate(540 700) scale(${0.6 + 0.4 * ez(0.3, 0.9, l, Easing.out(Easing.back(2)))})`}><circle r={250} fill="rgba(4,7,15,.25)" stroke="#ff4d6d" strokeWidth={26} style={{filter: 'drop-shadow(0 0 22px #ff4d6d)'}} /><line x1={-176} y1={176} x2={176} y2={-176} stroke="#ff4d6d" strokeWidth={26} strokeLinecap="round" /></g></svg>
</AbsoluteFill>;

const SceneSOS: React.FC<{t: number; l: number}> = ({t, l}) => {
  const car = -600 + ez(0, 4.5, l, Easing.inOut(Easing.cubic)) * 1750;
  const flash = Math.sin(t * 16) > 0;
  const items = [['CHEST PAIN', '#ff4d6d', 'M0 -26 C-34 -62 -90 -26 0 44 C90 -26 34 -62 0 -26 Z'], ['BREATHLESS', '#7DD3FC', 'M-30 -40 C-60 -10 -50 40 -10 44 L-10 -30 Z M30 -40 C60 -10 50 40 10 44 L10 -30 Z'], ['SWEATING', '#ffb347', 'M0 -50 C30 -10 36 20 0 44 C-36 20 -30 -10 0 -50 Z']];
  return <AbsoluteFill style={{background: 'linear-gradient(180deg,#0b1020,#1a0b17)'}}>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <rect y={1010} width={W} height={300} fill="#161b2b" />{Array.from({length: 8}, (_, k) => <rect key={k} x={((k * 180 - t * 600) % 1440 + 1440) % 1440 - 180} y={1146} width={90} height={12} rx={6} fill="#ffb347" opacity={0.75} />)}
      <g transform={`translate(${car} 880)`}>
        <g><circle cx={60} cy={235} r={48} fill="#0a0e1a" /><circle cx={60} cy={235} r={22} fill="#8fa8c4" /><line x1={60} y1={235} x2={60 + 22 * Math.cos(t * 20)} y2={235 + 22 * Math.sin(t * 20)} stroke="#0a0e1a" strokeWidth={5} /></g><g><circle cx={330} cy={235} r={48} fill="#0a0e1a" /><circle cx={330} cy={235} r={22} fill="#8fa8c4" /><line x1={330} y1={235} x2={330 + 22 * Math.cos(t * 20)} y2={235 + 22 * Math.sin(t * 20)} stroke="#0a0e1a" strokeWidth={5} /></g>
        <rect x={0} y={80} width={420} height={150} rx={24} fill="#f4f7fb" /><rect x={290} y={40} width={150} height={190} rx={26} fill="#e8eef7" /><rect x={320} y={70} width={90} height={60} rx={10} fill="#8fc2f3" />
        <rect x={0} y={150} width={420} height={26} fill="#e11d48" /><rect x={190} y={92} width={34} height={90} fill="#e11d48" /><rect x={162} y={120} width={90} height={34} fill="#e11d48" />
        <rect x={150} y={52} width={110} height={26} rx={10} fill={flash ? '#ff3b5c' : '#3b82f6'} style={{filter: 'drop-shadow(0 0 30px currentColor)'}} />
        <ellipse cx={210} cy={50} rx={flash ? 260 : 120} ry={flash ? 90 : 40} fill={flash ? '#ff3b5c' : '#3b82f6'} opacity={0.18} />
      </g>
      <g transform="translate(60 330)"><rect width={230} height={420} rx={40} fill="#0b1226" stroke="#8fa8c4" strokeWidth={5} /><rect x={16} y={36} width={198} height={348} rx={22} fill="#101c3d" /><text x={115} y={160} textAnchor="middle" fontFamily="SG" fontWeight={700} fontSize={64} fill="#ff4d6d">112</text><circle cx={115} cy={270} r={50} fill="#16a34a" /><path d="M95 262 L110 285 L142 252" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
      {items.map(([lb, c, d], i) => { const p = ez(0.8 + i * 0.7, 1.4 + i * 0.7, l, Easing.out(Easing.back(2))); return <g key={lb as string} transform={`translate(${500 + i * 190} 430) scale(${p})`} opacity={p}><circle cx={0} cy={0} r={78} fill="rgba(255,255,255,.07)" stroke={c as string} strokeWidth={5} /><g transform="scale(1.2)"><path d={d as string} fill={c as string} /></g><text x={0} y={140} textAnchor="middle" fontFamily="SG" fontWeight={700} fontSize={23} letterSpacing={1} fill={c as string}>{lb as string}</text></g>; })}
    </svg>
  </AbsoluteFill>;
};

export const ShortE: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  const pulse = Math.pow(0.5 + 0.5 * Math.sin(t * 7.54), 3);
  const S = SCN; const fade = (a: number, b: number) => ez(a, a + 0.3, t) * (b - t > 0 ? 1 : 0);
  const sc = (i: number, node: React.ReactNode) => { if (!(t >= S[i].a && t < S[i].b)) return null; const u = (t - S[i].a) / (S[i].b - S[i].a); return <AbsoluteFill key={i} style={{opacity: ez(S[i].a, S[i].a + 0.3, t), transform: `translate(${(0.5 - u) * 40}px, 150px) scale(${1.08 + 0.07 * u})`, transformOrigin: '50% 30%'}}>{node}</AbsoluteFill>; };
  const last = S[S.length - 1];
  return <AbsoluteFill style={{background: '#04070f'}}>
    <FontLoader2 />
    {sc(0, <SceneCold t={t} />)}
    {sc(1, <SceneRisk t={t} l={t - S[1].a} pulse={pulse} />)}
    {t >= S[2].a && t < S[2].b && <AbsoluteFill style={{opacity: ez(S[2].a, S[2].a + 0.3, t), transform: 'translateY(150px) scale(1.1)', transformOrigin: '50% 30%'}}><ShortD bare /></AbsoluteFill>}
    {sc(3, <SceneBP t={t} l={t - S[3].a} pulse={pulse} />)}
    {t >= S[4].a && t < S[4].b && <AbsoluteFill style={{opacity: ez(S[4].a, S[4].a + 0.3, t), transform: 'translateY(150px) scale(1.1)', transformOrigin: '50% 30%'}}><ShortD bare /></AbsoluteFill>}
    {sc(5, <SceneStudy t={t} l={t - S[5].a} />)}
    {sc(6, <SceneWarm t={t} l={t - S[6].a} pulse={pulse} />)}
    {sc(7, <SceneNoRun t={t} l={t - S[7].a} />)}
    {sc(8, <SceneSOS t={t} l={t - S[8].a} />)}
    {t >= last.a && <AbsoluteFill style={{opacity: ez(last.a, last.a + 0.4, t), background: 'radial-gradient(ellipse at 50% 35%, #1b2447 0%, #060913 75%)'}}>
      <div style={{position: 'absolute', left: 540 - 70, top: 260, transform: `scale(${0.8 + 0.2 * ez(last.a, last.a + 0.8, t)})`}}><Img src={staticFile('shortc/emblem.png')} style={{width: 140, height: 140, objectFit: 'contain', filter: 'drop-shadow(0 0 30px rgba(255,200,120,.7))'}} /></div>
      <div style={{position: 'absolute', left: 120, right: 120, top: 460, height: 440, borderRadius: 40, background: 'rgba(10,26,51,.85)', border: '2px solid rgba(255,179,71,.5)', display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 30px'}}>
        {(['sub', 'save', 'share'] as const).map((k, i) => <Orb key={k} k={k} label={k === 'sub' ? 'SUBSCRIBE' : k === 'save' ? 'SAVE' : 'SHARE'} q={ez(last.a + 0.5 + i * 0.3, last.a + 1.2 + i * 0.3, t, Easing.out(Easing.back(2)))} t={t} pulse={pulse} />)}
      </div>
    </AbsoluteFill>}
    {/* finishing */}
    <svg width={W} height={H} style={{position: 'absolute', mixBlendMode: 'overlay', opacity: 0.14}}><filter id="gr2"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 6} /><feColorMatrix type="saturate" values="0" /></filter><rect width={W} height={H} filter="url(#gr2)" /></svg>
    {S.slice(1).map((c, i) => { const u = (t - c.a + 0.1) / 0.4; if (u < 0 || u > 1) return null; return <AbsoluteFill key={'fl' + i} style={{opacity: Math.sin(u * Math.PI) * 0.5, background: 'radial-gradient(circle at 50% 45%, rgba(255,230,200,.9) 0%, rgba(255,120,140,.3) 28%, transparent 62%)', transform: `scale(${1 + u * 0.6})`, mixBlendMode: 'screen'}} />; })}
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 260, background: 'linear-gradient(180deg, rgba(4,7,15,.8), transparent)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 1200, bottom: 0, background: 'linear-gradient(180deg, transparent, rgba(4,7,15,.9) 30%)'}} />
    <div style={{position: 'absolute', left: 60, top: 64, display: 'flex', alignItems: 'center', gap: 18}}><Img src={staticFile('shortc/emblem.png')} style={{width: 64, height: 64, objectFit: 'contain'}} /><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: K.ice}}>LUMINA <span style={{color: K.dim, fontWeight: 500}}>MEDICAL</span></div></div>
    {S.slice(0, -1).map((c, i) => { const p = ez(c.a, c.a + 0.5, t, Easing.out(Easing.exp)); const q = 1 - ez(c.b - 0.35, c.b - 0.05, t); const o = p * q; return <div key={i} style={{position: 'absolute', left: 80, right: 80, top: 1330, opacity: o, transform: `translateY(${(1 - p) * 36}px)`}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 7, color: '#ffb347'}}>{c.k}</div><div style={{marginTop: 14, width: 120 * p, height: 3, background: '#ffb347'}} />
      <div style={{marginTop: 22, fontFamily: SERIF, fontStyle: 'italic', fontSize: c.h.length > 22 ? 94 : 104, lineHeight: 1.02, color: K.ice, textShadow: '0 6px 40px rgba(0,0,0,.9), 0 2px 6px rgba(0,0,0,.9)', WebkitTextStroke: '1.2px rgba(234,246,255,.9)', letterSpacing: -1}}>{c.h.split(' ').map((w, wi) => { const wp = ez(c.a + 0.15 + wi * 0.09, c.a + 0.55 + wi * 0.09, t, Easing.out(Easing.cubic)); return <span key={wi} style={{display: 'inline-block', marginRight: '0.22em', opacity: wp, transform: `translateY(${(1 - wp) * 28}px)`, filter: `blur(${(1 - wp) * 8}px)`}}>{w}</span>; })}</div></div>; })}
    {(() => { const p = ez(20.8, 21.5, t, Easing.out(Easing.back(2))) * (1 - ez(22.9, 23.4, t)); const q = ez(37.7, 38.4, t, Easing.out(Easing.back(2))) * (1 - ez(41.0, 41.6, t)); return <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1620, textAlign: 'center', opacity: p > 0 ? 1 : 0}}><Pill k="sub" label="SUBSCRIBE" p={p} t={t} pulse={pulse} /></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1620, textAlign: 'center', opacity: q > 0 ? 1 : 0}}><Pill k="share" label="SHARE" p={q} t={t} pulse={pulse} /></div></>; })()}
    <div style={{position: 'absolute', left: 80, right: 80, top: 1060, opacity: ez(49.5, 50.2, t), textAlign: 'center'}}><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 7, color: '#ffb347'}}>SHARE WITH PARENTS</div><div style={{marginTop: 18, fontFamily: SERIF, fontStyle: 'italic', fontSize: 112, lineHeight: 1.02, color: K.ice}}>Subscribe · Save · Share</div></div>
    <div style={{position: 'absolute', left: 80, right: 80, top: 1500, opacity: ez(49.8, 50.5, t), textAlign: 'center', fontFamily: SANS, fontSize: 30, color: 'rgba(200,220,240,.95)', textShadow: '0 2px 8px #000'}}>Source: British Heart Foundation · Illustrations: Servier Medical Art (CC BY 4.0) · Educational only</div>
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 6, width: `${(t / TD) * 100}%`, background: '#ffb347'}} />
  </AbsoluteFill>;
};
