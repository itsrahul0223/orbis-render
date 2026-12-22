import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FPS} from './theme';
import {Slide, SubButton, ShareButton, QrAd} from './scenesE';
export const OV = {sub1: 133.0, share1: 247.0, qr: 190.0, sub2: 330.0};
export const Overlays: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <Slide t={t} a={OV.sub1} len={4.6} x={1180} y={930}><SubButton t={t - OV.sub1} at={1.2} scale={0.62} /></Slide>
      <Slide t={t} a={OV.share1} len={4.2} x={1400} y={940}><div style={{transform: 'scale(.58)', transformOrigin: 'left center'}}><ShareButton t={t - OV.share1} at={1.0} /></div></Slide>
      <Slide t={t} a={OV.sub2} len={4.6} x={1180} y={930}><SubButton t={t - OV.sub2} at={1.2} scale={0.62} /></Slide>
      <Slide t={t} a={OV.qr} len={7.2} x={1500} y={850}><QrAd t={t - OV.qr} /></Slide>
    </AbsoluteFill>
  );
};
