import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { arc } from 'd3-shape';
import { geoOrthographic, geoPath } from 'd3-geo';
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

export const Scene18CrustLimit: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const rise = ease(frame, 0, 36);
  const qPulse = 0.55 + 0.45 * Math.sin(frame * 0.14);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="crystal_macro_l" duration={duration} tint="deep" opacity={0.34} zoom={[1.03, 1.1]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Dashed uncertain summit profile */}
        <path
          d="M 220 560 L 620 260 L 820 380 L 1060 190 L 1320 350 L 1700 560"
          fill="none"
          stroke={PALETTE.iceLight}
          strokeOpacity={0.45 * qPulse}
          strokeWidth={2.5}
          strokeDasharray="12 10"
        />
        <text
          x={1060}
          y={168}
          textAnchor="middle"
          fill={PALETTE.iceLight}
          fillOpacity={0.85 * qPulse}
          fontFamily={FONTS.serif}
          fontSize={118}
          fontStyle="italic"
        >
          ?
        </text>
        <text
          x={1060}
          y={455}
          textAnchor="middle"
          fill={PALETTE.mist}
          fontFamily={FONTS.sans}
          fontSize={20}
          letterSpacing={2.4}
        >
          EXACT SUMMIT HEIGHT UNKNOWN
        </text>

        {/* Solid measured layered crustal strata beneath */}
        {[
          { y: 560, h: 90, fill: '#1A2937', label: 'UPPER CRUST' },
          { y: 650, h: 110, fill: '#2B252E', label: 'MIDDLE CRUST' },
          { y: 760, h: 165, fill: PALETTE.garnet, label: 'HIGH-PRESSURE ROOT · MEASURED BY ZIRCON' },
        ].map((s, i) => {
          const w = 1480 * ease(frame, i * 10, 28);
          return (
            <g key={s.label}>
              <rect
                x={220}
                y={s.y}
                width={w}
                height={s.h}
                fill={s.fill}
                fillOpacity={0.86}
                stroke={i === 2 ? PALETTE.amber : PALETTE.cyan}
                strokeOpacity={0.5}
                strokeWidth={1.6}
              />
              <text
                x={252}
                y={s.y + s.h * 0.58}
                fill={i === 2 ? PALETTE.gold : PALETTE.chalk}
                fontFamily={FONTS.sans}
                fontSize={19}
                fontWeight={700}
                letterSpacing={2}
                opacity={rise}
              >
                {s.label}
              </text>
            </g>
          );
        })}
      </svg>

      <EditorialLowerThird label="Zircons Measure Crustal Depth, Not Summit Metres" accent={PALETTE.gold} />
      <DeepTimeRail ma={500} />
    </AbsoluteFill>
  );
};

export const Scene19GlobalShare: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const sweep = ease(frame, 0, 48);

  const antPath = useMemo(() => {
    const topo = worldData as unknown as Topology;
    const countries = feature(topo, topo.objects.countries) as GeoJSON.FeatureCollection;
    const ant = countries.features.find((f) => String(f.id) === '010');
    const proj = geoOrthographic().scale(360).translate([960, 520]).rotate([15, 90, 0]);
    return ant ? geoPath(proj)(ant) || '' : '';
  }, []);

  const outerArc = arc<unknown>()
    .innerRadius(328)
    .outerRadius(354)
    .startAngle(-Math.PI / 2)
    .endAngle(-Math.PI / 2 + Math.PI * 2 * 0.55 * sweep)
    .cornerRadius(12)({}) || '';

  const innerArc = arc<unknown>()
    .innerRadius(276)
    .outerRadius(300)
    .startAngle(-Math.PI / 2)
    .endAngle(-Math.PI / 2 + Math.PI * 2 * 0.46 * sweep)
    .cornerRadius(12)({}) || '';

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="himalaya_l" duration={duration} tint="ice" opacity={0.3} zoom={[1.05, 1.12]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Antarctica silhouette */}
        <path d={antPath} fill={PALETTE.iceLight} fillOpacity={0.22} stroke={PALETTE.cyan} strokeWidth={2.2} />

        {/* Track rings */}
        <g transform="translate(960, 520)">
          <circle r={341} fill="none" stroke={PALETTE.mist} strokeOpacity={0.16} strokeWidth={24} />
          <circle r={288} fill="none" stroke={PALETTE.mist} strokeOpacity={0.14} strokeWidth={22} />
          <path d={outerArc} fill={PALETTE.ochre} />
          <path d={innerArc} fill={PALETTE.cyan} />
        </g>
      </svg>

      <div style={{ position: 'absolute', top: '28%', left: '6%' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 158, lineHeight: 0.9, color: PALETTE.cyan, fontVariantNumeric: 'tabular-nums' }}>
          {Math.round(46 * sweep)}%
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 20, letterSpacing: 2, color: PALETTE.chalk, marginTop: 10 }}>
          GLOBAL CAMBRIAN ZIRCONS
        </div>
      </div>

      <div style={{ position: 'absolute', top: '28%', right: '6%', textAlign: 'right' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 158, lineHeight: 0.9, color: PALETTE.ochre, fontVariantNumeric: 'tabular-nums' }}>
          {Math.round(55 * sweep)}%
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 20, letterSpacing: 2, color: PALETTE.gold, marginTop: 10 }}>
          HIGH-PRESSURE ROOTS
        </div>
      </div>

      <DeepTimeRail ma={539} />
    </AbsoluteFill>
  );
};

