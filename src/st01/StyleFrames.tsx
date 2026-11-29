// G3 style frames for Science Today (cold open, chapter card, stat, chart, evidence, map).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {geoOrthographic} from 'd3-geo';
import {color as C, space, type as TY} from '../brand/science-today';
import {Fonts, Room, Camera, Finish, LogoBug, Globe, RegionMap, Kicker, Headline, Body, SourceTag, BigStat, RingCallout, ChapterCard, DocCard, AltitudeLadder, FieldLegend, useField, ringPath, ein, HEAD, BODY, TNUM, W, H} from './kit';

const Orbit: React.FC<{cx: number; cy: number; rx: number; ry: number; rot: number; d?: number; label?: string; phase?: number}> = ({cx, cy, rx, ry, rot, d = 0, label, phase = 0}) => {
  const f = useCurrentFrame(); const p = ein(d, d + 40, f); const c = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2);
  const a = (f / 90) * Math.PI * 2 * 0.35 + 0.6 + phase * Math.PI * 2; const sx = cx + rx * Math.cos(a), sy = cy + ry * Math.sin(a);
  const r = (rot * Math.PI) / 180; const X = cx + (sx - cx) * Math.cos(r) - (sy - cy) * Math.sin(r), Y = cy + (sx - cx) * Math.sin(r) + (sy - cy) * Math.cos(r);
  return (
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={C.signal} strokeWidth={2} strokeDasharray={c} strokeDashoffset={c * (1 - p)} transform={`rotate(${rot} ${cx} ${cy})`} opacity={0.8} />
      <g opacity={p}><circle cx={X} cy={Y} r={9} fill={C.ink.primary} /><circle cx={X} cy={Y} r={18} fill="none" stroke={C.ink.secondary} strokeWidth={1.5} />
        {label ? <text x={X + 26} y={Y + 8} fontFamily={HEAD} fontWeight={600} fontSize={24} fill={C.ink.primary}>{label}</text> : null}</g>
    </svg>
  );
};

const Frame0: React.FC = () => {
  const fd = useField(); const f = useCurrentFrame();
  const cx = 1250, cy = 560, r = 400, rot: [number, number] = [38 - f * 0.04, 22];
  return (
    <>
      <Camera len={150}>
        <Globe cx={cx} cy={cy} r={r} rot={rot} rings={['26000']} ringYear="2025">
          {(p) => { const m = fd?.years['2025'].min; const xy = m ? p([m[0], m[1]]) : null; return xy ? <circle cx={xy[0]} cy={xy[1]} r={7} fill={C.ink.primary} /> : null; }}
        </Globe>
        <Orbit cx={cx} cy={cy} rx={r + 120} ry={150} rot={-14} d={10} label="Hubble" phase={0.45} />
      </Camera>
      {fd ? (() => { const p = geoOrthographic().scale(r).translate([cx, cy]).rotate(rot); const m = fd.years['2025'].min; const xy = p([m[0], m[1]])!; return <RingCallout x={xy[0]} y={xy[1]} r={58} d={30} label="22,094 nT" sub="weakest point, 2025" side="right" />; })() : null}
      <Kicker t="Science Today · Earth" y={150} />
      <Headline t="A growing dent in Earth's magnetic shield" y={210} w={760} size={TY.head.size} hi={[2, 3]} d={4} />
      <Body t="Since 2014 it has grown by nearly half the size of continental Europe." y={560} w={560} d={20} />
      <FieldLegend x={space.margin} y={820} d={26} />
      <SourceTag t="ESA Swarm · Finlay et al. 2025 · map: IGRF-14 model (IAGA)" y={H - 60} d={30} />
    </>
  );
};

const Frame1: React.FC = () => <ChapterCard n={1} title="The dent in the shield" />;

const Frame2: React.FC = () => {
  const f = useCurrentFrame(); const bw = 640;
  const bar = (v: number, max: number, y: number, label: string, hot: boolean, d: number) => {
    const p = ein(d, d + 30, f);
    return (
      <div style={{position: 'absolute', left: 980, top: y}}>
        <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 30, color: hot ? C.accent : C.ink.secondary, marginBottom: 12}}>{label}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{width: (bw * v * p) / max, height: 54, borderRadius: 6, background: hot ? C.down : C.signal, opacity: hot ? 1 : 0.55}} />
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.ink.primary, ...TNUM, opacity: p}}>{v > 50000 ? '> ' : ''}{Math.round(v * p).toLocaleString('en-US')} nT</div>
        </div>
      </div>
    );
  };
  return (
    <>
      <Kicker t="Chapter 1 · The dent in the shield" y={150} />
      <BigStat v={22094} unit="nT" label="Field strength at its weakest point, 2025" y={300} d={6} size={220} />
      {bar(22094, 60000, 360, 'South Atlantic Anomaly · minimum', true, 20)}
      {bar(57000, 60000, 560, 'Over northern Canada · strong-field region', false, 28)}
      <div style={{position: 'absolute', left: 980, top: 760, width: 820, height: 2, background: C.stroke}} />
      <div style={{position: 'absolute', left: 980, top: 780, fontFamily: BODY, fontWeight: 500, fontSize: 26, color: C.ink.tertiary}}>Bars start at zero · same scale</div>
      <SourceTag t="Finlay et al. 2025, Phys. Earth Planet. Inter. (ESA Swarm), via Eos" d={30} />
    </>
  );
};

