import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {FontLoader, SANS} from '../lib';

const line: React.CSSProperties = {display: 'flex', alignItems: 'baseline', gap: 22, lineHeight: 0.95};
export const Ep14Thumb: React.FC = () => (<AbsoluteFill style={{background: '#050b1a', overflow: 'hidden'}}>
  <FontLoader />
  <Img src={staticFile('ep14/img/te1.jpg')} style={{position: 'absolute', right: -270, top: -10, width: 1230, filter: 'brightness(1.25) contrast(1.12) saturate(1.25)'}} />
  <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,11,26,1) 0%, rgba(5,11,26,1) 27%, rgba(5,11,26,.88) 36%, rgba(5,11,26,.45) 56%, transparent 74%)'}} />
  <div style={{position: 'absolute', left: 48, top: 64, fontFamily: SANS, fontWeight: 700, color: '#fff', textShadow: '0 6px 30px #000'}}>
    <div style={line}><span style={{fontSize: 290}}>25</span><span style={{fontSize: 84}}>JETS</span></div>
    <div style={{...line, color: '#ff5a48', marginTop: 34}}><span style={{fontSize: 290}}>16</span><span style={{fontSize: 84}}>ENGINES</span></div>
  </div>
  <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 36, top: 32, width: 110, height: 110}} />
</AbsoluteFill>);
