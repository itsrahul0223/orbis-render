import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Fonts, Logo, HG, RED, GOLD, WHITE} from '../mmret/theme';
export const TixThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#0A111C'}}>
    <Fonts />
    <AbsoluteFill style={{transform: 'translate(8%, -4%) scale(1.15)'}}><Img src={staticFile('mmtix/thumb_bg.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.18) saturate(1.3) brightness(1.2)'}} /></AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(90deg, #0A111C 0%, #0A111C 20%, rgba(10,17,28,.72) 42%, transparent 72%)'}} />
    <svg width="1280" height="720" style={{position: 'absolute'}}>
      <g transform="translate(850 395) rotate(-8)"><path d="M-215 -140 L130 -140 L118 -105 L134 -70 L118 -35 L134 0 L118 35 L134 70 L118 105 L130 140 L-215 140 L-215 44 A44 44 0 0 0 -215 -44 Z" fill="#f4f1e8" stroke="#0A111C" strokeWidth={8} /><text x={-40} y={-55} textAnchor="middle" fontFamily={HG} fontWeight={800} fontSize={48} fill="#5b6374">TICKET</text><text x={-22} y={70} textAnchor="middle" fontFamily={HG} fontWeight={800} fontSize={108} fill="#141a26">$100</text></g>
      <g transform="translate(1130 370) rotate(10)"><path d="M-108 -140 L105 -140 L105 -44 A44 44 0 0 0 105 44 L105 140 L-108 140 L-120 105 L-104 70 L-120 35 L-104 0 L-120 -35 L-104 -70 L-120 -105 Z" fill={RED} stroke="#0A111C" strokeWidth={8} /><text x={-26} y={32} textAnchor="middle" fontFamily={HG} fontWeight={800} fontSize={88} fill={WHITE}>$27</text></g>
    </svg>
    <div style={{position: 'absolute', left: 44, top: 140, fontFamily: HG, fontWeight: 800, lineHeight: 0.95, letterSpacing: -5, color: WHITE, textShadow: '0 8px 30px #000', fontSize: 116}}><div>WHO GOT</div><div>YOUR FEE?</div></div>
    <div style={{position: 'absolute', left: 44, bottom: 46, background: RED, color: WHITE, fontFamily: HG, fontWeight: 800, fontSize: 72, padding: '8px 30px', borderRadius: 18, boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}>NOT JUST TICKETMASTER</div>
    <div style={{position: 'absolute', right: 36, top: 36, background: GOLD, color: '#0A111C', fontFamily: HG, fontWeight: 800, fontSize: 54, padding: '6px 28px', borderRadius: 16, transform: 'rotate(4deg)', boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}>$127 FOR A $100 TICKET</div>
    <div style={{position: 'absolute', left: 40, top: 30, display: 'flex', alignItems: 'center', gap: 14}}><Logo size={84} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 36, color: WHITE}}>Money <span style={{color: RED}}>Machine</span></div></div>
  </AbsoluteFill>
);
