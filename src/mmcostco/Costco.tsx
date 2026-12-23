import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts, FPS, Finish, Brand, ease, Dust, Logo, GOLD, RED, GREEN, ICE, WHITE, HG, IS} from '../mmret/theme';
import {In, Big, Sm} from '../mmret/gfx';
import {Slide, SubButton, ShareButton, QrAd} from '../mmret/scenesE';
import {T, Pop, Box, Tile, Bar, Person, Slot, Shop, Cal, Coin, Tick, Cross, Arrow, NAVY, DIM, PAPER, INK, cl} from './kit';
import timing from './timing.json';

export const COSTCO_TOTAL_S = 236;
export const COSTCO_TOTAL = COSTCO_TOTAL_S * FPS;
const ST = timing.lines as number[];
const SHOTS = timing.shots as unknown as [number, number, string, number][];
const F = (s: number) => Math.round(s * FPS);

// ---------- episode drawings ----------
const HotDog: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><rect x={-210} y={-20} width={420} height={110} rx={55} fill="#d9993f" /><rect x={-240} y={-50} width={480} height={80} rx={40} fill="#a8432c" /><rect x={-210} y={0} width={420} height={80} rx={40} fill="#efb961" /><path d="M-190 -20 Q-150 -52 -110 -20 T-30 -20 T50 -20 T130 -20 T200 -20" fill="none" stroke="#ffd54a" strokeWidth={14} strokeLinecap="round" /></g>;
const Card: React.FC<{s?: number; label?: string; sub?: string; c?: string}> = ({s = 1, label = 'MEMBER', sub, c = '#2b5bd7'}) => <g transform={`scale(${s})`}><rect x={-240} y={-150} width={480} height={300} rx={30} fill={c} stroke={WHITE} strokeWidth={5} /><circle cx={-150} cy={-40} r={48} fill="#ffffff33" /><Person x={-150} y={-36} s={0.8} c={WHITE} /><T x={50} y={-30} s={52}>{label}</T><rect x={-60} y={0} width={230} height={14} rx={7} fill="#ffffff66" />{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <rect key={i} x={-200 + i * 20} y={60} width={i % 3 ? 8 : 13} height={56} fill={WHITE} />)}{sub && <T x={130} y={110} s={46} c={GOLD}>{sub}</T>}</g>;
const Cart: React.FC<{s?: number; full?: boolean}> = ({s = 1, full}) => <g transform={`scale(${s})`}>{full && <><rect x={-110} y={-190} width={120} height={130} rx={8} fill="#c98f4c" /><rect x={20} y={-160} width={110} height={100} rx={8} fill={RED} /></>}<path d="M-250 -150 L-190 -150 L-130 60 L150 60 L200 -80 L-168 -80" fill="none" stroke={ICE} strokeWidth={16} strokeLinejoin="round" strokeLinecap="round" /><path d="M-150 -10 L175 -10" stroke={ICE} strokeWidth={8} /><circle cx={-90} cy={115} r={28} fill={ICE} /><circle cx={110} cy={115} r={28} fill={ICE} /></g>;
const Truck: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><rect x={-230} y={-130} width={300} height={200} rx={14} fill="#dfe7f5" /><path d="M80 -70 L170 -70 L220 0 L220 70 L80 70 Z" fill={GOLD} /><rect x={110} y={-50} width={56} height={46} fill={INK} /><circle cx={-150} cy={80} r={38} fill={INK} stroke={ICE} strokeWidth={10} /><circle cx={140} cy={80} r={38} fill={INK} stroke={ICE} strokeWidth={10} /></g>;
const Milk: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M-80 -100 L-40 -170 L40 -170 L80 -100 L80 170 L-80 170 Z" fill={WHITE} /><rect x={-80} y={-20} width={160} height={100} fill="#4c8bf0" /><T x={0} y={48} s={50}>MILK</T></g>;
const Tv: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><rect x={-330} y={-200} width={660} height={380} rx={16} fill={INK} stroke={ICE} strokeWidth={10} /><rect x={-305} y={-175} width={610} height={330} fill="#2b5bd7" /><path d="M-305 155 L-120 -40 L20 90 L130 0 L305 155 Z" fill="#1f6b5c" /><circle cx={180} cy={-90} r={42} fill={GOLD} /><rect x={-120} y={190} width={240} height={22} rx={8} fill={ICE} /></g>;
const Ketchup: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><rect x={-34} y={-190} width={68} height={50} rx={8} fill={WHITE} /><path d="M-34 -140 L34 -140 L80 -70 L80 170 Q80 190 60 190 L-60 190 Q-80 190 -80 170 L-80 -70 Z" fill={RED} /><rect x={-80} y={-20} width={160} height={110} fill={PAPER} /><T x={0} y={46} s={32} c={INK}>KETCHUP</T></g>;
const Crate: React.FC<{x: number; y: number; w?: number; h?: number; l?: string}> = ({x, y, w = 200, h = 130, l}) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="#c98f4c" stroke="#8a5d2a" strokeWidth={5} /><rect x={-12} y={-h / 2} width={24} height={h} fill="#e5c08a" />{l && <T x={0} y={12} s={30} c={INK}>{l}</T>}</g>;
const Check: React.FC<{t: number; at: number; y: number; n: string; w: string; x?: number}> = ({t, at, y, n, w, x = 480}) => t < at ? null : <g transform={`translate(${x + 60 * (1 - ease(at, at + 0.4, t))} ${y})`} opacity={ease(at, at + 0.3, t)}><circle r={56} fill={GOLD} /><T x={0} y={22} s={64} c={INK}>{n}</T><text x={100} y={22} fontFamily={HG} fontWeight={800} fontSize={62} fill={WHITE}>{w}</text></g>;
const Tag: React.FC<{t: number; at: number; x: number; y: number; v: string; s?: number; c?: string}> = ({t, at, x, y, v, s = 1, c = GOLD}) => <Pop t={t} at={at} x={x} y={y}><g transform={`scale(${s}) rotate(${Math.sin(t * 1.6) * 3})`}><path d="M-170 -70 L120 -70 L190 0 L120 70 L-170 70 Z" fill={c} /><circle cx={132} cy={0} r={14} fill={NAVY} /><T x={-32} y={28} s={80} c={INK}>{v}</T></g></Pop>;
const num = (n: number) => Math.round(n).toLocaleString('en-US');

