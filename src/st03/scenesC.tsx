import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, Easing, interpolate, Img} from 'remotion';
import {C, W, H, HEAD, BODY, Bg, Kinetic, Glass, Counter, Chip, Rocket, BarRow, Label, Arrow, SubPill, useLocal, ez, pop, tw, sS, clampO} from './kit';
import {Globe, IndiaMap, SRI, KULA} from './maps';
import type {SP} from './scenesA';

const clip = (n: string, from = 0, scale = 1.04) => <OffthreadVideo src={staticFile(`st03/clips/${n}.mp4`)} startFrom={Math.round(from * 30)} muted style={{width: W, height: H, objectFit: 'cover', transform: `scale(${scale})`}} />;
const T = (re: string, a: number, n = 0) => tw(re, a - 0.3, n);
const SriLankaPt: [number, number] = [80.7, 7.5];

export const PolarOrbit: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tPoles = T('poles', a);
  const R = 300, cx = 1250, cy = 560;
  return (
    <AbsoluteFill><Bg t={abs} hue={-8} />
      <Kinetic words={[['One more', a + 0.1], ['problem.', T('problem', a)]]} abs={abs} size={100} x={110} y={150} align="left" hl={[1]} />
      <div style={{position: 'absolute', left: cx - R, top: cy - R, width: R * 2, height: R * 2}}><Globe size={R * 2} rot={t * 12} tilt={-8} /></div>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <ellipse cx={cx} cy={cy} rx={R * 0.32} ry={R * 1.45} fill="none" stroke={C.amber} strokeWidth={5} strokeDasharray="16 12" opacity={ez(tPoles - 0.3, tPoles + 0.7, abs)} />
        <g opacity={ez(tPoles, tPoles + 0.5, abs)}><circle cx={cx + Math.cos(t * 1.7) * R * 0.32} cy={cy + Math.sin(t * 1.7) * R * 1.45} r={16} fill={C.amber} /><circle cx={cx + Math.cos(t * 1.7) * R * 0.32} cy={cy + Math.sin(t * 1.7) * R * 1.45} r={36} fill={C.amber} opacity={0.25} /></g>
      </svg>
      <Label x={110} y={420} text="Some satellites must go" at={tPoles - 0.4} abs={abs} size={58} weight={600} />
      <Label x={110} y={500} text="over the poles," at={tPoles} abs={abs} size={78} weight={700} font={HEAD} color={C.amber} />
      <Label x={110} y={610} text="north to south" at={T('north', a)} abs={abs} size={78} weight={700} font={HEAD} />
      <Label x={110} y={800} text="to scan the whole Earth" at={T('scan', a)} abs={abs} size={52} color={C.teal} weight={600} />
    </AbsoluteFill>
  );
};

export const SriLanka: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tCross = T('cross', a);
  return (
    <AbsoluteFill><Bg t={abs} />
      <IndiaMap w={W} h={H} center={[80, 11]} scale={2.9}>{(P) => {
        const [x, y] = P(SRI); const [sx, sy] = P([80.2, 5.5]); const p = ez(a + 0.3, tCross + 0.6, abs);
        return <g><line x1={x} y1={y} x2={x + (sx - x) * p} y2={y + (sy - y) * p} stroke={C.red} strokeWidth={8} strokeDasharray="18 12" />
          <circle cx={x} cy={y} r={13} fill={C.amber} stroke="#fff" strokeWidth={3} />
          <g opacity={ez(tCross, tCross + 0.5, abs)} transform={`translate(${P(SriLankaPt)[0]},${P(SriLankaPt)[1]})`}><circle r={44} fill="none" stroke={C.red} strokeWidth={9} /><line x1={-30} y1={-30} x2={30} y2={30} stroke={C.red} strokeWidth={9} /><line x1={30} y1={-30} x2={-30} y2={30} stroke={C.red} strokeWidth={9} /></g></g>;
      }}</IndiaMap>
      <Chip x={1330} y={330} text="Sriharikota" at={a + 0.2} abs={abs} color={C.amber} size={40} />
      <Chip x={1100} y={760} text="Sri Lanka" at={T('Lanka', a)} abs={abs} color={C.red} size={44} />
      <Label x={110} y={120} text="Straight south…" at={T('straight', a)} abs={abs} size={86} font={HEAD} weight={700} />
      <Label x={110} y={230} text="…would cross Sri Lanka." at={tCross} abs={abs} size={70} color={C.red} font={HEAD} weight={700} />
    </AbsoluteFill>
  );
};

export const Dogleg: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tDog = T('dogleg', a), tBend = T('bends', a);
  return (
    <AbsoluteFill><Bg t={abs} />
      <IndiaMap w={W} h={H} center={[82, 10.5]} scale={2.9}>{(P) => {
        const s = P(SRI), m = P([84.6, 12.2]), e = P([84.5, 9.2]), f = P([84.2, 4.2]), g = P([83.4, 1.6]);
        const pts = [s, m, e, f, g]; const p = ez(tDog, b - 0.3, abs, Easing.inOut(Easing.cubic));
        const d = `M${pts[0][0]} ${pts[0][1]} C${m[0] + 90} ${m[1] - 20} ${e[0] + 140} ${e[1] - 40} ${e[0]} ${e[1]} S${f[0]} ${f[1]} ${g[0]} ${g[1]}`;
        return <g><path d={d} stroke={C.amber} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
          <circle cx={s[0]} cy={s[1]} r={13} fill={C.amber} stroke="#fff" strokeWidth={3} /></g>;
      }}</IndiaMap>
      <Kinetic words={[['A trick called', a + 0.1], ['a dogleg', tDog]]} abs={abs} size={96} x={110} y={110} align="left" hl={[1]} />
      <Label x={110} y={250} text="East first, then bend…" at={T('east', a)} abs={abs} size={52} color={C.teal} weight={700} />
      <Label x={110} y={320} text="…and slide past the island." at={tBend + 0.5} abs={abs} size={52} color={C.ice} weight={700} />
      <div style={{position: 'absolute', right: 70, bottom: 150, width: 560, height: 315, borderRadius: 22, overflow: 'hidden', border: `3px solid ${C.amber}`, boxShadow: '0 20px 60px rgba(0,0,0,0.6)', opacity: ez(tBend, tBend + 0.4, abs)}}>
        <OffthreadVideo src={staticFile('st03/clips/c5_bend.mp4')} startFrom={30} muted style={{width: 560, height: 315, objectFit: 'cover'}} />
      </div>
    </AbsoluteFill>
  );
};

export const BendCost: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tFuel = T('fuel', a, 0), tPay = T('payload', a);
  return (
    <AbsoluteFill><Bg t={abs} hue={10} />
      <Kinetic words={[['The bend', a + 0.05], ['costs fuel.', tFuel]]} abs={abs} size={110} y={120} hl={[1]} />
      <Glass x={190} y={420} w={640} h={400}><div style={{padding: '34px 44px', fontFamily: HEAD, fontWeight: 700, color: C.ice}}><div style={{fontFamily: BODY, fontSize: 34, color: C.dim, letterSpacing: 3}}>FUEL</div><div style={{fontSize: 120, color: C.red, marginTop: 14}}>+ MORE</div><div style={{height: 44, marginTop: 28, borderRadius: 22, background: 'rgba(255,255,255,0.08)', overflow: 'hidden'}}><div style={{width: `${60 + ez(tFuel, tFuel + 1, abs) * 30}%`, height: '100%', background: C.red}} /></div></div></Glass>
      <div style={{position: 'absolute', left: 880, top: 560, fontFamily: HEAD, fontWeight: 700, fontSize: 120, color: C.amber, opacity: ez(tPay - 0.4, tPay, abs)}}>=</div>
      <Glass x={1090} y={420} w={640} h={400} style={{opacity: ez(tPay - 0.2, tPay + 0.4, abs)}}><div style={{padding: '34px 44px', fontFamily: HEAD, fontWeight: 700, color: C.ice}}><div style={{fontFamily: BODY, fontSize: 34, color: C.dim, letterSpacing: 3}}>PAYLOAD (THE SATELLITE)</div><div style={{fontSize: 120, color: C.amber, marginTop: 14}}>− LESS</div><div style={{height: 44, marginTop: 28, borderRadius: 22, background: 'rgba(255,255,255,0.08)', overflow: 'hidden'}}><div style={{width: `${80 - ez(tPay, tPay + 1, abs) * 35}%`, height: '100%', background: C.amber}} /></div></div></Glass>
    </AbsoluteFill>
  );
};

