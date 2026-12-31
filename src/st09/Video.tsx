import React from 'react';
import {AbsoluteFill, Img, Audio, staticFile, useCurrentFrame, Sequence, OffthreadVideo, random} from 'remotion';
import {Fonts, Logo, Captions, Vignette, SubPill, QrAd, Bg, Label, Glass, Arrow, SENT, FPS, ez, pop, C, HEAD, BODY, W, H} from './kit';

const N = SENT.length;
export const ST09_FRAMES = Math.ceil((SENT[N - 1][2] + 3) * FPS);
const dur = (i: number) => (i + 1 < N ? SENT[i + 1][1] : SENT[i][2] + 3) - SENT[i][1];

const Title: React.FC<{text?: string; sub?: string; credit?: string; t: number}> = ({text, sub, credit, t}) => (
  <>
    {text && <AbsoluteFill style={{background: 'linear-gradient(105deg, rgba(4,9,22,0.85) 0%, rgba(4,9,22,0.4) 34%, transparent 55%)'}} />}
    {text && <div style={{position: 'absolute', left: 90, top: 180, maxWidth: 900, opacity: ez(0.15, 0.6, t)}}>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 82, lineHeight: 1.08, color: C.ice, textShadow: '0 4px 24px #000'}}>{text}</div>
      {sub && <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 40, color: C.amber, marginTop: 18, textShadow: '0 3px 16px #000'}}>{sub}</div>}
    </div>}
    {credit && <div style={{position: 'absolute', right: 60, top: 40, fontFamily: BODY, fontSize: 24, color: '#fff', background: 'rgba(3,7,18,0.62)', padding: '6px 14px', borderRadius: 10}}>{credit}</div>}
  </>
);
// each footage file is used by one scene only and never loops
const V: React.FC<{n: string; t: number; text?: string; sub?: string; credit?: string; lift?: boolean}> = ({n, t, lift, ...p}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <OffthreadVideo src={staticFile(`st09/clips/${n}.mp4`)} muted style={{width: W, height: H, objectFit: 'cover', transform: lift ? 'translateY(-70px) scale(0.87)' : undefined}} />
    <Title t={t} {...p} />
  </AbsoluteFill>
);
const P: React.FC<{n: string; t: number; text?: string; sub?: string; credit?: string; fit?: 'cover' | 'contain'; out?: boolean}> = ({n, t, fit = 'cover', out, ...p}) => (
  <AbsoluteFill style={{background: '#04070F'}}>
    <Img src={staticFile(`st09/img/${n}.jpg`)} style={{width: W, height: H, objectFit: fit, objectPosition: fit === 'contain' && p.text ? '88% 50%' : '50% 50%', transformOrigin: fit === 'contain' && p.text ? '88% 50%' : '50% 50%', transform: `scale(${out ? 1.14 - 0.012 * t : 1.02 + 0.014 * t})`}} />
    <Title t={t} {...p} />
  </AbsoluteFill>
);

export const Space: React.FC<{t: number; children?: React.ReactNode; svg?: React.ReactNode; hue?: number}> = ({t, children, svg, hue}) => (
  <AbsoluteFill><Bg t={t} hue={hue} /><svg width={W} height={H} style={{position: 'absolute'}}>{svg}</svg>{children}</AbsoluteFill>
);
/** festival look for calendar scenes: maroon, slow sun rays, drifting kites (same as the thumbnail) */
const KITES = Array.from({length: 7}, (_, i) => ({x: random('kx' + i) * W, y: 80 + random('ky' + i) * 860, s: 0.28 + random('ks' + i) * 0.35, v: 10 + random('kv' + i) * 22}));
export const Fest: React.FC<{t: number; children?: React.ReactNode; svg?: React.ReactNode}> = ({t, children, svg}) => (
  <AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(1300px 900px at 50% 46%, #8a1c12, #3d0a08 62%, #180404)'}}>
    <div style={{position: 'absolute', left: -700, top: -1120, width: 3320, height: 3320, transform: `rotate(${t * 2.2}deg)`, background: 'repeating-conic-gradient(from 0deg, rgba(255,190,40,0.075) 0 6deg, transparent 6deg 12deg)'}} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {KITES.map((k, i) => <g key={i} opacity={0.27} transform={`translate(${(k.x + t * k.v) % W},${k.y - t * k.v * 0.5 + Math.sin(t * 1.4 + i) * 10}) scale(${k.s}) rotate(${12 + Math.sin(t * 1.6 + i) * 8})`}><path d="M0 -90 L80 0 L0 105 L-80 0Z" fill="#ffd257" /><path d="M0 -90 L80 0 L0 0Z" fill="#ff8a3c" /><path d="M0 105 L-80 0 L0 0Z" fill="#2DD4BF" /><path d="M0 105 q30 60 -10 120 q-30 50 10 110" fill="none" stroke="#fff" strokeWidth={4} /></g>)}
      {svg}
    </svg>{children}
  </AbsoluteFill>
);
const Big: React.FC<{t: number; top?: string; big: string; size?: number; color?: string; hue?: number}> = ({t, top, big, size = 170, color = C.amber, hue}) => (
  <Fest t={t}>
    {top && <Label x={0} y={290} align="center" text={top} at={0.1} abs={t} size={58} />}
    <div style={{position: 'absolute', left: 0, right: 0, top: 410, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: size, color, transform: `scale(${0.7 + 0.3 * pop(t, 0.2)})`, opacity: ez(0.15, 0.4, t), textShadow: `0 0 60px ${color}66`}}>{big}</div>
  </Fest>
);

export const Earth: React.FC<{x: number; y: number; r: number; k?: string}> = ({x, y, r, k = 'e'}) => (
  <g transform={`translate(${x},${y})`}>
    <clipPath id={`ec${k}`}><circle r={r} /></clipPath>
    <circle r={r * 1.05} fill="none" stroke="#5AA9FF" strokeOpacity={0.35} strokeWidth={r * 0.07} />
    <image href={staticFile('st09/img/earth.jpg')} x={-r} y={-r} width={r * 2} height={r * 2} clipPath={`url(#ec${k})`} />
  </g>
);
export const Sun: React.FC<{x: number; y: number; r: number; t?: number}> = ({x, y, r, t = 0}) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={r * 2.4} fill="#ffb020" opacity={0.1 + 0.03 * Math.sin(t * 3)} /><circle r={r * 1.6} fill="#ffb020" opacity={0.2} />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-r * 1.25} x2={0} y2={-r * 1.6} stroke="#ffd257" strokeWidth={r * 0.1} strokeLinecap="round" transform={`rotate(${i * 30 + t * 8})`} />)}
    <circle r={r} fill="#ffd257" /><circle r={r * 0.8} fill="#ffe59a" />
  </g>
);
/** wall-calendar page, the recurring object of this video */
export const Page: React.FC<{x: number; y: number; day: string; mon?: string; yr?: string; s?: number; rot?: number; col?: string; o?: number}> = ({x, y, day, mon = 'JANUARY', yr, s = 1, rot = 0, col = '#E5484D', o = 1}) => (
  <div style={{position: 'absolute', left: x - 200, top: y - 230, width: 400, height: 460, transform: `scale(${s}) rotate(${rot}deg)`, opacity: o, borderRadius: 26, overflow: 'hidden', background: 'linear-gradient(#ffffff,#e9edf5)', boxShadow: '0 40px 90px rgba(0,0,0,0.6)'}}>
    <div style={{height: 112, background: col, color: '#fff', fontFamily: HEAD, fontWeight: 700, fontSize: 56, textAlign: 'center', lineHeight: '112px', letterSpacing: 3}}>{mon}</div>
    {[90, 296].map((q) => <div key={q} style={{position: 'absolute', left: q, top: -14, width: 18, height: 52, borderRadius: 9, background: '#aeb8c8'}} />)}
    <div style={{textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: yr ? 226 : 250, lineHeight: yr ? '248px' : '330px', color: '#10182c'}}>{day}</div>
    {yr && <div style={{textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 60, color: '#5b6780'}}>{yr}</div>}
  </div>
);

