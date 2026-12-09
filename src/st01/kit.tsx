// Science Today kit — every visual value comes from src/brand/science-today.ts (broadcast-motion-design-system).
import React, {useEffect, useRef, useState} from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, delayRender, continueRender} from 'remotion';
import {geoOrthographic, geoEquirectangular, geoPath, geoGraticule10, GeoProjection} from 'd3-geo';
import {feature} from 'topojson-client';
import land50 from 'world-atlas/land-50m.json';
import {color as C, font, type as TY, motion as M, logo, finish, space, radius, shadow} from '../brand/science-today';

export const FPS = 30;
export const W = 1920, H = 1080;
const CL = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
export const ein = (a: number, b: number, f: number) => interpolate(f, [a, b], [0, 1], {...CL, easing: M.enter});
export const eout = (a: number, b: number, f: number) => interpolate(f, [a, b], [0, 1], {...CL, easing: M.exit});
export const emove = (a: number, b: number, f: number) => interpolate(f, [a, b], [0, 1], {...CL, easing: M.move});
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const TNUM: React.CSSProperties = {fontFeatureSettings: "'tnum' 1", fontVariantNumeric: 'tabular-nums'};
export const HEAD = `'${font.head}', 'Helvetica', sans-serif`, BODY = `'${font.body}', 'Helvetica', sans-serif`, DEVA = `'${font.deva}', sans-serif`;
const LAND = feature(land50 as any, (land50 as any).objects.land) as any;

