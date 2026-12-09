// Science Today ep02 — "The gravity dip south of India". Timeline from plan.json (tools/st02/plan.py, word-synced).
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {color as C} from '../brand/science-today';
import {Fonts, Room, Finish, LogoBug, ein} from '../st01/kit';
import plan from './plan.json';
import * as S from './scenes';

export const ST02_TOTAL: number = (plan as any).total;
type Scene = {id: string; comp: string; ch: string; from_: number; dur: number; cues: Record<string, number>; chips: [number, string][]; tr: string};
const SCENES: Scene[] = (plan as any).scenes;

const REG: Record<string, React.FC<any>> = {
  Chapter: S.Chapter, Statement: S.Statement, HeroGlobe: S.HeroGlobe, FlatMap: S.FlatMap, Profile: S.Profile, EllipsoidDiagram: S.EllipsoidDiagram, StripAway: S.StripAway,
  StatCards: S.StatCards, MassPull: S.MassPull, ShipYear: S.ShipYear, Altimeter: S.Altimeter, Grace: S.Grace, Tomography: S.Tomography, Rewind: S.Rewind, Models: S.Models,
  Cutaway: S.Cutaway, Doc: S.Doc, Caution: S.Caution, Finale: S.Finale, Sources: S.Sources,
};

const Wipe: React.FC = () => {
  const f = useCurrentFrame(); const p = ein(0, 14, f);
  if (f > 16) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', top: 0, bottom: 0, left: `${p * 110 - 10}%`, right: 0, background: C.bg.base}} />
      <div style={{position: 'absolute', top: 0, bottom: 0, left: `${p * 110 - 10}%`, width: 14, background: C.accent, filter: 'blur(1px)'}} />
    </AbsoluteFill>
  );
};
const Settle: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame(); const p = ein(0, 8, f);
  return <AbsoluteFill style={{opacity: 0.6 + 0.4 * p, transform: `scale(${1.012 - 0.012 * p})`}}>{children}</AbsoluteFill>;
};

export const St02: React.FC = () => (
  <AbsoluteFill style={{background: C.bg.base}}>
    <Fonts />
    <Room />
    {SCENES.map((s) => {
      const Comp = REG[s.comp];
      return (
        <Sequence key={s.id} from={s.from_} durationInFrames={s.dur} name={s.id}>
          <Settle><Comp id={s.id} cues={s.cues} dur={s.dur} /></Settle>
          <S.ChipLayer chips={s.chips} />
          {s.tr === 'wipe' ? <Wipe /> : null}
        </Sequence>
      );
    })}
    <LogoBug />
    <Finish />
  </AbsoluteFill>
);
