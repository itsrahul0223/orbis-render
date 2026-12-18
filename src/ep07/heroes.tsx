import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {Bg, Earth, Sat, Missile, Trail, Chip, Stamp, Counter, C, SERIF, SANS, ease, useL, mix, rng} from './kit7';

// ---- icon set (200x200 box, centred at 0,0) ----
export type IK = 'q' | 'check' | 'cross' | 'dollar' | 'shield' | 'bomb' | 'globe' | 'clock' | 'phone' | 'card' | 'cloud' | 'plant' | 'army' | 'doc' | 'cal' | 'eye' | 'radar' | 'flame' | 'sat' | 'missile' | 'people' | 'debris';
const Ico: React.FC<{k: IK; c: string; s: number}> = ({k, c, s}) => {
  const st = {fill: 'none', stroke: c, strokeWidth: 9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const B = (n: React.ReactNode) => <g>{n}</g>;
  switch (k) {
    case 'q': return B(<><circle r={92} {...st} /><text y={46} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={150} fill={c}>?</text></>);
    case 'check': return B(<><circle r={92} {...st} /><path d="M-48 4 L-12 42 L52 -34" {...st} strokeWidth={16} /></>);
    case 'cross': return B(<><circle r={92} {...st} /><path d="M-40 -40 L40 40 M40 -40 L-40 40" {...st} strokeWidth={16} /></>);
    case 'dollar': return B(<><circle r={92} {...st} /><text y={42} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={130} fill={c}>$</text></>);
    case 'shield': return B(<><path d="M0 -96 L80 -64 L80 10 C80 60 40 90 0 106 C-40 90 -80 60 -80 10 L-80 -64 Z" {...st} /><path d="M-30 4 L-6 30 L38 -26" {...st} /></>);
    case 'bomb': return B(<><circle cy={20} r={68} fill={c} opacity={0.85} /><path d="M26 -34 L52 -70 L76 -62" {...st} /><circle cx={80} cy={-64} r={10} fill="#ffd54a" /><path d="M-20 20 a24 24 0 0 1 24 -24 M20 20 a24 24 0 0 1 -24 24" stroke="#07102a" strokeWidth={9} fill="none" /></>);
    case 'globe': return B(<><circle r={90} {...st} /><ellipse rx={36} ry={90} {...st} /><path d="M-90 0 H90 M-78 -44 H78 M-78 44 H78" {...st} strokeWidth={6} /></>);
    case 'clock': return B(<><circle r={90} {...st} /><path d="M0 -52 V0 L38 26" {...st} /></>);
    case 'phone': return B(<><rect x={-52} y={-92} width={104} height={184} rx={20} {...st} /><circle cy={-18} r={22} {...st} strokeWidth={6} /><path d="M0 -4 L0 30" {...st} strokeWidth={6} /></>);
    case 'card': return B(<><rect x={-96} y={-62} width={192} height={124} rx={18} {...st} /><path d="M-96 -22 H96" {...st} /><rect x={-70} y={14} width={44} height={22} rx={5} fill={c} /></>);
    case 'cloud': return B(<><path d="M-60 30 a36 36 0 0 1 4 -70 a50 50 0 0 1 96 6 a30 30 0 0 1 -6 64 Z" {...st} /><path d="M-30 52 L-40 82 M10 52 L0 82 M50 52 L40 82" {...st} /></>);
    case 'plant': return B(<><path d="M0 90 V-20" {...st} /><path d="M0 20 C-70 20 -80 -30 -70 -60 C-20 -50 0 -10 0 20 Z" {...st} /><path d="M0 -10 C60 -10 76 -60 66 -90 C16 -80 0 -40 0 -10 Z" {...st} /></>);
    case 'army': return B(<><path d="M-96 40 H96 L70 0 H-60 Z" {...st} /><path d="M-30 0 L-10 -40 H50 L60 0" {...st} /><path d="M50 -22 H110" {...st} /><circle cx={-60} cy={62} r={14} {...st} /><circle cx={0} cy={62} r={14} {...st} /><circle cx={60} cy={62} r={14} {...st} /></>);
    case 'doc': return B(<><path d="M-60 -92 H30 L70 -52 V92 H-60 Z" {...st} /><path d="M-36 -20 H46 M-36 12 H46 M-36 44 H20" {...st} strokeWidth={7} /></>);
    case 'cal': return B(<><rect x={-86} y={-70} width={172} height={160} rx={18} {...st} /><path d="M-86 -22 H86 M-40 -92 V-50 M40 -92 V-50" {...st} /><circle cx={30} cy={40} r={16} fill={c} /></>);
    case 'eye': return B(<><path d="M-100 0 C-50 -70 50 -70 100 0 C50 70 -50 70 -100 0 Z" {...st} /><circle r={26} fill={c} /></>);
    case 'radar': return B(<><circle r={92} {...st} /><circle r={52} {...st} strokeWidth={5} /><path d="M0 0 L66 -66" {...st} /><circle cx={40} cy={-30} r={10} fill={c} /></>);
    case 'flame': return B(<path d="M0 -100 C40 -50 80 -20 70 30 C64 80 20 100 0 100 C-30 100 -76 70 -66 20 C-60 -10 -30 -30 -20 -70 C-4 -50 0 -80 0 -100 Z" fill={c} opacity={0.9} />);
    case 'sat': return B(<><rect x={-26} y={-26} width={52} height={52} rx={8} {...st} /><rect x={-100} y={-16} width={64} height={32} {...st} strokeWidth={7} /><rect x={36} y={-16} width={64} height={32} {...st} strokeWidth={7} /><path d="M0 26 V62 M-16 62 H16" {...st} /></>);
    case 'missile': return B(<><path d="M0 -100 C26 -60 26 20 20 50 H-20 C-26 20 -26 -60 0 -100 Z" {...st} /><path d="M-20 30 L-52 70 L-20 56 M20 30 L52 70 L20 56" {...st} /><path d="M-10 66 L0 100 L10 66" fill={c} /></>);
    case 'people': return B(<><circle cx={-44} cy={-34} r={26} {...st} /><circle cx={44} cy={-34} r={26} {...st} /><path d="M-90 70 C-90 20 -2 20 -2 70 M2 70 C2 20 90 20 90 70" {...st} /></>);
    case 'debris': return B(<>{[[-60, -40, 20], [30, -60, 14], [60, 10, 26], [-20, 40, 18], [-70, 50, 12], [10, -10, 10]].map(([x, y, r], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${i * 37})`} d={`M${-r} ${-r} L${r} ${-r * 0.4} L${r * 0.3} ${r} Z`} fill={c} opacity={0.85} />)}</>);
  }
};

// ---- generic hero: icon + kinetic text + camera + parallax particles ----
export const Gen: React.FC<{k?: string; t: string; sub?: string; icon: IK; c?: string; tone?: 'blue' | 'red' | 'amber'; side?: 'l' | 'r'; chips?: string[]; stamp?: string; big?: string; seed?: number}> = ({k, t, sub, icon, c = C.cyan, tone = 'blue', side = 'l', chips = [], stamp, big, seed = 1}) => {
  const s = useL(); const r = rng(seed * 13 + 1);
  const pIn = ease(0, 0.7, s, Easing.out(Easing.back(1.6)));
  const iconX = side === 'l' ? 520 : 1400; const textX = side === 'l' ? 960 : 120;
  const words = t.split(' ');
  return (
    <AbsoluteFill><Bg tone={tone} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <defs><radialGradient id={`g${seed}`}><stop offset="0" stopColor={c} stopOpacity=".38" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient></defs>
        <circle cx={iconX} cy={540} r={430 + 24 * Math.sin(s * 2)} fill={`url(#g${seed})`} />
        {[0, 1, 2].map((i) => <circle key={i} cx={iconX} cy={540} r={250 + i * 70 + 10 * Math.sin(s * 1.6 + i)} fill="none" stroke={c} strokeOpacity={0.22 - i * 0.05} strokeWidth={3} strokeDasharray={i % 2 ? '6 14' : '30 20'} transform={`rotate(${s * (14 - i * 8) * (i % 2 ? -1 : 1)} ${iconX} 540)`} />)}
        {Array.from({length: 26}, (_, i) => { const a = r() * 6.28 + s * (0.1 + r() * 0.3), R = 280 + r() * 260; return <circle key={i} cx={iconX + Math.cos(a) * R} cy={540 + Math.sin(a) * R * 0.8} r={2 + r() * 5} fill={c} opacity={0.2 + 0.4 * r()} />; })}
        <g transform={`translate(${iconX} ${540 + 14 * Math.sin(s * 1.8)}) scale(${(1.9 + 0.06 * Math.sin(s * 1.3)) * pIn}) rotate(${(1 - pIn) * -20})`} style={{filter: `drop-shadow(0 0 28px ${c})`}}><Ico k={icon} c={c} s={1} /></g>
      </svg>
      <div style={{position: 'absolute', left: textX, top: big ? 250 : 330, width: 840}}>
        <div style={{position: 'absolute', left: -60, top: -70, right: -40, bottom: -60, background: 'radial-gradient(ellipse at 40% 50%, rgba(5,11,26,.7), rgba(5,11,26,0) 72%)', zIndex: -1}} />
        {k && <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: c, textTransform: 'uppercase', marginBottom: 18, opacity: ease(0.1, 0.5, s)}}>{k}</div>}
        {big && <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 190, lineHeight: 1, color: c, textShadow: `0 0 50px ${c}88`, opacity: ease(0.2, 0.8, s), transform: `scale(${mix(1.3, 1, ease(0.2, 0.8, s, Easing.out(Easing.exp)))})`, transformOrigin: 'left'}}>{big}</div>}
        <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: words.length > 6 ? 70 : 88, lineHeight: 1.06, color: C.ice, textShadow: '0 6px 40px rgba(0,0,0,.7)'}}>
          {words.map((w, i) => { const p = ease(0.25 + i * 0.12, 0.65 + i * 0.12, s, Easing.out(Easing.cubic)); return <span key={i} style={{display: 'inline-block', marginRight: 18, opacity: p, transform: `translateY(${(1 - p) * 34}px)`}}>{w}</span>; })}
        </div>
        {sub && <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 36, color: C.dim, marginTop: 22, lineHeight: 1.35, opacity: ease(0.9 + words.length * 0.1, 1.5 + words.length * 0.1, s)}}>{sub}</div>}
      </div>
      {chips.map((ch, i) => <Chip key={i} x={textX} y={760 + i * 84} t={ch} c={c} t0={1.1 + i * 0.7} size={32} />)}
      {stamp && <Stamp x={textX} y={720} t={stamp} c={C.red} t0={1.2} size={64} />}
    </AbsoluteFill>
  );
};

