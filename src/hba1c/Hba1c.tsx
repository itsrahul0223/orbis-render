import React from 'react';
import {AbsoluteFill, Sequence, Audio, OffthreadVideo, Loop, staticFile, useCurrentFrame, interpolate, Easing, Img} from 'remotion';
import {K, SERIF, SANS, FPS, ez, cl, FontLoader2} from './kit';

const W = 1920, H = 1080;
type S = {a: number; b: number; k: string; clip?: string; head?: [string, string?, boolean?][]; tag?: string; sub?: string; ss?: number};
export const SCENES: S[] = [
  {a: 0, b: 5.3, k: 'clip', clip: '30899855', tag: 'Fasting sugar', head: [['121 mg/dL', K.ice, true], ['Bilkul normal.', K.teal]]},
  {a: 5.3, b: 9.7, k: 'clip', clip: '6824263', head: [['Phir bhi', K.ice], ['"Diabetes?"', K.coral]]},
  {a: 9.7, b: 11.5, k: 'clip', clip: '14939638', head: [['Lab ki galti nahi.', K.ice]]},
  {a: 11.5, b: 14.3, k: 'clip', clip: '35219401', head: [['Dhokha kahin aur hai.', K.amber]]},
  {a: 14.3, b: 22.5, k: 'card', clip: '41046703', tag: 'Source', head: [['The Lancet Regional Health', K.ice], ['South-East Asia · Feb 2026', K.dim]], sub: 'Lead author: Dr Anoop Misra'},
  {a: 22.5, b: 38.6, k: 'three', clip: '8381266'},
  {a: 38.6, b: 49.3, k: 'clip', clip: '7033439', tag: 'Illustrative example', head: [['Thakaan, pyaas,', K.ice], ['baar-baar peshab?', K.sky]]},
  {a: 49.3, b: 53.1, k: 'clip', clip: '7579494', head: [['HbA1c: 6.6%', K.coral, true]], tag: 'Report'},
  {a: 53.1, b: 62.4, k: 'clip', clip: '4214779', head: [['Fasting sugar normal.', K.ice], ['HbA1c high. Kaise?', K.amber]]},
  {a: 62.4, b: 67.4, k: 'hb'},
  {a: 67.4, b: 79.8, k: 'glyc'},
  {a: 79.8, b: 86.4, k: 'pct'},
  {a: 86.4, b: 100.3, k: 'days'},
  {a: 100.3, b: 125.8, k: 'gauge'},
  {a: 125.8, b: 148.1, k: 'clip', clip: '7579338', tag: 'Ek number, kai wajah', head: [['HbA1c sirf sugar nahi', K.ice], ['batata.', K.teal]]},
  {a: 148.1, b: 174.6, k: 'iron'},
  {a: 174.6, b: 205, k: 'g6pd'},
  {a: 205, b: 213.8, k: 'nfhs'},
  {a: 213.8, b: 226.2, k: 'clip', clip: '6631149', tag: 'Lab', head: [['Anaemia bahut common hai.', K.ice]]},
  {a: 226.2, b: 251.7, k: 'clip', clip: '6036776', tag: 'Zaroori', head: [['Khud dawa', K.ice], ['mat badliye.', K.coral]], sub: 'Doctor se baat karein'},
  {a: 251.7, b: 272.4, k: 'clip', clip: '6290537', tag: 'Doosre tests', head: [['Fasting sugar,', K.ice], ['OGTT, repeat test', K.teal]]},
  {a: 272.4, b: 296.3, k: 'clip', clip: '8086499', tag: 'Ferritin', head: [['Thakaan ka', K.ice], ['asli karan?', K.amber]]},
  {a: 296.3, b: 306.4, k: 'clip', clip: '7033439', head: [['Wahi mareez,', K.ice], ['ab jawab mila.', K.teal]]},
  {a: 306.4, b: 323.5, k: 'tests', clip: '6290543'},
  {a: 323.5, b: 343.2, k: 'clip', clip: '35211221', tag: 'Agla video', head: [['Cholesterol ka', K.ice], ['chhupa sach.', K.sky]]},
];
export const DUR = Math.round(343.2 * FPS);

