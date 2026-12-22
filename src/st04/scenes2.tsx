import React from 'react';
import {AbsoluteFill, Easing, random} from 'remotion';
import {C, W, H, HEAD, BODY, Bg, Kinetic, Glass, Chip, Label, BarRow, Arrow, useLocal, ez, tw} from './kit';
import {SP, Clip, Body, Film} from './scenes1';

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
      {abs < tw('soles', a) - 0.3 ? <Film clips={['p15_food']} /> : <Film clips={['p16_feet']} />}
      <Sec abs={abs} at={a} title="MORE ODDITIES" sub="Boring food. Peeling feet." />
      <Label x={110} y={420} text="Nose slightly blocked, like a cold" at={tw('blocks', a)} abs={abs} size={52} />
      <Label x={110} y={520} text="Strong flavours win" at={tw('blocks', a) + 1.6} abs={abs} size={52} color={C.amber} />
      <Label x={110} y={660} text="Soles: thin and soft" at={tw('soles', a)} abs={abs} size={52} />
      <Label x={110} y={760} text="Top of foot: hard, peels" at={tw('soles', a) + 1.6} abs={abs} size={52} color={C.amber} />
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
      <Film clips={['p12_tear', 'p12_tear', 'p4_sunrise']} />
      <Sec abs={abs} at={a} title="THE ONE I PROMISED" sub="Tears." />
      <Label x={110} y={400} text="EARTH" at={a + 0.5} abs={abs} size={44} color={C.teal} font={HEAD} weight={700} />
      <Label x={110} y={660} text="ORBIT" at={a + 0.5} abs={abs} size={44} color={C.amber} font={HEAD} weight={700} />
      <Label x={110} y={480} text="Gravity pulls the tear down" at={tw('rolls', a)} abs={abs} size={36} />
      <Label x={110} y={740} text="It cannot fall. It sticks to the eye." at={tw('wobbling', a)} abs={abs} size={36} />
    </AbsoluteFill>
  );
};

/** 11 SMELL OF SPACE */
export const Smell: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill>
      <Film clips={['p17_airlock']} />
      <Sec abs={abs} at={a} title="AFTER A SPACEWALK" sub="A burnt, metallic smell" />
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
  const n = Math.min(16, Math.floor(ez(tw('^16$', a - 2), tw('^16$', a - 2) + 5, abs) * 16));
  const ang = t * 1.6;
  return (
    <AbsoluteFill>
      <Film clips={['p4_sunrise', 'p13_radiation', 'p4_sunrise']} />
      <Sec abs={abs} at={a} title="ONE DAY ON THE STATION" sub="16 sunrises. Every 90 minutes." />
      <div style={{position: 'absolute', left: 110, top: 760, fontFamily: HEAD, fontWeight: 700, fontSize: 180, color: C.amber, opacity: n ? 1 : 0}}>{n}<span style={{fontSize: 56, color: C.ice}}> sunrises / day</span></div>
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
      <Film clips={['p13_radiation', 'p4_sunrise', 'p13_radiation']} />
      <Sec abs={abs} at={a} title="CHANGE #4" sub="Radiation" color={C.red} />
      <div style={{position: 'absolute', left: 110, top: 420, fontFamily: HEAD, fontWeight: 700, fontSize: 150, color: C.amber, opacity: x ? 1 : 0}}>~{x} <span style={{fontSize: 52, color: C.ice}}>chest X-rays</span></div>
      <Label x={110} y={600} text="worth of radiation, every single day" at={tw('single', a)} abs={abs} size={40} color={C.dim} />
      <Chip x={460} y={760} text="Within limits for this mission" at={tw('limits', a)} abs={abs} color={C.teal} size={36} />
    </AbsoluteFill>
  );
};

/** 14 GYM / PHARMACY / PLANNER */
export const ThreeTools: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const cards: [string, string, number, string][] = [['GYM', '2 hours a day', tw('gym', a), C.teal], ['PHARMACY', 'Vitamin D, calcium, careful food', tw('pharmacy', a), C.amber], ['PLANNER', 'Strict schedule, no wasted day', tw('planner', a + 1), C.blue]];
  return (
    <AbsoluteFill>
      {abs < tw('^pharmacy', 299.7) - 0.2 ? <Film clips={['p3_treadmill']} /> : abs < tw('^planner', 304.9) - 0.6 ? <Film clips={['p15_food']} /> : <Film clips={['p5_sleep']} />}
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
      <Film clips={['p9_eye', 'p2_float', 'p9_eye']} />
      <Sec abs={abs} at={a} title="THE ONE THAT WORRIES DOCTORS" sub="Your eyes" color={C.red} />
      <div style={{position: 'absolute', left: 110, top: 420, width: 700, fontFamily: BODY, color: C.ice}}>
        <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700}}>Pressure behind the eyeball</div>
        <div style={{fontSize: 40, color: C.dim, marginTop: 20, filter: `blur(${blur * 4}px)`}}>Vision gets blurry in some astronauts</div>
        <div style={{fontSize: 32, color: C.amber, marginTop: 30, opacity: ez(tw('syndrome', a), tw('syndrome', a) + 0.5, abs)}}>NASA name: spaceflight-associated neuro-ocular syndrome</div>
      </div>
      <Chip x={430} y={880} text="Many pack reading glasses" at={tw('reading', a)} abs={abs} color={C.teal} size={38} />
    </AbsoluteFill>
  );
};
