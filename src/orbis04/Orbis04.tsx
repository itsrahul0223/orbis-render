import React from 'react';
import {AbsoluteFill, Sequence, Composition, registerRoot} from 'remotion';
import plan from './plan.json';
import {REG, Cta} from './scenes';
import {Fonts, Room, Finish, LogoBug, Settle, Wipe} from './kit';

const Orbis04: React.FC = () => (
  <AbsoluteFill>
    <Fonts />
    <Room />
    {(plan as any).scenes.map((s: any, i: number) => {
      const Comp = REG[s.comp];
      return (
        <Sequence key={i} from={s.from_} durationInFrames={s.dur} name={`${i} ${s.comp}`}>
          <Settle tr={s.tr}>{s.comp !== 'Clip' ? <Room /> : null}<Comp {...s.p} dur={s.dur} at={s.at} /></Settle>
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
