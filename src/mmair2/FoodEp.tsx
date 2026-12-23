import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts, FPS, Finish, Brand, ease, pop, Dust, Logo, GOLD, RED, GREEN, ICE, WHITE, HG, IS} from '../mmret/theme';
import {In, Big, Sm} from '../mmret/gfx';
import {Slide, SubButton, ShareButton, QrAd} from '../mmret/scenesE';
import {T, Pop, Box, Shop, Bar, Person, Slot, Phone, Tick, Cross, Arrow, Coin, NAVY, DIM, PAPER, INK} from './kit';
import timing from './timing.json';

export const FOODEP_TOTAL_S = 262;
export const FOODEP_TOTAL = FOODEP_TOTAL_S * FPS;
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
const Name: React.FC<{v: string; w?: number; c?: string}> = ({v, w = 620, c = BLUE}) => <g><rect x={-w / 2} y={-90} width={w} height={180} rx={28} fill={c} stroke={WHITE} strokeWidth={6} /><T x={0} y={28} s={84}>{v}</T></g>;
const Plate: React.FC<{t: number; at: number; x?: number; y?: number; v: string; l?: string; c?: string; s?: number; w?: number}> = ({t, at, x = 480, y = 800, v, l, c = GOLD, s = 170, w = 720}) => t < at ? null : <Pop t={t} at={at} x={x} y={y}><rect x={-w / 2} y={-150} width={w} height={300} rx={30} fill="#0A111C" opacity={0.86} stroke={c} strokeWidth={5} /><T x={0} y={l ? 40 : s * 0.35} s={s} c={c}>{v}</T>{l && <T x={0} y={112} s={52}>{l}</T>}</Pop>;
const RISE = '#7b4fd1';
const Slice: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M-150 -130 Q0 -190 150 -130 L0 190 Z" fill="#f6c453" /><path d="M-166 -120 Q0 -196 166 -120 L150 -84 Q0 -150 -150 -84 Z" fill="#b9702f" />{[[-50, -50], [48, -40], [0, 40]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={26} ry={18} fill="#ffe3a1" />)}</g>;
const Burger: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M-150 -20 Q-150 -140 0 -140 Q150 -140 150 -20 Z" fill="#d9923b" /><rect x={-164} y={-14} width={328} height={24} rx={12} fill={GREEN} /><rect x={-156} y={14} width={312} height={46} rx={20} fill="#6b3a1f" /><rect x={-150} y={66} width={300} height={56} rx={26} fill="#d9923b" /></g>;
const Cup: React.FC<{s?: number; l?: string}> = ({s = 1, l}) => <g transform={`scale(${s})`}><path d="M-85 -120 H85 L62 150 H-62 Z" fill={WHITE} /><rect x={-98} y={-146} width={196} height={34} rx={14} fill={RED} /><path d="M-76 -20 H76 L68 70 H-68 Z" fill="#b9702f" />{l && <T x={0} y={42} s={42}>{l}</T>}</g>;
const Beer: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><rect x={-80} y={-110} width={160} height={240} rx={18} fill={GOLD} /><path d="M80 -60 h50 a24 24 0 0 1 24 24 v80 a24 24 0 0 1 -24 24 h-50" fill="none" stroke={ICE} strokeWidth={20} /><ellipse cy={-112} rx={94} ry={34} fill={WHITE} /></g>;
const Tower: React.FC<{s?: number; l?: string}> = ({s = 1, l = 'AIRPORT'}) => <g transform={`scale(${s})`}><rect x={-34} y={-90} width={68} height={260} fill="#8fa3cc" /><path d="M-110 -170 H110 L84 -80 H-84 Z" fill={BLUE} stroke={WHITE} strokeWidth={6} /><rect x={-96} y={-196} width={192} height={28} rx={8} fill={WHITE} /><rect x={-5} y={-250} width={10} height={54} fill={RED} /><rect x={-230} y={90} width={460} height={110} rx={14} fill="#dfe7f5" /><T x={0} y={166} s={58} c={INK}>{l}</T></g>;
const Sign: React.FC<{v: string; c: string}> = ({v, c}) => <g><rect x={-210} y={-75} width={420} height={150} rx={22} fill={c} stroke={WHITE} strokeWidth={6} /><T x={0} y={22} s={62}>{v}</T></g>;
const Till: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><rect x={-170} y={20} width={340} height={150} rx={18} fill="#5b6374" /><path d="M-140 20 L-110 -110 H110 L140 20 Z" fill={ICE} /><rect x={-90} y={-90} width={180} height={62} rx={8} fill={INK} /><T x={0} y={-44} s={46} c={GREEN}>SALE</T><rect x={-60} y={80} width={120} height={18} rx={9} fill={INK} /></g>;
const Rcpt: React.FC<{v: string; l?: string; children?: React.ReactNode}> = ({v, l = '1 BEER', children}) => <g><path d={`M-260 -290 H260 V270 ${Array.from({length: 13}).map((_, i) => `L${260 - (i + 1) * 40} ${i % 2 ? 270 : 300}`).join(' ')} Z`} fill={PAPER} /><T x={0} y={-190} s={56} c={INK}>AIRPORT BAR</T><path d="M-200 -140 H200" stroke={INK} strokeWidth={5} strokeDasharray="14 12" /><T x={0} y={-40} s={64} c="#5b6374">{l}</T><T x={0} y={130} s={136} c={RED}>{v}</T>{children}</g>;
// one $10 bar that fills as the voice names each part
const PARTS: [string, number, string, string][] = [['food', 2.7, GREEN, '$2.70'], ['workers', 3.04, BLUE, '$3.00'], ['landlord', 2.17, RED, '$2.20'], ['other', 1.35, '#8fa3cc', ''], ['left', 0.74, GOLD, '70¢']];
const Ten: React.FC<{n: number; t: number; at: number; y?: number}> = ({n, t, at, y = 860}) => { let x = 170; return <g><rect x={130} y={y - 110} width={1660} height={220} rx={26} fill="#0A111C" opacity={0.88} /><rect x={170} y={y - 40} width={1580} height={110} rx={12} fill="none" stroke={ICE} strokeWidth={4} strokeDasharray="14 12" />{PARTS.slice(0, n).map(([l, v, c, m], i) => { const w = 158 * v, x0 = x; x += w; const u = i === n - 1 ? ease(at - 0.2, at + 0.5, t) : 1; return <g key={l}><rect x={x0} y={y - 40} width={w * u} height={110} fill={c} /><g opacity={u}><T x={x0 + w / 2} y={y - 58} s={34} c={i === n - 1 ? WHITE : ICE}>{l}</T>{m && <T x={x0 + w / 2} y={y + 32} s={w < 200 ? 46 : 62} c={c === GOLD ? INK : WHITE}>{m}</T>}</g></g>; })}</g>; };
const Worker2: React.FC = () => <g><Person x={0} y={0} s={2.4} c={GOLD} /><path d="M-40 32 L40 32 L50 106 L-50 106 Z" fill={WHITE} /></g>;
type Sc = {h: string; d?: (t: number, k: (w: string, n?: number) => number) => React.ReactNode};
const L: Sc[] = [
  {h: 'A slice of|cheese pizza'},
  {h: 'At the shop|in the city', d: (t, k) => <><Pop t={t} at={0} x={620} y={720}><g transform="scale(1.7)"><path d="M-160 -40 L0 -140 L160 -40 Z" fill={RED} /><rect x={-140} y={-40} width={280} height={180} fill="#dfe7f5" /><rect x={40} y={20} width={68} height={120} fill={DIM} /><g transform="translate(-60 56)"><Slice s={0.42} /></g><T x={0} y={-58} s={34}>PIZZA</T></g></Pop><Tag t={t} at={k('four') - 0.2} x={1390} y={700} v="$4.75" s={1.6} /></>},
  {h: 'The same slice|at the airport', d: (t, k) => <Plate t={t} at={k('six') - 0.2} x={480} w={720} v="$6.50" l="same shop, same city" c={RED} s={170} />},
  {h: 'Who gets|the extra money?', d: (t, k) => <><Pop t={t} at={0} x={480} y={640}><Slice s={1.1} /><T x={0} y={320} s={90} c={GREEN}>$4.75</T></Pop><Pop t={t} at={0.15} x={1440} y={640}><Slice s={1.1} /><T x={0} y={320} s={90} c={RED}>$6.50</T></Pop>{t > k('who') - 0.3 && <Pop t={t} at={k('who') - 0.3} x={960} y={660}><T x={0} y={0} s={150} c={GOLD}>+$1.75</T><T x={0} y={100} s={64}>goes to…?</T></Pop>}{t < k('who') - 0.3 && <Pop t={t} at={k('same', 1) - 0.2} x={960} y={660}><T x={0} y={0} s={90}>same name</T></Pop>}</>},
  {h: 'Blame the|restaurant?', d: (t, k) => <Plate t={t} at={k('real') - 0.2} x={1480} w={620} v="?" l="the real answer" c={GOLD} s={190} />},
  {h: 'One airport meal,|cut into pieces', d: (t, k) => { const u = ease(k('cut') - 0.2, k('pieces'), t); const P = [['#d9923b', 'M-150 -20 Q-150 -140 0 -140 Q150 -140 150 -20 Z'], [GREEN, 'M-164 -14 H164 V10 H-164 Z'], ['#6b3a1f', 'M-156 14 H156 V60 H-156 Z'], ['#d9923b', 'M-150 66 H150 V122 H-150 Z']]; return <>{P.map(([c, d], i) => <g key={i} transform={`translate(960 ${710 + (i - 1.5) * 95 * u}) scale(1.35)`}><path d={d} fill={c} strokeLinejoin="round" stroke={c} strokeWidth={16} />{t > k('follow') - 0.2 + i * 0.25 && <g opacity={ease(k('follow') - 0.2 + i * 0.25, k('follow') + 0.1 + i * 0.25, t)}><path d={`M185 ${[-70, -2, 37, 94][i]} H290`} stroke={ICE} strokeWidth={5} /><Coin x={340} y={[-70, -2, 37, 94][i]} r={36} l="$" /></g>}</g>)}</>; }},
  {h: 'How bad|can it get?'},
  {h: 'LaGuardia, New York|2021', d: (t, k) => <Plate t={t} at={k('beer') - 0.3} x={480} w={720} v="1 beer" c={GOLD} s={130} />},
  {h: 'The bill', d: (t, k) => <Pop t={t} at={0} x={960} y={690}><Rcpt v="$27.85" /></Pop>},
  {h: 'The photo|went viral'},
  {h: 'What investigators|found', d: (t, k) => <>{Array.from({length: 25}).map((_, i) => { const at = k('twenty') - 0.2 + i * 0.03; return t > at && <g key={i} transform={`translate(${330 + (i % 9) * 158} ${440 + Math.floor(i / 9) * 170}) scale(${cl(pop(t - at, 14))})`}><Person x={0} y={0} s={1.35} c={i < 25 && t > k('charged') - 0.2 ? RED : ICE} /></g>; })}<T x={960} y={1000} s={110} c={RED} o={ease(k('charged') - 0.1, k('charged') + 0.3, t)}>$23 to $27 for a beer</T></>},
  {h: '“A clerical error”', d: (t, k) => <Pop t={t} at={0} x={960} y={700}><Rcpt v="$27.85">{t > k('refund') - 0.35 && <g transform={`rotate(-14) scale(${1 + 0.6 * (1 - cl((t - k('refund') + 0.35) * 4))})`}><rect x={-290} y={-80} width={580} height={150} rx={16} fill={PAPER} stroke={GREEN} strokeWidth={14} /><T x={0} y={28} s={96} c={GREEN}>REFUNDED</T></g>}</Rcpt></Pop>},
  {h: 'There was|a price limit', d: (t, k) => <><Pop t={t} at={0} x={620} y={740}><Beer s={1.5} /></Pop><rect x={1040} y={440} width={150} height={520} rx={20} fill="#111b31" stroke={ICE} strokeWidth={8} /><rect x={1050} y={950 - 480 * ease(0.2, 1.6, t)} width={130} height={480 * ease(0.2, 1.6, t)} rx={14} fill={RED} />{t > k('limit') - 0.3 && <g opacity={ease(k('limit') - 0.3, k('limit'), t)}><path d="M980 700 H1250" stroke={GOLD} strokeWidth={14} /><T x={1480} y={722} s={84} c={GOLD}>LIMIT</T></g>}</>},
  {h: '“Street pricing”', d: (t, k) => <>{([['CAFE', '$5', RISE], ['BURGERS', '$10', RED], ['BAR', '$8', BLUE]] as [string, string, string][]).map(([n, v, c], i) => <Pop key={n} t={t} at={0.1 + i * 0.25} x={440 + i * 520} y={740}><g transform="scale(1.45)"><rect x={-140} y={-110} width={280} height={250} fill="#dfe7f5" /><rect x={-156} y={-130} width={312} height={70} rx={10} fill={c} /><T x={0} y={-78} s={46}>{n}</T><T x={0} y={60} s={96} c={INK}>{v}</T></g></Pop>)}<rect x={120} y={948} width={1680} height={16} fill={ICE} /></>},
  {h: 'The rule', d: (t, k) => <>{t < k('normal') - 0.4 && <Pop t={t} at={0} x={960} y={730}><Tower s={1.35} /></Pop>}<Pop t={t} at={k('normal') - 0.4} x={640} y={700}><rect x={-330} y={-130} width={660} height={260} rx={24} fill={BLUE} /><T x={0} y={-10} s={84}>street price</T><T x={0} y={80} s={56} c={ICE}>on a normal street</T></Pop><Pop t={t} at={k('adds') - 0.2} x={1290} y={700}><T x={-200} y={46} s={150} c={GOLD}>+</T><rect x={-100} y={-130} width={460} height={260} rx={24} fill={GOLD} /><T x={130} y={t > k('ten') - 0.2 ? 50 : 36} s={t > k('ten') - 0.2 ? 140 : 88} c={INK}>{t > k('ten') - 0.2 ? '10%' : 'a little'}</T></Pop></>},
  {h: 'So a $10 burger|is about $11', d: (t, k) => t < k('eleven') - 0.35 ? <Plate t={t} at={0.2} x={480} w={560} v="$10" l="on the street" c={GOLD} s={170} /> : <Plate t={t} at={k('eleven') - 0.35} x={480} w={560} v="$11" l="at the airport" c={GREEN} s={170} />},
  {h: 'Why does it|feel like double?', d: (t, k) => <><Pop t={t} at={0} x={600} y={700}><Burger s={1.1} /><T x={0} y={250} s={110} c={GREEN}>$10</T></Pop><Pop t={t} at={k('double') - 0.35} x={1330} y={680}><Burger s={1.4} /><T x={0} y={322} s={150} c={RED}>$20?</T></Pop></>},
  {h: 'One word', d: (t, k) => <Pop t={t} at={0} x={960} y={700}><Sheet w={1200} h={500}><T x={0} y={-140} s={56} c="#5b6374">PRICE RULE</T><T x={0} y={-40} s={60} c={INK}>“… average selling price for</T><rect x={-250} y={0} width={500 * ease(k('similar') - 0.2, k('similar') + 0.3, t)} height={120} fill={GOLD} /><T x={0} y={92} s={104} c={INK}>similar</T><T x={0} y={196} s={60} c={INK}>or equivalent products”</T></Sheet></Pop>},
  {h: 'Compared with|similar food nearby'},
  {h: 'Austin, Texas', d: (t, k) => <Plate t={t} at={k('five') - 0.3} x={480} w={720} v="about $5" l="similar cappuccinos" c={GOLD} s={120} />},
  {h: 'The airport one', d: (t, k) => <><Pop t={t} at={0} x={620} y={720}><Cup s={1.7} /></Pop><Tag t={t} at={k('seven') - 0.25} x={1320} y={640} v="$7" s={1.6} /><T x={1320} y={890} s={84} c={GREEN} o={ease(k('approved') - 0.2, k('approved'), t)}>APPROVED</T></>},
  {h: 'The reason?', d: (t, k) => <><Pop t={t} at={0} x={620} y={790}><Cup s={1.15} l="12 oz" /></Pop><Pop t={t} at={k('bigger') - 0.35} x={1300} y={720}><Cup s={1.75} l="16 oz" /></Pop></>},
  {h: 'The rule is real.|But it bends.', d: (t, k) => { const u = ease(k('bends') - 0.3, k('bends') + 0.2, t); return <Pop t={t} at={0} x={960} y={700}><path d={`M-620 0 Q0 ${-420 * u} 620 0`} fill="none" stroke={GOLD} strokeWidth={120} /><T x={0} y={24 - 210 * u} s={74} c={INK}>THE PRICE RULE</T></Pop>; }},
  {h: 'Follow|the money'},
  {h: 'One of the|biggest names', d: (t, k) => <><Pop t={t} at={k('s') - 0.3} x={960} y={620}><Name v="SSP" w={620} /></Pop>{(['CAFE', 'BURGERS', 'BAR'] as string[]).map((v, i) => <Pop key={v} t={t} at={0.2 + i * 0.25} x={460 + i * 500} y={880}><Sign v={v} c={[RISE, RED, '#1f6b46'][i]} /></Pop>)}</>},
  {h: '80 busiest airports|in North America', d: (t, k) => <>{Array.from({length: 80}).map((_, i) => { const on = i % 2 === 0 && t > k('half') - 0.2 + i * 0.012; return <g key={i} transform={`translate(${250 + (i % 16) * 95} ${470 + Math.floor(i / 16) * 105})`}><circle r={34} fill={on ? GOLD : '#22304f'} /><path d="M-18 4 L18 -8 M-4 0 L-10 -16 M-4 0 L-6 14" stroke={on ? INK : DIM} strokeWidth={7} strokeLinecap="round" /></g>; })}<T x={960} y={1010} s={64} c={GOLD} o={ease(k('half'), k('half') + 0.4, t)}>SSP is in about half</T></>},
  {h: 'What happens|to $10', d: (t, k) => <Plate t={t} at={k('ten') - 0.2} x={480} w={720} v="$10" l="SSP, worldwide, 2025" c={GOLD} s={170} />},
  {h: 'The food itself', d: (t, k) => <Ten n={1} t={t} at={k('two')} />},
  {h: 'The workers', d: (t, k) => <Ten n={2} t={t} at={k('three')} />},
  {h: 'The slice most|never see', d: (t, k) => <><Pop t={t} at={0} x={960} y={600}><T x={0} y={0} s={200} c={RED}>?</T></Pop><Ten n={2} t={9} at={0} /><rect x={1077} y={820} width={343} height={110} fill={RED} opacity={0.25 + 0.25 * Math.sin(t * 6)} /></>},
  {h: 'The landlord:|airport or station', d: (t, k) => <Ten n={3} t={t} at={k('two')} />},
  {h: 'Almost as much|as the food', d: (t, k) => <><Bar t={9} at={0} x={680} h={432} c={GREEN} v="$2.70" l="food" w={320} /><Bar t={t} at={0.1} x={1240} h={347} c={RED} v="$2.20" l="landlord" w={320} /></>},
  {h: 'Power, repairs,|other costs', d: (t, k) => <Ten n={4} t={t} at={k('other')} />},
  {h: 'What is left', d: (t, k) => <><Pop t={t} at={k('seventy') - 0.3} x={960} y={560}><Coin x={0} y={0} r={130} l="70¢" /></Pop><T x={1390} y={580} s={50} c={ICE} o={ease(k('before') - 0.1, k('before') + 0.2, t)}>before interest and tax</T><Ten n={5} t={t} at={k('seventy')} /></>},
  {h: 'Not a gold mine'},
  {h: 'A good deal|for someone else'},
  {h: 'The airport', d: (t, k) => <Pop t={t} at={0} x={960} y={740}><Tower s={1.5} /></Pop>},
  {h: 'A cut of|every sale', d: (t, k) => <><Pop t={t} at={0} x={480} y={720}><Till s={1.3} /></Pop><Pop t={t} at={0.2} x={1440} y={720}><Tower s={1.25} /></Pop>{t > k('take') - 0.2 && [0, 1, 2].map((i) => { const p = ((t - k('take') + 0.2) * 0.6 + i / 3) % 1; return <g key={i} opacity={Math.min(1, 6 * p, 6 * (1 - p))}><Coin x={720 + 480 * p} y={680 - 150 * Math.sin(Math.PI * p)} r={52} l="$" /></g>; })}</>},
  {h: 'The safety net', d: (t, k) => <><g transform={`translate(960 ${440 + 330 * ease(0.2, k('net') + 0.1, t)})`}><Coin x={0} y={0} r={110} l="$" /></g><path d={`M420 780 Q960 ${980 + 40 * ease(k('net') - 0.1, k('net') + 0.3, t)} 1500 780`} fill="none" stroke={GREEN} strokeWidth={16} />{[540, 680, 820, 960, 1100, 1240, 1380].map((x) => <path key={x} d={`M${x} 800 L${x} 890`} stroke={GREEN} strokeWidth={6} />)}<T x={960} y={1010} s={76} c={GREEN} o={ease(k('minimum') - 0.2, k('minimum'), t)}>minimum payment</T></>},
  {h: 'Whichever is bigger', d: (t, k) => { const bad = t > k('sales') - 0.2; const h = bad ? 480 - 330 * ease(k('sales') - 0.2, k('bad'), t) : 480 * ease(0.1, 1, t); return <><rect x={520} y={940 - h} width={320} height={h} rx={18} fill={bad ? DIM : GOLD} /><T x={680} y={1005} s={52} c={ICE}>cut of sales</T><rect x={1080} y={660} width={320} height={280} rx={18} fill={bad ? GREEN : DIM} /><T x={1240} y={1005} s={52} c={ICE}>minimum</T>{t > k('takes') - 0.2 && !bad && <Pop t={t} at={k('takes') - 0.2} x={680} y={400}><Tick x={0} y={0} s={1.3} /></Pop>}{t > k('takes', 1) - 0.2 && <Pop t={t} at={k('takes', 1) - 0.2} x={1240} y={590}><Tick x={0} y={0} s={1.3} /></Pop>}</>; }},
  {h: 'Austin airport:|food and drinks', d: (t, k) => <Plate t={t} at={k('twenty') - 0.2} x={500} w={800} v="$22 million" l="expected in one year" c={GOLD} s={116} />},
  {h: 'Sets the limit.|Shares the sale.', d: (t, k) => <><Pop t={t} at={0} x={960} y={720}><Tower s={1.35} /></Pop><Pop t={t} at={k('limit') - 0.4} x={430} y={690}><rect x={-230} y={-100} width={460} height={200} rx={24} fill={BLUE} /><T x={0} y={-10} s={60}>sets the</T><T x={0} y={62} s={60}>price limit</T></Pop><Pop t={t} at={k('earns') - 0.2} x={1490} y={690}><rect x={-230} y={-100} width={460} height={200} rx={24} fill={RED} /><T x={0} y={-10} s={60}>earns more</T><T x={0} y={62} s={60}>if you pay more</T></Pop></>},
  {h: 'To be fair'},
  {h: 'A 4 a.m. start', d: (t, k) => <Pop t={t} at={0} x={960} y={690}><circle r={260} fill={PAPER} stroke={GOLD} strokeWidth={22} />{Array.from({length: 12}).map((_, i) => <rect key={i} x={-6} y={-235} width={12} height={36} fill={INK} transform={`rotate(${i * 30})`} />)}<rect x={-10} y={-130} width={20} height={140} rx={10} fill={INK} transform={`rotate(${120 * ease(0.1, k('four'), t)})`} /><rect x={-6} y={-200} width={12} height={210} rx={6} fill={RED} transform={`rotate(${720 * ease(0.1, k('four'), t)})`} /><T x={500} y={34} s={120} c={GOLD}>4 a.m.</T></Pop>},
  {h: 'The long way|to the kitchen', d: (t, k) => { const stop = t < k('pass') - 0.2 ? 0 : t < k('kitchen') - 0.5 ? 1 : 2; const x = 330 + 620 * ease(k('far') - 0.3, k('security'), t) + 620 * ease(k('security') + 0.2, k('kitchen'), t); return <><rect x={150} y={900} width={1620} height={16} fill={ICE} />{([['CAR PARK', BLUE], ['SECURITY', RED], ['KITCHEN', '#1f6b46']] as [string, string][]).map(([v, c], i) => <g key={v} transform={`translate(${330 + i * 620} 560)`} opacity={i <= stop ? 1 : 0.35}><Sign v={v} c={c} /></g>)}<path d="M850 890 V680 H1050 V890" fill="none" stroke={ICE} strokeWidth={22} /><g transform={`translate(${x} 770)`}><Worker2 /></g></>; }},
  {h: 'Every box is|checked too'},
  {h: 'One more reason', d: (t, k) => <Pop t={t} at={0.1} x={960} y={700}><circle r={220} fill={GOLD} /><T x={0} y={100} s={300} c={INK}>1</T></Pop>},
  {h: 'You are stuck'},
  {h: 'No other shop|to walk to', d: (t, k) => <><Pop t={t} at={0} x={480} y={740}><Person x={0} y={0} s={3.4} c={GOLD} /></Pop><rect x={880} y={430} width={34} height={540} fill={RED} /><rect x={830} y={430} width={134} height={90} rx={12} fill={RED} /><T x={897} y={490} s={40}>GATE</T><Pop t={t} at={k('shop') - 0.4} x={1420} y={740}><Shop s={1.4} /></Pop><Pop t={t} at={k('road') - 0.3} x={1420} y={740}><Cross x={0} y={0} s={2} /></Pop></>},
  {h: 'Three places…|one company', d: (t, k) => <>{[0, 1, 2].map((i) => <rect key={i} x={230 + i * 520} y={465} width={420} height={150} rx={22} fill="#111b31" stroke={DIM} strokeWidth={6} strokeDasharray="18 14" />)}{([['COFFEE', 'coffee', RISE], ['BURGERS', 'burger', RED], ['BAR', 'bar', '#1f6b46']] as [string, string, string][]).map(([v, w, c], i) => <React.Fragment key={v}><Pop t={t} at={k(w) - 0.2} x={440 + i * 520} y={540}><Sign v={v} c={c} /></Pop>{t > k('belong') - 0.1 && <path d={`M${440 + i * 520} 620 L${440 + i * 520 + (960 - 440 - i * 520) * ease(k('belong') - 0.1, k('one'), t)} ${620 + 160 * ease(k('belong') - 0.1, k('one'), t)}`} stroke={GOLD} strokeWidth={12} />}</React.Fragment>)}<Pop t={t} at={k('one') - 0.2} x={960} y={860}><rect x={-330} y={-80} width={660} height={160} rx={24} fill={GOLD} /><T x={0} y={26} s={78} c={INK}>ONE COMPANY</T></Pop></>},
  {h: 'Different signs.|Same cash register.', d: (t, k) => <>{([['COFFEE', RISE], ['BURGERS', RED], ['BAR', '#1f6b46']] as [string, string][]).map(([v, c], i) => <g key={v} transform={`translate(${440 + i * 520} 500)`}><Sign v={v} c={c} /></g>)}<Pop t={t} at={k('same') - 0.2} x={960} y={800}><Till s={1.35} /></Pop></>},
  {h: 'How to beat it'},
  {h: '1. Bring|your own food', d: (t, k) => <Plate t={t} at={k('solid') - 0.2} x={480} w={720} v="solid food: OK" l="US airport security" c={GREEN} s={86} />},
  {h: '2. Fill a bottle|after security'},
  {h: '3. Check the|normal price'},
  {h: 'Crazy gap?|Tell the airport', d: (t, k) => <>{t < k('tell') - 0.4 && <><Bar t={t} at={0} x={700} h={170} c={GREEN} v="$5" l="in the city" w={300} /><Bar t={t} at={0.15} x={1220} h={440} c={RED} v="$13" l="at the gate" w={300} /></>}<Pop t={t} at={k('tell') - 0.4} x={560} y={640}><Bubble w={760} h={260} c={RED}><T x={0} y={-10} s={66}>1 complaint:</T><T x={0} y={76} s={66}>$27.85 beer</T></Bubble></Pop>{Array.from({length: 25}).map((_, i) => { const at = k('refund') - 0.2 + i * 0.03; return t > at && <g key={i} transform={`translate(${1160 + (i % 5) * 130} ${440 + Math.floor(i / 5) * 112}) scale(${cl(pop(t - at, 14))})`}><Coin x={0} y={0} r={48} l="$" /></g>; })}<T x={1420} y={1010} s={60} c={GREEN} o={ease(k('everyone') - 0.3, k('everyone'), t)}>all 25 refunded</T></>},
  {h: 'Portland, Oregon', d: (t, k) => <>{t < k('portland') - 0.4 && [0, 1, 2].map((i) => <Pop key={i} t={t} at={i * 0.12} x={420 + i * 540} y={730}><g opacity={i === 1 ? 1 : 0.45}><Tower s={1} /></g></Pop>)}<Pop t={t} at={k('portland') - 0.4} x={560} y={690}><Tower s={1.35} l="PORTLAND" /></Pop><Pop t={t} at={k('normal') - 0.4} x={1320} y={690}><rect x={-360} y={-150} width={720} height={300} rx={28} fill="#1f6b46" stroke={GREEN} strokeWidth={10} /><T x={0} y={-10} s={96}>street price</T><T x={0} y={96} s={84} c={GOLD}>+ 0%</T></Pop></>},
  {h: 'So it can|be done', d: (t, k) => <Pop t={t} at={0} x={960} y={690}><circle r={230} fill={GREEN} /><Tick x={0} y={0} s={2.6} /></Pop>},
  {h: 'Next time,|at the gate', d: (t, k) => <Plate t={t} at={k('seven') - 0.25} x={1460} w={560} v="$7" l="one coffee" c={RED} s={170} />},
  {h: 'Not only|a coffee', d: (t, k) => <><Pop t={t} at={0} x={500} y={700}><Cup s={1.6} /></Pop><Arrow t={t} at={k('helping') - 0.3} x1={720} y1={700} x2={1080} y2={700} c={GOLD} /><Pop t={t} at={k('airport') - 0.6} x={1400} y={730}><Tower s={1.4} /></Pop></>},
  {h: 'Education,|not advice', d: (t, k) => <Pop t={t} at={0.1} x={1060} y={690}><rect x={-560} y={-220} width={1120} height={440} rx={24} fill={PAPER} /><T x={0} y={-60} s={70} c={INK}>Education, not advice</T><T x={0} y={70} s={54} c={RED} o={ease(k('rules') - 0.2, k('rules'), t)}>Prices and rules change by airport</T></Pop>},
  {h: 'Your worst|airport price?', d: (t, k) => <g transform="translate(1050 690)"><rect x={-540} y={-220} width={1080} height={440} rx={30} fill={PAPER} /><Person x={-440} y={-110} s={1.2} /><T x={-90} y={-95} s={46} c={INK}>Add a comment…</T><rect x={-470} y={0} width={940} height={150} rx={22} fill="#dfe7f5" /><text x={-430} y={96} fontFamily={HG} fontWeight={800} fontSize={64} fill={INK}>{'I paid $…'.slice(0, Math.floor(t * 6))}</text></g>},
];
const CLIP_LINES = new Set(SHOTS.map((s) => s[3]));

