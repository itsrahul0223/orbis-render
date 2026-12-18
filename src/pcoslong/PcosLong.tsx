import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, spring, interpolate, useCurrentFrame, Easing} from 'remotion';
import {FontLoader, GOLD, GOLD2, INK, DIM, TEAL, RED} from '../lumina/kit';
import {FontLoader2} from '../hba1c/kit';
const IS = 'IS', SG = 'SG';

export const PL_FPS = 30;
export const PL_DUR = 266.84;
export const PL_FRAMES = Math.round(PL_DUR * PL_FPS);
const PINK = '#ff6f9c', YEL = '#ffd36e';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sp = (f: number, d = 0, cfg = {damping: 14, stiffness: 120, mass: 0.8}) => spring({frame: f - d, fps: PL_FPS, config: cfg});

type Ov = 'none' | 'hook' | 'title' | 'dots' | 'agenda' | 'teaser' | 'balance' | 'egg' | 'sign' | 'gap' | 'chips' | 'count' | 'mistake' | 'check' | 'sugar' | 'recap' | 'end' | 'end2' | 'big';
// src: F# = Flow vertical clip (public/pcos/c#.mp4), R# = real Pexels clip (public/pcoslong/r#.mp4)
type Shot = {a: number; b: number; src: string; ss: number; ov: Ov; t?: string; t2?: string; cap: string; sub?: boolean; qr?: boolean};
const DUR: Record<string, number> = {L1: 8, L2: 8, L3: 8, L4: 8, L5: 8, L6: 8, L7: 8, L8: 8, R7277929: 20, R9808507: 20, R6753381: 20, R4352136: 10.3, R5998352: 10.7, R6010957: 16, R7088503: 15.5, R7496070: 10.9, R853771: 11.8, R7580017: 16.4, R30899855: 10.4};
export const SHOTS: Shot[] = [
  {a: 0, b: 6.0, src: 'L1', ss: 0, ov: 'hook', t: 'PERIOD', t2: 'LATE?', cap: 'Period do hafte late ho gaya. Aapne socha, tension hai, theek ho jayega.'},
  {a: 6.0, b: 13.2, src: 'L2', ss: 0, ov: 'title', t: 'Stress...', t2: 'or PCOS?', cap: 'Lekin agar ye har mahine hota hai, toh ye PCOS ho sakta hai.'},
  {a: 13.2, b: 20.1, src: 'L8', ss: 0, ov: 'dots', cap: 'Har nau mein se ek ladki ko, aur zyadatar ko pata hi nahi chalta.'},
  {a: 20.1, b: 29.5, src: 'R9808507', ss: 14, ov: 'agenda', cap: 'Is video mein: PCOS kya hai, 3 nishaan, jaanch, aur ab kya karein.'},
  {a: 29.5, b: 34.86, src: 'R9808507', ss: 2, ov: 'teaser', t: 'One common', t2: 'mistake...', cap: 'Akhir tak rukiye: ek galti hai jo zyadatar log jaanch mein karte hain.'},
  {a: 34.86, b: 42.74, src: 'L3', ss: 0, ov: 'title', t: 'PCOS =', t2: 'Polycystic Ovary Syndrome', cap: 'Pehle samjhein, PCOS hai kya? Polycystic Ovary Syndrome.'},
  {a: 42.74, b: 48.74, src: 'L3', ss: 1.5, ov: 'balance', cap: 'Naam daraavna hai, par baat simple hai. Hormones ka balance bigad jaata hai.'},
  {a: 48.74, b: 57.26, src: 'L3', ss: 0.5, ov: 'egg', cap: 'Ovary har mahine anda theek se chhod nahi paati, toh period late ya band ho jaata hai.'},
  {a: 57.26, b: 65.29, src: 'L8', ss: 2, ov: 'count', t: '~11%', t2: 'of women in India (study)', cap: 'Bharat ke study mein lagbhag 11% mahilaon mein PCOS paya gaya.'},
  {a: 65.29, b: 69.86, src: 'R9808507', ss: 10, ov: 'none', sub: true, cap: 'Ye bimari zyada tar jawaan ladkiyon aur mahilaon mein dikhti hai.'},
  {a: 69.86, b: 76.9, src: 'L1', ss: 2, ov: 'sign', t: '1', t2: 'Irregular periods', cap: 'Ab teen nishaan. Pehla: periods irregular hona.'},
  {a: 76.9, b: 81.17, src: 'L2', ss: 4, ov: 'gap', cap: 'Do periods ke beech 35 din se zyada ka gap,'},
  {a: 81.17, b: 85.5, src: 'L2', ss: 1, ov: 'chips', t: 'Fewer than 8 periods', t2: 'in a year', cap: 'ya saal mein 8 se kam periods, ye ek sanket hai.'},
  {a: 85.5, b: 90.08, src: 'R6753381', ss: 2, ov: 'big', t: 'No pattern', cap: 'Kabhi do mahine, kabhi teen mahine, koi pattern nahi.'},
  {a: 90.08, b: 94.73, src: 'L4', ss: 0, ov: 'sign', t: '2', t2: 'Male-hormone effect', cap: 'Doosra: chehre aur badan par mardana hormone ka asar.'},
  {a: 94.73, b: 100.6, src: 'L4', ss: 3, ov: 'chips', t: 'Extra hair', t2: 'Acne', cap: 'Chehre, thodi, pet ya chhati par zyada baal, aur bahut pimples.'},
  {a: 100.6, b: 106.14, src: 'L4', ss: 5, ov: 'big', t: 'Not just beauty', cap: 'Parlour mein theek karwate rehte hain, aur asli wajah chhoot jaati hai.'},
  {a: 106.14, b: 114.1, src: 'X', ss: 0, ov: 'sign', t: '3', t2: 'Ultrasound', cap: 'Teesra: ultrasound mein ovary mein bahut saare chhote follicle.'},
  {a: 114.1, b: 122.73, src: 'X', ss: 2, ov: 'count', t: '20+', t2: 'follicles in one ovary', qr: true, cap: 'Guideline: ek ovary mein 20 ya usse zyada follicle ho sakte hain.'},
  {a: 122.73, b: 130.12, src: 'X', ss: 4, ov: 'mistake', t: 'Ultrasound alone', t2: 'does not prove PCOS', cap: 'Aur yahi hai wo galti: sirf ultrasound ya sirf ek report se PCOS tay nahi hota.'},
  {a: 130.12, b: 135.27, src: 'R4352136', ss: 1, ov: 'none', cap: 'Kam umar ki kishoriyon mein ultrasound ki zaroorat aksar nahi padti.'},
  {a: 135.27, b: 137.6, src: 'R5998352', ss: 1, ov: 'big', t: 'How do doctors decide?', cap: 'Doctor kaise tay karte hain?'},
  {a: 137.6, b: 143.6, src: 'R4352136', ss: 4, ov: 'check', cap: 'Do nishaan milein, aur thyroid ya prolactin jaisi doosri wajah rule out ho.'},
  {a: 143.6, b: 149.79, src: 'R4352136', ss: 8, ov: 'big', t: 'Rule out other causes', cap: ''},
  {a: 149.79, b: 153.8, src: 'R6010957', ss: 2, ov: 'big', t: "Don't self-diagnose", cap: 'Khud se label mat lagayiye. Blood test aur doctor ki salah kaafi hoti hai.'},
  {a: 153.8, b: 159.04, src: 'L5', ss: 0, ov: 'mistake', t: 'One AMH report', t2: 'is not a diagnosis', cap: 'Sirf ek AMH report dekh kar bhi PCOS tay nahi hota.'},
  {a: 159.04, b: 164.76, src: 'R7580017', ss: 2, ov: 'sugar', sub: true, cap: 'PCOS sirf periods ka masla nahi. Insulin ka asar badhta hai, yaani sugar ka khatra.'},
  {a: 164.76, b: 168.84, src: 'R7580017', ss: 8, ov: 'big', t: 'Not only periods', cap: ''},
  {a: 168.84, b: 175.23, src: 'R30899855', ss: 1, ov: 'big', t: 'Check blood sugar', cap: 'Isliye guideline kehti hai: blood sugar ki jaanch zaroor karwayein.'},
  {a: 175.23, b: 180.42, src: 'L5', ss: 0, ov: 'big', t: 'Follow up with your doctor', cap: 'Lambe samay tak period na aane se bachedani ki parat moti ho sakti hai.'},
  {a: 180.42, b: 185.03, src: 'L5', ss: 4, ov: 'big', t: 'Long gaps = lining risk', cap: ''},
  {a: 185.03, b: 191.07, src: 'L1', ss: 1, ov: 'big', t: 'Mood matters too', cap: 'PCOS mein ghabrahat, udaasi aur mood ki pareshani zyada dekhi jaati hai.'},
  {a: 191.07, b: 196.52, src: 'R5998352', ss: 5, ov: 'none', cap: 'Doctor ise bhi poochte hain, toh khul kar bataiye.'},
  {a: 196.52, b: 203.55, src: 'R853771', ss: 1, ov: 'big', t: 'Step 1: lifestyle, not a pill', cap: 'Ab kya karein? Pehla kadam dawa nahi, lifestyle. Roz thoda chalna.'},
  {a: 203.55, b: 205.42, src: 'R7496070', ss: 1, ov: 'big', t: 'Less sugar and maida', cap: 'Meetha aur maida kam,'},
  {a: 205.42, b: 206.61, src: 'R6753381', ss: 8, ov: 'big', t: 'Full sleep', cap: 'poori neend,'},
  {a: 206.61, b: 210.59, src: 'L6', ss: 0, ov: 'big', t: 'Slow, steady weight loss', cap: 'aur wazan zyada ho toh dheere dheere kam karna.'},
  {a: 210.59, b: 215.25, src: 'R853771', ss: 6, ov: 'big', t: 'Often enough on its own', cap: ''},
  {a: 215.25, b: 220.19, src: 'R6010957', ss: 7, ov: 'big', t: 'Medicine = doctor decides', cap: 'Zaroorat ho toh doctor dawa dete hain, jaise metformin.'},
  {a: 220.19, b: 224.07, src: 'L5', ss: 0, ov: 'none', cap: 'Par ye aapke doctor ka faisla hai. Khud se koi dawa na lein.'},
  {a: 224.07, b: 229.39, src: 'L6', ss: 3, ov: 'big', t: 'Pregnancy is possible', cap: 'Kya PCOS ke saath maa ban sakte hain? Haan, bahut si mahilayein ban paati hain.'},
  {a: 229.39, b: 234.38, src: 'L6', ss: 5, ov: 'big', t: 'Doctors can help', cap: ''},
  {a: 234.38, b: 237.2, src: 'L1', ss: 3, ov: 'none', cap: 'Dar kar nahi, samajh kar chalein.'},
  {a: 237.2, b: 244.36, src: 'L1', ss: 5, ov: 'recap', cap: 'Yaad rakhiye: irregular periods, zyada baal ya pimples, ultrasound mein follicle.'},
  {a: 244.36, b: 249.75, src: 'L5', ss: 3, ov: 'big', t: 'Two signs? See a doctor', cap: 'Do nishaan hon, toh doctor ko dikhayein, aur sugar ki jaanch bhi karwayein.'},
  {a: 249.75, b: 256.59, src: 'L7', ss: 0, ov: 'end', cap: 'Apni behen ya dost ko bhejein. Lumina Medical ko subscribe karein.'},
  {a: 256.59, b: 266.84, src: 'L8', ss: 0, ov: 'end2', cap: 'Video save karein, aur description ka WhatsApp channel follow karein.'},
];

