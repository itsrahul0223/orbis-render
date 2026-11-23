import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { area, curveMonotoneX, line } from 'd3-shape';
import { scaleLinear } from 'd3-scale';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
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

export const Scene10Collision: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const collide = ease(frame, 0, Math.max(45, duration - 30));
  const shift = interpolate(collide, [0, 1], [220, 0]);
  const rootDepth = interpolate(collide, [0, 1], [620, 955]);
  const peakHeight = interpolate(collide, [0, 1], [470, 210]);
  const pulse = 0.72 + 0.28 * Math.sin(frame * 0.14);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="lab_laser_l" duration={duration} tint="ochre" opacity={0.32} zoom={[1.04, 1.12]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="s10Press" cx="50%" cy="74%" r="36%">
            <stop offset="0%" stopColor={PALETTE.amber} stopOpacity={0.68 * collide * pulse} />
            <stop offset="50%" stopColor={PALETTE.ochre} stopOpacity={0.35 * collide} />
            <stop offset="100%" stopColor={PALETTE.abyss} stopOpacity={0} />
          </radialGradient>
        </defs>

        <rect width="1920" height="1080" fill="url(#s10Press)" style={{ mixBlendMode: 'screen' }} />

        {/* Left continental plate */}
        <path
          d={`M ${-120 - shift} 470 L ${960 - shift * 0.45} ${peakHeight} L ${960 - shift * 0.3} ${rootDepth} L ${-120 - shift} 650 Z`}
          fill="#172330"
          fillOpacity={0.9}
          stroke={PALETTE.cyan}
          strokeOpacity={0.6}
          strokeWidth={2}
        />
        {/* Right continental plate */}
        <path
          d={`M ${2040 + shift} 470 L ${960 + shift * 0.45} ${peakHeight} L ${960 + shift * 0.3} ${rootDepth} L ${2040 + shift} 650 Z`}
          fill="#201C27"
          fillOpacity={0.9}
          stroke={PALETTE.amber}
          strokeOpacity={0.7}
          strokeWidth={2}
        />

        {/* High-pressure garnet cores absorbing lutetium */}
        {[
          { cx: 830, cy: 760, r: 44 },
          { cx: 970, cy: 820, r: 58 },
          { cx: 1105, cy: 745, r: 40 },
        ].map((g, gi) => (
          <g key={gi}>
            <circle
              cx={g.cx}
              cy={g.cy}
              r={g.r * (0.4 + 0.6 * collide)}
              fill={PALETTE.garnet}
              fillOpacity={0.85}
              stroke={PALETTE.amber}
              strokeWidth={2.2}
            />
            <text
              x={g.cx}
              y={g.cy + 5}
              textAnchor="middle"
              fill={PALETTE.chalk}
              fontFamily={FONTS.sans}
              fontSize={14}
              fontWeight={700}
              letterSpacing={1.4}
            >
              GARNET
            </text>
          </g>
        ))}

        {/* Lutetium particles pulled inward toward garnet */}
        {Array.from({ length: 48 }).map((_, i) => {
          const target = i % 3 === 0 ? { x: 830, y: 760 } : i % 3 === 1 ? { x: 970, y: 820 } : { x: 1105, y: 745 };
          const angle = seeded(i, 31) * Math.PI * 2;
          const t = (frame * 0.02 + seeded(i, 32)) % 1;
          const dist = interpolate(t, [0, 1], [260, 26]);
          const x = target.x + Math.cos(angle) * dist;
          const y = target.y + Math.sin(angle) * dist * 0.72;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={4}
              fill={PALETTE.cyan}
              fillOpacity={0.9 * (1 - t * 0.5)}
            />
          );
        })}
      </svg>

      <EditorialLowerThird label="Garnet Absorbs Lutetium Under Pressure" accent={PALETTE.amber} />
    </AbsoluteFill>
  );
};