// ---------- fonts ----------
export const Fonts: React.FC = () => {
  const [h] = useState(() => delayRender('st-fonts'));
  useEffect(() => {
    const f = (n: string) => staticFile('fonts/' + n);
    const css = [
      ...['500', '600', '700'].map((w) => `@font-face{font-family:'${font.head}';font-weight:${w};src:url(${f(`inter-latin-${w}-normal.woff2`)}) format('woff2');}`),
      ...['500', '600'].map((w) => `@font-face{font-family:'${font.body}';font-weight:${w};src:url(${f(`switzer-${w}.woff2`)}) format('woff2');}`),
      ...['600', '700'].map((w) => `@font-face{font-family:'${font.deva}';font-weight:${w};src:url(${f(`mukta-devanagari-${w}-normal.woff2`)}) format('woff2');}`),
    ];
    const st = document.createElement('style'); st.innerHTML = css.join('\n'); document.head.appendChild(st);
    Promise.all([`700 40px '${font.head}'`, `600 40px '${font.head}'`, `500 40px '${font.head}'`, `500 40px '${font.body}'`, `600 40px '${font.body}'`].map((x) => document.fonts.load(x)))
      .then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
  return null;
};

// ---------- IGRF-14 field data (tools/st01/igrf_field.py) ----------
type Year = {min: [number, number, number]; area26k_frac: number; rings: Record<string, number[][][]>; local_minima: number[][]; grid?: number[]};
export type Field = {step: number; lat0: number; lon0: number; nlat: number; nlon: number; years: Record<string, Year>};
let FIELD: Field | null = null; let FP: Promise<Field> | null = null;
export const useField = (): Field | null => {
  const [d, setD] = useState<Field | null>(FIELD);
  const [h] = useState(() => (FIELD ? null : delayRender('field')));
  useEffect(() => {
    if (FIELD) return;
    FP = FP || fetch(staticFile('st01/field.json')).then((r) => r.json());
    FP.then((j) => { FIELD = j; setD(j); if (h !== null) continueRender(h); });
  }, [h]);
  return d;
};
export const sample = (fd: Field, g: number[], lon: number, lat: number) => {
  const fy = Math.max(0, Math.min(fd.nlat - 1.001, (lat - fd.lat0) / fd.step));
  let fx = (lon - fd.lon0) / fd.step; fx = ((fx % fd.nlon) + fd.nlon) % fd.nlon;
  const y0 = Math.floor(fy), x0 = Math.floor(fx), ty = fy - y0, tx = fx - x0, x1 = (x0 + 1) % fd.nlon;
  const a = g[y0 * fd.nlon + x0], b = g[y0 * fd.nlon + x1], c = g[(y0 + 1) * fd.nlon + x0], e = g[(y0 + 1) * fd.nlon + x1];
  return lerp(lerp(a, b, tx), lerp(c, e, tx), ty);
};
// strong field → dark teal room; weak → teal → gold → coral (always labelled, never colour alone)
const STOPS: [number, [number, number, number]][] = [[21500, [255, 107, 90]], [24000, [245, 200, 76]], [29000, [24, 188, 163]], [38000, [12, 84, 92]], [50000, [9, 46, 58]], [66000, [5, 24, 30]]];
export const ramp = (v: number): [number, number, number] => {
  if (v <= STOPS[0][0]) return STOPS[0][1];
  for (let i = 1; i < STOPS.length; i++) if (v <= STOPS[i][0]) {
    const t = (v - STOPS[i - 1][0]) / (STOPS[i][0] - STOPS[i - 1][0]); const p = STOPS[i - 1][1], q = STOPS[i][1];
    return [lerp(p[0], q[0], t), lerp(p[1], q[1], t), lerp(p[2], q[2], t)];
  }
  return STOPS[STOPS.length - 1][1];
};

// raster of the field drawn through any d3 projection (inverse per pixel, half resolution)
export const FieldRaster: React.FC<{proj: GeoProjection; w: number; h: number; yearMix: number; clip?: (x: number, y: number) => number; alpha?: number}> = ({proj, w, h, yearMix, clip, alpha = 1}) => {
  const ref = useRef<HTMLCanvasElement>(null); const fd = useField(); const k = 0.5;
  useEffect(() => {
    const cv = ref.current; if (!cv || !fd) return;
    const cw = Math.round(w * k), ch = Math.round(h * k); cv.width = cw; cv.height = ch;
    const ctx = cv.getContext('2d')!; const img = ctx.createImageData(cw, ch);
    const g0 = fd.years['2014'].grid!, g1 = fd.years['2025'].grid!;
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
      const X = x / k, Y = y / k; const sh = clip ? clip(X, Y) : 1; if (sh <= 0) continue;
      const ll = proj.invert!([X, Y]); if (!ll || isNaN(ll[0])) continue;
      const v = lerp(sample(fd, g0, ll[0], ll[1]), sample(fd, g1, ll[0], ll[1]), yearMix);
      const [r, gg, b] = ramp(v); const i = (y * cw + x) * 4;
      img.data[i] = r * sh; img.data[i + 1] = gg * sh; img.data[i + 2] = b * sh; img.data[i + 3] = 255 * alpha;
    }
    ctx.putImageData(img, 0, 0);
  });
  return <canvas ref={ref} style={{position: 'absolute', left: 0, top: 0, width: w, height: h}} />;
};

// ---------- globe hero (orthographic, field draped, land + graticule, atmosphere) ----------
export const Globe: React.FC<{cx: number; cy: number; r: number; rot: [number, number]; yearMix?: number; field?: number; rings?: string[]; ringYear?: string; children?: (p: GeoProjection) => React.ReactNode}> = ({cx, cy, r, rot, yearMix = 1, field = 1, rings = [], ringYear = '2025', children}) => {
  const fd = useField();
  const proj = geoOrthographic().scale(r).translate([cx, cy]).rotate([rot[0], rot[1]]).clipAngle(90);
  const path = geoPath(proj);
  const shade = (x: number, y: number) => { const dx = (x - cx) / r, dy = (y - cy) / r; const d2 = dx * dx + dy * dy; if (d2 > 1) return 0; const z = Math.sqrt(1 - d2); return 0.42 + 0.58 * Math.pow(z, 0.8) * (0.85 + 0.15 * (-dx * 0.5 - dy * 0.6 + 0.6)); };
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: cx - r * 1.35, top: cy - r * 1.35, width: r * 2.7, height: r * 2.7, borderRadius: '50%', background: `radial-gradient(circle, ${C.signalDim} 0%, rgba(24,188,163,0.10) 52%, transparent 70%)`}} />
      <svg width={W} height={H} style={{position: 'absolute'}}><circle cx={cx} cy={cy} r={r} fill={C.bg.raised} /></svg>
      {field > 0 ? <div style={{opacity: field}}><FieldRaster proj={proj} w={W} h={H} yearMix={yearMix} clip={shade} /></div> : null}
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <path d={path(geoGraticule10()) || ''} fill="none" stroke={C.stroke} strokeWidth={1} />
        <path d={path(LAND) || ''} fill="rgba(244,251,248,0.07)" stroke="rgba(244,251,248,0.55)" strokeWidth={1.3} />
        {fd && rings.map((lv) => (fd.years[ringYear].rings[lv] || []).map((seg, i) => (
          <path key={lv + i} d={path({type: 'LineString', coordinates: seg} as any) || ''} fill="none" stroke={lv === '26000' ? C.accent : C.down} strokeWidth={lv === '26000' ? 3 : 2} strokeDasharray={lv === '26000' ? '' : '8 7'} />
        )))}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(24,188,163,0.55)" strokeWidth={2} />
        {children ? children(proj) : null}
      </svg>
    </AbsoluteFill>
  );
};

