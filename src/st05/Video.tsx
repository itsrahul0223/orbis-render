import React from 'react';
import {AbsoluteFill, Img, Audio, staticFile, useCurrentFrame, Sequence, OffthreadVideo, Loop} from 'remotion';
import {Fonts, Logo, Captions, Vignette, SubPill, QrAd, SENT, FPS, ez, C, HEAD} from './kit';
import * as D from './diagrams';

const N = SENT.length;
export const ST05_FRAMES = Math.ceil((SENT[N - 1][2] + 3) * FPS);
const Clip: React.FC<{n: string; t: number; text?: string; z?: number; from?: number}> = ({n, t, text, z = 1.1, from = 0}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <Loop durationInFrames={Math.floor(7.9 * FPS)}>
      <OffthreadVideo src={staticFile(`st05/clips/${n}.mp4`)} muted startFrom={Math.round(from * FPS)} style={{width: 1920, height: 1080, objectFit: 'cover', transform: `scale(${z + t * 0.008})`, transformOrigin: z > 1.2 ? '50% 35%' : '0% 0%'}} />
    </Loop>
    {text && <AbsoluteFill style={{background: 'linear-gradient(105deg, rgba(4,9,22,0.85) 0%, rgba(4,9,22,0.45) 32%, transparent 52%)'}} />}
    {text && <div style={{position: 'absolute', left: 90, top: 190, maxWidth: 900, fontFamily: HEAD, fontWeight: 700, fontSize: 84, color: C.ice, textShadow: '0 4px 24px #000', opacity: ez(0.3, 0.8, t)}}>{text}</div>}
  </AbsoluteFill>
);
type Sc = [number, (t: number) => React.ReactNode];
// [first sentence index, scene]
const LIST: Sc[] = [
  [0, (t) => <Clip n="c1_shawl" t={t} />],
  [1, (t) => <D.Card t={t} img="delhi1" top="North India, late December" big="Fog and cold" />],
  [3, (t) => <D.Orbit t={t} focus="near" />],
  [4, (t) => <D.Card t={t} img="sun0" top="Closer than in May" big="Closer than ever" small="even on your hottest afternoon" />],
  [6, (t) => <D.BigQuestion t={t} top="Closer to the Sun than ever." big="So why so cold?" img="hima3" />],
  [7, (t) => <D.BigQuestion t={t} top="Near the heater = warm?" big="WRONG" img="sahara1" />],
  [9, (t) => <Clip n="c1_shawl" t={t} z={1.45} from={2} text="Closer to the heater, warmer?" />],
  [11, (t) => <Clip n="c3_torch" t={t} z={1.5} from={3} text="Students even write it in exams" />],
  [13, (t) => <Clip n="c2_shadow" t={t} text="What really makes summer" />],
  [14, (t) => <D.Orbit t={t} />],
  [18, (t) => <D.Card t={t} img="aus4" top="The closest point" big="Perihelion" small="3 January 2027" />],
  [21, (t) => <D.Orbit t={t} />],
  [22, (t) => <D.MoonScale t={t} />],
  [24, (t) => <D.Percent t={t} />],
  [25, (t) => <D.Lamp t={t} />],
  [27, (t) => <D.Spread t={t} />],
  [29, (t) => <Clip n="c1_shawl" t={t} z={1.6} from={1} text="Most sunshine of the year. In mid winter." />],
  [31, (t) => <D.BigQuestion t={t} top="Something stronger than distance" big="?" img="sunrise4" />],
  [32, (t) => <D.Card t={t} img="glint1" top="It beats 7% extra sunlight" big="What can?" />],
  [34, (t) => <Clip n="c1_shawl" t={t} text="Not clouds. Not fog." />],
  [36, (t) => <D.Card t={t} img="hima3" top="Cold Himalayan wind" big="Not the main reason" />],
  [38, (t) => <D.Tilt t={t} month="June" />],
  [41, (t) => <D.Top t={t} />],
  [43, (t) => <D.Tilt t={t} month="January" />],
  [45, (t) => <D.NoonSun t={t} />],
  [47, (t) => <Clip n="c2_shadow" t={t} z={1.5} from={3} text="Summer: tiny shadow" />],
  [50, (t) => <Clip n="c3_torch" t={t} text="Try this with a torch" />],
  [53, (t) => <D.Beam t={t} />],
  [55, (t) => <D.Beam t={t + 6} />],
  [58, (t) => <D.DayLength t={t} />],
  [61, (t) => <Clip n="c1_shawl" t={t} z={1.35} from={4} text="10 hours of weak sun" />],
  [63, (t) => <D.DayLength t={t} energy />],
  [65, (t) => <D.Card t={t} img="hima3" top="June vs January over Delhi" big="Almost 2x" small="the 7% bonus is a teaspoon in a bucket" />],
  [67, (t) => <D.Hemis t={t} />],
  [69, (t) => <D.Card t={t} img="aus0" top="Australia, Brazil, South Africa" big="Summer holidays" />],
  [72, (t) => <D.Card t={t} img="aus0" top="If distance caused summer" big="All hot at once?" small="It does not happen" />],
  [74, (t) => <D.BigQuestion t={t} top="South gets summer when we are closest." big="Hotter?" img="aus4" />],
  [78, (t) => <D.LandWater t={t} />],
  [81, (t) => <D.Card t={t} img="glint1" top="The ocean swallows the extra heat" big="and hides it" />],
  [83, (t) => <D.Card t={t} img="aus4" top="The whole planet is a bit warmer in" big="July" small="when it is farthest from the Sun" />],
  [84, (t) => <D.Orbit t={t} speed />],
  [86, (t) => <D.Card t={t} img="sunrise2" top="Worked out 400 years ago" big="Johannes Kepler" />],
  [88, (t) => <D.Card t={t} img="sunrise4" top="Early January speed" big="30+ km/s" small="about 1 km/s faster than July" />],
  [90, (t) => <D.Card t={t} img="aus4" top="Northern spring + summer" big="1 week longer" small="than autumn + winter" />],
  [91, (t) => <D.Cycle t={t} />],
  [93, (t) => <D.Card t={t} img="sunrise4" top="The date slides through the calendar" big="Slowly" />],
  [95, (t) => <D.Cycle t={t} past />],
  [97, (t) => <D.Card t={t} img="thar0" top="Stronger monsoon, greener land" big="Thar and Sahara" small="linked by scientists to the orbit" />],
  [98, (t) => <D.BigQuestion t={t} top="Once grass. Now sand." big="Orbit, over millennia" img="sahara2" />],
  [101, (t) => <D.Cycle t={t} />],
  [103, (t) => <D.Recap t={t} />],
  [109, (t) => <Clip n="c2_shadow" t={t} text="Mark your shadow on 3 January" />],
  [111, (t) => <Clip n="c2_shadow" t={t} z={1.6} from={4} text="Noon, 3 January: mark the tip" />],
  [113, (t) => <D.Card t={t} img="sunrise2" top="Repeat in March and June" big="Watch it shrink" small="you are measuring the tilt" />],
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
      {['bm', 'sun0'].map((n) => <Img key={n} src={D.na(n)} style={{position: 'absolute', width: 1, height: 1, opacity: 0}} />)}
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
