import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Lumina Premium Editorial v3.1 (Zero-Loop, Native 1.0x Smooth, Zero-Freeze Edition)
 */
export const LUMINA_V3 = {
  bg: '#07090D',
  bgElevated: '#0F131B',
  glass: 'linear-gradient(155deg, rgba(19, 24, 35, 0.78), rgba(8, 11, 17, 0.70))',
  glassBorder: 'rgba(255, 255, 255, 0.11)',
  glassHighlight: 'rgba(255, 255, 255, 0.18)',
  ivory: '#F6F3EC',
  muted: 'rgba(246, 243, 236, 0.68)',
  dim: 'rgba(246, 243, 236, 0.44)',
  brass: '#C8A96B',
  brassSoft: 'rgba(200, 169, 107, 0.24)',
  teal: '#26C6B8',
  tealSoft: 'rgba(38, 198, 184, 0.20)',
  coral: '#E85D5A',
  coralSoft: 'rgba(232, 93, 90, 0.20)',
  serif: '"Instrument Serif", Georgia, serif',
  sans: '"Space Grotesk", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
} as const;

export const LUMINA_WA_LINK = 'whatsapp.com/channel/0029Vb9PHDi7IUYOCbDnuX0P';
export const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const useEase = (frame: number, delay = 0, duration = 18) => {
  const {fps} = useVideoConfig();
  return spring({
    frame: frame - delay,
    fps,
    durationInFrames: duration,
    config: {damping: 20, stiffness: 125, mass: 0.85},
  });
};