export const Scene20Gamburtsev: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const morph = ease(frame, Math.round(duration * 0.42), Math.round(duration * 0.34));

  const peaksY = [
    interpolate(morph, [0, 1], [310, 560]),
    interpolate(morph, [0, 1], [430, 565]),
    interpolate(morph, [0, 1], [245, 555]),
    interpolate(morph, [0, 1], [410, 565]),
    interpolate(morph, [0, 1], [285, 560]),
  ];
  const rootY = interpolate(morph, [0, 1], [630, 935]);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="ice_shelf_l" duration={duration} tint="ice" opacity={0.4} zoom={[1.04, 1.12]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Overlying ice sheet */}
        <rect x={0} y={180} width={1920} height={385} fill={PALETTE.iceLight} fillOpacity={0.14} />
        <line x1={0} y1={180} x2={1920} y2={180} stroke={PALETTE.cyan} strokeOpacity={0.5} strokeWidth={1.6} />

        {/* Ghost Alps-like Gamburtsev outline */}
        <path
          d="M 160 565 L 480 310 L 720 430 L 980 245 L 1240 410 L 1480 285 L 1760 565"
          fill="none"
          stroke={PALETTE.cyan}
          strokeOpacity={0.38}
          strokeDasharray="8 8"
          strokeWidth={1.8}
        />

        {/* Morphing profile: intact Gamburtsev -> eroded Gondwana roots */}
        <path
          d={`M 160 565 L 480 ${peaksY[0]} L 720 ${peaksY[1]} L 980 ${peaksY[2]} L 1240 ${peaksY[3]} L 1480 ${peaksY[4]} L 1760 565 Z`}
          fill="#162432"
          fillOpacity={0.92}
          stroke={morph > 0.5 ? PALETTE.amber : PALETTE.cyan}
          strokeWidth={2.4}
        />

        {/* Deep root keel emerging as peaks vanish */}
        <path
          d={`M 200 565 L 1720 565 L 1380 ${rootY - 70} L 960 ${rootY} L 540 ${rootY - 75} Z`}
          fill={PALETTE.ochre}
          fillOpacity={0.18 + morph * 0.44}
          stroke={PALETTE.gold}
          strokeWidth={2}
          style={{ mixBlendMode: 'screen' }}
        />
      </svg>

      <div style={{ position: 'absolute', top: '12%', left: '6%' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 96, color: PALETTE.chalk, lineHeight: 0.96 }}>
          {morph < 0.5 ? (
            <>
              Gamburtsev Range
              <span style={{ display: 'block', fontStyle: 'italic', color: PALETTE.cyan }}>Intact · 3,400 m</span>
            </>
          ) : (
            <>
              Gondwana Supermountains
              <span style={{ display: 'block', fontStyle: 'italic', color: PALETTE.ochre }}>Eroded to Roots</span>
            </>
          )}
        </div>
      </div>

      <DeepTimeRail ma={Math.round(interpolate(morph, [0, 1], [35, 520]))} />
    </AbsoluteFill>
  );
};

export const Scene21Nutrients: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="glacier_river_l" duration={duration} tint="teal" opacity={0.46} panX={[0, -30]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Falling rain streaks */}
        {Array.from({ length: 44 }).map((_, i) => {
          const t = (frame * 0.032 + seeded(i, 61)) % 1;
          const x = 120 + seeded(i, 62) * 840 - t * 90;
          const y = 80 + t * 540;
          return (
            <line
              key={i}
              x1={x}
              y1={y}
              x2={x - 12}
              y2={y + 34}
              stroke={PALETTE.iceLight}
              strokeOpacity={0.42}
              strokeWidth={1.5}
            />
          );
        })}

        {/* Weathering mountain slope */}
        <path
          d="M 0 1080 L 0 420 L 340 280 L 660 490 L 1060 760 L 1920 820 L 1920 1080 Z"
          fill="#101B26"
          fillOpacity={0.86}
          stroke={PALETTE.mist}
          strokeOpacity={0.35}
          strokeWidth={1.6}
        />

        {/* Ocean basin */}
        <rect x={980} y={720} width={940} height={360} fill={PALETTE.cyanDeep} fillOpacity={0.28} />

        {/* Phosphorus & Iron particles streaming into ocean */}
        {Array.from({ length: 76 }).map((_, i) => {
          const t = (frame * (0.013 + seeded(i, 64) * 0.008) + seeded(i, 65)) % 1;
          const x = 360 + t * 1480;
          const y = 410 + Math.pow(t, 1.15) * 430 + Math.sin(t * 12 + i) * 16;
          const isP = i % 2 === 0;
          return (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <circle r={isP ? 5 : 4.5} fill={isP ? PALETTE.gold : PALETTE.ochre} fillOpacity={0.88} />
            </g>
          );
        })}

        {/* CO2 drawdown arrows */}
        {[260, 460, 660].map((x, idx) => {
          const y = 170 + ((frame * 2.2 + idx * 45) % 150);
          return (
            <text key={x} x={x} y={y} fill={PALETTE.cyan} fillOpacity={0.75} fontFamily={FONTS.sans} fontSize={18} fontWeight={700}>
              ↓ CO₂
            </text>
          );
        })}
      </svg>

      <EditorialLowerThird label="Phosphorus & Iron Flux · CO₂ Drawdown" accent={PALETTE.gold} align="right" />
      <DeepTimeRail ma={580} />
    </AbsoluteFill>
  );
};
