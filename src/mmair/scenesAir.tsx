import React from 'react';
import {AbsoluteFill, Loop, OffthreadVideo, staticFile} from 'remotion';
import {Stage, ease, EO, FPS, NAVY, GOLD, RED, GREEN, ICE, WHITE, HG, BD, MN, IS, TN, Count, SegCtx, pop} from './theme';
import {Panel, Bars, BigStat, Chip, Kinetic, Icon, Source} from './parts';
import {SP} from './base';

const AIRBLUE = '#6aa6ff';
// ---------- shared pieces ----------
const ALT: Record<string, string> = {a1: 'a6', a2: 'b3', a3: 'b8', a4: 'b4', a5: 'b1', a6: 'b7', a7: 'a4', b1: 'a5', b2: 'a6', b3: 'a2', b4: 'a4', b5: 'b7', b6: 'a1', b7: 'b2', b8: 'a3'};
export const Clip: React.FC<{file: string; t: number; d: number; start?: number; dim?: number; side?: 'left' | 'bottom' | 'none'; zoom?: number}> = ({file: main, t, d, start = 0, dim = 0.3, side = 'left', zoom = 1.2}) => {
  const file = React.useContext(SegCtx) % 2 ? ALT[main] || main : main;
  const p = Math.min(1, t / Math.max(d, 1));
  const len = Math.max(30, Math.round((8 - start) * FPS) - 3);
  return (
    <AbsoluteFill style={{background: NAVY}}>
      <AbsoluteFill style={{transform: `scale(${zoom + 0.1 * p}) translate(${(p - 0.5) * -48}px, ${(p - 0.5) * -18}px)`}}>
        <Loop durationInFrames={len}>
          <OffthreadVideo src={staticFile(`mmair/${file}.mp4`)} startFrom={Math.round(start * FPS)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.1) saturate(1.1)'}} />
        </Loop>
      </AbsoluteFill>
      <AbsoluteFill style={{background: `rgba(6,10,18,${dim * 0.65})`}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(12,26,52,.30), rgba(70,46,10,.2))', mixBlendMode: 'soft-light'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,8,14,.72) 0%, rgba(5,8,14,.35) 26%, transparent 46%)'}} />
      {side === 'left' && <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,8,14,.88) 0%, rgba(5,8,14,.55) 40%, transparent 72%)'}} />}
      {side === 'bottom' && <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(5,8,14,.9) 0%, rgba(5,8,14,.4) 34%, transparent 62%)'}} />}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(0,0,0,.5) 100%)'}} />
    </AbsoluteFill>
  );
};
const Plane: React.FC<{size?: number; color?: string; rot?: number}> = ({size = 120, color = WHITE, rot = 0}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{transform: `rotate(${rot}deg)`, filter: 'drop-shadow(0 6px 18px rgba(0,0,0,.6))'}}><path d="M32 4c2 0 3 2 3 5v14l24 14v6L35 36v12l7 5v5l-10-3-10 3v-5l7-5V36L5 43v-6l24-14V9c0-3 1-5 3-5z" fill={color} /></svg>
);
const Card: React.FC<{w?: number; x: number; y: number; tilt?: number; t: number; label?: string}> = ({w = 360, x, y, tilt = -8, t, label}) => {
  const p = ease(0, 0.7, t);
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - p) * 60, width: w, height: w * 0.63, opacity: p, borderRadius: 24, transform: `rotate(${tilt}deg)`, background: 'linear-gradient(135deg,#ff4a3d,#a8140d 70%)', boxShadow: '0 40px 90px rgba(0,0,0,.6), inset 0 2px 0 rgba(255,255,255,.35)'}}>
      <div style={{position: 'absolute', left: w * 0.08, top: w * 0.14, width: w * 0.16, height: w * 0.12, borderRadius: 8, background: 'linear-gradient(135deg,#f6d77c,#b88a24)'}} />
      <div style={{position: 'absolute', left: w * 0.08, bottom: w * 0.08, fontFamily: MN, fontWeight: 700, fontSize: w * 0.07, color: 'rgba(255,255,255,.85)', letterSpacing: '0.2em'}}>{label || '•••• •••• ••••'}</div>
    </div>
  );
};
const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; t: number; at: number; color?: string; w?: number}> = ({x1, y1, x2, y2, t, at, color = GOLD, w = 6}) => {
  const p = ease(at, at + 0.6, t);
  const ex = x1 + (x2 - x1) * p, ey = y1 + (y2 - y1) * p; const ang = Math.atan2(y2 - y1, x2 - x1);
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, p * 3)}}>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray="2 14" />
      <polygon points="0,-16 28,0 0,16" fill={color} transform={`translate(${ex},${ey}) rotate(${(ang * 180) / Math.PI})`} />
      {p >= 1 && Array.from({length: 4}).map((_, k) => { const v = ((t - at) * 0.55 + k / 4) % 1; const u = v < 0.8 ? Math.pow(v / 0.8, 1.7) : 1; const hop = v < 0.8 ? 0 : Math.sin(((v - 0.8) / 0.2) * Math.PI) * 18; const cx = x1 + (x2 - x1) * u, cy = y1 + (y2 - y1) * u - Math.sin(u * Math.PI) * 70 - hop; const sq = Math.abs(Math.cos((t * 4 + k * 1.7))) * 0.75 + 0.25; return (
        <g key={k} transform={`translate(${cx},${cy}) scale(${sq},1)`} opacity={Math.min(1, v * 8, (1 - v) * 8)}>
          <circle r="26" fill="#f2c14e" stroke="#9c741c" strokeWidth="4" /><circle r="17" fill="none" stroke="#fff3c4" strokeWidth="2.5" />
          <text y="11" textAnchor="middle" fontSize="30" fontWeight={800} fill="#8a6412">$</text>
        </g>); })}
    </svg>
  );
};
const Node: React.FC<{x: number; y: number; w?: number; h?: number; title: string; sub?: string; icon: any; color?: string; t: number}> = ({x, y, w = 420, h = 440, title, sub, icon, color = GOLD, t}) => {
  const k = h < 260 ? 0.5 : h < 360 ? 0.72 : 1;
  return (
    <Panel x={x} y={y} w={w} h={h} t={t} glow={color + '55'}>
      <div style={{textAlign: 'center'}}><div style={{transform: `translateY(${Math.sin(t * 2.2 + x) * 6}px) scale(${0.6 + 0.4 * ease(0.15, 0.6, t) + Math.sin(Math.PI * ease(0.15, 0.75, t)) * 0.18})`}}><Icon k={icon} size={Math.round(150 * k)} color={color} /></div><div style={{fontFamily: HG, fontWeight: 800, fontSize: Math.round(76 * Math.max(k, 0.75)), color, marginTop: Math.round(16 * k), letterSpacing: -1.5, lineHeight: 1.05}}>{title}</div>{sub && <div style={{fontFamily: BD, fontWeight: 700, fontSize: Math.round(42 * Math.max(k, 0.85)), color: ICE, marginTop: 8}}>{sub}</div>}</div>
    </Panel>
  );
};
const Head: React.FC<{text: string; sub?: string; t: number; at?: number; y?: number; x?: number; size?: number}> = ({text, sub, t, at = 0.2, y: y0 = 200, x = 120, size: s0 = 72}) => {
  const p = ease(at, at + 0.5, t); const size = Math.round(s0 * 1.16); const y = y0 < 400 ? y0 + 70 : y0;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: p, transform: `translateX(${(1 - p) * -50}px)`, display: 'flex', gap: 18}}>
      <div style={{width: 8, background: GOLD, borderRadius: 4, boxShadow: `0 0 24px ${GOLD}`, transform: `scaleY(${ease(at, at + 0.7, t)})`, transformOrigin: 'top'}} />
      <div><div style={{fontFamily: HG, fontWeight: 800, fontSize: size, color: WHITE, letterSpacing: -2, lineHeight: 1.04, textShadow: '0 4px 30px rgba(0,0,0,.7)'}}>{text}</div>{sub && <div style={{fontFamily: BD, fontWeight: 500, fontSize: 46, color: ICE, marginTop: 10, textShadow: '0 2px 14px rgba(0,0,0,.8)'}}>{sub}</div>}</div>
    </div>
  );
};

