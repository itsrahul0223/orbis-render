import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts, FPS, Finish, Brand, ease, pop, rnd, Dust, Logo, GOLD, RED, GREEN, ICE, WHITE, HG, BD, IS} from '../mmret/theme';
import {In, Big, Sm, Stamp, Note, count, BLUE} from '../mmret/gfx';
import shots from './shots.json';
import {Slide, SubButton, ShareButton, QrAd} from '../mmret/scenesE';

export const GYM_TOTAL_S = 333;
export const GYM_TOTAL = GYM_TOTAL_S * FPS;
const cl = (v: number) => Math.max(0, Math.min(1, v));
const L: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; a?: 'start' | 'middle'; children: React.ReactNode}> = ({x, y, s = 44, c = WHITE, o = 1, a = 'middle', children}) => <text x={x} y={y} textAnchor={a} fontFamily={HG} fontWeight={800} fontSize={s} fill={c} opacity={o}>{children}</text>;
const Person: React.FC<{x: number; y: number; k?: number; c?: string; o?: number}> = ({x, y, k = 1, c = '#31466e', o = 1}) => <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o}><circle cy={-34} r={24} fill={c} /><path d="M-38 44 C-38 -16 38 -16 38 44 Z" fill={c} /></g>;
const Coin: React.FC<{x: number; y: number; r?: number; t: number}> = ({x, y, r = 34, t}) => <g transform={`translate(${x} ${y}) scale(${Math.abs(Math.cos(t * 5 + x)) * 0.8 + 0.2} 1)`}><circle r={r} fill={GOLD} stroke="#9a7420" strokeWidth="4" /><text y={r * 0.38} textAnchor="middle" fontFamily={HG} fontWeight={800} fontSize={r * 1.1} fill="#6b4f10">$</text></g>;
const Panel: React.FC<{x: number; y: number; w: number; h: number; c?: string; o?: number}> = ({x, y, w, h, c = ICE, o = 1}) => <rect x={x} y={y} width={w} height={h} rx={28} fill="rgba(12,20,36,.94)" style={{filter: 'drop-shadow(0 18px 30px rgba(0,0,0,.55))'}} stroke={c} strokeWidth="5" opacity={o} />;
const Bar: React.FC<{x: number; y: number; w: number; p: number; c: string; label: string; val: string}> = ({x, y, w, p, c, label, val}) => <g><L x={x} y={y - 18} a="start" s={38} c={ICE}>{label}</L><rect x={x} y={y} width={Math.max(14, w * p)} height={90} rx={16} fill={c} /><Sheen x={x} y={y} w={Math.max(14, w * p)} /><L x={x + Math.max(14, w * p) + 30} y={y + 68} a="start" s={72} c={c} o={cl(p * 2)}>{val}</L></g>;
const Sheen: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => { const t = useCurrentFrame() / FPS; const u = (t * 0.55) % 1.6; return w > 90 && u < 1 ? <rect x={x + (w - 70) * u} y={y} width={70} height={90} fill="rgba(255,255,255,.28)" /> : null; };
const Treadmill: React.FC<{x: number; y: number; on: boolean; t: number}> = ({x, y, on, t}) => <g transform={`translate(${x} ${y})`} stroke={on ? GOLD : '#41537a'} strokeWidth="9" fill="none" strokeLinecap="round"><path d="M-70 40 H70 L80 60 H-80 Z M50 40 L70 -60 H30" />{on && <><circle cx={-6} cy={-70} r={18} /><path d={`M-10 -50 L-16 -5 M-16 -5 L${-40 + Math.sin(t * 9) * 26} 36 M-16 -5 L${10 - Math.sin(t * 9) * 26} 36 M-12 -35 L40 -40`} /></>}</g>;

const Up: React.FC = () => { const t = useCurrentFrame() / FPS; return <span style={{color: GOLD}}>{Math.round(7200 * ease(0.1, 1.5, t)).toLocaleString('en-US')}</span>; };
type S = (t: number) => React.ReactNode;
const crowd = (lit: (i: number, t: number) => string, note?: string): S => (t) => <>
  {Array.from({length: 144}).map((_, i) => <Person key={i} x={150 + (i % 24) * 70} y={470 + Math.floor(i / 24) * 100} k={0.62 * cl(pop(t - i * 0.01, 14))} c={lit(i, t)} />)}
  {note && <L x={960} y={1030} s={40} c={ICE}>{note}</L>}
