import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts, FPS, Finish, Brand, ease, pop, GOLD, RED, GREEN, ICE, WHITE, HG, MN, IS, BD, Dust, Logo, Stage, rnd} from '../mmret/theme';
import {In, Card, Big, Sm, Tag, IK, IconCard, Stamp, Note, count, BLUE} from '../mmret/gfx';
import POLY from './poly.json';
import {Slide, SubButton, ShareButton, QrAd} from '../mmret/scenesE';

export const GIFT_TOTAL_S = 438;
export const GIFT_TOTAL = GIFT_TOTAL_S * FPS;
const C: Record<string, string> = {g: GOLD, r: RED, n: GREEN, b: BLUE, w: WHITE};

// foreground cut-outs (800x450 coords) that float above the still: 2.5D layer motion
const Layers: React.FC<{f: string; t: number; base: React.CSSProperties}> = ({f, t, base}) => (
  <>{((POLY as Record<string, number[][][]>)[f] || []).map((pl, j) => {
    const cx = pl.reduce((a, q) => a + q[0], 0) / pl.length / 8, cy = pl.reduce((a, q) => a + q[1], 0) / pl.length / 4.5;
    const up = 1 - Math.pow(1 - Math.min(1, t / 1.4), 3), k = 1 + 0.035 * up + 0.006 * Math.sin(t * 1.6 + j), dy = -9 * up + Math.sin(t * 1.6 + j) * 3;
    const clip = `polygon(${pl.map((q) => `${q[0] / 8}% ${q[1] / 4.5}%`).join(',')})`;
    const sweep = ((t * 0.55 + j * 0.4) % 2.2) * 100 - 40;
    return (
      <AbsoluteFill key={j} style={base}>
        <AbsoluteFill style={{transform: `translateY(${dy}px) scale(${k})`, transformOrigin: `${cx}% ${cy}%`, filter: `drop-shadow(0 ${18 * up}px ${22 * up}px rgba(0,0,0,.5))`}}>
          <AbsoluteFill style={{clipPath: clip}}>
            <Img src={staticFile(`mmgift/${f}.webp`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            <AbsoluteFill style={{background: `linear-gradient(105deg, transparent ${sweep - 9}%, rgba(255,236,200,.22) ${sweep}%, transparent ${sweep + 9}%)`, mixBlendMode: 'screen'}} />
          </AbsoluteFill>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  })}</>
);
// still image with a slow camera move; m picks direction so a reused image reads as a new shot
const Still: React.FC<{f: string; t: number; d: number; m: number; side: string}> = ({f, t, d, m, side}) => {
  const p = t / Math.max(d, 1);
  const z = m % 3 === 1 ? 1.26 - 0.12 * p : 1.08 + 0.14 * p;
  const x = m % 3 === 2 ? 40 - 80 * p : (m % 2 ? 1 : -1) * 18 * p;
  const cam: React.CSSProperties = {transform: `perspective(1600px) rotateY(${Math.sin(t * 0.55 + m) * 2.6}deg) rotateX(${Math.cos(t * 0.43 + m) * 1.4}deg) scale(${z + 0.05}) translate(${x}px, ${Math.sin(t * 0.5) * 6}px)`, filter: 'brightness(1.14) contrast(1.06) saturate(1.1)', transformOrigin: m % 2 ? '70% 40%' : '35% 60%'};
  return (
    <AbsoluteFill style={{background: '#0A111C', overflow: 'hidden'}}>
      <Img src={staticFile(`mmgift/${f}.webp`)} style={{width: '100%', height: '100%', objectFit: 'cover', ...cam}} />
      <Layers f={f} t={t} base={cam} />
      <AbsoluteFill style={{background: side === 'full' ? 'rgba(6,10,18,.55)' : 'rgba(6,10,18,.04)'}} />
      {side === 'left' && <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,8,14,.9) 0%, rgba(5,8,14,.5) 40%, transparent 68%)'}} />}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,8,14,.7) 0%, transparent 28%)'}} />
      <AbsoluteFill style={{background: `linear-gradient(112deg, transparent ${((t * 0.32 + m * 0.3) % 1.6) * 100 - 30}%, rgba(255,222,160,.16) ${((t * 0.32 + m * 0.3) % 1.6) * 100 - 12}%, transparent ${((t * 0.32 + m * 0.3) % 1.6) * 100 + 6}%)`, mixBlendMode: 'screen'}} />
      {['s4', 's6', 's7'].includes(f) && Array.from({length: 7}).map((_, i) => { const sp = 40 + rnd(i + m) * 90, y = 1120 - ((t * sp + rnd(i * 3 + m) * 1100) % 1180), x0 = 1050 + rnd(i * 7 + m) * 830, sz = 22 + rnd(i + 2) * 34; return <div key={i} style={{position: 'absolute', left: x0 + Math.sin(t * 1.3 + i) * 26, top: y, width: sz, height: sz, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #ffe9a8, #c99a2e)', opacity: 0.4, transform: `scaleX(${Math.abs(Math.cos(t * 2.4 + i)) * 0.85 + 0.15})`, filter: sz > 44 ? 'blur(3px)' : undefined}} />; })}
    </AbsoluteFill>
  );
};

type E =
  | ['big', number, number, number, string, number?, string?]
  | ['sm', number, number, number, string]
  | ['tag', number, number, number, string, string?]
  | ['stamp', number, number, number, string, string?]
  | ['icon', number, number, number, IK, string, string?, string?, number?, number?]
  | ['card', number, number, number, number, string, string?, string?]
  | ['link', number, string, string?]
  | ['count', number, number, number, number, string, string, number?, string?]
  | ['bar', number, number, string, number, string, string]
  | ['ring', number, number, number, number, string]
  | ['note', number, string]
  | ['fly', number, number, [number, number, number, number, number][]]
  | ['steps', number, number];
type B = {a: number; img: string; side?: 'left' | 'full'; title?: React.ReactNode; ty?: number; ts?: number; ta?: number; ch?: [number, string]; e?: E[]};

const Link: React.FC<{t: number; d: string; color: string}> = ({t, d, color}) => {
  const f = useCurrentFrame(); if (t <= 0) return null; const p = ease(0, 0.8, t);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width="1920" height="1080"><path d={d} fill="none" stroke={color} strokeWidth="8" strokeDasharray="4 18" strokeLinecap="round" strokeDashoffset={-f * 1.8} opacity={p} /></svg>
      {t > 0.6 && [0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 0, top: 0, width: 92, height: 58, borderRadius: 9, background: 'linear-gradient(135deg,#d4303a,#8e1220)', boxShadow: '0 8px 18px rgba(0,0,0,.55)', offsetPath: `path('${d}')`, offsetDistance: `${(((t - 0.6) * 0.45 + i / 3) % 1) * 100}%`} as any}><div style={{position: 'absolute', left: 14, top: 18, width: 18, height: 15, borderRadius: 3, background: GOLD}} /></div>)}
    </AbsoluteFill>
  );
};
// hero card flying between keyframes [time, x, y, scale, spinDeg]
const Fly: React.FC<{T: number; a: number; z: number; k: [number, number, number, number, number][]}> = ({T, a, z, k}) => {
  if (T < a || T > z) return null;
  let i = 0; while (i < k.length - 2 && T > k[i + 1][0]) i++;
  const p = ease(k[i][0], k[i + 1][0], T); const L = (j: number) => k[i][j] + (k[i + 1][j] - k[i][j]) * p;
  const ry = L(4) + Math.sin(T * 1.7) * 14, rx = Math.cos(T * 1.3) * 9, back = Math.cos((ry * Math.PI) / 180) < 0;
  return (
    <div style={{position: 'absolute', left: L(1), top: L(2) + Math.sin(T * 2.1) * 10, width: 520, height: 328, opacity: ease(a, a + 0.3, T) * (1 - ease(z - 0.3, z, T)), transform: `perspective(1400px) rotateY(${ry}deg) rotateX(${rx}deg) rotate(-6deg) scale(${L(3)})`}}>
      <div style={{width: '100%', height: '100%', borderRadius: 30, position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg,#d92f3b,#a3121f 55%,#6e0a14)', boxShadow: '0 50px 80px rgba(0,0,0,.6), inset 0 2px 0 rgba(255,255,255,.35)'}}>
        {!back && <><div style={{position: 'absolute', left: 60, top: 0, width: 34, height: '100%', background: 'linear-gradient(90deg,#0d1f4a,#2a4486,#0d1f4a)'}} /><div style={{position: 'absolute', left: 130, top: 118, width: 82, height: 66, borderRadius: 12, background: 'linear-gradient(135deg,#ffe9a8,#c99a2e)'}} /><svg width="180" height="130" style={{position: 'absolute', left: 0, top: 6}}><path d="M77 55 C20 0 0 60 77 62 C154 60 134 0 77 55 M77 62 L45 122 M77 62 L112 118" fill="none" stroke="#2a4486" strokeWidth="15" strokeLinecap="round" /></svg></>}
        {back && <div style={{position: 'absolute', left: 0, top: 60, width: '100%', height: 66, background: '#16121a'}} />}
        <div style={{position: 'absolute', inset: 0, background: `linear-gradient(115deg, transparent ${((T * 45) % 180) - 40}%, rgba(255,255,255,.28) ${((T * 45) % 180) - 25}%, transparent ${((T * 45) % 180) - 10}%)`}} />
      </div>
    </div>
  );
};
const MOVES: [number, string, string][] = [[379.8, 'Open the drawer', 'find every card you own'], [385, 'Write the balance', 'on each one'], [389, 'Spend small ones first', 'pay the rest another way'], [397, 'Would they go there?', 'ask before you buy a card']];
const Steps: React.FC<{T: number; cur: number}> = ({T, cur}) => (
  <>{MOVES.map(([at, h, sub], i) => { if (T < at) return null; const on = i === cur, p = pop(T - at, 12); return (
    <div key={i} style={{position: 'absolute', left: 120, top: 320 + i * 165, width: 900, height: 145, borderRadius: 24, display: 'flex', alignItems: 'center', gap: 28, padding: '0 30px', background: 'rgba(10,17,30,.92)', border: `3px solid ${on ? GOLD : 'rgba(255,255,255,.2)'}`, boxShadow: on ? `0 0 44px ${GOLD}66` : 'none', transform: `translateX(${(1 - p) * -200 + (on ? 26 : 0)}px)`, opacity: on ? 1 : 0.75}}>
      <div style={{width: 92, height: 92, borderRadius: 46, background: on ? GOLD : '#22304c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HG, fontWeight: 800, fontSize: 56, color: on ? '#0A111C' : WHITE}}>{i + 1}</div>
      <div><div style={{fontFamily: HG, fontWeight: 800, fontSize: 54, color: WHITE}}>{h}</div><div style={{fontFamily: BD, fontWeight: 500, fontSize: 32, color: ICE}}>{sub}</div></div>
    </div>); })}</>
);
const R = (s: string) => <span style={{color: RED}}>{s}</span>;
const G = (s: string) => <span style={{color: GOLD}}>{s}</span>;

const BEATS: B[] = [
  {a: 0, img: 's1', title: <>{G('$200 million')}<br />of coffee nobody ordered</>, ts: 96, ty: 240, e: [['stamp', 3.4, 130, 640, 'NO CUP'], ['stamp', 4.6, 470, 660, 'NO BARISTA'], ['stamp', 5.8, 930, 640, 'NOT ONE BEAN']]},
  {a: 10.6, img: 's3', title: <>Money loaded.<br />Never expected to be spent.</>, ty: 200, e: [['tag', 14, 130, 500, 'GIFT CARD MONEY', 'g'], ['bar', 11.4, 640, 'Loaded on the card', 0.8, '$50', 'g'], ['bar', 13.6, 800, 'Spent so far', 0.02, '$0', 'r']]},
  {a: 17.6, img: 's2', title: <>This week, millions<br />unwrapped one</>, ty: 200, e: [['tag', 22.9, 130, 500, 'MAYBE YOU TOO', 'n'], ['big', 25, 130, 640, 'Who really gets your gift?', 84, 'g']]},
  {a: 27.2, img: 's7', ch: [1, 'The pile'], title: 'A very big habit', e: [['count', 32, 130, 360, 29, '$', 'B', 0, 'g'], ['sm', 33.5, 140, 650, 'expected US gift card spending, holiday 2025'], ['note', 30, 'Source: National Retail Federation, 2025']]},
  {a: 37.2, img: 's7', side: 'full', title: 'More than 4 in 10 shoppers', e: [['ring', 37.6, 180, 330, 0.43, 'g'], ['big', 38.5, 800, 500, 'planned to buy one', 70], ['note', 38, 'NRF: 43% of shoppers plan to buy at least one gift card']]},
  {a: 41.2, img: 's2', title: 'The easiest present', e: [['card', 43.8, 120, 400, 420, 'No size', undefined, 'g'], ['card', 44.9, 570, 400, 420, 'No colour', undefined, 'g'], ['card', 45.8, 1020, 400, 520, 'No wrong choice', undefined, 'n']]},
  {a: 47.5, img: 's4', side: 'full', title: 'Look at the till', e: [['icon', 50.6, 200, 400, 'person', 'You', 'hand over $50', 'b'], ['icon', 52.3, 1300, 400, 'shop', 'The shop', 'hands you plastic', 'g'], ['link', 50.8, 'M660 520 C 860 400 1060 400 1280 520', 'n'], ['link', 52.5, 'M1280 680 C 1060 800 860 800 660 680', 'r'], ['tag', 54.4, 540, 900, 'THEY GET MONEY · YOU GET A PROMISE', 'g']]},
  {a: 58.6, img: 's6', title: <>On the books,<br />it is {R('a debt')}</>, ty: 200, e: [['sm', 61, 130, 440, 'not income yet'], ['stamp', 64.1, 140, 600, 'SOME ARE NEVER COLLECTED']]},
  {a: 67.6, img: 's4', ch: [2, 'Follow one card'], title: 'Follow one card', e: [['tag', 69.8, 120, 340, 'MADE-UP NUMBERS · TO SHOW THE LOGIC', 'r'], ['icon', 72.7, 120, 450, 'tag', '$50', 'coffee card', 'g', 440, 430]]},
  {a: 76.2, img: 's1', side: 'full', title: 'A few drinks later', e: [['card', 76.5, 160, 380, 700, '- $46 gone', 'spent', 'n'], ['card', 78.4, 1040, 380, 700, '$4 left', 'not enough for your usual', 'r']]},
  {a: 81.4, img: 's3', title: <>Into the {R('drawer')}</>, e: [['card', 83.2, 120, 380, 800, 'Spend more of your own money', 'to get the $4 out', 'g'], ['card', 87.3, 120, 610, 800, 'Or remember it exists', undefined, 'b']]},
  {a: 89.2, img: 's3', side: 'full', title: 'Now picture millions of drawers', e: [['card', 92, 160, 420, 500, 'Spend it all', 'ending 1', 'g'], ['card', 95.8, 710, 420, 500, 'Spend more', 'the shop loves this', 'n'], ['card', 98.6, 1260, 420, 500, 'Some stays', 'ending 3', 'r']]},
  {a: 101, img: 's6', ch: [3, 'The word for it'], title: 'Accountants have a word', e: [['big', 103.5, 120, 360, 'BREAKAGE', 220, 'r'], ['sm', 105, 130, 640, 'prepaid money a company does not expect anyone to use'], ['tag', 107, 130, 780, 'PAID · NEVER USED · KEPT', 'g']]},
  {a: 109.8, img: 's5', title: 'Sounds like broken plates', e: [['stamp', 111.6, 130, 420, 'REALLY: FORGOTTEN MONEY'], ['tag', 114.4, 130, 640, 'CANNOT BE TAKEN ON DAY ONE', 'g']]},
  {a: 116.6, img: 's6', side: 'full', title: 'First they study the past', e: [['icon', 117.2, 200, 400, 'eye', 'How fast', 'cards are used', 'b', 560], ['icon', 121.4, 1160, 400, 'box', 'How much', 'gets left behind', 'r', 560]]},
  {a: 123.4, img: 's6', title: <>Then a slice moves<br />into {G('revenue')}</>, ty: 190, e: [['card', 124.5, 130, 520, 420, 'Forgotten money', undefined, 'r'], ['link', 125.5, 'M560 640 C 760 560 900 560 1090 640', 'g'], ['card', 126.3, 1100, 520, 420, 'Sales line', 'goes up', 'n'], ['stamp', 128.5, 130, 820, 'NO PRODUCT LEAVES THE SHELF']]},
  {a: 131.8, img: 's3', title: <>How big can<br />leftovers get?</>, ty: 220, ts: 100, e: [['tag', 135, 130, 540, 'ONE COMPANY TELLS US EVERY YEAR', 'g'], ['card', 133.2, 130, 640, 820, 'Paid for', 'never collected', 'r']]},
  {a: 137.3, img: 's4', side: 'full', ch: [4, 'The Starbucks number'], title: 'Starbucks, year to Sept 2025', e: [['count', 141.5, 320, 380, 222, '$', 'M', 0, 'g'], ['sm', 143, 330, 680, 'recorded as breakage'], ['note', 138, 'Starbucks fiscal 2025 annual report: $200.4M company-operated + $22.0M licensed stores']]},
  {a: 145.3, img: 's1', side: 'full', title: 'Not a lucky year', e: [['bar', 145.6, 300, 'Fiscal 2023', 215 / 222.4, '$215M', 'g'], ['bar', 147.9, 500, 'Fiscal 2024', 207.6 / 222.4, '$208M', 'g'], ['bar', 141.5, 700, 'Fiscal 2025', 1, '$222M', 'r'], ['stamp', 153, 1300, 180, 'AGAIN AND AGAIN'], ['note', 146, 'Source: Starbucks fiscal 2025 annual report']]},
  {a: 154.9, img: 's6', side: 'full', title: 'The pile behind it', e: [['count', 159.4, 130, 340, 1.75, '$', 'B', 2, 'g'], ['sm', 161, 140, 640, 'card balances + reward points not yet used'], ['tag', 168, 140, 780, 'PAID IN ADVANCE', 'r'], ['tag', 172.2, 640, 780, 'COFFEE LATER… OR NEVER', 'g'], ['note', 156, 'Stored value cards and loyalty program balance at 28 Sep 2025: $1,751.7M']]},
  {a: 174.6, img: 's4', title: 'To be fair', e: [['card', 177.8, 120, 380, 760, 'Most is used within a year', undefined, 'n'], ['card', 181.4, 120, 560, 760, 'US cards: no expiry', undefined, 'n'], ['card', 183.4, 120, 740, 760, 'No fees', undefined, 'n']]},
  {a: 185.8, img: 's5', side: 'full', title: <>A small slice of<br />a very large pile</>, ty: 200, ts: 100, e: [['big', 189, 130, 520, 'is still a very large number', 80, 'g'], ['card', 187, 130, 660, 660, 'Small slice', undefined, 'r'], ['card', 188, 830, 660, 660, 'Very large pile', undefined, 'g']]},
  {a: 192.2, img: 's2', title: <>Forgetting is not<br />even the best part</>, ty: 220, ts: 92, e: [['icon', 193.2, 130, 520, 'calendar', 'First', 'your money waits with them', 'g', 560, 400]]},
  {a: 196.7, img: 's4', ch: [5, 'The free loan'], title: 'Load today, drink later', e: [['icon', 197, 120, 420, 'calendar', 'Today', 'you pay', 'g', 360, 380], ['link', 198.5, 'M500 610 C 650 520 800 520 940 610', 'g'], ['icon', 199.8, 960, 420, 'shop', 'Later', 'you drink', 'b', 360, 380], ['tag', 202.2, 130, 870, 'CASH HELD, NOT YET EARNED', 'r'], ['big', 205, 800, 860, 'no interest for you', 62]]},
  {a: 206.4, img: 's6', side: 'full', title: 'This is not a bank', e: [['icon', 206.8, 250, 380, 'factory', 'Bank', 'pays you, follows strict rules', 'b', 600, 440], ['icon', 211.9, 1070, 380, 'tag', 'Gift card', 'not a bank account', 'r', 600, 440], ['big', 214.3, 420, 880, 'you lend to a shop, for free', 70, 'g']]},
  {a: 217.8, img: 's7', title: <>A loan with a {R('lock')}</>, e: [['card', 219.6, 120, 400, 820, 'Spend it in one place only', undefined, 'r'], ['card', 222.8, 120, 580, 820, 'Not at the rival next door', undefined, 'r']]},
  {a: 225.2, img: 's5', side: 'full', title: 'One card, three jobs', e: [['icon', 227.9, 180, 400, 'truck', 'Cash early', undefined, 'g', 480], ['icon', 229.2, 720, 400, 'door', 'You come back', undefined, 'b', 480], ['icon', 230.8, 1260, 400, 'bin', 'Forget it?', 'part stays', 'r', 480]]},
  {a: 233.4, img: 's4', ch: [6, 'The extra spend'], title: 'Watch the shopper', e: [['card', 236.2, 120, 380, 520, '$30 item', undefined, 'w'], ['card', 237.6, 700, 380, 520, '$25 card', undefined, 'g'], ['big', 239.4, 130, 640, '+ $5 from you, without thinking', 70, 'r'], ['sm', 241.3, 140, 760, 'the card feels like free money']]},
  {a: 243.6, img: 's7', title: 'A little left over', e: [['tag', 244.5, 130, 380, 'PULLS YOU BACK', 'g'], ['sm', 246.8, 140, 500, 'and you rarely spend the exact amount'], ['big', 250.6, 130, 660, 'not just a gift:', 70], ['big', 252.4, 130, 760, 'an invitation with your name', 70, 'g']]},
  {a: 254.8, img: 's4', side: 'full', ch: [7, "The till's view"], title: 'Stand behind the counter', e: [['icon', 259.5, 200, 380, 'person', 'Customer pays', undefined, 'b', 520], ['icon', 261.8, 700, 380, 'box', 'Takes the item', undefined, 'g', 520], ['icon', 263.9, 1200, 380, 'door', 'Done', 'money in, goods out', 'n', 520]]},
  {a: 266.3, img: 's7', title: 'A card sale is different', e: [['big', 268.4, 130, 380, 'Money in.', 100, 'n'], ['big', 269.4, 130, 520, 'Nothing out.', 100, 'r'], ['sm', 271.6, 140, 700, 'nothing to cook, pack or post']]},
  {a: 274.1, img: 's4', title: 'The bill comes later', e: [['card', 277.6, 120, 420, 860, 'The shop pays its cost of goods', 'not the number on the card', 'g']]},
  {a: 282.2, img: 's3', title: 'Free advertising', e: [['tag', 285, 130, 380, 'A LOGO IN YOUR WALLET', 'g'], ['sm', 287, 140, 500, 'reminding you where your money waits']]},
  {a: 290, img: 's2', title: 'A new customer', e: [['icon', 290.4, 120, 380, 'person', 'Never visited', undefined, 'b', 380, 400], ['link', 292.6, 'M520 580 C 700 460 800 700 960 580', 'g'], ['icon', 293.3, 980, 380, 'shop', 'At the door', 'first visit prepaid', 'g', 420, 400]]},
  {a: 297.6, img: 's7', title: <>Why they stand<br />beside the till</>, ty: 200, e: [['stamp', 304.7, 130, 540, 'ONE OF THE BEST THINGS TO SELL', 'g']]},
  {a: 308.5, img: 's5', title: <>One risk almost<br />nobody thinks about</>, ty: 220, e: [['big', 312.8, 130, 540, 'What if the shop disappears?', 72, 'r']]},
  {a: 316, img: 's5', side: 'full', ch: [8, 'When the shop falls'], title: 'A promise from one company', e: [['card', 321.1, 260, 420, 640, 'Company goes bankrupt', undefined, 'r'], ['card', 323, 1020, 420, 640, 'Your promise in trouble', undefined, 'r'], ['note', 322, 'General rule; the outcome depends on the country and the case'], ['icon', 316.4, 130, 690, 'shop', 'One company', undefined, 'b', 420, 300]]},
  {a: 325, img: 's5', title: <>Card holders can<br />wait at the back</>, ty: 190, e: [['sm', 326, 130, 420, 'in many cases, treated like others the company owes']].concat([0, 1, 2, 3].map((i) => ['icon', 329.8 + i * 0.3, 120 + i * 260, 600, 'person', i === 3 ? 'You' : 'Owed', undefined, i === 3 ? 'r' : 'w', 230, 260])) as E[]},
  {a: 333.4, img: 's5', title: 'Do not count on it', e: [['card', 333.8, 120, 380, 860, 'Some failing shops honour cards briefly', undefined, 'g'], ['card', 337.6, 120, 560, 860, 'Some stop', undefined, 'r']]},
  {a: 340.6, img: 's2', title: <>A card is never<br />as safe as cash</>, ty: 200, e: [['sm', 344.3, 130, 440, 'cash does not depend on anyone staying in business'], ['stamp', 349, 140, 620, 'SHOP IN TROUBLE? SPEND IT FIRST']]},
  {a: 353.6, img: 's6', side: 'full', ch: [9, 'Your rights'], title: 'US federal law', e: [['count', 358, 180, 360, 5, '', ' years', 0, 'g'], ['sm', 360, 190, 660, 'most gift cards cannot expire for at least this long'], ['card', 363.3, 1080, 340, 660, 'Inactivity fees', 'only after 12 months, and disclosed', 'r'], ['note', 355, 'US Credit CARD Act of 2009 / Regulation E']]},
  {a: 370.6, img: 's6', title: 'Rules differ', e: [['card', 371, 120, 400, 800, 'Some states go further', undefined, 'g'], ['card', 374.4, 120, 580, 800, 'Outside the US? Check your country', undefined, 'b']]},
  {a: 377.8, img: 's3', ch: [10, 'What to do tonight'], title: 'Four simple moves', e: [['steps', 377.8, 0]]},
  {a: 384.5, img: 's6', title: 'Move 2', e: [['steps', 384.5, 1]]},
  {a: 388.5, img: 's4', title: 'Move 3', e: [['steps', 388.5, 2]]},
  {a: 396.4, img: 's2', title: 'Move 4', e: [['steps', 396.4, 3]]},
  {a: 402.7, img: 's6', side: 'full', title: 'Not financial advice', ty: 320, e: [['sm', 406.5, 140, 500, 'A company that earns breakage is not automatically a good stock']]},
  {a: 410.3, img: 'ref', title: 'You thought you gave $50', ty: 190, e: [['big', 413.4, 130, 360, 'The shop got $50 today.', 72, 'g'], ['big', 415.6, 130, 470, 'Your friend got a promise.', 72, 'r'], ['stamp', 418.6, 150, 660, 'THE COMPANY IS PAID EITHER WAY']]},
  {a: 420.8, img: 's3', side: 'full', e: [['big', 421, 420, 230, 'Card in your drawer?', 100, 'w'], ['big', 423.5, 520, 380, 'Follow and share', 100, 'g'], ['sm', 425, 640, 520, 'send it to whoever gave it to you']]},
  {a: 427.6, img: 's1', side: 'full', e: [['tag', 427.8, 130, 220, 'NEXT WEEK', 'g'], ['big', 428.4, 130, 340, 'Another company.', 110], ['big', 429.6, 130, 480, 'Another hidden profit engine.', 110, 'g']]},
  {a: 432, img: 'ref', side: 'full'},
];

const El: React.FC<{e: E; T: number}> = ({e, T}) => {
  const k = e[0];
  if (k === 'fly') return <Fly T={T} a={e[1]} z={e[2]} k={e[3]} />;
  if (k === 'steps') return <Steps T={T} cur={e[2]} />;
  if (k === 'note') return <Note t={T - e[1]} text={e[2]} />;
  if (k === 'link') return <Link t={T - e[1]} d={e[2]} color={C[e[3] || 'g']} />;
  const t = T - (e[1] as number);
  if (k === 'big') return <In t={t} x={e[2]} y={e[3]} dx={-90} dy={0}><Big size={e[5] || 72} color={C[e[6] || 'w']}>{e[4]}</Big></In>;
  if (k === 'sm') return <In t={t} x={e[2]} y={e[3]}><Sm size={46} color={WHITE}>{e[4]}</Sm></In>;
  if (k === 'tag') return <In t={t} x={e[2]} y={e[3]}><Tag size={38} color={C[e[5] || 'g']}>{e[4]}</Tag></In>;
  if (k === 'stamp') return <Stamp t={t} x={e[2]} y={e[3]} text={e[4]} color={C[e[5] || 'r']} size={52} />;
  if (k === 'icon') return <In t={t} x={e[2]} y={e[3]} dy={120}><IconCard dt={t} t={t} k={e[4]} title={e[5]} sub={e[6]} color={C[e[7] || 'g']} w={e[8] || 420} h={e[9] || 400} size={(e[8] || 420) < 300 ? 90 : 150} /></In>;
  if (k === 'card') return <In t={t} x={e[2]} y={e[3]} dx={-110}><Card w={e[4]} h={e[7] === 'w' || (e[4] as number) < 760 ? 230 : 164} color={C[e[7] || 'g']}><Big size={(e[5] as string).length > 26 ? 52 : 70}>{e[5]}</Big>{e[6] && <Sm size={40}>{e[6]}</Sm>}</Card></In>;
  if (k === 'count') return <In t={t} x={e[2]} y={e[3]}><Big size={270} color={C[e[8] || 'g']}>{e[5]}{count(e[4], t, 1.5, e[7] || 0)}{e[6]}</Big></In>;
  if (k === 'bar') { const p = ease(e[1], (e[1] as number) + 1.2, T); if (T < e[1]) return null; return <div style={{position: 'absolute', left: 140, top: e[2]}}><Sm size={38} color={WHITE}>{e[3]}</Sm><div style={{display: 'flex', alignItems: 'center', gap: 28, marginTop: 8}}><div style={{width: Math.max(16, 1250 * e[4] * p), height: 92, borderRadius: 14, background: C[e[6]], boxShadow: `0 0 36px ${C[e[6]]}77`}} /><Big size={80} color={C[e[6]]}>{e[5]}</Big></div></div>; }
  if (k === 'ring') { const r = 42, c = 2 * Math.PI * r, p = e[4] * ease(e[1], (e[1] as number) + 1.3, T); return <In t={t} x={e[2]} y={e[3]}><div style={{position: 'relative', width: 540, height: 540}}><svg width={540} height={540} viewBox="0 0 100 100"><circle cx="50" cy="50" r={r} fill="rgba(8,14,24,.88)" stroke="rgba(255,255,255,.16)" strokeWidth="11" /><circle cx="50" cy="50" r={r} fill="none" stroke={C[e[5]]} strokeWidth="11" strokeLinecap="round" strokeDasharray={`${c * p} ${c}`} transform="rotate(-90 50 50)" /></svg><div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Big size={120} color={C[e[5]]}>{Math.round(p * 100)}%</Big></div></div></In>; }
  return null;
};

const Beat: React.FC<{b: B; d: number; i: number}> = ({b, d, i}) => {
  const t = useCurrentFrame() / FPS; const T = b.a + t;
  const en = 1 - Math.pow(1 - Math.min(1, t / 0.4), 3); const x = Math.pow(Math.max(0, Math.min(1, (t - (d - 0.2)) / 0.2)), 2);
  const dir = i % 3; const tx = (dir === 0 ? 140 : dir === 1 ? -140 : 0) * (1 - en), ty = (dir === 2 ? 100 : 0) * (1 - en); const blur = (1 - en) * 12 + x * 10; const sw = Math.min(1, t / 0.5);
  const ch = b.ch; const cp = ease(0, 0.45, t), co = ease(2.6, 3.1, t);
  return (
    <AbsoluteFill style={{opacity: Math.min(1, 0.5 + t / 0.2), filter: blur > 0.3 ? `blur(${blur}px)` : undefined, transform: `translate(${tx}px, ${ty}px) scale(${1 + (1 - en) * 0.07 + x * 0.06})`}}>
      <Still f={b.img} t={t} d={d} m={i} side={b.side || 'left'} />
      {b.title && <In t={t - 0.15} x={110} y={b.ty || 170} dx={-90} dy={0} s={false}><div style={{display: 'flex', gap: 22}}><div style={{width: 9, borderRadius: 5, background: GOLD, boxShadow: `0 0 24px ${GOLD}`}} /><Big size={b.ts || 82}>{b.title}</Big></div></In>}
      {(b.e || []).map((e, k) => <El key={k} e={e} T={T} />)}
      {ch && t < 3.2 && <div style={{position: 'absolute', left: -1000 * (1 - cp) - 1200 * co, top: 940, display: 'flex', alignItems: 'center', gap: 26, padding: '14px 56px 14px 100px', background: 'linear-gradient(90deg, #FF3B30, #b5140c)', borderRadius: '0 70px 70px 0'}}><div style={{fontFamily: MN, fontWeight: 700, fontSize: 30, color: WHITE}}>CHAPTER {ch[0]}</div><div style={{width: 4, height: 44, background: WHITE}} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 46, color: WHITE}}>{ch[1]}</div></div>}
      {b.a === 432 && <><div style={{position: 'absolute', left: 0, right: 0, top: 140, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: ease(0, 0.6, t)}}><Logo size={200} /><Big size={104}>Money {R('Machine')}</Big><div style={{fontFamily: IS, fontStyle: 'italic', fontSize: 52, color: GOLD}}>how the money really works</div></div><div style={{position: 'absolute', left: 360, top: 630}}><SubButton t={t} at={1.0} scale={1.1} /></div><div style={{position: 'absolute', left: 1180, top: 626}}><ShareButton t={t} at={1.8} /></div><div style={{position: 'absolute', left: 0, right: 0, top: 850, textAlign: 'center', fontFamily: BD, fontSize: 28, color: ICE}}>Sources: Starbucks fiscal 2025 annual report · National Retail Federation · US CARD Act. Not financial advice. AI-generated voice and visuals.</div></>}
      {sw < 1 && <AbsoluteFill style={{background: `linear-gradient(105deg, transparent ${sw * 160 - 45}%, rgba(242,193,78,${0.38 * (1 - sw)}) ${sw * 160 - 20}%, transparent ${sw * 160}%)`, mixBlendMode: 'screen'}} />}
    </AbsoluteFill>
  );
};

const Top: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <Slide t={t} a={113} len={3.4} x={1420} y={60}><SubButton t={t - 113} at={1.0} scale={0.7} /></Slide>
      <Slide t={t} a={200} len={6} x={1500} y={40}><QrAd t={t - 200} /></Slide>
      <Slide t={t} a={262} len={3.4} x={1540} y={60}><div style={{transform: 'scale(.75)'}}><ShareButton t={t - 262} at={1.0} /></div></Slide>
      <Slide t={t} a={346} len={3.4} x={1420} y={60}><SubButton t={t - 346} at={1.0} scale={0.7} /></Slide>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 8, width: `${Math.min(1, t / GIFT_TOTAL_S) * 100}%`, background: 'linear-gradient(90deg,#FF3B30,#F2C14E)'}} />
    </AbsoluteFill>
  );
};
export const Gift: React.FC = () => (
  <AbsoluteFill style={{background: '#0A111C'}}>
    <Fonts />
    {BEATS.map((b, i) => { const end = i + 1 < BEATS.length ? BEATS[i + 1].a : GIFT_TOTAL_S; return <Sequence key={i} from={Math.round(b.a * FPS)} durationInFrames={Math.round(end * FPS) - Math.round(b.a * FPS)}><Beat b={b} d={end - b.a} i={i} /></Sequence>; })}
    <AbsoluteFill style={{opacity: 0.6}}><Dust n={28} /></AbsoluteFill>
    <Top />
    <Finish />
    <Brand />
    <Audio src={staticFile('mmgift/mix.mp3')} />
  </AbsoluteFill>
);
