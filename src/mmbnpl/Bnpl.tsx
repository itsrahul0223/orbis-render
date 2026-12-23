import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts, FPS, Finish, Brand, ease, pop, Dust, Logo, GOLD, RED, GREEN, ICE, WHITE, HG, IS} from '../mmret/theme';
import {In, Big, Sm} from '../mmret/gfx';
import {Slide, SubButton, ShareButton, QrAd} from '../mmret/scenesE';
import timing from './timing.json';

export const BNPL_TOTAL_S = 216;
export const BNPL_TOTAL = BNPL_TOTAL_S * FPS;
const ST = timing.lines as number[];
const SHOTS = timing.shots as unknown as [number, number, string, number][];
const cl = (v: number) => Math.max(0, Math.min(1, v));
const F = (s: number) => Math.round(s * FPS);
const NAVY = '#0A111C', DIM = '#41537a', PAPER = '#f4f1e8', INK = '#141a26';

// ---------- drawing kit ----------
const T: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; children: React.ReactNode}> = ({x, y, s = 44, c = WHITE, o = 1, children}) => <text x={x} y={y} textAnchor="middle" fontFamily={HG} fontWeight={800} fontSize={s} fill={c} opacity={o}>{children}</text>;
const Pop: React.FC<{t: number; at: number; x: number; y: number; children: React.ReactNode}> = ({t, at, x, y, children}) => t < at ? null : <g transform={`translate(${x} ${y + Math.sin((t - at) * 2) * 5}) scale(${0.6 + 0.4 * cl(pop(t - at, 13))})`} opacity={cl((t - at) * 5)}>{children}</g>;
const Box: React.FC<{w: number; h: number; c?: string; f?: string}> = ({w, h, c = GOLD, f = '#111b31'}) => <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={f} stroke={c} strokeWidth={6} />;
const Tile: React.FC<{t: number; at: number; x: number; y: number; v: string; sub?: string; c?: string; w?: number; h?: number; s?: number}> = ({t, at, x, y, v, sub, c = GOLD, w = 250, h = 190, s = 76}) => <Pop t={t} at={at} x={x} y={y}><Box w={w} h={h} c={c} /><T x={0} y={sub ? 6 : s * 0.35} s={s} c={c}>{v}</T>{sub && <T x={0} y={h / 2 - 28} s={32} c={ICE}>{sub}</T>}</Pop>;
const Bar: React.FC<{t: number; at: number; x: number; base?: number; h: number; c: string; v: string; l: string; w?: number}> = ({t, at, x, base = 940, h, c, v, l, w = 230}) => { const p = ease(at, at + 1.1, t); return t < at ? null : <g><rect x={x - w / 2} y={base - h * p} width={w} height={h * p} rx={18} fill={c} /><T x={x} y={base - h * p - 26} s={70} c={c}>{v}</T><T x={x} y={base + 58} s={38} c={ICE}>{l}</T></g>; };
const Person: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = DIM}) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-34} r={24} fill={c} /><path d="M-38 44 C-38 -16 38 -16 38 44 Z" fill={c} /></g>;
const Crowd: React.FC<{t: number; lit: number}> = ({t, lit}) => <>{Array.from({length: 100}).map((_, i) => <Person key={i} x={520 + (i % 20) * 66} y={470 + Math.floor(i / 20) * 100} s={0.55 * cl(pop(t - i * 0.004, 16))} c={i < lit && t > 0.6 + i * 0.025 ? GOLD : DIM} />)}</>;
const Slot: React.FC<{t: number; x: number; n: number; on?: boolean; at?: number; label?: string}> = ({t, x, n, on, at = 0, label}) => <Pop t={t} at={at} x={x} y={640}><Box w={400} h={400} c={on ? GOLD : DIM} f={on ? '#2a2210' : '#111b31'} /><T x={0} y={label ? -30 : 50} s={150} c={on ? GOLD : DIM}>{n}</T>{label && <T x={0} y={120} s={44}>{label}</T>}</Pop>;
const Shop: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M-160 -40 L0 -140 L160 -40 Z" fill={GOLD} /><rect x={-140} y={-40} width={280} height={180} fill="#dfe7f5" /><rect x={-34} y={40} width={68} height={100} fill={DIM} /><T x={0} y={0} s={36} c={INK}>SHOP</T></g>;
const Lender: React.FC<{s?: number; label?: string}> = ({s = 1, label = 'LENDER'}) => <g transform={`scale(${s})`}><rect x={-160} y={-130} width={320} height={270} rx={26} fill="#2b5bd7" stroke={WHITE} strokeWidth={5} /><T x={0} y={25} s={52}>{label}</T></g>;
const Phone: React.FC<{s?: number; children?: React.ReactNode}> = ({s = 1, children}) => <g transform={`scale(${s})`}><rect x={-190} y={-330} width={380} height={660} rx={52} fill={INK} stroke={ICE} strokeWidth={8} /><rect x={-50} y={-310} width={100} height={20} rx={10} fill={DIM} />{children}</g>;
const Cal: React.FC<{t: number; month: string; marks: [number, string, string][]; x?: number; y?: number}> = ({t, month, marks, x = 1150, y = 660}) => <g transform={`translate(${x} ${y})`}><rect x={-430} y={-310} width={860} height={640} rx={24} fill={PAPER} /><rect x={-430} y={-310} width={860} height={90} rx={24} fill={RED} /><T x={0} y={-248} s={48}>{month}</T>{Array.from({length: 31}).map((_, i) => { const cx = -360 + (i % 7) * 120, cy = -150 + Math.floor(i / 7) * 100; const m = marks.findIndex((k) => k[0] === i + 1); const on = m >= 0 && t > 0.3 + m * 0.25; return <g key={i}>{on && <rect x={cx - 52} y={cy - 46} width={104} height={90} rx={14} fill={marks[m][2]} />}<T x={cx} y={cy - 8} s={30} c={on ? WHITE : '#667'}>{i + 1}</T>{on && <T x={cx} y={cy + 30} s={28}>{marks[m][1]}</T>}</g>; })}</g>;
const Coin: React.FC<{x: number; y: number; r?: number; c?: string; l?: string}> = ({x, y, r = 56, c = GOLD, l = '$1'}) => <g transform={`translate(${x} ${y})`}><circle r={r} fill={c} stroke="#0006" strokeWidth={6} /><T x={0} y={r * 0.3} s={r * 0.8} c={INK}>{l}</T></g>;
const Tick: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = GREEN}) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={60} fill={c} /><path d="M-28 2 L-8 24 L30 -20" fill="none" stroke={WHITE} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g>;
const Cross: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={60} fill={RED} /><path d="M-24 -24 L24 24 M24 -24 L-24 24" stroke={WHITE} strokeWidth={14} strokeLinecap="round" /></g>;
const Arrow: React.FC<{t: number; at: number; x1: number; y1: number; x2: number; y2: number; c?: string}> = ({t, at, x1, y1, x2, y2, c = GOLD}) => { const p = ease(at, at + 0.9, t); const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return t < at ? null : <g><line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={c} strokeWidth={16} strokeLinecap="round" /><path d="M24 0 L-20 -28 L-20 28 Z" fill={c} transform={`translate(${x1 + (x2 - x1) * p} ${y1 + (y2 - y1) * p}) rotate(${a})`} /></g>; };
const Bars3: React.FC<{t: number; extra: boolean}> = ({t, extra}) => <><Bar t={t} at={0.2} x={800} h={360} c={ICE} v="$200" l="price" /><Bar t={t} at={0.8} x={1350} h={extra ? 450 : 360} c={extra ? RED : GREEN} v={extra ? 'more' : '$200'} l="you pay" />{extra && t > 1.2 && <rect x={1235} y={940 - 450} width={230} height={90 * ease(1.2, 1.9, t)} fill={GOLD} opacity={0.85} />}</>;

