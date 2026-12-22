import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, Sequence, OffthreadVideo, Loop} from 'remotion';
import {Fonts, Logo, Captions, Vignette, SubPill, QrAd, SENT, FPS, ez, C, HEAD} from './kit';
import * as D from './diagrams';

const N = SENT.length;
export const ST05_FRAMES = Math.ceil((SENT[N - 1][2] + 3) * FPS);
const Clip: React.FC<{n: string; t: number; text?: string}> = ({n, t, text}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <Loop durationInFrames={Math.floor(7.9 * FPS)}>
      <OffthreadVideo src={staticFile(`st05/clips/${n}.mp4`)} muted style={{width: 1920, height: 1080, objectFit: 'cover', transform: 'scale(1.1)', transformOrigin: '0% 0%'}} />
    </Loop>
    {text && <div style={{position: 'absolute', left: 90, top: 190, maxWidth: 900, fontFamily: HEAD, fontWeight: 700, fontSize: 84, color: C.ice, textShadow: '0 4px 24px #000', opacity: ez(0.3, 0.8, t)}}>{text}</div>}
  </AbsoluteFill>
);
type Sc = [number, (t: number) => React.ReactNode];
// [first sentence index, scene]
const LIST: Sc[] = [
  [0, (t) => <Clip n="c1_shawl" t={t} />],
  [3, (t) => <D.Orbit t={t} focus="near" />],
  [6, (t) => <D.BigQuestion t={t} top="Closer to the Sun than ever." big="So why so cold?" />],
  [7, (t) => <D.BigQuestion t={t} top="Near the heater = warm?" big="WRONG" />],
  [13, (t) => <Clip n="c2_shadow" t={t} text="What really makes summer" />],
  [14, (t) => <D.Orbit t={t} />],
  [21, (t) => <D.Orbit t={t} />],
  [24, (t) => <D.Percent t={t} />],
  [31, (t) => <D.BigQuestion t={t} top="Something stronger than distance" big="?" />],
  [34, (t) => <Clip n="c1_shawl" t={t} text="Not clouds. Not fog." />],
  [38, (t) => <D.Tilt t={t} month="June" />],
  [43, (t) => <D.Tilt t={t} month="January" />],
  [45, (t) => <D.NoonSun t={t} />],
  [50, (t) => <Clip n="c3_torch" t={t} text="Try this with a torch" />],
  [53, (t) => <D.Beam t={t} />],
  [58, (t) => <D.DayLength t={t} />],
  [63, (t) => <D.DayLength t={t} energy />],
  [67, (t) => <D.Hemis t={t} />],
  [74, (t) => <D.BigQuestion t={t} top="South gets summer when we are closest." big="Hotter?" />],
  [78, (t) => <D.LandWater t={t} />],
  [84, (t) => <D.Orbit t={t} speed />],
  [91, (t) => <D.Cycle t={t} />],
  [95, (t) => <D.Cycle t={t} past />],
  [98, (t) => <D.BigQuestion t={t} top="Once grass. Now sand." big="Orbit, over millennia" />],
  [103, (t) => <D.Recap t={t} />],
  [109, (t) => <Clip n="c2_shadow" t={t} text="Mark your shadow on 3 January" />],
  [116, (t) => <Clip n="c1_shawl" t={t} />],
  [118, (t) => <D.EndCta t={t} />],
];
const starts = LIST.map(([i], k) => (k === 0 ? 0 : SENT[i][1]));
const SentCam: React.FC<{abs: number; children: React.ReactNode}> = ({abs, children}) => {
  let k = SENT.findIndex((x) => x[2] >= abs); if (k < 0) k = N - 1;
  const t0 = SENT[k][1], t = Math.max(0, abs - t0), p = Math.min(1, t / Math.max(1, SENT[k][2] - t0));
  const d = k % 4;
  const sc = [1 + 0.07 * p, 1.07 - 0.07 * p, 1.03 + 0.04 * p, 1.05][d];
  const dx = [-24 * p, 24 * p, 0, 20 - 40 * p][d];
  return <AbsoluteFill style={{transform: `translateX(${dx}px) scale(${sc})`}}>{children}<AbsoluteFill style={{background: `rgba(200,225,255,${0.18 * (1 - ez(0, 0.16, t))})`, mixBlendMode: 'screen'}} /></AbsoluteFill>;
};
const Scene: React.FC<{k: number}> = ({k}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill>{LIST[k][1](f / FPS)}</AbsoluteFill>;
};
export const St05: React.FC = () => {
  const f = useCurrentFrame();
  const abs = f / FPS;
  return (
    <AbsoluteFill style={{background: '#050A18'}}>
      <Fonts />
      <Audio src={staticFile('st05/voice.mp3')} />
      <Audio src={staticFile('st05/music.mp3')} loop volume={0.22} />
      <SentCam abs={abs}>
        {LIST.map((_, k) => {
          const from = Math.round(starts[k] * FPS), to = k + 1 < LIST.length ? Math.round(starts[k + 1] * FPS) : ST05_FRAMES;
          return <Sequence key={k} from={from} durationInFrames={Math.max(1, to - from)}><Scene k={k} /></Sequence>;
        })}
      </SentCam>
      <Vignette />
      <Logo />
      <Captions abs={abs} />
      <SubPill abs={abs} at={40} kind="subscribe" dur={4} />
      <SubPill abs={abs} at={150} kind="share" dur={4} />
      <SubPill abs={abs} at={320} kind="save" dur={4} />
      <SubPill abs={abs} at={SENT[118][1]} kind="subscribe" dur={5} />
      <QrAd abs={abs} at={230} dur={12} />
    </AbsoluteFill>
  );
};