/** real star map strip along the Sun's path. x = sidereal ecliptic longitude, east to the left as seen from India */
const eq2ec = (ra: number, de: number) => { const r = Math.PI / 180, e = 23.44 * r, a = ra * r, d = de * r; const b = Math.asin(Math.sin(d) * Math.cos(e) - Math.cos(d) * Math.sin(e) * Math.sin(a)); let l = Math.atan2(Math.sin(a) * Math.cos(e) + Math.tan(d) * Math.sin(e), Math.cos(a)) / r; if (l < 0) l += 360; return [l - 24.2, b / r]; };
const CAP = [[304.5, -12.5], [305.25, -14.8], [311.5, -25.3], [312.95, -26.9], [321.7, -22.4], [326.8, -16.1], [325, -16.7], [320.6, -16.8], [316.5, -17.2], [305.25, -14.8]].map(([a, d]) => eq2ec(a, d));
const SAG = [[276.04, -34.38], [275.25, -29.83], [271.45, -30.42], [276.04, -34.38], [285.65, -29.88], [286.7, -27.67], [283.8, -26.3], [281.4, -26.99], [276.99, -25.42], [275.25, -29.83], [281.4, -26.99], [285.65, -29.88]].map(([a, d]) => eq2ec(a, d));
const bx = (l: number, c = 268, k = 24) => 960 - (l - c) * k, by = (b: number, k = 24) => 560 - b * k;
const Band: React.FC<{t: number; sun?: number; text?: string; sub?: string; solst?: number; sank?: boolean; hl?: boolean; c?: number; k?: number; ruler?: boolean; tag?: string; foot?: string; kite?: boolean}> = ({t, sun, text, sub, solst, sank, hl, c = 268, k = 24, ruler, tag, foot = 'Star positions to scale, east on the left', kite}) => {
  const X = (l: number) => bx(l, c, k), Y = (b: number) => by(b, k);
  return (
    <Space t={t} svg={<>
      {Array.from({length: 170}, (_, i) => <circle key={i} cx={random('bx' + i) * W} cy={250 + random('by' + i) * 620} r={0.8 + random('br' + i) * 2} fill="#cfe2ff" opacity={0.25 + random('bo' + i) * 0.45} />)}
      <rect x={X(300)} y={330} width={30 * k} height={460} fill={C.amber} opacity={hl ? 0.16 + 0.05 * Math.sin(t * 4) : 0.07} />
      {[240, 270, 300, 330].map((l) => <line key={l} x1={X(l)} x2={X(l)} y1={330} y2={790} stroke={l === 270 ? C.amber : 'rgba(160,190,235,0.35)'} strokeWidth={l === 270 ? 6 : 3} strokeDasharray={l === 270 ? undefined : '10 12'} />)}
      <line x1={0} x2={W} y1={560} y2={560} stroke="#ffd257" strokeOpacity={0.5} strokeWidth={3} strokeDasharray="4 14" />
      {[CAP, SAG].map((s, i) => <g key={i} opacity={i === 0 || !hl ? 1 : 0.5}><polyline points={s.map(([l, b]) => `${X(l)},${Y(b)}`).join(' ')} fill="none" stroke={i ? '#8FA3C4' : C.amber} strokeWidth={4} strokeOpacity={0.8} strokeDasharray={hl && i === 0 ? 3000 : undefined} strokeDashoffset={hl && i === 0 ? 3000 * (1 - ez(0, 0.9, t)) : undefined} />{s.map(([l, b], j) => <circle key={j} cx={X(l)} cy={Y(b)} r={8} fill="#fff" />)}</g>)}
      {[[285, 'MAKAR (Capricorn)', C.amber], [255, 'DHANU (Sagittarius)', C.dim]].map(([l, s, q]) => <text key={s} x={X(l as number)} y={318} textAnchor="middle" fontSize={36} fontWeight={700} fill={q as string} fontFamily="IN,sans-serif">{s}</text>)}
      {ruler && Array.from({length: 31}, (_, i) => 240 + i * 3).map((l, i) => <g key={l} opacity={ez(i * 0.03, i * 0.03 + 0.2, t)}><line x1={X(l)} x2={X(l)} y1={790} y2={i % 5 ? 815 : 835} stroke={C.teal} strokeWidth={4} /></g>)}
      {ruler && <line x1={X(330)} x2={X(240)} y1={790} y2={790} stroke={C.teal} strokeWidth={5} />}
      {ruler && sun !== undefined && <line x1={X(sun)} x2={X(sun)} y1={600} y2={835} stroke={C.teal} strokeWidth={6} />}
      {sun !== undefined && <Sun x={X(sun)} y={560} r={42} t={t} />}
      {kite && <g><path d={`M${X(270)} 790 Q${X(270) + 60} 700 ${X(270) + Math.sin(t * 2) * 14} 640`} fill="none" stroke="#fff" strokeWidth={3} /><g transform={`translate(${X(270) + Math.sin(t * 2) * 14},560) rotate(${Math.sin(t * 2) * 6})`}><path d="M0 -90 L80 0 L0 105 L-80 0Z" fill={C.red} /><path d="M0 -90 L80 0 L0 0Z" fill={C.amber} /><path d="M0 105 L-80 0 L0 0Z" fill={C.teal} /></g></g>}
      {solst !== undefined && <g transform={`translate(${X(solst)},560)`}><path d="M0 -60 L34 -118 H-34Z" fill={C.teal} /><circle r={16} fill={C.teal} /><rect x={-190} y={-192} width={380} height={66} rx={33} fill="#062a2a" stroke={C.teal} strokeWidth={3} /><text y={-147} textAnchor="middle" fontSize={34} fontWeight={700} fill={C.teal} fontFamily="IN,sans-serif">Winter solstice point</text></g>}
      {sank && <g transform={`translate(${X(270)},790)`}><rect x={-160} y={6} width={320} height={64} rx={32} fill="#33230a" stroke={C.amber} strokeWidth={3} /><text y={50} textAnchor="middle" fontSize={34} fontWeight={700} fill={C.amber} fontFamily="IN,sans-serif">Makar Sankranti</text></g>}
    </>}>
      {text && <Label x={0} y={150} align="center" text={text} at={0.1} abs={t} size={66} font={HEAD} />}
      {sub && <Label x={0} y={238} align="center" text={sub} at={0.35} abs={t} size={40} color={C.amber} />}
      {tag && <Label x={0} y={842} align="center" text={tag} at={0.5} abs={t} size={40} color={C.teal} />}
      <Label x={1220} y={1036} align="right" text={foot} at={0.3} abs={t} size={22} color={C.dim} />
    </Space>
  );
};

