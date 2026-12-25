import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { curveMonotoneX, line } from 'd3-shape';
import { scaleLinear } from 'd3-scale';
import { geoGraticule10, geoOrthographic, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology } from 'topojson-specification';
import worldData from 'world-atlas/countries-110m.json';
import {
  DeepTimeRail,
  EditorialLowerThird,
  FONTS,
  PALETTE,
  PlateVideo,
  ease,
  seeded,
} from './shared';

export const Scene22AlgaeCarbon: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const bury = ease(frame, 0, Math.max(40, duration - 24));

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="ocean_bloom_l" duration={duration} tint="teal" opacity={0.48} zoom={[1.04, 1.12]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Rising oxygen bubbles */}
        {Array.from({ length: 54 }).map((_, i) => {
          const t = (frame * (0.012 + seeded(i, 71) * 0.009) + seeded(i, 72)) % 1;
          const x = 140 + seeded(i, 73) * 1640 + Math.sin(t * 9 + i) * 18;
          const y = 780 - t * 680;
          const r = 4 + seeded(i, 74) * 9;
          return (
            <circle
              key={`o2-${i}`}
              cx={x}
              cy={y}
              r={r}
              fill="none"
              stroke={PALETTE.iceLight}
              strokeOpacity={0.72 * (1 - t * 0.4)}
              strokeWidth={1.6}
            />
          );
        })}

        {/* Glowing cyan-emerald algae bloom particle field */}
        {Array.from({ length: 120 }).map((_, i) => {
          const x = 100 + seeded(i, 75) * 1720 + Math.sin(frame * 0.03 + i) * 14;
          const y = 320 + seeded(i, 76) * 340 + Math.cos(frame * 0.025 + i) * 10;
          return (
            <circle
              key={`alg-${i}`}
              cx={x}
              cy={y}
              r={2.5 + seeded(i, 77) * 4.5}
              fill={i % 3 === 0 ? '#5EEAD4' : PALETTE.cyan}
              fillOpacity={0.78}
            />
          );
        })}

        {/* Sinking & buried organic carbon sealed under sediment */}
        <path
          d={`M 0 ${890 - bury * 65} Q 960 ${855 - bury * 70}, 1920 ${895 - bury * 60} L 1920 1080 L 0 1080 Z`}
          fill="#1B1920"
          fillOpacity={0.92}
          stroke={PALETTE.ochre}
          strokeWidth={2}
        />
        <text x={960} y={965} textAnchor="middle" fill={PALETTE.gold} fontFamily={FONTS.sans} fontSize={20} letterSpacing={2.4}>
          BURIED ORGANIC CARBON · OXYGEN LOCKED IN ATMOSPHERE
        </text>
      </svg>

      <div style={{ position: 'absolute', top: '12%', left: '6%' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 108, color: PALETTE.chalk, lineHeight: 0.94 }}>
          Bloom, Bury,
          <span style={{ display: 'block', fontStyle: 'italic', color: '#5EEAD4' }}>Breathe</span>
        </div>
      </div>
      <DeepTimeRail ma={560} />
    </AbsoluteFill>
  );
};

export const Scene23Cambrian: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const draw = ease(frame, 0, Math.max(40, duration - 24));

  const xScale = scaleLinear().domain([0, 1]).range([130, 1790]);
  const yScale = scaleLinear().domain([0, 1]).range([820, 210]);
  const pts = Array.from({ length: 40 }, (_, i) => i / 39);

  const o2Line = line<number>()
    .x((t) => xScale(t))
    .y((t) => yScale(0.14 + 0.78 * Math.pow(t, 1.35)))
    .curve(curveMonotoneX)(pts) || '';

  const co2Line = line<number>()
    .x((t) => xScale(t))
    .y((t) => yScale(0.84 - 0.64 * Math.pow(t, 0.95)))
    .curve(curveMonotoneX)(pts) || '';

  const swimX1 = interpolate(frame, [0, duration], [1280, 1680]);
  const swimX2 = interpolate(frame, [0, duration], [460, 820]);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="ocean_bloom_l" duration={duration} tint="ice" opacity={0.44} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Falling CO2 curve */}
        <path
          d={co2Line}
          fill="none"
          stroke={PALETTE.ochre}
          strokeWidth={3.2}
          strokeDasharray="2200"
          strokeDashoffset={2200 * (1 - draw)}
        />
        {/* Rising O2 curve */}
        <path
          d={o2Line}
          fill="none"
          stroke={PALETTE.cyan}
          strokeWidth={4.5}
          strokeDasharray="2200"
          strokeDashoffset={2200 * (1 - draw)}
        />
        <text x={1775} y={240} textAnchor="end" fill={PALETTE.cyan} fontFamily={FONTS.sans} fontSize={22} fontWeight={700}>O₂ RISING ↑</text>
        <text x={1775} y={715} textAnchor="end" fill={PALETTE.ochre} fontFamily={FONTS.sans} fontSize={22} fontWeight={700}>CO₂ FALLING ↓</text>

        {/* Vector Anomalocaris silhouette */}
        <g transform={`translate(${swimX1}, ${390 + Math.sin(frame * 0.1) * 14}) scale(1.25)`} opacity={0.85}>
          <path
            d="M -90 0 C -50 -24, 30 -24, 95 0 C 30 24, -50 24, -90 0 M 95 0 L 128 -18 L 116 0 L 128 18 Z M -85 -6 L -120 -22 M -85 6 L -120 22"
            fill={PALETTE.gold}
            fillOpacity={0.34}
            stroke={PALETTE.gold}
            strokeWidth={2}
          />
        </g>

        {/* Vector Trilobite silhouette */}
        <g transform={`translate(${swimX2}, ${670 + Math.cos(frame * 0.12) * 12}) scale(1.15)`} opacity={0.82}>
          <ellipse cx={0} cy={0} rx={58} ry={34} fill={PALETTE.cyan} fillOpacity={0.28} stroke={PALETTE.iceLight} strokeWidth={2} />
          {[-28, -10, 8, 26].map((lx) => (
            <line key={lx} x1={lx} y1={-30} x2={lx} y2={30} stroke={PALETTE.iceLight} strokeOpacity={0.55} strokeWidth={1.5} />
          ))}
        </g>
      </svg>

      <div style={{ position: 'absolute', top: '12%', left: '6%' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 132, lineHeight: 0.9, color: PALETTE.gold, fontVariantNumeric: 'tabular-nums' }}>
          539 Ma
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 22, letterSpacing: 2.2, color: PALETTE.chalk, marginTop: 10 }}>
          CAMBRIAN EXPLOSION
        </div>
      </div>
      <DeepTimeRail ma={539} />
    </AbsoluteFill>
  );
};