// ---- Year: a test event ----
export const YearHit: React.FC<{y: string; who: string; c: string}> = ({y, who, c}) => {
  const s = useL(); const hit = ease(0.7, 1.1, s); const p = ease(0, 0.9, s, Easing.inOut(Easing.cubic));
  return <AbsoluteFill><Bg />
    <Earth cy={1500} R={900} />
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <Sat x={1250} y={330} s={0.8} glow={hit > 0.5 ? C.red : C.blue} />
      <Trail pts={[[mix(500, 1250, p), mix(640, 330, p)], [500, 640]]} color={c} />
      {hit < 0.5 ? <Missile x={mix(500, 1250, p)} y={mix(640, 330, p)} s={0.8} rot={35} /> : Array.from({length: 22}, (_, i) => { const a = i * 0.9, v = 40 + (i % 5) * 36; return <circle key={i} cx={1250 + Math.cos(a) * v * (s - 1) * 3} cy={330 + Math.sin(a) * v * (s - 1) * 3} r={4} fill={C.amber} opacity={Math.max(0, 1 - (s - 1) * 0.6)} />; })}
    </svg>
    <div style={{position: 'absolute', left: 120, top: 130, fontFamily: SERIF, fontWeight: 700, fontSize: 250, color: c, lineHeight: 1, textShadow: `0 0 60px ${c}88`, opacity: ease(0, 0.4, s), transform: `translateX(${(1 - ease(0, 0.6, s, Easing.out(Easing.exp))) * -120}px)`}}>{y}</div>
    <div style={{position: 'absolute', left: 130, top: 400, fontFamily: SANS, fontWeight: 700, fontSize: 54, letterSpacing: 10, color: C.ice, opacity: ease(0.3, 0.8, s)}}>{who}</div>
  </AbsoluteFill>;
};

