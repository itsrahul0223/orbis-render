import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts, FPS, Finish, BeatCtx, Brand} from './theme';
import {BEATS, TOTAL_S} from './beats';
import {Overlays} from './overlays';

export const AIR_TOTAL = Math.round(TOTAL_S * FPS);
const Scene: React.FC<{k: string; a: number; d: number; o: any}> = ({k, a, d, o}) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const R: any = require('./registry').REG; const C = R[k];
  if (!C) return <AbsoluteFill style={{background: '#300'}} />;
  const c = () => 0; const p = Math.min(1, t / Math.max(d, 1));
  return <AbsoluteFill style={{transform: `scale(${1 + 0.045 * p}) translate(${(0.5 - p) * 18}px, ${(0.5 - p) * 8}px)`}}><C t={t} a={a} d={d} c={c} {...o} /></AbsoluteFill>;
};
export const Air: React.FC = () => (
  <AbsoluteFill style={{background: '#0A111C'}}>
    <Fonts />
    {BEATS.map((b, i) => {
      const from = Math.round(b.a * FPS), dur = Math.round(b.b * FPS) - from + 1;
      return <Sequence key={i} from={from} durationInFrames={dur} layout="none"><AbsoluteFill><BeatCtx.Provider value={b.a}><Scene k={b.k} a={b.a} d={b.b - b.a} o={b.o || {}} /></BeatCtx.Provider></AbsoluteFill></Sequence>;
    })}
    <Overlays />
    <Finish />
    <Brand />
    <Audio src={staticFile('mmair/mix.mp3')} />
  </AbsoluteFill>
);
