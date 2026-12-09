// Science Today ep02 — real EGM2008 geoid height (NGA, via PROJ-data grid) as a globe and a flat map.
// public/st02/geoid.json: {region: 0.25° grid lon 20..140 / lat 40..-50, global: 1° grid}. Values in metres above the WGS84 ellipsoid.
import React, {useEffect, useRef, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {geoOrthographic, geoEquirectangular, geoPath, geoGraticule10, GeoProjection} from 'd3-geo';
import {color as C, radius, shadow} from '../brand/science-today';
import {W, H, LAND_GEO, HEAD, BODY, TNUM, ein} from '../st01/kit';

export type Grid = {lat0: number; lon0: number; step: number; nlat: number; nlon: number; min: number; max: number; z: number[]};
export type Geoid = {min: number; min_lat: number; min_lon: number; max: number; region: Grid; global: Grid};
let GEOID: Geoid | null = null; let GP: Promise<Geoid> | null = null;
export const useGeoid = (): Geoid | null => {
  const [d, setD] = useState<Geoid | null>(GEOID);
  const [h] = useState(() => (GEOID ? null : delayRender('geoid')));
  useEffect(() => {
    if (GEOID) return;
    GP = GP || fetch(staticFile('st02/geoid.json')).then((r) => r.json());
    GP.then((j) => { GEOID = j; setD(j); if (h !== null) continueRender(h); });
  }, [h]);
  return d;
};

const bil = (g: Grid, lon: number, lat: number): number | null => {
  const fx = (lon - g.lon0) / g.step, fy = (g.lat0 - lat) / g.step;
  if (fx < 0 || fy < 0 || fx > g.nlon - 1.001 || fy > g.nlat - 1.001) return null;
  const x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0; const i = y0 * g.nlon + x0;
  const a = g.z[i], b = g.z[i + 1], c = g.z[i + g.nlon], d = g.z[i + g.nlon + 1];
  return (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
};
export const sampleGeoid = (gd: Geoid, lon: number, lat: number): number => {
  const l = ((lon + 540) % 360) - 180;
  const r = bil(gd.region, l, lat); if (r !== null) return r;
  const g = gd.global; const fx = ((l - g.lon0) / g.step + g.nlon) % g.nlon; const fy = Math.max(0, Math.min(g.nlat - 1.001, (g.lat0 - lat) / g.step));
  const x0 = Math.floor(fx), x1 = (x0 + 1) % g.nlon, y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
  const z = (x: number, y: number) => g.z[y * g.nlon + x];
  return (z(x0, y0) * (1 - tx) + z(x1, y0) * tx) * (1 - ty) + (z(x0, y0 + 1) * (1 - tx) + z(x1, y0 + 1) * tx) * ty;
};

// diverging ramp: deep indigo (low) → blue → room colour (0) → olive → gold (high)
const STOPS: [number, number[]][] = [[-107, [48, 36, 150]], [-80, [40, 70, 205]], [-45, [34, 140, 215]], [-15, [24, 150, 160]], [0, [14, 62, 72]], [20, [110, 120, 70]], [45, [225, 165, 55]], [86, [255, 232, 150]]];
export const ramp = (v: number): [number, number, number] => {
  if (v <= STOPS[0][0]) return STOPS[0][1] as any; if (v >= STOPS[STOPS.length - 1][0]) return STOPS[STOPS.length - 1][1] as any;
  for (let i = 1; i < STOPS.length; i++) if (v <= STOPS[i][0]) { const [a, ca] = STOPS[i - 1], [b, cb] = STOPS[i]; const t = (v - a) / (b - a); return [ca[0] + (cb[0] - ca[0]) * t, ca[1] + (cb[1] - ca[1]) * t, ca[2] + (cb[2] - ca[2]) * t]; }
  return [0, 0, 0];
};

export const GeoidRaster: React.FC<{proj: GeoProjection; w: number; h: number; clip?: (x: number, y: number) => number; alpha?: number; bands?: boolean; flat?: boolean}> = ({proj, w, h, clip, alpha = 1, bands = true, flat = false}) => {
  const ref = useRef<HTMLCanvasElement>(null); const gd = useGeoid(); const k = 0.5;
  useEffect(() => {
    const cv = ref.current; if (!cv || !gd) return;
    const cw = Math.round(w * k), ch = Math.round(h * k); cv.width = cw; cv.height = ch;
    const ctx = cv.getContext('2d')!; const img = ctx.createImageData(cw, ch);
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
      const X = x / k, Y = y / k; const sh = clip ? clip(X, Y) : 1; if (sh <= 0) continue;
      const ll = proj.invert!([X, Y]); if (!ll || isNaN(ll[0]) || (flat && (Math.abs(ll[1]) > 89))) continue;
      const v = sampleGeoid(gd, ll[0], ll[1]); const [r, g, b] = ramp(v);
      let dim = 1; if (bands) { const fr = ((v / 10) % 1 + 1) % 1; if (fr < 0.07) dim = 0.7; }
      const i = (y * cw + x) * 4; img.data[i] = r * sh * dim; img.data[i + 1] = g * sh * dim; img.data[i + 2] = b * sh * dim; img.data[i + 3] = 255 * alpha;
    }
    ctx.putImageData(img, 0, 0);
  });
  return <canvas ref={ref} style={{position: 'absolute', left: 0, top: 0, width: w, height: h}} />;
};

export const GeoidGlobe: React.FC<{cx: number; cy: number; r: number; rot: [number, number]; field?: number; children?: (p: GeoProjection) => React.ReactNode}> = ({cx, cy, r, rot, field = 1, children}) => {
  const proj = geoOrthographic().scale(r).translate([cx, cy]).rotate([rot[0], rot[1]]).clipAngle(90); const path = geoPath(proj);
  const shade = (x: number, y: number) => { const dx = (x - cx) / r, dy = (y - cy) / r; const d2 = dx * dx + dy * dy; if (d2 > 1) return 0; const z = Math.sqrt(1 - d2); return 0.45 + 0.55 * Math.pow(z, 0.8) * (0.85 + 0.15 * (-dx * 0.5 - dy * 0.6 + 0.6)); };
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: cx - r * 1.35, top: cy - r * 1.35, width: r * 2.7, height: r * 2.7, borderRadius: '50%', background: 'radial-gradient(circle, rgba(40,90,205,0.30) 0%, rgba(24,188,163,0.08) 52%, transparent 70%)'}} />
      <svg width={W} height={H} style={{position: 'absolute'}}><circle cx={cx} cy={cy} r={r} fill={C.bg.raised} /></svg>
      {field > 0 ? <div style={{opacity: field}}><GeoidRaster proj={proj} w={W} h={H} clip={shade} /></div> : null}
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <path d={path(geoGraticule10()) || ''} fill="none" stroke={C.stroke} strokeWidth={1} />
        <path d={path(LAND_GEO) || ''} fill="rgba(244,251,248,0.10)" stroke="rgba(244,251,248,0.6)" strokeWidth={1.4} />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(120,160,255,0.55)" strokeWidth={2} />
        {children ? children(proj) : null}
      </svg>
    </AbsoluteFill>
  );
};

