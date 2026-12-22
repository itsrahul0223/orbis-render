import React from 'react';
import {AbsoluteFill, Easing, random} from 'remotion';
import {C, W, H, HEAD, BODY, Bg, Kinetic, Glass, Chip, Label, BarRow, Arrow, useLocal, ez, tw} from './kit';
import {SP, Clip, Body} from './scenes1';

const Sec: React.FC<{abs: number; at: number; title: string; sub?: string; color?: string}> = ({abs, at, title, sub, color = C.amber}) => (
  <>
    <Label x={110} y={150} text={title} at={at} abs={abs} size={34} color={color} weight={700} font={HEAD} />
    {sub && <Label x={110} y={196} text={sub} at={at + 0.15} abs={abs} size={62} color={C.ice} weight={700} font={HEAD} />}
  </>
);

/** 9 FOOD + SKIN */
export const FoodSkin: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const blocked = ez(tw('blocks', a), tw('blocks', a) + 1.2, abs);
  const peel = ez(tw('soles', a), tw('soles', a) + 1.5, abs);
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={50} />
      <Sec abs={abs} at={a} title="MORE ODDITIES" sub="Boring food. Peeling feet." />
      <Glass x={110} y={400} w={850} h={520}>
        <svg width={850} height={520} viewBox="0 0 850 520">
          <ellipse cx="260" cy="270" rx="120" ry="150" fill="#d9a37a" stroke="#fff" strokeWidth="4" />
          <path d="M260 250 q-20 60 0 90 q20 -30 0 -90" fill="#b87d5a" />
          <circle cx="260" cy="330" r={26 + blocked * 18} fill={`rgba(120,160,255,${0.2 + blocked * 0.55})`} />
          <text x="520" y="190" fill={C.ice} fontSize="40" fontFamily="Inter" fontWeight="700">Nose slightly blocked</text>
          <text x="520" y="250" fill={C.dim} fontSize="32" fontFamily="Inter">like a cold</text>
          <text x="520" y="360" fill={C.amber} fontSize="44" fontFamily="Inter" fontWeight="700">Strong flavours win</text>
          <g transform="translate(560,400)"><rect x="0" y="0" width="46" height="90" rx="12" fill="#e03a1e" /><rect x="10" y="-26" width="26" height="30" rx="6" fill="#222" /></g>
        </svg>
      </Glass>
      <Glass x={1010} y={400} w={800} h={520}>
        <svg width={800} height={520} viewBox="0 0 800 520">
          <path d="M120 120 C60 200 60 380 180 440 C300 480 360 380 330 260 C300 160 260 100 220 100 Z" fill="#d9a37a" stroke="#fff" strokeWidth="4" />
          <ellipse cx="190" cy="430" rx="95" ry="38" fill="#f1c9a7" opacity={1 - peel * 0.4} />
          <path d={`M150 130 q40 -40 90 -10 q${20 + peel * 30} ${10 + peel * 20} ${peel * 40} ${40 + peel * 20}`} stroke="#8d5a3a" strokeWidth="8" fill="none" />
          <text x="400" y="190" fill={C.ice} fontSize="40" fontFamily="Inter" fontWeight="700">Soles: thin and soft</text>
          <text x="400" y="250" fill={C.dim} fontSize="32" fontFamily="Inter">never touch a floor</text>
          <text x="400" y="360" fill={C.amber} fontSize="40" fontFamily="Inter" fontWeight="700">Top of foot: hard, peels</text>
        </svg>
      </Glass>
    </AbsoluteFill>
  );
};

/** 10 TEARS: Earth tear falls, orbit tear is a ball that stays */
export const Tears: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const fall = ez(tw('rolls', a), tw('rolls', a) + 1.6, abs, Easing.in(Easing.quad));
  const ball = ez(tw('gathers', a), tw('gathers', a) + 1.4, abs);
  const eye = (cx: number, extra: React.ReactNode) => (
    <g transform={`translate(${cx},560)`}>
      <ellipse cx="0" cy="0" rx="190" ry="100" fill="#f6f1ea" stroke="#fff" strokeWidth="4" />
      <circle cx="0" cy="0" r="62" fill="#4a6a9a" /><circle cx="0" cy="0" r="30" fill="#0a0f1c" /><circle cx="16" cy="-18" r="10" fill="#fff" />
      {extra}
    </g>
  );
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={0} />
      <Sec abs={abs} at={a} title="THE ONE I PROMISED" sub="Tears." />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {eye(520, <path d={`M60 80 q16 24 0 36 q-16 -12 0 -36`} fill="#8fd4ff" transform={`translate(${fall * 20},${fall * 330})`} opacity={1 - fall * 0.2} />)}
        {eye(1380, <g><circle cx="86" cy={110 - ball * 20} r={20 + ball * 46} fill="rgba(150,220,255,0.55)" stroke="#cfeeff" strokeWidth="4" />
          <circle cx={74} cy={96 - ball * 20} r={12} fill="rgba(255,255,255,0.8)" /></g>)}
      </svg>
      <Label x={520} y={400} text="EARTH" at={a + 0.5} abs={abs} size={44} color={C.teal} align="center" font={HEAD} weight={700} />
      <Label x={1380} y={400} text="ORBIT" at={a + 0.5} abs={abs} size={44} color={C.amber} align="center" font={HEAD} weight={700} />
      <Label x={520} y={780} text="Gravity pulls the tear down" at={tw('rolls', a)} abs={abs} size={36} align="center" />
      <Label x={1380} y={780} text="It cannot fall. It sticks to the eye." at={tw('wobbling', a)} abs={abs} size={36} align="center" />
    </AbsoluteFill>
  );
};

