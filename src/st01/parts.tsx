// Science Today ep01 — shared scene parts (cues, clips, labels, orbits). Tokens only, from src/brand/science-today.ts.
import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {GeoProjection, geoDistance} from 'd3-geo';
import {color as C, motion as M, space, radius} from '../brand/science-today';
import {ein, eout, lerp, HEAD, BODY, TNUM, W, H, Field, sample} from './kit';

export type Cues = Record<string, number>;
export type SceneProps = {cues: Cues; dur: number; clip?: string | null};

// progress of a cue (0 before, eased 0→1 over len frames after); missing cue = never
export const cue = (c: Cues, k: string, f: number, len: number = M.m, off = 0) => (c[k] === undefined ? 0 : ein(c[k] + off, c[k] + off + len, f));
export const at = (c: Cues, k: string, fallback = 0) => (c[k] === undefined ? fallback : c[k]);

export const CLIPS: Record<string, string> = {
  ocean_dark: '19302786', ocean_calm: '32760154', rio_copacabana: '18420377', rio_beach: '13326452', capetown_sunset: '5664987',
  capetown_road: '5664969', compass: '1793508', plane_window: '9843125', plane_wing: '3372015', earth_night: '854913',
  earth_sunrise: '8295518', lava_flow: '30401545', lava_close: '13456698',
};

// graded Pexels clip with slow push-in; a scrim keeps type readable
export const ClipLayer: React.FC<{name: string; len: number; scrim?: number; from?: number}> = ({name, len, scrim = 0.55, from = 0}) => {
  const f = useCurrentFrame(); const s = lerp(1.0, 1.06, Math.min(1, f / Math.max(1, len)));
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: C.bg.base}}>
      <AbsoluteFill style={{transform: `scale(${s})`}}>
        <OffthreadVideo src={staticFile(`st01/clips/c${CLIPS[name]}.mp4`)} startFrom={from} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(90deg, rgba(5,24,30,${scrim}) 0%, rgba(5,24,30,${scrim * 0.35}) 55%, rgba(5,24,30,0.05) 100%)`}} />
      <AbsoluteFill style={{background: `linear-gradient(0deg, rgba(5,24,30,${scrim * 0.9}) 0%, transparent 40%)`}} />
    </AbsoluteFill>
  );
};

// glass lower third (kicker + title), enters on d
export const LowerThird: React.FC<{k: string; t: string; d?: number; y?: number}> = ({k, t, d = 6, y = H - 250}) => {
  const f = useCurrentFrame(); const p = ein(d, d + M.m, f); const l = ein(d + 4, d + 4 + M.s, f);
  return (
    <div style={{position: 'absolute', left: space.margin, top: y, opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
      <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 24, letterSpacing: '0.1em', color: C.accent, textTransform: 'uppercase'}}>{k}</div>
      <div style={{marginTop: 8, fontFamily: HEAD, fontWeight: 700, fontSize: 56, color: C.ink.primary, letterSpacing: '-0.01em'}}>{t}</div>
      <div style={{marginTop: 14, width: 220 * l, height: 3, background: C.accent}} />
    </div>
  );
};

// small pill tag
export const Tag: React.FC<{t: string; x: number; y: number; p: number; c?: string; anchor?: 'left' | 'right' | 'center'; size?: number}> = ({t, x, y, p, c = C.ink.primary, anchor = 'left', size = 28}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(${anchor === 'right' ? '-100%' : anchor === 'center' ? '-50%' : '0'}, ${(1 - p) * 12}px)`, opacity: p,
    padding: '10px 18px', borderRadius: radius.pill, background: 'rgba(5,24,30,0.72)', border: `1.5px solid ${C.stroke}`, fontFamily: BODY, fontWeight: 600, fontSize: size, color: c, whiteSpace: 'nowrap', ...TNUM}}>{t}</div>
);

// big centred / left statement with per-word rise
export const Words: React.FC<{t: string; x?: number; y?: number; w?: number; size?: number; d?: number; hi?: number[]; align?: 'left' | 'center'; c?: string}> = ({t, x = space.margin, y = 380, w = 1500, size = 96, d = 0, hi = [], align = 'left', c = C.ink.primary}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: align === 'center' ? (W - w) / 2 : x, top: y, width: w, textAlign: align, fontFamily: HEAD, fontWeight: 700, fontSize: size, lineHeight: 1.04, letterSpacing: '-0.02em', color: c, textWrap: 'balance' as any}}>
      {t.split(' ').map((wd, i) => { const p = ein(d + i * 2, d + i * 2 + M.m, f); return (
        <span key={i} style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', marginRight: '0.26em'}}>
          <span style={{display: 'inline-block', transform: `translateY(${(1 - p) * 40}px)`, opacity: p, filter: `blur(${(1 - p) * 6}px)`, color: hi.includes(i) ? C.accent : undefined}}>{wd}</span>
        </span>); })}
    </div>
  );
};