// ---------- scenes ----------
export const Chapter: React.FC<SP & {n: number; title: string}> = ({t, n, title}) => {
  const p = ease(0, 0.6, t), q = ease(0.3, 1.0, t);
  return (
    <Stage tone="warm">
      <Clip file={['a2', 'a4', 'a6', 'a3', 'a1', 'a5', 'a7'][(n - 1) % 7]} t={t} d={4} dim={0.55} side="none" start={2} />
      <div style={{position: 'absolute', left: 140, top: 330, opacity: p}}>
        <div style={{fontFamily: MN, fontWeight: 700, fontSize: 30, letterSpacing: '0.3em', color: GOLD}}>CHAPTER</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
          <div style={{fontFamily: HG, fontWeight: 800, fontSize: 340, color: RED, lineHeight: 1, letterSpacing: -10, textShadow: '0 0 90px rgba(255,59,48,.4)', transform: `translateX(${(1 - p) * -80}px)`}}>{n}</div>
          <div style={{width: 6, height: 230, background: GOLD, transform: `scaleY(${q})`, transformOrigin: 'top'}} />
          <div style={{fontFamily: HG, fontWeight: 800, fontSize: 84, color: WHITE, maxWidth: 940, lineHeight: 1.04, letterSpacing: -2, opacity: q, transform: `translateX(${(1 - q) * 60}px)`}}>{title}</div>
        </div>
      </div>
    </Stage>
  );
};

// HOOK
export const Hook1: React.FC<SP> = ({t, d}) => (
  <Stage tone="warm">
    <Clip file="a1" t={t} d={d} side="none" dim={0.38} start={0} />
    <BigStat x={130} y={250} value="$8.2B" label="sent to Delta by one credit card company" t={t - 0.5} size={230} color={GOLD} w={1100} />
    <Chip x={130} y={640} t={t - 1.6} text="AMERICAN EXPRESS · 2025" color={RED} size={40} />
    <Panel x={1130} y={600} w={650} h={250} t={t - 6.0} glow="rgba(106,166,255,.4)">
      <div style={{fontFamily: MN, fontWeight: 700, fontSize: 24, color: AIRBLUE, letterSpacing: '0.12em'}}>ALL OF DELTA&apos;S FLYING · OPERATING CASH</div>
      <div style={{fontFamily: HG, fontWeight: 800, fontSize: 130, color: WHITE, letterSpacing: -4, ...TN}}>$8.3B</div>
    </Panel>
  </Stage>
);
export const Hook2: React.FC<SP> = ({t, d}) => (
  <Stage tone="red">
    <Clip file="a5" t={t} d={d} side="left" dim={0.3} start={0} />
    <Kinetic t={t} x={130} y={330} size={120} maxW={1100} words={[{w: 'So', at: 0.1}, {w: 'what', at: 0.4}, {w: 'did', at: 0.7}, {w: 'the', at: 0.9}, {w: 'card', at: 1.1, color: RED}, {w: 'company', at: 1.4, color: RED}, {w: 'actually', at: 1.7}, {w: 'buy?', at: 2.0, serif: true, color: GOLD}]} />
  </Stage>
);
export const Hook3: React.FC<SP> = ({t, d}) => (
  <Stage tone="warm">
    <Clip file="a4" t={t} d={d} side="left" dim={0.28} start={0} />
    <Head text="2020: an airline borrows $5B" sub="and the bank never asks about a plane" t={t} at={1.2} y={300} size={80} />
    <Chip x={130} y={640} t={t - 4.2} text="PLANES  ✕" color={RED} size={44} />
    <Chip x={460} y={640} t={t - 5.2} text="SOMETHING IN YOUR WALLET  ✓" color={GREEN} size={44} />
  </Stage>
);

// CHAPTER 1
export const C1a: React.FC<SP> = ({t, d}) => (
  <Stage tone="navy">
    <Clip file="b4" t={t} d={d} side="bottom" dim={0.2} />
    <Chip x={130} y={150} t={t - 0.2} text="JUNE 2020" color={GOLD} size={44} />
    <Head text="Flights grounded. Planes parked." t={t} at={0.5} y={800} size={74} />
  </Stage>
);
export const C1b: React.FC<SP> = ({t}) => (
  <Stage tone="navy">
    <Head text="United Airlines raises $5 billion" sub="what does it put up as collateral?" t={t} at={0.3} y={170} size={68} />
    <Panel x={200} y={470} w={620} h={360} t={t - 3.0} glow="rgba(255,59,48,.35)">
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><div style={{position: 'relative'}}><Plane size={150} /><div style={{position: 'absolute', left: -20, top: 60, width: 190, height: 8, background: RED, transform: 'rotate(-35deg)', boxShadow: '0 0 20px #f33'}} /></div><div style={{fontFamily: HG, fontWeight: 800, fontSize: 56, color: RED, marginTop: 14}}>NOT A PLANE</div></div>
    </Panel>
    <Panel x={1000} y={470} w={720} h={360} t={t - 5.2} glow="rgba(242,193,78,.5)">
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Icon k="ring" size={150} color={GOLD} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 56, color: GOLD, marginTop: 14}}>MILEAGEPLUS</div><div style={{fontFamily: BD, fontWeight: 700, fontSize: 40, color: ICE}}>the frequent flyer program</div></div>
    </Panel>
    <Arrow x1={830} y1={650} x2={990} y2={650} t={t} at={5.4} color={GOLD} />
  </Stage>
);
export const C1c: React.FC<SP> = ({t, d}) => (
  <Stage tone="warm">
    <Clip file="a6" t={t} d={d} side="left" dim={0.3} start={0} />
    <div style={{position: 'absolute', left: 130, top: 270, fontFamily: HG, fontWeight: 800, fontSize: 260, color: GOLD, letterSpacing: -8, textShadow: '0 0 70px rgba(242,193,78,.45)', ...TN}}>~$<Count to={22} start={0.3} dur={1.8} />B</div>
    <Head text="worth nearly this much" sub="the program, as described by United" t={t} at={1.0} y={600} size={72} />
    <Chip x={130} y={850} t={t - 3.0} text="UNITED · 2020 FILING" color={ICE} size={40} />
    <Chip x={640} y={850} t={t - 3.8} text="VS A $5B LOAN" color={GREEN} size={40} />
  </Stage>
);
export const C1d: React.FC<SP> = ({t, d}) => (
  <Stage tone="warm">
    <Clip file="a3" t={t} d={d} side="left" dim={0.3} start={0} />
    <Kinetic t={t} x={130} y={250} size={104} maxW={1100} words={[{w: 'Lenders', at: 0.3}, {w: 'trusted', at: 0.7}, {w: 'its', at: 1.0}, {w: 'points', at: 1.2, color: GOLD}, {w: 'more', at: 1.9}, {w: 'than', at: 2.1}, {w: 'its', at: 2.3}, {w: 'metal.', at: 2.5, color: RED, serif: true}]} />
    <Head text="How can points be worth more than planes?" t={t} at={4.6} y={640} size={64} />
    <Chip x={130} y={880} t={t - 7.0} text="POINTS  >  PLANES ?" color={GOLD} size={44} />
  </Stage>
);

