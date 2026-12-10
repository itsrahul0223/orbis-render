// G3 style frames for Orbis Report: cold open, chapter card, stat, chart, evidence, map (+ hero cross-section).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {color as C} from '../brand/orbis-report';
import {Fonts, Room, Finish, LogoBug} from './kit';
import * as A from './scenes1';
import * as B from './scenes2';

export const STYLE_FRAMES: {name: string; frame: number; el: React.ReactNode}[] = [
  {name: 'cold-open', frame: 330, el: <A.OniChart id="hook_oni" cues={{draw: 10, m97: 130, m15: 150, now: 190}} dur={400} />},
  {name: 'chapter-card', frame: 70, el: <A.Chapter id="ch2_card" cues={{}} dur={100} />},
  {name: 'stat', frame: 100, el: <A.StatCards id="hook_stat" cues={{a: 8, b: 30, c: 52}} dur={300} />},
  {name: 'chart', frame: 150, el: <A.RankBars id="s3_rank" cues={{}} dur={300} />},
  {name: 'evidence', frame: 210, el: <A.Doc id="doc_wmo" cues={{h0: 40, h1: 90, h2: 140}} dur={300} />},
  {name: 'map', frame: 170, el: <A.PacificMap id="ch1_map" cues={{warm: 20, b34: 10, b3: 60, b12: 100}} dur={300} />},
  {name: 'hero-walker', frame: 260, el: <A.Walker id="ch1_walker" cues={{weak: 40, loop: 190}} dur={300} />},
];
export const StyleFrame: React.FC<{k: number}> = ({k}) => (
  <AbsoluteFill style={{background: C.bg.base}}><Fonts /><Room />{STYLE_FRAMES[k].el}<LogoBug /><Finish /></AbsoluteFill>
);
