import React from 'react';
import {Panel, PANEL, C, SANS, SERIF, useS, ease, expo, DotField} from '../lib';
import {Easing, interpolateColors} from 'remotion';

const Wrap: React.FC<{bare?: boolean; children: React.ReactNode}> = ({bare, children}) =>
  bare ? <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, width: PANEL.w, height: PANEL.h}}>{children}</div> : <Panel>{children}</Panel>;

const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const COLS = 17, GAP = 46, R = 15, N = 85;
const GX = (PANEL.w - (COLS - 1) * GAP) / 2, GY = 372;
const LIT = [9, 31, 44, 63]; // the four survivors, scattered

const TransitDots: React.FC<{p?: any}> = ({p = {}}) => {
  const showNow = p.showNow ?? true;
  const t = useS();
  const T0 = 5.4; // when the drop starts
  const drop = showNow ? ease(T0, T0 + 2.2, t, Easing.inOut(Easing.cubic)) : 0;
  const intro = ease(0.5, 3.0, t, Easing.out(Easing.quad));
  const value = drop > 0 ? Math.round(85 - 81 * drop) : Math.round(85 * intro);
  const col = interpolateColors(drop, [0, 1], [C.ice, C.red]);
  const pulse = 0.5 + 0.5 * Math.sin(t * 3);
  const sub1 = ease(0.8, 1.6, t) * (1 - drop);
  const sub2 = ease(T0 + 1.8, T0 + 2.8, t);
  const sub3 = ease(T0 + 2.6, T0 + 3.6, t);
  const cell = (i: number) => [GX + (i % COLS) * GAP, GY + Math.floor(i / COLS) * GAP];

  return (
    <Wrap bare={p.bare}>
      <div style={{position: 'absolute', left: 0, top: 36, width: PANEL.w, textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 28, letterSpacing: 7, color: C.blue, opacity: ease(0.2, 1, t)}}>SHIP TRANSITS A DAY</div>
      <div style={{position: 'absolute', left: 0, top: 84, width: PANEL.w, textAlign: 'center', fontFamily: SERIF, fontWeight: 600, fontSize: 230, lineHeight: 1, color: col, opacity: Math.min(1, intro * 4), fontVariantNumeric: 'lining-nums', textShadow: drop > 0.5 ? `0 0 ${30 + pulse * 30}px rgba(255,74,58,.45)` : '0 6px 60px rgba(0,0,0,.6)'}}>{value}</div>

      <DotField n={N} cols={COLS} gap={GAP} r={R} x0={GX} y0={GY} filled={N} on={C.blue} off={C.blue} start={0.5} from="center" glow={false} stag={28} />
      {showNow && (
        <svg width={PANEL.w} height={PANEL.h} viewBox={`0 0 ${PANEL.w} ${PANEL.h}`} style={{position: 'absolute', left: 0, top: 0}}>
          {new Array(N).fill(0).map((_, i) => {
            if (LIT.includes(i)) return null;
            const k = ease(T0 + rnd(i) * 1.4, T0 + rnd(i) * 1.4 + 0.8, t);
            if (k <= 0) return null;
            const [x, y] = cell(i);
            return <g key={i} opacity={k}><circle cx={x} cy={y} r={R + 1.5} fill="#0b1730" /><circle cx={x} cy={y} r={R * (1 - 0.3 * k)} fill="none" stroke={C.blue} strokeOpacity={0.3} strokeWidth={1.5} /></g>;
          })}
          {LIT.map((i, j) => {
            const k = ease(T0 + 0.4 + j * 0.25, T0 + 1.2 + j * 0.25, t, expo);
            if (k <= 0) return null;
            const [x, y] = cell(i);
            const ph = (t * 0.9 + j * 0.25) % 1;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={R + 1.5} fill="#0b1730" />
                <circle cx={x} cy={y} r={R + 4 + ph * 22} fill="none" stroke={C.red} strokeWidth={2} opacity={k * (1 - ph) * 0.7} />
                <circle cx={x} cy={y} r={(R + 2) * (0.7 + 0.3 * k)} fill={C.red} opacity={0.75 + k * 0.25} />
              </g>
            );
          })}
        </svg>
      )}

      <div style={{position: 'absolute', left: 0, top: 640, width: PANEL.w, textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 30, letterSpacing: 5, color: C.ice, opacity: sub1, textTransform: 'uppercase'}}>Pre-war baseline: 85 a day</div>
      {showNow && <div style={{position: 'absolute', left: 0, top: 640, width: PANEL.w, textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 34, letterSpacing: 4, color: C.red, opacity: sub2}}>Windward, 17 Nov: 4</div>}
      {showNow && <div style={{position: 'absolute', left: 0, top: 696, width: PANEL.w, textAlign: 'center', fontFamily: SANS, fontWeight: 500, fontSize: 28, letterSpacing: 3, color: C.dim, opacity: sub3}}>IMF PortWatch, 15 Nov: 2</div>}
    </Wrap>
  );
};
export default TransitDots;
