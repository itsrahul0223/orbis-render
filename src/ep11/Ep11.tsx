import React from 'react';
import {AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {FontLoader, C, SERIF, SANS} from '../lib';
import timing from './timing.json';

const F = 30;
export const EP11 = Math.ceil(timing.total * F);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const useT = () => useCurrentFrame() / F;
const ap = (t: number, d = 0, len = 0.5) => interpolate(t, [d, d + len], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
const SH = '0 4px 26px rgba(0,0,0,.95)';
const BG = 'linear-gradient(180deg,#132a4d 0%,#06122a 55%,#02060f 100%)';
const GOLD = '#ffb347', RED = '#ff6a58', GREEN = '#6ff0a0', WATER = '#4fb6ff';

const Cap: React.FC<{k?: string; title: string; note?: string}> = ({k, title, note}) => {
  const t = useT();
  return (<div style={{position: 'absolute', left: 100, bottom: 80, width: 1600, opacity: ap(t, 0.05), transform: `translateY(${(1 - ap(t, 0.05)) * 30}px)`}}>
    {k && <div style={{display: 'inline-block', background: C.red, color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 4, padding: '7px 18px'}}>{k}</div>}
    <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 72, lineHeight: 1.12, color: C.ice, textShadow: SH, marginTop: 10}}>{title}</div>
    {note && <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.amber, textShadow: SH, marginTop: 6}}>{note}</div>}
  </div>);
};
// real photo with a slow push; the credit names the real place shown
const Photo: React.FC<any> = ({img, credit, len, k, title, note, i}) => {
  const t = useT(); const p = t / len;
  return (<AbsoluteFill style={{overflow: 'hidden', background: '#050b1a'}}>
    <Img src={staticFile(`ep11/img/${img}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: i % 2 ? `scale(${1.16 - 0.1 * p}) translateX(${-20 + 40 * p}px)` : `scale(${1.04 + 0.12 * p})`, filter: 'contrast(1.08) saturate(1.05)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(4,9,22,.82) 0%, rgba(4,9,22,0) 45%)'}} />
    <Cap k={k} title={title} note={note} />
    <div style={{position: 'absolute', right: 30, bottom: 20, fontFamily: SANS, fontSize: 20, color: '#e8efff', background: 'rgba(4,9,22,.65)', padding: '4px 10px', borderRadius: 6}}>{credit}</div>
  </AbsoluteFill>);
};
const Frame: React.FC<{head?: string; children: React.ReactNode; foot?: string}> = ({head, children, foot}) => {
  const t = useT();
  return (<AbsoluteFill style={{background: BG}}>
    <svg width={1920} height={1080}>{Array.from({length: 36}).map((_, i) => <circle key={i} cx={(i * 211 + t * 25) % 1920} cy={(i * 137 + t * 9) % 1080} r={1 + (i % 3)} fill="#bfe0ff" opacity={0.18} />)}{children}</svg>
    {head && <div style={{position: 'absolute', left: 100, top: 80, width: 1600, fontFamily: SERIF, fontWeight: 700, fontSize: 70, color: C.ice, opacity: ap(t, 0.05)}}>{head}</div>}
    {foot && <div style={{position: 'absolute', left: 100, bottom: 56, fontFamily: SANS, fontSize: 30, color: C.dim}}>{foot}</div>}
  </AbsoluteFill>);
};
const T: React.FC<any> = ({x, y, s = 40, c = '#fff', a = 'middle', o = 1, children}) => <text x={x} y={y} textAnchor={a} fill={c} opacity={o} fontSize={s} fontWeight={700} fontFamily="sans-serif">{children}</text>;
const flow = (t: number, d: string, w: number, c = WATER, o = 1) => <g opacity={o}><path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" opacity={0.55} /><path d={d} fill="none" stroke="#dff3ff" strokeWidth={Math.max(3, w * 0.18)} strokeDasharray="30 46" strokeDashoffset={-t * 160} strokeLinecap="round" /></g>;

// big number or verdict
const Big: React.FC<any> = ({k, big, sub}) => { const t = useT(); return (<Frame><T x={960} y={340} s={44} c={C.blue} o={ap(t)}>{k}</T><g transform={`translate(960 640) scale(${0.85 + 0.15 * ap(t, 0.1, 0.8) + t * 0.01})`}><T x={0} y={0} s={big.length > 9 ? 150 : 250} o={ap(t, 0.1)}>{big}</T></g><T x={960} y={800} s={48} c={GOLD} o={ap(t, 0.5)}>{sub}</T></Frame>); };
// list of rows appearing
const Rows: React.FC<any> = ({head, rows}) => { const t = useT(); return (<Frame head={head}>{rows.map(([q, a, d]: any, i: number) => { const on = ap(t, d); return <g key={q} opacity={on} transform={`translate(${-(1 - on) * 80} ${250 + i * 140})`}><rect x={100} width={1720} height={112} rx={18} fill="#10223f" stroke="rgba(143,188,255,.45)" strokeWidth={2} /><T x={140} y={72} a="start" s={44}>{q}</T><T x={1780} y={72} a="end" s={44} c={/^REAL/.test(a) ? GREEN : /^(HYPE|NOT)/.test(a) ? RED : GOLD} o={ap(t, d + 0.4)}>{a}</T></g>; })}</Frame>); };
// schematic chain Tibet -> border -> Arunachal -> Assam (deliberately not a map)
const Chain: React.FC<any> = ({head, mark, rain, dam, note}) => { const t = useT(); const d = 'M 120 420 C 420 330 560 620 760 560 S 1150 640 1330 700 S 1650 790 1820 760'; return (<Frame head={head} foot="Schematic of the river's course, not a map">
  {flow(t, d, 46)}
  {[[330, 'TIBET (China)'], [1010, 'ARUNACHAL'], [1540, 'ASSAM']].map(([x, l]: any) => <T key={l} x={x} y={880} s={40} c={C.dim}>{l}</T>)}
  <line x1={800} y1={300} x2={800} y2={840} stroke="#fff" strokeDasharray="14 14" opacity={0.5} /><T x={800} y={285} s={30} c={C.dim}>border</T>
  {dam && <g opacity={ap(t, 0.4)}><rect x={560} y={490} width={34} height={150} fill={RED} /><T x={577} y={470} s={36} c={RED}>DAM SITE</T></g>}
  {mark && <g opacity={ap(t, 0.8)}><circle cx={mark[0]} cy={mark[1]} r={60 + 12 * Math.sin(t * 6)} fill="none" stroke={GOLD} strokeWidth={8} /><T x={mark[0]} y={mark[1] - 90} c={GOLD}>{mark[2]}</T></g>}
  {rain && Array.from({length: 110}).map((_, i) => <line key={i} x1={860 + (i * 83) % 940} y1={300 + ((i * 59 + t * 520) % 420)} x2={852 + (i * 83) % 940} y2={326 + ((i * 59 + t * 520) % 420)} stroke="#9fd4ff" strokeWidth={4} opacity={0.7 * ap(t, 0.5)} />)}
  {note && <T x={960} y={980} s={44} c={GOLD} o={ap(t, 1)}>{note}</T>}
</Frame>); };
// five stations in a cascade
const Cascade: React.FC<any> = () => { const t = useT(); return (<Frame head="Five power stations, one after another" foot="Simplified diagram">{[0, 1, 2, 3, 4].map((i) => { const x = 140 + i * 340, y = 330 + i * 120, on = ap(t, 0.5 + i * 0.7); return <g key={i} opacity={on}>{flow(t, `M ${x} ${y} L ${x + 230} ${y}`, 40)}<rect x={x + 232} y={y - 70} width={34} height={190} fill={RED} />{flow(t, `M ${x + 270} ${y + 40} L ${x + 340} ${y + 120}`, 22)}<T x={x + 250} y={y - 95} c={GOLD}>{i + 1}</T></g>; })}</Frame>); };
const Bars: React.FC<any> = ({head, items, foot}) => { const t = useT(); return (<Frame head={head} foot={foot}>{items.map(([n, v, c, lab]: any, i: number) => { const w = v * 1250 * ap(t, 0.3 + i * 0.6, 1.6); return <g key={n} transform={`translate(100 ${330 + i * 250})`}><T x={0} y={0} a="start" s={46}>{n}</T><rect y={28} width={w} height={110} rx={14} fill={c} /><T x={w + 30} y={104} a="start" s={60} c={GOLD}>{lab}</T></g>; })}</Frame>); };
// the 2,000 m drop and the tunnel through the mountain
const Drop: React.FC<any> = ({head, tunnel, fall, note}) => { const t = useT(); const river = 'M 120 360 L 560 380 C 700 390 760 300 960 300 S 1180 480 1240 640 S 1420 850 1800 860'; return (<Frame head={head} foot="Simplified side view, not to scale">
  <path d="M 420 900 L 700 420 L 960 250 L 1230 500 L 1520 900 Z" fill="#2a3d5e" />
  {flow(t, river, 36)}
  {tunnel && <g>{[0, 60].map((o) => <path key={o} d={`M 560 ${420 + o} L ${560 + 800 * ap(t, 0.4, 2.5)} ${420 + o + 400 * ap(t, 0.4, 2.5)}`} stroke={GOLD} strokeWidth={14} strokeDasharray="30 12" fill="none" />)}<T x={760} y={800} c={GOLD} o={ap(t, 1.5)}>tunnels, about 40 km</T></g>}
  {fall && <g opacity={ap(t, 0.4)}><line x1={1640} y1={360} x2={1640} y2={360 + 480 * ap(t, 0.6, 1.5)} stroke="#fff" strokeWidth={8} /><T x={1400} y={430} a="start" s={60} c={GOLD}>≈ 2,000 m</T><T x={960} y={950} s={44}>over roughly 50 km</T></g>}
  {note && <T x={960} y={980} s={50} c={GOLD} o={ap(t, 0.8)}>{note}</T>}
</Frame>); };
// yearly total vs dry months: schematic monthly water bars
const Months: React.FC<any> = ({head, hi, cut, foot}) => { const t = useT(); const v = [.18, .17, .2, .28, .45, .75, 1, .95, .8, .5, .28, .2]; const dry = [0, 1, 2, 11]; return (<Frame head={head} foot={foot || 'Illustrative shape of a monsoon river, not measured data'}>
  {v.map((h, i) => { const d = dry.includes(i); const k = cut && d ? 1 - 0.6 * ap(t, 1, 1.5) : 1; const H = h * 560 * ap(t, 0.1 + i * 0.07); return <g key={i} transform={`translate(${130 + i * 142} 860)`}>{cut && d && <rect x={0} y={-H} width={110} height={H} fill="none" stroke={RED} strokeWidth={4} strokeDasharray="10 8" />}<rect x={0} y={-H * k} width={110} height={H * k} rx={8} fill={hi && d ? GOLD : WATER} opacity={hi && !d ? 0.3 : 1} /><T x={55} y={50} s={32} c={d && hi ? GOLD : C.dim}>{'JFMAMJJASOND'[i]}</T></g>; })}
  {hi && <T x={960} y={220} s={46} c={GOLD} o={ap(t, 0.8)}>Dry months</T>}
</Frame>); };
const Tap: React.FC<any> = ({head, sub}) => { const t = useT(); const turn = ap(t, 1, 1.6); return (<Frame head={head}><rect x={560} y={440} width={520} height={120} rx={20} fill="#8a97ad" /><rect x={1000} y={440} width={120} height={270} rx={20} fill="#8a97ad" /><g transform={`translate(760 410) rotate(${turn * 180})`}><rect x={-150} y={-18} width={300} height={36} rx={18} fill={RED} /></g><rect x={742} y={400} width={36} height={60} fill="#8a97ad" />{flow(t, 'M 1060 720 L 1060 1000', 90 - 70 * turn)}<T x={960} y={1040} c={GOLD} o={ap(t, 1.5)}>{sub}</T></Frame>); };
// readings twice a day, then the line goes dead
const Data: React.FC<any> = ({dead, head, sub}) => { const t = useT(); return (<Frame head={head}>
  {[[380, 'China river station'], [1540, 'India']].map(([x, l]: any) => <g key={l}><circle cx={x} cy={560} r={110} fill="#10223f" stroke={C.blue} strokeWidth={6} /><T x={x} y={740}>{l}</T></g>)}
  <line x1={500} y1={560} x2={1420} y2={560} stroke={dead ? RED : GREEN} strokeWidth={8} strokeDasharray="24 20" strokeDashoffset={dead ? 0 : -t * 120} />
  {!dead && [0, 1].map((i) => { const p = (t * 0.45 + i / 2) % 1; return <rect key={i} x={500 + p * 860} y={530} width={70} height={60} rx={8} fill={GREEN} />; })}
  {dead && <g opacity={ap(t, 0.4)} stroke={RED} strokeWidth={26}><line x1={900} y1={500} x2={1020} y2={620} /><line x1={1020} y1={500} x2={900} y2={620} /></g>}
  <T x={960} y={900} s={54} c={GOLD} o={ap(t, 0.8)}>{sub}</T></Frame>); };
const Sat: React.FC<any> = ({head, sub}) => { const t = useT(); const x = 300 + t * 150; return (<Frame head={head} foot="Illustration"><path d="M 0 900 Q 960 720 1920 900 L 1920 1080 L 0 1080 Z" fill="#1d3a2f" />{flow(t, 'M 120 930 C 500 830 800 960 1100 880 S 1600 900 1850 940', 24)}<path d={`M ${x} 420 L ${x - 160} 860 L ${x + 160} 860 Z`} fill="rgba(143,188,255,.18)" /><g transform={`translate(${x} 390)`}><rect x={-30} y={-30} width={60} height={60} fill="#dfe6f0" /><rect x={-150} y={-20} width={110} height={40} fill={C.blue} /><rect x={40} y={-20} width={110} height={40} fill={C.blue} /></g><T x={960} y={260} c={GOLD} o={ap(t, 0.6)}>{sub}</T></Frame>); };
const Surge: React.FC<any> = ({head, sub, store, quake}) => { const t = useT(); const q = quake ? Math.sin(t * 45) * 7 * ap(t, 0.5) : 0; const wave = ap(t, 0.5, 2.5); return (<Frame head={head} foot="Simplified diagram">
  <g transform={`translate(${q} ${q / 2})`}><path d="M 0 500 L 420 560 L 1920 860 L 1920 1080 L 0 1080 Z" fill="#2a3d5e" />
  <rect x={360} y={360} width={50} height={200} fill={RED} /><T x={385} y={330} c={RED}>upstream dam</T>
  {flow(t, `M 420 540 L ${420 + 1000 * wave} ${540 + 200 * wave}`, store ? 70 : 50 + 60 * wave)}
  {store && <g opacity={ap(t, 0.3)}><rect x={1420} y={640} width={50} height={220} fill={GREEN} /><path d={`M 1150 ${770 - 90 * wave} L 1420 ${770 - 90 * wave} L 1420 815 L 1150 760 Z`} fill={WATER} opacity={0.8} /><T x={1445} y={610} c={GREEN}>Siang dam</T></g>}
  {quake && <polyline points="300,1080 360,900 320,820 400,700 370,580" fill="none" stroke={GOLD} strokeWidth={10} opacity={ap(t, 0.8)} />}
  {!store && <T x={1500} y={700} s={46}>ARUNACHAL</T>}</g>
  <T x={960} y={240} s={48} c={GOLD} o={ap(t, 0.8)}>{sub}</T></Frame>); };
const Pill: React.FC<{text: string; bg: string; d: number}> = ({text, bg, d}) => { const t = useT(); return <div style={{padding: '18px 40px', borderRadius: 60, background: bg, fontFamily: SANS, fontWeight: 700, fontSize: 40, color: '#fff', opacity: ap(t, d), transform: `scale(${ap(t, d) * (1 + 0.04 * Math.sin(t * 6))})`}}>{text}</div>; };
const Nudge: React.FC = () => <div style={{position: 'absolute', right: 60, top: 190, display: 'flex', gap: 18}}><Pill text="FOLLOW" bg="#e53529" d={0} /><Pill text="SHARE" bg="#2b5aa8" d={0.3} /></div>;
const Qr: React.FC = () => { const t = useT(); return <div style={{position: 'absolute', right: 56, top: 180, width: 230, padding: 14, borderRadius: 18, background: '#fff', textAlign: 'center', opacity: ap(t, 0) - ap(t, 9.4)}}><Img src={staticFile('ep10/qr.png')} style={{width: 202, height: 202}} /><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 20, color: '#0a1630'}}>Lumina Care on WhatsApp</div></div>; };
const End: React.FC = () => { const t = useT(); return <Frame><T x={960} y={420} s={72} o={ap(t)}>What should India do first?</T><T x={960} y={540} s={48} c={GOLD} o={ap(t, 0.4)}>Own dam, or a treaty? Tell us below</T><g opacity={ap(t, 0.8)}><rect x={520} y={660} width={560} height={110} rx={55} fill="#e53529" /><T x={800} y={730}>FOLLOW Orbis Report</T><rect x={1120} y={660} width={280} height={110} rx={55} fill="#2b5aa8" /><T x={1260} y={730}>SHARE</T></g></Frame>; };

// [start, component, props]; one scene per sentence of the narration (timed from words_full.json)
const P = (img: string, credit: string, title: string, k?: string, note?: string) => [Photo, {img, credit, title, k, note}] as const;
const SC: any[] = [
  [0, Data, {dead: true, head: 'No flood data since 2023', sub: 'China has not sent India this river’s flood data'}],
  [4.9, Chain, {head: 'About 40 km north of the border', dam: true, note: 'Set to be the most powerful hydropower project on Earth'}],
  [13.4, Tap, {head: 'Can China turn off India’s water?', sub: ''}],
  [16.4, Rows, {head: 'Two answers', rows: [['Some videos', 'YES, IT CAN', 0.1], ['China', 'NOTHING TO WORRY ABOUT', 1.8]]}],
  [20.7, Big, {k: 'BOTH ANSWERS', big: 'INCOMPLETE', sub: 'something is missing from each'}],
  [22.9, Months, {head: 'The month that actually matters', hi: true}],
  [27.0, Big, {k: 'START WITH', big: 'WHAT IS REAL', sub: ''}],
  [29.4, Big, {k: 'WORK BEGAN', big: 'JULY 2025', sub: 'on the Yarlung Tsangpo in Tibet'}],
  [32.6, Cascade, {}],
  [36.7, Big, {k: 'CAPACITY', big: '60,000+ MW', sub: 'planned'}],
  [39.6, Bars, {head: 'Yearly output, by design', items: [['New Tibet project', 1, RED, '≈ 3×'], ['Three Gorges Dam', 0.33, WATER, '1×']]}],
  [44.2, Big, {k: 'ESTIMATED PRICE', big: '$167 BN', sub: 'about 1.2 trillion yuan'}],
  [48.1, Chain, {head: 'Why there? One strange bend', mark: [760, 560, 'the bend']}],
  [51.8, 'P', P('05', 'Gyala Peri and Namcha Barwa · CC BY-SA 3.0, Wikimedia Commons', 'The river turns sharply around this mountain', 'NAMCHA BARWA')],
  [55.0, Drop, {head: 'A steep fall', fall: true}],
  [59.1, Big, {k: 'THAT FALL IS', big: 'ENERGY', sub: ''}],
  [61.5, Drop, {head: 'Tunnel through the mountain and catch the fall', tunnel: true}],
  [66.6, Big, {k: 'NOT A DRAWING ANY MORE', big: 'IT IS BEING BUILT', sub: ''}],
  [69.3, Sat, {head: 'What satellite pictures showed', sub: 'village land cleared'}],
  [73.0, Rows, {head: 'Satellite pictures, this year', rows: [['Village land', 'CLEARED', 0], ['New roads', 'VISIBLE', 0.2], ['Works to move the river', 'BY AUGUST', 1.6]]}],
  [77.8, Big, {k: 'NOW', big: 'THE BIG CLAIM', sub: ''}],
  [79.3, 'P', P('07', 'Brahmaputra at Dibrugarh, Assam · CC BY-SA 4.0, Wikimedia Commons', '“China can leave Assam dry”', 'THE CLAIM')],
  [83.0, Big, {k: 'VERDICT', big: 'HYPE', sub: 'China cannot leave Assam dry'}],
  [84.7, Chain, {head: 'The river does begin in Tibet', mark: [200, 395, 'starts here'], note: 'Most of the basin is under Chinese control'}],
  [89.4, Big, {k: 'BUT TIBET IS', big: 'HIGH AND DRY', sub: 'about 300 mm of rain a year'}],
  [91.7, Bars, {head: 'Rain in a year', items: [['Northeast India', 1, WATER, '2,300+ mm'], ['Tibet', 0.13, GOLD, '≈ 300 mm']]}],
  [95.4, Chain, {head: 'Most of Assam’s water is added inside India', rain: true, note: 'Monsoon rain and rivers from the hills'}],
  [102.4, 'P', P('14', 'Siang, Arunachal Pradesh · CC BY-SA 4.0, Wikimedia Commons', 'A dam in Tibet cannot switch off this rain', 'ARUNACHAL AND ASSAM')],
  [106.7, Big, {k: 'THE FACTS, WITHOUT THE PANIC', big: 'FOLLOW + SHARE', sub: 'Orbis Report'}],
  [110.0, Big, {k: 'BUT', big: 'THE MISSING PART', sub: 'that calm videos skip'}],
  [112.8, Months, {head: 'Not only how much in a year'}],
  [115.9, Months, {head: 'It is about WHEN', hi: true}],
  [119.8, Chain, {head: 'In dry months, upstream water matters far more', mark: [420, 460, 'upstream']}],
  [123.6, Big, {k: 'REUTERS, 2025', big: 'AN INDIAN ANALYSIS', sub: 'a government estimate'}],
  [127.3, Big, {k: 'COULD HOLD BACK OR DIVERT', big: '40 BN m³', sub: 'up to'}],
  [133.3, Months, {head: 'Dry-month flow at one key point: up to 85% lower', cut: true, hi: true, foot: 'Illustration of an estimate under certain assumptions'}],
  [139.6, Big, {k: 'AN ESTIMATE, NOT A FACT ON THE GROUND', big: 'INDIA’S OWN', sub: 'it came from India’s side'}],
  [145.8, Big, {k: 'A SECOND DANGER', big: 'THE OPPOSITE', sub: ''}],
  [148.6, 'P', P('11', 'Assam floods, 2012 · EU/ECHO, CC BY-SA 2.0', 'Not too little water, but too much', undefined, 'Archive photo, not caused by any dam')],
  [151.3, Surge, {head: 'A sudden release or damage upstream', sub: 'Arunachal gets it first'}],
  [156.4, Surge, {head: 'Strong earthquakes and landslides', sub: '', quake: true}],
  [159.2, Surge, {head: 'Chinese researchers reportedly flagged this', sub: 'an active fault beneath the site', quake: true}],
  [164.8, Big, {k: 'CHINA’S ANSWER', big: '“NO HARM”', sub: 'to the countries downstream'}],
  [170.0, Big, {k: 'MAYBE', big: 'TRUST US?', sub: 'India is being asked to trust it'}],
  [174.2, Rows, {head: 'On this river, between India and China', rows: [['Water sharing treaty', 'NOT IN PLACE', 0.3]]}],
  [178.2, Big, {k: 'THERE WAS', big: 'A SIMPLER DEAL', sub: ''}],
  [180.0, Data, {head: 'May to October', sub: 'River readings twice a day, paid for by India'}],
  [185.8, Data, {dead: true, head: 'Expired June 2023', sub: 'No data since, the government told Parliament'}],
  [192.8, Rows, {head: 'What happens next', rows: [['Renewal of the data agreement', 'REPORTED ON AGENDA', 0.4]]}],
  [195.8, Sat, {head: 'Until it is signed', sub: 'India watches the top of the river from space'}],
  [200.4, Big, {k: 'WHAT IS', big: 'INDIA DOING?', sub: ''}],
  [201.9, Rows, {head: 'Asking China for', rows: [['Transparency', 'ASKED', 0.2], ['River data', 'ASKED', 1.2]]}],
  [205.5, 'P', P('12', 'Siang river, Arunachal Pradesh · CC BY-SA 4.0, Wikimedia Commons', 'Siang Upper Multipurpose Project', 'INDIA’S PLAN, NOT YET BUILT')],
  [211.2, Surge, {head: '≈ 11,200 MW with a large reservoir', sub: 'it could store water and absorb a surge', store: true}],
  [218.7, Big, {k: 'SOUNDS LIKE', big: 'THE ANSWER?', sub: 'it is not that simple'}],
  [222.8, Rows, {head: 'Why many local people oppose it', rows: [['Land', 'UNDER WATER', 2], ['Homes', 'UNDER WATER', 2.8], ['Sacred places', 'UNDER WATER', 3.6]]}],
  [228.6, Surge, {head: 'In the same earthquake zone', sub: '', store: true, quake: true}],
  [230.6, Rows, {head: 'Where each dam stands', rows: [['India: Siang project', 'EARLY STAGE', 0.1], ['China: Tibet project', 'ALREADY BUILDING', 2.2], ['India’s debate', 'STILL ON', 4.2]]}],
  [237.3, Rows, {head: 'So, real or hype?', rows: [['China is building the dam', 'REAL', 2.6], ['It is enormous', 'REAL', 5.1], ['China can turn off the Brahmaputra', 'HYPE', 7.4], ['China could affect timing in dry months', 'RISK, NOT PROVEN', 10.3], ['India has a ready shield', 'NOT YET', 16.2]]}],
  [256.1, Big, {k: 'ORBIS VIEW', big: 'MY JUDGEMENT', sub: ''}],
  [257.5, 'P', P('09', 'Brahmaputra at Guwahati · CC BY-SA 4.0, Wikimedia Commons', 'The danger is not an empty river')],
  [259.6, Tap, {head: 'Someone else’s hand on the tap', sub: 'in the months when you need it'}],
  [264.4, Data, {dead: true, head: 'And you find out late', sub: ''}],
  [266.1, Rows, {head: 'Watch three things', rows: [['Data agreement renewed, with dry months?', '1', 1.8], ['Siang project wins local support?', '2', 5.3], ['What satellites show at the bend', '3', 8.8]]}],
  [277.6, Big, {k: 'BEFORE YOU FORWARD THE NEXT VIDEO', big: 'ASK THIS', sub: 'one question'}],
  [282.1, Rows, {head: 'Which does it mean?', rows: [['Less water in a year', '?', 0.1], ['Less water in a month', '?', 1.5]]}],
  [286.0, End, {}],
  [291.2, End, {}],
];

const AT = timing.starts as number[];
const SCN = SC.filter((s, i) => !(s[1] === End && SC[i - 1]?.[1] === End));
export const Ep11: React.FC = () => {
  const from = (i: number) => Math.round(AT[i] * F);
  const idx = (en: number) => SCN.findIndex((s) => s[0] === en);
  return (<AbsoluteFill style={{background: '#050b1a'}}>
    <FontLoader />
    {SCN.map(([a, Comp, p], i) => {
      const dur = (i + 1 < SCN.length ? from(i + 1) : EP11) - from(i);
      const C2 = Comp === 'P' ? p[0] : Comp; const props = Comp === 'P' ? p[1] : p;
      return <Sequence key={i} from={from(i)} durationInFrames={dur}><C2 {...props} len={dur / F} i={i} /></Sequence>;
    })}
    {[106.7, 218.7].map((s) => <Sequence key={s} from={from(idx(s))} durationInFrames={4 * F}><Nudge /></Sequence>)}
    {[139.6, 164.8].map((s) => <Sequence key={s} from={from(idx(s))} durationInFrames={10 * F}><Qr /></Sequence>)}
    <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 50, top: 44, width: 110, height: 110, opacity: 0.95}} />
  </AbsoluteFill>);
};
export const Ep11Thumb: React.FC = () => (
  <AbsoluteFill style={{background: '#050b1a'}}>
    <FontLoader />
    <Img src={staticFile('ep11/img/14.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.2) saturate(1.25)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,11,26,.94) 0%, rgba(5,11,26,.6) 48%, transparent 75%)'}} />
    <div style={{position: 'absolute', left: 52, top: 110, fontFamily: SANS, fontWeight: 700, fontSize: 130, lineHeight: 1.05, color: '#fff', textShadow: '0 6px 30px #000'}}>CAN CHINA<br />SHUT THE<br /><span style={{color: '#ffb347'}}>TAP?</span></div>
    <div style={{position: 'absolute', left: 56, top: 565, background: '#e53529', color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 50, padding: '12px 28px', borderRadius: 12}}>No river data since 2023</div>
    <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 36, top: 32, width: 110, height: 110}} />
  </AbsoluteFill>
);
