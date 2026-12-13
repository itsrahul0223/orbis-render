import React from 'react';
import {AbsoluteFill, Sequence, Audio, OffthreadVideo, Loop, staticFile, useCurrentFrame, Easing} from 'remotion';
import {K, SANS, SERIF, FPS, ez, FontLoader2} from '../statins/kit';

export const SDUR2 = Math.round(57.66 * FPS);
const SC = [
  {a: 0, b: 9.71, clip: '5453380', h: ['TSH 6 aaya?', 'Goli zindagi bhar?'], viz: 'hook'},
  {a: 9.71, b: 24.75, clip: '6036538', h: ['Thyroid =', 'body ka accelerator'], viz: 'gauge'},
  {a: 24.75, b: 36.77, clip: '6290542', h: ['TSH ek message hai', 'dimaag ka signal'], viz: 'tsh'},
  {a: 36.77, b: 57.66, clip: '6998077', h: ['Thoda TSH', 'bimari nahi'], viz: 'dots'},
];
const Panel: React.FC<{children: React.ReactNode}> = ({children}) => { const fr = useCurrentFrame() / FPS; const pe = ez(0.15, 0.7, fr, Easing.out(Easing.back(1.6))); return <div style={{opacity: pe, transform: `translateY(${(1 - pe) * 70 + Math.sin(fr * 2) * 4}px) scale(${0.94 + 0.06 * pe})`, position: 'absolute', left: 70, right: 70, top: 1130, height: 470, borderRadius: 44, background: 'rgba(8,18,36,.82)', border: '1.5px solid rgba(255,255,255,.18)', boxShadow: '0 0 90px rgba(45,212,191,.18)', overflow: 'hidden'}}>{children}</div>; };
const Lbl: React.FC<{x: number; y: number; c?: string; size?: number; children: React.ReactNode; o?: number}> = ({x, y, c = '#fff', size = 40, children, o = 1}) => <div style={{position: 'absolute', left: x, top: y, width: 800, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: size, color: c, opacity: o}}>{children}</div>;

const Gauge: React.FC<{f: number}> = ({f}) => {
  const ang = -80 + 160 * ez(0.5, 2.6, f, Easing.out(Easing.back(2.2))) - (f > 5.2 ? 140 * ez(5.2, 6.8, f, Easing.inOut(Easing.cubic)) : 0) + (f > 8 ? 120 * ez(8, 9.4, f, Easing.inOut(Easing.cubic)) : 0);
  const lab = f < 5.2 ? ['Zyada chale', K.amber] : f < 8 ? ['Kam chale', K.teal] : ['Thakaan · wajan · thand', K.teal];
  return <Panel>
    <svg width={940} height={470}><g transform="translate(100 -10) scale(0.85)"><path d="M120 400 A350 350 0 0 1 820 400" stroke="rgba(255,255,255,.2)" strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d="M120 400 A350 350 0 0 1 470 50" stroke={K.teal} strokeWidth={34} fill="none" strokeLinecap="round" opacity={0.9} />
      <path d="M470 50 A350 350 0 0 1 820 400" stroke={K.amber} strokeWidth={34} fill="none" strokeLinecap="round" opacity={0.9} />
      <g transform={`translate(470 400) rotate(${ang})`}><rect x={-8} y={-310} width={16} height={310} rx={8} fill="#fff" /></g><circle cx={470} cy={400} r={28} fill="#fff" /></g></svg>
    <Lbl x={70} y={395} c={lab[1] as string} size={54}>{lab[0]}</Lbl></Panel>;
};
const Tsh: React.FC<{f: number}> = ({f}) => {
  const t = ez(1, 3, f); const h = 80 + 230 * ez(7.5, 10.5, f);
  return <Panel><svg width={940} height={470}>
    <rect x={150} y={380 - 80 * t} width={170} height={80 * t} rx={18} fill={K.teal} /><text x={235} y={455} textAnchor="middle" fill="#fff" fontSize={40} fontFamily="SG">Thyroid</text>
    <rect x={620} y={380 - h * ez(2, 3.5, f)} width={170} height={h * ez(2, 3.5, f)} rx={18} fill={K.amber} /><text x={705} y={455} textAnchor="middle" fill="#fff" fontSize={40} fontFamily="SG">TSH</text>
    <path d="M330 300 L600 300" stroke="#fff" strokeWidth={6} strokeDasharray="14 12" opacity={ez(5, 6, f)} /><text x={465} y={270} textAnchor="middle" fill="#fff" fontSize={38} fontFamily="SG" opacity={ez(5, 6, f)}>message</text></svg>
    <Lbl x={70} y={40} c={K.amber} size={40} o={ez(8, 9, f)}>Thyroid sust, TSH upar</Lbl></Panel>;
};
const Dots: React.FC<{f: number}> = ({f}) => <Panel>
  <svg width={940} height={470}>{Array.from({length: 10}, (_, i) => { const p = ez(0.4 + i * 0.12, 0.9 + i * 0.12, f, Easing.out(Easing.back(2))); const hi = i === 0; const on = hi && f > 5; return <g key={i} transform={`translate(${130 + (i % 5) * 170} ${90 + Math.floor(i / 5) * 170}) scale(${p})`}>{on && <circle r={55 + 14 + 10 * Math.sin(f * 6)} fill={K.amber} opacity={0.3} />}<circle r={55} fill={on ? K.amber : 'rgba(255,255,255,.25)'} /><circle cy={-18} r={16} fill="#050d1b" opacity={.55} /><rect x={-22} y={4} width={44} height={36} rx={18} fill="#050d1b" opacity={.55} /></g>; })}</svg>
  <Lbl x={70} y={340} c="#fff" size={44} o={ez(3, 4, f)}>10 mein 1 ka TSH halka upar</Lbl>
  <Lbl x={70} y={400} c={K.sky} size={38} o={ez(10, 11, f)}>Kuch hafton baad dobara test</Lbl></Panel>;

