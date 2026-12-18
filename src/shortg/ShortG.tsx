import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame, Img, staticFile} from 'remotion';
import {K, FPS, ez, rng, SANS, SERIF, FontLoader2} from '../statins/kit';
import {Pill, Orb} from '../shortd/ShortD';
import {Elder} from '../shorte/ShortE';

export const TG = 46; export const SGDUR = Math.round(TG * FPS);
const W = 1080, H = 1920;
const SC = [
  {a: 0, b: 2.2, k: 'SUDDEN TOE PAIN?', h: 'At 3 AM'},
  {a: 2.2, b: 4.84, k: 'COULD BE', h: 'Gout'},
  {a: 4.84, b: 8.95, k: 'WHAT HAPPENS INSIDE', h: 'Uric acid crystals settle in the joint'},
  {a: 8.95, b: 11.55, k: 'THE RESULT', h: 'Swelling and burning pain'},
  {a: 11.55, b: 15.4, k: 'JUST A HIGH REPORT?', h: 'High number is not a medicine order'},
  {a: 15.4, b: 18.85, k: 'FIRST ATTACK', h: 'Doctors often wait'},
  {a: 18.85, b: 21.15, k: 'MEDICINE IS ADVISED IF', h: '2 or more attacks a year'},
  {a: 21.15, b: 23.45, k: 'OR', h: 'Lumps at the joints'},
  {a: 23.45, b: 25.75, k: 'OR', h: 'Joint damage'},
  {a: 25.75, b: 28.5, k: 'THE GOAL', h: 'Uric acid below 6'},
  {a: 28.5, b: 32.5, k: 'THE DOSE', h: 'Start low, doctor raises slowly'},
  {a: 32.5, b: 34.6, k: 'AVOID', h: 'Beer and sweet drinks'},
  {a: 34.6, b: 35.55, k: 'AVOID', h: 'Extra mutton'},
  {a: 35.55, b: 36.9, k: 'DO THIS', h: 'Lose weight'},
  {a: 36.9, b: 40.3, k: 'DURING PAIN', h: 'Do not change medicine yourself'},
  {a: 40.3, b: TG, k: '', h: ''},
];
const Bokeh: React.FC = () => { const f = useCurrentFrame(); const r = rng(8); return <svg width={W} height={H} style={{position: 'absolute', pointerEvents: 'none'}}>{Array.from({length: 9}, (_, i) => { const x0 = r() * W, sp = 0.6 + r() * 1.4, rad = 60 + r() * 130; const x = ((x0 - f * sp * 2) % (W + 300) + W + 300) % (W + 300) - 150; const y = 200 + r() * 1500 + Math.sin(f / 50 + i) * 30; return <circle key={i} cx={x} cy={y} r={rad} fill="#ffffff" opacity={0.035 + 0.03 * r()} style={{filter: 'blur(14px)'}} />; })}</svg>; };
const Amb: React.FC = () => { const f = useCurrentFrame(); const r = rng(3); return <svg width={W} height={H} style={{position: 'absolute'}}>{Array.from({length: 46}, (_, i) => { const x = r() * W, y0 = r() * H, sp = 0.4 + r() * 1.2, z = 2 + r() * 5; const y = ((y0 - f * sp * 1.6) % H + H) % H; return <circle key={i} cx={x + Math.sin(f / 40 + i) * 14} cy={y} r={z} fill="#cfe2ff" opacity={0.12 + 0.2 * r()} />; })}</svg>; };
const Sweep: React.FC = () => { const f = useCurrentFrame(); const x = ((f * 9) % 2600) - 700; return <AbsoluteFill style={{background: `linear-gradient(105deg, transparent ${x / 26 - 8}%, rgba(255,255,255,.07) ${x / 26}%, transparent ${x / 26 + 8}%)`}} />; };
const Shell: React.FC<{c1: string; c2: string; children: React.ReactNode}> = ({c1, c2, children}) => <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${c1}, ${c2} 80%)`}}><Amb /><AbsoluteFill style={{transform: `translate(${Math.sin(useCurrentFrame() / 70) * 14}px, 60px) scale(${0.9 + (useCurrentFrame() % 150) * 0.00035})`, transformOrigin: '50% 0'}}>{children}</AbsoluteFill><Bokeh /><Sweep /></AbsoluteFill>;

const Foot: React.FC<{t: number}> = ({t}) => {
  const p = 0.6 + 0.4 * Math.sin(t * 7);
  return <Shell c1="#3a1020" c2="#0a0510"><svg width={W} height={H} style={{position: 'absolute'}}>
    <defs><radialGradient id="skinF" cx="45%" cy="35%" r="75%"><stop offset="0" stopColor="#f6cdb0" /><stop offset="1" stopColor="#c98a68" /></radialGradient><radialGradient id="hot"><stop offset="0" stopColor="#ff3b5c" stopOpacity=".95" /><stop offset="1" stopColor="#ff3b5c" stopOpacity="0" /></radialGradient></defs>
    <g transform={`translate(540 760) rotate(${Math.sin(t * 9) * 1.5})`}>
      <path d="M-170 -300 C-190 -120 -230 80 -200 250 C-170 380 160 380 190 250 C220 100 190 -60 150 -240 C120 -340 -140 -380 -170 -300 Z" fill="url(#skinF)" />
      {[[-120, -330, 52], [-40, -370, 46], [40, -360, 40], [110, -320, 36], [160, -250, 32]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 1.2} fill="url(#skinF)" stroke="rgba(0,0,0,.15)" strokeWidth={3} />)}
      <circle cx={-110} cy={-300} r={140 + 40 * p} fill="url(#hot)" opacity={0.9} />
      <ellipse cx={-110} cy={-300} rx={64} ry={70} fill="#e0344e" opacity={0.75} />
    </g>
    {[0, 1, 2].map((k) => { const u = ((t * 0.9 + k / 3) % 1); return <circle key={k} cx={430} cy={460} r={80 + u * 320} fill="none" stroke="#ff4d6d" strokeWidth={8 * (1 - u)} opacity={1 - u} />; })}
    <g transform="translate(790 330)"><rect x={-130} y={-60} width={260} height={120} rx={60} fill="#1a0a14" stroke="#ff4d6d" strokeWidth={5} /><text textAnchor="middle" y={22} fontFamily={SANS} fontWeight={700} fontSize={64} fill="#ff7a90">PAIN</text></g>
  </svg></Shell>;
};

const Crystals: React.FC<{t: number; l: number}> = ({l}) => {
  const r = rng(9); const n = 38; const g = ez(0.4, 5.5, l);
  return <Shell c1="#1b2547" c2="#050913"><svg width={W} height={H} style={{position: 'absolute'}}>
    <defs><linearGradient id="bone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2e6d0" /><stop offset="1" stopColor="#b8a384" /></linearGradient><linearGradient id="cry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#7dd3fc" /></linearGradient></defs>
    <path d="M300 160 Q540 120 780 160 L740 640 Q540 680 340 640 Z" fill="url(#bone)" /><path d="M330 1260 Q540 1300 750 1260 L800 1700 Q540 1740 280 1700 Z" fill="url(#bone)" />
    <ellipse cx={540} cy={950} rx={360} ry={330} fill="rgba(125,211,252,.12)" stroke="#7dd3fc" strokeWidth={4} strokeDasharray="14 10" />
    <text x={540} y={760} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={34} letterSpacing={6} fill="#7dd3fc">JOINT</text>
    {Array.from({length: n}, (_, i) => { const x = 540 + (r() - 0.5) * 520, y = 950 + (r() - 0.5) * 470, a = r() * 180, s = (0.5 + r()) * ez(i / n * 0.7, i / n * 0.7 + 0.3, g); return <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 -60 L9 0 L0 60 L-9 0 Z" fill="url(#cry)" style={{filter: 'drop-shadow(0 0 10px #7dd3fc)'}} /></g>; })}
    {ez(4.5, 5.2, l) > 0 && <g opacity={ez(4.5, 5.2, l)}><circle cx={540} cy={950} r={260 + 20 * Math.sin(l * 8)} fill="none" stroke="#ff4d6d" strokeWidth={8} /><text x={540} y={1330} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={44} letterSpacing={6} fill="#ff7a90">SWELLING + BURNING</text></g>}
    <g transform="translate(780 300)"><rect x={-150} y={-44} width={300} height={88} rx={44} fill="#0b1226" stroke="#7dd3fc" strokeWidth={4} /><text textAnchor="middle" y={16} fontFamily={SANS} fontWeight={700} fontSize={40} fill="#eaf6ff">URIC ACID ↑</text></g>
  </svg></Shell>;
};

const Report: React.FC<{l: number}> = ({l}) => <Shell c1="#16305e" c2="#050b18"><svg width={W} height={H} style={{position: 'absolute'}}>
  <g transform={`translate(140 ${360 - 40 * (1 - ez(0, 0.6, l))}) rotate(${-3 * (1 - ez(0, 0.6, l))})`} opacity={ez(0, 0.5, l)}>
    <rect width={800} height={960} rx={30} fill="#f4f8ff" /><rect width={800} height={110} rx={30} fill="#2b5aa8" /><text x={50} y={72} fontFamily={SANS} fontWeight={700} fontSize={44} fill="#fff" letterSpacing={4}>BLOOD REPORT</text>
    {['Glucose', 'Cholesterol', 'Creatinine'].map((n, i) => <g key={n}><text x={50} y={230 + i * 90} fontFamily={SANS} fontSize={40} fill="#5b6b86">{n}</text><text x={720} y={230 + i * 90} textAnchor="end" fontFamily={SANS} fontWeight={700} fontSize={40} fill="#2f8f5b">OK</text></g>)}
    <rect x={30} y={520} width={740} height={130} rx={20} fill="#ffe4e8" stroke="#ff4d6d" strokeWidth={4} /><text x={60} y={600} fontFamily={SANS} fontWeight={700} fontSize={44} fill="#b3203a">Uric acid</text><text x={740} y={604} textAnchor="end" fontFamily={SANS} fontWeight={700} fontSize={52} fill="#d11a3a">HIGH</text>
  </g>
  {ez(1.8, 2.5, l, Easing.out(Easing.back(2))) > 0 && <g transform={`translate(540 1480) scale(${ez(1.8, 2.5, l, Easing.out(Easing.back(2)))})`}><rect x={-330} y={-80} width={660} height={160} rx={80} fill="#0b1226" stroke="#ffb347" strokeWidth={6} /><text textAnchor="middle" y={22} fontFamily={SANS} fontWeight={700} fontSize={52} fill="#ffb347" letterSpacing={3}>HIGH ≠ MEDICINE</text></g>}
</svg></Shell>;

const First: React.FC<{t: number; l: number}> = ({l}) => <Shell c1="#10294a" c2="#050b18"><svg width={W} height={H} style={{position: 'absolute'}}>
  <g transform="translate(140 340)"><rect width={800} height={820} rx={30} fill="#f4f8ff" /><rect width={800} height={100} rx={30} fill="#2b5aa8" /><text x={400} y={68} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={44} fill="#fff" letterSpacing={6}>THIS YEAR</text>
    {Array.from({length: 12}, (_, i) => <g key={i}><rect x={50 + (i % 4) * 185} y={150 + Math.floor(i / 4) * 200} width={160} height={160} rx={20} fill={i === 5 ? '#ffe4e8' : '#e6edf8'} stroke={i === 5 ? '#ff4d6d' : 'none'} strokeWidth={5} />{i === 5 && <circle cx={130 + 185} cy={230 + 200} r={34 * ez(0.5, 1, l, Easing.out(Easing.back(3)))} fill="#ff4d6d" />}</g>)}</g>
  <text x={540} y={1340} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={56} fill="#eaf6ff" opacity={ez(1.2, 1.8, l)}>1 attack → usually watch</text>
</svg></Shell>;

const Advice: React.FC<{l: number}> = ({l}) => {
  const items = [['2+ ATTACKS', '/ YEAR', '#ff7a90'], ['LUMPS', 'AT JOINTS', '#ffb347'], ['JOINT', 'DAMAGE', '#7dd3fc']];
  return <Shell c1="#241046" c2="#080515"><svg width={W} height={H} style={{position: 'absolute'}}>
    {items.map(([a, b, c], i) => { const p = ez(0.4 + i * 1.6, 1.1 + i * 1.6, l, Easing.out(Easing.back(2))); return <g key={a} transform={`translate(540 ${420 + i * 360}) scale(${p})`} opacity={p}><rect x={-400} y={-130} width={800} height={260} rx={40} fill="rgba(10,16,40,.9)" stroke={c} strokeWidth={5} /><circle cx={-270} cy={0} r={70} fill={c} opacity={0.2} /><circle cx={-270} cy={0} r={34} fill={c} /><text x={-170} y={-8} fontFamily={SANS} fontWeight={700} fontSize={64} fill="#eaf6ff">{a}</text><text x={-170} y={70} fontFamily={SANS} fontWeight={700} fontSize={42} letterSpacing={5} fill={c}>{b}</text></g>; })}
  </svg></Shell>;
};

const Goal: React.FC<{t?: number; l: number}> = ({l}) => {
  const v = 10 - 4.4 * ez(0.6, 5, l, Easing.inOut(Easing.cubic)); const ang = -120 + (v / 12) * 240; const done = v < 6.1;
  return <Shell c1="#0f3a3a" c2="#04100f"><svg width={W} height={H} style={{position: 'absolute'}}>
    <g transform="translate(540 820)">
      {Array.from({length: 49}, (_, i) => { const a = (-120 + i * 5) * Math.PI / 180 - Math.PI / 2; const val = i / 48 * 12; const c = val < 6 ? '#2dd4bf' : val < 8 ? '#ffb347' : '#ff4d6d'; return <line key={i} x1={Math.cos(a) * 380} y1={Math.sin(a) * 380} x2={Math.cos(a) * 440} y2={Math.sin(a) * 440} stroke={c} strokeWidth={i % 4 === 0 ? 12 : 6} strokeLinecap="round" />; })}
      <g transform={`rotate(${ang})`}><path d="M-14 0 L0 -360 L14 0 Z" fill="#eaf6ff" style={{filter: 'drop-shadow(0 0 14px #fff)'}} /></g><circle r={36} fill="#eaf6ff" />
      <text y={190} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={150} fill={done ? '#2dd4bf' : '#eaf6ff'}>{v.toFixed(1)}</text><text y={260} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={40} letterSpacing={6} fill="#8fa8c4">URIC ACID mg/dL</text>
    </g>
    {done && <g transform={`translate(540 1330) scale(${ez(5, 5.6, l, Easing.out(Easing.back(2)))})`}><rect x={-260} y={-60} width={520} height={120} rx={60} fill="#0b1226" stroke="#2dd4bf" strokeWidth={6} /><text textAnchor="middle" y={18} fontFamily={SANS} fontWeight={700} fontSize={48} fill="#2dd4bf" letterSpacing={4}>TARGET: BELOW 6</text></g>}
    {[0, 1, 2].map((i) => <rect key={i} x={160 + i * 270} y={1500 - (i + 1) * 40 * ez(2 + i * 1.3, 2.8 + i * 1.3, l)} width={220} height={(i + 1) * 40 * ez(2 + i * 1.3, 2.8 + i * 1.3, l)} rx={12} fill="#2dd4bf" opacity={0.75} />)}
    <text x={540} y={1570} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={34} letterSpacing={5} fill="#8fa8c4">LOW DOSE → SLOWLY UP</text>
  </svg></Shell>;
};

const Food: React.FC<{t: number; l: number}> = ({l}) => {
  const items: [string, string, React.ReactNode][] = [
    ['BEER', '#ffb347', <g key="b"><rect x={-60} y={-90} width={120} height={170} rx={16} fill="#ffb347" /><rect x={-60} y={-90} width={120} height={50} rx={16} fill="#fff7e0" /><path d="M60 -50 h36 a22 22 0 0 1 22 22 v50 a22 22 0 0 1 -22 22 h-36" fill="none" stroke="#ffb347" strokeWidth={14} /></g>],
    ['SWEET DRINKS', '#fb7185', <g key="c"><path d="M-55 -90 H55 L42 90 H-42 Z" fill="#c1273d" /><rect x={-62} y={-110} width={124} height={26} rx={10} fill="#eaf6ff" /><line x1={20} y1={-110} x2={50} y2={-170} stroke="#eaf6ff" strokeWidth={10} /></g>],
    ['EXTRA MUTTON', '#a78bfa', <g key="m"><ellipse cx={0} cy={0} rx={100} ry={64} fill="#a2433a" /><ellipse cx={-20} cy={-8} rx={44} ry={28} fill="#d98577" /><circle cx={70} cy={0} r={22} fill="#f2e6d0" /></g>],
  ];
  return <Shell c1="#34150f" c2="#0d0605"><svg width={W} height={H} style={{position: 'absolute'}}>
    {items.map(([n, c, ic], i) => { const p = ez(0.2 + i * 1, 0.8 + i * 1, l, Easing.out(Easing.back(2))); const x = ez(1.6 + i * 0.6, 2.1 + i * 0.6, l); return <g key={n} transform={`translate(540 ${430 + i * 380}) scale(${p})`} opacity={p}><rect x={-420} y={-150} width={840} height={300} rx={44} fill="rgba(12,8,12,.9)" stroke={c} strokeWidth={5} /><g transform="translate(-240 0)">{ic}</g><text x={-90} y={20} fontFamily={SANS} fontWeight={700} fontSize={54} fill="#eaf6ff">{n}</text>
      <g opacity={x}><line x1={-420} y1={-150} x2={420} y2={150} stroke="#ff4d6d" strokeWidth={14 * x} strokeLinecap="round" /></g></g>; })}
  </svg></Shell>;
};

const Doctor: React.FC<{t: number; l: number}> = ({t, l}) => <Shell c1="#10294a" c2="#050b18"><svg width={W} height={H} style={{position: 'absolute'}}>
  <g transform={`translate(540 760) scale(${0.9 + 0.1 * ez(0, 0.6, l, Easing.out(Easing.back(2)))})`}>
    <circle r={300} fill="rgba(125,211,252,.12)" stroke="#7dd3fc" strokeWidth={5} />
    <circle cy={-90} r={92} fill="#f2c7a5" /><path d="M-95 -120 Q0 -230 95 -120 Q60 -150 0 -150 Q-60 -150 -95 -120 Z" fill="#3a2f55" /><path d="M-170 250 Q-170 40 0 40 Q170 40 170 250 Z" fill="#f4f8ff" /><path d="M-60 40 L0 150 L60 40" fill="none" stroke="#2b5aa8" strokeWidth={14} />
    <path d="M-110 60 Q-170 160 -110 240" fill="none" stroke="#2dd4bf" strokeWidth={12} /><circle cx={-110} cy={250} r={20} fill="#2dd4bf" />
    <g transform="translate(210 -200)"><circle r={70} fill="#ff4d6d" /><text textAnchor="middle" y={28} fontFamily={SANS} fontWeight={700} fontSize={84} fill="#fff">✕</text></g>
  </g>
  <text x={540} y={1250} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={56} fill="#eaf6ff">Pain? See your doctor.</text>
  <g transform="translate(540 1400)"><rect x={-250} y={-50} width={500} height={100} rx={50} fill="#0b1226" stroke="#7dd3fc" strokeWidth={4} opacity={0.6 + 0.4 * Math.sin(t * 4)} /><text textAnchor="middle" y={16} fontFamily={SANS} fontWeight={700} fontSize={40} fill="#7dd3fc" letterSpacing={4}>DON'T SELF-ADJUST</text></g>
</svg></Shell>;


const Night: React.FC<{t: number; l: number}> = ({t, l}) => <Shell c1="#1a1f4a" c2="#04060f"><svg width={W} height={H} style={{position: 'absolute'}}>
  <rect x={640} y={150} width={300} height={300} rx={20} fill="#0b1130" stroke="#3a4a8a" strokeWidth={5} />{[0, 1, 2].map((i) => <circle key={i} cx={790 + i * 0} cy={300} r={0} />)}
  <circle cx={830} cy={270} r={60} fill="#eaf0ff" opacity={0.9} /><circle cx={856} cy={256} r={52} fill="#0b1130" />
  <rect x={80} y={150} width={300} height={130} rx={24} fill="#0b1226" stroke="#ffb347" strokeWidth={4} /><text x={230} y={238} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={84} fill="#ffb347">3:12 AM</text>
  <rect x={60} y={1010} width={960} height={90} rx={30} fill="#26325f" /><rect x={60} y={700} width={140} height={400} rx={30} fill="#33427a" />
  <ellipse cx={560} cy={1010} rx={330} ry={34} fill="rgba(0,0,0,.45)" /><Elder x={560} y={700} t={t * 0.6} pose="stand" sc={2.0} coat="#7a6fd0" glow="#ff4d6d" />
  {[0, 1, 2].map((k) => { const u = ((l * 1.1 + k / 3) % 1); return <circle key={k} cx={470} cy={1005} r={50 + u * 260} fill="none" stroke="#ff4d6d" strokeWidth={9 * (1 - u)} opacity={1 - u} />; })}
  <circle cx={470} cy={1005} r={46 + 8 * Math.sin(t * 9)} fill="#ff3b5c" opacity={0.85} />
</svg></Shell>;

const Needles: React.FC<{t: number; l: number}> = ({t, l}) => { const r = rng(21); return <Shell c1="#3a0f1c" c2="#0a0408"><svg width={W} height={H} style={{position: 'absolute'}}>
  <defs><linearGradient id="vs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a1226" /><stop offset="1" stopColor="#2a0710" /></linearGradient></defs>
  <path d="M-40 500 Q300 440 540 520 T1120 480 L1120 1020 Q800 1060 540 980 T-40 1040 Z" fill="url(#vs)" stroke="#ff7a90" strokeWidth={6} />
  {Array.from({length: 40}, (_, i) => { const sp = 160 + r() * 240; const x = ((r() * 1200 + l * sp) % 1300) - 100; const y = 600 + r() * 360; return <circle key={i} cx={x} cy={y} r={14 + r() * 12} fill="#d12a47" opacity={0.85} />; })}
  {Array.from({length: 16}, (_, i) => { const x0 = r() * 1100, y = 560 + r() * 380; const sp = 160 + r() * 220; const lock = ez(2 + i * 0.12, 3 + i * 0.12, l); const x = lock > 0.5 ? 380 + (i % 8) * 38 + (i > 7 ? 20 : 0) : ((x0 + l * sp) % 1300) - 100; const yy = lock > 0.5 ? 740 + Math.floor(i / 8) * 90 + (i % 3) * 20 : y; return <g key={i} transform={`translate(${x} ${yy}) rotate(${lock > 0.5 ? 70 : l * 180 + i * 40})`}><path d="M0 -42 L8 0 L0 42 L-8 0 Z" fill="#fff" style={{filter: 'drop-shadow(0 0 10px #7dd3fc)'}} /></g>; })}
  {ez(3.2, 3.8, l) > 0 && <g opacity={ez(3.2, 3.8, l)}><circle cx={520} cy={800} r={230} fill="none" stroke="#7dd3fc" strokeWidth={6} strokeDasharray="16 12" /><text x={520} y={1180} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={48} letterSpacing={6} fill="#7dd3fc">CRYSTALS STICK IN JOINT</text></g>}
</svg></Shell>; };

const Swollen: React.FC<{t: number; l: number}> = ({t, l}) => <Shell c1="#4a1010" c2="#120405"><svg width={W} height={H} style={{position: 'absolute'}}>
  <g transform={`translate(540 800)`}><rect x={-120} y={-420} width={240} height={330} rx={60} fill="#e8b999" /><rect x={-110} y={330} width={220} height={330} rx={60} fill="#e8b999" /><ellipse cx={0} cy={120} rx={190 + 20 * ez(0, 2.2, l) + 8 * Math.sin(t * 8)} ry={200 + 20 * ez(0, 2.2, l)} fill="#e0485f" /><ellipse cx={-40} cy={80} rx={90} ry={80} fill="#ff8a98" opacity={0.7} /></g>
  {[0, 1, 2, 3, 4].map((i) => { const u = ((t * 0.8 + i / 5) % 1); return <path key={i} transform={`translate(${340 + i * 100} ${1000 - u * 420}) scale(${0.7 + u * 0.7})`} d="M0 40 C-34 10 -22 -30 0 -60 C8 -30 36 -10 24 20 C20 36 8 44 0 40 Z" fill="#ffb347" opacity={(1 - u) * 0.95} />; })}
  <g transform="translate(820 420)"><rect x={-60} y={-170} width={120} height={340} rx={60} fill="#0b1226" stroke="#ffb347" strokeWidth={5} /><rect x={-30} y={170 - 300 * ez(0.2, 2.4, l)} width={60} height={300 * ez(0.2, 2.4, l)} rx={30} fill="#ff4d6d" /></g>
</svg></Shell>;

const Cal2: React.FC<{t: number; l: number}> = ({l}) => <Shell c1="#10294a" c2="#050b18"><svg width={W} height={H} style={{position: 'absolute'}}>
  <g transform="translate(140 300)"><rect width={800} height={900} rx={30} fill="#f4f8ff" /><rect width={800} height={100} rx={30} fill="#2b5aa8" /><text x={400} y={68} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={44} fill="#fff" letterSpacing={6}>1 YEAR</text>
    {Array.from({length: 12}, (_, i) => { const hit = i === 1 || i === 8; const p = ez(0.5 + (i === 8 ? 1.2 : 0), 1 + (i === 8 ? 1.2 : 0), l, Easing.out(Easing.back(3))); return <g key={i}><rect x={50 + (i % 4) * 185} y={150 + Math.floor(i / 4) * 230} width={160} height={190} rx={20} fill={hit ? '#ffe4e8' : '#e6edf8'} />{hit && <><circle cx={130 + (i % 4) * 185} cy={245 + Math.floor(i / 4) * 230} r={44 * p} fill="#ff4d6d" /><text x={130 + (i % 4) * 185} y={262 + Math.floor(i / 4) * 230} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={50 * p} fill="#fff">!</text></>}</g>; })}</g>
  <g transform={`translate(540 1330) scale(${ez(1.8, 2.4, l, Easing.out(Easing.back(2)))})`}><rect x={-300} y={-70} width={600} height={140} rx={70} fill="#0b1226" stroke="#ff7a90" strokeWidth={6} /><text textAnchor="middle" y={20} fontFamily={SANS} fontWeight={700} fontSize={64} fill="#ff7a90">2+ ATTACKS</text></g>
</svg></Shell>;

const Tophi: React.FC<{t: number; l: number}> = ({l}) => <Shell c1="#2a1a3a" c2="#08050f"><svg width={W} height={H} style={{position: 'absolute'}}>
  <g transform="translate(540 760) rotate(-8)"><rect x={-90} y={-520} width={180} height={700} rx={90} fill="#e8b999" />{[[-30, -260, 0.2], [20, -120, 0.9], [-20, 20, 1.5]].map(([x, y, d], i) => { const s = ez(d, d + 0.7, l, Easing.out(Easing.back(2.5))); return <g key={i} transform={`translate(${x + 40} ${y}) scale(${s})`}><circle r={64} fill="#f7efd8" /><circle r={64} fill="none" stroke="#c9b48a" strokeWidth={6} /><circle cx={-18} cy={-18} r={18} fill="#fff" opacity={0.7} /></g>; })}</g>
  <g transform={`translate(540 1330) scale(${ez(1.2, 1.8, l, Easing.out(Easing.back(2)))})`}><rect x={-330} y={-70} width={660} height={140} rx={70} fill="#0b1226" stroke="#ffb347" strokeWidth={6} /><text textAnchor="middle" y={20} fontFamily={SANS} fontWeight={700} fontSize={56} fill="#ffb347">LUMPS AT JOINTS</text></g>
</svg></Shell>;

const Xray: React.FC<{t: number; l: number}> = ({t, l}) => { const d = ez(0.3, 2.2, l); return <Shell c1="#0a2a3a" c2="#030a10"><svg width={W} height={H} style={{position: 'absolute'}}>
  <rect x={160} y={220} width={760} height={1000} rx={30} fill="#06151f" stroke="#7dd3fc" strokeWidth={4} />
  <rect x={430} y={260} width={220} height={380} rx={90} fill="#cfe7f5" opacity={0.9} /><rect x={430} y={820} width={220} height={360} rx={90} fill="#cfe7f5" opacity={0.9} />
  <ellipse cx={540} cy={730} rx={150} ry={70 - 40 * d} fill="#7dd3fc" opacity={0.25} />
  {[[-70, 700], [60, 760], [-20, 800], [90, 690]].map(([x, y], i) => <path key={i} transform={`translate(${540 + x} ${y})`} d={`M0 -${18 * d} L${14 * d} 0 L0 ${18 * d} L-${14 * d} 0 Z`} fill="#ff4d6d" />)}
  <line x1={170} x2={910} y1={240 + ((t * 300) % 960)} y2={240 + ((t * 300) % 960)} stroke="#7dd3fc" strokeWidth={4} opacity={0.5} />
  <g transform={`translate(540 1350)`}><rect x={-320} y={-70} width={640} height={140} rx={70} fill="#0b1226" stroke="#ff7a90" strokeWidth={6} /><text textAnchor="middle" y={20} fontFamily={SANS} fontWeight={700} fontSize={56} fill="#ff7a90">JOINT DAMAGE</text></g>
</svg></Shell>; };

const Dose: React.FC<{t: number; l: number}> = ({l}) => <Shell c1="#0f3a3a" c2="#04100f"><svg width={W} height={H} style={{position: 'absolute'}}>
  {[0, 1, 2, 3].map((i) => { const p = ez(0.3 + i * 0.9, 0.9 + i * 0.9, l, Easing.out(Easing.back(2))); const h = 110 + i * 100; return <g key={i} transform={`translate(${190 + i * 230} 1050)`} opacity={p}><rect x={-80} y={-h * p} width={160} height={h * p} rx={30} fill="#2dd4bf" /><rect x={-80} y={-h * p} width={160} height={h * p * 0.3} rx={30} fill="#9ff3e8" opacity={0.6} /><text y={70} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={34} fill="#8fa8c4">{['WEEK 1', 'WEEK 4', 'WEEK 8', 'WEEK 12'][i]}</text></g>; })}
  <g transform="translate(540 330)"><circle r={140} fill="#e9fffb" /><circle r={140} fill="none" stroke="#2dd4bf" strokeWidth={10} /><line x1={-140} x2={140} y1={0} y2={0} stroke="#2dd4bf" strokeWidth={8} /><text y={-30} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={60} fill="#0f3a3a">LOW</text></g>
  <text x={540} y={1250} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={50} letterSpacing={5} fill="#2dd4bf">START LOW → GO SLOW</text>
</svg></Shell>;

const Weight: React.FC<{t: number; l: number}> = ({t, l}) => { const v = 84 - 8 * ez(0.2, 1.6, l); return <Shell c1="#2a2a10" c2="#0a0a04"><svg width={W} height={H} style={{position: 'absolute'}}>
  <rect x={190} y={760} width={700} height={140} rx={50} fill="#2a2f45" /><rect x={190} y={760} width={700} height={50} rx={30} fill="#3c4466" />
  <g transform="translate(540 600)"><rect x={-170} y={-170} width={340} height={200} rx={100} fill="#0b1226" stroke="#ffb347" strokeWidth={6} /><text y={30 - 40} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={110} fill="#ffb347">{v.toFixed(0)}</text><text y={0} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={34} fill="#8fa8c4">KG</text></g>
  <path d="M470 970 L540 1090 L610 970" stroke="#2dd4bf" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(0 ${10 * Math.sin(t * 6)})`} />
  <text x={540} y={1230} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={56} fill="#eaf6ff">LOSE WEIGHT</text>
