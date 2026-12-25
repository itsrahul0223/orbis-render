import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Label, HEAD, BODY, C, ez, pop} from './kit';

const SKY = 'linear-gradient(180deg,#17324f 0%,#4d7f9e 48%,#a9c9cf 100%)', NIGHT = 'radial-gradient(1300px 900px at 50% 40%,#17305c 0%,#060c1c 70%)';
const S: React.FC<{bg?: string; children: React.ReactNode; over?: React.ReactNode}> = ({bg = NIGHT, children, over}) => (
  <AbsoluteFill style={{background: bg}}><svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs>
      <linearGradient id="crust" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c08a55" /><stop offset="0.25" stopColor="#8e5a36" /><stop offset="1" stopColor="#4a2b1c" /></linearGradient>
      <linearGradient id="crust2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9aa06a" /><stop offset="0.25" stopColor="#6f6a48" /><stop offset="1" stopColor="#36301f" /></linearGradient>
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f9fd0" /><stop offset="1" stopColor="#0d3f6b" /></linearGradient>
      <linearGradient id="mantle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c2461f" /><stop offset="1" stopColor="#5a160c" /></linearGradient>
      <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e0a765" /><stop offset="1" stopColor="#925a2b" /></linearGradient>
    </defs>{children}</svg>{over}</AbsoluteFill>
);
const Head: React.FC<{t: number; a: string; at?: number; dark?: boolean}> = ({t, a, at = 0}) => <Label x={0} y={120} align="center" text={a} at={at} abs={t} size={80} font={HEAD} weight={700} />;
const Tx: React.FC<{x: number; y: number; s?: number; f?: string; children: React.ReactNode}> = ({x, y, s = 54, f = '#fff', children}) => <text x={x} y={y} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={s} fill={f}>{children}</text>;

/** side view: India sails toward Asia; hit=true, the sea floor is squeezed up */
export const Drift: React.FC<{t: number; d: number; hit?: boolean}> = ({t, d, hit}) => {
  const p = hit ? ez(0, d * 0.9, t) : 0, x = hit ? 760 + p * 110 : 60 + ez(0, d * 1.1, t, (v) => v) * 520, h = p * 330;
  return <S bg={SKY} over={<Head t={t} a={hit ? 'About 50 million years ago' : 'India drifts north'} />}>
    <rect y={820} width={1920} height={260} fill="url(#mantle)" />
    <rect y={600 + Math.sin(t * 2) * 4} width={1920} height={150} fill="url(#sea)" opacity={hit ? 1 - p * 0.95 : 1} />
    <rect y={735} width={1920} height={100} fill="#3b2a22" />
    {hit && <path d={`M${x + 380} 745 L${x + 440} ${700 - h * 0.45} L${x + 500} ${690 - h * 0.75} L${x + 570} ${680 - h} L${x + 640} ${690 - h * 0.7} L${x + 700} ${690 - h * 0.85} L${x + 790} 745 Z`} fill="#7f5a44" />}
    {hit && p > 0.35 && <path d={`M${x + 535} ${680 - h * 0.87} L${x + 570} ${680 - h} L${x + 607} ${686 - h * 0.85} L${x + 588} ${694 - h * 0.8} L${x + 568} ${684 - h * 0.86} L${x + 550} ${694 - h * 0.8} Z`} fill="#fff" />}
    <path d={`M${x - 1400} 575 L${x + 380} 575 Q${x + 440} 600 ${x + 470} 760 L${x + 470} 850 L${x - 1400} 850 Z`} fill="url(#crust)" />
    <path d="M1510 575 L1930 575 L1930 850 L1430 850 Q1440 640 1510 575 Z" fill="url(#crust2)" />
    <Tx x={x + (hit ? 0 : 130)} y={720} s={84}>INDIA</Tx><Tx x={1700} y={720} s={84}>ASIA</Tx>
    {!hit && <><path d={`M${x + 500} 540 h150 m-46 -34 l46 34 l-46 34`} stroke={C.amber} strokeWidth={14} fill="none" strokeLinecap="round" /><Tx x={(x + 1920) / 2 + 120} y={690} s={46}>open sea</Tx></>}
  </S>;
};
/** a plank bending between two hands of force; snaps never here */
export const Bend: React.FC<{t: number; d: number}> = ({t, d}) => { const b = ez(0, d, t, (v) => v) * 250; return <S over={<Head t={t} a="Bending... still holding" />}>
  <path d={`M360 640 Q960 ${640 - b * 2} 1560 640`} stroke="url(#wood)" strokeWidth={74} fill="none" strokeLinecap="round" />
  <path d={`M360 625 Q960 ${625 - b * 2} 1560 625`} stroke="#f3cf98" strokeWidth={8} fill="none" opacity={0.6} />
  {[1, -1].map((q) => <path key={q} transform={`translate(${960 - q * 690},640) scale(${q},1)`} d={`M${-150} 0 h${90 + b * 0.15} m-40 -36 l40 36 l-40 36`} stroke={C.amber} strokeWidth={18} fill="none" strokeLinecap="round" />)}
  <Tx x={960} y={880} s={50} f={C.amber}>energy is being stored</Tx></S>; };
