import React from 'react';
import {AbsoluteFill, Img, Audio, staticFile, useCurrentFrame, Sequence, OffthreadVideo, random} from 'remotion';
import {Fonts, Logo, Captions, Vignette, SubPill, QrAd, Label, SENT, FPS, ez, pop, C, HEAD, BODY, W, H} from './kit';

const N = SENT.length;
export const ST11_FRAMES = Math.ceil((SENT[N - 1][2] + 3) * FPS);
const dur = (i: number) => (i + 1 < N ? SENT[i + 1][1] : SENT[i][2] + 3) - SENT[i][1];
const lin = (x: number) => x;
const Title: React.FC<{text?: string; sub?: string; credit?: string; t: number}> = ({text, sub, credit, t}) => (
  <>
    {text && <AbsoluteFill style={{background: 'linear-gradient(105deg, rgba(4,9,22,0.88) 0%, rgba(4,9,22,0.5) 34%, transparent 58%)'}} />}
    {text && <div style={{position: 'absolute', left: 90, top: 180, maxWidth: 860, opacity: ez(0.15, 0.6, t)}}>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 82, lineHeight: 1.08, color: C.ice, textShadow: '0 4px 24px #000'}}>{text}</div>
      {sub && <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 42, color: C.amber, marginTop: 18, textShadow: '0 3px 16px #000'}}>{sub}</div>}
    </div>}
    {credit && <div style={{position: 'absolute', right: 60, top: 40, fontFamily: BODY, fontSize: 24, color: '#fff', background: 'rgba(3,7,18,0.62)', padding: '6px 14px', borderRadius: 10}}>{credit}</div>}
  </>
);
const V: React.FC<{n: string; t: number; text?: string; sub?: string; credit?: string; from?: number}> = ({n, t, from = 0, ...p}) => (
  <AbsoluteFill style={{background: '#000'}}><OffthreadVideo src={staticFile(`st11/clips/${n}.mp4`)} startFrom={Math.round(from * FPS)} muted style={{width: W, height: H, objectFit: 'cover'}} /><Title t={t} {...p} /></AbsoluteFill>
);
const P: React.FC<{n: string; t: number; text?: string; sub?: string; credit?: string; fit?: 'cover' | 'contain'; pos?: string; out?: boolean; z?: number}> = ({n, t, z = 1, fit = 'cover', pos = '50% 50%', out, ...p}) => (
  <AbsoluteFill style={{background: '#04070F'}}>
    {fit === 'contain' && <Img src={staticFile(`st11/img/${n}.jpg`)} style={{position: 'absolute', width: W, height: H, objectFit: 'cover', filter: 'blur(40px) brightness(0.45)', transform: 'scale(1.15)'}} />}
    <Img src={staticFile(`st11/img/${n}.jpg`)} style={{width: W, height: H, objectFit: fit, objectPosition: pos, transformOrigin: pos, transform: `scale(${out ? 1.14 - 0.012 * t : z * (1.02 + 0.014 * t)})`}} />
    <Title t={t} {...p} />
  </AbsoluteFill>
);

const SNOW = Array.from({length: 60}, (_, i) => ({x: random('sx' + i) * W, y: random('sy' + i) * H, r: 1.5 + random('sr' + i) * 3.5, v: 24 + random('sv' + i) * 40, p: random('sp' + i) * 6}));
export const Stage: React.FC<{t: number; children?: React.ReactNode; svg?: React.ReactNode; warm?: boolean; dark?: boolean}> = ({t, children, svg, warm, dark}) => (
  <AbsoluteFill style={{overflow: 'hidden', background: dark ? 'radial-gradient(1100px 700px at 50% 55%, #0d1430, #02040a 75%)' : warm ? 'radial-gradient(1300px 900px at 50% 50%, #8a3b12, #3a1208 60%, #160504)' : 'radial-gradient(1300px 900px at 50% 46%, #1f5a6e, #0f2f42 55%, #050f18)'}}>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {!dark && Array.from({length: 7}, (_, i) => <circle key={i} cx={(random('bo' + i) * W + t * 9) % W} cy={random('bp' + i) * H} r={70 + random('bq' + i) * 130} fill={warm ? '#ffb45c' : '#9fe0ea'} opacity={0.06} />)}
      {!warm && !dark && SNOW.map((s, i) => <circle key={i} cx={s.x + Math.sin(t + s.p) * 14} cy={(s.y + t * s.v) % H} r={s.r} fill="#fff" opacity={0.35} />)}
      {svg}
    </svg>{children}
  </AbsoluteFill>
);
export const Big: React.FC<{t: number; top?: string; big: string; size?: number; color?: string; warm?: boolean; svg?: React.ReactNode}> = ({t, top, big, size = 170, color = C.amber, warm, svg}) => (
  <Stage t={t} warm={warm} svg={svg}>
    {top && <Label x={0} y={290} align="center" text={top} at={0} abs={t + 0.2} size={62} />}
    <div style={{position: 'absolute', left: 0, right: 0, top: 410, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: size, color, transform: `scale(${0.7 + 0.3 * pop(t, 0.05)})`, opacity: ez(0, 0.25, t), textShadow: `0 0 60px ${color}66`}}>{big}</div>
  </Stage>
);
export const T: React.FC<{t: number; a: string; b?: string; at?: number; y?: number; col?: string}> = ({t, a, b, at = 0, y = 110, col = C.ice}) => <><Label x={0} y={y} align="center" text={a} at={at} abs={t + 0.15} size={82} font={HEAD} color={col} />{b && <Label x={0} y={y + 104} align="center" text={b} at={at + 0.3} abs={t} size={44} color={C.amber} />}</>;
const X: React.FC<{x: number; y: number; r: number; p: number}> = ({x, y, r, p}) => p > 0 ? <g transform={`translate(${x},${y}) scale(${p})`} stroke={C.red} strokeWidth={26} strokeLinecap="round"><path d={`M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`} /></g> : null;
export const Txt: React.FC<{x: number; y: number; s?: number; c?: string; children: React.ReactNode; f?: string; o?: number}> = ({x, y, s = 44, c = C.ice, children, f = 'IN', o = 1}) => <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight={700} fill={c} opacity={o} fontFamily={`${f},sans-serif`}>{children}</text>;

// ---- atoms: carbon = dark grey, oxygen = red, always ----
export const At: React.FC<{x: number; y: number; k: 'C' | 'O'; r?: number; l?: boolean}> = ({x, y, k, r = 60, l = true}) => <g transform={`translate(${x},${y})`}><circle r={r} fill={k === 'C' ? '#4a5160' : '#e5483f'} stroke={k === 'C' ? '#9aa5b8' : '#ffb0a6'} strokeWidth={r * 0.08} /><circle cx={-r * 0.32} cy={-r * 0.36} r={r * 0.22} fill="#fff" opacity={0.35} />{l && <text y={r * 0.36} textAnchor="middle" fontSize={r} fontWeight={700} fill="#fff" fontFamily="CD,sans-serif">{k}</text>}</g>;
export const Mol: React.FC<{x: number; y: number; k: 'CO' | 'O2' | 'CO2'; r?: number; a?: number; o?: number; l?: boolean}> = ({x, y, k, r = 60, a = 0, o = 1, l = true}) => o <= 0 ? null : <g opacity={o} transform={`translate(${x},${y}) rotate(${a})`}>{k === 'CO' ? <><At x={r * 0.72} y={0} k="O" r={r * 0.92} l={l} /><At x={-r * 0.72} y={0} k="C" r={r} l={l} /></> : k === 'O2' ? <><At x={-r * 0.7} y={0} k="O" r={r} l={l} /><At x={r * 0.7} y={0} k="O" r={r} l={l} /></> : <><At x={-r * 1.45} y={0} k="O" r={r * 0.92} l={l} /><At x={r * 1.45} y={0} k="O" r={r * 0.92} l={l} /><At x={0} y={0} k="C" r={r} l={l} /></>}</g>;

