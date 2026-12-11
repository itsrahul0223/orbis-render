import React from 'react';
import {AbsoluteFill, Sequence, Audio, OffthreadVideo, Loop, staticFile, useCurrentFrame, interpolate, Easing, Img} from 'remotion';
import {K, SERIF, SANS, FPS, ez, cl, FontLoader2} from './kit';

const W = 1920, H = 1080;
type S = {a: number; b: number; k: string; clip?: string; head?: [string, string?][]; tag?: string; sub?: string; ss?: number};
export const SCENES: S[] = [
  {a: 0, b: 5.3, k: 'clip', clip: '30899855', tag: 'Fasting sugar', head: [['121 mg/dL', K.ice], ['Bilkul normal.', K.teal]]},
  {a: 5.3, b: 9.7, k: 'clip', clip: '6824263', head: [['Phir bhi', K.ice], ['"Diabetes?"', K.coral]]},
  {a: 9.7, b: 11.5, k: 'clip', clip: '14939638', head: [['Lab ki galti nahi.', K.ice]]},
  {a: 11.5, b: 14.3, k: 'clip', clip: '35219401', head: [['Dhokha kahin aur hai.', K.amber]]},
  {a: 14.3, b: 22.5, k: 'card', clip: '14939638', tag: 'Source', head: [['The Lancet Regional Health', K.ice], ['South-East Asia · Feb 2026', K.dim]], sub: 'Lead author: Dr Anoop Misra'},
  {a: 22.5, b: 38.6, k: 'three', clip: '8381266'},
  {a: 38.6, b: 49.3, k: 'clip', clip: '7033439', tag: 'Illustrative example', head: [['Thakaan, pyaas,', K.ice], ['baar-baar peshab?', K.sky]]},
  {a: 49.3, b: 53.1, k: 'clip', clip: '7579494', head: [['HbA1c: 6.6', K.coral]], tag: 'Report'},
  {a: 53.1, b: 62.4, k: 'clip', clip: '6824189', head: [['Fasting sugar normal.', K.ice], ['HbA1c high. Kaise?', K.amber]]},
  {a: 62.4, b: 67.4, k: 'clip', clip: '5722113', tag: 'Red blood cell', head: [['Haemoglobin =', K.ice], ['oxygen ki gaadi', K.sky]]},
  {a: 67.4, b: 79.8, k: 'glyc'},
  {a: 79.8, b: 86.4, k: 'pct'},
  {a: 86.4, b: 100.3, k: 'days'},
  {a: 100.3, b: 125.8, k: 'gauge'},
  {a: 125.8, b: 148.1, k: 'clip', clip: '7579494', tag: 'Ek number, kai wajah', head: [['HbA1c sirf sugar nahi', K.ice], ['batata.', K.teal]]},
  {a: 148.1, b: 174.6, k: 'clip', clip: '5722113', tag: 'Iron-deficiency anaemia', head: [['Anaemia mein', K.ice], ['HbA1c galat ho sakta hai', K.amber]]},
  {a: 174.6, b: 205, k: 'g6pd'},
  {a: 205, b: 213.8, k: 'nfhs'},
  {a: 213.8, b: 226.2, k: 'clip', clip: '14939638', tag: 'Lab', head: [['Anaemia bahut common hai.', K.ice]]},
  {a: 226.2, b: 251.7, k: 'clip', clip: '6036776', tag: 'Zaroori', head: [['Khud dawa', K.ice], ['mat badliye.', K.coral]], sub: 'Doctor se baat karein'},
  {a: 251.7, b: 272.4, k: 'clip', clip: '6290537', tag: 'Doosre tests', head: [['Fasting sugar,', K.ice], ['OGTT, repeat test', K.teal]]},
  {a: 272.4, b: 296.3, k: 'clip', clip: '8086499', tag: 'Ferritin', head: [['Thakaan ka', K.ice], ['asli karan?', K.amber]]},
  {a: 296.3, b: 306.4, k: 'clip', clip: '7033439', head: [['Wahi mareez,', K.ice], ['ab jawab mila.', K.teal]]},
  {a: 306.4, b: 323.5, k: 'tests', clip: '8381266'},
  {a: 323.5, b: 343.2, k: 'clip', clip: '6824263', tag: 'Agla video', head: [['Cholesterol ka', K.ice], ['chhupa sach.', K.sky]]},
];
export const DUR = Math.round(343.2 * FPS);

