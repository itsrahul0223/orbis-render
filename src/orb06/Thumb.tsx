// Orbis Report ep06 thumbnails 1280x720: plain-language hook, a missile with a scramjet flame, no bare numbers.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {color as C} from '../brand/orbis-report';
import {Fonts, BODY, TNUM} from '../orb05/kit';
const stroke = '0 4px 0 rgba(0,0,0,.6), 0 0 40px rgba(143,188,255,.45)';
const Missile: React.FC<{x: number; y: number; s: number; rot?: number}> = ({x, y, s, rot = -12}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <defs>
      <linearGradient id="fl" x1="1" x2="0"><stop offset="0" stopColor="#fff" /><stop offset=".25" stopColor="#ffd9a8" /><stop offset=".6" stopColor="#ff6a4a" /><stop offset="1" stopColor="#ff4a3a" stopOpacity="0" /></linearGradient>
      <linearGradient id="bd" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f4f8ff" /><stop offset="1" stopColor="#8fbcff" /></linearGradient>
    </defs>
    <path d="M-700 0 C-420 -34 -300 -22 -160 -14 L-160 14 C-300 22 -420 34 -700 0 Z" fill="url(#fl)" opacity=".95" />
    <ellipse cx={-300} cy={0} rx={380} ry={26} fill="#ff4a3a" opacity=".35" filter="blur(18px)" />
    <path d="M-160 -34 L260 -30 C360 -26 430 -8 470 0 C430 8 360 26 260 30 L-160 34 Z" fill="url(#bd)" stroke="#fff" strokeWidth={3} />
    <path d="M-150 -34 L-210 -92 L-110 -34 Z M-150 34 L-210 92 L-110 34 Z" fill="#cfe0ff" />
    <rect x={-170} y={-28} width={60} height={56} fill="#0a1630" opacity=".9" />
    <path d="M60 -32 L100 -76 L140 -32 Z M60 32 L100 76 L140 32 Z" fill="#cfe0ff" />
  </g>
);
export const OrbThumb6: React.FC<{k: number}> = ({k}) => (
  <AbsoluteFill style={{background: `radial-gradient(900px 520px at 65% 55%, #16336b, ${C.bg.base} 78%)`}}><Fonts />
    <svg width={1280} height={720} style={{position: 'absolute'}}>
      {[...Array(14)].map((_, i) => <line key={i} x1={700 + i * 40} y1={340 + (i % 5) * 60} x2={1280} y2={340 + (i % 5) * 60 - 40} stroke="rgba(190,215,255,.25)" strokeWidth={2} />)}
      <Missile x={k === 0 ? 930 : 900} y={k === 0 ? 400 : 390} s={0.85} />
    </svg>
    <div style={{position: 'absolute', left: 48, top: 30, fontFamily: BODY, fontWeight: 800, fontSize: k === 0 ? 118 : 108, lineHeight: 0.98, color: '#fff', letterSpacing: '-0.03em', textShadow: stroke}}>{k === 0 ? <>BIGGER<br />THAN <span style={{color: C.accent}}>BRAHMOS?</span></> : <>INDIA'S <span style={{color: C.accent}}>HYPERSONIC</span><br />MISSILE</>}</div>
    <div style={{position: 'absolute', left: 48, bottom: 150, padding: '8px 22px', borderRadius: 12, background: 'rgba(5,11,26,0.85)', border: '3px solid #fff', fontFamily: BODY, fontWeight: 800, fontSize: 44, color: '#fff'}}>{k === 0 ? "India's new scramjet engine" : 'What is real? What is hype?'}</div>
    <div style={{position: 'absolute', left: 48, bottom: 40, padding: '10px 26px', borderRadius: 16, background: C.accent, fontFamily: BODY, fontWeight: 800, fontSize: 58, color: '#fff', textShadow: '0 3px 0 rgba(0,0,0,.35)', ...TNUM}}>{k === 0 ? 'Engine ran 20 minutes: REAL' : 'No flight test yet'}</div>
    <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 30, top: 28, width: 70, height: 70, borderRadius: 35}} />
  </AbsoluteFill>
);
