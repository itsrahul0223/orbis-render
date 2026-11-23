import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, OffthreadVideo, Loop, Sequence, Img, staticFile, interpolate, useCurrentFrame, useVideoConfig, delayRender, continueRender, Easing} from 'remotion';
import {animate, stagger} from 'animejs';

// ===== ORBIS REPORT art direction: dark navy, ice-blue, signal red; Cormorant serif display + Inter labels. 1920x1080 @30fps.
export const W = 1920;
export const H = 1080;
export const FPS = 30;
export const C = {ink: '#050b1a', navy: '#0a1630', blue: '#8fbcff', ice: '#eaf2ff', red: '#ff4a3a', amber: '#ffb347', cyan: '#6fe0d8', dim: '#9fb0c9', line: 'rgba(143,188,255,.28)', green: '#7be0a4'};
export const SERIF = "'CG','Georgia',serif";
export const SANS = "'IN','Helvetica',sans-serif";
// graphic panel (right side). Text column lives at x 120..820.
export const PANEL = {x: 880, y: 150, w: 920, h: 780};
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const expo = Easing.out(Easing.exp);

export const ScaleCtx = React.createContext(1);
export const useS = () => (useCurrentFrame() * React.useContext(ScaleCtx)) / FPS; // seconds since scene start (time-scaled to narration)
export const ease = (a: number, b: number, t: number, e: (x: number) => number = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});

