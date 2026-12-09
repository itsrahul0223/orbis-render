// Science Today ep02 thumbnails, 1280×720, drawn from the real EGM2008 data. A = "106 m GRAVITY DIP" (default candidate), B = "WEAKEST PULL HERE".
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {geoCircle, geoPath} from 'd3-geo';
import {color as C, logo} from '../brand/science-today';
import {Fonts, HEAD, BODY} from '../st01/kit';
import {GeoidGlobe, KK} from './geo';

const MIN: [number, number] = [78.75, 4.67];
export const Thumb2: React.FC<{k: number}> = ({k}) => {
  const A = k === 0; const cx = A ? 400 : 800, cy = 380, r = A ? 400 : 360; const ring = geoCircle().center(MIN).radius(11).precision(2)();
  return (
    <AbsoluteFill style={{background: C.bg.base}}>
      <Fonts />
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%, rgba(40,70,205,0.28), transparent 62%)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}>
        <GeoidGlobe cx={A ? 600 : 1200} cy={570} r={A ? 600 : 540} rot={[-76, -2]}>
          {(p) => { const pk = p(KK); const pm = p(MIN); return <g>{pk ? <circle cx={pk[0]} cy={pk[1]} r={10} fill={C.accent} stroke="#05181E" strokeWidth={3} /> : null}{!A && pm ? <g><circle cx={pm[0]} cy={pm[1]} r={44} fill="none" stroke="#fff" strokeWidth={7} /><circle cx={pm[0]} cy={pm[1]} r={8} fill="#fff" /></g> : null}</g>; }}
        </GeoidGlobe>
      </div>
      {A ? (
        <div style={{position: 'absolute', right: 56, top: 110, width: 520, fontFamily: HEAD, fontWeight: 800, color: '#F5F7FA', lineHeight: 0.92, letterSpacing: '-0.03em'}}>
          <div style={{fontSize: 190}}>106<span style={{fontSize: 90, marginLeft: 8}}>m</span></div>
          <div style={{fontSize: 118}}>GRAVITY</div>
          <div style={{fontSize: 140, color: '#FFB703'}}>DIP</div>
        </div>
      ) : (
        <div style={{position: 'absolute', left: 50, top: 150, width: 560, fontFamily: HEAD, fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.03em'}}>
          <div style={{fontSize: 128, color: '#F8FAFC'}}>WEAKEST PULL</div>
          <div style={{fontSize: 170, color: '#FF5A5F'}}>HERE</div>
        </div>
      )}
      <div style={{position: 'absolute', left: 36, bottom: 30, display: 'flex', alignItems: 'center', gap: 14, fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: 'rgba(244,251,248,0.85)'}}>
        <Img src={staticFile(logo.src)} style={{width: 54, height: 54, borderRadius: 27}} />Science Today
      </div>
    </AbsoluteFill>
  );
};
