import React from 'react';
import {AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, delayRender, continueRender, Easing, random} from 'remotion';
import caps from './captions.json';
import sentRaw from './sent.json';

export const W = 1920, H = 1080, FPS = 30;
export const C = {bg: '#050A18', bg2: '#0A1630', teal: '#2DD4BF', amber: '#FFB020', ice: '#E8F1FF', dim: '#8FA3C4', red: '#FF5C6A', green: '#4ADE80', blue: '#5AA9FF', glass: 'rgba(255,255,255,0.07)', line: 'rgba(160,190,235,0.28)'};
export const HEAD = "'CD','Helvetica',sans-serif";
export const BODY = "'IN','Helvetica',sans-serif";
export const clampO = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export type Word = {w: string; s: number; e: number};
export const WORDS = caps as Word[];
export const SENT = sentRaw as [number, number, number, string][];
export const sS = (i: number) => SENT[i][1];
export const sE = (i: number) => SENT[i][2];
/** time (s) when word matching regex is first spoken at/after minimum time */
export const tw = (re: RegExp | string, after = 0, nth = 0): number => {
  const r = typeof re === 'string' ? new RegExp(re, 'i') : re;
  let k = 0;
  for (const x of WORDS) if (x.s >= after - 0.01 && r.test(x.w)) { if (k === nth) return x.s; k++; }
  return after;
};

export const Fonts: React.FC = () => {
  const [h] = React.useState(() => delayRender('st03fonts'));
  React.useEffect(() => {
    const f = (n: string) => staticFile('st03/fonts/' + n);
    const css = ['500', '600', '700'].map((w) => `@font-face{font-family:'CD';font-weight:${w};src:url(${f(`clash-display-${w}.woff2`)}) format('woff2');}@font-face{font-family:'IN';font-weight:${w};src:url(${f(`inter-${w}.woff2`)}) format('woff2');}`).join('');
    const st = document.createElement('style'); st.innerHTML = css; document.head.appendChild(st);
    Promise.all(['500', '600', '700'].flatMap((w) => [document.fonts.load(`${w} 40px 'CD'`), document.fonts.load(`${w} 40px 'IN'`)])).then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
  return null;
};

/** seconds since the start of the enclosing Sequence */
export const useLocal = () => useCurrentFrame() / FPS;
export const ez = (a: number, b: number, t: number, e: (x: number) => number = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {...clampO, easing: e});
export const pop = (t: number, at: number, cfg = {damping: 11, stiffness: 140, mass: 0.7}) => spring({frame: Math.max(0, (t - at) * FPS), fps: FPS, config: cfg});

/** layered animated background: gradient + drifting stars + light sweep */
export const Bg: React.FC<{hue?: number; t: number}> = ({hue = 0, t}) => {
  const stars = React.useMemo(() => Array.from({length: 90}, (_, i) => ({x: random('x' + i) * W, y: random('y' + i) * H, r: 0.6 + random('r' + i) * 1.8, d: 0.3 + random('d' + i) * 1.2, ph: random('p' + i) * 6})), []);
  return (
    <AbsoluteFill style={{background: `radial-gradient(1200px 800px at ${30 + Math.sin(t * 0.2) * 6}% ${35 + Math.cos(t * 0.17) * 5}%, hsl(${222 + hue},62%,17%) 0%, ${C.bg} 62%)`}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {stars.map((s, i) => <circle key={i} cx={(s.x + t * 6 * s.d) % W} cy={s.y} r={s.r} fill="#cfe2ff" opacity={0.25 + 0.35 * Math.abs(Math.sin(t * s.d + s.ph))} />)}
      </svg>
      <AbsoluteFill style={{background: `linear-gradient(105deg, transparent ${((t * 9) % 140) - 20}%, rgba(120,170,255,0.05) ${((t * 9) % 140) - 10}%, transparent ${((t * 9) % 140)}%)`}} />
    </AbsoluteFill>
  );
};

export const Vignette: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)', pointerEvents: 'none'}} />;

export const Logo: React.FC = () => <Img src={staticFile('st04/logo.png')} style={{position: 'absolute', left: 36, top: 28, width: 96, height: 96, opacity: 0.6, borderRadius: 18}} />;

/** word-highlight captions straight from the script words (English) */
export const Captions: React.FC<{abs: number}> = ({abs}) => {
  let idx = WORDS.findIndex((x) => x.e >= abs);
  if (idx < 0) idx = WORDS.length - 1;
  // chunk = up to 7 words / one phrase
  let a = idx; while (a > 0 && idx - a < 6 && !/[.?!]$/.test(WORDS[a - 1].w) && WORDS[idx].s - WORDS[a - 1].s < 3.2) a--;
  let b = idx; while (b < WORDS.length - 1 && b - a < 6 && !/[.?!,]$/.test(WORDS[b].w)) b++;
  const chunk = WORDS.slice(a, b + 1);
  if (WORDS[idx].s - abs > 0.6 || !chunk.length) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 58, display: 'flex', justifyContent: 'center'}}>
      <div style={{display: 'flex', gap: 14, padding: '10px 26px', borderRadius: 18, background: 'rgba(5,10,24,0.55)', backdropFilter: 'blur(8px)', fontFamily: BODY, fontWeight: 600, fontSize: 46}}>
        {chunk.map((x, i) => <span key={a + i} style={{color: abs >= x.s - 0.02 && abs <= x.e + 0.05 ? C.amber : abs > x.e ? C.ice : 'rgba(232,241,255,0.55)', textShadow: '0 2px 12px rgba(0,0,0,0.7)'}}>{x.w}</span>)}
      </div>
    </div>
  );
};