// ---------- flat regional map (South Atlantic) ----------
export const RegionMap: React.FC<{x: number; y: number; w: number; h: number; ext?: [[number, number], [number, number]]; yearMix?: number; field?: number; children?: (p: GeoProjection) => React.ReactNode}> = ({x, y, w, h, ext = [[-100, -62], [45, 22]], yearMix = 1, field = 1, children}) => {
  const proj = geoEquirectangular().fitExtent([[0, 0], [w, h]], {type: 'MultiPoint', coordinates: [[ext[0][0], ext[0][1]], [ext[1][0], ext[1][1]]]} as any);
  const path = geoPath(proj);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', borderRadius: radius.sm, boxShadow: shadow, border: `1.5px solid ${C.stroke}`}}>
      <div style={{position: 'absolute', inset: 0, background: C.bg.raised}} />
      {field > 0 ? <div style={{position: 'absolute', inset: 0, opacity: field}}><FieldRaster proj={proj} w={w} h={h} yearMix={yearMix} alpha={1} /></div> : null}
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={path(geoGraticule10()) || ''} fill="none" stroke={C.stroke} strokeWidth={1} />
        <path d={path(LAND) || ''} fill="rgba(5,24,30,0.35)" stroke="rgba(244,251,248,0.7)" strokeWidth={1.4} />
        {children ? children(proj) : null}
      </svg>
    </div>
  );
};
export const LAND_GEO = LAND;
export const ringPath = (proj: GeoProjection, seg: number[][]) => geoPath(proj)({type: 'LineString', coordinates: seg} as any) || '';

// ---------- camera, finish, logo ----------
export const Camera: React.FC<{len: number; from?: number; to?: number; children: React.ReactNode}> = ({len, from = 1, to = 1.05, children}) => {
  const f = useCurrentFrame(); const t = Math.min(1, f / Math.max(1, len));
  const s = lerp(from, to, t); const dx = 4 * Math.sin(f / 47), dy = 3 * Math.cos(f / 61);
  return <AbsoluteFill style={{transform: `translate(${dx}px, ${dy}px) scale(${s})`}}>{children}</AbsoluteFill>;
};
export const Room: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at ${38 + 6 * Math.sin(f / 150)}% ${36 + 5 * Math.cos(f / 170)}%, ${C.bg.overlay} 0%, ${C.bg.base} 58%, #020c10 100%)`}} />;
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
  return <span style={{...TNUM, fontFamily: HEAD, fontWeight: 700, fontSize: size, letterSpacing: `${TY.stat.track}em`, color: c, display: 'inline-block', transform: `scale(${pulse})`, transformOrigin: 'left bottom'}}>{s}</span>;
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

// ---------- chapter card ----------
export const ChapterCard: React.FC<{n: number; title: string; total?: number}> = ({n, title, total = 5}) => {
  const f = useCurrentFrame(); const p = ein(0, M.l, f); const sweep = ein(4, 4 + 50, f);
  const cx = 1380, cy = 540, R = 300;
  return (
    <AbsoluteFill>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {[0, 1, 2].map((k) => {
          const rr = R + k * 70; const c = 2 * Math.PI * rr;
          return <ellipse key={k} cx={cx} cy={cy} rx={rr} ry={rr * 0.38} fill="none" stroke={k === 1 ? C.signal : 'rgba(24,188,163,0.35)'} strokeWidth={k === 1 ? 2.5 : 1.5} strokeDasharray={c} strokeDashoffset={c * (1 - sweep)} transform={`rotate(${-18 + k * 8} ${cx} ${cy})`} />;
        })}
      </svg>
      <div style={{position: 'absolute', inset: 0, opacity: p}}><Globe cx={cx} cy={cy} r={150} rot={[40 - f * 0.25, 20]} rings={['26000']} /></div>
      <div style={{position: 'absolute', left: space.margin, top: 330, fontFamily: HEAD, fontWeight: 700, fontSize: 150, color: C.accent, ...TNUM, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, letterSpacing: '-0.04em'}}>{String(n).padStart(2, '0')}</div>
      <Headline t={title} x={space.margin} y={520} w={960} size={TY.head.size} d={6} />
      <div style={{position: 'absolute', left: space.margin, top: 760, display: 'flex', gap: 14, opacity: ein(14, 14 + M.m, f)}}>
        {Array.from({length: total}).map((_, i) => <div key={i} style={{width: i + 1 === n ? 56 : 18, height: 6, borderRadius: 3, background: i + 1 === n ? C.accent : i + 1 < n ? C.signal : C.stroke}} />)}
      </div>
    </AbsoluteFill>
  );
};

