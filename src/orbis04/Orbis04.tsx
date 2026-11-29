import React from 'react';
import {AbsoluteFill, Sequence, Composition, registerRoot} from 'remotion';
import plan from './plan.json';
import {REG, Cta} from './scenes';
import {Fonts, Room, Finish, LogoBug, Settle, Wipe, Hud} from './kit';
const CH: Record<string, string> = {'1': 'The race', '2': 'The physics wall', '3': 'Inside SR-1', '4': 'Cooling', '5': 'The meltdown myth', '6': 'Uncertainty', '7': 'Moon and India', end: 'Orbis Report'};
// real footage used as a soft backdrop behind designed scenes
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
    <Sequence durationInFrames={(plan as any).endFrom}><LogoBug /></Sequence>
    <Finish />
  </AbsoluteFill>
);
export const Root: React.FC = () => <Composition id="Orbis04" component={Orbis04} width={1920} height={1080} fps={30} durationInFrames={(plan as any).total} />;
registerRoot(Root);
