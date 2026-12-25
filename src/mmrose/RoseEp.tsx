import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts, FPS, Finish, Brand, ease, pop, Dust, Logo, GOLD, RED, GREEN, ICE, WHITE, HG, IS} from '../mmret/theme';
import {In, Big, Sm} from '../mmret/gfx';
import {Slide, SubButton, ShareButton, QrAd} from '../mmret/scenesE';
import {T, Pop, Box, Shop, Bar, Person, Slot, Phone, Tick, Cross, Arrow, Coin, NAVY, DIM, PAPER, INK} from './kit';
import timing from './timing.json';

export const ROSEEP_TOTAL_S = 257;
export const ROSEEP_TOTAL = ROSEEP_TOTAL_S * FPS;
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
const Cent: React.FC<{r?: number}> = ({r = 90}) => <g><circle r={r} fill="#c87f3f" stroke="#8a5222" strokeWidth={r * 0.08} /><T x={0} y={r * 0.3} s={r * 0.86} c="#fff1dc">1¢</T></g>;
const Firm: React.FC<{v?: string; s?: number; c?: string}> = ({v = 'COMPANY', s = 1, c = BLUE}) => <g transform={`scale(${s})`}><rect x={-170} y={-210} width={340} height={420} rx={12} fill={c} />{Array.from({length: 12}).map((_, i) => <rect key={i} x={-130 + (i % 4) * 70} y={-90 + Math.floor(i / 4) * 80} width={46} height={50} rx={5} fill="#cfe0ff" />)}<rect x={-190} y={-210} width={380} height={90} rx={12} fill="#0A111C" /><T x={0} y={-148} s={56}>{v}</T></g>;
const Shp: React.FC<{v: string; c: string; s?: number; f?: number}> = ({v, c, s = 1, f = 40}) => <g transform={`scale(${s})`}><rect x={-240} y={-110} width={480} height={310} fill="#dfe7f5" /><rect x={-260} y={-190} width={520} height={110} rx={10} fill={c} /><T x={0} y={-120} s={f}>{v}</T><rect x={-210} y={-50} width={150} height={130} fill="#9fc6f2" /><rect x={60} y={-50} width={150} height={130} fill="#9fc6f2" /><rect x={-48} y={-50} width={96} height={250} fill="#5b6374" /><path d="M0 -50 V200" stroke="#dfe7f5" strokeWidth={5} /></g>;
const Phn: React.FC<{children?: React.ReactNode}> = ({children}) => <g><rect x={-190} y={-290} width={380} height={580} rx={44} fill="#0A111C" stroke="#8fa3cc" strokeWidth={12} /><rect x={-164} y={-240} width={328} height={420} rx={10} fill="#22304f" />{children}<circle cy={232} r={32} fill={WHITE} /></g>;
const Rose: React.FC<{s?: number; c?: string; g?: number}> = ({s = 1, c = RED, g = 1}) => <g transform={`scale(${s})`}><path d={`M0 ${-60 + 0} V${-60 + 300 * g}`} stroke="#2f8f5b" strokeWidth={14} strokeLinecap="round" />{g > 0.5 && <path d="M0 110 Q70 60 110 90 Q70 140 0 130 Z M0 60 Q-70 10 -110 40 Q-70 90 0 80 Z" fill="#37a56a" />}<circle cy={-120} r={78} fill={c} /><path d="M-78 -120 Q-60 -30 0 -40 Q60 -30 78 -120 Q40 -80 0 -100 Q-40 -80 -78 -120 Z" fill="rgba(0,0,0,.18)" /><path d="M-34 -136 Q0 -190 34 -136 Q20 -92 -12 -108 Q-26 -130 4 -138" fill="none" stroke="rgba(0,0,0,.35)" strokeWidth={8} strokeLinecap="round" /></g>;
const Bunch: React.FC<{s?: number; n?: number; c?: string[]}> = ({s = 1, n = 7, c = [RED]}) => <g transform={`scale(${s})`}>{([[0, 0], [-90, 20], [90, 20], [-46, -70], [46, -70], [-140, -40], [140, -40]] as [number, number][]).slice(0, n).map(([x, y], i) => <g key={i} transform={`translate(${x} ${y - 60})`}><circle r={52} fill={c[i % c.length]} /><path d="M-22 -8 Q0 -44 22 -8 Q12 18 -8 10" fill="none" stroke="rgba(0,0,0,.35)" strokeWidth={6} strokeLinecap="round" /></g>)}<path d="M-190 -10 L-50 260 H50 L190 -10 Q0 60 -190 -10 Z" fill={PAPER} /><path d="M-62 150 H62 V182 H-62 Z" fill={GOLD} /></g>;
const Bush: React.FC<{g: number; cut?: boolean}> = ({g, cut}) => <g><path d="M-60 120 H60 L46 200 H-46 Z" fill="#8a5222" />{[-34, 0, 34].map((x, i) => <g key={x}><path d={`M${x * 0.5} 120 L${x * 1.3} ${120 - 60 - 170 * g}`} stroke="#2f8f5b" strokeWidth={12} strokeLinecap="round" />{g > 0.75 && !cut && <circle cx={x * 1.3} cy={-110 - 0 * i} r={28} fill={RED} />}</g>)}</g>;
const Plane: React.FC<{s?: number; c?: string}> = ({s = 1, c = WHITE}) => <g transform={`scale(${s})`}><path d="M-150 14 Q-150 -20 -110 -20 H90 Q150 -14 164 8 Q150 30 90 32 H-110 Q-140 32 -150 14 Z" fill={c} /><path d="M-30 6 L-90 100 H-56 L40 8 Z" fill="#9fb3d9" /><path d="M-140 -14 L-170 -84 H-136 L-90 -18 Z" fill={RED} /></g>;
const Moth: React.FC = () => <g><path d="M0 -10 L-80 -60 L-90 20 L-10 20 Z M0 -10 L80 -60 L90 20 L10 20 Z" fill="#b99a6b" /><path d="M-8 20 L-56 70 L-6 44 Z M8 20 L56 70 L6 44 Z" fill="#8d7147" /><ellipse cy={14} rx={12} ry={42} fill="#4b3a22" /><path d="M-5 -26 L-24 -60 M5 -26 L24 -60" stroke="#4b3a22" strokeWidth={5} /></g>;
const Farm: React.FC<{c?: string}> = ({c = GREEN}) => <g><path d="M-34 30 V-8 Q0 -40 34 -8 V30 Z" fill={c} /></g>;
const Crate: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M-260 -60 H260 V180 H-260 Z" fill="#c69a63" /><path d="M-260 -60 L-340 -150 H-60 L0 -60 Z M260 -60 L340 -150 H60 L0 -60 Z" fill="#a87e4b" /><T x={0} y={90} s={70} c={INK}>FLOWERS</T></g>;
type Sc = {h: string; d?: (t: number, k: (w: string, n?: number) => number) => React.ReactNode};
const L: Sc[] = [
  {h: 'One red rose', d: (t, k) => <Plate t={t} at={k('forty') - 0.3} x={520} w={900} v="About 40¢" l="import price before Valentine's, 2023" c={GOLD} s={110} />},
  {h: 'One dozen', d: (t, k) => <>{Array.from({length: 12}).map((_, i) => <Pop key={i} t={t} at={i * 0.05} x={250 + (i % 6) * 150} y={570 + Math.floor(i / 6) * 280}><Rose s={0.55} /></Pop>)}<Pop t={t} at={k('five') - 0.3} x={1500} y={730}><T x={0} y={0} s={190} c={GOLD}>$5</T><T x={0} y={90} s={58} c={ICE}>for all twelve</T></Pop></>},
  {h: 'At a flower shop', d: (t, k) => <Plate t={t} at={k('ninety') - 0.3} x={520} w={900} v="About $90" l="US average dozen, FinanceBuzz 2025" c={GOLD} s={110} />},
  {h: 'Where does|$85 go?', d: (t, k) => <><Pop t={t} at={0} x={960} y={600}><rect x={-700} y={-90} width={1400} height={180} rx={20} fill="#2f7d57" /><rect x={-700} y={-90} width={78} height={180} rx={20} fill={RED} /><T x={40} y={34} s={96}>$85 to ?</T></Pop><T x={300} y={790} s={62} c={RED}>$5 roses</T><Pop t={t} at={k('who') - 0.1} x={1080} y={880}><T x={0} y={40} s={190} c={GOLD}>?</T></Pop></>},
  {h: 'Not who|you think', d: (t, k) => <><Pop t={t} at={0} x={560} y={690}><Person x={0} y={0} s={3.4} c={GOLD} /><T x={0} y={260} s={70}>the farmer</T></Pop>{t > k('farmer') && <g transform="translate(560 660)"><Cross x={0} y={0} s={1.6} /></g>}<Pop t={t} at={k('flower') - 0.4} x={1360} y={690}><Shp v="FLOWERS" c={TEAL} f={76} s={0.9} /><T x={0} y={260} s={70}>the shop</T></Pop>{t > k('shop') && <g transform="translate(1360 660)"><Cross x={0} y={0} s={1.6} /></g>}</>},
  {h: 'Follow one rose'},
  {h: 'Later: 5 ways|to pay less'},
  {h: 'First, the price', d: (t, k) => <Pop t={t} at={0} x={960} y={710}><g transform="scale(2.2)"><Tagg v="$$$" /></g></Pop>},
  {h: 'August', d: (t, k) => <><Pop t={t} at={0} x={560} y={690}><Bunch s={1.2} /></Pop><Pop t={t} at={k('eight') - 0.3} x={1330} y={700}><T x={0} y={0} s={220} c={GREEN}>$8</T><T x={0} y={90} s={54} c={ICE}>supermarket dozen, 2023</T></Pop></>},
  {h: 'February', d: (t, k) => <><Pop t={t} at={0} x={560} y={690}><Bunch s={1.2} /></Pop><Pop t={t} at={k('twenty') - 0.4} x={1330} y={700}><T x={0} y={0} s={220} c={RED}>$23</T><T x={0} y={90} s={54} c={ICE}>almost, the same dozen</T></Pop></>},
  {h: 'Same flower', d: (t, k) => <Plate t={t} at={k('three') - 0.3} x={500} w={840} v="Almost 3 times" l="the August price" c={RED} s={92} />},
  {h: 'You cannot|store it', d: (t, k) => <><Pop t={t} at={0} x={960} y={780}><Crate s={1.2} /></Pop><Pop t={t} at={0.2} x={960} y={520}><Rose s={0.8} c={t > k('keep') ? '#7a4a3a' : RED} /></Pop>{t > k('keep') && <g transform="translate(1360 620)"><Cross x={0} y={0} s={1.6} /></g>}</>},
  {h: 'Mid November', d: (t, k) => <Pop t={t} at={0} x={960} y={710}><Cal a="NOVEMBER" b="15" s={1.35} f={230} /></Pop>},
  {h: 'Colombia|and Ecuador'},
  {h: 'About 80 days', d: (t, k) => { const u = ease(0.2, k('eighty') + 0.5, t); return <>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${420 + i * 270} 720) scale(1.35)`}><Bush g={0.15 + 0.85 * u} /></g>)}<T x={1480} y={740} s={220} c={GOLD}>{String(Math.round(80 * u))}</T><T x={1480} y={830} s={66} c={ICE}>days</T></>; }},
  {h: 'Nothing to sell', d: (t, k) => <>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${400 + i * 250} 720) scale(1.3)`}><Bush g={0.35} cut /></g>)}<Pop t={t} at={k('christmas') - 0.4} x={1440} y={690}><Cal a="DECEMBER" b="25" f={230} /></Pop>{t > k('christmas') && <g transform="translate(1440 690)"><Cross x={0} y={0} s={1.7} /></g>}</>},
  {h: 'Waiting for|one week'},
  {h: 'One season', d: (t, k) => <><g transform="translate(960 640)">{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-700 + i * 284} y={-110} width={264} height={220} rx={18} fill={i === 0 && t > k('fifth') - 0.5 ? RED : '#31406b'} />)}{t > k('fifth') - 0.5 && <T x={-568} y={36} s={96}>1/5</T>}</g><T x={960} y={860} s={64} c={ICE}>a year of flower money in Colombia</T></>},
  {h: 'Timing is|everything', d: (t, k) => <>{([['too early', 330, 'early', 1], ['Feb 14', 960, 'late', 0], ['too late', 1590, 'late', 1]] as [string, number, string, number][]).map(([l, x, w, bad], i) => <Pop key={l} t={t} at={i === 1 ? 0 : k(w) - 0.3} x={x} y={620}><Rose s={1.05} c={bad ? '#7a4a3a' : RED} /><T x={0} y={360} s={70} c={bad ? RED : GREEN}>{l}</T></Pop>)}</>},
  {h: 'The race begins', d: (t, k) => <><path d="M260 860 H1660" stroke={DIM} strokeWidth={10} strokeDasharray="40 26" /><g transform={`translate(${320 + 1100 * ease(0, 1.4, t)} 700)`}><Rose s={0.8} /></g><Pop t={t} at={0} x={1660} y={700}><path d="M0 150 V-170" stroke={WHITE} strokeWidth={12} />{Array.from({length: 12}).map((_, i) => <rect key={i} x={6 + (i % 4) * 40} y={-170 + Math.floor(i / 4) * 40} width={40} height={40} fill={(i + Math.floor(i / 4)) % 2 ? WHITE : INK} />)}</Pop></>},
  {h: 'Keep it cold', d: (t, k) => <><Pop t={t} at={0} x={600} y={690}><Rose s={1.25} /></Pop><Pop t={t} at={k('cold') - 0.4} x={1320} y={690}><rect x={-46} y={-260} width={92} height={380} rx={46} fill={PAPER} /><circle cy={150} r={80} fill={BLUE} /><rect x={-22} y={20} width={44} height={120} fill={BLUE} /><T x={230} y={60} s={110} c={ICE}>COLD</T></Pop></>},
  {h: 'One airline,|February 2026', d: (t, k) => <Plate t={t} at={k('three') - 0.3} x={500} w={840} v="320 planes" l="full of flowers, Avianca Cargo" c={GOLD} s={110} />},
  {h: 'Twice as many', d: (t, k) => <>{[0, 1, 2, 3].map((i) => <Pop key={i} t={t} at={i * 0.06} x={330 + i * 330} y={560}><Plane s={0.9} c="#c6d2ea" /></Pop>)}<T x={1660} y={580} s={56} c={ICE}>normal</T>{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <Pop key={i} t={t} at={k('twice') - 0.4 + i * 0.05} x={300 + (i % 5) * 270} y={760 + Math.floor(i / 5) * 150}><Plane s={0.75} /></Pop>)}<T x={1680} y={800} s={56} c={GOLD} o={ease(k('twice') - 0.4, k('twice'), t)}>rose season</T></>},
  {h: 'Miami'},
  {h: 'The flower door|to America', d: (t, k) => <><T x={960} y={700} s={220} c={GOLD}>{Math.round(990 * ease(0.1, k('ninety') + 0.2, t)) + ' million'}</T><T x={960} y={820} s={66} c={ICE}>flower stems, Miami airport, early 2026</T></>},
  {h: 'The inspectors', d: (t, k) => <><Pop t={t} at={0} x={760} y={770}><Crate s={1.2} /></Pop><Pop t={t} at={k('look') - 0.3} x={1260} y={560}><circle r={150} fill="rgba(207,224,255,.25)" stroke={GOLD} strokeWidth={22} /><path d="M110 110 L240 240" stroke={GOLD} strokeWidth={34} strokeLinecap="round" /><g transform="scale(0.9)"><Moth /></g></Pop></>},
  {h: '40 to 50 a day', d: (t, k) => <>{Array.from({length: 45}).map((_, i) => <Pop key={i} t={t} at={0.1 + i * 0.035} x={230 + (i % 15) * 104} y={560 + Math.floor(i / 15) * 150}><g transform="scale(0.5)"><Moth /></g></Pop>)}<T x={960} y={1010} s={62} c={ICE} o={ease(k('moths') - 0.3, k('moths'), t)}>mostly moths</T></>},
  {h: 'Across the country'},
  {h: 'America grew|its own'},
  {h: '1970', d: (t, k) => <>{Array.from({length: 80}).map((_, i) => <g key={i} transform={`translate(${250 + (i % 20) * 75} ${520 + Math.floor(i / 20) * 95})`}><Farm /></g>)}<T x={960} y={970} s={96} c={GREEN} o={ease(k('eight') - 0.4, k('eight'), t)}>almost 800 rose farms</T></>},
  {h: 'Today', d: (t, k) => <>{Array.from({length: 80}).map((_, i) => <g key={i} transform={`translate(${250 + (i % 20) * 75} ${520 + Math.floor(i / 20) * 95})`}><Farm c={i < 11 || t < 0.2 + (i % 13) * 0.05 ? GREEN : '#2a3450'} /></g>)}<T x={960} y={970} s={96} c={RED} o={ease(k('one') - 0.3, k('one'), t)}>about 110</T></>},
  {h: 'The 1990s deal', d: (t, k) => <><Pop t={t} at={0} x={430} y={690}><Bunch s={1.05} c={[RED, '#ff8ab5', GOLD]} /></Pop><Arrow t={t} at={0.4} x1={680} y1={690} x2={1080} y2={690} c={GOLD} /><Pop t={t} at={k('without') - 0.4} x={1400} y={690}><Card w={620} h={260} c={BLUE} /><T x={0} y={-10} s={84}>IMPORT TAX</T><T x={0} y={90} s={84} c={GOLD}>$0</T></Pop></>},
  {h: 'Another crop', d: (t, k) => <><Pop t={t} at={0} x={520} y={730}><Person x={0} y={0} s={3.6} c={GOLD} /><T x={0} y={240} s={66}>farmers</T></Pop><Pop t={t} at={k('crop') - 0.4} x={960} y={690}><Rose s={1.1} /><T x={0} y={330} s={66} c={GREEN}>flowers</T></Pop><Pop t={t} at={k('cocaine') - 0.5} x={1440} y={690}><path d="M0 170 Q-150 40 0 -190 Q150 40 0 170 Z M0 210 V-150" fill="#4d6b4f" stroke="#33493a" strokeWidth={10} /><T x={0} y={330} s={66} c={RED}>coca</T><Cross x={0} y={0} s={1.6} /></Pop></>},
  {h: 'Cheap, but|farms closed', d: (t, k) => <><Pop t={t} at={0} x={560} y={700}><Bunch s={1.15} /><g transform="translate(230 -170)"><Tagg v="CHEAP" c={GREEN} /></g></Pop><Pop t={t} at={k('american') - 0.3} x={1370} y={700}><g transform="scale(5)"><Farm c="#5b6374" /></g><g transform="rotate(-8)"><Card w={480} h={150} c={RED} /><T x={0} y={36} s={100}>CLOSED</T></g></Pop></>},
  {h: 'Cheap rose,|costly bouquet', d: (t, k) => <><Pop t={t} at={0} x={480} y={630}><Rose s={1.1} /><T x={0} y={360} s={90} c={GREEN}>40¢</T></Pop><Pop t={t} at={k('bouquet') - 0.5} x={1380} y={630}><Bunch s={1.05} /><T x={0} y={360} s={90} c={RED}>$90</T></Pop></>},
  {h: 'Inside the shop'},
  {h: 'A real shop|in Nevada', d: (t, k) => <><Pop t={t} at={0} x={620} y={690}><Shp v="FLOWERS" c={TEAL} f={76} s={1.25} /></Pop><Pop t={t} at={k('numbers') - 0.4} x={1340} y={700}><rect x={-240} y={-260} width={480} height={520} rx={16} fill={PAPER} />{[0, 1, 2].map((i) => <g key={i}><rect x={-190} y={-180 + i * 120} width={220} height={24} rx={12} fill="#5b6374" /><rect x={90} y={-180 + i * 120} width={90} height={24} rx={12} fill={RED} /></g>)}<T x={0} y={220} s={52} c={INK}>Reno, 2013</T></Pop></>},
  {h: 'Materials', d: (t, k) => <Plate t={t} at={k('ten') - 0.1} x={440} w={700} v="$10" l="materials, like the flowers" c={GOLD} s={170} />},
  {h: 'The hidden costs', d: (t, k) => <>{([['materials', '$10', RED], ['rent, workers, power', '$26', BLUE], ['the driver', '$13', '#7b4fd1']] as [string, string, string][]).slice(0, 2).map(([l, v, c], i) => <g key={l} transform={`translate(560 ${480 + i * 170})`}><Card w={860} h={146} c={c} /><T x={-130} y={24} s={60}>{l}</T><T x={310} y={28} s={82}>{v}</T></g>)}<Pop t={t} at={k('six') - 0.3} x={1420} y={650}><T x={0} y={40} s={220} c={BLUE}>$26</T></Pop></>},
  {h: 'The driver', d: (t, k) => <Plate t={t} at={k('thirteen')} x={440} w={700} v="$13" l="for the delivery" c={GOLD} s={170} />},
  {h: 'Before 1¢|of profit', d: (t, k) => <>{([['materials', '$10', RED], ['rent, workers, power', '$26', BLUE], ['the driver', '$13', '#7b4fd1']] as [string, string, string][]).slice(0, 3).map(([l, v, c], i) => <g key={l} transform={`translate(560 ${480 + i * 170})`}><Card w={860} h={146} c={c} /><T x={-130} y={24} s={60}>{l}</T><T x={310} y={28} s={82}>{v}</T></g>)}<Pop t={t} at={k('forty') - 0.3} x={1420} y={650}><T x={0} y={40} s={240} c={GOLD}>$49</T><T x={0} y={130} s={56} c={ICE}>just to break even</T></Pop></>},
  {h: 'The surprise', d: (t, k) => <Pop t={t} at={0} x={960} y={690}><Phn><T x={0} y={40} s={220} c={RED}>!</T></Phn></Pop>},
  {h: 'Flowers near me', d: (t, k) => <Pop t={t} at={0} x={960} y={690}><g transform="scale(1.1)"><Phn><rect x={-146} y={-216} width={292} height={64} rx={32} fill={PAPER} /><T x={0} y={-172} s={34} c={INK}>{'flowers near me'.slice(0, Math.max(1, Math.floor(t * 9)))}</T>{[0, 1, 2].map((i) => <g key={i} opacity={ease(k('near') + i * 0.1, k('near') + 0.3 + i * 0.1, t)}><rect x={-146} y={-124 + i * 96} width={292} height={80} rx={12} fill={i === 0 && t > k('click') ? GOLD : '#5f7db8'} /><T x={0} y={-74 + i * 96} s={34} c={i === 0 && t > k('click') ? INK : WHITE}>{i === 0 ? '1st result' : 'flower shop'}</T></g>)}</Phn></g></Pop>},
  {h: 'Shop, or|only a website?', d: (t, k) => <><Pop t={t} at={0} x={960} y={690}>{t < k('only') - 0.2 ? <Shp v="LOCAL FLOWERS" c={TEAL} f={54} s={1.35} /> : <g><rect x={-420} y={-270} width={840} height={540} rx={24} fill={PAPER} /><rect x={-420} y={-270} width={840} height={80} rx={24} fill="#5b6374" /><circle cx={-370} cy={-230} r={14} fill={RED} /><circle cx={-325} cy={-230} r={14} fill={GOLD} /><T x={0} y={20} s={90} c={INK}>JUST A</T><T x={0} y={130} s={110} c={RED}>WEBSITE</T></g>}</Pop></>},
  {h: 'The middleman', d: (t, k) => <><Pop t={t} at={0} x={320} y={720}><Person x={0} y={0} s={3.4} c={GOLD} /><T x={0} y={220} s={64}>you</T></Pop><Arrow t={t} at={0.2} x1={480} y1={690} x2={700} y2={690} c={GOLD} /><Pop t={t} at={0.1} x={960} y={690}><Card w={420} h={260} c={RED} /><T x={0} y={24} s={78}>WEBSITE</T></Pop><Arrow t={t} at={k('sends') - 0.2} x1={1200} y1={690} x2={1380} y2={690} c={GOLD} /><Pop t={t} at={k('real') - 0.4} x={1620} y={690}><Shp v="REAL SHOP" c={TEAL} f={66} s={0.8} /></Pop><Pop t={t} at={k('keeps') - 0.2} x={960} y={920}><T x={0} y={0} s={66} c={RED}>keeps a part</T></Pop></>},
  {h: 'You pay $100', d: (t, k) => <><Pop t={t} at={0} x={500} y={730}><Person x={0} y={0} s={3.8} c={GOLD} /></Pop><Pop t={t} at={k('hundred') - 0.4} x={1230} y={690}><rect x={-420} y={-190} width={840} height={380} rx={26} fill="#2f7d57" /><rect x={-390} y={-160} width={780} height={320} rx={18} fill="none" stroke="#bfe8d2" strokeWidth={8} /><T x={0} y={70} s={210}>$100</T></Pop></>},
  {h: 'Who takes what', d: (t, k) => <><g transform="translate(960 640)"><rect x={-730} y={-110} width={1460} height={220} rx={18} fill="#2f7d57" />{t > k('twenty') - 0.3 && <><rect x={-730} y={-110} width={292} height={220} rx={18} fill={RED} /><T x={-584} y={36} s={96}>$20</T></>}{t > k('seven') - 0.2 && <><rect x={-430} y={-110} width={102} height={220} fill={GOLD} /><T x={-379} y={28} s={70} c={INK}>$7</T></>}</g><T x={376} y={850} s={58} c={RED} o={ease(k('twenty') - 0.3, k('twenty'), t)}>website</T><T x={700} y={930} s={58} c={GOLD} o={ease(k('network') - 0.3, k('network'), t)}>flower network</T></>},
  {h: 'The real shop', d: (t, k) => <Plate t={t} at={k('seventy') - 0.3} x={440} w={700} v="$73" l="to do all the work" c={GREEN} s={190} />},
  {h: 'And a fee|on top', d: (t, k) => <><Pop t={t} at={0} x={620} y={690}><rect x={-300} y={-280} width={600} height={560} rx={16} fill={PAPER} /><T x={-90} y={-150} s={60} c={INK}>Flowers</T><T x={190} y={-150} s={60} c={INK}>$100</T>{t > k('another') - 0.2 && <><T x={-80} y={-20} s={60} c={RED}>Service fee</T><T x={110} y={60} s={60} c={RED}>$20 to $30</T></>}</Pop><Pop t={t} at={k('thirty') - 0.2} x={1370} y={700}><T x={0} y={0} s={90} c={ICE}>up to</T><T x={0} y={170} s={210} c={RED}>$130</T></Pop></>},
  {h: 'Pay more,|get less', d: (t, k) => { const u = ease(k('smaller') - 0.4, k('smaller') + 0.1, t); return <><Pop t={t} at={0} x={560} y={700}><T x={0} y={60} s={230} c={RED}>$ ↑</T></Pop><g transform={`translate(1340 690) scale(${1.25 - 0.65 * u})`}><Bunch /></g></>; }},
  {h: '5 ways to|pay less', d: (t, k) => <Pop t={t} at={0} x={960} y={710}><rect x={-420} y={-300} width={840} height={600} rx={24} fill={PAPER} />{[1, 2, 3, 4, 5].map((n, i) => <g key={n} transform={`translate(-320 ${-220 + i * 110})`} opacity={ease(0.2 + i * 0.15, 0.4 + i * 0.15, t)}><circle r={40} fill={GOLD} /><T x={0} y={18} s={50} c={INK}>{n}</T><rect x={80} y={-11} width={[500, 420, 470, 390, 450][i]} height={22} rx={11} fill="#5b6374" /></g>)}</Pop>},
  {h: '1. Call the|real shop', d: (t, k) => <><Pop t={t} at={0} x={620} y={690}><rect x={-380} y={-270} width={760} height={540} rx={24} fill="#dfe7f5" /><path d="M-380 60 L380 -80 M-120 -270 L-40 270 M180 -270 L240 270" stroke={WHITE} strokeWidth={34} /><path d="M40 90 Q-70 -40 -70 -90 A110 110 0 0 1 150 -90 Q150 -40 40 90 Z" fill={RED} /><circle cx={40} cy={-90} r={42} fill={WHITE} /></Pop><Pop t={t} at={k('call') - 0.3} x={1430} y={690}><Phn><circle cy={-20} r={100} fill={GREEN} /><T x={0} y={10} s={70}>CALL</T></Phn></Pop></>},
  {h: '2. Mixed bouquet', d: (t, k) => <Plate t={t} at={k('more') - 0.2} x={460} w={760} v="More flowers" l="often, for the same money" c={GREEN} s={90} />},
  {h: '3. Not red', d: (t, k) => <Plate t={t} at={k('another') - 0.2} x={460} w={760} v="Another color" l="red is what everybody wants" c={GOLD} s={86} />},
  {h: '4. Supermarket,|your own vase', d: (t, k) => <><Pop t={t} at={0} x={600} y={690}><Shp v="SUPERMARKET" c={GREEN} f={60} s={1.25} /></Pop><Pop t={t} at={k('vase') - 0.5} x={1360} y={600}><g transform="translate(0 -40)"><Rose s={0.8} /><g transform="translate(-60 30) rotate(-14)"><Rose s={0.7} /></g><g transform="translate(60 30) rotate(14)"><Rose s={0.7} /></g></g><path d="M-90 110 H90 L120 330 Q0 370 -120 330 Z" fill="#6fb1ff" /></Pop></>},
  {h: '5. Skip|the exact day', d: (t, k) => <Plate t={t} at={k('early') - 0.2} x={460} w={760} v="Early or late" l="a few days can cost less" c={GREEN} s={96} />},
  {h: 'Sunday,|February 14', d: (t, k) => <><Pop t={t} at={0} x={620} y={700}><Cal a="SUNDAY" b="14" s={1.25} f={240} /></Pop><Pop t={t} at={k('check') - 0.2} x={1370} y={700}><T x={0} y={0} s={84} c={GOLD}>open on Sunday?</T><T x={0} y={110} s={64} c={ICE}>ask your shop first</T></Pop></>},
  {h: 'You pay for|one day'},
  {h: 'Education,|not advice', d: (t, k) => <Pop t={t} at={0.1} x={1060} y={690}><rect x={-600} y={-190} width={1200} height={380} rx={24} fill={PAPER} /><T x={0} y={-30} s={74} c={INK}>Education</T><T x={0} y={80} s={60} c={RED}>not financial advice</T></Pop>},
  {h: 'Your most|expensive flowers?'},
];
const CLIP_LINES = new Set(SHOTS.map((s) => s[3]));