export const LuminaFontLoader: React.FC = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap');
  `}</style>
);

/**
 * Always-alive atmospheric canvas: continuous smooth luminous drift,
 * architectural dot grid, subtle diagonal sheen, and gentle vignette.
 * Guarantees rich depth and smooth pixel motion (zero static/freeze frames).
 */
export const AmbientStage: React.FC<{accent?: 'brass' | 'teal' | 'coral'}> = ({accent = 'brass'}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const accentHex =
    accent === 'teal'
      ? 'rgba(38,198,184,0.22)'
      : accent === 'coral'
      ? 'rgba(232,93,90,0.20)'
      : 'rgba(200,169,107,0.19)';
  const driftX = Math.sin(frame / 42) * 140;
  const driftY = Math.cos(frame / 51) * 90;
  const sweep = ((frame * 2.4) % (width + 600)) - 300;

  return (
    <AbsoluteFill style={{backgroundColor: LUMINA_V3.bg, overflow: 'hidden'}}>
      {/* Primary drifting volumetric orb */}
      <div
        style={{
          position: 'absolute',
          width: width * 0.82,
          height: width * 0.82,
          borderRadius: '50%',
          left: width * 0.5 + driftX - width * 0.41,
          top: height * 0.25 + driftY - width * 0.41,
          background: `radial-gradient(circle, ${accentHex} 0%, rgba(7,9,13,0) 64%)`,
          filter: 'blur(38px)',
        }}
      />
      {/* Counter-drifting teal secondary orb */}
      <div
        style={{
          position: 'absolute',
          width: width * 0.65,
          height: width * 0.65,
          borderRadius: '50%',
          left: width * 0.15 - driftX * 0.85 - width * 0.32,
          bottom: -width * 0.22 - driftY * 0.75,
          background: 'radial-gradient(circle, rgba(38,198,184,0.13) 0%, rgba(7,9,13,0) 66%)',
          filter: 'blur(46px)',
        }}
      />
      {/* Subtle drifting architectural dot grid */}
      <div
        style={{
          position: 'absolute',
          inset: -60,
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.065) 1.2px, transparent 1.2px)',
          backgroundSize: '46px 46px',
          transform: `translate(${(frame * 0.35) % 46}px, ${(frame * 0.22) % 46}px)`,
          maskImage: 'radial-gradient(circle at 50% 48%, rgba(0,0,0,0.85), rgba(0,0,0,0.10) 85%)',
        }}
      />
      {/* Soft cinematic light sweep */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: sweep,
          width: 280,
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.025), transparent)',
          transform: 'skewX(-18deg)',
        }}
      />
      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 48%, rgba(3,4,7,0.72) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Native 1.0x smooth video shot (NO <Loop>, NO slow-mo frame stutter).
 * Every clip plays ONCE cleanly within its native <= 7.8s length with
 * smooth entry fade and subtle cinema push.
 */
export const VideoShot: React.FC<{
  src: string;
  startFrom?: number;
  opacity?: number;
  zoomFrom?: number;
  zoomTo?: number;
  scrim?: string;
}> = ({
  src,
  startFrom = 0,
  opacity = 0.72,
  zoomFrom = 1.06,
  zoomTo = 1.12,
  scrim = 'linear-gradient(125deg, rgba(7,9,13,0.82) 0%, rgba(7,9,13,0.44) 55%, rgba(7,9,13,0.68) 100%)',
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const scale = interpolate(frame, [0, Math.max(1, durationInFrames)], [zoomFrom, zoomTo], CLAMP);
  const fade = interpolate(frame, [0, 8], [0, 1], CLAMP);
  const fadeOut = interpolate(frame, [Math.max(1, durationInFrames - 8), durationInFrames], [1, 0], CLAMP);

  return (
    <AbsoluteFill style={{overflow: 'hidden', opacity: Math.min(fade, fadeOut)}}>
      <AbsoluteFill style={{transform: `scale(${scale})`, transformOrigin: '48% 46%', opacity}}>
        <OffthreadVideo
          src={src}
          startFrom={startFrom}
          muted
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{background: scrim}} />
    </AbsoluteFill>
  );
};

export const EditorialEyebrow: React.FC<{label: string; color?: string; delay?: number}> = ({
  label,
  color = LUMINA_V3.brass,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const a = useEase(frame, delay, 14);
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        opacity: a,
        transform: `translateY(${(1 - a) * 12}px)`,
        fontFamily: LUMINA_V3.mono,
        fontSize: 17,
        fontWeight: 500,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color,
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: color,
          boxShadow: `0 0 14px ${color}`,
        }}
      />
      {label}
    </div>
  );
};

export const GlassDossier: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  delay?: number;
}> = ({children, style, delay = 0}) => {
  const frame = useCurrentFrame();
  const a = useEase(frame, delay, 18);
  return (
    <div
      style={{
        background: LUMINA_V3.glass,
        border: `1px solid ${LUMINA_V3.glassBorder}`,
        borderRadius: 24,
        backdropFilter: 'blur(18px)',
        boxShadow: '0 26px 72px rgba(0, 0, 0, 0.50), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
        opacity: a,
        transform: `translateY(${(1 - a) * 24}px) scale(${0.97 + 0.03 * a})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const TopProgressHairline: React.FC<{chapter: string}> = ({chapter}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const pct = (frame / Math.max(1, durationInFrames - 1)) * 100;
  return (
    <div style={{position: 'absolute', top: 0, left: 0, right: 0, zIndex: 40}}>
      <div style={{height: 3, width: '100%', background: 'rgba(255,255,255,0.06)'}}>
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${LUMINA_V3.teal}, ${LUMINA_V3.brass})`,
          }}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          top: 28,
          right: 48,
          fontFamily: LUMINA_V3.mono,
          fontSize: 15,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: LUMINA_V3.dim,
        }}
      >
        {chapter}
      </div>
    </div>
  );
};

export const LuminaBug: React.FC<{compact?: boolean; logoSrc?: string}> = ({
  compact = false,
  logoSrc = staticFile('lumina/emblem.png'),
}) => (
  <div
    style={{
      position: 'absolute',
      top: compact ? 36 : 24,
      left: compact ? 36 : 48,
      zIndex: 50,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      padding: '8px 18px 8px 10px',
      borderRadius: 999,
      background: 'rgba(10, 13, 19, 0.66)',
      border: '1px solid rgba(200,169,107,0.30)',
      backdropFilter: 'blur(14px)',
      boxShadow: '0 8px 28px rgba(0,0,0,0.42)',
    }}
  >
    <Img
      src={logoSrc}
      style={{
        width: 28,
        height: 28,
        objectFit: 'contain',
        filter: 'drop-shadow(0 0 8px rgba(200,169,107,0.35))',
      }}
    />
    <span
      style={{
        fontFamily: LUMINA_V3.sans,
        fontSize: 15,
        fontWeight: 600,
        letterSpacing: '0.09em',
        color: LUMINA_V3.ivory,
        textTransform: 'uppercase',
      }}
    >
      Lumina <span style={{color: LUMINA_V3.brass, fontWeight: 400}}>Medical</span>
    </span>
  </div>
);

export const BeatFadeWrap: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const enter = interpolate(f, [0, 8], [0, 1], CLAMP);
  const exit = interpolate(f, [Math.max(1, durationInFrames - 8), durationInFrames], [1, 0], CLAMP);
  const y = interpolate(f, [0, 12], [18, 0], CLAMP);
  return (
    <AbsoluteFill style={{opacity: Math.min(enter, exit), transform: `translateY(${y}px)`}}>
      {children}
    </AbsoluteFill>
  );
};

export const ReboundCurveChart: React.FC<{width?: number; height?: number; delay?: number}> = ({
  width = 880,
  height = 380,
  delay = 4,
}) => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame - delay, [0, 52], [0, 1], CLAMP);
  const pathLen = 1120;
  const strokeOffset = pathLen * (1 - draw);
  const stopGlow = interpolate(frame - delay, [22, 34], [0, 1], CLAMP);

  const curvePath = 'M 60 80 C 170 80, 260 288, 420 296 C 530 302, 650 165, 820 132';
  const fillPath = `${curvePath} L 820 340 L 60 340 Z`;

  return (
    <svg width={width} height={height} viewBox="0 0 880 380" style={{overflow: 'visible'}}>
      <defs>
        <linearGradient id="luminaCurveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={LUMINA_V3.teal} />
          <stop offset="48%" stopColor={LUMINA_V3.brass} />
          <stop offset="100%" stopColor={LUMINA_V3.coral} />
        </linearGradient>
        <linearGradient id="luminaAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(232,93,90,0.22)" />
          <stop offset="100%" stopColor="rgba(232,93,90,0)" />
        </linearGradient>
      </defs>

      {[80, 160, 240, 320].map((y, idx) => (
        <g key={y}>
          <line x1="60" y1={y} x2="820" y2={y} stroke="rgba(255,255,255,0.08)" strokeDasharray={idx === 0 ? 'none' : '5 8'} />
          <text x="12" y={y + 5} fill={LUMINA_V3.dim} fontFamily={LUMINA_V3.mono} fontSize="14">
            {idx === 0 ? '0%' : idx === 1 ? '−6%' : idx === 2 ? '−12%' : '−18%'}
          </text>
        </g>
      ))}
      <path d={fillPath} fill="url(#luminaAreaGrad)" opacity={draw * 0.72} />
      <path
        d={curvePath}
        fill="none"
        stroke="url(#luminaCurveGrad)"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeDasharray={pathLen}
        strokeDashoffset={strokeOffset}
      />
      <g opacity={stopGlow}>
        <line x1="420" y1="54" x2="420" y2="335" stroke={LUMINA_V3.brass} strokeWidth="2" strokeDasharray="6 6" />
        <rect x="358" y="20" width="124" height="32" rx="16" fill={LUMINA_V3.brassSoft} stroke={LUMINA_V3.brass} />
        <text x="420" y="41" textAnchor="middle" fill={LUMINA_V3.brass} fontFamily={LUMINA_V3.mono} fontSize="13" fontWeight="600">
          WK 68 · STOP
        </text>
        <circle cx="420" cy="296" r="8" fill={LUMINA_V3.teal} />
        <text x="420" y="328" textAnchor="middle" fill={LUMINA_V3.ivory} fontFamily={LUMINA_V3.mono} fontSize="15">
          −17.3%
        </text>
      </g>
      <g opacity={interpolate(frame - delay, [38, 52], [0, 1], CLAMP)}>
        <circle cx="820" cy="132" r="9" fill={LUMINA_V3.coral} />
        <text x="805" y="106" textAnchor="end" fill={LUMINA_V3.coral} fontFamily={LUMINA_V3.serif} fontSize="34">
          −5.6% net (⅔ back)
        </text>
        <text x="820" y="362" textAnchor="end" fill={LUMINA_V3.dim} fontFamily={LUMINA_V3.mono} fontSize="14">
          WK 120 (+1 YR)
        </text>
      </g>
    </svg>
  );
};

export const StudyHighlightCard: React.FC<{
  journal: string;
  authors: string;
  quote: string;
  highlight: string;
  statLabel: string;
  statValue: string;
  delay?: number;
}> = ({journal, authors, quote, highlight, statLabel, statValue, delay = 2}) => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame - delay - 10, [0, 24], [0, 100], CLAMP);
  const parts = quote.split(highlight);

  return (
    <GlassDossier delay={delay} style={{padding: '42px 46px', maxWidth: 1020}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24}}>
        <EditorialEyebrow label={journal} color={LUMINA_V3.brass} />
        <span style={{fontFamily: LUMINA_V3.mono, fontSize: 15, color: LUMINA_V3.dim}}>{authors}</span>
      </div>
      <div style={{fontFamily: LUMINA_V3.serif, fontSize: 48, lineHeight: 1.24, color: LUMINA_V3.ivory, marginBottom: 30}}>
        “{parts[0]}
        <span
          style={{
            display: 'inline',
            padding: '0 6px',
            backgroundImage: `linear-gradient(90deg, rgba(200,169,107,0.34) ${sweep}%, transparent ${sweep}%)`,
            borderRadius: 6,
            color: '#FFF8E7',
          }}
        >
          {highlight}
        </span>
        {parts[1] ?? ''}”
      </div>
      <div style={{display: 'inline-flex', alignItems: 'baseline', gap: 18, paddingTop: 18, borderTop: '1px solid rgba(255,255,255,0.09)', width: '100%'}}>
        <span style={{fontFamily: LUMINA_V3.serif, fontSize: 54, color: LUMINA_V3.coral}}>{statValue}</span>
        <span style={{fontFamily: LUMINA_V3.mono, fontSize: 15, letterSpacing: '0.12em', color: LUMINA_V3.muted, textTransform: 'uppercase'}}>
          {statLabel}
        </span>
      </div>
    </GlassDossier>
  );
};

export const ThermostatDial: React.FC<{size?: number; delay?: number}> = ({size = 380, delay = 2}) => {
  const frame = useCurrentFrame();
  const rebound = interpolate(frame - delay, [8, 48], [-54, 38], CLAMP);
  const label = rebound < 0 ? 'DRUG ON · SUPPRESSED' : 'DRUG OFF · REBOUNDING';
  const color = rebound < 0 ? LUMINA_V3.teal : LUMINA_V3.coral;

  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <svg width={size} height={size} viewBox="0 0 320 320">
        <circle cx="160" cy="160" r="138" fill="rgba(16,20,28,0.88)" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
        <circle
          cx="160"
          cy="160"
          r="116"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="12"
          strokeDasharray="510 240"
          transform="rotate(140 160 160)"
          strokeLinecap="round"
        />
        <circle
          cx="160"
          cy="160"
          r="116"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeDasharray={`${interpolate(rebound, [-54, 38], [130, 440], CLAMP)} 600`}
          transform="rotate(140 160 160)"
          strokeLinecap="round"
        />
        <g transform={`rotate(${rebound} 160 160)`}>
          <line x1="160" y1="160" x2="160" y2="62" stroke={LUMINA_V3.ivory} strokeWidth="5" strokeLinecap="round" />
          <circle cx="160" cy="160" r="13" fill={LUMINA_V3.brass} />
        </g>
        <rect x="44" y="218" width="232" height="32" rx="16" fill="rgba(7,9,13,0.94)" stroke={color} strokeWidth="1" />
        <text x="160" y="239" textAnchor="middle" fill={color} fontFamily={LUMINA_V3.mono} fontSize="11.5" fontWeight="600" letterSpacing="0.10em">
          {label}
        </text>
      </svg>
    </div>
  );
};

export const WhatsAppQrCard: React.FC<{qrSrc?: string; vertical?: boolean}> = ({
  qrSrc = staticFile('lumina/qr.png'),
  vertical = false,
}) => (
  <div
    style={{
      position: 'absolute',
      right: vertical ? 36 : 48,
      bottom: vertical ? 110 : 44,
      zIndex: 45,
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '14px 18px',
      borderRadius: 18,
      background: 'rgba(11, 14, 21, 0.92)',
      border: `1px solid ${LUMINA_V3.brassSoft}`,
      backdropFilter: 'blur(18px)',
      boxShadow: '0 22px 54px rgba(0,0,0,0.62)',
      maxWidth: vertical ? 560 : 470,
    }}
  >
    <div
      style={{
        width: vertical ? 82 : 76,
        height: vertical ? 82 : 76,
        borderRadius: 10,
        background: LUMINA_V3.ivory,
        display: 'grid',
        placeItems: 'center',
        overflow: 'hidden',
        flexShrink: 0,
        padding: 4,
      }}
    >
      <Img src={qrSrc} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
    </div>
    <div>
      <div style={{fontFamily: LUMINA_V3.mono, fontSize: 12, color: LUMINA_V3.brass, letterSpacing: '0.12em'}}>
        LUMINA CARE · WHATSAPP CHANNEL
      </div>
      <div style={{fontFamily: LUMINA_V3.sans, fontSize: 18, fontWeight: 600, color: LUMINA_V3.ivory, marginTop: 2}}>
        Scan to join free weekly guide
      </div>
      <div style={{fontFamily: LUMINA_V3.mono, fontSize: 11, color: LUMINA_V3.teal, marginTop: 4, wordBreak: 'break-all'}}>
        {LUMINA_WA_LINK}
      </div>
      <div style={{fontFamily: LUMINA_V3.sans, fontSize: 12, color: LUMINA_V3.muted, marginTop: 2}}>
        app.luminamedical.in
      </div>
    </div>
  </div>
);

export const FollowToast: React.FC<{vertical?: boolean}> = ({vertical = false}) => {
  const frame = useCurrentFrame();
  const enter = useEase(frame, 0, 14);
  return (
    <div
      style={{
        position: 'absolute',
        left: vertical ? '50%' : 48,
        bottom: vertical ? 150 : 48,
        transform: vertical ? `translate(-50%, ${(1 - enter) * 24}px)` : `translateY(${(1 - enter) * 24}px)`,
        opacity: enter,
        zIndex: 45,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 14,
        padding: '12px 22px',
        borderRadius: 999,
        background: 'rgba(13, 17, 25, 0.90)',
        border: `1px solid ${LUMINA_V3.glassHighlight}`,
        backdropFilter: 'blur(16px)',
      }}
    >
      <span style={{width: 8, height: 8, borderRadius: 4, background: LUMINA_V3.teal}} />
      <span style={{fontFamily: LUMINA_V3.sans, fontSize: 17, fontWeight: 500, color: LUMINA_V3.ivory}}>
        Follow &amp; share with someone considering GLP-1
      </span>
    </div>
  );
};

