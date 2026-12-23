import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, spring, interpolate, useCurrentFrame, Easing} from 'remotion';
import {FontLoader, GOLD, GOLD2, INK, TEAL, RED} from '../lumina/kit';
import {FontLoader2} from '../hba1c/kit';
const IS = 'IS', SG = 'SG';
export const DR_FPS = 30;
export const DR_DUR = 186;
export const DR_FRAMES = Math.round(DR_DUR * DR_FPS);
const AMB = '#ffb347';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sp = (f: number, d = 0, cfg = {damping: 14, stiffness: 120, mass: 0.8}) => spring({frame: f - d, fps: DR_FPS, config: cfg});

type Ov = 'hex' | 'hex3' | 'list' | 'calc' | 'none' | 'hook' | 'title' | 'big' | 'chips' | 'count' | 'dots' | 'chain' | 'dates' | 'check' | 'incub' | 'levels' | 'step' | 'end' | 'end2' | 'note';
type Shot = {a: number; b: number; src: string; ss: number; ov: Ov; t?: string; t2?: string; n?: number; qr?: boolean; sub?: boolean; bg?: string; vir?: boolean; lb?: string};
// src: L1..L10 Flow clips from one reference image (8 s), X animated backdrop
export const SHOTS: Shot[] = [
  {a: 0, b: 4.66, ov: 'title', ss: 0, src: 'S1', t: 'Closed bathroom door', t2: 'it can kill'},
  {a: 4.66, b: 10.94, ov: 'chips', ss: 0, src: 'S2', t: 'No smoke. No smell', t2: 'No warning sound'},
  {a: 10.94, b: 15.6, ov: 'title', ss: 0, src: 'S1', t: 'Rampur, 21 December', t2: 'a woman went for a bath'},
  {a: 15.6, b: 20.16, ov: 'title', ss: 0, src: 'S2', t: 'Gas geyser was on', t2: 'children came home'},
  {a: 20.16, b: 23.2, ov: 'big', ss: 0, src: 'S1', t: 'They broke the door. Too late.'},
  {a: 23.2, b: 26, ov: 'title', ss: 0, src: 'S4', t: 'Carbon monoxide', t2: 'the silent gas'},
  {a: 26, b: 31.84, ov: 'big', ss: 0, src: 'X', bg: 'S10', t: 'Stay for a 10-second home check'},
  {a: 31.84, b: 36.78, ov: 'title', ss: 0, src: 'S2', t: 'How is it made?', t2: 'fuel burning without enough air'},
  {a: 36.78, b: 40.84, ov: 'chips', ss: 0, src: 'S5', t: 'Geyser in a closed bathroom', t2: 'Angithi in a closed room'},
  {a: 40.84, b: 43, ov: 'big', ss: 0, src: 'X', bg: 'S5', t: 'A car running in a closed garage'},
  {a: 43, b: 47.94, ov: 'title', ss: 0, src: 'S4', t: 'Inside your body', t2: 'haemoglobin carries oxygen'},
  {a: 47.94, b: 53, ov: 'note', ss: 0, src: 'S4', t: 'CO grabs haemoglobin', t2: 'far more strongly than oxygen'},
  {a: 53, b: 57.46, ov: 'title', ss: 0, src: 'S3', t: 'You keep breathing', t2: 'brain and heart get less oxygen'},
  {a: 57.46, b: 65.3, ov: 'chips', ss: 0, src: 'S3', t: 'Headache, dizziness', t2: 'Nausea, weakness, confusion'},
  {a: 65.3, b: 72.98, ov: 'note', ss: 0, src: 'S5', t: 'Many people ill together?', t2: 'Better in fresh air: danger signal', sub: true},
  {a: 72.98, b: 80.18, ov: 'title', ss: 0, src: 'S6', t: 'Pulse oximeter', t2: 'it can mislead you'},
  {a: 80.18, b: 86.1, ov: 'note', ss: 0, src: 'S6', t: 'Reading can look normal', t2: 'It cannot tell CO from oxygen'},
  {a: 86.1, b: 94.18, ov: 'calc', ss: 0, src: 'X', bg: 'S4', t: '24 people, aged 12 to 45', t2: 'reported by Indian neurologists', qr: true},
  {a: 94.18, b: 101.5, ov: 'big', ss: 0, src: 'S3', t: 'Confused or unconscious while bathing'},
  {a: 101.5, b: 107.74, ov: 'step', ss: 0, src: 'S7', t: 'Open doors and windows', t2: 'without putting yourself at risk', n: 1, lb: 'FIRST AID'},
  {a: 107.74, b: 111.02, ov: 'step', ss: 0, src: 'S8', t: 'Get them into fresh air', t2: 'right away', n: 2, lb: 'FIRST AID'},
  {a: 111.02, b: 114.2, ov: 'step', ss: 0, src: 'S9', t: 'Turn off the gas', t2: 'only if it is safe', n: 3, lb: 'FIRST AID'},
  {a: 114.2, b: 117.84, ov: 'step', ss: 0, src: 'S8', t: 'Call 108 or 112', t2: 'emergency help', n: 4, lb: 'FIRST AID', qr: true},
  {a: 117.84, b: 124.72, ov: 'note', ss: 0, src: 'X', bg: 'S8', t: 'Go to hospital even if awake', t2: 'Say a geyser or angithi was on'},
  {a: 124.72, b: 128.8, ov: 'note', ss: 0, src: 'S4', t: 'Treatment is oxygen', t2: 'Brain effects can show days later'},
  {a: 128.8, b: 133.14, ov: 'title', ss: 0, src: 'S9', t: 'Prevention', t2: 'put the geyser outside'},
  {a: 133.14, b: 137.32, ov: 'title', ss: 0, src: 'S7', t: 'Geyser inside?', t2: 'keep airflow and an exhaust'},
  {a: 137.32, b: 141.42, ov: 'big', ss: 0, src: 'S2', t: 'Fill water, switch off, then bathe'},
  {a: 141.42, b: 144.7, ov: 'title', ss: 0, src: 'S5', t: 'Never sleep', t2: 'with an angithi burning'},
  {a: 144.7, b: 146.8, ov: 'big', ss: 0, src: 'S9', t: 'Service your geyser'},
  {a: 146.8, b: 154.1, ov: 'title', ss: 0, src: 'S10', t: 'Fit a CO alarm', t2: 'your nose cannot detect it', sub: true},
  {a: 154.1, b: 159.12, ov: 'big', ss: 0, src: 'X', bg: 'S2', t: '10-second check: 3 questions'},
  {a: 159.12, b: 160.86, ov: 'step', ss: 0, src: 'S2', t: 'Is the geyser inside?', n: 1, lb: 'QUESTION'},
  {a: 160.86, b: 163.48, ov: 'step', ss: 0, src: 'S7', t: 'No opening for outside air?', n: 2, lb: 'QUESTION'},
  {a: 163.48, b: 167.2, ov: 'step', ss: 0, src: 'S1', t: 'Family bathes back to back?', n: 3, lb: 'QUESTION'},
  {a: 167.2, b: 170.3, ov: 'big', ss: 0, src: 'S10', t: 'Even one yes? Fix it today'},
  {a: 170.3, b: 175.5, ov: 'end', ss: 0, src: 'S5'},
  {a: 175.5, b: 178.4, ov: 'big', ss: 0, src: 'S8', t: 'One share can save a life'},
  {a: 178.4, b: 186, ov: 'end2', ss: 0, src: 'S10'},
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
const Count: React.FC<{f: number; t?: string; t2?: string; size?: number}> = ({f, t, t2, size = 260}) => {
  const a = sp(f, 2);
  return (
    <div style={{position: 'absolute', left: 90, top: 230, opacity: a, transform: `scale(${0.9 + 0.1 * a})`, transformOrigin: 'left top', width: 1500}}>
      <div style={{fontFamily: IS, fontSize: size, lineHeight: 0.95, background: `linear-gradient(180deg, ${GOLD2}, ${GOLD})`, WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 16px 36px rgba(0,0,0,.6))'}}>{t}</div>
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
const Step: React.FC<{f: number; n?: number; t?: string; t2?: string; lb?: string}> = ({f, n, t, t2, lb}) => {
  const a = sp(f, 0, {damping: 11, stiffness: 150, mass: 0.7});
  return (
    <div style={{position: 'absolute', left: 90, top: 190}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 22, opacity: a, transform: `translateY(${(1 - a) * -40}px)`}}>
        <div style={{width: 120, height: 120, borderRadius: '50%', background: `linear-gradient(160deg, ${GOLD2}, ${GOLD})`, color: '#14151a', fontFamily: IS, fontSize: 84, display: 'grid', placeItems: 'center', boxShadow: '0 12px 40px rgba(0,0,0,.5)'}}>{n}</div>
        <div style={{fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: GOLD2}}>{lb} {n}</div>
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
        <Img src={staticFile('co/qr.png')} style={{width: 150, height: 150, borderRadius: 12}} />
        <div style={{fontFamily: SG, fontWeight: 700, fontSize: 30, color: INK, lineHeight: 1.2}}><span style={{color: '#7be3a0'}}>Follow Lumina Care</span><br />on WhatsApp<br />cheap-medicine tips</div>
      </Glass>
    </div>
  );
};
const End: React.FC<{f: number; two?: boolean}> = ({f, two}) => (
  <>
    <div style={{position: 'absolute', left: 90, top: 160, ...txt, fontSize: 80, width: 900, opacity: sp(f, 0)}}>{two ? 'Follow the Lumina Care WhatsApp channel' : 'Send this to your family group'}</div>
    <div style={{position: 'absolute', left: 90, top: 520, display: 'flex', gap: 22, width: 1100}}>
      <Pill label="Subscribe" icon="🔔" f={f} d={14} hot /><Pill label="Save" icon="🔖" f={f} d={24} /><Pill label="Share" icon="↗" f={f} d={34} />
    </div>
    {two && <div style={{position: 'absolute', right: 70, top: 420, opacity: sp(f, 10)}}><Glass style={{padding: 22}}><Img src={staticFile('co/qr.png')} style={{width: 290, height: 290, borderRadius: 14}} /><div style={{fontFamily: SG, fontWeight: 700, fontSize: 34, color: INK, textAlign: 'center', marginTop: 10}}>Scan to follow</div></Glass></div>}
  </>
);

const Overlay: React.FC<{s: Shot; f: number}> = ({s, f}) => {
  switch (s.ov) {
    case 'hex': case 'hex3': return <HexOv f={f} s={s} />;
    case 'list': return <ListOv f={f} hot={s.t === 'hot'} />;
    case 'calc': return <Calc f={f} s={s} />;
    case 'hook': return <Title f={f} t={s.t} t2={s.t2} size={190} red />;
    case 'title': return <Title f={f} t={s.t} t2={s.t2} size={110} />;
    case 'big': return <Big f={f} t={s.t ?? ''} />;
    case 'chips': return <Chips f={f} t={s.t} t2={s.t2} />;
    case 'count': return <><Count f={f} t={s.t} t2={s.t2} size={s.n} />{(s.t === '53' || s.t === '5') && <Tally f={f} n={Number(s.t)} />}</>;
    case 'dots': return <Dots f={f} t={s.t} t2={s.t2} />;
    case 'dates': return <Dates f={f} t={s.t} t2={s.t2} />;
    case 'chain': return <Chain f={f} />;
    case 'check': return <Check f={f} />;
    case 'incub': return <Incub f={f} />;
    case 'levels': return <Levels f={f} />;
    case 'step': return <Step f={f} n={s.n} t={s.t} t2={s.t2} lb={s.lb} />;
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

const Tally: React.FC<{f: number; n: number}> = ({f, n}) => {
  const big = n < 10; const cols = big ? n : 9; const w = big ? 92 : 62; const h = big ? 250 : 34;
  return (
    <div style={{position: 'absolute', right: 110, top: big ? 420 : 620, display: 'grid', gridTemplateColumns: `repeat(${cols}, ${w}px)`, gap: big ? 28 : 24}}>
      {Array.from({length: n}).map((_, i) => {
        const k = interpolate(f, [8 + i * (big ? 7 : 1.6), 16 + i * (big ? 7 : 1.6)], [0, 1], clamp);
        return <div key={i} style={{width: w, height: h, borderRadius: 60, opacity: k, transform: `scale(${0.4 + 0.6 * k}) translateY(${Math.sin((f + i * 9) / 14) * 4}px)`, background: 'linear-gradient(180deg,#ff6b6b 0 50%,#f4ead2 50% 100%)', boxShadow: '0 0 26px rgba(255,90,90,.45)'}} />;
      })}
    </div>
  );
};

const Hex: React.FC<{f: number; d: number; label: string; size: number}> = ({f, d, label, size}) => {
  const k = interpolate(f, [d, d + 10], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.8))});
  return (
    <div style={{width: size, height: size * 1.1, clipPath: 'polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)', background: 'linear-gradient(160deg,#ff5a5a,#b3121f)', opacity: Math.min(1, k * 1.5), transform: `scale(${k}) rotate(${(1 - k) * -18}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: '#fff', fontFamily: SG, fontWeight: 800, fontSize: size * 0.19, lineHeight: 1.05, padding: size * 0.08}}>{label}</div>
  );
};
const HexOv: React.FC<{f: number; s: Shot}> = ({f, s}) => {
  const seq = s.t === 'seq'; const single = s.ov === 'hex';
  if (single) return (<><div style={{position: 'absolute', left: 90, top: 250, fontFamily: IS, fontSize: 110, color: INK, textShadow: '0 6px 30px #000'}}>{s.t}<div style={{fontSize: 62, color: GOLD2}}>{s.t2}</div></div><div style={{position: 'absolute', right: 140, top: 190}}><Hex f={f} d={14} size={330} label="HIGH SUGAR" /></div></>);
  return (<div style={{position: 'absolute', left: 0, right: 0, top: 320, display: 'flex', gap: 80, justifyContent: 'center'}}>{['HIGH SUGAR', 'HIGH SALT', 'HIGH FAT'].map((l, i) => <Hex key={l} f={f} d={seq ? 40 + i * 48 : 4 + i * 22} size={360} label={l} />)}</div>);
};
const ListOv: React.FC<{f: number; hot: boolean}> = ({f, hot}) => (
  <div style={{position: 'absolute', left: 90, top: 190, width: 820, background: 'rgba(250,246,235,.96)', borderRadius: 26, padding: '34px 46px', color: '#14151a', fontFamily: SG, boxShadow: '0 30px 70px rgba(0,0,0,.55)'}}>
    <div style={{fontWeight: 800, fontSize: 40, letterSpacing: 3}}>INGREDIENTS</div>
    <div style={{fontSize: 28, opacity: 0.65, marginBottom: 14}}>Listed by weight, biggest first (example)</div>
    {['Refined wheat flour', 'Sugar', 'Glucose syrup', 'Edible oil', 'Salt', 'Maltodextrin'].map((x, i) => {
      const k = interpolate(f, [6 + i * 9, 14 + i * 9], [0, 1], clamp);
      const red = hot && /Sugar|Glucose|Malto/.test(x) && f > 60 + i * 6;
      return <div key={x} style={{fontSize: 46, fontWeight: 700, opacity: k, transform: `translateX(${(1 - k) * -40}px)`, padding: '8px 18px', borderRadius: 14, background: red ? '#ff5a5a' : 'transparent', color: red ? '#fff' : '#14151a'}}>{i + 1}. {x}</div>;
    })}
  </div>
);
const Calc: React.FC<{f: number; s: Shot}> = ({f, s}) => {
  const k = (d: number) => interpolate(f, [d, d + 10], [0, 1], clamp);
  const num = s.n ? Math.round(interpolate(f, [70, 110], [0, s.n], clamp)) : null;
  return (
    <div style={{position: 'absolute', left: 110, right: 110, top: s.qr ? 430 : 300, textAlign: 'center', color: INK, fontFamily: IS, textShadow: '0 6px 30px #000'}}>
      <div style={{fontSize: 110, opacity: k(4), transform: `translateY(${(1 - k(4)) * 40}px)`}}>{s.t}</div>
      <div style={{margin: '26px auto', height: 8, width: 700 * k(24), background: 'linear-gradient(90deg,#ff5a5a,#ffd36e)', borderRadius: 8}} />
      <div style={{fontSize: 74, color: GOLD2, opacity: k(34), transform: `translateY(${(1 - k(34)) * 40}px)`}}>{s.t2}</div>
      {num !== null ? <div style={{fontSize: 190, color: '#ff5a5a', opacity: k(68)}}>= {num} g sugar</div> : null}
    </div>
  );
};

const CLIPS: Record<string, string> = {S1: 'V1', S2: 'V2', S3: 'V3', S5: 'V5', S7: 'V7', S8: 'V8'};
const Footage: React.FC<{s: Shot; len: number}> = ({s, len}) => {
  const f = useCurrentFrame(); const e = Easing.inOut(Easing.sin)(Math.min(1, f / Math.max(1, len)));
  if (s.src === 'X') return (
    <AbsoluteFill>
      <AbsoluteFill style={{overflow: 'hidden', background: '#05090c'}}><Img src={staticFile(`co/${s.bg}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.22 + 0.08 * e})`, filter: 'blur(5px) brightness(.55) saturate(1.1)'}} /></AbsoluteFill>
      <Backdrop f={f} transparent />
    </AbsoluteFill>
  );
  const clip = CLIPS[s.src];
  if (clip) {
    const nth = SHOTS.filter((x) => x.src === s.src && x.a < s.a).length;
    const start = Math.max(0, Math.min((clip === "V2" ? [0, 0.3, 0, 0] : [0, 4, 2, 5])[nth % 4], 8 - len / DR_FPS - 0.1));
    const zv = (nth % 2 ? 1.24 - 0.08 * e : 1.12 + 0.08 * e);
    return (
      <AbsoluteFill style={{background: '#0b0c0f', overflow: 'hidden'}}>
        <AbsoluteFill style={{transform: `scale(${zv})`, transformOrigin: '30% 30%'}}><OffthreadVideo src={staticFile(`co/${clip}.mp4`)} startFrom={Math.round(start * DR_FPS)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.06) saturate(1.05)'}} /></AbsoluteFill>
        <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(11,12,15,.78) 0%, rgba(11,12,15,.36) 45%, rgba(11,12,15,0) 70%)'}} />
      </AbsoluteFill>
    );
  }
  const k = Math.round(s.a * 10) % 4; // vary the camera move shot to shot
  const punch = len > 4.2 * DR_FPS && f >= len / 2 ? 0.14 : 0;
  const left = ['S7','S6','S3'].includes(s.src);
  const z = (left ? 0.16 : 0) + (k === 1 ? 1.34 - 0.13 * e : 1.2 + 0.13 * e) + punch;
  const x = left ? 0 : k === 2 ? 30 - 60 * e : k === 3 ? -30 + 60 * e : 0;
  return (
    <AbsoluteFill style={{background: '#0b0c0f', overflow: 'hidden'}}>
      <Img src={staticFile(`co/${s.src}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `translateX(${x}px) scale(${z})`, transformOrigin: left ? '0% 25%' : '55% 30%', filter: 'contrast(1.06) saturate(1.05)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(135deg, rgba(255,170,90,.12), rgba(40,150,160,.16))', mixBlendMode: 'soft-light'}} />
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(11,12,15,.8) 0%, rgba(11,12,15,.4) 45%, rgba(11,12,15,0) 70%)'}} />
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
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 6, width: `${(f / DR_FRAMES) * 100}%`, background: `linear-gradient(90deg, ${GOLD}00, ${GOLD})`}} />
      <div style={{position: 'absolute', left: 40, bottom: 22, fontFamily: SG, fontWeight: 500, fontSize: 22, color: 'rgba(246,241,228,.85)'}}>Educational only, not medical advice · Sources: NHS, MSD Manual, Ann Indian Acad Neurol</div>
      <div style={{position: 'absolute', right: 40, bottom: 22, fontFamily: SG, fontWeight: 600, fontSize: 22, color: GOLD2, textShadow: '0 2px 10px #000'}}>{s && s.src !== 'X' ? 'AI-generated visuals' : 'AI visuals and animation'}</div>
    </>
  );
};