export const BigSmall: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tSmall = T('small', a, 1);
  return (
    <AbsoluteFill><Bg t={abs} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x="0" y="870" width={W} height="210" fill="#0b2347" />
        <Rocket x={560} y={620} h={420} flame={0} t={abs} /><Rocket x={1360} y={730} h={200} flame={0} t={abs} />
      </svg>
      <Label x={560} y={170} text="Big rocket" at={a + 0.1} abs={abs} size={60} align="center" font={HEAD} weight={700} />
      <Chip x={560} y={290} text="Bend cost: small" at={a + 0.5} abs={abs} color={C.green} size={44} />
      <Label x={1360} y={440} text="Small rocket" at={tSmall - 0.4} abs={abs} size={60} align="center" font={HEAD} weight={700} />
      <Chip x={1360} y={560} text="Bend cost: it hurts" at={tSmall} abs={abs} color={C.red} size={44} />
    </AbsoluteFill>
  );
};

export const Spaceport: React.FC<SP & {phase: 'new' | 'straight'}> = ({a, b, phase}) => {
  const t = useLocal(), abs = a + t;
  const tSite = T('Kulasekarapattinam', a), tSouth = T('south', a);
  return (
    <AbsoluteFill><Bg t={abs} hue={6} />
      <IndiaMap w={W} h={H} center={[79.5, 9.5]} scale={3.0}>{(P) => {
        const s = P(SRI), k = P(KULA); const down = P([78.2, 1.5]); const pulse = (t * 1.3) % 1;
        const p = ez(tSouth, b - 0.2, abs);
        return <g>
          <circle cx={s[0]} cy={s[1]} r={11} fill={C.dim} />
          <circle cx={k[0]} cy={k[1]} r={14 + pulse * 56} fill="none" stroke={C.green} strokeWidth={4 * (1 - pulse)} /><circle cx={k[0]} cy={k[1]} r={14} fill={C.green} stroke="#fff" strokeWidth={3} />
          {phase === 'straight' && <Arrow x1={k[0]} y1={k[1]} x2={down[0]} y2={down[1]} p={p} color={C.green} w={10} />}
        </g>;
      }}</IndiaMap>
      <Kinetic words={[['A second launch site', a + 0.1]]} abs={abs} size={76} x={110} y={120} align="left" hl={[0]} />
      {phase === 'new' && <><Chip x={1050} y={700} text="Kulasekarapattinam" at={tSite} abs={abs} color={C.green} size={44} /><Label x={110} y={240} text="Southern tip of Tamil Nadu" at={T('southern', a)} abs={abs} size={54} color={C.teal} weight={700} /></>}
      {phase === 'straight' && <><Label x={110} y={240} text="Small rockets (SSLV)" at={T('small', a)} abs={abs} size={58} color={C.teal} weight={700} /><Label x={110} y={330} text="Straight south, over the sea." at={tSouth} abs={abs} size={58} color={C.green} weight={700} /><Chip x={1470} y={880} text="No dogleg needed" at={T('dogleg', a)} abs={abs} color={C.green} size={46} /></>}
    </AbsoluteFill>
  );
};

export const CruelQ: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill><Bg t={abs} hue={20} />
      <Kinetic words={[['Why does a', a + 0.1], ['small', T('small', a)], ['speed gain', T('speed', a)], ['matter so much?', T('matter', a)]]} abs={abs} size={104} y={250} hl={[1]} gap={26} />
      <Label x={0} y={640} text="A CRUEL RULE OF ROCKETRY" at={T('cruel', a)} abs={abs} size={64} color={C.amber} weight={700} font={HEAD} align="center" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 750, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 200, color: C.red, opacity: 0.14 + 0.1 * Math.sin(abs * 4)}}>!</div>
    </AbsoluteFill>
  );
};

export const CarryFuel: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tBurn = T('burn', a);
  return (
    <AbsoluteFill><Bg t={abs} hue={-5} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x="0" y="880" width={W} height="200" fill="#0b2347" />
        <Rocket x={560} y={640} h={400} flame={ez(tBurn, tBurn + 1, abs)} t={abs} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={760 + i * 30} y={560 - i * 20} width={150 + i * 25} height={140} rx="14" fill={C.amber} opacity={0.2 + (ez(a + 0.4 + i * 0.5, a + 0.9 + i * 0.5, abs)) * 0.7} />)}
      </svg>
      <Label x={1000} y={170} text="Carry the fuel…" at={a + 0.2} abs={abs} size={84} font={HEAD} weight={700} />
      <Label x={1000} y={290} text="…then burn fuel to lift that fuel." at={tBurn} abs={abs} size={58} color={C.amber} weight={700} />
      <Chip x={1280} y={800} text="Weight needs fuel. Fuel is weight." at={tBurn + 1.2} abs={abs} color={C.red} size={40} />
    </AbsoluteFill>
  );
};

export const Heavier: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tNot = T('Not', a, 0);
  const rows: [string, number, string][] = [['Rocket with a little more speed budget', 100, C.teal], ['Rocket with a lot more speed budget', 100, C.red]];
  const p1 = ez(a + 0.4, a + 2.0, abs), p2 = ez(a + 1.2, a + 3.0, abs);
  return (
    <AbsoluteFill><Bg t={abs} />
      <Kinetic words={[['Every extra bit of speed', a + 0.1], ['makes the rocket much heavier', T('heavier', a)]]} abs={abs} size={70} y={110} hl={[1]} gap={24} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x="260" y="880" width="1400" height="14" fill={C.line} />
        <rect x="360" y={880 - 200 * p1} width="280" height={200 * p1} rx="18" fill={C.teal} /><rect x="760" y={880 - 330 * p2} width="280" height={330 * p2} rx="18" fill={C.amber} />
        <rect x="1160" y={880 - 560 * ez(tNot - 0.2, tNot + 1.2, abs)} width="280" height={560 * ez(tNot - 0.2, tNot + 1.2, abs)} rx="18" fill={C.red} />
      </svg>
      <Label x={500} y={915} text="+100 m/s" at={a + 0.4} abs={abs} size={40} align="center" color={C.teal} weight={700} />
      <Label x={900} y={915} text="+200 m/s" at={a + 1.2} abs={abs} size={40} align="center" color={C.amber} weight={700} />
      <Label x={1300} y={915} text="+300 m/s" at={tNot - 0.2} abs={abs} size={40} align="center" color={C.red} weight={700} />
      <Label x={1560} y={500} text="Not a little heavier." at={tNot} abs={abs} size={54} weight={700} font={HEAD} color={C.red} />
    </AbsoluteFill>
  );
};

