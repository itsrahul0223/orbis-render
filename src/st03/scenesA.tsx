import {Globe} from './maps';
import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, Easing, interpolate} from 'remotion';
import {C, W, H, HEAD, BODY, Bg, Kinetic, Glass, Counter, Cam, Chip, Rocket, useLocal, ez, pop, tw, sS, sE, clampO} from './kit';
import {IndiaMap, SRI} from './maps';

export type SP = {a: number; b: number};
const clip = (n: string, from = 0, scale = 1.04) => <OffthreadVideo src={staticFile(`st03/clips/${n}.mp4`)} startFrom={Math.round(from * 30)} muted style={{width: W, height: H, objectFit: 'cover', transform: `scale(${scale})`}} />;

export const Hook1: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const g = ez(0, 1.2, t);
  return (
    <AbsoluteFill>
      {clip('c1_hook', 0, 1.0 + t * 0.003)}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,10,24,0.55) 0%, transparent 38%, transparent 62%, rgba(5,10,24,0.65) 100%)'}} />
      <Kinetic words={[['A', tw('^a$', 0.5)], ['FREE', tw('^free$', 0.5)], ['GIFT', tw('^gift', 0.5)]]} abs={abs} size={150} y={90} hl={[2]} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', fontFamily: BODY, fontWeight: 600, fontSize: 40, color: C.ice, opacity: ez(tw('cannot', 0), tw('cannot', 0) + 0.5, abs), textShadow: '0 3px 20px #000', letterSpacing: 6}}>{abs < tw('touch', 0) ? 'YOU CANNOT SEE IT' : abs < tw('never', 0) ? 'YOU CANNOT TOUCH IT' : 'YOU NEVER PAY FOR IT'}</div>
    </AbsoluteFill>
  );
};

/** speedometer dial counting to 400+ m/s over the earth clip */
export const Gift400: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const at = tw('400', a - 0.2);
  const v = ez(at, at + 1.6, abs, Easing.out(Easing.exp)) * 452;
  const ang = -120 + (v / 600) * 240;
  return (
    <AbsoluteFill>
      {clip('c3_spin', 0, 1.0 + t * 0.012)}
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 55%, rgba(5,10,24,0.75), rgba(5,10,24,0.35) 70%)'}} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <g transform="translate(960,560)">
          {Array.from({length: 49}, (_, i) => { const th = (-120 + i * 5) * Math.PI / 180; const big = i % 6 === 0; return <line key={i} x1={Math.sin(th) * (big ? 330 : 345)} y1={-Math.cos(th) * (big ? 330 : 345)} x2={Math.sin(th) * 365} y2={-Math.cos(th) * 365} stroke={i * 5 <= (v / 600) * 240 ? C.amber : 'rgba(160,190,235,0.4)'} strokeWidth={big ? 5 : 2.5} />; })}
          <path d={`M${Math.sin(-120 * Math.PI / 180) * 355} ${-Math.cos(-120 * Math.PI / 180) * 355} A355 355 0 0 1 ${Math.sin(ang * Math.PI / 180) * 355} ${-Math.cos(ang * Math.PI / 180) * 355}`} stroke={C.amber} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.9} />
          <line x1="0" y1="0" x2={Math.sin(ang * Math.PI / 180) * 300} y2={-Math.cos(ang * Math.PI / 180) * 300} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          <circle r="20" fill="#fff" />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 500, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, color: C.amber, fontSize: 200, textShadow: '0 0 60px rgba(255,176,32,0.45)'}}>{Math.round(v)}<span style={{fontSize: 80, color: C.ice}}> m/s</span></div>
      <Kinetic words={[['MORE THAN', tw('worth', a - 1)], ['400', tw('400', a - 1)], ['METRES EVERY SECOND', tw('meters', a - 1)]]} abs={abs} size={64} y={120} hl={[1]} />
    </AbsoluteFill>
  );
};

