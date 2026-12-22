import React from 'react';
import {AbsoluteFill, Loop, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {ease, EO, FPS, GOLD, RED, GREEN, ICE, WHITE, NAVY, HG, BD, MN, TN, pop} from './theme';

export const BLUE = '#6aa6ff';
// full-screen moving footage. z = zoom, ox/oy = crop origin, so a reused clip reads as a new angle
export const Clip: React.FC<{file: string; t: number; z?: number; ox?: number; oy?: number; dim?: number; side?: 'left' | 'bottom' | 'none' | 'full'; from?: number}> = ({file, t, z = 1.12, ox = 50, oy = 50, dim = 0.22, side = 'left', from = 0}) => (
  <AbsoluteFill style={{background: NAVY, overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: `scale(${z + 0.012 * t})`, transformOrigin: `${ox}% ${oy}%`}}>
      <Loop durationInFrames={Math.round((8 - from) * FPS) - 4}>
        <OffthreadVideo muted startFrom={Math.round(from * FPS)} src={staticFile(`mmret/${file}.mp4`)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.08) saturate(1.1) brightness(1.04)'}} />
      </Loop>
    </AbsoluteFill>
    <AbsoluteFill style={{background: `rgba(6,10,18,${side === 'full' ? Math.max(dim, 0.62) : dim})`}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,8,14,.7) 0%, transparent 30%)'}} />
    {side === 'left' && <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,8,14,.9) 0%, rgba(5,8,14,.6) 40%, transparent 72%)'}} />}
    {side === 'bottom' && <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(5,8,14,.94) 0%, rgba(5,8,14,.55) 38%, transparent 68%)'}} />}
  </AbsoluteFill>
);

// pop-in wrapper. t is seconds since the element's cue
export const In: React.FC<{t: number; x: number; y: number; dx?: number; dy?: number; w?: number; children: React.ReactNode; s?: boolean}> = ({t, x, y, dx = 0, dy = 60, w, children, s = true}) => {
  if (t <= 0) return null;
  const p = pop(t, 12);
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, t * 6), transform: `translate(${dx * (1 - p)}px, ${dy * (1 - p) + Math.sin(t * 1.4 + x * 0.013) * 5 * Math.min(1, t)}px) scale(${s ? 0.8 + 0.2 * p : 1})`}}>{children}</div>;
};

export const Card: React.FC<{color?: string; w?: number; h?: number; children: React.ReactNode; pad?: number; center?: boolean}> = ({color = GOLD, w, h, children, pad = 30, center = true}) => { const f = useCurrentFrame(); const sh = ((f / FPS) % 3.2) / 0.8; return (
  <div style={{position: 'relative', overflow: 'hidden', width: w, height: h, padding: pad, boxSizing: 'border-box', borderRadius: 28, background: 'linear-gradient(160deg, rgba(30,46,76,.93), rgba(10,17,30,.95))', border: `2px solid ${color}88`, boxShadow: `0 34px 70px rgba(0,0,0,.6), 0 0 50px ${color}33, inset 0 1px 0 rgba(255,255,255,.14)`, display: 'flex', flexDirection: 'column', alignItems: center ? 'center' : 'flex-start', justifyContent: 'center', textAlign: center ? 'center' : 'left', gap: 14}}>{children}{sh < 1 && <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: `linear-gradient(105deg, transparent ${sh * 160 - 45}%, rgba(255,255,255,.13) ${sh * 160 - 22}%, transparent ${sh * 160}%)`}} />}</div>
); };
export const Big: React.FC<{size?: number; color?: string; children: React.ReactNode}> = ({size = 72, color = WHITE, children}) => <div style={{fontFamily: HG, fontWeight: 800, fontSize: size, lineHeight: 1.02, letterSpacing: -size / 45, color, textShadow: '0 6px 30px rgba(0,0,0,.8)', ...TN}}>{children}</div>;
export const Sm: React.FC<{size?: number; color?: string; children: React.ReactNode}> = ({size = 36, color = ICE, children}) => <div style={{fontFamily: BD, fontWeight: 700, fontSize: size, lineHeight: 1.2, color, textShadow: '0 3px 14px rgba(0,0,0,.9)'}}>{children}</div>;
export const Tag: React.FC<{color?: string; children: React.ReactNode; size?: number}> = ({color = GOLD, children, size = 30}) => <div style={{display: 'inline-block', fontFamily: MN, fontWeight: 700, fontSize: size, letterSpacing: '0.1em', color, padding: '12px 24px', borderRadius: 999, background: 'rgba(8,14,24,.92)', border: `2px solid ${color}`, boxShadow: `0 0 30px ${color}55`, whiteSpace: 'nowrap'}}>{children}</div>;

