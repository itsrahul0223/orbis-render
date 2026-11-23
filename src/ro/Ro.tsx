import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';

import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import scenesData from '../scenes.ro.json';
import { GRAPHICS } from './graphics';

type CountSpec = {
  to: number;
  prefix: string;
  suffix: string;
  label: string;
};

type SceneItem = {
  start: number;
  end: number;
  type: 'clip' | 'graphic' | 'number' | 'typo';
  kicker: string;
  headline: string;
  count: null | CountSpec;
  graphic: null | string;
  clip: null | string;
  chapter: number;
};

type ScenesFile = {
  total: number;
  scenes: SceneItem[];
};

const DATA = scenesData as unknown as ScenesFile;

export const RO_FPS = 30;
export const RO_END_CARD_S = 9;
export const RO_TOTAL_FRAMES = Math.ceil((DATA.total + RO_END_CARD_S) * RO_FPS);

const TRANS_FRAMES = 12;
const SAFE = 96;

const C = {
  bg: '#161614',
  card: '#23231F',
  sage: '#6FA88A',
  amber: '#E09F3E',
  ivory: '#F2EFE9',
  muted: '#9E9B90',
  grid: '#2E2E28',
} as const;

const FONT_HEAD = "'Space Grotesk', sans-serif";
const FONT_BODY = "'DM Sans', sans-serif";

type TransitionKind = 'push' | 'fade' | 'wipe';
const TRANS_CYCLE: TransitionKind[] = ['push', 'fade', 'wipe'];

function splitLines(text: string, maxChars: number): string[] {
  if (!text) return [];
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length > maxChars && current.length > 0) {
      lines.push(current);
      current = w;
    } else {
      current = (current + ' ' + w).trim();
    }
  }
  if (current) lines.push(current);
  return lines;
}

function formatNumber(val: number, target: number): string {
  const hasDecimals = Math.abs(target - Math.round(target)) > 0.001;
  if (hasDecimals) {
    const decimals = String(target).split('.')[1]?.length ?? 1;
    return val.toFixed(Math.min(2, decimals));
  }
  return Math.round(val).toLocaleString('en-IN');
}

const DriftingGrid: React.FC<{ frame: number; opacity?: number }> = ({ frame, opacity = 0.5 }) => {
  const dx = (frame * 0.45) % 80;
  const dy = (frame * 0.25) % 80;
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, opacity }}
    >
      <defs>
        <pattern
          id="roGridPat"
          width={80}
          height={80}
          patternUnits="userSpaceOnUse"
          patternTransform={`translate(${dx}, ${dy})`}
        >
          <path d="M 80 0 L 0 0 0 80" fill="none" stroke={C.grid} strokeWidth={1} />
        </pattern>
      </defs>
      <rect width={1920} height={1080} fill="url(#roGridPat)" />
    </svg>
  );
};

const LineReveal: React.FC<{
  lines: string[];
  frame: number;
  startFrame?: number;
  stepFrames?: number;
  fontSize: number;
  color?: string;
  align?: 'left' | 'center';
  maxWidth?: number;
}> = ({
  lines,
  frame,
  startFrame = 4,
  stepFrames = 6,
  fontSize,
  color = C.ivory,
  align = 'left',
  maxWidth = 1400,
}) => (
  <div style={{ maxWidth, textAlign: align }}>
    {lines.map((line, i) => {
      const p = interpolate(
        frame,
        [startFrame + i * stepFrames, startFrame + i * stepFrames + 14],
        [0, 1],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
      );
      return (
        <div key={i} style={{ overflow: 'hidden', paddingBottom: 4 }}>
          <div
            style={{
              fontFamily: FONT_HEAD,
              fontWeight: 700,
              fontSize,
              lineHeight: 1.12,
              color,
              opacity: p,
              transform: `translateY(${(1 - p) * 28}px)`,
            }}
          >
            {line}
          </div>
        </div>
      );
    })}
  </div>
);