export const COLong: React.FC = () => {
  const f = useCurrentFrame();
  const cur = SHOTS.find((s) => f >= Math.round(s.a * DR_FPS) && f < Math.round(s.b * DR_FPS)) ?? SHOTS[SHOTS.length - 1];
  return (
    <AbsoluteFill style={{background: '#0b0c0f'}}>
      <FontLoader /><FontLoader2 />
      {SHOTS.map((s, i) => {
        const from = Math.round(s.a * DR_FPS); const len = Math.round((s.b - s.a) * DR_FPS) + 6;
        return <Sequence key={i} from={from} durationInFrames={len} layout="none"><ShotView s={s} len={len} /></Sequence>;
      })}
      <Frame s={cur} />
    </AbsoluteFill>
  );
};

export const COThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#05090c', overflow: 'hidden'}}>
    <FontLoader /><FontLoader2 />
    <Img src={staticFile('co/S2.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: 'translateX(230px) scale(1.4)', transformOrigin: '50% 25%', filter: 'contrast(1.14) saturate(1.15)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,9,12,.96) 0%, rgba(5,9,12,.82) 42%, rgba(5,9,12,0) 68%)'}} />
    <div style={{position: 'absolute', left: 45, top: 55, fontFamily: SG, fontWeight: 800, fontSize: 56, color: '#fff', background: '#d61f30', padding: '8px 26px', borderRadius: 14}}>GAS GEYSER</div>
    <div style={{position: 'absolute', left: 45, top: 175, fontFamily: SG, fontWeight: 800, fontSize: 150, lineHeight: 1.0, color: '#fff', textShadow: '0 8px 0 rgba(0,0,0,.6)'}}>NO<br />SMELL.</div>
    <div style={{position: 'absolute', left: 45, top: 505, fontFamily: SG, fontWeight: 800, fontSize: 92, color: '#ffd36e', textShadow: '0 6px 0 rgba(0,0,0,.6)'}}>NO SMOKE.</div>
    <Img src={staticFile('emblem.png')} style={{position: 'absolute', right: 30, bottom: 26, width: 72, height: 101}} />
  </AbsoluteFill>
);
