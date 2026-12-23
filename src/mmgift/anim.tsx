// full-screen animated explainer scenes (t = seconds since the scene started)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ease, pop, rnd, GOLD, RED, GREEN, ICE, WHITE, HG, BD} from '../mmret/theme';

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const Label: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; children: React.ReactNode}> = ({x, y, s = 44, c = WHITE, o = 1, children}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={HG} fontWeight={800} fontSize={s} fill={c} opacity={o}>{children}</text>
);
const Card: React.FC<{x: number; y: number; w: number; g?: number; o?: number; r?: number}> = ({x, y, w, g = 0, o = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={o}>
    <rect x={-w / 2} y={-w * 0.31} width={w} height={w * 0.62} rx={w * 0.08} fill={g > 0.5 ? '#3a4254' : '#b51a28'} stroke="rgba(255,255,255,.35)" strokeWidth="2" />
    <rect x={-w * 0.36} y={-w * 0.31} width={w * 0.08} height={w * 0.62} fill="#1d3166" />
    <rect x={-w * 0.2} y={-w * 0.08} width={w * 0.17} height={w * 0.13} rx={w * 0.02} fill={g > 0.5 ? '#77809a' : GOLD} />
  </g>
);
const Coin: React.FC<{x: number; y: number; r?: number; spin: number}> = ({x, y, r = 30, spin}) => (
  <g transform={`translate(${x} ${y}) scale(${Math.abs(Math.cos(spin)) * 0.8 + 0.2} 1)`}>
    <circle r={r} fill={GOLD} stroke="#9a7420" strokeWidth="4" />
    <text textAnchor="middle" y={r * 0.38} fontFamily={HG} fontWeight={800} fontSize={r * 1.1} fill="#6b4f10">$</text>
  </g>
);

// 40 cards: most get spent (green tick), a few go grey and slide into the sales box
const Drawers: React.FC<{t: number}> = ({t}) => (
  <>
    <g opacity={ease(4.4, 5, t)}>
      <rect x={1560} y={510} width={280} height={280} rx={28} fill="rgba(10,17,30,.9)" stroke={GOLD} strokeWidth="5" />
      <Label x={1700} y={760} c={GOLD}>SALES</Label>
    </g>
    {Array.from({length: 40}).map((_, i) => {
      const col = i % 8, row = Math.floor(i / 8), x0 = 200 + col * 170, y0 = 380 + row * 120;
      const left = i % 7 === 3, p = clamp(pop(t - i * 0.035, 14)), used = clamp((t - 2 - rnd(i) * 2) * 2), go = left ? ease(5 + (i % 5) * 0.2, 6.4 + (i % 5) * 0.2, t) : 0;
      return (
        <g key={i}>
          <Card x={x0 + (1660 - x0) * go} y={y0 + (640 - y0) * go} w={130 * p * (1 - go * 0.35)} g={left ? clamp((t - 4) * 2) : 0} o={left ? 1 : 1 - used * 0.55} r={(rnd(i + 9) - 0.5) * 8} />
          {!left && used > 0 && <path d={`M${x0 - 24} ${y0} l18 18 l32 -36`} fill="none" stroke={GREEN} strokeWidth="11" strokeLinecap="round" opacity={used} />}
        </g>
      );
    })}
    <Label x={880} y={1010} s={52} c={ICE} o={ease(5.4, 6, t)}>the grey ones are never used</Label>
  </>
);

// buyer pays now: coins arc into the shop vault, the drink arrives much later on a timeline
const Loan: React.FC<{t: number}> = ({t}) => {
  const vault = clamp((t - 0.8) / 3.4);
  return (
    <>
      <circle cx={330} cy={520} r={150} fill="rgba(10,17,30,.92)" stroke="#6ea8ff" strokeWidth="6" />
      <circle cx={330} cy={475} r={42} fill="none" stroke="#6ea8ff" strokeWidth="10" /><path d="M255 590 C260 505 400 505 405 590" fill="none" stroke="#6ea8ff" strokeWidth="10" />
      <Label x={330} y={730}>You</Label>
      <rect x={1440} y={330} width={320} height={360} rx={30} fill="rgba(10,17,30,.92)" stroke={GOLD} strokeWidth="6" />
      <rect x={1452} y={678 - 336 * vault} width={296} height={336 * vault} rx={20} fill={GOLD} opacity={0.3} />
      <Label x={1600} y={500} s={96} c={GOLD}>${Math.round(50 * vault)}</Label>
      <Label x={1600} y={750}>Shop holds it</Label>
      {Array.from({length: 10}).map((_, i) => { const p = clamp((t - 0.4 - i * 0.32) / 1.2); if (p <= 0 || p >= 1) return null; return <Coin key={i} x={480 + 960 * p} y={520 - Math.sin(p * Math.PI) * 210} spin={t * 6 + i} />; })}
      <line x1={260} y1={820} x2={260 + 1400 * ease(2, 6.5, t)} y2={820} stroke={ICE} strokeWidth="8" strokeLinecap="round" />
      {['Today', 'Weeks', 'Months', 'Maybe never'].map((m, i) => { const x = 260 + i * 466, o = ease(2 + i * 1.15, 2.4 + i * 1.15, t); return <g key={i} opacity={o}><circle cx={x} cy={820} r={18} fill={i === 3 ? RED : GOLD} /><Label x={x} y={895} s={38} c={i === 3 ? RED : WHITE}>{m}</Label></g>; })}
    </>
  );
};

// shop fails: the money runs out before it reaches the card holder at the back
const Queue: React.FC<{t: number}> = ({t}) => {
  const who = ['Lenders', 'Staff & tax', 'Suppliers', 'Others', 'You'];
  const pot = 1 - ease(1.6, 6, t);
  return (
    <>
      <rect x={130} y={430} width={250} height={380} rx={26} fill="rgba(10,17,30,.92)" stroke={ICE} strokeWidth="5" />
      <rect x={142} y={798 - 356 * pot} width={226} height={356 * pot} rx={18} fill={GOLD} opacity={0.85} />
      <Label x={255} y={880}>Money left</Label>
      {who.map((w, i) => { const x = 600 + i * 290, p = clamp(pop(t - 0.3 - i * 0.18, 13)), got = i < 3 ? ease(2 + i * 1.3, 2.9 + i * 1.3, t) : 0, you = i === 4; return (
        <g key={i} transform={`translate(${x} ${620 + (1 - p) * 120 + Math.sin(t * 2 + i) * 5})`} opacity={p}>
          <circle r={70} cy={-70} fill={you ? RED : '#22304c'} stroke={WHITE} strokeWidth="4" /><path d="M-105 150 C-105 -10 105 -10 105 150 Z" fill={you ? RED : '#22304c'} stroke={WHITE} strokeWidth="4" />
          <Label x={0} y={215} s={40}>{w}</Label>
          {got > 0 && got < 1 && <Coin x={-x + 255 + (x - 255) * got} y={-Math.sin(got * Math.PI) * 280} spin={t * 7} />}
          {got >= 1 && <path d="M-30 -190 l22 22 l40 -46" fill="none" stroke={GREEN} strokeWidth="13" strokeLinecap="round" />}
          {you && <Label x={0} y={-180} s={90} c={RED} o={ease(5.6, 6.2, t)}>$0?</Label>}
        </g>); })}
    </>
  );
};

// five year floor, then fees only after twelve months
const Years: React.FC<{t: number}> = ({t}) => {
  const p = ease(0.8, 4.5, t);
  return (
    <>
      <rect x={180} y={560} width={1560} height={70} rx={35} fill="rgba(255,255,255,.12)" />
      <rect x={180} y={560} width={Math.max(70, 1560 * p)} height={70} rx={35} fill={GOLD} />
      {[0, 1, 2, 3, 4, 5].map((y) => { const x = 180 + y * 312, on = p >= y / 5 - 0.01; return <g key={y}><circle cx={x} cy={595} r={on ? 44 : 30} fill={on ? WHITE : '#22304c'} /><Label x={x} y={610} s={40} c={on ? '#0A111C' : ICE}>{y}</Label><Label x={x} y={700} s={32} c={ICE}>{y === 0 ? 'bought' : y === 1 ? 'year' : 'years'}</Label></g>; })}
      <Card x={180 + 1560 * p} y={450 + Math.sin(t * 3) * 8} w={210} r={Math.sin(t * 2) * 5} />
      <g opacity={ease(5, 5.6, t)}><path d="M492 740 v60 h1248" fill="none" stroke={RED} strokeWidth="8" /><Label x={1110} y={865} s={46} c={RED}>inactivity fees possible only after 12 idle months</Label></g>
      <Label x={960} y={380} s={80} c={GOLD} o={ease(4, 4.6, t)}>At least 5 years</Label>
    </>
  );
};

// "breakage": a plate cracks, the pieces fall away and coins are left behind
const Plates: React.FC<{t: number}> = ({t}) => {
  const b = ease(1.4, 2.6, t);
  return (
    <g transform="translate(1380 600)">
      {Array.from({length: 7}).map((_, i) => { const a0 = (i / 7) * Math.PI * 2, a1 = ((i + 1) / 7) * Math.PI * 2, m = (a0 + a1) / 2, R = 240 * clamp(pop(t, 13)); const pt = (a: number, r: number) => `${Math.cos(a) * r} ${Math.sin(a) * r}`; return <path key={i} d={`M0 0 L${pt(a0, R)} A${R} ${R} 0 0 1 ${pt(a1, R)} Z`} fill="#e9edf5" stroke="#8a93a8" strokeWidth="4" opacity={1 - ease(2.4, 3.4, t)} transform={`translate(${Math.cos(m) * 190 * b} ${Math.sin(m) * 190 * b + 260 * b * b}) rotate(${(rnd(i) - 0.5) * 120 * b})`} />; })}
      {Array.from({length: 9}).map((_, i) => { const q = clamp(pop(t - 2.3 - i * 0.12, 12)); return q <= 0 ? null : <Coin key={i} x={(i % 3 - 1) * 110} y={(Math.floor(i / 3) - 1) * 110 - (1 - q) * 300} r={46} spin={t * 2 + i * 0.6} />; })}
    </g>
  );
};

// prepaid balances pile up: stacks of coins grow while the total counts
const Pile: React.FC<{t: number}> = ({t}) => (
  <>
    {Array.from({length: 9}).map((_, c) => { const n = Math.floor((4 + c * 1.3) * ease(0.4 + c * 0.25, 3.4 + c * 0.35, t)); return <g key={c}>{Array.from({length: n}).map((_, i) => <ellipse key={i} cx={1010 + c * 100} cy={890 - i * 34} rx={44} ry={17} fill={GOLD} stroke="#7d5d17" strokeWidth="4" />)}</g>; })}
    <path d="M990 700 C1250 680 1500 560 1810 330" fill="none" stroke={RED} strokeWidth="10" strokeLinecap="round" strokeDasharray="1100" strokeDashoffset={1100 * (1 - ease(3, 5.5, t))} />
  </>
);

// behind the counter: money drops into the till now, the shelf stays full
const Till: React.FC<{t: number}> = ({t}) => (
  <>
    <rect x={1150} y={720} width={560} height={200} rx={24} fill="#1b2640" stroke={ICE} strokeWidth="5" />
    <rect x={1190} y={770} width={480} height={20} rx={10} fill="#0a111c" />
    <Label x={1430} y={880}>Till</Label>
    {Array.from({length: 12}).map((_, i) => { const p = clamp((t - 0.5 - i * 0.45) / 0.8); return p <= 0 || p >= 1 ? null : <Coin key={i} x={1430 + Math.sin(i * 2) * 180 * (1 - p)} y={300 + 470 * p * p} r={38} spin={t * 7 + i} />; })}
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${1190 + i * 150} ${420 + Math.sin(t * 1.5 + i) * 4})`} opacity={clamp(pop(t - 2.6 - i * 0.15, 12))}><rect x={-55} y={-55} width={110} height={110} rx={12} fill="#7a5a36" stroke="#d9b27a" strokeWidth="4" /><path d="M-55 -15 H55 M0 -55 V55" stroke="#d9b27a" strokeWidth="6" /></g>)}
    <Label x={1415} y={550} s={40} c={ICE} o={ease(3.2, 3.8, t)}>still on the shelf</Label>
  </>
);

// accounting move: coins hop from the "debt" column into the "sales" column
const Books: React.FC<{t: number}> = ({t}) => {
  const moved = Array.from({length: 6}).map((_, i) => ease(1.6 + i * 0.5, 2.5 + i * 0.5, t));
  return (
    <>
      {[[520, 'Debt (still owed)', ICE], [1400, 'Sales (kept)', GREEN]].map(([x, h, c], j) => <g key={j} opacity={ease(j * 0.3, 0.6 + j * 0.3, t)}><rect x={Number(x) - 330} y={420} width={660} height={520} rx={30} fill="rgba(10,17,30,.92)" stroke={String(c)} strokeWidth="6" /><Label x={Number(x)} y={500} c={String(c)}>{h}</Label></g>)}
      {moved.map((m, i) => { const col = i % 3, row = Math.floor(i / 3), ax = 370 + col * 150, ay = 640 + row * 160; return <Coin key={i} x={ax + 880 * m} y={ay - Math.sin(m * Math.PI) * 260} r={56} spin={m * Math.PI * 4} />; })}
      <path d="M880 660 H1040 m-40 -34 l40 34 l-40 34" fill="none" stroke={GOLD} strokeWidth="14" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 5)} />
    </>
  );
};

// the loan is locked to one shop: the card tries the rival door and bounces back
const Lock: React.FC<{t: number}> = ({t}) => {
  const go = ease(2.2, 3.2, t) - ease(3.3, 4.2, t);
  const shop = (x: number, c: string, h: string) => (<g transform={`translate(${x} 560)`}><rect x={-170} y={-60} width={340} height={300} rx={14} fill="rgba(10,17,30,.94)" stroke={c} strokeWidth="6" /><path d="M-200 -60 L0 -180 L200 -60 Z" fill={c} opacity={0.9} /><rect x={-55} y={80} width={110} height={160} fill={c} opacity={0.35} /><Label x={0} y={315} c={c}>{h}</Label></g>);
  return (
    <>
      {shop(1110, GOLD, 'This shop')}
      {shop(1640, '#7b869e', 'Rival next door')}
      <Card x={620 + 800 * go} y={700 - Math.sin(go * Math.PI) * 120} w={300} r={go * 14} />
      <g transform={`translate(470 780) scale(${clamp(pop(t - 0.6, 12))})`}><path d="M-38 0 v-40 a38 38 0 0 1 76 0 v40" fill="none" stroke={ICE} strokeWidth="16" /><rect x={-62} y={-6} width={124} height={100} rx={16} fill={GOLD} /><circle cy={40} r={13} fill="#3b2c06" /></g>
      <path d="M1490 620 l80 80 m0 -80 l-80 80" stroke={RED} strokeWidth="24" strokeLinecap="round" opacity={ease(3.1, 3.4, t)} />
    </>
  );
};

// a $30 item: $25 from the card, $5 slides out of the buyer's own wallet
const Extra: React.FC<{t: number}> = ({t}) => {
  const a = ease(1.8, 2.8, t), b = ease(3.8, 4.8, t);
  return (
    <>
      <rect x={1010} y={560} width={720} height={110} rx={24} fill="rgba(255,255,255,.14)" />
      <rect x={1010} y={560} width={600 * a} height={110} rx={24} fill="#b51a28" />
      <rect x={1010 + 600} y={560} width={120 * b} height={110} rx={16} fill={GOLD} />
      <Label x={1370} y={520} s={64}>$30 item</Label>
      <Label x={1310} y={635} o={a}>card $25</Label>
      <Label x={1670} y={760} s={60} c={GOLD} o={b}>+ $5 yours</Label>
      <Card x={1310} y={890 - 120 * a} w={220} o={1 - a} />
      <rect x={300} y={770} width={300} height={190} rx={28} fill="#5a3b22" stroke="#d9b27a" strokeWidth="6" opacity={ease(3, 3.6, t)} />
      {b > 0 && b < 1 && <Coin x={450 + 1220 * b} y={770 - Math.sin(b * Math.PI) * 330 - 155 * b} r={52} spin={t * 8} />}
    </>
  );
};

const S: Record<string, React.FC<{t: number}>> = {drawers: Drawers, loan: Loan, queue: Queue, years: Years, plates: Plates, pile: Pile, till: Till, books: Books, lock: Lock, extra: Extra};
export const Scene: React.FC<{k: string; t: number}> = ({k, t}) => {
  const C = S[k];
  return t < 0 ? null : <AbsoluteFill style={{opacity: ease(0, 0.35, t)}}><svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{fontFamily: BD}}><defs><linearGradient id="veil" x1="0" y1="0" x2="0" y2="1"><stop offset="0.2" stopColor="#060a12" stopOpacity="0" /><stop offset="0.34" stopColor="#060a12" stopOpacity="0.74" /></linearGradient></defs><rect width="1920" height="1080" fill="url(#veil)" /><C t={t} /></svg></AbsoluteFill>;
};
