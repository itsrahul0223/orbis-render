import React from 'react';
import {AbsoluteFill, Sequence, Audio, OffthreadVideo, Loop, staticFile, useCurrentFrame, Easing} from 'remotion';
import {K, SANS, SERIF, FPS, ez, FontLoader2} from '../statins/kit';

const T = 57.81;
export const SBDUR = Math.round(T * FPS);
type Sc = {a: number; b: number; clip: string; h: string[]; viz: string};
const SC: Sc[] = [
  {a: 0, b: 8.28, clip: '7299358', h: ['Thand = buzurgon', 'ko 2x khatra?'], viz: 'thermo'},
  {a: 8.28, b: 24.29, clip: '7659130', h: ['Nasein sikudti hain', 'dil par zor badhta hai'], viz: 'vessel'},
  {a: 24.29, b: 37.0, clip: '5453380', h: ['Khoon gaadha,', 'clot ka chance'], viz: 'bars'},
  {a: 37.0, b: 45.41, clip: '7299360', h: ['Kya karein?', 'Garam raho, andar chalo'], viz: 'tips'},
  {a: 45.41, b: 50.21, clip: '5238594', h: ['Seene mein dard?', 'Turant hospital'], viz: 'sos'},
  {a: 50.21, b: T, clip: '7299358', h: ['Apne parents ko', 'ye video bhejein'], viz: 'share'},
];
const Box: React.FC<{children: React.ReactNode; h?: number}> = ({children, h = 520}) => {
  const f = useCurrentFrame() / FPS; const pe = ez(0.2, 0.75, f, Easing.out(Easing.back(1.5)));
  return <div style={{position: 'absolute', left: 60, right: 60, top: 1050, height: h, borderRadius: 44, background: 'rgba(8,18,36,.84)', border: '1.5px solid rgba(255,255,255,.2)', opacity: pe, transform: `translateY(${(1 - pe) * 80}px)`, overflow: 'hidden'}}><div style={{position: 'absolute', inset: 0, transform: 'scale(0.9)', transformOrigin: 'center'}}>{children}</div></div>;
};
const Txt: React.FC<{x?: number; y: number; c?: string; s?: number; o?: number; children: React.ReactNode}> = ({y, c = '#fff', s = 48, o = 1, children}) => <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: s, color: c, opacity: o}}>{children}</div>;

const Thermo: React.FC<{f: number}> = ({f}) => { const k = ez(0.5, 4.5, f, Easing.inOut(Easing.cubic)); const lvl = 1 - 0.75 * k; const deg = Math.round(28 - 22 * k); const col = lvl > 0.5 ? K.amber : K.sky; return <Box>
  <svg width={960} height={520}><rect x={340} y={30} width={70} height={270} rx={35} fill="rgba(255,255,255,.2)" /><rect x={347} y={30 + 270 * (1 - lvl)} width={56} height={270 * lvl} rx={28} fill={col} /><circle cx={375} cy={335} r={52} fill={col} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={425} y={60 + i * 65} width={i % 2 ? 24 : 40} height={5} rx={2} fill="rgba(255,255,255,.4)" />)}
    <text x={500} y={330} fill={col} fontSize={150} fontFamily="SG" fontWeight={800}>{deg}°</text></svg>
  <Txt y={425} c={K.sky} s={42} o={ez(4, 5, f)}>Achanak thand = zyada khatra</Txt></Box>; };
const Vessel: React.FC<{f: number}> = ({f}) => { const w = 170 - 105 * ez(2, 6, f, Easing.inOut(Easing.cubic)); const bp = ez(4, 12, f);
  return <Box><svg width={960} height={520}>
    <path d={`M40 ${260 - w} Q480 ${260 - w * 0.25} 920 ${260 - w} L920 ${260 + w} Q480 ${260 + w * 0.25} 40 ${260 + w} Z`} fill="rgba(251,113,133,.35)" stroke={K.coral} strokeWidth={6} />
    {Array.from({length: 8}, (_, i) => <circle key={i} cx={(((f * 160 * (1 + bp)) + i * 120) % 880) + 40} cy={260 + Math.sin(i * 2) * w * 0.4} r={20} fill={K.coral} stroke="#fff" strokeWidth={3} />)}</svg>
  <Txt y={28} c={K.amber} s={44} o={ez(2, 3, f)}>Nasein tang: BP {Math.round(120 + 30 * ez(4, 12, f))}</Txt><Txt y={440} c="#fff" s={44} o={ez(6, 7, f)}>Dil ko zyada zor lagana padta hai</Txt></Box>; };