const Glass: React.FC<{style?: React.CSSProperties; children: React.ReactNode}> = ({style, children}) => (
  <div style={{background: 'linear-gradient(160deg, rgba(34,36,44,.82), rgba(14,15,20,.88))', border: '1.5px solid rgba(255,255,255,.16)', borderRadius: 28, boxShadow: '0 18px 50px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.12)', ...style}}>{children}</div>
);
const txt: React.CSSProperties = {fontFamily: IS, fontWeight: 400, color: INK, textShadow: '0 4px 0 rgba(0,0,0,.5), 0 8px 40px rgba(0,0,0,.85)', };

const Title: React.FC<{f: number; t?: string; t2?: string; size?: number}> = ({f, t, t2, size = 110}) => (
  <div style={{position: 'absolute', left: 90, top: 250, width: 560, lineHeight: 1.02}}>
    {[t, t2].filter(Boolean).map((s, i) => {
      const a = sp(f, 3 + i * 6);
      return <div key={i} style={{...txt, fontSize: i ? size * 0.74 : size, color: i ? GOLD2 : INK, opacity: a, transform: `translateY(${(1 - a) * 50}px) rotate(${(1 - a) * -2}deg)`}}>{s}</div>;
    })}
  </div>
);
const Big: React.FC<{f: number; t: string}> = ({f, t}) => {
  const a = sp(f, 2);
  return <div style={{position: 'absolute', left: 90, top: 120, width: 1100, ...txt, fontSize: 84, color: GOLD2, opacity: a, transform: `translateX(${(1 - a) * -80}px)`}}>{t}</div>;
};
const Dots: React.FC<{f: number; label?: string}> = ({f, label}) => (
  <div style={{position: 'absolute', left: 1230, top: 230, width: 600}}>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(9, 1fr)', gap: 12}}>
      {Array.from({length: 9}).map((_, i) => {
        const a = sp(f, i * 3); const on = i === 4 && f > 30;
        return <div key={i} style={{aspectRatio: '1', borderRadius: '50%', transform: `scale(${a * (on ? 1 + 0.08 * Math.sin(f / 6) : 1)})`, background: on ? `radial-gradient(circle at 35% 30%, ${YEL}, ${PINK})` : 'rgba(246,241,228,.35)', boxShadow: on ? `0 0 40px ${PINK}` : 'none'}} />;
      })}
    </div>
    <div style={{...txt, fontSize: 130, marginTop: 14}}><span style={{color: YEL}}>{Math.min(1, Math.round(interpolate(f, [10, 30], [0, 1], clamp)))}</span> in {Math.round(interpolate(f, [4, 26], [0, 9], clamp))}</div>
    <div style={{fontFamily: SG, fontWeight: 600, fontSize: 34, color: INK, textShadow: '0 3px 16px #000'}}>{label ?? 'women in India (study estimate)'}</div>
  </div>
);
const Count: React.FC<{f: number; t?: string; t2?: string}> = ({f, t, t2}) => {
  const a = sp(f, 2);
  return (
    <div style={{position: 'absolute', left: 90, top: 240, opacity: a, transform: `scale(${0.9 + 0.1 * a})`, transformOrigin: 'left top'}}>
      <div style={{fontFamily: IS, fontWeight: 400, fontSize: 230, lineHeight: 0.95, background: `linear-gradient(180deg, ${GOLD2}, ${GOLD})`, WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 16px 36px rgba(0,0,0,.6))'}}>{t}</div>
      <div style={{...txt, fontSize: 56}}>{t2}</div>
    </div>
  );
};
const Agenda: React.FC<{f: number}> = ({f}) => (
  <Glass style={{position: 'absolute', left: 90, top: 170, padding: '34px 46px', width: 700, zoom: 1.3}}>
    <div style={{fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: GOLD2, marginBottom: 14}}>IN THIS VIDEO</div>
    {['What is PCOS', 'The 3 signs', 'How doctors confirm it', 'What to do now'].map((s, i) => {
      const a = sp(f, 10 + i * 18);
      return <div key={i} style={{fontFamily: SG, fontWeight: 600, fontSize: 46, color: INK, margin: '12px 0', opacity: a, transform: `translateX(${(1 - a) * -60}px)`}}><span style={{color: GOLD2, fontFamily: IS}}>{i + 1}</span>  {s}</div>;
    })}
  </Glass>
);
const Balance: React.FC<{f: number}> = ({f}) => {
  const a = sp(f); const tilt = f < 40 ? 0 : Math.sin((f - 40) / 6) * 12 * Math.min(1, (f - 40) / 20);
  return (
    <Glass style={{position: 'absolute', left: 90, top: 200, padding: '30px 50px', width: 560, zoom: 1.35, textAlign: 'center', opacity: a}}>
      <div style={{fontFamily: SG, fontWeight: 700, fontSize: 28, letterSpacing: 5, color: GOLD2}}>PCOS MEANS</div>
      <div style={{...txt, fontSize: 72, WebkitTextStroke: '0', textShadow: 'none'}}>hormone imbalance</div>
      <svg width="460" height="150" viewBox="0 0 460 150" style={{marginTop: 8}}>
        <g transform={`rotate(${tilt} 230 60)`}><line x1="50" y1="60" x2="410" y2="60" stroke={GOLD} strokeWidth="9" strokeLinecap="round" /><circle cx="70" cy="40" r="26" fill={PINK} /><circle cx="390" cy="40" r="26" fill={TEAL} /></g>
        <polygon points="230,66 180,140 280,140" fill={GOLD2} />
      </svg>
    </Glass>
  );
};
const Egg: React.FC<{f: number}> = ({f}) => {
  const a = sp(f); const x = interpolate(f, [30, 150], [0, 330], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const stuck = f > 110;
  return (
    <Glass style={{position: 'absolute', left: 90, top: 220, padding: '26px 40px', width: 640, zoom: 1.25, opacity: a}}>
      <div style={{fontFamily: SG, fontWeight: 700, fontSize: 28, letterSpacing: 5, color: GOLD2}}>EVERY MONTH</div>
      <svg width="560" height="150" viewBox="0 0 560 150">
        <circle cx="90" cy="75" r="62" fill="rgba(255,111,156,.25)" stroke={PINK} strokeWidth="5" />
        <circle cx={90 + x} cy="75" r="26" fill={YEL} stroke="#fff" strokeWidth="4" opacity={stuck ? 0.4 : 1} />
        {stuck && <text x="420" y="92" fill={RED} fontSize="62" fontFamily="sans-serif" fontWeight="700">✕</text>}
      </svg>
      <div style={{fontFamily: SG, fontWeight: 600, fontSize: 40, color: INK}}>{stuck ? 'Egg not released → period delayed' : 'Ovary releases an egg'}</div>
    </Glass>
  );
};
const Sign: React.FC<{f: number; t?: string; t2?: string}> = ({f, t, t2}) => {
  const a = sp(f, 0, {damping: 11, stiffness: 150, mass: 0.7});
  return (
    <div style={{position: 'absolute', left: 90, top: 200}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 22, opacity: a, transform: `translateY(${(1 - a) * -40}px)`}}>
        <div style={{width: 120, height: 120, borderRadius: '50%', background: `linear-gradient(160deg, ${GOLD2}, ${GOLD})`, color: '#14151a', fontFamily: IS, fontWeight: 400, fontSize: 84, display: 'grid', placeItems: 'center', boxShadow: '0 12px 40px rgba(0,0,0,.5)'}}>{t}</div>
        <div style={{fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: GOLD2}}>SIGN {t}</div>
      </div>
      <div style={{...txt, fontSize: 92, marginTop: 20, width: 700, opacity: sp(f, 8)}}>{t2}</div>
    </div>
  );
};
const Gap: React.FC<{f: number}> = ({f}) => {
  const n = Math.round(interpolate(f, [4, 70], [0, 35], {...clamp, easing: Easing.out(Easing.cubic)}));
  return (
    <div style={{position: 'absolute', left: 90, top: 220}}>
      <div style={{fontFamily: IS, fontWeight: 400, fontSize: 250, lineHeight: 0.95, background: `linear-gradient(180deg, ${GOLD2}, ${GOLD})`, WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 16px 36px rgba(0,0,0,.6))'}}>{n}<span style={{fontSize: 90}}> days+</span></div>
      <div style={{...txt, fontSize: 52}}>between two periods</div>
    </div>
  );
};
const Chips: React.FC<{f: number; t?: string; t2?: string}> = ({f, t, t2}) => (
  <div style={{position: 'absolute', left: 90, top: 260, display: 'flex', flexDirection: 'column', gap: 22}}>
    {[t, t2].filter(Boolean).map((s, i) => {
      const a = sp(f, 4 + i * 10);
      return <Glass key={i} style={{padding: '22px 40px', borderRadius: 60, opacity: a, transform: `translateX(${(1 - a) * -120}px)`, fontFamily: IS, fontWeight: 400, fontSize: 64, color: INK, width: 'fit-content'}}><span style={{color: YEL}}>● </span>{s}</Glass>;
    })}
  </div>
);
const Mistake: React.FC<{f: number; t?: string; t2?: string}> = ({f, t, t2}) => {
  const a = sp(f, 0, {damping: 10, stiffness: 160, mass: 0.7});
  return (
    <div style={{position: 'absolute', left: 90, top: 210, transform: `scale(${0.85 + 0.15 * a})`, transformOrigin: 'left top', opacity: a}}>
      <div style={{display: 'inline-block', background: RED, color: '#fff', fontFamily: IS, fontWeight: 400, fontSize: 34, letterSpacing: 6, padding: '8px 22px', borderRadius: 12}}>THE MISTAKE</div>
      <div style={{...txt, fontSize: 96, marginTop: 20, width: 680}}>{t}</div>
      <div style={{...txt, fontSize: 64, color: GOLD2}}>{t2}</div>
    </div>
  );
};
const Check: React.FC<{f: number}> = ({f}) => (
  <Glass style={{position: 'absolute', left: 90, top: 190, padding: '30px 44px', width: 760}}>
    {[['Irregular periods', 1], ['Excess hair / acne', 1], ['Many follicles on ultrasound', 0], ['Thyroid, prolactin checked', 2]].map(([s, on], i) => {
      const a = sp(f, 6 + i * 20); const tick = sp(f, 20 + i * 20);
      return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, margin: '16px 0', opacity: a}}>
        <div style={{width: 54, height: 54, borderRadius: 14, border: `4px solid ${GOLD2}`, background: on ? `rgba(243,220,146,${0.25 * tick})` : 'transparent', display: 'grid', placeItems: 'center', fontSize: 40, color: on === 2 ? TEAL : GOLD2}}>{on ? <span style={{opacity: tick}}>✓</span> : ''}</div>
        <div style={{fontFamily: SG, fontWeight: 600, fontSize: 44, color: INK}}>{s}</div></div>;
    })}
    <div style={{fontFamily: SG, fontWeight: 700, fontSize: 40, color: YEL, marginTop: 8, opacity: sp(f, 90)}}>2 of 3 signs + other causes ruled out</div>
  </Glass>
);
const Sugar: React.FC<{f: number}> = ({f}) => {
  const a = sp(f); const v = Math.round(interpolate(f, [8, 70], [60, 98], {...clamp, easing: Easing.out(Easing.quad)}));
  return (
    <Glass style={{position: 'absolute', left: 90, top: 230, padding: '30px 60px', textAlign: 'center', opacity: a, transform: `translateY(${(1 - a) * -50}px)`}}>
      <svg width="90" height="120" viewBox="0 0 90 120"><path d="M45 6 C45 6 10 52 10 78 a35 35 0 0 0 70 0 C80 52 45 6 45 6Z" fill={RED} /></svg>
      <div style={{fontFamily: IS, fontWeight: 400, fontSize: 130, color: INK}}>{v}</div>
      <div style={{fontFamily: SG, fontWeight: 600, fontSize: 30, letterSpacing: 3, color: GOLD2}}>MG/DL · SUGAR TEST</div>
    </Glass>
  );
};
const Recap: React.FC<{f: number}> = ({f}) => (
  <div style={{position: 'absolute', left: 90, top: 220, display: 'flex', flexDirection: 'column', gap: 22}}>
    <div style={{fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: GOLD2}}>REMEMBER</div>
    {['Irregular periods', 'Extra hair or acne', 'Many follicles'].map((s, i) => {
      const a = sp(f, 6 + i * 28);
      return <Glass key={i} style={{padding: '18px 38px', borderRadius: 60, opacity: a, transform: `scale(${0.8 + 0.2 * a})`, transformOrigin: 'left', fontFamily: IS, fontWeight: 400, fontSize: 58, color: INK, width: 'fit-content'}}><span style={{color: YEL}}>{i + 1}  </span>{s}</Glass>;
    })}
  </div>
);
const Pill: React.FC<{label: string; icon: string; f: number; d: number; hot?: boolean}> = ({label, icon, f, d, hot}) => {
  const a = sp(f, d, {damping: 11, stiffness: 150, mass: 0.7});
  return <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, padding: '18px 34px', borderRadius: 60, fontFamily: SG, fontWeight: 700, fontSize: 46, color: hot ? '#fff' : '#17181d', background: hot ? `linear-gradient(160deg, #ff4b5c, #c3202f)` : `linear-gradient(160deg, ${GOLD2}, ${GOLD})`, boxShadow: '0 14px 40px rgba(0,0,0,.5), inset 0 2px 0 rgba(255,255,255,.35)', transform: `scale(${a}) translateY(${(1 - a) * 40}px)`, opacity: a}}><span>{icon}</span>{label}</div>;
};
const QrAd: React.FC<{f: number}> = ({f}) => {
  const a = sp(f, 0, {damping: 13, stiffness: 110, mass: 0.9});
  return (
    <div style={{position: 'absolute', right: 50, top: 110, opacity: a, transform: `translateX(${(1 - a) * 260}px)`}}>
      <Glass style={{padding: 14, display: 'flex', alignItems: 'center', gap: 18, borderRadius: 26, zoom: 1.5}}>
        <Img src={staticFile('pcos/qr.png')} style={{width: 150, height: 150, borderRadius: 12}} />
        <div style={{fontFamily: SG, fontWeight: 700, fontSize: 30, color: INK, lineHeight: 1.2}}><span style={{color: '#7be3a0'}}>Follow Lumina Care</span><br />on WhatsApp<br />cheap-medicine tips</div>
      </Glass>
    </div>
  );
};
const End: React.FC<{f: number; two?: boolean}> = ({f, two}) => (
  <>
    <div style={{position: 'absolute', left: 90, top: 160, ...txt, fontSize: 80, width: 900, opacity: sp(f, 0)}}>{two ? 'Follow the Lumina Care WhatsApp channel' : 'Send this to a sister or friend'}</div>
    <div style={{position: 'absolute', left: 90, top: 520, display: 'flex', gap: 22, flexWrap: 'nowrap', width: 1100}}>
      <Pill label="Subscribe" icon="🔔" f={f} d={14} hot /><Pill label="Save" icon="🔖" f={f} d={24} /><Pill label="Share" icon="↗" f={f} d={34} />
    </div>
    {two && <div style={{position: 'absolute', right: 70, top: 420, opacity: sp(f, 10)}}><Glass style={{padding: 22}}><Img src={staticFile('pcos/qr.png')} style={{width: 290, height: 290, borderRadius: 14}} /><div style={{fontFamily: SG, fontWeight: 700, fontSize: 34, color: INK, textAlign: 'center', marginTop: 10}}>Scan to follow</div></Glass></div>}
  </>
);

