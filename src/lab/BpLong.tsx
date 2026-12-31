import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, spring, interpolate, useCurrentFrame, Easing} from 'remotion';
import {FontLoader, GOLD, GOLD2, INK, TEAL, RED} from '../lumina/kit';
import {FontLoader2} from '../hba1c/kit';
const IS = 'IS', SG = 'SG';
export const DR_FPS = 30;
export const DR_DUR = 183.4;
export const DR_FRAMES = Math.round(DR_DUR * DR_FPS);
const AMB = '#ffb347';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sp = (f: number, d = 0, cfg = {damping: 14, stiffness: 120, mass: 0.8}) => spring({frame: f - d, fps: DR_FPS, config: cfg});

type Ov = 'hex' | 'hex3' | 'list' | 'calc' | 'none' | 'hook' | 'title' | 'big' | 'chips' | 'count' | 'dots' | 'chain' | 'dates' | 'check' | 'incub' | 'levels' | 'step' | 'end' | 'end2' | 'note';
type Shot = {a: number; b: number; src: string; ss: number; ov: Ov; t?: string; t2?: string; n?: number; qr?: boolean; sub?: boolean; bg?: string; vir?: boolean; lb?: string};
// src: L1..L10 Flow clips from one reference image (8 s), X animated backdrop
const Cap = ({x, y, r = 0}: {x: number; y: number; r?: number}) => <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x="-110" y="-45" width="220" height="90" rx="45" fill="#fff" /><path d="M0 -45 H65 A45 45 0 0 1 65 45 H0 Z" fill="#d61f30" /></g>;
export const SHOTS: Shot[] = [
  {a: 0.00, b: 2.90, ov: 'none', ss: 0, src: 'D:m150'},
  {a: 2.90, b: 4.30, ov: 'title', ss: 0, src: 'V:8088976', t: "Everyone is scared", t2: "but wait"},
  {a: 4.30, b: 7.20, ov: 'title', ss: 0, src: 'V:8317320', t: "Is it real?", t2: "the true BP may be lower"},
  {a: 7.20, b: 10.00, ov: 'title', ss: 0, src: 'V:7423604', t: "Not the machine", t2: "the way you sit"},
  {a: 10.00, b: 14.70, ov: 'title', ss: 0, src: 'B02', t: "3 mistakes at once", t2: "full bladder, crossed legs, talking"},
  {a: 14.70, b: 23.20, ov: 'none', ss: 0, src: 'D:effect'},
  {a: 23.20, b: 27.90, ov: 'title', ss: 0, src: 'V:8088984', t: "A wrong reading", t2: "needless fear, or needless pills"},
  {a: 27.90, b: 35.00, ov: 'none', ss: 0, src: 'D:three'},
  {a: 35.00, b: 37.10, ov: 'step', ss: 0, src: 'V:41487557', t: "Tea just before", n: 1, lb: 'MISTAKE'},
  {a: 37.10, b: 38.20, ov: 'step', ss: 0, src: 'V:14500437', t: "Smoking just before", n: 1, lb: 'MISTAKE'},
  {a: 38.20, b: 42.40, ov: 'title', ss: 0, src: 'V:3048206', t: "Or exercise", t2: "wait at least 30 minutes"},
  {a: 42.40, b: 48.00, ov: 'step', ss: 0, src: 'B03', t: "Full bladder: bathroom first", n: 2, lb: 'MISTAKE'},
  {a: 48.00, b: 50.90, ov: 'step', ss: 0, src: 'V:11940196', t: "Talking or using the phone", n: 3, lb: 'MISTAKE'},
  {a: 50.90, b: 53.60, ov: 'title', ss: 0, src: 'B04', t: "Machine running?", t2: "stay completely silent"},
  {a: 53.60, b: 56.00, ov: 'step', ss: 0, src: 'B05', t: "Crossed legs", n: 4, lb: 'MISTAKE'},
  {a: 56.00, b: 60.20, ov: 'title', ss: 0, src: 'B06', t: "Both feet flat", t2: "back against the chair"},
  {a: 60.20, b: 65.10, ov: 'step', ss: 0, src: 'V:5798602', t: "Cuff over a sweater", n: 5, lb: 'MISTAKE'},
  {a: 65.10, b: 67.40, ov: 'title', ss: 0, src: 'B07', t: "Bare arm", t2: "every single time"},
  {a: 67.40, b: 70.20, ov: 'step', ss: 0, src: 'V:8670943', t: "Arm hanging down", n: 6, lb: 'MISTAKE'},
  {a: 70.20, b: 75.00, ov: 'none', ss: 0, src: 'D:arm65'},
  {a: 75.00, b: 77.70, ov: 'title', ss: 0, src: 'V:8088992', t: "Arm on the table", t2: "at the height of the heart"},
  {a: 77.70, b: 81.50, ov: 'step', ss: 0, src: 'B08', t: "Deciding from one reading", n: 7, lb: 'MISTAKE'},
  {a: 81.50, b: 84.80, ov: 'none', ss: 0, src: 'D:ring5'},
  {a: 84.80, b: 86.90, ov: 'title', ss: 0, src: 'B09', t: "Cuff on", t2: "just above the elbow"},
  {a: 86.90, b: 89.00, ov: 'none', ss: 0, src: 'D:twice'},
  {a: 89.00, b: 90.80, ov: 'title', ss: 0, src: 'V:6929044', t: "Write both down", t2: "in a diary"},
  {a: 90.80, b: 98.30, ov: 'none', ss: 0, src: 'D:week'},
  {a: 98.30, b: 104.85, ov: 'title', ss: 0, src: 'B10', t: "Cuff too small?", t2: "can add up to 10 points"},
  {a: 104.85, b: 106.75, ov: 'title', ss: 0, src: 'B11', t: "Upper-arm machine", t2: "is the one to buy"},
  {a: 106.75, b: 109.65, ov: 'title', ss: 0, src: 'V:9058182', t: "Wrist or finger type", t2: "is less reliable"},
  {a: 109.65, b: 113.25, ov: 'title', ss: 0, src: 'V:4352132', t: "Once a year", t2: "match it with the doctor's machine"},
  {a: 113.25, b: 120.55, ov: 'none', ss: 0, src: 'D:n135'},
  {a: 120.55, b: 131.50, ov: 'none', ss: 0, src: 'D:clinic'},
  {a: 131.50, b: 137.30, ov: 'title', ss: 0, src: 'B12', t: "Reading normal?", t2: "do not stop the pills on your own"},
  {a: 137.30, b: 139.50, ov: 'title', ss: 0, src: 'B13', t: "Often no symptoms", t2: "high BP stays silent", qr: true},
  {a: 139.50, b: 141.60, ov: 'title', ss: 0, src: 'V:4684304', t: "Villages of Maharashtra", t2: "one large study"},
  {a: 141.60, b: 143.90, ov: 'none', ss: 0, src: 'D:third'},
  {a: 143.90, b: 146.80, ov: 'title', ss: 0, src: 'B14', t: "Check it", t2: "but check it right", sub: true},
  {a: 146.80, b: 152.50, ov: 'none', ss: 0, src: 'D:n180'},
  {a: 152.50, b: 155.00, ov: 'none', ss: 0, src: 'D:ring1'},
  {a: 155.00, b: 158.10, ov: 'title', ss: 0, src: 'B15', t: "Still that high?", t2: "speak to a doctor at once"},
  {a: 158.10, b: 161.50, ov: 'title', ss: 0, src: 'V:8774547', t: "Chest pain?", t2: "or short of breath"},
  {a: 161.50, b: 166.20, ov: 'title', ss: 0, src: 'B16', t: "Numb arm or leg?", t2: "trouble speaking or seeing"},
  {a: 166.20, b: 169.30, ov: 'title', ss: 0, src: 'V:8944419', t: "Call 108", t2: "go to hospital now"},
  {a: 169.30, b: 172.20, ov: 'title', ss: 0, src: 'B17', t: "Check your elders", t2: "today, the right way", qr: true},
  {a: 172.20, b: 175.30, ov: 'none', ss: 0, src: 'D:comment'},
  {a: 175.30, b: 178.20, ov: 'title', ss: 0, src: 'B18', t: "Send it", t2: "to your family group", sub: true},
  {a: 178.20, b: 183.40, ov: 'end2', ss: 0, src: 'DX'},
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

const Diagram: React.FC<{kind: string; f: number}> = ({kind, f}) => {
  const r = (n: number) => { const x = Math.sin(n * 91.7) * 43758.5453; return x - Math.floor(x); };
  if (kind === 'kid') { const k = interpolate(f, [4, 34], [0, 1], clamp); return (<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}><defs><radialGradient id="kg" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#ff9a8a" /><stop offset="1" stopColor="#8f1f2c" /></radialGradient></defs><rect width="1920" height="1080" fill="#071018" />{[-1, 1].map((d) => <g key={d} transform={`translate(${1370 + d * 250} 560) scale(${1.45 * d * (1 + 0.04 * Math.sin(f / 6))} ${1.45 * (1 + 0.04 * Math.sin(f / 6))})`}><path d="M20 -230 C160 -230 190 -60 170 60 C150 210 60 270 -20 230 C-80 190 -60 110 -20 60 C10 20 10 -20 -20 -60 C-70 -130 -60 -225 20 -230 Z" fill="url(#kg)" /><path d="M20 -230 C160 -230 190 -60 170 60 C150 210 60 270 -20 230 C-80 190 -60 110 -20 60 C10 20 10 -20 -20 -60 C-70 -130 -60 -225 20 -230 Z" fill="#59606b" opacity={0.75 * k} />{Array.from({length: 9}, (_, i) => <circle key={i} cx={40 + r(i) * 90} cy={-170 + i * 42} r={13 * k} fill="#fff" />)}</g>)}</svg>); }
  if (kind === 'pack' || kind === 'strip') { const st = kind === 'strip'; const rows = ['How many IU?', 'How often?', 'When to stop?']; const at = [4, 42, 78]; return (<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}><defs><linearGradient id="fo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eef1f5" /><stop offset=".5" stopColor="#aab2bd" /><stop offset="1" stopColor="#dfe4ea" /></linearGradient></defs><rect width="1920" height="1080" fill="#0c1a22" /><g transform={`translate(${st ? 1430 : 1400} 545) rotate(${-6 + 2 * Math.sin(f / 20)})`}><rect x="-330" y="-330" width="660" height="660" rx="36" fill="url(#fo)" />{[0, 1, 2, 3].map((i) => <rect key={i} x={i % 2 ? 40 : -260} y={i < 2 ? -280 : 130} width="220" height="140" rx="70" fill="#f0b43c" stroke="#fff" strokeWidth="6" />)}<rect x="-290" y="-105" width="580" height="200" rx="16" fill="#fff" /><text y="-25" textAnchor="middle" fontSize="56" fontWeight="700" fill="#14151a" fontFamily={SG}>Vitamin D3</text><text y="62" textAnchor="middle" fontSize="80" fontWeight="800" fill="#d61f30" fontFamily={SG}>60,000 IU</text></g>{st && rows.map((x, i) => { const a = sp(f, at[i]); return <g key={x} opacity={a} transform={`translate(${100 - 60 * (1 - a)} ${330 + i * 180})`}><circle cx="55" cy="0" r="55" fill="#ffd36e" /><text x="55" y="26" textAnchor="middle" fontSize="72" fontWeight="800" fill="#14151a" fontFamily={SG}>{i + 1}</text><text x="150" y="30" fontSize="92" fontWeight="700" fill="#fff" fontFamily={SG}>{x}</text></g>; })}</svg>); }
  if (kind === 'skin') return (<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}><rect width="1920" height="1080" fill="#16242e" /><circle cx="1500" cy="190" r={120 + 6 * Math.sin(f / 8)} fill="#ffc94d" />{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={1430 + i * 35} y1="330" x2={1130 + i * 170} y2="640" stroke="#ffc94d" strokeWidth="14" strokeDasharray="40 26" strokeDashoffset={-f * 4} opacity=".8" />)}<rect x="820" y="650" width="1100" height="90" fill="#d99a6c" /><rect x="820" y="740" width="1100" height="150" fill="#b8714a" /><rect x="820" y="890" width="1100" height="190" fill="#e8b85a" />{Array.from({length: 7}, (_, i) => <circle key={i} cx={940 + i * 130} cy="815" r={30 * sp(f, 8 + i * 5)} fill="#ffe28a" />)}<g opacity={sp(f, 55)}><rect x="1130" y="765" width="480" height="100" rx="50" fill="#1f7a4d" /><text x="1370" y="834" textAnchor="middle" fontSize="58" fontWeight="700" fill="#fff" fontFamily={SG}>enough, stop</text></g></svg>);
  if (kind === 'grid3' || kind === 'grid5') { const g = kind === 'grid3' ? ['BG1', 'BG1', 'BG1'] : ['BG1', 'BG1', 'BG1', 'BG1', 'BG1']; const five = g.length === 5; return (<AbsoluteFill style={{background: 'radial-gradient(ellipse at 70% 45%, #2a2018 0%, #0d0b0a 75%)'}}>{g.map((n, i) => { const a = sp(f, i * 4); const row = Math.floor(i / 2); const x = five && i === 4 ? 1100 : 860 + (i % 2) * 490; const h = five ? 270 : 330; return <div key={n} style={{position: 'absolute', left: x, top: (five ? 130 : 190) + row * (h + 20), width: 470, height: h, borderRadius: 24, overflow: 'hidden', border: `3px solid ${GOLD}`, opacity: a, transform: `scale(${0.7 + 0.3 * a})`, boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}><Img src={staticFile(`bp/${n}.jpg`)} style={{width: '125%', height: '125%', objectFit: 'cover', objectPosition: '85% 50%', marginLeft: '-20%'}} /><div style={{position: 'absolute', left: 14, top: 12, width: 60, height: 60, borderRadius: 30, background: GOLD2, color: '#14151a', fontFamily: SG, fontWeight: 800, fontSize: 38, display: 'grid', placeItems: 'center'}}>{i + 1}</div></div>; })}</AbsoluteFill>); }
  if (kind === 'limit') { const n = Math.round(interpolate(f, [20, 85], [1, 12500], {...clamp, easing: Easing.in(Easing.cubic)})); const h = interpolate(f, [20, 85], [4, 760], {...clamp, easing: Easing.in(Easing.cubic)}); return (<AbsoluteFill style={{background: 'radial-gradient(ellipse at 70% 45%, #2a1416 0%, #0b0708 75%)'}}><div style={{position: 'absolute', left: 90, top: 230, ...txt, fontSize: 100}}>Mercury level<div style={{fontSize: 210, color: '#ff6b6b', lineHeight: 1.05}}>{n.toLocaleString('en-IN')}x</div><div style={{fontSize: 70, color: GOLD2}}>the allowed limit</div></div><div style={{position: 'absolute', left: 1180, bottom: 130, width: 190, height: 6, background: '#7be3a0'}} /><div style={{position: 'absolute', left: 1180, bottom: 150, width: 190, textAlign: 'center', fontFamily: SG, fontWeight: 700, fontSize: 40, color: '#7be3a0'}}>Limit<br />1 ppm</div><div style={{position: 'absolute', left: 1500, bottom: 130, width: 230, height: h, borderRadius: '16px 16px 0 0', background: 'linear-gradient(100deg, #7d8792, #f4f7fa 40%, #9aa4ae)', boxShadow: '0 0 70px rgba(255,90,90,.5)'}} /><div style={{position: 'absolute', left: 1440, bottom: 70, width: 350, textAlign: 'center', fontFamily: SG, fontWeight: 700, fontSize: 40, color: INK}}>This cream</div></AbsoluteFill>); }
  if (kind === 'thirteen') return (<AbsoluteFill style={{overflow: 'hidden', background: '#0b0708'}}><Img src={staticFile('bp/R25.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.2)', filter: 'blur(9px) brightness(.35)'}} /><div style={{position: 'absolute', left: 90, top: 230, ...txt, fontSize: 130, width: 800}}>13 of 15<div style={{fontSize: 74, color: GOLD2}}>used fairness cream</div><div style={{fontSize: 74, color: '#ff8a8a', marginTop: 40, opacity: sp(f, 88)}}>some for only 2 months</div></div><div style={{position: 'absolute', left: 1040, top: 210, display: 'grid', gridTemplateColumns: 'repeat(5, 130px)', gap: 26}}>{Array.from({length: 15}, (_, i) => { const a = sp(f, i * 3); const on = i < 13; return <svg key={i} width="130" height="190" viewBox="0 0 130 190" style={{opacity: a, transform: `scale(${a})`}}><circle cx="65" cy="42" r="36" fill={on ? '#ff6b6b' : '#7d8792'} /><path d="M10 185 C10 110 30 88 65 88 C100 88 120 110 120 185 Z" fill={on ? '#ff6b6b' : '#7d8792'} />{on && <g transform="translate(65 135)"><rect x="-24" y="-14" width="48" height="36" rx="8" fill="#fff" /><rect x="-27" y="-26" width="54" height="14" rx="6" fill="#ffd36e" /></g>}</svg>; })}</div></AbsoluteFill>);
  const bg = (img: string) => <Img src={staticFile(`bp/${img}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.15 + f * 0.0004})`, filter: 'blur(9px) brightness(.36)'}} />;
  const head = (a: string, b2?: string, col = GOLD2) => <div style={{position: 'absolute', left: 90, top: 230, width: 820, ...txt, fontSize: 110, lineHeight: 1.05}}>{a}<div style={{fontSize: 66, color: col, marginTop: 14, opacity: sp(f, 12)}}>{b2}</div></div>;
  const W = '#0b0708';
  const svg = (ch: React.ReactNode) => <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>{ch}</svg>;
  const dark = (img: string) => <><Img src={staticFile(`bp/${img}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.1 + f * 0.0004})`, filter: 'blur(9px) brightness(.34)'}} /></>;
  const monitor = (top: string, low: string, col: string, tag: string, x = 1020) => <div style={{position: 'absolute', left: x, top: 190, width: 740, height: 660, borderRadius: 60, background: 'linear-gradient(160deg,#f7f4ec,#cfcabd)', boxShadow: '0 50px 110px rgba(0,0,0,.65)', padding: 48, transform: `scale(${0.92 + 0.08 * sp(f, 0)})`}}><div style={{height: 440, borderRadius: 26, background: '#10201c', boxShadow: 'inset 0 0 50px #000', color: col, fontFamily: SG, fontWeight: 700, padding: '18px 40px', textAlign: 'right'}}><div style={{fontSize: 190, lineHeight: 1.05, fontVariantNumeric: 'tabular-nums'}}>{top}</div><div style={{fontSize: 150, lineHeight: 1.05, fontVariantNumeric: 'tabular-nums'}}>{low}</div></div><div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 34}}><div style={{fontFamily: SG, fontWeight: 700, fontSize: 40, color: '#3b3a36'}}>{tag}</div><div style={{width: 96, height: 96, borderRadius: 48, background: '#2b6cb0', border: '8px solid #dcd7ca'}} /></div></div>;
  const cnt = (d: number, n: number, a: number, b: number) => Math.round(interpolate(f, [d, d + n], [a, b], clamp));
  if (kind === 'm150') { const a = cnt(4, 34, 60, 150); return (<AbsoluteFill style={{overflow: 'hidden', background: W}}>{dark('BG1')}{head('150?', 'everyone at home panics', '#ff8a8a')}{monitor(String(a), String(cnt(4, 34, 40, 95)), a > 139 ? '#ff6b5e' : '#7dffc0', 'Example reading')}</AbsoluteFill>); }
  if (kind === 'effect') { const rows: [string, number, number][] = [['Full bladder', 33, 95], ['Talking', 19, 195]]; return (<AbsoluteFill style={{overflow: 'hidden', background: W}}>{dark('BG1')}{head('Up to +33 points', 'American Heart Association', '#ff8a8a')}{rows.map(([l, v, d], i) => { const w = interpolate(f, [d, d + 30], [0, v / 33], {...clamp, easing: Easing.out(Easing.cubic)}); return <div key={l} style={{position: 'absolute', left: 960, top: 300 + i * 260, width: 860, opacity: 0.25 + 0.75 * sp(f, d - 6)}}><div style={{fontFamily: SG, fontWeight: 700, fontSize: 52, color: INK, marginBottom: 14}}>{l}</div><div style={{height: 96, borderRadius: 20, background: 'rgba(255,255,255,.1)', position: 'relative'}}><div style={{width: `${w * 78}%`, height: 96, borderRadius: 20, background: i ? '#ffb35a' : '#ff5e5e'}} /><div style={{position: 'absolute', left: `${w * 78 + 2}%`, top: 6, ...txt, fontSize: 76}}>+{Math.round(w * 33)}</div></div></div>; })}<div style={{position: 'absolute', left: 960, top: 830, fontFamily: SG, fontSize: 36, color: INK, opacity: 0.8}}>highest effect seen, not in everyone</div></AbsoluteFill>); }
  if (kind === 'three') { const at = [27, 60, 122]; return (<AbsoluteFill style={{overflow: 'hidden', background: W}}>{dark('BG1')}{head('In this video', 'keep a diary ready')}{['7 common mistakes', 'The right way to check', 'The number for hospital'].map((x, i) => { const k = sp(f, at[i]); return <div key={x} style={{position: 'absolute', left: 930, top: 230 + i * 205, width: 860, display: 'flex', alignItems: 'center', gap: 34, padding: '34px 40px', borderRadius: 26, background: 'rgba(20,16,14,.82)', border: `3px solid rgba(233,196,106,${0.2 + 0.8 * k})`, opacity: 0.18 + 0.82 * k, transform: `translateX(${(1 - k) * 60}px)`}}><div style={{width: 96, height: 96, borderRadius: 48, background: GOLD2, color: '#14151a', fontFamily: IS, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{i + 1}</div><div style={{fontFamily: SG, fontWeight: 700, fontSize: 50, color: INK}}>{x}</div></div>; })}</AbsoluteFill>); }
  if (kind === 'ring5' || kind === 'ring1') { const five = kind === 'ring5'; const t = interpolate(f, [6, five ? 80 : 100], [0, 1], clamp); const C = 2 * Math.PI * 290; return (<AbsoluteFill style={{overflow: 'hidden', background: W}}>{dark('BG1')}{five ? head('Sit quietly first', 'back supported, no phone') : head('Wait 1 minute', 'then check again')}{svg(<g transform="translate(1390 530) rotate(-90)"><circle r="290" fill="rgba(0,0,0,.35)" stroke="rgba(255,255,255,.14)" strokeWidth="40" /><circle r="290" fill="none" stroke={five ? '#7be3a0' : '#ffb35a'} strokeWidth="40" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - t)} /></g>)}<div style={{position: 'absolute', left: 1140, top: 400, width: 500, textAlign: 'center', ...txt, fontSize: 170, lineHeight: 1}}>{five ? `${Math.floor(t * 5)}` : `${Math.round(t * 60)}`}<div style={{fontSize: 60, color: GOLD2}}>{five ? 'of 5 minutes' : 'seconds'}</div></div></AbsoluteFill>); }
  if (kind === 'week') return (<AbsoluteFill style={{overflow: 'hidden', background: W}}>{dark('BG1')}{head('7 days', 'morning and evening')}<div style={{position: 'absolute', left: 930, top: 210, width: 880, background: '#fbf7ec', borderRadius: 22, padding: '34px 40px', fontFamily: SG, color: '#14151a', boxShadow: '0 40px 90px rgba(0,0,0,.6)'}}><div style={{display: 'grid', gridTemplateColumns: '230px 1fr 1fr', fontWeight: 800, fontSize: 34, borderBottom: '4px solid #14151a', paddingBottom: 10}}><span>BP DIARY</span><span>Morning</span><span>Evening</span></div>{Array.from({length: 7}, (_, i) => { const skip = i === 0 ? sp(f, 130) : 0; return <div key={i} style={{display: 'grid', gridTemplateColumns: '230px 1fr 1fr', fontSize: 38, fontWeight: 700, padding: '9px 0', borderBottom: '2px solid #ddd6c4', position: 'relative', opacity: 1 - 0.55 * skip}}><span>Day {i + 1}</span>{[0, 1].map((j) => <span key={j} style={{color: '#1f7a4d', opacity: sp(f, 8 + i * 9 + j * 4)}}>✓ 2 readings</span>)}<div style={{position: 'absolute', left: 0, top: 32, height: 6, width: `${skip * 100}%`, background: '#d61f30'}} /></div>; })}<div style={{fontSize: 32, color: '#d61f30', fontWeight: 700, marginTop: 14, opacity: sp(f, 130 + 8)}}>Leave out day 1 from the average</div></div></AbsoluteFill>);
  if (kind === 'n135') return (<AbsoluteFill style={{overflow: 'hidden', background: W}}>{dark('BG1')}{head('Home average', 'this or more: show the doctor')}{monitor('135', '85', '#ffc35a', 'Average of 7 days')}</AbsoluteFill>);
  if (kind === 'n180') { const p = 0.5 + 0.5 * Math.sin(f / 5); return (<AbsoluteFill style={{overflow: 'hidden', background: W}}>{dark('BG1')}<AbsoluteFill style={{background: `radial-gradient(circle at 72% 50%, rgba(214,31,48,${0.25 + 0.25 * p}), rgba(0,0,0,0) 60%)`}} />{head('Above 180/120?', 'do not panic', '#ff8a8a')}{monitor(String(cnt(20, 40, 150, 182)), String(cnt(20, 40, 95, 122)), '#ff6b5e', 'Too high')}</AbsoluteFill>); }
  if (kind === 'third') return (<AbsoluteFill style={{overflow: 'hidden', background: W}}>{dark('BG1')}{head('Nearly 1 in 3', 'had high BP')}{svg(<>{[0, 1, 2].map((i) => { const u = i === 1 && f > 40; return <g key={i} transform={`translate(${1090 + i * 290} 300) scale(${4.4 * sp(f, i * 6)})`}><circle cx="0" cy="16" r="16" fill={u ? '#ff6b6b' : '#e8dfc8'} /><path d="M-30 118 V64 C-30 44 -18 38 0 38 C18 38 30 44 30 64 V118 Z" fill={u ? '#ff6b6b' : '#e8dfc8'} /></g>; })}</>)}<div style={{position: 'absolute', left: 960, top: 860, width: 860, textAlign: 'center', fontFamily: SG, fontSize: 34, color: INK, opacity: 0.85}}>31% of about 40,000 villagers, Barshi, Maharashtra</div></AbsoluteFill>);
  if (kind === 'clinic') return (<AbsoluteFill style={{overflow: 'hidden', background: W}}>{dark('BG1')}{head('Only high at the clinic?', 'nerves can do that')}{[['At the clinic', 152, '#ff6b6b', 10], ['At home', 128, '#7be3a0', 70]].map(([l, v, c, d], i) => { const h = Number(v) * 3.4 * sp(f, Number(d)); return <div key={String(l)}><div style={{position: 'absolute', left: 1080 + i * 380, top: 850 - h, width: 250, height: h, borderRadius: 18, background: String(c)}} /><div style={{position: 'absolute', left: 1080 + i * 380, top: 860 - h, width: 250, textAlign: 'center', fontFamily: SG, fontWeight: 800, fontSize: 90, color: '#14151a', opacity: sp(f, Number(d) + 8)}}>{v}</div><div style={{position: 'absolute', left: 1040 + i * 380, top: 865, width: 330, textAlign: 'center', fontFamily: SG, fontWeight: 700, fontSize: 40, color: INK}}>{l}</div></div>; })}<div style={{position: 'absolute', left: 1080, top: 940, fontFamily: SG, fontSize: 32, color: INK, opacity: 0.8}}>Example readings</div></AbsoluteFill>);
  if (kind === 'arm65') { const h = (dd: number, v: number) => v * interpolate(f, [dd, dd + 30], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}); return (<AbsoluteFill style={{overflow: 'hidden', background: W}}>{dark('BG1')}{head('+6.5 points', 'Johns Hopkins study, 133 adults', '#ff8a8a')}{svg(<><line x1="1040" y1="860" x2="1800" y2="860" stroke="#fff" strokeOpacity=".5" strokeWidth="4" /><rect x="1110" y={860 - h(4, 440)} width="240" height={h(4, 440)} rx="14" fill="#7be3a0" /><rect x="1490" y={860 - h(40, 560)} width="240" height={h(40, 560)} rx="14" fill="#ff6b6b" /><line x1="1110" y1="420" x2="1760" y2="420" stroke="#7be3a0" strokeDasharray="14 12" strokeWidth="4" opacity={sp(f, 60)} /></>)}{[['On the table', 1070, 4], ['Hanging down', 1450, 40]].map(([l, x, dd]) => <div key={String(l)} style={{position: 'absolute', left: Number(x), top: 880, width: 320, textAlign: 'center', fontFamily: SG, fontWeight: 700, fontSize: 40, color: INK, opacity: sp(f, Number(dd))}}>{l}</div>)}<div style={{position: 'absolute', left: 1490, top: 190, width: 240, textAlign: 'center', ...txt, fontSize: 84, color: '#ff8a8a', opacity: sp(f, 66)}}>+6.5</div><div style={{position: 'absolute', left: 1040, top: 945, fontFamily: SG, fontSize: 28, color: INK, opacity: 0.7}}>Bars not to scale</div></AbsoluteFill>); }
  if (kind === 'twice') return (<AbsoluteFill style={{overflow: 'hidden', background: W}}>{dark('BG1')}{head('Check twice', '1 minute apart')}{['1st', '2nd'].map((l, i) => { const k = sp(f, 4 + i * 26); return <div key={l} style={{position: 'absolute', left: 940 + i * 460, top: 300, width: 400, borderRadius: 40, background: 'linear-gradient(160deg,#f7f4ec,#cfcabd)', padding: 30, opacity: k, transform: `translateY(${(1 - k) * 60}px)`, boxShadow: '0 40px 90px rgba(0,0,0,.6)'}}><div style={{borderRadius: 20, background: '#10201c', color: '#7dffc0', fontFamily: SG, fontWeight: 700, fontSize: 110, lineHeight: 1.1, textAlign: 'center', padding: '20px 0'}}>{i ? '126' : '130'}<br />{i ? '80' : '82'}</div><div style={{fontFamily: SG, fontWeight: 800, fontSize: 44, color: '#3b3a36', textAlign: 'center', marginTop: 20}}>{l} reading</div></div>; })}<div style={{position: 'absolute', left: 940, top: 760, fontFamily: SG, fontSize: 32, color: INK, opacity: 0.8}}>Example readings</div></AbsoluteFill>);
  if (kind === 'comment') { const t = 'I used to make mistake no. __'; return (<AbsoluteFill style={{overflow: 'hidden', background: W}}>{dark('BG1')}{head('Tell us', 'which mistake was yours?')}<div style={{position: 'absolute', left: 940, top: 380, width: 870, borderRadius: 36, background: '#1d1a19', border: '3px solid rgba(233,196,106,.6)', padding: '44px 48px', boxShadow: '0 40px 90px rgba(0,0,0,.6)'}}><div style={{fontFamily: SG, fontWeight: 700, fontSize: 36, color: GOLD2, marginBottom: 20}}>Comments</div><div style={{fontFamily: SG, fontWeight: 700, fontSize: 52, color: INK, minHeight: 130}}>{t.slice(0, Math.max(0, Math.round((f - 8) / 1.5)))}<span style={{opacity: Math.floor(f / 8) % 2}}>|</span></div></div></AbsoluteFill>); }
  if (kind === 'chat') { const a = sp(f, 4); const b = sp(f, 34); return (<AbsoluteFill style={{background: 'radial-gradient(ellipse at 70% 45%, #123a30 0%, #07120f 75%)'}}><div style={{position: 'absolute', left: 1130, top: 90, width: 560, height: 900, borderRadius: 60, background: '#0c1512', border: '10px solid #2b3a35', boxShadow: '0 40px 90px rgba(0,0,0,.7)', transform: `translateY(${(1 - a) * 300}px) rotate(3deg)`, overflow: 'hidden'}}><div style={{background: '#1f7a4d', color: '#fff', fontFamily: SG, fontWeight: 700, fontSize: 40, padding: '40px 36px 24px'}}>Family group</div><div style={{margin: '50px 24px 0 60px', borderRadius: 24, background: '#17513a', padding: 14, opacity: b, transform: `scale(${0.6 + 0.4 * b})`, transformOrigin: 'right bottom'}}><Img src={staticFile('bp/K02.jpg')} style={{width: '100%', borderRadius: 16}} /><div style={{color: '#fff', fontFamily: SG, fontWeight: 600, fontSize: 32, padding: '14px 6px'}}>Check your fairness cream</div></div></div></AbsoluteFill>); }
  if (['stop','credit','allergy','pct','mkb','four','call','ten','worse','risk','share','left','other','drop','five','vessel','lungs','stop2','asp','wave','count','eight','three','liver'].includes(kind)) {
    const k = interpolate(f, [4, 45], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
    const big: Record<string, string> = {stop: 'STOP', credit: '\u2713', allergy: '!', mkb: '\u211e', four: '4', five: '5', eight: '8', three: '3', stop2: '?', call: '108', ten: '10', worse: '', risk: '', share: '\u2197', pct: ''};
    return (<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
      <rect width="1920" height="1080" fill="#071018" />
      {kind === 'wave' ? <path d={'M760 540 ' + Array.from({length: 24}, (_, i) => `L${800 + i * 44} ${540 + (i % 2 ? 1 : -1) * (60 + 180 * Math.abs(Math.sin(i * 0.7 + f / 4)))}`).join(' ')} fill="none" stroke="#ff6b5a" strokeWidth="20" strokeLinejoin="round" />
      : kind === 'count' ? <g transform="translate(1360 540)"><circle r="270" fill="none" stroke="#33415c" strokeWidth="34" /><circle r="270" fill="none" stroke="#4fd1c5" strokeWidth="34" strokeDasharray="1696" strokeDashoffset={1696 * (1 - (f % 120) / 120)} transform="rotate(-90)" /><text y="40" textAnchor="middle" fontSize="120" fontWeight="bold" fill="#fff" fontFamily="sans-serif">1 min</text></g>
      : kind === 'liver' ? <g transform={`translate(1360 540) scale(${1 + 0.05 * Math.sin(f / 5)})`}><path d="M-330 -90 C-250 -230 120 -220 340 -150 C330 -10 200 40 60 60 C-40 190 -200 250 -290 170 C-360 100 -360 -20 -330 -90 Z" fill="#a8453a" /><text y="330" textAnchor="middle" fontSize="60" fill="#ffd36e" fontFamily="sans-serif">liver</text></g>
      : kind === 'vessel' ? <g transform="translate(1360 540)"><rect x="-420" y={-190 + 110 * k} width="840" height={380 - 220 * k} fill="#5a1620" />{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={-360 + ((f * (4 + 5 * k) + i * 170) % 760)} cy={(i % 2) * 50 - 25} rx="44" ry="30" fill="#e8434f" />)}<rect x="-420" y={-250 + 110 * k} width="840" height="60" fill="#c2545f" /><rect x="-420" y={190 - 110 * k} width="840" height="60" fill="#c2545f" /></g>
      : kind === 'lungs' ? <g transform={`translate(1360 540) scale(${1 + 0.09 * Math.sin(f / 3)})`}><path d="M-40 -220 C-260 -200 -320 60 -290 240 C-200 300 -40 260 -40 160 Z" fill="#e88a94" /><path d="M40 -220 C260 -200 320 60 290 240 C200 300 40 260 40 160 Z" fill="#e88a94" /><rect x="-22" y="-330" width="44" height="240" rx="20" fill="#c2545f" /></g>
      : kind === 'asp' ? <g transform="translate(1360 540)"><circle r={200 + 8 * Math.sin(f / 7)} fill="#f2f2f2" /><rect x="-190" y="-10" width="380" height="20" fill="#c9c9c9" /><text y="330" textAnchor="middle" fontSize="60" fill="#ffd36e" fontFamily="sans-serif">ask first</text></g>
      : kind === 'left' ? <g>{[0, 1, 2, 3].map((i) => <Cap key={i} x={1150 + (i % 2) * 300} y={360 + Math.floor(i / 2) * 200 + 14 * Math.sin(f / 10 + i)} r={-30 + i * 17} />)}<text x="1300" y="820" textAnchor="middle" fontSize="60" fill="#ffd36e" fontFamily="sans-serif">last time's leftovers</text></g>
      : kind === 'other' ? <g>{[1050, 1620].map((x, i) => <g key={i}><circle cx={x} cy={430} r="90" fill="#e8a23a" /><rect x={x - 130} y="540" width="260" height="250" rx="90" fill="#e8a23a" /></g>)}<circle cx="1335" cy="560" r={55 + 12 * Math.sin(f / 5)} fill="#e8434f" /></g>
      : kind === 'drop' ? <g transform="translate(1350 540)"><clipPath id="drp"><path d="M0 -330 C120 -140 230 0 230 110 A230 230 0 1 1 -230 110 C-230 0 -120 -140 0 -330 Z" /></clipPath><path d="M0 -330 C120 -140 230 0 230 110 A230 230 0 1 1 -230 110 C-230 0 -120 -140 0 -330 Z" fill="#1d3440" /><rect x="-240" y={-330 + 560 * k} width="480" height="700" fill="#3aa0e8" clipPath="url(#drp)" /></g>
      : kind === 'pct' ? Array.from({length: 100}, (_, i) => <circle key={i} cx={1080 + (i % 10) * 70} cy={230 + Math.floor(i / 10) * 70} r={i < Math.round(18 * k) ? 25 + 7 * Math.sin(f / 6 + i) : 25} fill={i < Math.round(18 * k) ? '#5fd38d' : '#7a1f2b'} />)
      : kind === 'worse' ? <path d="M760 420 Q1000 900 1180 800 Q1380 640 1760 280" fill="none" stroke="#ff6b5a" strokeWidth="22" strokeDasharray="1700" strokeDashoffset={1700 * (1 - k)} />
      : kind === 'risk' ? [['child', 1000, 90], ['elderly', 1300, 120], ['ill', 1600, 120]].map(([n, x, h], i) => <g key={i} opacity={sp(f, i * 8)}><circle cx={x as number} cy={760 - (h as number) * 2.2} r={(h as number) * 0.55} fill="#e8a23a" /><rect x={(x as number) - (h as number) * 0.7} y={760 - (h as number) * 1.5} width={(h as number) * 1.4} height={(h as number) * 1.5} rx="50" fill="#e8a23a" /><text x={x as number} y="840" textAnchor="middle" fontSize="48" fill="#fff" fontFamily="sans-serif">{n}</text></g>)
      : <g transform={`translate(1340 560) scale(${0.6 + 0.4 * k})`}><circle r={300 + 10 * Math.sin(f / 7)} fill={kind === 'credit' || kind === 'share' ? '#14563a' : '#7a1f2b'} /><text y="75" textAnchor="middle" fontSize={kind === 'stop' || kind === 'call' ? 210 : 260} fontWeight="800" fill="#fff" fontFamily="sans-serif">{big[kind]}</text></g>}
      {kind === 'ten' && <text x="1340" y="960" textAnchor="middle" fontSize="60" fill="#ffd36e" fontFamily="sans-serif">days</text>}
    </svg>);
  }
  if (kind.startsWith('age')) {
    const lim = kind === 'age5' ? 5 : kind === 'age1' ? 1 : 2;
    const k = interpolate(f, [6, 40], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
    return (<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
      <rect width="1920" height="1080" fill="#071018" />
      {[0, 1, 2, 3, 4, 5].map((i) => { const on = i < lim; const a = sp(f, i * 4); return <g key={i} transform={`translate(${250 + i * 250} 760)`} opacity={a}><circle r={62 + (on ? 8 * Math.sin(f / 8 + i) : 0)} fill={on ? (kind === 'age5' && i >= 2 ? '#e8a23a' : '#d61f30') : '#1d3440'} /><text y="22" textAnchor="middle" fontSize="62" fontWeight="700" fill="#fff" fontFamily="sans-serif">{i}</text></g>; })}
      <rect x="190" y="880" width={(lim * 250) * k} height="18" rx="9" fill="#ff6b5a" />
      <text x="190" y="960" fontSize="44" fill="#ffd36e" fontFamily="sans-serif">age in years</text>
    </svg>);
  }
  if (kind === 'bp') {
    const k = interpolate(f, [8, 90], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
    const ang = Math.PI * (1 - (0.35 + 0.5 * k)); const half = 130 - 62 * k;
    return (<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
      <rect width="1920" height="1080" fill="#071018" />
      <path d={`M760,${700 - half} C1100,${700 - half} 1500,${700 - half} 1920,${700 - half}`} stroke="#c9434f" strokeWidth="34" fill="none" />
      <path d={`M760,${700 + half} C1100,${700 + half} 1500,${700 + half} 1920,${700 + half}`} stroke="#c9434f" strokeWidth="34" fill="none" />
      {Array.from({length: 26}).map((_, i) => <ellipse key={i} cx={760 + ((r(i) * 1200 + f * (7 + 9 * k)) % 1200)} cy={700 + (r(i + 7) - 0.5) * (half * 1.5)} rx="24" ry="16" fill="#e8525f" opacity=".9" />)}
      <path d="M1100,400 A260,260 0 0 1 1620,400" stroke="#24333d" strokeWidth="40" fill="none" />
      <path d="M1100,400 A260,260 0 0 1 1620,400" stroke="#ff6b5a" strokeWidth="40" fill="none" strokeDasharray={`${817 * (0.35 + 0.5 * k)} 900`} />
      <line x1="1360" y1="400" x2={1360 + Math.cos(ang) * 210} y2={400 - Math.sin(ang) * 210} stroke="#fff" strokeWidth="14" strokeLinecap="round" />
      <text x="1360" y="470" textAnchor="middle" fill="#ffd36e" fontSize="56" fontWeight="700" fontFamily="sans-serif">BP ▲</text>
    </svg>);
  }
  if (kind === 'blood') {
    const k = interpolate(f, [10, 100], [0, 1], clamp);
    return (<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
      <rect width="1920" height="1080" fill="#071018" />
      <rect x="0" y="560" width="1920" height="330" fill="#5a1520" />
      <rect x="0" y="540" width="1920" height="24" fill="#c9434f" /><rect x="0" y="886" width="1920" height="24" fill="#c9434f" />
      {Array.from({length: 90}).map((_, i) => <ellipse key={i} cx={(r(i) * 2000 + f * (11 - 8 * k) * (0.6 + r(i + 2))) % 2000 - 40} cy={590 + r(i + 5) * 270} rx="30" ry="19" fill={i % 3 ? '#e8525f' : '#b82f3e'} opacity={i < 40 ? 0.95 : k} />)}
      <path d="M1500,120 C1500,120 1400,260 1400,330 a100,100 0 0 0 200,0 C1600,260 1500,120 1500,120Z" fill="#48b8e8" opacity={1 - 0.75 * k} />
      <text x="1500" y="500" textAnchor="middle" fill="#ffd36e" fontSize="52" fontWeight="700" fontFamily="sans-serif">water ▼</text>
    </svg>);
  }
  const grow = interpolate(f, [30, 60], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const dead = interpolate(f, [60, 140], [0, 1], clamp);
  return (<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
    <rect width="1920" height="1080" fill="#061019" />
    <g transform={`translate(1330 560) scale(${1.02 + 0.05 * Math.sin(f / 18)})`}>
      <path d="M-420,40 C-470,-190 -280,-330 -110,-300 C-20,-400 230,-370 300,-250 C450,-220 490,-20 390,90 C420,230 260,310 140,270 C80,350 -80,340 -120,270 C-270,330 -440,200 -420,40Z" fill="#12313f" stroke="#7fe3d6" strokeWidth="6" />
      {['M-300,-60 C-200,-180 -80,-60 20,-160', 'M-260,120 C-120,40 -40,180 90,110', 'M60,-280 C40,-180 180,-170 170,-80', 'M150,200 C220,120 300,160 350,60'].map((d) => <path key={d} d={d} stroke="#2b6274" strokeWidth="14" fill="none" strokeLinecap="round" />)}
      <circle cx="200" cy="-90" r={190 * dead} fill="#6b7079" opacity=".75" />
      <path d="M-200,330 C-140,190 -110,80 10,10 C90,-40 160,-80 270,-130 M10,10 C90,40 180,70 300,40 M-110,110 C-180,30 -260,0 -330,-20" stroke="#e8525f" strokeWidth="26" fill="none" strokeLinecap="round" />
      {Array.from({length: 18}).map((_, i) => { const t = ((i / 18) + f / 90) % 1; const x = -200 + 210 * t; const y = 330 - 320 * t; return <circle key={i} cx={x} cy={y} r="8" fill="#ffd0d4" />; })}
      <circle cx="80" cy="-33" r={34 * grow} fill="#3b0a10" stroke="#ffd36e" strokeWidth="6" />
    </g>
  </svg>);
};

const Fast: React.FC<{f: number; s: Shot}> = ({f, s}) => {
  const L = ['F', 'A', 'S', 'T'];
  return (<div style={{position: 'absolute', left: 100, top: s.n ? 250 : 380}}>
    <div style={{display: 'flex', gap: 26, marginLeft: s.n ? 0 : 340}}>{L.map((c, i) => { const on = !s.n || s.n === i + 1; const a = sp(f, i * 5); return <div key={c} style={{width: s.n ? 110 : 220, height: s.n ? 110 : 250, borderRadius: 26, display: 'grid', placeItems: 'center', fontFamily: SG, fontWeight: 800, fontSize: s.n ? 70 : 170, background: on ? '#d61f30' : 'rgba(255,255,255,.12)', color: '#fff', transform: `scale(${a * (on && s.n ? 1.12 : 1)})`, boxShadow: '0 14px 40px rgba(0,0,0,.5)'}}>{c}</div>; })}</div>
    {s.n ? <><div style={{...txt, fontSize: 190, marginTop: 40, opacity: sp(f, 8)}}>{s.t}</div><div style={{...txt, fontSize: 62, color: GOLD2, maxWidth: 900, opacity: sp(f, 16)}}>{s.t2}</div></> : null}
  </div>);
};

const Clock: React.FC<{f: number; s: Shot}> = ({f, s}) => {
  const k = interpolate(f, [6, 100], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  return (<div style={{position: 'absolute', inset: 0, textAlign: 'center'}}>
    <svg width="460" height="460" viewBox="0 0 460 460" style={{position: 'absolute', left: 730, top: 170}}>
      <circle cx="230" cy="230" r="200" fill="rgba(5,9,12,.7)" stroke="#24333d" strokeWidth="30" />
      <circle cx="230" cy="230" r="200" fill="none" stroke="#ff6b5a" strokeWidth="30" strokeDasharray={`${1256 * 0.375 * k} 1300`} transform="rotate(-90 230 230)" />
      <line x1="230" y1="230" x2={230 + Math.sin(k * 0.375 * Math.PI * 2) * 160} y2={230 - Math.cos(k * 0.375 * Math.PI * 2) * 160} stroke="#fff" strokeWidth="12" strokeLinecap="round" />
    </svg>
    <div style={{...txt, position: 'absolute', width: '100%', top: 660, fontSize: 150}}>{s.t}</div>
    <div style={{...txt, position: 'absolute', width: '100%', top: 850, fontSize: 56, color: GOLD2}}>{s.t2}</div>
  </div>);
};

const Overlay: React.FC<{s: Shot; f: number}> = ({s, f}) => {
  switch (s.ov) {
    case 'hex': case 'hex3': return <HexOv f={f} s={s} />;
    case 'list': return <ListOv f={f} hot={s.t === 'hot'} />;
    case 'calc': return <Calc f={f} s={s} />;
    case 'hook': return <Title f={f} t={s.t} t2={s.t2} size={190} red />;
    case 'title': return <Title f={f} t={s.t} t2={s.t2} size={110} />;
    case 'big': return <Big f={f} t={s.t ?? ''} />;
    case 'chips': return <Chips f={f} t={s.t} t2={s.t2} />;
    case 'count': return <Count f={f} t={s.t} t2={s.t2} size={200} />;
    case 'dots': return <Dots f={f} t={s.t} t2={s.t2} />;
    case 'dates': return <Dates f={f} t={s.t} t2={s.t2} />;
    case 'chain': return <Chain f={f} />;
    case 'check': return <Check f={f} />;
    case 'incub': return <Incub f={f} />;
    case 'levels': return <Levels f={f} />;
    case 'step': return <Step f={f} n={s.n} t={s.t} t2={s.t2} lb={s.lb} />;
    case 'note': return <Note f={f} t={s.t} t2={s.t2} />;
    case 'fast': return <Fast f={f} s={s} />;
    case 'clock': return <Clock f={f} s={s} />;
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

const Anim: React.FC<{src: string; f: number}> = ({src, f}) => {
  const bead = (x: number, y: number, r: number, o = 1, key: any = 0) => <circle key={key} cx={x} cy={y} r={r} fill="url(#hg)" opacity={o} />;
  const glow = (x: number, y: number, r: number, c: string, sp0 = 6) => <circle cx={x} cy={y} r={r * (1 + 0.12 * Math.sin(f / sp0))} fill={c} opacity={0.35 + 0.3 * Math.sin(f / sp0)} filter="url(#bl)" />;
  const loop = (i: number, n: number, d: number) => ((f + (i * d) / n) % d) / d;
  const pt = (p: number[][], t: number) => { const k = Math.min(p.length - 2, Math.floor(t * (p.length - 1))); const u = t * (p.length - 1) - k; return [p[k][0] + (p[k + 1][0] - p[k][0]) * u, p[k][1] + (p[k + 1][1] - p[k][1]) * u]; };
  let c: React.ReactNode = null;
  const ring = (x: number, y: number, r: number, col: string, n = 2, d = 50) => Array.from({length: n}, (_, i) => <circle key={'r' + i} cx={x} cy={y} r={r * (0.5 + loop(i, n, d))} fill="none" stroke={col} strokeWidth="6" opacity={0.8 * (1 - loop(i, n, d))} />);
  const flow = (p: number[][], n: number, d: number, r: number, col = '#ff5a4a', jit = 26) => Array.from({length: n}, (_, i) => { const q = pt(p, loop(i, n, d)); return <circle key={'q' + i} cx={q[0] + jit * Math.sin(i * 2.7)} cy={q[1] + jit * Math.cos(i * 3.9)} r={r} fill={col} opacity={0.75} />; });
  if (src === 'K06') c = <>{flow([[1454, 173], [1430, 380], [1390, 560], [1345, 760], [1325, 925]], 14, 40, 11)}{glow(1105, 545, 150, '#ff9a6a')}{glow(1640, 545, 150, '#ff9a6a')}</>;
  if (src === 'K07') c = <>{flow([[780, 1070], [930, 840], [1110, 640], [1400, 440], [1690, 350]], 16, 60, 13, '#ffd24a', 60)}</>;
  if (src === 'K08') c = <>{flow([[800, 550], [1000, 555], [1190, 565]], 10, 110, 12, '#ff5a4a', 40)}{flow([[1230, 568], [1400, 560]], 2, 90, 9, '#ff5a4a', 6)}{ring(1240, 570, 120, '#ff8a8a')}</>;
  if (src === 'K14') c = <>{glow(1388, 752, 190, '#ff2a2a', 5)}{ring(1388, 752, 230, '#ff6b6b')}</>;
  if (src === 'K04') c = glow(1373, 530, 120, '#ffc04a', 9);
  if (src === 'K16') c = <>{glow(1147, 829, 90, '#ff2a2a', 5)}{ring(1147, 829, 120, '#ff6b6b')}</>;
  if (src === 'BG1') c = ring(1590, 795, 150, '#ffd24a');
  if (src === 'BG1') c = ring(1532, 434, 110, '#ff8a8a');
  if (src === 'BG1') c = ring(1325, 602, 130, '#ff8a8a');
  if (src === 'K24') c = ring(1253, 434, 130, '#7be3a0');
  if (src === 'K25') c = glow(1615, 410, 170, '#7be3a0', 9);
  if (src === 'K31') c = <>{glow(1253, 347, 150, '#7be3a0', 9)}{glow(1590, 347, 150, '#7be3a0', 9)}</>;
  return c ? <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}><defs><radialGradient id="hg" cx="35%" cy="30%"><stop offset="0" stopColor="#fff" /><stop offset=".45" stopColor="#b9c2cb" /><stop offset="1" stopColor="#4a525b" /></radialGradient><filter id="bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="28" /></filter></defs>{c}</svg> : null;
};
const DustFg: React.FC<{f: number}> = ({f}) => {
  const r = (n: number) => { const x = Math.sin(n * 91.7) * 43758.5453; return x - Math.floor(x); };
  const m = (v: number, n: number) => ((v % n) + n) % n;
  return <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, mixBlendMode: 'screen'}}>{Array.from({length: 26}, (_, i) => { const big = i % 5 === 0; const q = big ? 16 + 22 * r(i) : 2 + 3 * r(i); return <circle key={i} cx={m(r(i + 7) * 2000 + f * (big ? 1.5 : 0.5) + 14 * Math.sin(f / 28 + i), 2000) - 40} cy={m(r(i + 3) * 1160 - f * (big ? 1.1 : 0.6), 1160) - 40} r={q} fill="#ffcf8a" opacity={(big ? 0.07 : 0.4) * (0.6 + 0.4 * Math.sin(f / 16 + i * 2))} style={big ? {filter: 'blur(6px)'} : undefined} />; })}</svg>;
};
const Footage: React.FC<{s: Shot; len: number}> = ({s, len}) => {
  const f = useCurrentFrame(); const e = Easing.inOut(Easing.sin)(Math.min(1, f / Math.max(1, len)));
  if (s.src.startsWith('V:')) {
    const file = staticFile(`bp/v${s.src.slice(2)}.mp4`);
    const tall = ['0'].includes(s.src.slice(2));
    const z = 1.02 + 0.06 * e;
    const vid = (st: React.CSSProperties) => <OffthreadVideo src={file} muted style={st} />;
    return (
      <AbsoluteFill style={{background: '#0b0c0f', overflow: 'hidden'}}>
        {tall ? <>
          <AbsoluteFill>{vid({width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(30px) brightness(.5)', transform: 'scale(1.15)'})}</AbsoluteFill>
          <div style={{position: 'absolute', right: 240, top: 0, width: 660, height: 1080, overflow: 'hidden', boxShadow: '0 0 80px rgba(0,0,0,.6)'}}>{vid({width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`})}</div>
        </> : <AbsoluteFill style={{transform: `scale(${z})${['V:0'].includes(s.src) ? ' scaleX(-1)' : ''}`}}>{vid({width: '100%', height: '100%', objectFit: 'cover'})}</AbsoluteFill>}
        <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(11,12,15,.82) 0%, rgba(11,12,15,.45) 45%, rgba(11,12,15,0) 72%)'}} />
      </AbsoluteFill>
    );
  }
  if (s.src.startsWith('D:')) return <Diagram kind={s.src.slice(2)} f={f} />;
  if (s.src === 'X') return (
    <AbsoluteFill>
      <AbsoluteFill style={{overflow: 'hidden', background: '#05090c'}}><Img src={staticFile(`bp/${s.bg}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.22 + 0.08 * e})`, filter: 'blur(5px) brightness(.45) saturate(1.1)'}} /></AbsoluteFill>
      <Backdrop f={f} transparent />
    </AbsoluteFill>
  );
  const k = Math.round(s.a * 10) % 4; // vary the camera move shot to shot
  const punch = len > 4.2 * DR_FPS && f >= len / 2 ? 0.14 : 0;
  const left = false;
  const z = (left ? 0.16 : 0) + (k === 1 ? 1.16 - 0.1 * e : 1.05 + 0.1 * e) + punch * 0.7;
  const x = left ? 0 : k === 2 ? 18 - 36 * e : k === 3 ? -18 + 36 * e : 0;
  return (
    <AbsoluteFill style={{background: '#0b0c0f', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translateX(${x + (s.src === 'R16' ? 7 * Math.sin(f * 1.9) : 0)}px) translateY(${s.src === 'R16' ? 4 * Math.sin(f * 2.7) : 0}px) scale(${z})${s.src === 'DX' ? ' scaleX(-1)' : ''}`, transformOrigin: s.src === 'R5' ? '60% 100%' : s.src === 'DX' ? '50% 50%' : ['B02', 'B12', 'B16'].includes(s.src) ? '70% 0%' : '70% 58%', filter: 'contrast(1.06) saturate(1.05)'}}>{/^[KBME]\d+$/.test(s.src) ? <OffthreadVideo src={staticFile(`bp/p${s.src}.mp4`)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <Img src={staticFile(`bp/${s.src}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />}<Anim src={s.src} f={f} /></AbsoluteFill>
      {s.src === 'R5' && <div style={{position: 'absolute', left: 900, top: 690, width: 420, height: 420, background: 'radial-gradient(circle, rgba(255,60,60,.75), rgba(255,60,60,0) 65%)', mixBlendMode: 'screen', opacity: 0.45 + 0.35 * Math.sin(f / 5)}} />}
      <DustFg f={f + Math.round(s.a * 30)} />
      {LOW.includes(s.src) && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(11,12,15,0) 45%, rgba(11,12,15,.85) 85%)'}} />}
      <AbsoluteFill style={{background: 'linear-gradient(135deg, rgba(255,170,90,.12), rgba(40,150,160,.16))', mixBlendMode: 'soft-light'}} />
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(11,12,15,.8) 0%, rgba(11,12,15,.4) 45%, rgba(11,12,15,0) 70%)', opacity: LOW.includes(s.src) ? 0.35 : 1}} />
    </AbsoluteFill>
  );
};

const Fx: React.FC<{src: string}> = ({src}) => {
  const f = useCurrentFrame();
  const r = (n: number) => { const x = Math.sin(n * 78.233) * 43758.5453; return x - Math.floor(x); };
  if (src.startsWith('D:') || src.startsWith('V:') || src === 'X') return null;
  return (<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
    {Array.from({length: 46}).map((_, i) => { const y = ((r(i + 1) * 1080 - f * (0.5 + r(i) * 1.1)) % 1080 + 1080) % 1080; return <circle key={i} cx={r(i + 4) * 1920 + Math.sin(f / 30 + i) * 22} cy={y} r={1.5 + r(i + 8) * 3.5} fill="#ffe9c4" opacity={0.1 + 0.28 * r(i + 2)} />; })}
    {src === 'none' && [0, 1, 2].map((i) => { const t = ((f + i * 14) % 42) / 42; return <circle key={i} cx="1370" cy="330" r={60 + 170 * t} fill="none" stroke="#7be3a0" strokeWidth="7" opacity={1 - t} />; })}
    <ellipse cx={(f * 9) % 2600 - 340} cy="420" rx="230" ry="760" fill="#fff1d0" opacity="0.06" transform={`rotate(18 ${(f * 9) % 2600 - 340} 420)`} />
  </svg>);
};
const LOW: string[] = [];
const ShotView: React.FC<{s: Shot; len: number}> = ({s, len}) => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [0, 6], [0, 1], clamp);
  const k = interpolate(f, [0, 8], [1, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{opacity: fade, filter: `blur(${k * 6}px)`, transform: `scale(${1 + k * 0.05})`}}>
      <Footage s={s} len={len} />
      <Fx src={s.src} />
      <AbsoluteFill style={LOW.includes(s.src) ? {transform: 'translateY(400px)'} : undefined}><Overlay s={s} f={f} /></AbsoluteFill>
      {s.qr && <AbsoluteFill style={['B13', 'B17'].includes(s.src) ? {transform: 'translate(-1040px, 560px)'} : undefined}><QrAd f={f} /></AbsoluteFill>}
      {s.sub && <div style={{position: 'absolute', right: 70, top: 110, display: 'flex', gap: 16}}><Pill label="Subscribe" icon="🔔" f={f} d={20} hot /><Pill label="Share" icon="↗" f={f} d={30} /></div>}
    </AbsoluteFill>
  );
};

const Frame: React.FC<{s?: Shot}> = ({s}) => {
  const f = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(11,12,15,.6) 0%, rgba(11,12,15,0) 18%, rgba(11,12,15,0) ${s?.src === 'BX' ? 88 : 70}%, rgba(11,12,15,.85) 100%)`}} />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 240px rgba(0,0,0,.5)'}} />
      <Img src={staticFile('emblem.png')} style={{position: 'absolute', left: 60, top: 34, width: 54, height: 76, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.6))'}} />
      <div style={{position: 'absolute', left: 128, top: 58, fontFamily: IS, fontSize: 28, letterSpacing: 6, color: GOLD2, textShadow: '0 3px 14px rgba(0,0,0,.7)'}}>LUMINA MEDICAL</div>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 6, width: `${(f / DR_FRAMES) * 100}%`, background: `linear-gradient(90deg, ${GOLD}00, ${GOLD})`}} />
      <div style={{position: 'absolute', left: 40, bottom: 22, fontFamily: SG, fontWeight: 500, fontSize: 22, color: 'rgba(246,241,228,.85)'}}>Educational only, not medical advice · Sources: American Heart Association, AMA, JAMA Internal Medicine 2024, Patient.info, Tata Memorial Centre</div>
      <div style={{position: 'absolute', right: 40, bottom: 22, fontFamily: SG, fontWeight: 600, fontSize: 22, color: GOLD2, textShadow: '0 2px 10px #000'}}>{s && s.src !== 'X' && !s.src.startsWith('D:') ? (s.src.startsWith('V:') ? 'Stock footage: Pexels' : 'AI-generated visuals') : 'AI visuals and animation'}</div>
    </>
  );
};

export const BpLong: React.FC = () => {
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

export const BpThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#0a3f5c', overflow: 'hidden'}}>
    <FontLoader /><FontLoader2 />
    <Img src={staticFile('bp/BTH.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: 'translateX(10px) scale(1.1)', transformOrigin: '70% 40%', filter: 'brightness(1.55) contrast(1.12) saturate(1.2)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, #0b5f86 0%, rgba(11,95,134,.92) 34%, rgba(11,95,134,0) 60%)'}} />
    <div style={{position: 'absolute', left: 40, top: 36, width: 560, height: 330, borderRadius: 34, background: 'linear-gradient(160deg,#ffffff,#cdd6da)', boxShadow: '0 24px 50px rgba(0,0,0,.5)'}}>
      <div style={{position: 'absolute', left: 26, top: 26, right: 26, bottom: 26, borderRadius: 20, background: '#c9dcc3', border: '5px solid #39464b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SG, fontWeight: 800, fontSize: 220, letterSpacing: -4, color: '#16211c'}}>150</div>
    </div>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: 452, top: 214, width: 180, height: 180, filter: 'drop-shadow(0 6px 8px rgba(0,0,0,.5))'}}><path d="M16 16 L84 84 M84 16 L16 84" stroke="#fff" strokeWidth="28" strokeLinecap="round" /><path d="M16 16 L84 84 M84 16 L16 84" stroke="#e5122a" strokeWidth="19" strokeLinecap="round" /></svg>
    <div style={{position: 'absolute', left: 40, top: 400, fontFamily: SG, fontWeight: 800, fontSize: 104, lineHeight: 1, color: '#14151a', background: '#ffd21f', padding: '10px 28px 16px', borderRadius: 18, whiteSpace: 'nowrap'}}>WRONG BP?</div>
    <div style={{position: 'absolute', left: 40, top: 556, fontFamily: SG, fontWeight: 800, fontSize: 84, lineHeight: 1, color: '#fff', background: '#e5122a', padding: '10px 28px 16px', borderRadius: 18, whiteSpace: 'nowrap'}}>7 MISTAKES</div>
    <div style={{position: 'absolute', right: 18, top: 18, width: 92, height: 112, borderRadius: 18, background: 'rgba(5,12,16,.82)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={staticFile('emblem.png')} style={{width: 62, height: 87}} /></div>
  </AbsoluteFill>
);