const PORTRAIT = ['5722113', '7033439', '6036776', '8086499', '8381266', '30044766', '32810112', '37485844', '7199052', '7579338'];
const Vid: React.FC<{id: string; seed: number}> = ({id, seed}) => {
  const f = useCurrentFrame(); const por = PORTRAIT.includes(id);
  const v = (st: React.CSSProperties) => <Loop durationInFrames={360}><OffthreadVideo src={staticFile(`hba1c/vid/${id}.mp4`)} muted startFrom={(seed * 47) % 200} style={{width: W, height: H, objectFit: 'cover', ...st}} /></Loop>;
  const p = ez(0, 0.7, f / FPS, Easing.out(Easing.exp));
  return (
    <AbsoluteFill style={{background: K.ink, overflow: 'hidden'}}>
      {por ? <>
        <AbsoluteFill style={{filter: 'blur(26px) brightness(.45)', transform: 'scale(1.15)'}}>{v({})}</AbsoluteFill>
        <div style={{position: 'absolute', left: 1130, top: 90, width: 600, height: 900, borderRadius: 34, overflow: 'hidden', border: '1.5px solid rgba(255,255,255,.25)', boxShadow: `0 0 90px ${K.teal}33`, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
          <div style={{position: 'absolute', left: -650, top: -90, width: W, height: H}}>{v({transform: `scale(${1.02 + f * 0.0003})`})}</div>
        </div>
        <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,13,27,.85) 0%, rgba(5,13,27,.4) 55%, rgba(5,13,27,0) 100%)'}} />
      </> : <>
        {v({transform: `scale(${1.04 + f * 0.0004})`})}
        <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,13,27,.94) 0%, rgba(5,13,27,.78) 42%, rgba(5,13,27,.15) 100%)'}} />
      </>}
    </AbsoluteFill>
  );
};
const Bg2: React.FC = () => <AbsoluteFill style={{background: `radial-gradient(ellipse at 70% 30%, #12305a 0%, ${K.navy} 45%, ${K.ink} 85%)`}} />;
const Glass: React.FC<React.PropsWithChildren<{x: number; y: number; w: number; h?: number; t0?: number; glow?: string}>> = ({x, y, w, h, t0 = 0, glow = K.teal, children}) => {
  const f = useCurrentFrame() / FPS; const p = ez(t0, t0 + 0.6, f, Easing.out(Easing.exp));
  return <div style={{position: 'absolute', left: x, top: y + (1 - p) * 30, width: w, height: h, opacity: p, padding: '34px 44px', borderRadius: 36, background: 'rgba(255,255,255,.08)', border: '1.5px solid rgba(255,255,255,.22)', boxShadow: `0 0 80px ${glow}33, inset 0 1px 0 rgba(255,255,255,.25)`, backdropFilter: 'blur(22px)', fontFamily: SANS, color: K.ice}}>{children}</div>;
};
const Head: React.FC<{lines: [string, string?, boolean?][]; x?: number; y?: number; size?: number; t0?: number}> = ({lines, x = 110, y = 600, size = 104, t0 = 0.2}) => {
  const f = useCurrentFrame() / FPS;
  return <div style={{position: 'absolute', left: x, top: y, width: 1300, fontFamily: SERIF, fontStyle: 'italic', fontSize: size, lineHeight: 1.05, letterSpacing: -1.5}}>
    {lines.map(([t, c, up], i) => { const p = ez(t0 + i * 0.3, t0 + i * 0.3 + 0.6, f, Easing.out(Easing.exp)); return <div key={i} style={{...(up ? {fontFamily: SANS, fontStyle: 'normal', fontWeight: 700, letterSpacing: -2} : {}), opacity: p, transform: `translateY(${(1 - p) * 36}px)`, color: c || K.ice, textShadow: '0 4px 30px rgba(0,0,0,.7)'}}>{t}</div>; })}
  </div>;
};
const Tag: React.FC<{t: string}> = ({t}) => { const f = useCurrentFrame() / FPS; const p = ez(0, 0.5, f); return <div style={{position: 'absolute', left: 114, top: 470, fontFamily: SANS, fontWeight: 700, fontSize: 40, letterSpacing: 7, color: K.teal, opacity: p, textTransform: 'uppercase'}}>{t}</div>; };
const Sub: React.FC<{t: string}> = ({t}) => { const f = useCurrentFrame() / FPS; const p = ez(1, 1.6, f); return <div style={{position: 'absolute', left: 114, top: 880, fontFamily: SANS, fontWeight: 500, fontSize: 46, color: K.ice, opacity: p}}>{t}</div>; };
const Title: React.FC<{t: string; sub?: string}> = ({t, sub}) => <><div style={{position: 'absolute', left: 110, top: 200, fontFamily: SERIF, fontStyle: 'italic', fontSize: 92, color: K.ice}}>{t}</div>{sub && <div style={{position: 'absolute', left: 114, top: 160, fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 8, color: K.teal, textTransform: 'uppercase'}}>{sub}</div>}</>;

