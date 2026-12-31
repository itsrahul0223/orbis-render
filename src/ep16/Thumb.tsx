import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {FontLoader, SANS} from '../lib';

export const Ep16Thumb: React.FC = () => (<AbsoluteFill style={{background: '#050b1a', overflow: 'hidden'}}>
  <FontLoader />
  <Img src={staticFile('ep16/img/cover.jpg')} style={{position: 'absolute', left: 0, top: -66, width: 1280, filter: 'brightness(1.1) contrast(1.12) saturate(1.25)'}} />
  <AbsoluteFill style={{background: 'linear-gradient(90deg, transparent 30%, rgba(3,8,18,.86) 46%, rgba(3,8,18,.86) 100%)', WebkitMaskImage: 'linear-gradient(180deg, #000 52%, transparent 70%)'}} />
  <div style={{position: 'absolute', left: 500, top: 34, fontFamily: SANS, fontWeight: 700, color: '#fff', lineHeight: 0.96, textShadow: '0 6px 26px #000'}}>
    <div style={{fontSize: 82, color: '#ffb347'}}>INDIA’S</div>
    <div style={{fontSize: 160}}>MISSILE</div>
    <div style={{fontSize: 160}}>TRAIN</div>
  </div>
  <div style={{position: 'absolute', right: 28, bottom: 28, padding: '10px 26px', background: '#e53529', color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 78}}>REAL OR HYPE?</div>
  <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 26, top: 24, width: 96, height: 96}} />
</AbsoluteFill>);