/** kinetic headline: words spring in at the given absolute times */
export const Kinetic: React.FC<{words: [string, number][]; abs: number; size?: number; color?: string; x?: number; y?: number; align?: 'left' | 'center'; font?: string; weight?: number; gap?: number; hl?: number[]}> = ({words, abs, size = 96, color = C.ice, x = 960, y = 200, align = 'center', font = HEAD, weight = 700, gap = 22, hl = []}) => (
  <div style={{position: 'absolute', left: align === 'center' ? 0 : x, top: y, width: align === 'center' ? W : undefined, display: 'flex', justifyContent: align === 'center' ? 'center' : 'flex-start', flexWrap: 'wrap', gap, fontFamily: font, fontWeight: weight, fontSize: size, lineHeight: 1.05, letterSpacing: -1}}>
    {words.map(([w, at], i) => {
      const p = spring({frame: Math.max(0, (abs - at) * FPS), fps: FPS, config: {damping: 12, stiffness: 150, mass: 0.6}});
      const vis = abs >= at - 0.001;
      return <span key={i} style={{display: 'inline-block', opacity: vis ? Math.min(1, p * 1.6) : 0, transform: `translateY(${(1 - p) * 38}px) scale(${0.85 + p * 0.15})`, color: hl.includes(i) ? C.amber : color, textShadow: hl.includes(i) ? '0 0 36px rgba(255,176,32,0.55)' : '0 4px 24px rgba(0,0,0,0.6)'}}>{w}</span>;
    })}
  </div>
);

export const Glass: React.FC<{x: number; y: number; w: number; h?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 28, background: 'linear-gradient(160deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03))', border: '1.5px solid rgba(160,190,235,0.28)', boxShadow: '0 24px 70px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)', ...style}}>{children}</div>
);

export const Counter: React.FC<{from?: number; to: number; at: number; dur?: number; abs: number; fmt?: (n: number) => string; style?: React.CSSProperties}> = ({from = 0, to, at, dur = 1.4, abs, fmt = (n) => Math.round(n).toLocaleString('en-US'), style}) => {
  const p = ez(at, at + dur, abs, Easing.out(Easing.exp));
  return <span style={{fontFamily: HEAD, fontWeight: 700, fontVariantNumeric: 'tabular-nums', ...style}}>{fmt(from + (to - from) * p)}</span>;
};

/** slow camera push + parallax wrapper */
export const Cam: React.FC<{t: number; push?: number; dx?: number; dy?: number; children: React.ReactNode}> = ({t, push = 0.05, dx = 0, dy = 0, children}) => (
  <AbsoluteFill style={{transform: `translate(${dx * t}px, ${dy * t}px) scale(${1 + push * Math.min(t / 8, 1.2)})`, transformOrigin: '50% 50%'}}>{children}</AbsoluteFill>
);