export const EXT_IO: [[number, number], [number, number]] = [[40, -32], [115, 28]];
export const GeoidMap: React.FC<{x: number; y: number; w: number; h: number; ext?: [[number, number], [number, number]]; field?: number; bands?: boolean; children?: (p: GeoProjection) => React.ReactNode}> = ({x, y, w, h, ext = EXT_IO, field = 1, bands = true, children}) => {
  const proj = geoEquirectangular().fitExtent([[0, 0], [w, h]], {type: 'MultiPoint', coordinates: [[ext[0][0], ext[0][1]], [ext[1][0], ext[1][1]]]} as any); const path = geoPath(proj);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', borderRadius: radius.sm, boxShadow: shadow, border: `1.5px solid ${C.stroke}`}}>
      <div style={{position: 'absolute', inset: 0, background: C.bg.raised}} />
      {field > 0 ? <div style={{position: 'absolute', inset: 0, opacity: field}}><GeoidRaster proj={proj} w={w} h={h} bands={bands} flat /></div> : null}
      <svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
        <path d={path(geoGraticule10()) || ''} fill="none" stroke="rgba(143,176,255,0.35)" strokeWidth={1.2} />
        <path d={path(LAND_GEO) || ''} fill="rgba(70,110,125,0.40)" stroke="rgba(244,251,248,0.95)" strokeWidth={2.4} />
        {children ? children(proj) : null}
      </svg>
    </div>
  );
};

// vertical legend: metres above/below the reference ellipsoid
export const GeoidLegend: React.FC<{x: number; y: number; d?: number; h?: number}> = ({x, y, d = 0, h = 360}) => {
  const f = useCurrentFrame(); const p = ein(d, d + 20, f);
  const stops = Array.from({length: 24}, (_, i) => { const v = 86 - (i / 23) * (86 + 107); const [r, g, b] = ramp(v); return `rgb(${r | 0},${g | 0},${b | 0})`; });
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: p, display: 'flex', gap: 14, fontFamily: BODY, fontWeight: 600, fontSize: 24, color: C.ink.secondary, ...TNUM}}>
      <div style={{width: 22, height: h, borderRadius: 6, background: `linear-gradient(180deg, ${stops.join(',')})`, border: `1px solid ${C.stroke}`}} />
      <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: h}}><span>+85 m</span><span>0</span><span style={{color: '#9db4ff'}}>−107 m</span></div>
      <div style={{alignSelf: 'flex-end', width: 190, fontSize: 20, lineHeight: 1.25, color: C.ink.tertiary}}>Geoid height above the WGS84 ellipsoid</div>
    </div>
  );
};
export const KK: [number, number] = [77.54, 8.08]; // Kanyakumari