const RBC: React.FC<{x: number; y: number; r: number; c?: string; sugar?: number; rot?: number}> = ({x, y, r, c = K.coral, sugar = 0, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ellipse rx={r} ry={r * 0.9} fill={c} /><ellipse rx={r * 0.5} ry={r * 0.42} fill="rgba(0,0,0,.28)" />
    {Array.from({length: Math.round(sugar)}, (_, i) => { const a = i * 2.4; return <circle key={i} cx={Math.cos(a) * (r + 10)} cy={Math.sin(a) * (r + 10)} r={9} fill={K.amber} />; })}
  </g>
);
const Glyc: React.FC = () => {
  const f = useCurrentFrame() / FPS;
  const cx = 1320 + Math.sin(f * 0.8) * 14, cy = 560 + Math.cos(f * 0.6) * 12, R = 190, pulse = 1 + 0.025 * Math.sin(f * 3);
  const N = 14;
  return <><Bg2 /><Title t="Chaashni lagti hai" sub="Glycation" />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <g transform={`translate(${cx} ${cy}) scale(${pulse})`}><ellipse rx={R} ry={R * 0.9} fill={K.coral} /><ellipse rx={R * 0.5} ry={R * 0.42} fill="rgba(0,0,0,.28)" /></g>
      {Array.from({length: N}, (_, i) => {
        const a = (i / N) * 6.283 + 0.3, t0 = 1.2 + i * 0.55, p = ez(t0, t0 + 1.8, f, Easing.bezier(0.34, 1.3, 0.64, 1));
        const sx = cx + Math.cos(a) * 780, sy = cy + Math.sin(a) * 520, ex = cx + Math.cos(a) * (R + 12), ey = cy + Math.sin(a) * (R * 0.9 + 12);
        const x = sx + (ex - sx) * p + (p < 1 ? Math.sin(f * 2 + i) * 14 * (1 - p) : 0), y = sy + (ey - sy) * p;
        return <g key={i}><><circle cx={x} cy={y} r={30} fill={K.amber} opacity={f < t0 ? 0 : 0.35} /><circle cx={x} cy={y} r={20} fill={K.amber} opacity={f < t0 ? 0 : 1} /></>{p > 0.98 && <circle cx={x} cy={y} r={20 + 18 * ez(t0 + 1.8, t0 + 2.3, f)} fill="none" stroke={K.amber} strokeWidth={3} opacity={1 - ez(t0 + 1.8, t0 + 2.3, f)} />}</g>;
      })}
    </svg>
    <Glass x={110} y={360} w={900} t0={0.4}><div style={{fontSize: 38, color: K.dim, letterSpacing: 4}}>JAB SUGAR ZYADA RAHTI HAI</div><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 62, marginTop: 10}}>Glucose red blood cell ke <span style={{color: K.amber}}>haemoglobin</span> se chipakta hai</div></Glass>
    <Glass x={110} y={800} w={900} t0={5}><div style={{fontSize: 46}}>Zyada sugar = zyada chaashni.</div></Glass></>;
};
const Pct: React.FC = () => {
  const f = useCurrentFrame() / FPS; const v = 4 + 3.6 * ez(0.5, 4.5, f, Easing.out(Easing.quad));
  return <><Bg2 /><Title t="HbA1c = percentage" sub="Kitne % haemoglobin pe sugar" />
    <div style={{position: 'absolute', left: 110, top: 380, fontFamily: SANS, fontWeight: 700, letterSpacing: -10, fontSize: 340, color: v > 6.4 ? K.coral : K.teal}}>{v.toFixed(1)}<span style={{fontSize: 150}}>%</span></div>
    <div style={{position: 'absolute', left: 114, top: 860, fontFamily: SANS, fontSize: 40, color: K.dim}}>Haemoglobin ke kitne hisse pe glucose chipka hai</div></>;
};
const Days: React.FC = () => {
  const f = useCurrentFrame() / FPS; const p = ez(0.8, 9, f, Easing.inOut(Easing.cubic));
  return <><Bg2 /><Title t="Lagbhag 120 din ka average" sub="Red blood cell ki umar" />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <rect x={160} y={560} width={1600} height={46} rx={23} fill="rgba(255,255,255,.1)" />
      <rect x={160} y={560} width={1600 * p} height={46} rx={23} fill={K.teal} />
      {[0, 30, 60, 90, 120].map((d, i) => <g key={d}><line x1={160 + d / 120 * 1600} x2={160 + d / 120 * 1600} y1={540} y2={640} stroke={K.dim} /><text x={160 + d / 120 * 1600} y={690} fill={K.ice} fontSize={44} fontFamily={SANS} textAnchor="middle">{d} din</text></g>)}
      <RBC x={160 + 1600 * p} y={583} r={46} sugar={p * 5} />
    </svg>
    <Glass x={110} y={780} w={1100} t0={2}><div style={{fontSize: 40}}>Kal ki sugar nahi, <b style={{color: K.teal}}>pichhle 2-3 mahine</b> ki kahani.</div></Glass></>;
};
const Gauge: React.FC = () => {
  const f = useCurrentFrame() / FPS;
  const zones: [number, number, string, string, number][] = [[4, 5.7, K.teal, 'Normal  <5.7', 1], [5.7, 6.5, K.amber, 'Prediabetes  5.7-6.4', 2.6], [6.5, 9, K.coral, 'Diabetes  6.5+', 4.2]];
  const X = (v: number) => 160 + (v - 4) / 5 * 1600;
  const nv = 4 + 2.4 * ez(6.5, 14, f, Easing.inOut(Easing.cubic));
  return <><Bg2 /><Title t="Number kya batata hai" sub="HbA1c ranges" />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {zones.map(([a, b, c, l, t0], i) => { const p = ez(t0, t0 + 1.4, f, Easing.out(Easing.exp)); const lp = ez(t0 + 0.9, t0 + 1.5, f); return <g key={i}><rect x={X(a)} y={520} width={(X(b) - X(a)) * p} height={80} fill={c} rx={i === 0 ? 40 : 0} /><text x={X(a) + 16} y={690 + i * 64} fill={c} fontSize={46} fontFamily={SANS} fontWeight={700} opacity={lp}>{l}</text></g>; })}
      <g opacity={ez(6, 6.6, f)}><polygon points={`${X(nv) - 22},470 ${X(nv) + 22},470 ${X(nv)},516`} fill={K.ice} /><text x={X(nv)} y={450} fill={K.ice} fontSize={56} fontFamily={SANS} fontWeight={700} textAnchor="middle">{nv.toFixed(1)}%</text></g>
    </svg>
    <Glass x={110} y={800} w={1500} t0={15}><div style={{fontSize: 44}}>Ek report se label mat lagaiye. Doosre tests ke saath padhiye.</div></Glass></>;
};
const G6pd: React.FC = () => {
  const f = useCurrentFrame() / FPS;
  return <><Bg2 /><Title t="Jab red cells jaldi toot'te hain" sub="G6PD · haemolysis" />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {Array.from({length: 14}, (_, i) => {
        const bx = 960 + (i % 5) * 190, by = 420 + Math.floor(i / 5) * 190, x = bx + Math.sin(f * 0.9 + i) * 12, y = by + Math.cos(f * 0.7 + i * 1.3) * 10;
        const t0 = 5 + ((i * 7) % 14) * 1.4, q = ez(t0, t0 + 1.6, f, Easing.out(Easing.cubic));
        if (q <= 0) return <RBC key={i} x={x} y={y} r={62} rot={f * 10 + i * 20} />;
        return <g key={i} opacity={1 - 0.55 * q}>{Array.from({length: 6}, (_, j) => { const a = j * 1.05 + i; return <circle key={j} cx={x + Math.cos(a) * 70 * q} cy={y + Math.sin(a) * 60 * q + 18 * q * q} r={24 - 8 * q} fill={K.coral} />; })}</g>;
      })}
    </svg>
    <Glass x={110} y={400} w={740} t0={0.6}><div style={{fontSize: 38, color: K.dim, letterSpacing: 3}}>RED CELL KI UMAR GHATTI HAI</div><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 66, marginTop: 8}}>HbA1c asli se <span style={{color: K.sky}}>kam</span> dikh sakta hai</div></Glass></>;
};
const Hb: React.FC = () => {
  const f = useCurrentFrame() / FPS;
  return <><Bg2 /><Title t="Haemoglobin = oxygen ki gaadi" sub="Red blood cell" />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <g transform={`translate(1300 580) scale(${1 + 0.02 * Math.sin(f * 3)})`}><ellipse rx={230} ry={205} fill={K.coral} /><ellipse rx={115} ry={95} fill="rgba(0,0,0,.28)" />
        {[[-60, -40], [50, -50], [-50, 50], [60, 45]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={30} fill="#b4233f" /><circle cx={x} cy={y} r={30} fill="none" stroke={K.ice} strokeOpacity={0.5} /></g>)}</g>
      {Array.from({length: 10}, (_, i) => { const q = ((f * 0.18 + i / 10) % 1); const x = 700 + q * 500, y = 580 + Math.sin(i * 2 + q * 6) * 150; return <g key={i} opacity={Math.min(1, q * 6) * (q > 0.9 ? 0 : 1)}><circle cx={x} cy={y} r={24} fill={K.sky} /><text x={x} y={y + 8} fontSize={22} fill={K.ink} fontFamily={SANS} fontWeight={700} textAnchor="middle">O₂</text></g>; })}
    </svg>
    <Glass x={110} y={420} w={640} t0={0.5}><div style={{fontSize: 38, color: K.dim, letterSpacing: 3}}>HAEMOGLOBIN</div><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 64, marginTop: 8}}>Oxygen pakadta hai, <span style={{color: K.amber}}>sugar bhi</span></div></Glass></>;
};
const Iron: React.FC = () => {
  const f = useCurrentFrame() / FPS;
  const Cell = ({x, y, r, pale, t0}: {x: number; y: number; r: number; pale?: boolean; t0: number}) => {
    const q = ez(t0, t0 + 0.7, f, Easing.out(Easing.back(1.6))); const m = pale ? ez(t0 + 0.7, t0 + 2.6, f, Easing.inOut(Easing.cubic)) : 0;
    const rr = r * q * (1 - 0.28 * m);
    return <g transform={`translate(${x} ${y + Math.sin(f * 1.2 + x) * 8})`} opacity={Math.min(1, q)}><ellipse rx={rr} ry={rr * 0.92} fill={pale ? `rgb(${Math.round(255 - 23 * m)},${Math.round(113 + 49 * m)},${Math.round(133 + 39 * m)})` : K.coral} /><ellipse rx={rr * (0.45 + 0.27 * m)} ry={rr * (0.4 + 0.26 * m)} fill={pale ? 'rgba(10,26,51,.85)' : 'rgba(0,0,0,.28)'} /></g>;
  };
  const lab = (t0: number) => ez(t0, t0 + 0.5, f);
  return <><Bg2 /><Title t="Anaemia mein HbA1c galat ho sakta hai" sub="Iron-deficiency anaemia" />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <text x={160} y={400} fill={K.teal} fontSize={44} fontFamily={SANS} fontWeight={700} opacity={lab(0.4)}>NORMAL</text>
      {[0, 1, 2, 3, 4].map(i => <Cell key={i} x={260 + i * 190} y={500} r={76} t0={0.8 + i * 0.35} />)}
      <text x={160} y={700} fill={K.amber} fontSize={44} fontFamily={SANS} fontWeight={700} opacity={lab(3.4)}>IRON KI KAMI</text>
      {[0, 1, 2, 3, 4, 5].map(i => <Cell key={i} x={250 + i * 160} y={800} r={76} pale t0={3.8 + i * 0.3} />)}
    </svg>
    <Glass x={1180} y={470} w={680} t0={8}><div style={{fontSize: 38, lineHeight: 1.3}}>Chhote, peele red cells: haemoglobin kam, number <b style={{color: K.amber}}>bigad sakta hai</b>.</div></Glass></>;
};
const Nfhs: React.FC = () => {
  const f = useCurrentFrame() / FPS; const p0 = ez(0.4, 3, f, Easing.out(Easing.exp)), p1 = ez(2.2, 4.6, f, Easing.out(Easing.exp));
  const bars: [string, number, string][] = [['Mahilayein', 57, K.coral], ['Purush', 25, K.sky]];
  return <><Bg2 /><Title t="Bharat mein anaemia" sub="NFHS-5" />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {bars.map(([l, v, c], i) => { const p = i ? p1 : p0; return <g key={l}><text x={160} y={470 + i * 190} fill={K.ice} fontFamily={SANS} fontSize={44}>{l}</text><rect x={160} y={500 + i * 190} width={1300} height={64} rx={32} fill="rgba(255,255,255,.1)" /><rect x={160} y={500 + i * 190} width={1300 * v / 100 * p} height={64} rx={32} fill={c} /><text x={160 + 1300 * v / 100 * p + 24} y={548 + i * 190} fill={K.ice} fontSize={60} fontFamily={SANS} fontWeight={700}>{Math.round(v * p)}%</text></g>; })}
    </svg></>;
};
const Three: React.FC<{clip: string}> = ({clip}) => {
  const items = ['Sugar ka asar', 'Red cell ki umar', 'Haemoglobin ki sehat'];
  return <><Vid id={clip} seed={3} /><Title t="Teen cheezein HbA1c ko hilati hain" sub="Number ke peechhe" />
    {items.map((t, i) => <Glass key={t} x={110} y={380 + i * 150} w={900} t0={2 + i * 4}><div style={{fontSize: 54, fontWeight: 700}}><b style={{color: K.teal}}>{i + 1}</b>&nbsp;&nbsp;{t}</div></Glass>)}</>;
};
const Tests: React.FC<{clip: string}> = ({clip}) => {
  const items = ['HbA1c', 'Fasting sugar', 'Repeat / OGTT'];
  return <><Vid id={clip} seed={5} /><Title t="Teen tests, ek tasveer" sub="Ek saath padhiye" />
    {items.map((t, i) => <Glass key={t} x={110} y={380 + i * 150} w={900} t0={1 + i * 3}><div style={{fontSize: 56, fontWeight: 700}}>{t}</div></Glass>)}</>;
};
const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  return <>
    <Img src={staticFile('emblem.png')} style={{position: 'absolute', left: 60, top: 44, width: 74, height: 74}} />
    <div style={{position: 'absolute', left: 150, top: 62, fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 8, color: K.teal}}>LUMINA <span style={{color: K.dim, fontWeight: 500}}>MEDICAL</span></div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 28, textAlign: 'center', fontFamily: SANS, fontSize: 27, color: '#eaf6ff', textShadow: '0 2px 12px rgba(0,0,0,.9)', fontWeight: 500}}>Educational content only, not medical advice · AI-generated narration</div>
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 5, width: W * f / DUR, background: K.teal}} />
  </>;
};
const Scene: React.FC<{s: S; i: number}> = ({s, i}) => {
  if (s.k === 'hb') return <Hb />; if (s.k === 'iron') return <Iron />; if (s.k === 'glyc') return <Glyc />; if (s.k === 'pct') return <Pct />; if (s.k === 'days') return <Days />;
  if (s.k === 'gauge') return <Gauge />; if (s.k === 'g6pd') return <G6pd />; if (s.k === 'nfhs') return <Nfhs />;
  if (s.k === 'three') return <Three clip={s.clip!} />; if (s.k === 'tests') return <Tests clip={s.clip!} />;
  return <><Vid id={s.clip!} seed={i} />{s.tag && <Tag t={s.tag} />}{s.head && <Head lines={s.head} y={s.tag ? 530 : 470} size={s.k === 'card' ? 84 : 112} />}{s.sub && <Sub t={s.sub} />}</>;
};
export const Hba1c: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <AbsoluteFill style={{background: K.ink}}>
    <FontLoader2 />
    {SCENES.map((s, i) => <Sequence key={i} from={Math.round(s.a * FPS)} durationInFrames={Math.round((s.b - s.a) * FPS) + 1}><Scene s={s} i={i} /></Sequence>)}
    <Overlay />
    {audio && <Audio src={staticFile('hba1c/voice.mp3')} />}
  </AbsoluteFill>
);
