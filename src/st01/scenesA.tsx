// Science Today ep01 — globe, map and data scenes (real IGRF-14 data wherever a field is shown).
import React, {useEffect, useRef, useState} from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, delayRender, continueRender} from 'remotion';
import {geoOrthographic, geoEquirectangular, geoPath, geoGraticule10} from 'd3-geo';
import {color as C, motion as M, space, radius, logo} from '../brand/science-today';
import {Globe, RegionMap, ringPath, useField, Camera, Kicker, Headline, Body, SourceTag, RingCallout, FieldLegend, Odometer, ein, eout, emove, lerp, HEAD, BODY, TNUM, W, H, LAND_GEO, sample} from './kit';
import {SceneProps, cue, at, Tag, Words, orbitPts, satAt, OrbitPath, Sat} from './parts';

const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const SAA_MIN: [number, number] = [-60, -26.5];
const CELL2: [number, number] = [-0.5, -40.5];
const EARTH_KM2 = 510.07;

// ---------- 0 · hook: globe + AstroSat + Hubble ----------
export const GlobeOrbits: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const fd = useField();
  const cx = 1230, cy = 560, r = 390;
  const tb = at(cues, 'both', dur * 0.55);
  const m = emove(tb - 30, tb + 40, f);
  const rot: [number, number] = [lerp(-40, 40, m) - f * 0.02, lerp(-10, 22, m)];
  const proj = geoOrthographic().scale(r).translate([cx, cy]).rotate(rot);
  const pa = ein(0, 40, f), ph = cue(cues, 'hubble', f, 40);
  const field = cue(cues, 'field', f, 40);
  const ua = 200 + f * 0.55, uh = 140 + f * 0.7;
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.06}>
        <Globe cx={cx} cy={cy} r={r} rot={rot} field={field} rings={cue(cues, 'dent', f) > 0 ? ['26000'] : []}>
          {(p) => {
            const A = orbitPts(p, cx, cy, r, 1.16, 6, 20); const Hb = orbitPts(p, cx, cy, r, 1.11, 28.5, 70);
            const sa = satAt(p, cx, cy, r, 1.16, 6, 20, ua); const sh = satAt(p, cx, cy, r, 1.11, 28.5, 70, uh);
            const hot = cue(cues, 'both', f);
            return <g>
              <OrbitPath pts={A} draw={pa} color={C.signal} fd={fd} hot={hot} />
              {ph > 0 ? <OrbitPath pts={Hb} draw={ph} color={C.ink.secondary} fd={fd} hot={hot} /> : null}
              <Sat {...sa} c={C.accent} label={cue(cues, 'astro', f) > 0.5 ? 'AstroSat' : undefined} p={pa} />
              {ph > 0 ? <Sat {...sh} label={ph > 0.6 ? 'Hubble' : undefined} p={ph} side={-1} /> : null}
            </g>;
          }}
        </Globe>
      </Camera>
      <Kicker t="Science Today · Earth" y={150} />
      <Tag t="650 km up" x={space.margin} y={250} p={cue(cues, 'alt', f)} c={C.accent} />
      <Tag t={'AstroSat · voltage lowered ↓'} x={space.margin} y={330} p={cue(cues, 'hv', f)} />
      <Tag t="Hubble · observations paused ❚❚" x={space.margin} y={410} p={cue(cues, 'pause', f)} />
      {cue(cues, 'dent', f) > 0 ? <Headline t="A growing dent in Earth's magnetic shield" y={540} w={640} size={76} hi={[2, 3]} d={at(cues, 'dent')} /> : null}
      {cue(cues, 'dent', f) > 0 && fd ? (() => { const xy = proj(SAA_MIN)!; return <RingCallout x={xy[0]} y={xy[1]} r={54} d={at(cues, 'dent') + 6} label="weakest field" sub="South Atlantic" side="right" />; })() : null}
      {field > 0 ? <FieldLegend x={space.margin} y={850} w={460} d={at(cues, 'field') + 10} /> : null}
      <SourceTag t="Orbits: HEASARC (AstroSat 650 km, 6°), NASA (Hubble) · field: IGRF-14 (IAGA) · altitude not to scale" d={20} />
    </AbsoluteFill>
  );
};

