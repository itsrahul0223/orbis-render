import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Fonts, C, HEAD, BODY} from './kit';
export const ThumbSt04: React.FC = () => (
  <AbsoluteFill style={{background: '#050A18'}}>
    <Fonts />
    <Img src={staticFile('st04/thumb_bg.png')} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover', transform: 'scale(1.2)', transformOrigin: '0% 0%', filter: 'saturate(1.15) contrast(1.1)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,10,24,0.1) 20%, rgba(5,10,24,0.88) 62%)'}} />
    <div style={{position: 'absolute', right: 70, top: 150, width: 900, textAlign: 'right', fontFamily: HEAD, fontWeight: 700, lineHeight: 0.95}}>
      <div style={{fontSize: 330, color: '#fff', textShadow: '0 10px 50px rgba(0,0,0,0.8)'}}>286</div>
      <div style={{fontSize: 150, color: C.amber, textShadow: '0 0 60px rgba(255,176,32,0.5)'}}>DAYS IN SPACE</div>
      <div style={{fontSize: 72, color: C.teal, marginTop: 34, whiteSpace: "nowrap", fontFamily: BODY, fontWeight: 700}}>IT CHANGED HER BODY</div>
    </div>
    <Img src={staticFile('st04/logo.png')} style={{position: 'absolute', left: 40, top: 36, width: 120, height: 120, borderRadius: 24}} />
  </AbsoluteFill>
);
