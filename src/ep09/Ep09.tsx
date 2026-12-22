import React from 'react';
import {AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {FontLoader, C, SERIF, SANS} from '../lib';
import beats from './beats.json';
import cuts from './cuts.json';

const F = 30;
export const EP9 = Math.ceil((beats[beats.length - 1] as any).e * F);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const useT = () => useCurrentFrame() / F;
const ap = (t: number, d = 0, len = 0.6) => interpolate(t, [d, d + len], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
const rise = (t: number, d = 0): React.CSSProperties => ({opacity: ap(t, d), transform: `translateY(${(1 - ap(t, d)) * 36}px)`});

const BGV = ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8', 'e9', 'e10', 'e11', 'e12', 'e13', 'e14'];
// Scene pictures are AI stills: each shot gets its own camera move, haze and drifting dust.
const WM = '91% 83%'; // zoom anchor at the generator's visible mark so it stays on screen
// per-picture motion: flame flicker, radar sweep, drifting cloud and mist
const GLOW: Record<string, [number, number, number, string]> = {e10: [1300, 470, 320, '255,140,60'], f10: [610, 470, 200, '255,200,120'], f2: [1650, 640, 260, '255,190,100'], f1: [960, 560, 340, '90,190,255'], f11: [1080, 330, 460, '80,220,230'], e14: [1620, 200, 240, '190,220,255']};
const Fx: React.FC<{src: string; t: number}> = ({src, t}) => {
  const g = GLOW[src];
  const fl = 0.55 + 0.25 * Math.sin(t * 23) * Math.sin(t * 7.3) + 0.12 * Math.sin(t * 41);
  const mist = ['e3', 'f5', 'f13', 'e12', 'e8', 'e1'].includes(src);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', mixBlendMode: 'screen'}}>
      <defs><radialGradient id={'g' + src}><stop offset="0" stopColor={g ? `rgb(${g[3]})` : '#fff'} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient></defs>
      {g && <ellipse cx={g[0]} cy={g[1]} rx={g[2] * (0.9 + fl * 0.3)} ry={g[2] * 0.6} fill={`url(#g${src})`} opacity={fl} />}
      {src === 'e4' && <g transform={`translate(560 330) rotate(${t * 70})`} fill="none" stroke="#6ff0e0">{[120, 230, 340].map((r) => <circle key={r} r={r} opacity={0.25} strokeWidth={2} />)}<path d="M0 0 L340 0 A340 340 0 0 1 294 170 Z" fill="#6ff0e0" opacity={0.14} stroke="none" /></g>}
      {mist && [0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 610 + t * (60 + i * 18)) % 2600) - 340} cy={760 + (i % 2) * 190} rx={520} ry={110} fill={`url(#g${src})`} opacity={g ? 0 : 0.11} />)}
    </svg>
  );
};
const Still: React.FC<{src: string; seed?: number; z?: number; style?: React.CSSProperties}> = ({src, seed = 0, z = 1.08, style}) => {
  const t = useT();
  const cut: number[] | undefined = style ? undefined : (cuts as any)[src];
  const k = (src.charCodeAt(src.length - 1) + seed) % 4;
  const s = k === 1 ? z + 0.16 - Math.min(0.14, t * 0.022) : z + t * 0.022;
  const dx = k === 2 ? 8 + t * 9 : k === 3 ? 60 - t * 9 : 0;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {!style && (src === 'e2' || src === 'e3') ? <AbsoluteFill>
        <Img src={staticFile(`ep09/img/${src}_bg.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.14}) translateX(${src === 'e2' ? -60 + t * 34 : -40 + t * 22}px)`, transformOrigin: WM}} />
        <Img src={staticFile(`ep09/img/${src}_cut.webp`)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', transform: src === 'e2' ? `translate(${260 - t * 150}px, ${30 - Math.max(0, t - 0.8) * 46}px) rotate(${Math.min(5, Math.max(0, t - 0.8) * 2.2)}deg) scale(${0.96 + (seed % 3) * 0.08})` : `translate(${90 - t * 42}px, ${Math.sin(t * 1.3) * 16 - 20}px) rotate(${Math.sin(t * 0.8) * 2.2}deg) scale(${0.92 + (seed % 3) * 0.1 + t * 0.012})`, filter: 'contrast(1.07)'}} />
      </AbsoluteFill> :
      <AbsoluteFill style={{transform: `translateX(${Math.max(0, dx)}px) scale(${s + Math.max(0, dx) / 1700})`, transformOrigin: WM}}>
        <Img src={staticFile(`ep09/img/${src}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: cut ? 'contrast(1.05) saturate(.95) blur(2.5px) brightness(.9)' : 'contrast(1.07) saturate(1.02)', ...(cut ? {} : style)}} />
        {cut && <Img src={staticFile(`ep09/img/${src}_cut.webp`)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', transformOrigin: `${cut[0]}% ${cut[1]}%`, transform: `scale(${1.008 + Math.min(0.06, t * 0.011)}) translateY(${src === 'e3' ? Math.sin(t * 1.4) * 9 : 0}px)`, filter: 'contrast(1.08) saturate(1.03) drop-shadow(0 6px 18px rgba(0,0,0,.35))'}} />}
        <Fx src={src} t={t} />
      </AbsoluteFill>}
      <AbsoluteFill style={{background: `radial-gradient(ellipse at ${20 + t * 6}% ${30 + k * 10}%, rgba(255,190,120,.16), transparent 45%)`, mixBlendMode: 'screen'}} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {Array.from({length: 36}).map((_, i) => { const r = (i * 97 + seed * 31) % 100; return <circle key={i} cx={(i * 211 + t * (14 + r / 4)) % 1920} cy={(i * 137 + 1080 - t * (8 + r / 8)) % 1080} r={1 + (r % 3)} fill="#ffe9cc" opacity={0.10 + (r % 5) / 30} />; })}
      </svg>
    </AbsoluteFill>
  );
};
const Foot: React.FC<{src: string; from?: number; rate?: number; z?: number; o?: string; dim?: number}> = ({src, from = 0, z = 1.08, dim = 0}) => (
  <AbsoluteFill><Still src={src} seed={Math.round(from * 3)} z={z} /><AbsoluteFill style={{background: `rgba(4,9,22,${dim})`}} /></AbsoluteFill>
);
// background that cuts to a related picture every few seconds under long graphics
const Cycle: React.FC<{src: string; len: number; dim?: number; z?: number}> = ({src, len, dim = 0.5, z = 1.1}) => {
  const n = Math.max(1, Math.round(len / 3.2));
  const i0 = Math.max(0, BGV.indexOf(src));
  return <>{Array.from({length: n}).map((_, i) => <Sequence key={i} from={Math.round((i * len * F) / n)} durationInFrames={Math.ceil((len * F) / n) + 1} layout="none"><Foot src={BGV[(i0 + i * 5) % BGV.length]} dim={dim} z={z} /></Sequence>)}</>;
};
const Scrim: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(4,9,22,.86) 0%, rgba(4,9,22,.25) 34%, rgba(4,9,22,0) 55%, rgba(4,9,22,.9) 100%)'}} />;
const Bg: React.FC<{red?: boolean; v?: number}> = ({red, v = 0}) => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at ${30 + t * 3}% 25%, ${red ? '#3a1220' : '#15305c'}, #050b1a 68%)`}}>
      <AbsoluteFill style={{opacity: 0.62, transform: `scale(${1.14 + t * 0.006})`, transformOrigin: '20% 20%'}}><Still src={BGV[v % BGV.length]} seed={v} style={{filter: 'saturate(.8) blur(1px)'}} /></AbsoluteFill>
      <AbsoluteFill style={{background: red ? 'linear-gradient(90deg, rgba(40,8,20,.85), rgba(40,8,20,.45))' : 'linear-gradient(90deg, rgba(5,11,26,.84), rgba(5,11,26,.22))'}} />
      <div style={{position: 'absolute', top: -200, height: 1500, width: 260, left: ((t * 700) % 2900) - 500, transform: 'rotate(18deg)', background: 'linear-gradient(90deg, transparent, rgba(143,188,255,.10), transparent)'}} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {Array.from({length: 22}).map((_, i) => <line key={'v' + i} x1={i * 100 - (t * 14) % 100} y1={0} x2={i * 100 - (t * 14) % 100} y2={1080} stroke="rgba(143,188,255,.08)" />)}
        {Array.from({length: 12}).map((_, i) => <line key={'h' + i} x1={0} y1={i * 100} x2={1920} y2={i * 100} stroke="rgba(143,188,255,.08)" />)}
        {[0, 1, 2].map((i) => <circle key={i} cx={1600} cy={260} r={((t * 70 + i * 160) % 480) + 10} fill="none" stroke="rgba(143,188,255,.13)" strokeWidth={2} />)}
      </svg>
    </AbsoluteFill>
  );
};
const Head: React.FC<{k?: string; title?: string; red?: boolean; y?: number; size?: number; x?: number; w?: number}> = ({k, title, red, y = 110, size = 84, x = 130, w = 1500}) => {
  const t = useT();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w}}>
      {k && <div style={{fontFamily: SANS, fontWeight: 700, letterSpacing: 6, fontSize: 30, color: red ? C.red : C.blue, ...rise(t, 0.05)}}>{k}</div>}
      {title && <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: size, lineHeight: 1.08, color: C.ice, marginTop: 12, ...rise(t, 0.2)}}>{title}</div>}
      <div style={{height: 5, width: 260 * ap(t, 0.5, 0.8), background: C.red, marginTop: 22}} />
    </div>
  );
};
const Card: React.FC<{x: number; y: number; w: number; h: number; on?: number; hot?: boolean; children?: React.ReactNode}> = ({x, y, w, h, on = 1, hot, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: on, transform: `translateY(${(1 - on) * 30}px)`, borderRadius: 22, border: `2px solid ${hot ? C.red : 'rgba(143,188,255,.35)'}`, background: hot ? 'rgba(255,74,58,.14)' : 'rgba(20,40,80,.55)', boxShadow: '0 20px 60px rgba(0,0,0,.45)', display: 'flex', alignItems: 'center', padding: '0 40px', boxSizing: 'border-box', fontFamily: SANS, fontWeight: 600, fontSize: 56, color: C.ice}}>{children}</div>
);