// CHAPTER 2
export const C2a: React.FC<SP> = ({t}) => {
  const p = ease(0.4, 3.6, t, (x) => x);
  const x = 280 + p * 1280, y = 560 - Math.sin(p * 0.94 * Math.PI) * 220;
  return (
    <Stage tone="navy">
      <Head text="What an airline sells you" t={t} at={0.2} y={170} size={72} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}><path d="M280 560 Q960 120 1640 560" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="4" strokeDasharray="4 16" /></svg>
      <div style={{position: 'absolute', left: 240, top: 640, fontFamily: HG, fontWeight: 800, fontSize: 90, color: GOLD}}>A</div>
      <div style={{position: 'absolute', left: 1620, top: 640, fontFamily: HG, fontWeight: 800, fontSize: 90, color: GOLD}}>B</div>
      <div style={{position: 'absolute', left: x - 70, top: y - 70}}><Plane size={140} rot={90 - (p - 0.5) * 70} /></div>
      <Chip x={700} y={800} t={t - 2.4} text="ONE SEAT · A TO B" color={ICE} size={42} />
    </Stage>
  );
};
export const C2b: React.FC<SP> = ({t}) => (
  <Stage tone="navy">
    <Head text="A hard business" sub="costs that keep rising · thin margins" t={t} at={0.2} y={160} size={80} />
    {[['Fuel', 'fuel'], ['Crews', 'crowd'], ['Airports', 'tower']].map(([n, ic], i) => <Node key={i} x={160 + i * 580} y={440} w={520} h={400} title={n as string} sub="cost goes up" icon={ic} color={[RED, GOLD, AIRBLUE][i]} t={t - 0.9 - i * 1.4} />)}
    <Chip x={460} y={868} t={t - 5.9} text="ONE BAD YEAR ERASES MANY GOOD ONES" color={RED} size={40} />
  </Stage>
);
export const C2c: React.FC<SP> = ({t, d}) => (
  <Stage tone="warm">
    <Clip file="a2" t={t} d={d} side="left" dim={0.3} start={0} />
    <Chip x={130} y={170} t={t - 0.2} text="DELTA AIR LINES · 2025" color={ICE} size={38} />
    <div style={{position: 'absolute', left: 130, top: 270, fontFamily: HG, fontWeight: 800, fontSize: 250, color: GOLD, letterSpacing: -8, textShadow: '0 0 70px rgba(242,193,78,.45)', ...TN}}>$<Count to={8.2} start={0.3} dur={1.6} fmt={(n) => n.toFixed(1)} />B</div>
    <Head text="from American Express" sub="not from tickets. from a credit card company" t={t} at={2.6} y={620} size={64} />
    <Chip x={130} y={860} t={t - 5.4} text="NOT FROM TICKETS" color={RED} size={42} />
  </Stage>
);
export const C2d: React.FC<SP> = ({t}) => {
  const R = 220, C = 2 * Math.PI * R, p = ease(0.4, 2.2, t) * 0.129;
  return (
    <Stage tone="warm">
      <Head text="A big slice of the whole airline" t={t} at={0.2} y={160} size={68} />
      <svg width="600" height="600" style={{position: 'absolute', left: 300, top: 330, transform: `perspective(1200px) rotateX(${24 + Math.sin(t) * 5}deg) rotateY(${-14 + t * 2}deg)`, filter: 'drop-shadow(0 40px 40px rgba(0,0,0,.6))', overflow: 'visible'}}>
        <circle cx="300" cy="300" r={R} stroke="rgba(255,255,255,.14)" strokeWidth="60" fill="none" />
        {Array.from({length: 14}).map((_, k) => <g key={k} transform={`translate(0,${14 - k})`}><circle cx="300" cy="300" r={R} stroke="#141d2e" strokeWidth="60" fill="none" /><circle cx="300" cy="300" r={R} stroke="#7d5c14" strokeWidth="60" fill="none" strokeDasharray={`${C * p} ${C}`} transform="rotate(-90 300 300)" /></g>)}
        <circle cx="300" cy="300" r={R} stroke="#2b3852" strokeWidth="60" fill="none" />
        <circle cx="300" cy="300" r={R} stroke={GOLD} strokeWidth="60" fill="none" strokeDasharray={`${C * p} ${C}`} transform="rotate(-90 300 300)" strokeLinecap="round" />
        <text x="300" y="330" textAnchor="middle" fontFamily="HG" fontWeight={800} fontSize="130" fill="#fff">13%</text>
      </svg>
      <div style={{position: 'absolute', left: 1000, top: 400, fontFamily: HG, fontWeight: 800, fontSize: 48, color: WHITE, width: 700, lineHeight: 1.1, opacity: ease(0.8, 1.3, t)}}>of all Delta revenue</div>
      <BigStat x={1000} y={560} value="+11%" label="growth in just one year" t={t - 3.2} size={170} color={GREEN} w={760} />
    </Stage>
  );
};
export const C2e: React.FC<SP> = ({t}) => (
  <Stage tone="warm">
    <Head text="Delta expects it to keep growing" t={t} at={0.2} y={170} size={72} />
    <Bars items={[{label: '2025', v: 8.2, shown: '$8.2B', at: 0.6, color: GOLD}, {label: 'next few years (Delta forecast)', v: 10, shown: '$10B', at: 2.0, color: GREEN}]} max={10} x={460} y={400} w={1000} h={520} t={t} bw={230} />
    <Source text="Source: Delta Air Lines 2025 annual report (10-K)" t={t} />
  </Stage>
);
export const C2f: React.FC<SP> = ({t}) => (
  <Stage tone="warm">
    <Head text="Now compare it with this" t={t} at={0.2} y={150} size={70} />
    <Bars items={[{label: 'Paid by American Express', v: 8.2, shown: '$8.2B', at: 1.0, color: GOLD}, {label: 'Cash made by all Delta operations', v: 8.3, shown: '$8.3B', at: 2.8, color: AIRBLUE}]} max={9} x={300} y={400} w={1100} h={540} t={t} bw={250} />
    <Panel x={1440} y={400} w={400} h={300} t={t - 5.8} glow="rgba(255,59,48,.4)"><div style={{fontFamily: HG, fontWeight: 800, fontSize: 54, color: RED, lineHeight: 1.1}}>Almost the same size.</div><div style={{fontFamily: BD, fontWeight: 700, fontSize: 40, color: ICE, marginTop: 14}}>one partner vs the whole airline</div></Panel>
    <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0, opacity: ease(5.0, 5.2, t)}}>
      <path d="M575 372 V340 H1125 V372" fill="none" stroke={WHITE} strokeWidth="6" strokeLinecap="round" strokeDasharray="620" strokeDashoffset={620 * (1 - ease(5.0, 5.8, t))} />
      <g transform={`translate(850,340) scale(${pop(t - 5.7, 9)})`}><circle r="46" fill={RED} /><text y="20" textAnchor="middle" fontSize="62" fontWeight={800} fill="#fff">≈</text></g>
    </svg>
    <Source text="Source: Delta 2025 10-K (operating cash flow $8.3B)" t={t} />
  </Stage>
);
export const C2g: React.FC<SP> = ({t, d}) => (
  <Stage tone="warm">
    <Clip file="a2" t={t} d={d} side="left" dim={0.35} start={3} />
    <Kinetic t={t} x={130} y={310} size={118} maxW={1100} words={[{w: 'Not', at: 0.2}, {w: 'a', at: 0.4}, {w: 'side', at: 0.6}, {w: 'hustle.', at: 0.9, color: RED}, {w: 'That', at: 2.0}, {w: 'is', at: 2.2}, {w: 'the', at: 2.4}, {w: 'engine.', at: 2.7, color: GOLD, serif: true}]} />
    <Chip x={130} y={760} t={t - 4.6} text="THEY ALSO SELL SOMETHING ELSE" color={GOLD} size={40} />
  </Stage>
);
export const Rehook1: React.FC<SP> = ({t, d}) => (
  <Stage tone="red">
    <Clip file="a5" t={t} d={d} side="left" dim={0.3} start={2} />
    <Kinetic t={t} x={130} y={300} size={108} maxW={1100} words={[{w: 'What', at: 0.9}, {w: 'exactly', at: 1.2}, {w: 'does', at: 1.5}, {w: 'the', at: 1.7}, {w: 'bank', at: 1.9, color: GOLD}, {w: 'pay', at: 2.2}, {w: 'for?', at: 2.5, serif: true, color: RED}]} />
  </Stage>
);

