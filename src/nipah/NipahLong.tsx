import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, spring, interpolate, useCurrentFrame, Easing} from 'remotion';
import {FontLoader, GOLD, GOLD2, INK, TEAL, RED} from '../lumina/kit';
import {FontLoader2} from '../hba1c/kit';
const IS = 'IS', SG = 'SG';
export const NP_FPS = 30;
export const NP_DUR = 224.84;
export const NP_FRAMES = Math.round(NP_DUR * NP_FPS);
const AMB = '#ffb347';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sp = (f: number, d = 0, cfg = {damping: 14, stiffness: 120, mass: 0.8}) => spring({frame: f - d, fps: NP_FPS, config: cfg});

type Ov = 'none' | 'hook' | 'title' | 'big' | 'chips' | 'count' | 'dots' | 'chain' | 'dates' | 'check' | 'incub' | 'levels' | 'step' | 'end' | 'end2' | 'note';
type Shot = {a: number; b: number; src: string; ss: number; ov: Ov; t?: string; t2?: string; n?: number; qr?: boolean; sub?: boolean; bg?: string; vir?: boolean};
// src: N1..N6 Flow clip (8 s), X animated backdrop
export const SHOTS: Shot[] = [
  {a: 0, b: 5.6, src: 'N1', ss: 0, ov: 'hook', t: 'NIPAH', t2: '5 of 7 died'},
  {a: 5.6, b: 11.6, src: 'N1', ss: 2, ov: 'chips', t: 'No cure', t2: 'No vaccine'},
  {a: 11.6, b: 19.5, src: 'N6', ss: 0, ov: 'big', t: 'One habit can protect you'},
  {a: 19.5, bg: 'N1', b: 26.0, src: 'X', ss: 0, ov: 'dates', t: '2 Dec 2026', t2: 'First case confirmed'},
  {a: 26.0, bg: 'N4', b: 34.9, src: 'X', ss: 0, ov: 'dots', t: '7 confirmed', t2: '5 deaths (WHO, 16 Dec)'},
  {a: 34.9, bg: 'N9', b: 42.8, src: 'X', ss: 0, ov: 'chips', t: 'Adults aged 25 to 52', t2: 'First Nipah outbreak in Telangana'},
  {a: 42.8, b: 47.6, src: 'N2', ss: 0, ov: 'big', t: 'Where did it come from?'},
  {a: 47.6, b: 53.2, src: 'N2', ss: 2.5, ov: 'title', t: 'The answer may be', t2: 'in a clay pot'},
  {a: 53.2, b: 61.0, src: 'N2', ss: 0, ov: 'chain'},
  {a: 61.0, b: 68.7, src: 'N3', ss: 0, ov: 'chips', t: 'Date palm sap', t2: 'also sold as toddy'},
  {a: 68.7, b: 74.0, src: 'N3', ss: 3, ov: 'big', t: 'Raw sap, drunk at sunrise'},
  {a: 74.0, bg: 'N3', b: 80.2, src: 'X', ss: 0, ov: 'note', t: 'Source still under investigation', t2: 'WHO: possible, not proven', qr: true},
  {a: 80.2, b: 85.2, src: 'N4', ss: 0, ov: 'title', t: 'Symptoms', t2: 'of Nipah'},
  {a: 85.2, b: 90.2, src: 'N4', ss: 3, ov: 'check'},
  {a: 90.2, b: 94.2, src: 'N4', ss: 3.9, ov: 'chips', t: 'Cough', t2: 'Breathlessness'},
  {a: 94.2, vir: true, bg: 'N4', b: 98.6, src: 'X', ss: 0, ov: 'incub'},
  {a: 98.6, b: 102.6, src: 'N5', ss: 0, ov: 'big', t: 'Mostly brain symptoms this time', sub: true},
  {a: 102.6, b: 106.2, src: 'N5', ss: 3.5, ov: 'title', t: 'Like Corona?', t2: 'Look at the data'},
  {a: 106.2, b: 111.0, src: 'N5', ss: 0.5, ov: 'big', t: 'The data is reassuring'},
  {a: 111.0, b: 114.9, src: 'N4', ss: 2, ov: 'chips', t: 'Human to human: yes', t2: 'but needs close contact'},
  {a: 114.9, b: 119.0, src: 'N4', ss: 4, ov: 'big', t: 'Family caregivers'},
  {a: 119.0, b: 123.5, src: 'N5', ss: 4, ov: 'big', t: 'Hospital staff'},
  {a: 123.5, vir: true, bg: 'N9', b: 129.0, src: 'X', ss: 0, ov: 'count', t: 'No', t2: 'sustained community spread so far', qr: true},
  {a: 129.0, b: 133.0, src: 'N9', ss: 0.5, ov: 'count', t: '~570', t2: 'contacts under watch'},
  {a: 133.0, bg: 'N5', b: 140.4, src: 'X', ss: 0, ov: 'levels'},
  {a: 140.4, vir: true, bg: 'N5', b: 148.2, src: 'X', ss: 0, ov: 'count', t: '40-75%', t2: 'of Nipah cases are fatal (WHO)'},
  {a: 148.2, b: 155.8, src: 'N5', ss: 0.2, ov: 'chips', t: 'No specific drug', t2: 'Oxygen, drip, organ support'},
  {a: 155.8, b: 160.6, src: 'N5', ss: 3.2, ov: 'big', t: 'Early hospital care is the best weapon'},
  {a: 160.6, b: 164.5, src: 'N6', ss: 3.5, ov: 'title', t: '5 simple', t2: 'steps'},
  {a: 164.5, b: 169.6, src: 'N3', ss: 1, ov: 'step', n: 1, t: 'No raw palm sap', t2: 'or toddy'},
  {a: 169.6, b: 173.4, src: 'N6', ss: 0.5, ov: 'step', n: 1, t: 'If you must,', t2: 'boil it first'},
  {a: 173.4, b: 181.0, src: 'N7', ss: 0.2, ov: 'step', n: 2, t: 'Bat-bitten fruit?', t2: 'Throw it away'},
  {a: 181.0, b: 185.4, src: 'N6', ss: 3.6, ov: 'step', n: 3, t: 'Wash and peel', t2: 'all fruit'},
  {a: 185.4, b: 192.1, src: 'N8', ss: 0.6, ov: 'step', n: 4, t: 'Mask near the sick', t2: 'Wash hands with soap', sub: true},
  {a: 192.1, b: 198.8, src: 'N4', ss: 0.8, ov: 'step', n: 5, t: 'Fever + confusion', t2: 'or breathlessness? Go to hospital'},
  {a: 198.8, b: 202.7, src: 'N4', ss: 4.2, ov: 'big', t: 'Tell the doctor what you ate and drank'},
  {a: 202.7, b: 208.2, src: 'N10', ss: 0.5, ov: 'title', t: "Don't panic.", t2: 'Be careful.'},
  {a: 208.2, b: 213.3, src: 'N1', ss: 0.5, ov: 'note', t: 'Educational information only', t2: 'Not a substitute for a doctor'},
  {a: 213.3, b: 218.9, src: 'N6', ss: 2, ov: 'end'},
  {a: 218.9, b: 224.84, src: 'N1', ss: 1, ov: 'end2'},
];

