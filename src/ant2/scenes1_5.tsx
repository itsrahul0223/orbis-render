import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { noise2D } from '@remotion/noise';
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

const buildRidgePath = (
  seed: number,
  baseY: number,
  amp: number,
  xShift: number,
  width = 1920,
  height = 1080
) => {
  let d = `M 0 ${height} L 0 ${baseY}`;
  for (let x = 0; x <= width; x += 24) {
    const n1 = noise2D(`r1-${seed}`, (x + xShift) * 0.0022, seed * 3.1);
    const n2 = noise2D(`r2-${seed}`, (x + xShift) * 0.0065, seed * 7.4) * 0.42;
    const ridge = Math.abs(n1 + n2);
    const y = baseY - ridge * amp;
    d += ` L ${x} ${y.toFixed(1)}`;
  }
  return `${d} L ${width} ${height} Z`;
};

export const Scene1Hook: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const descend = interpolate(frame, [0, duration], [0, 1], { extrapolateRight: 'clamp' });
  const rootGlow = 0.72 + 0.22 * Math.sin(frame * 0.09);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="ice_aerial_l" duration={duration} tint="ice" opacity={0.44} zoom={[1.05, 1.18]} panY={[0, -40]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="s1RootGlow" cx="50%" cy="88%" r="46%">
            <stop offset="0%" stopColor={PALETTE.amber} stopOpacity={0.7 * rootGlow} />
            <stop offset="48%" stopColor={PALETTE.ochre} stopOpacity={0.34 * rootGlow} />
            <stop offset="100%" stopColor={PALETTE.abyss} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="s1IceBand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PALETTE.iceLight} stopOpacity="0.48" />
            <stop offset="100%" stopColor={PALETTE.cyanDeep} stopOpacity="0.06" />
          </linearGradient>
        </defs>

        <rect width="1920" height="1080" fill="url(#s1RootGlow)" style={{ mixBlendMode: 'screen' }} />

        {[0, 1, 2, 3].map((layer) => {
          const yOff = -descend * (70 + layer * 48);
          const yBase = 260 + layer * 135;
          return (
            <g key={layer} transform={`translate(0, ${yOff})`}>
              <path
                d={`M -40 ${yBase} Q 480 ${yBase - 46 + layer * 14}, 960 ${yBase + 22} T 1960 ${yBase - 24} L 1960 ${yBase + 150} L -40 ${yBase + 150} Z`}
                fill="url(#s1IceBand)"
                stroke={PALETTE.cyan}
                strokeOpacity={0.28 + layer * 0.12}
                strokeWidth={1.4}
              />
            </g>
          );
        })}

        <g transform={`translate(0, ${interpolate(descend, [0, 1], [60, -18])})`}>
          <path
            d="M 120 1080 L 420 790 L 620 885 L 940 700 L 1230 850 L 1490 760 L 1820 1080 Z"
            fill={PALETTE.garnet}
            fillOpacity={0.62}
            stroke={PALETTE.amber}
            strokeWidth={2.4}
          />
          <path
            d="M 260 1080 L 660 855 L 940 735 L 1220 880 L 1640 1080 Z"
            fill={PALETTE.ochre}
            fillOpacity={0.38}
            style={{ mixBlendMode: 'screen' }}
          />
        </g>
      </svg>

      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '6%',
          right: '6%',
          textAlign: 'center',
          transform: `translate3d(0, ${interpolate(descend, [0, 1], [0, -28])}px, 0)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.serif,
            fontSize: 138,
            lineHeight: 0.94,
            color: PALETTE.chalk,
            letterSpacing: -1.5,
          }}
        >
          Beneath Three Kilometres
          <span style={{ display: 'block', fontStyle: 'italic', color: PALETTE.cyan }}>
            of Antarctic Ice
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene2Ridgelines: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, duration], [0, 140]);
  const rise = ease(frame, 0, 26);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="ice_aerial_l" duration={duration} tint="deep" opacity={0.42} zoom={[1.06, 1.15]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="s2SkyGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PALETTE.cyan} stopOpacity="0.22" />
            <stop offset="100%" stopColor={PALETTE.abyss} stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="1920" height="720" fill="url(#s2SkyGlow)" />
        {[
          { seed: 1, y: 540, amp: 260, fill: '#122230', stroke: PALETTE.cyan, speed: 0.3 },
          { seed: 2, y: 650, amp: 290, fill: '#182A3A', stroke: PALETTE.iceLight, speed: 0.6 },
          { seed: 3, y: 775, amp: 270, fill: '#221E28', stroke: PALETTE.ochre, speed: 1.0 },
          { seed: 4, y: 900, amp: 220, fill: '#0C1219', stroke: PALETTE.gold, speed: 1.4 },
        ].map((r) => (
          <path
            key={r.seed}
            d={buildRidgePath(r.seed, r.y, r.amp * (0.45 + 0.55 * rise), drift * r.speed)}
            fill={r.fill}
            fillOpacity={0.86}
            stroke={r.stroke}
            strokeOpacity={0.55}
            strokeWidth={1.6}
          />
        ))}
      </svg>

      <div style={{ position: 'absolute', top: '14%', right: '6%', textAlign: 'right' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 108, color: PALETTE.chalk, lineHeight: 0.96 }}>
          Himalaya-Scale
          <span style={{ display: 'block', fontStyle: 'italic', color: PALETTE.amber }}>Supermountains</span>
        </div>
      </div>
      <EditorialLowerThird label="Earth & Planetary Science Letters · 2026" accent={PALETTE.gold} />
    </AbsoluteFill>
  );
};

export const Scene3Erosion: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const erode = ease(frame, 8, Math.max(30, duration - 24));
  const ghostPath = buildRidgePath(7, 620, 340, 20);
  const currentPath = buildRidgePath(7, 620, interpolate(erode, [0, 1], [340, 18]), 20);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="ice_shelf_l" duration={duration} tint="ochre" opacity={0.38} zoom={[1.08, 1.02]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Ghost outline of vanished peaks */}
        <path
          d={ghostPath}
          fill="none"
          stroke={PALETTE.iceLight}
          strokeOpacity={0.48}
          strokeWidth={2}
          strokeDasharray="10 10"
        />
        {/* Eroding mountain profile */}
        <path d={currentPath} fill="#141F2B" fillOpacity={0.92} stroke={PALETTE.cyan} strokeWidth={2} />
        {/* Deep glowing roots below */}
        <path
          d="M 160 620 L 1760 620 L 1460 890 L 960 980 L 480 875 Z"
          fill={PALETTE.ochre}
          fillOpacity={0.22 + erode * 0.36}
          stroke={PALETTE.amber}
          strokeWidth={2}
          style={{ mixBlendMode: 'screen' }}
        />
      </svg>

      <div style={{ position: 'absolute', top: '13%', left: '6%' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 102, color: PALETTE.chalk, lineHeight: 0.96 }}>
          Peaks Vanished,
          <span style={{ display: 'block', fontStyle: 'italic', color: PALETTE.ochre }}>Roots Endured</span>
        </div>
      </div>
      <EditorialLowerThird label="Deep Crushed Crustal Roots" accent={PALETTE.ochre} align="right" />
      <DeepTimeRail ma={Math.round(interpolate(erode, [0, 1], [550, 450]))} />
    </AbsoluteFill>
  );
};

export const Scene4Globe: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const rot = interpolate(frame, [0, duration], [0, 32]);
  const iceFill = ease(frame, 10, Math.max(40, duration - 35));

  const { land, ant, graticule } = useMemo(() => {
    const topo = worldData as unknown as Topology;
    const countries = feature(topo, topo.objects.countries) as GeoJSON.FeatureCollection;
    const antFeat = countries.features.find((f) => String(f.id) === '010');
    return { land: countries, ant: antFeat, graticule: geoGraticule10() };
  }, []);

  const projection = geoOrthographic()
    .scale(430)
    .translate([720, 560])
    .rotate([rot, 90, 0]);
  const pathGen = geoPath(projection);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="ice_aerial_l" duration={duration} tint="ice" opacity={0.32} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="s4Globe" cx="42%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#1B3548" />
            <stop offset="100%" stopColor="#070E16" />
          </radialGradient>
        </defs>
        <circle cx={720} cy={560} r={430} fill="url(#s4Globe)" stroke={PALETTE.cyan} strokeOpacity={0.4} strokeWidth={1.8} />
        <path d={pathGen(graticule) || ''} fill="none" stroke={PALETTE.cyan} strokeOpacity={0.14} strokeWidth={1} />
        <path d={pathGen(land) || ''} fill={PALETTE.slate} stroke={PALETTE.mist} strokeOpacity={0.45} strokeWidth={1} />
        {ant && (
          <path
            d={pathGen(ant) || ''}
            fill={PALETTE.iceLight}
            fillOpacity={0.25 + 0.72 * iceFill}
            stroke={PALETTE.cyan}
            strokeWidth={2.5}
          />
        )}
      </svg>

      <div style={{ position: 'absolute', top: '30%', right: '6.5%', textAlign: 'right' }}>
        <div
          style={{
            fontFamily: FONTS.serif,
            fontSize: 196,
            lineHeight: 0.9,
            color: PALETTE.iceLight,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {(iceFill * 99.5).toFixed(1)}%
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 24,
            letterSpacing: 2.2,
            textTransform: 'uppercase',
            color: PALETTE.cyan,
            marginTop: 14,
          }}
        >
          Buried Under Ice
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene5Sediment: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const settle = ease(frame, 0, duration);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="ice_shelf_l" duration={duration} tint="teal" opacity={0.42} panX={[0, -35]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Advancing glacier shelf */}
        <path
          d="M 0 260 L 760 310 L 820 450 L 0 470 Z"
          fill={PALETTE.iceLight}
          fillOpacity={0.34}
          stroke={PALETTE.cyan}
          strokeWidth={2}
        />
        {/* Continental slope & ocean floor */}
        <path
          d="M 0 470 L 740 470 C 960 470, 1080 860, 1340 890 L 1920 910 L 1920 1080 L 0 1080 Z"
          fill="#0D1722"
          stroke={PALETTE.mist}
          strokeOpacity={0.35}
          strokeWidth={1.6}
        />
        {/* Growing stratified seafloor sediment bands */}
        {[0, 1, 2].map((b) => (
          <path
            key={b}
            d={`M 1120 ${905 - b * 24 * settle} Q 1520 ${892 - b * 28 * settle}, 1920 ${918 - b * 20 * settle} L 1920 1080 L 1120 1080 Z`}
            fill={b === 2 ? PALETTE.gold : b === 1 ? PALETTE.ochre : PALETTE.cyanDeep}
            fillOpacity={0.28 + b * 0.14}
          />
        ))}
        {/* Streaming glacial sediment particles */}
        {Array.from({ length: 95 }).map((_, i) => {
          const t = ((frame * (0.011 + seeded(i, 2) * 0.009) + seeded(i, 1)) % 1);
          const x = 680 + t * 1160;
          const y =
            430 +
            Math.pow(t, 1.35) * 440 +
            Math.sin(t * 14 + i) * (18 * (1 - t));
          const r = 2.2 + seeded(i, 3) * 3.6;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={i % 5 === 0 ? PALETTE.gold : i % 3 === 0 ? PALETTE.ochre : PALETTE.cyan}
              fillOpacity={0.85}
            />
          );
        })}
      </svg>

      <EditorialLowerThird label="Glacial Erosion · Offshore Archive" accent={PALETTE.cyan} />
    </AbsoluteFill>
  );
};
