import React from 'react';
import {Panel, C, SERIF, SANS, useS, ease, expo, DotField} from '../lib';

const SupplierGrid: React.FC<{p?: any}> = ({p = {}}) => {
  const t = useS(); const idle = 0.5 + 0.5 * Math.sin(t * 1.8);
  const cols = 9, gap = 46, x0 = 60, y0 = 116;
  const n = 27 + 14 * ease(2.2, 3.6, t, (x) => x);
  const R = 82, cx = 140, cy = 520, v = 67; const k = ease(4.4, 6.6, t, expo); const ang = ((v * k) / 100 * 360 - 90) * Math.PI / 180;
  const o2 = ease(4.2, 5.0, t); const o3 = ease(6.4, 7.4, t);
  const body = (
    <>
      <DotField n={27} cols={cols} gap={gap} r={13} x0={x0} y0={y0} filled={27} on={C.blue} start={0.4} stag={40} />
      <DotField n={14} cols={cols} gap={gap} r={13} x0={x0} y0={y0 + 3 * gap} filled={14} on={C.amber} start={2.2} stag={90} />
      <svg width={920} height={780} style={{position: 'absolute', left: 0, top: 0}}>
        <text x={40} y={62} fontFamily={SANS} fontSize={26} fontWeight={600} letterSpacing={6} fill={C.dim} opacity={ease(0.2, 0.9, t)}>SUPPLIER COUNTRIES</text>
        <line x1={40} x2={880} y1={372} y2={372} stroke={C.line} strokeWidth={1.5} opacity={o2} />
        <g opacity={o2}>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(143,188,255,.16)" strokeWidth={20} />
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.amber} strokeWidth={20} strokeLinecap="round" pathLength={100} strokeDasharray={`${v * k} 200`} transform={`rotate(-90 ${cx} ${cy})`} />
          <circle cx={cx + R * Math.cos(ang)} cy={cy + R * Math.sin(ang)} r={9 + 3 * idle} fill="#fff" opacity={Math.min(1, k * 4)} />
          <text x={cx} y={cy + 22} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={64} fill={C.ice} style={{fontVariantNumeric: 'lining-nums'}}>{Math.round(v * k)}%</text>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 480, top: 96, width: 400, fontFamily: SERIF, fontWeight: 600, fontSize: 150, lineHeight: 1, color: C.ice, opacity: ease(0.6, 1.2, t), fontVariantNumeric: 'lining-nums', whiteSpace: 'nowrap'}}>
        <span style={{color: n > 27.5 ? C.amber : C.ice}}>{Math.round(n)}</span>
      </div>
      <div style={{position: 'absolute', left: 484, top: 262, width: 380, fontFamily: SANS, fontWeight: 600, fontSize: 28, letterSpacing: 4, color: C.dim, textTransform: 'uppercase', opacity: ease(0.8, 1.4, t)}}>from 27 to 41</div>
      <div style={{position: 'absolute', left: 280, top: 462, width: 600, opacity: o2, transform: `translateY(${(1 - o2) * 12}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 34, lineHeight: 1.3, color: C.ice}}>United States: about 67% of India's LPG imports</div>
        <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.dim, marginTop: 10}}>Puri, October 2026</div>
      </div>
      <div style={{position: 'absolute', left: 40, top: 650, width: 840, opacity: o3, fontFamily: SANS, fontWeight: 500, fontSize: 30, lineHeight: 1.35, color: C.ice}}>
        <div style={{height: 1.5, background: C.line, marginBottom: 20}} />
        <span style={{color: C.amber, fontWeight: 700, fontSize: 32}}>Middle East share of LPG imports: 34%</span><br /><span style={{color: C.dim}}>in the week to 19 March</span>
      </div>
    </>
  );
  return p.bare ? <div style={{position: 'absolute', left: 880, top: 150, width: 920, height: 780}}>{body}</div> : <Panel>{body}</Panel>;
};
export default SupplierGrid;
