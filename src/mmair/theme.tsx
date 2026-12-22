import React from 'react';
import {OffthreadVideo, AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, delayRender, continueRender, spring, useVideoConfig} from 'remotion';
import words from './words.json';

export const FPS = 30;
export const NAVY = '#0A111C', NAVY2 = '#12203A', GOLD = '#F2C14E', GOLD2 = '#C99A2E', GOLD3 = '#8A6A1C', RED = '#FF3B30', GREEN = '#34C77B', ICE = '#9FB3CF', WHITE = '#FFFFFF';
export const HG = "'HG', Helvetica, sans-serif", BD = "'BD', Helvetica, sans-serif", MN = "'MN', monospace", IS = "'IS', serif";
export const EO = Easing.bezier(0.16, 1, 0.3, 1);
export const EIO = Easing.bezier(0.65, 0, 0.35, 1);
export const clampO = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
export const ease = (a: number, b: number, t: number, e: (x: number) => number = EO) => interpolate(t, [a, b], [0, 1], {...clampO, easing: e});
export const TN: React.CSSProperties = {fontFeatureSettings: "'tnum' 1", fontVariantNumeric: 'tabular-nums'};

// ---- word timings (seconds) ----
type WW = [number, number, string];
export const WORDS: WW[] = (words as any[]).flatMap((s) => s.w as WW[]).map((x) => [x[0], x[1], String(x[2]).toLowerCase().replace(/[^a-z0-9$%.,]/g, '').replace(/[.,]+$/g, '')] as WW);
// start time of the first occurrence of phrase (space separated tokens) at/after `after` seconds
export const wt = (phrase: string, after = 0): number => {
  const toks = phrase.toLowerCase().split(/\s+/).map((x) => x.replace(/[^a-z0-9$%.,]/g, '').replace(/[.,]+$/g, ''));
  for (let i = 0; i < WORDS.length; i++) {
    if (WORDS[i][0] < after - 0.05) continue;
    let ok = true;
    for (let j = 0; j < toks.length; j++) if (!WORDS[i + j] || !(WORDS[i + j][2] === toks[j] || (toks[j].length > 3 && WORDS[i + j][2].startsWith(toks[j])))) { ok = false; break; }
    if (ok) return WORDS[i][0];
  }
  console.warn('wt miss', phrase, after);
  return after;
};

