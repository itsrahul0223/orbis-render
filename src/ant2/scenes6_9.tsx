import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { line, curveMonotoneX } from 'd3-shape';
import { scaleLinear } from 'd3-scale';
import {
  EditorialLowerThird,
  FONTS,
  PALETTE,
  PlateVideo,
  clamp01,
  ease,
  seeded,
} from './shared';

const projectZircon = (rotY: number, rotX: number, cx: number, cy: number, scale: number) => {
  const verts: [number, number, number][] = [
    [0, -1.65, 0],
    [0.72, -0.58, 0.72],
    [-0.72, -0.58, 0.72],
    [-0.72, -0.58, -0.72],
    [0.72, -0.58, -0.72],
    [0.72, 0.58, 0.72],
    [-0.72, 0.58, 0.72],
    [-0.72, 0.58, -0.72],
    [0.72, 0.58, -0.72],
    [0, 1.65, 0],
  ];
  const faces = [
    [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1],
    [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 8, 4], [4, 8, 5, 1],
    [9, 6, 5], [9, 7, 6], [9, 8, 7], [9, 5, 8],
  ];
  const cyR = Math.cos(rotY);
  const syR = Math.sin(rotY);
  const cxR = Math.cos(rotX);
  const sxR = Math.sin(rotX);

  const pts = verts.map(([x, y, z]) => {
    const x1 = x * cyR + z * syR;
    const z1 = -x * syR + z * cyR;
    const y2 = y * cxR - z1 * sxR;
    const z2 = y * sxR + z1 * cxR;
    const persp = 4.6 / (4.6 - z2);
    return { x: cx + x1 * scale * persp, y: cy + y2 * scale * persp, z: z2 };
  });

  return faces
    .map((f) => {
      const fp = f.map((idx) => pts[idx]);
      const avgZ = fp.reduce((a, p) => a + p.z, 0) / fp.length;
      const ax = fp[1].x - fp[0].x;
      const ay = fp[1].y - fp[0].y;
      const bx = fp[2].x - fp[0].x;
      const by = fp[2].y - fp[0].y;
      const cross = ax * by - ay * bx;
      return {
        points: fp.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '),
        avgZ,
        light: clamp01((cross / 48000) * 0.5 + 0.55),
        visible: cross > -8000,
      };
    })
    .sort((a, b) => a.avgZ - b.avgZ);
};

