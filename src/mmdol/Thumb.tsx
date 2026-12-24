import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Fonts, Logo, HG, RED, GOLD, WHITE} from '../mmret/theme';
export const DollarThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#0A111C'}}>
    <Fonts />
    <AbsoluteFill style={{transform: 'translate(20%, 4%) scale(1.12)'}}><Img src={staticFile('mmdol/thumb_bg.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.08) saturate(1.2) brightness(1.05)'}} /></AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(90deg, #0A111C 0%, #0A111C 26%, rgba(10,17,28,.6) 42%, transparent 60%)'}} />
    <div style={{position: 'absolute', left: 40, top: 30, display: 'flex', alignItems: 'center', gap: 14}}><Logo size={84} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 36, color: WHITE}}>Money <span style={{color: RED}}>Machine</span></div></div>
    <div style={{position: 'absolute', left: 46, top: 140, fontFamily: HG, fontWeight: 800, fontSize: 50, color: WHITE}}>THE SHELF SAYS</div>
    <div style={{position: 'absolute', left: 40, top: 206, fontFamily: HG, fontWeight: 800, letterSpacing: -6, lineHeight: 1, color: GOLD, textShadow: '0 8px 30px #000', fontSize: 190}}>$2.75</div>
    <div style={{position: 'absolute', left: 46, top: 410, fontFamily: HG, fontWeight: 800, fontSize: 56, color: WHITE}}>THE REGISTER SAYS</div>
    <div style={{position: 'absolute', left: 40, top: 478, background: RED, color: WHITE, fontFamily: HG, fontWeight: 800, letterSpacing: -5, lineHeight: 1, fontSize: 165, padding: '6px 30px 14px', borderRadius: 24}}>$5.00?</div>
  </AbsoluteFill>
);