export const Fonts: React.FC = () => {
  const [h] = React.useState(() => delayRender('mm-fonts'));
  React.useEffect(() => {
    const f = (n: string) => staticFile('fonts/mm/' + n);
    const css = [['HG', 700, 'cabinet-700.woff2'], ['HG', 800, 'cabinet-800.woff2'], ['BD', 500, 'satoshi-500.woff2'], ['BD', 700, 'satoshi-700.woff2'], ['MN', 500, 'jbm-500.woff2'], ['MN', 700, 'jbm-700.woff2']]
      .map(([n, w, file]) => `@font-face{font-family:'${n}';font-weight:${w};src:url(${f(file as string)}) format('woff2');}`)
      .concat([`@font-face{font-family:'IS';font-style:italic;font-weight:400;src:url(${f('is-italic.ttf')}) format('truetype');}`]);
    const st = document.createElement('style'); st.innerHTML = css.join('\n'); document.head.appendChild(st);
    Promise.all(["800 40px 'HG'", "700 40px 'HG'", "500 40px 'BD'", "700 40px 'BD'", "500 40px 'MN'", "700 40px 'MN'", "italic 400 40px 'IS'"].map((x) => document.fonts.load(x))).then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
  return null;
};

// deterministic pseudo random
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---- ambient: navy gradient + drifting gold dust + vignette + grain ----
export const Dust: React.FC<{n?: number; opacity?: number}> = ({n = 46, opacity = 0.55}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: n}).map((_, i) => {
        const sp = 0.12 + rnd(i) * 0.35, x = (rnd(i + 9) * 2100 + f * sp * 0.9) % 2100 - 90, y = ((rnd(i + 3) * 1200 - f * sp * 0.6) % 1200 + 1200) % 1200 - 60;
        const s = 2 + rnd(i + 5) * 5, o = (0.2 + rnd(i + 7) * 0.8) * opacity * (0.6 + 0.4 * Math.sin(f / 18 + i));
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: GOLD, opacity: o, filter: `blur(${s > 5 ? 2 : 0.6}px)`, boxShadow: `0 0 ${s * 3}px ${GOLD}`}} />;
      })}
    </AbsoluteFill>
  );
};
import {spring as _spring} from 'remotion';
// weighted entrance: overshoots and settles
export const pop = (t: number, damping = 13) => (t <= 0 ? 0 : _spring({frame: t * 30, fps: 30, config: {damping, stiffness: 120, mass: 0.8}}));
export const BeatCtx = React.createContext(0);
export const SegCtx = React.createContext(0);
const BG_CLIPS = ['a1','b1','a2','b3','a3','b7','a4','b4','a5','b2','a6','b5','a7','b8'];
const HAVEBG: Record<string, boolean> = {'a1.mp4':true,'a2.mp4':true,'a3.mp4':true,'a4.mp4':true,'a5.mp4':true,'a6.mp4':true,'a7.mp4':true,'b1.mp4':true,'b2.mp4':true,'b3.mp4':true,'b4.mp4':true,'b5.mp4':true,'b7.mp4':true,'b8.mp4':true};
const Backdrop: React.FC = () => {
  const a = React.useContext(BeatCtx) + React.useContext(SegCtx) * 9;
  const f = useCurrentFrame();
  const idx = Math.floor(a / 9) % BG_CLIPS.length;
  const file = BG_CLIPS[idx] + '.mp4';
  if (!HAVEBG[file]) return null;
  const start = Math.floor((a * 7) % 5) * FPS;
  return (
    <AbsoluteFill style={{opacity: 0.8, filter: 'blur(2.2px) saturate(1.15) contrast(1.06) brightness(1.08)', transform: `scale(${1.2 + f * 0.0004})`}}>
      <OffthreadVideo src={staticFile(`mmair/${file}`)} startFrom={start} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </AbsoluteFill>
  );
};
export const Routes: React.FC = () => {
  const f = useCurrentFrame();
  const arcs = [[-80, 980, 1000, 120, 2000, 940], [-80, 760, 760, 20, 2000, 620], [200, 1100, 1100, 420, 2000, 1000]];
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: 0.95}}>
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        {arcs.map((a, i) => { const d = `M${a[0]} ${a[1]} Q${a[2]} ${a[3]} ${a[4]} ${a[5]}`; const k = ((f * 0.004 * (1 + i * 0.3) + i * 0.33) % 1); const x = (1 - k) * (1 - k) * a[0] + 2 * (1 - k) * k * a[2] + k * k * a[4], y = (1 - k) * (1 - k) * a[1] + 2 * (1 - k) * k * a[3] + k * k * a[5];
          return <g key={i}><path d={d} fill="none" stroke="rgba(159,179,207,.38)" strokeWidth="3" strokeDasharray="3 14" strokeDashoffset={-f * 0.6} /><circle cx={x} cy={y} r="7" fill={GOLD} opacity=".9" /><circle cx={x} cy={y} r="22" fill={GOLD} opacity=".18" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
export const Stage: React.FC<{children?: React.ReactNode; tone?: 'navy' | 'warm' | 'red'}> = ({children, tone = 'navy'}) => {
  const f = useCurrentFrame();
  const glow = tone === 'warm' ? 'rgba(242,193,78,0.16)' : tone === 'red' ? 'rgba(255,59,48,0.14)' : 'rgba(80,120,200,0.14)';
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at ${38 + 8 * Math.sin(f / 150)}% ${30 + 6 * Math.cos(f / 170)}%, ${NAVY2} 0%, ${NAVY} 60%, #05080e 100%)`}}>
      <Backdrop />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 70% 80%, ${glow}, transparent 60%)`}} />
      <AbsoluteFill style={{opacity: 0.07, backgroundImage: 'linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)', backgroundSize: '96px 96px', transform: `translateY(${(f * 0.2) % 96}px)`}} />
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,8,14,.8) 0%, rgba(5,8,14,.5) 55%, rgba(5,8,14,.25) 100%)'}} />
      <Routes />
      <Dust />
      <AbsoluteFill style={{transform: 'none'}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
export const Finish: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width="100%" height="100%" style={{position: 'absolute', opacity: 0.07, mixBlendMode: 'overlay'}}>
        <filter id={`g${f % 6}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 6} /></filter>
        <rect width="100%" height="100%" filter={`url(#g${f % 6})`} />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.55) 100%)'}} />
    </AbsoluteFill>
  );
};