</>;
const price: S = (t) => <><Bar x={180} y={420} w={1200} p={ease(0.4, 1.6, t)} c={RED} label="Monthly plan: what each visit cost" val="$17+" /><Bar x={180} y={640} w={1200 * 10 / 17} p={ease(2.6, 3.8, t)} c={GREEN} label="Ten visit pass at the same gyms" val="$10" /></>;
const steps = (cur: number): S => (t) => <>{['Buy visits first', 'Do the division', 'Read the exit first', 'Set a six week date'].map((h, i) => i > cur ? null : <g key={i} transform={`translate(${i === cur ? 30 * pop(t, 12) : 0} 0)`} opacity={i === cur ? cl(t * 3) : 0.8}><Panel x={180} y={350 + i * 160} w={900} h={135} c={i === cur ? GOLD : '#41537a'} />{i === cur && <rect x={180} y={350 + i * 160} width={900} height={135} rx={28} fill="none" stroke={GOLD} strokeWidth="4" opacity={1 - ((t * 0.9) % 1)} transform={`translate(${-12 * ((t * 0.9) % 1)} ${-12 * ((t * 0.9) % 1)}) scale(${1 + ((t * 0.9) % 1) * 0.0})`} />}<circle cx={265} cy={418 + i * 160} r={44} fill={i === cur ? GOLD : '#22304c'} /><L x={265} y={438 + i * 160} s={52} c={i === cur ? '#0A111C' : WHITE}>{i + 1}</L><L x={350} y={436 + i * 160} a="start" s={52}>{h}</L></g>)}</>;
const icon1: S = (t) => <g transform="translate(1500 660)">{<><Panel x={-260} y={-260} w={520} h={520} c={GOLD} />{Array.from({length: 30}).map((_, i) => { const on = cl(t * 2 - i * 0.12); return <g key={i} transform={`translate(${-190 + (i % 6) * 76} ${-150 + Math.floor(i / 6) * 76})`}><rect x={-30} y={-30} width={60} height={60} rx={10} fill={[3, 11, 20, 27].includes(i) && on > 0.9 ? GREEN : '#22304c'} /></g>; })}<L x={0} y={-190} s={38} c={ICE}>one month</L><rect x={-224 + (Math.floor(t * 6) % 6) * 76} y={-184 + (Math.floor(t) % 5) * 76} width={68} height={68} rx={12} fill="none" stroke={WHITE} strokeWidth="4" /></>}</g>;

