import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts, FPS, wt, Finish, BeatCtx} from './theme';
import {Brand} from './theme';
import {SP} from './base';
import {BEATS, TOTAL_S} from './beats';
import {Overlays} from './overlays';

export const GOLD_TOTAL = Math.round(TOTAL_S * FPS);
const Scene: React.FC<{k: string; a: number; d: number; o: any}> = ({k, a, d, o}) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const c = (phrase: string, after?: number) => wt(phrase, after ?? a - 0.3) - a;
  const R: any = require('./registry').REG; const C = R[k];
  if (!C) return <AbsoluteFill style={{background: '#300'}} />;
  const p = Math.min(1, t / Math.max(d, 1));
  return <AbsoluteFill style={{transform: `scale(${1 + 0.035 * p}) translate(${(0.5 - p) * 16}px, ${(0.5 - p) * 6}px)`}}><C t={t} a={a} d={d} c={c} {...o} /></AbsoluteFill>;
};
export const Gold: React.FC = () => (
  <AbsoluteFill style={{background: '#0A111C'}}>
    <Fonts />
    {BEATS.map((b, i) => {
      const from = Math.round(b.a * FPS), dur = Math.round(b.b * FPS) - from + 1;
      return <Sequence key={i} from={from} durationInFrames={dur} layout="none"><AbsoluteFill><BeatCtx.Provider value={b.a}><Scene k={b.k} a={b.a} d={b.b - b.a} o={b.o || {}} /></BeatCtx.Provider></AbsoluteFill></Sequence>;
    })}
    <Overlays />
    <Finish />
    <Brand />
    <Audio src={staticFile('mmgold/voice.mp3')} />
  </AbsoluteFill>
);