const Clip: React.FC<{file: string; d: number; k: number}> = ({file, d, k}) => {
  const u = Math.min(1, useCurrentFrame() / FPS / d);
  const tf = k % 3 === 0 ? `scale(${1.02 + 0.09 * u})` : k % 3 === 1 ? `scale(${1.11 - 0.09 * u})` : `scale(1.09) translateX(${34 - 68 * u}px)`;
  return <AbsoluteFill style={{transform: tf}}>{file.endsWith('.jpg') ? <Img src={staticFile('mmair2/v/' + file)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <OffthreadVideo muted src={staticFile('mmair2/v/' + file)} />}</AbsoluteFill>;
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
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', opacity: ease(3.4, 4, t)}}><Sm size={40}>Share this with someone who is flying soon</Sm></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 920, textAlign: 'center'}}><Sm size={25}>Sources: KUT Austin 2026 · CBS News 2022 · SSP Group annual report 2025 · TSA. SSP figures rounded, worldwide, before one-off costs. Not affiliated. Footage: Pexels. AI voice.</Sm></div>
    </AbsoluteFill>
  );
};
const Top: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <Slide t={t} a={57.5} len={3.4} x={1540} y={40}><SubButton t={t - 57.5} at={1.0} scale={0.6} /></Slide>
      <Slide t={t} a={123} len={6} x={1500} y={30}><QrAd t={t - 123} /></Slide>
      <Slide t={t} a={189.5} len={3.4} x={1560} y={40}><div style={{transform: 'scale(.75)'}}><ShareButton t={t - 189.5} at={1.0} /></div></Slide>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 8, width: `${Math.min(1, t / FOODEP_TOTAL_S) * 100}%`, background: 'linear-gradient(90deg,#FF3B30,#F2C14E)'}} />
    </AbsoluteFill>
  );
};
export const FoodEp: React.FC = () => (
  <AbsoluteFill style={{background: NAVY}}>
    <Fonts />
    {SHOTS.map(([at, d, f], k) => <Sequence key={f} from={F(at)} durationInFrames={F(at + d) - F(at)}><Clip file={f} d={d} k={k} /><AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(6,11,22,.74) 0%, rgba(6,11,22,.3) 50%, rgba(6,11,22,.08) 100%)'}} /></Sequence>)}
    {L.slice(0, 62).map((_, i) => <Sequence key={i} from={F(ST[i])} durationInFrames={F(ST[i + 1]) - F(ST[i])}><Line i={i} /></Sequence>)}
    <Sequence from={F(ST[62])} durationInFrames={FOODEP_TOTAL - F(ST[62])}><End /></Sequence>
    <AbsoluteFill style={{opacity: 0.5}}><Dust n={24} /></AbsoluteFill>
    <Top />
    <Finish />
    <Brand />
    <Audio src={staticFile('mmair2/mix.mp3')} />
  </AbsoluteFill>
);