// ---- Shot: orbiting satellite fires at ground missile ----
export const Shot: React.FC<{unknown?: boolean}> = ({unknown}) => {
  const s = useL(); const p = ease(1, 5, s, Easing.inOut(Easing.cubic)); const q = ease(2.2, 5.5, s, Easing.in(Easing.quad));
  const mx = mix(1500, 900, p), my = mix(1040, 360, p); const px = mix(560, 900, q), py = mix(260, 360, q);
  return <AbsoluteFill><Bg tone="red" /><Earth cy={1500} R={900} />
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <Trail pts={[[mx, my], [1500, 1040]]} color="#ffb347" />
      <Sat x={560 + 20 * Math.sin(s)} y={260} s={1} glow={C.red} label="SHIYAN-33" />
      {s > 2.2 && <><Trail pts={[[px, py], [600, 290]]} color={C.cyan} w={4} /><circle cx={px} cy={py} r={9} fill={C.cyan} /></>}
      <Missile x={mx} y={my} s={0.9} rot={-24} />
      {s > 4.9 && <circle cx={900} cy={360} r={mix(10, 120, ease(4.9, 5.8, s))} fill="none" stroke={C.amber} strokeWidth={6} opacity={1 - ease(4.9, 5.8, s)} />}
      {unknown && s > 4.5 && <text x={1000} y={330} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={260 * ease(4.5, 5.2, s, Easing.out(Easing.back(2)))} fill={C.amber}>?</text>}
    </svg>
    <div style={{position: 'absolute', left: 120, bottom: 120, fontFamily: SANS, fontWeight: 700, fontSize: 34, letterSpacing: 7, color: C.cyan, opacity: ease(0.4, 0.9, s)}}>REPORTED TEST · LAST OCTOBER</div>
  </AbsoluteFill>;
};