export const Scene11DensityPlot: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const reveal = ease(frame, 0, 44);
  const pulse = 0.7 + 0.3 * Math.sin(frame * 0.12);

  const points = useMemo(
    () =>
      Array.from({ length: 240 }, (_, i) => {
        const isRoot = i < 125;
        const x = isRoot
          ? 240 + seeded(i, 41) * 560 + (seeded(i, 42) - 0.5) * 180
          : 760 + seeded(i, 43) * 900;
        const y = isRoot
          ? 560 + seeded(i, 44) * 280 + (seeded(i, 45) - 0.5) * 90
          : 220 + seeded(i, 46) * 440;
        return { x, y, isRoot, delay: seeded(i, 47) * 32 };
      }),
    []
  );

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="crystal_macro_l" duration={duration} tint="deep" opacity={0.28} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="s11Cluster" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PALETTE.ochre} stopOpacity={0.55 * pulse} />
            <stop offset="65%" stopColor={PALETTE.garnet} stopOpacity={0.22} />
            <stop offset="100%" stopColor={PALETTE.abyss} stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* Axes */}
        <line x1={180} y1={890} x2={1760} y2={890} stroke={PALETTE.mist} strokeOpacity={0.35} strokeWidth={1.5} />
        <line x1={180} y1={170} x2={180} y2={890} stroke={PALETTE.mist} strokeOpacity={0.35} strokeWidth={1.5} />
        <text x={1760} y={930} textAnchor="end" fill={PALETTE.mist} fontFamily={FONTS.sans} fontSize={18} letterSpacing={2}>
          CRUSTAL DEPTH & PRESSURE →
        </text>
        <text x={198} y={195} fill={PALETTE.mist} fontFamily={FONTS.sans} fontSize={18} letterSpacing={2}>
          LUTETIUM (Lu) CONTENT ↑
        </text>

        {/* Highlighted low-Lu mountain-root density ellipse */}
        <ellipse cx={540} cy={705} rx={360 * reveal} ry={175 * reveal} fill="url(#s11Cluster)" style={{ mixBlendMode: 'screen' }} />
        <ellipse
          cx={540}
          cy={705}
          rx={330 * reveal}
          ry={155 * reveal}
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={2}
          strokeDasharray="8 8"
          strokeOpacity={0.85}
        />

        {points.map((pt, i) => {
          const p = ease(frame, pt.delay, 18);
          return (
            <circle
              key={i}
              cx={pt.x}
              cy={pt.y}
              r={pt.isRoot ? 5.2 : 3.6}
              fill={pt.isRoot ? PALETTE.amber : PALETTE.cyan}
              fillOpacity={(pt.isRoot ? 0.88 : 0.36) * p}
            />
          );
        })}

        <text x={540} y={525} textAnchor="middle" fill={PALETTE.gold} fontFamily={FONTS.serif} fontSize={44} fontStyle="italic">
          Low-Lutetium Mountain-Root Cluster
        </text>
      </svg>

      <EditorialLowerThird label="Thick High-Pressure Crustal Fingerprint" accent={PALETTE.gold} align="right" />
    </AbsoluteFill>
  );
};

