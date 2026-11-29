// Orbis Report kit — all visual values come from src/brand/orbis.ts
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Loop, interpolate, staticFile, useCurrentFrame, delayRender, continueRender} from 'remotion';
import {color as C, font, motion as M, logo, finish, shadow} from '../brand/orbis';

export const W = 1920, H = 1080;
const CL = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
export const ein = (a: number, d: number, f: number) => interpolate(f, [a, a + d], [0, 1], {...CL, easing: M.enter});
export const emove = (a: number, b: number, f: number) => interpolate(f, [a, Math.max(b, a + 1)], [0, 1], {...CL, easing: M.move});
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const HEAD = `'${font.head}', sans-serif`, BODY = `'${font.body}', sans-serif`, MONO = `'${font.mono}', monospace`;
export const TNUM: React.CSSProperties = {fontVariantNumeric: 'tabular-nums'};

export const Fonts: React.FC = () => {
  const [h] = useState(() => delayRender('or-fonts'));
  useEffect(() => {
    const face = (fam: string, w: string, file: string) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(${staticFile('fonts/' + file)}) format('woff2');}`;
    const st = document.createElement('style');
    st.innerHTML = [face(font.head, '700', 'or-head-700.woff2'), ...['400', '500', '600'].map((w) => face(font.body, w, `or-body-${w}.woff2`)), ...['500', '600'].map((w) => face(font.mono, w, `or-mono-${w}.woff2`))].join('');
    document.head.appendChild(st);
    Promise.all([`700 40px '${font.head}'`, `400 40px '${font.body}'`, `500 40px '${font.body}'`, `600 40px '${font.body}'`, `500 40px '${font.mono}'`, `600 40px '${font.mono}'`].map((x) => document.fonts.load(x))).then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
  return null;
};

const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const Room: React.FC<{clip?: string; dur?: number; rings?: boolean}> = ({clip, dur = 300, rings = true}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at ${72 + 8 * Math.sin(f / 140)}% ${30 + 6 * Math.cos(f / 170)}%, #1d2a55 0%, ${C.bg.overlay} 26%, ${C.bg.base} 70%)`}}>
      {clip ? <AbsoluteFill style={{opacity: 0.3, filter: 'blur(6px) saturate(0.8) brightness(0.8)'}}><Footage src={clip} dur={dur} scrim={false} /></AbsoluteFill> : null}
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 88% 92%, rgba(255,122,69,0.22), transparent 46%), radial-gradient(ellipse at 6% 4%, rgba(79,216,255,0.2), transparent 40%)`, mixBlendMode: 'screen'}} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {Array.from({length: 220}).map((_, i) => <circle key={i} cx={(rnd(i) * W + f * (0.08 + rnd(i + 9) * 0.5)) % W} cy={rnd(i + 3) * H} r={0.6 + Math.pow(rnd(i + 5), 4) * 2.8} fill={C.ink.primary} opacity={(0.15 + rnd(i + 7) * 0.55) * (0.8 + 0.2 * Math.sin(f / 11 + i))} />)}
        {/* perspective grid floor */}
        <g stroke={C.accent} strokeWidth={1.2} opacity={0.16}>
          {Array.from({length: 25}).map((_, i) => <line key={i} x1={960 + (i - 12) * 46} y1={760} x2={960 + (i - 12) * 330} y2={1080} />)}
          {Array.from({length: 9}).map((_, i) => { const t = ((i + (f / 40) % 1) / 9); return <line key={'h' + i} x1={0} x2={W} y1={760 + 320 * t * t} y2={760 + 320 * t * t} opacity={t} />; })}
        </g>
        {/* orbit rings and radar sweep */}
        <g transform={`rotate(${-14 + f * 0.01} 1380 520)`} fill="none" display={rings ? undefined : 'none'}>
          <ellipse cx={1380} cy={520} rx={900} ry={330} stroke={C.accent} strokeOpacity={0.2} strokeWidth={1.5} />
          <ellipse cx={1380} cy={520} rx={620} ry={228} stroke={C.accent} strokeOpacity={0.26} strokeDasharray="3 11" />
          <ellipse cx={1380} cy={520} rx={760} ry={280} stroke={C.ink.primary} strokeOpacity={0.1} strokeDasharray="1 22" strokeWidth={10} />
          <ellipse cx={1380} cy={520} rx={900} ry={330} stroke={C.accent} strokeOpacity={0.8} strokeWidth={3} pathLength={1} strokeDasharray="0.06 0.94" strokeDashoffset={-f / 420} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
// broadcast frame: corner brackets, edge ruler, programme label, progress, drifting flare
export const Hud: React.FC<{chapter: string; progress: number}> = ({chapter, progress}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 620px 260px at 100% 0%, rgba(6,10,18,0.9), rgba(6,10,18,0.5) 55%, transparent 100%)'}} />
      <svg width={W} height={H}>
        <g stroke={C.accent} strokeWidth={3} fill="none" opacity={0.75}>
          <path d="M44,100 V44 H100" /><path d="M1820,44 H1876 V100" /><path d="M44,980 V1036 H100" /><path d="M1820,1036 H1876 V980" />
        </g>
        <g stroke={C.ink.primary} opacity={0.28}>{Array.from({length: 49}).map((_, i) => <line key={i} x1={1876} x2={1876 - (i % 6 === 0 ? 20 : 10)} y1={180 + i * 15} y2={180 + i * 15} />)}</g>
        <path d={`M1850,${180 + ((f * 0.7) % 720)} l14,-7 v14 z`} fill={C.accent} opacity={0.8} />
        <rect x={140} y={1040} width={1640} height={2} fill={C.ink.primary} opacity={0.12} />
        <rect x={140} y={1040} width={1640 * progress} height={2} fill={C.accent} />
        <circle cx={140 + 1640 * progress} cy={1041} r={5} fill={C.accent} />
      </svg>
      <div style={{position: 'absolute', right: 150, top: 58, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: '0.18em', color: C.ink.secondary, textTransform: 'uppercase'}}>{chapter}</div>
      <div style={{position: 'absolute', left: ((f * 3) % 3200) - 800, top: -200, width: 520, height: 1500, background: 'linear-gradient(90deg, transparent, rgba(160,220,255,0.055), transparent)', transform: 'rotate(18deg)', mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};
export const GLOW = '0 0 38px rgba(79,216,255,0.55), 0 8px 30px rgba(0,0,0,0.55)';
export const Camera: React.FC<{len: number; children: React.ReactNode; from?: number; to?: number}> = ({len, children, from = 1, to = 1.05}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{transform: `translate(${4 * Math.sin(f / 47)}px, ${3 * Math.cos(f / 61)}px) scale(${lerp(from, to, Math.min(1, f / Math.max(1, len)))})`}}>{children}</AbsoluteFill>;
};
export const Finish: React.FC = () => {
  const f = useCurrentFrame(); const s = f % 6;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width="100%" height="100%" style={{position: 'absolute', opacity: finish.grain * 2, mixBlendMode: 'overlay'}}>
        <filter id={`g${s}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={s} /></filter>
        <rect width="100%" height="100%" filter={`url(#g${s})`} />
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at center, transparent 56%, rgba(0,0,0,${finish.vignette * 1.8}) 100%)`}} />
    </AbsoluteFill>
  );
};
export const LogoBug: React.FC = () => <Img src={staticFile(logo.src)} style={{position: 'absolute', right: logo.bug.right, top: logo.bug.top, width: logo.bug.size, height: logo.bug.size, borderRadius: '50%', opacity: 0.95, boxShadow: `0 0 0 2px ${C.accent}, 0 0 18px ${C.accentDim}`}} />;

export const Kicker: React.FC<{t: string; x?: number; y?: number; d?: number; c?: string}> = ({t, x = 120, y = 110, d = 0, c = C.accent}) => {
  const f = useCurrentFrame(); const p = ein(d, M.s, f);
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 16, alignItems: 'center', opacity: p, transform: `translateY(${(1 - p) * 14}px)`}}>
      <div style={{width: 14 + 26 * p, height: 3, background: c}} />
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, letterSpacing: '0.14em', textTransform: 'uppercase', color: c, whiteSpace: 'nowrap'}}>{t}</div>
    </div>
  );
};
// words rise through a mask; words wrapped in *stars* take the accent
export const Headline: React.FC<{t: string; x?: number; y?: number; w?: number; size?: number; d?: number; align?: 'left' | 'center'; c?: string; accent?: string}> = ({t, x = 120, y = 180, w = 1200, size = 104, d = 0, align = 'left', c = C.ink.primary, accent = C.accent}) => {
  const f = useCurrentFrame(); let on = false;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: HEAD, fontWeight: 700, fontSize: size, lineHeight: 1.04, letterSpacing: '-0.025em', color: c, textWrap: 'balance' as any}}>
      {t.split(' ').map((raw, i) => {
        const open = raw.startsWith('*'), close = /\*[.,?!:]?$/.test(raw); const hi = on || open; if (open) on = true; if (close) on = false;
        const p = ein(d + i * M.stagger, M.m, f);
        return (
          <React.Fragment key={i}><span style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.12em', marginBottom: '-0.04em'}}>
            <span style={{display: 'inline-block', transform: `translateY(${(1 - p) * 105}%)`, filter: `blur(${(1 - p) * 6}px)`, color: hi ? accent : undefined, textShadow: hi ? `0 0 34px ${accent}99` : '0 6px 28px rgba(0,0,0,0.6)'}}>{raw.replace(/\*/g, '')}</span>
          </span>{' '}</React.Fragment>
        );
      })}
    </div>
  );
};
export const Text: React.FC<{t: React.ReactNode; x: number; y: number; w?: number; d?: number; size?: number; c?: string; fam?: string; weight?: number; align?: 'left' | 'center' | 'right'}> = ({t, x, y, w = 900, d = 0, size = 44, c = C.ink.secondary, fam = BODY, weight = 500, align = 'left'}) => {
  const f = useCurrentFrame(); const p = ein(d, M.m, f);
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: fam, fontWeight: weight, fontSize: size, lineHeight: 1.35, color: c, opacity: p, transform: `translateY(${(1 - p) * 18}px)`, textWrap: 'balance' as any, ...TNUM}}>{t}</div>;
};
export const Source: React.FC<{t?: string; d?: number}> = ({t, d = 8}) => {
  const f = useCurrentFrame(); if (!t) return null;
  return <div style={{position: 'absolute', left: 120, top: H - 78, fontFamily: MONO, fontWeight: 500, fontSize: 24, color: C.ink.secondary, opacity: ein(d, M.s, f), textShadow: '0 2px 10px rgba(0,0,0,0.8)'}}>SOURCE: {t}</div>;
};
export const Panel: React.FC<{x: number; y: number; w: number; h: number; d?: number; hot?: boolean; children?: React.ReactNode; c?: string}> = ({x, y, w, h, d = 0, hot, children, c = C.accent}) => {
  const f = useCurrentFrame(); const p = ein(d, M.m, f);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', background: hot ? 'linear-gradient(160deg, rgba(48,66,120,0.92), rgba(20,22,48,0.92))' : 'linear-gradient(160deg, rgba(30,36,70,0.82), rgba(12,13,28,0.85))', border: `1.5px solid ${hot ? c : 'rgba(255,255,255,0.16)'}`, borderRadius: 12, boxShadow: hot ? `0 0 44px ${c}66, ${shadow}` : shadow, opacity: p, transform: `translateY(${(1 - p) * 34}px) scale(${0.96 + 0.04 * p})`}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 4, width: `${ein(d + 4, M.l, f) * 100}%`, background: c, opacity: hot ? 1 : 0.4, borderRadius: 2}} />
      {children}
    </div>
  );
};
export const Count: React.FC<{v: number; d?: number; dec?: number; size?: number; c?: string; comma?: boolean}> = ({v, d = 0, dec = 0, size = 270, c = C.ink.primary, comma = true}) => {
  const f = useCurrentFrame(); const p = ein(d, M.l, f);
  const s = (v * p).toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: comma});
  return <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, letterSpacing: '-0.04em', color: c, lineHeight: 1, textShadow: GLOW, ...TNUM, display: 'inline-block', transform: `scale(${1 + 0.02 * Math.max(0, 1 - Math.abs(f - d - M.l) / 3)})`, transformOrigin: 'left bottom'}}>{s}</span>;
};
// footage layer: Pexels clip ("dust"), NASA still ("n:ppe1") or NASA video ("v:sr1_anim")
export const creditFor = (src: string) => src.startsWith('v:') ? (src.includes('skyfall') ? 'ANIMATION: NASA/JPL-CALTECH' : 'ANIMATION: NASA') : src.startsWith('n:') ? (/sr1_|fsp|moonbase|europa/.test(src) ? "ARTIST'S CONCEPT: NASA" : /info_|flight/.test(src) ? 'GRAPHIC: NASA' : 'PHOTO: NASA') : 'STOCK FOOTAGE · ILLUSTRATIVE';
export const Footage: React.FC<{src: string; dur: number; start?: number; scrim?: boolean; zoom?: number; origin?: string; credit?: boolean; end?: number}> = ({src, dur, start = 0, scrim = true, zoom = 1, origin = '50% 50%', credit = false, end}) => {
  const f = useCurrentFrame(); const t = f / Math.max(1, dur);
  const isImg = src.startsWith('n:'), isNv = src.startsWith('v:'), name = src.replace(/^[nv]:/, '');
  const fill: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: C.bg.base}}>
      <AbsoluteFill style={{transform: `scale(${zoom * lerp(1.02, isImg ? 1.13 : 1.08, t)})`, transformOrigin: origin}}>
        {isImg ? <Img src={staticFile(`nasa/${name}.jpg`)} style={{...fill, objectPosition: origin}} />
          : isNv ? <OffthreadVideo muted src={staticFile(`nasa/${name}.mp4`)} startFrom={start} playbackRate={Math.min(1, ((end || (name === 'skyfall' ? 228 : 565)) - start) / Math.max(1, dur))} style={fill} />
          : <Loop durationInFrames={src === 'sun' ? 290 - start : 260 - start}><OffthreadVideo muted src={staticFile(`clips/orbis04/${src}.mp4`)} startFrom={start} style={fill} /></Loop>}
      </AbsoluteFill>
      {!isImg && !isNv ? <AbsoluteFill style={{background: C.accent, mixBlendMode: 'soft-light', opacity: 0.18}} /> : null}
      {scrim ? <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(7,7,15,0.92) 0%, rgba(7,7,15,0.55) 38%, rgba(7,7,15,0.0) 62%, transparent), linear-gradient(0deg, rgba(7,7,15,0.7), transparent 34%)'}} /> : null}
      {credit ? <div style={{position: 'absolute', right: 150, bottom: 58, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: '0.08em', color: C.ink.primary, textShadow: '0 2px 10px #000'}}>{creditFor(src)}</div> : null}
    </AbsoluteFill>
  );
};
export const Wipe: React.FC = () => {
  const f = useCurrentFrame(); if (f >= 14) return null; const p = emove(0, 14, f);
  return <AbsoluteFill style={{pointerEvents: 'none'}}><div style={{position: 'absolute', top: 0, bottom: 0, width: 340, left: lerp(-420, W + 80, p), background: `linear-gradient(90deg, transparent, ${C.accent}, transparent)`, opacity: 0.75, filter: 'blur(18px)'}} /></AbsoluteFill>;
};
export const Settle: React.FC<{tr?: string; children: React.ReactNode}> = ({tr, children}) => {
  const f = useCurrentFrame(); if (tr !== 'zoom') return <AbsoluteFill>{children}</AbsoluteFill>; const p = ein(0, 12, f);
  return <AbsoluteFill style={{transform: `scale(${1.08 - 0.08 * p})`, filter: p < 1 ? `blur(${(1 - p) * 7}px)` : undefined}}>{children}</AbsoluteFill>;
};