export const Reverse: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tAway = T('away', a), tSat = T('satellite', a, 0);
  const p = ez(tAway, tAway + 1.6, abs, Easing.inOut(Easing.cubic));
  return (
    <AbsoluteFill><Bg t={abs} hue={14} />
      <Kinetic words={[['The reverse is also true.', a + 0.1]]} abs={abs} size={72} y={110} hl={[0]} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x="260" y="880" width="1400" height="14" fill={C.line} />
        <rect x="360" y={880 - 560 * (1 - p * 0.55)} width="280" height={560 * (1 - p * 0.55)} rx="18" fill={C.red} opacity="0.9" />
        <text x="500" y={880 - 560 * (1 - p * 0.55) - 24} textAnchor="middle" fontFamily={HEAD} fontWeight="700" fontSize="44" fill={C.ice}>weight</text>
        <g transform={`translate(1080,${700 - p * 220}) scale(${0.5 + p * 0.9})`} opacity={ez(tAway, tAway + 0.7, abs)}>
          <rect x="-70" y="-60" width="140" height="120" rx="14" fill="#dfe6f3" /><rect x="-210" y="-20" width="130" height="40" fill="#2a6adf" /><rect x="80" y="-20" width="130" height="40" fill="#2a6adf" /><circle cx="0" cy="0" r="26" fill={C.amber} /></g>
      </svg>
      <Label x={110} y={230} text="Take away a few hundred m/s…" at={tAway - 0.4} abs={abs} size={54} weight={700} color={C.teal} />
      <Label x={1080} y={870} text="…free weight for the SATELLITE" at={tSat} abs={abs} size={52} align="center" weight={700} color={C.amber} />
    </AbsoluteFill>
  );
};

export const Walkway: React.FC<SP & {mode: 'run' | 'end'}> = ({a, b, mode}) => {
  const t = useLocal(), abs = a + t;
  const run = mode === 'run' ? (t * 150) % 4000 : 0;
  const px = mode === 'run' ? 300 + ez(a, b, abs, Easing.linear) * 1100 : 300 + ez(a, a + 2, abs) * 1100 + ez(a + 1, b, abs, Easing.linear) * 280;
  return (
    <AbsoluteFill><Bg t={abs} hue={-10} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x="140" y="640" width="1640" height="60" rx="30" fill="#24324f" />
        {Array.from({length: 30}, (_, i) => <line key={i} x1={150 + ((i * 60 + t * 180) % 1620)} y1={655} x2={150 + ((i * 60 + t * 180) % 1620) + 28} y2={655} stroke={C.teal} strokeWidth={6} opacity={0.7} />)}
        <g transform={`translate(${px},0)`}><circle cx="0" cy="470" r="34" fill="#f2c9a0" /><rect x="-26" y="506" width="52" height="86" rx="18" fill={C.amber} /><rect x="-26" y="580" width="22" height="60" fill="#2d4b86" transform={`rotate(${Math.sin(t * 9) * 18} -15 580)`} /><rect x="4" y="580" width="22" height="60" fill="#2d4b86" transform={`rotate(${-Math.sin(t * 9) * 18} 15 580)`} /></g>
        {mode === 'end' && <g><rect x="1700" y="560" width="14" height="140" fill="#fff" /><rect x="1700" y="560" width="14" height="70" fill="#111" /></g>}
      </svg>
      {mode === 'run' && <><Label x={110} y={130} text="A runner on a moving walkway" at={a + 0.1} abs={abs} size={72} font={HEAD} weight={700} /><Chip x={960} y={770} text="The walkway helps for free" at={T('moving', a) + 0.8} abs={abs} color={C.teal} size={42} /></>}
      {mode === 'end' && <><Label x={110} y={130} text="The walkway doesn't run the race for you…" at={a + 0.1} abs={abs} size={58} font={HEAD} weight={700} /><Label x={110} y={880} text="…but you reach the end sooner, with energy to spare." at={T('reach', a)} abs={abs} size={54} color={C.amber} weight={700} /></>}
    </AbsoluteFill>
  );
};

/** budget: stacked bar 7.8 + 1.5 losses = 9.3-9.5 total, then the 450 slice */
export const Budget: React.FC<SP & {phase: 'title' | 'gravity' | 'losses' | 'bill' | 'slice'}> = ({a, b, phase}) => {
  const t = useLocal(), abs = a + t;
  const X = 150, Wd = 1620, k = Wd / 9.6;
  const tReach = T('Reaching', a), t15 = T('^1\\.5|roughly', a), t95 = T('^9\\.5', a);
  const base = ez(a + 0.4, a + 2.0, abs);
  const loss = phase === 'title' || phase === 'gravity' ? 0 : ez(a + 0.3, a + 1.8, abs);
  const lossShown = phase === 'bill' || phase === 'slice' ? 1 : loss;
  const sliceP = phase === 'slice' ? ez(a + 0.4, a + 1.4, abs) : 0;
  return (
    <AbsoluteFill><Bg t={abs} hue={phase === 'gravity' ? -10 : 8} />
      <Label x={110} y={110} text={phase === 'title' ? 'The real budget' : phase === 'gravity' ? 'The climb fights back' : phase === 'losses' ? 'Gravity + air = losses' : phase === 'bill' ? 'The real bill: about 9.5 km/s' : 'Where the gift fits'} at={a + 0.1} abs={abs} size={86} font={HEAD} weight={700} />
      <div style={{position: 'absolute', left: X, top: 520, width: Wd, height: 130, borderRadius: 20, background: 'rgba(255,255,255,0.06)', border: `2px solid ${C.line}`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, height: '100%', width: 7.8 * k * base, background: `linear-gradient(90deg, ${C.blue}66, ${C.blue})`}} />
        <div style={{position: 'absolute', left: 7.8 * k, top: 0, height: '100%', width: 1.7 * k * lossShown, background: `linear-gradient(90deg, ${C.red}, #ff8a5c)`}} />
        {phase === 'slice' && <div style={{position: 'absolute', left: 0, top: 0, height: '100%', width: 0.45 * k * sliceP, background: C.amber, boxShadow: `0 0 40px ${C.amber}`}} />}
      </div>
      <Label x={X} y={690} text="7.8 km/s  orbit speed" at={a + 0.6} abs={abs} size={44} color={C.blue} weight={700} />
      {(phase !== 'title' && phase !== 'gravity') && <Label x={X + 7.8 * k} y={690} text="+1.5 losses" at={a + 0.8} abs={abs} size={44} color={C.red} weight={700} />}
      {phase === 'slice' && <Label x={X} y={800} text="450 m/s: a real slice, with zero fuel" at={a + 1.2} abs={abs} size={60} color={C.amber} weight={700} font={HEAD} />}
      {phase === 'gravity' && <svg width={W} height={H} style={{position: 'absolute'}}><Rocket x={960} y={300 - Math.sin(t * 2) * 8} h={150} flame={1} t={abs} /><Arrow x1={960} y1={430} x2={960} y2={500} p={ez(a + 0.3, a + 1.2, abs)} color={C.red} w={9} /></svg>}
    </AbsoluteFill>
  );
};

export const Gravity: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tAir = T('Air', a);
  return (
    <AbsoluteFill><Bg t={abs} hue={-12} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x="0" y="900" width={W} height="180" fill="#0b2347" />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={1050 - ((t * 500 + i * 120) % 900) * 0.0 + (i - 4) * 50} y1={220 + ((t * 600 + i * 140) % 700)} x2={1050 + (i - 4) * 50} y2={260 + ((t * 600 + i * 140) % 700)} stroke="#cfe2ff" strokeWidth="3" opacity={ez(tAir - 0.3, tAir + 0.6, abs) * 0.5} />)}
        <Rocket x={960} y={560 - Math.sin(t * 3) * 5} h={340} flame={1} t={abs} />
        <Arrow x1={960} y1={720} x2={960} y2={880} p={ez(a + 0.3, a + 1.2, abs)} color={C.red} w={14} />
        <Arrow x1={1160} y1={300} x2={1160} y2={520} p={ez(tAir, tAir + 1, abs)} color={C.blue} w={14} />
      </svg>
      <Label x={1010} y={780} text="Gravity pulls it back" at={a + 0.3} abs={abs} size={52} color={C.red} weight={700} />
      <Label x={1230} y={380} text="Air pushes against it" at={tAir} abs={abs} size={52} color={C.blue} weight={700} />
    </AbsoluteFill>
  );
};

