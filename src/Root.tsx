import React from 'react';
import {Composition} from 'remotion';
import {Fruits, TOTAL} from './Fruits';

export const Root: React.FC = () => (
  <Composition id="Fruits" component={Fruits} width={1920} height={1080} fps={30} durationInFrames={TOTAL} />
);
