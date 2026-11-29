// Science Today ep01 thumbnails (1280x720). Built from the same IGRF-14 field data as the video. Three concepts for Test & Compare.
import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {color as C} from '../brand/science-today';
import {Fonts, Room, Globe, ringPath, useField, HEAD} from './kit';
import {orbitPts, satAt, OrbitPath, Sat} from './parts';

const Big: React.FC<{lines: [string, string][]; x?: number; y?: number; size?: number}> = ({lines, x = 70, y = 150, size = 150}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: HEAD, fontWeight: 800, fontSize: size, lineHeight: 0.92, letterSpacing: '-0.035em', textShadow: '0 8px 30px rgba(0,0,0,0.45)'}}>
    {lines.map(([t, c], i) => <div key={i} style={{color: c, WebkitTextStroke: '3px rgba(3,15,19,0.9)', paintOrder: 'stroke fill'}}>{t}</div>)}
  </div>
);
const Mark: React.FC = () => <img src={staticFile('brand/science-today/logo_900.png')} style={{position: 'absolute', right: 40, top: 34, width: 96, opacity: 0.9}} />;

const A: React.FC = () => {
  const fd = useField(); const cx = 1300, cy = 560, r = 470; const rot: [number, number] = [28, 26];
  return (
    <AbsoluteFill>
      <Globe cx={cx} cy={cy} r={r} rot={rot} rings={['26000']}>
        {(p) => { const pts = orbitPts(p, cx, cy, r, 1.08, 28.5, 95); const q = p([-28, -27])!; const sx = cx + (q[0] - cx) * 1.08, sy = cy + (q[1] - cy) * 1.08;
          return <g><OrbitPath pts={pts} color={C.signal} width={8} fd={fd} hot={1} />
            <g transform={`translate(${sx},${sy}) scale(3.2) translate(${-sx},${-sy})`}><Sat x={sx} y={sy} c="#F4FBF8" /></g>
            <g transform={`translate(${sx + 150},${sy - 120})`}><circle r={62} fill={C.bg.base} stroke={C.down} strokeWidth={10} /><path d="M-22,-16 A30,30 0 1,0 22,-16" fill="none" stroke={C.down} strokeWidth={10} strokeLinecap="round" /><line x1={0} y1={-40} x2={0} y2={0} stroke={C.down} strokeWidth={10} strokeLinecap="round" /></g></g>; }}
      </Globe>
      <Big lines={[['POWER', '#F4FBF8'], ['DOWN', C.accent]]} y={300} size={190} />
    </AbsoluteFill>
  );
};

const B: React.FC = () => {
  const fd = useField(); const cx = 1240, cy = 600, r = 640; const rot: [number, number] = [35, 30];
  return (
    <AbsoluteFill>
      <Globe cx={cx} cy={cy} r={r} rot={rot}>
        {(p) => fd ? <g>
          {(fd.years['2014'].rings['26000'] || []).map((s, i) => <path key={'a' + i} d={ringPath(p, s)} fill="none" stroke="#F4FBF8" strokeWidth={6} strokeDasharray="16 12" />)}
          {(fd.years['2025'].rings['26000'] || []).map((s, i) => <path key={'b' + i} d={ringPath(p, s)} fill="none" stroke={C.accent} strokeWidth={9} />)}
          {[[-60, -26.5], [-0.5, -40.5]].map(([lo, la], i) => { const xy = p([lo, la]); return xy ? <g key={i}><circle cx={xy[0]} cy={xy[1]} r={34} fill="none" stroke={C.down} strokeWidth={8} /><circle cx={xy[0]} cy={xy[1]} r={12} fill={C.down} /></g> : null; })}
        </g> : null}
      </Globe>
      <Big lines={[['HALF OF', '#F4FBF8'], ['EUROPE', C.accent]]} y={250} size={170} />
      <div style={{position: 'absolute', left: 74, top: 640, fontFamily: HEAD, fontWeight: 700, fontSize: 58, color: '#F4FBF8', WebkitTextStroke: '2px rgba(3,15,19,0.9)', paintOrder: 'stroke fill'}}>2014 → 2025</div>
    </AbsoluteFill>
  );
};

const Cc: React.FC = () => {
  const cx = 1400, cy = 540, R = 470, rc = R * (3485 / 6371), ri = R * (1220 / 6371); const a = Math.PI * 0.62;
  const P = (ang: number, r: number) => [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
  const b = P(a, rc + (R - rc) * 0.2); const s = P(a - 0.05, R + 4);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="tm" cx="50%" cy="50%" r="50%"><stop offset="55%" stopColor="#5a2e22" /><stop offset="100%" stopColor="#3a1f1a" /></radialGradient>
          <radialGradient id="tc" cx="50%" cy="50%" r="50%"><stop offset="30%" stopColor="#f5c84c" /><stop offset="100%" stopColor="#e07b2d" /></radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={R} fill="url(#tm)" stroke={C.signal} strokeWidth={4} />
        <circle cx={cx} cy={cy} r={rc} fill="url(#tc)" />
        <circle cx={cx} cy={cy} r={ri} fill="#fff1c2" />
        <ellipse cx={b[0]} cy={b[1]} rx={(R - rc) * 0.95} ry={(R - rc) * 0.4} transform={`rotate(${(a * 180) / Math.PI + 90} ${b[0]} ${b[1]})`} fill={C.down} stroke={C.accent} strokeWidth={6} />
        <path d={`M${s[0]},${s[1]} A${R},${R} 0 0,1 ${P(a + 0.3, R)[0]},${P(a + 0.3, R)[1]}`} fill="none" stroke={C.down} strokeWidth={22} strokeLinecap="round" />
        <line x1={cx} y1={cy - R} x2={cx} y2={cy - rc} stroke="#F4FBF8" strokeWidth={6} />
        <line x1={cx - 30} y1={cy - R} x2={cx + 30} y2={cy - R} stroke="#F4FBF8" strokeWidth={6} /><line x1={cx - 30} y1={cy - rc} x2={cx + 30} y2={cy - rc} stroke="#F4FBF8" strokeWidth={6} />
      </svg>
      <Big lines={[['2,900 KM', C.accent], ['DOWN', '#F4FBF8']]} y={300} size={170} />
    </AbsoluteFill>
  );
};

export const StThumb: React.FC<{k: number}> = ({k}) => (
  <AbsoluteFill style={{background: C.bg.base}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0', overflow: 'hidden'}}>
      <Fonts /><Room />
      {k === 0 ? <A /> : k === 1 ? <B /> : <Cc />}
      <Mark />
    </div>
  </AbsoluteFill>
);