const Bars: React.FC<{f: number}> = ({f}) => { const a = ez(5, 7, f, Easing.out(Easing.back(1.4))); const b = ez(6.5, 8.5, f, Easing.out(Easing.back(1.4)));
  return <Box><svg width={960} height={520}>
    <rect x={220} y={400 - 150 * a} width={190} height={150 * a} rx={18} fill={K.teal} /><rect x={550} y={400 - 300 * b} width={190} height={300 * b} rx={18} fill={K.coral} />
    <text x={315} y={450} textAnchor="middle" fill="#fff" fontSize={42} fontFamily="SG" fontWeight={700}>Normal</text><text x={645} y={450} textAnchor="middle" fill="#fff" fontSize={42} fontFamily="SG" fontWeight={700}>4+ din thand</text></svg>
  <Txt y={24} c={K.amber} s={44} o={ez(7, 8, f)}>60+ saal: heart attack aur stroke 2x</Txt></Box>; };
const Tips: React.FC<{f: number}> = ({f}) => <Box>{['Garam kapde pehnein', 'Thandi hawa mein exercise nahi', 'Angina hai? Andar halka chalein'].map((t, i) => { const q = ez(0.5 + i * 1.8, 1 + i * 1.8, f, Easing.out(Easing.back(1.6))); return <div key={i} style={{position: 'absolute', left: 50, right: 50, top: 50 + i * 150, padding: '26px 34px', borderRadius: 30, background: 'rgba(255,255,255,.1)', opacity: q, transform: `translateX(${(1 - q) * 120}px)`, fontFamily: SANS, fontWeight: 700, fontSize: 46, color: '#fff'}}><span style={{color: K.teal}}>✓ </span>{t}</div>; })}</Box>;
const Sos: React.FC<{f: number}> = ({f}) => <Box h={440}>{['Seene mein dard', 'Saans phoolna', 'Pasina'].map((t, i) => { const q = ez(0.3 + i * 0.9, 0.7 + i * 0.9, f); return <Txt key={i} y={30 + i * 90} c={K.coral} s={56} o={q}>{t}</Txt>; })}
  <div style={{position: 'absolute', left: 80, right: 80, top: 310, padding: '22px', borderRadius: 30, background: K.coral, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 56, color: '#0a1424', transform: `scale(${1 + 0.04 * Math.sin(f * 8)})`, opacity: ez(2.2, 2.7, f)}}>TURANT HOSPITAL</div></Box>;
const Share: React.FC<{f: number}> = ({f}) => <Box h={380}><Txt y={50} c={K.amber} s={60} o={ez(0.3, 0.8, f)}>Share karein</Txt>
  <div style={{position: 'absolute', left: 120, right: 120, top: 250, padding: '18px', borderRadius: 40, background: K.teal, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 46, color: '#0a1424', opacity: ez(1.3, 1.8, f)}}>SUBSCRIBE · SAVE · SHARE</div></Box>;