type B = {a: number; title: React.ReactNode; ts?: number; svg?: S; note?: string; stamp?: [number, string, number, number]; lines?: [number, string, string?][]};
const R = (s: string) => <span style={{color: RED}}>{s}</span>;
const G = (s: string) => <span style={{color: GOLD}}>{s}</span>;
const BEATS: B[] = [
  {a: 0, title: <><Up /> members<br />for every club</>, ts: 104, svg: (t) => <g opacity={ease(2.4, 3.2, t)}><rect width={1920} height={1080} fill="rgba(6,11,22,.7)" />{crowd((i, u) => (u > 3.4 + rnd(i) * 2.5 ? GOLD : '#31466e'), 'Planet Fitness: about 20.8M members ÷ 2,896 clubs (year end 2025)')(t)}</g>},
  {a: 7.5, title: <>They will {R('not')} all come</>, svg: crowd((i, t) => (i % 9 === 4 ? GOLD : t > 2 + rnd(i) * 2 ? '#1b2742' : GOLD))},
  {a: 14.1, title: <>A new body<br />for the new year?</>, svg: (t) => <><Panel x={1120} y={330} w={620} h={620} c={GOLD} /><L x={1430} y={440} c={GOLD}>JANUARY</L><L x={1430} y={720} s={230}>1</L><g opacity={ease(4.6, 5.2, t)}><Panel x={180} y={600} w={760} h={260} c={RED} /><L x={560} y={710} s={60}>Monthly bill</L><L x={560} y={800} s={60} c={RED}>every month</L></g></>},
  {a: 21.5, title: <>Three things<br />before you sign</>, lines: [[0.8, 'Why you overpay', 'g'], [2.8, 'Why you stay', 'g'], [4.2, 'The one question to ask', 'r']]},
  {a: 28.9, title: 'The study', svg: (t) => <><Panel x={1080} y={320} w={660} h={640} c={ICE} />{Array.from({length: 9}).map((_, i) => <rect key={i} x={1140} y={470 + i * 52} width={(380 + rnd(i) * 160) * cl(t - 0.4 - i * 0.25)} height={18} rx={9} fill={i % 3 === 0 ? GOLD : '#41537a'} />)}<L x={1410} y={410} s={40}>Paying Not to Go to the Gym</L><rect x={1100} y={450 + ((t * 0.28) % 1) * 470} width={620} height={46} rx={10} fill="rgba(242,193,78,.2)" /></>, lines: [[2.8, 'DellaVigna and Malmendier'], [7, '7,752 members · 3 gyms', 'g'], [13, 'Every contract, every visit']], note: 'American Economic Review, 2006'},
  {a: 46.6, title: 'Monthly plan', lines: [[0.6, 'More than $70 a month'], [4, 'About 4.3 visits a month', 'g'], [6.6, '= more than $17 a visit', 'r']], svg: icon1},
  {a: 56.1, title: <>The cheaper option<br />was {G('right there')}</>, svg: price},
  {a: 64.8, title: '8 in 10 overpaid', svg: (t) => <>{Array.from({length: 10}).map((_, i) => <Person key={i} x={240 + i * 160} y={600 + (i < 8 && t > 2.8 ? Math.sin(t * 3 - i * 0.6) * 9 : 0)} k={1.5 * cl(pop(t - i * 0.08, 13))} c={i < 8 && t > 1.2 + i * 0.2 ? RED : '#31466e'} />)}<L x={960} y={830} s={96} c={RED} o={ease(5, 5.6, t)}>about $600 lost</L><L x={960} y={920} c={ICE} o={ease(7.4, 8, t)}>out of about $1,400 spent</L></>},
  {a: 74.3, title: <>Not careless.<br />{G('Optimistic.')}</>, svg: (t) => <><Bar x={180} y={520} w={1300} p={ease(4.6, 6, t)} c={BLUE} label="Visits they expected each month" val="9.5" /><Bar x={180} y={730} w={1300 * 4.17 / 9.5} p={ease(9.2, 10.4, t)} c={GOLD} label="Visits they made" val="about 4" /></>},
  {a: 84.9, title: <>You buy it for<br />who you {G('plan')} to be</>, ts: 100, svg: (t) => <><Person x={1150} y={720} k={3.4} c="#31466e" /><g opacity={0.65 + 0.3 * Math.sin(t * 2)}><Person x={1500} y={700} k={4} c={GOLD} /></g><L x={1150} y={950}>you</L><L x={1500} y={950} c={GOLD}>the plan</L></>},
  {a: 97.6, title: <>Then you stop going</>, svg: (t) => <><line x1={220} y1={700} x2={220 + 1480 * ease(1, 8, t)} y2={700} stroke={ICE} strokeWidth="10" />{['Stop going', '1 month', '2 months', 'Cancel'].map((m, i) => <g key={i} opacity={ease(1 + i * 2.2, 1.5 + i * 2.2, t)}><circle cx={220 + i * 493} cy={700} r={28} fill={i === 3 ? GREEN : RED} /><L x={220 + i * 493} y={780}>{m}</L>{i > 0 && i < 3 && <Coin x={220 + i * 493} y={590} t={t} r={52} />}</g>)}<L x={960} y={940} s={80} c={RED} o={ease(10, 10.6, t)}>about $187 for silence</L>{(() => { const x = 220 + 1480 * ease(1, 8, t); return <circle cx={x} cy={700} r={24 + ((t * 1.3) % 1) * 50} fill="none" stroke={ICE} strokeWidth="5" opacity={1 - ((t * 1.3) % 1)} />; })()}</>, note: 'Monthly members waited about 2.3 months to cancel'},
  {a: 110.6, title: 'Why wait?', lines: [[1.6, '“I can cancel tomorrow”'], [5.8, 'Cancelling feels like giving up', 'r'], [9, 'So you pay to keep the dream', 'g']]},
  {a: 121.4, title: <>From the<br />gym’s side</>, svg: (t) => <><Panel x={180} y={420} w={720} h={520} c={ICE} /><Panel x={1020} y={420} w={720} h={520} c={GOLD} /><g transform="translate(540 710) scale(2)"><Treadmill x={0} y={0} on t={t} /></g><g transform="translate(1380 710) scale(2)"><Treadmill x={0} y={0} on={false} t={t} /></g><L x={540} y={500}>Visitor</L><L x={1380} y={500} c={GOLD}>Absent member</L><L x={540} y={890} s={40} c={ICE} o={ease(3, 3.6, t)}>uses machines, water, power</L><L x={1380} y={890} s={40} c={ICE} o={ease(6.5, 7, t)}>uses nothing</L><L x={960} y={1010} s={56} c={RED} o={ease(9, 9.6, t)}>Both pay the same</L>{t > 8.6 && [540, 1380].flatMap((x) => [0, 1, 2].map((k) => { const p = (t * 0.7 + k / 3) % 1; return <g key={`${x}-${k}`} opacity={Math.sin(p * Math.PI)}><Coin x={x + (x < 960 ? 1 : -1) * 130 * p} y={995} r={24} t={t + k} /></g>; }))}</>},
  {a: 133.6, title: <>Almost<br />{G('pure margin')}</>, ts: 110, svg: (t) => <>{Array.from({length: 14}).map((_, i) => { const p = (t * 0.45 + i / 14) % 1; return <Coin key={i} x={1000 + rnd(i) * 700} y={1080 - p * 800} r={30 + rnd(i + 3) * 26} t={t + i} />; })}</>},
  {a: 142.5, title: 'The low price model', lines: [[2, 'About 20.8M members', 'g'], [5.2, 'Almost 2,900 clubs'], [8.4, 'Basic plan from $15 a month', 'g'], [11, '+ $49 annual fee', 'r']], note: 'Planet Fitness annual report, fiscal 2025'},
  {a: 154.5, title: <>Small<br />{G('on purpose')}</>, ts: 110, svg: (t) => <><g transform={`translate(1330 640) scale(${1.6 - ease(0.5, 3, t) * 0.9})`}><Panel x={-260} y={-160} w={520} h={320} c={GOLD} /><L x={0} y={40} s={170} c={GOLD}>$15</L></g></>, lines: [[3, 'You do not check it'], [5.6, 'Cancelling never feels urgent', 'r']]},
  {a: 164.5, title: <>Most pick the<br />bigger plan</>, svg: (t) => <g transform="translate(1340 640)"><circle r={230} fill="none" stroke="#22304c" strokeWidth="80" /><circle r={230} fill="none" stroke={GOLD} strokeWidth="80" strokeDasharray={`${2 * Math.PI * 230 * 0.665 * ease(0.8, 2.6, t)} 9999`} transform="rotate(-90)" /><L x={0} y={36} s={110} c={GOLD}>2 in 3</L><circle r={290 + Math.sin(t * 2) * 6} fill="none" stroke={GOLD} strokeWidth="4" strokeDasharray="10 34" opacity={0.6} transform={`rotate(${t * 22})`} /></g>, lines: [[3, 'Black Card: $24.99 a month', 'g']], note: 'Black Card share 66.5% at 31 December 2025'},
  {a: 171.2, title: 'One year, two habits', svg: (t) => <><L x={960} y={420} s={60} c={ICE}>$15 × 12 + $49 = <tspan fill={GOLD}>${count(229, t, 2)}</tspan> a year</L><Bar x={180} y={590} w={120} p={ease(5, 6, t)} c={GREEN} label="Three visits a week: cost per visit" val="about $1.50" /><Bar x={180} y={820} w={1150} p={ease(11, 12.4, t)} c={RED} label="One visit a month: cost per visit" val="about $19" /></>},
  {a: 189, title: <>Only {G('you')} changed</>, ts: 110, svg: (t) => <><Person x={1320} y={680} k={4.2} c={GOLD} /><L x={1320} y={960} c={ICE} o={ease(1, 1.6, t)}>same gym, same card</L></>},
  {a: 193.8, title: <>Why January<br />matters</>, lines: [[1.4, 'Expected visits: highest', 'g'], [4.6, 'Real visits: not happened yet', 'r'], [7.6, 'You price an imagined number']]},
  {a: 207.9, title: 'Money in first', svg: (t) => <>{[0, 1, 2].map((i) => <Coin key={i} x={1040 + i * 250} y={420 + 340 * ((t * 0.6 + i / 3) % 1)} r={60} t={t + i} />)}<Panel x={960} y={800} w={760} h={160} c={GOLD} /><L x={1340} y={900} s={60}>Revenue 2025: about $1.3B</L></>, lines: [[5, 'Mostly franchise clubs'], [8, 'Owners pay the company a share']]},
  {a: 217.2, title: <>To be fair</>, lines: [[1, 'Cheap gym + you go = great deal', 'n'], [5, '$15 of real training is money well spent', 'n'], [7.6, 'Nobody is forced to stay home']]},
  {a: 226.8, title: <>It is not<br />only gyms</>, svg: (t) => <>{['Streaming', 'Apps', 'Boxes', 'Cloud'].map((n, i) => <g key={n} opacity={cl(pop(t - 0.6 - i * 0.7, 12))} transform={`translate(${1180 + (i % 2) * 340} ${480 + Math.floor(i / 2) * 270 + Math.sin(t * 2 + i) * 8})`}><Panel x={-150} y={-105} w={300} h={210} c={GOLD} /><L x={0} y={-10}>{n}</L><L x={0} y={60} s={34} c={RED}>auto renews</L></g>)}</>, lines: [[8, 'You pay first', 'g'], [10, 'You decide later whether to use it', 'r']]},
  {a: 242.3, title: <>What about<br />the law?</>, svg: (t) => <><line x1={260} y1={700} x2={260 + 1400 * ease(1, 12, t)} y2={700} stroke={ICE} strokeWidth="10" />{[['Rule written', '“click to cancel”', GOLD, 1.5], ['July 2025', 'court throws it out', RED, 13.3], ['March 2026', 'FTC starts again', GREEN, 17.5]].map(([h, s, c, at], i) => <g key={i} opacity={ease(Number(at), Number(at) + 0.6, t)}><circle cx={330 + i * 630} cy={700} r={34} fill={String(c)} /><L x={330 + i * 630} y={620} s={52} c={String(c)}>{h}</L><L x={330 + i * 630} y={800} s={40} c={ICE}>{s}</L></g>)}</>, note: 'Federal Register, 13 March 2026'},
  {a: 263.5, title: 'Until then', lines: [[0.6, 'Check your state law'], [2, 'Check your contract', 'g'], [3.6, 'Outside the US: check local rules']]},
  {a: 269.8, title: 'Before January, 1', svg: (t) => <>{steps(0)(t)}<g transform={`translate(1440 760) rotate(${-4 + Math.sin(t * 1.5) * 2})`} opacity={cl(t * 1.5)}><Panel x={-320} y={-200} w={640} h={400} c={GOLD} /><L x={0} y={-90} c={ICE}>TRY FIRST</L><L x={0} y={50} s={120} c={GOLD}>10 visits</L><L x={0} y={140} s={40} c={ICE}>day pass or visit pack</L></g></>, stamp: [3, 'COUNT YOUR REAL VISITS', 1150, 420]},
  {a: 275.5, title: 'Step 2', svg: steps(1), stamp: [4, 'COST ÷ REAL VISITS', 1150, 580]},
  {a: 284.9, title: 'Step 3', svg: steps(2), stamp: [3, 'HOW DO I CANCEL?', 1150, 740]},
  {a: 293.3, title: 'Step 4', svg: steps(3), stamp: [5, 'UNDER 4 VISITS? CANCEL', 1150, 900]},
  {a: 303.1, title: 'One honest note', lines: [[0.8, 'Not medical or financial advice'], [3, 'Three gyms are not every gym']]},
  {a: 310.2, title: <>They sell {G('access')}.<br />Your hope does the rest.</>, ts: 96},
  {a: 314.6, title: <>When did you<br />{G('last go?')}</>, ts: 120, svg: (t) => <g transform="translate(1440 600)" opacity={cl(t * 1.5)}><Panel x={-300} y={-290} w={600} h={580} c={GOLD} /><L x={0} y={-180} c={ICE}>LAST VISIT</L><L x={0} y={130 + Math.sin(t * 2.2) * 10} s={300} c={GOLD}>?</L><L x={0} y={240} s={40} c={ICE}>be honest</L></g>, lines: [[1.6, 'Tell us in the comments', 'g'], [3.2, 'Follow Money Machine'], [4.6, 'Share it with a January friend']]},
  {a: 326, title: ''},
];
const C: Record<string, string> = {g: GOLD, r: RED, n: GREEN};

