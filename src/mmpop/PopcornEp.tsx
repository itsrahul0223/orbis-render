import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts, FPS, Finish, Brand, ease, pop, Dust, Logo, GOLD, RED, GREEN, ICE, WHITE, HG, IS} from '../mmret/theme';
import {In, Big, Sm} from '../mmret/gfx';
import {Slide, SubButton, ShareButton, QrAd} from '../mmret/scenesE';
import {T, Pop, Box, Shop, Bar, Person, Slot, Phone, Tick, Cross, Arrow, Coin, NAVY, DIM, PAPER, INK} from './kit';
import timing from './timing.json';

export const POPCORNEP_TOTAL_S = 240;
export const POPCORNEP_TOTAL = POPCORNEP_TOTAL_S * FPS;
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
const Bag: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}>{([[-110, -150], [-55, -185], [0, -160], [55, -190], [110, -150], [-80, -120], [30, -125], [85, -118], [-25, -120]] as [number, number][]).map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={36} fill="#fff3cf" /><circle cx={24} cy={10} r={24} fill="#ffe9a8" /><circle cx={-20} cy={14} r={24} fill="#fffaf0" /></g>)}<path d="M-160 -110 H160 L115 210 H-115 Z" fill={PAPER} />{[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${i * 64 - 18} -110 h36 L${i * 46 + 13} 210 h-26 Z`} fill={RED} />)}<rect x={-92} y={0} width={184} height={84} rx={14} fill={GOLD} /><T x={0} y={54} s={35} c={INK}>POPCORN</T></g>;
const Tkt: React.FC<{v?: string; s?: number; c?: string; sub?: string}> = ({v = 'TICKET', s = 1, c = GOLD, sub = 'ADMIT ONE'}) => <g transform={`scale(${s})`}><path d="M-330 -150 H330 V-46 A46 46 0 0 0 330 46 V150 H-330 V46 A46 46 0 0 0 -330 -46 Z" fill={c} /><path d="M190 -130 V130" stroke={INK} strokeWidth={6} strokeDasharray="16 12" /><T x={-60} y={26} s={104} c={INK}>{v}</T><T x={-60} y={98} s={42} c={INK}>{sub}</T></g>;
const Cine: React.FC<{v?: string; s?: number; lit?: number}> = ({v = 'CINEMA', s = 1, lit = 1}) => <g transform={`scale(${s})`}><rect x={-300} y={-120} width={600} height={330} fill="#31406b" /><path d="M-300 -120 L-220 -220 H220 L300 -120 Z" fill="#22304f" /><rect x={-330} y={-130} width={660} height={120} rx={10} fill={RED} /><T x={0} y={-44} s={76}>{v}</T>{Array.from({length: 13}).map((_, i) => <circle key={i} cx={-306 + i * 51} cy={6} r={10} fill={GOLD} opacity={0.15 + 0.85 * lit} />)}{[-190, 0, 190].map((x) => <rect key={x} x={x - 60} y={50} width={120} height={160} fill={lit > 0.5 ? '#ffe08a' : '#0A111C'} />)}</g>;
const Bill: React.FC<{a: number; l: string; r: string; c1: string; c2: string}> = ({a, l, r, c1, c2}) => <g><rect x={-620} y={-190} width={1240} height={380} rx={26} fill="#2f7d57" />{a > 0 && <><path d={`M-594 -190 H${-620 + 1240 * a} V190 H-594 Q-620 190 -620 164 V-164 Q-620 -190 -594 -190 Z`} fill={c1} /><T x={-620 + 620 * a} y={36} s={a < 0.3 ? 92 : 130}>{l}</T></>}{r ? <T x={620 * a} y={44} s={140}>{r}</T> : <T x={0} y={60} s={200}>$1</T>}<rect x={-620} y={-190} width={1240} height={380} rx={26} fill="none" stroke={c2} strokeWidth={10} /></g>;
const Soda: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M20 -230 L50 -300 H100" fill="none" stroke={RED} strokeWidth={16} /><rect x={-110} y={-150} width={220} height={34} rx={10} fill="#e6ecf8" /><path d="M-96 -116 H96 L70 170 H-70 Z" fill={BLUE} /><path d="M10 -150 L22 -236" stroke={RED} strokeWidth={16} /><T x={0} y={30} s={46}>SODA</T></g>;
const Candy: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M-120 0 L-200 -70 V70 Z M120 0 L200 -70 V70 Z" fill="#ff8ab5" /><rect x={-130} y={-80} width={260} height={160} rx={60} fill="#e83e8c" /><T x={0} y={18} s={50}>CANDY</T></g>;
const Bucket: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}>{[-120, -60, 0, 60, 120].map((x, i) => <g key={x} transform={`translate(${x} ${-150 - (i % 2) * 26})`}><circle r={38} fill="#fff3cf" /><circle cx={20} cy={12} r={26} fill="#ffe9a8" /></g>)}<path d="M-190 -120 H190 V40 Q190 190 0 210 Q-190 190 -190 40 Z" fill="#5fb7ff" /><path d="M-190 -120 H190 V-86 H-190 Z" fill={WHITE} opacity={0.5} /><circle cx={-70} cy={0} r={46} fill={WHITE} /><circle cx={70} cy={0} r={46} fill={WHITE} /><circle cx={-62} cy={6} r={22} fill={INK} /><circle cx={78} cy={6} r={22} fill={INK} /><path d="M-70 94 Q0 146 70 94" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" /></g>;
const Film: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><rect x={-190} y={-60} width={380} height={240} rx={16} fill="#22304f" stroke={ICE} strokeWidth={8} /><g transform="rotate(-9 -190 -70)"><rect x={-190} y={-130} width={380} height={62} rx={10} fill={WHITE} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-170 + i * 96} -68 l30 -62 h40 l-30 62 Z`} fill={INK} />)}</g><T x={0} y={82} s={62}>STUDIO</T></g>;
const Dot: React.FC<{f: boolean; c: string}> = ({f, c}) => <g><rect x={-38} y={-26} width={76} height={62} rx={6} fill={c} /><rect x={-46} y={-40} width={92} height={24} rx={5} fill={f ? GOLD : RED} /></g>;
type Sc = {h: string; d?: (t: number, k: (w: string, n?: number) => number) => React.ReactNode};
const L: Sc[] = [
  {h: 'This much corn', d: (t, k) => <Plate t={t} at={k('very') - 0.2} x={480} w={800} v="About 90¢" l="one estimate, a medium bag" c={GOLD} s={92} />},
  {h: 'What you pay', d: (t, k) => <Plate t={t} at={k('eight') - 0.2} x={480} w={800} v="$8 to $10" l="prices change by city" c={RED} s={130} />},
  {h: 'The biggest|rip-off?'},
  {h: 'Without it,|lights out?'},
  {h: 'A secret about|your ticket', d: (t, k) => <Pop t={t} at={0} x={960} y={700}><g transform={`rotate(${-6 + 3 * Math.sin(t * 2)})`}><Tkt s={1.45} /></g></Pop>},
  {h: 'Half of it|leaves', d: (t, k) => { const u = ease(k('half') - 0.1, k('stays') + 0.2, t); return <><g transform={`translate(${960 + 0 * u} 700)`}><g transform={`translate(${-330 * u} 0)`}><clipPath id="hl"><rect x={-600} y={-300} width={600} height={600} /></clipPath><g clipPath="url(#hl)"><Tkt s={1.45} /></g></g><g transform={`translate(${430 * u} ${-60 * u}) rotate(${10 * u})`} opacity={1 - 0.45 * u}><clipPath id="hr"><rect x={0} y={-300} width={600} height={600} /></clipPath><g clipPath="url(#hr)"><Tkt s={1.45} /></g></g></g><T x={420} y={985} s={60} c={GOLD} o={u}>stays</T><T x={1520} y={985} s={60} c={RED} o={u}>leaves</T></>; }},
  {h: 'Follow|the money', d: (t, k) => <><Pop t={t} at={k('ticket') - 0.3} x={380} y={720}><Tkt s={0.78} /></Pop><Arrow t={t} at={k('to') - 0.1} x1={670} y1={720} x2={780} y2={720} c={GOLD} /><Pop t={t} at={k('popcorn') - 0.3} x={960} y={720}><Bag s={1} /></Pop><Arrow t={t} at={k('to', 1) - 0.1} x1={1150} y1={720} x2={1260} y2={720} c={GOLD} /><Pop t={t} at={k('company') - 0.3} x={1580} y={740}><Cine s={0.85} /></Pop><Pop t={t} at={k('six') - 0.3} x={1580} y={490}><T x={0} y={0} s={84} c={RED}>-$600 million</T></Pop>{t < k('ticket') - 0.3 && <Pop t={t} at={0} x={960} y={720}><Coin x={0} y={0} r={170} l="$" /></Pop>}</>},
  {h: 'Later: 5 ways|to pay less', d: (t, k) => <Pop t={t} at={0} x={960} y={710}><rect x={-420} y={-280} width={840} height={560} rx={24} fill={PAPER} />{[1, 2, 3, 4, 5].map((n, i) => <g key={n} transform={`translate(-330 ${-205 + i * 104})`} opacity={ease(0.3 + i * 0.2, 0.6 + i * 0.2, t)}><circle r={38} fill={GOLD} /><T x={0} y={16} s={46} c={INK}>{n}</T><rect x={70} y={-10} width={[520, 430, 480, 390, 500][i]} height={20} rx={10} fill="#5b6374" /></g>)}</Pop>},
  {h: 'First: the ticket', d: (t, k) => <Pop t={t} at={0} x={960} y={710}><Tkt s={1.5} /></Pop>},
  {h: 'The biggest|theater company', d: (t, k) => <Pop t={t} at={0} x={960} y={760}><Cine v={t > k('a') - 0.2 && t > k('is') ? 'AMC' : 'CINEMA'} s={1.35} /></Pop>},
  {h: 'Average ticket,|2025', d: (t, k) => <Pop t={t} at={0} x={960} y={710}><Tkt s={1.5} v={t > k('twelve') - 0.2 ? '$12.09' : 'TICKET'} sub={t > k('twelve') - 0.2 ? 'AMC average, 2025' : 'ADMIT ONE'} /></Pop>},
  {h: 'One dollar of|ticket money', d: (t, k) => <Pop t={t} at={0} x={960} y={720}><Bill a={0} l="" r="" c1={RED} c2={ICE} /></Pop>},
  {h: 'To the studios', d: (t, k) => <Plate t={t} at={k('forty') - 0.2} x={520} w={860} v="48¢" l="of each ticket dollar at AMC, 2025" c={RED} s={180} />},
  {h: 'The price of|showing the film'},
  {h: 'Big new movies|can cost more'},
  {h: 'A full room is|not always rich'},
  {h: 'The snack counter', d: (t, k) => <><Pop t={t} at={0} x={960} y={860}><rect x={-760} y={0} width={1520} height={170} rx={14} fill={RED} /><rect x={-790} y={-30} width={1580} height={46} rx={10} fill={GOLD} /><T x={0} y={115} s={88}>SNACKS</T></Pop><Pop t={t} at={0.1} x={520} y={640}><Bag s={0.9} /></Pop><Pop t={t} at={0.25} x={960} y={660}><Soda s={0.95} /></Pop><Pop t={t} at={0.4} x={1400} y={720}><Candy s={1} /></Pop></>},
  {h: 'Food per visitor', d: (t, k) => <Plate t={t} at={k('seven') - 0.2} x={480} w={760} v="$7.62" l="AMC average, 2025" c={GOLD} s={170} />},
  {h: 'One dollar of|snack money', d: (t, k) => <Pop t={t} at={0} x={960} y={720}><Bill a={0} l="" r="" c1={RED} c2={ICE} /></Pop>},
  {h: 'Cost of the food|and drinks', d: (t, k) => <g transform="translate(960 720)"><Bill a={0.2 * ease(k('cost') - 0.2, k('twenty'), t) + 0.0001} l={t > k('twenty') - 0.3 ? '20¢' : ''} r={t > k('twenty') - 0.3 ? ' ' : ''} c1={RED} c2={ICE} /></g>},
  {h: '80¢ is left', d: (t, k) => <g transform="translate(960 720)"><Bill a={0.2} l="20¢" r="80¢ left" c1={RED} c2={ICE} /></g>},
  {h: 'The studio|gets none', d: (t, k) => <><g transform="translate(740 740) scale(0.8)"><Bill a={0.2} l="20¢" r="80¢ left" c1={RED} c2={ICE} /></g><Pop t={t} at={k('studio') - 0.3} x={1590} y={720}><Film s={0.9} /></Pop>{t > k('none') - 0.2 && <Pop t={t} at={k('none') - 0.2} x={1590} y={740}><Cross x={0} y={0} s={2} /></Pop>}</>},
  {h: 'Side by side', d: (t, k) => <><Pop t={t} at={0} x={600} y={720}><Tkt s={0.95} /></Pop><Pop t={t} at={k('side') - 0.2} x={1330} y={720}><Bag s={1.25} /></Pop></>},
  {h: 'What tickets left|for AMC, 2025', d: (t, k) => <><Bar t={t} at={k('kept') - 0.4} x={620} h={420} c={GOLD} v="$1.4 billion" l="tickets, after studios" w={340} />{t < k('kept') - 0.4 && <Pop t={t} at={0} x={620} y={720}><Tkt s={0.95} /></Pop>}<Pop t={t} at={k('studios') - 0.3} x={1330} y={740}><Film s={1.2} /><T x={0} y={280} s={56} c={ICE}>paid first</T></Pop></>},
  {h: 'What snacks left|for AMC, 2025', d: (t, k) => <><Bar t={9} at={0} x={620} h={420} c={GOLD} v="$1.4 billion" l="tickets, after studios" w={340} /><Bar t={t} at={k('kept') - 0.4} x={1300} h={398} c={RED} v="$1.3 billion" l="snacks, after food cost" w={340} />{t < k('kept') - 0.4 && <Pop t={t} at={0} x={1300} y={740}><Bag s={1.15} /></Pop>}</>},
  {h: 'Popcorn, soda|and candy', d: (t, k) => <Plate t={t} at={0} x={500} w={860} v="Almost the same" l="money left, before rent and staff" c={GOLD} s={84} />},
  {h: 'So where does|it all go?'},
  {h: 'Rent', d: (t, k) => <><Pop t={t} at={0} x={600} y={760}><Cine s={1.05} /><g transform="translate(330 -190) rotate(8)"><Card w={270} h={130} c={GOLD} /><T x={0} y={26} s={76} c={INK}>RENT</T></g></Pop><Pop t={t} at={k('nine') - 0.3} x={1470} y={720}><T x={0} y={0} s={130} c={RED}>$887 million</T><T x={0} y={84} s={54} c={ICE}>AMC rent, 2025</T></Pop></>},
  {h: 'And more bills', d: (t, k) => <>{([['workers', 'workers'], ['power', 'power'], ['screens', 'screens'], ['cleaning', 'cleaning']] as [string, string][]).map(([w, l], i) => <Pop key={w} t={t} at={k(w) - 0.3} x={330 + i * 420} y={700}><Card w={370} h={400} c="#22304f" />{i === 0 && <Person x={0} y={-30} s={2.4} c={GOLD} />}{i === 1 && <path d="M30 -150 L-70 10 H0 L-30 110 L80 -50 H5 Z" fill={GOLD} />}{i === 2 && <><rect x={-130} y={-120} width={260} height={160} rx={8} fill="#fff7e0" /><path d="M-60 80 H60" stroke={ICE} strokeWidth={14} /></>}{i === 3 && <><path d="M50 -150 L-20 20" stroke="#c8935a" strokeWidth={18} strokeLinecap="round" /><path d="M-60 10 L30 40 L10 110 L-110 80 Z" fill={GOLD} /></>}<T x={0} y={170} s={60}>{l}</T></Pop>)}</>},
  {h: 'Interest on debt', d: (t, k) => <><path d={`M200 960 L${200 + 380 * ease(0, 1, t)} ${960 - 460 * ease(0, 1, t)} L${200 + 560 * ease(0, 1, t)} ${960 - 300 * ease(0, 1, t)} L${200 + 700 * ease(0, 1, t)} ${960 - 420 * ease(0, 1, t)} L1140 960 Z`} fill="#5b6374" /><T x={620} y={900} s={110} o={ease(k('mountain'), k('debt') + 0.1, t)}>DEBT</T><Pop t={t} at={k('five') - 0.3} x={1470} y={700}><T x={0} y={0} s={120} c={RED}>$530 million</T><T x={0} y={84} s={54} c={ICE}>AMC interest, 2025</T></Pop></>},
  {h: 'After all that', d: (t, k) => <><Pop t={t} at={0} x={620} y={750}><Cine v="AMC" s={1.1} /></Pop><Pop t={t} at={k('not') - 0.3} x={1400} y={710}><Card w={620} h={230} c="#22304f" /><T x={0} y={30} s={92}>PROFIT</T>{t > k('make') - 0.1 && <g transform="translate(250 -110)"><Cross x={0} y={0} s={1.3} /></g>}</Pop></>},
  {h: 'The final number', d: (t, k) => <Pop t={t} at={0} x={960} y={720}><T x={0} y={0} s={210} c={RED}>-$632 million</T><T x={0} y={110} s={62} c={ICE}>AMC net loss, 2025</T></Pop>},
  {h: 'Keeping the|lights on'},
  {h: 'Not the first time', d: (t, k) => <Pop t={t} at={0} x={960} y={720}><Cal a="YEAR" b={String(Math.round(2025 - 99 * ease(0.2, 1.6, t)))} s={1.25} f={170} /></Pop>},
  {h: 'About 100|years ago'},
  {h: 'Beautiful carpets', d: (t, k) => <><rect x={0} y={760} width={1920} height={320} fill="#8c1f2f" />{Array.from({length: 16}).map((_, i) => <path key={i} d={`M${i * 128} 920 l64 -70 l64 70 l-64 70 Z`} fill="none" stroke={GOLD} strokeWidth={6} opacity={0.7} />)}{t > k('corn') - 0.5 && Array.from({length: 26}).map((_, i) => { const y = Math.min(1, Math.max(0, (t - k('corn') + 0.4 - (i % 7) * 0.07) * 2.2)); return <g key={i} transform={`translate(${180 + i * 62} ${420 + (400 + (i * 53) % 210) * y * y})`} opacity={y > 0 ? 1 : 0}><circle r={24} fill="#fff3cf" /><circle cx={16} cy={8} r={17} fill="#ffe9a8" /></g>; })}{t > k('floor') - 0.3 && <Pop t={t} at={k('floor') - 0.3} x={960} y={600}><Cross x={0} y={0} s={2} /></Pop>}</>},
  {h: 'The Great|Depression', d: (t, k) => <><Pop t={t} at={0} x={960} y={720}><path d="M-330 -130 H300 Q330 -130 330 -100 V170 Q330 200 300 200 H-300 Q-330 200 -330 170 Z" fill="#7a4a2a" /><path d="M-330 -130 L250 -190 V-130 Z" fill="#5c3519" /><rect x={190} y={-10} width={170} height={100} rx={40} fill="#5c3519" /><circle cx={240} cy={40} r={18} fill={GOLD} /></Pop>{t > k('little') - 0.5 && <Pop t={t} at={k('little') - 0.5} x={960} y={480}><Coin x={0} y={0} r={54} l="1¢" /></Pop>}</>},
  {h: 'But popcorn|was cheap', d: (t, k) => <Plate t={t} at={k('five') - 0.2} x={480} w={720} v="5¢ to 10¢" l="a bag" c={GOLD} s={130} />},
  {h: 'Sellers outside|the door', d: (t, k) => <><Pop t={t} at={0} x={1380} y={750}><Cine s={1.15} /></Pop><Pop t={t} at={k('sellers') - 0.3} x={420} y={760}><Person x={0} y={-40} s={2.8} c={GOLD} /><g transform="translate(210 20)"><Bag s={0.62} /></g><T x={60} y={215} s={52} c={GOLD}>5¢ popcorn</T></Pop>{t > k('people') - 0.2 && [0, 1].map((i) => { const u = ease(k('people') - 0.2 + i * 0.35, k('in') + 0.1 + i * 0.25, t); return <g key={i} transform={`translate(${800 + 560 * u} 900)`} opacity={1 - 0.95 * ease(0.85, 1, u)}><Person x={0} y={0} s={1.8} c={ICE} /><g transform="translate(70 10)"><Bag s={0.3} /></g></g>; })}</>},
  {h: 'A test in Dallas', d: (t, k) => <Pop t={t} at={0} x={960} y={750}><Cine v="DALLAS" s={1.35} /></Pop>},
  {h: '80 with popcorn,|5 without', d: (t, k) => <>{Array.from({length: 85}).map((_, i) => <g key={i} transform={`translate(${170 + (i % 17) * 98} ${470 + Math.floor(i / 17) * 108})`} opacity={i < 80 ? 0.22 + 0.78 * cl((t - k('machines')) * 60 - i) : ease(k('five') - 0.3, k('five'), t)}><Dot f={i >= 80} c={i < 80 ? '#5f7db8' : '#5b6374'} /></g>)}<T x={1500} y={330} s={60} c={ICE} o={ease(k('eighty') - 0.2, k('eighty'), t)}>80 with popcorn</T><T x={1500} y={405} s={60} c={GOLD} o={ease(k('five') - 0.2, k('five'), t)}>5 best: none</T></>},
  {h: 'Two years later', d: (t, k) => <>{Array.from({length: 85}).map((_, i) => <g key={i} transform={`translate(${170 + (i % 17) * 98} ${470 + Math.floor(i / 17) * 108})`} opacity={i < 80 ? 1 : 0.35}><Dot f={i >= 80} c={i < 80 ? t > k('more') - 0.4 + (i % 17) * 0.03 ? GREEN : '#5f7db8' : '#5b6374'} /></g>)}<T x={1500} y={370} s={68} c={GREEN} o={ease(k('more') - 0.2, k('more'), t)}>made more money</T></>},
  {h: 'The fancy five', d: (t, k) => <>{Array.from({length: 85}).map((_, i) => <g key={i} transform={`translate(${170 + (i % 17) * 98} ${470 + Math.floor(i / 17) * 108})`} opacity={i < 80 ? 0.3 : 1}><Dot f={i >= 80} c={i < 80 ? GREEN : RED} /></g>)}<T x={1500} y={370} s={68} c={RED} o={ease(k('losing') - 0.2, k('losing'), t)}>losing money</T></>},
  {h: 'Why not cheap|popcorn?'},
  {h: 'A study in Spain', d: (t, k) => <><Pop t={t} at={k('two') - 0.1} x={440} y={740}><Person x={-110} y={0} s={2.9} c={GOLD} /><Person x={130} y={0} s={2.9} c={ICE} /><T x={10} y={210} s={56}>2 researchers</T></Pop><Pop t={t} at={k('theaters') - 0.5} x={1340} y={750}><Cine v={t > k('spain') - 0.2 ? 'SPAIN' : 'CINEMA'} s={1.15} /></Pop></>},
  {h: 'The surprise'},
  {h: 'High popcorn,|lower ticket', d: (t, k) => { const u = ease(k('high') - 0.1, k('lower') + 0.3, t); return <><path d="M960 760 L880 950 H1040 Z" fill={GOLD} /><g transform={`translate(960 750) rotate(${12 * u})`}><rect x={-560} y={-14} width={1120} height={28} rx={14} fill={ICE} /></g><g transform={`translate(${460 + 8 * u} ${640 - 116 * u})`}><Bag s={0.75} /></g><g transform={`translate(${1460 - 8 * u} ${655 + 100 * u})`}><Tkt s={0.62} /></g><T x={460} y={940} s={58} c={RED} o={u}>popcorn price up</T><T x={1470} y={960} s={58} c={GREEN} o={u}>ticket price down</T></>; }},
  {h: 'Skip the snack,|see the movie'},
  {h: 'Love it all?|Pay more'},
  {h: 'A second ticket', d: (t, k) => <><Pop t={t} at={0} x={600} y={720}><Bag s={1.3} /></Pop><Pop t={t} at={k('second') - 0.3} x={1320} y={700}><Tkt v="No. 2" sub="POPCORN" s={1.05} c={RED} />{t > k('no') - 0.2 && <g transform="translate(0 260)"><T x={0} y={0} s={70} c={GOLD}>you can say no</T></g>}</Pop></>},
  {h: 'The new trick', d: (t, k) => <Pop t={t} at={t > k('bucket') - 0.2 ? k('bucket') - 0.2 : 0} x={960} y={730}>{t > k('bucket') - 0.2 ? <Bucket s={1.35} /> : <T x={0} y={80} s={300} c={GOLD}>?</T>}</Pop>},
  {h: 'Movie buckets', d: (t, k) => <><Pop t={t} at={0} x={620} y={730}><Bucket s={1.25} /></Pop><Pop t={t} at={k('seventy') - 0.3} x={1360} y={730}><T x={0} y={-50} s={62} c={ICE}>up to</T><T x={0} y={150} s={200} c={GOLD}>$70</T></Pop></>},
  {h: 'Bucket sales', d: (t, k) => <>{Array.from({length: 10}).map((_, i) => <Pop key={i} t={t} at={0.1 + i * 0.12} x={300 + (i % 5) * 190} y={560 + Math.floor(i / 5) * 270}><Bucket s={0.45} /></Pop>)}<Pop t={t} at={k('hundred') - 0.3} x={1510} y={690}><T x={0} y={0} s={116} c={GOLD}>$100 million</T><T x={0} y={84} s={52} c={ICE}>AMC forecast, 2026</T></Pop></>},
  {h: 'Pay less', d: (t, k) => <Plate t={t} at={k('five') - 0.2} x={1450} w={560} v="5 ways" c={GREEN} s={150} />},
  {h: '1. Go on a|discount day', d: (t, k) => <><Pop t={t} at={0} x={620} y={720}><Cal a={t > k('tuesday') - 0.3 ? 'TUESDAY' : 'WEEK'} b={t > k('tuesday') - 0.3 ? '✓' : '?'} s={1.1} f={210} /></Pop><Pop t={t} at={k('discount') - 0.3} x={1330} y={720}><Tkt v="LESS" sub="check your theater" s={1.05} c={GREEN} /></Pop></>},
  {h: '2. Eat before|you go'},
  {h: '3. Share one large', d: (t, k) => <Plate t={t} at={k('refill') - 0.3} x={1450} w={700} v="Free refill?" l="just ask" c={GREEN} s={96} />},
  {h: '4. Do the math|on a pass', d: (t, k) => <><Pop t={t} at={k('pass') - 0.3} x={560} y={720}><Card w={660} h={400} c={RED} /><T x={0} y={-90} s={76}>POPCORN PASS</T><T x={0} y={60} s={150} c={GOLD} o={ease(k('thirty') - 0.2, k('thirty'), t)}>$30</T><T x={0} y={140} s={48} o={ease(k('thirty') - 0.2, k('thirty'), t)}>AMC, plus tax, for 2027</T></Pop>{t > k('large') - 0.4 && <Pop t={t} at={k('large') - 0.4} x={1400} y={720}><Bag s={1.25} />{t > k('half') - 0.2 && <g transform="translate(230 -170) rotate(8)"><Card w={300} h={150} c={GREEN} /><T x={0} y={28} s={80} c={INK}>½ OFF</T></g>}</Pop>}{t < k('pass') - 0.3 && <Pop t={t} at={0} x={960} y={720}><T x={0} y={70} s={220} c={GOLD}>4</T></Pop>}<T x={1400} y={1035} s={46} c={ICE} o={ease(k('once') - 0.2, k('once'), t)}>one large a day</T></>},
  {h: 'When it pays|for itself', d: (t, k) => <>{Array.from({length: 6}).map((_, i) => <Pop key={i} t={t} at={(t > k('six') - 0.6 || true) ? 0.3 + i * 0.36 : 9} x={300 + i * 262} y={660}><Bag s={0.72} /><T x={0} y={220} s={60} c={GREEN}>save $5</T></Pop>)}<T x={960} y={1010} s={80} c={GOLD} o={ease(k('six') - 0.2, k('six'), t)}>6 visits × $5 = $30</T></>},
  {h: '5. Skip|the bucket', d: (t, k) => <Pop t={t} at={0} x={960} y={730}><Bucket s={1.35} />{t < k('unless') - 0.1 ? t > k('skip') - 0.1 && <g transform="translate(270 -190)"><Cross x={0} y={0} s={1.5} /></g> : <path transform="translate(270 -190) scale(1.3)" d="M0 60 C-110 -20 -60 -90 0 -34 C60 -90 110 -20 0 60 Z" fill={RED} />}</Pop>},
  {h: 'Two prices,|two jobs', d: (t, k) => <><Pop t={t} at={0} x={470} y={600}><Tkt s={0.85} /></Pop><Arrow t={t} at={k('pays') - 0.1} x1={800} y1={600} x2={1060} y2={600} c={GOLD} /><Pop t={t} at={k('movie') - 0.3} x={1400} y={580}><Film s={0.8} /></Pop><Pop t={t} at={k('popcorn') - 0.3} x={470} y={880}><Bag s={0.62} /></Pop><Arrow t={t} at={k('pays', 1) - 0.1} x1={800} y1={890} x2={1060} y2={890} c={GOLD} /><Pop t={t} at={k('room') - 0.4} x={1400} y={890}><Cine s={0.62} /></Pop></>},
  {h: 'Education,|not advice', d: (t, k) => <Pop t={t} at={0.1} x={1060} y={690}><rect x={-600} y={-190} width={1200} height={380} rx={24} fill={PAPER} /><T x={0} y={-30} s={74} c={INK}>Education</T><T x={0} y={80} s={60} c={RED}>not financial advice</T></Pop>},
  {h: 'Your last|popcorn?', d: (t, k) => <><Pop t={t} at={0} x={400} y={730}><Bag s={1.2} /></Pop><g transform="translate(1220 690)"><rect x={-500} y={-220} width={1000} height={440} rx={30} fill={PAPER} /><Person x={-400} y={-110} s={1.2} /><T x={-60} y={-95} s={46} c={INK}>Add a comment…</T><rect x={-430} y={0} width={860} height={150} rx={22} fill="#dfe7f5" /><text x={-390} y={96} fontFamily={HG} fontWeight={800} fontSize={60} fill={INK}>{'My popcorn cost $…'.slice(0, Math.floor(t * 8))}</text></g></>},
];
const CLIP_LINES = new Set(SHOTS.map((s) => s[3]));