const Frame3: React.FC = () => (
  <>
    <Kicker t="Chapter 2 · Where radiation touches orbit" y={150} />
    <Headline t="The radiation belt sags into orbit" y={210} w={760} size={84} hi={[3]} d={2} />
    <Body t="Over the South Atlantic the inner Van Allen belt comes down to about 200 km — right through the orbits of telescopes and the space station." y={600} w={680} d={16} />
    <AltitudeLadder items={[{km: 420, label: 'ISS'}, {km: 650, label: 'AstroSat', hot: true}]} band={[200, 800]} maxKm={800} d={6} y={290} h={620} />
    <SourceTag t="NASA; HEASARC (AstroSat 650 km, 6°); NASA ISS facts" d={30} />
  </>
);

const Frame4: React.FC = () => (
  <>
    <Kicker t="Chapter 3 · The myth" y={150} />
    <Headline t="At cruising altitude, nothing extra" y={210} w={780} size={84} hi={[3, 4]} d={2} />
    <Body t="A 2023 flight straight through the anomaly at 13 km found no rise in radiation. The atmosphere soaks up the protons first." y={600} w={700} d={16} />
    <DocCard d={8} journal="Scientific Reports" meta="Meier et al. · 2023 · 13:9348 · doi.org/10.1038/s41598-023-36190-5"
      title="Impact of the South Atlantic Anomaly on radiation exposure at flight altitudes during solar minimum"
      lines={['… an altitude of 13 km in a unique', 'flight mission—Atlantic Kiss.', 'No indication of increased radiation', 'exposure was found.']} hi={[2, 3]} hiAt={30} />
    <SourceTag t="Meier et al. 2023, Scientific Reports 13:9348" d={30} />
  </>
);

const Frame5: React.FC = () => {
  const fd = useField(); const f = useCurrentFrame(); const p = ein(10, 60, f);
  const pins: [number, number, string, number][] = [[-43.2, -22.9, 'Rio de Janeiro', 1], [18.42, -33.92, 'Cape Town', 2], [-5.72, -15.95, 'Saint Helena', 1]];
  return (
    <>
      <RegionMap x={space.margin} y={150} w={1150} h={780} yearMix={1} ext={[[-95, -62], [40, 12]]}>
        {(proj) => fd ? (
          <g>
            {(fd.years['2014'].rings['26000'] || []).map((s, i) => <path key={'a' + i} d={ringPath(proj, s)} fill="none" stroke={C.ink.primary} strokeWidth={2.5} strokeDasharray="10 8" opacity={0.85} />)}
            {(fd.years['2025'].rings['26000'] || []).map((s, i) => { const d = ringPath(proj, s); return <path key={'b' + i} d={d} fill="none" stroke={C.accent} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />; })}
            {Object.keys(fd.years).map((y) => { const m = fd.years[y].min; const xy = proj([m[0], m[1]])!; return <circle key={y} cx={xy[0]} cy={xy[1]} r={y === '2025' ? 9 : 4} fill={y === '2025' ? C.accent : C.ink.secondary} />; })}
            {pins.map(([lo, la, t, side]) => { const xy = proj([lo, la])!; const lx = side === 2 ? xy[0] + 10 : xy[0] + 14; const ly = side === 2 ? xy[1] - 62 : xy[1] + 8; return <g key={t}><circle cx={xy[0]} cy={xy[1]} r={7} fill={C.ink.primary} stroke={C.bg.base} strokeWidth={2} />{side === 2 ? <line x1={xy[0]} y1={xy[1] - 8} x2={xy[0]} y2={xy[1] - 54} stroke={C.ink.primary} strokeWidth={1.5} /> : null}<text x={lx} y={ly} fontFamily={HEAD} fontWeight={600} fontSize={26} fill={C.ink.primary} paintOrder="stroke" stroke={C.bg.base} strokeWidth={5} strokeOpacity={0.55}>{t}</text></g>; })}
          </g>
        ) : null}
      </RegionMap>
      <Kicker t="Growing and splitting" x={1340} y={170} />
      <Headline t="The weak zone keeps growing" x={1340} y={230} w={480} size={72} hi={[3]} d={2} />
      <div style={{position: 'absolute', left: 1340, top: 520, fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.ink.secondary, lineHeight: 1.6}}>
        <div><span style={{display: 'inline-block', width: 40, borderTop: `3px dashed ${C.ink.primary}`, marginRight: 14, verticalAlign: 'middle'}} />2014 · edge at 26,000 nT</div>
        <div><span style={{display: 'inline-block', width: 40, borderTop: `4px solid ${C.accent}`, marginRight: 14, verticalAlign: 'middle'}} />2025 · edge at 26,000 nT</div>
        <div style={{marginTop: 10}}>● weakest point, 2014 → 2025</div>
      </div>
      <FieldLegend x={1340} y={760} w={440} d={10} />
      <SourceTag t="IGRF-14 model (IAGA), surface field; ESA Swarm" d={20} />
    </>
  );
};

const FRAMES = [Frame0, Frame1, Frame2, Frame3, Frame4, Frame5];
export const StyleFrame: React.FC<{k: number}> = ({k}) => {
  const F = FRAMES[k] || Frame0;
  return (
    <AbsoluteFill style={{background: C.bg.base}}>
      <Fonts />
      <Room />
      <F />
      <LogoBug />
      <Finish />
    </AbsoluteFill>
  );
};