// illustration (made-up numbers)
export const Ill1: React.FC<SP> = ({t}) => (
  <Stage tone="navy">
    <Chip x={130} y={160} t={t - 0.2} text="ILLUSTRATION · MADE-UP NUMBERS" color={RED} size={40} />
    <Head text="Imagine one card holder" sub="spending on boring things" t={t} at={0.8} y={290} size={90} />
    <Card x={1300} y={560} t={t - 1.4} tilt={-9} w={440} />
  </Stage>
);
export const Ill2: React.FC<SP> = ({t, d}) => (
  <Stage tone="navy">
    <Clip file="b1" t={t} d={d} side="left" dim={0.45} />
    <BigStat x={130} y={230} value="$1,000" unit="/ month" label="groceries · fuel · bills" t={t - 0.2} size={190} color={GOLD} w={1300} />
    {[['Groceries', 'cart'], ['Fuel', 'fuel'], ['Bills', 'bill']].map(([n, ic], i) => <Node key={i} x={160 + i * 580} y={600} w={520} h={230} title={n as string} icon={ic} color={[GREEN, RED, AIRBLUE][i]} t={t - 1.2 - i * 0.7} />)}
  </Stage>
);
export const Ill3: React.FC<SP> = ({t, d}) => (
  <Stage tone="navy">
    <Clip file="b2" t={t} d={d} side="none" dim={0.55} />
    <Head text="The bank pays the airline a little over 1¢ per mile" t={t} at={0.2} y={190} size={64} />
    <Node x={170} y={470} w={480} title="BANK" sub="gives you miles as reward" icon="bank" color={GOLD} t={t - 0.8} />
    <Node x={1250} y={470} w={480} title="AIRLINE" sub="gets the cash" icon="coin" color={GREEN} t={t - 1.6} />
    <Arrow x1={680} y1={600} x2={1220} y2={600} t={t} at={2.0} color={GREEN} w={8} />
    <div style={{position: 'absolute', left: 800, top: 520, fontFamily: MN, fontWeight: 700, fontSize: 40, color: GREEN, opacity: ease(2.6, 3.1, t)}}></div>
  </Stage>
);
export const Ill4: React.FC<SP> = ({t}) => (
  <Stage tone="warm">
    <BigStat x={130} y={220} value="A few hundred $" label="paid to the airline over a year, from one person's boring spending" t={t - 0.2} size={150} color={GOLD} w={1500} />
    <Chip x={130} y={760} t={t - 2.2} text="NOT FOR A SEAT" color={RED} size={42} />
    <Chip x={640} y={760} t={t - 3.4} text="NOTHING TO FUEL OR CARRY" color={RED} size={42} />
  </Stage>
);
export const Ill5: React.FC<SP> = ({t}) => (
  <Stage tone="warm">
    <Head text="Now multiply by millions of card holders" t={t} at={0.2} y={160} size={72} />
    <div style={{position: 'absolute', left: 0, top: 440, width: 1920, height: 640, overflow: 'hidden', perspective: 900, perspectiveOrigin: '45% 0%', maskImage: 'linear-gradient(180deg, transparent 0%, #000 22%)', WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 22%)'}}>
      <div style={{position: 'absolute', left: -300, top: 0, width: 2500, height: 1100, transform: 'rotateX(52deg)', transformOrigin: '50% 0%'}}>
        {Array.from({length: 84}).map((_, i) => { const col = i % 12, row = Math.floor(i / 12); const at = 0.5 + ((i * 37) % 84) * 0.045; const p = ease(at, at + 0.6, t); return <div key={i} style={{position: 'absolute', left: col * 205 + (row % 2) * 90, top: row * 150 + ((t * 40) % 150) - 150, width: 180, height: 114, opacity: p, borderRadius: 14, transform: `translateY(${(1 - p) * -260}px) rotate(${(1 - p) * 60 - 4}deg)`, background: 'linear-gradient(135deg,#ff5a4a,#8f100a 75%)', boxShadow: '0 22px 30px rgba(0,0,0,.6), inset 0 2px 0 rgba(255,255,255,.4)'}}><div style={{position: 'absolute', left: 16, top: 26, width: 30, height: 22, borderRadius: 4, background: 'linear-gradient(135deg,#f6d77c,#b88a24)'}} /></div>; })}
      </div>
    </div>
    <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: 34}).map((_, i) => { const u = (t * 0.34 + i * 0.137) % 1; const x0 = 140 + ((i * 263) % 1600); const x = x0 + (1520 - x0) * u * u, y = 940 - ((i * 91) % 240) - (940 - ((i * 91) % 240) - 470) * u; const sq = Math.abs(Math.cos(t * 4 + i)) * 0.75 + 0.25; return <g key={i} opacity={ease(1.4, 2.2, t) * Math.min(1, Math.sin(u * Math.PI) * 2.5)} transform={`translate(${x},${y}) scale(${sq},1)`}><circle r="22" fill="#f2c14e" stroke="#9c741c" strokeWidth="4" /><text y="9" textAnchor="middle" fontSize="26" fontWeight={800} fill="#8a6412">$</text></g>; })}
    </svg>
    <div style={{position: 'absolute', left: 1330, top: 340, width: 530, height: 230, borderRadius: 26, background: 'rgba(8,14,24,.86)', opacity: ease(3.6, 4.1, t), boxShadow: '0 30px 80px rgba(0,0,0,.6)'}} />
    <BigStat x={1380} y={380} value="billions" label="from one partner" t={t - 3.6} size={120} color={GOLD} w={500} />
  </Stage>
);
export const Ill6: React.FC<SP> = ({t, d}) => (
  <Stage tone="navy">
    <Clip file="a3" t={t} d={d} side="left" dim={0.4} start={2} />
    <Kinetic t={t} x={130} y={300} size={104} maxW={1100} words={[{w: 'No', at: 0.3, color: RED}, {w: 'extra', at: 0.6}, {w: 'seat', at: 0.9}, {w: 'to', at: 1.1}, {w: 'fill.', at: 1.3}, {w: 'Same', at: 2.2}, {w: 'money.', at: 2.5, color: GOLD, serif: true}]} />
  </Stage>
);