export const IndiaIntro: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t, dur = b - a;
  const z = interpolate(t, [0, dur], [0.72, 1.5], clampO);
  const cx = interpolate(t, [0, dur], [82, 80.5], clampO), cy = interpolate(t, [0, dur], [22, 15.5], clampO);
  return (
    <AbsoluteFill>
      <Bg t={abs} />
      <AbsoluteFill><IndiaMap w={W} h={H} center={[cx, cy]} scale={z * 1.35}>{(P) => {
        const [x, y] = P(SRI);
        const pulse = (t * 1.4) % 1;
        return <g>
          <circle cx={x} cy={y} r={14 + pulse * 70} fill="none" stroke={C.amber} strokeWidth={4 * (1 - pulse)} opacity={1 - pulse} />
          <circle cx={x} cy={y} r={12} fill={C.amber} stroke="#fff" strokeWidth={3} />
        </g>;
      }}</IndiaMap></AbsoluteFill>
      <Chip x={W * 0.69} y={H * 0.47} text="Sriharikota" at={tw('Sriharikota', a - 1) - 2.6 + 2.6} abs={abs} color={C.amber} size={44} />
      <Chip x={W * 0.77} y={H * 0.62} text="Bay of Bengal" at={tw('Bay', a - 1)} abs={abs} color={C.blue} size={34} />
      <Kinetic words={[['India picked', tw('India', a - 1)], ['a thin island', tw('thin', a - 1)]]} abs={abs} size={78} x={110} y={170} align="left" hl={[1]} />
      <Glass x={110} y={420} w={420} h={130} style={{opacity: ez(tw('collect', a - 1) - 0.3, tw('collect', a - 1) + 0.3, abs)}}><div style={{padding: '24px 30px', fontFamily: BODY, fontWeight: 600, fontSize: 38, color: C.ice}}>to collect a free gift</div></Glass>
    </AbsoluteFill>
  );
};

export const Title: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const arrow = ez(tw('east', a - 1) - 0.1, tw('east', a - 1) + 0.9, abs);
  return (
    <AbsoluteFill>
      {clip('c2_orbit', 0.4, 1.0 + t * 0.008)}
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,10,24,0.82) 0%, rgba(5,10,24,0.35) 55%, transparent 100%)'}} />
      <div style={{position: 'absolute', left: 110, top: 190, fontFamily: BODY, fontWeight: 700, fontSize: 34, letterSpacing: 10, color: C.teal, opacity: ez(0, 0.5, t)}}>SCIENCE TODAY</div>
      <Kinetic words={[['Why India', tw('^why$', a - 1)], ['launches from', tw('launch', a - 1)], ['Sriharikota', tw('Sriharikota', a - 1)]]} abs={abs} size={118} x={110} y={250} align="left" hl={[2]} gap={26} />
      <div style={{position: 'absolute', left: 110, top: 700, fontFamily: BODY, fontWeight: 600, fontSize: 48, color: C.ice, opacity: arrow}}>and why every rocket turns east</div>
      <svg width={W} height={H} style={{position: 'absolute'}}><path d={`M110 800 L${110 + 560 * arrow} 800`} stroke={C.amber} strokeWidth={10} strokeLinecap="round" /><path d={`M${110 + 560 * arrow - 30} 770 L${110 + 560 * arrow} 800 L${110 + 560 * arrow - 30} 830`} stroke={C.amber} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={arrow > 0.9 ? 1 : 0} /></svg>
    </AbsoluteFill>
  );
};

export const UpSide: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tUp = tw('about', a - 1), tSide = tw('sideways', a - 1);
  const phase = abs < tSide - 0.3 ? 0 : 1;
  const rotP = ez(tSide - 0.2, tSide + 0.8, abs, Easing.inOut(Easing.cubic));
  const up = ez(a, tSide, abs, Easing.in(Easing.quad));
  return (
    <AbsoluteFill>
      <Bg t={abs} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x="0" y="860" width={W} height="220" fill="#0d2a52" /><rect x="0" y="856" width={W} height="6" fill={C.teal} opacity="0.6" />
        {phase === 0 && <g><line x1="960" y1="700" x2="960" y2="200" stroke={C.dim} strokeWidth="6" strokeDasharray="14 14" opacity={0.6} />
          <path d="M930 260 L960 210 L990 260" stroke={C.red} strokeWidth="10" fill="none" opacity={ez(tw('not', a - 1), tw('not', a - 1) + 0.4, abs)} />
          <g opacity={ez(tw('not', a - 1), tw('not', a - 1) + 0.4, abs)} transform="translate(1160,360)"><circle r="64" fill="none" stroke={C.red} strokeWidth="10" /><line x1="-45" y1="-45" x2="45" y2="45" stroke={C.red} strokeWidth="10" /></g></g>}
        {phase === 1 && <g opacity={rotP}>{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={300 - ((t * 700 + i * 220) % 1300) * -1 - 1400} y1={440 + i * 36} x2={300 - ((t * 700 + i * 220) % 1300) * -1 - 1400 + 160} y2={440 + i * 36} stroke="#cfe2ff" strokeWidth="3" opacity="0.45" />)}<path d="M1100 300 L1480 300" stroke={C.amber} strokeWidth="14" strokeLinecap="round" /><path d="M1440 260 L1490 300 L1440 340" stroke={C.amber} strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
        <Rocket x={phase === 0 ? 960 : 960 + rotP * 40 + (t - (tSide - a)) * 40 * rotP} y={phase === 0 ? 700 - up * 260 : 560 - rotP * 20} h={300} rot={rotP * 90} flame={1} t={abs} />
      </svg>
      <Kinetic words={[['Not up.', tUp]]} abs={abs} size={120} y={90} color={C.dim} />
      <Kinetic words={[['SIDEWAYS.', tSide]]} abs={abs} size={150} y={650} hl={[0]} />
    </AbsoluteFill>
  );
};

