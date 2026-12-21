import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {FPS, C} from './kit7';

import {SERIF, SANS} from '../lib';
// Myth / Fact verdict beat: clip backdrop, glass panel, animated strike or check ring, word-by-word text.
export const MF: React.FC<{kind: 'myth' | 'fact'; text: string; sub?: string; bg: string; start?: number}> = ({kind, text, sub, bg, start = 0}) => {
  const f = useCurrentFrame(); const s = f / FPS; const myth = kind === 'myth'; const col = myth ? '#ff5a5a' : '#4fe0a0';
  const pin = interpolate(s, [0, 0.6], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.exp)});
  const words = text.split(' ');
  const strike = interpolate(s, [1.4, 2.1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const ring = interpolate(s, [0.5, 1.3], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.6))});
  return (
    <AbsoluteFill style={{background: '#050b1a'}}>
      <AbsoluteFill style={{transform: 'scale(1.18)', filter: 'blur(14px) brightness(.45) saturate(1.1)'}}>
        <OffthreadVideo src={staticFile(`ep07/clips/${bg}.mp4`)} startFrom={Math.round(start * FPS)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 20% 50%, ${col}22, transparent 60%)`}} />
      <div style={{position: 'absolute', left: 150, top: 250 + (1 - pin) * 50, width: 1620, padding: '70px 90px', borderRadius: 34, background: 'linear-gradient(150deg, rgba(14,30,62,.80), rgba(5,11,26,.78))', border: `2px solid ${col}88`, boxShadow: `0 50px 140px rgba(0,0,0,.7), 0 0 90px ${col}30`, opacity: pin, backdropFilter: 'blur(6px)'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 36, marginBottom: 34}}>
          <svg width={110} height={110} viewBox="0 0 110 110" style={{filter: `drop-shadow(0 0 18px ${col})`}}>
            <circle cx={55} cy={55} r={46} fill="none" stroke={col} strokeWidth={7} strokeDasharray={290} strokeDashoffset={290 * (1 - ring)} transform="rotate(-90 55 55)" />
            {myth ? <><path d="M35 35 L75 75" stroke={col} strokeWidth={9} strokeLinecap="round" strokeDasharray={60} strokeDashoffset={60 * (1 - ring)} /><path d="M75 35 L35 75" stroke={col} strokeWidth={9} strokeLinecap="round" strokeDasharray={60} strokeDashoffset={60 * (1 - Math.max(0, ring * 1.4 - 0.4))} /></> : <path d="M32 57 L48 73 L80 38" fill="none" stroke={col} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={90} strokeDashoffset={90 * (1 - ring)} />}
          </svg>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, letterSpacing: 14, color: col}}>{myth ? 'MYTH' : 'FACT'}</div>
        </div>
        <div style={{position: 'relative', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 92, lineHeight: 1.1, color: C.ice}}>
          {words.map((w, i) => { const p = interpolate(s, [0.5 + i * 0.07, 0.9 + i * 0.07], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}); return <span key={i} style={{display: 'inline-block', marginRight: 22, opacity: p, transform: `translateY(${(1 - p) * 22}px)`}}>{w}</span>; })}
          {myth && <div style={{position: 'absolute', left: 0, top: '56%', height: 7, width: `${strike * 100}%`, background: col, boxShadow: `0 0 18px ${col}`, borderRadius: 4}} />}
        </div>
        {sub && <div style={{fontFamily: SANS, fontSize: 40, color: 'rgba(220,232,255,.8)', marginTop: 30, opacity: interpolate(s, [1.4, 2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>{sub}</div>}
      </div>
    </AbsoluteFill>
  );
};