const Overlay: React.FC<{s: Shot; f: number}> = ({s, f}) => {
  switch (s.ov) {
    case 'hook': return <Title f={f} t={s.t} t2={s.t2} size={150} />;
    case 'title': case 'teaser': return <Title f={f} t={s.t} t2={s.t2} size={s.ov === 'title' && (s.t2 ?? '').length > 12 ? 84 : 120} />;
    case 'dots': return <Dots f={f} />;
    case 'agenda': return <Agenda f={f} />;
    case 'balance': return <Balance f={f} />;
    case 'egg': return <Egg f={f} />;
    case 'count': return <Count f={f} t={s.t} t2={s.t2} />;
    case 'sign': return <Sign f={f} t={s.t} t2={s.t2} />;
    case 'gap': return <Gap f={f} />;
    case 'chips': return <Chips f={f} t={s.t} t2={s.t2} />;
    case 'mistake': return <Mistake f={f} t={s.t} t2={s.t2} />;
    case 'check': return <Check f={f} />;
    case 'sugar': return <Sugar f={f} />;
    case 'recap': return <Recap f={f} />;
    case 'big': return <Big f={f} t={s.t ?? ''} />;
    case 'end': return <End f={f} />;
    case 'end2': return <End f={f} two />;
    default: return null;
  }
};