const SOFT = new Set([0, 1, 2, 3, 11, 19, 21, 24, 25, 26, 27, 28, 29, 30, 31]);
const Clip: React.FC<{file: string; d: number}> = ({file, d}) => { const t = useCurrentFrame() / FPS; return <AbsoluteFill style={{transform: (() => { const u = Math.min(1, t / d); const m = [...file].reduce((s, c) => s + c.charCodeAt(0), 0) % 3; return m === 0 ? `scale(${1.02 + 0.09 * u})` : m === 1 ? `scale(${1.11 - 0.09 * u})` : `scale(1.09) translateX(${34 - 68 * u}px)`; })()}}><OffthreadVideo muted src={staticFile('mmgym/v/' + file)} /></AbsoluteFill>; };
const Footage: React.FC<{i: number; chart: boolean}> = ({i, chart}) => <>
  {((shots as unknown as Record<string, [number, number, string][]>)[i] || []).map(([at, d, f]) => <Sequence key={f} from={Math.round(at * FPS)} durationInFrames={Math.round(d * FPS)}><Clip file={f} d={d} /><AbsoluteFill style={{background: chart && !SOFT.has(i) ? 'rgba(6,11,22,.6)' : 'linear-gradient(90deg, rgba(6,11,22,.74) 0%, rgba(6,11,22,.34) 45%, rgba(6,11,22,.12) 100%)'}} /></Sequence>)}