const PORTRAIT = ['5722113', '7033439', '6036776', '8086499', '8381266'];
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
        <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,13,27,.88) 0%, rgba(5,13,27,.55) 45%, rgba(5,13,27,.1) 100%)'}} />
      </>}
    </AbsoluteFill>
  );
};
const Bg2: React.FC = () => <AbsoluteFill style={{background: `radial-gradient(ellipse at 70% 30%, #12305a 0%, ${K.navy} 45%, ${K.ink} 85%)`}} />;
const Glass: React.FC<React.PropsWithChildren<{x: number; y: number; w: number; h?: number; t0?: number; glow?: string}>> = ({x, y, w, h, t0 = 0, glow = K.teal, children}) => {
  const f = useCurrentFrame() / FPS; const p = ez(t0, t0 + 0.6, f, Easing.out(Easing.exp));
  return <div style={{position: 'absolute', left: x, top: y + (1 - p) * 30, width: w, height: h, opacity: p, padding: '34px 44px', borderRadius: 36, background: 'rgba(255,255,255,.08)', border: '1.5px solid rgba(255,255,255,.22)', boxShadow: `0 0 80px ${glow}33, inset 0 1px 0 rgba(255,255,255,.25)`, backdropFilter: 'blur(22px)', fontFamily: SANS, color: K.ice}}>{children}</div>;
};
const Head: React.FC<{lines: [string, string?][]; x?: number; y?: number; size?: number; t0?: number}> = ({lines, x = 110, y = 600, size = 104, t0 = 0.2}) => {
  const f = useCurrentFrame() / FPS;
  return <div style={{position: 'absolute', left: x, top: y, width: 1300, fontFamily: SERIF, fontStyle: 'italic', fontSize: size, lineHeight: 1.05, letterSpacing: -1.5}}>
    {lines.map(([t, c], i) => { const p = ez(t0 + i * 0.3, t0 + i * 0.3 + 0.6, f, Easing.out(Easing.exp)); return <div key={i} style={{opacity: p, transform: `translateY(${(1 - p) * 36}px)`, color: c || K.ice, textShadow: '0 4px 30px rgba(0,0,0,.7)'}}>{t}</div>; })}
  </div>;
};
const Tag: React.FC<{t: string}> = ({t}) => { const f = useCurrentFrame() / FPS; const p = ez(0, 0.5, f); return <div style={{position: 'absolute', left: 114, top: 470, fontFamily: SANS, fontWeight: 700, fontSize: 34, letterSpacing: 8, color: K.teal, opacity: p, textTransform: 'uppercase'}}>{t}</div>; };
const Sub: React.FC<{t: string}> = ({t}) => { const f = useCurrentFrame() / FPS; const p = ez(1, 1.6, f); return <div style={{position: 'absolute', left: 114, top: 880, fontFamily: SANS, fontWeight: 500, fontSize: 40, color: K.dim, opacity: p}}>{t}</div>; };
const Title: React.FC<{t: string; sub?: string}> = ({t, sub}) => <><div style={{position: 'absolute', left: 110, top: 200, fontFamily: SERIF, fontStyle: 'italic', fontSize: 92, color: K.ice}}>{t}</div>{sub && <div style={{position: 'absolute', left: 114, top: 160, fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 8, color: K.teal, textTransform: 'uppercase'}}>{sub}</div>}</>;