// CHAPTER 3
export const C3a: React.FC<SP> = ({t}) => (
  <Stage tone="warm">
    <Kinetic t={t} x={130} y={330} size={120} maxW={1500} words={[{w: 'It', at: 0.2}, {w: 'pays', at: 0.45}, {w: 'for', at: 0.7}, {w: 'miles.', at: 1.0, color: GOLD}, {w: 'In', at: 1.8}, {w: 'bulk.', at: 2.0, color: RED}, {w: 'Years', at: 2.5}, {w: 'in', at: 2.8}, {w: 'advance.', at: 3.0, serif: true, color: GOLD}]} />
  </Stage>
);
export const C3b: React.FC<SP> = ({t, d}) => (
  <Stage tone="navy">
    <Clip file="b2" t={t} d={d} side="none" dim={0.55} />
    <Head text="How it works" t={t} at={0.2} y={140} size={66} />
    <Node x={100} y={440} w={440} title="YOU" sub="spend on the card" icon="crowd" color={AIRBLUE} t={t - 0.6} />
    <Node x={740} y={440} w={440} title="BANK" sub="buys miles" icon="bank" color={GOLD} t={t - 3.7} />
    <Node x={1380} y={440} w={440} title="AIRLINE" sub="cash today" icon="coin" color={GREEN} t={t - 7.0} />
    <Arrow x1={560} y1={570} x2={720} y2={570} t={t} at={3.0} color={AIRBLUE} />
    <Arrow x1={1200} y1={570} x2={1360} y2={570} t={t} at={6.4} color={GREEN} />
    <Chip x={100} y={890} t={t - 4.2} text="BANK GIVES YOU MILES" color={GOLD} size={40} />
    <Chip x={780} y={890} t={t - 11.0} text="AIRLINE PROMISES TO FLY YOU LATER" color={ICE} size={40} />
  </Stage>
);
export const C3c: React.FC<SP> = ({t}) => (
  <Stage tone="warm">
    <Head text="Two things make this brilliant" t={t} at={0.2} y={140} size={68} />
    <Panel x={150} y={380} w={780} h={460} t={t - 1.2} glow="rgba(52,199,123,.4)"><div style={{fontFamily: MN, fontWeight: 700, fontSize: 30, color: GREEN, letterSpacing: '0.2em'}}>ONE</div><div style={{fontFamily: HG, fontWeight: 800, fontSize: 70, color: WHITE, lineHeight: 1.05, marginTop: 18}}>Paid <span style={{color: GREEN}}>before</span> it delivers anything</div><div style={{position: 'absolute', right: 34, bottom: 26, transform: `translateY(${Math.sin(t * 2) * 8}px) scale(${pop(t - 2.2, 9)}) rotate(${Math.sin(t * 1.3) * 5}deg)`, opacity: 0.95}}><Icon k="dollar" size={170} color={GREEN} /></div></Panel>
    <Panel x={990} y={380} w={780} h={460} t={t - 5.4} glow="rgba(242,193,78,.45)"><div style={{fontFamily: MN, fontWeight: 700, fontSize: 30, color: GOLD, letterSpacing: '0.2em'}}>TWO</div><div style={{fontFamily: HG, fontWeight: 800, fontSize: 70, color: WHITE, lineHeight: 1.05, marginTop: 18}}>The airline sets <span style={{color: GOLD}}>how many miles</span> a seat costs</div><div style={{position: 'absolute', right: 34, bottom: 26, transform: `translateY(${Math.sin(t * 2) * 8}px) scale(${pop(t - 6.4, 9)}) rotate(${Math.sin(t * 1.3) * 5}deg)`, opacity: 0.95}}><Icon k="key" size={170} color={GOLD} /></div></Panel>
  </Stage>
);
export const C3d: React.FC<SP> = ({t, d}) => (
  <Stage tone="navy">
    <Clip file="b7" t={t} d={d} side="none" dim={0.6} />
    <Head text="Miles you hold are a debt the airline owes" sub="year-end 2025 · balance of promises" t={t} at={0.2} y={140} size={60} />
    <Bars items={[{label: 'Delta', v: 9.3, shown: '$9.3B', at: 3.2, color: GOLD}, {label: 'American', v: 10.6, shown: '$10.6B', at: 4.6, color: AIRBLUE}, {label: 'United', v: 7.8, shown: '$7.8B', at: 5.6, color: GREEN}]} max={11} x={330} y={420} w={1260} h={520} t={t} bw={230} />
    <Source text="Source: airline 10-K filings, loyalty deferred revenue, Dec 31 2025" t={t} />
  </Stage>
);
export const C3e: React.FC<SP> = ({t, d}) => (
  <Stage tone="navy">
    <Clip file="b7" t={t} d={d} side="none" dim={0.55} />
    <Node x={200} y={380} w={640} h={330} title="BANK" sub="holds your deposits" icon="bank" color={AIRBLUE} t={t - 0.4} />
    <Node x={1080} y={380} w={640} h={330} title="AIRLINE" sub="holds your miles" icon="ring" color={GOLD} t={t - 1.6} />
    <div style={{position: 'absolute', left: 900, top: 500, fontFamily: HG, fontWeight: 800, fontSize: 90, color: WHITE, opacity: ease(2.4, 2.9, t)}}>=</div>
    <Head text="promises made, kept on the books" t={t} at={2.6} y={820} size={58} />
  </Stage>
);

// CHAPTER 4
export const C4a: React.FC<SP> = ({t, d}) => (
  <Stage tone="warm">
    <Clip file="a1" t={t} d={d} side="left" dim={0.3} start={2} />
    <Kinetic t={t} x={130} y={290} size={110} maxW={1100} words={[{w: 'If', at: 0.2}, {w: 'miles', at: 0.5, color: GOLD}, {w: 'are', at: 0.8}, {w: 'the', at: 0.95}, {w: 'product,', at: 1.1}, {w: 'what', at: 2.4}, {w: 'is', at: 2.6}, {w: 'the', at: 2.75}, {w: 'plane', at: 2.9, color: AIRBLUE}, {w: 'for?', at: 3.2, serif: true, color: RED}]} />
  </Stage>
);
export const C4b: React.FC<SP> = ({t, d}) => (
  <Stage tone="warm">
    <Clip file="b8" t={t} d={d} side="none" dim={0.55} />
    <Head text="The plane is the shop window" t={t} at={0.2} y={150} size={72} />
    {[['The seat', 'where you feel loyalty', 'crowd'], ['The cabin', 'where you pick a card', 'chip'], ['The system', 'keeps you inside', 'lock']].map(([a, b, ic], i) => <Node key={i} x={150 + i * 590} y={430} w={520} h={300} title={a} sub={b} icon={ic} color={[AIRBLUE, GOLD, RED][i]} t={t - 0.7 - i * 2.4} />)}
    <Arrow x1={700} y1={580} x2={730} y2={580} t={t} at={3.2} />
  </Stage>
);
export const C4c: React.FC<SP> = ({t, d}) => (
  <Stage tone="warm">
    <Clip file="b8" t={t} d={d} side="bottom" dim={0.3} />
    <Chip x={140} y={150} t={t - 0.3} text="THE AIRLINE SPENDS BILLIONS TO KEEP YOU IN" color={GOLD} size={40} />
    <Head text="…then sells your spending to a bank" t={t} at={2.8} y={790} size={70} />
  </Stage>
);
export const C4d: React.FC<SP> = ({t}) => (
  <Stage tone="warm">
    <Head text="Same engine, different airlines" t={t} at={0.2} y={140} size={68} />
    <Bars items={[{label: 'American · cash from card and partners', v: 6.2, shown: '$6.2B', at: 0.8, color: AIRBLUE}, {label: 'United · partner revenue', v: 3.2, shown: '$3.2B', at: 4.4, color: GREEN}]} max={7} x={340} y={400} w={1240} h={540} t={t} bw={260} />
    <Source text="Source: American and United FY2025 10-Ks" t={t} />
  </Stage>
);
export const C4e: React.FC<SP> = ({t}) => (
  <Stage tone="navy">
    <Panel x={140} y={260} w={800} h={560} t={t - 0.3} glow="rgba(255,59,48,.4)"><div style={{display: 'flex', alignItems: 'center', gap: 20}}><Icon k="warn" size={96} color={RED} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 64, color: RED}}>TICKET MONEY</div></div><div style={{fontFamily: BD, fontWeight: 700, fontSize: 50, color: WHITE, marginTop: 30, lineHeight: 1.4}}>fuel · weather · strikes · the economy</div><div style={{fontFamily: IS, fontStyle: 'italic', fontSize: 56, color: RED, marginTop: 30}}>risky</div></Panel>
    <Panel x={980} y={260} w={800} h={560} t={t - 3.6} glow="rgba(52,199,123,.4)"><div style={{display: 'flex', alignItems: 'center', gap: 20}}><Icon k="check" size={96} color={GREEN} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 64, color: GREEN}}>CARD MONEY</div></div><div style={{fontFamily: BD, fontWeight: 700, fontSize: 50, color: WHITE, marginTop: 30, lineHeight: 1.4}}>a toll on ordinary life.<br />every grocery run pays it.</div><div style={{fontFamily: IS, fontStyle: 'italic', fontSize: 56, color: GREEN, marginTop: 30}}>steady</div></Panel>
  </Stage>
);
export const C4f: React.FC<SP> = ({t, d}) => (
  <Stage tone="warm">
    <Clip file="b3" t={t} d={d} side="left" dim={0.35} />
    <Head text="Why airlines fight for premium cabins, lounges, status" t={t} at={0.3} y={250} size={64} />
    <Chip x={130} y={600} t={t - 5.0} text="LOYAL CUSTOMER" color={AIRBLUE} size={42} />
    <Chip x={130} y={700} t={t - 6.4} text="WORTH MORE AS A CARD HOLDER" color={GOLD} size={42} />
    <Chip x={130} y={800} t={t - 7.6} text="THAN AS A ONE-TIME FLYER" color={RED} size={42} />
  </Stage>
);
export const C4g: React.FC<SP> = ({t}) => (
  <Stage tone="navy">
    <Chip x={130} y={150} t={t - 0.2} text="AN EARLIER EPISODE" color={ICE} size={38} />
    <Panel x={150} y={270} w={780} h={520} t={t - 0.7} glow="rgba(52,199,123,.4)"><div style={{fontFamily: HG, fontWeight: 800, fontSize: 60, color: GREEN}}>STARBUCKS</div><div style={{fontFamily: BD, fontWeight: 700, fontSize: 56, color: WHITE, marginTop: 24, lineHeight: 1.3}}>holds your prepaid money like a bank</div><div style={{position: 'absolute', right: 34, bottom: 26, transform: `translateY(${Math.sin(t * 2) * 8}px) scale(${pop(t - 1.7, 9)}) rotate(${Math.sin(t * 1.3) * 5}deg)`, opacity: 0.95}}><Icon k="coin" size={170} color={GREEN} /></div></Panel>
    <Panel x={990} y={270} w={780} h={520} t={t - 4.4} glow="rgba(242,193,78,.5)"><div style={{fontFamily: HG, fontWeight: 800, fontSize: 60, color: GOLD}}>AIRLINES</div><div style={{fontFamily: BD, fontWeight: 700, fontSize: 56, color: WHITE, marginTop: 24, lineHeight: 1.3}}>sell your <span style={{color: GOLD}}>future spending</span> to a bank, and take the cash today</div><div style={{position: 'absolute', right: 34, bottom: 26, transform: `translateY(${Math.sin(t * 2) * 8}px) scale(${pop(t - 5.4, 9)}) rotate(${Math.sin(t * 1.3) * 5}deg)`, opacity: 0.95}}><Icon k="bank" size={170} color={GOLD} /></div></Panel>
  </Stage>
);
export const Rehook2: React.FC<SP> = ({t, d}) => (
  <Stage tone="red">
    <Clip file="a4" t={t} d={d} side="left" dim={0.35} start={4} />
    <Kinetic t={t} x={130} y={300} size={104} maxW={1100} words={[{w: 'Why', at: 0.2}, {w: 'did', at: 0.4}, {w: 'the', at: 0.55}, {w: 'bad', at: 0.7, color: RED}, {w: 'year', at: 0.95, color: RED}, {w: 'of', at: 1.1}, {w: '2020', at: 1.3, color: GOLD}, {w: 'prove', at: 1.8}, {w: 'it?', at: 2.1, serif: true, color: GOLD}]} />
  </Stage>
);