export const Newton: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const R = 520, cx = 960, cy = 1180;
  const tSpd = tw('7', a - 0.5), tKm = tw('28,000', a - 0.5);
  // balls fired with growing speed; last one orbits
  const shots = [
    {k: 0.42, col: '#7aa8ff'}, {k: 0.7, col: '#5ad6c0'}, {k: 1.0, col: C.amber},
  ];
  const orbit = ez(tSpd + 0.3, b, abs, Easing.linear);
  const ang = (abs - a) * 55;
  return (
    <AbsoluteFill>
      <Bg t={abs} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="eg" cx="50%" cy="40%"><stop offset="0" stopColor="#2a62b8" /><stop offset="1" stopColor="#0b2250" /></radialGradient></defs>
        <circle cx={cx} cy={cy} r={R + 30} fill="rgba(90,170,255,0.12)" /><circle cx={cx} cy={cy} r={R} fill="url(#eg)" stroke="rgba(160,210,255,0.6)" strokeWidth={3} />
        <circle cx={cx} cy={cy} r={R + 180} fill="none" stroke="rgba(160,190,235,0.25)" strokeWidth={2} strokeDasharray="10 14" />
        <rect x={cx - 14} y={cy - R - 60} width="28" height="60" fill="#c8d3e6" /><rect x={cx - 26} y={cy - R - 82} width="52" height="26" rx="6" fill="#dfe6f3" />
        {shots.map((s, i) => {
          const tt = Math.max(0, abs - (a + 0.6 + i * 1.5)); const L = ez(0, 1.4, tt, Easing.linear);
          if (tt <= 0) return null;
          const sx = cx + 40, sy = cy - R - 70; const endx = cx + 160 + s.k * 650 * (i === 2 ? 1.2 : 1); const ex = endx, ey = cy - Math.sqrt(Math.max(0, R * R - (ex - cx) * (ex - cx))) + (i === 2 ? 0 : -6);
          const px = sx + (ex - sx) * L, py = sy + (ey - sy) * (L * L) - 90 * Math.sin(L * Math.PI) * (i === 2 ? 0.25 : 1);
          return <g key={i}><path d={`M${sx} ${sy} Q${(sx + ex) / 2} ${sy - 70} ${px} ${py}`} stroke={s.col} strokeWidth={5} fill="none" opacity={0.7} /><circle cx={px} cy={py} r={13} fill={s.col} /></g>;
        })}
        {abs > tSpd + 0.1 && <g><circle cx={cx} cy={cy} r={R + 80} fill="none" stroke={C.amber} strokeWidth={4} opacity={0.5} /><g transform={`rotate(${ang - 90} ${cx} ${cy})`}><circle cx={cx + R + 80} cy={cy} r={16} fill={C.amber} /><circle cx={cx + R + 80} cy={cy} r={34} fill={C.amber} opacity={0.25} /></g></g>}
      </svg>
      <Glass x={110} y={120} w={760} h={250} style={{opacity: ez(tSpd - 0.3, tSpd + 0.3, abs)}}>
        <div style={{padding: '28px 36px', fontFamily: HEAD, color: C.ice}}><div style={{fontFamily: BODY, fontSize: 30, color: C.dim, fontWeight: 600, letterSpacing: 4}}>ORBIT SPEED</div>
          <div style={{fontSize: 118, fontWeight: 700, color: C.amber, lineHeight: 1.1}}><Counter to={7.8} at={tSpd} dur={1.2} abs={abs} fmt={(n) => n.toFixed(1)} /> <span style={{fontSize: 52, color: C.ice}}>km every second</span></div></div>
      </Glass>
      <Glass x={110} y={400} w={560} h={130} style={{opacity: ez(tKm - 0.3, tKm + 0.3, abs)}}><div style={{padding: '24px 34px', fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: C.teal}}><Counter to={28000} at={tKm} dur={1.4} abs={abs} /> <span style={{fontSize: 36, color: C.ice}}>km an hour</span></div></Glass>
    </AbsoluteFill>
  );
};

