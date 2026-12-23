import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Fonts, Logo, HG, RED, GOLD, WHITE} from '../mmret/theme';
import {Door, Sofa, Carton} from './StoreEp';
export const StoreThumb: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 72% 55%, #2a4f96 0%, #0A111C 62%)'}}>
    <Fonts />
    <svg width="1280" height="720" style={{position: 'absolute'}}>
      <g transform="translate(925 385)"><Door s={1.52} n="STORAGE" u={0.86}><g transform="translate(0 130)"><Sofa s={0.62} /></g><g transform="translate(-86 34)"><Carton s={0.74} /></g><g transform="translate(46 34)"><Carton s={0.74} /></g><g transform="translate(-16 -58)"><Carton s={0.6} /></g></Door></g>
    </svg>
    <div style={{position: 'absolute', left: 40, top: 30, display: 'flex', alignItems: 'center', gap: 14}}><Logo size={84} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 36, color: WHITE}}>Money <span style={{color: RED}}>Machine</span></div></div>
    <div style={{position: 'absolute', left: 44, top: 128, fontFamily: HG, fontWeight: 800, letterSpacing: -2, lineHeight: 0.95, color: WHITE, textShadow: '0 8px 30px #000', fontSize: 120}}>THE</div>
    <div style={{position: 'absolute', left: 36, top: 232, fontFamily: HG, fontWeight: 800, letterSpacing: -10, lineHeight: 1, color: GOLD, textShadow: '0 8px 30px #000', fontSize: 250}}>$1</div>
    <div style={{position: 'absolute', left: 44, top: 465, fontFamily: HG, fontWeight: 800, letterSpacing: -2, lineHeight: 1, color: WHITE, textShadow: '0 8px 30px #000', fontSize: 150}}>TRAP</div>
    <div style={{position: 'absolute', left: 44, bottom: 30, background: RED, color: WHITE, fontFamily: HG, fontWeight: 800, fontSize: 46, padding: '6px 26px', borderRadius: 16}}>THEN THE RENT GOES UP</div>
  </AbsoluteFill>
);
