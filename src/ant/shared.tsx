// FILE: src/ant/shared.tsx
import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  Loop,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';

export const FPS = 30;
export const ANT_LONG_FRAMES = 6300;
export const ANT_SHORT_FRAMES = 1890;

export const PALETTE = {
  basalt: '#0B1117',
  slate: '#1C2530',
  cyan: '#9EE6F5',
  ochre: '#D96B43',
  gold: '#E9C46A',
  chalk: '#F1F5F9',
  muted: '#94A3B8',
} as const;

export const FONTS = {
  display: '"Space Grotesk", sans-serif',
  mono: '"IBM Plex Mono", monospace',
} as const;

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const easeOut = (frame: number, start: number, duration: number) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

export const BackgroundVideo: React.FC<{
  clipKey: string;
  durationInFrames: number;
  gradeOpacity?: number;
  zoomFrom?: number;
  zoomTo?: number;
}> = ({
  clipKey,
  durationInFrames,
  gradeOpacity = 0.58,
  zoomFrom = 1.03,
  zoomTo = 1.11,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, Math.max(1, durationInFrames)], [zoomFrom, zoomTo], {
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, -14], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: PALETTE.basalt }}>
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `translate3d(${panX}px, 0, 0) scale(${scale})`,
        }}
      >
        <Loop durationInFrames={240}>
          <OffthreadVideo
            src={staticFile(`ant/clip_${clipKey}.mp4`)}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Loop>
      </div>
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(11,17,23,${gradeOpacity * 0.9}) 0%, rgba(11,17,23,${gradeOpacity * 0.72}) 50%, rgba(11,17,23,${Math.min(0.92, gradeOpacity + 0.22)}) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};

