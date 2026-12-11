import React from 'react';
import {AbsoluteFill, interpolate, Easing, useCurrentFrame, staticFile, Img, OffthreadVideo, Loop, delayRender, continueRender} from 'remotion';
export const FPS = 30;
export const K = {ink: '#050d1b', navy: '#0a1a33', teal: '#2dd4bf', sky: '#7DD3FC', cyan: '#5eead4', amber: '#ffb347', coral: '#fb7185', ice: '#eaf6ff', dim: '#8fa8c4', blue: '#60a5fa', violet: '#a78bfa'};
export const SERIF = "'IS','Georgia',serif";
export const SANS = "'SG','Helvetica',sans-serif";
export const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const useT = () => useCurrentFrame() / FPS;
export const ez = (a: number, b: number, t: number, e: (x: number) => number = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {...cl, easing: e});
export const rng = (seed: number) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// Headline: lines of [text,color]; words rise in stagger
export const Head: React.FC<{lines: [string, string?][]; y?: number; size?: number; t0?: number; align?: 'center' | 'left'}> = ({lines, y = 1130, size = 92, t0 = 0, align = 'center'}) => {
  const t = useT(); let k = 0;
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: y, textAlign: align, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 400, fontSize: size * 1.12, lineHeight: 1.02, letterSpacing: -1.5}}>
      {lines.map(([txt, c], li) => (
        <div key={li}>
          {txt.split(' ').map((w, wi) => {
            const p = ez(t0 + k * 0.07, t0 + k * 0.07 + 0.5, t, Easing.out(Easing.exp)); k++;
            return <span key={wi} style={{display: 'inline-block', marginRight: '0.28em', color: c || K.ice, opacity: p, transform: `translateY(${(1 - p) * 38}px)`, textShadow: '0 4px 30px rgba(0,0,0,.6)'}}>{w}</span>;
          })}
        </div>
      ))}
    </div>
  );
};
export const Tag: React.FC<{children: React.ReactNode; x: number; y: number; c?: string; t0?: number; size?: number; align?: 'center' | 'left'}> = ({children, x, y, c = K.teal, t0 = 0, size = 44, align = 'left'}) => {
  const t = useT(); const p = ez(t0, t0 + 0.4, t);
  return <div style={{position: 'absolute', left: align === 'center' ? x - 400 : x, width: align === 'center' ? 800 : undefined, textAlign: align, top: y, fontFamily: SANS, fontWeight: 700, fontSize: size, letterSpacing: 5, color: c, opacity: p, transform: `translateY(${(1 - p) * 14}px)`, textTransform: 'uppercase'}}>{children}</div>;
};

