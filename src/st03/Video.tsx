import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, Sequence} from 'remotion';
import {Fonts, Logo, Captions, Vignette, SubPill, QrAd, SENT, FPS, sS, sE, tw} from './kit';
import * as A from './scenesA';
import * as B from './scenesB';
import * as D from './scenesC';

export const TOTAL_SEC = 494;
export const ST03_FRAMES = TOTAL_SEC * FPS;

type Sc = {from: number; to: number; C: React.FC<any>; p?: any};
const s = (i: number) => sS(i);
export const SCENES: Sc[] = [
  {from: 0.0, to: s(2) - 0.2, C: A.Hook1},
  {from: s(2) - 0.2, to: s(3), C: A.Gift400},
  {from: s(3), to: s(4), C: A.IndiaIntro},
  {from: s(4), to: s(5), C: A.Title},
  {from: s(5), to: s(7), C: A.UpSide},
  {from: s(7), to: s(8), C: A.Newton},
  {from: s(8), to: s(9), C: A.SpeedKmh},
  {from: s(9), to: s(11), C: A.FuelGauge},
  {from: s(11), to: s(13), C: A.FreeQ},
  ...B.SCENES_B,
  ...D.SCENES_C,
];

const ZoomWrap: React.FC<{dur: number; dir: number; children: React.ReactNode}> = ({dur, dir, children}) => {
  const f = useCurrentFrame();
  const p = Math.min(1, f / Math.max(1, dur * FPS));
  const sc = dir ? 1.0 + 0.07 * p : 1.07 - 0.07 * p;
  return <AbsoluteFill style={{transform: `scale(${sc}) translateX(${(dir ? -1 : 1) * p * 14}px)`, transformOrigin: '50% 50%'}}>{children}</AbsoluteFill>;
};

export const St03: React.FC = () => {
  const f = useCurrentFrame();
  const abs = f / FPS;
  return (
    <AbsoluteFill style={{background: '#050A18'}}>
      <Fonts />
      <Audio src={staticFile('st03/voice.mp3')} />
      {SCENES.map((sc, i) => (
        <Sequence key={i} from={Math.round(sc.from * FPS)} durationInFrames={Math.max(1, Math.round((sc.to - sc.from) * FPS))} layout="none">
          <ZoomWrap dur={sc.to - sc.from} dir={i % 2}><sc.C a={sc.from} b={sc.to} {...(sc.p || {})} /></ZoomWrap>
        </Sequence>
      ))}
      <Vignette />
      <Logo />
      <Captions abs={abs} />
      <SubPill abs={abs} at={s(22)} kind="subscribe" dur={4} />
      <SubPill abs={abs} at={s(60)} kind="share" dur={4} />
      <SubPill abs={abs} at={s(96)} kind="save" dur={4} />
      <SubPill abs={abs} at={s(113)} kind="subscribe" dur={4} />
      <QrAd abs={abs} at={s(70)} dur={8} />
      <QrAd abs={abs} at={s(110)} dur={8} />
    </AbsoluteFill>
  );
};