const Scan: React.FC<{f: number}> = ({f}) => {
  const r = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  const cx = 1330, cy = 80; const sweep = ((f * 2.2) % 200) - 100;
  const fol = Array.from({length: 22}).map((_, i) => { const ang = (i / 22) * Math.PI * 2; const rr = 150 + (i % 3) * 8; return {x: 1330 + Math.cos(ang) * rr * 1.25, y: 560 + Math.sin(ang) * rr * 0.9, rad: 20 + r(i) * 14, d: 12 + i * 4}; });
  return (
    <AbsoluteFill>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <defs>
          <radialGradient id="sc" cx="50%" cy="0%" r="100%"><stop offset="0%" stopColor="#5ad1c7" stopOpacity=".55" /><stop offset="100%" stopColor="#0f3a44" stopOpacity=".15" /></radialGradient>
          <linearGradient id="sw" x1="0" x2="1"><stop offset="0" stopColor="#8ff5ea" stopOpacity="0" /><stop offset=".5" stopColor="#8ff5ea" stopOpacity=".5" /><stop offset="1" stopColor="#8ff5ea" stopOpacity="0" /></linearGradient>
        </defs>
        <path d={`M ${cx} ${cy} L 650 1040 A 760 760 0 0 0 2010 1040 Z`} fill="url(#sc)" stroke="#5ad1c7" strokeOpacity=".45" strokeWidth="3" />
        {[300, 480, 660, 840].map((rad) => <circle key={rad} cx={cx} cy={cy} r={rad} fill="none" stroke="#5ad1c7" strokeOpacity=".2" strokeWidth="2" />)}
        <ellipse cx="1330" cy="560" rx="270" ry="210" fill="rgba(255,255,255,.08)" stroke="#bff7f1" strokeOpacity=".55" strokeWidth="5" />
        {fol.map((o, i) => { const a = spring({frame: f - o.d, fps: PL_FPS, config: {damping: 12, stiffness: 120, mass: 0.7}}); return <circle key={i} cx={o.x} cy={o.y} r={o.rad * a} fill="#04141a" stroke="#bff7f1" strokeOpacity=".8" strokeWidth="3" />; })}
        <g transform={`rotate(${sweep} ${cx} ${cy})`}><path d={`M ${cx} ${cy} L ${cx - 80} 1060 L ${cx + 80} 1060 Z`} fill="url(#sw)" /></g>
        {Array.from({length: 120}).map((_, i) => <circle key={'n' + i} cx={700 + r(i + 7) * 1260} cy={140 + r(i + 91) * 900} r={1 + r(i) * 2} fill="#bff7f1" opacity={0.15 + 0.25 * r(i + f * 0.05)} />)}
      </svg>
    </AbsoluteFill>
  );
};