const Scene: React.FC<{s: typeof SC[0]; i: number}> = ({s, i}) => {
  const f = useCurrentFrame() / FPS;
  const p = ez(0.05, 0.6, f, Easing.out(Easing.exp));
  const zoom = 1.05 + f * 0.012;
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 20%, #102a52 0%, #0a1a33 40%, #050d1b 85%)'}}>
    <div style={{position: 'absolute', left: 70, right: 70, top: 140, height: 640, borderRadius: 44, overflow: 'hidden', border: '1.5px solid rgba(255,255,255,.2)'}}>
      <Loop durationInFrames={360}><OffthreadVideo src={staticFile(`thyroid/vid/${s.clip}.mp4`)} muted startFrom={(i * 40) % 100} style={{filter: 'brightness(1.25) saturate(1.1)', width: 1000 * 1.78, height: 640 * 1.1, objectFit: 'cover', marginLeft: -(1000 * 1.78 - 940) / 2, transform: `scale(${zoom})`}} /></Loop>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,13,27,0), rgba(5,13,27,.15))'}} /></div>
    <div style={{position: 'absolute', left: 70, right: 70, top: 810, textAlign: 'center', fontFamily: SANS, fontWeight: 800, color: '#fff', fontSize: 80, lineHeight: 1.05, textShadow: '0 4px 24px rgba(0,0,0,.7)'}}>{s.h[0].split(' ').map((w, k) => <span key={k} style={{display: 'inline-block', marginRight: 18, opacity: ez(0.05 + k * 0.12, 0.45 + k * 0.12, f), transform: `translateY(${(1 - ez(0.05 + k * 0.12, 0.45 + k * 0.12, f, Easing.out(Easing.back(2)))) * 50}px)`}}>{w}</span>)}<br /><span style={{color: K.amber, fontSize: 66, opacity: ez(0.5, 0.9, f), display: 'inline-block', transform: `translateY(${(1 - ez(0.5, 0.9, f)) * 30}px)`}}>{s.h[1]}</span></div>
    {s.viz === 'gauge' && <Gauge f={f} />}{s.viz === 'tsh' && <Tsh f={f} />}{s.viz === 'dots' && <Dots f={f} />}
    {s.viz === 'hook' && <Panel><Lbl x={70} y={50} c={K.amber} size={150}>TSH {(6 * ez(0.3, 1.4, f)).toFixed(1)}</Lbl><Lbl x={70} y={250} c="#fff" size={60}>Thoda zyada hai</Lbl><Lbl x={70} y={340} c={K.sky} size={50} o={ez(3, 4, f)}>Kya dawai zaroori hai?</Lbl></Panel>}
  </AbsoluteFill>;
};
export const ShortA2: React.FC<{audio?: boolean}> = ({audio = true}) => {
  const f = useCurrentFrame() / FPS;
  return <AbsoluteFill style={{background: K.ink}}>
    <FontLoader2 />
    {SC.map((s, i) => <Sequence key={i} from={Math.round(s.a * FPS)} durationInFrames={Math.round((s.b - s.a) * FPS)}><Scene s={s} i={i} /></Sequence>)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 40, letterSpacing: 10, color: K.teal}}>LUMINA <span style={{color: K.dim, fontWeight: 500}}>MEDICAL</span></div>
    <div style={{position: 'absolute', left: 70, right: 70, top: 1730, height: 8, borderRadius: 4, background: 'rgba(255,255,255,.18)'}}><div style={{width: `${(f / 57.66) * 100}%`, height: 8, borderRadius: 4, background: K.teal}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1760, textAlign: 'center', fontFamily: SANS, fontSize: 36, color: '#eaf6ff'}}>Educational content only, not medical advice</div>
    {f > 54.2 && <div style={{position: 'absolute', left: 90, right: 90, top: 1625, textAlign: 'center', padding: '14px 20px', borderRadius: 36, background: K.amber, fontFamily: SANS, fontWeight: 800, fontSize: 52, color: '#0a1424'}}>Poora video: Lumina Medical</div>}
    {audio && <Audio src={staticFile('thyroid/voice.mp3')} endAt={Math.round(57.66 * FPS)} />}
  </AbsoluteFill>;
};
