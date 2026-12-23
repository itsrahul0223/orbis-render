// ep06 eclipse graphics. All driven by local time t (seconds).
import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {Bg, C, HEAD, BODY, ez, pop, W, H} from './kit';
import {na, Photo, Plate} from './diagrams';

const Title: React.FC<{t: number; at?: number; y?: number; size?: number; color?: string; children: React.ReactNode}> = ({t, at = 0.2, y = 70, size = 76, color = C.ice, children}) => (
  <div style={{position: 'absolute', left: 0, width: W, top: y, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: size, color, opacity: ez(at, at + 0.35, t), transform: `translateY(${(1 - pop(t, at)) * 34}px)`, textShadow: '0 4px 24px #000'}}>{children}</div>
);
const Txt: React.FC<{x: number; y: number; t: number; at: number; size?: number; color?: string; center?: boolean; children: React.ReactNode}> = ({x, y, t, at, size = 46, color = C.ice, center = true, children}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(${center ? '-50%' : '0'}, ${(1 - pop(t, at)) * 24}px)`, fontFamily: HEAD, fontWeight: 700, fontSize: size, color, whiteSpace: 'nowrap', opacity: ez(at, at + 0.35, t), textShadow: '0 4px 20px #000'}}>{children}</div>
);
const Stars: React.FC<{t: number}> = ({t}) => (
  <svg width={W} height={H} style={{position: 'absolute'}}>{Array.from({length: 140}, (_, i) => <circle key={i} cx={(i * 733) % W} cy={(i * 419) % H} r={1 + (i % 3) * 0.7} fill="#cfe0ff" opacity={0.25 + 0.3 * Math.abs(Math.sin(t * 1.3 + i))} />)}</svg>
);

/** centre distance (in radii) of two equal discs for a covered fraction f */
const sep = (f: number) => { let a = 0, b = 2; for (let i = 0; i < 30; i++) { const d = (a + b) / 2; const area = (2 * Math.acos(d / 2) - (d / 2) * Math.sqrt(4 - d * d)) / Math.PI; if (area > f) a = d; else b = d; } return a; };

/** SVG sun with the Moon covering fraction f; corona when total */
export const Bite: React.FC<{cx: number; cy: number; r: number; f: number; t: number; corona?: number; moonScale?: number}> = ({cx, cy, r, f, t, corona = 0, moonScale = 1}) => {
  const d = f >= 1 ? 0 : sep(f) * r;
  const id = `b${Math.round(cx)}_${Math.round(cy)}`;
  return (
    <g>
      {corona > 0 && <g opacity={corona}>
        {Array.from({length: 64}, (_, i) => { const a = (i / 64) * Math.PI * 2 + t * 0.03; const len = r * (1.35 + 0.55 * Math.abs(Math.sin(i * 7.3)) + 0.08 * Math.sin(t * 2 + i)); return <line key={i} x1={cx + Math.cos(a) * r} y1={cy + Math.sin(a) * r} x2={cx + Math.cos(a) * len} y2={cy + Math.sin(a) * len} stroke="#eaf2ff" strokeWidth={r * 0.05} opacity={0.28} strokeLinecap="round" style={{filter: `blur(${r * 0.025}px)`}} />; })}
        <circle cx={cx} cy={cy} r={r * 1.12} fill="#fff" opacity={0.55} style={{filter: `blur(${r * 0.09}px)`}} />
      </g>}
      <defs><radialGradient id={id}><stop offset="0%" stopColor="#FFF4C2" /><stop offset="70%" stopColor="#FFC23C" /><stop offset="100%" stopColor="#FF7A18" /></radialGradient></defs>
      <circle cx={cx} cy={cy} r={r * 1.18} fill="#FF9A2E" opacity={0.18 * (1 - corona)} style={{filter: `blur(${r * 0.12}px)`}} />
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} />
      {f > 0 && <circle cx={cx + d} cy={cy - d * 0.18} r={r * moonScale} fill="#05070f" />}
    </g>
  );
};

/** hook: sun gets eaten until total */
export const Vanish: React.FC<{t: number; title?: string}> = ({t, title = '2 August 2027'}) => {
  const k = ez(0.2, 5, t, (x) => x);
  return (
    <AbsoluteFill style={{background: `rgb(${30 - 25 * k},${60 - 52 * k},${120 - 98 * k})`}}>
      <Stars t={t} />
      <svg width={W} height={H} style={{position: 'absolute'}}><Bite cx={960} cy={560} r={230 + t * 3} f={Math.min(1, k * 1.02)} t={t} corona={ez(4.8, 5.4, t)} /></svg>
      <Title t={t} color={C.amber}>{title}</Title>
    </AbsoluteFill>
  );
};

export const BigText: React.FC<{t: number; top: string; big: string; img: string; color?: string}> = ({t, top, big, img, color = C.amber}) => (
  <AbsoluteFill><Photo n={img} t={t} dim={0.6} />
    <Title t={t} y={300} size={72}>{top}</Title>
    <Title t={t} at={0.7} y={430} size={big.length > 14 ? 130 : 210} color={color}>{big}</Title>
  </AbsoluteFill>
);

/** Sun - Moon - Earth line with shadow cone */
export const Align: React.FC<{t: number; narrow?: boolean}> = ({t, narrow = false}) => {
  const m = 1000 + Math.sin(t * 0.5) * 30;
  return (
    <AbsoluteFill><Bg t={t} /><Stars t={t} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <Bite cx={250} cy={560} r={190} f={0} t={t} />
        <polygon points={`250,370 1540,540 1540,580 250,750`} fill="#FFC23C" opacity={0.12 * ez(0.4, 1, t)} />
        <polygon points={`${m},515 1500,552 1500,568 ${m},605`} fill="#000" opacity={0.85 * ez(1, 1.8, t)} />
        <circle cx={m} cy={560} r={46} fill="#8b93a6" /><circle cx={m - 14} cy={548} r={9} fill="#6d7488" /><circle cx={m + 12} cy={575} r={6} fill="#6d7488" />
        <clipPath id="earthc"><circle cx={1640} cy={560} r={150} /></clipPath>
        <image href={na('bm')} x={1640 - 340} y={410} width={600} height={300} preserveAspectRatio="none" clipPath="url(#earthc)" />
        <circle cx={1640} cy={560} r={152} fill="none" stroke="#4aa8ff" strokeWidth={6} opacity={0.5} />
        <ellipse cx={1500} cy={560} rx={14} ry={24} fill="#000" opacity={ez(1.6, 2, t)} />
        {narrow && <circle cx={1500} cy={560} r={50 + 10 * Math.sin(t * 5)} fill="none" stroke={C.red} strokeWidth={6} opacity={ez(2, 2.4, t)} />}
      </svg>
      <Txt x={250} y={790} t={t} at={0.3} color={C.amber}>Sun</Txt><Txt x={1000} y={650} t={t} at={0.8}>Moon</Txt><Txt x={1640} y={740} t={t} at={1.2} color={C.blue}>Earth</Txt>
      <Title t={t}>{narrow ? 'The dark centre is narrow' : 'The Moon steps in between'}</Title>
    </AbsoluteFill>
  );
};

/** 400x wider and 400x farther */
export const Sizes: React.FC<{t: number; match?: boolean}> = ({t, match = false}) => (
  <AbsoluteFill><Bg t={t} hue={10} /><Stars t={t} />
    {!match ? <>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <Bite cx={1500} cy={560} r={320 * pop(t, 0.2)} f={0} t={t} />
        <circle cx={380} cy={560} r={8} fill="#aab2c5" />
        <circle cx={380} cy={560} r={40 + 6 * Math.sin(t * 4)} fill="none" stroke={C.ice} strokeWidth={3} />
        <line x1={380} y1={930} x2={380 + 1120 * ez(2.4, 4, t)} y2={930} stroke={C.teal} strokeWidth={8} />
      </svg>
      <Txt x={380} y={450} t={t} at={0.6}>Moon</Txt>
      <Txt x={760} y={270} t={t} at={0.8} size={120} color={C.amber}>400× wider</Txt>
      <Txt x={880} y={840} t={t} at={3} size={80} color={C.teal}>400× farther</Txt>
    </> : <>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <Bite cx={960} cy={570} r={260} f={ez(0.5, 4, t, (x) => x)} t={t} corona={ez(3.8, 4.4, t)} />
      </svg>
      <Title t={t}>In our sky: almost the same size</Title>
    </>}
  </AbsoluteFill>
);

/** coin hides a building */
export const Coin: React.FC<{t: number}> = ({t}) => {
  const k = ez(1, 3.5, t);
  return (
    <AbsoluteFill><Photo n="sunrise4" t={t} dim={0.35} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <g fill="#0b1222"><rect x={1180} y={330} width={330} height={620} />{Array.from({length: 40}, (_, i) => <rect key={i} x={1210 + (i % 5) * 58} y={370 + Math.floor(i / 5) * 66} width={30} height={38} fill="#ffd27a" opacity={(i * 7) % 3 === 0 ? 0.9 : 0.25} />)}</g>
        <circle cx={300 + 1045 * k} cy={640} r={90 + 260 * k} fill="#c99a3b" stroke="#ffe2a0" strokeWidth={14} opacity={0.97} />
        <text x={300 + 1045 * k} y={640 + 40 + 60 * k} textAnchor="middle" fontFamily="CD" fontWeight={700} fontSize={110 + 160 * k} fill="#6d4d12">₹</text>
      </svg>
      <Title t={t}>A small thing, held close, hides a giant</Title>
    </AbsoluteFill>
  );
};

// ---- map on NASA Blue Marble (equirectangular)
const view = (lon0: number, lon1: number, lat1: number) => { const s = W / (lon1 - lon0); return {s, p: (lon: number, lat: number): [number, number] => [(lon - lon0) * s, (lat1 - lat) * s], img: {left: (-180 - lon0) * s, top: (lat1 - 90) * s, width: 360 * s, height: 180 * s}}; };
const PATH: [number, number][] = [[-40, 33], [-22, 37], [-6, 36], [3, 36.5], [12, 34], [22, 29], [32.6, 25.7], [39.8, 21.4], [46, 15], [51.5, 10.5], [60, 2], [72, -8]];
const PLACES: [string, number, number, number][] = [['Spain', -4, 39, 2], ['Morocco', -7, 31, 2.6], ['Algeria', 4, 28, 3.6], ['Libya', 18, 25, 5], ['Egypt', 29, 23, 6.4], ['Saudi Arabia', 45, 24, 7.6], ['Yemen', 46, 13, 9], ['Somalia', 47, 6, 10]];
export const PathMap: React.FC<{t: number; speed?: number; india?: boolean; luxor?: boolean}> = ({t, speed = 1, india = false, luxor = false}) => {
  const v = luxor ? view(14, 52, 36) : view(-32, 100, 55);
  const d = PATH.map((q, i) => (i ? 'L' : 'M') + v.p(q[0], q[1]).join(' ')).join(' ');
  const k = luxor ? 1 : ez(0.5, 12 / speed, t, (x) => x);
  const [lx, ly] = v.p(32.6, 25.7);
  return (
    <AbsoluteFill style={{background: '#050A18', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${1 + t * 0.006})`, transformOrigin: `${lx}px ${ly}px`}}>
        <Img src={na('bm')} style={{position: 'absolute', ...v.img}} />
        <AbsoluteFill style={{background: 'rgba(4,9,22,0.28)'}} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <path d={d} fill="none" stroke="#000" strokeOpacity={0.55} strokeWidth={luxor ? 150 : 46} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
          <path d={d} fill="none" stroke={C.amber} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
          {luxor && <><circle cx={lx} cy={ly} r={18} fill={C.red} /><circle cx={lx} cy={ly} r={30 + ((t * 60) % 80)} fill="none" stroke={C.red} strokeWidth={5} opacity={1 - ((t * 60) % 80) / 80} /></>}
        </svg>
        {!luxor && PLACES.map(([n, lon, lat, at]) => { const [x, y] = v.p(lon, lat); return <Txt key={n} x={x} y={y - 20} t={t} at={(at as number) / speed} size={34}>{n}</Txt>; })}
        {india && (() => { const [x, y] = v.p(79, 22); return <><Txt x={x} y={y - 40} t={t} at={0.4} size={70} color={C.red}>INDIA</Txt><Txt x={x} y={y + 50} t={t} at={1} size={40} color={C.red}>not on the track</Txt></>; })()}
        {luxor && <Txt x={lx + 40} y={ly - 110} t={t} at={0.5} size={66} center={false}>Luxor, Egypt</Txt>}
      </AbsoluteFill>
      <Title t={t} y={50} size={60}>{luxor ? 'More than 6 minutes of darkness' : 'The narrow track of totality'}</Title>
    </AbsoluteFill>
  );
};