export const Bg: React.FC<{hue?: number}> = ({hue = 0}) => {
  const f = useCurrentFrame(); const r = rng(7);
  const dots = Array.from({length: 46}, () => ({x: r() * 1080, y: r() * 1920, s: 2 + r() * 5, sp: 0.2 + r() * 0.6, ph: r() * 6.28}));
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 28%, ${hue ? '#102a52' : '#0f2748'} 0%, ${K.navy} 38%, ${K.ink} 78%)`}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {dots.map((d, i) => <circle key={i} cx={d.x + Math.sin(f / 60 * d.sp + d.ph) * 30} cy={(d.y - f * d.sp * 0.6 + 1920 * 4) % 1920} r={d.s} fill={K.teal} opacity={0.12 + 0.1 * Math.sin(f / 20 + d.ph)} />)}
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(0,0,0,.55) 100%)'}} />
    </AbsoluteFill>
  );
};
export const Chrome: React.FC<{disc?: boolean}> = ({disc = true}) => (
  <>
    <div style={{position: 'absolute', left: 60, top: 70, fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: K.teal}}>LUMINA <span style={{color: K.dim, fontWeight: 500}}>MEDICAL</span></div>
    {disc && <div style={{position: 'absolute', left: 60, right: 60, top: 1500, textAlign: 'center', fontFamily: SANS, fontSize: 26, color: 'rgba(143,168,196,.8)', letterSpacing: 1}}>Educational content only, not medical advice.</div>}
  </>
);
// Neuron network inside a brain-ish ellipse. lit(i,t) -> 0..1
export const Net: React.FC<{cx: number; cy: number; w: number; h: number; lit: (i: number, t: number) => number; color?: (i: number) => string; n?: number; seed?: number; spikes?: number}> = ({cx, cy, w, h, lit, color = () => K.teal, n = 44, seed = 3, spikes = 0}) => {
  const t = useT(); const r = rng(seed);
  const nodes = Array.from({length: n}, () => { const a = r() * 6.28, rr = Math.sqrt(r()); return {x: cx + Math.cos(a) * rr * w / 2, y: cy + Math.sin(a) * rr * h / 2 * (a > 3.14 ? 0.92 : 1)}; });
  const edges: [number, number][] = [];
  nodes.forEach((a, i) => nodes.forEach((b, j) => { if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < w * 0.26) edges.push([i, j]); }));
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><filter id="gl"><feGaussianBlur stdDeviation="9" /></filter></defs>
      <ellipse cx={cx} cy={cy} rx={w / 2 + 40} ry={h / 2 + 40} fill="none" stroke="rgba(94,234,212,.22)" strokeWidth={3} />
      {edges.map(([i, j], k) => { const a = nodes[i], b = nodes[j]; const l = Math.max(lit(i, t), lit(j, t)); return <line key={k} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={l > 0.3 ? color(i) : 'rgba(143,168,196,.22)'} strokeWidth={l > 0.3 ? 2.5 : 1.5} opacity={0.25 + 0.5 * l} />; })}
      {spikes > 0 && edges.slice(0, 40).map(([i, j], k) => { const a = nodes[i], b = nodes[j]; if (lit(i, t) < 0.3) return null; const q = ((t * spikes + k * 0.37) % 1); return <circle key={'s' + k} cx={a.x + (b.x - a.x) * q} cy={a.y + (b.y - a.y) * q} r={6} fill={color(i)} />; })}
      {nodes.map((p, i) => { const l = lit(i, t); const c = color(i); return (<g key={i}>{l > 0.3 && <circle cx={p.x} cy={p.y} r={26 + 8 * Math.sin(t * 6 + i)} fill={c} opacity={0.5 * l} filter="url(#gl)" />}<circle cx={p.x} cy={p.y} r={l > 0.3 ? 13 : 9} fill={l > 0.3 ? c : '#47617f'} /></g>); })}
    </svg>
  );
};
export const Count: React.FC<{to: number; t0?: number; dur?: number; fmt?: (n: number) => string}> = ({to, t0 = 0, dur = 1.6, fmt = (n) => Math.round(n).toLocaleString('en-US')}) => { const t = useT(); return <>{fmt(to * ez(t0, t0 + dur, t, Easing.out(Easing.quad)))}</>; };
export const Pill: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = -30, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-90} y={-38} width={90} height={76} rx={38} fill={K.coral} /><rect x={0} y={-38} width={90} height={76} rx={38} fill={K.ice} /><rect x={-60} y={-38} width={120} height={76} rx={0} fill="none" /></g>
);

export const Stamp: React.FC<{text: string; y: number; c?: string; t0?: number}> = ({text, y, c = K.coral, t0 = 0}) => { const t = useT(); const p = ez(t0, t0 + 0.4, t, Easing.out(Easing.exp)); return <div style={{position: 'absolute', left: 90, right: 90, top: y, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 52, letterSpacing: 5, color: K.ice, padding: '34px 20px', borderRadius: 999, background: 'rgba(255,255,255,.07)', border: '1.5px solid rgba(255,255,255,.22)', boxShadow: `0 0 70px ${c}55, inset 0 1px 0 rgba(255,255,255,.25)`, backdropFilter: 'blur(18px)', opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}><span style={{color: c}}>●</span> {text}</div>; };

export const FontLoader2: React.FC = () => {
  const [h] = React.useState(() => delayRender('fonts2'));
  React.useEffect(() => {
    const f = (n: string) => staticFile('fonts2/' + n);
    const css = [
      `@font-face{font-family:'IS';font-weight:400;font-style:italic;src:url(${f('instrument-serif-latin-400-italic.woff2')}) format('woff2');}`,
      `@font-face{font-family:'IS';font-weight:400;font-style:normal;src:url(${f('instrument-serif-latin-400-normal.woff2')}) format('woff2');}`,
      `@font-face{font-family:'SG';font-weight:500;src:url(${f('space-grotesk-latin-500-normal.woff2')}) format('woff2');}`,
      `@font-face{font-family:'SG';font-weight:700;src:url(${f('space-grotesk-latin-700-normal.woff2')}) format('woff2');}`,
      `@font-face{font-family:'SG';font-weight:800;src:url(${f('space-grotesk-latin-700-normal.woff2')}) format('woff2');}`,
    ].join('\n');
    const st = document.createElement('style'); st.innerHTML = css; document.head.appendChild(st);
    Promise.all([document.fonts.load("italic 400 40px 'IS'"), document.fonts.load("500 40px 'SG'"), document.fonts.load("700 40px 'SG'")]).then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
  return null;
};
export const BgImg: React.FC<{src: string; dim?: number; N: number; shift?: number}> = ({src, dim = 0.5, N, shift = 40}) => {
  const f = useCurrentFrame(); const p = f / Math.max(1, N);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#050d1b'}}>
      <Img src={staticFile('dreadd/imgb/' + src.replace('.png','.jpg'))} style={{position: 'absolute', width: 1080, height: 1920, transform: `scale(${1.08 + 0.1 * p}) translateX(${(p - 0.5) * shift}px)`, opacity: dim}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,13,27,.55) 0%, rgba(5,13,27,0) 28%, rgba(5,13,27,0) 46%, rgba(5,13,27,.82) 72%, rgba(5,13,27,.95) 100%)'}} />
    </AbsoluteFill>
  );
};

export const BgVid: React.FC<{src: string; dim?: number; N: number}> = ({src, dim = 0.3, N}) => (
  <AbsoluteFill style={{overflow: 'hidden', background: '#050d1b'}}>
    <Loop durationInFrames={300}><OffthreadVideo src={staticFile('dreadd/vid/' + src.replace('.mp4','_b.mp4'))} muted style={{position: 'absolute', width: 1080, height: 1920, objectFit: 'cover', opacity: dim}} /></Loop>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,13,27,.55) 0%, rgba(5,13,27,0) 28%, rgba(5,13,27,0) 46%, rgba(5,13,27,.82) 72%, rgba(5,13,27,.95) 100%)'}} />
  </AbsoluteFill>
);
