import React from 'react';
import {Panel, PANEL, C, SANS, SERIF, useS, ease, expo, clamp} from '../lib';
import {interpolate} from 'remotion';

const Wrap: React.FC<{bare?: boolean; children: React.ReactNode}> = ({bare, children}) =>
  bare ? <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, width: PANEL.w, height: PANEL.h}}>{children}</div> : <Panel>{children}</Panel>;

const IRAN = 'M-10,-10 L930,-10 L930,452 C860,438 780,418 720,408 C680,402 650,398 628,386 C604,370 572,356 540,344 C500,326 460,304 420,284 C380,262 340,238 300,212 C250,180 200,152 150,132 C110,118 80,128 56,150 L-10,150 Z';
const ARABIA = 'M-10,150 L56,150 C60,170 80,200 110,232 C140,262 170,288 205,312 C225,326 240,340 250,352 C252,330 254,306 262,296 C274,288 288,296 292,318 C296,340 296,362 304,376 C330,388 380,400 420,410 C460,418 500,424 540,426 C556,414 566,400 580,394 C590,402 592,422 590,440 C600,480 630,530 645,590 C655,640 672,700 690,790 L-10,790 Z';
const ROUTE: [number, number][] = [[120, 195], [260, 255], [380, 328], [480, 370], [560, 384], [594, 384], [640, 414], [720, 450], [800, 474], [880, 494], [960, 510]];
const SEG = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1]));
const TOT = SEG.reduce((a, b) => a + b, 0);
const at = (u: number): [number, number] => {
  let d = u * TOT;
  for (let i = 0; i < SEG.length; i++) {
    if (d <= SEG[i]) { const k = d / SEG[i]; return [ROUTE[i][0] + (ROUTE[i + 1][0] - ROUTE[i][0]) * k, ROUTE[i][1] + (ROUTE[i + 1][1] - ROUTE[i][1]) * k]; }
    d -= SEG[i];
  }
  return ROUTE[ROUTE.length - 1];
};
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const lab = (x: number, y: number, s: string, o: number, extra: any = {}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} letterSpacing={6} fill={C.dim} opacity={o} {...extra}>{s}</text>
);