export const Cricket: React.FC<SP & {mode: 'bowler' | 'earth'}> = ({a, b, mode}) => {
  const t = useLocal(), abs = a + t;
  const tRel = T('releases', a), tEarth = T('Earth', a);
  const run = ez(a, tRel, abs, Easing.in(Easing.quad));
  const bx = 220 + run * 760;
  const ball = ez(tRel, tRel + 1.6, abs, Easing.linear);
  return (
    <AbsoluteFill><Bg t={abs} hue={-6} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x="0" y="780" width={W} height="300" fill="#12452f" /><rect x="260" y="800" width="1400" height="90" fill="#caa56a" opacity="0.7" />
        {mode === 'bowler' && <g>
          <g transform={`translate(${bx},0)`}><circle cx="0" cy="430" r="36" fill="#f2c9a0" /><rect x="-28" y="468" width="56" height="130" rx="20" fill={C.blue} /><rect x="-26" y="590" width="22" height="100" fill="#fff" transform={`rotate(${Math.sin(t * 12) * 22} -15 590)`} /><rect x="4" y="590" width="22" height="100" fill="#fff" transform={`rotate(${-Math.sin(t * 12) * 22} 15 590)`} /></g>
          <circle cx={bx + 40 + ball * 640} cy={470 + ball * 190 - Math.sin(ball * Math.PI) * 70} r={16} fill={C.red} opacity={abs >= tRel ? 1 : 0} />
          <g transform="translate(1620,0)"><circle cx="0" cy="470" r="32" fill="#f2c9a0" /><rect x="-26" y="502" width="52" height="120" rx="18" fill={C.teal} /></g></g>}
        {mode === 'earth' && <g transform="translate(960,640)">
          <circle r="270" fill="#154a8f" stroke="rgba(170,215,255,0.6)" strokeWidth="3" /><circle r="270" fill="none" stroke={C.amber} strokeWidth="6" strokeDasharray="14 12" opacity="0.7" />
          <g transform={`rotate(${t * 40})`}><circle cx="270" cy="0" r="22" fill={C.amber} /></g>
          <Arrow x1={330} y1={-60} x2={330} y2={-260} p={ez(tEarth, tEarth + 1, abs)} color={C.amber} w={12} />
        </g>}
      </svg>
      {mode === 'bowler' ? <><Label x={110} y={120} text="A cricket ground" at={a + 0.1} abs={abs} size={76} font={HEAD} weight={700} /><Label x={110} y={230} text="Bowler running in = faster ball" at={T('bowler', a)} abs={abs} size={50} color={C.amber} weight={700} /></> : <><Label x={110} y={110} text="Earth is the run-up." at={tEarth} abs={abs} size={90} font={HEAD} weight={700} color={C.amber} /><Label x={110} y={230} text="A rocket on the pad is already running…" at={T('pad', a)} abs={abs} size={48} weight={700} /><Label x={110} y={300} text="…before the countdown reaches zero." at={T('countdown', a)} abs={abs} size={48} weight={600} color={C.teal} /></>}
    </AbsoluteFill>
  );
};

export const NeverOff: React.FC<SP & {mode: 'a' | 'b'}> = ({a, b, mode}) => {
  const t = useLocal(), abs = a + t;
  const items: [string, string, number][] = mode === 'a' ? [['☁', 'Weather', T('weather', a)], ['₹', 'Money', T('money', a)], ['⚙', 'Technology', T('technology', a)]] : [['📅', 'Every launch day', a + 0.2], ['🚀', 'Every rocket', T('every', a, 1)], ['0', 'For free', T('free', a)]];
  return (
    <AbsoluteFill><Bg t={abs} hue={mode === 'a' ? 12 : -4} />
      <Kinetic words={mode === 'a' ? [['The gift never', a + 0.1], ['switches off', T('switches', a)]] : [['It is there.', a + 0.1]]} abs={abs} size={96} y={110} hl={[mode === 'a' ? 1 : 0]} gap={24} />
      {items.map(([ic, lab, at], i) => { const p = pop(abs, at); return <Glass key={lab} x={150 + i * 570} y={400} w={520} h={420} style={{transform: `scale(${0.85 + p * 0.15})`, opacity: Math.min(1, p * 2)}}><div style={{textAlign: 'center', padding: 30, fontFamily: HEAD, fontWeight: 700, color: C.ice}}><div style={{fontSize: 150}}>{ic}</div><div style={{fontSize: 56, marginTop: 10}}>{lab}</div>{mode === 'a' && <div style={{fontSize: 40, color: C.green, marginTop: 14, fontFamily: BODY}}>no effect on the gift</div>}</div></Glass>; })}
    </AbsoluteFill>
  );
};

export const LatQuestion: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill><Bg t={abs} hue={6} />
      <Label x={110} y={120} text="Space agency: choosing a launch site" at={a + 0.1} abs={abs} size={58} color={C.dim} weight={700} />
      <Glass x={190} y={290} w={1540} h={520}><div style={{padding: '40px 60px', fontFamily: HEAD, fontWeight: 600, fontSize: 70, color: C.ice, lineHeight: 1.45}}>
        <div style={{opacity: ez(a + 0.6, a + 1.1, abs)}}>☐ Land and roads?</div><div style={{opacity: ez(a + 1.6, a + 2.1, abs)}}>☐ Safe sea to the east?</div><div style={{opacity: ez(a + 2.6, a + 3.1, abs), color: C.amber}}>☑ What is the LATITUDE?</div></div></Glass>
    </AbsoluteFill>
  );
};

export const WorldEast: React.FC<SP & {mode: 'clip' | 'map'}> = ({a, b, mode}) => {
  const t = useLocal(), abs = a + t;
  if (mode === 'clip') return (
    <AbsoluteFill>{clip('c2_orbit', 2.5, 1.0 + t * 0.01)}<AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,10,24,0.7), transparent 60%)'}} />
      <Kinetic words={[['Almost every launch', a + 0.1], ['goes EAST', T('east', a)]]} abs={abs} size={100} x={110} y={140} align="left" hl={[1]} gap={24} />
      <svg width={W} height={H} style={{position: 'absolute'}}><Arrow x1={110} y1={440} x2={110 + 640 * ez(T('east', a), T('east', a) + 1, abs)} y2={440} p={1} color={C.amber} w={14} /></svg></AbsoluteFill>
  );
  const sites: [string, [number, number], string, number][] = [['Sriharikota', SRI, C.amber, 0.4], ['Cape Canaveral', [-80.6, 28.5], C.teal, 1.6], ['Kourou', [-52.65, 5.23], C.blue, 2.8]];
  return (
    <AbsoluteFill><Bg t={abs} />
      <div style={{position: 'absolute', left: 130, top: 150, width: 800, height: 800}}><Globe size={800} rot={-62 + t * 3} tilt={-14}>{(P) => <g>{sites.slice(1).map(([n, c, col, d]) => { const p = P(c); if (!p) return null; const q = P([c[0] + 25, c[1] + 2]); const k = ez(a + d, a + d + 1, abs); return <g key={n}><circle cx={p[0]} cy={p[1]} r={12} fill={col} stroke="#fff" strokeWidth={3} />{q && <Arrow x1={p[0]} y1={p[1]} x2={p[0] + (q[0] - p[0]) * 1.4} y2={p[1] + (q[1] - p[1]) * 1.4} p={k} color={col} w={6} />}</g>; })}</g>}</Globe></div>
      <div style={{position: 'absolute', left: 1000, top: 150, width: 800, height: 800}}><Globe size={800} rot={-95 + t * 3} tilt={-14}>{(P) => { const p = P(SRI); if (!p) return null; const q = P([SRI[0] + 22, SRI[1] - 2]); const k = ez(a + 0.4, a + 1.4, abs); return <g><circle cx={p[0]} cy={p[1]} r={12} fill={C.amber} stroke="#fff" strokeWidth={3} />{q && <Arrow x1={p[0]} y1={p[1]} x2={p[0] + (q[0] - p[0]) * 1.4} y2={p[1] + (q[1] - p[1]) * 1.4} p={k} color={C.amber} w={6} />}</g>; }}</Globe></div>
      <Label x={0} y={70} text="Launch paths from India, Florida and French Guiana all lean EAST" at={a + 0.1} abs={abs} size={46} weight={700} align="center" />
      <Label x={530} y={960} text="Florida · French Guiana" at={a + 1} abs={abs} size={40} color={C.teal} weight={600} align="center" /><Label x={1400} y={960} text="India" at={a + 0.6} abs={abs} size={40} color={C.amber} weight={600} align="center" />
    </AbsoluteFill>
  );
};