// ---------- drawn objects ----------
export type IK = 'box' | 'phones' | 'truck' | 'shelf' | 'tag' | 'factory' | 'pallet' | 'bin' | 'house' | 'eye' | 'gavel' | 'person' | 'shop' | 'van' | 'phone' | 'door' | 'jacket' | 'charger' | 'calendar' | 'scan';
export const Ic: React.FC<{k: IK; size?: number; color?: string; draw?: number}> = ({k, size = 150, color = GOLD, draw = 1}) => {
  const s = {fill: 'none', stroke: color, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const P: Record<IK, React.ReactElement> = {
    box: <><path d="M8 20 L32 8 L56 20 L32 32 Z" fill="#c9975a" /><path d="M8 20 V46 L32 58 V32 Z" fill="#a97a42" /><path d="M56 20 V46 L32 58 V32 Z" fill="#8c6234" /><path d="M20 14 L44 26 V52" stroke="#16264a" strokeWidth="6" fill="none" /><path d="M44 14 L20 26 V52" stroke={RED} strokeWidth="4" fill="none" /></>,
    phones: <><path d="M10 42 V32 a22 22 0 0 1 44 0 V42" {...s} strokeWidth={5} /><rect x="6" y="36" width="13" height="20" rx="6" fill={color} /><rect x="45" y="36" width="13" height="20" rx="6" fill={color} /></>,
    truck: <><path d="M4 16 H38 V44 H4 Z M38 26 H50 L60 36 V44 H38" {...s} /><circle cx="16" cy="48" r="6" {...s} /><circle cx="48" cy="48" r="6" {...s} /></>,
    van: <><path d="M4 18 H40 L58 34 V46 H4 Z M40 18 V34 H58" {...s} /><circle cx="16" cy="48" r="6" {...s} /><circle cx="46" cy="48" r="6" {...s} /></>,
    shelf: <><path d="M8 6 V58 M56 6 V58 M8 22 H56 M8 42 H56" {...s} /><path d="M14 12 h10 v10 h-10z M30 10 h12 v12 h-12z M16 30 h14 v12 h-14z M36 32 h12 v10 h-12z" {...s} /></>,
    tag: <><path d="M8 8 H32 L56 32 L32 56 L8 32 Z" {...s} /><circle cx="19" cy="19" r="4" {...s} /><path d="M26 40 L40 26" {...s} /></>,
    factory: <><path d="M6 56 V30 L22 40 V30 L38 40 V12 H50 L54 56 Z M14 48 h6 M28 48 h6 M42 48 h6" {...s} /></>,
    pallet: <><path d="M10 46 H54 M8 52 H56 M12 46 v6 M32 46 v6 M52 46 v6" {...s} /><path d="M12 28 h20 v18 h-20z M32 28 h20 v18 h-20z M20 10 h22 v18 h-22z" {...s} /></>,
    bin: <><path d="M10 16 H54 M24 16 V8 H40 V16 M16 16 L19 58 H45 L48 16 M26 24 V50 M38 24 V50" {...s} /></>,
    house: <><path d="M6 30 L32 8 L58 30 M12 26 V56 H52 V26 M26 56 V40 H38 V56" {...s} /></>,
    eye: <><path d="M4 32 Q32 6 60 32 Q32 58 4 32 Z" {...s} /><circle cx="32" cy="32" r="9" {...s} /></>,
    gavel: <><path d="M22 10 L42 30 M16 16 L36 36 M20 14 L36 30 M30 30 L10 50 M36 56 H60" {...s} strokeWidth={5} /></>,
    person: <><circle cx="32" cy="18" r="11" {...s} /><path d="M12 56 Q12 34 32 34 Q52 34 52 56" {...s} /></>,
    shop: <><path d="M8 24 L12 8 H52 L56 24 Q50 32 44 24 Q38 32 32 24 Q26 32 20 24 Q14 32 8 24 M12 30 V56 H52 V30 M26 56 V40 H38 V56" {...s} /></>,
    phone: <><rect x="18" y="4" width="28" height="56" rx="6" {...s} /><path d="M26 32 l5 5 l9 -10 M28 52 h8" {...s} /></>,
    door: <><path d="M16 58 V6 H48 V58 M10 58 H54" {...s} /><circle cx="40" cy="34" r="2.5" fill={color} /></>,
    jacket: <><path d="M22 8 L8 18 L12 34 L18 30 V56 H46 V30 L52 34 L56 18 L42 8 L32 16 Z M32 16 V56" {...s} /></>,
    charger: <><rect x="18" y="20" width="20" height="24" rx="4" {...s} /><path d="M24 20 V10 M32 20 V10 M28 44 Q28 58 42 56 Q54 54 56 40" {...s} /></>,
    calendar: <><rect x="8" y="12" width="48" height="44" rx="6" {...s} /><path d="M8 24 H56 M20 6 V16 M44 6 V16" {...s} /></>,
    scan: <><path d="M8 20 V8 H20 M44 8 H56 V20 M56 44 V56 H44 M20 56 H8 V44 M14 32 H50" {...s} /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 64 64" style={{filter: 'drop-shadow(0 10px 18px rgba(0,0,0,.5))'}}>{draw >= 1 ? P[k] : React.Children.map((P[k].props as any).children ?? P[k], (el: any) => React.cloneElement(el, {pathLength: 1, strokeDasharray: `${draw} 1`, fillOpacity: draw}))}</svg>;
};
// an icon card that breathes a little, so a held frame stays alive
export const IconCard: React.FC<{t: number; dt?: number; k: IK; title: string; sub?: string; color?: string; w?: number; h?: number; size?: number; fs?: number}> = ({t, dt, k, title, sub, color = GOLD, w = 420, h = 420, size = 160, fs = 56}) => (
  <Card color={color} w={w} h={h}>
    <div style={{position: 'relative', transform: `translateY(${Math.sin(t * 2.4) * 7}px) rotate(${Math.sin(t * 1.3) * 2.5}deg)`}}><svg width={size * 1.3} height={size * 1.3} viewBox="0 0 100 100" style={{position: 'absolute', left: -size * 0.15, top: -size * 0.15, opacity: 0.45, transform: `rotate(${t * 40}deg)`}}><circle cx="50" cy="50" r="47" fill="none" stroke={color} strokeWidth="1.6" strokeDasharray="14 9" /></svg><Ic k={k} size={size} color={color} draw={ease(0.05, 0.95, dt ?? 9)} /></div>
    <Big size={fs}>{title}</Big>
    {sub && <Sm size={32}>{sub}</Sm>}
  </Card>
);

// big cross / tick stamp
export const Stamp: React.FC<{t: number; x: number; y: number; text: string; color?: string; size?: number; rot?: number}> = ({t, x, y, text, color = RED, size = 70, rot = -7}) => {
  if (t <= 0) return null;
  const p = ease(0, 0.22, t, EO);
  return <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${2.2 - 1.2 * p})`, opacity: p, fontFamily: HG, fontWeight: 800, fontSize: size, color, border: `7px solid ${color}`, borderRadius: 18, padding: '6px 30px', background: 'rgba(8,14,24,.82)', boxShadow: `0 0 50px ${color}66`, whiteSpace: 'nowrap'}}>{text}</div>;
};

// flowing dashed connector with travelling parcels
export const Link: React.FC<{t: number; d: string; color?: string; parcels?: number; speed?: number}> = ({t, d, color = GOLD, parcels = 3, speed = 0.45}) => {
  const f = useCurrentFrame();
  const id = React.useMemo(() => d, [d]);
  if (t <= 0) return null;
  const p = ease(0, 0.8, t);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width="1920" height="1080"><path d={id} fill="none" stroke={color} strokeWidth="7" strokeDasharray="4 18" strokeLinecap="round" strokeDashoffset={-f * 1.6} opacity={p} /></svg>
      {t > 0.7 && Array.from({length: parcels}).map((_, i) => <div key={i} style={{position: 'absolute', left: 0, top: 0, offsetPath: `path('${d}')`, offsetDistance: `${(((t - 0.7) * speed + i / parcels) % 1) * 100}%`, offsetRotate: '0deg'} as any}><Ic k="box" size={64} /></div>)}
    </AbsoluteFill>
  );
};
export const Note: React.FC<{text: string; t?: number}> = ({text, t = 9}) => <div style={{position: 'absolute', left: 60, bottom: 30, fontFamily: BD, fontWeight: 500, fontSize: 33, color: 'rgba(255,255,255,.9)', textShadow: '0 2px 8px #000', opacity: ease(0.3, 0.8, t)}}>{text}</div>;
export const count = (v: number, t: number, dur = 1.2, dp = 0) => (v * ease(0, dur, t)).toFixed(dp);
export const C = {GOLD, RED, GREEN, ICE, WHITE, BLUE, MN};
