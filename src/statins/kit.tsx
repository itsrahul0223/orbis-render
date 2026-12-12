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
      {lines.map(([txt, c], li) => {
        const p = ez(t0 + li * 0.25, t0 + li * 0.25 + 0.55, t, Easing.out(Easing.exp));
        return <div key={li} style={{opacity: p, transform: `translateY(${(1 - p) * 34}px)`, color: c || K.ice, textShadow: '0 4px 30px rgba(0,0,0,.6)'}}>{txt}</div>;
      })}
    </div>
  );
};
export const Tag: React.FC<{children: React.ReactNode; x: number; y: number; c?: string; t0?: number; size?: number; align?: 'center' | 'left'}> = ({children, x, y, c = K.teal, t0 = 0, size = 44, align = 'left'}) => {
  const t = useT(); const p = ez(t0, t0 + 0.4, t);
  return <div style={{position: 'absolute', left: align === 'center' ? x - 400 : x, width: align === 'center' ? 800 : undefined, textAlign: align, top: y, fontFamily: SANS, fontWeight: 700, fontSize: size, letterSpacing: 5, color: c, opacity: p, transform: `translateY(${(1 - p) * 14}px)`, textTransform: 'uppercase'}}>{children}</div>;
};

export const BgOld: React.FC<{hue?: number}> = ({hue = 0}) => {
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
