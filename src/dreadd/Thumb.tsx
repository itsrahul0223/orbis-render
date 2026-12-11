import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {K, SERIF, SANS, FontLoader2} from './kit';
export const DreaddThumb: React.FC = () => (
  <AbsoluteFill style={{background: K.ink}}>
    <FontLoader2 />
    <Img src={staticFile('dreadd/img/brain.png')} style={{position: 'absolute', left: 500, top: -330, width: 900, height: 1600, objectFit: 'cover', filter: 'brightness(.95) saturate(1.2)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,13,27,.97) 0%, rgba(5,13,27,.88) 38%, rgba(5,13,27,.1) 75%)'}} />
    <div style={{position: 'absolute', left: 70, top: 70, fontFamily: SANS, fontWeight: 700, fontSize: 26, letterSpacing: 8, color: K.teal}}>LUMINA MEDICAL</div>
    <div style={{position: 'absolute', left: 70, top: 150, width: 720, fontFamily: SERIF, fontStyle: 'italic', fontSize: 150, lineHeight: 0.93, color: K.ice, letterSpacing: -3}}>Brain ka<br /><span style={{color: K.cyan}}>ON / OFF</span><br />switch</div>
    <div style={{position: 'absolute', left: 70, bottom: 50, fontFamily: SANS, fontWeight: 700, fontSize: 38, color: K.amber, letterSpacing: 3}}>DREADD · abhi sirf chuhon mein</div>
  </AbsoluteFill>
);