const Dates: React.FC<{t: number; mode: 'next' | 'crept'; }> = ({t, mode}) => {
  const xs = [380, 700, 1020, 1340], q = mode === 'crept' ? ez(0.3, 2.2, t) * 3 : 3 + ez(0.5, 2.6, t) * 0.72; const px = 380 + q * 320;
  return (
    <Fest t={t} svg={<>
      <line x1={220} x2={220 + 1480 * ez(0, 0.8, t)} y1={620} y2={620} stroke="rgba(160,190,235,0.5)" strokeWidth={8} strokeLinecap="round" />
      {mode === 'next' && <path d="M1660 585 L1720 620 L1660 655" fill="none" stroke={C.amber} strokeWidth={10} strokeLinecap="round" />}
      {xs.map((x, i) => <g key={x}><circle cx={x} cy={620} r={20} fill={q >= i - 0.05 ? C.amber : '#6b2a22'} /><text x={x} y={720} textAnchor="middle" fontSize={64} fontWeight={700} fill={q >= i - 0.05 ? C.ice : '#c9a59c'} fontFamily="CD,sans-serif">{12 + i} Jan</text></g>)}
      {mode === 'next' && <text x={1640} y={800} textAnchor="middle" fontSize={130} fontWeight={700} fill={C.amber} fontFamily="CD,sans-serif" opacity={ez(1.2, 1.8, t)}>?</text>}
      <g transform={`translate(${px},${520 - Math.abs(Math.sin(q * Math.PI)) * 40})`}><path d="M0 -70 L64 0 L0 86 L-64 0Z" fill={C.red} /><path d="M0 -70 L64 0 L0 0Z" fill={C.amber} /><path d="M0 86 L-64 0 L0 0Z" fill={C.teal} /></g>
    </>}>
      <Label x={0} y={220} align="center" text={mode === 'crept' ? 'From 12 January to 15 January' : 'Where is the festival heading next?'} at={0.1} abs={t} size={76} font={HEAD} />
      {mode === 'crept' && <Label x={0} y={320} align="center" text="Why does the date creep?" at={0.6} abs={t} size={46} color={C.amber} />}
    </Fest>
  );
};
const Pages2: React.FC<{t: number}> = ({t}) => (
  <Fest t={t} svg={<Arrow x1={830} y1={560} x2={1090} y2={560} p={ez(1, 1.8, t)} w={16} />}>
    <Page x={560} y={560} day="12" yr="1863" s={0.95} rot={-3} o={0.75} />
    <Page x={1360} y={560} day="15" yr="2027" s={0.4 + 0.75 * pop(t, 0.2)} rot={2} col={C.teal} />
    <Label x={0} y={190} align="center" text="Same festival, new date" at={0.2} abs={t} size={76} font={HEAD} />
  </Fest>
);
const Mover: React.FC<{t: number}> = ({t}) => (
  <Fest t={t}>
    {[0, 1, 2].map((i) => <Page key={i} x={700 + i * 130 + t * 60} y={600} day={String(12 + i)} s={0.9} o={0.16 + i * 0.12} />)}
    <Page x={1100 + t * 60} y={600} day="15" s={1} rot={Math.sin(t * 18) * 2} col={C.teal} />
    <Label x={0} y={180} align="center" text="Who moved it?" at={0} abs={t + 0.3} size={120} font={HEAD} color={C.amber} />
  </Fest>
);
const Crossing: React.FC<{t: number}> = ({t}) => (
  <Space t={t} svg={<><line x1={960} x2={960} y1={360} y2={860} stroke={C.amber} strokeWidth={10} strokeDasharray="26 18" /><path d="M500 620 H1420" stroke="rgba(160,190,235,0.4)" strokeWidth={5} strokeDasharray="8 16" /><Sun x={1380 - ez(0.2, 1.7, t) * 840} y={620} r={70} t={t} /></>}>
    <Label x={0} y={190} align="center" text="Sankranti = a crossing" at={0} abs={t + 0.2} size={100} font={HEAD} />
  </Space>
);
/** Earth goes round, the line of sight sweeps the far stars */
export const Sight: React.FC<{t: number}> = ({t}) => {
  const a = 2.5 - t * 0.35, ex = 960 + Math.cos(a) * 250, ey = 590 + Math.sin(a) * 160, d = Math.hypot(960 - ex, 590 - ey), fx = 960 + ((960 - ex) / d) * 700, fy = 590 + ((590 - ey) / d) * 340;
  return (
    <Space t={t} svg={<>
      <ellipse cx={960} cy={590} rx={250} ry={160} fill="none" stroke="#5AA9FF" strokeOpacity={0.6} strokeWidth={4} strokeDasharray="10 10" />
      <ellipse cx={960} cy={590} rx={740} ry={360} fill="none" stroke="rgba(160,190,235,0.25)" strokeWidth={54} />
      {Array.from({length: 60}, (_, i) => { const b = (i / 60) * 6.283; return <circle key={i} cx={960 + Math.cos(b) * (720 + random('q' + i) * 45)} cy={590 + Math.sin(b) * (345 + random('w' + i) * 32)} r={2 + random('e' + i) * 5} fill="#fff" />; })}
      <line x1={ex} y1={ey} x2={fx} y2={fy} stroke={C.amber} strokeWidth={6} strokeDasharray="16 12" />
      <circle cx={fx} cy={fy} r={40} fill="none" stroke={C.amber} strokeWidth={6} /><circle cx={fx} cy={fy} r={20} fill="#ffd257" opacity={0.75} />
      <Sun x={960} y={590} r={56} t={t} /><Earth x={ex} y={ey} r={34} k="s" />
    </>}>
      <Label x={0} y={140} align="center" text="Earth moves, so the Sun seems to shift" at={0.1} abs={t} size={64} font={HEAD} />
      <Label x={960} y={890} align="center" text="Dashed line: where we see the Sun against the stars. Not to scale" at={0.6} abs={t} size={28} color={C.dim} />
    </Space>
  );
};
const Clock: React.FC<{t: number}> = ({t}) => {
  const m = 1275 - (1 - ez(0.8, 3.6, t)) * 200;
  return (
    <Fest t={t} svg={<g transform="translate(1330,600)" opacity={ez(0.3, 0.7, t)}>
      <circle r={225} fill="#0d1c3d" stroke={C.ice} strokeWidth={12} />
      {Array.from({length: 12}, (_, i) => <line key={i} y1={-198} y2={i % 3 ? -178 : -164} stroke={C.ice} strokeWidth={i % 3 ? 5 : 10} transform={`rotate(${i * 30})`} />)}
      <line y1={20} y2={-110} stroke={C.ice} strokeWidth={16} strokeLinecap="round" transform={`rotate(${m * 0.5})`} /><line y1={26} y2={-160} stroke={C.amber} strokeWidth={9} strokeLinecap="round" transform={`rotate(${m * 6})`} /><circle r={14} fill={C.amber} />
    </g>}>
      <Page x={600} y={600} day="14" yr="2027" s={0.6 + 0.4 * pop(t, 0)} />
      <Label x={0} y={170} align="center" text="The Sun enters Makar" at={0.1} abs={t} size={78} font={HEAD} />
      <Label x={1330} y={846} align="center" text="About 9:15 pm, India" at={2.6} abs={t} size={46} color={C.amber} />
    </Fest>
  );
};
const OneYear: React.FC<{t: number}> = ({t}) => (
  <Fest t={t}>
    {['1863', '1900', '1950', '2000', '2027'].map((y, i) => <div key={y} style={{position: 'absolute', left: 180 + i * 320, top: 470, width: 280, height: 250, borderRadius: 26, background: i === 4 ? 'rgba(6,60,54,0.9)' : 'rgba(30,5,4,0.6)', border: `4px solid ${i === 4 ? C.teal : 'rgba(160,190,235,0.3)'}`, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, transform: `scale(${pop(t, i * 0.08)})`}}><div style={{fontSize: 56, color: C.ice, marginTop: 34}}>{y}</div><div style={{fontSize: 90, color: i === 4 ? C.teal : C.amber}}>{i === 4 ? '✓' : '?'}</div></div>)}
    <Label x={0} y={230} align="center" text="That explains only one year" at={0} abs={t + 0.2} size={84} font={HEAD} />
  </Fest>
);
/** axis cone shared by the toy top and Earth */
export const Wob: React.FC<{t: number; who: 'top' | 'earth' | 'pull' | 'turn' | 'name'; text: string; sub?: string}> = ({t, who, text, sub}) => {
  const a = t * (who === 'turn' ? 1.7 : who === 'top' ? 2 : 1.3), tilt = who === 'top' ? 17 : 23.4, cx = 960, cy = who === 'top' ? 800 : 640, L = who === 'top' ? 430 : 330;
  const rx = Math.sin((tilt * Math.PI) / 180) * L, tx = Math.cos(a) * rx, ty = -Math.cos((tilt * Math.PI) / 180) * L + Math.sin(a) * rx * 0.28, ang = (Math.atan2(tx, -ty) * 180) / Math.PI;
  const yr = Math.round(26000 * ez(0.2, 3, t, (x) => x));
  return (
    <Space t={t} svg={<>
      <ellipse cx={cx} cy={cy - Math.cos((tilt * Math.PI) / 180) * L} rx={rx} ry={rx * 0.28} fill="none" stroke={C.amber} strokeWidth={7} strokeDasharray={who === 'turn' ? undefined : '18 12'} opacity={who === 'turn' ? 0.35 : 0.9} />
      {who === 'turn' && <ellipse cx={cx} cy={cy - Math.cos((tilt * Math.PI) / 180) * L} rx={rx} ry={rx * 0.28} fill="none" stroke={C.amber} strokeWidth={12} pathLength={100} strokeDasharray={`${ez(0.2, 3, t, (x) => x) * 100} 100`} />}
      <line x1={cx} y1={cy} x2={cx + tx} y2={cy + ty} stroke={C.ice} strokeWidth={9} strokeLinecap="round" /><circle cx={cx + tx} cy={cy + ty} r={15} fill={C.amber} />
      {who === 'top' ? <g transform={`translate(${cx},${cy}) rotate(${ang})`}>
        <path d="M0 0 L-150 -180 Q-160 -250 -60 -262 L60 -262 Q160 -250 150 -180Z" fill="#c2622d" /><path d="M-150 -180 Q0 -140 150 -180 L128 -153 Q0 -112 -128 -153Z" fill="#ffd257" /><path d="M-104 -124 Q0 -92 104 -124 L82 -98 Q0 -72 -82 -98Z" fill={C.teal} />
        {[0, 1, 2].map((i) => { const u = ((t * 1.4 + i / 3) % 1) * 2 - 1; return <ellipse key={i} cx={u * 130} cy={-214} rx={10 * (1 - Math.abs(u)) + 2} ry={26} fill="#7d3514" opacity={0.7} />; })}
        <rect x="-13" y="-330" width="26" height="72" rx="8" fill="#8a4a22" /></g>
        : <g transform={`rotate(${ang * 0.5},${cx},${cy})`}>{who === 'pull' && <ellipse cx={cx} cy={cy} rx={222} ry={176} fill="#5AA9FF" opacity={0.45} transform={`rotate(${ang * 0.5},${cx},${cy})`} />}<Earth x={cx} y={cy} r={175} k="w" /></g>}
      {who === 'pull' && <><Sun x={190} y={640} r={95} t={t} /><g transform="translate(1690,560)"><clipPath id="mn"><circle r={72} /></clipPath><image href={staticFile('st09/img/moon.jpg')} x={-72} y={-72} width={144} height={144} clipPath="url(#mn)" preserveAspectRatio="xMidYMid slice" /></g><Arrow x1={720} y1={655} x2={400} y2={645} p={ez(0.3, 1.1, t)} w={14} /><Arrow x1={1200} y1={625} x2={1560} y2={575} p={ez(0.8, 1.6, t)} color={C.teal} w={14} /></>}
      {who === 'top' && <ellipse cx={960} cy={812} rx={240} ry={20} fill="rgba(0,0,0,0.45)" />}
    </>}>
      <Label x={0} y={130} align="center" text={text} at={0} abs={t + 0.15} size={74} font={HEAD} />
      {sub && <Label x={0} y={225} align="center" text={sub} at={0.4} abs={t} size={40} color={C.amber} />}
      {who === 'turn' && <div style={{position: 'absolute', right: 150, top: 470, textAlign: 'right', fontFamily: HEAD, fontWeight: 700, fontSize: 130, color: C.amber}}>{yr.toLocaleString('en-IN')}<div style={{fontSize: 48, color: C.ice}}>years</div></div>}
      {who === 'pull' && <Label x={960} y={870} align="center" text="Bulge exaggerated, not to scale" at={0.3} abs={t} size={28} color={C.dim} />}
    </Space>
  );
};
/** the point in the northern sky the axis aims at */
const PoleSky: React.FC<{t: number}> = ({t}) => {
  const a = -1.57 + ez(0, 1.8, t, (x) => x) * 3;
  return (
    <Space t={t} svg={<>
      {Array.from({length: 150}, (_, i) => <circle key={i} cx={random('px' + i) * W} cy={random('py' + i) * H} r={1 + random('pr' + i) * 2.4} fill="#cfe2ff" opacity={0.6} />)}
      <circle cx={960} cy={600} r={260} fill="none" stroke={C.amber} strokeWidth={6} strokeDasharray="16 12" />
      <path d={`M960 340 A260 260 0 0 1 ${960 + Math.cos(a) * 260} ${600 + Math.sin(a) * 260}`} fill="none" stroke={C.amber} strokeWidth={14} />
      <circle cx={960 + Math.cos(a) * 260} cy={600 + Math.sin(a) * 260} r={20} fill="#fff" />
      <text x={960} y={615} textAnchor="middle" fontSize={40} fill={C.ice} fontFamily="IN,sans-serif">Path of Earth's axis</text>
    </>}><Label x={0} y={130} align="center" text="PRECESSION" at={0} abs={t + 0.2} size={130} font={HEAD} color={C.amber} /></Space>
  );
};
const Phone: React.FC<{t: number}> = ({t}) => (
  <Space t={t}>
    <div style={{position: 'absolute', left: 330, top: 210, width: 380, height: 690, borderRadius: 54, background: '#0b0f1a', border: '10px solid #3b465e', boxShadow: '0 40px 100px rgba(0,0,0,0.6)', transform: `rotate(-4deg) scale(${0.85 + 0.15 * pop(t, 0)})`}}>
      <div style={{margin: 22, borderRadius: 34, height: 626, background: '#f5f7fb', overflow: 'hidden', fontFamily: BODY}}>
        <div style={{background: C.teal, color: '#04231f', fontWeight: 700, fontSize: 34, padding: '26px 24px'}}>January 2027</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', padding: 12, rowGap: 14, fontSize: 24, fontWeight: 600, color: '#33405c', textAlign: 'center'}}>
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <div key={'h' + i} style={{color: '#8a94a8'}}>{d}</div>)}
          {Array.from({length: 4}, (_, i) => <div key={'b' + i} />)}
          {Array.from({length: 31}, (_, i) => <div key={i} style={{height: 42, lineHeight: '42px', borderRadius: 21, background: i === 14 ? C.red : undefined, color: i === 14 ? '#fff' : undefined}}>{i + 1}</div>)}
        </div>
      </div>
    </div>
    {[['Winter', '#8ecbff'], ['Summer', '#ffb020'], ['Monsoon', '#2DD4BF'], ['Autumn', '#ff8a5c']].map(([s, c], i) => <div key={s} style={{position: 'absolute', left: 900 + (i % 2) * 400, top: 430 + Math.floor(i / 2) * 210, width: 360, height: 170, borderRadius: 26, border: `4px solid ${c}`, background: c + '22', color: c, fontFamily: HEAD, fontWeight: 700, fontSize: 62, textAlign: 'center', lineHeight: '160px', transform: `scale(${pop(t, 0.3 + i * 0.15)})`}}>{s}</div>)}
    <Label x={900} y={260} text="Your calendar follows the seasons" at={0.1} abs={t} size={58} font={HEAD} />
  </Space>
);
const Drift: React.FC<{t: number}> = ({t}) => {
  const p = ez(0.4, 3.6, t, (x) => x);
  return (
    <Space t={t} svg={<>
      {[[430, C.teal], [680, C.amber]].map(([y, c], i) => <g key={y}><line x1={300} x2={1640} y1={y as number} y2={y as number} stroke="rgba(160,190,235,0.35)" strokeWidth={8} />{Array.from({length: 12}, (_, j) => <line key={j} x1={300 + j * 121.8} x2={300 + j * 121.8} y1={(y as number) - 18} y2={(y as number) + 18} stroke="rgba(160,190,235,0.45)" strokeWidth={4} />)}<circle cx={i ? 420 + p * 970 : 420} cy={y as number} r={36} fill={c as string} /></g>)}
      <line x1={420} x2={420} y1={466} y2={760} stroke={C.teal} strokeWidth={4} strokeDasharray="10 10" /><Arrow x1={440} y1={760} x2={420 + 970} y2={760} p={p} w={10} />
    </>}>
      <Label x={300} y={330} text="Calendar: seasons" at={0} abs={t + 0.2} size={44} color={C.teal} /><Label x={300} y={580} text="Festival: stars" at={0} abs={t + 0.2} size={44} color={C.amber} />
      <Label x={0} y={150} align="center" text="1 day apart every 70 years" at={0.3} abs={t} size={88} font={HEAD} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 66, color: C.amber}}>{Math.round(p * 8) * 70} years: {Math.round(p * 8)} days</div>
    </Space>
  );
};
/** eastern horizon: sunrise point slides south until 22 December, then north */
const Horizon: React.FC<{t: number; mode: 'uttar' | 'turn'}> = ({t, mode}) => {
  const p = mode === 'uttar' ? 1 - ez(0.2, 2, t) * 0.9 : t < 2.4 ? ez(0.1, 2.2, t) : 1 - ez(2.6, 5, t) * 0.55; const x = 560 + p * 860;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(#0d1a40 0%, #6b3a5e 48%, #ff9a4a 74%)'}} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <Sun x={x} y={735} r={70} t={t} /><path d={`M0 790 Q480 748 960 786 T1920 770 V1080 H0Z`} fill="#0a0f1e" />
        <path d="M80 792 q40 -90 80 0Z M1720 786 q50 -120 100 0Z M1650 786 q36 -80 72 0Z" fill="#0a0f1e" />
        {[[560, 'NORTH'], [1420, 'SOUTH']].map(([q, s]) => <text key={s} x={q} y={880} textAnchor="middle" fontSize={48} fontWeight={700} fill={C.ice} fontFamily="IN,sans-serif">{s === 'NORTH' ? '← ' + s : s + ' →'}</text>)}
        {(mode === 'uttar' || t > 2.6) && <Arrow x1={1400} y1={560} x2={mode === 'uttar' ? 640 : 960} y2={560} p={mode === 'uttar' ? ez(0.2, 1.6, t) : ez(2.6, 4.2, t)} w={18} />}
        {mode === 'turn' && t < 2.4 && <Arrow x1={620} y1={560} x2={1380} y2={560} p={ez(0.1, 1.9, t)} color={C.dim} w={10} />}
      </svg>
      {mode === 'uttar' ? <><Label x={0} y={180} align="center" text="UTTARAYAN" at={0} abs={t + 0.2} size={130} font={HEAD} color={C.amber} /><Label x={0} y={340} align="center" text="The Sun's northward journey" at={0.3} abs={t} size={54} /></>
        : <><Label x={0} y={170} align="center" text="The Sun really turns north" at={0.1} abs={t} size={82} font={HEAD} /><Label x={0} y={280} align="center" text="Around 22 December: winter solstice" at={1.2} abs={t} size={58} color={C.amber} /></>}
      <Label x={960} y={1036} align="center" text="Sunrise point, looking east. Illustration" at={0.2} abs={t} size={22} color={C.dim} />
    </AbsoluteFill>
  );
};
const Noon: React.FC<{t: number}> = ({t}) => {
  const p = ez(0.2, 3.2, t), h = 230 + p * 250;
  return (
    <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#123a78, #5b93cf 78%)'}} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {[0, 0.33, 0.66, 1].filter((q) => q <= p + 0.01).map((q) => <path key={q} d={`M${640 - q * 130} 800 Q960 ${800 - (230 + q * 250) * 2} ${1280 + q * 130} 800`} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={4} strokeDasharray="12 12" />)}
        <path d={`M${640 - p * 130} 800 Q960 ${800 - h * 2} ${1280 + p * 130} 800`} fill="none" stroke="#ffd257" strokeWidth={8} />
        <Sun x={960} y={800 - h} r={52} t={t} /><rect x={0} y={800} width={W} height={280} fill="#1c3a1e" /><path d="M940 800 v-70 h40 v70Z" fill="#0c1a0e" /><circle cx={960} cy={712} r={20} fill="#0c1a0e" />
      </svg>
      <Label x={90} y={180} text="Noon Sun climbs" at={0.1} abs={t} size={74} font={HEAD} /><Label x={90} y={280} text="Days grow longer" at={dur(33) * 0.55} abs={t} size={56} color={C.amber} />
      <div style={{position: 'absolute', left: 560, top: 850, width: 800, height: 46, borderRadius: 23, background: 'rgba(0,0,0,0.45)', overflow: 'hidden', opacity: ez(dur(33) * 0.5, dur(33) * 0.6, t)}}><div style={{width: `${43 + p * 7}%`, height: '100%', background: '#ffd257', color: '#3a2500', fontFamily: BODY, fontWeight: 700, fontSize: 30, lineHeight: '46px', textAlign: 'center'}}>Daylight</div></div>
    </AbsoluteFill>
  );
};
/** share of years with the festival on the 15th (own calculation, after-sunset rule) */
const Bars: React.FC<{t: number}> = ({t}) => (
  <Fest t={t}>
    <Label x={0} y={150} align="center" text="The 15th becomes more common" at={0} abs={t + 0.2} size={80} font={HEAD} />
    {([['1987-2006', 5], ['2007-2026', 10], ['2027-2046', 11], ['2047-2066', 15], ['2087-2106', 20]] as [string, number][]).map(([l, v], i) => { const p = ez(i * 0.12, i * 0.12 + 0.6, t); return <React.Fragment key={l}>
      <div style={{position: 'absolute', left: 250 + i * 290, bottom: 270, width: 200, height: v * 20 * p, borderRadius: '18px 18px 0 0', background: i > 1 ? `linear-gradient(${C.amber}, #a86a00)` : 'linear-gradient(#ffffff, #c9b3a8)'}} />
      <div style={{position: 'absolute', left: 250 + i * 290, bottom: 280 + v * 20 * p, width: 200, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 60, color: C.ice}}>{Math.round(v * p)}</div>
      <div style={{position: 'absolute', left: 230 + i * 290, bottom: 215, width: 240, textAlign: 'center', fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.ice}}>{l}</div></React.Fragment>; })}
    <Label x={960} y={258} align="center" text="Years out of 20 with Sankranti on 15 January (our calculation)" at={0.2} abs={t} size={32} color="#f0d9cf" />
  </Fest>
);
const Future: React.FC<{t: number}> = ({t}) => {
  const L = dur(40), y = 2027 + ez(0.2, L * 0.42, t) * 673 + ez(L * 0.52, L * 0.92, t) * 800, d = 15 + ((y - 2027) * 0.01386), x = 260 + ((d - 15) / 22) * 1400;
  return (
    <Fest t={t} svg={<>
      <rect x={260} y={600} width={(17 / 22) * 1400} height={40} rx={20} fill="rgba(255,255,255,0.28)" /><rect x={260 + (17 / 22) * 1400} y={600} width={(5 / 22) * 1400} height={40} rx={20} fill="rgba(255,176,32,0.45)" />
      {[[15, '15 Jan'], [20, '20 Jan'], [25, '25 Jan'], [32, '1 Feb'], [36, '5 Feb']].map(([q, s]) => <text key={s} x={260 + (((q as number) - 15) / 22) * 1400} y={700} textAnchor="middle" fontSize={40} fontWeight={700} fill={C.ice} fontFamily="IN,sans-serif">{s}</text>)}
      <g transform={`translate(${x},530) scale(0.9)`}><path d="M0 -70 L64 0 L0 86 L-64 0Z" fill={C.red} /><path d="M0 -70 L64 0 L0 0Z" fill={C.amber} /><path d="M0 86 L-64 0 L0 0Z" fill={C.teal} /></g>
    </>}>
      <Label x={0} y={170} align="center" text={t > dur(40) * 0.5 ? 'Much later: February' : 'In a few centuries: late January'} at={0} abs={t + 0.2} size={80} font={HEAD} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 280, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 90, color: C.amber}}>about {Math.round(y / 50) * 50}</div>
      <Label x={960} y={800} align="center" text="Our calculation: about one day every 72 years" at={0.4} abs={t} size={32} color="#f0d9cf" />
    </Fest>
  );
};
const Four: React.FC<{t: number}> = ({t}) => {
  const L = dur(42);
  return <Fest t={t}>{([['lohri', 'Lohri', 'Punjab', 0, 'Satish Krishnamurthy, CC BY 2.0'], ['pongal', 'Pongal', 'Tamil Nadu', 0.2, 'Ssuranjna, CC BY-SA 3.0'], ['bihu', 'Magh Bihu', 'Assam', 0.46, 'Nilotpal Hazarika123, CC BY-SA 4.0'], ['kiteD', 'Kites', 'Gujarat', 0.66, 'Gopalkhetani, CC BY-SA 4.0']] as [string, string, string, number, string][]).map(([n, a, b, q, cr], i) => { const on = ez(q * L, q * L + 0.35, t); const act = t >= q * L && (i === 3 || t < [0.2, 0.46, 0.66, 1][i] * L); return (
    <div key={n} style={{position: 'absolute', left: 60 + i * 455, top: 150, width: 435, height: 720, borderRadius: 26, overflow: 'hidden', border: `5px solid ${act ? C.amber : 'rgba(160,190,235,0.3)'}`, opacity: 0.12 + 0.88 * on, transform: `translateY(${(1 - on) * 40}px) scale(${act ? 1.03 : 0.98})`}}>
      <Img src={staticFile(`st09/img/${n}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.05 + 0.012 * t})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '90px 20px 26px', background: 'linear-gradient(transparent, rgba(3,6,16,0.95))', textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 60, color: C.ice}}>{a}<div style={{fontFamily: BODY, fontSize: 36, color: C.amber}}>{b}</div><div style={{fontFamily: BODY, fontWeight: 500, fontSize: 17, color: 'rgba(232,241,255,0.75)'}}>Photo: {cr}</div></div>
    </div>); })}</Fest>;
};
const Danger: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><P n="manjha" t={t} credit="Manjha maker, India. Photo: Samarthmandavia, CC BY-SA 4.0" /><AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(4,9,22,0.55), rgba(4,9,22,0.25) 45%, rgba(4,9,22,0.8))'}} />
    <Label x={90} y={180} text="Glass coated and nylon string" at={0} abs={t + 0.2} size={76} font={HEAD} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <g transform={`translate(1500,330) scale(${pop(t, dur(45) * 0.42) * 1.5})`}><path d="M-110 -20 Q-60 -80 0 -10 Q60 -80 110 -20 Q55 -45 14 14 L22 44 L0 34 L-22 44 L-14 14 Q-55 -45 -110 -20Z" fill="#fff" /></g>
      <g transform={`translate(1500,690) scale(${pop(t, dur(45) * 0.68) * 1.2})`} stroke="#fff" fill="none" strokeWidth={12} strokeLinecap="round"><circle cx="-85" cy="50" r="36" /><circle cx="85" cy="50" r="36" /><path d="M-85 50 L-25 5 H45 L85 50 M45 5 L30 -35 H60 M-45 5 H-5" /><path d="M-22 0 L-8 -62 L34 -30" /><circle cx="0" cy="-92" r="20" fill="#fff" /></g>
    </svg>
    <Label x={1500} y={410} align="center" text="cuts birds" at={dur(45) * 0.45} abs={t} size={48} /><Label x={1500} y={818} align="center" text="and riders" at={dur(45) * 0.7} abs={t} size={48} />
  </AbsoluteFill>
);
const Answer: React.FC<{t: number}> = ({t}) => { const L = dur(47); return (
  <Space t={t} svg={<g transform="translate(960,700)" />}>
    {([['Festival', 'follows the stars', C.amber, 0], ['Calendar', 'follows the seasons', C.teal, 0.31], ["Earth's slow wobble", 'keeps them drifting apart', C.blue, 0.55]] as [string, string, string, number][]).map(([a, b, c, q], i) => { const p = pop(t, q * L + 0.05); return (
      <Glass key={a} x={i === 2 ? 360 : 200 + i * 780} y={i === 2 ? 580 : 210} w={i === 2 ? 1200 : 740} h={300} style={{transform: `scale(${p}) translateX(${i === 2 ? 0 : (i ? 1 : -1) * ez(0.6 * L, L, t) * 60}px)`, border: `4px solid ${c}`}}>
        <div style={{textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 86, color: c, marginTop: 60}}>{a}</div><div style={{textAlign: 'center', fontFamily: BODY, fontWeight: 600, fontSize: 46, color: C.ice, marginTop: 14}}>{b}</div>
      </Glass>); })}
  </Space>); };
const Poll: React.FC<{t: number}> = ({t}) => (
  <Fest t={t}>
    <Page x={640} y={580} day="14" s={0.95 * pop(t, 0.1)} rot={-3 + Math.sin(t * 3) * 2} /><Page x={1280} y={580} day="15" s={0.95 * pop(t, 0.25)} rot={3 - Math.sin(t * 3) * 2} col={C.teal} />
    <Label x={0} y={545} align="center" text="or" at={0.3} abs={t} size={80} font={HEAD} color={C.amber} />
    <Label x={0} y={170} align="center" text="Save it. Share it at home." at={0} abs={t + 0.2} size={88} font={HEAD} />
  </Fest>
);
const NEXT_BATH = 0.55;
const CC = 'CC BY-SA 4.0';
const LIST: [number, (t: number) => React.ReactNode][] = [
  [0, (t) => <P n="viv" t={t} fit="contain" text="Born on Makar Sankranti" sub="Swami Vivekananda" credit="Photo, 1893: public domain" />],
  [1, (t) => <Fest t={t}><Page x={960} y={580} day="12" yr="1863" s={0.5 + 0.7 * pop(t, 0)} /></Fest>],
  [2, (t) => <Pages2 t={t} />],
  [3, (t) => <Mover t={t} />],
  [4, (t) => <V n="trailsA" t={t} text="The answer is above you" sub="And it is still moving" credit="Video: PsamatheM, CC BY-SA 4.0" />],
  [5, (t) => <Dates t={t} mode="next" />],
  [6, (t) => <Big t={t} top="First, what does the word mean?" big="Sankranti = ?" />],
  [7, (t) => <Crossing t={t} />],
  [8, (t) => <Band t={t} sun={262 + ez(0.2, 3.8, t, (x) => x) * 16} text="From one zodiac sign into the next" />],
  [9, (t) => <Band t={t} hl c={287} k={34} text="Makar = Capricorn" />],
  [10, (t) => <Band t={t} hl sank sun={266 + ez(0.2, 2.4, t) * 7} text="The day the Sun enters Capricorn" />],
  [11, (t) => <V n="sdo" t={t} text="The Sun does not travel there" credit="NASA's Goddard Space Flight Center/SDO" />],
  [12, (t) => <Sight t={t} />],
  [13, (t) => <Band t={t} ruler sun={264 + t * 1.6} text="Our traditional calendar" sub="Measures the Sun against the stars" />],
  [14, (t) => <Clock t={t} />],
  [15, (t) => <V n="sunset" t={t} text="After sunset" credit="Video: valunik, CC BY 3.0" />],
  [16, (t) => <AbsoluteFill><V n="snan" t={t} text="The holy bath" sub="Makar Sankranti, Kolkata" credit="Video: Biswarup Ganguly, CC BY 3.0" /><div style={{opacity: ez(dur(16) * NEXT_BATH, dur(16) * NEXT_BATH + 0.3, t)}}><Page x={1560} y={560} day="15" s={0.8 * pop(t, dur(16) * NEXT_BATH)} col={C.teal} /><Label x={1560} y={770} align="center" text="Next morning" at={dur(16) * NEXT_BATH} abs={t} size={50} /></div></AbsoluteFill>],
  [17, (t) => <OneYear t={t} />],
  [18, (t) => <Dates t={t} mode="crept" />],
  [19, (t) => <V n="top" t={t} text="A spinning top" credit="Video: Clément Bucco-Lechat, CC BY-SA 3.0" />],
  [20, (t) => <Wob t={t} who="top" text="Its axis draws a slow circle" />],
  [21, (t) => <Wob t={t} who="earth" text="Earth does the same" />],
  [22, (t) => <Wob t={t} who="pull" text="Sun and Moon pull the bulge" sub="So the axis wobbles" />],
  [23, (t) => <Wob t={t} who="turn" text="One full wobble" />],
  [24, (t) => <PoleSky t={t} />],
  [25, (t) => <Band t={t} solst={258 - ez(0.8, 4.8, t, (x) => x) * 10} text="The point where seasons turn" sub="slides slowly against the stars" />],
  [26, (t) => <Phone t={t} />],
  [27, (t) => <Band t={t} sank kite text="The festival follows the stars" />],
  [28, (t) => <Drift t={t} />],
  [29, (t) => <Big t={t} top="Now here is the" big="Surprise" size={220} />],
  [30, (t) => <AbsoluteFill><V n="praysun" t={t} credit="Video: Biswarup Ganguly, CC BY 3.0" /><AbsoluteFill style={{background: 'linear-gradient(transparent 58%, rgba(3,7,18,0.85) 82%)'}} /><Label x={0} y={790} align="center" text="“The Sun turns north on Sankranti”" at={0.1} abs={t} size={72} font={HEAD} /></AbsoluteFill>],
  [31, (t) => <Horizon t={t} mode="uttar" />],
  [32, (t) => <Horizon t={t} mode="turn" />],
  [33, (t) => <Noon t={t} />],
  [34, (t) => <Band t={t} sank solst={270} text="About 1,700 years ago" sub="Both came together" />],
  [35, (t) => <Band t={t} sank solst={270 - ez(0.3, 3, t) * 24.2} text="Now more than 3 weeks apart" sub="22 December and 15 January" />],
  [36, (t) => <P n="jantar" t={t} text="Our ancestors were not wrong" sub="They measured the Sun with care" credit="Jantar Mantar, Jaipur. Photo: Sujay25, CC BY-SA 3.0" />],
  [37, (t) => <V n="trailsB" t={t} text="The sky has moved" credit="Video: Eric Kilby, CC BY-SA 2.0" />],
  [38, (t) => <Fest t={t} svg={<g transform={`translate(${500 + t * 420},640)`}><path d="M0 -110 L100 0 L0 130 L-100 0Z" fill={C.red} /><path d="M0 -110 L100 0 L0 0Z" fill={C.amber} /><path d="M0 130 L-100 0 L0 0Z" fill={C.teal} /><path d="M-10 130 q-90 70 -220 40" fill="none" stroke="#fff" strokeWidth={4} /></g>}><Label x={0} y={220} align="center" text="So where is it heading?" at={0} abs={t + 0.25} size={110} font={HEAD} color={C.amber} /></Fest>],
  [39, (t) => <Bars t={t} />],
  [40, (t) => <Future t={t} />],
  [41, (t) => <P n="kiteA" t={t} text="The same joy" sub="All across India" credit="Photo: Shailya, CC BY-SA 3.0" />],
  [42, (t) => <Four t={t} />],
  [43, (t) => <V n="harvest" t={t} text="Longer days, new harvest" credit="Video: Mixkit" />],
  [44, (t) => <P n="kiteB" t={t} text="Use plain cotton thread" credit="Photo: Shailya, CC BY-SA 3.0" />],
  [45, (t) => <Danger t={t} />],
  [46, (t) => <Big t={t} top="Your answer" big="In one breath" />],
  [47, (t) => <Answer t={t} />],
  [48, (t) => <Poll t={t} />],
  [49, (t) => <Big t={t} top="Follow" big="Science Today" size={190} />],
];
const starts = LIST.map(([i], k) => (k === 0 ? 0 : SENT[i][1]));
const Scene: React.FC<{k: number}> = ({k}) => {
  const f = useCurrentFrame();
  const e = k === 0 ? 1 : ez(0, 0.3, f / FPS);
  return <AbsoluteFill style={{opacity: e, transform: `scale(${1.08 - 0.08 * e})`, filter: e < 1 ? `blur(${(1 - e) * 14}px)` : undefined}}>{LIST[k][1](f / FPS)}</AbsoluteFill>;
};
export const St09: React.FC = () => {
  const f = useCurrentFrame();
  const abs = f / FPS;
  return (
    <AbsoluteFill style={{background: '#050A18'}}>
      <Fonts />
      <Audio src={staticFile('st09/voice.mp3')} />
      <Audio src={staticFile('st09/music.mp3')} loop volume={0.2} />
      {starts.slice(1).map((at, i) => <Sequence key={'w' + i} from={Math.max(0, Math.round(at * FPS) - 6)} durationInFrames={20}><Audio src={staticFile('st09/whoosh.mp3')} volume={0.14} /></Sequence>)}
      {LIST.map((_, k) => {
        const from = Math.round(starts[k] * FPS), to = k + 1 < LIST.length ? Math.round(starts[k + 1] * FPS) : ST09_FRAMES;
        return <Sequence key={k} from={from} durationInFrames={Math.max(1, to - from)}><Scene k={k} /></Sequence>;
      })}
      <Vignette />
      <Logo />
      <Captions abs={abs} />
      <SubPill abs={abs} at={SENT[14][1]} kind="subscribe" dur={4} />
      <SubPill abs={abs} at={SENT[29][1]} kind="share" dur={4} />
      <SubPill abs={abs} at={SENT[48][1]} kind="save" dur={3} />
      <SubPill abs={abs} at={SENT[49][1]} kind="subscribe" dur={4} />
      <QrAd abs={abs} at={SENT[8][1]} dur={5.4} />
      <QrAd abs={abs} at={SENT[28][1]} dur={4.6} />
    </AbsoluteFill>
  );
};
