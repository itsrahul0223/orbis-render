import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, SERIF, SANS, W, H, FPS, clamp, FontLoader} from '../lib';

const e3 = Easing.out(Easing.cubic);
const ez = (f: number, a: number, b: number, ee = e3) => interpolate(f, [a, b], [0, 1], {...clamp, easing: ee});
const Bg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: 'rgba(3,5,12,0.50)'}}>
    <svg width={W} height={H} style={{position: 'absolute', opacity: 0.0}}>
      {Array.from({length: 25}).map((_, i) => <line key={'v' + i} x1={i * 80} y1={0} x2={i * 80} y2={H} stroke={C.line} strokeWidth={0.5} />)}
      {Array.from({length: 14}).map((_, i) => <line key={'h' + i} x1={0} y1={i * 80} x2={W} y2={i * 80} stroke={C.line} strokeWidth={0.5} />)}
    </svg>
    {children}
  </AbsoluteFill>
);
const Label: React.FC<{t: string; y: number; o?: number; size?: number; c?: string; serif?: boolean}> = ({t, y, o = 1, size = 34, c = C.dim, serif}) => (
  <div style={{position: 'absolute', left: 0, width: W, top: y, textAlign: 'center', opacity: o, fontFamily: serif ? SERIF : SANS, fontWeight: serif ? 600 : 500, fontSize: size, color: c, letterSpacing: serif ? 0 : 4}}>{t}</div>
);

// 1. HOOK: polynomial draws, three points collapse into one
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const eq = '( (1+xy)³z + y²(1+xy)(4+3xy),  y + 3x(1+xy)²z + 3xy²(4+3xy),  2x − 3x²y − x³z )';
  const chars = Math.floor(ez(f, 0, 70, Easing.linear) * eq.length);
  const pts = [{x: 520, y: 700}, {x: 960, y: 800}, {x: 1400, y: 700}];
  const conv = ez(f, 90, 150, Easing.inOut(Easing.cubic));
  const tx = 960, ty: number = 640;
  const stamp = ez(f, 160, 175, Easing.out(Easing.back(2)));
  return (
    <Bg>
      <Label t="THE JACOBIAN CONJECTURE · 1939" y={150} size={30} c={C.blue} o={ez(f, 0, 15)} />
      <div style={{position: 'absolute', top: 280, left: 0, width: W, textAlign: 'center', fontFamily: 'monospace', fontSize: 36, color: C.ice, textShadow: `0 0 24px ${C.blue}`}}>{eq.slice(0, chars)}<span style={{opacity: f % 20 < 10 ? 1 : 0, color: C.cyan}}>▌</span></div>
      <Label t="constant Jacobian determinant = −2" y={420} size={40} c={C.amber} o={ez(f, 60, 80)} serif />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {pts.map((p, i) => {
          const x = p.x + (tx - p.x) * conv, y = p.y + (ty - p.y) * conv;
          return <g key={i}><line x1={p.x} y1={p.y} x2={x} y2={y} stroke={C.cyan} strokeOpacity={0.25} /><circle cx={x} cy={y} r={14 + 10 * conv} fill={C.cyan} opacity={ez(f, 70 + i * 6, 90)} style={{filter: `drop-shadow(0 0 14px ${C.cyan})`}} /></g>;
        })}
      </svg>
      <Label t="three different inputs → one output" y={870} size={34} o={ez(f, 120, 150)} />
    </Bg>
  );
};

// 2. SCALE: 129 pages vs 13,000,000 lines
export const Scale: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(13000000 * ez(f, 15, 110, Easing.inOut(Easing.cubic)));
  const bar = ez(f, 15, 110, Easing.inOut(Easing.cubic));
  const done = ez(f, 112, 125);
  return (
    <Bg>
      <Label t="FERMAT'S LAST THEOREM · FORMALISED IN LEAN" y={130} size={28} c={C.blue} />
      <div style={{position: 'absolute', left: 120, top: 270, width: 680, height: 520, border: `2px solid ${C.line}`, borderRadius: 18, padding: 40, boxSizing: 'border-box', background: 'rgba(10,22,48,.6)'}}>
        <div style={{fontFamily: SANS, color: C.dim, fontSize: 26, letterSpacing: 4}}>HUMAN PROOF · 1995</div>
        <div style={{fontFamily: SANS, color: C.ice, fontSize: 170, fontWeight: 700, marginTop: 50}}>129</div>
        <div style={{fontFamily: SERIF, color: C.dim, fontSize: 56}}>pages</div>
      </div>
      <div style={{position: 'absolute', left: 960, top: 270, width: 840, height: 520, border: `2px solid ${C.blue}`, borderRadius: 18, padding: 40, boxSizing: 'border-box', background: 'rgba(10,22,48,.6)', boxShadow: `0 0 60px rgba(143,188,255,.18)`}}>
        <div style={{fontFamily: SANS, color: C.blue, fontSize: 26, letterSpacing: 4}}>LEAN FORMALISATION · 2026</div>
        <div style={{fontFamily: SANS, color: C.ice, fontSize: 130, fontWeight: 700, marginTop: 50, fontVariantNumeric: 'tabular-nums'}}>{n.toLocaleString('en-US')}</div>
        <div style={{fontFamily: SERIF, color: C.dim, fontSize: 56}}>lines of machine-checked logic</div>
        <div style={{marginTop: 40, height: 16, borderRadius: 8, background: 'rgba(143,188,255,.15)'}}><div style={{width: `${bar * 100}%`, height: '100%', borderRadius: 8, background: `linear-gradient(90deg, ${C.blue}, ${C.green})`}} /></div>
        <div style={{fontFamily: SANS, color: C.green, fontSize: 28, marginTop: 18, opacity: done, letterSpacing: 3}}>✓ COMPILED · 11 DAYS</div>
      </div>
      <Label t="358 years from Fermat's note  →  11 days to check it by machine" y={880} size={40} serif c={C.ice} o={ez(f, 100, 125)} />
    </Bg>
  );
};

