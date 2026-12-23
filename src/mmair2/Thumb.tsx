import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Fonts, Logo, HG, RED, GOLD, WHITE} from '../mmret/theme';
export const FoodThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#0A111C'}}>
    <Fonts />
    <AbsoluteFill style={{transform: 'translate(30%, 10%) scale(1.5)'}}><Img src={staticFile('mmair2/thumb_bg.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.1) saturate(1.2) brightness(1.25)'}} /></AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(90deg, #0A111C 0%, #0A111C 20%, rgba(10,17,28,.72) 42%, transparent 72%)'}} />
    <div style={{position: 'absolute', left: 44, top: 140, fontFamily: HG, fontWeight: 800, lineHeight: 0.95, letterSpacing: -5, color: WHITE, textShadow: '0 8px 30px #000', fontSize: 116}}><div>WHO TAKES</div><div>A CUT?</div></div>
    <div style={{position: 'absolute', left: 44, bottom: 46, background: RED, color: WHITE, fontFamily: HG, fontWeight: 800, fontSize: 72, padding: '8px 30px', borderRadius: 18, boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}>NOT JUST THE BAR</div>
    <div style={{position: 'absolute', right: 36, top: 36, background: GOLD, color: '#0A111C', fontFamily: HG, fontWeight: 800, fontSize: 54, padding: '6px 28px', borderRadius: 16, transform: 'rotate(4deg)', boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}>AIRPORT BEER</div>
    <div style={{position: 'absolute', left: 40, top: 30, display: 'flex', alignItems: 'center', gap: 14}}><Logo size={84} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 36, color: WHITE}}>Money <span style={{color: RED}}>Machine</span></div></div>
    <div style={{position: 'absolute', left: 44, top: 385, fontFamily: HG, fontWeight: 800, letterSpacing: -5, color: GOLD, textShadow: '0 8px 30px #000', fontSize: 150, lineHeight: 1}}>$27.85</div>
  </AbsoluteFill>
);