/** clay angithi with glowing coal. base centre at 0,0, about 170 tall */
const Angithi: React.FC<{x: number; y: number; s?: number; t: number; on?: number}> = ({x, y, s = 1, t, on = 1}) => { const g = on * (0.8 + 0.2 * Math.sin(t * 3.1) * Math.sin(t * 1.7)); return (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={-150} rx={230} ry={170} fill="#ff7a2b" opacity={0.2 * g} /><ellipse cx={0} cy={-150} rx={140} ry={100} fill="#ffb055" opacity={0.22 * g} />
    <path d="M-92 -120 L-66 0 H66 L92 -120Z" fill="#8a4a2c" /><path d="M-92 -120 L-66 0 H-20 L-40 -120Z" fill="#a65d39" /><path d="M-28 -12 V-44 Q0 -70 28 -44 V-12Z" fill="#2a0f07" /><path d="M-20 -12 V-40 Q0 -58 20 -40 V-12Z" fill="#ff8a35" opacity={g} />
    <ellipse cx={0} cy={-120} rx={96} ry={24} fill="#5c2d18" />
    {[[-56, -128], [-22, -140], [16, -136], [52, -128], [-38, -118], [0, -120], [36, -116]].map(([a, b], i) => <g key={i}><path transform={`translate(${a},${b}) rotate(${i * 40})`} d="M-22 -8 L-6 -20 L18 -12 L22 8 L4 18 L-18 12Z" fill="#30262a" /><path transform={`translate(${a},${b}) rotate(${i * 40}) scale(0.8)`} d="M-22 -8 L-6 -20 L18 -12 L22 8 L4 18 L-18 12Z" fill={i % 2 ? '#ff5a26' : '#ff9a3c'} opacity={g * (0.65 + 0.35 * Math.sin(t * 2.6 + i * 2))} /></g>)}
  </g>); };

