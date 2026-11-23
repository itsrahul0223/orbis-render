import React from 'react';
import { Easing, interpolate, spring } from 'remotion';

export type GProps = {
  t: number;
  dur: number;
};

const C = {
  bg: '#161614',
  card: '#23231F',
  sage: '#6FA88A',
  amber: '#E09F3E',
  ivory: '#F2EFE9',
  muted: '#9E9B90',
  grid: '#2E2E28',
  acid: '#C97B2B',
  alkRed: '#B54434',
  turmeric: '#D9A738',
  alkCool: '#6B9EA8',
} as const;

const FONT_HEAD = "'Space Grotesk', sans-serif";
const FONT_BODY = "'DM Sans', sans-serif";
const FPS = 30;

function seeded(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function prog(t: number, start: number, span: number): number {
  return interpolate(t, [start, start + span], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
}

function spr(t: number, delay = 0, damping = 18, stiffness = 120): number {
  return spring({
    frame: Math.max(0, (t - delay) * FPS),
    fps: FPS,
    config: { damping, stiffness, mass: 0.9 },
  });
}

function lerpHex(a: string, b: string, p: number): string {
  const k = clamp01(p);
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const r = Math.round(((pa >> 16) & 255) * (1 - k) + ((pb >> 16) & 255) * k);
  const g = Math.round(((pa >> 8) & 255) * (1 - k) + ((pb >> 8) & 255) * k);
  const bl = Math.round((pa & 255) * (1 - k) + (pb & 255) * k);
  return `#${((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1)}`;
}

const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg
    width={1920}
    height={1080}
    viewBox="0 0 1920 1080"
    style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
  >
    {children}
  </svg>
);

/* 1. membrane_pores */
const MembranePores: React.FC<GProps> = ({ t }) => {
  const memX = 960;
  const topY = 250;
  const botY = 830;
  const pores = [310, 395, 480, 565, 650, 735];
  const enter = prog(t, 0, 0.7);
  const labelP = prog(t, 0.5, 0.6);
  const minLabelP = prog(t, 1.1, 0.6);
  const driftY = Math.sin(t * 0.9) * 4;

  const waterDots = Array.from({ length: 24 }, (_, i) => {
    const lane = pores[i % pores.length];
    const speed = 170 + seeded(i + 3) * 70;
    const raw = (t * speed + seeded(i + 19) * 1400) % 1480;
    const x = 180 + raw;
    const yJitter = (seeded(i + 41) - 0.5) * 48;
    const squeeze = Math.exp(-Math.pow((x - memX) / 90, 2));
    const y = lane + yJitter * (1 - squeeze * 0.92) + Math.sin(t * 3 + i) * 3;
    return { x, y, r: 6 + seeded(i + 7) * 2.5 };
  });

  const contaminants = [
    { label: 'arsenic', baseY: 325, seed: 101 },
    { label: 'lead', baseY: 465, seed: 202 },
    { label: 'bacteria', baseY: 605, seed: 303 },
    { label: 'arsenic', baseY: 745, seed: 404 },
    { label: 'lead', baseY: 395, seed: 505 },
  ];

  const minerals = [
    { label: 'Ca', baseY: 530, seed: 606 },
    { label: 'Mg', baseY: 680, seed: 707 },
    { label: 'Ca', baseY: 790, seed: 808 },
    { label: 'Mg', baseY: 285, seed: 909 },
  ];

  return (
    <Stage>
      <g opacity={enter} transform={`translate(0, ${driftY})`}>
        {/* Feed & permeate subtle zones */}
        <rect x={140} y={topY} width={812} height={botY - topY} rx={12} fill={C.card} opacity={0.55} />
        <rect x={996} y={topY} width={784} height={botY - topY} rx={12} fill={C.card} opacity={0.35} />

        {/* Pressure arrows on left */}
        {[340, 460, 580, 700].map((py, idx) => {
          const shift = ((t * 48 + idx * 24) % 44) - 22;
          return (
            <g key={py} transform={`translate(${185 + shift}, ${py})`} opacity={0.55}>
              <line x1={0} y1={0} x2={46} y2={0} stroke={C.sage} strokeWidth={2.5} />
              <polyline points="36,-7 46,0 36,7" fill="none" stroke={C.sage} strokeWidth={2.5} />
            </g>
          );
        })}

        {/* Membrane segments with tiny pores */}
        {(() => {
          const segs: Array<[number, number]> = [];
          let cur = topY;
          for (const py of pores) {
            segs.push([cur, py - 9]);
            cur = py + 9;
          }
          segs.push([cur, botY]);
          return segs.map(([y1, y2], i) => (
            <rect
              key={i}
              x={memX - 10}
              y={y1}
              width={28}
              height={Math.max(2, y2 - y1)}
              rx={4}
              fill={C.ivory}
              opacity={0.85}
            />
          ));
        })()}

        {/* Sage water molecules passing through */}
        {waterDots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={C.sage} opacity={d.x > memX ? 0.95 : 0.72} />
        ))}

        {/* Amber contaminants bouncing off membrane */}
        {contaminants.map((c, i) => {
          const cyc = ((t * 0.55 + seeded(c.seed)) % 1);
          const bounce = 1 - Math.abs(cyc * 2 - 1);
          const x = 320 + bounce * (memX - 355);
          const y = c.baseY + Math.sin(t * 2.2 + i) * 16;
          return (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <circle r={20} fill={C.amber} opacity={0.22} />
              <circle r={12} fill={C.amber} />
              <text
                x={0}
                y={-22}
                textAnchor="middle"
                fill={C.amber}
                fontFamily={FONT_BODY}
                fontSize={18}
                fontWeight={500}
              >
                {c.label}
              </text>
            </g>
          );
        })}

        {/* Ivory Ca and Mg mineral ions bouncing off */}
        {minerals.map((m, i) => {
          const cyc = ((t * 0.48 + seeded(m.seed)) % 1);
          const bounce = 1 - Math.abs(cyc * 2 - 1);
          const x = 420 + bounce * (memX - 455);
          const y = m.baseY + Math.cos(t * 1.9 + i) * 14;
          return (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <circle r={17} fill={C.card} stroke={C.ivory} strokeWidth={2.5} />
              <text
                x={0}
                y={6}
                textAnchor="middle"
                fill={C.ivory}
                fontFamily={FONT_HEAD}
                fontSize={16}
                fontWeight={700}
              >
                {m.label}
              </text>
            </g>
          );
        })}

        {/* Zone headers */}
        <text x={176} y={292} fill={C.muted} fontFamily={FONT_BODY} fontSize={20} letterSpacing={2}>
          PRESSURISED FEED WATER
        </text>
        <text x={1030} y={292} fill={C.sage} fontFamily={FONT_BODY} fontSize={20} letterSpacing={2}>
          PURE WATER PASSES THROUGH
        </text>

        {/* 0.0001 micron pores callout */}
        <g opacity={labelP} transform={`translate(0, ${(1 - labelP) * 16})`}>
          <line x1={memX + 4} y1={botY + 8} x2={memX + 4} y2={882} stroke={C.ivory} strokeWidth={1.5} />
          <rect x={memX - 150} y={882} width={308} height={54} rx={8} fill={C.card} stroke={C.grid} strokeWidth={1.5} />
          <text
            x={memX + 4}
            y={916}
            textAnchor="middle"
            fill={C.ivory}
            fontFamily={FONT_HEAD}
            fontSize={24}
            fontWeight={700}
          >
            0.0001 micron pores
          </text>
        </g>

        {/* Minerals blocked too callout */}
        <g opacity={minLabelP} transform={`translate(0, ${(1 - minLabelP) * 16})`}>
          <rect x={230} y={882} width={310} height={54} rx={8} fill={C.card} stroke={C.ivory} strokeWidth={1.5} />
          <text
            x={385}
            y={916}
            textAnchor="middle"
            fill={C.ivory}
            fontFamily={FONT_BODY}
            fontSize={22}
            fontWeight={500}
          >
            Ca &amp; Mg: minerals blocked too
          </text>
        </g>
      </g>
    </Stage>
  );
};