// 3. ZETA STRIP: shrinking band, line at 1/2
export const Zeta: React.FC = () => {
  const f = useCurrentFrame();
  const x0 = 260, x1 = 1660, y0 = 330, y1 = 800, X = (v: number) => x0 + (x1 - x0) * v;
  const a = ez(f, 20, 60), b = ez(f, 95, 135, Easing.inOut(Easing.cubic));
  const lo = 0 + 0.125 * a + (1 / 12 - 0.125) * b, hi = 1 - 0.125 * a - (1 / 12 - 0.125) * b;
  const band = (f < 20 ? [0, 1] : [lo, hi]) as number[];
  const lab = b > 0.5 ? '1/12 – 11/12 · 49 pages · NOT formally verified' : '1/8 – 7/8 · 199 pages · Lean-verified';
  return (
    <Bg>
      <Label t="THE RIEMANN HYPOTHESIS · WHAT WAS ACTUALLY PROVED" y={130} size={28} c={C.blue} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x={X(0)} y={y0} width={X(1) - X(0)} height={y1 - y0} fill="none" stroke={C.line} />
        <rect x={X(band[0])} y={y0} width={X(band[1]) - X(band[0])} height={y1 - y0} fill={C.blue} opacity={0.18} />
        <line x1={X(0.5)} y1={y0 - 30} x2={X(0.5)} y2={y1 + 30} stroke={C.amber} strokeWidth={5} style={{filter: `drop-shadow(0 0 16px ${C.amber})`}} />
        {Array.from({length: 38}).map((_, i) => <circle key={i} cx={X(0.5)} cy={y0 + 12 + i * 12} r={4} fill={C.ice} opacity={ez(f, 30 + i, 40 + i)} />)}
        {[0, 1].map((v) => <text key={v} x={X(v)} y={y1 + 70} fill={C.dim} fontFamily={SANS} fontSize={30} textAnchor="middle">{v}</text>)}
        <text x={X(0.5)} y={y1 + 70} fill={C.amber} fontFamily={SANS} fontSize={30} textAnchor="middle">½</text>
      </svg>
      <Label t={lab} y={925} size={40} serif c={C.ice} o={ez(f, 55, 70)} />
      <Label t="The real hypothesis needs every zero exactly on the amber line" y={990} size={28} o={ez(f, 120, 150)} />
    </Bg>
  );
};

// 4. TRUST METER
export const Trust: React.FC = () => {
  const f = useCurrentFrame();
  const tests = ['Is it Lean-checked?', 'Is the statement right?', 'Did humans review it?', 'Do we understand why?'];
  return (
    <Bg>
      <Label t="HOW TO TELL REAL FROM HYPE · 4 TESTS" y={130} size={28} c={C.blue} />
      {tests.map((t, i) => {
        const p = ez(f, 20 + i * 30, 45 + i * 30);
        return (
          <div key={i} style={{position: 'absolute', left: 360, top: 280 + i * 150, width: 1200, opacity: 0.25 + 0.75 * p}}>
            <div style={{fontFamily: SERIF, fontSize: 60, color: C.ice, fontWeight: 600}}>{i + 1}. {t}</div>
            <div style={{marginTop: 14, height: 14, borderRadius: 7, background: 'rgba(143,188,255,.15)'}}><div style={{width: `${p * 100}%`, height: '100%', borderRadius: 7, background: `linear-gradient(90deg, ${C.blue}, ${C.green})`}} /></div>
          </div>
        );
      })}
    </Bg>
  );
};

export const Proto: React.FC = () => (
  <AbsoluteFill>
    <FontLoader />
    <Sequence from={0} durationInFrames={210}><Hook /></Sequence>
    <Sequence from={210} durationInFrames={150}><Scale /></Sequence>
    <Sequence from={360} durationInFrames={180}><Zeta /></Sequence>
    <Sequence from={540} durationInFrames={180}><Trust /></Sequence>
  </AbsoluteFill>
);