/** how long totality lasts */
export const Bars: React.FC<{t: number; record?: boolean}> = ({t, record = false}) => {
  const rows: [string, number, string, string][] = record
    ? [['22 July 2009', 399, '6 min 39 s', C.red], ['2 August 2027', 383, '6 min 23 s', C.amber]]
    : [['Most total eclipses', 150, '2 to 3 min', C.blue], ['2 August 2027', 383, 'over 6 min', C.amber]];
  return (
    <AbsoluteFill>{record ? <Photo n="hima0" t={t} dim={0.65} /> : <><Bg t={t} /><Stars t={t} /></>}
      {rows.map(([n, v, l, col], i) => { const k = ez(0.5 + i * 0.9, 2.4 + i * 0.9, t); return (
        <React.Fragment key={n}>
          <Txt x={200} y={300 + i * 300} t={t} at={0.3 + i * 0.9} size={56} center={false}>{n}</Txt>
          <div style={{position: 'absolute', left: 200, top: 390 + i * 300, height: 90, width: v * 3.1 * k, borderRadius: 45, background: col, boxShadow: `0 0 40px ${col}88`}} />
          <Txt x={200 + v * 3.1 + 40} y={400 + i * 300} t={t} at={2 + i * 0.9} size={58} color={col} center={false}>{l}</Txt>
        </React.Fragment>); })}
      <Title t={t}>{record ? 'The real record holder' : 'Time spent in darkness'}</Title>
      {record && <Txt x={960} y={890} t={t} at={3.5} size={50} color={C.red}>2027 is NOT the longest of the century</Txt>}
    </AbsoluteFill>
  );
};

