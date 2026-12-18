import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {Title, FPS, C} from './kit7';

// Flow clip with unified grade, watermark crop (scale from top-left), vignette, light sweep and a lower-third tied to the spoken words.
export const FC: React.FC<{src: string; k?: string; t?: string; sub?: string; start?: number; side?: 'l' | 'r'; center?: boolean}> = ({src, k, t, sub, start = 0, side = 'l', center = false}) => {
  const f = useCurrentFrame();
  const sweep = interpolate(f, [0, 90], [-30, 130], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#050b1a'}}>
      <AbsoluteFill style={{transform: center ? 'scale(1.13)' : 'scale(1.1)', transformOrigin: center ? '50% 50%' : '0% 0%'}}>
        <OffthreadVideo src={staticFile(`ep07/clips/${src}.mp4`)} startFrom={Math.round(start * FPS)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.06) saturate(0.92) brightness(0.98)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(120deg, rgba(8,20,48,.22), rgba(5,11,26,.10) 55%, rgba(30,10,10,.10))', mixBlendMode: 'multiply'}} />
      <AbsoluteFill style={{background: `linear-gradient(100deg, transparent ${sweep - 8}%, rgba(160,200,255,.07) ${sweep}%, transparent ${sweep + 8}%)`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,8,.55) 100%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(5,11,26,.78) 0%, rgba(5,11,26,0) 38%)'}} />
      {t && <Title k={k} t={t} sub={sub} x={side === 'l' ? 120 : 640} y={780} w={1150} size={70} t0={0.3} />}
    </AbsoluteFill>
  );
};
