import React from 'react';
import {Composition} from 'remotion';
import {Covid, TOTAL} from './Covid';
import {ShortCovid, SHORT_TOTAL} from './ShortCovid';

export const Root: React.FC = () => (
  <>
    <Composition id="Covid" component={Covid} width={1920} height={1080} fps={30} durationInFrames={TOTAL} />
    <Composition id="ShortCovid" component={ShortCovid} width={1080} height={1920} fps={30} durationInFrames={SHORT_TOTAL} />
  </>
);