export const FuelGauge: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tEasy = tw('easy', a - 1), tHard = tw('hard', a - 1), tFuel = tw('fuel', tHard);
  const fuel = 1 - ez(tHard - 0.3, tFuel + 1.2, abs, Easing.inOut(Easing.cubic)) * 0.9;
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={10} />
      <Glass x={150} y={200} w={720} h={640}>
        <div style={{padding: 36, fontFamily: HEAD, color: C.ice}}>
          <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 30, letterSpacing: 4, color: C.dim}}>ALTITUDE</div>
          <div style={{marginTop: 22, height: 36, borderRadius: 18, background: 'rgba(255,255,255,0.08)', overflow: 'hidden'}}><div style={{width: `${Math.min(1, ez(tEasy - 0.4, tEasy + 0.6, abs)) * 22}%`, height: '100%', background: C.green}} /></div>
          <div style={{marginTop: 18, fontSize: 52, fontWeight: 700, color: C.green, opacity: ez(tEasy, tEasy + 0.3, abs)}}>Going up is easy</div>
          <div style={{marginTop: 54, fontFamily: BODY, fontWeight: 600, fontSize: 30, letterSpacing: 4, color: C.dim}}>SIDEWAYS SPEED</div>
          <div style={{marginTop: 22, height: 36, borderRadius: 18, background: 'rgba(255,255,255,0.08)', overflow: 'hidden'}}><div style={{width: `${ez(tHard - 0.2, tHard + 3.2, abs, Easing.linear) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${C.amber}, ${C.red})`}} /></div>
          <div style={{marginTop: 18, fontSize: 52, fontWeight: 700, color: C.red, opacity: ez(tHard, tHard + 0.3, abs)}}>Sideways is the hard part</div>
        </div>
      </Glass>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <g transform="translate(1250,200)">
          <rect x="0" y="0" width="360" height="640" rx="40" fill="rgba(255,255,255,0.05)" stroke={C.line} strokeWidth="3" />
          <clipPath id="fuelc"><rect x="20" y="20" width="320" height="600" rx="28" /></clipPath>
          <g clipPath="url(#fuelc)"><rect x="20" y={20 + 600 * (1 - fuel)} width="320" height={600 * fuel} fill={fuel > 0.4 ? C.teal : fuel > 0.18 ? C.amber : C.red} opacity="0.9" />
            {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={80 + i * 70} cy={20 + 600 * (1 - fuel) + Math.sin(abs * 3 + i) * 6} rx="46" ry="9" fill="rgba(255,255,255,0.25)" />)}</g>
          <text x="180" y="-26" fill={C.ice} fontFamily={BODY} fontWeight="700" fontSize="34" textAnchor="middle">FUEL LEFT</text>
          <text x="180" y="360" fill="#fff" fontFamily={HEAD} fontWeight="700" fontSize="92" textAnchor="middle">{Math.round(fuel * 100)}%</text>
        </g>
      </svg>
      <Kinetic words={[['It burns almost all the fuel', tw('burns', a - 1)]]} abs={abs} size={62} y={900} hl={[0]} color={C.amber} />
    </AbsoluteFill>
  );
};

export const FreeQ: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const q = tw('where', a - 1);
  return (
    <AbsoluteFill>
      <div style={{position:'absolute',left:760,top:140,opacity:0.55}}><Globe size={820} rot={-80+abs*6} tilt={-10} grat /></div>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(5,10,24,0.55), rgba(5,10,24,0.85))'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 40, letterSpacing: 8, color: C.teal, opacity: ez(0, 0.5, t)}}>ONE QUESTION</div>
      <Kinetic words={[['Where', q], ['can we get', tw('can', q)], ['speed', tw('speed', q)], ['for', tw('for', q)], ['FREE?', tw('free', q)]]} abs={abs} size={130} y={340} hl={[4]} gap={30} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 300, color: C.amber, opacity: 0.18 + 0.12 * Math.sin(abs * 4), transform: `scale(${1 + 0.04 * Math.sin(abs * 3)})`}}>?</div>
    </AbsoluteFill>
  );
};

export const SpeedKmh: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={10} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 240, textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 40, letterSpacing: 8, color: C.teal}}>ORBIT SPEED</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 320, textAlign: 'center', fontSize: 300, color: C.amber, textShadow: '0 0 60px rgba(255,176,32,0.5)'}}>
        <Counter to={28000} at={0.2} dur={1.6} abs={t} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 660, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 90, color: C.ice}}>km every hour</div>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={((abs * 1400 + i * 340) % 2200) - 200} y={860 + (i % 3) * 36} width={260} height={6} rx={3} fill={C.teal} opacity={0.5} />)}
      </svg>
    </AbsoluteFill>
  );
};
