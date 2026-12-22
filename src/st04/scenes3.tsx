import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {C, W, H, HEAD, BODY, Bg, Kinetic, Glass, Chip, Label, BarRow, useLocal, ez, tw} from './kit';
import {IndiaMap, SRI} from './maps';
import {SP, Clip, Body} from './scenes1';

const Sec: React.FC<{abs: number; at: number; title: string; sub?: string; color?: string}> = ({abs, at, title, sub, color = C.amber}) => (
  <>
    <Label x={110} y={150} text={title} at={at} abs={abs} size={34} color={color} weight={700} font={HEAD} />
    {sub && <Label x={110} y={196} text={sub} at={at + 0.15} abs={abs} size={62} color={C.ice} weight={700} font={HEAD} />}
  </>
);

/** 16 LANDING + REHAB timeline */
export const Landing: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const steps = ['Stretcher check', 'Walking', 'Balance', 'Strength', 'Back to normal'];
  const prog = ez(tw('weeks', a), tw('weeks', a) + 4, abs);
  return (
    <AbsoluteFill>
      <Clip n="p6_recovery" scale={1.02 + t * 0.004} fallback={<Bg t={abs} hue={30} />} />
      <AbsoluteFill style={{background: 'rgba(5,10,24,0.62)'}} />
      <Sec abs={abs} at={a} title="LANDING DAY" sub="Gravity came back all at once" />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <line x1="200" y1="760" x2="1720" y2="760" stroke="rgba(255,255,255,0.2)" strokeWidth="10" strokeLinecap="round" />
        <line x1="200" y1="760" x2={200 + 1520 * prog} y2="760" stroke={C.teal} strokeWidth="10" strokeLinecap="round" />
        {steps.map((s, i) => <g key={s}><circle cx={200 + i * 380} cy="760" r="22" fill={prog >= i / 4 ? C.amber : '#27395f'} stroke="#fff" strokeWidth="3" />
          <text x={200 + i * 380} y="830" fill={C.ice} fontSize="34" textAnchor="middle" fontFamily="Inter" fontWeight="600">{s}</text></g>)}
      </svg>
      <Chip x={960} y={500} text="NASA: in good health, recovering" at={tw('NASA', a)} abs={abs} color={C.teal} size={44} />
      <Chip x={960} y={640} text="Weeks of rehab, not days" at={tw('weeks', a)} abs={abs} color={C.amber} size={44} />
    </AbsoluteFill>
  );
};

/** 17 BRAIN RELEARNS: object floats / drops */
export const Brain: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const drop = ez(tw('drop', a), tw('drop', a) + 1.1, abs, Easing.in(Easing.quad));
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={40} />
      <Sec abs={abs} at={a} title="THE PART PEOPLE MISS" sub="The brain has to relearn too" />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <g transform="translate(560,700)"><path d="M0 0 q-30 -90 0 -150 q40 -40 80 0 q40 60 0 150 z" fill="#d9a37a" stroke="#fff" strokeWidth="4" /></g>
        <g transform={`translate(560,${480 + drop * 360}) rotate(${drop * 160})`}><rect x="-26" y="-40" width="52" height="80" rx="12" fill="#6fd0ff" stroke="#fff" strokeWidth="4" /></g>
        <text x="560" y="1010" fill={C.dim} fontSize="32" textAnchor="middle" fontFamily="Inter">In orbit, letting go = it stays in the air</text>
      </svg>
      <Glass x={1000} y={420} w={800} h={380}>
        <div style={{padding: 40, fontFamily: BODY, color: C.ice}}>
          <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700}}>"I keep dropping things"</div>
          <div style={{fontSize: 38, color: C.dim, marginTop: 24}}>Habit is a muscle too. It needs retraining.</div>
        </div>
      </Glass>
    </AbsoluteFill>
  );
};

/** 18 INDIA: Gaganyaan short trip vs 286 days */
export const India: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={0} />
      <IndiaMap w={W} h={H} center={[88, 21]} scale={1.1 + t * 0.01}>{(P) => { const [x, y] = P(SRI); const k = (t * 1.3) % 1;
        return <g><circle cx={x} cy={y} r={10 + k * 60} fill="none" stroke={C.amber} strokeWidth={4 * (1 - k)} opacity={1 - k} /><circle cx={x} cy={y} r={12} fill={C.amber} stroke="#fff" strokeWidth={3} /></g>; }}</IndiaMap>
      <Sec abs={abs} at={a} title="NOW, INDIA" sub="Gaganyaan: about 400 km" />
      <BarRow x={1040} y={430} w={780} label="Gaganyaan trip" value={3} max={286} at={tw('few', a)} abs={abs} color={C.teal} unit=" days (a few)" fmt={(n) => (n < 3 ? '1' : '3')} />
      <BarRow x={1040} y={600} w={780} label="Sunita Williams stay" value={286} max={286} at={tw('long', a)} abs={abs} color={C.amber} unit=" days" dur={2.2} />
      <Chip x={1460} y={800} text="Fluid shift + space sickness" at={tw('fluid', a)} abs={abs} color={C.blue} size={38} />
      <Chip x={1460} y={880} text="Big bone/muscle loss = long stays" at={tw('losses', a)} abs={abs} color={C.red} size={34} />
    </AbsoluteFill>
  );
};