const RBC: React.FC<{x: number; y: number; r: number; c?: string; sugar?: number; rot?: number}> = ({x, y, r, c = K.coral, sugar = 0, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ellipse rx={r} ry={r * 0.9} fill={c} /><ellipse rx={r * 0.5} ry={r * 0.42} fill="rgba(0,0,0,.28)" />
    {Array.from({length: Math.round(sugar)}, (_, i) => { const a = i * 2.4; return <circle key={i} cx={Math.cos(a) * (r + 10)} cy={Math.sin(a) * (r + 10)} r={9} fill={K.amber} />; })}
  </g>
);
const Glyc: React.FC = () => {
  const f = useCurrentFrame() / FPS;
  const n = interpolate(f, [1.5, 11], [0, 9], cl);
  return <><Bg2 /><Title t="Chaashni lagti hai" sub="Glycation" />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <RBC x={1300} y={560} r={190} sugar={n} />
      {Array.from({length: 12}, (_, i) => { const q = ((f * 0.12 + i / 12) % 1); const a = i * 0.9; return <circle key={i} cx={1300 + Math.cos(a) * (600 - q * 400)} cy={560 + Math.sin(a) * (420 - q * 230)} r={9} fill={K.amber} opacity={0.8 * (1 - q)} />; })}
    </svg>
    <Glass x={110} y={360} w={900} t0={0.4}><div style={{fontSize: 38, color: K.dim, letterSpacing: 4}}>JAB SUGAR ZYADA RAHTI HAI</div><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 62, marginTop: 10}}>Glucose red blood cell ke <span style={{color: K.amber}}>haemoglobin</span> se chipakta hai</div></Glass>
    <Glass x={110} y={800} w={900} t0={3}><div style={{fontSize: 44}}>Zyada sugar = zyada chaashni.</div></Glass></>;
};
const Pct: React.FC = () => {
  const f = useCurrentFrame() / FPS; const v = 4 + 3.6 * ez(0.5, 4.5, f, Easing.out(Easing.quad));
  return <><Bg2 /><Title t="HbA1c = percentage" sub="Kitne % haemoglobin pe sugar" />
    <div style={{position: 'absolute', left: 110, top: 380, fontFamily: SERIF, fontStyle: 'italic', fontSize: 380, color: v > 6.4 ? K.coral : K.teal}}>{v.toFixed(1)}<span style={{fontSize: 160}}>%</span></div>
    <div style={{position: 'absolute', left: 114, top: 860, fontFamily: SANS, fontSize: 40, color: K.dim}}>Haemoglobin ke kitne hisse pe glucose chipka hai</div></>;
};
const Days: React.FC = () => {
  const f = useCurrentFrame() / FPS; const p = ez(0.8, 9, f, Easing.inOut(Easing.cubic));
  return <><Bg2 /><Title t="Lagbhag 120 din ka average" sub="Red blood cell ki umar" />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <rect x={160} y={560} width={1600} height={46} rx={23} fill="rgba(255,255,255,.1)" />
      <rect x={160} y={560} width={1600 * p} height={46} rx={23} fill={K.teal} />
      {[0, 30, 60, 90, 120].map((d, i) => <g key={d}><line x1={160 + d / 120 * 1600} x2={160 + d / 120 * 1600} y1={540} y2={640} stroke={K.dim} /><text x={160 + d / 120 * 1600} y={690} fill={K.dim} fontSize={34} fontFamily={SANS} textAnchor="middle">{d} din</text></g>)}
      <RBC x={160 + 1600 * p} y={583} r={46} sugar={p * 5} />
    </svg>
    <Glass x={110} y={780} w={1100} t0={2}><div style={{fontSize: 40}}>Kal ki sugar nahi, <b style={{color: K.teal}}>pichhle 2-3 mahine</b> ki kahani.</div></Glass></>;
};
const Gauge: React.FC = () => {
  const f = useCurrentFrame() / FPS; const p = ez(1, 6, f, Easing.out(Easing.cubic));
  const zones: [number, number, string, string][] = [[4, 5.7, K.teal, 'Normal <5.7'], [5.7, 6.5, K.amber, 'Prediabetes 5.7-6.4'], [6.5, 9, K.coral, 'Diabetes 6.5+']];
  const X = (v: number) => 160 + (v - 4) / 5 * 1600;
  return <><Bg2 /><Title t="Number kya batata hai" sub="HbA1c ranges" />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {zones.map(([a, b, c, l], i) => <g key={i}><rect x={X(a)} y={520} width={(X(b) - X(a)) * p} height={80} fill={c} opacity={0.9} rx={i === 0 ? 40 : 0} /><text x={X(a) + 20} y={680 + i * 56} fill={c} fontSize={38} fontFamily={SANS} fontWeight={700} opacity={p}>{l}</text></g>)}
    </svg>
    <Glass x={110} y={830} w={1500} t0={9}><div style={{fontSize: 38}}>Ek report se label mat lagaiye. Doosre tests ke saath padhiye.</div></Glass></>;
};
const G6pd: React.FC = () => {
  const f = useCurrentFrame() / FPS; const br = ez(6, 16, f);
  return <><Bg2 /><Title t="Jab red cells jaldi toot'te hain" sub="G6PD · haemolysis" />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {Array.from({length: 14}, (_, i) => { const x = 900 + (i % 5) * 190, y = 420 + Math.floor(i / 5) * 190, brk = br > (i % 7) / 8; return brk ? <g key={i}>{[0, 1, 2].map(j => <circle key={j} cx={x + (j - 1) * 40 * br} cy={y + (j % 2) * 40 * br} r={26} fill={K.coral} opacity={1 - br * 0.5} />)}</g> : <RBC key={i} x={x} y={y} r={62} />; })}
    </svg>
    <Glass x={110} y={400} w={640} t0={0.6}><div style={{fontSize: 36, color: K.dim, letterSpacing: 3}}>RED CELL KI UMAR GHATTI HAI</div><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 64, marginTop: 8}}>HbA1c asli se <span style={{color: K.sky}}>kam</span> dikh sakta hai</div></Glass></>;
};
const Nfhs: React.FC = () => {
  const f = useCurrentFrame() / FPS; const p = ez(0.4, 3, f, Easing.out(Easing.cubic));
  const bars: [string, number, string][] = [['Mahilayein', 57, K.coral], ['Purush', 25, K.sky]];
  return <><Bg2 /><Title t="Bharat mein anaemia" sub="NFHS-5" />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      {bars.map(([l, v, c], i) => <g key={l}><text x={160} y={470 + i * 190} fill={K.ice} fontFamily={SANS} fontSize={44}>{l}</text><rect x={160} y={500 + i * 190} width={1300} height={64} rx={32} fill="rgba(255,255,255,.1)" /><rect x={160} y={500 + i * 190} width={1300 * v / 100 * p} height={64} rx={32} fill={c} /><text x={160 + 1300 * v / 100 * p + 24} y={548 + i * 190} fill={c} fontSize={60} fontFamily={SERIF} fontStyle="italic">{Math.round(v * p)}%</text></g>)}
    </svg></>;
};
const Three: React.FC<{clip: string}> = ({clip}) => {
  const items = ['Sugar ka asar', 'Red cell ki umar', 'Haemoglobin ki sehat'];
  return <><Vid id={clip} seed={3} /><Title t="Teen cheezein HbA1c ko hilati hain" sub="Number ke peechhe" />
    {items.map((t, i) => <Glass key={t} x={110} y={380 + i * 150} w={900} t0={2 + i * 4}><div style={{fontSize: 52}}><b style={{color: K.teal}}>{i + 1}</b>&nbsp;&nbsp;{t}</div></Glass>)}</>;
};
const Tests: React.FC<{clip: string}> = ({clip}) => {
  const items = ['HbA1c', 'Fasting sugar', 'Repeat / OGTT'];
  return <><Vid id={clip} seed={5} /><Title t="Teen tests, ek tasveer" sub="Ek saath padhiye" />
    {items.map((t, i) => <Glass key={t} x={110 + i * 560} y={460} w={500} t0={1 + i * 3}><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 64, textAlign: 'center'}}>{t}</div></Glass>)}</>;
};
const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  return <>
    <Img src={staticFile('emblem.png')} style={{position: 'absolute', left: 60, top: 44, width: 74, height: 74}} />
    <div style={{position: 'absolute', left: 150, top: 62, fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 8, color: K.teal}}>LUMINA <span style={{color: K.dim, fontWeight: 500}}>MEDICAL</span></div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 28, textAlign: 'center', fontFamily: SANS, fontSize: 22, color: 'rgba(143,168,196,.85)'}}>Educational content only, not medical advice · AI-generated narration</div>
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 5, width: W * f / DUR, background: K.teal}} />
  </>;
};
const Scene: React.FC<{s: S; i: number}> = ({s, i}) => {
  if (s.k === 'glyc') return <Glyc />; if (s.k === 'pct') return <Pct />; if (s.k === 'days') return <Days />;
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
