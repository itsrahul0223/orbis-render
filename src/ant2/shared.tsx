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
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';

export const FPS = 30;
export const ANT_LONG_FRAMES = 6300;
export const ANT_SHORT_FRAMES = 1890;

export const PALETTE = {
  abyss: '#060B11',
  basalt: '#0D1721',
  slate: '#1A2836',
  iceLight: '#DFF6FF',
  cyan: '#7EDBF2',
  cyanDeep: '#2A7B9B',
  ochre: '#D96B43',
  amber: '#F29F58',
  garnet: '#7A251B',
  gold: '#E9C46A',
  chalk: '#F4F7FA',
  mist: '#9FB3C8',
} as const;

export const FONTS = {
  serif: '"Instrument Serif", Georgia, serif',
  sans: '"DM Sans", system-ui, sans-serif',
} as const;

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const ease = (frame: number, start: number, dur: number) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

export const seeded = (i: number, salt = 1) => {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const PlateVideo: React.FC<{
  clipKey: string;
  duration: number;
  tint?: 'ice' | 'ochre' | 'deep' | 'teal';
  opacity?: number;
  zoom?: [number, number];
  panX?: [number, number];
  panY?: [number, number];
}> = ({
  clipKey,
  duration,
  tint = 'ice',
  opacity = 0.52,
  zoom = [1.04, 1.13],
  panX = [0, -24],
  panY = [0, -10],
}) => {
  const frame = useCurrentFrame();
  const d = Math.max(1, duration);
  const s = interpolate(frame, [0, d], zoom, { extrapolateRight: 'clamp' });
  const x = interpolate(frame, [0, d], panX, { extrapolateRight: 'clamp' });
  const y = interpolate(frame, [0, d], panY, { extrapolateRight: 'clamp' });

  const gradMap = {
    ice: 'radial-gradient(circle at 50% 35%, rgba(126,219,242,0.18), rgba(6,11,17,0.88) 78%)',
    ochre: 'radial-gradient(circle at 55% 65%, rgba(217,107,67,0.24), rgba(6,11,17,0.90) 78%)',
    deep: 'linear-gradient(180deg, rgba(6,11,17,0.72) 0%, rgba(13,23,33,0.58) 50%, rgba(6,11,17,0.92) 100%)',
    teal: 'radial-gradient(circle at 45% 40%, rgba(42,123,155,0.26), rgba(6,11,17,0.88) 80%)',
  };

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: PALETTE.abyss }}>
      <div
        style={{
          width: '100%',
          height: '100%',
          opacity,
          transform: `translate3d(${x}px, ${y}px, 0) scale(${s})`,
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
      <AbsoluteFill style={{ background: gradMap[tint] }} />
    </AbsoluteFill>
  );
};

export const EditorialLowerThird: React.FC<{
  label: string;
  accent?: string;
  align?: 'left' | 'right' | 'center';
  portrait?: boolean;
  instant?: boolean;
}> = ({ label, accent = PALETTE.cyan, align = 'left', portrait = false, instant = false }) => {
  const frame = useCurrentFrame();
  const p = instant && frame === 0 ? 1 : ease(frame, 0, 22);
  const posStyle: React.CSSProperties =
    align === 'right'
      ? { right: '6%', textAlign: 'right', alignItems: 'flex-end' }
      : align === 'center'
        ? { left: '6%', right: '6%', textAlign: 'center', alignItems: 'center' }
        : { left: '6%', textAlign: 'left', alignItems: 'flex-start' };

  return (
    <div
      style={{
        position: 'absolute',
        bottom: portrait ? '21%' : '8.5%',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        opacity: instant ? 1 : p,
        transform: `translate3d(0, ${(1 - p) * 14}px, 0)`,
        zIndex: 35,
        ...posStyle,
      }}
    >
      <div
        style={{
          width: (portrait ? 160 : 120) * p,
          height: 1.5,
          backgroundColor: accent,
        }}
      />
      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: portrait ? 30 : 22,
          fontWeight: 500,
          letterSpacing: 1.8,
          textTransform: 'uppercase',
          color: PALETTE.chalk,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const DeepTimeRail: React.FC<{
  ma: number;
  range?: [number, number];
  portrait?: boolean;
}> = ({ ma, range = [800, 0], portrait = false }) => {
  const pct = clamp01((range[0] - ma) / (range[0] - range[1])) * 100;
  const ticks = range[0] === 650 ? [650, 600, 550, 500, 450] : [800, 650, 539, 450, 0];

  return (
    <div
      style={{
        position: 'absolute',
        left: '6%',
        right: '6%',
        bottom: portrait ? '18.5%' : '4.2%',
        zIndex: 40,
      }}
    >
      <div style={{ position: 'relative', height: 1.5, backgroundColor: 'rgba(159,179,200,0.28)' }}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${PALETTE.cyanDeep}, ${PALETTE.ochre}, ${PALETTE.gold})`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: `${pct}%`,
            top: -4,
            width: 9,
            height: 9,
            borderRadius: 5,
            marginLeft: -4.5,
            backgroundColor: PALETTE.gold,
          }}
        />
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: 7,
          fontFamily: FONTS.sans,
          fontSize: portrait ? 19 : 13,
          fontWeight: 500,
          letterSpacing: 1.4,
          fontVariantNumeric: 'tabular-nums',
          color: PALETTE.mist,
        }}
      >
        {ticks.map((t) => (
          <span key={t} style={{ color: Math.abs(t - ma) < 28 ? PALETTE.chalk : PALETTE.mist }}>
            {t === 0 ? 'TODAY' : `${t} Ma`}
          </span>
        ))}
      </div>
    </div>
  );
};

export const ChannelLogo: React.FC<{ portrait?: boolean }> = ({ portrait = false }) => (
  <Img
    src={staticFile('ant/logo.png')}
    style={{
      position: 'absolute',
      top: portrait ? '6%' : '6%',
      left: portrait ? '6%' : '6%',
      width: portrait ? 92 : 100,
      height: portrait ? 92 : 100,
      objectFit: 'contain',
      zIndex: 60,
    }}
  />
);

export const SubscribePill: React.FC<{ startFrame: number; portrait?: boolean }> = ({
  startFrame,
  portrait = false,
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  const dur = 120;
  if (local < 0 || local > dur) return null;

  const enter = ease(local, 0, 18);
  const exit = 1 - ease(local, dur - 16, 16);
  const pressed = local >= 46 && local <= 54;
  const done = local >= 50;

  return (
    <div
      style={{
        position: 'absolute',
        top: '6.5%',
        right: '6%',
        zIndex: 65,
        opacity: enter * exit,
        transform: `translate3d(0, ${(1 - enter) * -12}px, 0) scale(${pressed ? 0.94 : 1})`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: portrait ? '14px 26px' : '11px 22px',
          borderRadius: 999,
          background: done
            ? 'rgba(13, 23, 33, 0.92)'
            : 'linear-gradient(135deg, rgba(217,107,67,0.92), rgba(122,37,27,0.92))',
          border: `1px solid ${done ? PALETTE.cyan : PALETTE.gold}`,
          fontFamily: FONTS.sans,
          fontSize: portrait ? 23 : 16,
          fontWeight: 700,
          letterSpacing: 1.6,
          color: done ? PALETTE.cyan : PALETTE.chalk,
        }}
      >
        <span>{done ? '✓ SUBSCRIBED' : 'SUBSCRIBE'}</span>
      </div>
    </div>
  );
};
