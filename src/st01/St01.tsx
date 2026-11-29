// Science Today ep01 — "The South Atlantic Anomaly". Timeline comes from plan.json (tools/st01/plan.py, word-synced).
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {color as C} from '../brand/science-today';
import {Fonts, Room, Finish, LogoBug, ein, eout} from './kit';
import plan from './plan.json';
import * as A from './scenesA';
import * as B from './scenesB';

export const ST01_TOTAL: number = (plan as any).total;
type Scene = {id: string; comp: string; ch: string; from_: number; dur: number; cues: Record<string, number>; clip: string | null; tr: string};
const SCENES: Scene[] = (plan as any).scenes;

const REG: Record<string, React.FC<any>> = {
  GlobeOrbits: A.GlobeOrbits, MapScrub: A.MapScrub, MagReveal: A.MagReveal, GlobeTour: A.GlobeTour, NameCard: A.NameCard, YearGrid: A.YearGrid,
  SwarmSats: A.SwarmSats, SplitMap: A.SplitMap, HubbleOrbit: A.HubbleOrbit, OrbitTiles: A.OrbitTiles, Dose: A.Dose, AstroSat: A.AstroSat, Leo: A.Leo,
  Finale: A.Finale, Helena: A.Helena, Ancient: A.Ancient, CmbMap: A.CmbMap,
  Chapter: B.Chapter, Clip: B.Clip, Question: B.Question, Doc: B.Doc, Statement: B.Statement, Magnetosphere: B.Magnetosphere, Ceiling: B.Ceiling,
  VanAllen: B.VanAllen, Ladder: B.Ladder, BitFlip: B.BitFlip, CPM: B.CPM, Hitomi: B.Hitomi, Chain: B.Chain, Claims: B.Claims, AirShield: B.AirShield,
  TimeScale: B.TimeScale, Recur: B.Recur, Cutaway: B.Cutaway, TwoCol: B.TwoCol, Dipole: B.Dipole, Triad: B.Triad, Reversals: B.Reversals,
};

// chapter wipe: gold bar leads a dark mask across the frame (transition kind 2 of 3; the others are hard cut and zoom-through)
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

export const St01: React.FC = () => (
  <AbsoluteFill style={{background: C.bg.base}}>
    <Fonts />
    <Room />
    {SCENES.map((s) => {
      const Comp = REG[s.comp];
      return (
        <Sequence key={s.id} from={s.from_} durationInFrames={s.dur} name={s.id}>
          <Settle><Comp id={s.id} cues={s.cues} dur={s.dur} clip={s.clip} /></Settle>
          {s.tr === 'wipe' ? <Wipe /> : null}
        </Sequence>
      );
    })}
    <LogoBug />
    <Finish />
  </AbsoluteFill>
);