export const Scene6DrillCore: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const count = Math.round(ease(frame, 6, Math.max(40, duration - 34)) * 1712);
  const coreDrop = ease(frame, 0, 26);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="ocean_drill_l" duration={duration} tint="teal" opacity={0.42} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Vertical translucent drill core */}
        <g transform={`translate(1280, ${interpolate(coreDrop, [0, 1], [-140, 0])})`}>
          <rect x={0} y={80} width={150} height={660} rx={12} fill="rgba(223,246,255,0.12)" stroke={PALETTE.cyan} strokeWidth={2} />
          {[
            { y: 120, h: 110, c: '#264459' },
            { y: 230, h: 95, c: '#3A4D5C' },
            { y: 325, h: 145, c: '#6B4236' },
            { y: 470, h: 120, c: '#2E3B47' },
            { y: 590, h: 130, c: '#8B5A3C' },
          ].map((band) => (
            <rect key={band.y} x={10} y={band.y} width={130} height={band.h} fill={band.c} fillOpacity={0.78} />
          ))}
        </g>
        {/* Zircon grains pouring out of core bottom */}
        {Array.from({ length: 130 }).map((_, i) => {
          const t = ((frame * 0.018 + seeded(i, 5)) % 1);
          const spread = (seeded(i, 8) - 0.5) * 440 * t;
          const x = 1355 + spread;
          const y = 735 + t * 320;
          return (
            <polygon
              key={i}
              points={`${x},${y - 4} ${x + 3.5},${y} ${x},${y + 4} ${x - 3.5},${y}`}
              fill={i % 3 === 0 ? PALETTE.gold : PALETTE.amber}
              fillOpacity={1 - t * 0.65}
            />
          );
        })}
      </svg>

      <div style={{ position: 'absolute', top: '28%', left: '6%' }}>
        <div
          style={{
            fontFamily: FONTS.serif,
            fontSize: 210,
            lineHeight: 0.88,
            color: PALETTE.gold,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {count.toLocaleString('en-US')}
        </div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 24, letterSpacing: 2.2, color: PALETTE.chalk, marginTop: 14, textTransform: 'uppercase' }}>
          Microscopic Zircon Crystals
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene7ZirconSurvives: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const rotY = frame * 0.028;
  const faces = projectZircon(rotY, 0.24, 960, 500, 185);
  const grind = ease(frame, 8, duration - 20);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="crystal_macro_l" duration={duration} tint="ochre" opacity={0.36} zoom={[1.05, 1.15]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Softer surrounding minerals grinding into dust */}
        {Array.from({ length: 70 }).map((_, i) => {
          const angle = seeded(i, 11) * Math.PI * 2;
          const dist = 250 + seeded(i, 12) * 320 + grind * 260;
          const x = 960 + Math.cos(angle) * dist * 1.45;
          const y = 500 + Math.sin(angle) * dist * 0.8;
          const sz = interpolate(grind, [0, 1], [14 * seeded(i, 13) + 4, 2]);
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={sz}
              height={sz}
              transform={`rotate(${frame * (i % 2 === 0 ? 1.5 : -1.5)} ${x} ${y})`}
              fill={PALETTE.mist}
              fillOpacity={0.55 * (1 - grind * 0.72)}
            />
          );
        })}
        {/* Indestructible 3D rotating Zircon */}
        {faces.map((f, idx) => (
          <polygon
            key={idx}
            points={f.points}
            fill={PALETTE.gold}
            fillOpacity={0.18 + f.light * 0.54}
            stroke={PALETTE.iceLight}
            strokeOpacity={0.75}
            strokeWidth={1.6}
          />
        ))}
      </svg>
      <EditorialLowerThird label="Zircon · Indestructible Time Capsule" accent={PALETTE.gold} align="center" />
    </AbsoluteFill>
  );
};

export const Scene8UraniumLeadStart: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const lock = ease(frame, 6, 65);
  const cols = [420, 690, 960, 1230, 1500];
  const rows = [290, 520, 750];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="crystal_macro_l" duration={duration} tint="deep" opacity={0.34} zoom={[1.02, 1.14]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Full-bleed crystal lattice */}
        {rows.map((y) => (
          <line key={y} x1={260} y1={y} x2={1660} y2={y} stroke={PALETTE.gold} strokeOpacity={0.22} strokeWidth={1.5} />
        ))}
        {cols.map((x) => (
          <line key={x} x1={x} y1={160} x2={x} y2={880} stroke={PALETTE.gold} strokeOpacity={0.22} strokeWidth={1.5} />
        ))}
        {/* Uranium ions locking cleanly into lattice sites */}
        {cols.flatMap((cx, ci) =>
          rows.map((cy, ri) => {
            const idx = ci * 3 + ri;
            const p = ease(frame, idx * 4, 34);
            const dx = (seeded(idx, 20) - 0.5) * 180 * (1 - p);
            const dy = (seeded(idx, 21) - 0.5) * 160 * (1 - p);
            return (
              <g key={`${ci}-${ri}`} transform={`translate(${cx + dx}, ${cy + dy})`}>
                <circle r={24} fill={PALETTE.ochre} fillOpacity={0.28 + 0.65 * p} stroke={PALETTE.amber} strokeWidth={2} />
                <text textAnchor="middle" y={6} fill={PALETTE.chalk} fontFamily={FONTS.sans} fontSize={18} fontWeight={700}>
                  U
                </text>
              </g>
            );
          })
        )}
        {/* Rejected Lead ions curving away */}
        {[0, 1, 2, 3, 4].map((i) => {
          const t = ((frame * 0.015 + i * 0.2) % 1);
          const x = 160 + t * 1620;
          const y = 180 + i * 165 + Math.sin(t * Math.PI) * -95;
          return (
            <g key={i} transform={`translate(${x}, ${y})`} opacity={0.85 * lock + 0.15}>
              <circle r={19} fill="none" stroke={PALETTE.cyan} strokeWidth={2} strokeDasharray="4 4" />
              <text textAnchor="middle" y={6} fill={PALETTE.cyan} fontFamily={FONTS.sans} fontSize={15} fontWeight={700}>
                Pb
              </text>
            </g>
          );
        })}
      </svg>
      <EditorialLowerThird label="Accepts Uranium · Rejects Lead" accent={PALETTE.amber} />
    </AbsoluteFill>
  );
};