/* 2. hair_scale */
const HairScale: React.FC<GProps> = ({ t }) => {
  const barIn = prog(t, 0.1, 0.9);
  const zoomP = prog(t, 1.0, 1.4);
  const textP = prog(t, 0.8, 0.7);
  const subP = prog(t, 1.3, 0.7);
  const breathe = 1 + Math.sin(t * 1.1) * 0.012;
  const loupeY = 540 + Math.sin(t * 1.3) * 65;

  const hairW = 240;
  const hairH = 600 * barIn;
  const poreH = 600 * prog(t, 0.45, 0.8);

  return (
    <Stage>
      <g transform={`translate(960, 560) scale(${breathe}) translate(-960, -560)`}>
        {/* Human hair thick vertical bar */}
        <g>
          <rect
            x={250}
            y={860 - hairH}
            width={hairW}
            height={hairH}
            rx={10}
            fill={C.muted}
            opacity={0.35}
            stroke={C.ivory}
            strokeWidth={2}
          />
          {/* Subtle hair texture lines */}
          {[0, 1, 2, 3, 4].map((k) => (
            <line
              key={k}
              x1={290 + k * 40}
              y1={860 - hairH + 20}
              x2={290 + k * 40}
              y2={840}
              stroke={C.ivory}
              strokeWidth={1}
              opacity={0.14}
            />
          ))}
          <text x={370} y={905} textAnchor="middle" fill={C.ivory} fontFamily={FONT_HEAD} fontSize={26} fontWeight={700}>
            Human Hair
          </text>
          <text x={370} y={938} textAnchor="middle" fill={C.muted} fontFamily={FONT_BODY} fontSize={21}>
            70-100 micron
          </text>
        </g>

        {/* Hair-thin RO pore vertical line */}
        <g>
          <rect x={718} y={860 - poreH} width={3} height={poreH} fill={C.sage} />
          <text x={720} y={905} textAnchor="middle" fill={C.sage} fontFamily={FONT_HEAD} fontSize={26} fontWeight={700}>
            RO Pore
          </text>
          <text x={720} y={938} textAnchor="middle" fill={C.muted} fontFamily={FONT_BODY} fontSize={21}>
            0.0001 micron
          </text>
        </g>

        {/* Zoom connector & magnifier */}
        <g opacity={zoomP}>
          <circle
            cx={720}
            cy={loupeY}
            r={34 + zoomP * 10}
            fill="none"
            stroke={C.sage}
            strokeWidth={2}
            strokeDasharray="6 6"
          />
          <line x1={764} y1={loupeY - 22} x2={1020} y2={350} stroke={C.grid} strokeWidth={1.5} />
          <line x1={764} y1={loupeY + 22} x2={1020} y2={760} stroke={C.grid} strokeWidth={1.5} />

          {/* Magnified card */}
          <rect x={1020} y={310} width={740} height={490} rx={16} fill={C.card} stroke={C.grid} strokeWidth={2} />
          <text x={1068} y={372} fill={C.amber} fontFamily={FONT_BODY} fontSize={20} fontWeight={700} letterSpacing={3}>
            SCALE COMPARISON
          </text>

          {/* Animated zoom scale bar */}
          <g transform="translate(1068, 415)">
            <rect x={0} y={0} width={644} height={18} rx={4} fill={C.grid} />
            <rect x={0} y={0} width={Math.max(4, 644 * (1 - zoomP * 0.985))} height={18} rx={4} fill={C.ivory} opacity={0.75} />
            <rect x={0} y={30} width={4} height={18} rx={2} fill={C.sage} />
          </g>

          {/* Main callout */}
          <g opacity={textP} transform={`translate(0, ${(1 - textP) * 18})`}>
            <text x={1068} y={565} fill={C.ivory} fontFamily={FONT_HEAD} fontSize={62} fontWeight={700}>
              7-10 LAKH
            </text>
            <text x={1068} y={632} fill={C.sage} fontFamily={FONT_HEAD} fontSize={52} fontWeight={700}>
              TIMES THINNER
            </text>
          </g>

          <g opacity={subP} transform={`translate(0, ${(1 - subP) * 14})`}>
            <text x={1068} y={705} fill={C.muted} fontFamily={FONT_BODY} fontSize={24}>
              Fine enough to block dissolved salts, heavy metals,
            </text>
            <text x={1068} y={738} fill={C.muted} fontFamily={FONT_BODY} fontSize={24}>
              and beneficial minerals along with them.
            </text>
          </g>
        </g>
      </g>
    </Stage>
  );
};

/* 3. waste_beakers */
const WasteBeakers: React.FC<GProps> = ({ t }) => {
  const fillP = prog(t, 0.25, 1.8);
  const capP = prog(t, 1.4, 0.6);
  const beakers = [
    { x: 260, pure: true, delay: 0 },
    { x: 760, pure: false, delay: 0.2 },
    { x: 1120, pure: false, delay: 0.4 },
    { x: 1480, pure: false, delay: 0.6 },
  ];

  const makeWavePath = (x: number, topY: number, w: number, h: number, phase: number) => {
    const steps = 12;
    let d = `M ${x} ${topY + h} L ${x} ${topY}`;
    for (let i = 0; i <= steps; i++) {
      const px = x + (w * i) / steps;
      const py = topY + Math.sin(phase + i * 0.7) * 5;
      d += ` L ${px.toFixed(1)} ${py.toFixed(1)}`;
    }
    d += ` L ${x + w} ${topY + h} Z`;
    return d;
  };

  return (
    <Stage>
      {/* Divider between pure and drain */}
      <line x1={610} y1={280} x2={610} y2={820} stroke={C.grid} strokeWidth={2} strokeDasharray="8 8" />

      {beakers.map((b, idx) => {
        const localFill = prog(t, 0.2 + b.delay, 1.5);
        const bw = 220;
        const bh = 350;
        const bx = b.x;
        const by = 370;
        const liqH = (bh - 50) * localFill * (0.95 + Math.sin(t * 1.4 + idx) * 0.02);
        const liqY = by + bh - liqH - 8;
        const color = b.pure ? C.sage : C.muted;

        return (
          <g key={idx} transform={`translate(0, ${Math.sin(t * 1.1 + idx) * 4})`}>
            {/* Liquid */}
            {liqH > 4 && (
              <path
                d={makeWavePath(bx + 10, liqY, bw - 20, liqH, t * 3.2 + idx * 1.4)}
                fill={color}
                opacity={b.pure ? 0.85 : 0.48}
              />
            )}
            {/* Beaker glass outline */}
            <path
              d={`M ${bx - 12} ${by} L ${bx} ${by + 16} L ${bx} ${by + bh} L ${bx + bw} ${by + bh} L ${bx + bw} ${by}`}
              fill="none"
              stroke={C.ivory}
              strokeWidth={3}
              opacity={0.85}
            />
            {/* Graduations */}
            {[0.25, 0.5, 0.75].map((g) => (
              <line
                key={g}
                x1={bx + 14}
                y1={by + bh * g}
                x2={bx + 42}
                y2={by + bh * g}
                stroke={C.ivory}
                strokeWidth={1.5}
                opacity={0.4}
              />
            ))}
          </g>
        );
      })}

      {/* Labels */}
      <g opacity={fillP}>
        <text x={370} y={790} textAnchor="middle" fill={C.sage} fontFamily={FONT_HEAD} fontSize={40} fontWeight={700}>
          1 L PURE
        </text>
        <text x={1230} y={790} textAnchor="middle" fill={C.amber} fontFamily={FONT_HEAD} fontSize={40} fontWeight={700}>
          3-4 L DOWN THE DRAIN
        </text>
      </g>

      {/* Caption */}
      <g opacity={capP} transform={`translate(0, ${(1 - capP) * 14})`}>
        <rect x={630} y={860} width={660} height={64} rx={10} fill={C.card} stroke={C.grid} strokeWidth={1.5} />
        <text x={960} y={901} textAnchor="middle" fill={C.ivory} fontFamily={FONT_BODY} fontSize={26} fontWeight={500}>
          Old RO: 60-80% reject water
        </text>
      </g>
    </Stage>
  );
};

