// Orbis Report ep05: composition from plan.json (tools/orb05/plan.py, word-synced).
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {color as C} from '../brand/orbis-report';
import {Fonts, Room, Finish, LogoBug, ein} from './kit';
import {ChipLayer} from './parts';
import plan from './plan.json';
import * as A from './scenes1';
import * as B from './scenes2';

export const ORB05_TOTAL: number = (plan as any).total;
type Scene = {id: string; comp: string; ch: string; from_: number; dur: number; cues: Record<string, number>; chips: [number, string][]; tr: string};
const SCENES: Scene[] = (plan as any).scenes;
export const REG: Record<string, React.FC<any>> = {
  Chapter: A.Chapter, Statement: A.Statement, Quote: A.Quote, OniChart: A.OniChart, StatCards: A.StatCards, PacificMap: A.PacificMap, Walker: A.Walker, RankBars: A.RankBars, Ladder: A.Ladder,
  ProbTimeline: A.ProbTimeline, Doc: A.Doc, HeatYears: B.HeatYears, MonthlyPeak: B.MonthlyPeak, ImpactGlobe: B.ImpactGlobe, IndiaMonsoon: B.IndiaMonsoon, RiceMap: B.RiceMap, FoodBars: B.FoodBars,
  LagBar: B.LagBar, CostBars: B.CostBars, DotGrid: B.DotGrid, Outlook: B.Outlook, Watch: B.Watch, Sources: B.Sources, Finale: B.Finale,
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
export const Orb05: React.FC = () => (
  <AbsoluteFill style={{background: C.bg.base}}>
    <Fonts />
    <Room />
    {SCENES.map((s) => {
      const Comp = REG[s.comp];
      return (
        <Sequence key={s.id} from={s.from_} durationInFrames={s.dur} name={s.id}>
          <Settle><Comp id={s.id} cues={s.cues} dur={s.dur} /></Settle>
          <ChipLayer chips={s.chips} />
          {s.tr === 'wipe' ? <Wipe /> : null}
        </Sequence>
      );
    })}
    <LogoBug />
    <Finish />
  </AbsoluteFill>
);