/** 11 SMELL OF SPACE */
export const Smell: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={70} />
      <Sec abs={abs} at={a} title="AFTER A SPACEWALK" sub="A burnt, metallic smell" />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <g transform="translate(560,600)"><rect x="-90" y="-210" width="180" height="300" rx="70" fill="#f1f4fa" stroke="#9fb5d6" strokeWidth="5" /><rect x="-60" y="-190" width="120" height="90" rx="40" fill="#1c2b4a" />
          <rect x="-150" y="-150" width="60" height="200" rx="28" fill="#f1f4fa" stroke="#9fb5d6" strokeWidth="5" /><rect x="90" y="-150" width="60" height="200" rx="28" fill="#f1f4fa" stroke="#9fb5d6" strokeWidth="5" /></g>
        {Array.from({length: 60}, (_, i) => {
          const k = (t * 0.5 + random('sm' + i)) % 1; const x = 560 + (random('sx' + i) - 0.5) * 360 + Math.sin(k * 8 + i) * 30; const y = 600 - k * 520;
          return <circle key={i} cx={x} cy={y} r={3 + random('sr' + i) * 6} fill={i % 3 ? '#ffb020' : '#ff6a3a'} opacity={(1 - k) * 0.8} />;
        })}
      </svg>
      <Glass x={1000} y={420} w={800} h={380}>
        <div style={{padding: 40, fontFamily: BODY, color: C.ice}}>
          <div style={{fontSize: 52, fontFamily: HEAD, fontWeight: 700}}>Hot metal. Seared steak.</div>
          <div style={{fontSize: 36, color: C.dim, marginTop: 22}}>Reported by astronauts. Scientists still study why.</div>
          <div style={{fontSize: 40, color: C.amber, marginTop: 30, fontWeight: 700}}>A report, not a rule.</div>
        </div>
      </Glass>
    </AbsoluteFill>
  );
};

/** 12 SUNRISES: orbit with sun rays, 16 per day counter */
export const Sunrises: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const n = Math.min(16, Math.floor(ez(tw('sixteen', a - 2), tw('sixteen', a - 2) + 5, abs) * 16));
  const ang = t * 1.6;
  return (
    <AbsoluteFill>
      <Clip n="p4_sunrise" scale={1.02 + t * 0.004} fallback={<Bg t={abs} hue={-10} />} />
      <AbsoluteFill style={{background: 'rgba(5,10,24,0.35)'}} />
      <Sec abs={abs} at={a} title="ONE DAY ON THE STATION" sub="16 sunrises. Every 90 minutes." />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <circle cx="1400" cy="660" r="190" fill="#1d5fb4" stroke="#7fd0ff" strokeWidth="4" />
        <path d={`M1400 470 A190 190 0 0 1 1400 850`} fill="rgba(255,176,32,0.55)" />
        <circle cx="1400" cy="660" r="270" fill="none" stroke="rgba(255,255,255,0.3)" strokeDasharray="8 12" strokeWidth="3" />
        <circle cx={1400 + Math.cos(ang) * 270} cy={660 + Math.sin(ang) * 270} r="16" fill="#fff" />
        <circle cx="520" cy="620" r={90 + Math.sin(t * 3) * 6} fill="#ffb020" opacity="0.9" /><circle cx="520" cy="620" r="150" fill="rgba(255,176,32,0.25)" />
      </svg>
      <div style={{position: 'absolute', left: 110, top: 760, fontFamily: HEAD, fontWeight: 700, fontSize: 180, color: C.amber}}>{n}<span style={{fontSize: 56, color: C.ice}}> sunrises / day</span></div>
      <Chip x={520} y={450} text="Body clock confused" at={tw('confused', a)} abs={abs} color={C.red} size={40} />
    </AbsoluteFill>
  );
};

