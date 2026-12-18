import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {Bg, Earth, Sat, Title, Chip, Stamp, Card, Src, Btn, C, SERIF, SANS, ease, useL, mix} from './kit7';

const Row: React.FC<{x: number; y: number; t: string; c: string; t0: number; w?: number}> = ({x, y, t, c, t0, w = 760}) => {
  const s = useL(); const p = ease(t0, t0 + 0.5, s);
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, transform: `translateX(${(1 - p) * -40}px)`, padding: '20px 26px', borderLeft: `6px solid ${c}`, background: 'rgba(10,22,48,.78)', borderRadius: 12, fontFamily: SANS, fontWeight: 600, fontSize: 38, color: C.ice, lineHeight: 1.25}}>{t}</div>;
};
export const Ch10A: React.FC = () => (
  <AbsoluteFill><Bg />
    <Title k="India's dilemma" t="Should India build its own space weapons?" x={120} y={90} w={1500} size={86} />
    <div style={{position: 'absolute', left: 120, top: 440, fontFamily: SANS, fontWeight: 800, fontSize: 34, letterSpacing: 6, color: C.green}}>REASONS FOR YES</div>
    <Row x={120} y={500} t="China, a neighbour, is testing" c={C.green} t0={1} /><Row x={120} y={650} t="India showed in 2019 it can hit a satellite" c={C.green} t0={3} /><Row x={120} y={800} t="Mission Sudarshan Chakra: layered shield, target 2035" c={C.green} t0={5} />
    <div style={{position: 'absolute', left: 1040, top: 440, fontFamily: SANS, fontWeight: 800, fontSize: 34, letterSpacing: 6, color: C.red}}>REASONS FOR NO</div>
    <Row x={1040} y={500} t="A space interceptor fleet is a trillion-dollar bet" c={C.red} t0={8} /><Row x={1040} y={650} t="India's money is limited" c={C.red} t0={10} /><Row x={1040} y={800} t="More debris and tests in the sky India's own satellites use" c={C.red} t0={12} />
  </AbsoluteFill>
);
const Step: React.FC<{x: number; n: string; t: string; d: string; t0: number; c: string}> = ({x, n, t, d, t0, c}) => {
  const s = useL(); const p = ease(t0, t0 + 0.7, s, Easing.out(Easing.back(1.3)));
  return <div style={{position: 'absolute', left: x, top: 300, width: 540, height: 520, opacity: p, transform: `translateY(${(1 - p) * 50}px)`, borderRadius: 26, border: `2px solid ${c}`, background: 'linear-gradient(160deg, rgba(14,30,62,.9), rgba(5,11,26,.85))', padding: 34, boxSizing: 'border-box', boxShadow: `0 0 50px ${c}33`}}>
    <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 110, color: c, lineHeight: 1}}>{n}</div>
    <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 64, color: C.ice, marginTop: 12, lineHeight: 1.05}}>{t}</div>
    <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 33, color: C.dim, marginTop: 16, lineHeight: 1.3}}>{d}</div>
  </div>;
};
export const Ch10B: React.FC = () => (
  <AbsoluteFill><Bg /><Earth cy={1800} R={1000} />
    <Title k="Our view" t="Do not copy the American fleet" x={120} y={90} w={1500} size={88} />
    <Step x={120} n="1" t="Build the eyes" d="Early-warning satellites, better radars, spare satellites that replace fast" t0={2} c={C.cyan} />
    <Step x={700} n="2" t="Shooters on the ground" d="Layered interceptors, close to the ground" t0={9} c={C.amber} />
    <Step x={1280} n="3" t="Push for a UN ban" d="No nuclear weapons or debris-making tests in orbit. India has the most to lose from a broken sky." t0={17} c={C.green} />
  </AbsoluteFill>
);
export const Ch11A: React.FC = () => (
  <AbsoluteFill><Bg /><Title k="What to watch next" t="Three signals" x={120} y={90} w={1500} size={96} />
    <Row x={120} y={330} t="1 · Any official word from China on Shiyan-33, and whether the test hit" c={C.cyan} t0={1.5} w={1500} />
    <Row x={120} y={470} t="2 · Whether Russia really launches that satellite, and how America reacts" c={C.amber} t0={6} w={1500} />
    <Row x={120} y={610} t="3 · The US space-interceptor test planned for 2028, and whether the price keeps rising" c={C.green} t0={11} w={1500} />
  </AbsoluteFill>
);
export const Ch11B: React.FC = () => (
  <AbsoluteFill><Bg /><Title k="A simple rule for every space-weapon claim" t="Ask three questions" x={120} y={90} w={1500} size={88} />
    <Step x={120} n="1" t="Measured, announced, or imagined?" d="Where does the number come from?" t0={1.5} c={C.cyan} />
    <Step x={700} n="2" t="Who said it?" d="One anonymous source, an agency, or an official?" t0={4.5} c={C.amber} />
    <Step x={1280} n="3" t="Who gains?" d="Who benefits if you believe it?" t0={7.5} c={C.red} />
  </AbsoluteFill>
);
export const EndCard: React.FC = () => {
  const s = useL();
  return (
    <AbsoluteFill><Bg /><Earth cy={1750} R={1000} />
      <Title k="Orbis Report" t="Follow the engine of the next big story" x={120} y={110} w={1500} size={96} />
      <Btn x={160} y={480} t="SUBSCRIBE" icon="play" c="#ff3b30" t0={1.4} big /><Btn x={160} y={650} t="SHARE" icon="share" c="#2f7bff" t0={2.6} big /><Btn x={160} y={820} t="TURN ON THE BELL" icon="bell" c="#f5a623" t0={3.8} big />
      <Chip x={900} y={560} t="Next: follow the money behind the missile" c={C.cyan} t0={5} size={30} />
    </AbsoluteFill>
  );
};
export const MidCta: React.FC<{kind: 'sub' | 'share'}> = ({kind}) => {
  const s = useL(); const o = ease(0, 0.5, s) * (1 - ease(5.2, 5.9, s));
  return <div style={{position: 'absolute', left: 120, bottom: 60, opacity: o, transform: `translateY(${(1 - o) * 40}px)`}}><Btn x={0} y={0} t={kind === 'sub' ? 'SUBSCRIBE' : 'SHARE'} icon={kind === 'sub' ? 'play' : 'share'} c={kind === 'sub' ? '#ff3b30' : '#2f7bff'} /></div>;
};
