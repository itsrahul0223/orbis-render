import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {C, SERIF, SANS, ease, clamp} from '../lib';
export {C, SERIF, SANS, ease, clamp};
export const FPS = 30;
export const useL = () => useCurrentFrame() / FPS;
export const rng = (seed: number) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const Scn: React.FC<{a: number; b: number; children: React.ReactNode; fade?: number}> = ({a, b, children, fade = 0.35}) => {
  const f0 = Math.round(a * FPS), n = Math.max(2, Math.round((b - a) * FPS));
  return <Sequence from={f0} durationInFrames={n}><Fade n={n} fade={fade * FPS}>{children}</Fade></Sequence>;
};
const Fade: React.FC<{n: number; fade: number; children: React.ReactNode}> = ({n, fade, children}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, fade, n - fade, n], [0, 1, 1, 0], clamp);
  const z = 1 + 0.055 * (f / n);
  return <AbsoluteFill style={{opacity: o, transform: `scale(${z}) translate(${(f / n) * -14}px, ${(f / n) * -6}px)`, transformOrigin: '50% 50%'}}>{children}</AbsoluteFill>;
};
// ---------- stage
export const Stars: React.FC<{n?: number; speed?: number}> = ({n = 140, speed = 1}) => {
  const f = useCurrentFrame(); const r = rng(11);
  const s = Array.from({length: n}, () => ({x: r() * 1920, y: r() * 1080, z: 0.3 + r() * 1.2, p: r() * 6.28}));
  return <svg width={1920} height={1080} style={{position: 'absolute'}}>{s.map((d, i) => <circle key={i} cx={(d.x - f * 0.25 * d.z * speed + 3840) % 1920} cy={d.y} r={d.z * 1.3} fill="#cfe2ff" opacity={0.25 + 0.35 * Math.abs(Math.sin(f / 40 + d.p))} />)}</svg>;
};
const NebDrift: React.FC<{tone: string}> = ({tone}) => {
  const f = useCurrentFrame(); const c = tone === 'red' ? '255,80,90' : tone === 'amber' ? '255,170,60' : '70,140,255';
  return <AbsoluteFill>{[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', width: 900, height: 600, left: ((i * 700 - f * (0.4 + i * 0.2)) % 2600 + 2600) % 2600 - 700, top: 120 + i * 260 + Math.sin(f / 90 + i) * 30, borderRadius: '50%', background: `radial-gradient(closest-side, rgba(${c},0.10), transparent)`}} />)}</AbsoluteFill>;
};
export const Bg: React.FC<{tone?: 'blue' | 'red' | 'amber'}> = ({tone = 'blue'}) => {
  const g = tone === 'red' ? '#2a0c14' : tone === 'amber' ? '#2a1c08' : '#0f2347';
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 35%, ${g} 0%, ${C.navy} 42%, ${C.ink} 85%)`}}>
      <NebDrift tone={tone} />
      <Stars n={90} speed={0.5} />
      <Stars n={140} speed={1.6} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,.55) 100%)'}} />
    </AbsoluteFill>
  );
};
export const Earth: React.FC<{cy?: number; R?: number; rot?: number; glow?: string}> = ({cy = 1500, R = 1100, rot = 0, glow = '#4aa3ff'}) => {
  const f = useCurrentFrame(); const r = rng(5);
  const lights = Array.from({length: 150}, () => { const a = r() * Math.PI, b = r() * Math.PI * 2; return {a, b, s: 1 + r() * 2.5}; });
  return (
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs>
        <radialGradient id="eg" cx="50%" cy="22%" r="75%"><stop offset="0%" stopColor="#1b4f9c" /><stop offset="55%" stopColor="#0c2a5c" /><stop offset="100%" stopColor="#030a1c" /></radialGradient>
        <radialGradient id="ea" cx="50%" cy="50%" r="50%"><stop offset="92%" stopColor={glow} stopOpacity="0" /><stop offset="98%" stopColor={glow} stopOpacity="0.55" /><stop offset="100%" stopColor={glow} stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx={960} cy={cy} r={R * 1.05} fill="url(#ea)" />
      <circle cx={960} cy={cy} r={R} fill="url(#eg)" />
      <filter id="land" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.0032" numOctaves="5" seed="8" result="n" /><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.12  0 0 0 0 0.45  0 0 0 0 0.42  0 0 0 9 -4.1" /></filter>
      <filter id="cloud" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.0055 0.012" numOctaves="4" seed="3" result="n" /><feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 4 -1.9" /></filter>
      <clipPath id="ec"><circle cx={960} cy={cy} r={R} /></clipPath>
      <g clipPath="url(#ec)"><rect x={960 - R} y={cy - R} width={R * 2} height={R * 2} filter="url(#land)" opacity={0.38} /><rect x={960 - R + f * 0.6} y={cy - R} width={R * 2} height={R * 2} filter="url(#cloud)" opacity={0.12} /></g>
      <g clipPath="url(#ec)" opacity={0.9}>
        {lights.map((l, i) => { const ang = l.b + rot + f / 900; const vis = Math.cos(ang); if (vis < 0) return null; const x = 960 + Math.sin(ang) * R * Math.sin(l.a) * 0.98; const y = cy - R * Math.cos(l.a) * 0.98 + 0; if (y > cy) return null; return <circle key={i} cx={x} cy={y} r={l.s * vis} fill="#ffd9a0" opacity={0.35 + 0.4 * vis} />; })}
        {[0.3, 0.55, 0.8].map((k, i) => <ellipse key={i} cx={960} cy={cy} rx={R} ry={R * k} fill="none" stroke="#6fa8ff" strokeOpacity={0.1} />)}
      </g>
    </svg>
  );
};
export const Sat: React.FC<{x: number; y: number; s?: number; rot?: number; glow?: string; label?: string}> = ({x, y, s = 1, rot = 0, glow = C.blue, label}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <circle r={60} fill={glow} opacity={0.12} />
    <rect x={-90} y={-14} width={64} height={28} rx={3} fill="#1e4a8a" stroke="#8fbcff" strokeWidth={1.5} />
    <rect x={26} y={-14} width={64} height={28} rx={3} fill="#1e4a8a" stroke="#8fbcff" strokeWidth={1.5} />
    {[-74, -58, -42].map((k) => <line key={k} x1={k} y1={-14} x2={k} y2={14} stroke="#8fbcff" strokeOpacity={0.5} />)}
    {[42, 58, 74].map((k) => <line key={k} x1={k} y1={-14} x2={k} y2={14} stroke="#8fbcff" strokeOpacity={0.5} />)}
    <rect x={-26} y={-22} width={52} height={44} rx={6} fill="#cfd8e8" stroke="#fff" strokeWidth={1.5} />
    <rect x={-18} y={-14} width={36} height={14} rx={3} fill="#0a1630" />
    <circle cx={0} cy={10} r={5} fill={C.red} opacity={0.9} />
    <line x1={0} y1={22} x2={0} y2={40} stroke="#cfd8e8" strokeWidth={3} /><circle cx={0} cy={44} r={6} fill="#cfd8e8" />
    {label && <text y={86} textAnchor="middle" fill={C.ice} fontFamily={SANS} fontWeight={600} fontSize={22} letterSpacing={3}>{label}</text>}
  </g>
);
export const Missile: React.FC<{x: number; y: number; s?: number; rot?: number; flame?: number}> = ({x, y, s = 1, rot = 0, flame = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d={`M0 ${40 + 90 * flame} Q-16 40 -10 20 L10 20 Q16 40 0 ${40 + 90 * flame}Z`} fill="#ffb347" opacity={0.9} />
    <path d={`M0 ${40 + 50 * flame} Q-8 40 -5 25 L5 25 Q8 40 0 ${40 + 50 * flame}Z`} fill="#fff3c4" />
    <path d="M0 -70 Q16 -40 16 20 L-16 20 Q-16 -40 0 -70Z" fill="#e8eef9" stroke="#fff" />
    <path d="M-16 20 L-30 44 L-16 40Z M16 20 L30 44 L16 40Z" fill={C.red} />
    <rect x={-16} y={-10} width={32} height={8} fill={C.red} />
  </g>
);
export const Trail: React.FC<{pts: [number, number][]; color?: string; w?: number; o?: number}> = ({pts, color = '#ffb347', w = 6, o = 0.6}) => (
  <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={color} strokeWidth={w} strokeOpacity={o} strokeLinecap="round" strokeDasharray="2 14" />
);
// ---------- text
export const Title: React.FC<{k?: string; t: string; sub?: string; x?: number; y?: number; w?: number; size?: number; color?: string; t0?: number}> = ({k, t, sub, x = 120, y = 760, w = 1100, size = 84, color = C.ice, t0 = 0}) => {
  const s = useL(); const p = ease(t0, t0 + 0.6, s, Easing.out(Easing.exp));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
      <div style={{position: 'absolute', left: -90, top: -50, right: -60, bottom: -40, background: 'radial-gradient(ellipse at 40% 50%, rgba(5,11,26,.72), rgba(5,11,26,0) 72%)', zIndex: -1}} />
      {k && <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: C.cyan, textTransform: 'uppercase', marginBottom: 16}}>{k}</div>}
      <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: size, lineHeight: 1.04, color, textShadow: '0 6px 40px rgba(0,0,0,.7)'}}>{t}</div>
      {sub && <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 36, color: C.dim, marginTop: 18, lineHeight: 1.35}}>{sub}</div>}
    </div>
  );
};
export const Chip: React.FC<{x: number; y: number; t: string; c?: string; t0?: number; w?: number; size?: number}> = ({x, y, t, c = C.cyan, t0 = 0, w, size = 38}) => {
  const s = useL(); const p = ease(t0, t0 + 0.45, s, Easing.out(Easing.back(1.4)));
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, transform: `scale(${0.8 + 0.2 * p})`, transformOrigin: 'left center', padding: '14px 26px', borderRadius: 14, border: `1.5px solid ${c}`, background: 'rgba(10,22,48,.72)', color: c, fontFamily: SANS, fontWeight: 700, fontSize: size, letterSpacing: 3, textTransform: 'uppercase', boxShadow: `0 0 40px ${c}33`, textAlign: 'center'}}>{t}</div>;
};
export const Stamp: React.FC<{x: number; y: number; t: string; c?: string; t0?: number; rot?: number; size?: number}> = ({x, y, t, c = C.red, t0 = 0, rot = -6, size = 74}) => {
  const s = useL(); const p = ease(t0, t0 + 0.28, s, Easing.out(Easing.back(2)));
  return <div style={{position: 'absolute', left: x, top: y, opacity: p, transform: `rotate(${rot}deg) scale(${2 - p})`, transformOrigin: 'left top', padding: '10px 34px', border: `7px solid ${c}`, borderRadius: 12, color: c, fontFamily: SANS, fontWeight: 800, fontSize: size, letterSpacing: 6, textTransform: 'uppercase', background: 'rgba(5,11,26,.55)'}}>{t}</div>;
};
export const Counter: React.FC<{x: number; y: number; from: number; to: number; t0: number; t1: number; pre?: string; post?: string; size?: number; color?: string; dec?: number}> = ({x, y, from, to, t0, t1, pre = '', post = '', size = 130, color = C.ice, dec = 0}) => {
  const s = useL(); const v = mix(from, to, ease(t0, t1, s, Easing.inOut(Easing.cubic)));
  return <div style={{position: 'absolute', left: x, top: y, fontFamily: SERIF, fontWeight: 600, fontSize: size, color, letterSpacing: -2, textShadow: `0 0 40px ${color}55`}}>{pre}{v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec})}{post}</div>;
};
export const Card: React.FC<{x: number; y: number; w: number; h: number; t0?: number; children: React.ReactNode; c?: string}> = ({x, y, w, h, t0 = 0, children, c = C.line}) => {
  const s = useL(); const p = ease(t0, t0 + 0.6, s);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: p, transform: `translateY(${(1 - p) * 26}px)`, borderRadius: 24, background: 'linear-gradient(160deg, rgba(14,30,62,.88), rgba(5,11,26,.8))', border: `1.5px solid ${c}`, boxShadow: '0 30px 90px rgba(0,0,0,.5)', padding: 34, boxSizing: 'border-box', overflow: 'hidden'}}>{children}</div>;
};
export const Src: React.FC<{t: string}> = ({t}) => <div style={{position: 'absolute', left: 120, bottom: 44, fontFamily: SANS, fontWeight: 500, fontSize: 21, color: 'rgba(159,176,201,.85)', letterSpacing: 1.2}}>{t}</div>;
// ---------- brand overlays
export const Logo: React.FC = () => <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 64, top: 44, width: 84, height: 84, borderRadius: 18, opacity: 0.95, boxShadow: '0 4px 24px rgba(0,0,0,.5)'}} />;
export const ChapterTitle: React.FC<{n: string; t: string}> = ({n, t}) => {
  const s = useL(); const o = interpolate(s, [0, 0.5, 3.2, 3.8], [0, 1, 1, 0], clamp);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 20}px)`}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 14, color: C.cyan}}>{n}</div>
      <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 108, color: C.ice, marginTop: 18, textShadow: '0 8px 50px rgba(0,0,0,.8)'}}>{t}</div>
      <div style={{width: 220 * o, height: 3, background: C.cyan, margin: '30px auto 0'}} />
    </div>
  );
};
export const QrAd: React.FC = () => {
  const s = useL(); const p = ease(0, 0.7, s, Easing.out(Easing.back(1.3))); const o = interpolate(s, [7.3, 8], [1, 0], clamp);
  return (
    <div style={{position: 'absolute', right: 56, bottom: 56, width: 330, opacity: p * o, transform: `translateX(${(1 - p) * 120}px)`, borderRadius: 22, padding: 20, background: 'linear-gradient(160deg, rgba(14,30,62,.95), rgba(5,11,26,.92))', border: `1.5px solid ${C.green}`, boxShadow: `0 0 50px ${C.green}33, 0 20px 60px rgba(0,0,0,.5)`, textAlign: 'center'}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 17, letterSpacing: 4, color: C.green}}>LUMINA CARE · WHATSAPP</div>
      <div style={{background: '#fff', borderRadius: 14, padding: 10, margin: '14px auto', width: 220, height: 220}}><Img src={staticFile('ep07/qr.png')} style={{width: 200, height: 200}} /></div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 21, color: C.ice, lineHeight: 1.3}}>Scan for health updates<br />from Lumina Care</div>
    </div>
  );
};
export const Btn: React.FC<{x: number; y: number; t: string; icon: 'play' | 'share' | 'bell'; c: string; t0?: number; big?: boolean}> = ({x, y, t, icon, c, t0 = 0, big}) => {
  const s = useL(); const p = ease(t0, t0 + 0.5, s, Easing.out(Easing.back(1.6))); const pulse = 1 + 0.04 * Math.sin(s * 5);
  const sc = big ? 1.25 : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: p, transform: `scale(${p * pulse * sc})`, display: 'flex', alignItems: 'center', gap: 18, padding: '18px 40px 18px 22px', borderRadius: 80, background: `linear-gradient(180deg, ${c}, ${c}bb)`, boxShadow: `0 10px 40px ${c}66, inset 0 2px 0 rgba(255,255,255,.4)`, color: '#fff', fontFamily: SANS, fontWeight: 800, fontSize: 38, letterSpacing: 3}}>
      <svg width={54} height={54} viewBox="0 0 54 54"><circle cx={27} cy={27} r={26} fill="rgba(255,255,255,.22)" />{icon === 'play' && <path d="M21 16 L40 27 L21 38Z" fill="#fff" />}{icon === 'share' && <path d="M14 30 L38 18 L30 40 L26 31Z" fill="#fff" />}{icon === 'bell' && <path d="M27 14 Q38 16 37 30 L40 36 L14 36 L17 30 Q16 16 27 14Z" fill="#fff" />}</svg>
      {t}
    </div>
  );
};