export const Chip: React.FC<{x: number; y: number; text: string; at: number; abs: number; color?: string; size?: number}> = ({x, y, text, at, abs, color = C.teal, size = 34}) => {
  const p = pop(abs, at);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${p})`, opacity: Math.min(1, p * 2), padding: '10px 22px', borderRadius: 999, background: 'rgba(5,10,24,0.72)', border: `2px solid ${color}`, color, fontFamily: BODY, fontWeight: 700, fontSize: size, whiteSpace: 'nowrap', boxShadow: `0 0 28px ${color}55`}}>{text}</div>;
};

/** premium animated subscribe / share / save pills + corner QR ad */
export const SubPill: React.FC<{abs: number; at: number; dur?: number; kind: 'subscribe' | 'share' | 'save'; x?: number; y?: number}> = ({abs, at, dur = 4, kind, x = 1500, y = 70}) => {
  const t = abs - at; if (t < 0 || t > dur) return null;
  const p = pop(abs, at, {damping: 13, stiffness: 120, mass: 0.8}); const out = ez(dur - 0.4, dur, t, Easing.in(Easing.cubic));
  const col = kind === 'subscribe' ? '#FF3B3B' : kind === 'share' ? C.teal : C.amber;
  const label = kind === 'subscribe' ? 'SUBSCRIBE' : kind === 'share' ? 'SHARE' : 'SAVE';
  const click = kind === 'subscribe' && t > 1.5;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `scale(${p * (1 - out * 0.3)}) translateY(${-out * 40}px)`, opacity: 1 - out, display: 'flex', alignItems: 'center', gap: 16, padding: '16px 30px 16px 20px', borderRadius: 999, background: click ? '#2a2f3d' : col, boxShadow: `0 0 0 ${3 + Math.sin(t * 6) * 2}px ${col}44, 0 18px 50px rgba(0,0,0,0.5)`, fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: '#fff'}}>
      <svg width={44} height={44} viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="rgba(255,255,255,0.22)" />{kind === 'subscribe' ? <path d="M22 9c-2 0-3 1.4-3 3v1.4C15.6 14.6 14 17.4 14 21v4l-3 3v2h22v-2l-3-3v-4c0-3.600-1.600-6.400-5-7.600V12c0-1.600-1-3-3-3zm-3 24a3 3 0 006 0z" fill="#fff" transform={click ? `rotate(${Math.sin(t * 20) * 14} 22 20)` : ''} /> : kind === 'share' ? <path d="M12 24l20-11-6 20-5-8z" fill="#fff" /> : <path d="M14 10h16v26l-8-6-8 6z" fill="#fff" />}</svg>
      {click ? 'SUBSCRIBED' : label}
    </div>
  );
};

export const QrAd: React.FC<{abs: number; at: number; dur?: number}> = ({abs, at, dur = 7}) => {
  const t = abs - at; if (t < 0 || t > dur) return null;
  const p = pop(abs, at); const out = ez(dur - 0.5, dur, t);
  return (
    <div style={{position: 'absolute', right: 40, bottom: 190, transform: `translateX(${(1 - p) * 260 + out * 260}px)`, width: 250, padding: 16, borderRadius: 24, background: 'rgba(10,22,48,0.88)', border: '2px solid rgba(45,212,191,0.5)', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', textAlign: 'center', fontFamily: BODY}}>
      <Img src={staticFile('st04/qr.png')} style={{width: 218, height: 218, borderRadius: 12}} />
      <div style={{color: C.ice, fontWeight: 700, fontSize: 24, marginTop: 8, lineHeight: 1.2}}>Cheap medicine info, every week</div>
      <div style={{color: C.teal, fontWeight: 600, fontSize: 21, marginTop: 4}}>Follow Lumina Care on WhatsApp</div>
    </div>
  );
};

/** same rocket every time: slim white 3-stage, orange band, black nose */
export const Rocket: React.FC<{x: number; y: number; h?: number; rot?: number; flame?: number; t?: number}> = ({x, y, h = 260, rot = 0, flame = 1, t = 0}) => {
  const s = h / 260;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      {flame > 0 && <g transform={`translate(0,${130})`} opacity={Math.min(1, flame)}>
        <ellipse cx="0" cy={34 + Math.sin(t * 40) * 6} rx={15 * flame} ry={(60 + Math.sin(t * 33) * 10) * flame} fill="#ff9a3c" opacity="0.9" />
        <ellipse cx="0" cy={20} rx={8 * flame} ry={(36 + Math.sin(t * 47) * 6) * flame} fill="#fff4c4" />
      </g>}
      <path d="M-22 -60 L-40 100 L-14 120 L-14 -60Z" fill="#dfe6f3" /><path d="M22 -60 L40 100 L14 120 L14 -60Z" fill="#dfe6f3" />
      <rect x="-20" y="-96" width="40" height="224" rx="8" fill="#f4f7fc" />
      <rect x="-20" y="-20" width="40" height="22" fill="#ff7a1a" />
      <path d="M-20 -96 Q0 -150 20 -96Z" fill="#161b27" />
      <rect x="-20" y="-96" width="12" height="224" fill="rgba(255,255,255,0.35)" />
      <rect x="8" y="-96" width="12" height="224" fill="rgba(0,20,60,0.18)" />
    </g>
  );
};

export const SceneWrap: React.FC<{from: number; dur: number; children: React.ReactNode}> = ({from, dur, children}) => (
  <Sequence from={Math.round(from * FPS)} durationInFrames={Math.max(1, Math.round(dur * FPS))}>{children}</Sequence>
);

/** horizontal bar row with label + animated value */
export const BarRow: React.FC<{x: number; y: number; w: number; label: string; value: number; max: number; at: number; abs: number; color?: string; unit?: string; fmt?: (n: number) => string; h?: number; labelSize?: number; dur?: number}> = ({x, y, w, label, value, max, at, abs, color = C.teal, unit = '', fmt = (n) => Math.round(n).toLocaleString('en-US'), h = 54, labelSize = 36, dur = 1.2}) => {
  const p = ez(at, at + dur, abs, Easing.out(Easing.cubic));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, p * 4)}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: BODY, fontWeight: 600, fontSize: labelSize, color: C.ice, marginBottom: 10}}><span>{label}</span><span style={{color, fontFamily: HEAD, fontWeight: 700}}>{fmt(value * p)}{unit}</span></div>
      <div style={{height: h, borderRadius: h / 2, background: 'rgba(255,255,255,0.08)', overflow: 'hidden'}}><div style={{width: `${(value / max) * p * 100}%`, height: '100%', borderRadius: h / 2, background: `linear-gradient(90deg, ${color}aa, ${color})`, boxShadow: `0 0 30px ${color}88`}} /></div>
    </div>
  );
};

export const Label: React.FC<{x: number; y: number; text: string; at: number; abs: number; size?: number; color?: string; weight?: number; align?: 'left' | 'center' | 'right'; font?: string}> = ({x: x0, y, text, at, abs, size = 44, color = C.ice, weight = 600, align = 'left', font = BODY}) => {
  const x = align === 'center' && x0 === 0 ? 960 : x0;
  const p = ez(at, at + 0.45, abs);
  return <div style={{position: 'absolute', left: align === 'center' ? x - 700 : align === 'right' ? x - 1400 : x, width: align === 'left' ? undefined : 1400, textAlign: align, top: y + (1 - p) * 24, opacity: p, fontFamily: font, fontWeight: weight, fontSize: size, color, textShadow: '0 3px 22px rgba(0,0,0,0.65)', lineHeight: 1.15}}>{text}</div>;
};

export const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; color?: string; w?: number}> = ({x1, y1, x2, y2, p, color = C.amber, w = 10}) => {
  const ex = x1 + (x2 - x1) * p, ey = y1 + (y2 - y1) * p; const a = Math.atan2(y2 - y1, x2 - x1); const hs = w * 3.2;
  return <g opacity={Math.min(1, p * 5)}><line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={w} strokeLinecap="round" />{p > 0.12 && <path d={`M${ex - Math.cos(a - 0.5) * hs} ${ey - Math.sin(a - 0.5) * hs} L${ex} ${ey} L${ex - Math.cos(a + 0.5) * hs} ${ey - Math.sin(a + 0.5) * hs}`} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />}</g>;
};
