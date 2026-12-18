import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {FontLoader} from '../lib';
import {SERIF, SANS} from './kit7';

export const Ep07Thumb: React.FC = () => (
  <AbsoluteFill style={{background: '#050b1a'}}>
    <FontLoader />
    <Img src={staticFile('ep07/thumb_bg.png')} style={{position: 'absolute', width: '113%', left: '-3%', top: '-7%', filter: 'contrast(1.12) saturate(1.05) brightness(1.02)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(5,11,26,.92) 0%, rgba(5,11,26,.35) 45%, rgba(5,11,26,0) 70%)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 50%, rgba(0,0,10,.6) 100%)'}} />
    <div style={{position: 'absolute', left: 54, bottom: 150, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 168, lineHeight: 0.92, color: '#f2f6ff', textShadow: '0 8px 40px rgba(0,0,0,.8)'}}>WEAPON<br />IN SPACE?</div>
    <div style={{position: 'absolute', left: 60, bottom: 62, padding: '12px 26px', borderRadius: 40, background: 'rgba(255,170,60,.96)', fontFamily: SANS, fontWeight: 800, fontSize: 40, letterSpacing: 3, color: '#1a0f00'}}>INDIA&#39;S BIG CHOICE</div>
    <div style={{position: 'absolute', right: 40, top: 30, width: 96, height: 96}}><Img src={staticFile('orbis_icon.png')} style={{width: 96, height: 96, borderRadius: 20}} /></div>
  </AbsoluteFill>
);