export const FontLoader: React.FC = () => {
  const [h] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => {
    const f = (n: string) => staticFile('fonts/' + n);
    const faces = ['500', '600', '700'].flatMap((w) => ['normal', 'italic'].map((s) => `@font-face{font-family:'CG';font-weight:${w};font-style:${s};src:url(${f(`cormorant-garamond-latin-${w}-${s}.woff2`)}) format('woff2');}`)).concat(['500', '600', '700'].map((w) => `@font-face{font-family:'IN';font-weight:${w};src:url(${f(`inter-latin-${w}-normal.woff2`)}) format('woff2');}`));
    const st = document.createElement('style'); st.innerHTML = faces.join('\n'); document.head.appendChild(st);
    Promise.all([...['500', '600', '700'].flatMap((w) => ['normal', 'italic'].map((s) => document.fonts.load(`${s} ${w} 40px 'CG'`))), ...['500', '600', '700'].map((w) => document.fonts.load(`${w} 40px 'IN'`))]).then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
  return null;
};

// ---------- real footage layer: slow push-in, dark gradient for legibility (grade + grain + vignette are applied once in ffmpeg after render)

import clipdur from './clipdur.json';
const CLIPDUR = clipdur as Record<string, number>;
const ClipFill: React.FC<{src: string; start: number; N: number}> = ({src, start, N}) => {
  const dur = CLIPDUR[src] || 10;
  const st = Math.min(start, dur * 0.2);
  const usable = Math.max(1, dur - st - 0.2);
  const sceneSec = N / FPS;
  const rate = 1;
  const segF = Math.max(30, Math.floor((usable / rate) * FPS));
  const fd = 20;
  const f = useCurrentFrame();
  const segs: number[] = [];
  if (segF >= N) segs.push(0); else { const step = segF - fd; for (let k = 0; k * step < N; k++) segs.push(k * step); }
  return (
    <>
      {segs.map((from, k) => {
        if (f < from - 1 || f > from + segF + 1) return null;
        const op = k === 0 ? 1 : Math.min(1, (f - from) / fd);
        return (
          <Sequence key={k} from={from} durationInFrames={segF}>
            <AbsoluteFill style={{opacity: op}}>
              <OffthreadVideo src={staticFile(`clips/${src}.mp4`)} muted playbackRate={rate} startFrom={Math.round(st * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </>
  );
};

export const Footage: React.FC<{src: string; start?: number; push?: [number, number]; panX?: number; dim?: number; o?: number; left?: boolean}> = ({src, start = 0, push = [1.04, 1.14], panX = 0, dim = 0.35, o = 1, left = true}) => {
  const f = useCurrentFrame(); const {durationInFrames} = useVideoConfig();
  const p = f / Math.max(1, durationInFrames); const z = push[0] + (push[1] - push[0]) * p;
  return (
    <AbsoluteFill style={{overflow: 'hidden', opacity: o}}>
      <AbsoluteFill style={{transform: `scale(${z}) translateX(${panX * p}px)`}}>
        <ClipFill src={src} start={start} N={durationInFrames} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(90deg, rgba(5,11,26,${Math.min(0.92, dim + 0.45)}) 0%, rgba(5,11,26,${dim + 0.1}) 45%, rgba(5,11,26,${dim * 0.55}) 100%)`}} />
      <AbsoluteFill style={{background: 'linear-gradient(rgba(5,11,26,.35), transparent 22%, transparent 70%, rgba(5,11,26,.5))'}} />
    </AbsoluteFill>
  );
};

// ---------- typography
type TP = {children: React.ReactNode; y: number; x?: number; w?: number; delay?: number; size?: number; c?: string; italic?: boolean; weight?: number; align?: 'left' | 'center' | 'right'; lh?: number};
export const Rise: React.FC<TP> = ({children, delay = 0, y, size = 96, c = C.ice, italic = true, weight = 600, align = 'left', w = 760, x = 120, lh = 1.05}) => {
  const t = useS(); const p = ease(delay, delay + 0.9, t, expo);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, overflow: 'hidden', paddingBottom: size * 0.2}}>
      <div style={{fontFamily: SERIF, fontStyle: italic ? 'italic' : 'normal', fontWeight: weight, fontSize: size, lineHeight: lh, color: c, transform: `translateY(${(1 - p) * 115}%)`, opacity: Math.min(1, p * 3), textShadow: '0 4px 40px rgba(0,0,0,.6)'}}>{children}</div>
    </div>
  );
};
export const Kicker: React.FC<Omit<TP, 'size'> & {size?: number; ls?: number}> = ({children, y, x = 120, w = 760, delay = 0, c = C.blue, size = 26, ls = 8, align = 'left'}) => {
  const t = useS(); const p = ease(delay, delay + 0.7, t);
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: SANS, fontWeight: 600, fontSize: size, letterSpacing: ls, color: c, opacity: p, textTransform: 'uppercase', transform: `translateY(${(1 - p) * 14}px)`, textShadow: '0 2px 20px rgba(0,0,0,.8)'}}>{children}</div>;
};
export const Body: React.FC<Omit<TP, 'size'> & {size?: number}> = ({children, y, x = 120, w = 700, delay = 0, c = C.ice, size = 36, align = 'left'}) => {
  const t = useS(); const p = ease(delay, delay + 0.8, t);
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: SANS, fontWeight: 500, fontSize: size, lineHeight: 1.38, color: c, opacity: p, transform: `translateY(${(1 - p) * 18}px)`, textShadow: '0 2px 24px rgba(0,0,0,.85)'}}>{children}</div>;
};
// big counting number: pass value, optional prefix/suffix/decimals
export const Count: React.FC<{value: number; y: number; x?: number; w?: number; size?: number; c?: string; delay?: number; dur?: number; prefix?: string; suffix?: string; dec?: number; align?: 'left' | 'center'; commas?: boolean}> = ({value, y, x = 120, w = 760, size = 240, c = C.ice, delay = 0.2, dur = 1.8, prefix = '', suffix = '', dec = 0, align = 'left', commas = true}) => {
  const t = useS(); const p = ease(delay, delay + dur, t, Easing.out(Easing.quad)); const v = value * p;
  const s = commas ? v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec}) : v.toFixed(dec);
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: SERIF, fontWeight: 600, fontSize: size, lineHeight: 1, color: c, opacity: Math.min(1, p * 4), textShadow: '0 6px 60px rgba(0,0,0,.6)', whiteSpace: 'nowrap', fontVariantNumeric: 'lining-nums'}}>{prefix}{s}{suffix}</div>;
};

// ---------- scene transition: push + blur settle + cool light flash
export const SceneWrap: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 8], [0, 1], clamp);
  const s = interpolate(f, [0, 14], [1.05, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const flash = interpolate(f, [0, 3, 14], [0, 0.4, 0], clamp);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <AbsoluteFill style={{transform: `scale(${s})`}}>{children}</AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at ${25 + f * 2.5}% 30%, rgba(143,188,255,${flash}), rgba(255,74,58,${flash * 0.25}) 40%, transparent 70%)`, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

// ---------- anime.js dot field (seeked per frame; deterministic). Dots absolutely positioned on the full canvas.
export const DotField: React.FC<{n: number; cols: number; gap: number; r: number; x0: number; y0: number; filled: number; on: string; off?: string; start?: number; from?: any; glow?: boolean; stag?: number}> = ({n, cols, gap, r, x0, y0, filled, on, off = 'rgba(255,255,255,.2)', start = 0, from = 'first', glow = true, stag = 14}) => {
  const f = useCurrentFrame(); const ref = useRef<HTMLDivElement>(null); const anim = useRef<any>(null);
  const rows = Math.ceil(n / cols);
  useLayoutEffect(() => {
    if (!ref.current) return;
    if (!anim.current) anim.current = animate(ref.current.querySelectorAll('.dot'), {opacity: [0, 1], scale: [0.2, 1], duration: 600, delay: stagger(stag, {grid: [cols, rows], from}), ease: 'outBack', autoplay: false});
    anim.current.seek(Math.max(0, f / FPS - start) * 1000);
  });
  return (
    <div ref={ref} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}}>
      {new Array(n).fill(0).map((_, i) => <div key={i} className="dot" style={{position: 'absolute', left: x0 + (i % cols) * gap - r, top: y0 + Math.floor(i / cols) * gap - r, width: r * 2, height: r * 2, borderRadius: '50%', background: i < filled ? on : off, boxShadow: glow && i < filled ? `0 0 ${r * 1.5}px ${on}` : 'none', opacity: 0}} />)}
    </div>
  );
};

// ---------- logo icon (real Orbis globe mark, cropped from the approved profile artwork)
export const LogoIcon: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [4, 24], [0, 0.95], clamp);
  return <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', left: 64, top: 48, width: 84, height: 84, borderRadius: 18, opacity: o, boxShadow: '0 4px 24px rgba(0,0,0,.5)'}} />;
};

// ---------- panel backdrop for graphics (subtle glass behind charts so they stay readable on footage)
export const Panel: React.FC<{children: React.ReactNode; x?: number; y?: number; w?: number; h?: number; o?: number}> = ({children, x = PANEL.x, y = PANEL.y, w = PANEL.w, h = PANEL.h, o = 1}) => {
  const t = useS(); const p = ease(0.1, 0.8, t);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: p * o, borderRadius: 28, background: 'linear-gradient(160deg, rgba(10,22,48,.78), rgba(5,11,26,.66))', border: `1px solid ${C.line}`, boxShadow: '0 30px 90px rgba(0,0,0,.45)', overflow: 'hidden'}}>{children}</div>;
};

// props every graphic component receives: {} (all timing relative to scene start via useS()); scenes pass `p` = free-form params object.
export type GProps = {p?: any};
