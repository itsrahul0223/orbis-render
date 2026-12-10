// Orbis Report ep05 thumbnails, 1280x720. Real NOAA ONI line, one big number, one line of words.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {color as C} from '../brand/orbis-report';
import {Fonts, BODY, HEAD, TNUM} from './kit';
import oniData from './oni.json';
const ONI: number[] = (oniData as any).vals;
export const OrbThumb: React.FC<{k: number}> = ({k}) => {
  const W = 1280, H = 720, x0 = 40, cw = 1200, y0 = 470, ch = 220;
  const X = (i: number) => x0 + (i / (ONI.length - 1)) * cw, Y = (v: number) => y0 + ch / 2 - (v / 3) * (ch / 2);
  const d = ONI.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  const tip = ONI.length - 1;
  const big = ['+2.73', 'RECORD', '3.6°C'][k], line1 = ['HIGHEST SINCE 1950', 'EL NIÑO', 'FORECAST ABOVE NORMAL'][k], line2 = ['The El Niño index just broke its record', 'Strongest since 1950', 'Pacific Ocean, this winter'][k];
  return (
    <AbsoluteFill style={{background: `radial-gradient(1200px 600px at 75% 30%, #14284f 0%, ${C.bg.base} 70%)`}}>
      <Fonts />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0%" stopColor={C.signal} stopOpacity={0.35} /><stop offset="85%" stopColor={C.signal} stopOpacity={0.9} /><stop offset="100%" stopColor={C.accent} /></linearGradient></defs>
        <path d={d} fill="none" stroke="url(#g)" strokeWidth={4} strokeLinejoin="round" />
        <circle cx={X(tip)} cy={Y(ONI[tip])} r={16} fill={C.accent} /><circle cx={X(tip)} cy={Y(ONI[tip])} r={32} fill="none" stroke={C.accent} strokeWidth={4} />
      </svg>
      <div style={{position: 'absolute', left: 60, top: 70, fontFamily: BODY, fontWeight: 800, fontSize: k === 1 ? 210 : 250, lineHeight: 1, color: C.accent, letterSpacing: '-0.04em', ...TNUM}}>{big}</div>
      <div style={{position: 'absolute', left: 66, top: k === 1 ? 300 : 330, fontFamily: BODY, fontWeight: 800, fontSize: 56, color: '#fff', letterSpacing: '0.01em'}}>{line1}</div>
      <div style={{position: 'absolute', left: 66, top: k === 1 ? 372 : 400, fontFamily: HEAD, fontStyle: 'italic', fontWeight: 600, fontSize: 46, color: C.signal}}>{line2}</div>
      <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 40, top: 36, width: 84, height: 84, opacity: 0.9}} />
    </AbsoluteFill>
  );
};
