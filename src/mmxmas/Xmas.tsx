import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts, FPS, Finish, Brand, ease, pop, Dust, Logo, GOLD, RED, GREEN, ICE, WHITE, HG, BD, IS} from '../mmret/theme';
import {In, Big, Sm, count} from '../mmret/gfx';
import {Slide, SubButton, ShareButton, QrAd} from '../mmret/scenesE';
import timing from './timing.json';
import {DRAW, DRAW_HEAD} from './Scenes';

export const XMAS_TOTAL_S = 305;
export const XMAS_TOTAL = XMAS_TOTAL_S * FPS;
const ST = timing.lines as number[];
const SHOTS = timing.shots as unknown as [number, number, string, number][];
const cl = (v: number) => Math.max(0, Math.min(1, v));
const CARD = 'rgba(10,17,32,.93)';

const Clip: React.FC<{file: string; d: number; k: number}> = ({file, d, k}) => {
  const u = Math.min(1, useCurrentFrame() / FPS / d);
  const tf = k % 3 === 0 ? `scale(${1.02 + 0.09 * u})` : k % 3 === 1 ? `scale(${1.11 - 0.09 * u})` : `scale(1.09) translateX(${34 - 68 * u}px)`;
  return <AbsoluteFill style={{transform: tf}}><OffthreadVideo muted src={staticFile('mmxmas/v/' + file)} /></AbsoluteFill>;
};