type Sc = {h: string; d?: (t: number) => React.ReactNode; dim?: boolean};
const L: Sc[] = [
  {h: 'Four easy payments.|0% interest. No catch.', d: (t) => <>{[0, 1, 2, 3].map((i) => <Tile key={i} t={t} at={0.2 + i * 0.3} x={560 + i * 290} y={620} v="$50" sub={`payment ${i + 1}`} />)}<Pop t={t} at={2.1} x={960} y={900}><Box w={360} h={140} c={GREEN} /><T x={0} y={28} s={76} c={GREEN}>0%</T></Pop></>},
  {h: 'So here is a|strange fact.'},
  {h: 'More from interest|than anything else', d: (t) => <><Bar t={t} at={0.6} x={850} h={450} c={RED} v="$2.05B" l="from interest" /><Bar t={t} at={2.4} x={1400} h={253} c={ICE} v="$1.15B" l="from shops" /><T x={1125} y={1060} s={30} c={ICE}>one large lender, fiscal year 2026</T></>},
  {h: 'Who really pays|for “free”?', d: (t) => <>{[1, 2, 3].map((n) => <Slot key={n} t={t} at={0.8 + n * 0.5} x={520 + (n - 1) * 450} n={n} />)}</>},
  {h: 'Three places', d: (t) => <><Slot t={t} x={520} n={1} on={t > 0.2} label="the shop" /><Slot t={t} x={970} n={2} on={t > 1.4} label="interest" /><Slot t={t} x={1420} n={3} on={t > 3.6} label="you, in January" /></>},
  {h: 'Start at the|checkout'},
  {h: 'A $200 jacket', d: (t) => <Tile t={t} at={0.8} x={1500} y={700} v="$200" sub="price tag" w={380} h={230} s={100} />},
  {h: 'You pay $50 today', d: (t) => <><g transform="translate(720 670)"><Phone><T x={0} y={-200} s={40} c={ICE}>Today</T></Phone></g><g transform={`translate(${720 + 620 * ease(0.3, 1.4, t)} 670)`}><Box w={250} h={160} /><T x={0} y={26} s={76} c={GOLD}>$50</T></g></>},
  {h: 'Then $50 every|two weeks', d: (t) => <><rect x={420} y={636} width={1260 * ease(0.1, 2.2, t)} height={10} fill={ICE} />{['today', 'week 2', 'week 4', 'week 6'].map((w, i) => <Tile key={w} t={t} at={i * 0.6} x={450 + i * 400} y={640} v="$50" sub={w} />)}</>},
  {h: 'Exactly $200.|Not one cent more.', d: (t) => <>{[0, 1, 2, 3].map((i) => <Tile key={i} t={t} at={0} x={360 + i * 225} y={560} v="$50" w={200} h={150} s={62} />)}<Tile t={t} at={1} x={1500} y={560} v="$200" w={360} h={220} s={100} c={GREEN} /><T x={1240} y={590} s={90}>=</T><Pop t={t} at={2} x={960} y={860}><T x={0} y={0} s={90} c={GREEN}>$0.00 extra</T></Pop></>},
  {h: 'The shop is paid|at once, minus a fee', d: (t) => <><g transform="translate(560 650)"><Lender /></g><g transform="translate(1450 650)"><Shop s={1.2} /></g><Arrow t={t} at={0.3} x1={760} y1={640} x2={1230} y2={640} /><Tile t={t} at={1.8} x={1000} y={880} v="− fee" sub="stays with lender" c={RED} w={380} /></>},
  {h: 'Answer one:|the shop', d: (t) => <><Slot t={t} x={520} n={1} on label="the shop" /><Slot t={t} x={970} n={2} /><Slot t={t} x={1420} n={3} /></>},
  {h: 'What shops paid|Affirm', d: (t) => <><g transform="translate(520 650)"><Shop s={1.2} /></g><g transform="translate(1500 650)"><Lender label="Affirm" /></g>{[0, 1, 2, 3, 4].map((i) => <Coin key={i} x={720 + 600 * ((t * 0.45 + i / 5) % 1)} y={650} r={40} l="$" />)}<Pop t={t} at={2.2} x={1010} y={900}><T x={0} y={0} s={120} c={GOLD}>$1.15B</T><T x={0} y={64} s={40} c={ICE}>fiscal year 2026</T></Pop></>},
  {h: 'About $2.30|in every $100', d: (t) => <><g transform="translate(960 660)"><rect x={-520} y={-220} width={1040} height={440} rx={26} fill="#2f6b4f" stroke={WHITE} strokeWidth={5} /><T x={0} y={55} s={170}>$100</T><rect x={520 - 1040 * 0.023 * ease(1, 2, t) - 6} y={-220} width={1040 * 0.023 * ease(1, 2, t) + 6} height={440} fill={GOLD} /></g><Pop t={t} at={2} x={1520} y={960}><T x={0} y={0} s={80} c={GOLD}>$2.30</T></Pop></>},
  {h: 'Why would a shop|agree to that?'},
  {h: 'A smaller number|is easier to say yes to', d: (t) => <><Tile t={t} at={0} x={640} y={660} v="$200" c={ICE} w={360} h={220} s={100} /><Arrow t={t} at={0.6} x1={860} y1={660} x2={1140} y2={660} /><Tile t={t} at={1.3} x={1360} y={660} v="$50" w={360} h={220} s={100} /><Pop t={t} at={2} x={1360} y={890}><Tick x={0} y={0} /></Pop></>},
  {h: '$200 makes|you pause', d: (t) => <><Tile t={t} at={0} x={960} y={660} v="$200" c={ICE} w={520} h={300} s={150} /><Pop t={t} at={0.8} x={1400} y={660}><rect x={-44} y={-80} width={30} height={160} rx={8} fill={GOLD} /><rect x={14} y={-80} width={30} height={160} rx={8} fill={GOLD} /></Pop></>},
  {h: '$50 today|does not', d: (t) => <Tile t={t} at={0.5} x={1520} y={760} v="$50" sub="tap" />},
  {h: 'Now the surprise', d: (t) => <><Bar t={t} at={0} x={850} h={450} c={RED} v="$2.05B" l="interest" /><Bar t={t} at={0} x={1400} h={253} c={ICE} v="$1.15B" l="shops" /><Pop t={t} at={0.3} x={1680} y={560}><T x={0} y={0} s={240} c={GOLD}>?</T></Pop></>},
  {h: 'Not every plan|is 0%', d: (t) => <><Tile t={t} at={0} x={640} y={660} v="0%" sub="plan A" c={GREEN} w={420} h={300} s={140} /><Tile t={t} at={0.7} x={1280} y={660} v="%" sub="plan B: has a rate" c={RED} w={420} h={300} s={140} /></>},
  {h: 'Bigger buy, over months:|it can carry interest', d: (t) => <><rect x={240} y={840} width={1440} height={190} rx={24} fill="#0a111cdd" />{['M1', 'M2', 'M3', 'M4', 'M5', 'M6'].map((m, i) => <g key={m} opacity={ease(1 + i * 0.25, 1.4 + i * 0.25, t)} transform={`translate(${370 + i * 235} 935)`}><rect x={-100} y={-70} width={200} height={140} rx={16} fill={ICE} /><rect x={-100} y={-70} width={200} height={48} rx={16} fill={RED} /><T x={0} y={-35} s={28}>+ interest</T><T x={0} y={42} s={46} c={INK}>{m}</T></g>)}</>},
  {h: 'Only about 3 in every|10 dollars were 0%', d: (t) => <>{Array.from({length: 10}).map((_, i) => <Pop key={i} t={t} at={i * 0.08} x={330 + i * 150} y={660}><Coin x={0} y={0} r={70} c={i < 3 && t > 1.6 ? GREEN : '#8c9abc'} /></Pop>)}<T x={580} y={820} s={44} c={GREEN} o={ease(1.8, 2.3, t)}>0% plans</T><T x={960} y={960} s={30} c={ICE}>Affirm, share of purchases, fiscal 2026</T></>},
  {h: 'The rest was mostly|interest bearing', d: (t) => <>{Array.from({length: 10}).map((_, i) => <Coin key={i} x={330 + i * 150} y={660} r={70} c={i < 3 ? GREEN : t > 0.2 + i * 0.07 ? RED : '#8c9abc'} />)}<T x={1380} y={820} s={44} c={RED}>interest bearing</T></>},
  {h: 'Interest brought in', d: (t) => <><T x={1060} y={720} s={260} c={RED}>${(2.05 * ease(0.2, 2.2, t)).toFixed(2)}B</T><T x={1060} y={830} s={46} c={ICE}>interest income, fiscal 2026</T></>},
  {h: 'Nearly half of|all revenue', d: (t) => { const c = 2 * Math.PI * 230; const arc = (from: number, len: number, col: string, at: number) => <circle r={230} fill="none" stroke={col} strokeWidth={120} strokeDasharray={`${c * len * ease(at, at + 0.9, t)} ${c}`} transform={`rotate(${-90 + from * 360})`} />; return <><g transform="translate(900 660)">{arc(0, 0.48, RED, 0.1)}{arc(0.48, 0.27, GOLD, 1.9)}{arc(0.75, 0.25, DIM, 2.4)}</g><T x={1500} y={600} s={70} c={RED}>48% interest</T><T x={1500} y={720} s={70} c={GOLD} o={ease(2, 2.5, t)}>27% shops</T><T x={1500} y={830} s={44} c={ICE} o={ease(2.5, 3, t)}>25% other</T></>; }},
  {h: 'Answer two: borrowers|who pay interest', d: (t) => <><Slot t={t} x={520} n={1} on label="the shop" /><Slot t={t} x={970} n={2} on={t > 0.3} label="interest" /><Slot t={t} x={1420} n={3} /></>},
  {h: 'Before you tap,|read the APR', d: (t) => <g transform="translate(1250 660)"><Phone><T x={0} y={-200} s={40} c={ICE}>Checkout</T><T x={0} y={-90} s={70}>$200</T><T x={0} y={60} s={40} c={GOLD}>APR  __ %</T><rect x={-130} y={170} width={260} height={90} rx={45} fill="#2b5bd7" /><T x={0} y={230} s={40}>Pay later</T></Phone><ellipse cx={0} cy={46} rx={175} ry={60} fill="none" stroke={RED} strokeWidth={12} strokeDasharray={800} strokeDashoffset={800 * (1 - ease(1.6, 2.8, t))} /></g>},
  {h: 'APR 0%: you pay|the price', d: (t) => <Bars3 t={t} extra={false} />},
  {h: 'APR above 0%:|the price and more', d: (t) => <Bars3 t={t} extra />},
  {h: 'Answer three.|It looks harmless.', d: (t) => <><Slot t={t} x={520} n={1} on label="the shop" /><Slot t={t} x={970} n={2} on label="interest" /><Slot t={t} x={1420} n={3} on={t > 0.3} label="?" /></>},
  {h: 'Average loan:|about $135', d: (t) => <>{[0, 1, 2, 3, 4, 5].map((i) => <Pop key={i} t={t} at={0.1 + i * 0.22} x={420 + (i % 2) * 230} y={470 + Math.floor(i / 2) * 190}><Lender s={0.55} /></Pop>)}<Arrow t={t} at={1.7} x1={780} y1={660} x2={900} y2={660} /><Tile t={t} at={2.6} x={1250} y={640} v="$135" sub="average loan" w={520} h={330} s={150} /><T x={960} y={1025} s={38} c={ICE}>US consumer regulator (CFPB), six large lenders, 2023 data</T></>},
  {h: 'Small. Harmless.|So you take another.', d: (t) => <><Tile t={t} at={0} x={700} y={660} v="$135" sub="loan 1" w={320} h={240} /><Tile t={t} at={1.5} x={1100} y={660} v="$135" sub="loan 2" w={320} h={240} /></>},
  {h: 'And another.', d: (t) => <><Tile t={t} at={-1} x={600} y={660} v="$135" sub="loan 1" w={320} h={240} /><Tile t={t} at={-1} x={960} y={660} v="$135" sub="loan 2" w={320} h={240} /><Tile t={t} at={0} x={1320} y={660} v="$135" sub="loan 3" w={320} h={240} c={RED} /></>},
  {h: 'Most had several|running at once', d: (t) => <><Crowd t={t} lit={63} /><T x={1000} y={1040} s={38} c={ICE}>63 in 100 borrowers, at some point in the year · CFPB, 2022 data</T></>},
  {h: 'Each has its own|payment date', d: (t) => <Cal t={t} month="Due dates" marks={[[4, 'A', '#2b5bd7'], [11, 'B', '#6d3fc4'], [17, 'C', RED], [26, 'D', '#1f6b5c']]} />},
  {h: 'In January they|all keep coming', d: (t) => <Cal t={t} month="JANUARY" marks={[[2, '$50', RED], [5, '$34', RED], [9, '$50', RED], [12, '$34', RED], [16, '$50', RED], [19, '$34', RED], [23, '$50', RED], [30, '$34', RED]]} />},
  {h: 'Not enough money?|Your bank may charge too', d: (t) => <><g transform="translate(640 700)"><rect x={-220} y={-140} width={440} height={280} rx={30} fill="#6b4a2b" /><rect x={40} y={-50} width={200} height={100} rx={20} fill="#8a6238" /><T x={-60} y={20} s={60}>$0</T></g><Pop t={t} at={1} x={1350} y={680}><rect x={-230} y={-220} width={460} height={440} rx={16} fill={PAPER} /><T x={0} y={-130} s={44} c={INK}>YOUR BANK</T><T x={0} y={20} s={60} c={RED}>FEE</T><T x={0} y={130} s={34} c={INK}>payment bounced</T></Pop></>},
  {h: 'Some add a late fee.|Some do not.', d: (t) => <><Pop t={t} at={0} x={640} y={660}><Lender /></Pop><Tile t={t} at={0.5} x={640} y={920} v="late fee" c={RED} w={380} h={120} s={56} /><Pop t={t} at={1.7} x={1360} y={660}><Lender label="Affirm" /></Pop><Tile t={t} at={2.2} x={1360} y={920} v="no late fee" c={GREEN} w={420} h={120} s={56} /></>},
  {h: 'And people|are slipping'},
  {h: '47% said they|had paid late', d: (t) => <><Crowd t={t} lit={47} /><T x={1000} y={1040} s={38} c={ICE}>BNPL users, past year · LendingTree survey, March 2026</T></>},
  {h: 'Two years earlier:|34%', d: (t) => <><Bar t={t} at={0} x={850} h={340} c={ICE} v="34%" l="2024" /><Bar t={t} at={0} x={1400} h={470} c={RED} v="47%" l="2026" /></>},
  {h: 'About 3 in 10 used it|for groceries', d: (t) => <g>{Array.from({length: 10}).map((_, i) => <Person key={i} x={420 + i * 130} y={960} s={1.2} c={i < 3 && t > 0.6 ? GOLD : '#8c9abc'} />)}</g>},
  {h: 'Eaten already.|Still not paid for.', d: (t) => <><g transform="translate(960 700)"><circle r={270} fill="#e8edf7" /><circle r={190} fill="#cfd8ea" />{[[-60, 40], [20, -30], [80, 60], [-20, 100]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={9} fill="#9a7b4f" />)}<rect x={-390} y={-200} width={30} height={400} rx={15} fill={ICE} /><rect x={360} y={-200} width={30} height={400} rx={15} fill={ICE} /></g><Tile t={t} at={0.7} x={1220} y={520} v="DUE" sub="still to pay" c={RED} /></>},
  {h: 'Your January plan:|ten minutes', d: (t) => <g transform="translate(1100 660)"><circle r={270} fill="#111b31" stroke={GOLD} strokeWidth={16} /><path d={`M0 0 L0 -270 A270 270 0 ${t > 1.5 ? 1 : 0} 1 ${270 * Math.sin(Math.min(1, t / 3) * 2 * Math.PI * 0.999)} ${-270 * Math.cos(Math.min(1, t / 3) * 2 * Math.PI * 0.999)} Z`} fill={GOLD} opacity={0.25} /><T x={0} y={40} s={130}>10:00</T></g>},
  {h: '1. Write down every|payment and date'},
  {h: '2. Add up what leaves|your account', d: (t) => <Tile t={t} at={1.6} x={1520} y={860} v="total" sub="this month" w={320} />},
  {h: '3. Check it against|your pay dates', d: (t) => <Cal t={t} month="JANUARY" marks={[[5, '−$', RED], [12, '−$', RED], [15, 'PAY', GREEN], [19, '−$', RED], [31, 'PAY', GREEN]]} />},
  {h: 'Due before payday?|Call and ask to move it', d: (t) => <><Tile t={t} at={1.2} x={420} y={850} v="due: 12" c={RED} w={320} h={150} s={60} /><Arrow t={t} at={3.6} x1={610} y1={850} x2={760} y2={850} /><Tile t={t} at={4.2} x={940} y={850} v="ask: 16?" w={320} h={150} s={60} c={GREEN} /></>},
  {h: '4. No new plan until|old ones are finished', d: (t) => <>{[0, 1, 2].map((i) => <Tile key={i} t={t} at={i * 0.15} x={480 + i * 330} y={660} v="plan" sub="still open" w={290} h={220} c={ICE} />)}<g opacity={ease(0.8, 1.2, t)}><Tile t={t} at={0.8} x={1560} y={660} v="new" w={260} h={220} c={RED} /><Pop t={t} at={1.4} x={1560} y={660}><Cross x={0} y={0} s={1.6} /></Pop></g></>},
  {h: '5. Returning a gift?|Tell the lender too', d: (t) => <><Tile t={t} at={2.2} x={360} y={880} v="tell lender" w={380} h={130} s={52} /><Tile t={t} at={4} x={820} y={880} v="keep paying" w={400} h={130} s={52} c={ICE} /><Tile t={t} at={5.8} x={1360} y={880} v="until confirmed ✓" w={560} h={130} s={52} c={GREEN} /></>},
  {h: 'Used once, at 0%,|paid on time', d: (t) => <><Tile t={t} at={0} x={560} y={620} v="0%" sub="one plan" w={360} h={260} s={130} c={GREEN} />{[0, 1, 2, 3].map((i) => <Pop key={i} t={t} at={3 + i * 0.35} x={920 + i * 170} y={620}><Tick x={0} y={0} /></Pop>)}<Pop t={t} at={5} x={1100} y={900}><T x={0} y={0} s={96} c={GREEN}>$0 extra</T></Pop></>},
  {h: 'But not everyone|does it that way', d: (t) => <>{['shop fee', 'interest', 'January slips'].map((l, i) => <React.Fragment key={l}><Tile t={t} at={i * 0.4} x={420} y={460 + i * 220} v={l} w={440} h={150} s={52} /><Arrow t={t} at={0.6 + i * 0.4} x1={680} y1={460 + i * 220} x2={1220} y2={680} /></React.Fragment>)}<g transform="translate(1440 680)"><Lender s={1.2} /></g></>},
  {h: 'Education, not advice.|Read your terms.', d: (t) => <g transform="translate(1150 660)"><rect x={-380} y={-320} width={760} height={660} rx={24} fill={PAPER} /><T x={0} y={-230} s={60} c={INK}>YOUR TERMS</T>{['Interest rate (APR)', 'Late fee', 'Payment dates', 'Returns and refunds'].map((w, i) => <g key={w}><rect x={-320} y={-160 + i * 120} width={640 * ease(0.4 + i * 1.1, 1.4 + i * 1.1, t)} height={84} rx={12} fill={GOLD} opacity={0.55} /><T x={0} y={-104 + i * 120} s={46} c={INK}>{w}</T></g>)}</g>},
  {h: 'How many plans are|you running?', d: (t) => <><g transform="translate(1100 680)"><rect x={-520} y={-190} width={1040} height={380} rx={30} fill={PAPER} /><Person x={-420} y={-80} s={1.2} /><T x={-60} y={-70} s={46} c={INK}>Add a comment…</T><rect x={-440} y={10} width={880} height={120} rx={20} fill={WHITE} stroke={DIM} strokeWidth={4} /><T x={0} y={94} s={64} c={INK}>{`I am running ${t % 1 < 0.5 ? '__' : '  '} plans`}</T></g></>},
  {h: ''},
];
const CLIP_LINES = new Set(SHOTS.map((s) => s[3]));