// CHAPTER 5
export const C5a: React.FC<SP> = ({t}) => {
  const w = 1100, h = 420, X = (p: number) => 280 + p * w;
  const flights = (p: number) => 1 - 0.8 * Math.min(1, Math.max(0, (p - 0.25) / 0.2)) + 0.5 * Math.max(0, (p - 0.7) / 0.3) * 0.7;
  const cards = (p: number) => 0.9 + 0.1 * Math.sin(p * 8) * 0.4;
  const mk = (fn: (p: number) => number) => Array.from({length: 61}).map((_, i) => { const p = i / 60; return `${X(p)},${560 + (1 - fn(p)) * h * 0.8}`; }).join(' ');
  const prog = ease(0.6, 4.2, t, (x) => x);
  return (
    <Stage tone="navy">
      <Chip x={130} y={150} t={t - 0.2} text="ILLUSTRATION · NOT REAL DATA" color={RED} size={36} />
      <Head text="2020: the flying stopped" sub="the spending did not" t={t} at={0.5} y={210} size={68} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <clipPath id="c5"><rect x="260" y="500" width={w * prog + 40} height="500" /></clipPath>
        {[0, 1, 2, 3].map((i) => <line key={i} x1="280" x2="1380" y1={560 + i * 100} y2={560 + i * 100} stroke="rgba(255,255,255,.14)" strokeWidth="2" />)}
        <circle cx={X(prog)} cy={560 + (1 - flights(prog)) * h * 0.8} r={16 * pop(t - 0.6)} fill={RED} />
        <circle cx={X(prog)} cy={560 + (1 - cards(prog)) * h * 0.8} r={16 * pop(t - 0.6)} fill={GREEN} />
        <g clipPath="url(#c5)"><polyline points={mk(flights)} fill="none" stroke={RED} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 18px ${RED})`}} /><polyline points={mk(cards)} fill="none" stroke={GREEN} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 18px ${GREEN})`}} /></g>
        <text x="1400" y="725" fill={RED} fontFamily="HG" fontWeight={800} fontSize="40" opacity={ease(2.5, 3, t)}>flying</text>
        <text x="1400" y="610" fill={GREEN} fontFamily="HG" fontWeight={800} fontSize="40" opacity={ease(4, 4.5, t)}>card spending</text>
      </svg>
    </Stage>
  );
};
export const C5b: React.FC<SP> = ({t}) => (
  <Stage tone="warm">
    <Node x={160} y={400} w={500} h={300} title="CARD SPENDING" sub="kept coming in" icon="chip" color={GREEN} t={t - 0.3} />
    <Arrow x1={680} y1={550} x2={880} y2={550} t={t} at={1.5} color={GOLD} />
    <Node x={900} y={400} w={500} h={300} title="MILES SOLD" sub="a steady stream" icon="coin" color={GOLD} t={t - 1.0} />
    <Arrow x1={1420} y1={550} x2={1480} y2={550} t={t} at={3.0} color={GOLD} />
    <BigStat x={1480} y={430} value="$5B" label="borrowed" t={t - 3.4} size={130} color={WHITE} w={420} />
  </Stage>
);
export const C5c: React.FC<SP> = ({t, d}) => (
  <Stage tone="navy">
    <Clip file="a5" t={t} d={d} side="left" dim={0.3} start={3} />
    <Kinetic t={t} x={130} y={270} size={100} maxW={1100} words={[{w: 'A', at: 0.2}, {w: 'flight', at: 0.45}, {w: 'can', at: 0.7}, {w: 'be', at: 0.85}, {w: 'cancelled.', at: 1.0, color: RED}, {w: 'A', at: 2.6}, {w: 'card', at: 2.8}, {w: 'swipe', at: 3.1, color: GREEN}, {w: 'at', at: 3.4}, {w: 'the', at: 3.5}, {w: 'supermarket', at: 3.7}, {w: 'cannot', at: 4.2}, {w: 'be', at: 4.4}, {w: 'grounded.', at: 4.6, serif: true, color: GOLD}]} />
  </Stage>
);
export const C5d: React.FC<SP> = ({t}) => (
  <Stage tone="navy">
    <Panel x={140} y={260} w={800} h={560} t={t - 0.3} glow="rgba(106,166,255,.4)"><div style={{display: 'flex', alignItems: 'center', gap: 24}}><Plane size={100} color={AIRBLUE} rot={90} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 56, color: AIRBLUE}}>MOVES THINGS</div></div><div style={{fontFamily: BD, fontWeight: 700, fontSize: 52, color: WHITE, marginTop: 36, lineHeight: 1.35}}>exposed to fuel and weather</div><div style={{position: 'absolute', right: 34, bottom: 26, transform: `translateY(${Math.sin(t * 2) * 8}px) scale(${pop(t - 1.3, 9)}) rotate(${Math.sin(t * 1.3) * 5}deg)`, opacity: 0.95}}><Icon k="fuel" size={170} color={AIRBLUE} /></div></Panel>
    <Panel x={980} y={260} w={800} h={560} t={t - 5.4} glow="rgba(242,193,78,.5)"><div style={{display: 'flex', alignItems: 'center', gap: 24}}><Icon k="coin" size={100} color={GOLD} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 56, color: GOLD}}>COLLECTS FEES ON HABITS</div></div><div style={{fontFamily: BD, fontWeight: 700, fontSize: 52, color: WHITE, marginTop: 36, lineHeight: 1.35}}>exposed to how often you spend</div><div style={{position: 'absolute', right: 34, bottom: 26, transform: `translateY(${Math.sin(t * 2) * 8}px) scale(${pop(t - 6.4, 9)}) rotate(${Math.sin(t * 1.3) * 5}deg)`, opacity: 0.95}}><Icon k="cart" size={170} color={GOLD} /></div></Panel>
  </Stage>
);