const Cta: React.FC<{f: number; kind: 'sub' | 'share'}> = ({f, kind}) => { const q = ez(0, 0.5, f, Easing.out(Easing.back(2))) * (1 - ez(2.6, 3.0, f)); const press = ez(1.2, 1.4, f) * (1 - ez(1.6, 1.8, f));
  return <div style={{position: 'absolute', left: '50%', marginLeft: -190, top: 880, opacity: q, transform: `translateY(${(1 - q) * 120}px) scale(${1 - 0.06 * press})`, display: 'flex', alignItems: 'center', gap: 16, padding: '18px 28px', borderRadius: 60, background: kind === 'sub' ? '#e11d2e' : K.teal, fontFamily: SANS, fontWeight: 800, fontSize: 44, color: kind === 'sub' ? '#fff' : '#0a1424', boxShadow: '0 10px 40px rgba(0,0,0,.5)'}}>{kind === 'sub' ? '▶ SUBSCRIBE' : '↗ SHARE'}{press > 0.5 && <span style={{fontSize: 40}}>✓</span>}</div>; };
const Scene: React.FC<{s: Sc; i: number}> = ({s, i}) => {
  const f = useCurrentFrame() / FPS;
  const w1 = ez(0.05, 0.5, f, Easing.out(Easing.back(2))); const w2 = ez(0.35, 0.8, f, Easing.out(Easing.back(2)));
  return <AbsoluteFill style={{background: K.ink}}>
    <Loop durationInFrames={360}><OffthreadVideo src={staticFile(`shortb/vid/${s.clip}.mp4`)} muted style={{width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${1.05 + f * 0.01 + 0.08 * (1 - ez(0, 0.35, f))})`, filter: 'brightness(1.1)'}} /></Loop>
    <AbsoluteFill style={{background: '#fff', opacity: 0.22 * (1 - ez(0, 0.2, f))}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,13,27,.92) 0%, rgba(5,13,27,.55) 22%, rgba(5,13,27,.1) 36%, rgba(5,13,27,.1) 45%, rgba(5,13,27,.85) 100%)'}} />
    <div style={{position: 'absolute', left: 60, right: 60, top: 230, textAlign: 'center', fontFamily: SANS, fontWeight: 800, color: '#fff', fontSize: 78, lineHeight: 1.05, textShadow: '0 4px 28px rgba(0,0,0,.8)'}}>
      <div style={{opacity: w1, transform: `translateY(${(1 - w1) * 50}px)`}}>{s.h[0]}</div><div style={{color: K.amber, fontSize: 62, textShadow: '0 3px 20px rgba(0,0,0,1), 0 0 40px rgba(0,0,0,.9)', opacity: w2, transform: `translateY(${(1 - w2) * 50}px)`}}>{s.h[1]}</div></div>
    {s.viz === 'thermo' && <Thermo f={f} />}{s.viz === 'vessel' && <Vessel f={f} />}{s.viz === 'bars' && <Bars f={f} />}{s.viz === 'tips' && <Tips f={f} />}{s.viz === 'sos' && <Sos f={f} />}{s.viz === 'share' && <Share f={f} />}
  {i === 1 && f > 11 && f < 14.2 && <Cta f={f - 11} kind="sub" />}{i === 2 && f > 8 && f < 11.2 && <Cta f={f - 8} kind="share" />}
  </AbsoluteFill>;
};
export const ShortB: React.FC<{audio?: boolean}> = ({audio = true}) => {
  const f = useCurrentFrame() / FPS;
  return <AbsoluteFill style={{background: K.ink}}>
    <FontLoader2 />
    {SC.map((s, i) => <Sequence key={i} from={Math.round(s.a * FPS)} durationInFrames={Math.round((s.b - s.a) * FPS)}><Scene s={s} i={i} /></Sequence>)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 38, letterSpacing: 10, color: K.teal}}>LUMINA <span style={{color: K.dim, fontWeight: 500}}>MEDICAL</span></div>
    <div style={{position: 'absolute', left: 60, right: 60, top: 1690, height: 8, borderRadius: 4, background: 'rgba(255,255,255,.2)'}}><div style={{width: `${(f / T) * 100}%`, height: 8, borderRadius: 4, background: K.teal}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1625, textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 40, color: '#fff', textShadow: '0 2px 12px rgba(0,0,0,.9)'}}>Educational only · Doctor se salah lein</div>
    {audio && <Audio src={staticFile('shortb/voice.mp3')} />}
  </AbsoluteFill>;
};
