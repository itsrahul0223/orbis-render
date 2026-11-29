import React from 'react';
import {AbsoluteFill, Sequence, Composition, registerRoot, Img, staticFile, useCurrentFrame} from 'remotion';
import plan from './plan.json';
import {REG, Cta} from './scenes';
import {Fonts, Room, Finish, LogoBug, Settle, Wipe, Hud} from './kit';
const CH: Record<string, string> = {'1': 'The race', '2': 'The physics wall', '3': 'Inside SR-1', '4': 'Cooling', '5': 'The meltdown myth', '6': 'Uncertainty', '7': 'Moon and India', end: 'Orbis Report'};
// real footage used as a soft backdrop behind designed scenes
// designed first frame: no black start
const Poster: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{opacity: Math.max(0, Math.min(1, (45 - f) / 15)), background: '#07070F'}}>
      <Img src={staticFile('nasa/sr1_right.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1 + f * 0.0008})`}} />
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(6,10,18,0.9) 0%, rgba(6,10,18,0.6) 34%, transparent 58%)'}} />
      <div style={{position: 'absolute', left: 120, top: 300, fontFamily: 'OR-Head', fontWeight: 700, fontSize: 132, lineHeight: 1.04, color: '#F2F0EA'}}>A nuclear<br />ship to <span style={{color: '#4FD8FF'}}>Mars</span></div>
      <div style={{position: 'absolute', left: 124, top: 620, fontFamily: 'OR-Mono', fontWeight: 600, fontSize: 38, color: '#F2F0EA'}}>SR-1 FREEDOM · 2028</div>
      <div style={{position: 'absolute', right: 150, bottom: 58, fontFamily: 'OR-Mono', fontWeight: 600, fontSize: 22, color: '#F2F0EA'}}>ARTIST'S CONCEPT: NASA</div>
    </AbsoluteFill>
  );
};
const BACK = ['n:ppe1', 'earth1', 'n:dsn', 'n:sr1_hero', 'earth2', 'n:ppe2', 'n:pia24581', 'n:moonbase'];

const Orbis04: React.FC = () => (
  <AbsoluteFill>
    <Fonts />
    <Room />
    {(plan as any).scenes.map((s: any, i: number) => {
      const Comp = REG[s.comp];
      return (
        <Sequence key={i} from={s.from_} durationInFrames={s.dur} name={`${i} ${s.comp}`}>
          <Settle tr={s.tr}>{s.comp !== 'Clip' ? <Room rings={s.comp !== 'MapScene'} clip={['Hero', 'End', 'MapScene', 'Helis', 'MoonBase', 'Chapter'].includes(s.comp) ? undefined : s.p.clip || BACK[i % BACK.length]} dur={s.dur} /> : null}<Comp {...s.p} clip={s.comp === 'Clip' || s.comp === 'Stat' ? s.p.clip : undefined} dur={s.dur} at={s.at} />
            <Hud chapter={CH[s.ch]} progress={(s.from_ + s.dur / 2) / (plan as any).total} /></Settle>
          {s.tr === 'wipe' ? <Wipe /> : null}
        </Sequence>
      );
    })}
    {(plan as any).cta.map((c: number) => <Sequence key={c} from={c} durationInFrames={140}><Cta /></Sequence>)}
      <Sequence durationInFrames={45}><Poster /></Sequence>
    <Sequence durationInFrames={(plan as any).endFrom}><LogoBug /></Sequence>
    <Finish />
  </AbsoluteFill>
);
export const Root: React.FC = () => <Composition id="Orbis04" component={Orbis04} width={1920} height={1080} fps={30} durationInFrames={(plan as any).total} />;
registerRoot(Root);