const Footage: React.FC<{s: Shot; len: number}> = ({s, len}) => {
  const f = useCurrentFrame(); const e = Easing.inOut(Easing.cubic)(f / Math.max(1, len));
  const dur = DUR[s.src] ?? 8; const ss = Math.max(0, Math.min(s.ss, dur - len / PL_FPS - 0.3));
  const idx = s.src.slice(1); const z = 1.04 + 0.1 * e;
  if (s.src === 'X') return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 70% 50%, #0f3a44 0%, #07161c 60%, #05090c 100%)'}}><Scan f={f} /></AbsoluteFill>;
  return (
    <AbsoluteFill style={{background: '#0b0c0f', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: '60% 50%'}}><OffthreadVideo src={staticFile(`pcoslong/${s.src[0] === 'L' ? 'L' : 'r'}${idx}.mp4`)} startFrom={Math.round(ss * PL_FPS)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.06) saturate(1.05)'}} /></AbsoluteFill>
      {s.src[0] === 'R' && <AbsoluteFill style={{background: 'linear-gradient(135deg, rgba(255,170,90,.22), rgba(40,150,160,.22))', mixBlendMode: 'soft-light'}} />}
      {s.src[0] === 'R' && <AbsoluteFill style={{background: 'rgba(255,200,140,.07)', mixBlendMode: 'screen'}} />}
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(11,12,15,.7) 0%, rgba(11,12,15,.25) 45%, rgba(11,12,15,0) 70%)'}} />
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
      {s.sub && <div style={{position: 'absolute', right: 70, top: 110}}><Pill label="Subscribe" icon="🔔" f={f} d={20} hot /></div>}
    </AbsoluteFill>
  );
};

