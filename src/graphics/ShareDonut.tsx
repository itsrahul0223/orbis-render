import React from 'react';
import {Panel, C, SERIF, SANS, useS, ease, expo} from '../lib';

const Ring: React.FC<{cx: number; cy: number; r: number; sw: number; frm: number; val: number; k: number; col: string; t: number; ticks?: boolean}> = ({cx, cy, r, sw, frm, val, k, col, t, ticks}) => {
  const a0 = frm, a1 = frm + (val - frm) * k; const len = Math.max(0.001, a1 - a0);
  const ang = ((a1 / 100) * 360 - 90) * (Math.PI / 180);
  const ex = cx + r * Math.cos(ang), ey = cy + r * Math.sin(ang);
  const sweepA = ((t * 40) % 360);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(143,188,255,.16)" strokeWidth={sw} />
      {ticks && new Array(60).fill(0).map((_, i) => { const a = (i / 60) * Math.PI * 2; const r1 = r + sw / 2 + 12, r2 = r1 + (i % 5 === 0 ? 14 : 7); return <line key={i} x1={cx + r1 * Math.cos(a)} y1={cy + r1 * Math.sin(a)} x2={cx + r2 * Math.cos(a)} y2={cy + r2 * Math.sin(a)} stroke={C.line} strokeWidth={i % 5 === 0 ? 2 : 1.5} />; })}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={col} strokeWidth={sw} strokeLinecap="round" pathLength={100} strokeDasharray={`${len} 200`} strokeDashoffset={-a0} transform={`rotate(-90 ${cx} ${cy})`} opacity={0.95} />
      {/* idle sweep highlight */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#fff" strokeWidth={sw * 0.35} strokeLinecap="round" pathLength={100} strokeDasharray="3 200" strokeDashoffset={-((sweepA / 360) * 100)} transform={`rotate(-90 ${cx} ${cy})`} opacity={0.22} />
      <circle cx={ex} cy={ey} r={sw * 0.5 + 6 + 4 * (0.5 + 0.5 * Math.sin(t * 2.4))} fill={col} opacity={0.18 * Math.min(1, k * 4)} />
      <circle cx={ex} cy={ey} r={sw * 0.32} fill="#fff" opacity={Math.min(1, k * 4)} />
    </g>
  );
};

const ShareDonut: React.FC<{p?: any}> = ({p = {}}) => {
  const t = useS();
  const value: number = p.value ?? 87.33; const frm: number = p.from ?? 0; const dec: number = p.decimals ?? 2;
  const label: string = p.label ?? "of India's LPG imports came from the Middle East (Jan 2026)";
  const col: string = p.color ?? C.amber; const has2 = p.value2 != null;
  const col2: string = p.color2 ?? C.blue;
  const k = ease(0.4, 2.8, t, expo); const k2 = ease(1.0, 3.4, t, expo);
  const shown = frm + (value - frm) * ease(0.4, 2.8, t, (x) => 1 - Math.pow(1 - x, 2.4));
  const txt = p.valueText ?? shown.toFixed(dec) + '%';
  const cx = 460, cy = has2 ? 270 : 310, R = has2 ? 176 : 196;
  const size = txt.length > 8 ? 78 : txt.length > 5 ? 108 : 150;
  const body = (
    <>
      <svg width={920} height={780} style={{position: 'absolute', left: 0, top: 0}}>
        <g opacity={ease(0.2, 0.9, t)}>
          <Ring cx={cx} cy={cy} r={R} sw={has2 ? 22 : 28} frm={frm} val={value} k={k} col={col} t={t} ticks />
          {has2 && <Ring cx={cx} cy={cy} r={R - 42} sw={14} frm={p.from2 ?? 0} val={p.value2} k={k2} col={col2} t={t + 1} />}
        </g>
        <text x={cx} y={cy + size * 0.33} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={size} fill={C.ice} opacity={Math.min(1, ease(0.3, 0.8, t))} style={{fontVariantNumeric: 'lining-nums'}}>{txt}</text>
      </svg>
      <div style={{position: 'absolute', left: 80, width: 760, top: has2 ? 486 : 570, textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 34, lineHeight: 1.3, color: C.ice, opacity: ease(1.2, 2.0, t), transform: `translateY(${(1 - ease(1.2, 2.0, t)) * 14}px)`}}>
        {p.label2 ? <span style={{color: col}}>{label}</span> : label}
      </div>
      {has2 && p.label2 && <div style={{position: 'absolute', left: 80, width: 760, top: 618, textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 34, lineHeight: 1.3, color: col2, opacity: ease(2.0, 2.8, t)}}>{p.label2}</div>}
      {p.sub && <div style={{position: 'absolute', left: 80, width: 760, top: 700, textAlign: 'center', fontFamily: SANS, fontWeight: 500, fontSize: 26, letterSpacing: 4, textTransform: 'uppercase', color: C.dim, opacity: ease(2.4, 3.2, t)}}>{p.sub}</div>}
    </>
  );
  return p.bare ? <div style={{position: 'absolute', left: 880, top: 150, width: 920, height: 780}}>{body}</div> : <Panel>{body}</Panel>;
};
export default ShareDonut;
