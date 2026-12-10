// Orbis Report ep05: shared scene parts. Tokens only (src/brand/orbis-report.ts).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {color as C, motion as M, space, radius} from '../brand/orbis-report';
import {ein, eout, lerp, HEAD, BODY, TNUM, W, H} from './kit';

export type Cues = Record<string, number>;
export type SceneProps = {cues: Cues; dur: number; clip?: string | null};
export const cue = (c: Cues, k: string, f: number, len: number = M.m, off = 0) => (c[k] === undefined ? 0 : ein(c[k] + off, c[k] + off + len, f));
export const at = (c: Cues, k: string, fallback = 0) => (c[k] === undefined ? fallback : c[k]);
export const rnd = (s: number) => { const x = Math.sin(s * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };

export const Tag: React.FC<{t: string; x: number; y: number; p: number; c?: string; anchor?: 'left' | 'right' | 'center'; size?: number}> = ({t, x, y, p, c = C.ink.primary, anchor = 'left', size = 34}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(${anchor === 'right' ? '-100%' : anchor === 'center' ? '-50%' : '0'}, ${(1 - p) * 12}px)`, opacity: p,
    padding: '10px 18px', borderRadius: radius.pill, background: 'rgba(5,11,26,0.78)', border: `1.5px solid ${C.stroke}`, fontFamily: BODY, fontWeight: 600, fontSize: size, color: c, whiteSpace: 'nowrap', ...TNUM}}>{t}</div>
);

export const Words: React.FC<{t: string; x?: number; y?: number; w?: number; size?: number; d?: number; hi?: number[]; align?: 'left' | 'center'; c?: string; italic?: boolean}> = ({t, x = space.margin, y = 380, w = 1500, size = 104, d = 0, hi = [], align = 'left', c = C.ink.primary, italic = false}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: align === 'center' ? (W - w) / 2 : x, top: y, width: w, textAlign: align, fontFamily: HEAD, fontStyle: italic ? 'italic' : 'normal', fontWeight: 700, fontSize: size, lineHeight: 1.04, letterSpacing: '-0.015em', color: c, textWrap: 'balance' as any}}>
      {t.split(' ').map((wd, i) => { const p = ein(d + i * 2, d + i * 2 + M.m, f); return (
        <span key={i} style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', marginRight: '0.26em', paddingBottom: '0.1em'}}>
          <span style={{display: 'inline-block', transform: `translateY(${(1 - p) * 44}px)`, opacity: p, filter: `blur(${(1 - p) * 6}px)`, color: hi.includes(i) ? C.accent : undefined}}>{wd}</span>
        </span>); })}
    </div>
  );
};

export const Backdrop: React.FC<{x?: number; y?: number; c?: string}> = ({x = 70, y = 40, c = 'rgba(143,188,255,0.10)'}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, background: `radial-gradient(ellipse at ${x}% ${y}%, ${c}, transparent 60%)`}} />
);

export const Panel: React.FC<{x: number; y: number; w: number; h: number; p?: number; children?: React.ReactNode}> = ({x, y, w, h, p = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: p, transform: `translateY(${(1 - p) * 24}px)`, borderRadius: radius.lg, background: 'linear-gradient(160deg, rgba(16,34,74,0.82), rgba(10,22,48,0.82))', border: `1.5px solid ${C.stroke}`, boxShadow: '0 30px 80px rgba(0,0,0,0.4)', overflow: 'hidden'}}>{children}</div>
);

// key-term chip layer: each chip is a real on-screen beat
export const ChipLayer: React.FC<{chips: [number, string][]}> = ({chips}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {chips.map(([f0, txt], i) => { const p = ein(f0, f0 + 14, f) * (1 - ein(f0 + 78, f0 + 92, f)); if (p <= 0.01) return null; return (
        <div key={i} style={{position: 'absolute', left: space.margin, bottom: 92, opacity: p, transform: `translateY(${(1 - p) * 14}px)`, display: 'flex', alignItems: 'center', gap: 14, padding: '12px 28px', borderRadius: radius.pill, background: 'rgba(5,11,26,0.82)', border: `1.5px solid ${C.stroke}`, fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.ink.primary}}>
          <span style={{width: 12, height: 12, borderRadius: 6, background: C.accent}} />{txt}
        </div>); })}
    </AbsoluteFill>
  );
};
