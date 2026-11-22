import React from 'react';
import {Panel, PANEL, C, SANS, SERIF, useS, ease, expo} from '../lib';
import {Easing} from 'remotion';

const Wrap: React.FC<{bare?: boolean; children: React.ReactNode}> = ({bare, children}) =>
  bare ? <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, width: PANEL.w, height: PANEL.h}}>{children}</div> : <Panel>{children}</Panel>;

const BX = 60, BW = 800, BY = 250, BH = 270; // bar: 21 miles
const PX = BW / 21; // px per mile
const L1 = BX + (BW - 6 * PX) / 2; // inbound lane x
const L2 = L1 + 2 * PX, L3 = L1 + 4 * PX, LE = L1 + 6 * PX;

const Ship: React.FC<{x: number; y: number; dir: 1 | -1; o: number}> = ({x, y, dir, o}) => (
  <g transform={`translate(${x} ${y}) rotate(${dir === 1 ? 180 : 0})`} opacity={o}>
    <path d="M0,-24 C6,-18 7,-8 7,10 L7,22 L-7,22 L-7,10 C-7,-8 -6,-18 0,-24 Z" fill={C.ice} />
    <rect x={-5} y={10} width={10} height={9} fill={C.navy} />
    <rect x={-4} y={-12} width={8} height={18} fill="none" stroke={C.navy} strokeWidth={1.2} strokeOpacity={0.6} />
    <path d="M0,22 L0,64" stroke={C.ice} strokeOpacity={0.25} strokeWidth={1.5} />
  </g>
);