const Clip: React.FC<{file: string; d: number; k: number}> = ({file, d, k}) => {
  const u = Math.min(1, useCurrentFrame() / FPS / d);
  const tf = k % 3 === 0 ? `scale(${1.02 + 0.09 * u})` : k % 3 === 1 ? `scale(${1.11 - 0.09 * u})` : `scale(1.09) translateX(${34 - 68 * u}px)`;
  return <AbsoluteFill style={{transform: tf}}><OffthreadVideo muted src={staticFile('mmbnpl/v/' + file)} /></AbsoluteFill>;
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
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', opacity: ease(3.4, 4, t)}}><Sm size={40}>Share this with someone who bought Christmas on pay later</Sm></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 920, textAlign: 'center'}}><Sm size={28}>Sources: Affirm FY2026 filing · CFPB 2025 · LendingTree 2026. Footage: Pexels. AI-generated voice.</Sm></div>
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
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 8, width: `${Math.min(1, t / BNPL_TOTAL_S) * 100}%`, background: 'linear-gradient(90deg,#FF3B30,#F2C14E)'}} />
    </AbsoluteFill>
  );
};
export const Bnpl: React.FC = () => (
  <AbsoluteFill style={{background: NAVY}}>
    <Fonts />
    {SHOTS.map(([at, d, f], k) => <Sequence key={f} from={F(at)} durationInFrames={F(at + d) - F(at)}><Clip file={f} d={d} k={k} /><AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(6,11,22,.74) 0%, rgba(6,11,22,.3) 50%, rgba(6,11,22,.08) 100%)'}} /></Sequence>)}
    {L.slice(0, 54).map((_, i) => <Sequence key={i} from={F(ST[i])} durationInFrames={F(ST[i + 1]) - F(ST[i])}><Line i={i} /></Sequence>)}
    <Sequence from={F(ST[54])} durationInFrames={BNPL_TOTAL - F(ST[54])}><End /></Sequence>
    <AbsoluteFill style={{opacity: 0.5}}><Dust n={24} /></AbsoluteFill>
    <Top />
    <Finish />
    <Brand />
    <Audio src={staticFile('mmbnpl/mix.mp3')} />
  </AbsoluteFill>
);
