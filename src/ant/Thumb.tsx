import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {PALETTE, FONTS} from './shared';

export const AntThumb: React.FC<{v?: string}> = ({v = 'A'}) => (
  <AbsoluteFill style={{backgroundColor: PALETTE.basalt}}>
    <Img src={staticFile('ant/thumb_bg.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(1.15) contrast(1.1)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(8,13,18,0.92) 0%, rgba(8,13,18,0.7) 45%, rgba(8,13,18,0.05) 100%)'}} />
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{position: 'absolute', right: 0, bottom: 0}}>
      <rect x="640" y="250" width="640" height="110" fill="rgba(158,230,245,0.22)" stroke={PALETTE.cyan} strokeWidth="3" />
      <polygon points="700,360 1240,360 1130,640 900,700 780,600" fill="rgba(217,107,67,0.88)" stroke={PALETTE.gold} strokeWidth="4" />
      <polygon points="700,360 800,170 900,300 1000,130 1120,290 1240,360" fill="none" stroke={PALETTE.cyan} strokeWidth="3" strokeDasharray="12 10" opacity="0.9" />
    </svg>
    <div style={{position: 'absolute', left: 70, top: 150, width: 760}}>
      <div style={{fontFamily: FONTS.display, fontWeight: 700, fontSize: 150, lineHeight: 0.95, color: PALETTE.chalk, textTransform: 'uppercase'}}>Under<br />the ice</div>
      <div style={{fontFamily: FONTS.display, fontWeight: 700, fontSize: 70, lineHeight: 1.05, color: PALETTE.ochre, marginTop: 26, textTransform: 'uppercase'}}>Himalaya-sized<br />roots</div>
      <div style={{display: 'inline-block', marginTop: 34, padding: '10px 26px', background: PALETTE.gold, color: '#0B1117', fontFamily: FONTS.display, fontWeight: 700, fontSize: 46, borderRadius: 8}}>1,712 CRYSTALS</div>
    </div>
    <Img src={staticFile('ant/logo.png')} style={{position: 'absolute', left: 60, top: 40, width: 96, height: 96}} />
  </AbsoluteFill>
);