// ---------- evidence: journal / agency page ----------
export const DocCard: React.FC<{x?: number; y?: number; w?: number; d?: number; journal: string; meta: string; title: string; lines: string[]; hi: number[]; hiAt?: number; hiAts?: number[]}> = ({x = 980, y = 170, w = 760, d = 0, journal, meta, title, lines, hi, hiAt = 24, hiAts}) => {
  const f = useCurrentFrame(); const p = ein(d, d + M.l, f); const hp = ein(d + hiAt, d + hiAt + M.m, f);
  const tilt = lerp(-9, -2.5, p);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, perspective: 1600}}>
      <div style={{background: C.paper, borderRadius: 6, padding: '44px 48px', boxShadow: shadow, transform: `rotateY(${tilt * 1.4}deg) rotateZ(${tilt * 0.25}deg) translateY(${(1 - p) * 60}px)`, opacity: p, transformOrigin: 'left center'}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 22, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#2A6F66'}}>{journal}</div>
        <div style={{fontFamily: BODY, fontWeight: 500, fontSize: 20, color: '#5B6B68', marginTop: 6}}>{meta}</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, lineHeight: 1.15, color: '#0B1D1F', marginTop: 22, letterSpacing: '-0.01em'}}>{title}</div>
        <div style={{height: 2, background: '#C9D4D1', margin: '24px 0'}} />
        {lines.map((l, i) => (
          <div key={i} style={{position: 'relative', fontFamily: BODY, fontWeight: 500, fontSize: 27, lineHeight: 1.45, color: hi.includes(i) ? '#0B1D1F' : '#7C8A87', marginBottom: 4}}>
            {hi.includes(i) ? <span style={{position: 'absolute', left: -6, right: lerp(100, -6, hiAts ? ein(hiAts[hi.indexOf(i)], hiAts[hi.indexOf(i)] + M.m, f) : hp) + '%', top: 4, bottom: 2, background: C.highlighter, borderRadius: 3}} /> : null}
            <span style={{position: 'relative'}}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- altitude ladder (km above the surface) ----------
export const AltitudeLadder: React.FC<{x?: number; y?: number; h?: number; w?: number; d?: number; maxKm?: number; items: {km: number; label: string; hot?: boolean}[]; band?: [number, number]}> = ({x = 980, y = 150, h = 760, w = 780, d = 0, maxKm = 800, items, band}) => {
  const f = useCurrentFrame(); const yk = (km: number) => y + h - (km / maxKm) * h; const axis = ein(d, d + 10, f);
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
      {band ? (() => {
        // belt lower edge: high above orbit at the sides, sagging to band[0] over the South Atlantic (middle)
        const g = ein(d + 6, d + 6 + M.l, f); const N = 60; const sm = (t: number) => t * t * (3 - 2 * t);
        const edge = (t: number) => { const u = t < 0.22 ? sm(t / 0.22) : t > 0.78 ? sm((1 - t) / 0.22) : 1; return band[1] + 60 - (band[1] + 60 - (band[1] - (band[1] - band[0]) * g)) * u; };
        const pts = Array.from({length: N + 1}, (_, i) => { const t = i / N; return [x + t * w, Math.max(y - 20, yk(edge(t)))] as [number, number]; });
        const dd = `M${x},${y - 20} ` + pts.map(([a, b]) => `L${a},${b}`).join(' ') + ` L${x + w},${y - 20} Z`;
        return (<g>
          <path d={dd} fill={C.down} opacity={0.18} />
          <path d={pts.map(([a, b], i) => `${i ? 'L' : 'M'}${a},${b}`).join(' ')} fill="none" stroke={C.down} strokeWidth={3} opacity={0.9} />
          <g opacity={ein(d + 20, d + 34, f)}>
            <rect x={x} y={y - 74} width={34} height={14} rx={3} fill={C.down} opacity={0.5} />
            <text x={x + 48} y={y - 60} fontFamily={HEAD} fontWeight={600} fontSize={26} fill={C.down}>INNER RADIATION BELT · DIPS TO ~{band[0]} KM</text>
            <text x={x + w / 2} y={y + h + 40} textAnchor="middle" fontFamily={HEAD} fontWeight={600} fontSize={24} fill={C.accent}>OVER THE SOUTH ATLANTIC</text>
            <text x={x + w} y={y + h + 40} textAnchor="end" fontFamily={HEAD} fontWeight={600} fontSize={24} fill={C.ink.tertiary}>ELSEWHERE</text>
          </g>
        </g>);
      })() : null}
      <line x1={x} y1={y + h} x2={x + w * axis} y2={y + h} stroke={C.ink.secondary} strokeWidth={2} />
      <text x={x} y={y + h + 40} fontFamily={HEAD} fontWeight={600} fontSize={24} fill={C.ink.tertiary} opacity={axis}>ELSEWHERE</text>
      {[0, 200, 400, 600, 800].filter((k) => k <= maxKm).map((k) => (
        <g key={k} opacity={axis * 0.9}>
          <line x1={x} y1={yk(k)} x2={x + w} y2={yk(k)} stroke={C.stroke} strokeWidth={1} />
          <text x={x - 16} y={yk(k) + 8} textAnchor="end" fontFamily={HEAD} fontWeight={500} fontSize={24} fill={C.ink.tertiary} style={TNUM}>{k} km</text>
        </g>
      ))}
      {items.map((it, i) => {
        const p = ein(d + 10 + i * 6, d + 10 + i * 6 + M.m, f); const yy = yk(it.km * p); const xx = x + w * 0.36 + i * ((w * 0.28) / Math.max(1, items.length - 1));
        return (
          <g key={i}>
            <line x1={xx} y1={y + h} x2={xx} y2={yy} stroke={it.hot ? C.accent : C.signal} strokeWidth={3} strokeDasharray="2 8" strokeLinecap="round" />
            <circle cx={xx} cy={yy} r={14} fill={it.hot ? C.accent : C.signal} />
            <circle cx={xx} cy={yy} r={24 + 4 * Math.sin(f / 8 + i)} fill="none" stroke={it.hot ? C.accentDim : C.signalDim} strokeWidth={2} />
            <text x={xx} y={yy - 44} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={34} fill={C.ink.primary} opacity={p} style={TNUM}>{Math.round(it.km * p)} km</text>
            <text x={xx} y={yy - 84} textAnchor="middle" fontFamily={BODY} fontWeight={600} fontSize={28} fill={it.hot ? C.accent : C.ink.secondary} opacity={p}>{it.label}</text>
          </g>
        );
      })}
    </svg>
  );
};

// ---------- legend for the field colour ramp (colour is never the only cue) ----------
export const FieldLegend: React.FC<{x: number; y: number; w?: number; d?: number}> = ({x, y, w = 520, d = 0}) => {
  const f = useCurrentFrame(); const p = ein(d, d + M.m, f);
  const vals = [22000, 26000, 30000, 40000, 50000, 60000];
  const grad = `linear-gradient(90deg, ${Array.from({length: 24}).map((_, i) => { const v = 22000 + (i / 23) * 38000; const [r, g, b] = ramp(v); return `rgb(${r|0},${g|0},${b|0})`; }).join(',')})`;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p}}>
      <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 22, letterSpacing: '0.08em', color: C.ink.tertiary, marginBottom: 10}}>FIELD STRENGTH AT THE SURFACE (nT)</div>
      <div style={{height: 14, borderRadius: 7, background: grad, border: `1px solid ${C.stroke}`}} />
      <div style={{position: 'relative', height: 30, marginTop: 6}}>
        {vals.map((v) => <div key={v} style={{position: 'absolute', left: ((v - 22000) / 38000) * w, transform: 'translateX(-50%)', fontFamily: HEAD, fontWeight: 500, fontSize: 20, color: C.ink.tertiary, ...TNUM}}>{(v / 1000).toFixed(0)}k</div>)}
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: BODY, fontWeight: 600, fontSize: 22, color: C.ink.secondary, marginTop: 2}}><span style={{color: C.down}}>weaker</span><span>stronger</span></div>
    </div>
  );
};
