import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts, FPS, Finish, Brand, ease, pop, Dust, Logo, GOLD, RED, GREEN, ICE, WHITE, HG, IS} from '../mmret/theme';
import {In, Big, Sm} from '../mmret/gfx';
import {Slide, SubButton, ShareButton, QrAd} from '../mmret/scenesE';
import {T, Pop, Box, Shop, Bar, Person, Slot, Phone, Tick, Cross, Arrow, Coin, NAVY, DIM, PAPER, INK} from './kit';
import timing from './timing.json';

export const SUPEREP_TOTAL_S = 242;
export const SUPEREP_TOTAL = SUPEREP_TOTAL_S * FPS;
const ST = timing.lines as number[];
const SHOTS = timing.shots as unknown as [number, number, string, number][];
const WT = timing.words as unknown as [string, number][][];
const F = (s: number) => Math.round(s * FPS);

const Check: React.FC<{t: number; at: number; y: number; n: string; w: string; x?: number}> = ({t, at, y, n, w, x = 480}) => t < at ? null : <g transform={`translate(${x + 60 * (1 - ease(at, at + 0.4, t))} ${y})`} opacity={ease(at, at + 0.3, t)}><circle r={56} fill={GOLD} /><T x={0} y={22} s={64} c={INK}>{n}</T><text x={100} y={22} fontFamily={HG} fontWeight={800} fontSize={62} fill={WHITE}>{w}</text></g>;
const Tagg: React.FC<{v: string; c?: string}> = ({v, c = GOLD}) => <g><path d="M-170 -70 L120 -70 L190 0 L120 70 L-170 70 Z" fill={c} /><circle cx={132} cy={0} r={14} fill={NAVY} /><T x={-32} y={28} s={80} c={INK}>{v}</T></g>;
const Tag: React.FC<{t: number; at: number; x: number; y: number; v: string; s?: number}> = ({t, at, x, y, v, s = 1}) => <Pop t={t} at={at} x={x} y={y}><g transform={`scale(${s}) rotate(${Math.sin(t * 1.6) * 3})`}><Tagg v={v} /></g></Pop>;
const num = (n: number) => Math.round(n).toLocaleString('en-US');
const Num: React.FC<{t: number; at: number; n: number}> = ({t, at, n}) => <Pop t={t} at={at} x={330} y={690}><circle r={120} fill={GOLD} /><T x={0} y={52} s={150} c={INK}>{n}</T></Pop>;
// a dollar note, split at `cut` cents; the claims part lifts away
const Note: React.FC<{cut: number; u: number; y?: number; left?: string; right?: string}> = ({cut, u, y = 680, left, right}) => { const W = 1300, a = (W * cut) / 100, gap = 60 * u; const face = (f: string, d: string, l: string) => <><rect x={0} y={-170} width={W} height={340} rx={20} fill={f} /><rect x={22} y={-148} width={W - 44} height={296} rx={12} fill="none" stroke={l} strokeWidth={6} /><circle cx={W / 2} r={112} fill={d} stroke={l} strokeWidth={6} /><T x={W / 2} y={48} s={140} c={l}>$1</T></>; return <g transform={`translate(310 ${y})`}><clipPath id="nl"><rect x={0} y={-200} width={a} height={400} /></clipPath><clipPath id="nr"><rect x={a} y={-200} width={W - a} height={400} /></clipPath><g transform={`translate(${-gap} ${-gap * 0.3})`}><g clipPath="url(#nl)">{face('#3f8f5f', '#2c6b46', '#d6f0df')}</g>{u > 0 && <rect x={0} y={-170} width={a} height={340} rx={20} fill={GREEN} opacity={0.35 * u} />}{left && <T x={a / 2} y={245} s={52} c={GREEN} o={u}>{left}</T>}</g><g transform={`translate(${gap} ${gap * 0.3})`}><g clipPath="url(#nr)">{face('#3f8f5f', '#2c6b46', '#d6f0df')}{u > 0 && <g opacity={u}>{face('#b8322a', '#8a211b', '#ffd9d4')}</g>}</g>{right && <T x={a + (W - a) / 2} y={245} s={52} c={RED} o={u}>{right}</T>}</g></g>; };
const Bubble: React.FC<{w: number; h?: number; c?: string; children: React.ReactNode}> = ({w, h = 200, c = WHITE, children}) => <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={50} fill={c} /><path d={`M${-w / 2 + 90} ${h / 2 - 4} L${-w / 2 + 60} ${h / 2 + 70} L${-w / 2 + 180} ${h / 2 - 4} Z`} fill={c} />{children}</g>;
const Sheet: React.FC<{w?: number; h?: number; children?: React.ReactNode}> = ({w = 700, h = 560, children}) => <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={PAPER} />{children}</g>;
const Lines: React.FC<{x: number; y: number; w: number; n: number; hl?: number; u?: number}> = ({x, y, w, n, hl, u = 0}) => <>{Array.from({length: n}).map((_, i) => <g key={i}>{hl === i && <rect x={x - 12} y={y + i * 46 - 14} width={(w + 24) * u} height={42} fill={GOLD} />}<rect x={x} y={y + i * 46} width={i % 3 === 2 ? w * 0.7 : w} height={14} rx={7} fill="#5b6374" /></g>)}</>;
const cl = (v: number) => Math.max(0, Math.min(1, v));
const BLUE = '#2b5bd7';
const Plate: React.FC<{t: number; at: number; x?: number; y?: number; v: string; l?: string; c?: string; s?: number; w?: number}> = ({t, at, x = 480, y = 800, v, l, c = GOLD, s = 170, w = 720}) => t < at ? null : <Pop t={t} at={at} x={x} y={y}><rect x={-w / 2} y={-150} width={w} height={300} rx={30} fill="#0A111C" opacity={0.86} stroke={c} strokeWidth={5} /><T x={0} y={l ? 40 : s * 0.35} s={s} c={c}>{v}</T>{l && <T x={0} y={112} s={52}>{l}</T>}</Pop>;
const TEAL = '#12b5a6';
const Card: React.FC<{w: number; h: number; c: string}> = ({w, h, c}) => <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={c} />;
const Cal: React.FC<{a: string; b: string; s?: number; f?: number}> = ({a, b, s = 1, f = 150}) => <g transform={`scale(${s})`}><rect x={-240} y={-210} width={480} height={420} rx={24} fill={PAPER} /><path d="M-240 -90 V-186 Q-240 -210 -216 -210 H216 Q240 -210 240 -186 V-90 Z" fill={RED} /><T x={0} y={-122} s={74}>{a}</T><T x={0} y={110} s={f} c={INK}>{b}</T></g>;
const Tv: React.FC<{s?: number; c?: string; children?: React.ReactNode}> = ({s = 1, c = '#0A111C', children}) => <g transform={`scale(${s})`}><rect x={-330} y={-210} width={660} height={400} rx={24} fill="#3b4356" /><rect x={-302} y={-184} width={604} height={346} rx={10} fill={c} />{children}<path d="M-90 190 L-120 240 H120 L90 190 Z" fill="#5b6374" /></g>;
const Bottle: React.FC<{s?: number; c: string}> = ({s = 1, c}) => <g transform={`scale(${s})`}><rect x={-26} y={-210} width={52} height={44} rx={8} fill="#e6ecf8" /><path d="M-26 -196 H-74 V-176" fill="none" stroke="#e6ecf8" strokeWidth={16} /><rect x={-90} y={-160} width={180} height={320} rx={36} fill={c} /><rect x={-64} y={-60} width={128} height={120} rx={12} fill={WHITE} /><T x={0} y={14} s={40} c={INK}>SOAP</T></g>;
const Cent: React.FC<{r?: number}> = ({r = 90}) => <g><circle r={r} fill="#c87f3f" stroke="#8a5222" strokeWidth={r * 0.08} /><T x={0} y={r * 0.3} s={r * 0.86} c="#fff1dc">1¢</T></g>;
const Sock: React.FC<{s?: number; o?: number}> = ({s = 1, o = 0}) => <g transform={`scale(${s})`}><path d="M-70 270 V-20 Q-70 -170 60 -170 Q210 -170 210 -80 Q210 -10 110 0 L70 10 V270 Z" fill="#e9e2d0" /><path d="M-70 210 H70 M-70 236 H70" stroke={RED} strokeWidth={14} /><path d={`M96 ${-60 + 14 * o} Q160 ${-40 + 30 * o} 208 ${-74 + 10 * o}`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" /><circle cx={204} cy={-116} r={20} fill={INK} /><circle cx={84} cy={-124} r={24} fill={WHITE} /><circle cx={90} cy={-122} r={13} fill={INK} /><path d="M-30 -140 Q-110 -120 -96 0 Q-40 -10 -6 -110 Z" fill="#8a5222" /><rect x={-76} y={60} width={152} height={26} rx={13} fill={BLUE} /></g>;
const Qr: React.FC<{s?: number; c?: string}> = ({s = 1, c = '#fff'}) => <g transform={`scale(${s})`}>{Array.from({length: 121}).map((_, i) => { const x = i % 11, y = Math.floor(i / 11); const f = (x < 4 && y < 4) || (x > 6 && y < 4) || (x < 4 && y > 6); return !f && (x * 7 + y * 5 + x * y) % 3 === 0 ? <rect key={i} x={-110 + x * 20} y={-110 + y * 20} width={20} height={20} fill={c} /> : null; })}{([[-110, -110], [40, -110], [-110, 40]] as [number, number][]).map(([x, y]) => <g key={x + ',' + y}><rect x={x + 6} y={y + 6} width={58} height={58} fill="none" stroke={c} strokeWidth={12} /><rect x={x + 23} y={y + 23} width={24} height={24} fill={c} /></g>)}</g>;
const Firm: React.FC<{v?: string; s?: number; c?: string}> = ({v = 'COMPANY', s = 1, c = BLUE}) => <g transform={`scale(${s})`}><rect x={-170} y={-210} width={340} height={420} rx={12} fill={c} />{Array.from({length: 12}).map((_, i) => <rect key={i} x={-130 + (i % 4) * 70} y={-90 + Math.floor(i / 4) * 80} width={46} height={50} rx={5} fill="#cfe0ff" />)}<rect x={-190} y={-210} width={380} height={90} rx={12} fill="#0A111C" /><T x={0} y={-148} s={56}>{v}</T></g>;
const Ball: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s}) rotate(-24)`}><path d="M-210 0 Q0 -200 210 0 Q0 200 -210 0 Z" fill="#8a4a22" /><path d="M-70 0 H70 M-42 -22 V22 M-14 -22 V22 M14 -22 V22 M42 -22 V22" stroke={WHITE} strokeWidth={11} strokeLinecap="round" /></g>;
const Purse: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M-330 -130 H300 Q330 -130 330 -100 V170 Q330 200 300 200 H-300 Q-330 200 -330 170 Z" fill="#7a4a2a" /><path d="M-330 -130 L250 -190 V-130 Z" fill="#5c3519" /><rect x={190} y={-10} width={170} height={100} rx={40} fill="#5c3519" /><circle cx={240} cy={40} r={18} fill={GOLD} /></g>;
type Sc = {h: string; d?: (t: number, k: (w: string, n?: number) => number) => React.ReactNode};
const L: Sc[] = [
  {h: '30 seconds', d: (t, k) => <Plate t={t} at={k('eight') - 0.2} x={500} w={840} v="$8 million" l="average reported price, 2026" c={GOLD} s={122} />},
  {h: 'Every second', d: (t, k) => <Plate t={t} at={k('sixty') - 0.3} x={500} w={840} v="$267,000" l="for one second of TV time" c={GOLD} s={110} />},
  {h: 'While I say|this', d: (t, k) => <><T x={960} y={740} s={230} c={RED}>{'$' + Math.round(Math.min(2000000, 267000 * t * 1.05 * 1.35)).toLocaleString('en-US')}</T><T x={960} y={840} s={62} c={ICE}>of TV time</T></>},
  {h: 'The ad itself|costs extra'},
  {h: 'Why would they|pay this?'},
  {h: 'The secret|number', d: (t, k) => <>{t < k('six') - 0.2 ? <Pop t={t} at={0} x={960} y={730}><T x={0} y={90} s={320} c={GOLD}>?</T></Pop> : <>{Array.from({length: 6}).map((_, i) => <Pop key={i} t={t} at={k('six') - 0.2 + i * 0.05} x={410 + i * 220} y={720}><Cent r={96} /></Pop>)}</>}</>},
  {h: 'Good deal,|or terrible?', d: (t, k) => <><Pop t={t} at={0} x={960} y={680}><Tv s={0.95}><T x={0} y={34} s={170} c={GOLD}>AD</T></Tv></Pop><Pop t={t} at={k('good') - 0.3} x={400} y={700}><Tick x={0} y={0} s={2.1} /><T x={0} y={220} s={64} c={GREEN}>good deal</T></Pop><Pop t={t} at={k('terrible') - 0.3} x={1520} y={700}><Cross x={0} y={0} s={2.1} /><T x={0} y={220} s={64} c={RED}>terrible one</T></Pop><T x={960} y={1025} s={66} c={GOLD} o={ease(k('who') - 0.2, k('who') + 0.1, t)}>who pays?</T></>},
  {h: 'First, the price', d: (t, k) => <Pop t={t} at={0} x={960} y={710}><g transform="scale(2.2)"><Tagg v="$$$" /></g></Pop>},
  {h: '1967: the first|Super Bowl', d: (t, k) => <><Pop t={t} at={0} x={620} y={720}><Tv s={1.15} c="#7d8596"><g transform="translate(0 -10)"><Ball s={0.75} /></g></Tv></Pop><Pop t={t} at={k('thirty', 1) - 0.3} x={1420} y={700}><T x={0} y={0} s={170} c={GOLD}>$37,500</T><T x={0} y={90} s={56} c={ICE}>30 seconds, on NBC</T></Pop></>},
  {h: 'By 2000', d: (t, k) => <><rect x={330} y={934} width={260} height={6} fill={GOLD} /><T x={460} y={900} s={60} c={GOLD}>$37,500</T><T x={460} y={1000} s={50} c={ICE}>1967</T><Bar t={t} at={k('two') - 0.2} x={960} h={118} c={GOLD} v="$2.1 million" l="2000" w={260} /></>},
  {h: 'By 2026', d: (t, k) => <><rect x={330} y={934} width={260} height={6} fill={GOLD} /><T x={460} y={900} s={60} c={GOLD}>$37,500</T><T x={460} y={1000} s={50} c={ICE}>1967</T><Bar t={9} at={0} x={960} h={118} c={GOLD} v="$2.1 million" l="2000" w={260} /><Bar t={t} at={k('eight') - 0.6} x={1460} h={450} c={RED} v="$8 million" l="2026" w={260} /></>},
  {h: 'The next game', d: (t, k) => <><Pop t={t} at={0} x={560} y={720}><Cal a="FEBRUARY" b="14" s={1.1} f={230} /></Pop><Pop t={t} at={k('ten') - 0.4} x={1360} y={690}><T x={0} y={0} s={62} c={ICE}>Disney asked for</T><T x={0} y={150} s={170} c={GOLD}>$10 million</T></Pop></>},
  {h: 'Buyers pushed|back', d: (t, k) => <><Pop t={t} at={0} x={1450} y={690}><g transform="scale(1.6)"><Tagg v="$10M" /></g></Pop>{[0, 1, 2].map((i) => <Pop key={i} t={t} at={0.1 + i * 0.12} x={330 + i * 270} y={790}><Person x={0} y={0} s={2.6} c={[GOLD, ICE, GREEN][i]} /></Pop>)}<Pop t={t} at={k('pushed') - 0.3} x={620} y={520}><Bubble w={560} h={170} c={PAPER}><T x={0} y={30} s={84} c={INK}>Too much!</T></Bubble></Pop></>},
  {h: 'What many|really paid', d: (t, k) => <><Pop t={t} at={0} x={520} y={700}><g transform="scale(1.7)"><Tagg v="$10M" c="#8f98ad" /></g>{t > k('eight') - 0.6 && <path d="M-270 90 L290 -90" stroke={RED} strokeWidth={20} strokeLinecap="round" />}</Pop><Pop t={t} at={k('eight') - 0.3} x={1360} y={690}><T x={0} y={40} s={170} c={GREEN}>$8 to $9M</T><T x={0} y={125} s={56} c={ICE}>as reported, not confirmed</T></Pop></>},
  {h: 'Sold out in|August', d: (t, k) => <>{Array.from({length: 40}).map((_, i) => { const g = t > k('every') - 0.5 + i * 0.03; return <g key={i} transform={`translate(${290 + (i % 10) * 150} ${530 + Math.floor(i / 10) * 128})`}><rect x={-64} y={-48} width={128} height={96} rx={10} fill={g ? RED : '#5f7db8'} /><T x={0} y={14} s={g ? 40 : 46}>{g ? 'SOLD' : 'AD'}</T></g>; })}</>},
  {h: 'Only the start', d: (t, k) => <>{([['TV time', '$8M', RED], ['a star', '$3M to $5M', BLUE], ['filming, music', 'millions', '#7b4fd1']] as [string, string, string][]).slice(0, 1).map(([l, v, c], i) => <Pop key={l} t={t} at={0.1} x={960} y={900 - i * 150}><Card w={820} h={136} c={c} /><T x={-210} y={24} s={58}>{l}</T><T x={200} y={24} s={66}>{v}</T></Pop>)}{t > k('start') - 0.3 && [1, 2].map((i) => <rect key={i} x={550} y={832 - i * 150} width={820} height={136} rx={26} fill="none" stroke={ICE} strokeWidth={6} strokeDasharray="22 16" />)}</>},
  {h: 'The star', d: (t, k) => <Plate t={t} at={k('three') - 0.3} x={500} w={840} v="$3 to $5 million" l="for a very famous face" c={GOLD} s={84} />},
  {h: 'Filming, music,|small ads'},
  {h: 'The full bill', d: (t, k) => <>{([['TV time', '$8M', RED], ['a star', '$3M to $5M', BLUE], ['filming, music', 'millions', '#7b4fd1']] as [string, string, string][]).slice(0, 3).map(([l, v, c], i) => <Pop key={l} t={t} at={i * 0.2} x={540} y={900 - i * 150}><Card w={820} h={136} c={c} /><T x={-210} y={24} s={58}>{l}</T><T x={200} y={24} s={66}>{v}</T></Pop>)}<Pop t={t} at={k('ten') - 0.3} x={1440} y={700}><T x={0} y={0} s={120} c={GOLD}>$10 to $20</T><T x={0} y={120} s={120} c={GOLD}>million</T></Pop></>},
  {h: 'Look at the|people'},
  {h: 'The last game', d: (t, k) => <Plate t={t} at={k('one') - 0.2} x={500} w={840} v="125 million+" l="viewers in the US, Nielsen" c={GOLD} s={104} />},
  {h: 'Now divide', d: (t, k) => <><Pop t={t} at={k('eight') - 0.3} x={960} y={540}><T x={0} y={30} s={150} c={GOLD}>$8,000,000</T></Pop><rect x={960 - 520 * ease(k('by') - 0.2, k('by') + 0.2, t)} y={650} width={1040 * ease(k('by') - 0.2, k('by') + 0.2, t)} height={14} rx={7} fill={WHITE} /><Pop t={t} at={k('all') - 0.2} x={960} y={790}><T x={0} y={30} s={120} c={ICE}>125,600,000 people</T></Pop></>},
  {h: 'Per person', d: (t, k) => <>{Array.from({length: 6}).map((_, i) => <Pop key={i} t={t} at={k('six') - 0.3 + i * 0.05} x={320 + (i % 3) * 200} y={620 + Math.floor(i / 3) * 210}><Cent r={88} /></Pop>)}<T x={960} y={760} s={160} o={ease(k('person') - 0.4, k('person'), t)}>=</T><Pop t={t} at={0} x={1400} y={760}><Person x={0} y={0} s={4} c={GOLD} /><T x={0} y={250} s={64}>one viewer</T></Pop></>},
  {h: 'One person, one|big screen', d: (t, k) => <><Pop t={t} at={0} x={1200} y={680}><Tv s={1.35}><Bottle c={GOLD} /></Tv></Pop><Pop t={t} at={0.2} x={400} y={830}><Person x={0} y={0} s={3.4} c={GOLD} /></Pop></>},
  {h: 'Something more|special'},
  {h: 'Most days: skip'},
  {h: 'This day: wait'},
  {h: 'Talked about,|shared for free'},
  {h: 'Does it sell|more?', d: (t, k) => <><path d="M340 440 V940 H1580" fill="none" stroke={DIM} strokeWidth={8} /><path d="M340 860 L640 830 L900 840" fill="none" stroke={ICE} strokeWidth={16} strokeLinecap="round" /><path d={`M900 840 L${900 + 560 * ease(0.2, 1.2, t)} ${840 - 320 * ease(0.2, 1.2, t)}`} stroke={GREEN} strokeWidth={16} strokeDasharray="34 24" strokeLinecap="round" /><Pop t={t} at={0.8} x={1300} y={820}><T x={0} y={30} s={200} c={GOLD}>?</T></Pop></>},
  {h: '6 years of sales', d: (t, k) => <><Pop t={t} at={0} x={440} y={740}><Person x={-110} y={0} s={2.9} c={GOLD} /><Person x={130} y={0} s={2.9} c={ICE} /><T x={10} y={210} s={56}>2 researchers</T></Pop>{[0, 1, 2, 3, 4, 5].map((i) => <Pop key={i} t={t} at={k('six') - 0.4 + i * 0.12} x={960 + (i % 3) * 290} y={590 + Math.floor(i / 3) * 270}><Cal a={String(2006 + i)} b="$" s={0.54} f={190} /></Pop>)}</>},
  {h: 'Budweiser', d: (t, k) => <Plate t={t} at={k('ninety') - 0.2} x={500} w={840} v="+$96 million" l="extra sales, study estimate" c={GREEN} s={96} />},
  {h: 'After paying|for the ads', d: (t, k) => <Plate t={t} at={k('strong') - 0.3} x={500} w={840} v="172% return" l="for Budweiser, study estimate" c={GREEN} s={98} />},
  {h: 'The strange part', d: (t, k) => <Pop t={t} at={0} x={960} y={730}><g transform={`rotate(${6 * Math.sin(t * 4)})`}><T x={0} y={110} s={380} c={GOLD}>?</T></g></Pop>},
  {h: 'Coke and Pepsi', d: (t, k) => <Plate t={t} at={k('both') - 0.2} x={480} w={740} v="Both paid" l="ads in the same game" c={GOLD} s={120} />},
  {h: 'Both show up', d: (t, k) => { const u = ease(k('gains') - 0.1, k('disappeared') + 0.1, t); return <>{([['Coke', RED, 640], ['Pepsi', BLUE, 1280]] as [string, string, number][]).map(([v, c, x]) => <g key={v}><rect x={x - 150} y={940 - 420 * (1 - 0.94 * u) * ease(0, 0.5, t)} width={300} height={420 * (1 - 0.94 * u) * ease(0, 0.5, t)} rx={12} fill={c} /><T x={x} y={1010} s={64}>{v}</T></g>)}<T x={960} y={600} s={80} c={GOLD} o={u}>extra profit</T><T x={960} y={690} s={80} c={GOLD} o={u}>almost gone</T></>; }},
  {h: 'They cancel|each other', d: (t, k) => { const u = ease(0.2, k('cancel') + 0.1, t); return <><g transform={`translate(${380 + 340 * u} 720)`}><Card w={360} h={260} c={RED} /><T x={0} y={26} s={90}>Coke $</T></g><g transform={`translate(${1540 - 340 * u} 720)`}><Card w={360} h={260} c={BLUE} /><T x={0} y={26} s={90}>Pepsi $</T></g>{t > k('cancel') - 0.1 && <Pop t={t} at={k('cancel') - 0.1} x={960} y={720}><Cross x={0} y={0} s={1.5} /></Pop>}</>; }},
  {h: 'Why not stop?', d: (t, k) => <Pop t={t} at={0} x={960} y={710}><path d="M-90 -217 H90 L217 -90 V90 L90 217 H-90 L-217 90 V-90 Z" fill={RED} stroke={WHITE} strokeWidth={14} /><T x={0} y={44} s={130}>STOP?</T></Pop>},
  {h: 'If one stops', d: (t, k) => { const u = ease(k('one') - 0.1, k('wins') + 0.1, t); return <>{([['Coke', RED, 640, 1 - 0.75 * u], ['Pepsi', BLUE, 1280, 1 + 0.45 * u]] as [string, string, number, number][]).map(([v, c, x, h]) => <g key={v}><rect x={x - 150} y={940 - 300 * h} width={300} height={300 * h} rx={12} fill={c} /><T x={x} y={1010} s={64}>{v}</T></g>)}<T x={640} y={800} s={66} c={ICE} o={u}>stops</T><T x={1280} y={470} s={76} c={GREEN} o={u}>wins</T></>; }},
  {h: 'Like a concert'},
  {h: 'When it goes|wrong', d: (t, k) => <Pop t={t} at={0} x={960} y={690}><g transform={`rotate(${-9 * ease(k('wrong') - 0.2, k('wrong') + 0.2, t)})`}><Tv s={1.3}><T x={0} y={34} s={170} c={GOLD}>AD</T>{t > k('wrong') - 0.2 && <path d="M-40 -184 L20 -70 L-50 -10 L60 70 L0 162" fill="none" stroke={WHITE} strokeWidth={10} />}</Tv></g></Pop>},
  {h: '2000: the|internet boom', d: (t, k) => <>{t < k('fourteen') - 0.4 && <Pop t={t} at={0} x={960} y={720}><Cal a="YEAR" b="2000" s={1.2} f={170} /></Pop>}{Array.from({length: 14}).map((_, i) => <Pop key={i} t={t} at={k('fourteen') - 0.4 + i * 0.05} x={290 + (i % 7) * 224} y={600 + Math.floor(i / 7) * 270}><Tv s={0.3} c={BLUE}><T x={0} y={40} s={150}>.com</T></Tv></Pop>)}<T x={960} y={1030} s={56} c={ICE} o={ease(k('bought') - 0.2, k('bought'), t)}>14 internet companies bought ads</T></>},
  {h: 'The sock dog', d: (t, k) => <><Pop t={t} at={0} x={520} y={720}><Tv s={1.05} c={BLUE}><T x={0} y={-10} s={86}>PET FOOD</T><T x={0} y={80} s={60} c={GOLD}>online</T></Tv></Pop><Pop t={t} at={k('dog') - 0.4} x={1380} y={690}><Sock s={1.25} o={Math.abs(Math.sin(t * 7))} /></Pop><T x={1700} y={1040} s={36} c={ICE}>our drawing</T></>},
  {h: 'Loved, then|closed', d: (t, k) => <><Pop t={t} at={0} x={600} y={690}><Sock s={1.25} o={t < k('closed') - 0.2 ? Math.abs(Math.sin(t * 7)) : 0} /></Pop>{[0, 1, 2].map((i) => t < k('but') && <Pop key={i} t={t} at={k('loved') - 0.2 + i * 0.12} x={1000 + i * 150} y={520 + (i % 2) * 80}><path d="M0 60 C-110 -20 -60 -90 0 -34 C60 -90 110 -20 0 60 Z" fill={RED} /></Pop>)}<Pop t={t} at={k('closed') - 0.2} x={1360} y={700}><g transform="rotate(-7)"><Card w={640} h={230} c={RED} /><T x={0} y={44} s={130}>CLOSED</T></g><T x={0} y={210} s={62} c={ICE}>the same year</T></Pop></>},
  {h: 'Famous ad,|bad business', d: (t, k) => <Plate t={t} at={k('losing') - 0.2} x={500} w={840} v="Sold below cost" l="each sale could lose money" c={RED} s={80} />},
  {h: 'The cheap idea', d: (t, k) => <Pop t={t} at={0} x={960} y={690}><path d="M0 -220 A170 170 0 0 0 -90 95 L-70 160 H70 L90 95 A170 170 0 0 0 0 -220 Z" fill={GOLD} /><rect x={-66} y={176} width={132} height={28} rx={10} fill={ICE} /><rect x={-50} y={216} width={100} height={26} rx={10} fill={ICE} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d="M0 -270 V-330" stroke={GOLD} strokeWidth={14} strokeLinecap="round" transform={`translate(0 -50) rotate(${-105 + i * 35})`} opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 3))} />)}</Pop>},
  {h: 'Coinbase, 2022', d: (t, k) => { const f = (v: number, m: number) => { const q = v % (2 * m); return q < m ? q : 2 * m - q; }; return <><rect x={330} y={380} width={1260} height={620} rx={24} fill="#000" stroke="#5b6374" strokeWidth={16} /><g transform={`translate(${470 + f(t * 260, 980)} ${520 + f(t * 190, 340)})`}><Qr s={1.05} c={[WHITE, '#ffd34d', '#58d68d', '#6fb1ff'][Math.floor(t / 1.3) % 4]} /></g><T x={960} y={1050} s={36} c={ICE}>our drawing, this code does not scan</T></>; }},
  {h: 'One minute later', d: (t, k) => <Plate t={t} at={k('twenty') - 0.2} x={520} w={900} v="20 million visits" l="in that one minute, says Coinbase" c={GOLD} s={80} />},
  {h: 'The ad and|the door', d: (t, k) => <><Pop t={t} at={0} x={1300} y={700}><rect x={-190} y={-290} width={380} height={590} fill="#5b6374" stroke={ICE} strokeWidth={14} />{t > k('behind') - 0.4 && <><rect x={-176} y={-276} width={352} height={562} fill="#0A111C" /><T x={0} y={50} s={220} c={RED}>!</T></>}{t <= k('behind') - 0.4 && <circle cx={130} cy={10} r={20} fill={GOLD} />}</Pop>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${200 + i * 190 + 180 * ease(k('brings') - 0.3, k('door') + 0.1, t)} 830)`}><Person x={0} y={0} s={2.2} c={[GOLD, ICE, GREEN, '#ff8ab5'][i]} /></g>)}</>},
  {h: 'Who really pays?', d: (t, k) => <Pop t={t} at={0} x={960} y={730}><Coin x={0} y={0} r={210} l="$?" /></Pop>},
  {h: 'Company to TV', d: (t, k) => <><Pop t={t} at={0} x={460} y={730}><Firm s={1.15} /></Pop><Arrow t={t} at={k('pays') - 0.2} x1={730} y1={720} x2={1020} y2={720} c={GOLD} /><Pop t={t} at={k('tv') - 0.3} x={1400} y={710}><Tv s={1.05}><T x={0} y={20} s={80}>TV NETWORK</T></Tv></Pop></>},
  {h: 'TV to the|football league', d: (t, k) => <><Pop t={t} at={0} x={400} y={690}><Tv s={0.85}><T x={0} y={24} s={92}>TV NETWORK</T></Tv></Pop><Arrow t={t} at={k('pays') - 0.2} x1={720} y1={690} x2={960} y2={690} c={GOLD} /><Pop t={t} at={k('football') - 0.3} x={1330} y={600}><Ball s={1.05} /><T x={0} y={230} s={70}>football league</T></Pop><Pop t={t} at={k('ten') - 0.3} x={1330} y={960}><T x={0} y={0} s={96} c={GOLD}>$10 billion a year</T><T x={0} y={64} s={46} c={ICE}>all TV deals, as reported</T></Pop></>},
  {h: 'And from you', d: (t, k) => <>{([['company', 'the company', 0], ['beer', 'beer', 1], ['snack', 'snacks', 2], ['car', 'cars', 3]] as [string, string, number][]).map(([w, l, i]) => i === 0 ? <Pop key={w} t={t} at={0} x={1520} y={730}><Firm s={1.1} /></Pop> : <Pop key={w} t={t} at={k(w) - 0.3} x={800} y={350 + i * 175}><Card w={360} h={140} c={[RED, '#c98a1b', TEAL, '#7b4fd1'][i]} /><T x={0} y={24} s={72}>{l}</T></Pop>)}<Pop t={t} at={k('you') - 0.3} x={320} y={760}><Person x={0} y={0} s={3.6} c={GOLD} /><T x={0} y={230} s={76} c={GOLD}>you</T></Pop><Arrow t={t} at={k('car') - 0.2} x1={1020} y1={720} x2={1270} y2={720} c={GOLD} /></>},
  {h: 'Watch like|an expert', d: (t, k) => <Pop t={t} at={0} x={960} y={710}><rect x={-420} y={-250} width={840} height={500} rx={24} fill={PAPER} />{[1, 2, 3].map((n, i) => <g key={n} transform={`translate(-320 ${-150 + i * 150})`} opacity={ease(0.3 + i * 0.25, 0.6 + i * 0.25, t)}><circle r={48} fill={GOLD} /><T x={0} y={20} s={58} c={INK}>{n}</T><rect x={90} y={-12} width={[500, 420, 470][i]} height={24} rx={12} fill="#5b6374" /></g>)}</Pop>},
  {h: '1. What are they|selling?', d: (t, k) => <Pop t={t} at={0} x={960} y={710}><Tv s={1.35} c="#22304f"><T x={0} y={70} s={260} c={GOLD}>?</T></Tv>{t > k('failed') - 0.2 && <g transform="translate(430 -230)"><Cross x={0} y={0} s={1.4} /></g>}</Pop>},
  {h: '2. New is not|the same as safe', d: (t, k) => <><Pop t={t} at={0} x={560} y={730}><Firm v="NEW CO." c={TEAL} s={1.15} /></Pop><Pop t={t} at={k('big') - 0.3} x={1300} y={640}><Tv s={0.8} c={RED}><T x={0} y={40} s={150}>BIG AD</T></Tv></Pop><Pop t={t} at={k('safe') - 0.4} x={1300} y={960}><T x={0} y={0} s={84} c={GOLD}>safe? not always</T></Pop></>},
  {h: '3. Wait one day', d: (t, k) => <Plate t={t} at={k('one') - 0.2} x={480} w={720} v="24 hours" l="before you buy" c={GREEN} s={130} />},
  {h: 'Renting your|attention', d: (t, k) => <Plate t={t} at={k('six') - 0.2} x={480} w={700} v="6¢" l="for 30 seconds of you" c={GOLD} s={190} />},
  {h: 'Keep your|wallet', d: (t, k) => <Pop t={t} at={0} x={960} y={730}><Purse s={1.2} />{t > k('not') - 0.1 && <g transform="translate(0 20)"><rect x={-90} y={-10} width={180} height={140} rx={18} fill={GOLD} /><path d="M-56 -10 V-60 A56 56 0 0 1 56 -60 V-10" fill="none" stroke={GOLD} strokeWidth={24} /><circle cy={50} r={20} fill={INK} /></g>}</Pop>},
  {h: 'Education,|not advice', d: (t, k) => <Pop t={t} at={0.1} x={1060} y={690}><rect x={-600} y={-190} width={1200} height={380} rx={24} fill={PAPER} /><T x={0} y={-30} s={74} c={INK}>Education</T><T x={0} y={80} s={60} c={RED}>not financial advice</T></Pop>},
  {h: 'Which ad do you|remember?', d: (t, k) => <><Pop t={t} at={0} x={390} y={710}><Tv s={0.8}><T x={0} y={34} s={170} c={GOLD}>AD</T></Tv></Pop><g transform="translate(1230 690)"><rect x={-500} y={-220} width={1000} height={440} rx={30} fill={PAPER} /><Person x={-400} y={-110} s={1.2} /><T x={-60} y={-95} s={46} c={INK}>Add a comment…</T><rect x={-430} y={0} width={860} height={150} rx={22} fill="#dfe7f5" /><text x={-390} y={96} fontFamily={HG} fontWeight={800} fontSize={60} fill={INK}>{'I still remember the…'.slice(0, Math.floor(t * 8))}</text></g></>},
];
const CLIP_LINES = new Set(SHOTS.map((s) => s[3]));