/** things that happen during totality */
export const Totality: React.FC<{t: number; corona?: boolean}> = ({t, corona = false}) => (
  <AbsoluteFill style={{background: '#070d24'}}><Stars t={t} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Bite cx={corona ? 960 : 640} cy={560} r={corona ? 230 + t * 4 : 170} f={1} t={t} corona={1} />
      {!corona && <><circle cx={240} cy={250} r={7} fill="#fff" opacity={ez(4, 4.5, t)} /><circle cx={1010} cy={280} r={9} fill="#ffe9b0" opacity={ez(4, 4.5, t)} />
        {Array.from({length: 9}, (_, i) => { const x = ((i * 130 + t * 110) % 2100) - 100, y = 870 + Math.sin(i * 2 + t) * 30 - (i % 3) * 30, w = 16 * Math.sin(t * 9 + i); return <path key={i} d={`M ${x - 24} ${y - w} L ${x} ${y} L ${x + 24} ${y - w}`} fill="none" stroke="#dfe8ff" strokeWidth={5} opacity={ez(2.4, 3, t)} />; })}</>}
    </svg>
    {!corona && [['Air cools', 1.2], ['Birds head home', 2.6], ['Planets can appear', 4.2], ['A crown of light', 6]].map(([n, at], i) => <Txt key={i} x={1220} y={330 + i * 130} t={t} at={at as number} size={60} center={false}>{n}</Txt>)}
    <Title t={t} color={corona ? C.amber : C.ice}>{corona ? "The corona: the Sun's outer atmosphere" : 'Inside the shadow'}</Title>
  </AbsoluteFill>
);