const TransitionWrapper: React.FC<{
  kind: TransitionKind;
  frame: number;
  isFirst: boolean;
  children: React.ReactNode;
}> = ({ kind, frame, isFirst, children }) => {
  if (isFirst || frame >= TRANS_FRAMES) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const p = interpolate(frame, [0, TRANS_FRAMES], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  if (kind === 'push') {
    return (
      <AbsoluteFill style={{ transform: `translateX(${(1 - p) * 1920}px)` }}>
        {children}
      </AbsoluteFill>
    );
  }
  if (kind === 'wipe') {
    const rightPct = (1 - p) * 100;
    return (
      <AbsoluteFill style={{ clipPath: `inset(0 ${rightPct}% 0 0)` }}>
        {children}
      </AbsoluteFill>
    );
  }
  // fade through dark
  const fadeOp = interpolate(p, [0, 0.35, 1], [0, 0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const veilOp = interpolate(p, [0, 0.45, 1], [0, 0.92, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: fadeOp }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: C.bg, opacity: veilOp, pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};

const SceneClip: React.FC<{ scene: SceneItem; durFrames: number }> = ({ scene, durFrames }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, durFrames], [1.0, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(frame, [0, durFrames], [0, -18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const kickerP = interpolate(frame, [2, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const ruleP = interpolate(frame, [8, 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const driftY = Math.sin((frame / RO_FPS) * 0.9) * 3;
  const lines = splitLines(scene.headline, 34);

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      {scene.clip && (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <OffthreadVideo
            muted
            src={staticFile(scene.clip)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${zoom}) translateX(${panX}px)`,
            }}
          />
        </AbsoluteFill>
      )}

      {/* Bottom editorial gradient scrim */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(22,22,20,0.12) 0%, rgba(22,22,20,0.08) 45%, rgba(22,22,20,0.88) 100%)',
        }}
      />

      {/* Lower-third inside 96px safe margin */}
      <div
        style={{
          position: 'absolute',
          left: SAFE,
          right: scene.count ? 560 : SAFE,
          bottom: SAFE,
          transform: `translateY(${driftY}px)`,
        }}
      >
        {scene.kicker && (
          <div
            style={{
              fontFamily: FONT_BODY,
              fontWeight: 700,
              fontSize: 20,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: C.amber,
              marginBottom: 14,
              opacity: kickerP,
              transform: `translateY(${(1 - kickerP) * 12}px)`,
            }}
          >
            {scene.kicker}
          </div>
        )}
        <LineReveal lines={lines} frame={frame} fontSize={64} maxWidth={1240} />
        <div
          style={{
            marginTop: 20,
            height: 3,
            width: 320 * ruleP,
            backgroundColor: C.sage,
          }}
        />
      </div>

      {/* Optional count-up card */}
      {scene.count && (() => {
        const cardS = spring({ frame: Math.max(0, frame - 8), fps: RO_FPS, config: { damping: 18, stiffness: 120 } });
        const countP = interpolate(frame, [10, 52], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        });
        const cur = scene.count.to * countP;
        const breathe = 1 + Math.sin((frame / RO_FPS) * 1.2) * 0.01;
        return (
          <div
            style={{
              position: 'absolute',
              right: SAFE,
              bottom: SAFE,
              width: 420,
              padding: '28px 32px',
              backgroundColor: C.card,
              border: `1px solid ${C.grid}`,
              borderTop: `3px solid ${C.sage}`,
              borderRadius: 12,
              opacity: cardS,
              transform: `translateY(${(1 - cardS) * 24 + driftY}px) scale(${breathe})`,
            }}
          >
            <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 56, color: C.ivory, lineHeight: 1.05 }}>
              {scene.count.prefix}
              {formatNumber(cur, scene.count.to)}
              {scene.count.suffix}
            </div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 500, fontSize: 22, color: C.muted, marginTop: 10 }}>
              {scene.count.label}
            </div>
          </div>
        );
      })()}
    </AbsoluteFill>
  );
};

const SceneGraphic: React.FC<{ scene: SceneItem; durFrames: number }> = ({ scene, durFrames }) => {
  const frame = useCurrentFrame();
  const t = frame / RO_FPS;
  const dur = durFrames / RO_FPS;
  const zoom = interpolate(frame, [0, durFrames], [1.0, 1.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const Comp = scene.graphic ? GRAPHICS[scene.graphic] : undefined;
  const lines = splitLines(scene.headline, 48);

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      {scene.clip && (
        <AbsoluteFill style={{ opacity: 0.15, overflow: 'hidden' }}>
          <OffthreadVideo
            muted
            src={staticFile(scene.clip)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${zoom})`,
            }}
          />
        </AbsoluteFill>
      )}

      <DriftingGrid frame={frame} opacity={0.55} />

      {/* Top-left editorial header inside 96px safe margin */}
      <div style={{ position: 'absolute', left: SAFE, top: SAFE, maxWidth: 1320 }}>
        {scene.kicker && (
          <div
            style={{
              fontFamily: FONT_BODY,
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: 3.5,
              textTransform: 'uppercase',
              color: C.amber,
              marginBottom: 8,
            }}
          >
            {scene.kicker}
          </div>
        )}
        <LineReveal lines={lines} frame={frame} fontSize={40} maxWidth={1320} />
      </div>

      {/* Full-frame custom graphic */}
      {Comp && <Comp t={t} dur={dur} />}
    </AbsoluteFill>
  );
};

const SceneNumber: React.FC<{ scene: SceneItem; durFrames: number }> = ({ scene, durFrames }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, durFrames], [1.0, 1.07], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const countP = interpolate(frame, [6, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const breathe = 1 + Math.sin((frame / RO_FPS) * 1.1) * 0.015;
  const driftY = Math.sin((frame / RO_FPS) * 0.85) * 4;
  const ruleP = interpolate(frame, [14, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const c = scene.count;
  const curVal = c ? c.to * countP : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      {scene.clip && (
        <AbsoluteFill style={{ opacity: 0.22, overflow: 'hidden' }}>
          <OffthreadVideo
            muted
            src={staticFile(scene.clip)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${zoom})`,
            }}
          />
        </AbsoluteFill>
      )}
      <DriftingGrid frame={frame} opacity={0.4} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: SAFE,
          transform: `translateY(${driftY}px)`,
        }}
      >
        {scene.kicker && (
          <div
            style={{
              fontFamily: FONT_BODY,
              fontWeight: 700,
              fontSize: 22,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: C.amber,
              marginBottom: 20,
            }}
          >
            {scene.kicker}
          </div>
        )}

        {c && (
          <div
            style={{
              fontFamily: FONT_HEAD,
              fontWeight: 700,
              fontSize: 164,
              lineHeight: 1,
              color: C.ivory,
              transform: `scale(${breathe})`,
            }}
          >
            {c.prefix}
            {formatNumber(curVal, c.to)}
            <span style={{ color: C.sage }}>{c.suffix}</span>
          </div>
        )}

        <div style={{ width: 220 * ruleP, height: 4, backgroundColor: C.sage, margin: '28px 0' }} />

        <LineReveal
          lines={splitLines(c ? c.label : scene.headline, 44)}
          frame={frame}
          startFrame={10}
          fontSize={40}
          color={C.muted}
          align="center"
          maxWidth={1280}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const SceneTypo: React.FC<{ scene: SceneItem }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const lines = splitLines(scene.headline, 28);
  const driftY = Math.sin((frame / RO_FPS) * 0.9) * 5;
  const lineW = interpolate(frame, [6, 30], [0, 180], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <DriftingGrid frame={frame} opacity={0.5} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          paddingLeft: SAFE + 40,
          paddingRight: SAFE + 40,
          transform: `translateY(${driftY}px)`,
        }}
      >
        {scene.kicker && (
          <div
            style={{
              fontFamily: FONT_BODY,
              fontWeight: 700,
              fontSize: 22,
              letterSpacing: 4.5,
              textTransform: 'uppercase',
              color: C.amber,
              marginBottom: 24,
            }}
          >
            {scene.kicker}
          </div>
        )}
        <LineReveal lines={lines} frame={frame} startFrame={4} stepFrames={7} fontSize={86} maxWidth={1540} />
        <div style={{ width: lineW, height: 4, backgroundColor: C.sage, marginTop: 36 }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const ChapterChip: React.FC<{ chapter: number; totalChapters: number; frame: number }> = ({
  chapter,
  totalChapters,
  frame,
}) => {
  const pulse = 0.7 + 0.3 * Math.sin((frame / RO_FPS) * 2.2);
  const chStr = String(chapter).padStart(2, '0');
  const totStr = String(totalChapters).padStart(2, '0');

  return (
    <div
      style={{
        position: 'absolute',
        top: SAFE,
        right: SAFE,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 18px',
        backgroundColor: C.card,
        border: `1px solid ${C.grid}`,
        borderRadius: 999,
      }}
    >
      <div
        style={{
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: C.sage,
          opacity: pulse,
        }}
      />
      <span
        style={{
          fontFamily: FONT_HEAD,
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: 2.5,
          color: C.ivory,
        }}
      >
        CH {chStr} / {totStr}
      </span>
    </div>
  );
};

const MidCtaPill: React.FC<{
  mode: 'subscribe' | 'share';
  startSec: number;
  durationSec?: number;
}> = ({ mode, startSec, durationSec = 4.2 }) => {
  const frame = useCurrentFrame();
  const startF = Math.round(startSec * RO_FPS);
  const durF = Math.round(durationSec * RO_FPS);
  const local = frame - startF;

  if (local < 0 || local > durF) return null;

  const slideIn = interpolate(local, [0, 14], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const slideOut = interpolate(local, [durF - 14, durF], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });
  const tx = (slideIn + slideOut) * 380;

  const pressed = mode === 'subscribe' && local >= 54;
  const pressDip =
    mode === 'subscribe'
      ? interpolate(local, [48, 53, 60], [1, 0.93, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1 + Math.sin(local * 0.16) * 0.015;
  const bellRot =
    mode === 'subscribe' && local >= 54 && local <= 78
      ? Math.sin((local - 54) * 0.9) * 14
      : 0;

  return (
    <div
      style={{
        position: 'absolute',
        right: SAFE,
        bottom: SAFE,
        transform: `translateX(${tx}px) scale(${pressDip})`,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '16px 26px',
        backgroundColor: C.card,
        border: `1.5px solid ${pressed ? C.sage : C.grid}`,
        borderRadius: 999,
      }}
    >
      {mode === 'subscribe' ? (
        <svg
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="none"
          style={{ transform: `rotate(${bellRot}deg)` }}
        >
          <path
            d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
            stroke={pressed ? C.sage : C.amber}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.73 21a2 2 0 0 1-3.46 0"
            stroke={pressed ? C.sage : C.amber}
            strokeWidth={2}
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg width={24} height={24} viewBox="0 0 24 24" fill="none">
          <circle cx={18} cy={5} r={3} stroke={C.sage} strokeWidth={2} />
          <circle cx={6} cy={12} r={3} stroke={C.sage} strokeWidth={2} />
          <circle cx={18} cy={19} r={3} stroke={C.sage} strokeWidth={2} />
          <line x1={8.6} y1={13.5} x2={15.4} y2={17.5} stroke={C.sage} strokeWidth={2} />
          <line x1={15.4} y1={6.5} x2={8.6} y2={10.5} stroke={C.sage} strokeWidth={2} />
        </svg>
      )}
      <span
        style={{
          fontFamily: FONT_HEAD,
          fontWeight: 700,
          fontSize: 22,
          letterSpacing: 1.5,
          color: pressed ? C.sage : C.ivory,
        }}
      >
        {mode === 'subscribe' ? (pressed ? 'Subscribed' : 'Subscribe') : 'Share'}
      </span>
    </div>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / RO_FPS;
  const logoS = spring({ frame, fps: RO_FPS, config: { damping: 18, stiffness: 100 } });
  const titleP = interpolate(frame, [10, 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const tagP = interpolate(frame, [20, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const pillsP = interpolate(frame, [30, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const rot = t * 6;
  const breathe = 1 + Math.sin(t * 1.1) * 0.015;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <DriftingGrid frame={frame} opacity={0.45} />

      {/* Calm slowly rotating hairline rings */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(960, 540) rotate(${rot})`}>
          <circle r={340} fill="none" stroke={C.grid} strokeWidth={1.5} strokeDasharray="16 14" />
          <circle r={440} fill="none" stroke={C.sage} strokeWidth={1} opacity={0.3} strokeDasharray="6 18" />
        </g>
      </svg>

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: SAFE,
          transform: `scale(${breathe})`,
        }}
      >
        <Img
          src={staticFile('orbis_icon.png')}
          style={{
            width: 112,
            height: 112,
            objectFit: 'contain',
            opacity: logoS,
            transform: `scale(${0.85 + logoS * 0.15})`,
            marginBottom: 28,
          }}
        />

        <div
          style={{
            fontFamily: FONT_HEAD,
            fontWeight: 700,
            fontSize: 78,
            color: C.ivory,
            letterSpacing: -1,
            opacity: titleP,
            transform: `translateY(${(1 - titleP) * 18}px)`,
          }}
        >
          Orbis Report
        </div>

        <div
          style={{
            fontFamily: FONT_BODY,
            fontWeight: 500,
            fontSize: 22,
            letterSpacing: 6,
            color: C.amber,
            marginTop: 14,
            opacity: tagP,
            transform: `translateY(${(1 - tagP) * 14}px)`,
          }}
        >
          THE WORLD, EXPLAINED IN DEPTH
        </div>

        <div
          style={{
            display: 'flex',
            gap: 24,
            marginTop: 52,
            opacity: pillsP,
            transform: `translateY(${(1 - pillsP) * 16}px)`,
          }}
        >
          {['SUBSCRIBE', 'SHARE'].map((label, idx) => (
            <div
              key={label}
              style={{
                padding: '14px 32px',
                backgroundColor: C.card,
                border: `1.5px solid ${idx === 0 ? C.sage : C.grid}`,
                borderRadius: 999,
                fontFamily: FONT_HEAD,
                fontWeight: 700,
                fontSize: 20,
                letterSpacing: 3,
                color: idx === 0 ? C.sage : C.ivory,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const RoVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const currentSec = frame / RO_FPS;
  const totalChapters = Math.max(1, ...DATA.scenes.map((s) => s.chapter));
  const activeScene =
    DATA.scenes.find((s) => currentSec >= s.start && currentSec < s.end) ??
    DATA.scenes[DATA.scenes.length - 1];
  const endCardStartFrame = Math.round(DATA.total * RO_FPS);
  const inEndCard = frame >= endCardStartFrame;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      {DATA.scenes.map((scene, idx) => {
        const from = Math.round(scene.start * RO_FPS);
        const rawDur = Math.max(1, Math.round((scene.end - scene.start) * RO_FPS));
        const hasNext = idx < DATA.scenes.length - 1;
        const durationInFrames = rawDur + (hasNext ? TRANS_FRAMES : 0);
        const transKind = TRANS_CYCLE[idx % TRANS_CYCLE.length];

        return (
          <Sequence key={idx} from={from} durationInFrames={durationInFrames}>
            <SceneRenderer
              scene={scene}
              durFrames={rawDur}
              transKind={transKind}
              isFirst={idx === 0}
            />
          </Sequence>
        );
      })}

      {/* End Card */}
      <Sequence from={endCardStartFrame} durationInFrames={RO_END_CARD_S * RO_FPS}>
        <TransitionWrapper kind="fade" frame={frame - endCardStartFrame} isFirst={false}>
          <EndCard />
        </TransitionWrapper>
      </Sequence>

      {/* Chapter chip */}
      {!inEndCard && activeScene && (
        <ChapterChip chapter={activeScene.chapter} totalChapters={totalChapters} frame={frame} />
      )}

      {/* Mid-video CTA pills */}
      <MidCtaPill mode="subscribe" startSec={210} durationSec={4.2} />
      <MidCtaPill mode="share" startSec={450} durationSec={4.2} />
    </AbsoluteFill>
  );
};

const SceneRenderer: React.FC<{
  scene: SceneItem;
  durFrames: number;
  transKind: TransitionKind;
  isFirst: boolean;
}> = ({ scene, durFrames, transKind, isFirst }) => {
  const frame = useCurrentFrame();
  let body: React.ReactNode = null;
  if (scene.type === 'clip') body = <SceneClip scene={scene} durFrames={durFrames} />;
  else if (scene.type === 'graphic') body = <SceneGraphic scene={scene} durFrames={durFrames} />;
  else if (scene.type === 'number') body = <SceneNumber scene={scene} durFrames={durFrames} />;
  else body = <SceneTypo scene={scene} />;

  return (
    <TransitionWrapper kind={transKind} frame={frame} isFirst={isFirst}>
      {body}
    </TransitionWrapper>
  );
};