const Clip: React.FC<{file: string; d: number; k: number}> = ({file, d, k}) => {
  const u = Math.min(1, useCurrentFrame() / FPS / d);
  const tf = k % 3 === 0 ? `scale(${1.02 + 0.09 * u})` : k % 3 === 1 ? `scale(${1.11 - 0.09 * u})` : `scale(1.09) translateX(${34 - 68 * u}px)`;
  return <AbsoluteFill style={{transform: tf}}>{file.endsWith('.jpg') ? <Img src={staticFile('mmsup/v/' + file)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <OffthreadVideo muted src={staticFile('mmsup/v/' + file)} />}</AbsoluteFill>;
};
const Head: React.FC<{t: number; h: string}> = ({t, h}) => (
  <In t={t} x={110} y={150} dx={-90} dy={0} s={false}><div style={{display: 'flex', gap: 22}}><div style={{width: 9, borderRadius: 5, background: GOLD, boxShadow: `0 0 24px ${GOLD}`}} /><div>{h.split('|').map((x) => <div key={x}><Big size={80}>{x}</Big></div>)}<div style={{height: 5, marginTop: 10, width: `${100 * ease(0.3, 1, t)}%`, background: `linear-gradient(90deg, ${GOLD}, rgba(242,193,78,0))`}} /></div></div></In>
);
const Line: React.FC<{i: number}> = ({i}) => {
  const t = useCurrentFrame() / FPS;
  const s = L[i];
  return (
    <AbsoluteFill style={{transform: `scale(${1 + 0.025 * Math.min(1, t / 8)})`}}>
      {!CLIP_LINES.has(i + 1) && <AbsoluteFill style={{background: `radial-gradient(circle at ${55 + (i % 3) * 8}% 62%, #16294f 0%, ${NAVY} 72%)`}} />}
      {s.d && <svg width="1920" height="1080" style={{position: 'absolute'}}>{s.d(t, (w, n = 0) => { const m = WT[i].filter((q) => q[0] === w); if (!m[n]) throw new Error(`line ${i + 1}: no word ${w}`); return m[n][1]; })}</svg>}
      <Head t={t} h={s.h} />
      {t < 0.45 && i > 0 && i % 5 === 1 && <div style={{position: 'absolute', top: -200, bottom: -200, width: 260, left: -500 + 2800 * ease(0, 0.45, t), transform: 'skewX(-16deg)', background: 'linear-gradient(90deg, transparent, rgba(242,193,78,.28), rgba(255,255,255,.32), transparent)'}} />}
    </AbsoluteFill>
  );
};
const End: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #12244a, #080d18 70%)'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 130, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: ease(0, 0.6, t)}}><Logo size={200} /><Big size={104}>Money <span style={{color: RED}}>Machine</span></Big><div style={{fontFamily: IS, fontStyle: 'italic', fontSize: 52, color: GOLD}}>how the money really works</div></div>
      <div style={{position: 'absolute', left: 360, top: 640}}><SubButton t={t} at={0.6} scale={1.1} /></div><div style={{position: 'absolute', left: 1180, top: 636}}><ShareButton t={t} at={3} /></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', opacity: ease(3.4, 4, t)}}><Sm size={40}>Share this with someone who watches for the ads</Sm></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 920, textAlign: 'center'}}><Sm size={25}>Sources: Nielsen 2026 · Front Office Sports · Hollywood Reporter · Stanford and Humboldt study 2015 · Coinbase. Not affiliated. Footage: Pexels. AI voice.</Sm></div>
    </AbsoluteFill>
  );
};
const Top: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <Slide t={t} a={55} len={3.4} x={1540} y={40}><SubButton t={t - 55} at={1.0} scale={0.6} /></Slide>
      <Slide t={t} a={120} len={6} x={1500} y={30}><QrAd t={t - 120} /></Slide>
      <Slide t={t} a={193} len={3.4} x={1560} y={40}><div style={{transform: 'scale(.75)'}}><ShareButton t={t - 193} at={1.0} /></div></Slide>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 8, width: `${Math.min(1, t / SUPEREP_TOTAL_S) * 100}%`, background: 'linear-gradient(90deg,#FF3B30,#F2C14E)'}} />
    </AbsoluteFill>
  );
};
export const SuperEp: React.FC = () => (
  <AbsoluteFill style={{background: NAVY}}>
    <Fonts />
    {SHOTS.map(([at, d, f], k) => <Sequence key={f} from={F(at)} durationInFrames={F(at + d) - F(at)}><Clip file={f} d={d} k={k} /><AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(6,11,22,.74) 0%, rgba(6,11,22,.3) 50%, rgba(6,11,22,.08) 100%)'}} /></Sequence>)}
    {L.slice(0, 60).map((_, i) => <Sequence key={i} from={F(ST[i])} durationInFrames={F(ST[i + 1]) - F(ST[i])}><Line i={i} /></Sequence>)}
    <Sequence from={F(ST[60])} durationInFrames={SUPEREP_TOTAL - F(ST[60])}><End /></Sequence>
    <AbsoluteFill style={{opacity: 0.5}}><Dust n={24} /></AbsoluteFill>
    <Top />
    <Finish />
    <Brand />
    <Audio src={staticFile('mmsup/mix.mp3')} />
  </AbsoluteFill>
);
