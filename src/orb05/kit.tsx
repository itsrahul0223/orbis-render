// Science Today kit — every visual value comes from src/brand/science-today.ts (broadcast-motion-design-system).
import React, {useEffect, useRef, useState} from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, delayRender, continueRender} from 'remotion';
import {geoOrthographic, geoEquirectangular, geoPath, geoGraticule10, GeoProjection} from 'd3-geo';
import {feature} from 'topojson-client';
import land50 from 'world-atlas/land-50m.json';
import countries110 from 'world-atlas/countries-110m.json';
import {color as C, font, type as TY, motion as M, logo, finish, space, radius, shadow} from '../brand/orbis-report';

export const FPS = 30;
export const W = 1920, H = 1080;
const CL = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
export const ein = (a: number, b: number, f: number) => interpolate(f, [a, b], [0, 1], {...CL, easing: M.enter});
export const eout = (a: number, b: number, f: number) => interpolate(f, [a, b], [0, 1], {...CL, easing: M.exit});
export const emove = (a: number, b: number, f: number) => interpolate(f, [a, b], [0, 1], {...CL, easing: M.move});
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const TNUM: React.CSSProperties = {fontFeatureSettings: "'tnum' 1", fontVariantNumeric: 'tabular-nums'};
export const HEAD = `'${font.head}', 'Helvetica', sans-serif`, BODY = `'${font.body}', 'Helvetica', sans-serif`, DEVA = `'${font.deva}', sans-serif`;
export const LAND = feature(land50 as any, (land50 as any).objects.land) as any;
// ---------- fonts ----------
export const Fonts: React.FC = () => {
  const [h] = useState(() => delayRender('orb-fonts'));
  useEffect(() => {
    const f = (n: string) => staticFile('fonts/' + n);
    const css = [
      ...['500', '600', '700'].flatMap((w) => ['normal', 'italic'].map((st) => `@font-face{font-family:'CG';font-weight:${w};font-style:${st};src:url(${f(`cormorant-garamond-latin-${w}-${st}.woff2`)}) format('woff2');}`)),
      ...['500', '600', '700'].map((w) => `@font-face{font-family:'IN';font-weight:${w};src:url(${f(`inter-latin-${w}-normal.woff2`)}) format('woff2');}`),
      ...['600', '700'].map((w) => `@font-face{font-family:'Mukta';font-weight:${w};src:url(${f(`mukta-devanagari-${w}-normal.woff2`)}) format('woff2');}`),
    ];
    const st = document.createElement('style'); st.innerHTML = css.join('\n'); document.head.appendChild(st);
    Promise.all([`700 40px 'CG'`, `600 40px 'CG'`, `italic 600 40px 'CG'`, `500 40px 'IN'`, `600 40px 'IN'`, `700 40px 'IN'`].map((x) => document.fonts.load(x)))
      .then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
  return null;
};

// ---------- camera, finish, logo ----------
export const Camera: React.FC<{len: number; from?: number; to?: number; children: React.ReactNode}> = ({len, from = 1, to = 1.05, children}) => {
  const f = useCurrentFrame(); const t = Math.min(1, f / Math.max(1, len));
  const s = lerp(from, to, t); const dx = 4 * Math.sin(f / 47), dy = 3 * Math.cos(f / 61);
  return <AbsoluteFill style={{transform: `translate(${dx}px, ${dy}px) scale(${s})`}}>{children}</AbsoluteFill>;
};
export const Room: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at ${38 + 6 * Math.sin(f / 150)}% ${36 + 5 * Math.cos(f / 170)}%, ${C.bg.overlay} 0%, ${C.bg.base} 58%, #02050f 100%)`}} />;
};
export const Finish: React.FC = () => {
  const f = useCurrentFrame(); const s = f % 8;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width="100%" height="100%" style={{position: 'absolute', opacity: finish.grain * 2.2, mixBlendMode: 'overlay'}}>
        <filter id={`gr${s}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={s} /></filter>
        <rect width="100%" height="100%" filter={`url(#gr${s})`} />
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,${finish.vignette * 2}) 100%)`}} />
    </AbsoluteFill>
  );
};
export const LogoBug: React.FC = () => (
  <Img src={staticFile(logo.src)} style={{position: 'absolute', right: logo.bug.right, top: logo.bug.top, width: logo.bug.size, height: logo.bug.size, borderRadius: '50%', opacity: logo.bug.opacity, boxShadow: '0 6px 20px rgba(0,0,0,0.35)'}} />
);

// ---------- type ----------
export const Kicker: React.FC<{t: string; x?: number; y?: number; d?: number; c?: string}> = ({t, x = space.margin, y = 120, d = 0, c = C.accent}) => {
  const f = useCurrentFrame(); const p = ein(d, d + M.s, f);
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 16, opacity: p, transform: `translateY(${(1 - p) * 14}px)`}}>
      <div style={{width: 40 * p, height: 3, background: c}} />
      <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: TY.label.size, letterSpacing: `${TY.label.track}em`, textTransform: 'uppercase', color: c}}>{t}</div>
    </div>
  );
};
// words rise through a mask; `hi` = indices of the accent words
export const Headline: React.FC<{t: string; x?: number; y?: number; w?: number; size?: number; d?: number; hi?: number[]; align?: 'left' | 'center'; c?: string; weight?: number}> = ({t, x = space.margin, y = 180, w = 1100, size = TY.head.size, d = 0, hi = [], align = 'left', c = C.ink.primary, weight = 700}) => {
  const f = useCurrentFrame(); const words = t.split(' ');
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: HEAD, fontWeight: weight, fontSize: size, lineHeight: 1.04, letterSpacing: `${size > 100 ? TY.hero.track : TY.head.track}em`, color: c, textWrap: 'balance' as any}}>
      {words.map((wd, i) => {
        const p = ein(d + i * M.stagger, d + i * M.stagger + M.m, f);
        return (
          <span key={i} style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.08em', marginRight: '0.24em'}}>
            <span style={{display: 'inline-block', transform: `translateY(${(1 - p) * 105}%)`, filter: `blur(${(1 - p) * 6}px)`, color: hi.includes(i) ? C.accent : undefined}}>{wd}</span>
          </span>
        );
      })}
    </div>
  );
};
export const Body: React.FC<{t: string; x?: number; y?: number; w?: number; d?: number; size?: number; c?: string}> = ({t, x = space.margin, y = 400, w = 900, d = 0, size = TY.body.size, c = C.ink.secondary}) => {
  const f = useCurrentFrame(); const p = ein(d, d + M.m, f);
  return <div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: BODY, fontWeight: 500, fontSize: size, lineHeight: TY.body.lh, color: c, opacity: p, transform: `translateY(${(1 - p) * 16}px)`, textWrap: 'balance' as any}}>{t}</div>;
};
export const SourceTag: React.FC<{t: string; d?: number; x?: number; y?: number}> = ({t, d = 0, x = space.margin, y = H - 92}) => {
  const f = useCurrentFrame(); const p = ein(d, d + M.s, f);
  return <div style={{position: 'absolute', left: x, top: y, fontFamily: BODY, fontWeight: 500, fontSize: 30, color: C.ink.tertiary, opacity: p, letterSpacing: '0.01em'}}>Source: {t}</div>;
};

// number rolls per digit (odometer), unit slides in 3 f later
export const Odometer: React.FC<{v: number; d?: number; dur?: number; size?: number; c?: string; dec?: number}> = ({v, d = 0, dur = M.l, size = TY.stat.size, c = C.ink.primary, dec = 0}) => {
  const f = useCurrentFrame(); const p = ein(d, d + dur, f);
  const s = (v * p).toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec});
  const pulse = 1 + 0.02 * Math.max(0, 1 - Math.abs(f - (d + dur)) / 3);
  return <span style={{...TNUM, fontFamily: BODY, fontWeight: 700, fontSize: size, letterSpacing: `${TY.stat.track}em`, color: c, display: 'inline-block', transform: `scale(${pulse})`, transformOrigin: 'left bottom'}}>{s}</span>;
};
export const BigStat: React.FC<{v: number; unit: string; label: string; x?: number; y?: number; d?: number; size?: number; dec?: number; c?: string}> = ({v, unit, label, x = space.margin, y = 300, d = 0, size = TY.stat.size, dec = 0, c}) => {
  const f = useCurrentFrame(); const u = ein(d + 3, d + 3 + M.s, f); const l = ein(d + 8, d + 8 + M.m, f);
  return (
    <div style={{position: 'absolute', left: x, top: y}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 18, lineHeight: TY.stat.lh}}>
        <Odometer v={v} d={d} size={size} dec={dec} c={c} />
        <span style={{fontFamily: HEAD, fontWeight: 600, fontSize: size * 0.32, color: C.accent, opacity: u, transform: `translateX(${(1 - u) * 20}px)`, display: 'inline-block'}}>{unit}</span>
      </div>
      <div style={{marginTop: 44, width: 640 * l, height: 3, background: C.accent}} />
      <div style={{marginTop: 22, fontFamily: BODY, fontWeight: 500, fontSize: TY.body.size, color: C.ink.secondary, opacity: l}}>{label}</div>
    </div>
  );
};

// gold ring + leader label on the fact being spoken
export const RingCallout: React.FC<{x: number; y: number; r?: number; d?: number; label: string; sub?: string; side?: 'right' | 'left'}> = ({x, y, r = 46, d = 0, label, sub, side = 'right'}) => {
  const f = useCurrentFrame(); const p = ein(d, d + M.m, f); const l = ein(d + 6, d + 6 + M.m, f);
  const circ = 2 * Math.PI * r; const lx = side === 'right' ? x + r + 90 : x - r - 90;
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <circle cx={x} cy={y} r={r} fill="none" stroke={C.accent} strokeWidth={4} strokeDasharray={circ} strokeDashoffset={circ * (1 - p)} transform={`rotate(-90 ${x} ${y})`} />
      <circle cx={x} cy={y} r={r + 10 + 8 * Math.sin(f / 9)} fill="none" stroke={C.accentDim} strokeWidth={2} opacity={p} />
      <line x1={side === 'right' ? x + r : x - r} y1={y} x2={lerp(side === 'right' ? x + r : x - r, lx, l)} y2={y} stroke={C.accent} strokeWidth={2.5} />
      <text x={side === 'right' ? lx + 16 : lx - 16} y={y + 4} textAnchor={side === 'right' ? 'start' : 'end'} fontFamily={HEAD} fontWeight={700} fontSize={40} fill={C.ink.primary} opacity={l} paintOrder="stroke" stroke={C.bg.base} strokeWidth={8} strokeOpacity={0.6}>{label}</text>
      {sub ? <text x={side === 'right' ? lx + 16 : lx - 16} y={y + 46} textAnchor={side === 'right' ? 'start' : 'end'} fontFamily={BODY} fontWeight={500} fontSize={28} fill={C.ink.primary} opacity={l} paintOrder="stroke" stroke={C.bg.base} strokeWidth={7} strokeOpacity={0.6}>{sub}</text> : null}
    </svg>
  );
};

// ---------- evidence: journal / agency page ----------
export const DocCard: React.FC<{x?: number; y?: number; w?: number; d?: number; journal: string; meta: string; title: string; lines: string[]; hi: number[]; hiAt?: number; hiAts?: number[]}> = ({x = 980, y = 170, w = 760, d = 0, journal, meta, title, lines, hi, hiAt = 24, hiAts}) => {
  const f = useCurrentFrame(); const p = ein(d, d + M.l, f); const hp = ein(d + hiAt, d + hiAt + M.m, f);
  const tilt = lerp(-9, -2.5, p);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, perspective: 1600}}>
      <div style={{background: C.paper, borderRadius: 6, padding: '44px 48px', boxShadow: shadow, transform: `rotateY(${tilt * 1.4}deg) rotateZ(${tilt * 0.25}deg) translateY(${(1 - p) * 60}px)`, opacity: p, transformOrigin: 'left center'}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 22, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C2362B'}}>{journal}</div>
        <div style={{fontFamily: BODY, fontWeight: 500, fontSize: 20, color: '#5B6B85', marginTop: 6}}>{meta}</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, lineHeight: 1.15, color: '#0A1630', marginTop: 22, letterSpacing: '-0.01em'}}>{title}</div>
        <div style={{height: 2, background: '#C6CEDE', margin: '24px 0'}} />
        {lines.map((l, i) => (
          <div key={i} style={{position: 'relative', fontFamily: BODY, fontWeight: 500, fontSize: 27, lineHeight: 1.45, color: hi.includes(i) ? '#0A1630' : '#7C88A3', marginBottom: 4}}>
            {hi.includes(i) ? <span style={{position: 'absolute', left: -6, right: lerp(100, -6, hiAts ? ein(hiAts[hi.indexOf(i)], hiAts[hi.indexOf(i)] + M.m, f) : hp) + '%', top: 4, bottom: 2, background: C.highlighter, borderRadius: 3}} /> : null}
            <span style={{position: 'relative'}}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
};


export const WORLD = feature(countries110 as any, (countries110 as any).objects.countries) as any;
export const CODES: Record<string, string> = {IN: '356', TH: '764', VN: '704', PE: '604', EC: '218', ID: '360', US: '840'};
export const countryFeat = (id: string) => (WORLD.features as any[]).find((f) => String(f.id).padStart(3, '0') === id);
export const Pill: React.FC<{t: string; x: number; y: number; d?: number; c?: string; size?: number; align?: 'left' | 'center'}> = ({t, x, y, d = 0, c = C.accent, size = 30, align = 'left'}) => {
  const f = useCurrentFrame(); const p = ein(d, d + M.s, f);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(${align === 'center' ? '-50%' : '0'}, ${(1 - p) * 14}px)`, opacity: p, padding: '8px 20px', borderRadius: 999, border: `2px solid ${c}`, background: 'rgba(5,11,26,0.72)', fontFamily: BODY, fontWeight: 600, fontSize: size, color: C.ink.primary, letterSpacing: '0.02em', whiteSpace: 'nowrap'}}>{t}</div>;
};
