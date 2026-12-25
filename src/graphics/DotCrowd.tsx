import React from 'react';
import {Panel, PANEL, C, SANS, useS, ease, Count, DotField} from '../lib';

const Wrap: React.FC<{bare?: boolean; children: React.ReactNode}> = ({bare, children}) =>
  bare ? <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, width: PANEL.w, height: PANEL.h}}>{children}</div> : <Panel>{children}</Panel>;

const DotCrowd: React.FC<{p?: any}> = ({p = {}}) => {
  const n: number = p.n ?? 1109;
  const label: string = p.label ?? 'Indian seafarers stuck on 37 Indian-flagged ships (early March)';
  const color: string = p.color ?? C.amber;
  const countTo: number = p.countTo ?? n;
  const dpu: number = p.dotsPerUnit ?? (n > 360 ? Math.ceil(n / 300) : 1);
  const nd = Math.max(1, Math.ceil(n / dpu));
  const t = useS();

  const AW = 820, AH = 370, GY = 345;
  const base = Math.max(4, Math.ceil(Math.sqrt(nd * (AW / AH))));
  let cols: number = base;
  if (p.cols) cols = p.cols; else { let best = 1e9; for (let c = Math.max(4, base - 4); c <= base + 4; c++) { const w = ((c - (nd % c)) % c) * 3 + Math.abs(c - base); if (w < best) { best = w; cols = c; } } }
  const rows = Math.ceil(nd / cols);
  const gap = Math.floor(Math.min(AW / cols, AH / rows));
  const r = Math.max(3, Math.round(gap * 0.36));
  const gx = (PANEL.w - (cols - 1) * gap) / 2;
  const gy = GY + (AH - (rows - 1) * gap) / 2 - 10;
  const stag = 2000 / Math.hypot(cols, rows);
  const lab = ease(0.8, 1.6, t);
  const pulse = 0.5 + 0.5 * Math.sin(t * 1.8);
  const words = label.split(' ');
  const lines: string[] = []; let cur = '';
  words.forEach((w) => { if ((cur + ' ' + w).trim().length > 44 && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); });
  if (cur) lines.push(cur);

  return (
    <Wrap bare={p.bare}>
      <Count value={countTo} x={0} w={PANEL.w} y={34} size={156} c={color} align="center" delay={0.4} dur={2.6} />
      <div style={{position: 'absolute', left: 60, top: 212, width: PANEL.w - 120, textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 30, lineHeight: 1.35, color: C.ice, opacity: lab, transform: `translateY(${(1 - lab) * 10}px)`}}>
        {lines.map((l, i) => <div key={i}>{l}</div>)}
      </div>
      <DotField n={nd} cols={cols} gap={gap} r={r} x0={gx} y0={gy} filled={nd} on={color} start={0.5} from="first" glow={false} stag={stag} />
      <div style={{position: 'absolute', left: 0, top: 724, width: PANEL.w, textAlign: 'center', fontFamily: SANS, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.dim, opacity: ease(2.0, 3.0, t) * (0.8 + pulse * 0.2)}}>
        {dpu > 1 ? `Each dot = ${dpu.toLocaleString('en-US')} ${p.unit ?? 'people'}` : `Each dot = 1 ${(p.unit ?? 'person').replace(/s$/, '')}`}
      </div>
      {p.sub && <div style={{position: 'absolute', left: 60, top: 760, width: PANEL.w - 120, textAlign: 'center', fontFamily: SANS, fontSize: 26, color: C.dim, opacity: ease(2.5, 3.5, t)}}>{p.sub}</div>}
    </Wrap>
  );
};
export default DotCrowd;