/** cross-section of the locked fault under the Himalaya */
export const Fault: React.FC<{t: number; d: number; years?: boolean}> = ({t, d, years}) => {
  const p = ez(0, d, t, (v) => v), b = years ? p * 46 : 0, yr = Math.round(p * 100);
  return <S bg={SKY} over={<Head t={t} a={years ? 'The rock keeps bending' : 'The fault is locked'} />}>
    <rect y={600} width={1920} height={480} fill="url(#mantle)" />
    <path d={`M640 610 L820 ${560 - b * 0.4} L930 ${470 - b} L1010 ${500 - b} L1120 ${380 - b * 1.2} L1230 ${450 - b} L1340 ${400 - b} L1470 520 L1930 520 L1930 850 L1300 790 Z`} fill="url(#crust2)" />
    <path d={`M1085 ${418 - b * 1.2} L1120 ${380 - b * 1.2} L1162 ${404 - b * 1.2} L1140 ${430 - b * 1.2} L1118 ${412 - b * 1.2} Z M1312 ${418 - b} L1340 ${400 - b} L1376 ${434 - b} L1345 ${428 - b} Z`} fill="#fff" />
    <path d="M-10 610 L640 610 L1300 790 L1930 850 L1930 960 L1240 910 L560 800 L-10 800 Z" fill="url(#crust)" />
    <path d="M640 610 L1300 790" stroke={C.red} strokeWidth={16 + 5 * Math.sin(t * 6)} strokeLinecap="round" />
    <Tx x={300} y={725} s={62}>INDIA</Tx><Tx x={1660} y={650} s={62}>TIBET</Tx>
    <path d="M90 545 h210 m-48 -34 l48 34 l-48 34" stroke={C.amber} strokeWidth={15} fill="none" strokeLinecap="round" transform={`translate(${(t * 60) % 60},0)`} />
    {!years && <g transform="translate(970,700)"><circle r={70} fill={C.red} /><rect x={-28} y={-8} width={56} height={42} rx={7} fill="#fff" /><path d="M-17 -8 v-14 a17 17 0 0 1 34 0 v14" stroke="#fff" strokeWidth={9} fill="none" /></g>}
    {years && <><rect x={90} y={250} width={420} height={150} rx={26} fill="rgba(4,9,22,0.8)" /><Tx x={300} y={350} s={78} f={C.amber}>{`Year ${yr}`}</Tx></>}
  </S>; };
export const Scale: React.FC<{t: number; d: number}> = ({t, d}) => { const q = [0.05, d * 0.35, d * 0.62]; return <S over={<Head t={t} a="One step up = 32x the energy" />}>
  {([[330, 14, '6', C.teal], [720, 80, '7', C.amber], [1390, 330, '8', C.red]] as [number, number, string, string][]).map(([x, r, m, col], i) => { const p = pop(t, q[i]); return <g key={m} opacity={Math.min(1, p)}><circle cx={x} cy={590} r={r * p} fill={col} opacity={0.88} /><Tx x={x} y={i === 2 ? 580 : 590 + r + 80} s={i === 2 ? 92 : 58}>{`M ${m}`}</Tx>{i > 0 && <Tx x={x} y={i === 2 ? 670 : 590 + r + 146} s={i === 2 ? 62 : 46} f={i === 2 ? '#fff' : C.amber}>{i === 1 ? '32x' : '1,000x'}</Tx>}</g>; })}</S>; };
/** 1,000 dots = one M8 */
export const Thousand: React.FC<{t: number; d: number}> = ({t, d}) => { const n = Math.floor(ez(0.2, d * 0.75, t, (v) => v) * 1000), p = pop(t, d * 0.72); return <S over={<Head t={t} a="1,000 of these = one of these" />}>
  {Array.from({length: n}, (_, i) => <circle key={i} cx={130 + (i % 40) * 26} cy={270 + Math.floor(i / 40) * 25} r={8.5} fill={C.teal} />)}
  <Tx x={640} y={960 - 20} s={56} f={C.teal}>{`${n.toLocaleString('en-IN')} x M6`}</Tx>
  <Tx x={1290} y={610} s={120}>=</Tx><g opacity={Math.min(1, p)}><circle cx={1590} cy={575} r={200 * p} fill={C.red} /><Tx x={1590} y={615} s={120}>M 8</Tx></g></S>; };