export const Scene9DecayCurve: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const prog = ease(frame, 0, Math.max(40, duration - 18));

  const xScale = scaleLinear().domain([0, 1]).range([780, 1780]);
  const yScale = scaleLinear().domain([0, 1]).range([820, 240]);
  const samples = Array.from({ length: 48 }, (_, i) => i / 47);

  const uPath = line<number>()
    .x((t) => xScale(t))
    .y((t) => yScale(Math.exp(-2.1 * t)))
    .curve(curveMonotoneX)(samples) || '';

  const pbPath = line<number>()
    .x((t) => xScale(t))
    .y((t) => yScale(1 - Math.exp(-2.1 * t)))
    .curve(curveMonotoneX)(samples) || '';

  const headX = xScale(prog);
  const headY = yScale(1 - Math.exp(-2.1 * prog));

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.abyss }}>
      <PlateVideo clipKey="lab_laser_l" duration={duration} tint="deep" opacity={0.38} zoom={[1.03, 1.12]} />
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Left field: atoms transmuting live */}
        {Array.from({ length: 16 }).map((_, i) => {
          const cx = 190 + (i % 4) * 115;
          const cy = 280 + Math.floor(i / 4) * 120;
          const isPb = i / 16 < prog;
          return (
            <g key={i} transform={`translate(${cx}, ${cy})`}>
              <circle r={26} fill={isPb ? PALETTE.cyan : PALETTE.ochre} fillOpacity={0.85} />
              <text textAnchor="middle" y={6} fill={PALETTE.abyss} fontFamily={FONTS.sans} fontSize={17} fontWeight={700}>
                {isPb ? 'Pb' : 'U'}
              </text>
            </g>
          );
        })}

        {/* Right sweep: live decay curves */}
        <line x1={780} y1={820} x2={1780} y2={820} stroke={PALETTE.mist} strokeOpacity={0.35} />
        <line x1={780} y1={240} x2={780} y2={820} stroke={PALETTE.mist} strokeOpacity={0.35} />
        <path d={uPath} fill="none" stroke={PALETTE.ochre} strokeWidth={4} strokeDasharray="1300" strokeDashoffset={1300 * (1 - prog)} />
        <path d={pbPath} fill="none" stroke={PALETTE.cyan} strokeWidth={4} strokeDasharray="1300" strokeDashoffset={1300 * (1 - prog)} />
        <circle cx={headX} cy={headY} r={10} fill={PALETTE.gold} />
        <text x={1560} y={290} fill={PALETTE.cyan} fontFamily={FONTS.sans} fontSize={22} fontWeight={700}>LEAD (Pb-206)</text>
        <text x={1560} y={760} fill={PALETTE.ochre} fontFamily={FONTS.sans} fontSize={22} fontWeight={700}>URANIUM (U-238)</text>
      </svg>

      <EditorialLowerThird label="Pb / U Ratio Locks Exact Age" accent={PALETTE.cyan} />
    </AbsoluteFill>
  );
};