const Clip: React.FC<any> = ({src, more, k, title, sub, start = 0, len}) => {
  const list = [src, ...(more || [])];
  const t = useT();
  const shots = Math.max(1, Math.round(len / 2.8));
  const shot = Math.min(shots - 1, Math.floor((t / len) * shots));
  const z = [1.02, 1.36, 1.18][shot % 3];
  return (
    <AbsoluteFill style={{background: '#050b1a'}}>
      <Sequence key={shot} from={Math.round((shot * len * F) / shots)} layout="none"><Still src={list[shot % list.length]} seed={shot + Math.round(start)} z={z} /></Sequence>
      <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(5,11,26,.88) 0%, rgba(5,11,26,0) 45%)'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,8,.55))'}} />
      <div style={{position: 'absolute', left: 120, bottom: 110, width: 1500}}>
        {k && <div style={{display: 'inline-block', background: C.red, color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 4, padding: '8px 20px', ...rise(t, 0.2)}}>{k}</div>}
        {title && <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 82, color: C.ice, textShadow: '0 4px 24px #000', marginTop: 12, ...rise(t, 0.4)}}>{title}</div>}
        {sub && <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: C.amber, textShadow: '0 2px 12px #000', marginTop: 8, ...rise(t, Math.min(2.2, len / 2))}}>{sub}</div>}
      </div>
    </AbsoluteFill>
  );
};
const Stat: React.FC<any> = ({k, big, sub, red, src, len}) => {
  const t = useT();
  return (<AbsoluteFill style={{background: '#050b1a'}}><Cycle src={src} len={len} dim={0.45} />{red && <AbsoluteFill style={{background: 'rgba(90,6,14,.5)'}} />}<Scrim /><Head k={k} /><div style={{position: 'absolute', top: 280, width: '100%', textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 340, color: red ? '#ff6a58' : '#fff', textShadow: '0 12px 60px #000', transform: `scale(${0.85 + 0.15 * ap(t, 0.1, 1) + t * 0.008})`, opacity: ap(t, 0.1)}}>{big}</div><div style={{position: 'absolute', top: 720, width: '100%', textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 56, color: C.amber, textShadow: '0 3px 16px #000', ...rise(t, 1.2)}}>{sub}</div></AbsoluteFill>);
};
// stroke icons, drawn on with dashoffset
const IC: Record<string, string[]> = {
  missile: ['M50 8 C62 22 62 40 60 62 L40 62 C38 40 38 22 50 8 Z', 'M40 50 L26 76 L40 68 M60 50 L74 76 L60 68', 'M44 72 L44 88 M56 72 L56 92 M50 70 L50 80'],
  radar: ['M20 20 C20 62 48 82 82 72 Z', 'M50 52 L70 30', 'M36 72 L28 92 L64 92 L54 77', 'M70 16 C80 20 86 28 88 38 M74 26 C78 28 80 32 82 36'],
  truck: ['M8 62 H92 V76 H8 Z', 'M66 62 V42 H82 L92 62', 'M14 62 L44 22 L56 30 L30 62', 'M22 84 a8 8 0 1 0 .1 0 M50 84 a8 8 0 1 0 .1 0 M76 84 a8 8 0 1 0 .1 0'],
  screen: ['M10 18 H90 V68 H10 Z', 'M36 86 H64 M50 68 V86', 'M20 54 L34 40 L46 50 L62 30 L80 44'],
  code: ['M32 28 L10 50 L32 72', 'M68 28 L90 50 L68 72', 'M58 18 L42 82'],
  people: ['M36 34 a12 12 0 1 0 .1 0', 'M14 82 C14 56 58 56 58 82', 'M68 38 a10 10 0 1 0 .1 0', 'M62 62 C78 56 90 66 90 82'],
  clock: ['M50 12 a38 38 0 1 0 .1 0', 'M50 26 V50 L68 60'],
  gear: ['M50 34 a16 16 0 1 0 .1 0', 'M50 10 V24 M50 76 V90 M10 50 H24 M76 50 H90 M22 22 L32 32 M68 68 L78 78 M78 22 L68 32 M32 68 L22 78'],
  doc: ['M24 8 H62 L78 24 V92 H24 Z', 'M62 8 V24 H78', 'M36 44 H66 M36 58 H66 M36 72 H54'],
  target: ['M50 10 a40 40 0 1 0 .1 0', 'M50 28 a22 22 0 1 0 .1 0', 'M50 46 a4 4 0 1 0 .1 0', 'M50 2 V20 M50 80 V98 M2 50 H20 M80 50 H98'],
  check: ['M50 8 L86 22 V50 C86 72 68 86 50 94 C32 86 14 72 14 50 V22 Z', 'M32 50 L46 64 L70 38'],
  wave: ['M8 50 C20 14 30 14 40 50 S60 86 70 50 S86 24 92 40', 'M10 82 L90 14'],
  many: ['M26 20 L38 44 H14 Z', 'M62 36 L74 60 H50 Z', 'M36 60 L48 84 H24 Z', 'M82 12 L92 32 H72 Z'],
};
const ICONMAP: Record<string, string> = {'Better sensors': 'radar', 'New cockpit': 'screen', 'Two-seat version': 'people', 'Newer engine': 'gear', 'No delivery': 'clock', 'No final contract': 'doc', 'Ask for proof': 'target', Stealth: 'target', Sensors: 'radar', 'Rising cost': 'clock', 'Work share': 'people', 'Years to mature': 'clock', Spares: 'gear', Upgrades: 'code', 'New configuration': 'screen', 'New engine: product 177': 'gear', 'Build it in India': 'people', Software: 'code', Engines: 'gear', Weapons: 'missile', 'Indian jobs': 'people', 'Indian factory': 'gear', 'Indian control': 'check', 'Change software': 'code', 'Fit own missiles': 'missile', 'Repair core systems': 'gear', Parts: 'gear', Deliveries: 'clock', '~114 more Rafales': 'many', 'Upgrade ~260 Su-30s': 'radar', 'A dozen more Su-30s': 'check', 'Better missiles': 'missile', 'Better radar': 'radar', 'Early warning aircraft': 'wave', 'Buy and run': 'clock', Coatings: 'check', 'Spare parts': 'gear', 'Trained crews': 'people', 'Data links': 'wave', 'Radar planes': 'radar', Offer: 'doc', 'Signed contract': 'check', 'Flying now': 'missile', 'Promised later': 'clock', 'A new company': 'people', 'A new production line': 'gear', 'US engine first: F414': 'gear', 'Own engine later': 'clock'};
const Icon: React.FC<{n: string; c: string; d: number}> = ({n, c, d}) => { const t = useT(); const p = ap(t, d, 1.1); return <svg width={170} height={170} viewBox="0 0 100 100">{IC[n].map((q, i) => <path key={i} d={q} fill="none" stroke={c} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />)}</svg>; };
const ITEMCLIP: Record<string, string> = {missile: 'c2_launch', radar: 'c3_radar', truck: 'd2_lids', screen: 'c5_control_room', code: 'd1_hands', people: 'd7_tent', clock: 'd4_dock', gear: 'c8_factory', doc: 'c10_night_network', target: 'c7_intercept', check: 'c1_launch', wave: 'd8_runway', many: 'd6_drones'};
const List: React.FC<any> = ({k, title, items, clips, red, len}) => {
  const t = useT();
  const gap = Math.min(2, (len - 1.2) / items.length);
  const n = items.length, w = 1920 / n;
  const col = red ? '#ff7a6c' : C.cyan;
  
  return (<AbsoluteFill style={{background: '#050b1a'}}>
    {items.map((it: string, i: number) => {
      const on = ap(t, 0.25 + i * gap, 0.8);
      const ic = ICONMAP[it] || 'check';
      const src = clips[i];
      return <div key={it} style={{position: 'absolute', left: i * w, top: 0, width: w, height: 1080, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: -(1920 - w) / 2, top: 0, width: 1920, height: 1080, opacity: 0.28 + 0.72 * on}}><Foot src={src} z={1.12} from={i * 0.7} /></div>
        <AbsoluteFill style={{background: `linear-gradient(0deg, ${red ? 'rgba(48,6,12,.95)' : 'rgba(4,10,26,.95)'} 8%, rgba(4,9,22,0) 62%)`}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 90, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, opacity: on, transform: `translateY(${(1 - on) * 50}px)`}}>
          <Icon n={ic} c={col} d={0.3 + i * gap} />
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: n > 3 ? 42 : 54, lineHeight: 1.15, textAlign: 'center', color: '#fff', padding: '0 24px', textShadow: '0 3px 18px #000'}}>{it}</div>
          <div style={{height: 7, width: (w - 90) * on, background: col, borderRadius: 4}} />
        </div>
        {i > 0 && <div style={{position: 'absolute', left: 0, top: 0, width: 4, height: 1080, background: 'rgba(220,235,255,.55)'}} />}
      </div>;
    })}
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(4,9,22,.88) 0%, rgba(4,9,22,0) 36%)'}} />
    <Head k={k} title={title} red={red} />
  </AbsoluteFill>);
};
// full-screen footage that cuts to a new shot every ~3 s, darkened on the text side
const Full: React.FC<{v: number; len: number; red?: boolean; first?: string; more?: string[]}> = ({v, len, red, first, more}) => {
  const list = first ? [first, ...(more || [])] : null;
  const t = useT();
  const shots = Math.max(1, Math.round(len / 3));
  const shot = Math.min(shots - 1, Math.floor((t / len) * shots));
  const src = list ? list[shot % list.length] : BGV[(v + shot * 5) % BGV.length];
  return (<AbsoluteFill><Sequence key={shot} from={Math.round((shot * len * F) / shots)} layout="none"><Foot src={src} z={1.16} o="75% 45%" /></Sequence>
    <AbsoluteFill style={{background: `linear-gradient(90deg, ${red ? 'rgba(52,6,12,.95)' : 'rgba(4,9,22,.95)'} 0%, ${red ? 'rgba(52,6,12,.8)' : 'rgba(4,9,22,.78)'} 45%, rgba(4,9,22,.05) 72%)`}} /></AbsoluteFill>);
};
const Quote: React.FC<any> = ({v, k, title, sub, red, len}) => {
  const t = useT();
  return (<AbsoluteFill style={{background: '#050b1a'}}><Full v={v} len={len} red={red} /><Head k={k} /><div style={{position: 'absolute', left: 130, top: 300, width: 920, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 100, lineHeight: 1.12, color: C.ice, }}>{String(title).split(' ').map((w, i, a) => <span key={i} style={{display: 'inline-block', marginRight: 28, ...rise(t, 0.2 + i * Math.min(0.6, 3 / a.length))}}>{w}</span>)}</div><div style={{position: 'absolute', left: 130, top: 780, height: 8, width: 800 * ap(t, 2.8, 1.5), background: C.amber}} /><div style={{position: 'absolute', left: 130, top: 820, width: 920, fontFamily: SANS, fontWeight: 600, fontSize: 44, color: C.amber, ...rise(t, 1.8)}}>{sub}</div></AbsoluteFill>);
};
const TitleCard: React.FC<any> = ({v, k, title, sub, src, more, len}) => { const t = useT(); return (<AbsoluteFill style={{background: '#050b1a'}}><Full v={v} len={len} first={src} more={more} /><Head k={k} title={title} y={300} size={110} w={980} />{sub && <div style={{position: 'absolute', left: 130, top: 820, width: 900, fontFamily: SANS, fontWeight: 700, fontSize: 48, color: C.amber, ...rise(t, 1.2)}}>{sub}</div>}</AbsoluteFill>); };
const Bars: React.FC<any> = ({head, rows, note, src, len}) => {
  const t = useT();
  const max = Math.max(...rows.map((r: any) => r[1]));
  return (<AbsoluteFill style={{background: '#050b1a'}}><Cycle src={src} len={len} /><Scrim /><Head k="BY THE NUMBERS" title={head} />{rows.map(([n, val, lab]: any, i: number) => { const on = ap(t, 0.3 + i * 0.8, 1.6); return <React.Fragment key={n}><div style={{position: 'absolute', left: 130, top: 396 + i * 220, fontFamily: SANS, fontSize: 60, fontWeight: 700, color: C.ice}}>{n}</div><div style={{position: 'absolute', left: 130, top: 475 + i * 220, height: 96, width: (val / max) * 1400 * on, borderRadius: 14, background: i === 0 ? C.red : 'linear-gradient(90deg,#2b5aa8,#8fbcff)'}} /><div style={{position: 'absolute', left: 165 + (val / max) * 1400 * on, top: 488 + i * 220, fontFamily: SERIF, fontWeight: 700, fontSize: 68, color: C.amber}}>{lab}</div></React.Fragment>; })}<div style={{position: 'absolute', left: 130, top: 930, fontFamily: SANS, fontSize: 44, color: C.dim, ...rise(t, 2)}}>{note}</div></AbsoluteFill>);
};
const Echo: React.FC<any> = ({step, len}) => {
  const t = useT();
  const txt = ['It does not mean invisible', 'Shape and coating weaken the radar echo', 'Seen later. Seen closer.'];
  const jx = 1450 - (step === 3 ? 300 * ap(t, 0, len) : 0);
  return (<AbsoluteFill style={{background: '#050b1a'}}><Cycle src={step === 1 ? 'e3' : 'e4'} len={len} dim={0.55} /><Scrim /><Head k="WHAT STEALTH MEANS" title={txt[step - 1]} />
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      {[0, 1, 2, 3].map((i) => { const p = ((t * 0.55 + i / 4) % 1); return <circle key={i} cx={320} cy={660} r={60 + p * (jx - 380)} fill="none" stroke="#6ff0e0" strokeWidth={6} opacity={(1 - p) * 0.8} strokeDasharray="90 40" />; })}
      {step > 1 && [0, 1].map((i) => { const p = ((t * 0.55 + i / 2) % 1); return <circle key={'r' + i} cx={jx} cy={660} r={30 + p * 260} fill="none" stroke="#ff6a58" strokeWidth={3} opacity={(1 - p) * 0.55} />; })}
      <path d="M 300 660 L 340 760 L 260 760 Z M 250 640 Q 320 560 390 640" fill="none" stroke="#fff" strokeWidth={8} />
      <path transform={`translate(${jx} ${660 + 8 * Math.sin(t * 2)}) scale(1.15)`} d="M -175 0 L -110 -16 L -55 -24 L 0 -40 L 75 -112 L 108 -112 L 100 -48 L 140 -40 L 175 -74 L 196 -72 L 182 -18 L 198 -12 L 198 12 L 182 18 L 196 72 L 175 74 L 140 40 L 100 48 L 108 112 L 75 112 L 0 40 L -55 24 L -110 16 Z" fill="rgba(200,215,240,.94)" stroke="#fff" strokeWidth={2} />
    </svg>
    <div style={{position: 'absolute', left: 190, top: 800, fontFamily: SANS, fontWeight: 700, fontSize: 40, color: C.ice}}>Radar</div></AbsoluteFill>);
};
const Answers: React.FC<any> = ({rows, src, len}) => {
  const t = useT();
  return (<AbsoluteFill style={{background: '#050b1a'}}><Cycle src={src} len={len} dim={0.55} /><Scrim /><Head k="QUICK VERDICT" title="Real or hype?" />{rows.map(([q, a]: any, i: number) => { const d = 0.3 + i * (len / rows.length) * 0.85; const on = ap(t, d); return <div key={q} style={{position: 'absolute', left: 130, top: 390 + i * 150, width: 1660, height: 122, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', boxSizing: 'border-box', borderRadius: 20, background: 'rgba(10,22,48,.82)', border: '2px solid rgba(143,188,255,.4)', opacity: on, transform: `translateX(${(1 - on) * -80}px)`}}><span style={{fontFamily: SANS, fontWeight: 600, fontSize: 54, color: C.ice}}>{q}</span><span style={{fontFamily: SANS, fontWeight: 700, fontSize: 54, color: a === 'YES' ? '#6ff0a0' : a === 'NO' ? '#ff6a58' : C.amber, opacity: ap(t, d + 0.5)}}>{a}</span></div>; })}</AbsoluteFill>);
};
const Timeline: React.FC<any> = ({step, head, items, clips, len}) => {
  const t = useT();
  const n = items.length, gap = 1500 / Math.max(1, n - 1);
  const x = (k: number) => 210 + k * gap;
  return (<AbsoluteFill style={{background: '#050b1a'}}><Cycle src={clips[step]} len={len} dim={0} /><Scrim />
    <Head k="TIMELINE" title={head} />
    <div style={{position: 'absolute', left: 130, top: 420, width: 1400, fontFamily: SERIF, fontWeight: 700, fontSize: 190, lineHeight: 1, color: '#fff', textShadow: '0 10px 50px #000', ...rise(t, 0.1)}}>{items[step][0]}<div style={{fontFamily: SANS, fontSize: 56, color: C.amber, marginTop: 14}}>{items[step][1]}</div></div>
    <div style={{position: 'absolute', left: 210, top: 920, height: 6, width: 1500, background: 'rgba(255,255,255,.3)'}} />
    <div style={{position: 'absolute', left: 210, top: 920, height: 6, width: (x(step) - 210) * ap(t, 0, 1), background: C.red}} />
    {items.map(([y]: any, k: number) => <React.Fragment key={y}><div style={{position: 'absolute', left: x(k) - 16, top: 907, width: 32, height: 32, borderRadius: 20, background: k <= step ? C.red : '#8fbcff', transform: `scale(${k === step ? 1.3 + 0.25 * Math.sin(t * 5) : 1})`}} /><div style={{position: 'absolute', left: x(k) - 130, top: 956, width: 260, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 36, color: k === step ? '#fff' : C.dim}}>{y}</div></React.Fragment>)}
  </AbsoluteFill>);
};
const Vs: React.FC<any> = ({step, sides: sd}) => {
  const t = useT();
  const sides: any[] = [[...sd[0], '#8fbcff'], [...sd[1], '#ff6a58']];
  return (<AbsoluteFill style={{background: '#050b1a'}}>
    {sides.map(([n, l, src, col], c) => { const show = c === 0 ? true : step >= 3; return <div key={n} style={{position: 'absolute', left: c * 960, top: 0, width: 960, height: 1080, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: -480, top: 0, width: 1920, height: 1080, opacity: show ? 1 : 0.35}}><Foot src={src} z={1.12} from={1} /></div>
      <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(4,9,22,.96) 22%, rgba(4,9,22,0) 68%)'}} />
      <div style={{position: 'absolute', left: 90, top: 560, fontFamily: SERIF, fontWeight: 700, fontSize: 104, color: col, textShadow: '0 4px 24px #000', ...rise(t, 0.2 + c * 0.4)}}>{n}</div>
      {show && l.map((x: string, i: number) => <div key={x} style={{position: 'absolute', left: 90, top: 710 + i * 90, fontFamily: SANS, fontWeight: 700, fontSize: 50, color: '#fff', textShadow: '0 2px 14px #000', ...rise(t, 0.6 + i * 1.1)}}><span style={{display: 'inline-block', width: 22, height: 22, borderRadius: 12, background: col, marginRight: 24}} />{x}</div>)}
    </div>; })}
    <div style={{position: 'absolute', left: 956, top: 0, width: 8, height: 1080 * ap(t, 0, 1), background: '#fff'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(4,9,22,.85) 0%, rgba(4,9,22,0) 34%)'}} />
    <Head k="BOTH SIDES" title="Buy the Su-57, or not?" />
  </AbsoluteFill>);
};
const Pill: React.FC<{text: string; bg: string; d: number}> = ({text, bg, d}) => { const t = useT(); return <div style={{padding: '22px 46px', borderRadius: 60, background: bg, fontFamily: SANS, fontWeight: 700, fontSize: 44, color: '#fff', opacity: ap(t, d), transform: `scale(${ap(t, d) * (1 + 0.04 * Math.sin(t * 6))})`, boxShadow: '0 12px 40px rgba(0,0,0,.5)'}}>{text}</div>; };
const End: React.FC = () => (<AbsoluteFill style={{background: '#050b1a'}}><Full v={0} len={8} /><Head k="NEXT WEEK: ANOTHER CLAIM, CHECKED" title="Cut through the hype" y={260} size={100} w={920} /><div style={{position: 'absolute', left: 130, top: 640, display: 'flex', gap: 40}}><Pill text="FOLLOW Orbis Report" bg="#e53529" d={0.5} /><Pill text="SHARE" bg="#2b5aa8" d={1} /></div></AbsoluteFill>);

const MAP: Record<string, React.FC<any>> = {clip: Clip, stat: Stat, list: List, title: TitleCard, bars: Bars, echo: Echo, answers: Answers, timeline: Timeline, vs: Vs, end: End};

const Fade: React.FC<{children: React.ReactNode}> = ({children}) => { const f = useCurrentFrame(); const p = interpolate(f, [0, 10], [0, 1], {...cl, easing: Easing.out(Easing.cubic)}); return <AbsoluteFill style={{opacity: interpolate(f, [0, 8], [0, 1], cl), transform: `scale(${1.07 - 0.07 * p})`, filter: p < 1 ? `blur(${(1 - p) * 12}px)` : undefined}}>{children}<AbsoluteFill style={{pointerEvents: 'none', background: 'linear-gradient(100deg, transparent 35%, rgba(255,214,170,.35) 50%, transparent 65%)', transform: `translateX(${-100 + interpolate(f, [0, 14], [0, 200], cl)}%)`, opacity: f < 14 ? 1 : 0}} /></AbsoluteFill>; };
// mid-video follow/share prompt and QR card
const Nudge: React.FC = () => { const t = useT(); return <div style={{position: 'absolute', right: 70, top: 190, display: 'flex', gap: 18, transform: `translateX(${(1 - ap(t, 0) + ap(t, 5.4)) * 700}px)`}}><Pill text="FOLLOW" bg="#e53529" d={0} /><Pill text="SHARE" bg="#2b5aa8" d={0.3} /></div>; };
const Qr: React.FC = () => { const t = useT(); return <div style={{position: 'absolute', right: 56, top: 180, width: 250, padding: 14, borderRadius: 18, background: '#fff', textAlign: 'center', opacity: ap(t, 0) - ap(t, 11.4)}}><Img src={staticFile('ep09/qr.png')} style={{width: 222, height: 222}} /><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 21, color: '#0a1630'}}>Lumina Care on WhatsApp</div></div>; };

export const Ep09: React.FC = () => (
  <AbsoluteFill style={{background: '#050b1a'}}>
    <FontLoader />
    {(beats as any[]).map((b, i) => { const from = Math.round(b.a * F); const dur = Math.round(b.e * F) - from; const Comp = MAP[b.t]; return <Sequence key={i} from={from} durationInFrames={dur + 8}><Fade><Comp {...b} v={i} len={(dur + 8) / F} /></Fade></Sequence>; })}
    {[95, 300, 480].map((s) => <Sequence key={s} from={s * F} durationInFrames={6 * F}><Nudge /></Sequence>)}
    {[180, 415].map((s) => <Sequence key={s} from={s * F} durationInFrames={12 * F}><Qr /></Sequence>)}
    <div style={{position: 'absolute', right: 180, top: 52, fontFamily: SANS, fontWeight: 600, fontSize: 24, color: '#e8efff', background: 'rgba(4,9,22,.6)', padding: '6px 14px', borderRadius: 8}}>AI illustrations</div>
    <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 50, top: 44, width: 110, height: 110, opacity: 0.95}} />
  </AbsoluteFill>
);
export const Ep09Thumb: React.FC = () => (
  <AbsoluteFill style={{background: '#050b1a'}}>
    <FontLoader />
    <Img src={staticFile('ep09/thumb_bg.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.15) saturate(1.1) brightness(1.08)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,11,26,.92) 0%, rgba(5,11,26,.5) 45%, transparent 68%)'}} />
    <div style={{position: 'absolute', left: 56, top: 130, fontFamily: SANS, fontWeight: 700, fontSize: 140, lineHeight: 1.04, color: '#fff', textShadow: '0 6px 30px #000'}}>BUY<br />RUSSIA’S<br /><span style={{color: '#ffb347'}}>STEALTH?</span></div>
    <div style={{position: 'absolute', left: 60, top: 590, background: '#e53529', color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 48, padding: '12px 28px', borderRadius: 12}}>India walked away once</div>
    <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 30, top: 24, width: 100}} />
  </AbsoluteFill>
);
