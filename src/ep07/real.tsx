import React from 'react';
import {SANS} from '../lib';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {Title, FPS, C} from './kit7';

// Real photo / document beat. full = hi-res cover shot, frame = archive print (blurred backdrop + framed photo) for small originals.
export const RP: React.FC<{src: string; k?: string; t?: string; sub?: string; credit: string; frame?: boolean; pos?: string; zoom?: number; side?: 'l' | 'r'; ar?: number; tilt?: number}> = ({src, k, t, sub, credit, frame, pos = '50% 50%', zoom = 0.08, side = 'l', ar = 1.4, tilt = -1.2}) => {
  const f = useCurrentFrame(); const s = f / FPS;
  const z = 1 + zoom * Math.min(1, s / 8);
  const pin = interpolate(s, [0, 0.7], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.exp)});
  const url = staticFile(`ep07/real/${src}`);
  const wide = ar > 1.8; const w = wide ? 1400 : Math.min(1200, Math.round(640 * ar)); const h = wide ? Math.round(w / ar) : 640;
  return (
    <AbsoluteFill style={{background: '#050b1a'}}>
      {frame ? <>
        <Img src={url} style={{position: 'absolute', inset: -60, width: 2040, height: 1200, objectFit: 'cover', filter: 'blur(38px) brightness(.42) saturate(1.2)'}} />
        <div style={{position: 'absolute', left: 960 - w / 2 + (wide ? 0 : side === 'r' ? -140 : 140), top: (wide ? 190 : 120) + (1 - pin) * 40, width: w, height: h, padding: 14, background: '#e9e4d8', boxShadow: '0 40px 120px rgba(0,0,0,.75)', transform: `rotate(${tilt * pin}deg) scale(${z})`, opacity: pin}}>
          <Img src={url} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.05) saturate(.95)'}} />
        </div>
      </> : <AbsoluteFill style={{overflow: 'hidden'}}><Img src={url} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${z})`, filter: 'contrast(1.06) saturate(.95) brightness(.88)'}} /></AbsoluteFill>}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,8,.55) 100%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(5,11,26,.85) 0%, rgba(5,11,26,0) 40%)'}} />
      {t && <Title k={k} t={t} sub={sub} x={side === 'l' ? 120 : 640} y={780} w={1150} size={68} t0={0.3} />}
      <div style={{position: 'absolute', right: 70, bottom: 40, fontFamily: SANS, fontSize: 22, letterSpacing: 2, color: 'rgba(220,232,255,.75)', opacity: pin}}>PHOTO: {credit}</div>
    </AbsoluteFill>
  );
};
