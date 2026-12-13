import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame, Img, staticFile} from 'remotion';
import {K, FPS, ez, rng, SANS, SERIF, FontLoader2} from '../statins/kit';

export const SDDUR = 8 * FPS;
const W = 1080, H = 1920, CX = 540, CY = 820;
const N = 70;
const cells = (() => { const r = rng(11); return Array.from({length: N}, () => ({a: r() * 6.283, rad: 0.15 + r() * 0.75, z0: r(), sp: 0.16 + r() * 0.1, s: 0.7 + r() * 0.6, wob: r() * 6.28})); })();
const specks = (() => { const r = rng(5); return Array.from({length: 40}, () => ({x: r() * W, y: r() * 1500, s: 1 + r() * 3, sp: 0.3 + r()})); })();

export const ShortD: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  const narrow = ez(2.2, 6, t, Easing.inOut(Easing.cubic)); // plaque growth 0..1
  const R0 = 400; const gate = 1 - 0.55 * narrow; // lumen radius factor at plaque
  const pulse = Math.pow(0.5 + 0.5 * Math.sin(t * 7.54), 3); const tw = t + 0.05 * Math.sin(t * 7.54 - 0.6) + 0.35 * ez(2, 6, t) ; const cam = 1 + 0.06 * ez(0, 8, t, Easing.inOut(Easing.sin)) + 0.012 * pulse;
  const sway = Math.sin(t * 0.9) * 10;
  // depth rings
  const rings = Array.from({length: 16}, (_, i) => {
    const z = ((i / 16) + t * 0.12) % 1; // 0 far .. 1 near
    const s = Math.pow(z, 2.2) * 3.2 + 0.05;
    return {z, s, i};
  });
  return (
    <AbsoluteFill style={{background: '#04070f'}}>
      <FontLoader2 />
      <AbsoluteFill style={{transform: `scale(${cam}) translateX(${sway}px)`, transformOrigin: `${CX}px ${CY}px`}}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <defs>
            <radialGradient id="wall" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#1a0508" /><stop offset="0.55" stopColor="#5a0f1c" /><stop offset="0.85" stopColor="#b3203a" /><stop offset="1" stopColor="#ff6b81" /></radialGradient>
            <radialGradient id="cell" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#ff9aa8" /><stop offset="0.6" stopColor="#e11d48" /><stop offset="1" stopColor="#7f0f27" /></radialGradient>
            <radialGradient id="plaque" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffe8a3" /><stop offset="0.6" stopColor="#e0a93b" /><stop offset="1" stopColor="#7a5410" /></radialGradient>
            <radialGradient id="core" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff2d0" stopOpacity=".9" /><stop offset="1" stopColor="#ff4d6d" stopOpacity="0" /></radialGradient>
            <filter id="blur6"><feGaussianBlur stdDeviation="6" /></filter>
            <filter id="blur2"><feGaussianBlur stdDeviation="2" /></filter>
          </defs>
          <clipPath id="wc"><circle cx={CX} cy={CY} r={620} /></clipPath><circle cx={CX} cy={CY} r={620} fill="url(#wall)" />
          <g clipPath="url(#wc)">{rings.map((g) => { const rr = R0 * g.s * (g.z > 0.78 ? 1 : 1); const lum = rr * (g.z < 0.55 ? gate : gate + (1 - gate) * ((g.z - 0.55) / 0.45)); return (
            <g key={g.i} opacity={Math.min(1, g.z * 2.2) * (1 - Math.max(0, (g.z - 0.9) * 10))}>
              <circle cx={CX} cy={CY} r={rr} fill="none" stroke="#ff7a90" strokeWidth={1 + g.s * 1.5} opacity={0.18} />
              {(() => { const M = 120; const pts = (rad: (k: number) => number) => Array.from({length: M}, (_, k) => { const an = (k / M) * 6.2832; const r = rad(k); return `${k ? 'L' : 'M'}${(CX + Math.cos(an) * r).toFixed(1)} ${(CY + Math.sin(an) * r).toFixed(1)}`; }).join('') + 'Z'; const inset = Math.min(rr - lum, 150) * narrow; const outer = pts(() => rr * 1.02); const inner = pts((k) => rr - inset * (0.55 + 0.45 * (0.5 + 0.5 * Math.sin(k * 0.105 + g.i * 0.8) * Math.cos(k * 0.052 + g.i * 0.3)))); return <path d={outer + inner} fillRule="evenodd" fill="url(#plaque)" opacity={0.5 * narrow} />; })()}
          </g>); })}</g>
          <circle cx={CX} cy={CY} r={260 + 30 * pulse} fill="url(#core)" opacity={0.45 + 0.3 * pulse} />
          {cells.map((c, i) => {
            const z = (c.z0 + tw * c.sp) % 1; const s = Math.pow(z, 2.0) * 2.8 + 0.04;
            const maxR = R0 * gate * 0.9;
            const rad = c.rad * Math.min(R0 * s * 0.85, maxR * Math.max(0.2, s / 1.2) + 40);
            const x = CX + Math.cos(c.a + t * 0.2) * rad; const y = CY + Math.sin(c.a + t * 0.2) * rad * 0.9;
            const sz = 34 * s * c.s; const o = Math.min(1, z * 3) * (1 - Math.max(0, (z - 0.92) * 12));
            return <g key={i} opacity={o}><ellipse cx={x} cy={y} rx={sz * 1.5} ry={sz * 0.55} fill="#ff5470" opacity={0.25} filter="url(#blur6)" /><g transform={`rotate(${(c.wob * 57 + t * 25 * (i % 2 ? 1 : -1)) % 360} ${x} ${y})`} filter={z < 0.35 ? 'url(#blur2)' : undefined}><ellipse cx={x} cy={y} rx={sz} ry={sz * (0.55 + 0.3 * Math.abs(Math.sin(t * 1.3 + c.wob)))} fill="url(#cell)" /><ellipse cx={x} cy={y} rx={sz * 0.5} ry={sz * 0.22} fill="#5a0a1c" opacity={0.55} /><ellipse cx={x - sz * 0.3} cy={y - sz * 0.25} rx={sz * 0.25} ry={sz * 0.1} fill="#fff" opacity={0.35} /></g></g>; })}
          {specks.map((p, i) => <circle key={i} cx={p.x} cy={(p.y + t * 60 * p.sp) % 1500 + 150} r={p.s} fill="#ffd0d8" opacity={0.18} />)}
        </svg>
      </AbsoluteFill>
      <svg width={W} height={H} style={{position: 'absolute', mixBlendMode: 'overlay', opacity: 0.35}}><filter id="tex"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="4" seed="3" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 0.8  0 0 0 0 0.6  0 0 0 1.4 -0.35" /></filter><circle cx={CX} cy={CY} r={620} filter="url(#tex)" /></svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 43%, transparent 38%, rgba(2,4,10,.82) 100%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(4,7,15,.7) 0%, transparent 18%, transparent 62%, rgba(4,7,15,.92) 82%)'}} />
      {/* logo every frame */}
      <div style={{position: 'absolute', left: 60, top: 64, display: 'flex', alignItems: 'center', gap: 18}}>
        <Img src={staticFile('shortc/emblem.png')} style={{width: 64, height: 64, objectFit: 'contain'}} />
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: K.ice}}>LUMINA <span style={{color: K.dim, fontWeight: 500}}>MEDICAL</span></div>
      </div>
      {/* lower third captions */}
      {[
        {a: 0.3, b: 2.6, k: 'INSIDE YOUR ARTERY', h: 'Blood flows freely'},
        {a: 2.6, b: 5.4, k: 'COLD WEATHER', h: 'Vessels tighten. Space shrinks.'},
        {a: 5.4, b: 8, k: 'THE RISK', h: 'Pressure up. Clot risk up.'},
      ].map((c, i) => { const p = ez(c.a, c.a + 0.6, t, Easing.out(Easing.exp)); const q = 1 - ez(c.b - 0.4, c.b, t); const o = p * q; return (
        <div key={i} style={{position: 'absolute', left: 80, right: 80, top: 1300, opacity: o, transform: `translateY(${(1 - p) * 36}px)`}}>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 7, color: '#ffb347'}}>{c.k}</div>
          <div style={{marginTop: 14, width: 120 * p, height: 3, background: '#ffb347'}} />
          <div style={{marginTop: 22, fontFamily: SERIF, fontStyle: 'italic', fontSize: 104, lineHeight: 1.02, color: K.ice, textShadow: '0 6px 40px rgba(0,0,0,.8)', letterSpacing: -1.5}}>{c.h}</div>
        </div>); })}
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 6, width: `${(t / 8) * 100}%`, background: '#ffb347'}} />
    </AbsoluteFill>
  );
};
