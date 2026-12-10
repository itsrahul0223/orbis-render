// Orbis Report ep05 thumbnails v2, 1280x720: cinematic Pacific heat map + one huge number + 3-word hook.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {geoEquirectangular, geoOrthographic, geoPath, geoGraticule10} from 'd3-geo';
import {color as C} from '../brand/orbis-report';
import {Fonts, BODY, HEAD, TNUM, LAND} from './kit';

const Glow: React.FC<{cx: number; cy: number; rx: number; ry: number; o?: number}> = ({cx, cy, rx, ry, o = 1}) => (
  <g opacity={o}>
    <ellipse cx={cx} cy={cy} rx={rx * 1.5} ry={ry * 1.6} fill="url(#g1)" />
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#g2)" />
    <ellipse cx={cx + rx * 0.15} cy={cy} rx={rx * 0.45} ry={ry * 0.5} fill="url(#g3)" />
  </g>
);
const Defs = () => (
  <defs>
    <radialGradient id="g1"><stop offset="0" stopColor="#ff4a3a" stopOpacity=".55" /><stop offset="1" stopColor="#ff4a3a" stopOpacity="0" /></radialGradient>
    <radialGradient id="g2"><stop offset="0" stopColor="#ff6a4a" stopOpacity=".95" /><stop offset=".6" stopColor="#d9261a" stopOpacity=".7" /><stop offset="1" stopColor="#8a1010" stopOpacity="0" /></radialGradient>
    <radialGradient id="g3"><stop offset="0" stopColor="#fff1c9" stopOpacity="1" /><stop offset=".5" stopColor="#ffb08a" stopOpacity=".8" /><stop offset="1" stopColor="#ff4a3a" stopOpacity="0" /></radialGradient>
  </defs>
);
const stroke = '0 4px 0 rgba(0,0,0,.55), 0 0 40px rgba(255,74,58,.55)';
export const OrbThumb2: React.FC<{k: number}> = ({k}) => {
  const W = 1280, H = 720;
  if (k === 3) { // plain-language hook: says what it is
    const pj = geoEquirectangular().rotate([160, 0]).scale(330).translate([640, 480]); const pa = geoPath(pj); const ht = pj([-130, 0])!;
    return (
      <AbsoluteFill style={{background: `radial-gradient(900px 500px at 60% 55%, #10264d, ${C.bg.base} 75%)`}}><Fonts />
        <svg width={W} height={H} style={{position: 'absolute'}}><Defs />
          <path d={pa(geoGraticule10()) || ''} fill="none" stroke="rgba(143,188,255,.14)" strokeWidth={1} />
          <path d={pa(LAND) || ''} fill="rgba(143,188,255,.22)" stroke="rgba(190,215,255,.85)" strokeWidth={1.6} />
          <Glow cx={ht[0]} cy={ht[1]} rx={330} ry={70} />
        </svg>
        <div style={{position: 'absolute', left: 48, top: 34, fontFamily: BODY, fontWeight: 800, fontSize: 112, lineHeight: 0.98, color: '#fff', letterSpacing: '-0.03em', textShadow: stroke}}>STRONGEST<br /><span style={{color: C.accent}}>EL NIÑO</span><br />SINCE 1950</div>
        <div style={{position: 'absolute', left: 48, bottom: 44, padding: '10px 26px', borderRadius: 16, background: C.accent, fontFamily: BODY, fontWeight: 800, fontSize: 64, color: '#fff', textShadow: '0 3px 0 rgba(0,0,0,.35)', ...TNUM}}>Pacific +2.73°C above normal</div>
        <div style={{position: 'absolute', left: 48, top: 506, whiteSpace: 'nowrap', padding: '8px 20px', borderRadius: 12, background: 'rgba(5,11,26,0.82)', border: '3px solid #fff', fontFamily: BODY, fontWeight: 800, fontSize: 40, color: '#fff', letterSpacing: 1}}>YOUR GROCERY BILL IS NEXT</div>
        <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 30, top: 28, width: 70, height: 70, borderRadius: 35}} />
      </AbsoluteFill>);
  }
  if (k === 2) { // two-world split: normal vs 2026
    return (
      <AbsoluteFill style={{background: C.bg.base}}><Fonts />
        <div style={{position: 'absolute', left: 0, top: 0, width: 640, height: 720, background: 'linear-gradient(160deg,#0b1d44,#050b1a)'}} />
        <div style={{position: 'absolute', left: 640, top: 0, width: 640, height: 720, background: 'linear-gradient(160deg,#4a0e10,#14060a)'}} />
        <div style={{position: 'absolute', left: 40, top: 70, fontFamily: BODY, fontWeight: 800, fontSize: 40, color: C.signal, letterSpacing: 4}}>NORMAL</div>
        <div style={{position: 'absolute', left: 40, top: 110, fontFamily: BODY, fontWeight: 800, fontSize: 200, lineHeight: 1, color: '#fff', ...TNUM}}>0°</div>
        <div style={{position: 'absolute', left: 680, top: 70, fontFamily: BODY, fontWeight: 800, fontSize: 40, color: C.accent, letterSpacing: 4}}>EL NIÑO 2026</div>
        <div style={{position: 'absolute', left: 676, top: 100, fontFamily: BODY, fontWeight: 800, fontSize: 250, lineHeight: 1, color: C.accent, textShadow: stroke, ...TNUM}}>+2.73</div>
        <div style={{position: 'absolute', left: 40, bottom: 60, width: 1200, fontFamily: BODY, fontWeight: 800, fontSize: 84, color: '#fff', textShadow: '0 4px 0 rgba(0,0,0,.6)'}}>HIGHEST SINCE 1950</div>
        <div style={{position: 'absolute', left: 44, bottom: 34, fontFamily: HEAD, fontStyle: 'italic', fontSize: 34, color: C.signal}}>NOAA El Niño index</div>
        <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 30, top: 28, width: 70, height: 70, borderRadius: 35}} />
      </AbsoluteFill>);
  }
  const proj = k === 0 ? geoEquirectangular().rotate([160, 0]).scale(330).translate([640, 300]) : geoOrthographic().rotate([-140, -8]).scale(430).translate([800, 380]).clipAngle(90);
  const path = geoPath(proj);
  const hot = proj([-130, 0])!;
  return (
    <AbsoluteFill style={{background: `radial-gradient(900px 500px at 60% 40%, #10264d, ${C.bg.base} 75%)`}}>
      <Fonts />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <Defs />
        {k === 1 ? <circle cx={800} cy={380} r={430} fill="#08142c" stroke="rgba(143,188,255,.5)" strokeWidth={3} /> : null}
        <path d={path(geoGraticule10()) || ''} fill="none" stroke="rgba(143,188,255,.14)" strokeWidth={1} />
        <path d={path(LAND) || ''} fill="rgba(143,188,255,.22)" stroke="rgba(190,215,255,.85)" strokeWidth={1.6} />
        <Glow cx={hot[0]} cy={hot[1]} rx={k === 0 ? 330 : 250} ry={k === 0 ? 70 : 62} />
      </svg>
      <div style={{position: 'absolute', left: 50, top: k === 0 ? 372 : 60, fontFamily: BODY, fontWeight: 800, fontSize: 250, lineHeight: 1, color: '#fff', letterSpacing: '-0.04em', textShadow: stroke, ...TNUM}}><span style={{color: C.accent}}>+</span>2.73</div>
      <div style={{position: 'absolute', left: 56, top: k === 0 ? 598 : 350, fontFamily: BODY, fontWeight: 800, fontSize: k === 0 ? 66 : 46, color: '#fff', textShadow: '0 3px 0 rgba(0,0,0,.6)', letterSpacing: 2}}>{k === 0 ? 'HIGHEST SINCE 1950' : 'RECORD EL NIÑO · HIGHEST SINCE 1950'}</div>
      <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 30, top: 28, width: 70, height: 70, borderRadius: 35}} />
    </AbsoluteFill>
  );
};