/** the family of this video: father (mustard), mother (rose), child (teal). heads at 0,0 */
const FAM = [{sk: '#c98a5e', h: '#1f1a22', c: '#F2B233', s: 1}, {sk: '#d39a6c', h: '#2a1a20', c: '#E2607A', s: 0.95}, {sk: '#d9a577', h: '#1f1a22', c: '#17B8A6', s: 0.76}];
const Head: React.FC<{i: number; face?: 'sleep' | 'calm' | 'pain'}> = ({i, face = 'calm'}) => { const f = FAM[i]; return <g>
  {i === 1 && <path d="M-60 -10 Q-70 80 -44 96 H44 Q70 80 60 -10Z" fill={f.h} />}
  <circle cx={-56} cy={4} r={11} fill={f.sk} /><circle cx={56} cy={4} r={11} fill={f.sk} /><ellipse rx={56} ry={62} fill={f.sk} /><path d="M-58 -4 Q-62 -70 0 -72 Q62 -70 58 -4 Q40 -36 0 -34 Q-40 -36 -58 -4Z" fill={f.h} />{i === 1 && <circle cx={0} cy={-18} r={5} fill="#c43d4b" />}
  {face === 'sleep' && <><path d="M-34 6 Q-22 16 -10 6 M10 6 Q22 16 34 6" stroke="#1b2140" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-10 34 Q0 40 10 34" stroke="#1b2140" strokeWidth={5} fill="none" strokeLinecap="round" /></>}
  {face === 'calm' && <><circle cx={-20} cy={6} r={6} fill="#1b2140" /><circle cx={20} cy={6} r={6} fill="#1b2140" /><path d="M-14 32 Q0 44 14 32" stroke="#1b2140" strokeWidth={5} fill="none" strokeLinecap="round" /></>}
  {face === 'pain' && <><path d="M-32 2 L-12 10 M32 2 L12 10 M-30 -12 L-12 -4 M30 -12 L12 -4" stroke="#1b2140" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-14 38 Q0 26 14 38" stroke="#1b2140" strokeWidth={5} fill="none" strokeLinecap="round" /></>}
</g>; };
/** standing family member, feet at 0,0, about 560 tall. hold = hands on the head, walk = stepping */
const Stand: React.FC<{i: number; x: number; y: number; s?: number; t: number; face?: 'sleep' | 'calm' | 'pain'; hold?: boolean; walk?: boolean; rot?: number}> = ({i, x, y, s = 1, t, face = 'calm', hold, walk, rot = 0}) => { const f = FAM[i], w = walk ? Math.sin(t * 7 + i) * 22 : 0; const arm = (l: number) => hold ? <path d={`M${l * 66} -330 L${l * 128} -400 L${l * 54} -462`} stroke={f.c} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <g transform={`translate(${l * 66},-338) rotate(${l * -10 + l * w})`}><rect x={-20} y={-6} width={40} height={170} rx={20} fill={f.c} /><circle cy={172} r={18} fill={f.sk} /></g>; return (
  <g transform={`translate(${x},${y}) scale(${s * f.s}) rotate(${rot})`}><ellipse cy={4} rx={110} ry={14} fill="#000" opacity={0.3} />
    {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 28},-190) rotate(${l * w})`}><rect x={-24} y={0} width={48} height={180} rx={20} fill="#27324f" /><rect x={-26} y={166} width={62} height={24} rx={12} fill="#10182c" /></g>)}
    {!hold && arm(-1)}{!hold && arm(1)}
    <path d="M-76 -330 Q-70 -370 0 -372 Q70 -370 76 -330 L66 -170 Q0 -156 -66 -170Z" fill={f.c} />{i === 1 && <path d="M-66 -340 L40 -170 L70 -174 L-30 -368Z" fill="#fff" opacity={0.35} />}
    <rect x={-20} y={-394} width={40} height={36} fill={f.sk} /><g transform="translate(0,-440)"><Head i={i} face={face} /></g>
    {hold && arm(-1)}{hold && arm(1)}{hold && [-1, 1].map((l) => <circle key={l} cx={l * 50} cy={-466} r={19} fill={f.sk} />)}
  </g>); };
/** one sleeping person in side bed, close-up */
const Sleeper: React.FC<{t: number; x?: number; y?: number; s?: number}> = ({t, x = 0, y = 0, s = 1}) => { const b = Math.sin(t * 1.6) * 12; return <g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-620} y={110} width={1240} height={90} rx={20} fill="#6b4024" /><rect x={-600} y={200} width={40} height={120} fill="#4c2c17" /><rect x={560} y={200} width={40} height={120} fill="#4c2c17" /><rect x={-600} y={30} width={1200} height={90} rx={30} fill="#d9e0ec" /><rect x={-590} y={-60} width={320} height={120} rx={54} fill="#f2f5fb" />
  <g transform="translate(-420,-70) rotate(-78)"><Head i={0} face="sleep" /></g>
  <path d={`M-330 118 Q-340 ${-60 - b} -190 ${-110 - b} Q60 ${-130 - b * 0.7} 260 -70 T600 30 V118Z`} fill="#a33a4e" />{[-160, 20, 200, 380].map((a, i) => <path key={a} d={`M${a} ${-108 - b + i * 28} Q${a - 26} 10 ${a + 4} 118`} stroke="#7d2939" strokeWidth={12} fill="none" />)}
</g>; };

const RS = Array.from({length: 46}, (_, i) => ({x: 300 + random('gx' + i) * 1320, y: 260 + random('gy' + i) * 560, p: random('gp' + i) * 6, a: random('ga' + i) * 360}));
/** the one room of this video, cut open: window left, bed centre, angithi, door right */
const Room: React.FC<{t: number; gas?: number; o2?: number; open?: number; lit?: number; asleep?: boolean; awake?: boolean; on?: number; svg?: React.ReactNode; children?: React.ReactNode; z?: number; cx?: number; cy?: number; ghost?: number; fam?: boolean; coal?: boolean}> = ({t, gas = 0, o2 = 0, open = 0, lit = 1, on = 1, svg, children, z = 1, cx = 960, cy = 600, ghost = 1, fam = true, coal = true, awake}) => (
  <AbsoluteFill style={{background: 'linear-gradient(#0a1c33, #12344a)', overflow: 'hidden'}}><svg width={W} height={H}><g transform={`translate(${cx},${cy}) scale(${z}) translate(${-cx},${-cy})`}>
    {SNOW.map((s, i) => <circle key={i} cx={s.x + Math.sin(t + s.p) * 14} cy={(s.y + t * s.v) % H} r={s.r} fill="#fff" opacity={0.6} />)}
    <rect x={-200} y={930} width={2400} height={300} fill="#dbe8f2" /><path d="M150 230 L960 40 L1770 230Z" fill="#4c2c26" /><path d="M150 230 L960 40 L1770 230" fill="none" stroke="#eaf3fa" strokeWidth={24} strokeLinejoin="round" strokeLinecap="round" />
    <rect x={220} y={210} width={1480} height={730} fill="#5a3527" /><rect x={256} y={240} width={1408} height={690} fill="#8a4b36" />
    <defs><radialGradient id="rw" cx="0.74" cy="0.86" r="0.95"><stop offset="0" stopColor="#ffb45c" /><stop offset="0.5" stopColor="#c8633a" stopOpacity="0.75" /><stop offset="1" stopColor="#4c2030" stopOpacity="0.8" /></radialGradient></defs>
    <rect x={256} y={240} width={1408} height={690} fill="url(#rw)" opacity={lit * (0.92 + 0.08 * Math.sin(t * 3))} /><rect x={256} y={240} width={1408} height={690} fill="#0b0f22" opacity={0.72 * (1 - lit)} /><rect x={256} y={880} width={1408} height={50} fill="#4a2618" />
    <g transform="translate(350,330)"><rect width={290} height={270} fill="#123a5c" /><circle cx={215} cy={70} r={30} fill="#eef4ff" />{Array.from({length: 14}, (_, i) => <circle key={i} cx={random('wa' + i) * 290} cy={(random('wb' + i) * 270 + t * 40) % 270} r={3.5} fill="#fff" />)}<g><rect x={0} y={0} width={145 * (1 - open * 0.82)} height={270} fill="#a7d3ea" fillOpacity={0.35} stroke="#3d2015" strokeWidth={14} /><rect x={145 + 145 * open * 0.82} y={0} width={145 * (1 - open * 0.82)} height={270} fill="#a7d3ea" fillOpacity={0.35} stroke="#3d2015" strokeWidth={14} /></g><rect x={-10} y={-10} width={310} height={290} fill="none" stroke="#3d2015" strokeWidth={22} /></g>
    <g transform="translate(1440,500)"><rect width={190} height={430} fill="#3d2015" /><rect x={12} y={12} width={166} height={418} fill="#7a4524" /><rect x={36} y={44} width={118} height={150} fill="#8e5530" /><rect x={36} y={226} width={118} height={170} fill="#8e5530" /><circle cx={30} cy={222} r={11} fill="#e9d9a6" /></g>
    {fam && <g transform="translate(860,760)"><rect x={-270} y={60} width={560} height={40} rx={12} fill="#6b4024" /><rect x={-260} y={96} width={26} height={74} fill="#4c2c17" /><rect x={254} y={96} width={26} height={74} fill="#4c2c17" /><rect x={-264} y={-120} width={548} height={190} rx={26} fill="#e6ebf4" /><rect x={-250} y={-150} width={520} height={86} rx={36} fill="#fff" />
      {[[-165, 0], [160, 1], [2, 2]].map(([a, i]) => <g key={i} transform={`translate(${a},-104) scale(${0.84 * FAM[i].s})`}><Head i={i} face={awake ? 'calm' : 'sleep'} /></g>)}
      <path d={`M-280 72 V${-44 + Math.sin(t * 1.6) * 4} Q-160 ${-74 + Math.sin(t * 1.6) * 7} 0 ${-50 + Math.sin(t * 1.6) * 5} T300 -44 V72Z`} fill="#3f5fa8" />{[-190, -70, 50, 170].map((a) => <path key={a} d={`M${a} -52 V70`} stroke="#e6b13a" strokeWidth={9} />)}</g>}
    {coal && <Angithi x={1290} y={928} s={0.95} t={t} on={on} />}
    {RS.slice(0, Math.round(o2)).map((m, i) => <Mol key={'o' + i} k="O2" x={m.x + Math.sin(t + m.p) * 16} y={m.y + Math.cos(t * 0.8 + m.p) * 16} a={m.a + t * 12} r={17} l={false} />)}
    {RS.slice(0, Math.round(gas)).map((m, i) => <Mol key={'g' + i} k="CO" x={m.x + 22 + Math.sin(t * 0.9 + m.p) * 18} y={m.y + 20 + Math.cos(t * 0.7 + m.p) * 18} a={m.a + t * 14} r={21} o={ghost} l={false} />)}
    {svg}</g></svg>{children}</AbsoluteFill>
);
const Ring: React.FC<{x: number; y: number; rx: number; ry: number; p: number; c?: string}> = ({x, y, rx, ry, p, c = C.amber}) => p > 0.02 ? <ellipse cx={x} cy={y} rx={rx * (1.3 - 0.3 * p)} ry={ry * (1.3 - 0.3 * p)} fill="none" stroke={c} strokeWidth={12} opacity={Math.min(1, p)} /> : null;
const TB: React.FC<{t: number; a: string; at?: number; col?: string; y?: number}> = ({t, a, at = 0, col = C.ice, y = 60}) => <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', opacity: ez(at, at + 0.3, t + 0.12)}}><span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 74, color: col, background: 'rgba(5,12,24,0.78)', padding: '8px 36px 14px', borderRadius: 26}}>{a}</span></div>;

// ---- scenes ----
const Shut: React.FC<{t: number}> = ({t}) => { const D = dur(1), a = D * 0.33, b = D * 0.64, k = t < a ? 0 : t < b ? 1 : 2; return <Room t={t} svg={<><Ring x={1535} y={715} rx={150} ry={250} p={k === 0 ? pop(t, 0.1) : 0} /><Ring x={495} y={465} rx={215} ry={195} p={k === 1 ? pop(t, a) : 0} /><Ring x={1290} y={850} rx={150} ry={130} p={k === 2 ? pop(t, b) : 0} /></>}><TB t={t} a={['Door: shut', 'Window: shut', 'Coal: glowing'][k]} /></Room>; };
const Sleep: React.FC<{t: number}> = ({t}) => <Room t={t} lit={1 - 0.45 * ez(0, 1, t)} z={1 + 0.35 * ez(0, 2, t)} cx={870} cy={740} svg={[0, 1, 2].map((i) => { const p = (t * 0.45 + i / 3) % 1; return <text key={i} x={1010 + p * 90} y={610 - p * 170} fontSize={40 + p * 40} fontWeight={700} fontFamily="CD" fill="#fff" opacity={Math.sin(p * Math.PI)}>Z</text>; })} />;
const Morning: React.FC<{t: number}> = ({t}) => <AbsoluteFill style={{background: 'linear-gradient(#35567f, #f0a36b 62%, #ffd9a0)'}}><svg width={W} height={H}><circle cx={1500} cy={640 - 90 * ez(0, 3, t)} r={90} fill="#fff1c9" /><circle cx={1500} cy={640 - 90 * ez(0, 3, t)} r={210} fill="#fff1c9" opacity={0.25} /><rect y={860} width={W} height={220} fill="#cfd9e4" />
  <path d="M300 430 L760 190 L1220 430Z" fill="#4c2c26" /><path d="M300 430 L760 190 L1220 430" fill="none" stroke="#f4f8fc" strokeWidth={22} strokeLinecap="round" /><rect x={360} y={425} width={800} height={455} fill="#b5694a" /><rect x={450} y={520} width={190} height={170} fill="#2a2233" stroke="#3d2015" strokeWidth={16} /><path d="M545 520 V690" stroke="#3d2015" strokeWidth={12} /><rect x={850} y={540} width={200} height={340} fill="#7a4524" stroke="#3d2015" strokeWidth={16} /><circle cx={880} cy={715} r={11} fill="#e9d9a6" />
  <g transform="translate(985,885)"><rect x={-60} y={-24} width={120} height={36} rx={18} fill="#f7f3e8" stroke="#8a8577" strokeWidth={4} /><path d="M-30 -14 H34 M-30 -2 H20" stroke="#8a8577" strokeWidth={4} /></g><g transform="translate(1110,890)"><path d="M-34 0 L-28 -84 H28 L34 0Z" fill="#fff" stroke="#6f9ed0" strokeWidth={5} /><rect x={-28} y={-58} width={56} height={26} fill="#5a8fd0" /></g></svg><TB t={t} a="Morning. The door stays shut." /></AbsoluteFill>;
const Three: React.FC<{t: number; at: number[]; n: string[]; ic: React.ReactNode[]; x?: boolean; title?: string; warm?: boolean}> = ({t, at, n, ic, x, title, warm}) => <Stage t={t} warm={warm} svg={ic.map((c, i) => { const X0 = 960 + (i - (ic.length - 1) / 2) * 540, p = pop(t, at[i]); return <g key={i} transform={`translate(${X0},530) scale(${p})`}><circle r={200} fill="#08202e" stroke="#4fb6c8" strokeWidth={6} />{c}{x && <X x={0} y={0} r={110} p={pop(t, at[i] + 0.35)} />}<Txt x={0} y={300} s={62}>{n[i]}</Txt></g>; })}>{title && <T t={t} a={title} y={90} />}</Stage>;
const Smoke = <g fill="none" stroke="#c9d3df" strokeWidth={26} strokeLinecap="round"><path d="M-60 110 Q-110 40 -50 0 T-60 -110" /><path d="M10 110 Q-40 40 20 0 T10 -110" /><path d="M80 110 Q30 40 90 0 T80 -110" /></g>;
const Nose = <path d="M-10 -110 Q20 -20 70 40 Q86 90 30 92 Q10 110 -24 92 Q-70 100 -66 56" fill="none" stroke="#e8b48c" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />;
const Speaker = <g><path d="M-100 -40 H-50 L10 -96 V96 L-50 40 H-100Z" fill="#e9eefb" /><path d="M50 -50 Q86 0 50 50 M86 -86 Q146 0 86 86" fill="none" stroke="#e9eefb" strokeWidth={18} strokeLinecap="round" /></g>;
const RuleCard: React.FC<{t: number; at: number; title: string; fam?: boolean}> = ({t, at, title, fam}) => <Stage t={t} svg={<>{[1, 2, 3].map((n, i) => <g key={n} transform={`translate(${510 + i * 450},${fam ? 440 : 560}) scale(${pop(t, at + i * 0.28)})`}><rect x={-160} y={-180} width={320} height={360} rx={44} fill="#08202e" stroke={C.amber} strokeWidth={8} /><Txt x={0} y={86} s={250} c={C.amber} f="CD">{n}</Txt></g>)}{fam && [0, 1, 2].map((i) => <Stand key={i} i={i} x={790 + [0, 340, 170][i]} y={958} s={0.52} t={t} />)}</>}><T t={t} a={title} y={70} /></Stage>;
const Man: React.FC<{x: number; y: number; c: string}> = ({x, y, c}) => <g transform={`translate(${x},${y})`} fill={c}><circle cy={-36} r={18} /><path d="M-26 42 V0 Q-26 -16 0 -16 Q26 -16 26 0 V42Z" /></g>;
const Count: React.FC<{t: number; m: 0 | 1 | 2}> = ({t, m}) => { const n = [56, 53, 44][m], col = ['#e9eefb', '#6fc3ff', '#ff8a3c'][m], D = dur(9 + m), p = ez(0.05, D * 0.32, t, lin); return <Stage t={t} svg={Array.from({length: 56}, (_, i) => { const on = m === 0 ? i < 56 * p : i < n && i < n * p * 1.02; return <Man key={i} x={880 + (i % 8) * 116} y={225 + Math.floor(i / 8) * 100} c={on ? col : m === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.22)'} />; })}><div style={{position: 'absolute', left: 120, top: 290, width: 680}}><div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 300, lineHeight: 1, color: col}}>{Math.round(n * p)}</div><div style={{fontFamily: BODY, fontWeight: 700, fontSize: 54, color: C.ice, marginTop: 18}}>{['deaths in fifteen years', 'of 56 died in winter', 'of 56: coal or wood, burnt to warm a room'][m]}</div><div style={{fontFamily: BODY, fontWeight: 600, fontSize: 26, color: '#a9c8d2', marginTop: 26}}>AIIMS New Delhi autopsy records, J Family Med Prim Care, 2024</div></div></Stage>; };
export const Join: React.FC<{t: number; one?: boolean; D: number}> = ({t, one, D}) => { const p = ez(D * 0.35, D * 0.72, t), q = one ? ez(0.1, D * 0.4, t) : 0; return <Stage t={t} warm={one} svg={<g><At x={960} y={570} k="C" r={150} /><At x={300 + (740 - 300) * p} y={570} k="O" r={136} />{!one ? <At x={1620 - (1620 - 1180) * p} y={570} k="O" r={136} /> : <g opacity={0.8} transform="translate(1180,570)"><circle r={136} fill="none" stroke="#ffd9bd" strokeWidth={8} strokeDasharray="28 20" transform={`rotate(${t * 20})`} /><Txt x={0} y={34} s={96} c="#ffd9bd" o={q}>?</Txt></g>}</g>}><T t={t} a={one ? 'Not enough air: only one oxygen' : 'Plenty of air: two oxygen atoms'} y={90} /><Label x={0} y={790} align="center" text={one ? 'One seat stays empty' : '1 carbon + 2 oxygen'} at={D * 0.7} abs={t} size={54} color={C.amber} /></Stage>; };
const Exhale: React.FC<{t: number}> = ({t}) => <Stage t={t} svg={<><g transform="translate(470,640) scale(2.6)"><path d="M-110 170 Q-100 90 0 86 Q100 90 110 170Z" fill="#F2B233" /><rect x={-22} y={48} width={44} height={50} fill="#c98a5e" /><Head i={0} face="calm" /></g>{Array.from({length: 4}, (_, i) => { const p = (t * 0.35 + i / 4) % 1; return <Mol key={i} k="CO2" x={650 + p * 1100} y={730 - p * 260 + Math.sin(i * 2 + t) * 60} a={Math.sin(t + i) * 24} r={40} o={Math.sin(p * Math.PI)} />; })}</>}><T t={t} a="Carbon dioxide (CO₂)" b="The gas you breathe out" y={70} /></Stage>;
const Short: React.FC<{t: number}> = ({t}) => { const p = ez(0.2, dur(16) * 0.85, t, lin); return <Room t={t} o2={34 * (1 - p * 0.88)} on={1 - 0.35 * p} svg={<g transform="translate(1750,300)"><rect x={-34} y={0} width={68} height={560} rx={34} fill="#08202e" stroke="#e9eefb" strokeWidth={8} /><rect x={-22} y={12 + 536 * p * 0.8} width={44} height={536 * (1 - p * 0.8)} rx={22} fill="#e5483f" /></g>}><TB t={t} a="Closed room: oxygen runs low" /></Room>; };
export const IsCO: React.FC<{t: number}> = ({t}) => <Stage t={t} warm svg={<g transform={`scale(1)`}><Mol k="CO" x={960} y={590} r={190 * pop(t, 0)} a={Math.sin(t) * 5} /></g>}><T t={t} a="Carbon monoxide (CO)" y={100} /></Stage>;
export const Versus: React.FC<{t: number; D: number}> = ({t, D}) => { const k = D * 0.45; return <Stage t={t} svg={<><rect x={960} width={960} height={H} fill="#6e1016" opacity={0.75 * ez(k, k + 0.4, t)} /><Mol k="CO2" x={480} y={540} r={112} /><g opacity={ez(0.2, 0.6, t)}><Mol k="CO" x={1390} y={540} r={125} /><circle cx={1640} cy={540} r={100} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="24 18" /></g><Txt x={480} y={790} s={58}>You breathe this out</Txt><Txt x={1440} y={790} s={76} c="#ff9aa3" f="CD" o={ez(k, k + 0.3, t)}>Deadly</Txt></>}><T t={t} a="One missing atom" y={90} /></Stage>; };
const NoTrace: React.FC<{t: number}> = ({t}) => { const D = dur(20); return <Three t={t} at={[0, D * 0.48]} n={['No colour', 'No smell']} x title="Carbon monoxide" ic={[<g><path d="M-40 -120 H40 V-60 Q96 -20 96 60 Q96 116 40 116 H-40 Q-96 116 -96 60 Q-96 -20 -40 -60Z" fill="#cfefff" fillOpacity={0.14} stroke="#e9eefb" strokeWidth={12} /></g>, Nose]} />; };
/** red cell with four seats */
export const Cell: React.FC<{x: number; y: number; s?: number; k?: ('O2' | 'CO' | null)[]; a?: number}> = ({x, y, s = 1, k = [], a = 0}) => <g transform={`translate(${x},${y}) scale(${s}) rotate(${a})`}><ellipse rx={150} ry={118} fill="#b3202c" /><ellipse rx={150} ry={118} fill="none" stroke="#ff6d6d" strokeWidth={10} /><ellipse rx={82} ry={56} fill="#8d141f" />{[[-86, -40], [86, -40], [-60, 62], [60, 62]].map(([p, q], i) => <g key={i}><circle cx={p} cy={q} r={34} fill="#5b0a12" />{k[i] && <Mol k={k[i] as 'O2'} x={p} y={q} r={24} l={false} a={i * 30} />}</g>)}</g>;
const Circ: React.FC<{n: string; x: number; y: number; r: number; l: string; pos?: string}> = ({n, x, y, r, l, pos = '50% 50%'}) => <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2}}><Img src={staticFile(`st11/img/${n}.jpg`)} style={{width: r * 2, height: r * 2, objectFit: 'cover', objectPosition: pos, borderRadius: '50%', border: '8px solid #e9eefb'}} /><div style={{textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: C.ice, marginTop: 6}}>{l}</div></div>;
const Route: React.FC<{t: number}> = ({t}) => { const D = dur(23); return <Stage t={t} svg={<><path d="M500 540 C800 540 900 330 1330 330 M500 540 C800 540 900 770 1330 770" stroke="#7d1822" strokeWidth={92} fill="none" /><path d="M500 540 C800 540 900 330 1330 330 M500 540 C800 540 900 770 1330 770" stroke="#a8242f" strokeWidth={66} fill="none" />{Array.from({length: 8}, (_, i) => { const p = (t * 0.28 + i / 8) % 1, u = i % 2 ? 1 : -1, y = 540 + u * 225 * (p < 0.25 ? 0 : ez(0.25, 0.8, p, (x) => x * x * (3 - 2 * x))); return <Cell key={i} x={520 + p * 860} y={y} s={0.36} k={['O2', 'O2', 'O2', 'O2']} />; })}</>}><Circ n="lung" x={360} y={540} r={200} l="Lungs: pick up" /><div style={{opacity: ez(D * 0.4, D * 0.5, t)}}><Circ n="brain" x={1500} y={300} r={150} l="Brain" /><Circ n="heart" x={1500} y={730} r={150} l="Heart" /></div><T t={t} a="Oxygen delivery" y={50} /><div style={{position: 'absolute', left: 90, bottom: 16, fontFamily: BODY, fontSize: 20, color: '#cfe3ea'}}>Photos: John Campbell, CC BY 2.0; Wellcome Collection, CC BY 4.0; علاء, CC BY-SA 3.0</div></Stage>; };
export const Seat: React.FC<{t: number; D: number}> = ({t, D}) => { const p = ez(0.3, D * 0.6, t); return <Stage t={t} svg={<><Cell x={960} y={600} s={2.3} k={['O2', null, 'O2', 'O2']} /><Mol k="CO" x={1640 - (1640 - 1158) * p} y={300 + 208 * p} r={62} /><Mol k="O2" x={1300 + 330 * p} y={480 - 330 * Math.sin(p * 1.6) + 420 * p} r={52} o={1} a={p * 60} /></>}><T t={t} a="Carbon monoxide takes the seat" y={70} /></Stage>; };
export const Grip: React.FC<{t: number}> = ({t}) => { const D = dur(25), p = ez(0.2, D * 0.65, t); return <Stage t={t} svg={<><Mol k="O2" x={300} y={480} r={46} /><rect x={440} y={456} width={6} height={48} fill="#ffb0a6" /><Txt x={560} y={498} s={56}>1 x</Txt><Mol k="CO" x={300} y={680} r={52} /><rect x={440} y={640} width={1240 * p} height={84} rx={10} fill={C.amber} /></>}><T t={t} a="How strongly it holds on" y={70} /><div style={{position: 'absolute', left: 0, right: 90, top: 250, textAlign: 'right', fontFamily: HEAD, fontWeight: 700, fontSize: 230, color: C.amber, fontVariantNumeric: 'tabular-nums'}}>{Math.round(1 + 244 * p)}x</div><Label x={0} y={790} align="center" text="Oxygen vs carbon monoxide, on haemoglobin. Source: UK Health Security Agency" at={0.4} abs={t} size={26} color="#cfe3ea" /></Stage>; };
const Wrong: React.FC<{t: number}> = ({t}) => <AbsoluteFill style={{background: '#3d0a12', overflow: 'hidden'}}><svg width={W} height={H}><rect y={270} width={W} height={620} fill="#7d1822" /><rect y={320} width={W} height={520} fill="#a8242f" />{Array.from({length: 7}, (_, i) => <Cell key={i} x={((i * 360 + t * 230) % 2520) - 300} y={450 + (i % 3) * 130} s={1} a={Math.sin(t + i) * 10} k={['CO', 'CO', 'CO', 'CO']} />)}</svg><T t={t} a="Still running. Wrong passenger." y={90} /></AbsoluteFill>;
const Drain: React.FC<{t: number}> = ({t}) => { const p = ez(0.2, dur(27) * 0.9, t, lin); return <Stage t={t} dark svg={<><Sleeper t={t} x={760} y={680} s={1.02} />{[0, 1, 2].map((i) => { const q = (t * 0.4 + i / 3) % 1; return <circle key={i} cx={240 - q * 60} cy={500 - q * 150} r={14 + q * 26} fill="#cfe3ea" opacity={0.35 * Math.sin(q * Math.PI)} />; })}<g transform="translate(1660,290)"><rect x={-60} width={120} height={560} rx={36} fill="#08202e" stroke="#e9eefb" strokeWidth={8} /><rect x={-44} y={16 + 528 * p * 0.85} width={88} height={528 * (1 - p * 0.85)} rx={24} fill={p > 0.6 ? C.red : '#4ADE80'} /></g></>}><T t={t} a="Breathing looks normal" y={70} /><Label x={1390} y={880} text="Oxygen in the body" at={0.2} abs={t} size={40} /></Stage>; };
const NoChoke: React.FC<{t: number}> = ({t}) => <Stage t={t} dark svg={<><Sleeper t={t} x={960} y={700} s={1.2} /><g transform={`translate(1500,330) scale(${pop(t, 0.3)})`}><path d="M-80 60 Q-70 40 -66 -10 Q-60 -80 0 -84 Q60 -80 66 -10 Q70 40 80 60Z" fill="#8fa0b4" /><circle cy={80} r={18} fill="#8fa0b4" /><path d="M-110 100 L110 -110" stroke={C.red} strokeWidth={20} strokeLinecap="round" /></g></>}><Label x={150} y={210} text="No choking." at={0} abs={t + 0.2} size={90} font={HEAD} /><Label x={150} y={320} text="No alarm from your body." at={0.4} abs={t} size={60} color={C.amber} /></Stage>;
const Symp: React.FC<{t: number}> = ({t}) => { const D = dur(29), at = [0, D * 0.4, D * 0.68]; return <Stage t={t} svg={[0, 1, 2].map((i) => { const p = pop(t, at[i]), x = 420 + i * 540; return <g key={i} opacity={Math.min(1, p * 2)} transform={`translate(0,${(1 - p) * 60})`}><Stand i={i === 2 ? 0 : i} x={x} y={i === 2 ? 900 : 880} s={i === 2 ? 0.98 : 1.04} t={t} face="pain" hold={i === 0} rot={i === 1 ? Math.sin(t * 3) * 9 : i === 2 ? 14 : 0} />{i === 1 && [0, 1, 2].map((q) => <circle key={q} cx={x + 20 + Math.cos(t * 4 + q * 2.1) * 120} cy={360 + Math.sin(t * 4 + q * 2.1) * 26} r={13} fill={C.amber} />)}{i === 0 && [-1, 1].map((l) => <path key={l} d={`M${x + l * 110} 330 l${l * 50} -40 l${-l * 6} 44 l${l * 50} -40`} stroke={C.red} strokeWidth={12} fill="none" />)}</g>; })}>{['Headache', 'Dizziness', 'Weakness'].map((n, i) => <Label key={n} x={420 + i * 540} y={150} align="center" text={`${i + 1}. ${n}`} at={at[i]} abs={t + 0.1} size={62} font={HEAD} color={C.amber} />)}</Stage>; };
const Missed: React.FC<{t: number}> = ({t}) => <Stage t={t} dark svg={<><Sleeper t={t} x={960} y={730} s={1.1} />{['Headache', 'Dizziness', 'Weakness'].map((n, i) => <g key={n} opacity={1 - 0.75 * ez(0.6 + i * 0.4, 1.3 + i * 0.4, t)}><rect x={300 + i * 460} y={330} width={400} height={110} rx={55} fill="#1c2b44" /><Txt x={500 + i * 460} y={402} s={52}>{n}</Txt><path d={`M${330 + i * 460} 385 H${330 + i * 460 + 340 * ez(0.6 + i * 0.4, 1.1 + i * 0.4, t)}`} stroke={C.red} strokeWidth={12} strokeLinecap="round" /></g>)}</>}><T t={t} a="Asleep, you may miss it all" y={90} /></Stage>;
const HowFast: React.FC<{t: number}> = ({t}) => <Stage t={t} svg={<g transform="translate(960,640)"><circle r={250} fill="#eef2f8" /><circle r={220} fill="#08202e" />{Array.from({length: 12}, (_, i) => <line key={i} y1={-206} y2={-176} stroke="#fff" strokeWidth={8} transform={`rotate(${i * 30})`} />)}<line y2={-120} stroke="#fff" strokeWidth={16} strokeLinecap="round" transform={`rotate(${t * 30})`} /><line y2={-176} stroke={C.amber} strokeWidth={11} strokeLinecap="round" transform={`rotate(${t * 360})`} /><circle r={16} fill={C.amber} /></g>}><T t={t} a="How fast can it happen?" y={130} /></Stage>;
const Chamber: React.FC<{t: number; m?: number; children?: React.ReactNode}> = ({t, m = 0}) => <g><path d="M420 330 L560 230 H1300 L1160 330Z" fill="#9fb6c4" opacity={0.5} /><path d="M1160 330 L1300 230 V800 L1160 900Z" fill="#6c8696" opacity={0.6} /><rect x={420} y={330} width={740} height={570} fill="#cfe6f0" fillOpacity={0.16} stroke="#e9f4fa" strokeWidth={12} /><Angithi x={790} y={890} s={1.3} t={t} />{RS.slice(0, Math.round(m)).map((g, i) => <Mol key={i} k="CO" x={450 + ((g.x - 300) / 1320) * 670 + Math.sin(t + g.p) * 12} y={370 + ((g.y - 260) / 560) * 360 + Math.cos(t + g.p) * 12} a={g.a + t * 14} r={20} l={false} />)}</g>;
const Lab: React.FC<{t: number}> = ({t}) => { const D = dur(32); return <Stage t={t} svg={<><Chamber t={t} /></>}><T t={t} a="The German test" y={50} /><Label x={1350} y={400} text="800 g of" at={0.3} abs={t} size={60} /><Label x={1350} y={470} text="glowing charcoal" at={0.3} abs={t} size={60} color={C.amber} /><Label x={1350} y={600} text="19 cubic metres," at={D * 0.6} abs={t} size={52} /><Label x={1350} y={664} text="like a small room" at={D * 0.6} abs={t} size={52} /><Label x={1350} y={790} text="BAM and BfR, Germany, 2013" at={0.6} abs={t} size={28} color="#cfe3ea" /></Stage>; };
const Ppm: React.FC<{t: number}> = ({t}) => { const D = dur(33), p = ez(0.1, D * 0.64, t, lin), m = Math.round(p * 120); return <Stage t={t} svg={<g transform="translate(-180,20)"><Chamber t={t} m={46 * p} /></g>}><Label x={1190} y={250} text={`Time: ${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')} min`} at={0} abs={t + 0.2} size={58} /><div style={{position: 'absolute', left: 1190, top: 370, fontFamily: HEAD, fontWeight: 700, fontSize: 210, lineHeight: 1, color: p > 0.98 ? C.red : C.amber, fontVariantNumeric: 'tabular-nums'}}>{(Math.round(p * 60) * 50).toLocaleString('en-US')}{p > 0.98 ? '+' : ''}</div><Label x={1190} y={600} text="parts per million" at={0.2} abs={t} size={52} /><Label x={1190} y={670} text="of carbon monoxide" at={0.2} abs={t} size={52} /></Stage>; };
const Faint: React.FC<{t: number}> = ({t}) => { const D = dur(34), r = 82 * ez(D * 0.45, D * 0.45 + 0.5, t, (x) => x * x); return <Stage t={t} warm svg={<><rect y={920} width={W} height={160} fill="#2a0d06" /><Stand i={0} x={820} y={920 - r * 0.9} s={1.15} t={t} rot={r} face={r > 5 ? 'sleep' : 'pain'} hold={r < 5} />{RS.slice(0, 26).map((g, i) => <Mol key={i} k="CO" x={g.x + Math.sin(t + g.p) * 14} y={g.y * 0.8 + 80} a={g.a + t * 14} r={22} o={0.55} l={false} />)}</>}><T t={t} a="3,000 ppm: people faint in minutes" y={70} /></Stage>; };
const Scary: React.FC<{t: number}> = ({t}) => <Room t={t} gas={30} lit={0.35} ghost={0.5} z={1 + 0.5 * ez(0, 2, t)} cx={960} cy={300} svg={<g transform="translate(960,250)"><rect x={-60} y={-12} width={120} height={34} rx={14} fill="#f2f5fb" /><rect x={-40} y={20} width={80} height={14} rx={7} fill="#c9d2e2" /></g>}><TB t={t} a="The scary part" col="#ff9aa3" y={50} /></Room>;
const Waves: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => <svg width={W} height={H} style={{position: 'absolute'}}>{[0, 1, 2].map((i) => { const p = (t * 1.1 + i / 3) % 1; return <circle key={i} cx={x} cy={y} r={120 + p * 420} fill="none" stroke={C.red} strokeWidth={14} opacity={(1 - p) * 0.8} />; })}</svg>;
const Outside: React.FC<{t: number}> = ({t}) => { const k = pop(t, 0.35); return <AbsoluteFill style={{background: 'linear-gradient(#6fb3d6, #cfe8f2)'}}><svg width={W} height={H}><rect y={900} width={W} height={180} fill="#7d9a5c" /><rect x={760} y={230} width={1000} height={670} fill="#e4ecf2" /><rect x={760} y={230} width={34} height={670} fill="#b5694a" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M794 ${300 + i * 80} H1760`} stroke="#c2d2dc" strokeWidth={5} />)}{Array.from({length: 12}, (_, i) => <path key={i} d={`M${860 + i * 80} 230 V900`} stroke="#c2d2dc" strokeWidth={5} />)}
  <path d="M620 520 H1240 V400" stroke="#c4ccda" strokeWidth={18} fill="none" /><path d="M1180 400 H1300 L1270 360 H1210Z" fill="#8fa0b4" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${1192 + i * 12} ${420 + ((t * 300 + i * 40) % 260)} v40`} stroke="#5aa9ff" strokeWidth={5} strokeLinecap="round" />)}<path d="M1170 760 H1310 L1290 880 H1190Z" fill="#2f86c4" />
  <g transform={`translate(520,560) scale(${k})`}><rect x={-120} y={-220} width={240} height={400} rx={24} fill="#fff" stroke="#8fa0b4" strokeWidth={8} /><rect x={-60} y={20} width={120} height={70} rx={12} fill="#20304a" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-42 + i * 28} 82 q-10 -26 0 -44 q10 18 0 44`} fill="#4aa8ff" />)}<rect x={-40} y={-270} width={80} height={52} fill="#8fa0b4" /><Txt x={0} y={-90} s={44} c="#20304a">GEYSER</Txt></g><path d="M520 180 q-30 -40 0 -80 q30 -40 0 -80" stroke="#fff" strokeWidth={14} fill="none" opacity={0.5 + 0.3 * Math.sin(t * 4)} /></svg><div style={{position: 'absolute', left: 340, top: 760, width: 370, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 56, color: '#0c2a3a'}}>Outside</div><div style={{position: 'absolute', left: 1360, top: 760, fontFamily: HEAD, fontWeight: 700, fontSize: 56, color: '#0c2a3a'}}>Bathroom</div><TB t={t} a="2. Gas geyser outside" y={50} /></AbsoluteFill>; };
const WinOpen: React.FC<{t: number}> = ({t}) => { const D = dur(42), p = ez(D * 0.45, D * 0.75, t); return <Room t={t} open={p} gas={24 * (1 - p)} fam={false} svg={<>{[0, 1, 2].map((i) => <Stand key={i} i={i} x={[800, 1090, 950][i]} y={926} s={0.8} t={t} />)}{p > 0.1 && Array.from({length: 5}, (_, i) => <path key={i} d={`M${420 + ((t * 260 + i * 90) % 500)} ${390 + i * 42} q60 -26 120 0 t120 0`} stroke="#d8f3ff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.75} />)}</>}><TB t={t} a="3. Anything burning? Window open" y={50} /></Room>; };
const Group: React.FC<{t: number}> = ({t}) => { const k = dur(43) * 0.68; return <Stage t={t} warm svg={<>{[0, 1, 2].map((i) => <Stand key={i} i={i} x={[560, 1300, 930][i]} y={930} s={1.08} t={t} face="pain" hold />)}</>}><T t={t} a={t < k ? 'Everyone has a headache?' : 'Do not lie down'} col={t < k ? C.ice : '#ff9aa3'} y={70} /></Stage>; };
const Escape: React.FC<{t: number}> = ({t}) => { const D = dur(44), k = D * 0.6; return t < k ? <AbsoluteFill style={{background: 'linear-gradient(#16405c, #5aa0b8)'}}><svg width={W} height={H}><rect y={900} width={W} height={180} fill="#cfe0e8" /><rect x={-20} y={180} width={640} height={730} fill="#b5694a" /><rect x={330} y={420} width={220} height={490} fill="#ffb45c" stroke="#3d2015" strokeWidth={18} />{[0, 2, 1].map((i, j) => <Stand key={i} i={i} x={(560 + j * 270) + 420 * (t / k)} y={920} s={0.95} t={t} walk />)}{Array.from({length: 6}, (_, i) => <path key={i} d={`M${1900 - ((t * 200 + i * 330) % 1500)} ${260 + i * 40} q60 -26 120 0 t120 0`} stroke="#fff" strokeWidth={9} opacity={0.5} fill="none" strokeLinecap="round" />)}</svg><TB t={t} a="Everyone out, into fresh air" /></AbsoluteFill> : <P n="ambul" t={t - k} text="Call 112" sub="India's emergency number" credit="Photo: Oleg Yunakov, CC BY-SA 4.0" />; };
const Phone: React.FC<{t: number}> = ({t}) => { const D = dur(47); return <Stage t={t} svg={<g transform="translate(560,90) scale(0.94)"><rect width={480} height={860} rx={60} fill="#0a0f1a" stroke="#c4ccda" strokeWidth={8} /><rect x={22} y={24} width={436} height={812} rx={44} fill="#e8efe6" /><path d="M22 68 Q22 24 66 24 H414 Q458 24 458 68 V130 H22Z" fill="#127a63" /><Txt x={240} y={98} s={42} c="#fff">Family group</Txt>
  <g opacity={ez(0.2, 0.5, t)}><rect x={48} y={170} width={300} height={90} rx={22} fill="#fff" /><Txt x={198} y={228} s={34} c="#20304a">Too cold tonight!</Txt></g><g transform={`translate(${200 * (1 - pop(t, 0.7))},0)`} opacity={ez(0.7, 0.9, t)}><rect x={110} y={300} width={330} height={300} rx={22} fill="#cdf3c4" /><rect x={126} y={316} width={298} height={180} rx={14} fill="#3a1a12" /><Angithi x={275} y={490} s={0.8} t={t} /><Txt x={275} y={548} s={29} c="#14301f">Never sleep with coal</Txt><path d="M388 574 l10 10 l20 -24 M402 574 l10 10 l20 -24" stroke="#2f9be0" strokeWidth={5} fill="none" /></g></g>}><Label x={1130} y={380} text="Send it tonight" at={0} abs={t + 0.2} size={90} font={HEAD} /><Label x={1130} y={500} text="Someone there" at={D * 0.5} abs={t} size={58} color={C.amber} /><Label x={1130} y={572} text="has a closed window" at={D * 0.5} abs={t} size={58} color={C.amber} /></Stage>; };

const LIST: [number, (t: number) => React.ReactNode][] = [
  [0, (t) => <Room t={t} awake z={1.25 - 0.25 * ez(0, 3, t)} cx={960} cy={560}><TB t={t} a="Freezing outside. Warm inside." /></Room>],
  [1, (t) => <Shut t={t} />],
  [2, (t) => <Sleep t={t} />],
  [3, (t) => <Morning t={t} />],
  [4, (t) => <Three t={t} at={[0, dur(4) * 0.36, dur(4) * 0.66]} n={['No smoke', 'No smell', 'No sound']} x ic={[Smoke, Nose, Speaker]} />],
  [5, (t) => <Room t={t} lit={0.25} fam={false} svg={<text x={800} y={760} textAnchor="middle" fontSize={460} fontWeight={700} fontFamily="CD" fill={C.amber} opacity={ez(0, 0.4, t)}>?</text>}><TB t={t} a="What was in that room?" /></Room>],
  [6, (t) => <Room t={t} lit={0.4} gas={46} fam={false} ghost={0.9 * (1 - ez(dur(6) * 0.35, dur(6) * 0.9, t)) + 0.06}><TB t={t} a="An invisible gas" /></Room>],
  [7, (t) => <RuleCard t={t} at={dur(7) * 0.35} title="3 simple rules, at the end" fam />],
  [8, (t) => <P n="aiims" t={t} text="AIIMS, New Delhi" sub="Fifteen years of records" credit="Photo: Vishnoi M, CC BY-SA 4.0" />],
  [9, (t) => <Count t={t} m={0} />],
  [10, (t) => <Count t={t} m={1} />],
  [11, (t) => <Count t={t} m={2} />],
  [12, (t) => <V n="briq" t={t} text="What does burning coal do?" credit="Video: STRONGlk7, CC BY-SA 3.0" />],
  [13, (t) => <P n="coal" t={t} text="Coal is mostly carbon" credit="Photo: Nostrifikator, CC BY-SA 3.0" />],
  [14, (t) => <Join t={t} D={dur(14)} />],
  [15, (t) => <Exhale t={t} />],
  [16, (t) => <Short t={t} />],
  [17, (t) => <Join t={t} one D={dur(17)} />],
  [18, (t) => <IsCO t={t} />],
  [19, (t) => <Versus t={t} D={dur(19)} />],
  [20, (t) => <NoTrace t={t} />],
  [21, (t) => <P n="rbc" t={t} text="Inside your blood" sub="Under a microscope" credit="Photo: Koshur, CC BY-SA 4.0" />],
  [22, (t) => <P n="taxi" t={t} text="Red cells: oxygen taxis" credit="Photo: Shivendujha, CC BY-SA 4.0" />],
  [23, (t) => <Route t={t} />],
  [24, (t) => <Seat t={t} D={dur(24)} />],
  [25, (t) => <Grip t={t} />],
  [26, (t) => <Wrong t={t} />],
  [27, (t) => <Drain t={t} />],
  [28, (t) => <NoChoke t={t} />],
  [29, (t) => <Symp t={t} />],
  [30, (t) => <Missed t={t} />],
  [31, (t) => <HowFast t={t} />],
  [32, (t) => <Lab t={t} />],
  [33, (t) => <Ppm t={t} />],
  [34, (t) => <Faint t={t} />],
  [35, (t) => <Scary t={t} />],
  [36, (t) => <P n="smoke" t={t} text="Smoke alarm: silent" credit="Photo: Georg Pik, CC0" />],
  [37, (t) => <AbsoluteFill><P n="coalarm" t={t} text="CO alarm: rang" sub="Within seconds" credit="Photo: Donald Trung Quoc Don, CC BY-SA 4.0" /><Waves t={t} x={1286} y={761} /><div style={{position: "absolute", left: 577, top: 415, width: 160, height: 160, borderRadius: 80, background: "radial-gradient(circle, #ff4040, rgba(255,40,40,0.35) 45%, transparent 70%)", opacity: 0.5 + 0.5 * Math.sin(t * 12)}} /></AbsoluteFill>],
  [38, (t) => <P n="bath" t={t} pos="60% 12%" text="Gas geyser, closed bathroom" sub="The same danger" credit="Photo: Glavarkhiv Moskvy, CC BY 4.0" />],
  [39, (t) => <RuleCard t={t} at={0.15} title="Remember three rules" />],
  [40, (t) => <Room t={t} svg={<X x={1290} y={840} r={105} p={pop(t, dur(40) * 0.4)} />}><TB t={t} a="1. Never sleep with burning coal" y={50} /></Room>],
  [41, (t) => <Outside t={t} />],
  [42, (t) => <WinOpen t={t} />],
  [43, (t) => <Group t={t} />],
  [44, (t) => <Escape t={t} />],
  [45, (t) => <V n="redcoal" t={t} text="Not the fire you can see" credit="Video: Jihei, CC BY-SA 3.0" />],
  [46, (t) => <Room t={t} lit={0.5} gas={46} ghost={0.16 + 0.1 * Math.sin(t * 2)}><TB t={t} a="The air you cannot see" /></Room>],
  [47, (t) => <Phone t={t} />],
  [48, (t) => <Big t={t} top="Follow" big="Science Today" size={190} />],
];
const starts = LIST.map(([i], k) => (k === 0 ? 0 : SENT[i][1]));
const Scene: React.FC<{k: number}> = ({k}) => {
  const f = useCurrentFrame();
  const e = k === 0 ? 1 : ez(0, 0.3, f / FPS);
  return <AbsoluteFill style={{opacity: e, transform: `scale(${1.08 - 0.08 * e})`, filter: e < 1 ? `blur(${(1 - e) * 14}px)` : undefined}}>{LIST[k][1](f / FPS)}</AbsoluteFill>;
};
export const St11: React.FC = () => {
  const f = useCurrentFrame();
  const abs = f / FPS;
  return (
    <AbsoluteFill style={{background: '#050A18'}}>
      <Fonts />
      <Audio src={staticFile('st11/voice.mp3')} />
      <Audio src={staticFile('st11/music.mp3')} loop volume={0.2} />
      {starts.slice(1).map((at, i) => <Sequence key={'w' + i} from={Math.max(0, Math.round(at * FPS) - 6)} durationInFrames={20}><Audio src={staticFile('st11/whoosh.mp3')} volume={0.14} /></Sequence>)}
      {LIST.map((_, k) => {
        const from = Math.round(starts[k] * FPS), to = k + 1 < LIST.length ? Math.round(starts[k + 1] * FPS) : ST11_FRAMES;
        return <Sequence key={k} from={from} durationInFrames={Math.max(1, to - from)}><Scene k={k} /></Sequence>;
      })}
      <AbsoluteFill style={{opacity: 0.45}}><Vignette /></AbsoluteFill>
      <Logo />
      <Captions abs={abs} />
      <SubPill abs={abs} at={SENT[15][1]} kind="subscribe" dur={4} y={850} />
      <SubPill abs={abs} at={SENT[34][1]} kind="share" dur={4} y={850} />
      <SubPill abs={abs} at={SENT[47][1]} kind="share" dur={3} y={850} />
      <SubPill abs={abs} at={SENT[48][1]} kind="subscribe" dur={4} y={850} />
      <QrAd abs={abs} at={SENT[21][1]} dur={5} />
      <QrAd abs={abs} at={SENT[36][1]} dur={4.6} />
    </AbsoluteFill>
  );
};