// ---------- map scrub 2014 → 2025 (hook, ch1 hero, ch5) ----------
export const MapScrub: React.FC<SceneProps & {id: string}> = ({cues, dur, id}) => {
  const f = useCurrentFrame(); const fd = useField();
  const end = id === 'hook_growth' ? Math.min(dur - 20, at(cues, 'split', dur) - 6) : Math.min(dur - 30, 150);
  const ym = emove(8, Math.max(30, end), f);
  const yr = Math.round(lerp(2014, 2025, ym)); const ys = String(yr);
  const area = fd ? lerp(fd.years['2014'].area26k_frac, fd.years['2025'].area26k_frac, ym) * EARTH_KM2 : 0;
  const zin = id === 'hook_growth' ? ein(0, 18, f) : 1;
  const split = cue(cues, 'split', f); const old = cue(cues, 'old', f);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${lerp(1.25, 1, zin)})`, opacity: zin, transformOrigin: '40% 55%'}}>
        <RegionMap x={space.margin} y={150} w={1150} h={780} yearMix={ym} ext={[[-95, -62], [40, 12]]}>
          {(proj) => fd ? <g>
            {(fd.years['2014'].rings['26000'] || []).map((s, i) => <path key={'a' + i} d={ringPath(proj, s)} fill="none" stroke={C.ink.primary} strokeWidth={2.5} strokeDasharray="10 8" opacity={old > 0 ? 1 - old * 0.7 : 0.85} />)}
            {(fd.years[ys].rings['26000'] || []).map((s, i) => <path key={'b' + i} d={ringPath(proj, s)} fill="none" stroke={C.accent} strokeWidth={4} />)}
            {Object.keys(fd.years).filter((y) => +y <= yr).map((y) => { const xy = proj([fd.years[y].min[0], fd.years[y].min[1]])!; return <circle key={y} cx={xy[0]} cy={xy[1]} r={y === ys ? 9 : 4} fill={y === ys ? C.accent : C.ink.secondary} />; })}
            {split > 0 ? [SAA_MIN, CELL2].map((pt, i) => { const xy = proj(pt)!; const pr = 30 + 14 * Math.sin((f - at(cues, 'split')) / 6 + i); return <g key={i} opacity={split}><circle cx={xy[0]} cy={xy[1]} r={pr} fill="none" stroke={C.down} strokeWidth={3} /><circle cx={xy[0]} cy={xy[1]} r={8} fill={C.down} /></g>; }) : null}
          </g> : null}
        </RegionMap>
      </div>
      <div style={{position: 'absolute', left: 1340, top: 160, fontFamily: HEAD, fontWeight: 700, fontSize: 132, color: C.ink.primary, letterSpacing: '-0.03em', ...TNUM}}>{ys}</div>
      <div style={{position: 'absolute', left: 1344, top: 320, fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.ink.secondary, lineHeight: 1.45, width: 460}}>
        Area below 26,000 nT<br /><span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, color: C.accent, ...TNUM}}>{area.toFixed(1)}</span> million km²
      </div>
      <Tag t="+ 4.7 million km² ≈ half of continental Europe" x={1340} y={480} p={cue(cues, 'half', f)} c={C.accent} size={26} />
      {id === 'hook_growth' ? <div style={{position: 'absolute', left: 1340, top: 590, width: 480, opacity: split}}>
        <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 24, letterSpacing: '0.1em', color: C.down}}>NOW SPLITTING IN TWO</div>
        <div style={{marginTop: 14, fontFamily: HEAD, fontWeight: 700, fontSize: 64, lineHeight: 1.02, color: C.ink.primary, letterSpacing: '-0.02em'}}>The South Atlantic Anomaly</div>
      </div> : null}
      {id === 'ch5_map' ? <Tag t="2014 map · out of date" x={1340} y={600} p={old} c={C.down} /> : null}
      <div style={{position: 'absolute', left: 1344, top: 770, fontFamily: BODY, fontWeight: 600, fontSize: 24, color: C.ink.secondary, lineHeight: 1.7, opacity: 1 - split}}>
        <div><span style={{display: 'inline-block', width: 36, borderTop: `3px dashed ${C.ink.primary}`, marginRight: 12, verticalAlign: 'middle'}} />2014 edge</div>
        <div><span style={{display: 'inline-block', width: 36, borderTop: `4px solid ${C.accent}`, marginRight: 12, verticalAlign: 'middle'}} />{ys} edge (26,000 nT)</div>
      </div>
      <SourceTag t="IGRF-14 model (IAGA), surface field · growth: ESA Swarm / Finlay et al. 2025" d={10} />
    </AbsoluteFill>
  );
};

// ---------- plain map → magnetic "bruise" ----------
export const MagReveal: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const b = cue(cues, 'bruise', f, 40);
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <RegionMap x={space.margin} y={120} w={W - 2 * space.margin} h={800} ext={[[-90, -55], [40, 5]]} field={b}>
          {(proj) => <g>{[['South America', -62, -12], ['Africa', 20, -2], ['South Atlantic Ocean', -22, -30]].map(([t, lo, la]) => { const xy = proj([lo as number, la as number])!; return <text key={t as string} x={xy[0]} y={xy[1]} textAnchor="middle" fontFamily={BODY} fontWeight={600} fontSize={t === 'South Atlantic Ocean' ? 40 : 32} fontStyle={t === 'South Atlantic Ocean' ? 'italic' : 'normal'} fill={C.ink.primary} opacity={1} paintOrder="stroke" stroke={C.bg.base} strokeWidth={10} strokeOpacity={0.85} strokeLinejoin="round">{t}</text>; })}</g>}
        </RegionMap>
      </Camera>
      <Tag t={b > 0.3 ? 'Magnetic map · field strength at the surface' : 'Regular map'} x={space.margin + 30} y={150} p={1} c={b > 0.3 ? C.accent : C.ink.primary} />
      {b > 0 ? <FieldLegend x={W - space.margin - 500} y={930} w={460} d={at(cues, 'bruise') + 12} /> : null}
      <SourceTag t="IGRF-14 model (IAGA), 2025" y={H - 60} d={10} />
    </AbsoluteFill>
  );
};

// ---------- globe tour: India (strong) → South Atlantic (22,094 nT) ----------
export const GlobeTour: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const fd = useField();
  const cx = 1150, cy = 560, r = 410;
  const m = emove(at(cues, 'turn', dur) - 6, at(cues, 'turn', dur) + 50, f);
  const rot: [number, number] = [lerp(-78, 52, m), lerp(-18, 24, m)];
  const proj = geoOrthographic().scale(r).translate([cx, cy]).rotate(rot);
  const ind = proj([78, 21])!;
  return (
    <AbsoluteFill>
      <Camera len={dur}><Globe cx={cx} cy={cy} r={r} rot={rot} rings={m > 0.9 ? ['26000'] : []} /></Camera>
      {m < 0.3 ? <Tag t="Over India: strong and steady" x={ind[0] + 40} y={ind[1] - 30} p={cue(cues, 'strong', f) * (1 - m * 3)} c={C.signal} /> : null}
      {cue(cues, 'min', f) > 0 ? (() => { const xy = proj(SAA_MIN)!; return <RingCallout x={xy[0]} y={xy[1]} r={56} d={at(cues, 'min')} label="22,094 nT" sub="weakest point, 2025" side="right" />; })() : null}
      <Kicker t="Field strength at the surface" y={150} />
      <FieldLegend x={space.margin} y={850} w={460} d={4} />
      <SourceTag t="IGRF-14 model (IAGA) · minimum: ESA Swarm via Eos" d={10} />
    </AbsoluteFill>
  );
};

// ---------- the name ----------
export const NameCard: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{opacity: 0.55}}><Globe cx={W / 2} cy={H + 420} r={900} rot={[52 - f * 0.05, 30]} rings={['26000']} /></div>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,24,30,0.85) 0%, rgba(5,24,30,0.2) 70%)'}} />
      <Kicker t="Geophysicists call it" x={W / 2 - 170} y={300} />
      <Words t="The South Atlantic Anomaly" y={370} w={1500} size={128} align="center" hi={[1, 2]} d={4} />
    </AbsoluteFill>
  );
};

// ---------- year grid (decades known, yearly view new) ----------
export const YearGrid: React.FC<SceneProps> = ({cues}) => {
  const f = useCurrentFrame(); const fd = useField(); const g = cue(cues, 'grid', f); const fill0 = at(cues, 'fill', 9999);
  const tw = 252, th = 168, gx = 150, gy = 320;
  const proj = geoEquirectangular().fitExtent([[0, 0], [tw, th]], {type: 'MultiPoint', coordinates: [[-95, -62], [40, 12]]} as any);
  const path = geoPath(proj); const land = path(LAND_GEO) || '';
  const years = Array.from({length: 12}, (_, i) => String(2014 + i));
  return (
    <AbsoluteFill>
      <Kicker t="Known for decades · measured year by year" y={150} />
      <div style={{position: 'absolute', left: W / 2 - 360, top: 330, width: 720, height: 480, opacity: (1 - g) * 0.8, border: `1.5px solid ${C.stroke}`, borderRadius: radius.sm, background: C.bg.raised}}>
        <svg width={720} height={480}><g transform="scale(2.857)"><path d={land} fill="rgba(244,251,248,0.06)" stroke={C.ink.tertiary} strokeWidth={0.6} /></g></svg>
        <div style={{position: 'absolute', left: 24, top: 20, fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.ink.secondary}}>A known weak spot — but how fast is it changing?</div>
      </div>
      {years.map((y, i) => { const col = i % 6, row = Math.floor(i / 6); const p = ein(at(cues, 'grid') + i * 2, at(cues, 'grid') + i * 2 + M.m, f) * (g > 0 ? 1 : 0); const lit = ein(fill0 + i * 6, fill0 + i * 6 + 10, f);
        return (
          <div key={y} style={{position: 'absolute', left: gx + col * (tw + 22), top: gy + row * (th + 90), width: tw, height: th, opacity: p, transform: `translateY(${(1 - p) * 20}px)`, borderRadius: radius.sm, background: C.bg.raised, border: `1.5px solid ${lit > 0.5 ? C.accentDim : C.stroke}`, overflow: 'hidden'}}>
            <svg width={tw} height={th}><path d={land} fill="rgba(244,251,248,0.10)" stroke={C.ink.secondary} strokeWidth={1.2} />
              {fd ? (fd.years[y].rings['26000'] || []).map((s, k) => <path key={k} d={ringPath(proj, s)} fill={C.accentDim} fillOpacity={lit * 0.5} stroke={C.accent} strokeWidth={2} opacity={Math.max(lit, 0.45)} />) : null}</svg>
            <div style={{position: 'absolute', left: 12, bottom: -44, fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: lit > 0.5 ? C.accent : C.ink.secondary, ...TNUM}}>{y}</div>
          </div>);
      })}
      <SourceTag t="Yearly 26,000 nT outline · IGRF-14 model (IAGA)" d={10} />
    </AbsoluteFill>
  );
};

// ---------- Swarm: three satellites map the field ----------
export const SwarmSats: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const fd = useField();
  const cx = 1180, cy = 560, r = 400; const rot: [number, number] = [30 - f * 0.08, -10];
  const three = cue(cues, 'three', f);
  const sats = [{inc: 87.4, raan: -20, u0: 0, k: 1.12, n: 'Swarm A'}, {inc: 87.4, raan: -18.5, u0: 4, k: 1.12, n: 'Swarm C'}, {inc: 88, raan: 40, u0: 120, k: 1.15, n: 'Swarm B'}];
  return (
    <AbsoluteFill>
      <Camera len={dur}>
        <Globe cx={cx} cy={cy} r={r} rot={rot} field={0.35}>
          {(p) => <g>
            {sats.map((s, i) => { const pts = orbitPts(p, cx, cy, r, s.k, s.inc, s.raan); const u = s.u0 + f * 1.1;
              const trail = Array.from({length: 40}, (_, j) => satAt(p, cx, cy, r, 1.0, s.inc, s.raan, u - j * 4));
              const sp = satAt(p, cx, cy, r, s.k, s.inc, s.raan, u);
              return <g key={i}>
                <OrbitPath pts={pts} draw={ein(i * 6, i * 6 + 40, f)} color={C.signal} width={2} />
                {fd ? trail.filter((q) => q.front).map((q, j) => { const v = sample(fd, fd.years['2025'].grid!, q.ll[0], q.ll[1]); return <circle key={j} cx={q.x} cy={q.y} r={5} fill={v < 26000 ? C.accent : C.signal} opacity={0.9 - j * 0.02} />; }) : null}
                <Sat {...sp} c={C.accent} label={three > 0.5 ? s.n : undefined} p={ein(i * 6, i * 6 + 20, f)} side={i === 1 ? -1 : 1} />
              </g>; })}
          </g>}
        </Globe>
      </Camera>
      <Kicker t="European Space Agency" y={150} />
      <Headline t="Swarm: three satellites mapping Earth's magnetism" y={210} w={640} size={72} hi={[0]} d={2} />
      <SourceTag t="ESA Swarm · orbits schematic, not to scale" d={10} />
    </AbsoluteFill>
  );
};

// ---------- split into two cells ----------
export const SplitMap: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const fd = useField();
  const y0 = at(cues, 'years', 20); const yp = emove(y0, y0 + 90, f); const yr = Math.round(lerp(2015, 2020, yp));
  const sep = cue(cues, 'sep', f, 40); const af = cue(cues, 'africa', f); const fast = cue(cues, 'fast', f);
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <RegionMap x={space.margin} y={150} w={1150} h={780} yearMix={lerp(0.1, 1, yp)} ext={[[-95, -62], [40, 12]]}>
          {(proj) => fd ? <g>
            {(fd.years['2025'].rings['26000'] || []).map((s, i) => <path key={i} d={ringPath(proj, s)} fill="none" stroke={C.accent} strokeWidth={3} opacity={0.8} />)}
            {(fd.years['2025'].rings['24000'] || []).map((s, i) => <path key={'c' + i} d={ringPath(proj, s)} fill="none" stroke={C.down} strokeWidth={2.5} strokeDasharray="8 7" />)}
            {(() => { const a = proj(SAA_MIN)!, b = proj(CELL2)!; const mid = proj([-30, -32])!;
              return <g>
                <path d={`M${mid[0]},${mid[1]} L${lerp(mid[0], a[0], sep)},${lerp(mid[1], a[1], sep)}`} stroke={C.ink.primary} strokeWidth={3} strokeDasharray="4 8" strokeLinecap="round" />
                <path d={`M${mid[0]},${mid[1]} L${lerp(mid[0], b[0], sep)},${lerp(mid[1], b[1], sep)}`} stroke={C.ink.primary} strokeWidth={3} strokeDasharray="4 8" strokeLinecap="round" />
                <circle cx={a[0]} cy={a[1]} r={12} fill={C.down} opacity={sep} />
                <circle cx={b[0]} cy={b[1]} r={12 + 16 * af * (0.5 + 0.5 * Math.sin(f / 5))} fill="none" stroke={C.down} strokeWidth={3} opacity={af} />
                <circle cx={b[0]} cy={b[1]} r={10} fill={C.down} opacity={sep} />
                <text x={a[0] - 20} y={a[1] + 52} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={28} fill={C.ink.primary} opacity={sep} paintOrder="stroke" stroke={C.bg.base} strokeWidth={6} strokeOpacity={0.5}>Cell 1 · South America</text>
                <text x={b[0]} y={b[1] + 52} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={28} fill={C.ink.primary} opacity={af} paintOrder="stroke" stroke={C.bg.base} strokeWidth={6} strokeOpacity={0.5}>Cell 2 · southwest of Africa</text>
              </g>; })()}
          </g> : null}
        </RegionMap>
      </Camera>
      <Kicker t="NASA tracking · splitting in two" x={1340} y={170} />
      <div style={{position: 'absolute', left: 1340, top: 230, fontFamily: HEAD, fontWeight: 700, fontSize: 120, color: C.ink.primary, ...TNUM, opacity: cue(cues, 'years', f)}}>{yr}</div>
      <div style={{position: 'absolute', left: 1344, top: 380, width: 460, height: 6, borderRadius: 3, background: C.stroke}}><div style={{width: `${yp * 100}%`, height: '100%', borderRadius: 3, background: C.accent}} /></div>
      <div style={{position: 'absolute', left: 1344, top: 396, width: 460, display: 'flex', justifyContent: 'space-between', fontFamily: BODY, fontWeight: 600, fontSize: 24, color: C.ink.tertiary, ...TNUM}}><span>2015</span><span>2020</span></div>
      <Tag t="Cell 2 weakening faster since 2020" x={1340} y={480} p={fast} c={C.down} size={26} />
      <div style={{position: 'absolute', left: 1344, top: 760, fontFamily: BODY, fontWeight: 600, fontSize: 24, color: C.ink.secondary, lineHeight: 1.7}}>
        <div><span style={{display: 'inline-block', width: 36, borderTop: `4px solid ${C.accent}`, marginRight: 12, verticalAlign: 'middle'}} />26,000 nT edge</div>
        <div><span style={{display: 'inline-block', width: 36, borderTop: `3px dashed ${C.down}`, marginRight: 12, verticalAlign: 'middle'}} />24,000 nT core</div>
      </div>
      <SourceTag t="NASA (split 2015–2020) · ESA Swarm (since 2020) · map: IGRF-14 (IAGA)" d={10} />
    </AbsoluteFill>
  );
};

// ---------- Hubble passes ----------
export const HubbleOrbit: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const fd = useField();
  const cx = 1180, cy = 560, r = 400; const rot: [number, number] = [45 - f * 0.05, 18];
  const hot = cue(cues, 'pass', f, 30);
  return (
    <AbsoluteFill>
      <Camera len={dur}>
        <Globe cx={cx} cy={cy} r={r} rot={rot} rings={['26000']} field={0.8}>
          {(p) => { const pts = orbitPts(p, cx, cy, r, 1.11, 28.5, 60); const s = satAt(p, cx, cy, r, 1.11, 28.5, 60, 150 + f * 1.2);
            let inside = false; if (fd) inside = sample(fd, fd.years['2025'].grid!, s.ll[0], s.ll[1]) < 26000;
            return <g><OrbitPath pts={pts} draw={ein(0, 36, f)} color={C.ink.secondary} fd={fd} hot={hot} /><Sat {...s} c={inside && hot > 0 ? C.down : C.ink.primary} label="Hubble" /></g>; }}
        </Globe>
      </Camera>
      <Kicker t="Hubble Space Telescope" y={150} />
      <Headline t="Straight through the anomaly" y={210} w={640} size={84} hi={[2]} d={2} />
      <Tag t="1 orbit ≈ every 95 min" x={space.margin} y={500} p={cue(cues, 'period', f)} c={C.accent} />
      <Tag t="Inside the anomaly: no observations" x={space.margin} y={580} p={hot} c={C.down} />
      <SourceTag t="NASA (95 min) · STScI HST Primer · field: IGRF-14 · altitude not to scale" d={10} />
    </AbsoluteFill>
  );
};

// ---------- one day of Hubble orbits (illustrative pattern) ----------
export const OrbitTiles: React.FC<SceneProps> = ({cues}) => {
  const f = useCurrentFrame(); const fr = cue(cues, 'free', f);
  const n = 15; const x0 = 150, w = 1620, tw = (w - (n - 1) * 14) / n;
  return (
    <AbsoluteFill>
      <Kicker t="One day of Hubble orbits" y={170} />
      <Headline t="Only 5–6 orbits in a row stay clear" y={230} w={1400} size={84} hi={[1]} d={2} />
      {Array.from({length: n}, (_, i) => { const p = ein(6 + i * 2, 6 + i * 2 + M.m, f); const saa = i < 9; const clean = !saa;
        return (
          <div key={i} style={{position: 'absolute', left: x0 + i * (tw + 14), top: 500, width: tw, height: 220, opacity: p, transform: `translateY(${(1 - p) * 24}px)`, borderRadius: radius.sm, background: C.bg.raised, border: `2px solid ${clean && fr > 0 ? C.accent : C.stroke}`, overflow: 'hidden'}}>
            {saa ? <div style={{position: 'absolute', left: 0, right: 0, top: 70 + (i % 3) * 30, height: 46, background: C.down, opacity: 0.85}} /> : null}
            {clean ? <div style={{position: 'absolute', inset: 0, background: C.accentDim, opacity: fr}} /> : null}
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 10, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 24, color: C.ink.secondary, ...TNUM}}>{i + 1}</div>
          </div>);
      })}
      <div style={{position: 'absolute', left: x0, top: 760, display: 'flex', gap: 40, fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.ink.secondary}}>
        <span><span style={{display: 'inline-block', width: 26, height: 14, background: C.down, marginRight: 10}} />passes through the SAA</span>
        <span style={{opacity: fr}}><span style={{display: 'inline-block', width: 26, height: 14, background: C.accent, marginRight: 10}} />SAA-free</span>
      </div>
      <SourceTag t="STScI HST Primer: SAA limits uninterrupted observing to 5–6 orbits/day · 15 orbits/day (NASA) · pattern illustrative" d={10} />
    </AbsoluteFill>
  );
};

// ---------- ISS dose ----------
export const Dose: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const fd = useField(); const sp = cue(cues, 'spikes', f, 30);
  return (
    <AbsoluteFill>
      <Kicker t="Inside the International Space Station" y={170} />
      <div style={{position: 'absolute', left: space.margin, top: 260, opacity: cue(cues, 'stat', f, M.s, -12)}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
          <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: C.ink.secondary}}>~</span>
          <Odometer v={280} d={at(cues, 'stat')} size={220} />
          <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 84, color: C.accent}}>µGy</span>
        </div>
        <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 40, color: C.ink.secondary, marginTop: 6}}>average dose per day, measured in silicon</div>
      </div>
      <div style={{position: 'absolute', left: space.margin, top: 600, opacity: Math.max(0.6 * ein(0, 20, f), sp)}}>
        <RegionMap x={0} y={0} w={900} h={380} ext={[[-180, -60], [180, 60]]} field={0.55}>
          {(proj) => { const segs: React.ReactNode[] = []; if (!fd) return null; const g = fd.years['2025'].grid!;
            for (let o = 0; o < 4; o++) { let prev: [number, number] | null = null;
              for (let u = 0; u <= 360; u += 3) { const ll = trackLL(u, 51.6, -150 + o * 24 - u * 0.0); const xy = proj(ll)!;
                if (prev && Math.abs(prev[0] - xy[0]) < 300) { const inside = sample(fd, g, ll[0], ll[1]) < 26000; segs.push(<line key={o + '-' + u} x1={prev[0]} y1={prev[1]} x2={xy[0]} y2={xy[1]} stroke={inside ? C.down : C.ink.secondary} strokeWidth={inside ? 3 + 4 * sp : 1.5} opacity={inside ? 1 : 0.6} />); }
                prev = [xy[0], xy[1]]; } }
            return <g>{(fd.years['2025'].rings['26000'] || []).map((s, i) => <path key={'r' + i} d={ringPath(proj, s)} fill="none" stroke={C.accent} strokeWidth={2} />)}{segs}</g>; }}
        </RegionMap>
      </div>
      <Tag t="Sharpest spikes: crossing the South Atlantic" x={1080} y={760} p={sp} c={C.down} />
      <Tag t="Meier et al. · DLR dosimetry" x={1080} y={840} p={cue(cues, 'src', f)} />
      <SourceTag t="Dose: Meier et al. (DLR) · ISS track schematic (51.6° orbit) · field: IGRF-14" d={10} />
    </AbsoluteFill>
  );
};
const trackLL = (u: number, inc: number, raan: number): [number, number] => {
  const ur = (u * Math.PI) / 180, ir = (inc * Math.PI) / 180; const lat = Math.asin(Math.sin(ir) * Math.sin(ur));
  const lon = raan + (Math.atan2(Math.cos(ir) * Math.sin(ur), Math.cos(ur)) * 180) / Math.PI; return [((lon + 540) % 360) - 180, (lat * 180) / Math.PI];
};

// ---------- AstroSat: India, 650 km, 6° ----------
export const AstroSat: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const fd = useField();
  const cx = 1180, cy = 540, r = 390;
  const m = emove(at(cues, 'avoid', dur) - 10, at(cues, 'avoid', dur) + 50, f);
  const rot: [number, number] = [lerp(-80, 35, m), lerp(-12, 14, m)];
  const proj = geoOrthographic().scale(r).translate([cx, cy]).rotate(rot);
  const path = geoPath(proj.clipAngle(90));
  const band = cue(cues, 'incl', f); const clip = cue(cues, 'clip', f); const bar = cue(cues, 'bar', f); const three = cue(cues, 'three', f);
  const bandGeo = {type: 'Polygon', coordinates: [[...Array.from({length: 73}, (_, i) => [-180 + i * 5, 6]), ...Array.from({length: 73}, (_, i) => [180 - i * 5, -6]), [-180, 6]]]};
  const sri = proj([80.23, 13.72])!;
  return (
    <AbsoluteFill>
      <Camera len={dur}>
        <Globe cx={cx} cy={cy} r={r} rot={rot} rings={m > 0.3 ? ['26000'] : []} field={lerp(0.25, 0.9, m)}>
          {(p) => { const pts = orbitPts(p, cx, cy, r, 1.16, 6, 10); const s = satAt(p, cx, cy, r, 1.16, 6, 10, 90 + f * 0.9);
            return <g>
              <path d={path(bandGeo as any) || ''} fill={C.accentDim} opacity={band * 0.6} stroke={C.accent} strokeWidth={1.5} />
              <OrbitPath pts={pts} draw={cue(cues, 'alt', f, 40)} color={C.accent} fd={fd} hot={clip} />
              <Sat {...s} c={C.accent} label="AstroSat" p={cue(cues, 'alt', f)} />
              {m < 0.4 ? <g opacity={ein(0, 14, f) * (1 - m * 2.5)}><circle cx={sri[0]} cy={sri[1]} r={9} fill={C.ink.primary} /><text x={sri[0] + 18} y={sri[1] + 8} fontFamily={HEAD} fontWeight={700} fontSize={28} fill={C.ink.primary} paintOrder="stroke" stroke={C.bg.base} strokeWidth={6} strokeOpacity={0.5}>ISRO · India</text></g> : null}
            </g>; }}
        </Globe>
      </Camera>
      <Kicker t="India's first multi-wavelength space observatory" y={150} />
      <Headline t="AstroSat" y={210} w={600} size={110} d={at(cues, 'name')} hi={[0]} />
      <Tag t="650 km altitude" x={space.margin} y={380} p={cue(cues, 'alt', f)} c={C.accent} />
      <Tag t="Tilted just 6° from the equator" x={space.margin} y={455} p={band} />
      <Tag t="Still clips the edge of the anomaly" x={space.margin} y={530} p={clip} c={C.down} />
      <div style={{position: 'absolute', left: space.margin, top: 700, width: 760, opacity: Math.max(three, bar)}}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16, opacity: ein(at(cues, 'three') + i * 4, at(cues, 'three') + i * 4 + M.m, f)}}>
            <div style={{width: 90, fontFamily: BODY, fontWeight: 600, fontSize: 24, color: C.ink.tertiary}}>orbit {i + 1}</div>
            <div style={{position: 'relative', flex: 1, height: 28, borderRadius: 14, background: C.bg.raised, border: `1.5px solid ${C.stroke}`, overflow: 'hidden'}}>
              {i < 2 ? <div style={{position: 'absolute', left: `${30 + i * 22}%`, width: `${18 * bar}%`, top: 0, bottom: 0, background: C.down}} /> : null}
            </div>
          </div>))}
        <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.ink.primary, opacity: bar}}><span style={{color: C.down}}>15–20 min</span> inside the SAA on 2 of every 3 orbits</div>
      </div>
      <SourceTag t="HEASARC (650 km, 6°) · IUCAA/ISRO (CPM, SAA passages) · field: IGRF-14 · not to scale" d={10} />
    </AbsoluteFill>
  );
};

// ---------- LEO traffic ----------
export const Leo: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const fd = useField();
  const cx = 1200, cy = 560, r = 380; const rot: [number, number] = [40 - f * 0.06, 20];
  const thick = cue(cues, 'mod', f, 60); const e = cue(cues, 'e', f); const deal = cue(cues, 'deal', f);
  const orbits = Array.from({length: 26}, (_, i) => ({inc: 30 + rnd(i) * 68, raan: rnd(i + 50) * 360, k: 1.06 + rnd(i + 90) * 0.12}));
  const shown = Math.round(lerp(8, 26, thick));
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1.02} to={1.08}>
        <Globe cx={cx} cy={cy} r={r} rot={rot} rings={['26000']} field={0.5}>
          {(p) => <g>
            {orbits.slice(0, shown).map((o, i) => <OrbitPath key={i} pts={orbitPts(p, cx, cy, r, o.k, o.inc, o.raan, 120)} draw={ein(i * 3, i * 3 + 40, f)} color={C.signal} width={1.4} fd={fd} hot={e} />)}
            {orbits.slice(0, shown).map((o, i) => { const s = satAt(p, cx, cy, r, o.k, o.inc, o.raan, rnd(i + 7) * 360 + f * (0.8 + rnd(i) * 0.6)); return s.front ? <circle key={'s' + i} cx={s.x} cy={s.y} r={4} fill={C.ink.primary} /> : null; })}
            {fd ? (() => { const xy = p(SAA_MIN)!; return <circle cx={xy[0]} cy={xy[1]} r={60 + 30 * deal * Math.abs(Math.sin(f / 10))} fill="none" stroke={C.accent} strokeWidth={3} opacity={deal} />; })() : null}
          </g>}
        </Globe>
      </Camera>
      <Kicker t="Low Earth orbit · a few hundred km up" y={150} />
      <Headline t="Modern life runs through orbit" y={210} w={620} size={84} hi={[3]} d={2} />
      {[['Weather satellites', 'a'], ['Earth-observation cameras', 'b'], ['Space telescopes', 'c'], ['The space station', 'd']].map(([t, k], i) => <Tag key={k} t={t} x={space.margin} y={570 + i * 74} p={cue(cues, k, f)} size={32} />)}
      <Tag t="Every orbit here crosses the anomaly" x={space.margin} y={880} p={e} c={C.down} />
      <SourceTag t="Orbits illustrative · field: IGRF-14 (IAGA)" d={10} />
    </AbsoluteFill>
  );
};

// ---------- finale + end card ----------
export const Finale: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const fd = useField();
  const pull = emove(0, at(cues, 'end', dur) , f); const end = cue(cues, 'end', f, 30);
  const r = lerp(420, 230, pull); const cx = lerp(1150, W / 2, pull), cy = lerp(560, 430, pull); const rot: [number, number] = [40 - f * 0.08, 18];
  const orbits = Array.from({length: 14}, (_, i) => ({inc: 20 + rnd(i + 3) * 75, raan: rnd(i + 31) * 360, k: 1.08 + rnd(i + 11) * 0.12}));
  const hist = cue(cues, 'hist', f, 60);
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - end * 0.75}}>
        <Globe cx={cx} cy={cy} r={r} rot={rot} rings={['26000']} field={lerp(1, 0.35, pull)}>
          {(p) => <g>{orbits.slice(0, Math.round(lerp(3, 14, hist))).map((o, i) => <OrbitPath key={i} pts={orbitPts(p, cx, cy, r, o.k, o.inc, o.raan, 100)} draw={ein(i * 4, i * 4 + 30, f)} color={C.signal} width={1.5} fd={fd} hot={0.6} />)}</g>}
        </Globe>
      </div>
      {end <= 0 ? <Words t="Noticed only once we flew silicon through the sky" y={860} w={1500} size={56} align="center" d={20} /> : null}
      {end > 0 ? <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: end}}>
        <Img src={staticFile(logo.src)} style={{width: logo.endCard.size, height: logo.endCard.size, borderRadius: '50%', boxShadow: '0 30px 80px rgba(0,0,0,0.38)', transform: `scale(${lerp(0.94, 1, end)})`}} />
        <div style={{marginTop: 36, fontFamily: HEAD, fontWeight: 700, fontSize: 84, color: C.ink.primary, letterSpacing: '-0.02em'}}>Science Today</div>
        <div style={{marginTop: 10, fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.ink.secondary}}>The South Atlantic Anomaly · sources in the description</div>
      </AbsoluteFill> : null}
    </AbsoluteFill>
  );
};

// ---------- Saint Helena fly-to ----------
export const Helena: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const z = emove(10, Math.max(40, at(cues, 'pin', 120)), f);
  const ext: [[number, number], [number, number]] = [[lerp(-95, -28, z), lerp(-62, -30, z)], [lerp(40, 17, z), lerp(12, -2, z)]];
  const pin = cue(cues, 'pin', f);
  return (
    <AbsoluteFill>
      <RegionMap x={0} y={0} w={W} h={H} ext={ext} field={0.75}>
        {(proj) => { const xy = proj([-5.72, -15.95])!; return <g opacity={pin}>
          <circle cx={xy[0]} cy={xy[1]} r={14 + 30 * (0.5 + 0.5 * Math.sin(f / 6))} fill="none" stroke={C.accent} strokeWidth={3} opacity={0.7} />
          <circle cx={xy[0]} cy={xy[1]} r={11} fill={C.accent} />
          <line x1={xy[0]} y1={xy[1] - 14} x2={xy[0]} y2={xy[1] - 120} stroke={C.accent} strokeWidth={2} />
          <text x={xy[0]} y={xy[1] - 170} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={56} fill={C.ink.primary} paintOrder="stroke" stroke={C.bg.base} strokeWidth={8} strokeOpacity={0.5}>Saint Helena</text>
          <text x={xy[0]} y={xy[1] - 130} textAnchor="middle" fontFamily={BODY} fontWeight={600} fontSize={30} fill={C.ink.secondary} paintOrder="stroke" stroke={C.bg.base} strokeWidth={6} strokeOpacity={0.5}>remote volcanic island</text>
        </g>; }}
      </RegionMap>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,24,30,0.75) 0%, transparent 45%)'}} />
      <Kicker t="A far older record" y={170} d={at(cues, 'old', 0)} />
      <Headline t="Ancient lava in the middle of the South Atlantic" y={230} w={680} size={72} hi={[1]} d={at(cues, 'old', 0) + 2} />
      <SourceTag t="Map: Natural Earth / world-atlas · field: IGRF-14 (IAGA)" d={10} />
    </AbsoluteFill>
  );
};

// ---------- ancient field over St Helena (illustrative arrows) ----------
export const Ancient: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const st = cue(cues, 'strange', f, 30);
  return (
    <AbsoluteFill>
      <RegionMap x={760} y={150} w={1040} h={780} ext={[[-30, -32], [18, -2]]} field={0.35}>
        {(proj) => { const pts: React.ReactNode[] = []; for (let i = 0; i < 7; i++) for (let j = 0; j < 6; j++) {
          const lo = -26 + i * 6.5, la = -29 + j * 5; const xy = proj([lo, la])!; const jit = (0.15 + 0.85 * st) * 70 * Math.sin(f / (9 + rnd(i * 7 + j) * 6) + rnd(i + j * 11) * 6);
          const a = ((-90 + jit) * Math.PI) / 180; const L = 34;
          pts.push(<g key={i + '-' + j}><line x1={xy[0] - Math.cos(a) * L} y1={xy[1] - Math.sin(a) * L} x2={xy[0] + Math.cos(a) * L} y2={xy[1] + Math.sin(a) * L} stroke={st > 0.5 ? C.accent : C.signal} strokeWidth={4} strokeLinecap="round" /><circle cx={xy[0] + Math.cos(a) * L} cy={xy[1] + Math.sin(a) * L} r={6} fill={st > 0.5 ? C.accent : C.signal} /></g>); }
          const h = proj([-5.72, -15.95])!; return <g>{pts}<circle cx={h[0]} cy={h[1]} r={12} fill={C.ink.primary} /><text x={h[0] + 20} y={h[1] + 44} fontFamily={HEAD} fontWeight={700} fontSize={28} fill={C.ink.primary} paintOrder="stroke" stroke={C.bg.base} strokeWidth={6} strokeOpacity={0.5}>Saint Helena</text></g>; }}
      </RegionMap>
      <Kicker t="Saint Helena lavas · 8–11 million years ago" y={170} />
      <Headline t="The field here was already unstable" y={230} w={600} size={76} hi={[5]} d={2} />
      <Body t="Far more unstable than expected for that latitude." y={520} w={560} d={at(cues, 'strange', 30)} />
      <SourceTag t="Engbers et al. 2020, PNAS · arrows illustrative" d={10} />
    </AbsoluteFill>
  );
};

// ---------- real radial field at the core–mantle boundary ----------
type Cmb = {step: number; lat0: number; lon0: number; nlat: number; nlon: number; south_sign: number; grid: number[]};
let CMB: Cmb | null = null;
const useCmb = () => {
  const [d, setD] = useState<Cmb | null>(CMB); const [h] = useState(() => (CMB ? null : delayRender('cmb')));
  useEffect(() => { if (CMB) return; fetch(staticFile('st01/cmb.json')).then((r) => r.json()).then((j) => { CMB = j; setD(j); if (h !== null) continueRender(h); }); }, [h]);
  return d;
};
export const CmbMap: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const cm = useCmb(); const fd = useField(); const ref = useRef<HTMLCanvasElement>(null);
  const x0 = space.margin, y0 = 170, w = 1240, h = 720;
  const proj = geoEquirectangular().fitExtent([[0, 0], [w, h]], {type: 'MultiPoint', coordinates: [[-100, -72], [60, -6]]} as any); const path = geoPath(proj);
  const rev = cue(cues, 'rev', f, 30);
  useEffect(() => {
    const cv = ref.current; if (!cv || !cm) return; const k = 0.5; const cw = Math.round(w * k), ch = Math.round(h * k); cv.width = cw; cv.height = ch;
    const ctx = cv.getContext('2d')!; const img = ctx.createImageData(cw, ch);
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
      const ll = proj.invert!([x / k, y / k]); if (!ll) continue;
      const fy = Math.max(0, Math.min(cm.nlat - 1.001, (ll[1] - cm.lat0) / cm.step)); let fx = (ll[0] - cm.lon0) / cm.step; fx = ((fx % cm.nlon) + cm.nlon) % cm.nlon;
      const y0i = Math.floor(fy), x0i = Math.floor(fx), ty = fy - y0i, tx = fx - x0i, x1 = (x0i + 1) % cm.nlon; const g = cm.grid;
      const v = lerp(lerp(g[y0i * cm.nlon + x0i], g[y0i * cm.nlon + x1], tx), lerp(g[(y0i + 1) * cm.nlon + x0i], g[(y0i + 1) * cm.nlon + x1], tx), ty);
      const normal = Math.sign(v) === (ll[1] < 0 ? cm.south_sign : -cm.south_sign); const a = Math.min(1, Math.abs(v) / 900);
      const rv = !normal; const i = (y * cw + x) * 4;
      const col = normal ? [24, 188, 163] : rv ? [255, 107, 90] : [245, 200, 76];
      const base = [10, 44, 53]; const mix = normal ? a * 0.85 : Math.min(1, a * (1.2 + 0.6 * rev));
      img.data[i] = lerp(base[0], col[0], mix); img.data[i + 1] = lerp(base[1], col[1], mix); img.data[i + 2] = lerp(base[2], col[2], mix); img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  });
  const arrows = cue(cues, 'arrows', f, 30); const out = cue(cues, 'out', f); const link = cue(cues, 'link', f); const drift = cue(cues, 'drift', f, 40);
  const af = proj([15, -30])!; const sa = proj([-30, -35])!;
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <div style={{position: 'absolute', left: x0, top: y0, width: w, height: h, borderRadius: radius.sm, overflow: 'hidden', border: `1.5px solid ${C.stroke}`}}>
          <canvas ref={ref} style={{position: 'absolute', left: 0, top: 0, width: w, height: h}} />
          <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={path(geoGraticule10()) || ''} fill="none" stroke={C.stroke} />
            <path d={path(LAND_GEO) || ''} fill="none" stroke="rgba(244,251,248,0.35)" strokeWidth={1.2} strokeDasharray="5 5" />
            {fd ? (fd.years['2025'].rings['26000'] || []).map((s, i) => <path key={i} d={ringPath(proj, s)} fill="none" stroke={C.accent} strokeWidth={3} opacity={link} strokeDasharray="12 8" />) : null}
            {[[-60, -55], [-10, -60], [40, -55]].map(([lo, la], i) => { const p = proj([lo, la])!; return <g key={i} opacity={out * (1 - arrows)}><line x1={p[0]} y1={p[1] + 30} x2={p[0]} y2={p[1] - 30} stroke={C.signal} strokeWidth={5} /><path d={`M${p[0] - 12},${p[1] - 18} L${p[0]},${p[1] - 36} L${p[0] + 12},${p[1] - 18}`} fill="none" stroke={C.signal} strokeWidth={5} /></g>; })}
            {[sa, af].map((p, i) => <g key={'r' + i} opacity={arrows}><line x1={p[0]} y1={p[1] - 40} x2={p[0]} y2={p[1] + 20} stroke={C.down} strokeWidth={5} /><path d={`M${p[0] - 12},${p[1] + 4} L${p[0]},${p[1] + 24} L${p[0] + 12},${p[1] + 4}`} fill="none" stroke={C.down} strokeWidth={5} /></g>)}
            <g opacity={drift}><path d={`M${af[0] + 60},${af[1] + 70} L${af[0] - 120 * drift},${af[1] + 70}`} stroke={C.ink.primary} strokeWidth={4} /><path d={`M${af[0] - 120 * drift + 14},${af[1] + 58} L${af[0] - 120 * drift},${af[1] + 70} L${af[0] - 120 * drift + 14},${af[1] + 82}`} fill="none" stroke={C.ink.primary} strokeWidth={4} />
              <text x={af[0] - 30} y={af[1] + 110} textAnchor="middle" fontFamily={BODY} fontWeight={600} fontSize={26} fill={C.ink.primary}>drifting west</text></g>
          </svg>
        </div>
      </Camera>
      <div style={{position: 'absolute', left: 1420, top: 180, width: 400}}>
        <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 24, letterSpacing: '0.1em', color: C.accent}}>CORE–MANTLE BOUNDARY</div>
        <div style={{marginTop: 12, fontFamily: HEAD, fontWeight: 700, fontSize: 60, lineHeight: 1.04, color: C.ink.primary}}>Field lines going the wrong way</div>
        <div style={{marginTop: 40, fontFamily: BODY, fontWeight: 600, fontSize: 26, color: C.ink.secondary, lineHeight: 1.8}}>
          <div><span style={{display: 'inline-block', width: 22, height: 22, borderRadius: 4, background: C.signal, marginRight: 12, verticalAlign: 'middle'}} />normal: lines leave the core</div>
          <div style={{opacity: 0.4 + 0.6 * rev}}><span style={{display: 'inline-block', width: 22, height: 22, borderRadius: 4, background: C.down, marginRight: 12, verticalAlign: 'middle'}} />reversed: lines plunge back in</div>
          <div style={{opacity: link}}><span style={{display: 'inline-block', width: 30, borderTop: `3px dashed ${C.accent}`, marginRight: 12, verticalAlign: 'middle'}} />dent seen at the surface</div>
        </div>
      </div>
      <SourceTag t="Radial field at the core–mantle boundary, IGRF-14 (IAGA) degrees 1–13, 2025 · reverse-flux patches: ESA Swarm" d={10} />
    </AbsoluteFill>
  );
};