export const TopoBackdrop: React.FC<{ opacity?: number }> = ({ opacity = 0.16 }) => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.35) % 120;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', opacity }}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
        <g transform={`translate(${-drift}, 0)`} fill="none" stroke={PALETTE.cyan} strokeWidth="1.2">
          {[140, 260, 410, 580, 760, 920].map((y, idx) => (
            <path
              key={y}
              d={`M -160 ${y} Q 320 ${y - 45 - idx * 8}, 780 ${y + 20} T 1640 ${y - 30} T 2180 ${y + 10}`}
              opacity={0.35 + (idx % 3) * 0.2}
            />
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const SeismicDivider: React.FC<{ width?: number; color?: string }> = ({
  width = 420,
  color = PALETTE.cyan,
}) => {
  const frame = useCurrentFrame();
  const draw = easeOut(frame, 0, 22);
  return (
    <svg width={width} height={22} viewBox="0 0 420 22" style={{ display: 'block' }}>
      <path
        d="M 0 11 L 120 11 L 132 4 L 142 18 L 152 2 L 162 20 L 172 7 L 182 14 L 194 11 L 420 11"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeDasharray="480"
        strokeDashoffset={480 * (1 - draw)}
      />
    </svg>
  );
};

export const ChannelLogo: React.FC<{ portrait?: boolean }> = ({ portrait = false }) => (
  <Img
    src={staticFile('ant/logo.png')}
    style={{
      position: 'absolute',
      top: portrait ? 116 : 66,
      left: portrait ? 66 : 116,
      width: portrait ? 88 : 98,
      height: portrait ? 88 : 98,
      objectFit: 'contain',
      zIndex: 50,
    }}
  />
);

export const DeepTimeScrubber: React.FC<{
  activeMa: number;
  portrait?: boolean;
}> = ({ activeMa, portrait = false }) => {
  const frame = useCurrentFrame();
  const pulse = 0.75 + 0.25 * Math.sin(frame * 0.14);
  const stops = [
    { label: '800 Ma', ma: 800 },
    { label: '650 Ma', ma: 650 },
    { label: '539 Ma', ma: 539 },
    { label: '450 Ma', ma: 450 },
    { label: 'TODAY', ma: 0 },
  ];
  const pct = clamp01((800 - activeMa) / 800) * 100;

  return (
    <div
      style={{
        position: 'absolute',
        left: portrait ? '7%' : '6.5%',
        right: portrait ? '7%' : '6.5%',
        bottom: portrait ? '19.5%' : '6.5%',
        zIndex: 35,
      }}
    >
      <div
        style={{
          position: 'relative',
          height: 2,
          backgroundColor: 'rgba(158, 230, 245, 0.28)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: `${pct}%`,
            backgroundColor: PALETTE.ochre,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: `${pct}%`,
            top: -5,
            width: 12,
            height: 12,
            borderRadius: 6,
            marginLeft: -6,
            backgroundColor: PALETTE.gold,
            opacity: pulse,
          }}
        />
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: 8,
          fontFamily: FONTS.mono,
          fontSize: portrait ? 20 : 15,
          letterSpacing: 1.2,
          color: PALETTE.muted,
        }}
      >
        {stops.map((s) => (
          <span
            key={s.label}
            style={{
              color: Math.abs(s.ma - activeMa) < 35 ? PALETTE.chalk : PALETTE.muted,
              fontWeight: Math.abs(s.ma - activeMa) < 35 ? 600 : 400,
            }}
          >
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
};

export const SubscribePill: React.FC<{ startFrame: number; portrait?: boolean }> = ({
  startFrame,
  portrait = false,
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  const duration = 120;
  if (local < 0 || local > duration) return null;

  const enter = easeOut(local, 0, 18);
  const exit = 1 - easeOut(local, duration - 16, 16);
  const pressed = local >= 44 && local <= 54;
  const subscribed = local >= 50;
  const scale = pressed ? 0.93 : 1;

  return (
    <div
      style={{
        position: 'absolute',
        top: portrait ? 124 : 74,
        right: portrait ? '6.5%' : '6.5%',
        zIndex: 60,
        opacity: enter * exit,
        transform: `translate3d(0, ${(1 - enter) * -14}px, 0) scale(${scale})`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: portrait ? '14px 26px' : '11px 22px',
          borderRadius: 999,
          backgroundColor: subscribed ? 'rgba(28, 37, 48, 0.94)' : 'rgba(217, 107, 67, 0.92)',
          border: `1.5px solid ${subscribed ? PALETTE.cyan : PALETTE.gold}`,
          fontFamily: FONTS.display,
          fontSize: portrait ? 24 : 18,
          fontWeight: 700,
          letterSpacing: 1.4,
          color: subscribed ? PALETTE.cyan : PALETTE.chalk,
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 5,
            backgroundColor: subscribed ? PALETTE.cyan : PALETTE.chalk,
          }}
        />
        <span>{subscribed ? '✓ SUBSCRIBED' : 'SUBSCRIBE'}</span>
      </div>
    </div>
  );
};

export const MetricCard: React.FC<{
  kicker: string;
  value: string;
  sub?: string;
  accent?: string;
  portrait?: boolean;
  delay?: number;
}> = ({ kicker, value, sub, accent = PALETTE.cyan, portrait = false, delay = 0 }) => {
  const frame = useCurrentFrame();
  const p = delay === 0 && frame === 0 ? 1 : easeOut(frame, delay, 18);
  return (
    <div
      style={{
        backgroundColor: 'rgba(28, 37, 48, 0.88)',
        border: `1px solid ${accent}66`,
        borderLeft: `4px solid ${accent}`,
        padding: portrait ? '26px 30px' : '22px 28px',
        transform: `translate3d(0, ${(1 - p) * 18}px, 0)`,
        opacity: Math.max(delay === 0 ? 0.95 : 0, p),
      }}
    >
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: portrait ? 22 : 16,
          letterSpacing: 2,
          color: accent,
          textTransform: 'uppercase',
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: portrait ? 56 : 52,
          fontWeight: 700,
          color: PALETTE.chalk,
          lineHeight: 1.08,
          marginTop: 8,
        }}
      >
        {value}
      </div>
      {sub && (
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: portrait ? 22 : 17,
            color: PALETTE.muted,
            marginTop: 8,
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
};

export const IceCutawayDiagram: React.FC<{
  mode: 'peaks' | 'eroded' | 'gamburtsev';
  width?: number;
  height?: number;
}> = ({ mode, width = 820, height = 430 }) => {
  const frame = useCurrentFrame();
  const t = easeOut(frame, 0, 36);
  const shimmer = Math.sin(frame * 0.08) * 6;
  const erodeY = mode === 'eroded' ? interpolate(t, [0, 1], [0, 118]) : 0;

  return (
    <svg width={width} height={height} viewBox="0 0 820 430">
      <rect x="0" y="0" width="820" height="430" fill="rgba(11,17,23,0.78)" stroke={`${PALETTE.cyan}44`} />
      {/* Ice layer */}
      <polygon
        points="0,120 820,120 820,235 0,235"
        fill="rgba(158, 230, 245, 0.24)"
        stroke={PALETTE.cyan}
        strokeWidth="1.5"
      />
      <text x="26" y="152" fill={PALETTE.cyan} fontFamily={FONTS.mono} fontSize="16">
        ICE SHEET · ~3 KM THICK
      </text>
      {/* Eroded or intact peaks */}
      {mode === 'gamburtsev' ? (
        <polygon
          points="80,235 190,145 270,210 380,130 490,205 600,142 730,235"
          fill={PALETTE.slate}
          stroke={PALETTE.cyan}
          strokeWidth="2"
        />
      ) : (
        <polygon
          points={`110,235 260,${70 + erodeY} 395,${135 + erodeY * 0.7} 520,${52 + erodeY} 700,235`}
          fill="rgba(217,107,67,0.18)"
          stroke={PALETTE.ochre}
          strokeDasharray={mode === 'eroded' ? '8 6' : 'none'}
          strokeWidth="2"
        />
      )}
      {/* Deep crustal mountain roots */}
      <polygon
        points={`100,235 720,235 610,${360 + shimmer * 0.4} 420,${398 + shimmer * 0.5} 220,${355 - shimmer * 0.4}`}
        fill="rgba(217, 107, 67, 0.52)"
        stroke={PALETTE.gold}
        strokeWidth="2"
      />
      <text x="26" y="398" fill={PALETTE.gold} fontFamily={FONTS.mono} fontSize="16">
        {mode === 'gamburtsev'
          ? 'GAMBURTSEV · INTACT 3,400 M PEAKS'
          : 'HIGH-PRESSURE CRUSTAL ROOTS · 650–450 Ma'}
      </text>
    </svg>
  );
};

export const ZirconAtomDiagram: React.FC<{
  mode: 'upb' | 'lutetium';
  width?: number;
  height?: number;
}> = ({ mode, width = 760, height = 400 }) => {
  const frame = useCurrentFrame();
  const decay = clamp01(frame / 130);
  const pulse = 0.7 + 0.3 * Math.sin(frame * 0.12);

  return (
    <svg width={width} height={height} viewBox="0 0 760 400">
      <rect x="0" y="0" width="760" height="400" fill="rgba(11,17,23,0.82)" stroke={`${PALETTE.gold}55`} />
      {/* Faceted Zircon Crystal */}
      <polygon
        points="220,65 320,120 320,280 220,335 120,280 120,120"
        fill="rgba(233,196,106,0.16)"
        stroke={PALETTE.gold}
        strokeWidth="2.5"
      />
      <line x1="220" y1="65" x2="220" y2="335" stroke={`${PALETTE.gold}55`} strokeWidth="1.2" />
      <text x="155" y="45" fill={PALETTE.gold} fontFamily={FONTS.mono} fontSize="17">
        ZIRCON (ZrSiO4)
      </text>
      {mode === 'upb' ? (
        <>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const isLead = i / 6 < decay;
            const cx = 165 + (i % 2) * 110;
            const cy = 140 + Math.floor(i / 2) * 62;
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r={14} fill={isLead ? PALETTE.cyan : PALETTE.ochre} opacity={pulse} />
                <text x={cx - 9} y={cy + 5} fill={PALETTE.basalt} fontFamily={FONTS.mono} fontSize="13" fontWeight="700">
                  {isLead ? 'Pb' : 'U'}
                </text>
              </g>
            );
          })}
          <text x="400" y="155" fill={PALETTE.ochre} fontFamily={FONTS.mono} fontSize="20">
            U-238 → Pb-206
          </text>
          <text x="400" y="198" fill={PALETTE.chalk} fontFamily={FONTS.display} fontSize="34" fontWeight="700">
            LEAD-FREE START
          </text>
          <text x="400" y="242" fill={PALETTE.cyan} fontFamily={FONTS.mono} fontSize="18">
            Pb / U RATIO = EXACT AGE
          </text>
        </>
      ) : (
        <>
          <circle cx="545" cy="200" r={72 + pulse * 6} fill="rgba(217,107,67,0.34)" stroke={PALETTE.ochre} strokeWidth="2.5" />
          <text x="498" y="205" fill={PALETTE.chalk} fontFamily={FONTS.display} fontSize="24" fontWeight="700">
            GARNET
          </text>
          {[0, 1, 2, 3].map((i) => {
            const move = ((frame * 2.2 + i * 32) % 140) / 140;
            const x = interpolate(move, [0, 1], [315, 480]);
            const y = 135 + i * 42;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={9} fill={PALETTE.cyan} />
                <text x={x - 8} y={y - 14} fill={PALETTE.cyan} fontFamily={FONTS.mono} fontSize="12">
                  Lu
                </text>
              </g>
            );
          })}
          <text x="405" y="345" fill={PALETTE.gold} fontFamily={FONTS.mono} fontSize="17">
            HIGH PRESSURE → LOW-Lu ZIRCON
          </text>
        </>
      )}
    </svg>
  );
};

export const AgeHistogramDiagram: React.FC<{ width?: number; height?: number }> = ({
  width = 820,
  height = 380,
}) => {
  const frame = useCurrentFrame();
  const grow = easeOut(frame, 0, 28);
  const bars = [
    { label: '1000', h: 55, hot: false },
    { label: '850', h: 72, hot: false },
    { label: '750', h: 88, hot: false },
    { label: '650', h: 195, hot: true },
    { label: '580', h: 255, hot: true },
    { label: '520', h: 240, hot: true },
    { label: '450', h: 170, hot: true },
    { label: '350', h: 64, hot: false },
    { label: '200', h: 42, hot: false },
  ];
  return (
    <svg width={width} height={height} viewBox="0 0 820 380">
      <rect x="0" y="0" width="820" height="380" fill="rgba(11,17,23,0.84)" stroke={`${PALETTE.cyan}44`} />
      <text x="32" y="40" fill={PALETTE.gold} fontFamily={FONTS.mono} fontSize="17">
        ANTARCTIC DETRITAL ZIRCON AGE DISTRIBUTION (N = 1,712)
      </text>
      {bars.map((b, i) => {
        const bh = b.h * grow;
        const x = 44 + i * 82;
        return (
          <g key={b.label}>
            <rect
              x={x}
              y={316 - bh}
              width={54}
              height={bh}
              fill={b.hot ? PALETTE.ochre : 'rgba(158,230,245,0.35)'}
              stroke={b.hot ? PALETTE.gold : PALETTE.cyan}
            />
            <text x={x + 6} y={346} fill={b.hot ? PALETTE.chalk : PALETTE.muted} fontFamily={FONTS.mono} fontSize="15">
              {b.label}
            </text>
          </g>
        );
      })}
      <text x="580" y="92" fill={PALETTE.ochre} fontFamily={FONTS.display} fontSize="24" fontWeight="700">
        650–450 Ma PEAK
      </text>
    </svg>
  );
};

export const GondwanaMapDiagram: React.FC<{ width?: number; height?: number }> = ({
  width = 820,
  height = 400,
}) => {
  const frame = useCurrentFrame();
  const converge = easeOut(frame, 0, 42);
  const shift = (1 - converge) * 58;
  const glow = 0.65 + 0.35 * Math.sin(frame * 0.14);

  return (
    <svg width={width} height={height} viewBox="0 0 820 400">
      <rect x="0" y="0" width="820" height="400" fill="rgba(11,17,23,0.82)" stroke={`${PALETTE.cyan}44`} />
      {/* Africa */}
      <g transform={`translate(${-shift}, ${-shift * 0.4})`}>
        <polygon points="150,70 330,85 355,210 265,260 170,195" fill={PALETTE.slate} stroke={PALETTE.cyan} strokeWidth="2" />
        <text x="208" y="165" fill={PALETTE.chalk} fontFamily={FONTS.display} fontSize="22" fontWeight="700">AFRICA</text>
      </g>
      {/* India */}
      <g transform={`translate(${shift}, ${-shift * 0.5})`}>
        <polygon points="465,65 625,110 565,220 445,190" fill={PALETTE.slate} stroke={PALETTE.gold} strokeWidth="2" />
        <text x="492" y="150" fill={PALETTE.gold} fontFamily={FONTS.display} fontSize="22" fontWeight="700">INDIA</text>
      </g>
      {/* Antarctica */}
      <g transform={`translate(0, ${shift * 0.7})`}>
        <polygon points="235,235 585,225 620,335 205,345" fill="rgba(158,230,245,0.2)" stroke={PALETTE.cyan} strokeWidth="2" />
        <text x="335" y="302" fill={PALETTE.cyan} fontFamily={FONTS.display} fontSize="24" fontWeight="700">ANTARCTICA</text>
      </g>
      {/* Collision Sutures */}
      <path
        d="M 245 232 L 420 218 L 575 224"
        fill="none"
        stroke={PALETTE.ochre}
        strokeWidth="6"
        opacity={converge * glow}
      />
      <text x="275" y="382" fill={PALETTE.ochre} fontFamily={FONTS.mono} fontSize="16">
        GONDWANA COLLISION SUTURES · ~20,000 KM
      </text>
    </svg>
  );
};

export const OxygenCurveDiagram: React.FC<{ width?: number; height?: number }> = ({
  width = 820,
  height = 380,
}) => {
  const frame = useCurrentFrame();
  const draw = easeOut(frame, 0, 44);
  return (
    <svg width={width} height={height} viewBox="0 0 820 380">
      <rect x="0" y="0" width="820" height="380" fill="rgba(11,17,23,0.84)" stroke={`${PALETTE.cyan}44`} />
      <text x="30" y="40" fill={PALETTE.cyan} fontFamily={FONTS.mono} fontSize="17">
        ATMOSPHERIC O₂ TRAJECTORY · DEEP TIME
      </text>
      <path
        d="M 60 300 C 180 292, 240 260, 320 220 C 430 165, 520 110, 740 82"
        fill="none"
        stroke={PALETTE.cyan}
        strokeWidth="4"
        strokeDasharray="820"
        strokeDashoffset={820 * (1 - draw)}
      />
      <circle cx="150" cy="285" r="7" fill={PALETTE.muted} />
      <text x="115" y="328" fill={PALETTE.muted} fontFamily={FONTS.mono} fontSize="15">800 Ma (EARLY RISE)</text>
      <circle cx="350" cy="204" r="8" fill={PALETTE.ochre} />
      <text x="295" y="180" fill={PALETTE.ochre} fontFamily={FONTS.mono} fontSize="15">650 Ma SUPERMOUNTAINS</text>
      <circle cx="565" cy="112" r="9" fill={PALETTE.gold} />
      <text x="500" y="148" fill={PALETTE.gold} fontFamily={FONTS.display} fontSize="20" fontWeight="700">
        539 Ma CAMBRIAN
      </text>
    </svg>
  );
};
