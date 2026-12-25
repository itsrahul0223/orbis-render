import React from 'react';
import {Panel, C, SERIF, SANS, useS, ease, expo} from '../lib';

const D = [
  {n: 'Before the war', top: 0.25, txt: '0.25%', col: C.blue},
  {n: 'Early March', top: 1.5, txt: '1 to 1.5%', col: C.blue},
  {n: 'Mid-March (quotes)', top: 10, txt: '7.5 to 10%', col: C.red},
  {n: 'After June deal', top: 4, txt: '3 to 4%', col: C.amber},
  {n: 'July (quotes)', top: 10, txt: '7.5 to 10%', col: C.red},
];
const PremiumBars: React.FC<{p?: any}> = ({p = {}}) => {
  const t = useS(); const show = p.showCallout ?? true;
  const base = show ? 410 : 560, maxH = show ? 220 : 360; const slot = 168, x0 = 40, bw = 96;
  const idle = 0.5 + 0.5 * Math.sin(t * 1.8);
  const cs = 5.6; const ck = ease(cs, cs + 1.6, t, expo); const money = 6 * ease(cs + 0.2, cs + 1.9, t);
  const body = (
    <>
      <svg width={920} height={780} style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 5, 10].map((g) => <g key={g} opacity={ease(0.2, 0.9, t)}><line x1={x0} x2={880} y1={base - (g / 10) * maxH} y2={base - (g / 10) * maxH} stroke={C.line} strokeWidth={1.5} strokeDasharray={g === 0 ? undefined : '3 9'} /></g>)}
        {D.map((d, i) => {
          const st = 0.5 + i * 0.95; const k = ease(st, st + 1.2, t, expo); const h = Math.max(3, (d.top / 10) * maxH) * k; const cx = x0 + slot * i + slot / 2;
          const big = d.top >= 10;
          return (
            <g key={i}>
              <rect x={cx - bw / 2} y={base - h} width={bw} height={h} rx={3} fill={d.col} opacity={0.9} />
              {big && <rect x={cx - bw / 2 - 6} y={base - h - 6} width={bw + 12} height={h + 6} rx={6} fill="none" stroke={d.col} strokeWidth={1.5} opacity={(0.25 + 0.3 * idle) * k} />}
              <text x={cx} y={base - h - 16} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={36} fill={C.ice} opacity={ease(st + 0.5, st + 1.1, t)} style={{fontVariantNumeric: 'lining-nums'}}>{d.txt}</text>
            </g>
          );
        })}
        <text x={x0} y={62} fontFamily={SANS} fontSize={26} fontWeight={600} letterSpacing={6} fill={C.dim} opacity={ease(0.2, 0.9, t)}>WAR-RISK PREMIUM, % OF HULL VALUE</text>
      </svg>
      {D.map((d, i) => <div key={i} style={{position: 'absolute', left: x0 + slot * i + 4, width: slot - 8, top: base + 18, textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 26, letterSpacing: 2, textTransform: 'uppercase', lineHeight: 1.25, color: C.dim, opacity: ease(0.5 + i * 0.95, 1.2 + i * 0.95, t)}}>{d.n}</div>)}
      {show && (
        <div style={{position: 'absolute', left: 40, width: 840, top: 548, opacity: ck, transform: `translateY(${(1 - ck) * 20}px)`}}>
          <div style={{height: 1.5, background: C.line, marginBottom: 20}} />
          <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 30, color: C.ice, lineHeight: 1.3}}>On a $100 million tanker, a 6% premium is about</div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 24, marginTop: 6}}>
            <span style={{fontFamily: SERIF, fontWeight: 700, fontSize: 100, lineHeight: 1.1, color: C.red, fontVariantNumeric: 'lining-nums', textShadow: `0 0 ${20 + 18 * idle}px rgba(255,74,58,.35)`}}>${Math.round(money)} million</span>
            <span style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, letterSpacing: 5, color: C.ice, textTransform: 'uppercase'}}>for ONE transit</span>
          </div>
        </div>
      )}
    </>
  );
  return p.bare ? <div style={{position: 'absolute', left: 880, top: 150, width: 920, height: 780}}>{body}</div> : <Panel>{body}</Panel>;
};
export default PremiumBars;