// text blocks: every word on screen is taken from the line being spoken
const Head: React.FC<{t: number; children: React.ReactNode; size?: number; at?: number}> = ({t, children, size = 84, at = 0}) => (
  <In t={t - at} x={110} y={170} dx={-90} dy={0} s={false}><div style={{display: 'flex', gap: 22}}><div style={{width: 9, borderRadius: 5, background: GOLD, boxShadow: `0 0 24px ${GOLD}`}} /><div><Big size={size}>{children}</Big><div style={{height: 5, marginTop: 10, width: `${100 * ease(at + 0.3, at + 1, t)}%`, background: `linear-gradient(90deg, ${GOLD}, rgba(242,193,78,0))`}} /></div></div></In>
);
const Chip: React.FC<{t: number; at: number; y: number; c?: string; x?: number; children: React.ReactNode}> = ({t, at, y, c = ICE, x = 130, children}) => (
  <In t={t - at} x={x} y={y} dx={-90} dy={0}><div style={{display: 'inline-block', padding: '20px 36px', borderRadius: 18, background: CARD, borderLeft: `10px solid ${c}`, fontFamily: HG, fontWeight: 800, fontSize: 48, color: c === ICE ? WHITE : c, boxShadow: '0 14px 40px rgba(0,0,0,.45)'}}>{children}</div></In>
);
const Stat: React.FC<{t: number; at?: number; v: React.ReactNode; label: string; c?: string; x?: number; y?: number; w?: number}> = ({t, at = 0, v, label, c = GOLD, x = 1060, y = 560, w = 720}) => {
  const p = cl(pop(t - at, 13));
  return t < at ? null : <div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${0.7 + 0.3 * p}) translateY(${Math.sin(t * 1.8) * 6}px)`, opacity: p, background: CARD, border: `5px solid ${c}`, borderRadius: 30, padding: '30px 20px', textAlign: 'center', boxShadow: '0 24px 60px rgba(0,0,0,.55)'}}><div style={{fontFamily: HG, fontWeight: 800, fontSize: 130, color: c, lineHeight: 1.05}}>{v}</div><div style={{fontFamily: BD, fontSize: 40, color: ICE, marginTop: 6}}>{label}</div></div>;
};
const Bar: React.FC<{t: number; at: number; y: number; w: number; c: string; label: string; val: string}> = ({t, at, y, w, c, label, val}) => {
  const p = ease(at, at + 1.1, t);
  return t < at ? null : <div style={{position: 'absolute', left: 130, top: y}}><div style={{fontFamily: HG, fontWeight: 800, fontSize: 40, color: ICE, textShadow: '0 4px 16px #000'}}>{label}</div><div style={{display: 'flex', alignItems: 'center', gap: 28, marginTop: 10}}><div style={{width: Math.max(16, w * p), height: 86, borderRadius: 16, background: c, boxShadow: `0 0 34px ${c}66`}} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 76, color: c, textShadow: '0 4px 16px #000'}}>{val}</div></div></div>;
};
const People: React.FC<{t: number; n: number; lit: number; y?: number}> = ({t, n, lit, y = 650}) => <svg width="1920" height="1080" style={{position: 'absolute'}}>{Array.from({length: n}).map((_, i) => <g key={i} transform={`translate(${200 + i * 150} ${y + (i < lit && t > 1.6 ? Math.sin(t * 3) * 9 : 0)}) scale(${1.5 * cl(pop(t - i * 0.09, 13))})`}><circle cy={-34} r={24} fill={i < lit && t > 1.2 ? GOLD : '#5a6f9c'} /><path d="M-38 44 C-38 -16 38 -16 38 44 Z" fill={i < lit && t > 1.2 ? GOLD : '#5a6f9c'} /></g>)}</svg>;
const WarnBox: React.FC<{t: number; rows: number; hot?: boolean}> = ({t, rows, hot}) => (
  <In t={t - 0.3} x={930} y={400} dx={90} dy={0}><div style={{width: 850, background: '#f4f1e8', borderRadius: 16, padding: '28px 40px', color: '#111', fontFamily: BD, boxShadow: `0 24px 60px rgba(0,0,0,.6)${hot ? `, 0 0 ${30 + 20 * Math.sin(t * 4)}px ${GOLD}` : ''}`}}>
    <div style={{fontFamily: HG, fontWeight: 800, fontSize: 46, borderBottom: '4px solid #111', paddingBottom: 10}}>Minimum Payment Warning</div>
    {[['Pay only the minimum', '5 years · $2,045'], ['Time and total cost', 'printed on your bill'], ['Pay it off in 3 years', 'monthly figure shown']].slice(0, rows).map(([a, b], i) => <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontSize: 36, padding: '18px 0', borderBottom: '2px solid #bbb', background: i === rows - 1 && hot ? '#ffe9a8' : 'transparent'}}><span>{a}</span><b>{b}</b></div>)}
    <div style={{fontSize: 26, color: '#555', marginTop: 12}}>Example only: $1,240 at 22.36%</div>
  </div></In>
);

const R = (s: React.ReactNode) => <span style={{color: RED}}>{s}</span>;
const G = (s: React.ReactNode) => <span style={{color: GOLD}}>{s}</span>;
const S: ((t: number) => React.ReactNode)[] = [
  (t) => <Stat t={t} v={'$' + Number(count(1240, t, 1.4)).toLocaleString('en-US')} label="Christmas, on credit" x={580} y={330} w={760} />,
  (t) => <><Head t={t}>The average<br />{G('holiday borrower')}</Head><Chip t={t} at={1.4} y={470} c={GOLD}>$1,240 on credit this December</Chip></>,
  (t) => <><Head t={t}>Pay only the<br />{R('minimum')}</Head><Stat t={t} at={2.4} v="Autumn 2031" label="still paying" c={RED} /></>,
  (t) => <><Head t={t}>{G(String(count(59, t, 1.2)))} months</Head><Chip t={t} at={1.8} y={430}>Four more Christmases while you pay</Chip></>,
  (t) => <Head t={t}>Gifts: broken,<br />outgrown, forgotten</Head>,
  (t) => <Head t={t} size={110}>The bill {R('will not.')}</Head>,
  (t) => <><Head t={t}>In this video</Head><Chip t={t} at={0.6} y={420} c={GOLD}>1 · How that small number is built</Chip><Chip t={t} at={3.6} y={550} c={GOLD}>2 · The line that tells the truth</Chip><Chip t={t} at={6.8} y={680} c={GREEN}>3 · One change: cost down by over three quarters</Chip></>,
  (t) => <Head t={t} size={120}>First, the size of it</Head>,
  (t) => <><Head t={t}>{G('1 in 4')} took on<br />holiday debt</Head><People t={t} n={4} lit={1} /><Chip t={t} at={1} y={860}>LendingTree survey, December 2026</Chip></>,
  (t) => <><Head t={t}>{R('1 in 3')} were still paying<br />last Christmas</Head><People t={t} n={3} lit={1} /></>,
  (t) => <><Head t={t}>It lands in<br />{G('January')}</Head></>,
  (t) => <Stat t={t} v="$1,240" label="what you owe" />,
  (t) => <><Head t={t}>The rate</Head><Stat t={t} at={2.6} v="22%" label="average, August 2026 · Federal Reserve" /></>,
  (t) => <><Head t={t}>First month</Head><Stat t={t} at={1.8} v="$23" label="interest" c={RED} /></>,
  (t) => <><Head t={t}>Your minimum</Head><Stat t={t} at={1} v="$35" label="payment" /></>,
  (t) => <><Head t={t}>Of your $35</Head><Bar t={t} at={0.4} y={470} w={900} c={RED} label="Interest" val="$23" /><Bar t={t} at={2} y={680} w={470} c={GREEN} label="Touches the debt" val="$12" /></>,
  (t) => <Head t={t} size={104}>The rest is<br />{R('rent on the money')}</Head>,
  (t) => <><Head t={t}>A common formula</Head><Chip t={t} at={1.8} y={430} c={GOLD}>That month's interest</Chip><Chip t={t} at={3.2} y={560}>+</Chip><Chip t={t} at={3.8} y={690} c={GOLD}>1% of what you owe</Chip></>,
  (t) => <><Head t={t}>Cards differ.<br />The effect is the same.</Head><Chip t={t} at={2.4} y={520} c={RED}>Balance falls ↓ payment falls ↓</Chip></>,
  (t) => <Head t={t}>The finish line<br />{R('keeps moving away')}</Head>,
  (t) => <><Head t={t}>One whole year<br />of minimums</Head><Stat t={t} at={1.6} v={'$' + count(420, t, 2.8)} label="sent" /></>,
  (t) => <><Head t={t}>Your debt falls by</Head><Stat t={t} at={0.8} v="$160" label="about" c={GREEN} /></>,
  (t) => <><Head t={t}>One year later</Head><Bar t={t} at={0.3} y={430} w={1000} c={GOLD} label="You paid" val="$420" /><Bar t={t} at={1.6} y={620} w={380} c={RED} label="Debt moved" val="$160" /><Chip t={t} at={4} y={850}>Most of this December is still on the card</Chip></>,
  (t) => <><Head t={t}>Stick to the minimum</Head><Bar t={t} at={1.3} y={470} w={1150} c={RED} label="You pay" val="$2,045" /><Bar t={t} at={3.4} y={690} w={700} c={ICE} label="For Christmas worth" val="$1,240" /></>,
  (t) => <><Head t={t}>{R('$805')} buys<br />nothing at all</Head></>,
  (t) => <Head t={t}>Your bank has to<br />{G('tell you this')}</Head>,
  (t) => <><Head t={t}>Find this box</Head><WarnBox t={t} rows={1} hot /></>,
  (t) => <><Head t={t}>US rules<br />require it</Head><WarnBox t={t} rows={2} /></>,
  (t) => <><Head t={t}>Over 3 years?</Head><WarnBox t={t} rows={3} hot /></>,
  (t) => <Head t={t}>Most never read it.<br />{G('Read it tonight.')}</Head>,
  (t) => <><Head t={t}>Added by a<br />{G('2009 law')}</Head><Chip t={t} at={2} y={500}>People could not see the real cost</Chip></>,
  (t) => <><Head t={t}>Not hidden.<br />{G('Printed.')}</Head><Chip t={t} at={2.2} y={520}>Page one, or close to it</Chip></>,
  (t) => <><Head t={t}>The change<br />that matters</Head><Chip t={t} at={2.6} y={500} c={RED}>Stop: the number that shrinks</Chip><Chip t={t} at={4.8} y={630} c={GREEN}>Pick: a number that does not</Chip></>,
  (t) => <><Head t={t}>Fixed {G('$50')} a month</Head><Stat t={t} at={2.4} v="34 months" label="debt gone" c={GREEN} y={420} /><Stat t={t} at={5.4} v="$440" label="interest" y={700} /></>,
  (t) => <><Head t={t}>Pay {G('$100')}</Head><Stat t={t} at={1.2} v="15 months" label="debt gone" c={GREEN} y={420} /><Stat t={t} at={3.2} v="$183" label="interest" y={700} /></>,
  (t) => <><Head t={t}>Interest drops</Head><Bar t={t} at={0.3} y={470} w={1100} c={RED} label="Minimum only" val="$805" /><Bar t={t} at={2.2} y={690} w={250} c={GREEN} label="$100 a month" val="$183" /></>,
  (t) => <><Head t={t}>{G('$230')} a month</Head><Stat t={t} at={2} v="By summer" label="about $79 interest" c={GREEN} /></>,
  (t) => <><Head t={t}>Same gifts. Same shop.<br />Same card.</Head><Chip t={t} at={4} y={520} c={GOLD}>Who picked the number: you, or the bank?</Chip></>,
  (t) => <Head t={t}>Why do banks like<br />{G('the minimum?')}</Head>,
  (t) => <Head t={t}>Balances that stay<br />are where {G('the money is')}</Head>,
  (t) => <><Head t={t}>Interest charged<br />in 2024</Head><Stat t={t} at={1.6} v={'$' + count(160, t, 3.4) + 'B'} label="US cardholders · CFPB" /></>,
  (t) => <><Head t={t}>{R('1 in 7')} paid only<br />the minimum</Head><People t={t} n={7} lit={1} /></>,
  (t) => <><Head t={t}>What a slow payment<br />is worth to a lender</Head><Chip t={t} at={0.4} y={520}>Not proof any one bank wants you stuck</Chip></>,
  (t) => <Head t={t} size={104}>{G('Two more traps')}<br />this January</Head>,
  (t) => <><Head t={t}>Trap 1</Head><Chip t={t} at={0.6} y={430} c={RED}>Store card: “No interest if paid in full”</Chip></>,
  (t) => <><Head t={t}>Miss the date?</Head><Chip t={t} at={2.4} y={430} c={RED}>Many plans charge interest back to the day you bought</Chip></>,
  (t) => <><Head t={t}>Trap 2</Head><Chip t={t} at={0.8} y={430} c={RED}>New spending on a card with a balance</Chip></>,
  (t) => <><Head t={t}>No interest-free<br />period</Head><Chip t={t} at={2.6} y={520} c={RED}>Today's coffee charges interest too</Chip></>,
  (t) => <Head t={t} size={110}>Your {G('January plan')}</Head>,
  (t) => <><Head t={t}>Step 1</Head><Chip t={t} at={0.3} y={430} c={GOLD}>Write down every balance and its rate</Chip></>,
  (t) => <><Head t={t}>Step 2</Head><Chip t={t} at={0.3} y={430} c={GOLD}>Spare money: highest rate first</Chip><Chip t={t} at={2.6} y={560}>At least the minimum on the rest</Chip></>,
  (t) => <><Head t={t}>Step 3</Head><Chip t={t} at={0.3} y={430} c={GOLD}>Automatic payment: a FIXED amount</Chip></>,
  (t) => <><Head t={t}>Struggling?</Head><Chip t={t} at={1.6} y={430} c={GREEN}>Ask your card company about a hardship plan</Chip><Chip t={t} at={4.4} y={560} c={GREEN}>Or a non-profit credit counsellor</Chip></>,
  (t) => <><Head t={t}>Education,<br />not advice</Head><Chip t={t} at={2.8} y={520}>Rates and formulas differ. Check your statement.</Chip></>,
  (t) => <><Head t={t}>Not a plan to get you out.</Head><Chip t={t} at={3} y={420} c={RED}>A plan that keeps you in.</Chip></>,
  (t) => <><Head t={t}>What does your<br />{G('warning box')} say?</Head><Chip t={t} at={2} y={520} c={GOLD}>Tell us in the comments</Chip><Chip t={t} at={4} y={650}>Follow Money Machine</Chip><Chip t={t} at={5.8} y={780}>Share: whose Christmas was on the card?</Chip></>,
];

const Line: React.FC<{i: number}> = ({i}) => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{transform: `scale(${1 + 0.02 * Math.min(1, t / 8)})`}}>
      {DRAW[i + 1] ? <><AbsoluteFill style={{background: 'radial-gradient(circle at 62% 60%, #14264a 0%, #080d18 70%)'}} /><svg width="1920" height="1080" style={{position: "absolute"}}>{DRAW[i + 1](t)}</svg><Head t={t}>{DRAW_HEAD[i + 1].split('|').map((x) => <div key={x}>{x}</div>)}</Head></> : S[i](t)}
      {t < 0.45 && i > 0 && i % 4 === 1 && <div style={{position: 'absolute', top: -200, bottom: -200, width: 260, left: -500 + 2800 * ease(0, 0.45, t), transform: 'skewX(-16deg)', background: 'linear-gradient(90deg, transparent, rgba(242,193,78,.28), rgba(255,255,255,.32), transparent)'}} />}
      {t < 0.35 && i > 0 && i % 4 === 3 && <AbsoluteFill style={{background: '#fff', opacity: 0.25 * (1 - ease(0, 0.35, t))}} />}
    </AbsoluteFill>
  );
};
const End: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #12244a, #080d18 70%)'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 160, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: ease(0, 0.6, t)}}><Logo size={200} /><Big size={104}>Money {R('Machine')}</Big><div style={{fontFamily: IS, fontStyle: 'italic', fontSize: 52, color: GOLD}}>how the money really works</div></div>
      <div style={{position: 'absolute', left: 360, top: 660}}><SubButton t={t} at={0.8} scale={1.1} /></div><div style={{position: 'absolute', left: 1180, top: 656}}><ShareButton t={t} at={1.4} /></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 890, textAlign: 'center'}}><Sm size={28}>Sources: LendingTree 2026 · Federal Reserve G.19 · CFPB 2025 · Regulation Z. AI-generated voice.</Sm></div>
    </AbsoluteFill>
  );
};
const Top: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <Slide t={t} a={76} len={3.4} x={1420} y={60}><SubButton t={t - 76} at={1.0} scale={0.7} /></Slide>
      <Slide t={t} a={142} len={6} x={1500} y={40}><QrAd t={t - 142} /></Slide>
      <Slide t={t} a={223} len={3.4} x={1540} y={60}><div style={{transform: 'scale(.75)'}}><ShareButton t={t - 223} at={1.0} /></div></Slide>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 8, width: `${Math.min(1, t / XMAS_TOTAL_S) * 100}%`, background: 'linear-gradient(90deg,#FF3B30,#F2C14E)'}} />
    </AbsoluteFill>
  );
};
const F = (s: number) => Math.round(s * FPS);
export const Xmas: React.FC = () => (
  <AbsoluteFill style={{background: '#0A111C'}}>
    <Fonts />
    {SHOTS.map(([at, d, f], k) => <Sequence key={f} from={F(at)} durationInFrames={F(at + d) - F(at)}><Clip file={f} d={d} k={k} /></Sequence>)}
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(6,11,22,.74) 0%, rgba(6,11,22,.38) 50%, rgba(6,11,22,.14) 100%)'}} />
    {S.map((_, i) => <Sequence key={i} from={F(ST[i])} durationInFrames={F(ST[i + 1]) - F(ST[i])}><Line i={i} /></Sequence>)}
    <Sequence from={F(ST[S.length])} durationInFrames={XMAS_TOTAL - F(ST[S.length])}><End /></Sequence>
    <AbsoluteFill style={{opacity: 0.5}}><Dust n={24} /></AbsoluteFill>
    <Top />
    <Finish />
    <Brand />
    <Audio src={staticFile('mmxmas/mix.mp3')} />
  </AbsoluteFill>
);