type Sc = {h: string; d?: (t: number) => React.ReactNode};
const L: Sc[] = [
  {h: 'A hot dog and a drink:|$1.50', d: (t) => <><Pop t={t} at={0.7} x={1660} y={430}><rect x={-10} y={-230} width={16} height={130} fill={RED} transform="rotate(8)" /><path d="M-105 -110 L105 -110 L78 170 L-78 170 Z" fill={RED} stroke={WHITE} strokeWidth={6} /><rect x={-118} y={-130} width={236} height={30} rx={12} fill={WHITE} /><T x={0} y={45} s={46}>DRINK</T></Pop><Tag t={t} at={1.5} x={1540} y={870} v="$1.50" s={1.3} /></>},
  {h: 'Not changed|since 1985', d: (t) => <><T x={700} y={720} s={230} c={ICE}>{Math.min(2026, Math.round(1985 + 41 * ease(0.4, 2.6, t)))}</T><Tag t={t} at={0} x={1420} y={650} v="$1.50" s={1.7} /></>},
  {h: 'So how does it|make this?', d: (t) => <><T x={1000} y={720} s={270} c={GREEN}>${(11.7 * ease(0.2, 2.2, t)).toFixed(1)}B</T><T x={1000} y={830} s={44} c={ICE}>operating profit, financial year 2026</T></>},
  {h: 'About half comes before|you fill the cart', d: (t) => { const u = ease(1.2, 2.2, t); return <><rect x={330} y={520 } width={620 - 12 * u} height={150} rx={20} fill={GOLD} /><rect x={950 + 12 * u} y={520} width={620 - 12 * u} height={150} rx={20} fill={DIM} /><T x={640} y={615} s={54} c={INK}>{u > 0.5 ? 'you, up front' : ''}</T><T x={1260} y={615} s={54}>{u > 0.5 ? 'everything else' : ''}</T><T x={950} y={480} s={48} c={ICE}>$11.7B profit</T><g transform={`translate(${300 + 640 * ease(2.4, 5, t)} 880)`}><Cart s={0.9} /></g></>; }},
  {h: 'Today', d: (t) => <><Check t={t} at={0.5} y={470} n="1" w="The trick" /><Check t={t} at={1.5} y={640} n="2" w="The reason it works" /><Check t={t} at={2.9} y={810} n="3" w="The sum for your own card" /></>},
  {h: 'Giant boxes|on pallets'},
  {h: 'Say you spend $100', d: (t) => <g transform={`translate(${960 - 500 * (1 - ease(0, 0.7, t))} 680)`}><rect x={-520} y={-190} width={1040} height={380} rx={26} fill="#2f6b4f" stroke={WHITE} strokeWidth={5} /><circle r={130} fill="#ffffff22" /><T x={0} y={58} s={170}>$100</T></g>},
  {h: 'About $89 pays|for the goods', d: (t) => { const u = ease(0.5, 1.6, t); return <><g transform={`translate(440 0)`}><rect x={925} y={490} width={115} height={380} rx={10} fill="#2f6b4f" stroke={WHITE} strokeWidth={5} /></g><g transform={`translate(${440 - 60 * u} ${0 })`}><rect x={0} y={490} width={925} height={380} rx={16} fill={DIM} stroke={WHITE} strokeWidth={5} /><T x={330} y={720} s={150}>$89</T><Crate x={690} y={600} w={170} h={110} /><Crate x={690} y={730} w={170} h={110} /></g><T x={840} y={960} s={48} c={ICE} o={u}>to the suppliers</T></>; }},
  {h: 'Another $9 runs|the place', d: (t) => <><Pop t={t} at={0} x={440} y={640}><T x={0} y={40} s={200} c={RED}>$9</T></Pop><Pop t={t} at={0.7} x={840} y={640}><Box w={280} h={300} c={ICE} /><Person x={0} y={-20} s={1.7} c={GOLD} /><T x={0} y={120} s={40}>staff</T></Pop><Pop t={t} at={1.3} x={1180} y={640}><Box w={280} h={300} c={ICE} /><path d="M-90 -20 L0 -90 L90 -20 Z" fill={GOLD} /><rect x={-76} y={-20} width={152} height={80} fill={GOLD} /><T x={0} y={120} s={40}>buildings</T></Pop><Pop t={t} at={1.9} x={1520} y={640}><Box w={280} h={300} c={ICE} /><path d="M20 -110 L-50 -10 L-4 -10 L-20 70 L56 -40 L8 -40 Z" fill={GOLD} /><T x={0} y={120} s={40}>power</T></Pop></>},
  {h: 'About $2 is left', d: (t) => <><Pop t={t} at={0.2} x={820} y={680}><Coin x={0} y={0} r={150} /></Pop><Pop t={t} at={0.5} x={1180} y={680}><Coin x={0} y={0} r={150} /></Pop></>},
  {h: '$2, from a cart|this heavy', d: (t) => <><Pop t={t} at={0.1} x={1500} y={330}><Coin x={0} y={0} r={74} /></Pop><Pop t={t} at={0.3} x={1680} y={330}><Coin x={0} y={0} r={74} /></Pop></>},
  {h: 'Not an accident', d: (t) => <><Pop t={t} at={0} x={960} y={650}><Box w={900} h={300} c={RED} /><T x={0} y={36} s={110}>accident</T></Pop><line x1={530} y1={650} x2={530 + 860 * ease(0.3, 0.8, t)} y2={650} stroke={RED} strokeWidth={12} /></>},
  {h: 'It limits its own markup:|about 14 to 15%', d: (t) => { const u = ease(1, 2.4, t); return <><rect x={760} y={560} width={420} height={400} rx={14} fill={DIM} /><T x={970} y={780} s={60}>cost</T><rect x={760} y={560 - 60 * u} width={420} height={60 * u} fill={GOLD} /><line x1={680} y1={496} x2={1260} y2={496} stroke={RED} strokeWidth={14} /><T x={1500} y={480} s={54} c={RED}>the limit</T><T x={1500} y={560} s={64} c={GOLD} o={u}>+14 to 15%</T><rect x={760} y={340 + 150 * ease(2.4, 2.8, t)} width={420} height={8} fill={WHITE} opacity={ease(2.2, 2.4, t)} /></>; }},
  {h: 'So where is the|real money?', d: (t) => <><g transform="translate(960 720)"><rect x={-300} y={-170} width={600} height={360} rx={40} fill="#6b4a2b" /><rect x={-300} y={-170} width={600} height={80} rx={40} fill="#8a6238" /><rect x={150} y={-40} width={200} height={110} rx={24} fill="#8a6238" /></g><T x={920} y={810} s={230 + 14 * Math.sin(t * 5)} c={GOLD}>?</T></>},
  {h: 'From this.|The card.', d: (t) => <g transform={`translate(1060 ${660 - 500 * (1 - ease(0.1, 0.7, t))}) rotate(${-14 * (1 - ease(0.1, 0.9, t)) - 4 + Math.sin(t * 2) * 2})`}><Card s={1.5} /></g>},
  {h: 'Members paid|$5.9 billion in fees', d: (t) => <><g transform="translate(470 700)"><Card s={0.95} /></g>{[0, 1, 2, 3, 4, 5].map((i) => { const p = (t * 0.6 + i / 6) % 1; return <Coin key={i} x={720 + 240 * p} y={700 - 90 * Math.sin(p * Math.PI)} r={32} l="$" />; })}<T x={1340} y={750} s={210} c={GOLD}>${(5.9 * ease(0.8, 3.4, t)).toFixed(1)}B</T><T x={1340} y={840} s={42} c={ICE}>membership fees, financial year 2026</T></>},
  {h: 'All the selling|left slightly less', d: (t) => { const u = ease(2.4, 3.6, t); return <><rect x={330} y={440} width={Math.max(160, 1260 * ease(0, 2, t) - 1100 * u)} height={150} rx={18} fill={DIM} /><T x={u < 0.5 ? 960 : 860} y={535} s={64}>{u < 0.5 ? `$${Math.round(297 * ease(0, 2, t))}B sold` : '$5.8B left after costs'}</T><g opacity={ease(3.8, 4.3, t)}><rect x={330} y={700} width={163} height={150} rx={18} fill={GOLD} /><T x={860} y={795} s={64} c={GOLD}>$5.9B from fees</T></g></>; }},
  {h: 'The card earned more|than the store', d: (t) => { const a = 9 * ease(0.8, 1.8, t); return <g transform="translate(960 520)"><rect x={-14} y={0} width={28} height={440} fill={ICE} /><rect x={-170} y={430} width={340} height={30} rx={15} fill={ICE} /><g transform={`rotate(${-a})`}><rect x={-470} y={-12} width={940} height={24} rx={12} fill={ICE} /></g><g transform={`translate(${-460} ${120 + a * 8})`}><Card s={0.7} /></g><g transform={`translate(460 ${120 - a * 8})`}><Shop s={1} /></g></g>; }},
  {h: 'A fee is a beautiful|thing to sell', d: (t) => <g transform={`translate(1000 680) rotate(${Math.sin(t * 2) * 3})`}><Card s={1.4} /><rect x={-24} y={-215} width={48} height={430} fill={RED} /><path d="M0 -215 C-150 -340 -170 -170 0 -215 C170 -170 150 -340 0 -215" fill="none" stroke={RED} strokeWidth={30} /></g>},
  {h: 'Nothing to ship, stack|or throw away', d: (t) => <>{[0, 1, 2].map((i) => <React.Fragment key={i}><Pop t={t} at={0.1 + i * 0.3} x={440 + i * 520} y={680}>{i === 0 ? <Truck s={0.95} /> : i === 1 ? <g><Crate x={0} y={-110} /><Crate x={0} y={30} /><rect x={-150} y={100} width={300} height={16} fill={ICE} /></g> : <Milk />}</Pop><Pop t={t} at={[1, 2, 3.3][i]} x={440 + i * 520} y={680}><Cross x={0} y={0} s={1.9} /></Pop></React.Fragment>)}</>},
  {h: '84 million|paying members', d: (t) => <>{Array.from({length: 84}).map((_, i) => <Person key={i} x={300 + (i % 21) * 66} y={470 + Math.floor(i / 21) * 95} s={0.55 * cl(t * 3 - i * 0.05)} c={GOLD} />)}<T x={960} y={990} s={120} c={GOLD}>{Math.round(84 * ease(0.2, 1.8, t))} million</T></>},
  {h: 'About 92 in 100|renew', d: (t) => <>{Array.from({length: 100}).map((_, i) => <Person key={i} x={330 + (i % 20) * 66} y={470 + Math.floor(i / 20) * 100} s={0.55} c={i < 92 && t > 0.6 + i * 0.03 ? GREEN : DIM} />)}<T x={960} y={1010} s={38} c={ICE}>US and Canada, financial year 2026</T></>},
  {h: 'Why do they stay?|Look at the hot dog'},
  {h: 'It makes you trust|the other prices', d: (t) => <><g transform="translate(480 660)"><HotDog s={1.05} /></g><Tag t={t} at={0} x={480} y={860} v="$1.50" s={0.9} />{['TV', 'tires', 'cheese'].map((w, i) => <React.Fragment key={w}><Arrow t={t} at={2 + i * 0.5} x1={780} y1={660} x2={1130} y2={460 + i * 220} /><Tile t={t} at={2.3 + i * 0.5} x={1330} y={460 + i * 220} v={w} w={320} h={150} s={62} c={ICE} /><Pop t={t} at={2.7 + i * 0.5} x={1600} y={460 + i * 220}><Tick x={0} y={0} /></Pop></React.Fragment>)}</>},
  {h: 'Cheap things you remember|beat adverts you forget', d: (t) => { const f = 1 - 0.8 * ease(2, 3.4, t); return <><circle cx={560} cy={690} r={210 + 14 * Math.sin(t * 4)} fill={GOLD} opacity={0.16} /><g transform="translate(560 640)"><HotDog s={0.85} /></g><Tag t={t} at={0} x={560} y={800} v="$1.50" s={0.9} /><g opacity={f}><rect x={1050} y={480} width={620} height={330} rx={16} fill={PAPER} /><T x={1360} y={670} s={90} c={INK}>ADVERT</T><rect x={1330} y={810} width={60} height={190} fill={DIM} /></g></>; }},
  {h: 'The second trick:|less choice', d: (t) => <>{Array.from({length: 9}).map((_, i) => <g key={i} transform={`translate(${440 + i * 130} 700)`} opacity={i === 4 ? 1 : 1 - ease(1, 1.9, t)}><g transform={`scale(${i === 4 ? 0.7 + 0.5 * ease(1.4, 2.2, t) : 0.7})`}><Ketchup /></g></g>)}</>},
  {h: 'Fewer than|4,000 products', d: (t) => <><T x={960} y={740} s={280} c={GOLD}>{num(4000 * ease(0.2, 2, t))}</T><T x={960} y={840} s={44} c={ICE}>products per warehouse, at most</T></>},
  {h: 'A normal shelf:|maybe ten ketchups', d: (t) => <><rect x={200} y={690} width={1520} height={330} rx={24} fill="#0a111cdd" />{Array.from({length: 10}).map((_, i) => <Pop key={i} t={t} at={0.8 + i * 0.16} x={290 + i * 149} y={855}><Ketchup s={0.68} /></Pop>)}</>},
  {h: 'Here: one or two,|very large', d: (t) => <><g transform={`translate(1000 ${700}) scale(${ease(0.2, 1.2, t)})`}><Ketchup s={1.75} /></g><Person x={620} y={960} s={1.3} c={GOLD} /><T x={620} y={870} s={70} c={GOLD} o={ease(1.8, 2.2, t)}>!</T></>},
  {h: 'Bigger orders,|lower prices', d: (t) => <><g transform={`translate(${-200 + 750 * ease(0, 1.6, t)} 700)`}><Truck s={1.5} /></g><T x={550} y={960} s={48} c={ICE} o={ease(1.2, 1.7, t)}>one big order</T><path d={`M1050 480 L1200 540 L1330 640 L1560 ${640 + 200 * ease(2.4, 3.6, t)}`} fill="none" stroke={GREEN} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" opacity={ease(2, 2.4, t)} /><T x={1330} y={960} s={48} c={GREEN} o={ease(2.4, 3, t)}>supplier price falls</T></>},
  {h: 'Often sold before the|supplier is paid', d: (t) => <><rect x={400} y={680} width={1160 * ease(0.2, 4.2, t)} height={12} fill={ICE} /><Pop t={t} at={0.2} x={400} y={686}><circle r={26} fill={ICE} /><Crate x={0} y={-130} w={170} h={110} /><T x={0} y={100} s={46}>arrives</T></Pop><Pop t={t} at={1.9} x={980} y={686}><circle r={26} fill={GREEN} /><Coin x={0} y={-130} r={64} l="$" /><T x={0} y={100} s={46} c={GREEN}>sold</T></Pop><Pop t={t} at={3.8} x={1560} y={686}><circle r={26} fill={RED} /><g transform="translate(0 -130)"><Truck s={0.55} /></g><T x={0} y={100} s={46} c={RED}>supplier paid</T></Pop></>},
  {h: 'Partly filled with|other people’s money', d: (t) => <>{[0, 1].map((r) => <React.Fragment key={r}>{[0, 1, 2, 3, 4].map((i) => { const hot = i + r * 5 < 7; return <Pop key={i} t={t} at={0.1 + (i + r * 5) * 0.12} x={440 + i * 260} y={550 + r * 260}><Crate x={0} y={0} w={220} h={170} />{hot && t > 1.8 && <g><rect x={-90} y={-34} width={180} height={68} rx={10} fill={GOLD} /><T x={0} y={14} s={36} c={INK}>not paid</T></g>}</Pop>; })}<rect x={300} y={642 + r * 260} width={1320} height={18} fill={ICE} /></React.Fragment>)}</>},
  {h: 'The fee works|on you too', d: (t) => { const p = 420 * ease(0.8, 3, t); return <><g transform="translate(1450 700)"><Card s={1.1} /></g>{[0, 1, 2].map((i) => <path key={i} d={`M${1130 - i * 90} 560 Q${1060 - i * 90} 700 ${1130 - i * 90} 840`} fill="none" stroke={RED} strokeWidth={14} opacity={(Math.sin(t * 6 - i) + 1) / 2} />)}<g transform={`translate(${420 + p} 740) rotate(${12 * ease(0.8, 1.4, t)})`}><Person x={0} y={0} s={2.4} c={GOLD} /></g></>; }},
  {h: 'You want to earn it back,|so you go more often', d: (t) => <Cal t={t - 1.4} month="YOUR VISITS" x={1000} y={690} marks={[[3, 'visit', '#2b5bd7'], [7, 'visit', '#2b5bd7'], [10, 'visit', '#2b5bd7'], [14, 'visit', '#2b5bd7'], [18, 'visit', '#2b5bd7'], [21, 'visit', '#2b5bd7'], [24, 'visit', '#2b5bd7'], [28, 'visit', '#2b5bd7']]} />},
  {h: 'You came in|for milk', d: (t) => <><g transform="translate(720 740)"><Cart s={1.5} /></g><g transform={`translate(700 ${660 - 420 * (1 - ease(0.3, 0.9, t))})`}><Milk s={0.75} /></g></>},
  {h: 'You left with|a television', d: (t) => <><g transform="translate(720 800)"><g transform={`translate(10 ${-250 - 400 * (1 - ease(0.2, 0.8, t))})`}><Tv s={0.95} /></g><Cart s={1.5} /></g></>},
  {h: 'Not saving.|Spending, in bulk.'},
  {h: 'The sum for|your own card', d: (t) => <><g transform="translate(620 690)"><Card s={1.15} /></g><Pop t={t} at={0.4} x={1300} y={690}><rect x={-190} y={-270} width={380} height={540} rx={30} fill={INK} stroke={ICE} strokeWidth={8} /><rect x={-150} y={-230} width={300} height={100} rx={12} fill="#cfe3d2" /><T x={60} y={-158} s={64} c={INK}>{t % 1 < 0.5 ? '0' : ''}</T>{Array.from({length: 12}).map((_, i) => <rect key={i} x={-150 + (i % 3) * 105} y={-90 + Math.floor(i / 3) * 86} width={90} height={70} rx={12} fill={i === 11 ? GOLD : DIM} />)}</Pop></>},
  {h: 'Basic membership:|$65 a year', d: (t) => <><g transform="translate(640 690)"><Card s={1.25} label="BASIC" /></g><Tile t={t} at={1.6} x={1360} y={690} v="$65" sub="a year, in the US" w={500} h={320} s={170} /></>},
  {h: 'About $5.40|a month', d: (t) => <><Tile t={t} at={0} x={440} y={690} v="$65" w={320} h={220} s={110} c={ICE} /><T x={730} y={720} s={90}>÷ 12</T><T x={950} y={720} s={90} o={ease(0.5, 0.9, t)}>=</T><Tile t={t} at={0.8} x={1340} y={690} v="$5.42" sub="a month" w={560} h={320} s={160} /></>},
  {h: 'Save more than that|and you win', d: (t) => <><Bar t={t} at={0} x={760} h={170} c={ICE} v="$5.42" l="fee, per month" /><Bar t={t} at={0.9} x={1260} h={420} c={GREEN} v="more" l="what you save" /><Pop t={t} at={3} x={1560} y={620}><Tick x={0} y={0} s={1.5} /></Pop></>},
  {h: 'The word that|matters', d: (t) => <><T x={960} y={740} s={260 * (0.7 + 0.3 * ease(0.8, 1.3, t))} c={GOLD}>ALREADY</T><line x1={400} y1={800} x2={400 + 1120 * ease(1.2, 1.9, t)} y2={800} stroke={RED} strokeWidth={20} strokeLinecap="round" /></>},
  {h: 'The bigger card:|$130, and 2% back', d: (t) => <><g transform="translate(560 700)"><Card s={1.2} label="BIGGER" c={INK} /></g><Tile t={t} at={1} x={1130} y={700} v="$130" sub="a year" w={360} h={260} s={110} /><Tile t={t} at={2.8} x={1540} y={700} v="2%" sub="back, most items" w={360} h={260} s={130} c={GREEN} /></>},
  {h: 'To cover the|extra $65', d: (t) => <><Tile t={t} at={0.4} x={420} y={690} v="$65" sub="extra fee" w={300} h={230} s={100} c={RED} /><T x={650} y={720} s={90} o={ease(1.4, 1.8, t)}>÷</T><Tile t={t} at={1.6} x={860} y={690} v="2%" sub="back" w={260} h={230} s={100} c={GREEN} /><T x={1060} y={720} s={90} o={ease(3.1, 3.5, t)}>=</T><Tile t={t} at={3.6} x={1420} y={690} v="$3,250" sub="spent, a year" w={560} h={320} s={150} /></>},
  {h: 'Around $270|a month', d: (t) => <><T x={960} y={760} s={300} c={GOLD}>${num(271 * ease(0.1, 1.5, t))}</T><T x={960} y={860} s={48} c={ICE}>every month, on items that earn the 2%</T></>},
  {h: 'Spend less, and it is|your gift to them', d: (t) => { const p = ease(1.6, 3.4, t); return <><Person x={420} y={760} s={3} c={GOLD} /><T x={420} y={960} s={46}>you</T><g transform="translate(1480 740)"><Shop s={1.5} /></g><g transform={`translate(${640 + 520 * p} ${740 - 130 * Math.sin(p * Math.PI)})`}><rect x={-75} y={-60} width={150} height={130} rx={10} fill={RED} /><rect x={-14} y={-60} width={28} height={130} fill={GOLD} /><path d="M0 -60 C-60 -120 -70 -50 0 -60 C70 -50 60 -120 0 -60" fill="none" stroke={GOLD} strokeWidth={12} /></g></>; }},
  {h: 'Before you renew,|three things', d: (t) => <>{[1, 2, 3].map((n) => <Slot key={n} t={t} at={0.5 + n * 0.3} x={510 + (n - 1) * 450} n={n} on />)}</>},
  {h: '1. Look up what|you spent last year'},
  {h: '2. Count only what|you’d buy anyway'},
  {h: '3. Take a list.|List done? Leave.', d: (t) => <Pop t={t} at={0.2} x={1560} y={690}><rect x={-210} y={-280} width={420} height={560} rx={20} fill={PAPER} /><T x={0} y={-205} s={52} c={INK}>LIST</T>{['milk', 'rice', 'eggs'].map((w, i) => <g key={w} transform={`translate(0 ${-110 + i * 120})`}><rect x={-160} y={-40} width={64} height={64} rx={10} fill="none" stroke={INK} strokeWidth={6} />{t > 0.9 + i * 0.6 && <path d="M-150 -10 L-130 12 L-98 -36" fill="none" stroke="#1f9d57" strokeWidth={14} strokeLinecap="round" />}<T x={30} y={12} s={56} c={INK}>{w}</T></g>)}</Pop>},
  {h: 'For many families|it pays for itself'},
  {h: 'What are they|really selling?', d: (t) => { const f = 1 - 0.85 * ease(1, 2.2, t); return <><g opacity={f}><g transform="translate(400 700)"><HotDog s={0.75} /></g><g transform="translate(1500 700)"><Tv s={0.6} /></g></g><g transform={`translate(960 700) scale(${0.7 + 0.5 * ease(1.2, 2.2, t)})`}><Card /></g></>; }},
  {h: 'Not the hot dog.|The card.', d: (t) => <><g transform="translate(520 700)" opacity={1 - 0.6 * ease(0.7, 1.2, t)}><HotDog s={1.1} /></g><Pop t={t} at={0.5} x={520} y={700}><Cross x={0} y={0} s={1.8} /></Pop><circle cx={1330} cy={700} r={370 * ease(1.1, 1.8, t)} fill={GOLD} opacity={0.14} /><g transform={`translate(1330 700) scale(${ease(1, 1.6, t)}) rotate(-4)`}><Card s={1.4} /></g></>},
  {h: 'Education,|not advice', d: (t) => <Pop t={t} at={0.1} x={1060} y={690}><rect x={-480} y={-230} width={960} height={460} rx={24} fill={PAPER} /><T x={0} y={-90} s={64} c={INK}>Education only</T><T x={0} y={20} s={64} c={RED}>Not financial advice</T><T x={0} y={130} s={64} c={INK}>{t > 2 ? 'US prices' : ''}</T></Pop>},
  {h: 'Does your card|pay for itself?', d: (t) => <g transform="translate(1050 690)"><rect x={-540} y={-220} width={1080} height={440} rx={30} fill={PAPER} /><Person x={-440} y={-120} s={1.2} /><T x={-90} y={-105} s={46} c={INK}>Add a comment…</T>{['YES', 'NO'].map((w, i) => <g key={w} transform={`translate(${-230 + i * 460} 80)`}><rect x={-190} y={-80} width={380} height={160} rx={24} fill={i ? RED : '#1f9d57'} opacity={0.65 + 0.35 * Math.sin(t * 4 + i * 3.1)} /><T x={0} y={30} s={84}>{w}</T></g>)}</g>},
  {h: ''},
];
const CLIP_LINES = new Set(SHOTS.map((s) => s[3]));

const Clip: React.FC<{file: string; d: number; k: number}> = ({file, d, k}) => {
  const u = Math.min(1, useCurrentFrame() / FPS / d);
  const tf = k % 3 === 0 ? `scale(${1.02 + 0.09 * u})` : k % 3 === 1 ? `scale(${1.11 - 0.09 * u})` : `scale(1.09) translateX(${34 - 68 * u}px)`;
  return <AbsoluteFill style={{transform: tf}}><OffthreadVideo muted src={staticFile('mmcostco/v/' + file)} /></AbsoluteFill>;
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
      {s.d && <svg width="1920" height="1080" style={{position: 'absolute'}}>{s.d(t)}</svg>}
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
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', opacity: ease(3.4, 4, t)}}><Sm size={40}>Share this with the person who went in for milk</Sm></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 920, textAlign: 'center'}}><Sm size={28}>Sources: Costco FY2026 annual report · Fortune · costco.com. Not affiliated with Costco. Footage: Pexels. AI-generated voice.</Sm></div>
    </AbsoluteFill>
  );
};
const Top: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <Slide t={t} a={55} len={3.4} x={1540} y={40}><SubButton t={t - 55} at={1.0} scale={0.6} /></Slide>
      <Slide t={t} a={103} len={6} x={1500} y={30}><QrAd t={t - 103} /></Slide>
      <Slide t={t} a={164} len={3.4} x={1560} y={40}><div style={{transform: 'scale(.75)'}}><ShareButton t={t - 164} at={1.0} /></div></Slide>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 8, width: `${Math.min(1, t / COSTCO_TOTAL_S) * 100}%`, background: 'linear-gradient(90deg,#FF3B30,#F2C14E)'}} />
    </AbsoluteFill>
  );
};
export const Costco: React.FC = () => (
  <AbsoluteFill style={{background: NAVY}}>
    <Fonts />
    {SHOTS.map(([at, d, f], k) => <Sequence key={f} from={F(at)} durationInFrames={F(at + d) - F(at)}><Clip file={f} d={d} k={k} /><AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(6,11,22,.74) 0%, rgba(6,11,22,.3) 50%, rgba(6,11,22,.08) 100%)'}} /></Sequence>)}
    {L.slice(0, 55).map((_, i) => <Sequence key={i} from={F(ST[i])} durationInFrames={F(ST[i + 1]) - F(ST[i])}><Line i={i} /></Sequence>)}
    <Sequence from={F(ST[55])} durationInFrames={COSTCO_TOTAL - F(ST[55])}><End /></Sequence>
    <AbsoluteFill style={{opacity: 0.5}}><Dust n={24} /></AbsoluteFill>
    <Top />
    <Finish />
    <Brand />
    <Audio src={staticFile('mmcostco/mix.mp3')} />
  </AbsoluteFill>
);