/* 4. rules_timeline */
const RulesTimeline: React.FC<GProps> = ({ t }) => {
  const lineP = prog(t, 0.1, 2.2);
  const startX = 240;
  const endX = 1680;
  const spineY = 560;

  const nodes = [
    {
      x: 340,
      delay: 0.3,
      above: true,
      date: '2019',
      text: '2019 NGT: RO below 500 TDS is wasteful',
    },
    {
      x: 960,
      delay: 1.2,
      above: false,
      date: 'NOV 2023',
      text: 'Nov 2023: Water Purification System Rules notified',
    },
    {
      x: 1560,
      delay: 2.1,
      above: true,
      date: '10 NOV 2024',
      text: '10 Nov 2024: rules in force',
    },
  ];

  const curX = startX + (endX - startX) * lineP;

  return (
    <Stage>
      {/* Track */}
      <line x1={startX} y1={spineY} x2={endX} y2={spineY} stroke={C.grid} strokeWidth={4} />
      <line x1={startX} y1={spineY} x2={curX} y2={spineY} stroke={C.sage} strokeWidth={4} />
      <circle cx={curX} cy={spineY} r={7 + Math.sin(t * 4) * 2} fill={C.sage} />

      {nodes.map((n, i) => {
        const s = spr(t, n.delay, 18, 120);
        const drift = Math.sin(t * 1.2 + i * 1.7) * 4;
        const cardY = n.above ? spineY - 240 : spineY + 72;
        const cardW = 460;
        const cardH = 152;
        const cardX = Math.max(110, Math.min(1810 - cardW, n.x - cardW / 2));

        return (
          <g key={i} opacity={s} transform={`translate(0, ${(1 - s) * (n.above ? 24 : -24) + drift})`}>
            <line
              x1={n.x}
              y1={spineY}
              x2={n.x}
              y2={n.above ? cardY + cardH : cardY}
              stroke={C.sage}
              strokeWidth={2}
            />
            <circle cx={n.x} cy={spineY} r={14} fill={C.bg} stroke={C.sage} strokeWidth={4} />
            <rect
              x={cardX}
              y={cardY}
              width={cardW}
              height={cardH}
              rx={12}
              fill={C.card}
              stroke={i === 2 ? C.sage : C.grid}
              strokeWidth={2}
            />
            <text
              x={cardX + 28}
              y={cardY + 42}
              fill={C.amber}
              fontFamily={FONT_BODY}
              fontSize={18}
              fontWeight={700}
              letterSpacing={2.5}
            >
              {n.date}
            </text>
            <foreignObject x={cardX + 28} y={cardY + 56} width={cardW - 56} height={86}>
              <div
                style={{
                  color: C.ivory,
                  fontFamily: FONT_HEAD,
                  fontSize: 25,
                  fontWeight: 700,
                  lineHeight: 1.25,
                }}
              >
                {n.text}
              </div>
            </foreignObject>
          </g>
        );
      })}
    </Stage>
  );
};

/* 5. recovery_gauge */
const RecoveryGauge: React.FC<GProps> = ({ t }) => {
  const cx = 960;
  const cy = 700;
  const r = 340;
  const sweep = spr(t, 0.25, 16, 70);
  const pct = 40 * sweep + Math.sin(t * 2.2) * 0.45 * sweep;
  const angleRad = Math.PI + (pct / 100) * Math.PI;
  const nx = cx + Math.cos(angleRad) * (r - 36);
  const ny = cy + Math.sin(angleRad) * (r - 36);

  const arcPath = (startPct: number, endPct: number, rad: number) => {
    const a1 = Math.PI + (startPct / 100) * Math.PI;
    const a2 = Math.PI + (endPct / 100) * Math.PI;
    const x1 = cx + Math.cos(a1) * rad;
    const y1 = cy + Math.sin(a1) * rad;
    const x2 = cx + Math.cos(a2) * rad;
    const y2 = cy + Math.sin(a2) * rad;
    return `M ${x1} ${y1} A ${rad} ${rad} 0 0 1 ${x2} ${y2}`;
  };

  const labelsP = prog(t, 0.8, 0.7);
  const footP = prog(t, 1.3, 0.6);

  return (
    <Stage>
      {/* Background & segmented arcs */}
      <path d={arcPath(0, 100, r)} fill="none" stroke={C.grid} strokeWidth={36} strokeLinecap="butt" />
      <path d={arcPath(0, 40 * sweep, r)} fill="none" stroke={C.sage} strokeWidth={36} />
      <path d={arcPath(40, 100, r)} fill="none" stroke={C.amber} strokeWidth={36} opacity={0.35} />

      {/* Tick marks */}
      {[0, 20, 40, 60, 80, 100].map((v) => {
        const a = Math.PI + (v / 100) * Math.PI;
        const x1 = cx + Math.cos(a) * (r + 26);
        const y1 = cy + Math.sin(a) * (r + 26);
        const x2 = cx + Math.cos(a) * (r + 44);
        const y2 = cy + Math.sin(a) * (r + 44);
        const tx = cx + Math.cos(a) * (r + 74);
        const ty = cy + Math.sin(a) * (r + 74);
        return (
          <g key={v}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={v === 40 ? C.sage : C.muted} strokeWidth={v === 40 ? 4 : 2} />
            <text
              x={tx}
              y={ty + 7}
              textAnchor="middle"
              fill={v === 40 ? C.sage : C.muted}
              fontFamily={FONT_HEAD}
              fontSize={v === 40 ? 28 : 20}
              fontWeight={700}
            >
              {v}%
            </text>
          </g>
        );
      })}

      {/* Needle */}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={C.ivory} strokeWidth={6} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={18} fill={C.card} stroke={C.ivory} strokeWidth={5} />

      {/* Live readout */}
      <text x={cx} y={cy - 85} textAnchor="middle" fill={C.ivory} fontFamily={FONT_HEAD} fontSize={84} fontWeight={700}>
        {Math.round(pct)}%
      </text>

      {/* Left & Right callout cards */}
      <g opacity={labelsP} transform={`translate(0, ${(1 - labelsP) * 16 + Math.sin(t * 1.1) * 3})`}>
        <rect x={140} y={560} width={380} height={116} rx={12} fill={C.card} stroke={C.sage} strokeWidth={2} />
        <text x={172} y={612} fill={C.sage} fontFamily={FONT_HEAD} fontSize={30} fontWeight={700}>
          MIN 40% RECOVERY
        </text>
        <text x={172} y={650} fill={C.muted} fontFamily={FONT_BODY} fontSize={20}>
          Purified drinking water output
        </text>

        <rect x={1400} y={560} width={380} height={116} rx={12} fill={C.card} stroke={C.amber} strokeWidth={2} />
        <text x={1432} y={612} fill={C.amber} fontFamily={FONT_HEAD} fontSize={30} fontWeight={700}>
          MAX 60% REJECT WATER
        </text>
        <text x={1432} y={650} fill={C.muted} fontFamily={FONT_BODY} fontSize={20}>
          Statutory waste ceiling
        </text>
      </g>

      {/* Footnote */}
      <g opacity={footP}>
        <text x={cx} y={880} textAnchor="middle" fill={C.muted} fontFamily={FONT_BODY} fontSize={24} letterSpacing={3}>
          BIS IS 16240:2023
        </text>
      </g>
    </Stage>
  );
};