export const WestFight: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill><Bg t={abs} hue={-12} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x="0" y="860" width={W} height="220" fill="#0b2347" />
        <Arrow x1={300} y1={760} x2={1200} y2={760} p={ez(a + 0.2, a + 1.4, abs)} color={C.teal} w={16} />
        <Rocket x={1300 - ez(a + 0.8, b, abs, Easing.in(Easing.quad)) * 200} y={500} h={260} rot={-90} flame={1} t={abs} />
        <Arrow x1={1720} y1={500} x2={1520} y2={500} p={ez(a + 0.8, a + 1.8, abs)} color={C.red} w={14} />
      </svg>
      <Label x={110} y={110} text="Fly WEST: fight Earth's spin" at={a + 0.1} abs={abs} size={80} font={HEAD} weight={700} color={C.red} />
      <Label x={110} y={220} text="much more fuel for the same orbit" at={T('fuel', a)} abs={abs} size={54} weight={700} />
      <BarRow x={1000} y={860} w={800} label="Fuel needed" value={160} max={200} at={T('fuel', a)} abs={abs} color={C.red} unit="%" h={30} labelSize={34} />
    </AbsoluteFill>
  );
};

export const WhyNotEq: React.FC<SP & {mode: 'q' | 'list'}> = ({a, b, mode}) => {
  const t = useLocal(), abs = a + t;
  const items = ['Cheap land', 'Safe empty sea', 'Roads', 'Power', 'Ports', 'People to run it'];
  return (
    <AbsoluteFill><Bg t={abs} hue={mode === 'q' ? 10 : 0} />
      {mode === 'q' ? <><Kinetic words={[['So why not build', a + 0.1], ['at the exact equator?', T('exact', a)]]} abs={abs} size={100} y={240} hl={[1]} gap={24} /><div style={{position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 160, color: C.amber, opacity: 0.2 + 0.1 * Math.sin(abs * 4)}}>0°</div></> :
        <><Label x={110} y={110} text="A launch site needs…" at={a + 0.1} abs={abs} size={72} font={HEAD} weight={700} />
          {items.map((it, i) => { const p = pop(abs, a + 0.6 + i * 0.7); return <Glass key={it} x={150 + (i % 3) * 580} y={330 + Math.floor(i / 3) * 260} w={540} h={210} style={{transform: `scale(${0.85 + p * 0.15})`, opacity: Math.min(1, p * 2)}}><div style={{padding: '60px 40px', fontFamily: HEAD, fontWeight: 700, fontSize: 56, color: i < 2 ? C.amber : C.ice, textAlign: 'center'}}>{it}</div></Glass>; })}</>}
    </AbsoluteFill>
  );
};

export const SmallCity: React.FC<SP & {mode: 'city' | 'close'}> = ({a, b, mode}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill><Bg t={abs} />
      {mode === 'city' ? <svg width={W} height={H} style={{position: 'absolute'}}><rect x="0" y="800" width={W} height="280" fill="#0b2347" />{Array.from({length: 9}, (_, i) => { const p = pop(abs, a + 0.3 + i * 0.25); return <rect key={i} x={240 + i * 170} y={800 - (120 + (i % 4) * 70) * p} width="120" height={(120 + (i % 4) * 70) * p} fill={i % 2 ? '#3b5688' : '#2c4472'} />; })}<Rocket x={1660} y={560} h={300} flame={0} t={abs} /></svg> :
        <><BarRow x={200} y={420} w={1500} label="Full equator bonus" value={100} max={100} at={a + 0.4} abs={abs} color={C.dim} unit="%" h={60} /><BarRow x={200} y={620} w={1500} label="Sriharikota, 13° from the equator" value={98} max={100} at={a + 1.0} abs={abs} color={C.amber} unit="%" h={60} /></>}
      <Label x={110} y={120} text={mode === 'city' ? 'A launch site is a small city' : 'Close enough to the equator'} at={a + 0.1} abs={abs} size={80} font={HEAD} weight={700} />
      {mode === 'close' && <Label x={110} y={870} text="…to keep almost all of the gift." at={a + 2.2} abs={abs} size={58} color={C.amber} weight={700} />}
    </AbsoluteFill>
  );
};

export const GeoOrbit: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tGeo = T('geostationary', a);
  const R = 250, cx = 700, cy = 570, G = 470;
  return (
    <AbsoluteFill><Bg t={abs} hue={-6} />
      <div style={{position: 'absolute', left: cx - R, top: cy - R, width: R * 2, height: R * 2}}><Globe size={R * 2} rot={-80 + t * 11} tilt={0} /></div>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <circle cx={cx} cy={cy} r={G} fill="none" stroke={C.amber} strokeWidth={5} strokeDasharray="16 12" opacity={ez(a + 0.5, a + 1.5, abs)} />
        {[0, 1, 2].map((i) => { const th = (t * 11 + i * 120 - 80) * Math.PI / 180; return <g key={i} transform={`translate(${cx + Math.cos(th) * G},${cy + Math.sin(th) * G})`} opacity={ez(tGeo - 0.5 + i * 0.4, tGeo + i * 0.4, abs)}><rect x="-30" y="-14" width="60" height="28" rx="6" fill="#dfe6f3" /><rect x="-76" y="-8" width="40" height="16" fill="#2a6adf" /><rect x="36" y="-8" width="40" height="16" fill="#2a6adf" /></g>; })}
      </svg>
      <Label x={1220} y={200} text="TV and weather satellites" at={a + 0.3} abs={abs} size={58} font={HEAD} weight={700} />
      <Label x={1220} y={290} text="hover over the equator" at={T('hover', a)} abs={abs} size={58} font={HEAD} weight={700} color={C.amber} />
      <Chip x={1450} y={560} text="Geostationary orbit" at={tGeo} abs={abs} color={C.amber} size={46} />
    </AbsoluteFill>
  );
};