const Clip: React.FC<{file: string; d: number; k: number}> = ({file, d, k}) => {
  const u = Math.min(1, useCurrentFrame() / FPS / d);
  const tf = k % 3 === 0 ? `scale(${1.02 + 0.09 * u})` : k % 3 === 1 ? `scale(${1.11 - 0.09 * u})` : `scale(1.09) translateX(${34 - 68 * u}px)`;
  return <AbsoluteFill style={{transform: tf}}>{file.endsWith('.jpg') ? <Img src={staticFile('mmpop/v/' + file)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <OffthreadVideo muted src={staticFile('mmpop/v/' + file)} />}</AbsoluteFill>;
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
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', opacity: ease(3.4, 4, t)}}><Sm size={40}>Share this with your movie friend</Sm></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 920, textAlign: 'center'}}><Sm size={25}>Sources: AMC 2025 results (rounded) · Smithsonian Magazine · Hartmann and Gil 2009 · Entrepreneur 2026. Not affiliated. Footage: Pexels. AI voice.</Sm></div>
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
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 8, width: `${Math.min(1, t / POPCORNEP_TOTAL_S) * 100}%`, background: 'linear-gradient(90deg,#FF3B30,#F2C14E)'}} />
    </AbsoluteFill>
  );
};
export const PopcornEp: React.FC = () => (
  <AbsoluteFill style={{background: NAVY}}>
    <Fonts />
    {SHOTS.map(([at, d, f], k) => <Sequence key={f} from={F(at)} durationInFrames={F(at + d) - F(at)}><Clip file={f} d={d} k={k} /><AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(6,11,22,.74) 0%, rgba(6,11,22,.3) 50%, rgba(6,11,22,.08) 100%)'}} /></Sequence>)}
    {L.slice(0, 63).map((_, i) => <Sequence key={i} from={F(ST[i])} durationInFrames={F(ST[i + 1]) - F(ST[i])}><Line i={i} /></Sequence>)}
    <Sequence from={F(ST[63])} durationInFrames={POPCORNEP_TOTAL - F(ST[63])}><End /></Sequence>
    <AbsoluteFill style={{opacity: 0.5}}><Dust n={24} /></AbsoluteFill>
    <Top />
    <Finish />
    <Brand />
    <Audio src={staticFile('mmpop/mix.mp3')} />
  </AbsoluteFill>
);