/* 6. price_bars */
const PriceBars: React.FC<GProps> = ({ t }) => {
  const b1 = prog(t, 0.2, 1.0);
  const b2 = prog(t, 0.6, 1.4);
  const callP = prog(t, 1.5, 0.7);
  const drift = Math.sin(t * 1.0) * 3;
  const maxW = 1480;

  return (
    <Stage>
      <g transform={`translate(0, ${drift})`}>
        {/* Bar 1 */}
        <text x={180} y={320} fill={C.ivory} fontFamily={FONT_HEAD} fontSize={34} fontWeight={700}>
          BIS-certified RO + UV: Rs 8,000-20,000
        </text>
        <rect x={180} y={348} width={maxW} height={68} rx={10} fill={C.card} />
        <rect x={180} y={348} width={Math.max(12, 98 * b1)} height={68} rx={10} fill={C.sage} />

        {/* Bar 2 */}
        <text x={180} y={505} fill={C.ivory} fontFamily={FONT_HEAD} fontSize={34} fontWeight={700}>
          Premium alkaline ionizer: Rs 2.18-4.4 lakh
        </text>
        <rect x={180} y={533} width={maxW} height={68} rx={10} fill={C.card} />
        <rect x={180} y={533} width={Math.max(12, maxW * b2)} height={68} rx={10} fill={C.amber} />

        {/* 15 unit comparison row */}
        <g opacity={callP} transform={`translate(180, ${675 + (1 - callP) * 16})`}>
          <rect x={0} y={0} width={maxW} height={190} rx={14} fill={C.card} stroke={C.grid} strokeWidth={2} />
          <g transform="translate(42, 42)">
            {Array.from({ length: 15 }, (_, i) => {
              const on = prog(t, 1.6 + i * 0.06, 0.25);
              return (
                <rect
                  key={i}
                  x={i * 92}
                  y={0}
                  width={74}
                  height={34}
                  rx={6}
                  fill={C.sage}
                  opacity={0.18 + on * 0.82}
                />
              );
            })}
          </g>
          <text x={42} y={142} fill={C.ivory} fontFamily={FONT_HEAD} fontSize={40} fontWeight={700}>
            about 15 purifiers for the price of one
          </text>
        </g>
      </g>
    </Stage>
  );
};