export const ShortRoad: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill><Bg t={abs} hue={6} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x="140" y="900" width="1640" height="12" fill={C.teal} opacity="0.7" /><text x="150" y="950" fill={C.teal} fontFamily={BODY} fontWeight="700" fontSize="34">equator</text>
        <Arrow x1={400} y1={900} x2={400 + 1100 * ez(a + 0.3, a + 2.5, abs)} y2={620} p={1} color={C.green} w={12} />
        <path d={`M500 760 q120 -200 300 -190 t 200 -130`} stroke={C.red} strokeWidth="9" fill="none" strokeDasharray="1" pathLength="1" strokeDashoffset={1 - ez(a + 2.6, a + 5, abs)} />
        <circle cx={1500} cy={440} r={50} fill="none" stroke={C.amber} strokeWidth="6" strokeDasharray="12 10" /><text x="1500" y="450" textAnchor="middle" fill={C.amber} fontFamily={HEAD} fontWeight="700" fontSize="30">GEO</text>
      </svg>
      <Label x={110} y={120} text="Near the equator = the shortest road" at={a + 0.1} abs={abs} size={74} font={HEAD} weight={700} />
      <Label x={110} y={230} text="least fuel spent turning the orbit" at={T('turning', a)} abs={abs} size={52} color={C.amber} weight={700} />
    </AbsoluteFill>
  );
};

export const StageSep: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const t1 = T('first', a), t2 = T('second', a);
  const s1 = ez(t1, t1 + 2, abs, Easing.in(Easing.quad)), s2 = ez(t2, t2 + 2, abs, Easing.in(Easing.quad));
  return (
    <AbsoluteFill><Bg t={abs} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x="0" y="940" width={W} height="140" fill="#0f3a78" />
        <g transform={`translate(0,${-ez(a, b, abs) * 90})`}><Rocket x={960} y={520} h={400} flame={1} t={abs} /></g>
        <g transform={`translate(${-s1 * 380},${s1 * 700}) rotate(${-s1 * 70} 880 800)`} opacity={abs >= t1 ? 1 : 0}><rect x="900" y="640" width="64" height="130" fill="#ff7a1a" opacity={0.9} /></g>
        <g transform={`translate(${s2 * 380},${s2 * 700}) rotate(${s2 * 70} 1040 700)`} opacity={abs >= t2 ? 1 : 0}><rect x="990" y="560" width="56" height="110" fill="#dfe6f3" /></g>
      </svg>
      <Label x={110} y={120} text="Stage 1 falls back…" at={t1} abs={abs} size={72} font={HEAD} weight={700} />
      <Label x={110} y={230} text="…then stage 2." at={t2} abs={abs} size={72} font={HEAD} weight={700} color={C.amber} />
    </AbsoluteFill>
  );
};

