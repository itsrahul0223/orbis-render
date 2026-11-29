import React from 'react';
import {Composition} from 'remotion';
import {KitDemo} from './KitDemo';
import {Covid, TOTAL} from './Covid';
import {ShortCovid, SHORT_TOTAL} from './ShortCovid';
import {Money, MONEY_TOTAL} from './Money';
import {Ep02, EP02_TOTAL} from './Ep02';

export const Root: React.FC = () => (
  <>
    <Composition id="Covid" component={Covid} width={1920} height={1080} fps={30} durationInFrames={TOTAL} />
    <Composition id="ShortCovid" component={ShortCovid} width={1080} height={1920} fps={30} durationInFrames={SHORT_TOTAL} />
    <Composition id="Money" component={Money} width={1920} height={1080} fps={30} durationInFrames={MONEY_TOTAL} />
    <Composition id="Ep02" component={Ep02} width={1920} height={1080} fps={30} durationInFrames={EP02_TOTAL} />
    <Composition id="KitDemo" component={KitDemo} width={1920} height={1080} fps={30} durationInFrames={150} />
  </>
);
