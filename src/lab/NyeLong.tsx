import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, spring, interpolate, useCurrentFrame, Easing} from 'remotion';
import {FontLoader, GOLD, GOLD2, INK, TEAL, RED} from '../lumina/kit';
import {FontLoader2} from '../hba1c/kit';
const IS = 'IS', SG = 'SG';
export const DR_FPS = 30;
export const DR_DUR = 164;
export const DR_FRAMES = Math.round(DR_DUR * DR_FPS);
const AMB = '#ffb347';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sp = (f: number, d = 0, cfg = {damping: 14, stiffness: 120, mass: 0.8}) => spring({frame: f - d, fps: DR_FPS, config: cfg});

type Ov = 'hex' | 'hex3' | 'list' | 'calc' | 'none' | 'hook' | 'title' | 'big' | 'chips' | 'count' | 'dots' | 'chain' | 'dates' | 'check' | 'incub' | 'levels' | 'step' | 'end' | 'end2' | 'note';
type Shot = {a: number; b: number; src: string; ss: number; ov: Ov; t?: string; t2?: string; n?: number; qr?: boolean; sub?: boolean; bg?: string; vir?: boolean; lb?: string};
// src: L1..L10 Flow clips from one reference image (8 s), X animated backdrop
const Cap = ({x, y, r = 0}: {x: number; y: number; r?: number}) => <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x="-110" y="-45" width="220" height="90" rx="45" fill="#fff" /><path d="M0 -45 H65 A45 45 0 0 1 65 45 H0 Z" fill="#d61f30" /></g>;
export const SHOTS: Shot[] = [
  {a: 0, b: 4, ov: 'big', ss: 0, src: 'V:6396120', t: 'New Year party, 2 AM'},
  {a: 4, b: 8, ov: 'title', ss: 0, src: 'P1', t: '"Let him sleep"', t2: 'is that safe?'},
  {a: 8, b: 13.2, ov: 'title', ss: 0, src: 'D:stop', t: 'Stop.', t2: 'this belief can kill'},
  {a: 13.2, b: 18.2, ov: 'title', ss: 0, src: 'D:stop2', t: 'When is it an emergency?', t2: 'too much alcohol'},
  {a: 18.2, b: 21.2, ov: 'big', ss: 0, src: 'V:20056043', t: 'Home remedies that harm'},
  {a: 21.2, b: 25.3, ov: 'big', ss: 0, src: 'V:7033924', t: 'A risky medicine mix'},
  {a: 25.3, b: 29.5, ov: 'title', ss: 0, src: 'V:31123699', t: 'Too much alcohol', t2: 'slows the brain'},
  {a: 29.5, b: 37, ov: 'title', ss: 0, src: 'D:brain', t: 'It controls', t2: 'breathing, heartbeat, temperature', sub: true},
  {a: 37, b: 43.9, ov: 'title', ss: 0, src: 'V:7683489', t: 'The trap', t2: 'it looks like deep sleep'},
  {a: 43.9, b: 49.1, ov: 'step', ss: 0, src: 'P2', t: 'Cannot wake up, or very confused', n: 1, lb: 'SIGN'},
  {a: 49.1, b: 51, ov: 'step', ss: 0, src: 'V:7171015', t: 'Vomiting again and again', n: 2, lb: 'SIGN'},
  {a: 51, b: 53.1, ov: 'step', ss: 0, src: 'D:wave', t: 'Seizure', n: 3, lb: 'SIGN'},
  {a: 53.1, b: 56.7, ov: 'step', ss: 0, src: 'D:lungs', t: 'Very slow or irregular breathing', n: 4, lb: 'SIGN'},
  {a: 56.7, b: 61.2, ov: 'step', ss: 0, src: 'V:6646786', t: 'Cold, clammy, pale or bluish skin', n: 5, lb: 'SIGN'},
  {a: 61.2, b: 66, ov: 'title', ss: 0, src: 'D:call', t: 'Even one sign?', t2: 'call 108 now'},
  {a: 66, b: 70.2, ov: 'title', ss: 0, src: 'D:count', t: 'Watch the chest', t2: 'for 1 minute', qr: true},
  {a: 70.2, b: 76.6, ov: 'title', ss: 0, src: 'D:eight', t: 'Under 8 breaths', t2: 'or a 10 second gap'},
  {a: 76.6, b: 79.6, ov: 'big', ss: 0, src: 'P7', t: 'Do not wait for every sign'},
  {a: 79.6, b: 81.4, ov: 'big', ss: 0, src: 'D:three', t: '3 mistakes'},
  {a: 81.4, b: 83.4, ov: 'step', ss: 0, src: 'P4', t: 'Black coffee', n: 1, lb: 'MISTAKE'},
  {a: 83.4, b: 85.6, ov: 'step', ss: 0, src: 'P5', t: 'Cold water bath', n: 2, lb: 'MISTAKE'},
  {a: 85.6, b: 87.4, ov: 'step', ss: 0, src: 'P6', t: 'Walking him around', n: 3, lb: 'MISTAKE'},
  {a: 87.4, b: 90.7, ov: 'title', ss: 0, src: 'V:6666900', t: 'These do not sober up', t2: 'and can make it worse'},
  {a: 90.7, b: 96.5, ov: 'title', ss: 0, src: 'V:7039913', t: '"One more drink for the hangover"', t2: 'not a cure either'},
  {a: 96.5, b: 99.8, ov: 'title', ss: 0, src: 'D:other', t: 'Until help comes', t2: 'do not leave them alone', sub: true},
  {a: 99.8, b: 104, ov: 'title', ss: 0, src: 'P3', t: 'Roll onto the side', t2: 'so vomit does not block the throat'},
  {a: 104, b: 108, ov: 'title', ss: 0, src: 'V:7579338', t: 'Tell the doctor', t2: 'how much, and which medicine'},
  {a: 108, b: 113.6, ov: 'title', ss: 0, src: 'P9', t: 'Can they sit?', t2: 'support them on the floor'},
  {a: 113.6, b: 116.3, ov: 'title', ss: 0, src: 'P10', t: 'Vomiting?', t2: 'lean them forward'},
  {a: 116.3, b: 120.8, ov: 'big', ss: 0, src: 'P8', t: 'No paracetamol "to prevent" hangover'},
  {a: 120.8, b: 124.1, ov: 'title', ss: 0, src: 'D:liver', t: 'Alcohol + paracetamol', t2: 'can harm the liver'},
  {a: 124.1, b: 126.9, ov: 'title', ss: 0, src: 'V:7033769', t: 'Aspirin, ibuprofen', t2: 'can irritate the stomach'},
  {a: 126.9, b: 130.8, ov: 'title', ss: 0, src: 'V:6344516', t: 'Sleep or anxiety medicine', t2: 'very dangerous with alcohol'},
  {a: 130.8, b: 138.7, ov: 'title', ss: 0, src: 'V:13048933', t: 'Opioid painkillers, antihistamines', t2: 'can raise the risk too'},
  {a: 138.7, b: 143.9, ov: 'title', ss: 0, src: 'D:asp', t: 'Daily medicines?', t2: 'ask before the party', qr: true},
  {a: 143.9, b: 148.4, ov: 'title', ss: 0, src: 'V:7349533', t: 'Hangover', t2: 'no magic cure, only time'},
  {a: 148.4, b: 151.8, ov: 'big', ss: 0, src: 'V:4718397', t: 'Drink less, or not at all'},
  {a: 151.8, b: 155, ov: 'big', ss: 0, src: 'V:3554563', t: 'Never drink and drive'},
  {a: 155, b: 158.5, ov: 'big', ss: 0, src: 'D:share', t: 'Send this to your group'},
  {a: 158.5, b: 163.5, ov: 'end2', ss: 0, src: 'P11'},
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

const Footage: React.FC<{s: Shot; len: number}> = ({s, len}) => {
  const f = useCurrentFrame(); const e = Easing.inOut(Easing.sin)(Math.min(1, f / Math.max(1, len)));
  if (s.src.startsWith('V:')) {
    const file = staticFile(`ny/v${s.src.slice(2)}.mp4`);
    const tall = ['0'].includes(s.src.slice(2));
    const z = 1.02 + 0.06 * e;
    const vid = (st: React.CSSProperties) => <OffthreadVideo src={file} muted style={st} />;
    return (
      <AbsoluteFill style={{background: '#0b0c0f', overflow: 'hidden'}}>
        {tall ? <>
          <AbsoluteFill>{vid({width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(30px) brightness(.5)', transform: 'scale(1.15)'})}</AbsoluteFill>
          <div style={{position: 'absolute', right: 240, top: 0, width: 660, height: 1080, overflow: 'hidden', boxShadow: '0 0 80px rgba(0,0,0,.6)'}}>{vid({width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`})}</div>
        </> : <AbsoluteFill style={{transform: `scale(${z})`}}>{vid({width: '100%', height: '100%', objectFit: 'cover'})}</AbsoluteFill>}
        <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(11,12,15,.82) 0%, rgba(11,12,15,.45) 45%, rgba(11,12,15,0) 72%)'}} />
      </AbsoluteFill>
    );
  }
  if (s.src.startsWith('D:')) return <Diagram kind={s.src.slice(2)} f={f} />;
  if (s.src === 'X') return (
    <AbsoluteFill>
      <AbsoluteFill style={{overflow: 'hidden', background: '#05090c'}}><Img src={staticFile(`ny/${s.bg}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.22 + 0.08 * e})`, filter: 'blur(5px) brightness(.45) saturate(1.1)'}} /></AbsoluteFill>
      <Backdrop f={f} transparent />
    </AbsoluteFill>
  );
  const k = Math.round(s.a * 10) % 4; // vary the camera move shot to shot
  const punch = len > 4.2 * DR_FPS && f >= len / 2 ? 0.14 : 0;
  const left = false;
  const z = (left ? 0.16 : 0) + (k === 1 ? 1.34 - 0.13 * e : 1.2 + 0.13 * e) + punch;
  const x = left ? 0 : k === 2 ? 30 - 60 * e : k === 3 ? -30 + 60 * e : 0;
  return (
    <AbsoluteFill style={{background: '#0b0c0f', overflow: 'hidden'}}>
      <Img src={staticFile(`ny/${s.src}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `translateX(${x}px) scale(${z})`, transformOrigin: left ? '0% 25%' : '55% 30%', filter: 'contrast(1.06) saturate(1.05)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(135deg, rgba(255,170,90,.12), rgba(40,150,160,.16))', mixBlendMode: 'soft-light'}} />
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(11,12,15,.8) 0%, rgba(11,12,15,.4) 45%, rgba(11,12,15,0) 70%)'}} />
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
const ShotView: React.FC<{s: Shot; len: number}> = ({s, len}) => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [0, 6], [0, 1], clamp);
  const k = interpolate(f, [0, 8], [1, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{opacity: fade, filter: `blur(${k * 6}px)`, transform: `scale(${1 + k * 0.05})`}}>
      <Footage s={s} len={len} />
      <Fx src={s.src} />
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
      <div style={{position: 'absolute', left: 40, bottom: 22, fontFamily: SG, fontWeight: 500, fontSize: 22, color: 'rgba(246,241,228,.85)'}}>Educational only, not medical advice · Source: NIAAA (US National Institute on Alcohol Abuse and Alcoholism)</div>
      <div style={{position: 'absolute', right: 40, bottom: 22, fontFamily: SG, fontWeight: 600, fontSize: 22, color: GOLD2, textShadow: '0 2px 10px #000'}}>{s && s.src !== 'X' && !s.src.startsWith('D:') ? (s.src.startsWith('V:') ? 'Stock footage: Pexels' : 'AI-generated visuals') : 'AI visuals and animation'}</div>
    </>
  );
};

export const NyeLong: React.FC = () => {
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

export const NyeThumb: React.FC = () => (
  <AbsoluteFill style={{background: '#05090c', overflow: 'hidden'}}>
    <FontLoader /><FontLoader2 />
    <Img src={staticFile('ny/P1.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: 'translateX(250px) scale(1.3)', transformOrigin: '45% 40%', filter: 'contrast(1.14) saturate(1.15)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,9,12,.96) 0%, rgba(5,9,12,.8) 40%, rgba(5,9,12,0) 66%)'}} />
    <div style={{position: 'absolute', left: 45, top: 55, fontFamily: SG, fontWeight: 800, fontSize: 56, color: '#fff', background: '#d61f30', padding: '8px 26px', borderRadius: 14}}>NEW YEAR NIGHT</div>
    <div style={{position: 'absolute', left: 45, top: 180, fontFamily: SG, fontWeight: 800, fontSize: 118, lineHeight: 1.02, color: '#fff', textShadow: '0 8px 0 rgba(0,0,0,.6)'}}>LET HIM<br />SLEEP?</div>
    <div style={{position: 'absolute', left: 45, top: 470, fontFamily: SG, fontWeight: 800, fontSize: 90, lineHeight: 1.15, color: '#ffd36e', textShadow: '0 6px 0 rgba(0,0,0,.6)'}}>5 DANGER<br />SIGNS</div>
    <Img src={staticFile('emblem.png')} style={{position: 'absolute', right: 30, bottom: 26, width: 72, height: 101}} />
  </AbsoluteFill>
);