const Caption: React.FC<{s: Shot; f: number}> = ({s, f}) => {
  const k = sp(f, 4, {damping: 13, stiffness: 200, mass: 0.6});
  return <div style={{position: 'absolute', left: 140, right: 140, bottom: 84, textAlign: 'center', transform: `translateY(${(1 - k) * 20}px)`, opacity: Math.min(1, k * 1.6)}}>
    <span style={{display: 'inline-block', fontFamily: IS, fontWeight: 400, fontSize: 54, lineHeight: 1.18, color: INK, textShadow: '0 4px 0 rgba(0,0,0,.55), 0 8px 34px rgba(0,0,0,.85)', }}>{s.cap}</span></div>;
};

const Frame: React.FC<{s?: Shot}> = ({s}) => {
  const f = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(11,12,15,.6) 0%, rgba(11,12,15,0) 18%, rgba(11,12,15,0) 62%, rgba(11,12,15,.85) 100%)'}} />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 240px rgba(0,0,0,.5)'}} />
      <Img src={staticFile('emblem.png')} style={{position: 'absolute', left: 60, top: 34, width: 54, height: 76, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.6))'}} />
      <div style={{position: 'absolute', left: 128, top: 58, fontFamily: IS, fontWeight: 400, fontSize: 28, letterSpacing: 6, color: GOLD2, textShadow: '0 3px 14px rgba(0,0,0,.7)'}}>LUMINA MEDICAL</div>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 6, width: `${(f / PL_FRAMES) * 100}%`, background: `linear-gradient(90deg, ${GOLD}00, ${GOLD})`}} />
      <div style={{position: 'absolute', left: 40, bottom: 22, fontFamily: SG, fontWeight: 500, fontSize: 22, color: 'rgba(246,241,228,.8)'}}>Educational only, not medical advice</div>
      <div style={{position: 'absolute', right: 40, bottom: 22, fontFamily: SG, fontWeight: 600, fontSize: 22, color: GOLD2}}>{s ? (s.src[0] === 'L' ? 'AI-generated visuals' : s.src === 'X' ? 'Animation' : 'Stock footage: Pexels') : ''}</div>
    </>
  );
};

export const PcosLong: React.FC = () => {
  const f = useCurrentFrame();
  const cur = SHOTS.find((s) => f >= Math.round(s.a * PL_FPS) && f < Math.round(s.b * PL_FPS)) ?? SHOTS[SHOTS.length - 1];
  return (
    <AbsoluteFill style={{background: '#0b0c0f'}}>
      <FontLoader /><FontLoader2 />
      {SHOTS.map((s, i) => {
        const from = Math.round(s.a * PL_FPS); const len = Math.round((s.b - s.a) * PL_FPS) + 6;
        return <Sequence key={i} from={from} durationInFrames={len} layout="none"><ShotView s={s} len={len} /></Sequence>;
      })}
      <Frame s={cur} />
    </AbsoluteFill>
  );
};