/** 13 SLEEP + RADIATION */
export const Radiation: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const x = Math.round(ez(tw('several', a), tw('several', a) + 2, abs) * 6);
  const rays = Array.from({length: 40}, (_, i) => i);
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={80} />
      <Sec abs={abs} at={a} title="CHANGE #4" sub="Radiation" color={C.red} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <path d="M110 760 Q960 560 1810 760" stroke={C.teal} strokeWidth="12" fill="none" opacity="0.9" />
        <text x="960" y="600" fill={C.teal} fontSize="34" textAnchor="middle" fontFamily="Inter" fontWeight="700">Earth's air + magnetic field</text>
        {rays.map((i) => {
          const k = (t * 0.7 + i * 0.37) % 1; const px = 180 + (i % 20) * 80; const hit = px > 960; const yEnd = hit ? 1000 : 700;
          return <line key={i} x1={px} y1={300 + k * 20} x2={px - 20} y2={300 + k * (yEnd - 300)} stroke={hit ? '#ff6a3a' : 'rgba(255,255,255,0.3)'} strokeWidth="3" opacity={hit ? 0.9 : 0.5} />;
        })}
        <text x="1400" y="940" fill={C.red} fontSize="34" textAnchor="middle" fontFamily="Inter" fontWeight="700">Thinner shield on the station</text>
      </svg>
      <div style={{position: 'absolute', left: 110, top: 420, fontFamily: HEAD, fontWeight: 700, fontSize: 150, color: C.amber}}>~{x} <span style={{fontSize: 52, color: C.ice}}>chest X-rays</span></div>
      <Label x={110} y={600} text="worth of radiation, every single day" at={tw('single', a)} abs={abs} size={40} color={C.dim} />
      <Chip x={460} y={800} text="Within limits for this mission" at={tw('limits', a)} abs={abs} color={C.teal} size={36} />
    </AbsoluteFill>
  );
};

/** 14 GYM / PHARMACY / PLANNER */
export const ThreeTools: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const cards: [string, string, number, string][] = [['GYM', '2 hours a day', tw('gym', a), C.teal], ['PHARMACY', 'Vitamin D, calcium, careful food', tw('pharmacy', a), C.amber], ['PLANNER', 'Strict schedule, no wasted day', tw('planner', a + 1), C.blue]];
  return (
    <AbsoluteFill>
      <Clip n="p5_sleep" scale={1.02 + t * 0.004} fallback={<Bg t={abs} hue={-40} />} />
      <AbsoluteFill style={{background: 'rgba(5,10,24,0.6)'}} />
      <Sec abs={abs} at={a} title="HOW CREWS PROTECT THEMSELVES" sub="Gym + pharmacy + planner" />
      {cards.map(([h, s, at, col], i) => {
        const p = ez(at, at + 0.6, abs);
        return <Glass key={h} x={110 + i * 590} y={430} w={540} h={400} style={{opacity: p, transform: `translateY(${(1 - p) * 60}px)`, borderColor: col}}>
          <div style={{padding: 34, fontFamily: BODY, color: C.ice}}><div style={{fontFamily: HEAD, fontSize: 62, fontWeight: 700, color: col}}>{h}</div><div style={{fontSize: 38, marginTop: 20, color: C.ice}}>{s}</div></div>
        </Glass>;
      })}
    </AbsoluteFill>
  );
};

/** 15 EYES flatten (SANS) */
export const Eyes: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const press = ez(tw('pressure', a), tw('pressure', a) + 2, abs);
  const flat = ez(tw('flattens', a), tw('flattens', a) + 1.6, abs);
  const blur = ez(tw('blurry', a), tw('blurry', a) + 1, abs);
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={-70} />
      <Sec abs={abs} at={a} title="THE ONE THAT WORRIES DOCTORS" sub="Your eyes" color={C.red} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <g transform="translate(700,640)">
          <ellipse cx="0" cy="0" rx={210 - flat * 20} ry={210 - flat * 40} fill="#f6f1ea" stroke="#fff" strokeWidth="5" />
          <circle cx="-170" cy="0" r="70" fill="#7aa8ff" opacity="0.75" /><text x="-170" y="10" fontSize="26" textAnchor="middle" fill="#0a1630" fontFamily="Inter" fontWeight="700">LENS</text>
          <ellipse cx={140 - flat * 28} cy="0" rx={30} ry={150 - flat * 20} fill="#e0405a" opacity="0.4" />
          <Arrow x1={400} y1={0} x2={230 - flat * 40} y2={0} p={press} color={C.red} w={14} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 1130, top: 480, width: 700, fontFamily: BODY, color: C.ice}}>
        <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700}}>Pressure behind the eyeball</div>
        <div style={{fontSize: 40, color: C.dim, marginTop: 20, filter: `blur(${blur * 4}px)`}}>Vision gets blurry in some astronauts</div>
        <div style={{fontSize: 32, color: C.amber, marginTop: 30, opacity: ez(tw('syndrome', a), tw('syndrome', a) + 0.5, abs)}}>NASA name: spaceflight-associated neuro-ocular syndrome</div>
      </div>
      <Chip x={700} y={930} text="Many pack reading glasses" at={tw('reading', a)} abs={abs} color={C.teal} size={38} />
    </AbsoluteFill>
  );
};