</>;

const Beat: React.FC<{b: B; i: number}> = ({b, i}) => {
  const t = useCurrentFrame() / FPS;
  const en = 1 - Math.pow(1 - Math.min(1, t / 0.45), 3);
  const hue = ['#12244a', '#1c1636', '#0f2b33', '#2a1a22'][i % 4];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(circle at ${68 + 8 * Math.sin(t * 0.3 + i)}% ${55 + 8 * Math.cos(t * 0.27)}%, ${hue} 0%, #080d18 68%)`}} />
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,.035) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.035) 2px, transparent 2px)', backgroundSize: '96px 96px', backgroundPosition: `${t * 14}px ${t * 8}px`}} />
      <Footage i={i} chart={!!b.svg} />
      <AbsoluteFill style={{transform: `translateX(${(1 - en) * (i % 2 ? -110 : 110)}px) scale(${1 + 0.035 * Math.min(1, t / 10)}) translateY(${Math.sin(t * 0.9 + i) * 4}px)`}}>
        <svg width="1920" height="1080" style={{fontFamily: BD}}>{b.svg?.(t)}</svg>
        {b.title && <In t={t - 0.1} x={110} y={170} dx={-90} dy={0} s={false}><div style={{display: 'flex', gap: 22}}><div style={{width: 9, borderRadius: 5, background: GOLD, boxShadow: `0 0 24px ${GOLD}`}} /><div><Big size={b.ts || 82}>{b.title}</Big><div style={{height: 5, marginTop: 10, borderRadius: 3, width: `${100 * ease(0.35, 1.1, t)}%`, background: `linear-gradient(90deg, ${GOLD}, rgba(242,193,78,0))`}} /></div></div></In>}
        {(b.lines || []).map(([at, s, c], k) => <In key={k} t={t - at} x={140} y={(b.svg ? 470 : 440) + k * 130} dx={-90} dy={0}><div style={{display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(12,20,36,.94)', borderLeft: `10px solid ${C[c || ''] || ICE}`, fontFamily: HG, fontWeight: 800, fontSize: 46, color: c ? C[c] : WHITE, position: 'relative', overflow: 'hidden', boxShadow: '0 14px 40px rgba(0,0,0,.45)'}}>{s}<div style={{position: 'absolute', left: 0, bottom: 0, height: 4, width: `${100 * ease(at + 0.15, at + 0.9, t)}%`, background: C[c || ''] || ICE}} /></div></In>)}
        {b.stamp && <Stamp t={t - b.stamp[0]} x={b.stamp[2]} y={b.stamp[3]} text={b.stamp[1]} color={GOLD} size={46} />}
        {b.note && <Note t={t - 1} text={b.note} />}
      </AbsoluteFill>
      {t < 0.55 && i > 0 && i % 3 === 0 && <div style={{position: 'absolute', top: -200, bottom: -200, width: 260, left: -500 + 2800 * ease(0, 0.55, t), transform: 'skewX(-16deg)', background: 'linear-gradient(90deg, transparent, rgba(242,193,78,.28), rgba(255,255,255,.34), transparent)'}} />}
      {t < 0.5 && i > 0 && i % 3 === 1 && [0, 1].map((k) => <div key={k} style={{position: 'absolute', left: 0, right: 0, height: 540 * (1 - ease(0, 0.5, t)), [k ? 'bottom' : 'top']: 0, background: '#080d18', borderTop: k ? `5px solid ${GOLD}` : undefined, borderBottom: k ? undefined : `5px solid ${GOLD}`}} />)}
      {t < 0.45 && i > 0 && i % 3 === 2 && <AbsoluteFill style={{background: '#fff', opacity: 0.3 * (1 - ease(0, 0.45, t))}} />}
      {b.a === 326 && <><div style={{position: 'absolute', left: 0, right: 0, top: 160, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: ease(0, 0.6, t)}}><Logo size={200} /><Big size={104}>Money {R('Machine')}</Big><div style={{fontFamily: IS, fontStyle: 'italic', fontSize: 52, color: GOLD}}>how the money really works</div></div><div style={{position: 'absolute', left: 360, top: 660}}><SubButton t={t} at={0.8} scale={1.1} /></div><div style={{position: 'absolute', left: 1180, top: 656}}><ShareButton t={t} at={1.4} /></div><div style={{position: 'absolute', left: 0, right: 0, top: 890, textAlign: 'center'}}><Sm size={28}>Sources: DellaVigna & Malmendier 2006 · Planet Fitness annual report 2025 · Federal Register. AI-generated voice.</Sm></div></>}
    </AbsoluteFill>
  );
};
const Top: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <Slide t={t} a={90} len={3.4} x={1420} y={60}><SubButton t={t - 90} at={1.0} scale={0.7} /></Slide>
      <Slide t={t} a={158} len={6} x={1500} y={40}><QrAd t={t - 158} /></Slide>
      <Slide t={t} a={230} len={3.4} x={1540} y={60}><div style={{transform: 'scale(.75)'}}><ShareButton t={t - 230} at={1.0} /></div></Slide>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 8, width: `${Math.min(1, t / GYM_TOTAL_S) * 100}%`, background: 'linear-gradient(90deg,#FF3B30,#F2C14E)'}} />
    </AbsoluteFill>
  );
};
export const Gym: React.FC = () => (
  <AbsoluteFill style={{background: '#0A111C'}}>
    <Fonts />
    {BEATS.map((b, i) => { const end = i + 1 < BEATS.length ? BEATS[i + 1].a : GYM_TOTAL_S; return <Sequence key={i} from={Math.round(b.a * FPS)} durationInFrames={Math.round(end * FPS) - Math.round(b.a * FPS)}><Beat b={b} i={i} /></Sequence>; })}
    <AbsoluteFill style={{opacity: 0.5}}><Dust n={24} /></AbsoluteFill>
    <Top />
    <Finish />
    <Brand />
    <Audio src={staticFile('mmgym/mix.mp3')} />
  </AbsoluteFill>
);
