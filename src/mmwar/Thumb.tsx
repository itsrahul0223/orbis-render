import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Fonts, Logo, HG, RED, GOLD, WHITE} from '../mmret/theme';
export const WarThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#0A111C'}}>
    <Fonts />
    <AbsoluteFill style={{transform: 'translate(8%, -4%) scale(1.15)'}}><Img src={staticFile('mmwar/thumb_bg.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.18) saturate(1.3) brightness(1.2)'}} /></AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(90deg, #0A111C 0%, #0A111C 20%, rgba(10,17,28,.72) 42%, transparent 72%)'}} />
    <div style={{position: 'absolute', left: 44, top: 140, fontFamily: HG, fontWeight: 800, lineHeight: 0.95, letterSpacing: -5, color: WHITE, textShadow: '0 8px 30px #000', fontSize: 112}}><div>WARRANTY?</div><div>NOT YET.</div></div>
    <div style={{position: 'absolute', left: 44, bottom: 46, background: RED, color: WHITE, fontFamily: HG, fontWeight: 800, fontSize: 72, padding: '8px 30px', borderRadius: 18, boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}>WHO KEEPS THE REST?</div>
    <div style={{position: 'absolute', right: 36, top: 36, background: GOLD, color: '#0A111C', fontFamily: HG, fontWeight: 800, fontSize: 54, padding: '6px 28px', borderRadius: 16, transform: 'rotate(4deg)', boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}>24¢ OF $1 WENT ON CLAIMS</div>
    <div style={{position: 'absolute', left: 40, top: 30, display: 'flex', alignItems: 'center', gap: 14}}><Logo size={84} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 36, color: WHITE}}>Money <span style={{color: RED}}>Machine</span></div></div>
  </AbsoluteFill>
);