/** 19 TRAINING: centrifuge */
export const Centrifuge: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const spin = t * 140 * ez(a, a + 3, abs + 0) ;
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={-20} />
      <Sec abs={abs} at={a} title="ALREADY IN TRAINING" sub="Russia and India" />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <g transform="translate(1260,640)">
          <circle r="330" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="4" />
          <g transform={`rotate(${spin})`}><line x1="0" y1="0" x2="300" y2="0" stroke={C.amber} strokeWidth="12" strokeLinecap="round" /><rect x="260" y="-36" width="110" height="72" rx="16" fill="#e8f1ff" stroke={C.amber} strokeWidth="5" /></g>
          <circle r="26" fill="#fff" />
        </g>
      </svg>
      <Chip x={500} y={520} text="Simulators" at={tw('simulators', a)} abs={abs} color={C.teal} size={44} />
      <Chip x={500} y={640} text="Machines pressing the body" at={tw('machines', a)} abs={abs} color={C.amber} size={40} />
      <Chip x={500} y={760} text="Teach body + mind to stay calm" at={tw('calm', a)} abs={abs} color={C.blue} size={38} />
    </AbsoluteFill>
  );
};

/** 20 FUTURE: months-long missions, walks out vs carried */
export const Future: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const p = ez(tw('months', a), tw('months', a) + 4, abs);
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={20} />
      <Sec abs={abs} at={a} title="ONE DAY" sub="Indians will go for months" />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <line x1="160" y1="560" x2="1760" y2="560" stroke="rgba(255,255,255,0.2)" strokeWidth="12" strokeLinecap="round" />
        <line x1="160" y1="560" x2={160 + 1600 * p} y2="560" stroke={C.amber} strokeWidth="12" strokeLinecap="round" />
        {['Days', 'Weeks', 'Months'].map((m, i) => <g key={m}><circle cx={160 + i * 800} cy="560" r="22" fill={p >= i / 2 ? C.teal : '#27395f'} stroke="#fff" strokeWidth="3" /><text x={160 + i * 800} y="630" textAnchor="middle" fill={C.ice} fontSize="40" fontFamily="Inter" fontWeight="700">{m}</text></g>)}
      </svg>
      <Glass x={160} y={720} w={780} h={230}><div style={{padding: 30, fontFamily: HEAD, fontSize: 46, fontWeight: 700, color: C.teal}}>Exercise + medicine<div style={{fontSize: 34, color: C.ice, fontFamily: BODY, fontWeight: 500, marginTop: 10}}>decide who walks out</div></div></Glass>
      <Glass x={980} y={720} w={780} h={230}><div style={{padding: 30, fontFamily: HEAD, fontSize: 46, fontWeight: 700, color: C.amber}}>The science you just heard<div style={{fontSize: 34, color: C.ice, fontFamily: BODY, fontWeight: 500, marginTop: 10}}>is the user manual</div></div></Glass>
    </AbsoluteFill>
  );
};

/** 21 RECAP: nine changes row */
export const Recap: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const items = ['Blood', 'Bones', 'Muscles', 'Heart', 'Sleep', 'Taste', 'Height', 'Tears', 'Eyes'];
  return (
    <AbsoluteFill>
      <Clip n="p1_splash" from={4} scale={1.03} fallback={<Bg t={abs} hue={10} />} />
      <AbsoluteFill style={{background: 'rgba(5,10,24,0.7)'}} />
      <Sec abs={abs} at={a} title="THE STRETCHER WAS THE BILL" sub="Nine changes. Almost all came back." />
      {items.map((s, i) => { const at = tw(s.toLowerCase(), a); const p = ez(at, at + 0.4, abs);
        return <div key={s} style={{position: 'absolute', left: 140 + (i % 5) * 340, top: 480 + Math.floor(i / 5) * 190, width: 300, height: 140, borderRadius: 26, background: 'rgba(255,255,255,0.08)', border: `2px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: C.ice, opacity: p, transform: `scale(${0.8 + p * 0.2})`}}>{s}</div>; })}
      <Label x={110} y={880} text="Far more hopeful than the scary photos." at={tw('hopeful', a)} abs={abs} size={52} color={C.amber} font={HEAD} weight={700} />
    </AbsoluteFill>
  );
};

/** 22 END CTA */
export const EndCta: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const pulse = 1 + Math.sin(t * 5) * 0.03;
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={0} />
      <Kinetic words={[['FOLLOW', tw('follow', a)], ['SCIENCE TODAY', tw('science', a)]]} abs={abs} size={120} y={240} hl={[1]} />
      <Kinetic words={[['SHARE WITH ONE', tw('share', a)], ['SPACE FRIEND', tw('friend', a)]]} abs={abs} size={72} y={460} color={C.teal} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 700, display: 'flex', justifyContent: 'center', gap: 40}}>
        {['SUBSCRIBE', 'SHARE', 'SAVE'].map((s, i) => <div key={s} style={{transform: `scale(${pulse})`, padding: '26px 56px', borderRadius: 999, fontFamily: HEAD, fontWeight: 700, fontSize: 52, color: '#fff', background: i === 0 ? '#FF3B3B' : i === 1 ? '#17a897' : '#d88f10', boxShadow: '0 0 40px rgba(255,255,255,0.18)'}}>{s}</div>)}
      </div>
      <Label x={0} y={900} text="Would you spend nine months up there? Tell me below." at={tw('comments', a)} abs={abs} size={44} align="center" color={C.amber} />
    </AbsoluteFill>
  );
};
