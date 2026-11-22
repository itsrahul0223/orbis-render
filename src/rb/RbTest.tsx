import React, {useEffect} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, delayRender, continueRender, Img, staticFile, interpolate} from 'remotion';
// @ts-ignore
import Aurora from './Aurora.jsx';
// @ts-ignore
import Galaxy from './Galaxy.jsx';
// @ts-ignore
import LiquidChrome from './LiquidChrome.jsx';

const useSettle = () => {
  const f = useCurrentFrame();
  useEffect(() => { const h = delayRender('gl'); const t = setTimeout(() => continueRender(h), 400); return () => clearTimeout(t); }, [f]);
};

export const RbTest: React.FC<{kind: string}> = ({kind}) => {
  const f = useCurrentFrame(); const {fps, width, height} = useVideoConfig();
  useSettle();
  const t = f / fps;
  const o = interpolate(f, [10, 40], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#04060c'}}>
      <div style={{position: 'absolute', inset: 0, width, height}}>
        {kind === 'aurora' && <Aurora colorStops={['#0b3d91', '#c8a24a', '#0b3d91']} time={t} speed={1} amplitude={1.2} height={0.55} layers={3} intro={false} mouseInteraction={false} dpr={1} />}
        {kind === 'galaxy' && <Galaxy time={t} mouseInteraction={false} density={1.2} hueShift={200} />}
        {kind === 'chrome' && <LiquidChrome time={t} baseColor={[0.05, 0.08, 0.16]} interactive={false} />}
      </div>
      <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', left: 64, top: 48, width: 96, height: 96, borderRadius: 20, opacity: o}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', color: '#f3efe4', fontFamily: 'serif', fontSize: 110, opacity: o}}>When AI does the maths</div>
    </AbsoluteFill>
  );
};

import {Sequence} from 'remotion';
import {Hook, Zeta} from '../math/Proto';
import {FontLoader} from '../lib';
export const RbClip: React.FC = () => {
  const f = useCurrentFrame(); const {fps, width, height} = useVideoConfig();
  useSettle();
  const o = interpolate(f, [6, 30], [0, 0.95], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#04060c'}}>
      <FontLoader />
      <div style={{position: 'absolute', inset: 0, width, height}}>
        <Aurora colorStops={['#0a1a3a', '#1c3a6e', '#0a1a3a']} time={f / fps * 0.25} amplitude={0.5} height={0.35} brightness={0.55} glow={0.3} layers={2} intro={false} mouseInteraction={false} dpr={1} />
        <AbsoluteFill style={{background: 'rgba(3,5,12,0.55)'}} />
      </div>
      <Sequence from={0} durationInFrames={210}><Hook /></Sequence>
      <Sequence from={210} durationInFrames={150}><Zeta /></Sequence>
      <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', left: 64, top: 48, width: 96, height: 96, borderRadius: 20, opacity: o, boxShadow: '0 4px 24px rgba(0,0,0,.6)'}} />
    </AbsoluteFill>
  );
};
