import React from 'react';
import {Composition} from 'remotion';
import {KitDemo} from './KitDemo';
import {Covid, TOTAL} from './Covid';
import {ShortCovid, SHORT_TOTAL} from './ShortCovid';
import {Anaemia, ANAEMIA_TOTAL} from './Anaemia';
import {ShortHex, HEX_TOTAL, ShortPaneer, PANEER_TOTAL, ShortNSQ, NSQ_TOTAL, ShortAbx, ABX_TOTAL} from './ShortsW1';

export const Root: React.FC = () => (
  <>
    <Composition id="Anaemia" component={Anaemia} width={1920} height={1080} fps={30} durationInFrames={ANAEMIA_TOTAL} />
    <Composition id="ShortHex" component={ShortHex} width={1080} height={1920} fps={30} durationInFrames={HEX_TOTAL} />
    <Composition id="ShortPaneer" component={ShortPaneer} width={1080} height={1920} fps={30} durationInFrames={PANEER_TOTAL} />
    <Composition id="ShortNSQ" component={ShortNSQ} width={1080} height={1920} fps={30} durationInFrames={NSQ_TOTAL} />
    <Composition id="ShortAbx" component={ShortAbx} width={1080} height={1920} fps={30} durationInFrames={ABX_TOTAL} />
    <Composition id="Covid" component={Covid} width={1920} height={1080} fps={30} durationInFrames={TOTAL} />
    <Composition id="ShortCovid" component={ShortCovid} width={1080} height={1920} fps={30} durationInFrames={SHORT_TOTAL} />
    <Composition id="KitDemo" component={KitDemo} width={1920} height={1080} fps={30} durationInFrames={150} />
  </>
);
