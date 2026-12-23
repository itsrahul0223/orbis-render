import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Fonts, Logo, HG, RED, GOLD, WHITE} from '../mmret/theme';
export const GiftThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#0A111C'}}>
    <Fonts />
    <AbsoluteFill style={{transform: 'scale(1.3) translate(13%, 1%)'}}><Img src={staticFile('mmgift/s1.webp')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.15) saturate(1.3) brightness(1.25)'}} /></AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,9,18,.97) 0%, rgba(5,9,18,.82) 36%, transparent 62%)'}} />
    <div style={{position: 'absolute', left: 44, top: 140, fontFamily: HG, fontWeight: 800, lineHeight: 0.95, letterSpacing: -5, color: WHITE, textShadow: '0 8px 30px #000', fontSize: 128}}><div>UNUSED</div><div>GIFT CARD?</div></div>
    <div style={{position: 'absolute', left: 44, bottom: 46, background: RED, color: WHITE, fontFamily: HG, fontWeight: 800, fontSize: 88, padding: '8px 30px', borderRadius: 18, boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}>THEY PROFIT</div>
    <div style={{position: 'absolute', right: 36, top: 36, background: GOLD, color: '#0A111C', fontFamily: HG, fontWeight: 800, fontSize: 80, padding: '6px 28px', borderRadius: 16, transform: 'rotate(4deg)', boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}>$222M</div>
    <div style={{position: 'absolute', left: 40, top: 30, display: 'flex', alignItems: 'center', gap: 14}}><Logo size={84} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 36, color: WHITE}}>Money <span style={{color: RED}}>Machine</span></div></div>
  </AbsoluteFill>
);
