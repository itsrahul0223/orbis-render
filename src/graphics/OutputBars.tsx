import React from 'react';
import {Panel, C, SERIF, SANS, useS, ease, expo} from '../lib';

const OutputBars: React.FC<{p?: any}> = ({p = {}}) => {
  const t = useS(); const show = p.showTradeoff ?? true;
  const base = 500, maxH = 290, bw = 190; const xs = [120, 610];
  const idle = 0.5 + 0.5 * Math.sin(t * 1.8);
  const k1 = ease(0.5, 2.0, t, expo), k2 = ease(1.6, 3.2, t, expo);
  const h1 = (35000 / 55000) * maxH * k1, h2 = maxH * k2;
  const v1 = 35000 * ease(0.5, 2.0, t), v2 = 55000 * ease(1.6, 3.2, t);
  const pct = 57 * ease(3.0, 4.4, t); const bo = ease(3.0, 3.6, t);
  const f = (n: number) => Math.round(n).toLocaleString('en-US');
  const ty = ease(5.4, 6.4, t);
  const body = (
    <>
      <svg width={920} height={780} style={{position: 'absolute', left: 0, top: 0}}>
        <text x={40} y={62} fontFamily={SANS} fontSize={26} fontWeight={600} letterSpacing={6} fill={C.dim} opacity={ease(0.2, 0.9, t)}>DOMESTIC LPG OUTPUT, TONNES A DAY</text>
        <line x1={40} x2={880} y1={base} y2={base} stroke={C.line} strokeWidth={1.5} />
        <line x1={40} x2={880} y1={base - (35000 / 55000) * maxH} y2={base - (35000 / 55000) * maxH} stroke={C.line} strokeWidth={1.5} strokeDasharray="3 9" opacity={ease(2.6, 3.4, t)} />
        <rect x={xs[0]} y={base - h1} width={bw} height={h1} rx={3} fill={C.blue} opacity={0.88} />
        <rect x={xs[1]} y={base - h2} width={bw} height={h2} rx={3} fill={C.amber} opacity={0.95} />
        <rect x={xs[1] - 6} y={base - h2 - 6} width={bw + 12} height={h2 + 6} rx={6} fill="none" stroke={C.amber} strokeWidth={1.5} opacity={(0.2 + 0.3 * idle) * k2} />
        <text x={xs[0] + bw / 2} y={base - h1 - 20} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={46} fill={C.ice} opacity={ease(0.8, 1.4, t)} style={{fontVariantNumeric: 'lining-nums'}}>{v1 > 34000 ? '34,000 to 35,000' : f(v1)}</text>
        <text x={xs[1] + bw / 2} y={base - h2 - 20} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={64} fill={C.ice} opacity={ease(1.8, 2.4, t)} style={{fontVariantNumeric: 'lining-nums'}}>{f(v2)}</text>
        <g opacity={bo} transform={`translate(0 ${(1 - bo) * 14})`}>
          <rect x={379} y={252} width={162} height={76} rx={38} fill="rgba(5,11,26,.8)" stroke={C.green} strokeWidth={2} />
          <text x={460} y={306} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={54} fill={C.green} style={{fontVariantNumeric: 'lining-nums'}}>+{Math.round(pct)}%</text>
        </g>
      </svg>
      {['Normal', 'Raised'].map((s, i) => <div key={s} style={{position: 'absolute', left: xs[i] - 30, width: bw + 60, top: base + 18, textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 28, letterSpacing: 6, textTransform: 'uppercase', color: C.dim, opacity: ease(0.8 + i, 1.6 + i, t)}}>{s}</div>)}
      {show && <div style={{position: 'absolute', left: 40, width: 840, top: 590, opacity: ty, transform: `translateY(${(1 - ty) * 16}px)`}}>
        <div style={{height: 1.5, background: C.line, marginBottom: 22}} />
        <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 30, lineHeight: 1.35, color: C.ice}}><span style={{color: C.red, fontWeight: 700, letterSpacing: 4}}>COST </span>about 80% of polypropylene output hit by feedstock curbs, before easing in late June</div>
      </div>}
      <div style={{position: 'absolute', left: 40, top: 716, fontFamily: SANS, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.dim, opacity: ease(1.2, 2.0, t)}}>Puri, 19 Nov 2026</div>
    </>
  );
  return p.bare ? <div style={{position: 'absolute', left: 880, top: 150, width: 920, height: 780}}>{body}</div> : <Panel>{body}</Panel>;
};
export default OutputBars;
