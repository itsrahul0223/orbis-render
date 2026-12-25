import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { area, curveMonotoneX, line } from 'd3-shape';
import { scaleLinear } from 'd3-scale';
import { geoGraticule10, geoOrthographic, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology } from 'topojson-specification';
import worldData from 'world-atlas/countries-110m.json';
import {
  ChannelLogo,
  DeepTimeRail,
  EditorialLowerThird,
  FONTS,
  FPS,
  PALETTE,
  PlateVideo,
  SubscribePill,
  ease,
  seeded,
} from './shared';

const Short1Hook: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const descend = interpolate(frame, [0, duration], [0, 1], { extrapolateRight: 'clamp' });
  const glow = 0.72 + 0.24 * Math.sin(frame * 0.12);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="ice_aerial_p" duration={duration} tint="ice" opacity={0.48} zoom={[1.05, 1.18]} panY={[0, -36]} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="sh1Glow" cx="50%" cy="72%" r="44%">
            <stop offset="0%" stopColor={PALETTE.amber} stopOpacity={0.75 * glow} />
            <stop offset="55%" stopColor={PALETTE.ochre} stopOpacity={0.32 * glow} />
            <stop offset="100%" stopColor={PALETTE.abyss} stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#sh1Glow)" style={{ mixBlendMode: 'screen' }} />
        {[0, 1, 2].map((i) => {
          const y = 780 + i * 130 - descend * (55 + i * 42);
          return (
            <path
              key={i}
              d={`M -30 ${y} Q 540 ${y - 52 + i * 24}, 1110 ${y + 18} L 1110 ${y + 135} L -30 ${y + 135} Z`}
              fill={PALETTE.iceLight}
              fillOpacity={0.14 + i * 0.05}
              stroke={PALETTE.cyan}
              strokeOpacity={0.4}
              strokeWidth={1.6}
            />
          );
        })}
        <path
          d={`M 60 1560 L 290 ${1230 - descend * 35} L 540 ${1120 - descend * 45} L 800 ${1245 - descend * 30} L 1020 1560 Z`}
          fill={PALETTE.garnet}
          fillOpacity={0.68}
          stroke={PALETTE.amber}
          strokeWidth={2.6}
        />
      </svg>
      <div style={{ position: 'absolute', top: '17%', left: '6%', right: '6%', textAlign: 'center' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 132, lineHeight: 0.92, color: PALETTE.chalk }}>
          Himalaya Roots
          <span style={{ display: 'block', fontStyle: 'italic', color: PALETTE.cyan }}>Under the Ice</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Short2Cores: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const drop = ease(frame, 0, 26);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="polar_ship_p" duration={duration} tint="teal" opacity={0.46} zoom={[1.04, 1.14]} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(455, ${interpolate(drop, [0, 1], [-180, 0])})`}>
          <rect x={0} y={420} width={170} height={820} rx={14} fill="rgba(223,246,255,0.12)" stroke={PALETTE.cyan} strokeWidth={2.2} />
          {[
            { y: 455, h: 150, c: '#264459' },
            { y: 605, h: 140, c: '#6B4236' },
            { y: 745, h: 185, c: '#2E3B47' },
            { y: 930, h: 160, c: '#8B5A3C' },
            { y: 1090, h: 130, c: '#1E3240' },
          ].map((b) => (
            <rect key={b.y} x={12} y={b.y} width={146} height={b.h} fill={b.c} fillOpacity={0.82} />
          ))}
        </g>
        {Array.from({ length: 65 }).map((_, i) => {
          const t = (frame * 0.02 + seeded(i, 81)) % 1;
          const x = 540 + (seeded(i, 82) - 0.5) * 420 * t;
          const y = 1235 + t * 290;
          return <circle key={i} cx={x} cy={y} r={3.5} fill={i % 2 === 0 ? PALETTE.gold : PALETTE.cyan} fillOpacity={1 - t * 0.6} />;
        })}
      </svg>
      <EditorialLowerThird label="Antarctic Margin · Ocean Drill Cores" accent={PALETTE.cyan} portrait />
    </AbsoluteFill>
  );
};

const Short3Zircons: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const count = Math.round(ease(frame, 4, Math.max(36, duration - 28)) * 1712);
  const decay = ease(frame, 8, duration - 20);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="crystal_macro_p" duration={duration} tint="ochre" opacity={0.42} zoom={[1.05, 1.15]} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <polygon
          points="540,680 710,810 710,1130 540,1260 370,1130 370,810"
          fill="rgba(233,196,106,0.16)"
          stroke={PALETTE.gold}
          strokeWidth={3}
        />
        {Array.from({ length: 12 }).map((_, i) => {
          const cx = 440 + (i % 3) * 100;
          const cy = 830 + Math.floor(i / 3) * 92;
          const isPb = i / 12 < decay;
          return (
            <g key={i} transform={`translate(${cx}, ${cy})`}>
              <circle r={24} fill={isPb ? PALETTE.cyan : PALETTE.ochre} fillOpacity={0.9} />
              <text textAnchor="middle" y={7} fill={PALETTE.abyss} fontFamily={FONTS.sans} fontSize={18} fontWeight={700}>
                {isPb ? 'Pb' : 'U'}
              </text>
            </g>
          );
        })}
      </svg>
      <div style={{ position: 'absolute', top: '16%', left: '6%', right: '6%', textAlign: 'center' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 184, lineHeight: 0.88, color: PALETTE.gold, fontVariantNumeric: 'tabular-nums' }}>
          {count.toLocaleString('en-US')}
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 28, letterSpacing: 2.4, color: PALETTE.chalk, marginTop: 12 }}>
          ZIRCON CRYSTALS · U–Pb CLOCK
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Short4Spike: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const draw = ease(frame, 0, Math.max(40, duration - 24));
  const xScale = scaleLinear().domain([1000, 0]).range([90, 990]);
  const yScale = scaleLinear().domain([0, 1]).range([1320, 740]);

  const data = useMemo(
    () =>
      Array.from({ length: 81 }, (_, i) => {
        const ma = 1000 - i * 12.5;
        const v = Math.min(1, 0.06 + Math.exp(-Math.pow((ma - 545) / 74, 2)) * 0.92 + Math.exp(-Math.pow((ma - 620) / 40, 2)) * 0.42);
        return { ma, v };
      }),
    []
  );

  const fullLine = line<{ ma: number; v: number }>().x((d) => xScale(d.ma)).y((d) => yScale(d.v)).curve(curveMonotoneX)(data) || '';
  const peakArea = area<{ ma: number; v: number }>().x((d) => xScale(d.ma)).y0(1320).y1((d) => yScale(d.v)).curve(curveMonotoneX)(
    data.filter((d) => d.ma <= 650 && d.ma >= 450)
  ) || '';

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="himalaya_p" duration={duration} tint="ochre" opacity={0.38} zoom={[1.04, 1.14]} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <path d={peakArea} fill={PALETTE.ochre} fillOpacity={0.55 * draw} />
        <path d={fullLine} fill="none" stroke={PALETTE.iceLight} strokeWidth={4} strokeDasharray="1600" strokeDashoffset={1600 * (1 - draw)} />
        <line x1={90} y1={1320} x2={990} y2={1320} stroke={PALETTE.mist} strokeOpacity={0.4} strokeWidth={2} />
      </svg>
      <div style={{ position: 'absolute', top: '16%', left: '6%', right: '6%', textAlign: 'center' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 138, lineHeight: 0.9, color: PALETTE.gold, fontVariantNumeric: 'tabular-nums' }}>
          650–450 Ma
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 28, letterSpacing: 2.2, color: PALETTE.chalk, marginTop: 14 }}>
          GONDWANA COLLISION PEAK
        </div>
      </div>
      <DeepTimeRail ma={550} range={[650, 450]} portrait />
    </AbsoluteFill>
  );
};

const Short5Lutetium: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const pulse = 0.72 + 0.28 * Math.sin(frame * 0.14);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="crystal_macro_p" duration={duration} tint="ochre" opacity={0.36} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <circle cx={540} cy={960} r={160 + pulse * 14} fill={PALETTE.garnet} fillOpacity={0.78} stroke={PALETTE.amber} strokeWidth={3} />
        <text x={540} y={972} textAnchor="middle" fill={PALETTE.chalk} fontFamily={FONTS.serif} fontSize={62} fontStyle="italic">
          Garnet
        </text>
        {Array.from({ length: 42 }).map((_, i) => {
          const a = seeded(i, 91) * Math.PI * 2;
          const t = (frame * 0.024 + seeded(i, 92)) % 1;
          const r = interpolate(t, [0, 1], [440, 145]);
          return <circle key={i} cx={540 + Math.cos(a) * r} cy={960 + Math.sin(a) * r} r={6} fill={PALETTE.cyan} fillOpacity={1 - t * 0.5} />;
        })}
      </svg>
      <EditorialLowerThird label="Low Lutetium · High-Pressure Roots" accent={PALETTE.amber} align="center" portrait />
    </AbsoluteFill>
  );
};

const Short6Eroded: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const erode = ease(frame, 4, Math.max(30, duration - 20));
  const peakY = interpolate(erode, [0, 1], [620, 990]);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="ice_aerial_p" duration={duration} tint="ice" opacity={0.44} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <path d="M 80 1010 L 360 660 L 540 580 L 760 690 L 1000 1010" fill="none" stroke={PALETTE.iceLight} strokeOpacity={0.45} strokeDasharray="10 10" strokeWidth={2.5} />
        <path d={`M 80 1010 L 360 ${peakY + 40} L 540 ${peakY} L 760 ${peakY + 55} L 1000 1010 Z`} fill={PALETTE.slate} stroke={PALETTE.cyan} strokeWidth={2.5} />
        <path d="M 110 1010 L 970 1010 L 760 1310 L 540 1390 L 310 1300 Z" fill={PALETTE.ochre} fillOpacity={0.28 + erode * 0.38} stroke={PALETTE.gold} strokeWidth={2.5} />
      </svg>
      <div style={{ position: 'absolute', top: '16%', left: '6%', right: '6%', textAlign: 'center' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 122, lineHeight: 0.94, color: PALETTE.chalk }}>
          Peaks Gone,
          <span style={{ display: 'block', fontStyle: 'italic', color: PALETTE.ochre }}>Roots Sealed</span>
        </div>
      </div>
      <DeepTimeRail ma={450} portrait />
    </AbsoluteFill>
  );
};

const Short7Cambrian: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const draw = ease(frame, 0, Math.max(40, duration - 24));
  const xScale = scaleLinear().domain([0, 1]).range([90, 990]);
  const yScale = scaleLinear().domain([0, 1]).range([1320, 760]);
  const pts = Array.from({ length: 32 }, (_, i) => i / 31);
  const o2 = line<number>().x((t) => xScale(t)).y((t) => yScale(0.15 + 0.78 * Math.pow(t, 1.3))).curve(curveMonotoneX)(pts) || '';

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="glacier_river_p" duration={duration} tint="teal" opacity={0.46} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        {Array.from({ length: 42 }).map((_, i) => {
          const t = (frame * 0.016 + seeded(i, 95)) % 1;
          return (
            <circle
              key={i}
              cx={100 + seeded(i, 96) * 880}
              cy={1380 - t * 720}
              r={4 + seeded(i, 97) * 7}
              fill="none"
              stroke={PALETTE.cyan}
              strokeOpacity={0.7 * (1 - t * 0.4)}
              strokeWidth={1.8}
            />
          );
        })}
        <path d={o2} fill="none" stroke={PALETTE.gold} strokeWidth={5} strokeDasharray="1400" strokeDashoffset={1400 * (1 - draw)} />
      </svg>
      <div style={{ position: 'absolute', top: '16%', left: '6%', right: '6%', textAlign: 'center' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 156, lineHeight: 0.9, color: PALETTE.gold, fontVariantNumeric: 'tabular-nums' }}>
          539 Ma
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 28, letterSpacing: 2.2, color: PALETTE.chalk, marginTop: 12 }}>
          P & Fe → O₂ → CAMBRIAN EXPLOSION
        </div>
      </div>
      <DeepTimeRail ma={539} portrait />
    </AbsoluteFill>
  );
};

const Short8Closing: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const pull = ease(frame, 0, Math.max(36, duration - 12));
  const scale = interpolate(pull, [0, 1], [620, 320]);
  const { land, ant, grat } = useMemo(() => {
    const topo = worldData as unknown as Topology;
    const countries = feature(topo, topo.objects.countries) as GeoJSON.FeatureCollection;
    return { land: countries, ant: countries.features.find((f) => String(f.id) === '010'), grat: geoGraticule10() };
  }, []);
  const proj = geoOrthographic().scale(scale).translate([540, 920]).rotate([-25 * pull, 88 - 34 * pull, 0]);
  const pathGen = geoPath(proj);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="ice_aerial_p" duration={duration} tint="ice" opacity={interpolate(pull, [0, 1], [0.45, 0.16])} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <circle cx={540} cy={920} r={scale} fill="#0F2C40" stroke={PALETTE.cyan} strokeWidth={2.2} />
        <path d={pathGen(grat) || ''} fill="none" stroke={PALETTE.cyan} strokeOpacity={0.14} />
        <path d={pathGen(land) || ''} fill={PALETTE.slate} stroke={PALETTE.mist} strokeOpacity={0.4} />
        {ant && <path d={pathGen(ant) || ''} fill={PALETTE.iceLight} fillOpacity={0.85} stroke={PALETTE.cyan} strokeWidth={2} />}
      </svg>
      <div style={{ position: 'absolute', bottom: '20%', left: '6%', right: '6%', textAlign: 'center' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 78, fontStyle: 'italic', lineHeight: 1.04, color: PALETTE.chalk }}>
          Not Proven — Yet Life May Owe Its Breath to Ice
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const SCENES = [
  { id: 1, start: 0.0, end: 7.2, Component: Short1Hook },
  { id: 2, start: 7.2, end: 13.6, Component: Short2Cores },
  { id: 3, start: 13.6, end: 20.8, Component: Short3Zircons },
  { id: 4, start: 20.8, end: 31.3, Component: Short4Spike },
  { id: 5, start: 31.3, end: 38.7, Component: Short5Lutetium },
  { id: 6, start: 38.7, end: 45.0, Component: Short6Eroded },
  { id: 7, start: 45.0, end: 55.8, Component: Short7Cambrian },
  { id: 8, start: 55.8, end: 63.0, Component: Short8Closing },
];

export const AntShort2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
    <Audio src={staticFile('ant/short_voice.mp3')} />
    {SCENES.map(({ id, start, end, Component }) => {
      const from = Math.round(start * FPS);
      const duration = Math.max(1, Math.round((end - start) * FPS));
      return (
        <Sequence key={id} from={from} durationInFrames={duration}>
          <Component duration={duration} />
        </Sequence>
      );
    })}
    <ChannelLogo portrait />
    <SubscribePill startFrame={50 * FPS} portrait />
  </AbsoluteFill>
);