/** Moon near perigee looks bigger; Sun near far point looks smaller */
export const Distance: React.FC<{t: number; step: 0 | 1 | 2}> = ({t, step}) => {
  const ang = Math.PI + Math.sin(t * 0.25) * 0.05 + (1 - ez(0, 3, t)) * 1.6;
  return (
    <AbsoluteFill><Bg t={t} hue={-8} /><Stars t={t} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {step === 0 && <>
          <ellipse cx={1010} cy={570} rx={650} ry={330} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="14 12" />
          <circle cx={640} cy={570} r={110} fill="#2f6fd6" /><circle cx={610} cy={540} r={40} fill="#3fae6b" />
          <circle cx={1010 + 650 * Math.cos(ang)} cy={570 + 330 * Math.sin(ang)} r={44} fill="#c7cede" />
        </>}
        {step === 1 && <><circle cx={620} cy={580} r={150 + 60 * ez(1, 3, t)} fill="#c7cede" /><circle cx={620} cy={580} r={150} fill="none" stroke={C.teal} strokeWidth={5} strokeDasharray="12 10" />
          <Bite cx={1380} cy={580} r={200 - 50 * ez(2, 4, t)} f={0} t={t} /><circle cx={1380} cy={580} r={200} fill="none" stroke={C.amber} strokeWidth={5} strokeDasharray="12 10" /></>}
        {step === 2 && <Bite cx={960} cy={580} r={190} f={ez(0.3, 6, t, (x) => x) * 1.0} t={t} corona={ez(5.6, 6.2, t)} moonScale={1.13} />}
      </svg>
      {step === 0 && <><Txt x={640} y={730} t={t} at={0.4}>Earth</Txt><Txt x={260} y={380} t={t} at={3} color={C.amber}>nearest point</Txt></>}
      {step === 1 && <><Txt x={620} y={860} t={t} at={1.5}>Moon looks bigger</Txt><Txt x={1380} y={860} t={t} at={2.5} color={C.amber}>Sun looks smaller</Txt></>}
      <Title t={t}>{['A stretched path around us', 'August 2027: both help', 'Big Moon, small Sun, long cover'][step]}</Title>
    </AbsoluteFill>
  );
};

