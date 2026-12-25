import React from 'react';
import {geoMercator, geoPath, geoOrthographic, geoGraticule10} from 'd3-geo';
import region from '../../public/st04/region.json';
import world from '../../public/st04/world.json';
import {C} from './kit';

export const SRI: [number, number] = [80.2, 13.7];
export const KULA: [number, number] = [78.06, 8.38];
export const KOUROU: [number, number] = [-52.65, 5.23];
export const CANAV: [number, number] = [-80.6, 28.5];

const feats = (region as any).features as any[];
export const IndiaMap: React.FC<{w: number; h: number; center?: [number, number]; scale?: number; fill?: string; hi?: string; children?: (p: (c: [number, number]) => [number, number]) => React.ReactNode; draw?: number; labels?: boolean}> = ({w, h, center = [82, 21], scale = 1, fill = 'rgba(90,140,220,0.16)', children, draw = 1, labels = false}) => {
  const proj = React.useMemo(() => geoMercator().center(center).scale(scale * 1000).translate([w / 2, h / 2]), [w, h, center[0], center[1], scale]);
  const gp = React.useMemo(() => geoPath(proj), [proj]);
  const P = (c: [number, number]) => proj(c) as [number, number];
  return (
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="indiaFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b7bd8" stopOpacity="0.55" /><stop offset="1" stopColor="#1a3f86" stopOpacity="0.55" /></linearGradient>
        <filter id="glw"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      {feats.filter((f) => f.properties.name !== 'India').map((f, i) => <path key={i} d={gp(f) || ''} fill="rgba(120,150,200,0.07)" stroke="rgba(160,190,235,0.22)" strokeWidth={1.2} />)}
      {feats.filter((f) => f.properties.name === 'India').map((f, i) => <path key={'i' + i} d={gp(f) || ''} fill="url(#indiaFill)" stroke={C.teal} strokeWidth={2.2} filter="url(#glw)" opacity={draw} />)}
      {children && children(P)}
    </svg>
  );
};

export const worldFeats = (world as any).features as any[];
export const Globe: React.FC<{size: number; rot: number; tilt?: number; children?: (p: (c: [number, number]) => [number, number] | null) => React.ReactNode; grat?: boolean}> = ({size, rot, tilt = -20, children, grat = true}) => {
  const proj = geoOrthographic().scale(size / 2 - 4).translate([size / 2, size / 2]).rotate([rot, tilt, 0]).clipAngle(90);
  const gp = geoPath(proj);
  return (
    <svg width={size} height={size} style={{overflow: 'visible'}}>
      <defs><radialGradient id="gl" cx="35%" cy="30%"><stop offset="0" stopColor="#2a5aa8" /><stop offset="1" stopColor="#0a1c40" /></radialGradient><radialGradient id="atm" cx="50%" cy="50%" r="50%"><stop offset="0.9" stopColor="rgba(90,170,255,0)" /><stop offset="1" stopColor="rgba(90,170,255,0.5)" /></radialGradient></defs>
      <circle cx={size / 2} cy={size / 2} r={size / 2 - 4} fill="url(#gl)" />
      {grat && <path d={gp(geoGraticule10() as any) || ''} fill="none" stroke="rgba(160,200,255,0.18)" strokeWidth={1} />}
      {worldFeats.map((f, i) => <path key={i} d={gp(f) || ''} fill="rgba(70,170,140,0.55)" stroke="rgba(190,240,225,0.5)" strokeWidth={0.8} />)}
      <circle cx={size / 2} cy={size / 2} r={size / 2 - 4} fill="url(#atm)" />
      {children && children((c) => { const p = proj(c); return p as any; })}
    </svg>
  );
};
