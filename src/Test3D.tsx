import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SkinScene} from './Scene3D';
import {Txt, Kicker, FontLoader, RED, TEAL} from './kit';

// 5 s check that 3D renders on the GitHub runner (1080x1920).
export const Test3D: React.FC = () => (
  <AbsoluteFill>
    <FontLoader />
    <SkinScene thickAt={[1.5, 4]} insulinAt={[0.3, 1.5]} />
    <Kicker t="3D-LITE TEST" x={80} y={260} />
    <Txt t="INSULIN" x={80} y={340} size={90} c={TEAL} w={920} d={0.3} />
    <Txt t="THICKER SKIN" x={80} y={1500} size={90} c={RED} w={920} d={2.5} />
  </AbsoluteFill>
);