/** ground turns with the shadow */
export const Spin: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} /><Stars t={t} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <clipPath id="spinc"><circle cx={960} cy={600} r={340} /></clipPath>
      <g clipPath="url(#spinc)">{[0, 1].map((k) => <image key={k} href={na('bm')} x={620 - ((900 - t * 45) % 1360) + k * 1360} y={260} width={1360} height={680} preserveAspectRatio="none" />)}
        <ellipse cx={720 + t * 55} cy={530} rx={80} ry={52} fill="#000" opacity={0.75} /></g>
      <circle cx={960} cy={600} r={340} fill="none" stroke="#4aa8ff" strokeWidth={8} opacity={0.5} />
      <path d="M 520 930 Q 960 1040 1400 930" fill="none" stroke={C.teal} strokeWidth={8} strokeDasharray="30 18" strokeDashoffset={-t * 120} />
    </svg>
    <Txt x={1500} y={420} t={t} at={1} size={50} color={C.amber}>shadow moves east</Txt>
    <Txt x={420} y={420} t={t} at={2} size={50} color={C.teal}>ground turns east too</Txt>
    <Title t={t}>So you stay inside a little longer</Title>
  </AbsoluteFill>
);

export const Year: React.FC<{t: number; a: string; b: string; top: string}> = ({t, a, b, top}) => (
  <AbsoluteFill><Photo n="sunrise2" t={t} dim={0.55} />
    <Title t={t} y={260} size={70}>{top}</Title>
    <Title t={t} at={0.8} y={400} size={260} color={C.amber}>{a}</Title>
    <Title t={t} at={1.8} y={720} size={56}>{b}</Title>
  </AbsoluteFill>
);

