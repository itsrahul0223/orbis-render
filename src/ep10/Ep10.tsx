import React from 'react';
import {AbsoluteFill, Sequence, Img, OffthreadVideo, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {FontLoader, C, SERIF, SANS} from '../lib';
import shots from './shots.json';

const F = 30;
export const EP10 = 443 * F;
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const useT = () => useCurrentFrame() / F;
const ap = (t: number, d = 0, len = 0.5) => interpolate(t, [d, d + len], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
const rise = (t: number, d = 0): React.CSSProperties => ({opacity: ap(t, d), transform: `translateY(${(1 - ap(t, d)) * 34}px)`});
const SH = '0 4px 26px rgba(0,0,0,.95)';

const Shot: React.FC<{s: any; i: number; len: number}> = ({s, i, len}) => {
  const t = useT();
  const p = t / len;
  const k = i % 4;
  const push = k === 1 ? 1.14 - 0.08 * p : 1.04 + 0.09 * p;
  const dx = k === 2 ? -30 + 60 * p : k === 3 ? 30 - 60 * p : 0;
  const credit = s.img ? 'AI illustration' : s.file === 'c1' ? 'AI video' : 'U.S. Navy footage (representative)';
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#050b1a', opacity: interpolate(t, [0, 0.25], [0, 1], cl)}}>
      <AbsoluteFill style={{transform: s.img ? `translateX(${dx}px) scale(${push + 0.02})` : `scale(${1.01 + 0.03 * p})`, transformOrigin: s.img ? '91% 83%' : '50% 50%', filter: 'contrast(1.07) saturate(1.02)'}}>
        {s.img ? <Img src={staticFile(`ep10/img/${s.img}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          : <OffthreadVideo src={staticFile(`ep10/v/${s.v}`)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />}
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(4,9,22,.7) 0%, rgba(4,9,22,0) 38%)'}} />
      <div style={{position: 'absolute', right: 40, bottom: 28, fontFamily: SANS, fontWeight: 600, fontSize: 22, color: '#e8efff', background: 'rgba(4,9,22,.6)', padding: '5px 12px', borderRadius: 6}}>{credit}</div>
    </AbsoluteFill>
  );
};

const Lower: React.FC<any> = ({k, title, sub, len}) => {
  const t = useT();
  return (<AbsoluteFill style={{opacity: 1 - ap(t, len - 0.35, 0.35)}}>
    <div style={{position: 'absolute', left: 110, bottom: 100, width: 1500}}>
      {k && <div style={{display: 'inline-block', background: C.red, color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 4, padding: '8px 20px', ...rise(t, 0)}}>{k}</div>}
      <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 80, lineHeight: 1.1, color: C.ice, textShadow: SH, marginTop: 12, ...rise(t, 0.15)}}>{title}</div>
      {sub && <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 42, color: C.amber, textShadow: SH, marginTop: 8, ...rise(t, 0.6)}}>{sub}</div>}
      <div style={{height: 6, width: 300 * ap(t, 0.3, 0.9), background: C.red, marginTop: 16}} />
    </div>
  </AbsoluteFill>);
};
const Stat: React.FC<any> = ({k, big, sub, len}) => {
  const t = useT();
  return (<AbsoluteFill style={{opacity: 1 - ap(t, len - 0.35, 0.35), background: `rgba(4,9,22,${0.62 * ap(t, 0)})`, alignItems: 'center', justifyContent: 'center'}}>
    <div style={{fontFamily: SANS, fontWeight: 700, letterSpacing: 7, fontSize: 40, color: C.blue, ...rise(t, 0)}}>{k}</div>
    <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: big.length > 8 ? 210 : 300, color: '#fff', textShadow: SH, transform: `scale(${0.86 + 0.14 * ap(t, 0.1, 0.9) + t * 0.008})`, opacity: ap(t, 0.1)}}>{big}</div>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 52, color: C.amber, textShadow: SH, ...rise(t, 0.7)}}>{sub}</div>
  </AbsoluteFill>);
};
const List: React.FC<any> = ({k, rows, len}) => {
  const t = useT();
  return (<AbsoluteFill style={{opacity: 1 - ap(t, len - 0.35, 0.35), background: `linear-gradient(90deg, rgba(4,9,22,${0.93 * ap(t, 0)}) 0%, rgba(4,9,22,${0.75 * ap(t, 0)}) 55%, rgba(4,9,22,0.1) 100%)`}}>
    <div style={{position: 'absolute', left: 120, top: 170, fontFamily: SERIF, fontWeight: 700, fontSize: 92, color: C.ice, ...rise(t, 0.1)}}>{k}</div>
    {rows.map(([q, a, d]: any, i: number) => { const on = ap(t, d); return <div key={q} style={{position: 'absolute', left: 120, top: 340 + i * 135, width: 1400, height: 112, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 38px', boxSizing: 'border-box', borderRadius: 18, background: 'rgba(16,34,70,.85)', border: '2px solid rgba(143,188,255,.4)', opacity: on, transform: `translateX(${(1 - on) * -90}px)`, fontFamily: SANS, fontWeight: 700, fontSize: 46, color: C.ice}}><span>{q}</span><span style={{color: /^(REAL|YES|NOW)/.test(a) ? '#6ff0a0' : /^(HYPE|NO)/.test(a) ? '#ff6a58' : C.amber, opacity: ap(t, d + 0.5)}}>{a}</span></div>; })}
  </AbsoluteFill>);
};
const TL: React.FC<any> = ({items, len}) => {
  const t = useT();
  const x = (i: number) => 220 + i * 370;
  return (<AbsoluteFill style={{opacity: 1 - ap(t, len - 0.35, 0.35), background: `rgba(4,9,22,${0.82 * ap(t, 0)})`}}>
    <div style={{position: 'absolute', left: 120, top: 170, fontFamily: SERIF, fontWeight: 700, fontSize: 90, color: C.ice}}>Who gets there first?</div>
    <div style={{position: 'absolute', left: 220, top: 620, height: 8, width: 1480 * ap(t, 0.2, len * 0.7), background: C.red}} />
    {items.map(([y, l, pak]: any, i: number) => { const on = ap(t, 0.4 + i * (len * 0.14)); return <React.Fragment key={i}>
      <div style={{position: 'absolute', left: x(i) - 20, top: 604, width: 40, height: 40, borderRadius: 24, background: pak ? '#ff6a58' : '#8fbcff', opacity: on, transform: `scale(${on})`}} />
      <div style={{position: 'absolute', left: x(i) - 170, top: pak ? 420 : 690, width: 340, textAlign: 'center', opacity: on, fontFamily: SERIF, fontWeight: 700, fontSize: 68, color: '#fff'}}>{y}<div style={{fontFamily: SANS, fontSize: 32, color: pak ? '#ff9a8c' : '#a9ccff'}}>{l}</div></div>
    </React.Fragment>; })}
  </AbsoluteFill>);
};
// battery diagram: an ordinary diesel submarine must surface to recharge, an AIP boat stays down longer
const Sub: React.FC<{x: number; y: number; c: string}> = ({x, y, c}) => <g transform={`translate(${x} ${y})`} fill={c}><ellipse rx={190} ry={46} /><path d="M -30 -40 L -18 -96 L 34 -96 L 44 -40 Z" /><path d="M 170 0 L 230 -52 L 224 0 L 230 52 Z" /></g>;
const Aip: React.FC<{len: number}> = ({len}) => {
  const t = useT();
  const up = ap(t, 6.5, 3) - ap(t, 12.5, 2.5);
  const bat = t < 6.5 ? 1 - (t / 6.5) * 0.85 : t < 11 ? 0.15 + ap(t, 9.3, 1.7) * 0.8 : 0.95 - (t - 11) * 0.02;
  const stage = t < 6.5 ? 'Runs on batteries under water' : t < 14 ? 'Battery low: it must come up and run its engines' : t < 24 ? 'AIP: a second lung for the boat' : 'Deep and quiet for much longer';
  const aip = ap(t, 14, 1.2);
  return (<AbsoluteFill style={{background: 'linear-gradient(180deg,#132a4d 0%,#0d2444 26%,#06122a 27%,#02060f 100%)'}}>
    <svg width={1920} height={1080}>
      {[0, 1, 2].map((r) => <path key={r} d={`M 0 ${292 + r * 9} ${Array.from({length: 25}).map((_, i) => `Q ${i * 80 + 40 - ((t * (30 + r * 14)) % 80)} ${270 + r * 9 + (i % 2) * 40} ${i * 80 + 80 - ((t * (30 + r * 14)) % 80)} ${292 + r * 9}`).join(' ')}`} fill="none" stroke="rgba(143,188,255,.35)" strokeWidth={3} />)}
      {Array.from({length: 40}).map((_, i) => <circle key={i} cx={(i * 211 + t * 20) % 1920} cy={340 + ((i * 137 - t * 30) % 700 + 700) % 700} r={1 + (i % 3)} fill="#bfe0ff" opacity={0.25} />)}
      <g opacity={1 - aip}><Sub x={620 + t * 9} y={720 - up * 390} c="#8a97ad" /></g>
      {up > 0.8 && [0, 1, 2, 3].map((i) => { const p = (t * 0.8 + i / 4) % 1; return <circle key={i} cx={640 + t * 9 + p * 90} cy={220 - p * 120} r={14 + p * 40} fill="#c9d3e0" opacity={(1 - p) * 0.55 * (1 - aip)} />; })}
      {aip > 0 && <g opacity={aip}><Sub x={560 + (t - 14) * 16} y={790 + Math.sin(t) * 8} c="#c9a24d" /></g>}
      <g transform="translate(1420 560)"><rect width={180} height={330} rx={18} fill="none" stroke="#fff" strokeWidth={6} /><rect x={60} y={-26} width={60} height={26} fill="#fff" /><rect x={14} y={14 + 302 * (1 - bat)} width={152} height={302 * bat} rx={8} fill={bat < 0.3 ? '#ff6a58' : '#6ff0a0'} /></g>
    </svg>
    <div style={{position: 'absolute', left: 110, top: 70, fontFamily: SANS, fontWeight: 700, letterSpacing: 6, fontSize: 32, color: C.blue}}>WHAT MAKES IT DANGEROUS</div>
    <div key={stage} style={{position: 'absolute', left: 110, top: 118, width: 1550, fontFamily: SERIF, fontWeight: 700, fontSize: 66, color: C.ice}}>{stage}</div>
    <div style={{position: 'absolute', left: 1420, top: 920, width: 200, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.ice}}>BATTERY</div>
    <div style={{position: 'absolute', left: 110, bottom: 60, fontFamily: SANS, fontSize: 30, color: C.dim}}>Simplified diagram</div>
  </AbsoluteFill>);
};
const Pill: React.FC<{text: string; bg: string; d: number}> = ({text, bg, d}) => { const t = useT(); return <div style={{padding: '20px 44px', borderRadius: 60, background: bg, fontFamily: SANS, fontWeight: 700, fontSize: 44, color: '#fff', opacity: ap(t, d), transform: `scale(${ap(t, d) * (1 + 0.04 * Math.sin(t * 6))})`, boxShadow: '0 12px 40px rgba(0,0,0,.5)'}}>{text}</div>; };
const End: React.FC = () => { const t = useT(); return (<AbsoluteFill style={{background: `rgba(4,9,22,${0.8 * ap(t, 0)})`, alignItems: 'center', justifyContent: 'center', gap: 50}}><div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 96, color: C.ice, ...rise(t, 0.2)}}>What should India buy first?</div><div style={{display: 'flex', gap: 40}}><Pill text="FOLLOW Orbis Report" bg="#e53529" d={0.5} /><Pill text="SHARE" bg="#2b5aa8" d={0.9} /></div></AbsoluteFill>); };
const Nudge: React.FC = () => { const t = useT(); return <div style={{position: 'absolute', right: 60, top: 190, display: 'flex', gap: 18, transform: `translateX(${(1 - ap(t, 0) + ap(t, 5.4)) * 700}px)`}}><Pill text="FOLLOW" bg="#e53529" d={0} /><Pill text="SHARE" bg="#2b5aa8" d={0.3} /></div>; };
const Qr: React.FC = () => { const t = useT(); return <div style={{position: 'absolute', right: 56, top: 180, width: 250, padding: 14, borderRadius: 18, background: '#fff', textAlign: 'center', opacity: ap(t, 0) - ap(t, 11.4)}}><Img src={staticFile('ep10/qr.png')} style={{width: 222, height: 222}} /><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 21, color: '#0a1630'}}>Lumina Care on WhatsApp</div></div>; };

const Fleet: React.FC<any> = ({len}) => {
  const t = useT();
  const name = ['Hangor', 'Shushuk', 'Mangro', 'Ghazi', 'Tasnim', 'Seem Maai', 'Boat 7', 'Boat 8'];
  return (<AbsoluteFill style={{opacity: 1 - ap(t, len - 0.35, 0.35), background: `rgba(4,9,22,${0.9 * ap(t, 0)})`}}>
    <div style={{position: 'absolute', left: 120, top: 110, fontFamily: SERIF, fontWeight: 700, fontSize: 84, color: C.ice, ...rise(t, 0.05)}}>Eight boats, two shipyards</div>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>{name.map((n, i) => { const c = i % 4, r = Math.floor(i / 4), on = ap(t, 0.25 + i * 0.3); return <g key={n} opacity={on}><g transform={`translate(${-(1 - on) * 80} 0)`}><Sub x={300 + c * 430} y={420 + r * 330} c={i === 0 ? '#6ff0a0' : r === 0 ? '#c9a24d' : '#8a97ad'} /></g><text x={300 + c * 430} y={520 + r * 330} textAnchor="middle" fill="#fff" fontSize={36} fontFamily="sans-serif" fontWeight={700}>{n}</text></g>; })}</svg>
    <div style={{position: 'absolute', left: 120, top: 250, fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.amber}}>BUILT IN CHINA · green = in service</div>
    <div style={{position: 'absolute', left: 120, top: 610, fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.dim}}>BUILT IN KARACHI</div>
  </AbsoluteFill>);
};
const Tonnage: React.FC<any> = ({len}) => {
  const t = useT();
  return (<AbsoluteFill style={{opacity: 1 - ap(t, len - 0.35, 0.35), background: `rgba(4,9,22,${0.82 * ap(t, 0)})`}}>
    <div style={{position: 'absolute', left: 130, top: 180, fontFamily: SERIF, fontWeight: 700, fontSize: 88, color: C.ice}}>Navy size by tonnage</div>
    {[['India', 1, '#8fbcff', 'about 5×'], ['Pakistan', 0.2, '#ff6a58', '1×']].map(([n, v, c, lab]: any, i) => { const w = v * 1350 * ap(t, 0.4 + i * 0.6, 1.8); return <React.Fragment key={n}><div style={{position: 'absolute', left: 130, top: 370 + i * 250, fontFamily: SANS, fontWeight: 700, fontSize: 56, color: C.ice}}>{n}</div><div style={{position: 'absolute', left: 130, top: 445 + i * 250, height: 110, width: w, background: c, borderRadius: 14}} /><div style={{position: 'absolute', left: 165 + w, top: 458 + i * 250, fontFamily: SERIF, fontWeight: 700, fontSize: 68, color: C.amber}}>{lab}</div></React.Fragment>; })}
    <div style={{position: 'absolute', left: 130, top: 900, fontFamily: SANS, fontSize: 36, color: C.dim}}>One published estimate, rounded</div>
  </AbsoluteFill>);
};
const L = (a: number, e: number, title: string, k?: string, sub?: string) => ({a, e, C: Lower, title, k, sub});
const S = (a: number, e: number, k: string, big: string, sub: string) => ({a, e, C: Stat, k, big, sub});
const OV: any[] = [
  S(0.2, 4.2, 'PAKISTAN IS GETTING', '8', 'new submarines from China'),
  L(4.4, 8.5, 'Built to stay hidden for longer'), L(8.7, 11.4, 'The first is already in Karachi'), L(11.5, 13.8, 'Is India in trouble?'),
  L(13.9, 18.2, 'India’s Navy chief answers', 'THIS MONTH'), L(18.4, 23.8, '“We have always known”', 'NAVY CHIEF', 'and India is prepared'),
  L(27.4, 32.8, 'Real, hype, and one date', 'STAY TO THE END'),
  S(34.5, 39.4, 'SIGNED', '2015', '8 Hangor-class submarines from China'),
  {a: 39.5, e: 45, C: Fleet},
  L(45.1, 54.3, 'PNS Hangor is in service', 'APRIL 2026', 'Three more China-built hulls launched in 2025'),
  L(89.2, 94.3, 'The Arabian Sea'), L(94.5, 98.9, 'One boat. Position unknown.'), L(99.1, 104.6, 'Make everyone wonder', 'THE REAL WEAPON'),
  L(105, 110.8, 'A problem Pakistan would rather hide', 'BUT'),
  L(111.1, 116, 'Anti-ship missile firing reported', 'OCTOBER 2026'),
  S(119.6, 124.2, 'NUCLEAR MISSILES ON BOARD?', 'UNPROVEN', 'treat it as speculation'),
  L(131.1, 136.5, 'Designed around German engines', 'THE SNAG'), L(136.7, 139.7, 'A Chinese engine reportedly stepped in'), L(139.9, 147, 'On paper is not at sea', undefined, 'Some are still being built'),
  L(150.2, 155.5, 'Now, India’s side', 'PART TWO'),
  {a: 158, e: 165.6, C: Tonnage},
  L(165.8, 169.5, 'Tonnage does not find a quiet boat'),
  L(169.7, 178.4, 'Six Kalvari-class submarines', 'FRENCH SCORPENE DESIGN', 'The last joined in January 2025'),
  S(178.6, 184.2, 'DELIVERED', 'NO AIP', 'the feature Pakistan’s new boats have'),
  L(190.8, 193.8, 'India’s answer is in the air'),
  S(194, 198.3, 'BOEING PATROL AIRCRAFT', '12', 'P-8I hunting over the ocean'),
  L(198.4, 205, 'Sonar buoys that listen', 'HOW IT HUNTS', 'Reports in 2026: 6 more approved'),
  L(205.1, 212.4, 'MH-60R Romeo helicopters', 'FROM THE UNITED STATES', 'Built to hunt submarines'),
  L(212.6, 221.5, 'No answer? That is hype.'),
  L(221.7, 230.4, 'Shallow-water submarine hunters', 'CLOSE TO THE COAST', 'Three joined in 2026, more planned'),
  {a: 230.6, e: 238.3, C: List, k: 'Three layers', rows: [['Far out: patrol aircraft', 'P-8I', 0.3], ['Around the fleet: helicopters', 'MH-60R', 2.6], ['Near the shore: small warships', 'ASW', 4.6]]},
  L(238.5, 243.3, 'There is a hole in that net', 'BUT'), L(245.1, 249.5, 'A submarine stays. A plane goes home.'), {a: 249.7, e: 255.6, C: List, k: 'Three plans', rows: [['3 more Scorpene submarines', 'PLAN 1', 0.8], ['Project 75(I), with AIP', 'PLAN 2', 1.7], ['Nuclear attack submarines', 'PLAN 3', 2.6]]},
  L(255.8, 261, '3 more Scorpenes, built in Mumbai', 'PLAN 1', 'About ₹33,000 crore'), L(261.2, 267.2, 'Longer, more Indian, lithium batteries', 'PLAN 1', 'Still no AIP'),
  S(270.1, 274, 'FIRST BOAT AFTER SIGNING', '~6 yrs', 'awaiting Cabinet clearance'),
  L(275.6, 283.1, 'Project 75(I): six German-design boats', 'PLAN 2', 'With AIP, built with Mazagon Dock'), L(283.3, 289.6, 'Price talks reported done, not signed', 'PLAN 2'),
  S(289.8, 293.3, 'FIRST BOAT EXPECTED', '2033', 'Project 75(I)'),
  L(295, 299.5, 'Nuclear-powered attack submarines', 'PLAN 3', 'No need to surface for air'), L(299.7, 305.6, 'First two cleared in 2024', 'PLAN 3', 'Expected around the mid-2030s'),
  {a: 305.8, e: 318, C: TL, items: [['2015', 'Pakistan signs', true], ['2026', 'First Hangor in service', true], ['2028', 'Pakistan boats arriving', true], ['2033', 'India’s new AIP boat', false], ['2035+', 'India’s SSNs', false]]},
  S(318.1, 325, 'THE GAP THAT MATTERS', '5 yrs', 'quiet boats could arrive faster than India adds new ones'),
  L(325.8, 331, 'Why did it get so late?'), L(331.2, 341.6, 'India wants the technology too', undefined, 'Every clause takes time. The calendar does not wait.'),
  L(341.9, 346.8, 'India already has nuclear submarines', 'DO NOT MIX THEM UP', 'Arihant, Arighaat'), L(347, 355.7, 'Their job: nuclear deterrence', undefined, 'Not chasing Pakistani submarines'),
  {a: 355.9, e: 382.4, C: List, k: 'Real or hype?', rows: [['Pakistan is getting 8 AIP boats', 'REAL', 3.4], ['The first is in service', 'REAL', 11], ['They carry nuclear missiles', 'UNPROVEN', 14], ['India is helpless', 'HYPE', 17.5], ['India has nothing to worry about', 'HYPE', 23]]},
  L(384.5, 389.5, 'My judgement', 'ORBIS VIEW'), L(389.8, 398.2, 'A few quiet boats can tie down a big navy'),
  {a: 400.8, e: 419.9, C: List, k: 'Watch three things', rows: [['Scorpene deal cleared by Cabinet?', '1', 2.2], ['Project 75(I) signed?', '2', 4.4], ['Karachi-built boats in the water?', '3', 7]]},
  L(420.2, 429, 'In service, or only on paper?', 'ASK THIS FIRST'),
];

export const Ep10: React.FC = () => (
  <AbsoluteFill style={{background: '#050b1a'}}>
    <FontLoader />
    {(shots as any[]).map((s, i) => { const from = Math.round(s.a * F); const dur = Math.round(s.e * F) - from + 8; return <Sequence key={i} from={from} durationInFrames={dur}><Shot s={s} i={i} len={dur / F} /></Sequence>; })}
    <Sequence from={54 * F} durationInFrames={35 * F + 8}><Aip len={35} /></Sequence>
    {OV.map(({a, e, C: Comp, ...p}, i) => <Sequence key={i} from={Math.round(a * F)} durationInFrames={Math.round((e - a) * F)}><Comp {...p} len={e - a} /></Sequence>)}
    <Sequence from={429 * F} durationInFrames={14 * F}><End /></Sequence>
    {[144.5, 299].map((s) => <Sequence key={s} from={Math.round(s * F)} durationInFrames={6 * F}><Nudge /></Sequence>)}
    {[200, 372].map((s) => <Sequence key={s} from={s * F} durationInFrames={12 * F}><Qr /></Sequence>)}
    <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 50, top: 44, width: 110, height: 110, opacity: 0.95}} />
  </AbsoluteFill>
);
export const Ep10Thumb: React.FC = () => (
  <AbsoluteFill style={{background: '#050b1a'}}>
    <FontLoader />
    <Img src={staticFile('ep10/img/img05.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.2) saturate(1.15) brightness(1.2)', transform: 'scale(1.12) translateX(4%)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,11,26,.92) 0%, rgba(5,11,26,.5) 40%, transparent 62%)'}} />
    <div style={{position: 'absolute', left: 52, top: 90, fontFamily: SANS, fontWeight: 700, fontSize: 138, lineHeight: 1.04, color: '#fff', textShadow: '0 6px 30px #000'}}>PAKISTAN’S<br />SILENT<br /><span style={{color: '#ffb347'}}>SUBS</span></div>
    <div style={{position: 'absolute', left: 56, top: 565, background: '#e53529', color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 50, padding: '12px 28px', borderRadius: 12}}>India’s answer is late</div>
    <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 36, top: 32, width: 110, height: 110}} />
  </AbsoluteFill>
);
