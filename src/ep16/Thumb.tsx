import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {FontLoader, SANS} from '../lib';

export const Ep16Thumb: React.FC = () => (<AbsoluteFill style={{background: '#0a1a33', overflow: 'hidden'}}>
  <FontLoader />
  <Img src={staticFile('ep16/img/launch.jpg')} style={{position: 'absolute', left: 0, top: -136, width: 1560, filter: 'brightness(1.05) contrast(1.16) saturate(1.3)'}} />
  <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(3,8,18,.9) 0%, rgba(3,8,18,.72) 40%, transparent 60%)'}} />
  <div style={{position: 'absolute', left: 44, top: 40, fontFamily: SANS, fontWeight: 700, color: '#fff', lineHeight: 0.98, textShadow: '0 6px 26px #000'}}>
    <div style={{fontSize: 92, color: '#ffb347'}}>INDIA’S</div>
    <div style={{fontSize: 120, letterSpacing: -3}}>UNDERSEA</div>
    <div style={{fontSize: 150, letterSpacing: -3}}>MISSILE</div>
  </div>
  <div style={{position: 'absolute', left: 44, bottom: 54, padding: '10px 28px', background: '#e53529', color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 92}}>IS IT READY?</div>
  <div style={{position: 'absolute', right: 24, bottom: 16, fontFamily: SANS, fontWeight: 700, fontSize: 24, color: '#fff', textShadow: '0 2px 8px #000'}}>US test shown</div>
  <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 26, top: 24, width: 96, height: 96}} />
</AbsoluteFill>);
