import React from 'react';
import {Panel, PANEL, C, SANS, SERIF, useS, ease, expo} from '../lib';

const Wrap: React.FC<{bare?: boolean; children: React.ReactNode}> = ({bare, children}) =>
  bare ? <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, width: PANEL.w, height: PANEL.h}}>{children}</div> : <Panel>{children}</Panel>;

const EV: [string, string[]][] = [
  ['28 Feb', ['US and Israel', 'strike Iran']],
  ['Early Mar', ['Iran declares', 'Hormuz closed']],
  ['2 Mar', ['Ras Laffan', 'LNG halted']],
  ['8 Apr', ['Two-week ceasefire;', 'strait closed again']],
  ['13 Apr', ['US blockade of', 'Iranian ports']],
  ['17 Jun', ['US-Iran', 'memorandum signed']],
  ['27 Jun', ['Fighting resumes']],
  ['8 Jul', ['Trump: deal', 'is over']],
  ['25 Sep', ['Iran seven-day reopening', 'plan; rejected 26 Sep']],
  ['Nov', ['Talks continue', '(19 Nov)']],
];
const AX = [265, 585], X0 = 80, DX = 190, STEP = 0.62;

const Timeline: React.FC<{p?: any}> = ({p = {}}) => {
  const t = useS();
  const upto = Math.max(0, Math.min(EV.length - 1, p.upto ?? EV.length - 1));
  const shown = EV.map((_, i) => (i <= upto ? ease(0.4 + i * STEP, 0.4 + i * STEP + 0.7, t, expo) : 0));
  const lineEnd = (row: number) => {
    const fp = shown.slice(row * 5, row * 5 + 5).reduce((a, b) => a + Math.min(1, b * 1.4), 0);
    return fp <= 0 ? 60 : fp < 1 ? 60 + 30 * fp : X0 + (fp - 1) * DX;
  };
  const pulse = (t * 0.8) % 1;

  return (
    <Wrap bare={p.bare}>
      <svg width={PANEL.w} height={PANEL.h} viewBox="0 0 920 780" style={{position: 'absolute', left: 0, top: 0}}>
        <text x={60} y={78} fontFamily={SANS} fontWeight={600} fontSize={28} letterSpacing={8} fill={C.blue} opacity={ease(0.1, 0.8, t)}>2026</text>
        {[0, 1].map((r) => (
          <g key={r}>
            <line x1={60} x2={870} y1={AX[r]} y2={AX[r]} stroke={C.blue} strokeOpacity={0.12} strokeWidth={1.5} />
            <line x1={60} x2={lineEnd(r)} y1={AX[r]} y2={AX[r]} stroke={C.blue} strokeOpacity={0.85} strokeWidth={2} />
          </g>
        ))}
        {EV.map(([d, lines], i) => {
          const a = shown[i];
          if (a <= 0) return null;
          const row = Math.floor(i / 5), k = i % 5;
          const x = X0 + k * DX, y = AX[row];
          const up = k % 2 === 0;
          const newest = i === upto;
          const col = newest ? C.red : C.ice;
          const anchor = k === 0 ? 'start' : k === 4 ? 'end' : 'middle';
          const tx = k === 0 ? x - 20 : k === 4 ? x + 20 : x;
          const h = 56 + lines.length * 34;
          const top = up ? y - 30 - h : y + 30;
          const dy = (1 - a) * (up ? 14 : -14);
          return (
            <g key={i} opacity={Math.min(1, a * 1.6)}>
              <line x1={x} x2={x} y1={y} y2={up ? y - 28 * a : y + 28 * a} stroke={col} strokeOpacity={0.7} strokeWidth={1.5} />
              {newest && <circle cx={x} cy={y} r={11 + pulse * 26} fill="none" stroke={C.red} strokeWidth={2} opacity={(1 - pulse) * 0.8 * a} />}
              <circle cx={x} cy={y} r={9 * a} fill={newest ? C.red : C.navy} stroke={col} strokeWidth={2.5} />
              <g transform={`translate(0 ${dy})`}>
                <text x={tx} y={top + 38} textAnchor={anchor} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={46} fill={col}>{d}</text>
                {lines.map((l, j) => <text key={j} x={tx} y={top + 84 + j * 34} textAnchor={anchor} fontFamily={SANS} fontWeight={500} fontSize={28} fill={C.ice} opacity={0.92}>{l}</text>)}
              </g>
            </g>
          );
        })}
      </svg>
    </Wrap>
  );
};
export default Timeline;
