import React from 'react';
import {Composition} from 'remotion';
import {Gym, TOTAL} from './Gym';

export const Root: React.FC = () => (
  <Composition id="Gym" component={Gym} width={1920} height={1080} fps={30} durationInFrames={TOTAL} />
);
