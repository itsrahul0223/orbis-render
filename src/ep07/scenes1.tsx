import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Bg, Earth, Sat, Missile, Trail, Title, Chip, Stamp, Counter, Card, Src, C, SERIF, SANS, ease, clamp, useL, mix, rng} from './kit7';

const orbit = (s: number, cx: number, cy: number, rx: number, ry: number, sp: number, ph = 0): [number, number] => [cx + Math.cos(s * sp + ph) * rx, cy + Math.sin(s * sp + ph) * ry];

// HOOK A: satellite over earth, question
export const HookA: React.FC = () => {
  const s = useL(); const [x, y] = orbit(s, 960, 1500, 1120, 880, 0.18, -1.9);
  return (
    <AbsoluteFill><Bg /><Earth cy={1500} R={1100} /><svg width={1920} height={1080} style={{position: 'absolute'}}><circle cx={960} cy={1500} r={1000} fill="none" stroke={C.blue} strokeOpacity={0.18} strokeDasharray="4 12" /><Sat x={x} y={y} s={0.9} rot={Math.sin(s) * 8} /></svg>
      <Title k="Orbis Report" t="Is there a weapon above your head right now?" x={120} y={190} w={1250} size={96} /></AbsoluteFill>
  );
};
// HOOK B: missile rises, satellite fires, result unknown
export const HookB: React.FC = () => {
  const s = useL(); const mp = ease(0, 6, s, Easing.inOut(Easing.quad)); const mx = mix(1180, 980, mp), my = mix(1060, 360, mp);
  const fire = ease(3.2, 4.6, s); const px = mix(560, mx, fire), py = mix(300, my, fire);
  return (
    <AbsoluteFill><Bg /><Earth cy={1560} R={1100} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <Trail pts={[[1180, 1060], [mx, my]]} />
        <Sat x={560} y={300} s={0.8} label="" />
        {fire > 0 && fire < 1 && <><line x1={560} y1={310} x2={px} y2={py} stroke={C.red} strokeWidth={4} strokeOpacity={0.5} /><circle cx={px} cy={py} r={9} fill="#fff" /><circle cx={px} cy={py} r={26} fill={C.red} opacity={0.4} /></>}
        <Missile x={mx} y={my} s={0.8} rot={-8 * (1 - mp)} />
        {fire >= 1 && <circle cx={mx} cy={my} r={30 + 160 * ease(4.6, 6.4, s)} fill="none" stroke={C.amber} strokeWidth={3} strokeOpacity={1 - ease(4.6, 6.6, s)} />}
      </svg>
      <div style={{position: 'absolute', left: 1180, top: 460, fontFamily: SERIF, fontWeight: 600, fontSize: 230, color: C.ice, opacity: ease(5.2, 6.4, s) * 0.9, textShadow: '0 0 60px rgba(255,255,255,.35)'}}>?</div>
      <Title k="Reported test · Last October" t="Fired from space. Did it hit?" x={120} y={760} w={1000} size={78} t0={0.4} />
    </AbsoluteFill>
  );
};
export const HookC: React.FC = () => (
  <AbsoluteFill><Bg /><Earth cy={1700} R={1200} />
    <Title k="Orbis Report · Space weapons" t="The new race above our heads" x={120} y={190} w={1500} size={110} />
    <Chip x={120} y={560} t="What really happened" c={C.cyan} t0={1.2} size={34} /><Chip x={120} y={660} t="What is only rumour" c={C.amber} t0={2.2} size={34} /><Chip x={120} y={760} t="What India should do" c={C.green} t0={3.2} size={34} />
  </AbsoluteFill>
);
// CH1: Shiyan-33 shot, unknown result, sources
export const Ch1A: React.FC = () => {
  const s = useL(); const mp = ease(0.5, 9, s, Easing.inOut(Easing.quad)); const mx = mix(1500, 1180, mp), my = mix(1080, 420, mp);
  const fire = ease(5, 6.6, s); const px = mix(620, 1130, fire) , py = mix(300, 520, fire);
  return (
    <AbsoluteFill><Bg /><Earth cy={1600} R={1100} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <Trail pts={[[1500, 1080], [mx, my]]} /><Sat x={620} y={300} s={0.95} label="SHIYAN-33" />
        {fire > 0 && fire < 1 && <><circle cx={px} cy={py} r={10} fill="#fff" /><circle cx={px} cy={py} r={30} fill={C.red} opacity={0.35} /></>}
        <Missile x={mx} y={my} s={0.7} rot={-12} />
      </svg>
      <Card x={1180} y={140} w={640} h={230} t0={1.2}><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: C.cyan}}>REUTERS EXCLUSIVE</div><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 60, color: C.ice, marginTop: 10, lineHeight: 1.1}}>Satellite fires at a missile launched from Earth</div></Card>
      <Src t="Source: Reuters report, December 2026 · three anonymous sources" />
    </AbsoluteFill>
  );
};
export const Ch1B: React.FC = () => {
  const s = useL();
  return (
    <AbsoluteFill><Bg tone="amber" /><Earth cy={1700} R={1100} glow="#ffb347" />
      <Title k="What we know" t="Result: unknown" x={120} y={150} w={1100} size={130} color={C.amber} />
      <Card x={120} y={470} w={760} h={250} t0={0.8} c={C.amber}><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: C.amber}}>CHINA SAYS</div><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 60, color: C.ice, marginTop: 12, lineHeight: 1.12}}>"Scientific experiments about the space environment"</div></Card>
      <Card x={960} y={470} w={760} h={250} t0={1.6} c={C.red}><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: C.red}}>NOT PROVEN</div><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 60, color: C.ice, marginTop: 12, lineHeight: 1.12}}>Reuters could not confirm if the shot hit</div></Card>
      <Stamp x={1180} y={800} t="Unverified" c={C.red} t0={3} />
    </AbsoluteFill>
  );
};
// CH2: satellites go quiet
const Ico: React.FC<{x: number; y: number; k: string; t: string; off: number}> = ({x, y, k, t, off}) => {
  const s = useL(); const d = ease(off, off + 0.9, s); const on = 1 - d;
  const col = on > 0.5 ? C.cyan : '#44506a';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 300, textAlign: 'center'}}>
      <svg width={150} height={150} viewBox="0 0 150 150" style={{filter: on > 0.5 ? `drop-shadow(0 0 22px ${C.cyan})` : 'none'}}>
        <rect x={6} y={6} width={138} height={138} rx={32} fill="rgba(10,22,48,.8)" stroke={col} strokeWidth={4} />
        {k === 'map' && <><path d="M75 35 Q105 35 105 65 Q105 85 75 118 Q45 85 45 65 Q45 35 75 35Z" fill={col} /><circle cx={75} cy={65} r={12} fill="#0a1630" /></>}
        {k === 'pay' && <><rect x={32} y={48} width={86} height={56} rx={8} fill={col} /><rect x={32} y={60} width={86} height={12} fill="#0a1630" /></>}
        {k === 'wx' && <><circle cx={60} cy={62} r={20} fill={col} /><path d="M50 108 Q38 108 40 94 Q42 82 56 84 Q60 66 82 70 Q104 70 104 92 Q114 96 108 108Z" fill={col} /></>}
        {k === 'farm' && <><path d="M75 118 L75 58 M75 80 Q55 78 50 56 Q70 56 75 80 M75 70 Q95 68 100 46 Q80 46 75 70" stroke={col} strokeWidth={8} fill="none" strokeLinecap="round" /></>}
        {k === 'army' && <><path d="M75 30 L110 44 L110 76 Q110 104 75 120 Q40 104 40 76 L40 44Z" fill={col} /><path d="M75 52 L82 70 L100 70 L86 80 L92 98 L75 88 L58 98 L64 80 L50 70 L68 70Z" fill="#0a1630" /></>}
      </svg>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 3, color: col, marginTop: 14, textTransform: 'uppercase'}}>{t}</div>
      {on < 0.5 && <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 22, color: C.red, letterSpacing: 4, marginTop: 6}}>NO SIGNAL</div>}
    </div>
  );
};
export const Ch2A: React.FC = () => (
  <AbsoluteFill><Bg /><Title k="If every satellite went quiet" t="Your day would stop" x={120} y={110} w={1500} size={96} />
    <Ico x={150} y={400} k="map" t="Phone maps" off={4} /><Ico x={500} y={400} k="pay" t="Card payments" off={6} /><Ico x={850} y={400} k="wx" t="Weather alerts" off={8} /><Ico x={1200} y={400} k="farm" t="Rain forecasts" off={10} /><Ico x={1550} y={400} k="army" t="Armies" off={12.5} />
    <Chip x={620} y={820} t="Missiles, drones and ships find their way by satellite" c={C.amber} t0={12.8} size={30} />
  </AbsoluteFill>
);
export const Ch2B: React.FC = () => {
  const s = useL(); const r = rng(9); const sats = Array.from({length: 18}, (_, i) => ({a: r() * 6.28, rr: 260 + r() * 260, sp: 0.1 + r() * 0.2}));
  return (
    <AbsoluteFill><Bg tone="red" />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <circle cx={1320} cy={540} r={140} fill="#0e2d5a" stroke={C.blue} strokeWidth={2} />
        {sats.map((q, i) => { const a = q.a + s * q.sp; const x = 1320 + Math.cos(a) * q.rr, y = 540 + Math.sin(a) * q.rr * 0.7; const hit = ease(1.2 + i * 0.18, 1.7 + i * 0.18, s); return <g key={i}><circle cx={x} cy={y} r={8} fill={hit > 0.5 ? C.red : C.cyan} />{hit > 0.5 && hit < 1 && <circle cx={x} cy={y} r={30 * hit} fill="none" stroke={C.red} />}</g>; })}
        <circle cx={1320} cy={540} r={60 + 20 * Math.sin(s * 3)} fill="none" stroke={C.red} strokeWidth={3} strokeOpacity={0.6} />
      </svg>
      <Title k="The soft spot" t="Hit the satellites. Never cross a border." x={120} y={300} w={820} size={86} />
    </AbsoluteFill>
  );
};