</svg></Shell>; };

export const ShortG: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS; const pulse = Math.pow(0.5 + 0.5 * Math.sin(t * 7.54), 3);
  const idx = SC.findIndex((s) => t >= s.a && t < s.b); const s = SC[Math.max(0, idx)]; const l = t - s.a;
  const node = [<Night t={t} l={l} />, <Foot t={t} />, <Needles t={t} l={l} />, <Swollen t={t} l={l} />, <Report l={l} />, <First t={t} l={l} />, <Cal2 t={t} l={l} />, <Tophi t={t} l={l} />, <Xray t={t} l={l} />, <Goal t={t} l={l} />, <Dose t={t} l={l} />, <Food t={t} l={l} />, <Food t={t} l={l + 1.2} />, <Weight t={t} l={l} />, <Doctor t={t} l={l} />, null][Math.max(0, idx)];
  const u = (t - s.a) / (s.b - s.a);
  return <AbsoluteFill style={{background: '#04070f'}}><FontLoader2 />
    {idx < SC.length - 1 && <AbsoluteFill style={{opacity: ez(0, 0.25, l), transform: `scale(${1 + 0.05 * u})`}}>{node}</AbsoluteFill>}
    {idx === SC.length - 1 && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 35%, #1b2447 0%, #060913 75%)'}}>
      <div style={{position: 'absolute', left: 470, top: 260, transform: `scale(${0.8 + 0.2 * ez(s.a, s.a + 0.8, t)})`}}><Img src={staticFile('shortc/emblem.png')} style={{width: 140, height: 140, objectFit: 'contain'}} /></div>
      <div style={{position: 'absolute', left: 120, right: 120, top: 460, height: 440, borderRadius: 40, background: 'rgba(10,26,51,.85)', border: '2px solid rgba(255,179,71,.5)', display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: 20}}>
        {(['sub', 'save', 'share'] as const).map((k, i) => <Orb key={k} k={k} label={k === 'sub' ? 'SUBSCRIBE' : k === 'save' ? 'SAVE' : 'SHARE'} q={ez(s.a + 0.3 + i * 0.3, s.a + 1 + i * 0.3, t, Easing.out(Easing.back(2)))} t={t} pulse={pulse} />)}
      </div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1060, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 80, color: K.ice}}>Share with someone who has joint pain</div>
    </AbsoluteFill>}
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 260, background: 'linear-gradient(180deg, rgba(4,7,15,.8), transparent)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 1240, bottom: 0, background: 'linear-gradient(180deg, transparent, rgba(4,7,15,.92) 30%)'}} />
    <div style={{position: 'absolute', left: 60, top: 64, display: 'flex', alignItems: 'center', gap: 18}}><Img src={staticFile('shortc/emblem.png')} style={{width: 64, height: 64, objectFit: 'contain'}} /><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, letterSpacing: 8, color: K.ice}}>LUMINA</div></div>
    {idx < SC.length - 1 && (() => { const p = ez(s.a, s.a + 0.45, t, Easing.out(Easing.exp)); const q = 1 - ez(s.b - 0.3, s.b - 0.05, t); return <div style={{position: 'absolute', left: 80, right: 80, top: 1450, opacity: p * q, transform: `translateY(${(1 - p) * 40}px)`}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 7, color: '#ffb347'}}>{s.k}</div><div style={{marginTop: 12, width: 120 * p, height: 3, background: '#ffb347'}} />
      <div style={{marginTop: 18, fontFamily: SERIF, fontStyle: 'italic', fontSize: s.h.length > 24 ? 74 : 92, lineHeight: 1.04, color: K.ice, textShadow: '0 6px 40px rgba(0,0,0,.9)'}}>{s.h}</div></div>; })()}
    <div style={{position: 'absolute', left: 80, right: 80, top: 1830, textAlign: 'center', fontFamily: SANS, fontSize: 26, color: 'rgba(200,220,240,.9)'}}>Source: American College of Rheumatology gout guideline (2020) · Educational, not medical advice</div>
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 6, width: `${(t / TG) * 100}%`, background: '#ffb347'}} />
  </AbsoluteFill>;
};
