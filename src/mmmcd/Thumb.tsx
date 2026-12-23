import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Fonts, Logo, HG, RED, GOLD, WHITE} from '../mmret/theme';
export const McdThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#0A111C'}}>
    <Fonts />
    <AbsoluteFill style={{transform: 'translate(23%, 4%) scale(1.25)'}}><Img src={staticFile('mmmcd/thumb_bg.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.1) saturate(1.2) brightness(1.35)'}} /></AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(90deg, #0A111C 0%, #0A111C 20%, rgba(10,17,28,.72) 42%, transparent 72%)'}} />
    <svg width="1280" height="720" style={{position: 'absolute'}}>
      
      <g transform="translate(1085 470) rotate(8) scale(0.92)"><path d="M-190 -90 L-120 -165 L190 -165 L190 165 L-190 165 Z" fill={RED} stroke="#0A111C" strokeWidth={10} /><circle cx={-120} cy={-112} r={16} fill="#0A111C" /><text x={0} y={28} textAnchor="middle" fontFamily={HG} fontWeight={800} fontSize={128} fill={WHITE}>RENT</text><text x={0} y={128} textAnchor="middle" fontFamily={HG} fontWeight={800} fontSize={88} fill={GOLD}>DUE</text></g>
    </svg>
    <div style={{position: 'absolute', left: 44, top: 140, fontFamily: HG, fontWeight: 800, lineHeight: 0.95, letterSpacing: -5, color: WHITE, textShadow: '0 8px 30px #000', fontSize: 116}}><div>IT’S NOT</div><div>THE BURGER</div></div>
    <div style={{position: 'absolute', left: 44, bottom: 46, background: RED, color: WHITE, fontFamily: HG, fontWeight: 800, fontSize: 72, padding: '8px 30px', borderRadius: 18, boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}>$10 BILLION IN RENT</div>
    <div style={{position: 'absolute', right: 36, top: 36, background: GOLD, color: '#0A111C', fontFamily: HG, fontWeight: 800, fontSize: 54, padding: '6px 28px', borderRadius: 16, transform: 'rotate(4deg)', boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}>McDONALD’S</div>
    <div style={{position: 'absolute', left: 40, top: 30, display: 'flex', alignItems: 'center', gap: 14}}><Logo size={84} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 36, color: WHITE}}>Money <span style={{color: RED}}>Machine</span></div></div>
  </AbsoluteFill>
);