/* 7. ph_scale */
const PhScale: React.FC<GProps> = ({ t }) => {
  const barX = 160;
  const barW = 1600;
  const barY = 510;
  const barH = 64;
  const phToX = (ph: number) => barX + (ph / 14) * barW;
  const enter = prog(t, 0.1, 0.8);

  // Repeating drop travel from pH 9.5 -> 1.75
  const cyc = (t % 5.2) / 5.2;
  const travelP = interpolate(cyc, [0.1, 0.65], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const dropPh = interpolate(travelP, [0, 1], [9.5, 1.75]);
  const dropX = phToX(dropPh);
  const dropY = barY - 42 - Math.sin(travelP * Math.PI) * 110;
  const dropColor = lerpHex(C.alkCool, C.acid, interpolate(travelP, [0.7, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const splashR = interpolate(cyc, [0.65, 0.9], [0, 48], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const splashOp = interpolate(cyc, [0.65, 0.9], [0.8, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const bloodX = phToX(7.35);
  const bloodW = Math.max(10, phToX(7.45) - bloodX);
  const bloodPulse = 1 + Math.sin(t * 3.5) * 0.18;

  return (
    <Stage>
      <defs>
        <linearGradient id="phGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={C.alkRed} />
          <stop offset="22%" stopColor={C.acid} />
          <stop offset="50%" stopColor={C.sage} />
          <stop offset="78%" stopColor={C.alkCool} />
          <stop offset="100%" stopColor="#4F6D8A" />
        </linearGradient>
      </defs>

      <g opacity={enter}>
        {/* Main pH bar */}
        <rect x={barX} y={barY} width={barW} height={barH} rx={10} fill="url(#phGrad)" opacity={0.85} />

        {/* Ticks 0..14 */}
        {Array.from({ length: 15 }, (_, n) => {
          const x = phToX(n);
          return (
            <g key={n}>
              <line x1={x} y1={barY + barH} x2={x} y2={barY + barH + 14} stroke={C.muted} strokeWidth={1.5} />
              <text x={x} y={barY + barH + 40} textAnchor="middle" fill={C.muted} fontFamily={FONT_HEAD} fontSize={20} fontWeight={500}>
                {n}
              </text>
            </g>
          );
        })}

        {/* Band 1: Stomach acid 1.5-2 */}
        <rect x={phToX(1.5)} y={barY - 8} width={phToX(2) - phToX(1.5)} height={barH + 16} rx={4} fill="none" stroke={C.amber} strokeWidth={3} />
        <line x1={phToX(1.75)} y1={barY + barH + 48} x2={phToX(1.75)} y2={690} stroke={C.amber} strokeWidth={2} />
        <rect x={160} y={690} width={330} height={96} rx={10} fill={C.card} stroke={C.amber} strokeWidth={1.5} />
        <text x={186} y={732} fill={C.amber} fontFamily={FONT_HEAD} fontSize={24} fontWeight={700}>
          Stomach acid 1.5-2
        </text>
        <text x={186} y={764} fill={C.muted} fontFamily={FONT_BODY} fontSize={19}>
          Neutralises alkaline water
        </text>

        {/* Band 2: BIS drinking water 6.5-8.5 */}
        <rect x={phToX(6.5)} y={barY - 8} width={phToX(8.5) - phToX(6.5)} height={barH + 16} rx={4} fill="none" stroke={C.sage} strokeWidth={3} />
        <line x1={phToX(7.5)} y1={barY + barH + 48} x2={phToX(7.5)} y2={710} stroke={C.sage} strokeWidth={2} />
        <rect x={800} y={710} width={360} height={84} rx={10} fill={C.card} stroke={C.sage} strokeWidth={1.5} />
        <text x={826} y={760} fill={C.sage} fontFamily={FONT_HEAD} fontSize={24} fontWeight={700}>
          BIS drinking water 6.5-8.5
        </text>

        {/* Band 3: Blood 7.35-7.45 locked */}
        <rect x={bloodX} y={barY - 14} width={bloodW} height={barH + 28} rx={3} fill={C.ivory} />
        <circle cx={bloodX + bloodW / 2} cy={barY - 14} r={14 * bloodPulse} fill="none" stroke={C.ivory} strokeWidth={2} opacity={0.5} />
        <line x1={bloodX + bloodW / 2} y1={barY - 26} x2={bloodX + bloodW / 2} y2={326} stroke={C.ivory} strokeWidth={2} />
        <rect x={790} y={230} width={420} height={96} rx={10} fill={C.card} stroke={C.ivory} strokeWidth={2} />
        <text x={820} y={272} fill={C.ivory} fontFamily={FONT_HEAD} fontSize={24} fontWeight={700}>
          Blood 7.35-7.45 (LOCKED)
        </text>
        <text x={820} y={304} fill={C.muted} fontFamily={FONT_BODY} fontSize={19}>
          Tightly buffered by lungs &amp; kidneys
        </text>

        {/* Band 4: Ionizer output 9-9.5 */}
        <rect x={phToX(9)} y={barY - 8} width={phToX(9.5) - phToX(9)} height={barH + 16} rx={4} fill="none" stroke={C.alkCool} strokeWidth={3} />
        <line x1={phToX(9.25)} y1={barY + barH + 48} x2={phToX(9.25)} y2={710} stroke={C.alkCool} strokeWidth={2} />
        <rect x={1260} y={710} width={350} height={84} rx={10} fill={C.card} stroke={C.alkCool} strokeWidth={1.5} />
        <text x={1286} y={760} fill={C.alkCool} fontFamily={FONT_HEAD} fontSize={24} fontWeight={700}>
          Ionizer output 9-9.5
        </text>

        {/* Animated water drop */}
        <g transform={`translate(${dropX}, ${dropY})`}>
          <path d="M 0 -24 C 16 0 18 18 0 22 C -18 18 -16 0 0 -24 Z" fill={dropColor} stroke={C.ivory} strokeWidth={2} />
          <text x={0} y={-34} textAnchor="middle" fill={C.ivory} fontFamily={FONT_HEAD} fontSize={20} fontWeight={700}>
            pH {dropPh.toFixed(1)}
          </text>
        </g>

        {/* Neutralisation ripple */}
        {splashR > 0 && (
          <circle cx={phToX(1.75)} cy={barY + 28} r={splashR} fill="none" stroke={C.amber} strokeWidth={3} opacity={splashOp} />
        )}
      </g>
    </Stage>
  );
};

/* 8. electrolysis_cell */
const ElectrolysisCell: React.FC<GProps> = ({ t }) => {
  const enter = prog(t, 0.1, 0.7);
  const phVal = interpolate(t, [0.4, 3.6], [7.0, 9.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const ohCount = Math.min(10, Math.floor(2 + prog(t, 0.4, 3.2) * 8));

  return (
    <Stage>
      <g opacity={enter}>
        {/* Main tank */}
        <rect x={220} y={290} width={960} height={490} rx={16} fill={C.card} stroke={C.ivory} strokeWidth={2.5} />
        {/* Left acidic chamber tint & right alkaline chamber tint */}
        <rect x={224} y={340} width={474} height={436} fill={C.amber} opacity={0.12} />
        <rect x={702} y={340} width={474} height={436} fill={C.sage} opacity={0.16} />
        {/* Central ion membrane */}
        <line x1={700} y1={290} x2={700} y2={780} stroke={C.muted} strokeWidth={4} strokeDasharray="10 8" />

        {/* Platinum-coated titanium plates */}
        <rect x={360} y={360} width={28} height={350} rx={4} fill={C.muted} stroke={C.ivory} strokeWidth={2} />
        <text x={374} y={342} textAnchor="middle" fill={C.amber} fontFamily={FONT_HEAD} fontSize={24} fontWeight={700}>
          ANODE (+)
        </text>

        <rect x={1012} y={360} width={28} height={350} rx={4} fill={C.muted} stroke={C.ivory} strokeWidth={2} />
        <text x={1026} y={342} textAnchor="middle" fill={C.sage} fontFamily={FONT_HEAD} fontSize={24} fontWeight={700}>
          CATHODE (-)
        </text>

        {/* Rising H2 bubbles at cathode */}
        {Array.from({ length: 14 }, (_, i) => {
          const y = 740 - ((t * (75 + seeded(i + 5) * 45) + i * 38) % 380);
          const x = 975 + (seeded(i + 15) - 0.5) * 95 + Math.sin(t * 3 + i) * 6;
          return (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <circle r={7 + seeded(i + 9) * 5} fill="none" stroke={C.ivory} strokeWidth={2} opacity={0.75} />
              {i % 3 === 0 && (
                <text x={16} y={5} fill={C.ivory} fontFamily={FONT_BODY} fontSize={14} opacity={0.7}>
                  H2
                </text>
              )}
            </g>
          );
        })}

        {/* OH- ions increasing */}
        {Array.from({ length: ohCount }, (_, i) => {
          const x = 755 + (i % 2) * 115 + Math.sin(t * 1.6 + i) * 12;
          const y = 410 + Math.floor(i / 2) * 70 + Math.cos(t * 1.4 + i) * 8;
          return (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <circle r={22} fill={C.sage} opacity={0.25} stroke={C.sage} strokeWidth={1.5} />
              <text x={0} y={6} textAnchor="middle" fill={C.ivory} fontFamily={FONT_HEAD} fontSize={16} fontWeight={700}>
                OH-
              </text>
            </g>
          );
        })}

        {/* Plate label */}
        <line x1={374} y1={710} x2={374} y2={845} stroke={C.ivory} strokeWidth={1.5} />
        <line x1={1026} y1={710} x2={1026} y2={845} stroke={C.ivory} strokeWidth={1.5} />
        <line x1={374} y1={845} x2={1026} y2={845} stroke={C.ivory} strokeWidth={1.5} />
        <rect x={490} y={820} width={420} height={52} rx={8} fill={C.card} stroke={C.grid} strokeWidth={1.5} />
        <text x={700} y={854} textAnchor="middle" fill={C.ivory} fontFamily={FONT_BODY} fontSize={22} fontWeight={500}>
          platinum-coated titanium plates
        </text>

        {/* Right pH Readout panel */}
        <g transform={`translate(1260, ${320 + Math.sin(t * 1.1) * 4})`}>
          <rect x={0} y={0} width={500} height={420} rx={16} fill={C.card} stroke={C.sage} strokeWidth={2} />
          <text x={42} y={64} fill={C.amber} fontFamily={FONT_BODY} fontSize={20} fontWeight={700} letterSpacing={3}>
            CATHODE OUTPUT
          </text>
          <text x={42} y={205} fill={C.ivory} fontFamily={FONT_HEAD} fontSize={118} fontWeight={700}>
            {phVal.toFixed(1)}
          </text>
          <text x={365} y={205} fill={C.sage} fontFamily={FONT_HEAD} fontSize={44} fontWeight={700}>
            pH
          </text>
          {/* Progress bar 7.0 to 9.5 */}
          <rect x={42} y={265} width={416} height={18} rx={9} fill={C.grid} />
          <rect x={42} y={265} width={416 * ((phVal - 7.0) / 2.5)} height={18} rx={9} fill={C.sage} />
          <text x={42} y={325} fill={C.muted} fontFamily={FONT_BODY} fontSize={22}>
            7.0 neutral
          </text>
          <text x={458} y={325} textAnchor="end" fill={C.sage} fontFamily={FONT_BODY} fontSize={22} fontWeight={700}>
            9.5 alkaline
          </text>
          <text x={42} y={376} fill={C.muted} fontFamily={FONT_BODY} fontSize={20}>
            Electrolysis splits water via OH- buildup
          </text>
        </g>
      </g>
    </Stage>
  );
};

/* 9. stomach_neutralise */
const StomachNeutralise: React.FC<GProps> = ({ t }) => {
  const enter = prog(t, 0.1, 0.7);
  const capP = prog(t, 0.7, 0.7);
  const waveShift = t * 3.5;

  const droplets = Array.from({ length: 12 }, (_, i) => {
    const p = ((t * 0.75 + i / 12) % 1);
    const y = 240 + p * 390;
    const x = 560 + Math.sin(p * Math.PI * 1.2) * 28;
    const col = lerpHex(C.alkCool, C.acid, interpolate(p, [0.55, 0.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
    return { x, y, col, r: 9 + Math.sin(p * Math.PI) * 3 };
  });

  const waveD = (() => {
    let d = 'M 330 820 L 330 570';
    for (let i = 0; i <= 14; i++) {
      const px = 330 + (480 * i) / 14;
      const py = 570 + Math.sin(waveShift + i * 0.65) * 9;
      d += ` L ${px.toFixed(1)} ${py.toFixed(1)}`;
    }
    d += ' L 810 820 Z';
    return d;
  })();

  const stomachPath =
    'M 525 250 L 525 385 C 400 395 340 500 360 630 C 380 770 540 835 675 785 C 785 745 815 620 750 540 C 705 485 625 485 595 395 L 595 250';

  return (
    <Stage>
      <defs>
        <clipPath id="stomachClip">
          <path d={`${stomachPath} Z`} />
        </clipPath>
      </defs>

      <g opacity={enter}>
        {/* Stomach fill */}
        <path d={`${stomachPath} Z`} fill={C.card} />
        <g clipPath="url(#stomachClip)">
          <path d={waveD} fill={C.acid} opacity={0.82} />
          {/* Neutralisation ripples */}
          {[0, 1, 2].map((k) => {
            const rp = ((t * 0.7 + k * 0.33) % 1);
            return (
              <ellipse
                key={k}
                cx={575}
                cy={575}
                rx={18 + rp * 120}
                ry={6 + rp * 26}
                fill="none"
                stroke={C.amber}
                strokeWidth={2.5}
                opacity={(1 - rp) * 0.75}
              />
            );
          })}
        </g>

        {/* Stomach outline */}
        <path d={stomachPath} fill="none" stroke={C.ivory} strokeWidth={4} strokeLinecap="round" />

        {/* Stream of pH 9.5 water entering and turning acid */}
        {droplets.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.col} />
        ))}

        {/* Inlet badge */}
        <rect x={630} y={260} width={220} height={46} rx={8} fill={C.card} stroke={C.alkCool} strokeWidth={1.5} />
        <text x={740} y={290} textAnchor="middle" fill={C.alkCool} fontFamily={FONT_HEAD} fontSize={22} fontWeight={700}>
          pH 9.5 stream
        </text>

        {/* Acid pool badge */}
        <text x={570} y={710} textAnchor="middle" fill={C.ivory} fontFamily={FONT_HEAD} fontSize={32} fontWeight={700}>
          pH 1.5-2 ACID
        </text>

        {/* Right caption card */}
        <g opacity={capP} transform={`translate(960, ${380 + (1 - capP) * 18 + Math.sin(t * 1.1) * 4})`}>
          <rect x={0} y={0} width={800} height={310} rx={16} fill={C.card} stroke={C.grid} strokeWidth={2} />
          <text x={48} y={66} fill={C.amber} fontFamily={FONT_BODY} fontSize={20} fontWeight={700} letterSpacing={3}>
            GASTRIC BUFFERING
          </text>
          <foreignObject x={48} y={92} width={704} height={180}>
            <div
              style={{
                color: C.ivory,
                fontFamily: FONT_HEAD,
                fontSize: 44,
                fontWeight: 700,
                lineHeight: 1.22,
              }}
            >
              Stomach acid pH 1.5-2 neutralises it in seconds
            </div>
          </foreignObject>
        </g>
      </g>
    </Stage>
  );
};

/* 10. tds_meter */
const TdsMeter: React.FC<GProps> = ({ t }) => {
  const enter = prog(t, 0.1, 0.7);
  const capP = prog(t, 1.5, 0.6);
  const rows = [
    { text: 'Calcium and magnesium', status: 'COUNTED', ok: true, delay: 0.4 },
    { text: 'Arsenic and nitrate', status: 'COUNTED', ok: true, delay: 0.9 },
    { text: 'Bacteria, viruses, pesticides', status: 'NOT DETECTED', ok: false, delay: 1.4 },
  ];
  const dashOff = -t * 48;

  return (
    <Stage>
      <g opacity={enter}>
        {/* Left: TDS meter probe dipped into beaker */}
        <g transform={`translate(0, ${Math.sin(t * 1.1) * 4})`}>
          {/* Beaker */}
          <rect x={220} y={530} width={440} height={270} rx={14} fill={C.card} stroke={C.ivory} strokeWidth={2.5} />
          <rect x={224} y={595} width={432} height={201} rx={10} fill={C.alkCool} opacity={0.18} />

          {/* Probe body */}
          <rect x={365} y={240} width={150} height={315} rx={18} fill={C.card} stroke={C.ivory} strokeWidth={2.5} />
          <rect x={388} y={280} width={104} height={64} rx={8} fill={C.bg} stroke={C.grid} strokeWidth={1.5} />
          <text x={440} y={323} textAnchor="middle" fill={C.sage} fontFamily={FONT_HEAD} fontSize={32} fontWeight={700}>
            {Math.round(318 + Math.sin(t * 2) * 3)}
          </text>
          <text x={440} y={376} textAnchor="middle" fill={C.muted} fontFamily={FONT_BODY} fontSize={16} letterSpacing={2}>
            PPM TDS
          </text>

          {/* Two pins */}
          <rect x={402} y={555} width={12} height={115} rx={4} fill={C.ivory} />
          <rect x={466} y={555} width={12} height={115} rx={4} fill={C.ivory} />

          {/* Current arcs between pins */}
          {[0, 1, 2].map((k) => (
            <path
              key={k}
              d={`M 414 ${605 + k * 24} Q 440 ${626 + k * 28} 466 ${605 + k * 24}`}
              fill="none"
              stroke={C.sage}
              strokeWidth={2.5}
              strokeDasharray="6 6"
              strokeDashoffset={dashOff}
            />
          ))}

          {/* Floating ions in water */}
          {Array.from({ length: 10 }, (_, i) => {
            const x = 265 + seeded(i + 3) * 350 + Math.sin(t * 1.8 + i) * 10;
            const y = 635 + seeded(i + 17) * 130 + Math.cos(t * 1.6 + i) * 8;
            return <circle key={i} cx={x} cy={y} r={5} fill={i % 2 === 0 ? C.sage : C.amber} opacity={0.8} />;
          })}
        </g>

        {/* Right: Checklist card */}
        <g transform="translate(760, 260)">
          {rows.map((r, i) => {
            const s = spr(t, r.delay, 18, 120);
            return (
              <g key={i} opacity={s} transform={`translate(${(1 - s) * 28}, ${i * 155})`}>
                <rect
                  x={0}
                  y={0}
                  width={1000}
                  height={128}
                  rx={14}
                  fill={C.card}
                  stroke={r.ok ? C.sage : C.amber}
                  strokeWidth={2}
                />
                {/* Tick or Cross icon */}
                <circle cx={68} cy={64} r={26} fill={r.ok ? C.sage : C.amber} opacity={0.2} />
                {r.ok ? (
                  <polyline
                    points="55,64 64,74 82,53"
                    fill="none"
                    stroke={C.sage}
                    strokeWidth={4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : (
                  <g stroke={C.amber} strokeWidth={4} strokeLinecap="round">
                    <line x1={57} y1={53} x2={79} y2={75} />
                    <line x1={79} y1={53} x2={57} y2={75} />
                  </g>
                )}

                <text x={122} y={58} fill={C.ivory} fontFamily={FONT_HEAD} fontSize={32} fontWeight={700}>
                  {r.text}
                </text>
                <text
                  x={122}
                  y={94}
                  fill={r.ok ? C.sage : C.amber}
                  fontFamily={FONT_BODY}
                  fontSize={20}
                  fontWeight={700}
                  letterSpacing={2}
                >
                  {r.status}
                </text>
              </g>
            );
          })}
        </g>

        {/* Caption */}
        <g opacity={capP} transform={`translate(0, ${(1 - capP) * 14})`}>
          <rect x={540} y={855} width={840} height={64} rx={10} fill={C.card} stroke={C.grid} strokeWidth={1.5} />
          <text x={960} y={896} textAnchor="middle" fill={C.ivory} fontFamily={FONT_HEAD} fontSize={28} fontWeight={700}>
            Measures conductivity, not safety
          </text>
        </g>
      </g>
    </Stage>
  );
};

/* 11. study_cards */
const StudyCards: React.FC<GProps> = ({ t }) => {
  const studies = [
    {
      num: '01',
      title: 'Fenton & Huang, BMJ Open 2016',
      finding: 'no evidence for cancer prevention',
      accent: C.amber,
    },
    {
      num: '02',
      title: 'Koufman & Johnston 2012',
      finding: 'lab-dish study on pepsin',
      accent: C.muted,
    },
    {
      num: '03',
      title: 'Weidman et al. 2016 (n=100)',
      finding: 'blood viscosity only',
      accent: C.muted,
    },
    {
      num: '04',
      title: 'Kozisek, WHO 2005',
      finding: 'very low-mineral water risks',
      accent: C.sage,
    },
  ];

  return (
    <Stage>
      {studies.map((st, i) => {
        const s = spr(t, 0.25 + i * 0.55, 18, 115);
        const y = 240 + i * 168;
        const drift = Math.sin(t * 1.1 + i * 1.2) * 3;
        return (
          <g key={i} opacity={s} transform={`translate(${180 + (1 - s) * 40}, ${y + drift})`}>
            <rect x={0} y={0} width={1560} height={140} rx={14} fill={C.card} stroke={C.grid} strokeWidth={2} />
            <rect x={0} y={0} width={10} height={140} rx={5} fill={st.accent} />
            <text x={52} y={84} fill={st.accent} fontFamily={FONT_HEAD} fontSize={40} fontWeight={700}>
              {st.num}
            </text>
            <line x1={134} y1={30} x2={134} y2={110} stroke={C.grid} strokeWidth={2} />
            <text x={172} y={62} fill={C.ivory} fontFamily={FONT_HEAD} fontSize={32} fontWeight={700}>
              {st.title}:
            </text>
            <text x={172} y={106} fill={C.muted} fontFamily={FONT_BODY} fontSize={28} fontWeight={500}>
              {st.finding}
            </text>
          </g>
        );
      })}
    </Stage>
  );
};

/* 12. decision_tree */
const DecisionTree: React.FC<GProps> = ({ t }) => {
  const rootS = spr(t, 0.1, 18, 120);
  const b1 = prog(t, 0.5, 0.8);
  const b2 = prog(t, 1.0, 0.8);
  const b3 = prog(t, 1.6, 0.8);
  const pulse = (t * 0.45) % 1;

  return (
    <Stage>
      {/* Connectors */}
      <path
        d="M 480 480 C 560 480 560 320 650 320"
        fill="none"
        stroke={C.sage}
        strokeWidth={3}
        strokeDasharray={360}
        strokeDashoffset={360 * (1 - b1)}
      />
      <path
        d="M 1180 320 L 1280 320"
        fill="none"
        stroke={C.sage}
        strokeWidth={3}
        strokeDasharray={120}
        strokeDashoffset={120 * (1 - b1)}
      />

      <path
        d="M 480 480 C 560 480 560 560 650 560"
        fill="none"
        stroke={C.sage}
        strokeWidth={3}
        strokeDasharray={360}
        strokeDashoffset={360 * (1 - b2)}
      />
      <path
        d="M 1180 560 L 1280 560"
        fill="none"
        stroke={C.sage}
        strokeWidth={3}
        strokeDasharray={120}
        strokeDashoffset={120 * (1 - b2)}
      />

      {/* Muted amber side branch */}
      <path
        d="M 310 550 L 310 795 L 650 795"
        fill="none"
        stroke={C.amber}
        strokeWidth={2.5}
        strokeDasharray="10 8"
        opacity={b3 * 0.75}
      />

      {/* Moving signal dots on active sage arrows */}
      {b1 > 0.9 && <circle cx={1180 + pulse * 100} cy={320} r={5} fill={C.sage} />}
      {b2 > 0.9 && <circle cx={1180 + pulse * 100} cy={560} r={5} fill={C.sage} />}

      {/* Root node */}
      <g opacity={rootS} transform={`translate(140, ${410 + Math.sin(t * 1.1) * 3})`}>
        <rect x={0} y={0} width={340} height={140} rx={14} fill={C.card} stroke={C.ivory} strokeWidth={2.5} />
        <text x={170} y={56} textAnchor="middle" fill={C.amber} fontFamily={FONT_BODY} fontSize={18} fontWeight={700} letterSpacing={2.5}>
          STEP 1
        </text>
        <text x={170} y={98} textAnchor="middle" fill={C.ivory} fontFamily={FONT_HEAD} fontSize={30} fontWeight={700}>
          Test your tap water
        </text>
      </g>

      {/* Branch 1 condition + result */}
      <g opacity={b1} transform={`translate(0, ${(1 - b1) * 14})`}>
        <rect x={650} y={255} width={530} height={130} rx={12} fill={C.card} stroke={C.grid} strokeWidth={2} />
        <foreignObject x={678} y={280} width={474} height={90}>
          <div style={{ color: C.ivory, fontFamily: FONT_BODY, fontSize: 26, fontWeight: 500, lineHeight: 1.3 }}>
            TDS under 300, no arsenic or fluoride
          </div>
        </foreignObject>

        <rect x={1280} y={255} width={490} height={130} rx={12} fill={C.card} stroke={C.sage} strokeWidth={2.5} />
        <text x={1525} y={330} textAnchor="middle" fill={C.sage} fontFamily={FONT_HEAD} fontSize={36} fontWeight={700}>
          UV + UF filter
        </text>
      </g>

      {/* Branch 2 condition + result */}
      <g opacity={b2} transform={`translate(0, ${(1 - b2) * 14})`}>
        <rect x={650} y={495} width={530} height={130} rx={12} fill={C.card} stroke={C.grid} strokeWidth={2} />
        <foreignObject x={678} y={534} width={474} height={70}>
          <div style={{ color: C.ivory, fontFamily: FONT_BODY, fontSize: 28, fontWeight: 500 }}>
            Borewell TDS above 500
          </div>
        </foreignObject>

        <rect x={1280} y={495} width={490} height={130} rx={12} fill={C.card} stroke={C.sage} strokeWidth={2.5} />
        <foreignObject x={1308} y={518} width={434} height={92}>
          <div style={{ color: C.sage, fontFamily: FONT_HEAD, fontSize: 28, fontWeight: 700, lineHeight: 1.25 }}>
            BIS-certified RO + TDS controller (Rs 8-20k)
          </div>
        </foreignObject>
      </g>

      {/* Side branch: Skip */}
      <g opacity={b3} transform={`translate(0, ${(1 - b3) * 14})`}>
        <rect x={650} y={740} width={1120} height={110} rx={12} fill={C.card} stroke={C.amber} strokeWidth={2} opacity={0.9} />
        <text x={690} y={806} fill={C.amber} fontFamily={FONT_HEAD} fontSize={34} fontWeight={700}>
          Skip: the Rs 3 lakh miracle machine
        </text>
      </g>
    </Stage>
  );
};

/* 13. checklist4 */
const Checklist4: React.FC<GProps> = ({ t }) => {
  const items = [
    'Human clinical trials, not a kitchen demo?',
    'One product, ten diseases?',
    'High-commission network selling?',
    'Meets FSSAI and BIS claim rules?',
  ];

  return (
    <Stage>
      {items.map((text, i) => {
        const s = spr(t, 0.2 + i * 0.5, 18, 120);
        const tickP = prog(t, 0.45 + i * 0.5, 0.35);
        const y = 250 + i * 165;
        const drift = Math.sin(t * 1.1 + i * 1.3) * 3;
        return (
          <g key={i} opacity={s} transform={`translate(220, ${y + (1 - s) * 20 + drift})`}>
            <rect x={0} y={0} width={1480} height={134} rx={14} fill={C.card} stroke={C.grid} strokeWidth={2} />
            <rect x={0} y={0} width={8} height={134 * tickP} rx={4} fill={C.sage} />

            {/* Checkbox & animated tick */}
            <rect x={44} y={39} width={56} height={56} rx={10} fill={C.bg} stroke={C.sage} strokeWidth={2.5} />
            <polyline
              points="58,68 68,78 88,54"
              fill="none"
              stroke={C.sage}
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={52}
              strokeDashoffset={52 * (1 - tickP)}
            />

            <text x={136} y={78} fill={C.ivory} fontFamily={FONT_HEAD} fontSize={36} fontWeight={700}>
              {text}
            </text>
          </g>
        );
      })}
    </Stage>
  );
};

/* 14. mineral_ranges */
const MineralRanges: React.FC<GProps> = ({ t }) => {
  const bars = [
    { label: 'WHO min Calcium', range: '20+ mg/L', min: 20, max: 100, scaleMax: 100, unit: 'mg/L', color: C.sage, isMin: true },
    { label: 'WHO min Magnesium', range: '10+ mg/L', min: 10, max: 50, scaleMax: 50, unit: 'mg/L', color: C.sage, isMin: true },
    { label: 'FSSAI Packaged Water: TDS', range: '75-500 mg/L', min: 75, max: 500, scaleMax: 600, unit: 'mg/L', color: C.amber, isMin: false },
    { label: 'FSSAI Packaged Water: Ca', range: '10-75 mg/L', min: 10, max: 75, scaleMax: 100, unit: 'mg/L', color: C.amber, isMin: false },
    { label: 'FSSAI Packaged Water: Mg', range: '5-30 mg/L', min: 5, max: 30, scaleMax: 50, unit: 'mg/L', color: C.amber, isMin: false },
  ];

  const trackX = 620;
  const trackW = 940;

  return (
    <Stage>
      {bars.map((b, i) => {
        const p = prog(t, 0.15 + i * 0.25, 0.9);
        const y = 265 + i * 134;
        const x1 = trackX + (b.min / b.scaleMax) * trackW;
        const x2 = trackX + (b.max / b.scaleMax) * trackW;
        const w = (x2 - x1) * p;
        const markerPhase = 0.5 + 0.5 * Math.sin(t * 1.4 + i * 1.1);
        const mx = b.isMin ? x1 : x1 + w * markerPhase;

        return (
          <g key={i} opacity={p}>
            <text x={140} y={y + 30} fill={C.ivory} fontFamily={FONT_HEAD} fontSize={26} fontWeight={700}>
              {b.label}
            </text>
            <rect x={trackX} y={y + 6} width={trackW} height={32} rx={8} fill={C.card} stroke={C.grid} strokeWidth={1.5} />
            <rect x={x1} y={y + 6} width={Math.max(4, w)} height={32} rx={8} fill={b.color} opacity={0.78} />

            {/* Animated marker */}
            <circle cx={mx} cy={y + 22} r={10} fill={C.ivory} stroke={b.color} strokeWidth={3} />

            <text x={trackX + trackW + 32} y={y + 30} fill={b.color} fontFamily={FONT_HEAD} fontSize={26} fontWeight={700}>
              {b.range}
            </text>
          </g>
        );
      })}
    </Stage>
  );
};

/* 15. curcumin_indicator */
const CurcuminIndicator: React.FC<GProps> = ({ t }) => {
  const enter = prog(t, 0.1, 0.7);
  const shiftP = prog(t, 1.0, 1.8);
  const capP = prog(t, 1.6, 0.6);

  const beakers = [
    { x: 260, title: 'Neutral water', sub: 'pH ~7.0', turnsRed: false },
    { x: 820, title: 'Baking-soda water', sub: 'pH ~8.5-9', turnsRed: true },
    { x: 1380, title: 'Ionizer water', sub: 'pH ~9-9.5', turnsRed: true },
  ];

  return (
    <Stage>
      <g opacity={enter}>
        {beakers.map((b, idx) => {
          const col = b.turnsRed ? lerpHex(C.turmeric, C.alkRed, shiftP) : C.turmeric;
          const bx = b.x;
          const by = 360;
          const bw = 280;
          const bh = 320;
          const wave = (() => {
            let d = `M ${bx + 10} ${by + bh - 8} L ${bx + 10} ${by + 88}`;
            for (let i = 0; i <= 10; i++) {
              const px = bx + 10 + ((bw - 20) * i) / 10;
              const py = by + 88 + Math.sin(t * 3 + idx * 1.4 + i * 0.7) * 5;
              d += ` L ${px.toFixed(1)} ${py.toFixed(1)}`;
            }
            d += ` L ${bx + bw - 10} ${by + bh - 8} Z`;
            return d;
          })();

          return (
            <g key={idx} transform={`translate(0, ${Math.sin(t * 1.1 + idx) * 4})`}>
              {/* Falling turmeric specks */}
              {[0, 1, 2, 3].map((k) => {
                const py = 270 + ((t * 95 + k * 42 + idx * 19) % 180);
                const px = bx + 110 + (k - 1.5) * 18 + Math.sin(t * 2 + k) * 4;
                return <circle key={k} cx={px} cy={py} r={4} fill={C.turmeric} opacity={0.85} />;
              })}

              {/* Liquid */}
              <path d={wave} fill={col} opacity={0.88} />

              {/* Beaker glass */}
              <path
                d={`M ${bx - 12} ${by} L ${bx} ${by + 16} L ${bx} ${by + bh} L ${bx + bw} ${by + bh} L ${bx + bw} ${by}`}
                fill="none"
                stroke={C.ivory}
                strokeWidth={3}
              />

              <text x={bx + bw / 2} y={by + bh + 52} textAnchor="middle" fill={C.ivory} fontFamily={FONT_HEAD} fontSize={30} fontWeight={700}>
                {b.title}
              </text>
              <text x={bx + bw / 2} y={by + bh + 86} textAnchor="middle" fill={C.muted} fontFamily={FONT_BODY} fontSize={22}>
                {b.sub}
              </text>
            </g>
          );
        })}

        {/* Caption */}
        <g opacity={capP} transform={`translate(0, ${(1 - capP) * 14})`}>
          <rect x={260} y={845} width={1400} height={74} rx={12} fill={C.card} stroke={C.grid} strokeWidth={1.5} />
          <text x={960} y={891} textAnchor="middle" fill={C.ivory} fontFamily={FONT_HEAD} fontSize={28} fontWeight={700}>
            Turmeric is a natural pH indicator. Rs 5 baking soda does the same.
          </text>
        </g>
      </g>
    </Stage>
  );
};

/* 16. lab_stats */
const LabStats: React.FC<GProps> = ({ t }) => {
  const stats = [
    { to: 2843, decimals: 0, suffix: '', label: 'Water testing labs', accent: C.sage },
    { to: 38.78, decimals: 2, suffix: ' lakh', label: 'Samples tested in 2025-26', accent: C.sage },
    { to: 15.72, decimals: 2, suffix: ' crore', label: 'Rural tap connections', accent: C.ivory },
    { to: 4, decimals: 0, suffix: ' lakh', label: 'Diarrhoeal deaths a year avoidable (WHO estimate)', accent: C.amber },
  ];

  return (
    <Stage>
      {stats.map((st, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 160 + col * 820;
        const y = 250 + row * 340;
        const s = spr(t, 0.15 + i * 0.25, 18, 120);
        const countP = prog(t, 0.2 + i * 0.25, 1.5);
        const val = st.to * countP;
        const formatted =
          st.decimals > 0
            ? val.toFixed(st.decimals)
            : Math.round(val).toLocaleString('en-IN');
        const drift = Math.sin(t * 1.1 + i * 1.4) * 3;

        return (
          <g key={i} opacity={s} transform={`translate(${x}, ${y + (1 - s) * 20 + drift})`}>
            <rect x={0} y={0} width={780} height={295} rx={16} fill={C.card} stroke={C.grid} strokeWidth={2} />
            <rect x={0} y={0} width={780 * countP} height={6} rx={3} fill={st.accent} />
            <text x={48} y={138} fill={st.accent} fontFamily={FONT_HEAD} fontSize={84} fontWeight={700}>
              {formatted}
              {st.suffix}
            </text>
            <foreignObject x={48} y={170} width={684} height={96}>
              <div style={{ color: C.ivory, fontFamily: FONT_BODY, fontSize: 28, fontWeight: 500, lineHeight: 1.3 }}>
                {st.label}
              </div>
            </foreignObject>
          </g>
        );
      })}
    </Stage>
  );
};

export const GRAPHICS: Record<string, React.FC<GProps>> = {
  membrane_pores: MembranePores,
  hair_scale: HairScale,
  waste_beakers: WasteBeakers,
  rules_timeline: RulesTimeline,
  recovery_gauge: RecoveryGauge,
  price_bars: PriceBars,
  ph_scale: PhScale,
  electrolysis_cell: ElectrolysisCell,
  stomach_neutralise: StomachNeutralise,
  tds_meter: TdsMeter,
  study_cards: StudyCards,
  decision_tree: DecisionTree,
  checklist4: Checklist4,
  mineral_ranges: MineralRanges,
  curcumin_indicator: CurcuminIndicator,
  lab_stats: LabStats,
};
