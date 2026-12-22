import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, spring, interpolate, useCurrentFrame, Easing} from 'remotion';
import {FontLoader, GOLD, GOLD2, INK, TEAL, RED} from '../lumina/kit';
import {FontLoader2} from '../hba1c/kit';
const IS = 'IS', SG = 'SG';
export const DR_FPS = 30;
export const DR_DUR = 136.13;
export const DR_FRAMES = Math.round(DR_DUR * DR_FPS);
const AMB = '#ffb347';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sp = (f: number, d = 0, cfg = {damping: 14, stiffness: 120, mass: 0.8}) => spring({frame: f - d, fps: DR_FPS, config: cfg});

type Ov = 'none' | 'hook' | 'title' | 'big' | 'chips' | 'count' | 'dots' | 'chain' | 'dates' | 'check' | 'incub' | 'levels' | 'step' | 'end' | 'end2' | 'note';
type Shot = {a: number; b: number; src: string; ss: number; ov: Ov; t?: string; t2?: string; n?: number; qr?: boolean; sub?: boolean; bg?: string; vir?: boolean};
// src: M1..M10 Flow clips (8 s), X animated backdrop over blurred clip
export const SHOTS: Shot[] = [
  {a: 0, b: 5.5, src: 'M1', ss: 0, ov: 'hook', t: '53 FAILED', t2: 'medicine samples'},
  {a: 5.5, b: 11, src: 'M2', ss: 0, ov: 'title', t: 'Paracetamol too', t2: 'and a common antibiotic'},
  {a: 11, b: 17.4, src: 'M7', ss: 0.3, ov: 'big', t: 'Check one number on your strip'},
  {a: 17.4, b: 23.1, src: 'M3', ss: 0, ov: 'title', t: 'CDSCO', t2: 'tests medicines every month'},
  {a: 23.1, b: 29.4, src: 'X', bg: 'M3', ss: 0, ov: 'count', t: '53', t2: 'samples Not of Standard Quality, November 2026'},
  {a: 29.4, b: 33.5, src: 'M3', ss: 3.5, ov: 'big', t: 'They did not meet the set quality'},
  {a: 33.5, b: 38.7, src: 'M4', ss: 0, ov: 'title', t: 'What failed?', t2: 'Paracetamol samples'},
  {a: 38.7, b: 43.9, src: 'M4', ss: 2.5, ov: 'chips', t: 'Dissolution test', t2: 'Tablet may not dissolve on time'},
  {a: 43.9, b: 46.5, src: 'M5', ss: 0, ov: 'chips', t: 'Amoxicillin + Clavulanate', t2: '2 batches failed'},
  {a: 46.5, b: 50, src: 'M1', ss: 4, ov: 'chips', t: 'Two tests failed', t2: 'dissolution and clavulanate level', sub: true},
  {a: 50, b: 55.2, src: 'M4', ss: 4, ov: 'big', t: 'A weak antibiotic may not clear infection'},
  {a: 55.2, b: 58.6, src: 'M6', ss: 0, ov: 'title', t: 'The bigger worry:', t2: 'drips and injections'},
  {a: 58.6, b: 63.1, src: 'X', bg: 'M6', ss: 0, ov: 'count', t: '5', t2: 'batches of Ringer lactate drip failed'},
  {a: 63.1, b: 66.3, src: 'M6', ss: 2.5, ov: 'chips', t: '3 failed sterility', t2: 'a germ risk'},
  {a: 66.3, b: 71.7, src: 'M5', ss: 3.4, ov: 'big', t: 'An oxytocin injection sample failed sterility too'},
  {a: 71.7, b: 74.8, src: 'M9', ss: 0, ov: 'title', t: "Don't panic.", t2: 'Know this first'},
  {a: 74.8, b: 77.2, src: 'M3', ss: 4, ov: 'big', t: 'Failed does not mean fake'},
  {a: 77.2, b: 81.8, src: 'X', bg: 'M3', ss: 1, ov: 'note', t: 'Only the tested batch', t2: 'Not the whole company or every strip', qr: true},
  {a: 81.8, b: 86.7, src: 'M7', ss: 0, ov: 'step', n: 1, t: 'Find the Batch Number', t2: 'printed on your strip'},
  {a: 86.7, b: 91.2, src: 'M8', ss: 0, ov: 'step', n: 2, t: 'Open the CDSCO website', t2: 'NSQ Drug Alert page'},
  {a: 91.2, b: 94.9, src: 'M8', ss: 3.8, ov: 'step', n: 3, t: 'Match all three', t2: 'name, batch, company'},
  {a: 94.9, b: 99.9, src: 'M2', ss: 2.5, ov: 'note', t: 'All three match?', t2: 'Stop that strip. Show a pharmacist or doctor', sub: true},
  {a: 99.9, b: 103.6, src: 'M9', ss: 0, ov: 'title', t: "Don't stop", t2: 'your medicine'},
  {a: 103.6, b: 107.3, src: 'M5', ss: 3.4, ov: 'chips', t: 'BP, sugar, heart', t2: 'Ask your doctor first'},
  {a: 107.3, b: 115.1, src: 'X', bg: 'M8', ss: 0, ov: 'count', t: '1800 180 3024', t2: 'PvPI toll-free: report side effects', n: 170, qr: true},
  {a: 115.1, b: 119, src: 'M10', ss: 0, ov: 'title', t: '3 habits', t2: 'for every home'},
  {a: 119, b: 123, src: 'M2', ss: 0.5, ov: 'chips', t: 'Licensed medical store', t2: 'every time'},
  {a: 123, b: 127, src: 'M9', ss: 0, ov: 'chips', t: 'Take the bill', t2: 'batch number is on it'},
  {a: 127, b: 131.7, src: 'M1', ss: 1, ov: 'end'},
  {a: 131.7, b: 136.13, src: 'M10', ss: 2, ov: 'end2'},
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
const Step: React.FC<{f: number; n?: number; t?: string; t2?: string}> = ({f, n, t, t2}) => {
  const a = sp(f, 0, {damping: 11, stiffness: 150, mass: 0.7});
  return (
    <div style={{position: 'absolute', left: 90, top: 190}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 22, opacity: a, transform: `translateY(${(1 - a) * -40}px)`}}>
        <div style={{width: 120, height: 120, borderRadius: '50%', background: `linear-gradient(160deg, ${GOLD2}, ${GOLD})`, color: '#14151a', fontFamily: IS, fontSize: 84, display: 'grid', placeItems: 'center', boxShadow: '0 12px 40px rgba(0,0,0,.5)'}}>{n}</div>
        <div style={{fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: GOLD2}}>STEP {n} OF 3</div>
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
        <Img src={staticFile('drug/qr.png')} style={{width: 150, height: 150, borderRadius: 12}} />
        <div style={{fontFamily: SG, fontWeight: 700, fontSize: 30, color: INK, lineHeight: 1.2}}><span style={{color: '#7be3a0'}}>Follow Lumina Care</span><br />on WhatsApp<br />cheap-medicine tips</div>
      </Glass>
    </div>
  );
};
const End: React.FC<{f: number; two?: boolean}> = ({f, two}) => (
  <>
    <div style={{position: 'absolute', left: 90, top: 160, ...txt, fontSize: 80, width: 900, opacity: sp(f, 0)}}>{two ? 'Follow the Lumina Care WhatsApp channel' : 'Send this to a home that takes medicine daily'}</div>
    <div style={{position: 'absolute', left: 90, top: 520, display: 'flex', gap: 22, width: 1100}}>
      <Pill label="Subscribe" icon="🔔" f={f} d={14} hot /><Pill label="Save" icon="🔖" f={f} d={24} /><Pill label="Share" icon="↗" f={f} d={34} />
    </div>
    {two && <div style={{position: 'absolute', right: 70, top: 420, opacity: sp(f, 10)}}><Glass style={{padding: 22}}><Img src={staticFile('drug/qr.png')} style={{width: 290, height: 290, borderRadius: 14}} /><div style={{fontFamily: SG, fontWeight: 700, fontSize: 34, color: INK, textAlign: 'center', marginTop: 10}}>Scan to follow</div></Glass></div>}
  </>
);