export const Scene24EvidenceGauge: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const shimmer = 0.45 + 0.55 * Math.sin(frame * 0.18);

  const items = [
    { label: '1,712 ZIRCONS · 650–450 Ma', status: 'LOCKED', locked: true, y: 310 },
    { label: 'LOW-Lu HIGH-PRESSURE ROOTS', status: 'LOCKED', locked: true, y: 450 },
    { label: 'O₂ RISE BEGAN ~800 Ma', status: 'CAVEAT', locked: false, y: 610 },
    { label: 'EXACT OXYGEN MAGNITUDE', status: 'UNCERTAIN', locked: false, y: 750 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="volcano_earth_l" duration={duration} tint="deep" opacity={0.36} zoom={[1.04, 1.12]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {items.map((it, i) => {
          const p = ease(frame, i * 14, 24);
          const alpha = it.locked ? p : p * shimmer;
          return (
            <g key={it.label} opacity={alpha}>
              <line x1={180} y1={it.y} x2={180 + 1560 * p} y2={it.y} stroke={it.locked ? PALETTE.cyan : PALETTE.amber} strokeOpacity={0.35} strokeWidth={2} />
              <circle cx={210} cy={it.y} r={10} fill={it.locked ? PALETTE.cyan : 'none'} stroke={it.locked ? PALETTE.cyan : PALETTE.amber} strokeWidth={2.5} />
              <text x={250} y={it.y - 18} fill={PALETTE.chalk} fontFamily={FONTS.sans} fontSize={26} fontWeight={700} letterSpacing={1.6}>
                {it.label}
              </text>
              <text
                x={1730}
                y={it.y - 18}
                textAnchor="end"
                fill={it.locked ? PALETTE.cyan : PALETTE.amber}
                fontFamily={FONTS.serif}
                fontSize={36}
                fontStyle="italic"
              >
                {it.status}
              </text>
            </g>
          );
        })}
      </svg>

      <EditorialLowerThird label="Strong Timing Match · Not Standalone Proof" accent={PALETTE.amber} />
      <DeepTimeRail ma={800} />
    </AbsoluteFill>
  );
};

export const Scene25PullBack: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const pull = ease(frame, 0, Math.max(40, duration - 12));
  const scale = interpolate(pull, [0, 1], [1150, 380]);
  const rotY = interpolate(frame, [0, duration], [85, 28]);
  const rotX = interpolate(frame, [0, duration], [0, -42]);

  const { land, ant, grat } = useMemo(() => {
    const topo = worldData as unknown as Topology;
    const countries = feature(topo, topo.objects.countries) as GeoJSON.FeatureCollection;
    return {
      land: countries,
      ant: countries.features.find((f) => String(f.id) === '010'),
      grat: geoGraticule10(),
    };
  }, []);

  const proj = geoOrthographic().scale(scale).translate([960, 540]).rotate([rotX, rotY, 0]);
  const pathGen = geoPath(proj);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="ice_aerial_l" duration={duration} tint="ice" opacity={interpolate(pull, [0, 1], [0.55, 0.14])} zoom={[1.14, 1.0]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="s25Earth" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#1D4B66" />
            <stop offset="100%" stopColor="#050B12" />
          </radialGradient>
        </defs>
        <circle cx={960} cy={540} r={scale} fill="url(#s25Earth)" stroke={PALETTE.cyan} strokeOpacity={0.55} strokeWidth={2} />
        <path d={pathGen(grat) || ''} fill="none" stroke={PALETTE.cyan} strokeOpacity={0.14} />
        <path d={pathGen(land) || ''} fill={PALETTE.slate} stroke={PALETTE.mist} strokeOpacity={0.4} />
        {ant && <path d={pathGen(ant) || ''} fill={PALETTE.iceLight} fillOpacity={0.85} stroke={PALETTE.cyan} strokeWidth={2} />}
      </svg>

      <div style={{ position: 'absolute', bottom: '11%', left: '6%', right: '6%', textAlign: 'center', opacity: ease(frame, 18, 30) }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 76, fontStyle: 'italic', color: PALETTE.chalk }}>
          The Coldest Place May Once Have Fed the Ocean
        </div>
      </div>
    </AbsoluteFill>
  );
};