/** 15 study segments along the arc, 7 ready */
export const Segments: React.FC<{t: number; d: number}> = ({t}) => { const hot = [1, 3, 4, 6, 8, 11, 13]; let k = 0; return <S over={<><Head t={t} a="7 of 15 segments: M 8.4 or bigger" /><Label x={0} y={820} align="center" text="Picture of the count, not a map of places" at={0.4} abs={t} size={36} color={C.dim} /></>}>
  {Array.from({length: 15}, (_, i) => { const x = 130 + i * 111, y = 470 + 190 * Math.sin((i + 0.5) / 15 * Math.PI), on = hot.includes(i), p = on ? pop(t, 0.5 + 0.2 * k++) : 0; return <g key={i} transform={`translate(${x + 50},${y})`}><path d="M-50 90 L-20 -30 L0 10 L22 -60 L50 90 Z" fill={on && p > 0.1 ? C.red : '#5b7196'} transform={`scale(${1 + 0.18 * p})`} /><path d="M10 -22 L22 -60 L34 -20 L22 -30 Z" fill="#fff" transform={`scale(${1 + 0.18 * p})`} /></g>; })}</S>; };
const Bld: React.FC<{x: number; y: number; n: number; w: number; a: number; col?: string}> = ({x, y, n, w, a, col = '#d8c7a8'}) => <g>{Array.from({length: n}, (_, i) => { const off = a * Math.pow((i + 1) / n, 1.4), h = 52; return <g key={i} transform={`translate(${x + off},${y - (i + 1) * h})`}><rect x={-w / 2} width={w} height={h - 3} fill={col} />{[0, 1, 2].map((q) => <rect key={q} x={-w / 2 + w * (0.12 + q * 0.29)} y={12} width={w * 0.18} height={26} fill="#33506e" />)}</g>; })}</g>;
export const Sway: React.FC<{t: number}> = ({t}) => { const g = Math.sin(t * 5); return <S bg={SKY} over={<Head t={t} a="Same rhythm = the biggest sway" />}>
  <g transform={`translate(${g * 22},0)`}><rect x={-60} y={880} width={2040} height={240} fill="url(#crust)" /><Bld x={380} y={880} n={3} w={260} a={g * 6} /><Bld x={960} y={880} n={11} w={250} a={Math.sin(t * 5 - 0.5) * (40 + 90 * ez(0, 2.5, t))} col="#e58f73" /><Bld x={1520} y={880} n={5} w={260} a={g * 9} /></g>
  <Tx x={960} y={1000} s={48}>6 to 15 floors: hit hardest in 1985</Tx></S>; };
export const Soft: React.FC<{t: number}> = ({t}) => { const g = Math.sin(t * 5) * 34; return <S bg={SKY} over={<Head t={t} a="Heavy above, weak below" />}>
  <rect y={880} width={1920} height={200} fill="url(#crust)" />
  <g transform={`translate(${g},0)`}><Bld x={960} y={720} n={8} w={620} a={g * 0.12} /></g>
  {[-280, -95, 95, 280].map((x) => <path key={x} d={`M${960 + x} 880 L${960 + x + g} 718`} stroke={C.red} strokeWidth={26} />)}
  <g fill="#2b3e58"><path d="M790 868 q6 -40 46 -44 l22 -26 h64 l28 28 q32 6 32 42 Z" /><circle cx={828} cy={868} r={17} fill="#111" /><circle cx={942} cy={868} r={17} fill="#111" /></g>
  <Tx x={1500} y={640} s={50}>walls: stiff</Tx><Tx x={1530} y={830} s={50} f="#ffd4cf">pillars only: weak</Tx></S>; };