const Overlay: React.FC<{s: Shot; f: number}> = ({s, f}) => {
  switch (s.ov) {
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

const Footage: React.FC<{s: Shot; len: number}> = ({s, len}) => {
  const f = useCurrentFrame(); const e = Easing.inOut(Easing.cubic)(f / Math.max(1, len));
  if (s.src === 'X') return (
    <AbsoluteFill>
      {s.bg ? <AbsoluteFill style={{overflow: 'hidden', background: '#05090c'}}><AbsoluteFill style={{transform: 'scale(1.25)'}}><OffthreadVideo src={staticFile(`drug/${s.bg}.mp4`)} startFrom={s.bg === 'M9' ? 0 : Math.round(Math.min(s.ss + 1, 5) * DR_FPS)} playbackRate={s.bg === 'M9' ? 0.4 : 1} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(5px) brightness(.62) saturate(1.1)'}} /></AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse at 70% 50%, rgba(18,58,66,.55), rgba(5,9,12,.7))'}} /></AbsoluteFill> : null}
      <Backdrop f={f} vir={!!s.vir} transparent={!!s.bg} />
    </AbsoluteFill>
  );
  const rate = s.src === 'M9' ? 0.55 : 1;
  const ss = Math.max(0, Math.min(s.ss, 8 - len / DR_FPS - 0.15));
  const z = 1.1 + 0.08 * e + (len > 4.2 * DR_FPS && f >= len / 2 ? 0.13 : 0); // mid-shot punch-in
  return (
    <AbsoluteFill style={{background: '#0b0c0f', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${s.src === 'M10' ? z + 0.46 : z})`, transformOrigin: s.src === 'M10' ? '48% 100%' : '20% 30%'}}><OffthreadVideo src={staticFile(`drug/${s.src}.mp4`)} startFrom={Math.round(ss * DR_FPS)} playbackRate={rate} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.06) saturate(1.05)'}} /></AbsoluteFill>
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
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 6, width: `${(f / DR_FRAMES) * 100}%`, background: `linear-gradient(90deg, ${GOLD}00, ${GOLD})`}} />
      <div style={{position: 'absolute', left: 40, bottom: 22, fontFamily: SG, fontWeight: 500, fontSize: 22, color: 'rgba(246,241,228,.85)'}}>Educational only, not medical advice · Source: CDSCO, PvPI</div>
      <div style={{position: 'absolute', right: 40, bottom: 22, fontFamily: SG, fontWeight: 600, fontSize: 22, color: GOLD2, textShadow: '0 2px 10px #000'}}>{s && s.src !== 'X' ? 'AI-generated visuals' : 'Animation'}</div>
    </>
  );
};

export const DrugLong: React.FC = () => {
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

export const DrugThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#05090c', overflow: 'hidden'}}>
    <FontLoader /><FontLoader2 />
    <AbsoluteFill style={{transform: 'translateX(270px) scale(1.44)', transformOrigin: '50% 30%'}}><OffthreadVideo src={staticFile('drug/M2.mp4')} startFrom={100} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.12) saturate(1.1)'}} /></AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,9,12,.94) 0%, rgba(5,9,12,.7) 52%, rgba(5,9,12,0) 80%)'}} />
    <div style={{position: 'absolute', left: 50, top: 120, fontFamily: SG, fontWeight: 700, fontSize: 92, color: GOLD2, textShadow: '0 6px 0 rgba(0,0,0,.6)'}}>PARACETAMOL</div>
    <div style={{position: 'absolute', left: 50, top: 240, fontFamily: IS, fontSize: 150, lineHeight: 1, color: '#ff5a5a', textShadow: '0 8px 0 rgba(0,0,0,.55)'}}>TEST FAILED</div>
    <div style={{position: 'absolute', left: 54, top: 440, fontFamily: SG, fontWeight: 700, fontSize: 48, color: INK, textShadow: '0 4px 20px #000'}}>53 samples · Nov 2026</div>
    <div style={{position: 'absolute', left: 54, top: 540, display: 'inline-block', background: 'linear-gradient(160deg,#ffd36e,#d4af37)', color: '#14151a', fontFamily: SG, fontWeight: 800, fontSize: 48, padding: '12px 30px', borderRadius: 50}}>Check your batch</div>
    <Img src={staticFile('emblem.png')} style={{position: 'absolute', right: 40, top: 30, width: 54, height: 76}} />
    <div style={{position: 'absolute', right: 112, top: 54, fontFamily: IS, fontSize: 28, letterSpacing: 6, color: GOLD2}}>LUMINA MEDICAL</div>
  </AbsoluteFill>
);
