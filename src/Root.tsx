import React from 'react';
import {Composition} from 'remotion';
import {Fruits, TOTAL} from './Fruits';
import {ShortFruits, SHORT_TOTAL} from './ShortFruits';

export const Root: React.FC = () => (
  <>
  <Composition id="ShortFruits" component={ShortFruits} width={1080} height={1920} fps={30} durationInFrames={SHORT_TOTAL} />
  <Composition id="Fruits" component={Fruits} width={1920} height={1080} fps={30} durationInFrames={TOTAL} />
  </>
);
