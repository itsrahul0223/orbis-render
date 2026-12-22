import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';
import {Fonts, Logo, HG, RED, GOLD, WHITE} from './theme';
export const RetThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#0A111C'}}>
    <Fonts />
    <AbsoluteFill style={{transform: 'scale(1.18) translateX(9%)'}}><OffthreadVideo muted startFrom={20} src={staticFile('mmret/r1.mp4')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.15) saturate(1.3) brightness(1.18)'}} /></AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,9,18,.97) 0%, rgba(5,9,18,.86) 40%, transparent 66%)'}} />
    <div style={{position: 'absolute', left: 44, top: 138, fontFamily: HG, fontWeight: 800, lineHeight: 0.93, letterSpacing: -5, color: WHITE, textShadow: '0 8px 30px #000'}}>
      <div style={{fontSize: 130}}>YOU</div>
      <div style={{fontSize: 130}}>RETURNED</div>
      <div style={{fontSize: 130}}>IT.</div>
    </div>
    <div style={{position: 'absolute', left: 44, bottom: 40, background: RED, color: WHITE, fontFamily: HG, fontWeight: 800, fontSize: 92, padding: '8px 30px', borderRadius: 18, boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}>WHO PROFITS?</div>
    <div style={{position: 'absolute', right: 36, top: 36, background: GOLD, color: '#0A111C', fontFamily: HG, fontWeight: 800, fontSize: 80, padding: '6px 28px', borderRadius: 16, transform: 'rotate(4deg)', boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}>$850B</div>
    <div style={{position: 'absolute', left: 40, top: 30, display: 'flex', alignItems: 'center', gap: 14}}><Logo size={84} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 36, color: WHITE}}>Money <span style={{color: RED}}>Machine</span></div></div>
  </AbsoluteFill>
);