const LaneScale: React.FC<{p?: any}> = ({p = {}}) => {
  const t = useS();
  const grow = ease(0.3, 1.8, t, expo);
  const cx = BX + BW / 2;
  const bw = BW * grow;
  const lit = ease(2.2, 3.6, t, Easing.inOut(Easing.cubic));
  const lab = ease(3.0, 3.9, t);
  const lab2 = ease(3.6, 4.5, t);
  const sum = ease(5.4, 6.6, t, expo);
  const num = Math.round(21 * ease(0.3, 2.0, t, Easing.out(Easing.quad)));
  const idle = Math.sin(t * 1.4) * 0.5 + 0.5;
  const flow = t * 36;
  // ships (loop every 7 s; inbound starts 4.2, outbound 6.6)
  const shipT = (t0: number) => { const q = t - t0; if (q < 0) return null; const m = q % 7; return m / 6; };
  const s1 = shipT(4.2), s2 = shipT(6.4);
  const pos = (u: number, dir: 1 | -1) => { const e = Easing.inOut(Easing.sin)(Math.min(1, u)); const y = dir === 1 ? BY - 40 + e * (BH + 80) : BY + BH + 40 - e * (BH + 80); const o = Math.min(1, u * 8) * Math.min(1, (1 - u) * 8 + 0.0); return {y, o: Math.max(0, Math.min(1, o * 1.5))}; };
  const barX = cx - bw / 2;

  return (
    <Wrap bare={p.bare}>
      <svg width={PANEL.w} height={PANEL.h} viewBox="0 0 920 780" style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="ls-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12306a" /><stop offset="1" stopColor="#0a1d45" /></linearGradient>
          <linearGradient id="ls-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.blue} stopOpacity=".85" /><stop offset="1" stopColor={C.blue} stopOpacity=".5" /></linearGradient>
          <clipPath id="ls-clip"><rect x={BX} y={BY} width={BW} height={BH} /></clipPath>
        </defs>

        {/* headline number */}
        <text x={BX} y={150} fontFamily={SERIF} fontStyle="italic" fontWeight={600} fontSize={130} fill={C.ice} opacity={Math.min(1, grow * 3)}>{num} miles</text>
        <text x={BX + 4} y={190} fontFamily={SANS} fontWeight={600} fontSize={26} letterSpacing={6} fill={C.dim} opacity={ease(1.2, 2.2, t)}>ABOUT 34 KM OF WATER</text>

        {/* dimension line above the bar */}
        <g opacity={Math.min(1, grow * 2)} stroke={C.blue} strokeWidth={1.5}>
          <line x1={barX} x2={barX + bw} y1={BY - 22} y2={BY - 22} strokeOpacity={0.8} />
          <line x1={barX} x2={barX} y1={BY - 32} y2={BY - 12} />
          <line x1={barX + bw} x2={barX + bw} y1={BY - 32} y2={BY - 12} />
        </g>

        {/* water bar */}
        <rect x={barX} y={BY} width={bw} height={BH} rx={6} fill="url(#ls-w)" stroke={C.blue} strokeOpacity={0.7} strokeWidth={1.5} />
        <g clipPath="url(#ls-clip)" opacity={grow}>
          {[1, 2, 3, 4, 5].map((i) => <line key={i} x1={BX} x2={BX + BW} y1={BY + i * 45} y2={BY + i * 45} stroke={C.blue} strokeOpacity={0.06} strokeWidth={1} />)}

          {/* lanes */}
          {[L1, L3].map((lx, i) => (
            <g key={i}>
              <rect x={lx} y={BY} width={2 * PX} height={BH * lit} fill="url(#ls-l)" opacity={0.28 + idle * 0.06} />
              <line x1={lx} x2={lx} y1={BY} y2={BY + BH * lit} stroke={C.ice} strokeWidth={2} strokeOpacity={0.95} />
              <line x1={lx + 2 * PX} x2={lx + 2 * PX} y1={BY} y2={BY + BH * lit} stroke={C.ice} strokeWidth={2} strokeOpacity={0.95} />
              <line x1={lx + PX} x2={lx + PX} y1={BY} y2={BY + BH * lit} stroke={C.ice} strokeWidth={1.5} strokeOpacity={0.5} strokeDasharray="10 12" strokeDashoffset={i === 0 ? -flow : flow} />
            </g>
          ))}
          <rect x={L2} y={BY} width={2 * PX} height={BH * lit} fill={C.blue} opacity={0.05} />
          <g opacity={lit}>
            
            <line x1={L3} x2={L3} y1={BY} y2={BY + BH} stroke={C.red} strokeWidth={1.5} strokeOpacity={0.0} />
          </g>
        </g>

        <g clipPath="url(#ls-clip)">
        {s1 !== null && (() => { const q = pos(s1, 1); return <Ship x={L1 + PX} y={q.y} dir={1} o={q.o} />; })()}
        {s2 !== null && (() => { const q = pos(s2, -1); return <Ship x={L3 + PX} y={q.y} dir={-1} o={q.o} />; })()}

        </g>
        {/* side labels */}
        <g opacity={lab} transform={`translate(${(1 - lab) * -14} 0)`}>
          <text x={L1 - 28} y={BY + 60} textAnchor="end" fontFamily={SANS} fontWeight={600} fontSize={30} letterSpacing={6} fill={C.ice}>INBOUND</text>
          <text x={L1 - 28} y={BY + 98} textAnchor="end" fontFamily={SANS} fontWeight={500} fontSize={26} letterSpacing={3} fill={C.dim}>2-mile lane</text>
          <path d={`M${L1 - 16},${BY + 52} L${L1 - 2},${BY + 52}`} stroke={C.ice} strokeWidth={1.5} />
        </g>
        <g opacity={lab} transform={`translate(${(1 - lab) * 14} 0)`}>
          <text x={LE + 28} y={BY + 60} fontFamily={SANS} fontWeight={600} fontSize={30} letterSpacing={6} fill={C.ice}>OUTBOUND</text>
          <text x={LE + 28} y={BY + 98} fontFamily={SANS} fontWeight={500} fontSize={26} letterSpacing={3} fill={C.dim}>2-mile lane</text>
          <path d={`M${LE + 16},${BY + 52} L${LE + 2},${BY + 52}`} stroke={C.ice} strokeWidth={1.5} />
        </g>

        {/* buffer + brackets */}
        <g opacity={lab2}>
          <g stroke={C.blue} strokeWidth={1.5} fill="none">
            <path d={`M${L1},${BY + BH + 16} v10 h${2 * PX} v-10`} />
            <path d={`M${L2},${BY + BH + 16} v10 h${2 * PX} v-10`} strokeOpacity={0.5} />
            <path d={`M${L3},${BY + BH + 16} v10 h${2 * PX} v-10`} />
          </g>
          <text x={L1 + PX} y={BY + BH + 74} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={56} fill={C.ice}>2</text>
          <text x={L2 + PX} y={BY + BH + 74} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={56} fill={C.dim}>2</text>
          <text x={L3 + PX} y={BY + BH + 74} textAnchor="middle" fontFamily={SERIF} fontWeight={600} fontSize={56} fill={C.ice}>2</text>
          <text x={L2 + PX} y={BY + BH + 112} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} letterSpacing={4} fill={C.dim}>2-MILE BUFFER</text>
        </g>

        {/* summary */}
        <g opacity={sum} transform={`translate(0 ${(1 - sum) * 14})`}>
          <text x={BX} y={BY + BH + 112} fontFamily={SERIF} fontStyle="italic" fontWeight={600} fontSize={64} fill={C.ice} display="none">.</text>
          <text x={cx} y={BY + BH + 180} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight={600} fontSize={60} fill={C.ice}>6 of 21 miles <tspan fill={C.red}>is the shipping corridor</tspan></text>
        </g>
        <text x={BX} y={768} fontFamily={SANS} fontWeight={500} fontSize={26} letterSpacing={2} fill={C.dim} opacity={0.7 * lab}>Schematic, ship enlarged</text>
      </svg>
    </Wrap>
  );
};
export default LaneScale;
