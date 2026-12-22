import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { noise2D } from '@remotion/noise';
import {
  DeepTimeRail,
  EditorialLowerThird,
  FONTS,
  PALETTE,
  PlateVideo,
  ease,
} from './shared';

export const Scene14BeltScale: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const draw = ease(frame, 0, 52);
  const pulse = 0.72 + 0.28 * Math.sin(frame * 0.12);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="himalaya_l" duration={duration} tint="ochre" opacity={0.36} zoom={[1.04, 1.12]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Subtle latitude/longitude grid */}
        {[240, 440, 640, 840].map((y) => (
          <line key={y} x1={100} y1={y} x2={1820} y2={y} stroke={PALETTE.cyan} strokeOpacity={0.1} />
        ))}

        {/* 20,000 km Gondwana Supermountain belt */}
        <path
          d="M 150 470 C 460 320, 740 610, 1080 420 C 1380 260, 1580 510, 1780 390"
          fill="none"
          stroke={PALETTE.amber}
          strokeWidth={16}
          strokeOpacity={0.28 * pulse}
          strokeDasharray="2200"
          strokeDashoffset={2200 * (1 - draw)}
          style={{ mixBlendMode: 'screen' }}
        />
        <path
          d="M 150 470 C 460 320, 740 610, 1080 420 C 1380 260, 1580 510, 1780 390"
          fill="none"
          stroke={PALETTE.ochre}
          strokeWidth={4.5}
          strokeDasharray="2200"
          strokeDashoffset={2200 * (1 - draw)}
        />
        <text x={150} y={320} fill={PALETTE.gold} fontFamily={FONTS.serif} fontSize={108} style={{fontVariantNumeric:"tabular-nums"}}>
          ~20,000 km
        </text>
        <text x={154} y={362} fill={PALETTE.chalk} fontFamily={FONTS.sans} fontSize={20} letterSpacing={2.2}>
          COMBINED GONDWANA COLLISION BELTS
        </text>

        {/* 2,400 km Himalaya comparison at exact proportional scale (12% length) */}
        <path
          d="M 150 725 Q 250 700, 355 728"
          fill="none"
          stroke={PALETTE.cyan}
          strokeWidth={5}
          strokeDasharray="240"
          strokeDashoffset={240 * (1 - draw)}
        />
        <text x={395} y={736} fill={PALETTE.cyan} fontFamily={FONTS.serif} fontSize={54} fontStyle="italic">
          2,400 km · Modern Himalaya
        </text>
      </svg>

      <EditorialLowerThird label="Over Twice the Alpine-Himalayan System" accent={PALETTE.amber} align="right" />
      <DeepTimeRail ma={580} />
    </AbsoluteFill>
  );
};

