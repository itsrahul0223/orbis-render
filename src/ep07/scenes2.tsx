import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Bg, Earth, Sat, Missile, Trail, Title, Chip, Stamp, Counter, Card, Src, C, SERIF, SANS, ease, clamp, useL, mix, rng} from './kit7';

// CH3A: ASAT timeline, ground launches
export const Ch3A: React.FC = () => {
  const s = useL(); const ev = [{y: '2007', c: 'China'}, {y: '2008', c: 'USA'}, {y: '2019', c: 'India'}, {y: '2021', c: 'Russia'}];
  return (
    <AbsoluteFill><Bg /><Earth cy={1650} R={1150} />
      <Title k="Ground-launched anti-satellite tests" t="Four countries have done it" x={120} y={100} w={1500} size={84} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <line x1={200} y1={640} x2={1720} y2={640} stroke={C.line} strokeWidth={3} />
        {ev.map((e, i) => { const x = 300 + i * 440; const p = ease(2 + i * 2, 2.8 + i * 2, s); return <g key={i} opacity={p}><line x1={x} y1={640} x2={x} y2={mix(640, 330, p)} stroke={C.red} strokeWidth={4} strokeDasharray="3 10" /><Missile x={x} y={mix(640, 330, p)} s={0.5} rot={0} flame={0.6} /><circle cx={x} cy={640} r={12} fill={C.cyan} /><text x={x} y={700} textAnchor="middle" fill={C.ice} fontFamily={SERIF} fontWeight={600} fontSize={64}>{e.y}</text><text x={x} y={750} textAnchor="middle" fill={C.cyan} fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={5}>{e.c.toUpperCase()}</text></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
export const Ch3B: React.FC = () => {
  const s = useL(); const a = s * 0.25;
  return (
    <AbsoluteFill><Bg tone="red" /><Earth cy={1650} R={1150} glow="#ff6a5a" />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <circle cx={960} cy={1650} r={1010} fill="none" stroke={C.red} strokeOpacity={0.3} strokeDasharray="4 12" />
        {[0, 1, 2].map((k) => <Sat key={k} x={960 + Math.cos(a - 1.9 + k * 0.5) * 1010} y={1650 + Math.sin(a - 1.9 + k * 0.5) * 1010} s={0.45} glow={k === 1 ? C.red : C.blue} />)}
        <g transform={`translate(${960 + Math.cos(a - 1.4) * 1010},${1650 + Math.sin(a - 1.4) * 1010})`}><circle r={70 + 10 * Math.sin(s * 4)} fill={C.red} opacity={0.12} /></g>
      </svg>
      <Title k="A weapon that already sits in orbit" t="It waits. Then it moves." x={120} y={100} w={1100} size={92} />
      <Chip x={120} y={460} t="No launch needed" c={C.red} t0={2.5} /><Chip x={120} y={560} t="Can wait for years" c={C.amber} t0={4.2} /><Chip x={120} y={660} t="1 orbit test worries more than 10 from the ground" c={C.cyan} t0={7} size={26} />
    </AbsoluteFill>
  );
};
// CH4: Golden dome price
export const Ch4A: React.FC = () => {
  const s = useL();
  return (
    <AbsoluteFill><Bg /><Title k="Golden Dome · announced May 2025" t="The first promise" x={120} y={100} w={1000} size={90} />
      <Counter x={120} y={380} from={0} to={175} t0={0.6} t1={3} pre="$" post="B" size={190} color={C.cyan} />
      <div style={{position: 'absolute', left: 130, top: 610, fontFamily: SANS, fontWeight: 600, fontSize: 34, color: C.dim, opacity: ease(2.4, 3.2, s)}}>in about three years</div>
      <Counter x={1000} y={380} from={175} to={185} t0={6} t1={8} pre="$" post="B" size={190} color={C.amber} />
      <div style={{position: 'absolute', left: 1010, top: 610, fontFamily: SANS, fontWeight: 600, fontSize: 34, color: C.dim, opacity: ease(6.4, 7.2, s)}}>official figure a year later</div>
      <svg width={1920} height={1080} style={{position: 'absolute'}}><path d="M840 470 L980 470" stroke={C.dim} strokeWidth={3} markerEnd="url(#a)" opacity={ease(5, 5.8, s)} /></svg>
    </AbsoluteFill>
  );
};
export const Ch4B: React.FC = () => {
  const s = useL(); const g = ease(0.6, 3.6, s, Easing.inOut(Easing.cubic));
  return (
    <AbsoluteFill><Bg tone="red" /><Title k="US Congressional Budget Office · 20 years" t="The independent price tag" x={120} y={90} w={1500} size={80} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {[{l: 'White House claim', v: 175, c: C.cyan}, {l: 'CBO estimate 2025', v: 542, c: C.amber}, {l: 'CBO estimate 2026', v: 1200, c: C.red}].map((b, i) => { const w = (b.v / 1200) * 1200 * g; return <g key={i}><rect x={520} y={330 + i * 160} width={w} height={90} rx={14} fill={b.c} opacity={0.88} /><text x={500} y={390 + i * 160} textAnchor="end" fill={C.ice} fontFamily={SANS} fontWeight={600} fontSize={30}>{b.l}</text><text x={540 + w} y={392 + i * 160} fill={C.ice} fontFamily={SERIF} fontWeight={600} fontSize={60}>{Math.round(b.v * g).toLocaleString('en-US')}B</text></g>; })}
      </svg>
      <Chip x={520} y={850} t="More than double its own estimate from a year before" c={C.red} t0={4.2} size={28} />
    </AbsoluteFill>
  );
};
export const Ch4C: React.FC = () => {
  const s = useL(); const r = rng(21); const dots = Array.from({length: 420}, () => ({a: r() * 6.28, rr: 520 + r() * 330, ph: r()}));
  const n = Math.round(420 * ease(0.4, 5, s));
  return (
    <AbsoluteFill><Bg /><Earth cy={1700} R={1050} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {dots.slice(0, n).map((d, i) => { const a = d.a + s * 0.03; return <circle key={i} cx={960 + Math.cos(a) * (d.rr + 520)} cy={1700 + Math.sin(a) * (d.rr + 520) * 0.99} r={3.4} fill={C.cyan} opacity={0.85} />; })}
      </svg>
      <Counter x={120} y={150} from={0} to={7800} t0={0.4} t1={5} size={170} color={C.cyan} />
      <div style={{position: 'absolute', left: 126, top: 340, fontFamily: SANS, fontWeight: 700, fontSize: 34, letterSpacing: 4, color: C.ice}}>SATELLITES, TO STOP JUST 10 MISSILES</div>
      <Src t="Source: CBO notional system, near-polar low orbit, boost phase" />
    </AbsoluteFill>
  );
};
export const Ch4D: React.FC = () => {
  const s = useL(); const a = s * 0.5;
  return (
    <AbsoluteFill><Bg /><Earth cy={1750} R={1050} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <Missile x={960} y={mix(1000, 480, ease(0, 10, s))} s={0.8} flame={ease(0, 1, s)} />
        {Array.from({length: 7}, (_, i) => { const th = a + i * 0.9; const x = 960 + Math.cos(th) * 700, y = 560 + Math.sin(th) * 160 - 120; const near = Math.abs(x - 960) < 220; return <g key={i}><Sat x={x} y={y} s={0.4} glow={near ? C.green : C.blue} />{near && <line x1={x} y1={y} x2={960} y2={mix(1000, 480, ease(0, 10, s))} stroke={C.green} strokeOpacity={0.5} strokeDasharray="4 8" />}</g>; })}
      </svg>
      <Title k="Why so many?" t="Satellites move fast. Only a few are overhead." x={120} y={90} w={900} size={74} />
      <Chip x={120} y={760} t="Hit it in its first minutes, while the engine burns" c={C.amber} t0={2} size={28} />
    </AbsoluteFill>
  );
};
// CH5 limits
export const Ch5A: React.FC = () => {
  const s = useL();
  return (
    <AbsoluteFill><Bg /><Title k="But wait" t="Is a shield in space really the answer?" x={120} y={380} w={1500} size={110} />
    </AbsoluteFill>
  );
};
export const Ch5B: React.FC = () => {
  const s = useL();
  return (
    <AbsoluteFill><Bg tone="red" /><Title k="CBO verdict" t="Engage is not defeat" x={120} y={90} w={1500} size={100} />
      <Card x={120} y={420} w={780} h={330} t0={0.6} c={C.green}><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: C.green}}>SMALL ATTACKER</div><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 66, color: C.ice, marginTop: 14}}>Can be handled</div><div style={{marginTop: 24, fontFamily: SANS, fontSize: 34, color: C.dim}}>e.g. a regional adversary</div></Card>
      <Card x={1020} y={420} w={780} h={330} t0={2} c={C.red}><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: C.red}}>BIG POWER</div><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 66, color: C.ice, marginTop: 14}}>Can overwhelm it</div><div style={{marginTop: 24, fontFamily: SANS, fontSize: 34, color: C.dim}}>China or Russia</div></Card>
      <Src t="Source: US Congressional Budget Office, 2026 report on Golden Dome" />
    </AbsoluteFill>
  );
};
export const Ch5C: React.FC = () => {
  const s = useL(); const r = rng(33);
  const decoys = Array.from({length: 14}, () => ({x: 420 + r() * 700, y: 300 + r() * 380, p: r() * 6}));
  const real = 5;
  return (
    <AbsoluteFill><Bg /><svg width={1920} height={1080} style={{position: 'absolute'}}>
      {decoys.map((d, i) => <g key={i} transform={`translate(${d.x + Math.sin(s + d.p) * 12},${d.y + Math.cos(s * 0.8 + d.p) * 10})`}><path d="M0 -26 L12 12 L-12 12Z" fill={i === real ? C.red : '#8fbcff'} opacity={i === real ? 1 : 0.65} /></g>)}
      <circle cx={decoys[real].x} cy={decoys[real].y} r={46 + 8 * Math.sin(s * 4)} fill="none" stroke={C.red} strokeWidth={3} opacity={ease(3, 4, s)} />
    </svg>
      <Title k="Scientists warn" t="Real warheads hide among decoys" x={1180} y={300} w={640} size={70} />
      <Chip x={1180} y={640} t="Which one is real?" c={C.amber} t0={1.4} />
    </AbsoluteFill>
  );
};
export const Ch5D: React.FC = () => {
  const s = useL();
  return (
    <AbsoluteFill><Bg tone="red" /><svg width={1920} height={1080} style={{position: 'absolute'}}>
      {[0, 1].map((side) => Array.from({length: 4}, (_, i) => { const y = 380 + i * 90; const dir = side === 0 ? 1 : -1; const p = ease(1 + i * 0.5 + side * 0.4, 1 + i * 0.5 + 2, s); const x = side === 0 ? mix(250, 800, p) : mix(1670, 1120, p); return <g key={side + '-' + i}><Missile x={x} y={y} s={0.35} rot={90 * dir} flame={0.5} /></g>; }))}
      <path d="M960 330 L960 770 M880 440 Q960 330 1040 440 M860 560 L1060 560" stroke="none" />
    </svg>
      <Title k="The race" t="A shield makes rivals build more missiles" x={300} y={760} w={1400} size={64} />
      <Chip x={820} y={140} t="Arms race" c={C.red} t0={0.6} size={40} />
    </AbsoluteFill>
  );
};
