import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { ChannelLogo, FPS, PALETTE, SubscribePill } from './shared';
import { Scene1Hook, Scene2Ridgelines, Scene3Erosion, Scene4Globe, Scene5Sediment } from './scenes1_5';
import { Scene6DrillCore, Scene7ZirconSurvives, Scene8UraniumLeadStart, Scene9DecayCurve } from './scenes6_9';
import { Scene10Collision, Scene11DensityPlot, Scene12AgeCurve, Scene13Gondwana } from './scenes10_13';
import { Scene14BeltScale, Scene15Himalaya, Scene16BengalFan, Scene17MultiBelts } from './scenes14_17';
import { Scene18CrustLimit, Scene19GlobalShare, Scene20Gamburtsev, Scene21Nutrients } from './scenes18_21';
import { Scene22AlgaeCarbon, Scene23Cambrian, Scene24EvidenceGauge, Scene25PullBack } from './scenes22_25';

export interface LongScene2 {
  id: number;
  start: number;
  end: number;
  Component: React.FC<{ duration: number }>;
}

export const SCENES: LongScene2[] = [
  { id: 1, start: 0.0, end: 7.1, Component: Scene1Hook },
  { id: 2, start: 7.1, end: 13.0, Component: Scene2Ridgelines },
  { id: 3, start: 13.0, end: 18.8, Component: Scene3Erosion },
  { id: 4, start: 18.8, end: 27.1, Component: Scene4Globe },
  { id: 5, start: 27.1, end: 34.4, Component: Scene5Sediment },
  { id: 6, start: 34.4, end: 40.7, Component: Scene6DrillCore },
  { id: 7, start: 40.7, end: 46.9, Component: Scene7ZirconSurvives },
  { id: 8, start: 46.9, end: 55.9, Component: Scene8UraniumLeadStart },
  { id: 9, start: 55.9, end: 62.4, Component: Scene9DecayCurve },
  { id: 10, start: 62.4, end: 72.5, Component: Scene10Collision },
  { id: 11, start: 72.5, end: 82.5, Component: Scene11DensityPlot },
  { id: 12, start: 82.5, end: 89.6, Component: Scene12AgeCurve },
  { id: 13, start: 89.6, end: 96.7, Component: Scene13Gondwana },
  { id: 14, start: 96.7, end: 105.3, Component: Scene14BeltScale },
  { id: 15, start: 105.3, end: 113.9, Component: Scene15Himalaya },
  { id: 16, start: 113.9, end: 126.9, Component: Scene16BengalFan },
  { id: 17, start: 126.9, end: 134.9, Component: Scene17MultiBelts },
  { id: 18, start: 134.9, end: 142.1, Component: Scene18CrustLimit },
  { id: 19, start: 142.1, end: 148.7, Component: Scene19GlobalShare },
  { id: 20, start: 148.7, end: 163.6, Component: Scene20Gamburtsev },
  { id: 21, start: 163.6, end: 172.3, Component: Scene21Nutrients },
  { id: 22, start: 172.3, end: 183.3, Component: Scene22AlgaeCarbon },
  { id: 23, start: 183.3, end: 190.1, Component: Scene23Cambrian },
  { id: 24, start: 190.1, end: 202.4, Component: Scene24EvidenceGauge },
  { id: 25, start: 202.4, end: 210.0, Component: Scene25PullBack },
];

export const AntLong2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
    <Audio src={staticFile('ant/long_voice.mp3')} />
    {SCENES.map(({ id, start, end, Component }) => {
      const from = Math.round(start * FPS);
      const duration = Math.max(1, Math.round((end - start) * FPS));
      return (
        <Sequence key={id} from={from} durationInFrames={duration}>
          <Component duration={duration} />
        </Sequence>
      );
    })}
    <ChannelLogo />
    <SubscribePill startFrame={100 * FPS} />
  </AbsoluteFill>
);