// ---- Quote card ----
export const Quote: React.FC<{src: string; q: string; c?: string; stamp?: string}> = ({src, q, c = C.cyan, stamp}) => {
  const s = useL(); const p = ease(0, 0.7, s, Easing.out(Easing.exp));
  return <AbsoluteFill><Bg />
    <div style={{position: 'absolute', left: 260, top: 230 + (1 - p) * 60, width: 1400, padding: '60px 70px', borderRadius: 30, border: `2px solid ${c}`, background: 'linear-gradient(160deg, rgba(14,30,62,.92), rgba(5,11,26,.88))', boxShadow: '0 40px 120px rgba(0,0,0,.6)', opacity: p, transform: `rotate(${(1 - p) * -2}deg)`}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: c, marginBottom: 26}}>{src}</div>
      <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 76, lineHeight: 1.12, color: C.ice}}>{q.split(' ').map((w, i) => { const pp = ease(0.5 + i * 0.07, 0.9 + i * 0.07, s); return <span key={i} style={{display: 'inline-block', marginRight: 16, opacity: pp, transform: `translateY(${(1 - pp) * 18}px)`}}>{w}</span>; })}</div>
    </div>
    {stamp && <Stamp x={1000} y={720} t={stamp} c={C.red} t0={2} size={70} />}
  </AbsoluteFill>;
};

// ---- Count hero ----
export const Num: React.FC<{k: string; from: number; to: number; dec?: number; pre?: string; post?: string; sub: string; c?: string; tone?: 'blue' | 'red' | 'amber'; icon?: IK}> = ({k, from, to, dec = 0, pre, post, sub, c = C.cyan, tone = "blue", icon = "dollar"}) => {
  const s = useL();
  return <AbsoluteFill><Bg tone={tone} />
    <svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={`translate(1560 300) scale(${1.4 + 0.05 * Math.sin(s * 2)})`} style={{filter: `drop-shadow(0 0 24px ${c})`}} opacity={0.9}><Ico k={icon} c={c} s={1} /></g>
      {Array.from({length: 18}, (_, i) => { const h = (60 + i * 26) * ease(0.3 + i * 0.07, 1.2 + i * 0.07, s, Easing.out(Easing.back(1.3))); return <rect key={i} x={160 + i * 92} y={1000 - h} width={64} height={h} rx={8} fill={c} opacity={0.22 + i * 0.03} />; })}
    </svg>
    <div style={{position: 'absolute', left: 120, top: 150, fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: c}}>{k}</div>
    <Counter x={120} y={230} from={from} to={to} dec={dec} t0={0.3} t1={2.6} pre={pre} post={post} size={230} color={c} />
    <div style={{position: 'absolute', left: 130, top: 520, width: 1200, fontFamily: SERIF, fontStyle: 'italic', fontSize: 66, lineHeight: 1.1, color: C.ice, opacity: ease(1.4, 2, s)}}>{sub}</div>
  </AbsoluteFill>;
};