const Glass: React.FC<{style?: React.CSSProperties; children: React.ReactNode}> = ({style, children}) => (
  <div style={{background: 'linear-gradient(160deg, rgba(34,36,44,.84), rgba(14,15,20,.9))', border: '1.5px solid rgba(255,255,255,.16)', borderRadius: 28, boxShadow: '0 18px 50px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.12)', ...style}}>{children}</div>
);
const txt: React.CSSProperties = {fontFamily: IS, fontWeight: 400, color: INK, textShadow: '0 4px 0 rgba(0,0,0,.5), 0 8px 40px rgba(0,0,0,.85)'};

const Title: React.FC<{f: number; t?: string; t2?: string; size?: number; red?: boolean}> = ({f, t, t2, size = 120, red}) => (
  <div style={{position: 'absolute', left: 90, top: 230, width: 900, lineHeight: 1.02}}>
    {[t, t2].filter(Boolean).map((s, i) => {
      const a = sp(f, 3 + i * 6);
      return <div key={i} style={{...txt, fontSize: i ? size * 0.7 : size, color: i ? (red ? '#ff6b6b' : GOLD2) : INK, opacity: a, transform: `translateY(${(1 - a) * 50}px) rotate(${(1 - a) * -2}deg)`}}>{s}</div>;
    })}
  </div>
);
const Big: React.FC<{f: number; t: string}> = ({f, t}) => {
  const a = sp(f, 2);
  return <div style={{position: 'absolute', left: 90, top: 140, width: 1000, ...txt, fontSize: 90, lineHeight: 1.05, color: GOLD2, opacity: a, transform: `translateX(${(1 - a) * -80}px)`}}>{t}</div>;
};
const Chips: React.FC<{f: number; t?: string; t2?: string; red?: boolean}> = ({f, t, t2, red}) => (
  <div style={{position: 'absolute', left: 90, top: 250, display: 'flex', flexDirection: 'column', gap: 22}}>
    {[t, t2].filter(Boolean).map((s, i) => {
      const a = sp(f, 4 + i * 10);
      return <Glass key={i} style={{padding: '22px 40px', borderRadius: 60, opacity: a, transform: `translateX(${(1 - a) * -120}px)`, fontFamily: IS, fontSize: 66, color: INK, width: 'fit-content'}}><span style={{color: red || i === 0 ? '#ff6b6b' : AMB}}>● </span>{s}</Glass>;
    })}
  </div>
);
const Count: React.FC<{f: number; t?: string; t2?: string}> = ({f, t, t2}) => {
  const a = sp(f, 2);
  return (
    <div style={{position: 'absolute', left: 90, top: 230, opacity: a, transform: `scale(${0.9 + 0.1 * a})`, transformOrigin: 'left top', width: 1500}}>
      <div style={{fontFamily: IS, fontSize: 260, lineHeight: 0.95, background: `linear-gradient(180deg, ${GOLD2}, ${GOLD})`, WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 16px 36px rgba(0,0,0,.6))'}}>{t}</div>
      <div style={{...txt, fontSize: 62}}>{t2}</div>
    </div>
  );
};
const Dots: React.FC<{f: number; t?: string; t2?: string}> = ({f, t, t2}) => (
  <div style={{position: 'absolute', left: 90, top: 200}}>
    <div style={{display: 'flex', gap: 22}}>
      {Array.from({length: 7}).map((_, i) => {
        const a = sp(f, i * 5); const dead = i < 5 && f > 60 + i * 8;
        return <div key={i} style={{width: 120, height: 120, borderRadius: '50%', transform: `scale(${a})`, background: dead ? `radial-gradient(circle at 35% 30%, #ff8a8a, ${RED})` : `radial-gradient(circle at 35% 30%, #ffe9b0, ${AMB})`, boxShadow: dead ? '0 0 40px rgba(238,59,82,.7)' : '0 10px 30px rgba(0,0,0,.5)'}} />;
      })}
    </div>
    <div style={{...txt, fontSize: 130, marginTop: 28}}>{t}</div>
    <div style={{...txt, fontSize: 62, color: '#ff6b6b'}}>{t2}</div>
  </div>
);
const Dates: React.FC<{f: number; t?: string; t2?: string}> = ({f, t, t2}) => (
  <div style={{position: 'absolute', left: 90, top: 190}}>
    <div style={{...txt, fontSize: 180, color: GOLD2, opacity: sp(f, 2)}}>{t}</div>
    <div style={{...txt, fontSize: 70, opacity: sp(f, 10)}}>{t2}</div>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 20, marginTop: 40}}>
      {['Jagtial', 'Karimnagar'].map((s, i) => { const a = sp(f, 24 + i * 12, {damping: 11, stiffness: 150, mass: 0.7}); return <Glass key={s} style={{padding: '20px 40px', borderRadius: 60, fontFamily: SG, fontWeight: 700, fontSize: 52, color: INK, transform: `scale(${a})`, opacity: a}}><span style={{color: '#ff6b6b'}}>📍 </span>{s}, Telangana</Glass>; })}
    </div>
  </div>
);
const Chain: React.FC<{f: number}> = ({f}) => {
  const items = [['🦇', 'Fruit bat'], ['🏺', 'Palm sap'], ['🧍', 'Person']];
  return (
    <div style={{position: 'absolute', left: 90, top: 190, display: 'flex', alignItems: 'center', gap: 28}}>
      {items.map(([ic, l], i) => {
        const a = sp(f, 8 + i * 40, {damping: 12, stiffness: 140, mass: 0.7});
        return <React.Fragment key={l}>
          <Glass style={{padding: '30px 44px', textAlign: 'center', opacity: a, transform: `scale(${0.8 + 0.2 * a})`}}><div style={{fontSize: 110}}>{ic}</div><div style={{fontFamily: SG, fontWeight: 700, fontSize: 40, color: INK}}>{l}</div></Glass>
          {i < 2 && <div style={{fontFamily: SG, fontSize: 90, color: AMB, opacity: sp(f, 30 + i * 40)}}>→</div>}
        </React.Fragment>;
      })}
    </div>
  );
};
const Check: React.FC<{f: number}> = ({f}) => (
  <Glass style={{position: 'absolute', left: 90, top: 190, padding: '30px 50px', width: 800}}>
    <div style={{fontFamily: SG, fontWeight: 700, fontSize: 28, letterSpacing: 6, color: GOLD2, marginBottom: 6}}>EARLY SIGNS</div>
    {['High fever', 'Headache', 'Confusion'].map((s, i) => { const a = sp(f, 6 + i * 22); return <div key={s} style={{display: 'flex', alignItems: 'center', gap: 22, margin: '18px 0', opacity: a, transform: `translateX(${(1 - a) * -60}px)`}}><div style={{width: 54, height: 54, borderRadius: 14, border: `4px solid ${GOLD2}`, display: 'grid', placeItems: 'center', fontSize: 38, color: '#ff6b6b'}}>✓</div><div style={{fontFamily: SG, fontWeight: 600, fontSize: 56, color: INK}}>{s}</div></div>; })}
  </Glass>
);
const Incub: React.FC<{f: number}> = ({f}) => {
  const x = interpolate(f, [10, 90], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  return (
    <div style={{position: 'absolute', left: 90, top: 210, width: 1300}}>
      <div style={{fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: GOLD2}}>SYMPTOMS START AFTER</div>
      <div style={{fontFamily: IS, fontSize: 220, lineHeight: 1, background: `linear-gradient(180deg, ${GOLD2}, ${GOLD})`, WebkitBackgroundClip: 'text', color: 'transparent'}}>3 to 14 days</div>
      <div style={{position: 'relative', height: 14, borderRadius: 7, background: 'rgba(255,255,255,.18)', marginTop: 20, width: 1100}}><div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${x * 100}%`, borderRadius: 7, background: `linear-gradient(90deg, ${TEAL}, ${AMB})`}} /><div style={{position: 'absolute', top: -18, left: `${x * 100}%`, width: 50, height: 50, borderRadius: '50%', background: AMB, boxShadow: `0 0 30px ${AMB}`, marginLeft: -25}} /></div>
      <div style={{display: 'flex', justifyContent: 'space-between', width: 1100, fontFamily: SG, fontWeight: 600, fontSize: 34, color: INK, marginTop: 30}}><span>Day 0 · infection</span><span>Day 14</span></div>
    </div>
  );
};
const Levels: React.FC<{f: number}> = ({f}) => (
  <div style={{position: 'absolute', left: 90, top: 170}}>
    <div style={{fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: GOLD2}}>WHO RISK ASSESSMENT</div>
    <div style={{display: 'flex', gap: 30, marginTop: 30}}>
      {['National', 'Regional', 'Global'].map((s, i) => { const a = sp(f, 8 + i * 22, {damping: 11, stiffness: 150, mass: 0.7}); return <Glass key={s} style={{padding: '34px 50px', textAlign: 'center', transform: `scale(${a})`, opacity: a}}><div style={{fontFamily: SG, fontWeight: 600, fontSize: 40, color: INK}}>{s}</div><div style={{fontFamily: IS, fontSize: 130, color: '#7be3a0'}}>LOW</div></Glass>; })}
    </div>
  </div>
);
const Step: React.FC<{f: number; n?: number; t?: string; t2?: string}> = ({f, n, t, t2}) => {
  const a = sp(f, 0, {damping: 11, stiffness: 150, mass: 0.7});
  return (
    <div style={{position: 'absolute', left: 90, top: 190}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 22, opacity: a, transform: `translateY(${(1 - a) * -40}px)`}}>
        <div style={{width: 120, height: 120, borderRadius: '50%', background: `linear-gradient(160deg, ${GOLD2}, ${GOLD})`, color: '#14151a', fontFamily: IS, fontSize: 84, display: 'grid', placeItems: 'center', boxShadow: '0 12px 40px rgba(0,0,0,.5)'}}>{n}</div>
        <div style={{fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: GOLD2}}>STEP {n} OF 5</div>
      </div>
      <div style={{...txt, fontSize: 96, marginTop: 20, width: 1000, opacity: sp(f, 8)}}>{t}</div>
      <div style={{...txt, fontSize: 70, color: GOLD2, width: 1100, opacity: sp(f, 14)}}>{t2}</div>
    </div>
  );
};
const Note: React.FC<{f: number; t?: string; t2?: string}> = ({f, t, t2}) => (
  <Glass style={{position: 'absolute', left: 90, top: 220, padding: '34px 54px', width: 1000, opacity: sp(f, 2)}}>
    <div style={{fontFamily: SG, fontWeight: 700, fontSize: 28, letterSpacing: 6, color: GOLD2}}>NOTE</div>
    <div style={{...txt, fontSize: 80, textShadow: 'none', lineHeight: 1.05}}>{t}</div>
    <div style={{fontFamily: SG, fontWeight: 600, fontSize: 44, color: AMB, marginTop: 12}}>{t2}</div>
  </Glass>
);
const Pill: React.FC<{label: string; icon: string; f: number; d: number; hot?: boolean}> = ({label, icon, f, d, hot}) => {
  const a = sp(f, d, {damping: 11, stiffness: 150, mass: 0.7});
  return <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, padding: '18px 34px', borderRadius: 60, fontFamily: SG, fontWeight: 700, fontSize: 46, color: hot ? '#fff' : '#17181d', background: hot ? 'linear-gradient(160deg, #ff4b5c, #c3202f)' : `linear-gradient(160deg, ${GOLD2}, ${GOLD})`, boxShadow: '0 14px 40px rgba(0,0,0,.5), inset 0 2px 0 rgba(255,255,255,.35)', transform: `scale(${a}) translateY(${(1 - a) * 40}px)`, opacity: a}}><span>{icon}</span>{label}</div>;
};
const QrAd: React.FC<{f: number}> = ({f}) => {
  const a = sp(f, 0, {damping: 13, stiffness: 110, mass: 0.9});
  return (
    <div style={{position: 'absolute', right: 50, top: 110, opacity: a, transform: `translateX(${(1 - a) * 260}px)`}}>
      <Glass style={{padding: 14, display: 'flex', alignItems: 'center', gap: 18, borderRadius: 26, zoom: 1.5}}>
        <Img src={staticFile('nipah/qr.png')} style={{width: 150, height: 150, borderRadius: 12}} />
        <div style={{fontFamily: SG, fontWeight: 700, fontSize: 30, color: INK, lineHeight: 1.2}}><span style={{color: '#7be3a0'}}>Follow Lumina Care</span><br />on WhatsApp<br />cheap-medicine tips</div>
      </Glass>
    </div>
  );
};
const End: React.FC<{f: number; two?: boolean}> = ({f, two}) => (
  <>
    <div style={{position: 'absolute', left: 90, top: 160, ...txt, fontSize: 80, width: 900, opacity: sp(f, 0)}}>{two ? 'Follow the Lumina Care WhatsApp channel' : 'Send this to your family'}</div>
    <div style={{position: 'absolute', left: 90, top: 520, display: 'flex', gap: 22, width: 1100}}>
      <Pill label="Subscribe" icon="🔔" f={f} d={14} hot /><Pill label="Save" icon="🔖" f={f} d={24} /><Pill label="Share" icon="↗" f={f} d={34} />
    </div>
    {two && <div style={{position: 'absolute', right: 70, top: 420, opacity: sp(f, 10)}}><Glass style={{padding: 22}}><Img src={staticFile('nipah/qr.png')} style={{width: 290, height: 290, borderRadius: 14}} /><div style={{fontFamily: SG, fontWeight: 700, fontSize: 34, color: INK, textAlign: 'center', marginTop: 10}}>Scan to follow</div></Glass></div>}
  </>
);

const Overlay: React.FC<{s: Shot; f: number}> = ({s, f}) => {
  switch (s.ov) {
    case 'hook': return <Title f={f} t={s.t} t2={s.t2} size={190} red />;
    case 'title': return <Title f={f} t={s.t} t2={s.t2} size={110} />;
    case 'big': return <Big f={f} t={s.t ?? ''} />;
    case 'chips': return <Chips f={f} t={s.t} t2={s.t2} />;
    case 'count': return <Count f={f} t={s.t} t2={s.t2} />;
    case 'dots': return <Dots f={f} t={s.t} t2={s.t2} />;
    case 'dates': return <Dates f={f} t={s.t} t2={s.t2} />;
    case 'chain': return <Chain f={f} />;
    case 'check': return <Check f={f} />;
    case 'incub': return <Incub f={f} />;
    case 'levels': return <Levels f={f} />;
    case 'step': return <Step f={f} n={s.n} t={s.t} t2={s.t2} />;
    case 'note': return <Note f={f} t={s.t} t2={s.t2} />;
    case 'end': return <End f={f} />;
    case 'end2': return <End f={f} two />;
    default: return null;
  }
};

const Virion: React.FC<{f: number}> = ({f}) => {
  const n = 46; const rot = f * 0.25; const pulse = 1 + 0.025 * Math.sin(f / 14);
  return (
    <svg width="640" height="640" viewBox="-380 -380 760 760" style={{position: 'absolute', right: 50, top: 300, filter: 'drop-shadow(0 0 60px rgba(255,120,90,.35))', transform: `scale(${pulse})`}}>
      <defs>
        <radialGradient id="vg" cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#ffd6a8" /><stop offset=".45" stopColor="#ff7a59" /><stop offset="1" stopColor="#7a1730" /></radialGradient>
        <radialGradient id="vh" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ff9a6a" stopOpacity=".35" /><stop offset="1" stopColor="#ff9a6a" stopOpacity="0" /></radialGradient>
      </defs>
      <circle r="370" fill="url(#vh)" />
      {Array.from({length: n}).map((_, i) => { const a = (i / n) * Math.PI * 2 + (rot * Math.PI) / 180; const r1 = 170, r2 = 250 + 14 * Math.sin(f / 10 + i); return <g key={i}><line x1={Math.cos(a) * r1} y1={Math.sin(a) * r1} x2={Math.cos(a) * r2} y2={Math.sin(a) * r2} stroke="#ffb347" strokeWidth="9" strokeLinecap="round" opacity=".9" /><circle cx={Math.cos(a) * (r2 + 8)} cy={Math.sin(a) * (r2 + 8)} r="16" fill="#ffd36e" /></g>; })}
      <circle r="190" fill="url(#vg)" stroke="rgba(255,255,255,.35)" strokeWidth="3" />
      {Array.from({length: 9}).map((_, i) => <circle key={'b' + i} cx={Math.cos(i * 2.4 + f / 60) * 90} cy={Math.sin(i * 1.7 + f / 70) * 90} r={14 + (i % 3) * 8} fill="rgba(122,23,48,.55)" />)}
    </svg>
  );
};
const Backdrop: React.FC<{f: number; vir?: boolean; transparent?: boolean}> = ({f, vir, transparent}) => {
  const r = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  return (
    <AbsoluteFill style={{background: transparent ? 'transparent' : 'radial-gradient(ellipse at 72% 45%, #123a42 0%, #08181e 60%, #05090c 100%)'}}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        {Array.from({length: 70}).map((_, i) => { const y = ((r(i + 3) * 1080 - f * (0.4 + r(i) * 0.9)) % 1080 + 1080) % 1080; return <circle key={i} cx={650 + r(i + 9) * 1250} cy={y} r={2 + r(i + 5) * 5} fill={i % 7 === 0 ? AMB : '#7fe3d6'} opacity={0.12 + 0.25 * r(i + 1)} />; })}
        {[260, 420, 600, 800].map((rad, i) => <circle key={rad} cx="1400" cy="540" r={rad + 8 * Math.sin(f / 22 + i)} fill="none" stroke="#5ad1c7" strokeOpacity=".16" strokeWidth="2" />)}
      </svg>
      {(vir || !transparent) && <Virion f={f} />}
    </AbsoluteFill>
  );
};

const Footage: React.FC<{s: Shot; len: number}> = ({s, len}) => {
  const f = useCurrentFrame(); const e = Easing.inOut(Easing.cubic)(f / Math.max(1, len));
  if (s.src === 'X') return (
    <AbsoluteFill>
      {s.bg ? <AbsoluteFill style={{overflow: 'hidden', background: '#05090c'}}><AbsoluteFill style={{transform: 'scale(1.25)'}}><OffthreadVideo src={staticFile(`nipah/${s.bg}.mp4`)} startFrom={Math.round(Math.min(s.ss + 1, 5) * NP_FPS)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(14px) brightness(.42) saturate(1.1)'}} /></AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse at 70% 50%, rgba(18,58,66,.55), rgba(5,9,12,.7))'}} /></AbsoluteFill> : null}
      <Backdrop f={f} vir={!!s.vir} transparent={!!s.bg} />
    </AbsoluteFill>
  );
  const ss = Math.max(0, Math.min(s.ss, 8 - len / NP_FPS - 0.15));
  const z = 1.1 + 0.08 * e;
  return (
    <AbsoluteFill style={{background: '#0b0c0f', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: '20% 30%'}}><OffthreadVideo src={staticFile(`nipah/${s.src}.mp4`)} startFrom={Math.round(ss * NP_FPS)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.06) saturate(1.05)'}} /></AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(135deg, rgba(255,170,90,.12), rgba(40,150,160,.16))', mixBlendMode: 'soft-light'}} />
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(11,12,15,.72) 0%, rgba(11,12,15,.3) 45%, rgba(11,12,15,0) 72%)'}} />
    </AbsoluteFill>
  );
};

const ShotView: React.FC<{s: Shot; len: number}> = ({s, len}) => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [0, 6], [0, 1], clamp);
  const k = interpolate(f, [0, 8], [1, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{opacity: fade, filter: `blur(${k * 6}px)`, transform: `scale(${1 + k * 0.05})`}}>
      <Footage s={s} len={len} />
      <Overlay s={s} f={f} />
      {s.qr && <QrAd f={f} />}
      {s.sub && <div style={{position: 'absolute', right: 70, top: 110, display: 'flex', gap: 16}}><Pill label="Subscribe" icon="🔔" f={f} d={20} hot /><Pill label="Share" icon="↗" f={f} d={30} /></div>}
    </AbsoluteFill>
  );
};

const Frame: React.FC<{s?: Shot}> = ({s}) => {
  const f = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(11,12,15,.6) 0%, rgba(11,12,15,0) 18%, rgba(11,12,15,0) 70%, rgba(11,12,15,.85) 100%)'}} />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 240px rgba(0,0,0,.5)'}} />
      <Img src={staticFile('emblem.png')} style={{position: 'absolute', left: 60, top: 34, width: 54, height: 76, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.6))'}} />
      <div style={{position: 'absolute', left: 128, top: 58, fontFamily: IS, fontSize: 28, letterSpacing: 6, color: GOLD2, textShadow: '0 3px 14px rgba(0,0,0,.7)'}}>LUMINA MEDICAL</div>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 6, width: `${(f / NP_FRAMES) * 100}%`, background: `linear-gradient(90deg, ${GOLD}00, ${GOLD})`}} />
      <div style={{position: 'absolute', left: 40, bottom: 22, fontFamily: SG, fontWeight: 500, fontSize: 22, color: 'rgba(246,241,228,.85)'}}>Educational only, not medical advice · Source: WHO</div>
      <div style={{position: 'absolute', right: 40, bottom: 22, fontFamily: SG, fontWeight: 600, fontSize: 22, color: GOLD2, textShadow: '0 2px 10px #000'}}>{s && s.src !== 'X' ? 'AI-generated visuals' : 'Animation'}</div>
    </>
  );
};

export const NipahLong: React.FC = () => {
  const f = useCurrentFrame();
  const cur = SHOTS.find((s) => f >= Math.round(s.a * NP_FPS) && f < Math.round(s.b * NP_FPS)) ?? SHOTS[SHOTS.length - 1];
  return (
    <AbsoluteFill style={{background: '#0b0c0f'}}>
      <FontLoader /><FontLoader2 />
      {SHOTS.map((s, i) => {
        const from = Math.round(s.a * NP_FPS); const len = Math.round((s.b - s.a) * NP_FPS) + 6;
        return <Sequence key={i} from={from} durationInFrames={len} layout="none"><ShotView s={s} len={len} /></Sequence>;
      })}
      <Frame s={cur} />
    </AbsoluteFill>
  );
};

export const NipahThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#05090c', overflow: 'hidden'}}>
    <FontLoader /><FontLoader2 />
    <AbsoluteFill style={{transform: 'scale(1.12)', transformOrigin: '70% 40%'}}><OffthreadVideo src={staticFile('nipah/N2.mp4')} startFrom={75} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.12) saturate(1.1)'}} /></AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,9,12,.92) 0%, rgba(5,9,12,.55) 48%, rgba(5,9,12,0) 78%)'}} />
    <div style={{position: 'absolute', left: 56, top: 70, fontFamily: IS, fontSize: 250, lineHeight: 0.9, color: INK, textShadow: '0 8px 0 rgba(0,0,0,.5), 0 14px 60px rgba(0,0,0,.9)'}}>NIPAH</div>
    <div style={{position: 'absolute', left: 60, top: 330, fontFamily: IS, fontSize: 120, lineHeight: 1, color: '#ff5a5a', textShadow: '0 6px 0 rgba(0,0,0,.5)'}}>5 DEATHS</div>
    <div style={{position: 'absolute', left: 60, top: 470, fontFamily: SG, fontWeight: 700, fontSize: 52, color: GOLD2, textShadow: '0 4px 20px #000'}}>Telangana outbreak · WHO data</div>
    <div style={{position: 'absolute', left: 60, top: 560, display: 'inline-block', background: 'linear-gradient(160deg,#ffd36e,#d4af37)', color: '#14151a', fontFamily: SG, fontWeight: 800, fontSize: 48, padding: '12px 30px', borderRadius: 50}}>How to stay safe</div>
    <Img src={staticFile('emblem.png')} style={{position: 'absolute', right: 40, top: 30, width: 54, height: 76}} />
    <div style={{position: 'absolute', right: 112, top: 54, fontFamily: IS, fontSize: 28, letterSpacing: 6, color: GOLD2}}>LUMINA MEDICAL</div>
  </AbsoluteFill>
);