// ---- Money Machine logo: M whose valley breaks into a red rising arrow, on a precision dial ----
export const Logo: React.FC<{size?: number}> = ({size = 84}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <defs><radialGradient id="lg" cx="40%" cy="30%"><stop offset="0" stopColor="#1b2c47" /><stop offset="1" stopColor="#0A111C" /></radialGradient></defs>
    <circle cx="50" cy="50" r="48" fill="url(#lg)" stroke="rgba(255,255,255,.35)" strokeWidth="1.6" />
    {Array.from({length: 36}).map((_, i) => { const a = (i / 36) * Math.PI * 2; const r1 = 42, r2 = i % 3 === 0 ? 37 : 39.5; return <line key={i} x1={50 + Math.cos(a) * r1} y1={50 + Math.sin(a) * r1} x2={50 + Math.cos(a) * r2} y2={50 + Math.sin(a) * r2} stroke="rgba(255,255,255,.4)" strokeWidth="1" />; })}
    <path d="M24 70 L24 32 L40 32 L50 52" fill="none" stroke="#fff" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M76 70 L76 32 L60 32" fill="none" stroke="#fff" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M44 66 L56 52 L62 58 L80 36" fill="none" stroke={RED} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M70 34 L82 34 L82 46" fill="none" stroke={RED} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);

// persistent top-left logo + corner tag
export const Brand: React.FC = () => (
  <div style={{position: 'absolute', left: 44, top: 34, display: 'flex', alignItems: 'center', gap: 14, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.6))'}}>
    <Logo size={96} />
    <div style={{fontFamily: HG, fontWeight: 800, fontSize: 40, color: WHITE, letterSpacing: -0.5, lineHeight: 1}}>Money <span style={{color: RED}}>Machine</span></div>
  </div>
);

// small kicker label
export const Kicker: React.FC<{text: string; x?: number; y?: number; t?: number; color?: string}> = ({text, x = 120, y = 150, t = 1, color = GOLD}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MN, fontWeight: 700, fontSize: 24, letterSpacing: '0.18em', color, opacity: ease(0, 0.4, t), transform: `translateY(${(1 - ease(0, 0.4, t)) * 16}px)`}}>{text.toUpperCase()}</div>
);

// animated count (odometer-like smoothing), tabular numerals
export const Count: React.FC<{to: number; from?: number; start: number; dur?: number; fmt?: (n: number) => string; style?: React.CSSProperties}> = ({to, from = 0, start, dur = 1.4, fmt = (n) => Math.round(n).toLocaleString('en-US'), style}) => {
  const f = useCurrentFrame() / FPS;
  const p = ease(start, start + dur, f, Easing.bezier(0.2, 0.8, 0.2, 1));
  return <span style={{...TN, ...style}}>{fmt(from + (to - from) * p)}</span>;
};
export const useT = () => useCurrentFrame() / FPS;
export const sp = (frame: number, delay = 0, damping = 14, stiffness = 120) => {
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping, stiffness, mass: 0.8}});
};