const StraitMap: React.FC<{p?: any}> = ({p = {}}) => {
  const mode: string = p.mode ?? 'overview';
  const t = useS();
  const land = ease(0.2, 1.4, t);
  const labels = ease(1.0, 1.8, t);
  const glow = ease(1.4, 2.4, t);
  const pulse = (t % 2.2) / 2.2;
  const SX = 594, SY = 384;
  const lanePath = ROUTE.map((q, i) => `${i ? 'L' : 'M'}${q[0]},${q[1]}`).join(' ');
  const dashOff = -t * 40;

  // pipelines
  const pp = ease(2.0, 4.2, t, expo);
  const pp2 = ease(3.2, 5.4, t, expo);
  const capt = ease(5.2, 6.2, t);

  // ships
  const N = 44;
  const order = Array.from({length: N}, (_, i) => ({i, r: rnd(i)})).sort((a, b) => a.r - b.r).map((o) => o.i);
  const rank = new Array(N).fill(0); order.forEach((idx, k) => (rank[idx] = k));
  const active = interpolate(t, [5.2, 8.2], [N, 3], {...clamp});
  const shipsIn = ease(1.8, 3.0, t);
  const redMix = ease(5.2, 8.0, t);
  const showNow = ease(6.2, 7.2, t);

  return (
    <Wrap bare={p.bare}>
      <svg width={PANEL.w} height={PANEL.h} viewBox="0 0 920 780" style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="sm-sea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#08183a" /><stop offset="1" stopColor="#050f27" /></linearGradient>
          <linearGradient id="sm-land" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#233e6c" /><stop offset="1" stopColor="#172b52" /></linearGradient>
          <radialGradient id="sm-glow"><stop offset="0" stopColor={mode === 'overview' ? C.red : C.blue} stopOpacity=".55" /><stop offset="1" stopColor={C.red} stopOpacity="0" /></radialGradient>
          <mask id="sm-m1"><path d="M230,332 C170,370 80,400 -10,432" stroke="#fff" strokeWidth="14" fill="none" pathLength={1} strokeDasharray={`${pp} 1`} /></mask>
          <mask id="sm-m2"><path d="M436,418 C500,430 560,448 596,468" stroke="#fff" strokeWidth="14" fill="none" pathLength={1} strokeDasharray={`${pp2} 1`} /></mask>
        </defs>
        <rect width="920" height="780" fill="url(#sm-sea)" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} x1={0} x2={920} y1={90 + i * 100} y2={90 + i * 100} stroke={C.blue} strokeOpacity={0.05} strokeWidth={1} />)}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <line key={i} y1={0} y2={780} x1={80 + i * 140} x2={80 + i * 140} stroke={C.blue} strokeOpacity={0.05} strokeWidth={1} />)}
        <g opacity={land} transform={`translate(0 ${(1 - land) * 14})`}>
          <path d={IRAN} fill="url(#sm-land)" stroke={C.blue} strokeOpacity={0.7} strokeWidth={1.5} />
          <path d={ARABIA} fill="url(#sm-land)" stroke={C.blue} strokeOpacity={0.7} strokeWidth={1.5} />
        </g>

        {/* shipping lane */}
        <path d={lanePath} fill="none" stroke={C.blue} strokeOpacity={0.22 * glow} strokeWidth={1.5} strokeDasharray="3 9" strokeDashoffset={dashOff} />

        {/* strait glow */}
        <circle cx={SX} cy={SY} r={70 + Math.sin(t * 1.6) * 6} fill="url(#sm-glow)" opacity={glow * (mode === 'overview' ? 1 : 0.7)} />
        <line x1={581} y1={395} x2={610} y2={372} stroke={mode === 'ships' ? C.blue : C.red} strokeWidth={3} opacity={glow} strokeLinecap="round" />
        {mode === 'overview' && [0, 0.5].map((o, i) => {
          const q = (pulse + o) % 1;
          return <circle key={i} cx={SX} cy={SY} r={14 + q * 54} fill="none" stroke={C.red} strokeWidth={2} opacity={glow * (1 - q) * 0.9} />;
        })}
        {mode !== 'overview' && <circle cx={SX} cy={SY} r={14} fill="none" stroke={mode === 'ships' ? C.blue : C.red} strokeWidth={2} opacity={glow * 0.8} />}

        {/* labels */}
        {lab(720, 110, 'IRAN', labels, {fontSize: 30, letterSpacing: 10})}
        {lab(500, 690, 'OMAN', labels, {fontSize: 30, letterSpacing: 10})}
        {lab(300, 262, 'PERSIAN GULF', labels, {transform: 'rotate(27 300 262)', fill: C.blue, opacity: labels * 0.85, y: 236})}
        {lab(795, 575, 'GULF OF', labels, {fill: C.blue, opacity: labels * 0.85, letterSpacing: 4})}
        {lab(795, 607, 'OMAN', labels, {fill: C.blue, opacity: labels * 0.85, letterSpacing: 4})}
        <text x={810} y={700} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} letterSpacing={5} fill={C.blue} opacity={labels * 0.85}>ARABIAN</text>
        <text x={810} y={732} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} letterSpacing={5} fill={C.blue} opacity={labels * 0.85}>SEA</text>
        <text x={900} y={310} textAnchor="end" fontFamily={SANS} fontWeight={600} fontSize={26} letterSpacing={5} fill={C.ice} opacity={glow}>STRAIT OF HORMUZ</text>
        <text x={24} y={764} fontFamily={SANS} fontWeight={500} fontSize={26} letterSpacing={2} fill={C.dim} opacity={0.7 * labels}>Schematic, not to scale</text>

        {mode === 'overview' && (() => {
          const k = ease(2.6, 3.8, t, expo);
          return (
            <g opacity={k}>
              <polyline points={`${505},${236} ${SX - 6},${SY - 16}`} stroke={C.red} strokeWidth={1.5} fill="none" strokeOpacity={0.8} />
              <text x={400} y={182} fontFamily={SERIF} fontStyle="italic" fontWeight={600} fontSize={96} fill={C.red}>21 miles</text>
              <text x={402} y={224} fontFamily={SANS} fontWeight={600} fontSize={26} letterSpacing={5} fill={C.ice}>AT ITS NARROWEST</text>
            </g>
          );
        })()}

        {mode === 'pipelines' && (
          <g>
            <g mask="url(#sm-m1)"><path d="M230,332 C170,370 80,400 -10,432" fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="12 9" strokeDashoffset={dashOff * 0.5} /></g>
            <g mask="url(#sm-m2)"><path d="M436,418 C500,430 560,448 596,468" fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="12 9" strokeDashoffset={dashOff * 0.5} /></g>
            <circle cx={230} cy={332} r={7} fill={C.cyan} opacity={pp > 0 ? 1 : 0} />
            <circle cx={436} cy={418} r={7} fill={C.cyan} opacity={pp2 > 0 ? 1 : 0} />
            <circle cx={596} cy={468} r={9 + Math.sin(t * 3) * 1.5} fill="none" stroke={C.cyan} strokeWidth={2} opacity={pp2 > 0.95 ? 1 : 0} />
            <text x={28} y={474} fontFamily={SANS} fontWeight={600} fontSize={26} letterSpacing={4} fill={C.cyan} opacity={pp}>EAST-WEST PIPELINE</text>
            <text x={28} y={508} fontFamily={SANS} fontWeight={600} fontSize={26} letterSpacing={4} fill={C.cyan} opacity={pp}>TO RED SEA</text>
            <text x={330} y={566} fontFamily={SANS} fontWeight={600} fontSize={26} letterSpacing={4} fill={C.cyan} opacity={pp2}>FUJAIRAH PIPELINE</text>
            <line x1={470} y1={548} x2={520} y2={452} stroke={C.cyan} strokeOpacity={0.6 * pp2} strokeWidth={1.5} />
            <g opacity={capt} transform={`translate(0 ${(1 - capt) * 12})`}>
              <text x={28} y={650} fontFamily={SERIF} fontStyle="italic" fontWeight={600} fontSize={46} fill={C.red}>only about 2.6 to 5.5</text>
              <text x={28} y={700} fontFamily={SERIF} fontStyle="italic" fontWeight={600} fontSize={46} fill={C.red}>million barrels a day</text>
            </g>
          </g>
        )}

        {mode === 'ships' && (
          <g>
            {new Array(N).fill(0).map((_, i) => {
              const k = rank[i];
              const u = ((t * 0.07 + (i + rnd(i + 50) * 0.7) / N) % 1);
              const [x0, y0] = at(0.02 + u * 0.96); const [x1, y1] = at(Math.min(1, 0.03 + u * 0.96)); const L = Math.hypot(x1 - x0, y1 - y0) || 1; const off = (rnd(i + 9) - 0.5) * 22;
              const x = x0 - (y1 - y0) / L * off, y = y0 + (x1 - x0) / L * off;
              const a = Math.min(1, Math.max(0, active - k)) * shipsIn * Math.min(1, u * 8) * Math.min(1, (1 - u) * 8);
              const red = k < 3 ? redMix : 0;
              const col = red > 0.5 ? C.red : C.ice;
              const r = 5.5 + (k < 3 ? redMix * 3 : 0);
              return <circle key={i} cx={x} cy={y} r={r} fill={col} opacity={a * (k < 3 ? 1 : 0.9)} />;
            })}
            <g opacity={ease(2.2, 3.2, t) * (1 - showNow)}>
              <text x={28} y={70} fontFamily={SERIF} fontStyle="italic" fontWeight={600} fontSize={84} fill={C.ice}>85 to 88</text>
              <text x={28} y={108} fontFamily={SANS} fontWeight={600} fontSize={26} letterSpacing={5} fill={C.dim}>SHIPS A DAY</text>
            </g>
            <g opacity={showNow}>
              <text x={28} y={70} fontFamily={SERIF} fontStyle="italic" fontWeight={600} fontSize={84} fill={C.red}>2 to 4</text>
              <text x={28} y={108} fontFamily={SANS} fontWeight={600} fontSize={26} letterSpacing={5} fill={C.red}>SHIPS A DAY</text>
            </g>
          </g>
        )}
      </svg>
    </Wrap>
  );
};
export default StraitMap;
