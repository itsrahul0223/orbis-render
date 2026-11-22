import React from 'react';
import {Panel, C, SERIF, SANS, useS, ease, expo} from '../lib';

const ROWS = [
  {label: "India's household need", tag: '', am: 0.6, num: true},
  {label: 'Gulf supply', tag: 'butane-rich', am: 0.74, num: false},
  {label: 'US cargoes', tag: 'propane-rich', am: 0.3, num: false},
];
const BLUE = '#5b9bff';
const BlendBar: React.FC<{p?: any}> = ({p = {}}) => {
  const t = useS(); const X = 40, TW = 840, BH = 64, Y0 = 190, P = 170;
  const idle = 0.5 + 0.5 * Math.sin(t * 1.7);
  const body = (
    <>
      <svg width={920} height={780} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>{ROWS.map((_, i) => <clipPath key={i} id={`bbc${i}`}><rect x={X} y={Y0 + i * P} width={TW} height={BH} rx={6} /></clipPath>)}</defs>
        <text x={X} y={62} fontFamily={SANS} fontSize={26} fontWeight={600} letterSpacing={6} fill={C.dim} opacity={ease(0.2, 0.9, t)}>LPG BLEND</text>
        <g opacity={ease(0.2, 0.9, t)} fontFamily={SANS} fontSize={26} fontWeight={600} letterSpacing={4}>
          <rect x={500} y={43} width={18} height={18} rx={3} fill={C.amber} /><text x={528} y={62} fill={C.ice}>BUTANE</text>
          <rect x={690} y={43} width={18} height={18} rx={3} fill={BLUE} /><text x={718} y={62} fill={C.ice}>PROPANE</text>
        </g>
        {/* India reference line */}
        <line x1={X + 0.6 * TW} x2={X + 0.6 * TW} y1={Y0 - 8} y2={Y0 + 2 * P + BH + 14} stroke={C.ice} strokeWidth={1.5} strokeDasharray="4 8" opacity={ease(2.6, 3.4, t) * (0.45 + 0.25 * idle)} />
        {ROWS.map((r, i) => {
          const st = 0.5 + i * 1.3; const k = ease(st, st + 1.4, t, expo); const y = Y0 + i * P; const aw = r.am * TW;
          return (
            <g key={i}>
              <text x={X} y={y - 22} fontFamily={SANS} fontSize={32} fontWeight={600} fill={C.ice} opacity={ease(st - 0.1, st + 0.5, t)}>{r.label}</text>
              {r.tag && <text x={X + TW} y={y - 22} textAnchor="end" fontFamily={SANS} fontSize={28} fontWeight={600} letterSpacing={4} fill={r.am > 0.5 ? C.amber : '#8fbcff'} opacity={ease(st + 1, st + 1.6, t)} style={{textTransform: 'uppercase'}}>{r.tag.toUpperCase()}</text>}
              <rect x={X} y={y} width={TW} height={BH} rx={6} fill="rgba(143,188,255,.08)" />
              <g clipPath={`url(#bbc${i})`}>
                <rect x={X + TW - (TW - aw) * k} y={y} width={TW - aw} height={BH} fill={BLUE} opacity={0.92} />
                <rect x={X - aw * (1 - k)} y={y} width={aw} height={BH} fill={C.amber} opacity={0.95} />
                <rect x={X + aw * k - 1.5} y={y} width={3} height={BH} fill={C.ice} opacity={0.9} />
              </g>
              {r.num && <g opacity={ease(st + 1.0, st + 1.6, t)} fontFamily={SANS} fontSize={28} fontWeight={700} letterSpacing={3} fill={C.ink}>
                <text x={X + 24} y={y + 42}>60% BUTANE</text><text x={X + TW - 24} y={y + 42} textAnchor="end">40% PROPANE</text>
              </g>}
            </g>
          );
        })}
        <g opacity={ease(5.4, 6.2, t)}>
          <line x1={X} x2={X + TW} y1={Y0 + 3 * P - 20} y2={Y0 + 3 * P - 20} stroke={C.line} strokeWidth={1.5} />
          <text x={X} y={Y0 + 3 * P + 28} fontFamily={SANS} fontSize={30} fontWeight={500} fill={C.dim}><tspan fill={C.red} fontWeight={700} letterSpacing={4}>PLUS </tspan>longer voyage, higher freight and insurance</text>
        </g>
      </svg>
    </>
  );
  return p.bare ? <div style={{position: 'absolute', left: 880, top: 150, width: 920, height: 780}}>{body}</div> : <Panel>{body}</Panel>;
};
export default BlendBar;
