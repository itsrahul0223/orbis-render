import React from 'react';
import {Composition} from 'remotion';
import {KitDemo} from './KitDemo';
import {Test3D} from './Test3D';
import {ShortAcanthosis, ACN_TOTAL} from './ShortAcanthosis';
import {Covid, TOTAL} from './Covid';
import {ShortCovid, SHORT_TOTAL} from './ShortCovid';

export const Root: React.FC = () => (
  <>
    <Composition id="Covid" component={Covid} width={1920} height={1080} fps={30} durationInFrames={TOTAL} />
    <Composition id="ShortCovid" component={ShortCovid} width={1080} height={1920} fps={30} durationInFrames={SHORT_TOTAL} />
    <Composition id="KitDemo" component={KitDemo} width={1920} height={1080} fps={30} durationInFrames={150} />
    <Composition id="ShortAcanthosis" component={ShortAcanthosis} width={1080} height={1920} fps={30} durationInFrames={ACN_TOTAL} />
      <Composition id="Test3D" component={Test3D} width={1080} height={1920} fps={30} durationInFrames={150} />
  </>
);