const Clip: React.FC<{file: string; d: number; k: number}> = ({file, d, k}) => {
  const u = Math.min(1, useCurrentFrame() / FPS / d);
  const tf = k % 3 === 0 ? `scale(${1.02 + 0.09 * u})` : k % 3 === 1 ? `scale(${1.11 - 0.09 * u})` : `scale(1.09) translateX(${34 - 68 * u}px)`;
  return <AbsoluteFill style={{transform: tf}}>{file.endsWith('.jpg') ? <Img src={staticFile('mmrose/v/' + file)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <OffthreadVideo muted src={staticFile('mmrose/v/' + file)} />}</AbsoluteFill>;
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
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', opacity: ease(3.4, 4, t)}}><Sm size={40}>Share this with someone who always forgets the flowers</Sm></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 920, textAlign: 'center'}}><Sm size={25}>Sources: Boston University 2024 · FinanceBuzz 2025 · WLRN and AP 2026 · CNN Money 2013 · Orlando Sentinel 2021. Not affiliated. Footage: Pexels. AI voice.</Sm></div>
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
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 8, width: `${Math.min(1, t / ROSEEP_TOTAL_S) * 100}%`, background: 'linear-gradient(90deg,#FF3B30,#F2C14E)'}} />
    </AbsoluteFill>
  );
};
export const RoseEp: React.FC = () => (
  <AbsoluteFill style={{background: NAVY}}>
    <Fonts />
    {SHOTS.map(([at, d, f], k) => <Sequence key={f} from={F(at)} durationInFrames={F(at + d) - F(at)}><Clip file={f} d={d} k={k} /><AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(6,11,22,.74) 0%, rgba(6,11,22,.3) 50%, rgba(6,11,22,.08) 100%)'}} /></Sequence>)}
    {L.slice(0, 60).map((_, i) => <Sequence key={i} from={F(ST[i])} durationInFrames={F(ST[i + 1]) - F(ST[i])}><Line i={i} /></Sequence>)}
    <Sequence from={F(ST[60])} durationInFrames={ROSEEP_TOTAL - F(ST[60])}><End /></Sequence>
    <AbsoluteFill style={{opacity: 0.5}}><Dust n={24} /></AbsoluteFill>
    <Top />
    <Finish />
    <Brand />
    <Audio src={staticFile('mmrose/mix.mp3')} />
  </AbsoluteFill>
);