// CHAPTER 6
export const C6a: React.FC<SP> = ({t}) => (
  <Stage tone="red">
    <Kinetic t={t} x={130} y={270} size={120} maxW={1500} words={[{w: 'Not', at: 0.2}, {w: 'free', at: 0.5}, {w: 'money.', at: 0.8, color: GOLD}, {w: 'Three', at: 1.8}, {w: 'risks.', at: 2.1, color: RED, serif: true}]} />
    {[1, 2, 3].map((n, i) => <div key={n} style={{position: 'absolute', left: 140 + i * 160, top: 620, width: 130, height: 130, borderRadius: 65, background: 'rgba(255,59,48,.18)', border: `3px solid ${RED}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HG, fontWeight: 800, fontSize: 80, color: RED, opacity: ease(2.2 + i * 0.3, 2.7 + i * 0.3, t)}}>{n}</div>)}
  </Stage>
);
export const C6b: React.FC<SP> = ({t}) => {
  const R = 190, C = 2 * Math.PI * R, p = ease(0.8, 2.4, t) * 0.12;
  return (
    <Stage tone="red">
      <Chip x={130} y={150} t={t - 0.2} text="RISK 1 · MILES ARE A PROMISE" color={RED} size={40} />
      <Head text="The airline writes the rules" t={t} at={0.4} y={230} size={74} />
      <svg width="520" height="520" style={{position: 'absolute', left: 170, top: 400, transform: `perspective(1100px) rotateX(${34 + Math.sin(t) * 4}deg) rotateZ(${-6 + t * 1.2}deg)`, filter: 'drop-shadow(0 30px 30px rgba(0,0,0,.6))', overflow: 'visible'}}>
        <circle cx="260" cy="260" r={R} stroke="rgba(255,255,255,.14)" strokeWidth="56" fill="none" />
        {Array.from({length: 14}).map((_, k) => <g key={k} transform={`translate(0,${14 - k})`}><circle cx="260" cy="260" r={R} stroke="#141d2e" strokeWidth="56" fill="none" /><circle cx="260" cy="260" r={R} stroke="#7a120c" strokeWidth="56" fill="none" strokeDasharray={`${C * p} ${C}`} transform="rotate(-90 260 260)" /></g>)}
        <circle cx="260" cy="260" r={R} stroke="#2b3852" strokeWidth="56" fill="none" />
        <circle cx="260" cy="260" r={R} stroke={RED} strokeWidth="56" fill="none" strokeDasharray={`${C * p} ${C}`} transform="rotate(-90 260 260)" strokeLinecap="round" />
        <text x="260" y="290" textAnchor="middle" fontFamily="HG" fontWeight={800} fontSize="110" fill="#fff">12%</text>
      </svg>
      <div style={{position: 'absolute', left: 760, top: 470, width: 960, fontFamily: HG, fontWeight: 800, fontSize: 56, color: WHITE, lineHeight: 1.12, opacity: ease(1.4, 2, t)}}>of the miles Delta flew in 2025 were <span style={{color: RED}}>award travel</span></div>
      <BigStat x={760} y={680} value={<Count to={35} start={3.4} dur={1.4} />} unit="million free tickets" label="Delta, 2025" t={t - 3.4} size={150} color={GOLD} w={1100} />
    </Stage>
  );
};
export const C6c: React.FC<SP> = ({t, d}) => (
  <Stage tone="red">
    <Clip file="b6" t={t} d={d} side="none" dim={0.55} />
    <Chip x={130} y={150} t={t - 0.2} text="FEBRUARY 2015" color={GOLD} size={42} />
    <Head text="Delta removed its published award chart" sub="nobody could see in advance what a ticket costs in miles" t={t} at={0.5} y={230} size={64} />
    <Panel x={260} y={505} w={1400} h={330} t={t - 1.0} glow="rgba(255,59,48,.3)">
      {[['Domestic', '25,000'], ['Europe', '60,000'], ['Asia', '75,000']].map(([a, b], i) => <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontFamily: MN, fontWeight: 700, fontSize: 40, color: WHITE, padding: '14px 40px', opacity: 1 - ease(4.5 + i * 0.3, 5.0 + i * 0.3, t), transform: `translateX(${ease(4.5 + i * 0.3, 5.4 + i * 0.3, t) * 400}px)`}}><span>{a}</span><span style={{color: GOLD}}>{b}</span></div>)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: HG, fontWeight: 800, fontSize: 90, color: RED, opacity: ease(5.2, 5.8, t)}}>? ? ?</div>
    </Panel>
    <Chip x={380} y={866} t={t - 8.0} text="your points did not disappear. the price tag did." color={GOLD} size={40} />
    <Source text="Illustrative table. Source for the change: Skift, Feb 2015" t={t} />
  </Stage>
);
export const C6d: React.FC<SP> = ({t}) => (
  <Stage tone="red">
    <Chip x={130} y={150} t={t - 0.2} text="RISK 2 · ONE PARTNER" color={RED} size={40} />
    <Head text="The deal is concentrated" sub="if the bank deal worsens, the engine slows" t={t} at={0.4} y={230} size={72} />
    <BigStat x={130} y={560} value="$8B" label="Delta's cash from a single partner" t={t - 3.4} size={200} color={GOLD} w={1100} />
    <div style={{position: 'absolute', left: 1180, top: 480, opacity: ease(4.0, 4.6, t)}}><Node x={0} y={0} w={520} h={340} title="ONE BANK" sub="holds the whole engine" icon="bank" color={RED} t={t - 4.0} /></div>
  </Stage>
);
export const C6e: React.FC<SP> = ({t}) => (
  <Stage tone="red">
    <Chip x={130} y={150} t={t - 0.2} text="RISK 3 · DEBT ON MILES" color={RED} size={40} />
    <Head text="Lenders hold a claim on the thing that makes the profit" t={t} at={0.4} y={230} size={64} />
    <Node x={170} y={540} w={480} h={290} title="LENDER" icon="bank" color={AIRBLUE} t={t - 1.4} />
    <Node x={1240} y={540} w={480} h={290} title="MILES ENGINE" icon="ring" color={GOLD} t={t - 2.6} />
    <Arrow x1={670} y1={680} x2={1220} y2={680} t={t} at={3.2} color={RED} w={8} />
    <div style={{position: 'absolute', left: 800, top: 590, fontFamily: HG, fontWeight: 800, fontSize: 40, color: RED, opacity: ease(3.8, 4.3, t)}}>CLAIM</div>
  </Stage>
);
export const C6f: React.FC<SP> = ({t}) => (
  <Stage tone="navy">
    <div style={{position: 'absolute', left: 130, top: 190}}><Icon k="warn" size={130} color={GOLD} /></div>
    <Kinetic t={t} x={330} y={190} size={78} maxW={1400} words={[{w: 'Be', at: 0.3}, {w: 'careful.', at: 0.5, color: GOLD}, {w: 'This', at: 1.6}, {w: 'does', at: 1.8}, {w: 'not', at: 2.0, color: RED}, {w: 'mean', at: 2.2}, {w: 'airlines', at: 2.4}, {w: 'are', at: 2.7}, {w: 'a', at: 2.8}, {w: 'safe', at: 2.9}, {w: 'business', at: 3.1}, {w: 'or', at: 3.5}, {w: 'a', at: 3.6}, {w: 'good', at: 3.7}, {w: 'stock.', at: 3.9, serif: true, color: RED}]} />
    <Chip x={330} y={700} t={t - 5.4} text="AN EXPLANATION, NOT ADVICE" color={ICE} size={44} />
  </Stage>
);
export const C6g: React.FC<SP> = ({t, d}) => (
  <Stage tone="navy">
    <Clip file="b5" t={t} d={d} side="none" dim={0.55} />
    <Chip x={130} y={150} t={t - 0.2} text="CHECK IT YOURSELF" color={GOLD} size={40} />
    <Head text="Every U.S. airline publishes this in its annual report" t={t} at={0.4} y={230} size={60} />
    {[['loyalty program', 'what miles are owed'], ['deferred revenue', 'the pile of promises'], ['payments from American Express', 'the cash from the bank']].map(([a, b], i) => <Panel key={i} x={130 + i * 590} y={520} w={540} h={330} t={t - 5.2 - i * 1.6} glow="rgba(242,193,78,.4)"><div style={{fontFamily: MN, fontWeight: 700, fontSize: 26, color: GOLD, letterSpacing: '0.2em'}}>{String(i + 1).padStart(2, '0')}</div><div style={{fontFamily: HG, fontWeight: 800, fontSize: 48, color: WHITE, marginTop: 12, lineHeight: 1.05}}>{a}</div><div style={{fontFamily: BD, fontWeight: 700, fontSize: 40, color: ICE, marginTop: 14}}>{b}</div></Panel>)}
  </Stage>
);

// CHAPTER 7
export const C7a: React.FC<SP> = ({t}) => (
  <Stage tone="warm">
    <Card x={1240} y={560} t={t - 1.4} tilt={9} w={520} label="YOUR CARD" />
    <Kinetic t={t} x={130} y={290} size={118} maxW={1500} words={[{w: 'You', at: 0.2}, {w: 'do', at: 0.4}, {w: 'not', at: 0.55}, {w: 'need', at: 0.7}, {w: 'to', at: 0.85}, {w: 'quit', at: 1.0}, {w: 'your', at: 1.2}, {w: 'card.', at: 1.4, color: GOLD}, {w: 'You', at: 2.4}, {w: 'need', at: 2.6}, {w: 'to', at: 2.75}, {w: 'know', at: 2.9}, {w: 'the', at: 3.05}, {w: 'game.', at: 3.2, color: RED, serif: true}]} />
  </Stage>
);
export const C7b: React.FC<SP> = ({t}) => (
  <Stage tone="warm">
    <Card x={160} y={330} t={t - 0.3} tilt={-8} w={560} label="YOU = PRODUCT" />
    <Kinetic t={t} x={860} y={300} size={90} maxW={900} words={[{w: 'Miles', at: 0.4}, {w: 'are', at: 0.7}, {w: 'not', at: 0.85, color: RED}, {w: 'free.', at: 1.0, color: RED}, {w: 'You', at: 2.0}, {w: 'are', at: 2.2}, {w: 'the', at: 2.3}, {w: 'product', at: 2.5, color: GOLD}, {w: 'being', at: 2.9}, {w: 'sold.', at: 3.1, serif: true, color: GOLD}]} />
    <Chip x={860} y={760} t={t - 3.9} text="THE SWIPE IS THE PRICE" color={GOLD} size={44} />
  </Stage>
);
export const C7c: React.FC<SP> = ({t}) => (
  <Stage tone="warm">
    <Head text="The simple rule" t={t} at={0.2} y={130} size={72} />
    {[['Use the card for spending you planned anyway', 0.6], ['Pay it in full', 2.4], ['Treat points as a small discount, never a reason to spend more', 3.6]].map(([txt, at], i) => <Panel key={i} x={150} y={290 + i * 210} w={1620} h={170} t={t - (at as number)} glow="rgba(52,199,123,.35)" pad={30}><div style={{display: 'flex', alignItems: 'center', gap: 28}}><Icon k="check" size={78} color={GREEN} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 52, color: WHITE, letterSpacing: -1, lineHeight: 1.05}}>{txt}</div></div></Panel>)}
  </Stage>
);
export const Close1: React.FC<SP> = ({t, d}) => (
  <Stage tone="warm">
    <Clip file="a6" t={t} d={d} side="left" dim={0.3} start={0} />
    <Chip x={130} y={150} t={t - 0.2} text="REMEMBER THE LOAN" color={GOLD} size={42} />
    <Kinetic t={t} x={130} y={260} size={100} maxW={1100} words={[{w: 'The', at: 1.0}, {w: 'bank', at: 1.2}, {w: 'did', at: 1.4}, {w: 'not', at: 1.55, color: RED}, {w: 'want', at: 1.7}, {w: 'the', at: 1.9}, {w: 'planes.', at: 2.1, color: RED}, {w: 'It', at: 3.8}, {w: 'wanted', at: 4.0}, {w: 'the', at: 4.2}, {w: 'habit.', at: 4.4, color: GOLD, serif: true}]} />
  </Stage>
);
export const Close2: React.FC<SP> = ({t, d}) => (
  <Stage tone="warm">
    <Clip file="a7" t={t} d={d} side="bottom" dim={0.2} start={0} />
    <Head text="The real aircraft" sub="millions of people swiping a card for groceries" t={t} at={0.4} y={720} size={84} />
    <Chip x={140} y={150} t={t - 6.0} text="NEXT TIME YOU BOARD A PLANE, REMEMBER WHO ELSE IS IN THE BUSINESS" color={GOLD} size={36} />
  </Stage>
);
export const FollowShare: React.FC<SP> = ({t}) => {
  const SE = require('./scenesE');
  return (
    <Stage tone="warm">
      <Kinetic t={t} x={0} y={170} size={100} maxW={1920} align="center" words={[{w: 'Follow', at: 3.0, color: RED}, {w: 'Money', at: 3.3}, {w: 'Machine', at: 3.5, color: RED}, {w: 'and', at: 3.8}, {w: 'share', at: 4.0, color: AIRBLUE}, {w: 'this', at: 4.2}]} />
      <div style={{position: 'absolute', left: 360, top: 480}}><SE.SubButton t={t} at={4.8} scale={1.15} /></div>
      <div style={{position: 'absolute', left: 1210, top: 478}}><SE.ShareButton t={t} at={5.6} /></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', fontFamily: BD, fontWeight: 700, fontSize: 42, color: ICE, opacity: ease(6.0, 6.6, t)}}>…with the friend who always chases miles</div>
    </Stage>
  );
};
export const NextWeek: React.FC<SP> = ({t}) => (
  <Stage tone="warm">
    {['bank', 'cart', 'lock'].map((k, i) => <Panel key={k} x={260 + i * 500} y={600} w={400} h={300} t={t - 3.0 - i * 0.35} glow="rgba(242,193,78,.4)"><div style={{textAlign: 'center'}}><Icon k={k as any} size={160} color={[AIRBLUE, GREEN, GOLD][i]} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 70, color: WHITE}}>?</div></div></Panel>)}
    <Chip x={130} y={160} t={t - 0.2} text="NEXT WEEK" color={GOLD} size={42} />
    <Kinetic t={t} x={130} y={300} size={110} maxW={1600} words={[{w: 'Another', at: 0.4}, {w: 'company.', at: 0.8}, {w: 'Another', at: 1.8}, {w: 'hidden', at: 2.1, color: RED}, {w: 'profit', at: 2.4, color: GOLD}, {w: 'engine.', at: 2.7, serif: true, color: GOLD}]} />
  </Stage>
);