export const Waves: React.FC<{t: number; d: number}> = ({t, d}) => { const p = ez(0, d * 0.55, t, (v) => v), s = ez(0, d * 1.1, t, (v) => v); const wave = (x1: number, y: number, amp: number, col: string, w: number) => <path d={`M260 ${y} ` + Array.from({length: Math.max(1, Math.floor((x1 - 260) / 8))}, (_, i) => `L${260 + i * 8} ${y + Math.sin(i * 0.28 - t * 12) * amp}`).join(' ')} stroke={col} strokeWidth={w} fill="none" />;
  return <S over={<Head t={t} a="Two waves, one race" />}>
    <circle cx={200} cy={580} r={46 + 10 * Math.sin(t * 8)} fill={C.red} opacity={0.9} /><Tx x={200} y={720} s={40}>quake</Tx>
    {wave(260 + p * 1290, 440, 16, C.teal, 9)}{wave(260 + s * 1290, 720, 74, C.red, 14)}
    <Tx x={700} y={375} s={48} f={C.teal}>1st: fast and light</Tx><Tx x={760} y={880} s={48} f="#ff9a94">2nd: slower, does the damage</Tx>
    <Bld x={1730} y={810} n={6} w={150} a={s > 0.97 ? Math.sin(t * 22) * 22 : p > 0.97 ? Math.sin(t * 30) * 3 : 0} /><rect x={1620} y={810} width={220} height={12} fill="#8a6a4a" /></S>; };
/** drawn phone: Settings > Safety & emergency > Earthquake alerts */
export const Phone: React.FC<{t: number; ts: number[]}> = ({t, ts}) => { const k = t >= ts[2] ? 2 : t >= ts[1] ? 1 : 0; const rows = [['Network & internet', 'Battery', 'Display', 'Settings'], ['Location', 'Notifications', 'Security', 'Safety & emergency'], ['Emergency contacts', 'Emergency SOS', 'Crisis alerts', 'Earthquake alerts']][k];
  return <S over={<>
    <div style={{position: 'absolute', left: 1120, top: 90, width: 500, height: 850, borderRadius: 60, border: '14px solid #22304a', background: '#f4f6fb', overflow: 'hidden'}}>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: '#13203a', padding: '54px 36px 20px'}}>{['Phone', 'Settings', 'Safety & emergency'][k]}</div>
      {rows.map((r, i) => { const on = i === 3, p = pop(t, ts[k] + 0.25); return <div key={k + r} style={{margin: '14px 24px', padding: '28px 26px', borderRadius: 24, fontFamily: BODY, fontWeight: 600, fontSize: 34, color: on ? '#fff' : '#51607c', background: on ? '#1769e0' : '#e4e9f3', transform: on ? `scale(${1 + 0.05 * p})` : undefined, display: 'flex', justifyContent: 'space-between'}}>{r}{on && k === 2 && <span style={{width: 74, height: 38, borderRadius: 20, background: '#4ADE80', position: 'relative'}}><i style={{position: 'absolute', right: 4, top: 4, width: 30, height: 30, borderRadius: 15, background: '#fff'}} /></span>}</div>; })}
    </div>
    {['1. Settings', '2. Safety & emergency', '3. Earthquake alerts'].map((a, i) => t >= ts[i] - 0.05 && <div key={a} style={{position: 'absolute', left: 150, top: 300 + i * 150, fontFamily: HEAD, fontWeight: 700, fontSize: 74, color: i === k ? C.amber : C.ice, opacity: ez(ts[i], ts[i] + 0.25, t)}}>{a}</div>)}
    <Label x={150} y={800} text="Android. Names can differ a little by phone." at={0.5} abs={t} size={36} color={C.dim} /></>}><g /></S>; };
/** drawn phone alert, labelled as an illustration */
export const Alert: React.FC<{t: number}> = ({t}) => { const j = Math.sin(t * 60) * (t % 1.2 < 0.5 ? 9 : 0), p = pop(t, 0.35); return <S over={<>
  <div style={{position: 'absolute', left: 710 + j, top: 90, width: 500, height: 850, borderRadius: 60, border: '14px solid #22304a', background: 'linear-gradient(180deg,#101b33,#2a1020)', overflow: 'hidden', textAlign: 'center', fontFamily: HEAD, color: '#fff'}}>
    <div style={{fontSize: 96, fontWeight: 700, marginTop: 90}}>8:46</div>
    <div style={{margin: '50px 26px', padding: '40px 20px', borderRadius: 34, background: C.red, transform: `scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p)}}><div style={{fontSize: 58, fontWeight: 700, lineHeight: 1.05}}>Earthquake detected</div><div style={{fontFamily: BODY, fontWeight: 600, fontSize: 38, marginTop: 22}}>Drop, cover, hold on</div></div>
  </div>
  <Label x={1290} y={480} text="Illustration of an alert" at={0.4} abs={t} size={38} color={C.dim} /></>}>{[0, 1, 2].map((i) => <circle key={i} cx={960} cy={520} r={330 + ((t * 260 + i * 170) % 510)} fill="none" stroke={C.red} strokeWidth={7} opacity={0.5 * (1 - ((t * 260 + i * 170) % 510) / 510)} />)}</S>; };