export const Scene12AgeCurve: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const draw = ease(frame, 0, Math.max(40, duration - 24));

  const xScale = scaleLinear().domain([1000, 0]).range([130, 1790]);
  const yScale = scaleLinear().domain([0, 1]).range([840, 210]);

  const data = useMemo(
    () =>
      Array.from({ length: 101 }, (_, i) => {
        const ma = 1000 - i * 10;
        const mainPeak = Math.exp(-Math.pow((ma - 545) / 72, 2)) * 0.94;
        const shoulder = Math.exp(-Math.pow((ma - 615) / 38, 2)) * 0.45;
        const small = Math.exp(-Math.pow((ma - 920) / 55, 2)) * 0.22 + Math.exp(-Math.pow((ma - 260) / 60, 2)) * 0.14;
        return { ma, v: Math.min(1, 0.05 + mainPeak + shoulder + small) };
      }),
    []
  );

  const fullLine = line<{ ma: number; v: number }>()
    .x((d) => xScale(d.ma))
    .y((d) => yScale(d.v))
    .curve(curveMonotoneX)(data) || '';

  const peakData = data.filter((d) => d.ma <= 650 && d.ma >= 450);
  const peakArea = area<{ ma: number; v: number }>()
    .x((d) => xScale(d.ma))
    .y0(840)
    .y1((d) => yScale(d.v))
    .curve(curveMonotoneX)(peakData) || '';

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="himalaya_l" duration={duration} tint="deep" opacity={0.34} zoom={[1.03, 1.1]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="s12PeakFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PALETTE.ochre} stopOpacity="0.78" />
            <stop offset="100%" stopColor={PALETTE.garnet} stopOpacity="0.06" />
          </linearGradient>
        </defs>

        <line x1={130} y1={840} x2={1790} y2={840} stroke={PALETTE.mist} strokeOpacity={0.35} strokeWidth={1.5} />
        {[1000, 800, 650, 450, 200, 0].map((t) => (
          <g key={t}>
            <line x1={xScale(t)} y1={840} x2={xScale(t)} y2={852} stroke={PALETTE.mist} strokeOpacity={0.5} />
            <text
              x={xScale(t)}
              y={884}
              textAnchor="middle"
              fill={t === 650 || t === 450 ? PALETTE.gold : PALETTE.mist}
              fontFamily={FONTS.sans}
              fontSize={19}
              fontWeight={t === 650 || t === 450 ? 700 : 400}
            >
              {t === 0 ? '0 Ma' : `${t} Ma`}
            </text>
          </g>
        ))}

        {/* Shaded 650-450 Ma supermountain window */}
        <path d={peakArea} fill="url(#s12PeakFill)" opacity={draw} />

        {/* Full-width age curve drawing itself */}
        <path
          d={fullLine}
          fill="none"
          stroke={PALETTE.iceLight}
          strokeWidth={3.5}
          strokeDasharray="2400"
          strokeDashoffset={2400 * (1 - draw)}
        />
      </svg>

      <div style={{ position: 'absolute', top: '12%', right: '6%', textAlign: 'right' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 126, lineHeight: 0.9, color: PALETTE.gold, fontVariantNumeric: 'tabular-nums' }}>
          650–450 Ma
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 21, letterSpacing: 2.2, color: PALETTE.ochre, textTransform: 'uppercase', marginTop: 10 }}>
          Dominant Zircon Age Spike
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene13Gondwana: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const converge = ease(frame, 0, Math.max(45, duration - 20));
  const ma = Math.round(interpolate(converge, [0, 1], [650, 450]));
  const seamGlow = 0.65 + 0.35 * Math.sin(frame * 0.16);

  const { india, africa, antarctica } = useMemo(() => {
    const topo = worldData as unknown as Topology;
    const countries = feature(topo, topo.objects.countries) as GeoJSON.FeatureCollection;
    const proj = geoNaturalEarth1().scale(290).translate([960, 560]);
    const pathGen = geoPath(proj);
    const byId = (ids: string[]) =>
      countries.features
        .filter((f) => ids.includes(String(f.id)))
        .map((f) => pathGen(f) || '')
        .join(' ');
    return {
      india: byId(['356']),
      africa: byId(['710', '516', '072', '716', '508', '450', '834', '404', '231', '180', '024']),
      antarctica: byId(['010']),
    };
  }, []);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="himalaya_l" duration={duration} tint="ochre" opacity={0.3} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Converging Africa block */}
        <g transform={`translate(${interpolate(converge, [0, 1], [-220, -40])}, ${interpolate(converge, [0, 1], [-120, 45])})`}>
          <path d={africa} fill={PALETTE.slate} fillOpacity={0.86} stroke={PALETTE.cyan} strokeWidth={2} />
          <text x={820} y={530} fill={PALETTE.chalk} fontFamily={FONTS.serif} fontSize={44} fontStyle="italic">Africa</text>
        </g>

        {/* Converging India block */}
        <g transform={`translate(${interpolate(converge, [0, 1], [240, 20])}, ${interpolate(converge, [0, 1], [-150, 85])})`}>
          <path d={india} fill={PALETTE.slate} fillOpacity={0.88} stroke={PALETTE.gold} strokeWidth={2.2} />
          <text x={1150} y={485} fill={PALETTE.gold} fontFamily={FONTS.serif} fontSize={44} fontStyle="italic">India</text>
        </g>

        {/* Converging Antarctica block */}
        <g transform={`translate(0, ${interpolate(converge, [0, 1], [130, -75])})`}>
          <path d={antarctica} fill="rgba(126,219,242,0.22)" stroke={PALETTE.iceLight} strokeWidth={2.2} />
          <text x={960} y={760} textAnchor="middle" fill={PALETTE.iceLight} fontFamily={FONTS.serif} fontSize={48}>Antarctica</text>
        </g>

        {/* Glowing collision seams */}
        <path
          d="M 650 615 Q 940 570, 1280 620"
          fill="none"
          stroke={PALETTE.amber}
          strokeWidth={10}
          strokeOpacity={0.35 * converge * seamGlow}
          style={{ mixBlendMode: 'screen' }}
        />
        <path
          d="M 650 615 Q 940 570, 1280 620"
          fill="none"
          stroke={PALETTE.ochre}
          strokeWidth={3.5}
          strokeOpacity={converge}
        />
      </svg>

      <EditorialLowerThird label="Gondwana Assembly · Collision Seams" accent={PALETTE.ochre} />
      <DeepTimeRail ma={ma} range={[650, 450]} />
    </AbsoluteFill>
  );
};