export const Corridor: React.FC<SP & {mode: 'range' | 'gift'}> = ({a, b, mode}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill><Bg t={abs} hue={mode === 'range' ? 0 : 8} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x="0" y="0" width="620" height={H} fill="#2b3a55" /><rect x="620" y="0" width="1300" height={H} fill="#0f2f63" />
        <polygon points={`560,430 1860,${240 + ez(a, a + 2, abs) * 0} 1860,${760} 560,640`} fill="rgba(255,176,32,0.18)" stroke={C.amber} strokeWidth="4" strokeDasharray="18 12" opacity={ez(a + 0.3, a + 1.4, abs)} />
        {[[1250, 360], [1420, 640], [1000, 760]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y})`} opacity={ez(a + 1.4 + i * 0.5, a + 1.9 + i * 0.5, abs)}><path d="M-34 8 L34 8 L24 28 L-24 28Z" fill="#dfe6f3" /><rect x="-10" y="-14" width="20" height="22" fill="#dfe6f3" /><g transform="translate(70,-36)"><circle r="22" fill="none" stroke={C.red} strokeWidth="5" /><line x1="-15" y1="-15" x2="15" y2="15" stroke={C.red} strokeWidth="5" /></g></g>)}
      </svg>
      <Label x={110} y={110} text={mode === 'range' ? 'Range safety: a long corridor on the sea' : 'An island with sea on one side'} at={a + 0.1} abs={abs} size={66} font={HEAD} weight={700} />
      <Label x={110} y={210} text={mode === 'range' ? 'Ships and aircraft are told to stay out' : '…is a gift to the safety team'} at={mode === 'range' ? T('ships', a) : a + 0.8} abs={abs} size={50} color={C.amber} weight={700} />
    </AbsoluteFill>
  );
};

export const EastWestNums: React.FC<SP & {mode: 'east' | 'west' | 'gap'}> = ({a, b, mode}) => {
  const t = useLocal(), abs = a + t;
  const k = 1500 / 1000;
  return (
    <AbsoluteFill><Bg t={abs} hue={mode === 'west' ? -12 : 8} />
      <Label x={110} y={110} text={mode === 'east' ? 'From Sriharikota: EAST' : mode === 'west' ? 'WEST: the same speed, working against you' : 'The gap: about 900 m/s'} at={a + 0.1} abs={abs} size={78} font={HEAD} weight={700} />
      <div style={{position: 'absolute', left: 960, top: 420, width: 4, height: 400, background: 'rgba(255,255,255,0.4)'}} />
      <div style={{position: 'absolute', left: 960, top: 480, width: 452 * k * ez(a + 0.4, a + 1.8, abs), height: 110, borderRadius: '0 20px 20px 0', background: `linear-gradient(90deg, ${C.green}88, ${C.green})`, opacity: mode === 'west' ? 0.35 : 1}} />
      {(mode === 'west' || mode === 'gap') && <div style={{position: 'absolute', right: 960, top: 640, width: 452 * k * ez(a + (mode === 'west' ? 0.4 : 1.4), a + (mode === 'west' ? 1.8 : 2.8), abs), height: 110, borderRadius: '20px 0 0 20px', background: `linear-gradient(270deg, ${C.red}88, ${C.red})`}} />}
      <Label x={1000 + 452 * k * 0.0} y={500} text="+452 m/s" at={a + 1.0} abs={abs} size={64} color={C.green} weight={700} font={HEAD} />
      {(mode === 'west' || mode === 'gap') && <Label x={560} y={660} text="−452 m/s" at={mode === 'west' ? a + 1.0 : a + 2.0} abs={abs} size={64} color={C.red} weight={700} font={HEAD} />}
      {mode === 'gap' && <><div style={{position: 'absolute', left: 960 - 452 * k, top: 820, width: 904 * k, height: 18, borderRadius: 9, background: C.amber, transform: `scaleX(${ez(a + 3, a + 4, abs)})`, transformOrigin: 'left'}} /><Label x={960} y={860} text="900 m/s: a head start or a handicap" at={T('head', a)} abs={abs} size={58} color={C.amber} weight={700} align="center" font={HEAD} /></>}
    </AbsoluteFill>
  );
};

export const OrbitThreshold: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill><Bg t={abs} hue={10} />
      <Label x={110} y={110} text="A few hundred m/s decides…" at={a + 0.1} abs={abs} size={74} font={HEAD} weight={700} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <line x1="260" y1="640" x2="1700" y2="640" stroke={C.amber} strokeWidth="5" strokeDasharray="16 12" /><text x="1700" y="610" textAnchor="end" fill={C.amber} fontFamily={BODY} fontWeight="700" fontSize="36">orbit speed</text>
        {[[0.9, C.red, 'Falls short', 450], [1.0, C.green, 'Reaches orbit', 640]].map(([k, col, lab, y], i) => { const p = ez(a + 0.6 + i * 1.6, a + 2.4 + i * 1.6, abs); return <g key={i}><path d={`M300 900 Q${300 + 400 * p} ${900 - 260 * p} ${300 + 1000 * p} ${(i ? 640 : 760) + (1 - p) * 260}`} stroke={col as string} strokeWidth="10" fill="none" strokeLinecap="round" /><text x={300 + 1000 * p} y={(i ? 640 : 760) + (1 - p) * 260 - 30} fill={col as string} fontFamily={HEAD} fontWeight="700" fontSize="48" opacity={p > 0.8 ? 1 : 0}>{lab as string}</text></g>; })}
      </svg>
      <Label x={110} y={230} text="…whether a satellite reaches orbit." at={T('whether', a)} abs={abs} size={52} weight={700} color={C.teal} />
    </AbsoluteFill>
  );
};

export const Carousel: React.FC<SP & {mode: 'intro' | 'ride' | 'throw' | 'back' | 'earth'}> = ({a, b, mode}) => {
  const t = useLocal(), abs = a + t;
  const cx = 960, cy = 560, R = 330; const w = t * 1.5;
  const tEdge = T('edge', a), tThrow = T('throw', a), tBack = T('backwards', a);
  const ball = (v: number) => ({x: cx + R * Math.cos(w) + Math.cos(w + Math.PI / 2) * 0 , y: 0});
  const edgeX = cx + Math.cos(w) * R, edgeY = cy + Math.sin(w) * R;
  const tang = [-Math.sin(w), Math.cos(w)];
  const tb = Math.max(0, abs - (mode === 'back' ? tBack : tThrow)); 
  return (
    <AbsoluteFill><Bg t={abs} hue={14} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <circle cx={cx} cy={cy} r={R + 24} fill="rgba(255,176,32,0.12)" /><circle cx={cx} cy={cy} r={R} fill={mode === 'earth' ? '#154a8f' : '#1c2b4d'} stroke={C.amber} strokeWidth={6} />
        {Array.from({length: 8}, (_, i) => <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(w + i * Math.PI / 4) * R} y2={cy + Math.sin(w + i * Math.PI / 4) * R} stroke="rgba(160,190,235,0.25)" strokeWidth={3} />)}
        <circle cx={cx} cy={cy} r={18} fill={C.dim} />
        {(mode === 'ride' || mode === 'intro' || mode === 'earth') && <><circle cx={cx + Math.cos(w) * 40} cy={cy + Math.sin(w) * 40} r={16} fill={C.blue} opacity={mode === 'ride' ? 1 : 0.5} /><circle cx={edgeX} cy={edgeY} r={22} fill={C.amber} stroke="#fff" strokeWidth={4} /></>}
        {(mode === 'throw' || mode === 'back') && <g><circle cx={edgeX} cy={edgeY} r={22} fill={C.dim} />
          <circle cx={edgeX + tang[0] * (mode === 'throw' ? 1 : -1) * 420 * Math.min(tb / 1.4, 1) - (mode === 'throw' ? 0 : tang[0] * 0) + tang[0] * 0} cy={edgeY + tang[1] * (mode === 'throw' ? 1 : -1) * 420 * Math.min(tb / 1.4, 1)} r={18} fill={mode === 'throw' ? C.green : C.red} />
          <Arrow x1={edgeX} y1={edgeY} x2={edgeX + tang[0] * 200 * (mode === 'throw' ? 1 : -1)} y2={edgeY + tang[1] * 200 * (mode === 'throw' ? 1 : -1)} p={ez(a + 0.3, a + 1.2, abs)} color={mode === 'throw' ? C.green : C.red} w={10} /></g>}
      </svg>
      {mode === 'intro' && <Label x={0} y={140} text="Here is a way to picture it…" at={a + 0.1} abs={abs} size={80} weight={700} font={HEAD} align="center" />}
      {mode === 'ride' && <><Label x={110} y={150} text="Near the middle: barely moving" at={T('middle', a)} abs={abs} size={52} color={C.blue} weight={700} /><Label x={110} y={870} text="At the edge: whoosh!" at={tEdge} abs={abs} size={72} color={C.amber} weight={700} font={HEAD} /></>}
      {mode === 'throw' && <><Label x={110} y={150} text="Throw WITH the spin" at={a + 0.1} abs={abs} size={72} color={C.green} weight={700} font={HEAD} /><Label x={110} y={870} text="Ball speed = ride speed + your throw" at={T('speed', a)} abs={abs} size={52} weight={700} /></>}
      {mode === 'back' && <><Label x={110} y={150} text="Throw BACKWARDS" at={a + 0.1} abs={abs} size={72} color={C.red} weight={700} font={HEAD} /><Label x={110} y={870} text="The ride's speed is taken away" at={T('taken', a)} abs={abs} size={52} weight={700} /></>}
      {mode === 'earth' && <><Label x={110} y={150} text="Earth = a giant merry-go-round" at={a + 0.1} abs={abs} size={72} weight={700} font={HEAD} /><Label x={110} y={870} text="The equator is its edge" at={T('equator', a)} abs={abs} size={64} color={C.amber} weight={700} font={HEAD} /></>}
    </AbsoluteFill>
  );
};

export const Quiz: React.FC<SP & {mode: 'q' | 'a'}> = ({a, b, mode}) => {
  const t = useLocal(), abs = a + t;
  const opts = ['Near the equator', 'Near a pole', 'East', 'West'];
  const right = [true, false, true, false];
  const tAns = mode === 'a' ? a + 0.8 : b;
  return (
    <AbsoluteFill><Bg t={abs} hue={20} />
      <Label x={0} y={100} text="QUICK CHECK" at={a + 0.1} abs={abs} size={44} color={C.teal} weight={700} align="center" />
      <Label x={0} y={180} text="Best place to launch from?" at={a + 0.2} abs={abs} size={86} weight={700} font={HEAD} align="center" />
      {opts.map((o, i) => { const p = pop(abs, mode === 'q' ? a + 0.8 + i * 0.5 : a); const ok = mode === 'a' && right[i]; return <Glass key={o} x={160 + (i % 2) * 830} y={420 + Math.floor(i / 2) * 250} w={770} h={200} style={{transform: `scale(${0.9 + p * 0.1})`, opacity: Math.min(1, p * 2), borderColor: ok ? C.green : 'rgba(160,190,235,0.28)', boxShadow: ok ? `0 0 60px ${C.green}66` : undefined}}><div style={{display: 'flex', gap: 24, alignItems: 'center', padding: '56px 44px', fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: ok ? C.green : C.ice}}>{ok && <span>✓</span>}{o}</div></Glass>; })}
      {mode === 'a' && <Label x={0} y={940} text="Near the equator, and east." at={a + 1.4} abs={abs} size={62} color={C.amber} weight={700} font={HEAD} align="center" />}
    </AbsoluteFill>
  );
};

export const OtherCountries: React.FC<SP & {mode: 'kourou' | 'cost'}> = ({a, b, mode}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill><Bg t={abs} hue={-6} />
      {mode === 'kourou' ? <>
        <div style={{position: 'absolute', left: 980, top: 110, width: 800, height: 800}}><Globe size={800} rot={52 + Math.sin(t * 0.4) * 4} tilt={-8}>{(P) => { const p = P([-52.65, 5.23]); if (!p) return null; const pulse = (t * 1.3) % 1; return <g><circle cx={p[0]} cy={p[1]} r={16 + pulse * 60} fill="none" stroke={C.blue} strokeWidth={4 * (1 - pulse)} /><circle cx={p[0]} cy={p[1]} r={15} fill={C.blue} stroke="#fff" strokeWidth={3} /></g>; }}</Globe></div>
        <Label x={110} y={150} text="Other countries do the same." at={a + 0.1} abs={abs} size={64} font={HEAD} weight={700} />
        <Label x={110} y={380} text="Europe launches from Kourou" at={T('Europe', a)} abs={abs} size={72} font={HEAD} weight={700} color={C.blue} />
        <Label x={110} y={490} text="on the coast of South America" at={T('coast', a)} abs={abs} size={50} weight={600} />
        <Glass x={110} y={640} w={640} h={200} style={{opacity: ez(T('^5$', a) - 0.2, T('^5$', a) + 0.4, abs)}}><div style={{padding: '30px 40px', fontFamily: HEAD, fontWeight: 700, fontSize: 130, color: C.amber}}>5° <span style={{fontSize: 44, color: C.ice}}>from the equator</span></div></Glass></> :
        <><Label x={0} y={120} text="Not an accident." at={a + 0.1} abs={abs} size={100} weight={700} font={HEAD} align="center" />
          <svg width={W} height={H} style={{position: 'absolute'}}><g transform={`rotate(${Math.sin(abs * 1.4) * 4} 960 700)`}><rect x="320" y="720" width="1280" height="14" fill="#cfe2ff" /><polygon points="960,734 880,830 1040,830" fill="#8fa3c4" /><g transform="translate(520,500)"><rect width="260" height="210" rx="16" fill={C.red} /><text x="130" y="100" textAnchor="middle" fontFamily={HEAD} fontWeight="700" fontSize="48" fill="#06101f">Cost</text><text x="130" y="160" textAnchor="middle" fontFamily={HEAD} fontWeight="700" fontSize="40" fill="#06101f">jungle site</text></g><g transform="translate(1150,420)"><rect width="300" height="290" rx="16" fill={C.amber} /><text x="150" y="130" textAnchor="middle" fontFamily={HEAD} fontWeight="700" fontSize="54" fill="#06101f">Speed</text><text x="150" y="200" textAnchor="middle" fontFamily={HEAD} fontWeight="700" fontSize="40" fill="#06101f">worth more</text></g></g></svg>
          <Label x={0} y={900} text="Companies pay to build in a jungle to get that speed." at={T('company', a)} abs={abs} size={52} color={C.ice} weight={700} align="center" /></>}
    </AbsoluteFill>
  );
};

export const WrapClip: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill>{clip('c6_wrap', 0, 1.0 + t * 0.008)}<AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(5,10,24,0.65), transparent 45%)'}} />
      <Kinetic words={[['Earth is already', a + 0.1], ['helping.', T('helping', a)]]} abs={abs} size={100} y={120} hl={[1]} gap={26} />
      <Chip x={420} y={820} text="1. A push from Earth's spin" at={T('push', a)} abs={abs} color={C.amber} size={40} />
      <Chip x={1060} y={720} text="2. An empty sea for safety" at={T('empty', a)} abs={abs} color={C.teal} size={40} />
      <Chip x={1420} y={820} text="3. A smart bend" at={T('bend', a, 1)} abs={abs} color={C.blue} size={40} />
    </AbsoluteFill>
  );
};

export const EndCta: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill><Bg t={abs} hue={12} />
      <Img src={staticFile('st03/logo.png')} style={{position: 'absolute', left: 810, top: 90, width: 300, height: 300, borderRadius: 60, boxShadow: '0 0 90px rgba(45,212,191,0.4)', transform: `scale(${0.9 + pop(abs, a) * 0.1})`}} />
      <Label x={0} y={430} text="Enjoyed this?" at={a + 0.4} abs={abs} size={96} weight={700} font={HEAD} align="center" />
      <Label x={0} y={560} text="Subscribe to Science Today and share it with one friend who loves space." at={a + 1.0} abs={abs} size={46} weight={600} align="center" color={C.ice} />
      <SubPill abs={abs} at={a + 1.6} dur={b - a - 1.6} kind="subscribe" x={460} y={720} />
      <SubPill abs={abs} at={a + 2.4} dur={b - a - 2.4} kind="share" x={940} y={720} />
      <SubPill abs={abs} at={a + 3.2} dur={b - a - 3.2} kind="save" x={1290} y={720} />
      <Label x={0} y={930} text="See you in the next one." at={a + 4} abs={abs} size={54} color={C.amber} weight={700} align="center" />
    </AbsoluteFill>
  );
};

export const SCENES_C: any[] = [
  {from: sS(51), to: sS(53), C: PolarOrbit},
  {from: sS(53), to: sS(54), C: SriLanka},
  {from: sS(54), to: sS(56), C: Dogleg},
  {from: sS(56), to: sS(58), C: BendCost},
  {from: sS(58), to: sS(60), C: BigSmall},
  {from: sS(60), to: sS(61), C: Spaceport, p: {phase: 'new'}},
  {from: sS(61), to: sS(62), C: Spaceport, p: {phase: 'straight'}},
  {from: sS(62), to: sS(64), C: CruelQ},
  {from: sS(64), to: sS(65), C: CarryFuel},
  {from: sS(65), to: sS(67), C: Heavier},
  {from: sS(67), to: sS(70), C: Reverse},
  {from: sS(70), to: sS(72), C: Walkway, p: {mode: 'run'}},
  {from: sS(72), to: sS(73), C: Walkway, p: {mode: 'end'}},
  {from: sS(73), to: sS(75), C: Budget, p: {phase: 'title'}},
  {from: sS(75), to: sS(77), C: Gravity},
  {from: sS(77), to: sS(79), C: Budget, p: {phase: 'losses'}},
  {from: sS(79), to: sS(80), C: Budget, p: {phase: 'bill'}},
  {from: sS(80), to: sS(82), C: Budget, p: {phase: 'slice'}},
  {from: sS(82), to: sS(84), C: Cricket, p: {mode: 'bowler'}},
  {from: sS(84), to: sS(86), C: Cricket, p: {mode: 'earth'}},
  {from: sS(86), to: sS(88), C: NeverOff, p: {mode: 'a'}},
  {from: sS(88), to: sS(90), C: NeverOff, p: {mode: 'b'}},
  {from: sS(90), to: sS(91), C: LatQuestion},
  {from: sS(91), to: sS(92), C: WorldEast, p: {mode: 'clip'}},
  {from: sS(92), to: sS(94), C: WorldEast, p: {mode: 'map'}},
  {from: sS(94), to: sS(95), C: WestFight},
  {from: sS(95), to: sS(96), C: WhyNotEq, p: {mode: 'q'}},
  {from: sS(96), to: sS(97), C: WhyNotEq, p: {mode: 'q'}},
  {from: sS(97), to: sS(98), C: WhyNotEq, p: {mode: 'list'}},
  {from: sS(98), to: sS(99), C: SmallCity, p: {mode: 'city'}},
  {from: sS(99), to: sS(100), C: SmallCity, p: {mode: 'close'}},
  {from: sS(100), to: sS(102), C: GeoOrbit},
  {from: sS(102), to: sS(103), C: ShortRoad},
  {from: sS(103), to: sS(105), C: StageSep},
  {from: sS(105), to: sS(106), C: Corridor, p: {mode: 'range'}},
  {from: sS(106), to: sS(108), C: Corridor, p: {mode: 'gift'}},
  {from: sS(108), to: sS(109), C: EastWestNums, p: {mode: 'east'}},
  {from: sS(109), to: sS(110), C: EastWestNums, p: {mode: 'west'}},
  {from: sS(110), to: sS(112), C: EastWestNums, p: {mode: 'gap'}},
  {from: sS(112), to: sS(113), C: OrbitThreshold},
  {from: sS(113), to: sS(115), C: Carousel, p: {mode: 'intro'}},
  {from: sS(115), to: sS(117), C: Carousel, p: {mode: 'ride'}},
  {from: sS(117), to: sS(119), C: Carousel, p: {mode: 'throw'}},
  {from: sS(119), to: sS(120), C: Carousel, p: {mode: 'back'}},
  {from: sS(120), to: sS(121), C: Carousel, p: {mode: 'earth'}},
  {from: sS(121), to: sS(124), C: Quiz, p: {mode: 'q'}},
  {from: sS(124), to: sS(125), C: Quiz, p: {mode: 'a'}},
  {from: sS(125), to: sS(128), C: OtherCountries, p: {mode: 'kourou'}},
  {from: sS(128), to: sS(130), C: OtherCountries, p: {mode: 'cost'}},
  {from: sS(130), to: sS(133), C: WrapClip},
  {from: sS(133), to: 494, C: EndCta},
];