// ---------- orbits around an orthographic globe ----------
// ground track of a circular orbit: argument of latitude u (deg), inclination i, ascending node raan
export const track = (u: number, inc: number, raan: number): [number, number] => {
  const ur = (u * Math.PI) / 180, ir = (inc * Math.PI) / 180;
  const lat = Math.asin(Math.sin(ir) * Math.sin(ur)); const lon = raan + (Math.atan2(Math.cos(ir) * Math.sin(ur), Math.cos(ur)) * 180) / Math.PI;
  return [((lon + 540) % 360) - 180, (lat * 180) / Math.PI];
};
type OrbitPt = {x: number; y: number; front: boolean; ll: [number, number]};
export const orbitPts = (proj: GeoProjection, cx: number, cy: number, r: number, k: number, inc: number, raan: number, n = 180): OrbitPt[] => {
  const rot = proj.rotate(); const centre: [number, number] = [-rot[0], -rot[1]];
  return Array.from({length: n + 1}, (_, i) => {
    const ll = track((i / n) * 360, inc, raan); const p = proj(ll)!; const x = cx + (p[0] - cx) * k, y = cy + (p[1] - cy) * k;
    const behind = geoDistance(ll, centre) > Math.PI / 2 && Math.hypot(x - cx, y - cy) < r;
    return {x, y, front: !behind, ll};
  });
};
export const satAt = (proj: GeoProjection, cx: number, cy: number, r: number, k: number, inc: number, raan: number, u: number): OrbitPt => {
  const rot = proj.rotate(); const centre: [number, number] = [-rot[0], -rot[1]];
  const ll = track(u, inc, raan); const p = proj(ll)!; const x = cx + (p[0] - cx) * k, y = cy + (p[1] - cy) * k;
  return {x, y, front: !(geoDistance(ll, centre) > Math.PI / 2 && Math.hypot(x - cx, y - cy) < r), ll};
};
// draws an orbit; segments whose ground point lies inside the SAA (< 26,000 nT, 2025) can glow coral
export const OrbitPath: React.FC<{pts: OrbitPt[]; draw?: number; color?: string; width?: number; fd?: Field | null; hot?: number}> = ({pts, draw = 1, color = C.signal, width = 2.5, fd, hot = 0}) => {
  const n = Math.max(1, Math.floor((pts.length - 1) * draw));
  const segs: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[i + 1]; const front = a.front && b.front;
    let inside = false;
    if (fd && hot > 0) { const g = fd.years['2025'].grid!; inside = sample(fd, g, a.ll[0], a.ll[1]) < 26000; }
    segs.push(<line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={inside ? C.down : color} strokeWidth={inside ? width + 2.5 * hot : width} strokeOpacity={front ? (inside ? 1 : 0.85) : 0.22} strokeLinecap="round" />);
  }
  return <g>{segs}</g>;
};
export const Sat: React.FC<{x: number; y: number; front?: boolean; c?: string; label?: string; p?: number; side?: 1 | -1}> = ({x, y, front = true, c = C.ink.primary, label, p = 1, side = 1}) => (
  <g opacity={(front ? 1 : 0.35) * p}>
    <rect x={x - 7} y={y - 7} width={14} height={14} rx={3} fill={c} transform={`rotate(45 ${x} ${y})`} />
    <line x1={x - 22} y1={y} x2={x - 9} y2={y} stroke={c} strokeWidth={4} /><line x1={x + 9} y1={y} x2={x + 22} y2={y} stroke={c} strokeWidth={4} />
    {label ? <text x={x + side * 34} y={y + 9} textAnchor={side > 0 ? 'start' : 'end'} fontFamily={HEAD} fontWeight={700} fontSize={30} fill={C.ink.primary} paintOrder="stroke" stroke={C.bg.base} strokeWidth={6} strokeOpacity={0.5}>{label}</text> : null}
  </g>
);

// soft scene entry/exit so hard cuts land on a settled frame
export const Fade: React.FC<{dur: number; children: React.ReactNode; inF?: number; outF?: number}> = ({dur, children, inF = 6, outF = 0}) => {
  const f = useCurrentFrame(); const o = Math.min(ein(0, inF, f), outF ? 1 - eout(dur - outF, dur, f) : 1);
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};
