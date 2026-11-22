import React from 'react';
import {Panel, C, SERIF, SANS, useS, ease, expo} from '../lib';

type Row = {main: string; detail?: string; v: number; dec: number; col: string; kind?: 'over' | 'sliver' | 'range' | 'about'};
const ROWS: Row[] = [
  {main: 'Japan and South Korea', detail: 'strategic stocks', v: 200, dec: 0, col: C.blue, kind: 'over'},
  {main: 'India, all crude', detail: 'reserve + company tanks', v: 74, dec: 0, col: '#bcd6ff'},
  {main: 'India, national LPG stock', detail: 'all tanks', v: 22, dec: 0, col: C.cyan, kind: 'about'},
  {main: 'India, LPG at a bottling plant', detail: '4 to 7 days', v: 6, dec: 0, col: C.amber, kind: 'range'},
  {main: 'India, strategic LPG caverns', detail: 'two caverns, 140,000 t', v: 1.75, dec: 1, col: C.red, kind: 'sliver'},
];
const X0 = 48, SC = 3.2, Y0 = 104, PITCH = 124, BH = 30, PW = 920;

const CoverLadder: React.FC<{p?: any}> = ({p = {}}) => {
  const t = useS();
  const upto = Math.max(1, Math.min(5, p.upto ?? 5));
  const hi: number | undefined = p.hi;
  const rows = ROWS.slice(0, upto);
  const idle = 0.5 + 0.5 * Math.sin(t * 1.6);
  const fmt = (r: Row, v: number) => v.toLocaleString('en-US', {minimumFractionDigits: r.dec, maximumFractionDigits: r.dec});
  const body = (
    <>
      <svg width={PW} height={780} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="clJp" x1="0" x2="1"><stop offset="0" stopColor={C.blue} stopOpacity="0.95" /><stop offset="0.7" stopColor={C.blue} stopOpacity="0.85" /><stop offset="1" stopColor={C.blue} stopOpacity="0.15" /></linearGradient>
          <linearGradient id="clSweep" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.7" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <clipPath id="clJpClip"><rect x={X0} y={Y0 + 54} width={PW - X0 - 28} height={BH} /></clipPath>
        </defs>
        {/* axis grid */}
        {[0, 50, 100, 150, 200].map((d, i) => {
          const x = X0 + d * SC; const o = ease(0.2 + i * 0.08, 0.9 + i * 0.08, t);
          return (
            <g key={d} opacity={o}>
              <line x1={x} x2={x} y1={Y0 + 30} y2={Y0 + 4 * PITCH + 92} stroke={C.line} strokeWidth={1.5} strokeDasharray={d === 0 ? undefined : '3 9'} />
              <text x={x} y={Y0 + 4 * PITCH + 130} textAnchor="middle" fill={C.dim} fontFamily={SANS} fontWeight={600} fontSize={26} letterSpacing={2}>{d}</text>
            </g>
          );
        })}
        {rows.map((r, i) => {
          const y = Y0 + i * PITCH; const st = 0.5 + i * 0.85; const k = ease(st, st + 1.7, t, expo);
          const o = ease(st - 0.1, st + 0.5, t);
          const by = y + 54; const bw = r.v * SC * k; const v = r.v * ease(st, st + 1.7, t, (x) => 1 - Math.pow(1 - x, 2.2));
          const isHi = hi === i; const glow = isHi ? 0.12 + 0.1 * idle : 0;
          const label = (
            <text x={X0} y={y + 30} fontFamily={SANS} fontSize={32} fontWeight={600} fill={r.kind === 'sliver' ? C.red : C.ice} letterSpacing={0.5} opacity={o}>
              {r.main}<tspan fill={C.dim} fontSize={27} fontWeight={500} dx={12}>{r.detail ?? ''}</tspan>
            </text>
          );
          let bar: React.ReactNode; let num: React.ReactNode;
          if (r.kind === 'over') {
            const full = (PW - X0 - 28 - 0) * k;
            bar = (
              <g>
                <rect x={X0} y={by} width={full} height={BH} rx={4} fill="url(#clJp)" clipPath="url(#clJpClip)" />
                <g clipPath="url(#clJpClip)"><rect x={X0 - 160 + ((t * 260) % 1200)} y={by} width={160} height={BH} fill="url(#clSweep)" opacity={0.25 * ease(st + 1.5, st + 2.2, t)} /></g>
                {/* run-off chevrons */}
                {[0, 1, 2].map((c) => <path key={c} d={`M${PW - 112 + c * 26} ${by + 3} l14 ${BH / 2 - 3} l-14 ${BH / 2 - 3}`} fill="none" stroke={C.ice} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" opacity={ease(st + 1.2, st + 1.6, t) * (0.35 + 0.65 * Math.max(0, Math.sin(t * 3.2 - c * 0.9)))} />)}
              </g>
            );
            num = <text x={PW - 28} y={y + 36} textAnchor="end" fontFamily={SERIF} fontWeight={600} fontSize={64} fill={C.ice} opacity={ease(st + 0.5, st + 1.1, t)} style={{fontVariantNumeric: 'lining-nums'}}>{Math.round(v)}+</text>;
          } else if (r.kind === 'sliver') {
            const w0 = 1.75 * SC * k;
            bar = (
              <g>
                <rect x={X0} y={by - 10} width={Math.max(0, w0)} height={BH + 20} rx={2} fill={C.red} />
                <rect x={X0} y={by - 10} width={Math.max(0, w0)} height={BH + 20} rx={2} fill={C.amber} opacity={0.5 * idle} />
              </g>
            );
            num = <text x={X0 + 30} y={by + BH / 2 + 22} fontFamily={SERIF} fontWeight={700} fontSize={64} fill={C.red} opacity={ease(st + 0.4, st + 1.0, t)} style={{fontVariantNumeric: 'lining-nums'}}>1.5 to 2<tspan fontFamily={SANS} fontSize={26} fontWeight={600} letterSpacing={5} dx={16} fill={C.red}>DAYS</tspan></text>;
          } else {
            const e = X0 + bw;
            bar = (
              <g>
                <rect x={X0} y={by} width={Math.max(0, bw)} height={BH} rx={3} fill={r.col} opacity={0.92} />
                {r.kind === 'range' && <rect x={X0 + 4 * SC} y={by - 8} width={3 * SC} height={BH + 16} fill="none" stroke={C.amber} strokeWidth={1.5} opacity={ease(st + 1.5, st + 2.1, t)} />}
                <circle cx={e} cy={by + BH / 2} r={5 + 3 * idle * k} fill={r.col} opacity={0.35 * k} />
              </g>
            );
            num = (
              <text x={e + 26} y={by + BH / 2 + 22} fontFamily={SERIF} fontWeight={600} fontSize={64} fill={r.col === C.amber ? C.amber : C.ice} opacity={ease(st, st + 0.5, t)} style={{fontVariantNumeric: 'lining-nums'}}>
                {(r.kind === 'range' || r.kind === 'about') && <tspan fontFamily={SANS} fontSize={26} fontWeight={600} letterSpacing={4} dx={0} fill={C.dim}>ABOUT </tspan>}{fmt(r, v)}
              </text>
            );
          }
          return (
            <g key={i}>
              {isHi && <rect x={X0 - 24} y={y - 8} width={PW - 2 * X0 + 48} height={PITCH - 8} rx={14} fill={r.col} opacity={glow} />}
              {isHi && <rect x={X0 - 24} y={y - 8} width={PW - 2 * X0 + 48} height={PITCH - 8} rx={14} fill="none" stroke={r.col} strokeWidth={1.5} opacity={0.4 + 0.3 * idle} />}
              {label}{bar}{num}
            </g>
          );
        })}
        <text x={X0} y={y0txt()} fontFamily={SANS} fontSize={26} fontWeight={600} letterSpacing={6} fill={C.dim} opacity={ease(0.2, 0.9, t)}>DAYS OF COVER</text>
      </svg>
    </>
  );
  return p.bare ? <div style={{position: 'absolute', left: 880, top: 150, width: PW, height: 780}}>{body}</div> : <Panel>{body}</Panel>;
};
const y0txt = () => 62;
export default CoverLadder;
