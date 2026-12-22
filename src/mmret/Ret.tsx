import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts, FPS, Finish, Brand, ease, GOLD, Dust} from './theme';
import {BEATS, TOTAL_S} from './scenes';
import {Slide, SubButton, ShareButton, QrAd} from './scenesE';

export const RET_TOTAL = Math.round(TOTAL_S * FPS);
const Beat: React.FC<{a: number; d: number; C: React.FC<any>; i: number}> = ({a, d, C, i}) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const e = 1 - Math.pow(1 - Math.min(1, t / 0.4), 3); const x = Math.pow(Math.max(0, Math.min(1, (t - (d - 0.2)) / 0.2)), 2);
  const dir = i % 3; const tx = (dir === 0 ? 140 : dir === 1 ? -140 : 0) * (1 - e), ty = (dir === 2 ? 100 : 0) * (1 - e); const blur = (1 - e) * 12 + x * 10;
  const sw = Math.min(1, t / 0.5);
  return (
    <AbsoluteFill style={{opacity: Math.min(1, 0.5 + t / 0.2), filter: blur > 0.3 ? `blur(${blur}px)` : undefined, transform: `translate(${tx}px, ${ty}px) scale(${1 + 0.025 * Math.min(1, t / d) + (1 - e) * 0.07 + x * 0.06})`}}>
      <C T={a + t} t={t} d={d} />
      {sw < 1 && <AbsoluteFill style={{background: `linear-gradient(105deg, transparent ${sw * 160 - 45}%, rgba(242,193,78,${0.38 * (1 - sw)}) ${sw * 160 - 20}%, transparent ${sw * 160}%)`, mixBlendMode: 'screen'}} />}
    </AbsoluteFill>
  );
};
const Top: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <Slide t={t} a={133} len={3.6} x={1420} y={140}><SubButton t={t - 133} at={1.2} scale={0.7} /></Slide>
      <Slide t={t} a={200} len={5.6} x={1500} y={40}><QrAd t={t - 200} /></Slide>
      <Slide t={t} a={266} len={3.4} x={1540} y={60}><div style={{transform: 'scale(.75)'}}><ShareButton t={t - 266} at={1.0} /></div></Slide>
      <Slide t={t} a={389.6} len={3.4} x={1420} y={60}><SubButton t={t - 389.6} at={1.0} scale={0.7} /></Slide>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 8, width: `${Math.min(1, t / TOTAL_S) * 100}%`, background: 'linear-gradient(90deg,#FF3B30,#F2C14E)', boxShadow: `0 0 18px ${GOLD}`}} />
    </AbsoluteFill>
  );
};
export const Ret: React.FC = () => (
  <AbsoluteFill style={{background: '#0A111C'}}>
    <Fonts />
    {BEATS.map(([a, C], i) => {
      const b = i + 1 < BEATS.length ? BEATS[i + 1][0] : TOTAL_S;
      return <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round(b * FPS) - Math.round(a * FPS)}><Beat a={a} d={b - a} C={C} i={i} /></Sequence>;
    })}
    <AbsoluteFill style={{opacity: 0.6}}><Dust n={28} /></AbsoluteFill>
    <Top />
    <Finish />
    <Brand />
    <Audio src={staticFile('mmret/mix.mp3')} />
  </AbsoluteFill>
);