export const Scene15Himalaya: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const pan = interpolate(frame, [0, duration], [0, 95]);
  const rise = ease(frame, 0, 30);

  let ridge = 'M 0 1080 L 0 740';
  for (let x = 0; x <= 1920; x += 20) {
    const n = Math.abs(noise2D('him', (x + pan) * 0.0028, 2.2));
    const y = 760 - n * 420 * (0.4 + 0.6 * rise);
    ridge += ` L ${x} ${y.toFixed(1)}`;
  }
  ridge += ' L 1920 1080 Z';

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="himalaya_l" duration={duration} tint="ice" opacity={0.56} zoom={[1.06, 1.15]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* 8,000 m elevation datum line */}
        <line x1={120} y1={360} x2={1800} y2={360} stroke={PALETTE.cyan} strokeOpacity={0.55} strokeDasharray="8 8" strokeWidth={1.6} />
        <text x={1795} y={342} textAnchor="end" fill={PALETTE.cyan} fontFamily={FONTS.sans} fontSize={20} letterSpacing={2}>
          8,000 M ELEVATION LINE
        </text>
        <path d={ridge} fill="#0B131C" fillOpacity={0.65} stroke={PALETTE.iceLight} strokeOpacity={0.7} strokeWidth={2} />
      </svg>

      <div style={{ position: 'absolute', top: '13%', left: '6%' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 144, lineHeight: 0.9, color: PALETTE.chalk, fontVariantNumeric: 'tabular-nums' }}>
          8,000 m<span style={{ color: PALETTE.cyan, fontStyle: 'italic' }}>+</span>
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 22, letterSpacing: 2.2, color: PALETTE.mist, marginTop: 12, textTransform: 'uppercase' }}>
          Modern Himalaya · 2,400 km Arc
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene16BengalFan: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const fanGrow = ease(frame, 0, 56);
  const ghostReveal = ease(frame, Math.round(duration * 0.38), 42);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="glacier_river_l" duration={duration} tint="teal" opacity={0.44} zoom={[1.04, 1.14]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="s16RealFan" cx="50%" cy="10%" r="85%">
            <stop offset="0%" stopColor={PALETTE.cyan} stopOpacity="0.72" />
            <stop offset="100%" stopColor={PALETTE.cyanDeep} stopOpacity="0.06" />
          </radialGradient>
          <radialGradient id="s16GhostFan" cx="50%" cy="10%" r="85%">
            <stop offset="0%" stopColor={PALETTE.amber} stopOpacity="0.65" />
            <stop offset="100%" stopColor={PALETTE.ochre} stopOpacity="0.05" />
          </radialGradient>
        </defs>

        {/* Modern Bengal Fan */}
        <g transform={`translate(520, 210) scale(${0.4 + 0.6 * fanGrow})`}>
          <path d="M 0 0 L -290 620 Q 0 710, 290 620 Z" fill="url(#s16RealFan)" stroke={PALETTE.cyan} strokeWidth={2} />
          <text x={0} y={715} textAnchor="middle" fill={PALETTE.cyan} fontFamily={FONTS.serif} fontSize={44}>
            Modern Bengal Fan
          </text>
        </g>

        {/* Ghost Fan of equal volume from Gondwana Australian tail */}
        <g transform={`translate(1360, 210) scale(${0.4 + 0.6 * ghostReveal})`} opacity={ghostReveal}>
          <path
            d="M 0 0 L -290 620 Q 0 710, 290 620 Z"
            fill="url(#s16GhostFan)"
            stroke={PALETTE.gold}
            strokeWidth={2.2}
            strokeDasharray="10 8"
          />
          <text x={0} y={715} textAnchor="middle" fill={PALETTE.gold} fontFamily={FONTS.serif} fontSize={44} fontStyle="italic">
            Ancient Gondwana Debris
          </text>
        </g>

        {/* Equal-volume connector */}
        <line
          x1={760}
          y1={530}
          x2={1120}
          y2={530}
          stroke={PALETTE.chalk}
          strokeOpacity={0.55 * ghostReveal}
          strokeDasharray="6 6"
          strokeWidth={2}
        />
        <text x={940} y={512} textAnchor="middle" fill={PALETTE.chalk} fontFamily={FONTS.serif} fontSize={52} opacity={ghostReveal}>
          ≈
        </text>
      </svg>

      <EditorialLowerThird label="Ganga–Brahmaputra Scale Sediment Fan" accent={PALETTE.gold} />
      <DeepTimeRail ma={520} />
    </AbsoluteFill>
  );
};

export const Scene17MultiBelts: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const belts = [
    { label: 'EAST AFRICAN OROGEN', ma: '650–600 Ma', x: 240, y: 310, w: 460 },
    { label: 'KUUNGA–PINJARRA BELT', ma: '570–530 Ma', x: 640, y: 470, w: 520 },
    { label: 'ROSS–DELAMERIAN ARC', ma: '515–480 Ma', x: 1020, y: 630, w: 500 },
    { label: 'LATE GONDWANA SUTURES', ma: '480–450 Ma', x: 1320, y: 760, w: 420 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="himalaya_l" duration={duration} tint="deep" opacity={0.34} zoom={[1.05, 1.13]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {belts.map((b, i) => {
          const startF = Math.round((duration * 0.72 * i) / belts.length);
          const lit = ease(frame, startF, 26);
          return (
            <g key={b.label} opacity={0.22 + 0.78 * lit}>
              <line
                x1={b.x}
                y1={b.y}
                x2={b.x + b.w * lit}
                y2={b.y}
                stroke={i % 2 === 0 ? PALETTE.ochre : PALETTE.gold}
                strokeWidth={12}
                strokeLinecap="round"
              />
              <text x={b.x} y={b.y - 22} fill={PALETTE.chalk} fontFamily={FONTS.sans} fontSize={20} fontWeight={700} letterSpacing={1.8}>
                {b.label}
              </text>
              <text x={b.x + b.w} y={b.y - 22} textAnchor="end" fill={PALETTE.cyan} fontFamily={FONTS.serif} fontSize={32} fontStyle="italic">
                {b.ma}
              </text>
            </g>
          );
        })}
      </svg>

      <div style={{ position: 'absolute', top: '10%', right: '6%', textAlign: 'right' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 104, color: PALETTE.chalk, lineHeight: 0.94 }}>
          200 Million Years
          <span style={{ display: 'block', fontStyle: 'italic', color: PALETTE.amber }}>of Sequential Belts</span>
        </div>
      </div>
      <DeepTimeRail ma={Math.round(interpolate(frame, [0, duration], [650, 450]))} range={[650, 450]} />
    </AbsoluteFill>
  );
};