// ---- India
const CITIES: Record<string, [number, number, number, string]> = {
  Kanyakumari: [77.5, 8.1, 53, '4:59 PM'], Thiruvananthapuram: [76.9, 8.5, 53, '4:58 PM'], Kochi: [76.3, 10, 50, '4:56 PM'], Chennai: [80.3, 13.1, 35, '4:54 PM'],
  Mumbai: [72.9, 19.1, 32, '4:41 PM'], Bhopal: [77.4, 23.3, 16, '4:38 PM'], Delhi: [77.2, 28.6, 8, '4:29 PM'], Kolkata: [88.4, 22.6, 6, '4:44 PM'], Guwahati: [91.7, 26.1, 1, '4:39 PM'], Itanagar: [93.6, 27.1, 0, ''],
};
export const IndiaMap: React.FC<{t: number; show: string[]; focus: string}> = ({t, show, focus}) => {
  const v = view(47, 122, 38);
  const c = CITIES[focus];
  const [fx, fy] = v.p(c[0], c[1]);
  return (
    <AbsoluteFill style={{background: '#050A18', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${1.04 + 0.05 * ez(0, 4, t)})`, transformOrigin: `${fx}px ${fy}px`}}>
        <Img src={na('bm')} style={{position: 'absolute', ...v.img}} />
        <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(4,9,22,0.25) 40%, rgba(4,9,22,0.85) 62%)'}} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          {show.map((n) => { const [x, y] = v.p(CITIES[n][0], CITIES[n][1]); return <circle key={n} cx={x} cy={y} r={n === focus ? 16 : 9} fill={n === focus ? C.amber : C.ice} stroke="#000" strokeWidth={3} />; })}
          <circle cx={fx} cy={fy} r={24 + ((t * 50) % 60)} fill="none" stroke={C.amber} strokeWidth={5} opacity={1 - ((t * 50) % 60) / 60} />
        </svg>
      </AbsoluteFill>
      <svg width={W} height={H} style={{position: 'absolute'}}><Bite cx={1500} cy={520} r={200} f={(c[2] / 100) * ez(0.3, 2, t)} t={t} /></svg>
      <Txt x={1500} y={170} t={t} at={0.2} size={focus.length > 14 ? 60 : 84}>{focus}</Txt>
      <Txt x={1500} y={750} t={t} at={1.2} size={120} color={C.amber}>{c[2] ? `${c[2]}%` : 'No eclipse'}</Txt>
      {c[2] > 0 && <Txt x={1500} y={880} t={t} at={1.8} size={38}>covered · peak about {c[3]} IST</Txt>}
    </AbsoluteFill>
  );
};

/** eye cross-section with light focused on the retina */
export const Retina: React.FC<{t: number; nopain?: boolean}> = ({t, nopain = false}) => (
  <AbsoluteFill><Plate n="c3_torch" t={t} blur={18} dim={0.7} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Bite cx={260} cy={560} r={130} f={0.6} t={t} />
      <circle cx={1150} cy={580} r={300} fill="#f3e9e4" /><circle cx={1150} cy={580} r={270} fill="#8c3b4a" />
      <ellipse cx={890} cy={580} rx={46} ry={120} fill="#bfe4ff" opacity={0.9} />
      {[-90, 0, 90].map((dy) => <path key={dy} d={`M 390 ${560 + dy} L 890 ${580 + dy} L 1415 580`} fill="none" stroke="#FFD15C" strokeWidth={7} strokeDasharray="26 14" strokeDashoffset={-t * 160} opacity={ez(0.3, 0.9, t)} />)}
      <circle cx={1415} cy={580} r={20 + 30 * ez(1.5, 5, t) + 5 * Math.sin(t * 8)} fill={C.red} opacity={ez(1.5, 2, t)} />
    </svg>
    <Txt x={1610} y={540} t={t} at={2} size={56} color={C.red}>retina</Txt>
    <Title t={t}>{nopain ? 'No pain. So you never notice.' : 'A thin slice of Sun can burn it'}</Title>
  </AbsoluteFill>
);

export const NotSafe: React.FC<{t: number; n: number}> = ({t, n}) => (
  <AbsoluteFill><Photo n="sunrise4" t={t} dim={0.6} />
    {['Sunglasses', 'Old X-ray film', 'Smoked glass'].map((s, i) => i < n && (
      <React.Fragment key={s}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <g transform={`translate(${390 + i * 570} 520) scale(${pop(t, i === n - 1 ? 0.1 : -2)})`}>
            {i === 0 && <g fill="#111826" stroke="#dfe8ff" strokeWidth={10}><circle cx={-85} cy={0} r={70} /><circle cx={85} cy={0} r={70} /><path d="M -15 -10 Q 0 -35 15 -10" fill="none" /></g>}
            {i === 1 && <g><rect x={-130} y={-160} width={260} height={320} rx={14} fill="#0d2a45" stroke="#7fb7e8" strokeWidth={8} />{Array.from({length: 6}, (_, k) => <path key={k} d={`M -80 ${-90 + k * 38} q 80 -26 160 0`} fill="none" stroke="#9ed0ff" strokeWidth={10} opacity={0.7} />)}</g>}
            {i === 2 && <g><rect x={-140} y={-120} width={280} height={240} rx={14} fill="#2b2b30" stroke="#dfe8ff" strokeWidth={8} /><circle cx={-30} cy={10} r={80} fill="#111" opacity={0.8} /></g>}
            <path d="M -170 -170 L 170 170 M 170 -170 L -170 170" stroke={C.red} strokeWidth={26} strokeLinecap="round" opacity={ez(i === n - 1 ? 0.5 : -2, i === n - 1 ? 0.8 : -1, t)} />
          </g>
        </svg>
        <Txt x={390 + i * 570} y={760} t={t} at={i === n - 1 ? 0.3 : -2} size={50}>{s}</Txt>
      </React.Fragment>))}
    <Title t={t} at={-1} color={C.red}>NOT safe</Title>
  </AbsoluteFill>
);

export const Glasses: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Plate n="c1_shawl" t={t} blur={14} dim={0.6} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <g transform={`translate(960 560) scale(${pop(t, 0.3)}) rotate(${Math.sin(t) * 2})`}>
        <path d="M -520 -150 H 520 V 130 H 110 Q 60 40 0 40 Q -60 40 -110 130 H -520 Z" fill="#f2f4f8" />
        <rect x={-430} y={-90} width={310} height={160} rx={30} fill="#0a0c12" /><rect x={120} y={-90} width={310} height={160} rx={30} fill="#0a0c12" />
        <circle cx={-275} cy={-10} r={24} fill="#ff9d2e" /><circle cx={275} cy={-10} r={24} fill="#ff9d2e" />
        <text x={0} y={-105} textAnchor="middle" fontFamily="CD" fontWeight={700} fontSize={42} fill="#111">ISO 12312-2</text>
      </g>
    </svg>
    <Title t={t}>Certified solar viewing glasses</Title>
    <Txt x={960} y={820} t={t} at={2} size={46} color={C.teal}>Look for the standard printed on them</Txt>
  </AbsoluteFill>
);

export const Pinhole: React.FC<{t: number; result?: boolean}> = ({t, result = false}) => (
  <AbsoluteFill><Plate n="c2_shadow" t={t} blur={12} dim={0.6} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Bite cx={260} cy={330} r={110} f={0.45} t={t} />
      <g opacity={ez(0.3, 0.8, t)}><polygon points="760,330 850,370 850,830 760,790" fill="#b8884f" /><circle cx={806} cy={570} r={9} fill="#1a1206" /></g>
      <path d="M 340 370 L 806 570 L 1420 835" fill="none" stroke="#FFD15C" strokeWidth={8} strokeDasharray="28 16" strokeDashoffset={-t * 150} opacity={ez(1.5, 2, t)} />
      <polygon points="1270,620 1650,700 1650,990 1270,900" fill="#f4f6fb" opacity={ez(2, 2.5, t)} />
      <g transform="translate(1455 815) scale(-1 -1) translate(-1455 -815)" opacity={ez(3, 3.6, t)}><Bite cx={1455} cy={815} r={result ? 64 + 12 * ez(0, 2, t) : 52} f={0.45} t={t} /></g>
    </svg>
    <Txt x={806} y={870} t={t} at={1} size={44}>card with a pinhole</Txt>
    <Txt x={1460} y={540} t={t} at={3} size={44} color={C.amber}>white paper</Txt>
    <Title t={t}>{result ? 'A tiny Sun with a bite missing' : 'Free and safe: a pinhole'}</Title>
  </AbsoluteFill>
);

export const Leaves: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{background: 'linear-gradient(#3b2f22, #1d1710)'}}>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {Array.from({length: 46}, (_, i) => { const x = 120 + ((i * 397) % 1700) + Math.sin(t * 1.4 + i) * 12, y = 260 + ((i * 211) % 700) + Math.cos(t * 1.1 + i) * 8, r = 26 + (i % 4) * 9; return (
        <g key={i} opacity={ez((i % 9) * 0.2, (i % 9) * 0.2 + 0.6, t) * 0.85} style={{filter: 'blur(1.5px)'}}>
          <mask id={`m${i}`}><rect x={x - r} y={y - r} width={2 * r} height={2 * r} fill="#000" /><circle cx={x} cy={y} r={r} fill="#fff" /><circle cx={x + r * 0.55} cy={y - r * 0.2} r={r} fill="#000" /></mask>
          <circle cx={x} cy={y} r={r} fill="#ffe6a8" mask={`url(#m${i})`} /></g>); })}
      {Array.from({length: 60}, (_, i) => <ellipse key={i} cx={(i * 173) % W} cy={((i * 97) % 190) - 20} rx={90} ry={44} fill={i % 2 ? '#1f5c33' : '#2a7a43'} transform={`rotate(${((i * 37) % 80) - 40 + Math.sin(t + i) * 4} ${(i * 173) % W} ${((i * 97) % 190) - 20})`} />)}
    </svg>
    <div style={{position: "absolute", left: 0, top: 205, width: W, height: 140, background: "linear-gradient(transparent, rgba(5,8,14,0.92) 25%, rgba(5,8,14,0.92) 75%, transparent)"}} /><Title t={t} y={235} at={0}>Under a leafy tree: hundreds of little Suns</Title>
  </AbsoluteFill>
);

export const Myth: React.FC<{t: number; items: string[]; verdict?: string}> = ({t, items, verdict = 'FALSE'}) => (
  <AbsoluteFill><Plate n="c1_shawl" t={t} blur={10} dim={0.55} />
    <Title t={t} y={120} size={64}>Heard at home</Title>
    {items.map((s, i) => (
      <div key={s} style={{position: 'absolute', left: 260, top: 300 + i * 220, width: 1400, height: 170, borderRadius: 30, background: 'rgba(8,16,36,0.88)', border: `3px solid ${C.line}`, opacity: ez(0.2 + i * 1.4, 0.5 + i * 1.4, t), transform: `translateX(${(1 - pop(t, 0.2 + i * 1.4)) * -200}px)`}}>
        <div style={{position: 'absolute', left: 50, top: 52, fontFamily: HEAD, fontWeight: 700, fontSize: 54, color: C.ice}}>{s}</div>
        <div style={{position: 'absolute', right: 50, top: 34, fontFamily: HEAD, fontWeight: 700, fontSize: 70, color: '#fff', background: verdict === 'FALSE' ? C.red : '#1f9d63', padding: '4px 34px', borderRadius: 16, transform: `rotate(-5deg) scale(${pop(t, 0.9 + i * 1.4)})`}}>{verdict}</div>
      </div>))}
  </AbsoluteFill>
);

export const Recap3: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Photo n="sunrise2" t={t} dim={0.6} />
    <Title t={t}>The answer in one breath</Title>
    {[['Spain, North Africa, Arabia', 'go dark', C.amber], ['India', 'partial, biggest in the far south', C.teal], ['Your eyes', 'never without protection', C.red]].map(([a, b, col], i) => (
      <div key={a} style={{position: 'absolute', left: 260, top: 260 + i * 230, width: 1400, height: 185, borderRadius: 30, background: 'rgba(8,16,36,0.86)', borderLeft: `14px solid ${col}`, opacity: ez(0.4 + i * 3.4, 0.8 + i * 3.4, t), transform: `translateY(${(1 - pop(t, 0.4 + i * 3.4)) * 50}px)`}}>
        <div style={{position: 'absolute', left: 50, top: 26, fontFamily: HEAD, fontWeight: 700, fontSize: 56, color: col}}>{a}</div>
        <div style={{position: 'absolute', left: 50, top: 108, fontFamily: BODY, fontWeight: 600, fontSize: 44, color: C.ice}}>{b}</div>
      </div>))}
  </AbsoluteFill>
);

/** half-covered sun over a still bright landscape */
export const Bright: React.FC<{t: number; top: string; sub: string; f?: number}> = ({t, top, sub, f = 0.5}) => (
  <AbsoluteFill><Photo n="thar0" t={t} dim={0.05} />
    <AbsoluteFill style={{background: 'linear-gradient(rgba(90,160,240,0.75), rgba(255,220,160,0.25) 60%, rgba(5,10,24,0.55))'}} />
    <svg width={W} height={H} style={{position: 'absolute'}}><Bite cx={1400 + t * 8} cy={430} r={190} f={f * ez(0.2, 2.5, t)} t={t} /></svg>
    <Txt x={110} y={300} t={t} at={0.2} size={92} center={false}>{top}</Txt>
    <Txt x={110} y={440} t={t} at={1.2} size={56} color={C.amber} center={false}>{sub}</Txt>
  </AbsoluteFill>
);
