// Orbis Report kit — all visual values come from src/brand/orbis.ts
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Loop, interpolate, staticFile, useCurrentFrame, delayRender, continueRender} from 'remotion';
import {color as C, font, motion as M, logo, finish, shadow} from '../brand/orbis';

export const W = 1920, H = 1080;
const CL = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
export const ein = (a: number, d: number, f: number) => interpolate(f, [a, a + d], [0, 1], {...CL, easing: M.enter});
export const emove = (a: number, b: number, f: number) => interpolate(f, [a, Math.max(b, a + 1)], [0, 1], {...CL, easing: M.move});
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const HEAD = `'${font.head}', sans-serif`, BODY = `'${font.body}', sans-serif`, MONO = `'${font.mono}', monospace`;
export const TNUM: React.CSSProperties = {fontVariantNumeric: 'tabular-nums'};

export const Fonts: React.FC = () => {
  const [h] = useState(() => delayRender('or-fonts'));
  useEffect(() => {
    const face = (fam: string, w: string, file: string) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(${staticFile('fonts/' + file)}) format('woff2');}`;
    const st = document.createElement('style');
    st.innerHTML = [face(font.head, '700', 'or-head-700.woff2'), ...['400', '500', '600'].map((w) => face(font.body, w, `or-body-${w}.woff2`)), ...['500', '600'].map((w) => face(font.mono, w, `or-mono-${w}.woff2`))].join('');
    document.head.appendChild(st);
    Promise.all([`700 40px '${font.head}'`, `400 40px '${font.body}'`, `500 40px '${font.body}'`, `600 40px '${font.body}'`, `500 40px '${font.mono}'`, `600 40px '${font.mono}'`].map((x) => document.fonts.load(x))).then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
  return null;
};

const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const Room: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at ${42 + 8 * Math.sin(f / 140)}% ${40 + 6 * Math.cos(f / 170)}%, ${C.bg.overlay} 0%, ${C.bg.base} 62%)`}}>
      <svg width={W} height={H}>
        {Array.from({length: 150}).map((_, i) => <circle key={i} cx={(rnd(i) * W + f * (0.05 + rnd(i + 9) * 0.12)) % W} cy={rnd(i + 3) * H} r={0.6 + rnd(i + 5) * 1.3} fill={C.ink.primary} opacity={0.12 + rnd(i + 7) * 0.35} />)}
        <ellipse cx={W * 0.72} cy={H * 0.5} rx={900} ry={330} fill="none" stroke={C.stroke} strokeWidth={1.5} transform={`rotate(${-14 + f * 0.008} ${W * 0.72} ${H * 0.5})`} />
        <ellipse cx={W * 0.72} cy={H * 0.5} rx={620} ry={228} fill="none" stroke={C.stroke} strokeWidth={1} strokeDasharray="4 12" transform={`rotate(${-14 + f * 0.008} ${W * 0.72} ${H * 0.5})`} />
      </svg>
    </AbsoluteFill>
  );
};
export const Camera: React.FC<{len: number; children: React.ReactNode; from?: number; to?: number}> = ({len, children, from = 1, to = 1.05}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{transform: `translate(${4 * Math.sin(f / 47)}px, ${3 * Math.cos(f / 61)}px) scale(${lerp(from, to, Math.min(1, f / Math.max(1, len)))})`}}>{children}</AbsoluteFill>;
};
export const Finish: React.FC = () => {
  const f = useCurrentFrame(); const s = f % 6;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width="100%" height="100%" style={{position: 'absolute', opacity: finish.grain * 2, mixBlendMode: 'overlay'}}>
        <filter id={`g${s}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={s} /></filter>
        <rect width="100%" height="100%" filter={`url(#g${s})`} />
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at center, transparent 56%, rgba(0,0,0,${finish.vignette * 1.8}) 100%)`}} />
    </AbsoluteFill>
  );
};
export const LogoBug: React.FC = () => <Img src={staticFile(logo.src)} style={{position: 'absolute', right: logo.bug.right, top: logo.bug.top, width: logo.bug.size, height: logo.bug.size, borderRadius: '50%', opacity: 0.95, boxShadow: `0 0 0 2px ${C.accent}, 0 0 18px ${C.accentDim}`}} />;

export const Kicker: React.FC<{t: string; x?: number; y?: number; d?: number; c?: string}> = ({t, x = 120, y = 110, d = 0, c = C.accent}) => {
  const f = useCurrentFrame(); const p = ein(d, M.s, f);
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 16, alignItems: 'center', opacity: p, transform: `translateY(${(1 - p) * 14}px)`}}>
      <div style={{width: 14 + 26 * p, height: 3, background: c}} />
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, letterSpacing: '0.14em', textTransform: 'uppercase', color: c, whiteSpace: 'nowrap'}}>{t}</div>
    </div>
  );
};
// words rise through a mask; words wrapped in *stars* take the accent
export const Headline: React.FC<{t: string; x?: number; y?: number; w?: number; size?: number; d?: number; align?: 'left' | 'center'; c?: string; accent?: string}> = ({t, x = 120, y = 180, w = 1200, size = 104, d = 0, align = 'left', c = C.ink.primary, accent = C.accent}) => {
  const f = useCurrentFrame(); let on = false;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: HEAD, fontWeight: 700, fontSize: size, lineHeight: 1.04, letterSpacing: '-0.025em', color: c, textWrap: 'balance' as any}}>
      {t.split(' ').map((raw, i) => {
        const open = raw.startsWith('*'), close = /\*[.,?!:]?$/.test(raw); const hi = on || open; if (open) on = true; if (close) on = false;
        const p = ein(d + i * M.stagger, M.m, f);
        return (
          <React.Fragment key={i}><span style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.12em', marginBottom: '-0.04em'}}>
            <span style={{display: 'inline-block', transform: `translateY(${(1 - p) * 105}%)`, filter: `blur(${(1 - p) * 6}px)`, color: hi ? accent : undefined}}>{raw.replace(/\*/g, '')}</span>
          </span>{' '}</React.Fragment>
        );
      })}
    </div>
  );
};
export const Text: React.FC<{t: React.ReactNode; x: number; y: number; w?: number; d?: number; size?: number; c?: string; fam?: string; weight?: number; align?: 'left' | 'center' | 'right'}> = ({t, x, y, w = 900, d = 0, size = 44, c = C.ink.secondary, fam = BODY, weight = 500, align = 'left'}) => {
  const f = useCurrentFrame(); const p = ein(d, M.m, f);
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: fam, fontWeight: weight, fontSize: size, lineHeight: 1.35, color: c, opacity: p, transform: `translateY(${(1 - p) * 18}px)`, textWrap: 'balance' as any, ...TNUM}}>{t}</div>;
};
export const Source: React.FC<{t?: string; d?: number}> = ({t, d = 8}) => {
  const f = useCurrentFrame(); if (!t) return null;
  return <div style={{position: 'absolute', left: 120, top: H - 78, fontFamily: MONO, fontWeight: 500, fontSize: 24, color: C.ink.secondary, opacity: ein(d, M.s, f), textShadow: '0 2px 10px rgba(0,0,0,0.8)'}}>SOURCE: {t}</div>;
};
export const Panel: React.FC<{x: number; y: number; w: number; h: number; d?: number; hot?: boolean; children?: React.ReactNode; c?: string}> = ({x, y, w, h, d = 0, hot, children, c = C.accent}) => {
  const f = useCurrentFrame(); const p = ein(d, M.m, f);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', background: hot ? C.bg.overlay : C.bg.raised, border: `1.5px solid ${hot ? c : C.stroke}`, borderRadius: 12, boxShadow: shadow, opacity: p, transform: `translateY(${(1 - p) * 34}px) scale(${0.96 + 0.04 * p})`}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 4, width: `${ein(d + 4, M.l, f) * 100}%`, background: c, opacity: hot ? 1 : 0.4, borderRadius: 2}} />
      {children}
    </div>
  );
};
export const Count: React.FC<{v: number; d?: number; dec?: number; size?: number; c?: string; comma?: boolean}> = ({v, d = 0, dec = 0, size = 270, c = C.ink.primary, comma = true}) => {
  const f = useCurrentFrame(); const p = ein(d, M.l, f);
  const s = (v * p).toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: comma});
  return <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, letterSpacing: '-0.04em', color: c, lineHeight: 1, ...TNUM, display: 'inline-block', transform: `scale(${1 + 0.02 * Math.max(0, 1 - Math.abs(f - d - M.l) / 3)})`, transformOrigin: 'left bottom'}}>{s}</span>;
};
// graded stock footage with slow push and scrim
export const Footage: React.FC<{src: string; dur: number; start?: number; scrim?: boolean}> = ({src, dur, start = 0, scrim = true}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${lerp(1.02, 1.1, f / Math.max(1, dur))})`}}>
        <Loop durationInFrames={src === 'sun' || src === 'launch_night' ? 290 - start : 260 - start}><OffthreadVideo muted src={staticFile(`clips/orbis04/${src}.mp4`)} startFrom={start} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Loop>
      </AbsoluteFill>
      <AbsoluteFill style={{background: C.accent, mixBlendMode: 'soft-light', opacity: 0.18}} />
      {scrim ? <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(7,7,15,0.9) 0%, rgba(7,7,15,0.55) 45%, rgba(7,7,15,0.15) 100%), linear-gradient(0deg, rgba(7,7,15,0.75), transparent 38%)'}} /> : null}
    </AbsoluteFill>
  );
};
export const Wipe: React.FC = () => {
  const f = useCurrentFrame(); if (f >= 14) return null; const p = emove(0, 14, f);
  return <AbsoluteFill style={{pointerEvents: 'none'}}><div style={{position: 'absolute', top: 0, bottom: 0, width: 340, left: lerp(-420, W + 80, p), background: `linear-gradient(90deg, transparent, ${C.accent}, transparent)`, opacity: 0.75, filter: 'blur(18px)'}} /></AbsoluteFill>;
};
export const Settle: React.FC<{tr?: string; children: React.ReactNode}> = ({tr, children}) => {
  const f = useCurrentFrame(); if (tr !== 'zoom') return <AbsoluteFill>{children}</AbsoluteFill>; const p = ein(0, 12, f);
  return <AbsoluteFill style={{transform: `scale(${1.08 - 0.08 * p})`, filter: p < 1 ? `blur(${(1 - p) * 7}px)` : undefined}}>{children}</AbsoluteFill>;
};
