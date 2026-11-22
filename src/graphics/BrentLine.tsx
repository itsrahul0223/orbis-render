import React from 'react';
import {Panel, C, SERIF, SANS, useS, ease, expo} from '../lib';

const yv = (v: number) => 250 + (150 - v) * 4.4;
const PTS = [
  {x: 124, v: 140, d: 'Early April', big: 'about 140', sub: 'dated Brent peak, highest since 2008', col: C.red, a: 'start' as const, bx: 112, by: 0},
  {x: 520, v: 117.64, d: '30 Oct', big: '117.64', sub: '', col: C.amber, a: 'start' as const, bx: 548, by: 0},
  {x: 650, v: 91.49, d: '10 Nov', big: '91.49', sub: '', col: C.blue, a: 'middle' as const, bx: 650, by: 1},
  {x: 770, v: 92.5, d: '20-21 Nov', big: '92 to 93', sub: '', col: C.ice, a: 'end' as const, bx: 880, by: 0},
];
// smooth path through anchors (Catmull-Rom to Bezier)
const pathD = () => {
  const P = PTS.map((q) => [q.x, yv(q.v)]); let d = `M${P[0][0]} ${P[0][1]}`;
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
  }
  return d;
};
const BrentLine: React.FC<{p?: any}> = ({p = {}}) => {
  const t = useS(); const D = pathD();
  const prog = ease(0.6, 6.4, t, (x) => x); const cx = 60 + (790 - 60 + 40) * prog;
  const pt = (i: number) => ease(0.6 + ((PTS[i].x - 60) / 730) * 5.8 - 0.1, 0.6 + ((PTS[i].x - 60) / 730) * 5.8 + 0.5, t);
  const idle = 0.5 + 0.5 * Math.sin(t * 2.4);
  const body = (
    <svg width={920} height={780} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><clipPath id="brClip"><rect x={0} y={0} width={Math.min(920, cx)} height={780} /></clipPath></defs>
      <text x={40} y={62} fontFamily={SANS} fontSize={26} fontWeight={600} letterSpacing={6} fill={C.dim} opacity={ease(0.2, 0.9, t)}>BRENT CRUDE, $ A BARREL</text>
      {[60, 100, 140].map((g, i) => <g key={g} opacity={ease(0.2 + i * 0.1, 1 + i * 0.1, t)}><line x1={110} x2={880} y1={yv(g)} y2={yv(g)} stroke={C.line} strokeWidth={1.5} strokeDasharray={g === 60 ? undefined : '3 9'} /><text x={40} y={yv(g) + 9} fontFamily={SANS} fontSize={26} fontWeight={600} fill={C.dim}>{g}</text></g>)}
      {/* axis break */}
      <g opacity={ease(0.6, 1.4, t)} stroke={C.dim} strokeWidth={2}><line x1={296} x2={288} y1={yv(60) + 12} y2={yv(60) - 12} /><line x1={314} x2={306} y1={yv(60) + 12} y2={yv(60) - 12} /></g>
      <rect x={292} y={yv(60) - 3} width={16} height={6} fill="#08122a" opacity={ease(0.6, 1.4, t)} />
      <g clipPath="url(#brClip)"><path d={D} fill="none" stroke={C.blue} strokeWidth={2.5} strokeDasharray="10 8" strokeLinecap="round" /></g>
      {PTS.map((q, i) => {
        const o = pt(i); const y = yv(q.v);
        const ty = q.by ? y + 52 : y - 30;
        return (
          <g key={i} opacity={o}>
            <circle cx={q.x} cy={y} r={20 + 6 * idle * (i === 3 ? 1 : 0)} fill={q.col} opacity={0.16} />
            <circle cx={q.x} cy={y} r={9} fill={q.col} stroke="#fff" strokeWidth={2} />
            {i === 3 && <line x1={q.x} x2={q.x} y1={yv(93) - 0} y2={yv(92) + 0} stroke="#fff" strokeWidth={0} />}
            <text x={q.bx} y={q.by ? y + 100 : q.sub ? y - 140 : y - 76} textAnchor={q.a} fontFamily={SANS} fontSize={26} fontWeight={600} letterSpacing={5} fill={C.dim} style={{textTransform: 'uppercase'}}>{q.d.toUpperCase()}</text>
            <text x={q.bx} y={q.by ? y + 62 : y - 20} textAnchor={q.a} fontFamily={SERIF} fontWeight={700} fontSize={q.sub ? 70 : 62} fill={q.col === C.blue ? C.ice : q.col} style={{fontVariantNumeric: 'lining-nums'}}>{q.big}</text>
            {q.sub && <text x={q.bx} y={y - 104} textAnchor={q.a} fontFamily={SANS} fontSize={26} fontWeight={500} fill={C.ice}>{q.sub}</text>}
          </g>
        );
      })}
      <text x={40} y={716} fontFamily={SANS} fontSize={26} fontWeight={500} letterSpacing={2} fill={C.dim} opacity={ease(3, 4, t)}>Selected data points; dashed line is schematic</text>
    </svg>
  );
  return p.bare ? <div style={{position: 'absolute', left: 880, top: 150, width: 920, height: 780}}>{body}</div> : <Panel>{body}</Panel>;
};
export default BrentLine;
