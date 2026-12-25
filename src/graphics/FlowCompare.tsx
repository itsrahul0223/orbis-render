import React from 'react';
import {Panel, PANEL, C, SANS, SERIF, useS, ease, expo} from '../lib';
import {Easing} from 'remotion';

const Wrap: React.FC<{bare?: boolean; children: React.ReactNode}> = ({bare, children}) =>
  bare ? <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, width: PANEL.w, height: PANEL.h}}>{children}</div> : <Panel>{children}</Panel>;

const X0 = 60, PX = 40; // 40 px per million barrels a day (20 -> 800 px)
const num = (v: number, dec: number) => v.toFixed(dec);

const FlowCompare: React.FC<{p?: any}> = ({p = {}}) => {
  const t = useS();
  const a = ease(0.4, 2.4, t, expo);
  const b = ease(2.8, 4.2, t, expo);
  const c = ease(3.6, 5.2, t, expo);
  const capt = ease(5.8, 6.8, t);
  const lbl = (d: number) => ease(d, d + 0.7, t);
  const sheen = ((t * 0.18) % 1.6) - 0.3;
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.2);
  const cnt1 = 20 * ease(0.4, 2.4, t, Easing.out(Easing.quad));
  const cnt2 = 2.6 * ease(2.8, 4.2, t, Easing.out(Easing.quad));
  const cnt3a = 3.5 * ease(3.6, 5.2, t, Easing.out(Easing.quad));
  const cnt3b = 5.5 * ease(3.6, 5.2, t, Easing.out(Easing.quad));
  const R1 = 150, R2 = 340, R3 = 490;

  return (
    <Wrap bare={p.bare}>
      <svg width={PANEL.w} height={PANEL.h} viewBox="0 0 920 780" style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="fc-ice" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8fbcff" /><stop offset="1" stopColor="#bcd8ff" /></linearGradient>
          <linearGradient id="fc-sheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".38" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <pattern id="fc-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill={C.red} fillOpacity=".18" /><line x1="0" y1="0" x2="0" y2="10" stroke={C.red} strokeWidth="4" strokeOpacity=".85" /></pattern>
          <clipPath id="fc-c1"><rect x={X0} y={R1} width={800 * a} height={84} rx={4} /></clipPath>
        </defs>
        <text x={X0} y={64} fontFamily={SANS} fontWeight={600} fontSize={26} letterSpacing={7} fill={C.blue} opacity={lbl(0.1)}>MILLION BARRELS A DAY</text>

        {/* grid */}
        {[0, 5, 10, 15, 20].map((v) => (
          <g key={v} opacity={ease(0.3, 1.2, t)}>
            <line x1={X0 + v * PX} x2={X0 + v * PX} y1={100} y2={600} stroke={C.blue} strokeOpacity={v === 0 ? 0.5 : 0.12} strokeWidth={1.5} />
            <text x={X0 + v * PX} y={640} textAnchor={v === 20 ? 'end' : v === 0 ? 'start' : 'middle'} fontFamily={SANS} fontWeight={500} fontSize={26} fill={C.dim} opacity={0.8}>{v}</text>
          </g>
        ))}

        {/* row 1: normal flow */}
        <text x={X0} y={R1 - 16} fontFamily={SANS} fontWeight={600} fontSize={28} letterSpacing={5} fill={C.ice} opacity={lbl(0.3)}>NORMAL FLOW THROUGH HORMUZ</text>
        <rect x={X0} y={R1} width={800 * a} height={84} rx={4} fill="url(#fc-ice)" />
        <g clipPath="url(#fc-c1)"><rect x={X0 + sheen * 800} y={R1} width={240} height={84} fill="url(#fc-sheen)" /></g>
        <text x={X0 + 28} y={R1 + 64} fontFamily={SERIF} fontWeight={700} fontSize={68} fill={C.navy} opacity={Math.min(1, a * 3)}>about {num(cnt1, 0)}</text>

        {/* row 2: EIA */}
        <text x={X0} y={R2 - 16} fontFamily={SANS} fontWeight={600} fontSize={28} letterSpacing={5} fill={C.ice} opacity={lbl(2.6)}>BYPASS PIPELINES, EIA ESTIMATE</text>
        <rect x={X0} y={R2} width={2.6 * PX * b} height={64} rx={3} fill={C.red} opacity={0.9 + pulse * 0.1} />
        <text x={X0 + 2.6 * PX + 24} y={R2 + 50} fontFamily={SERIF} fontWeight={700} fontSize={64} fill={C.red} opacity={Math.min(1, b * 3)}>about {num(cnt2, 1)}</text>

        {/* row 3: IEA range */}
        <text x={X0} y={R3 - 16} fontFamily={SANS} fontWeight={600} fontSize={28} letterSpacing={5} fill={C.ice} opacity={lbl(3.4)}>BYPASS PIPELINES, IEA ESTIMATE</text>
        <rect x={X0} y={R3} width={3.5 * PX * c} height={64} rx={3} fill={C.red} opacity={0.9 + pulse * 0.1} />
        <rect x={X0 + 3.5 * PX} y={R3} width={2 * PX * c} height={64} fill="url(#fc-hatch)" stroke={C.red} strokeWidth={1.5} strokeOpacity={0.9} />
        <text x={X0 + 5.5 * PX + 24} y={R3 + 50} fontFamily={SERIF} fontWeight={700} fontSize={64} fill={C.red} opacity={Math.min(1, c * 3)}>{num(cnt3a, 1)} to {num(cnt3b, 1)}</text>

        <g opacity={capt} transform={`translate(0 ${(1 - capt) * 14})`}>
          <text x={X0} y={720} fontFamily={SERIF} fontStyle="italic" fontWeight={600} fontSize={54} fill={C.ice}>Pipelines can absorb <tspan fill={C.red}>only a fraction</tspan></text>
        </g>
      </svg>
    </Wrap>
  );
};
export default FlowCompare;
