import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts, FPS, Finish, BeatCtx, Brand, SegCtx} from './theme';
import {BEATS, TOTAL_S} from './beats';
import {Overlays} from './overlays';

export const AIR_TOTAL = Math.round(TOTAL_S * FPS);
const Scene: React.FC<{k: string; a: number; d: number; o: any}> = ({k, a, d, o}) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const R: any = require('./registry').REG; const C = R[k];
  if (!C) return <AbsoluteFill style={{background: '#300'}} />;
  const n = Math.max(1, Math.ceil((d - 0.5) / 7)), len = d / n, seg = Math.min(n - 1, Math.floor(t / len)); const st = seg ? (t - seg * len) / 0.55 : 1;
  const c = () => 0; const p = Math.min(1, t / Math.max(d, 1)); const sw = Math.min(1, t / 0.55);
  // camera move between scenes: whip in from one side with blur, ease out, push away at the end
  const dir = Math.floor(a * 7) % 3; const e = 1 - Math.pow(1 - Math.min(1, t / 0.45), 3); const x = Math.pow(Math.max(0, Math.min(1, (t - (d - 0.22)) / 0.22)), 2);
  const tx = (dir === 0 ? 150 : dir === 1 ? -150 : 0) * (1 - e), ty = (dir === 2 ? 110 : 0) * (1 - e); const blur = (1 - e) * 14 + x * 12;
  // eased punch-in on every second shot, so a long hold reads as a new camera angle
  const punch = seg % 2 ? 1 - Math.pow(1 - Math.min(1, (t - seg * len) / 1.1), 3) : 0;
  return <AbsoluteFill style={{opacity: Math.min(1, 0.45 + t / 0.2), filter: blur > 0.3 ? `blur(${blur}px)` : undefined, transform: `translate(${tx + (0.5 - p) * 18}px, ${ty + (0.5 - p) * 8}px) scale(${1 + 0.035 * p + 0.045 * punch + (1 - e) * 0.07 + x * 0.06})`}}><SegCtx.Provider value={seg}><C t={t} a={a} d={d} c={c} {...o} /></SegCtx.Provider>{st < 1 && <AbsoluteFill style={{background: `linear-gradient(105deg, transparent ${st * 160 - 45}%, rgba(242,193,78,${0.38 * (1 - st)}) ${st * 160 - 20}%, transparent ${st * 160}%)`, mixBlendMode: 'screen'}} />}{sw < 1 && <AbsoluteFill style={{background: `linear-gradient(105deg, transparent ${sw * 160 - 45}%, rgba(242,193,78,${0.38 * (1 - sw)}) ${sw * 160 - 20}%, transparent ${sw * 160}%)`, mixBlendMode: 'screen'}} />}</AbsoluteFill>;
};
const CH: [number, string][] = [[23.96, 'THE LOAN THAT MADE NO SENSE'], [57.44, 'THE PRODUCT IS NOT THE SEAT'], [154.48, 'WHAT AMERICAN EXPRESS IS BUYING'], [210.46, 'WHY THE PLANE IS THE MARKETING'], [289.14, 'WHEN THE PLANES STOPPED'], [323.7, 'THE CATCH'], [397.4, 'WHAT IT MEANS FOR YOU']];
const Ticker: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let n = 0; for (let i = 0; i < CH.length; i++) if (t >= CH[i][0] + 3.5) n = i + 1;
  const prog = Math.min(1, t / TOTAL_S);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: 8, background: 'rgba(255,255,255,.12)'}}><div style={{width: `${prog * 100}%`, height: '100%', background: 'linear-gradient(90deg,#FF3B30,#F2C14E)', boxShadow: '0 0 18px rgba(242,193,78,.8)'}} /></div>
      {n > 0 && t < 433 && <div style={{position: 'absolute', right: 56, bottom: 34, fontFamily: "'MN', monospace", fontWeight: 700, fontSize: 28, letterSpacing: '0.16em', color: '#F2C14E', textShadow: '0 2px 14px rgba(0,0,0,.9)', padding: '8px 18px', borderRadius: 999, background: 'rgba(8,14,24,.6)', border: '1.5px solid rgba(242,193,78,.5)'}}>{String(n).padStart(2, '0')} · {CH[n - 1][1]}</div>}
    </AbsoluteFill>
  );
};
export const Air: React.FC = () => (
  <AbsoluteFill style={{background: '#0A111C'}}>
    <Fonts />
    {BEATS.map((b, i) => {
      const from = Math.round(b.a * FPS), dur = Math.round(b.b * FPS) - from + 1;
      return <Sequence key={i} from={from} durationInFrames={dur} layout="none"><AbsoluteFill><BeatCtx.Provider value={b.a}><Scene k={b.k} a={b.a} d={b.b - b.a} o={b.o || {}} /></BeatCtx.Provider></AbsoluteFill></Sequence>;
    })}
    <Overlays />
    <Ticker />
    <Finish />
    <Brand />
    <Audio src={staticFile('mmair/mix.mp3')} />
  </AbsoluteFill>
);
