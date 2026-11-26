import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, interpolate, useCurrentFrame, delayRender, continueRender, Easing} from 'remotion';

// ===== Lumina shared kit: gold on charcoal, crimson danger, teal data accent. Same look as Gym/Fruits.
export const FPS = 30;
export const BG = '#0b0c0f', GOLD = '#D4AF37', GOLD2 = '#f3dc92', RED = '#ee3b52', TEAL = '#5ad1c7', INK = '#f6f1e4', DIM = '#a9a08c', GREEN = '#4fd37f', AMBER = '#f5b942';
export const CD = "'CD','Helvetica',sans-serif", SW = "'SW','Helvetica',sans-serif";
const clampO = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = (a: number, b: number, t: number, e: (x: number) => number = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {...clampO, easing: e});
export const useS = () => useCurrentFrame() / FPS;
export const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// Pexels clips (landscape HD), streamed by the renderer straight from the Pexels CDN
const CLIP: Record<string, string> = {
  '8335615': 'hd_1920_1080_30', '6520283': 'hd_1920_1080_24', '6611954': 'hd_1920_1080_25', '853796': 'hd_1920_1080_25',
  '6130551': 'hd_1920_1080_30', '6130550': 'hd_1920_1080_30', '6130125': 'hd_1920_1080_30', '6067664': 'hd_1920_1080_30', '3981738': 'hd_1920_1080_30',
  '5973485': 'hd_1920_1080_25', '5973484': 'hd_1920_1080_25', '6894909': 'hd_1920_1080_30',
  '8381409': 'hd_1920_1080_25', '3735771': 'hd_1920_1080_25', '6248600': 'hd_1920_1080_25', '8381415': 'hd_1920_1080_25',
  '6998077': 'hd_1920_1080_25', '6998170': 'hd_1920_1080_25', '8456207': 'hd_1920_1080_25', '4781572': 'hd_1920_1080_25', '7039146': 'hd_1920_1080_25',
  '6631150': 'hd_2048_1080_25', '6130032': 'hd_1920_1080_30', '6290543': 'hd_1920_1080_30', '3735731': 'hd_1920_1080_25',
  '4310186': 'hd_1920_1080_24', '1721313': 'hd_1920_1080_25', '4061883': 'hd_1920_1080_24', '2836356': 'hd_1920_1080_24',
  '6129930': 'hd_1920_1080_30', '6151283': 'hd_1920_1080_30', '6130110': 'hd_1920_1080_30', '5203510': 'hd_1920_1080_30',
  '7552429': 'hd_1920_1080_25', '6558517': 'hd_1920_1080_25',
  '7658937': 'hd_1920_1080_25', '4352132': 'hd_1920_1080_25', '8096768': 'hd_1920_1080_25', '4742528': 'hd_1920_1080_25', '3192083': 'hd_1920_1080_25',
  '7297851': 'hd_1920_1080_30', '6997936': 'hd_1920_1080_25', '6998094': 'hd_1920_1080_25', '4352136': 'hd_1920_1080_25',
};
export const clipUrl = (id: string) => `https://videos.pexels.com/video-files/${id}/${id}-${CLIP[id]}fps.mp4`;

export const FontLoader: React.FC = () => {
  const [h] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => {
    const f = (n: string) => staticFile('fonts/' + n);
    const faces = ['500', '600', '700'].map((w) => `@font-face{font-family:'CD';font-weight:${w};src:url(${f(`clash-display-${w}.woff2`)}) format('woff2');}`).concat(['400', '500', '600', '700'].map((w) => `@font-face{font-family:'SW';font-weight:${w};src:url(${f(`switzer-${w}.woff2`)}) format('woff2');}`));
    const st = document.createElement('style'); st.innerHTML = faces.join('\n'); document.head.appendChild(st);
    Promise.all([...['500', '600', '700'].map((w) => document.fonts.load(`${w} 40px 'CD'`)), ...['400', '500', '600', '700'].map((w) => document.fonts.load(`${w} 40px 'SW'`))]).then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
  return null;
};

// crossfading real clips with slow push + legibility scrim
export const Clips: React.FC<{list: [string, number][]; dim?: number; side?: 'left' | 'full' | 'dark'}> = ({list, dim = 0.45, side = 'full'}) => {
  const f = useCurrentFrame();
  let at = 0; const xf = 12;
  return (
    <AbsoluteFill style={{background: BG}}>
      {list.map(([id, d], k) => {
        const from = Math.round(at * FPS); const len = Math.round(d * FPS) + xf; at += d;
        if (f < from - 2 || f > from + len + 2) return null;
        const lf = f - from; const z = 1.04 + 0.1 * Math.min(1, lf / len);
        const op = k === 0 ? 1 : Math.min(1, lf / xf);
        return (
          <Sequence key={k} from={from} durationInFrames={len}>
            <AbsoluteFill style={{opacity: op, transform: `scale(${z})`}}>
              <OffthreadVideo src={clipUrl(id)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(.9) contrast(1.07)'}} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
      <AbsoluteFill style={{background: side === 'left' ? `linear-gradient(90deg, rgba(11,12,15,${dim + 0.45}) 0%, rgba(11,12,15,${dim}) 55%, rgba(11,12,15,${dim * 0.5}) 100%)` : side === 'dark' ? `rgba(11,12,15,${dim})` : `linear-gradient(rgba(11,12,15,${dim * 0.9}), rgba(11,12,15,${dim * 0.5}) 40%, rgba(11,12,15,${dim + 0.2}))`}} />
      <Grain />
    </AbsoluteFill>
  );
};

// film grain + vignette (premium grade)
export const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width="100%" height="100%" style={{position: 'absolute', opacity: 0.07, mixBlendMode: 'overlay'}}>
        <filter id={`g${f % 6}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 6} /></filter>
        <rect width="100%" height="100%" filter={`url(#g${f % 6})`} />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.55) 100%)'}} />
    </AbsoluteFill>
  );
};

export const Backdrop: React.FC<{hue?: string}> = ({hue = GOLD}) => {
  const t = useS();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at ${30 + 8 * Math.sin(t * 0.4)}% ${35 + 6 * Math.cos(t * 0.3)}%, #1d1a10 0%, ${BG} 62%)`}}>
      <div style={{position: 'absolute', left: '57%', top: '11%', width: 760, height: 760, borderRadius: 760, transform: `translate(${120 * Math.sin(t * 0.35)}px, ${60 * Math.cos(t * 0.5)}px)`, background: `radial-gradient(circle, ${hue}22, transparent 65%)`}} />
      <svg width="100%" height="100%" style={{position: 'absolute', opacity: 0.07}}>
        {Array.from({length: 24}).map((_, i) => <line key={i} x1={i * 90 - ((t * 20) % 90)} y1={0} x2={i * 90 - ((t * 20) % 90)} y2={2000} stroke={GOLD} strokeWidth={1} />)}
      </svg>
      <Grain />
    </AbsoluteFill>
  );
};

export const Txt: React.FC<{t: string; x: number; y: number; size?: number; c?: string; d?: number; w?: number; font?: string; weight?: number; align?: 'left' | 'center' | 'right'; ls?: number; lh?: number}> = ({t, x, y, size = 64, c = INK, d = 0, w = 1000, font = CD, weight = 700, align = 'left', ls = 0, lh = 1.08}) => {
  const s = useS(); const p = ease(d, d + 0.7, s);
  return <div style={{position: 'absolute', left: align === 'center' ? x - w / 2 : align === 'right' ? x - w : x, top: y, width: w, textAlign: align, fontFamily: font, fontWeight: weight, fontSize: size, color: c, letterSpacing: ls, lineHeight: lh, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, textShadow: '0 4px 24px rgba(0,0,0,.55)'}}>{t}</div>;
};
export const Card: React.FC<{x: number; y: number; w: number; h: number; d?: number; accent?: string; children?: React.ReactNode; pad?: number}> = ({x, y, w, h, d = 0, accent = GOLD, children, pad = 26}) => {
  const s = useS(); const p = ease(d, d + 0.6, s); const bob = Math.sin(s * 1.3 + x) * 3;
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - p) * 40 + bob, width: w, height: h, opacity: p, borderRadius: 20, padding: pad, boxSizing: 'border-box', background: 'linear-gradient(145deg, rgba(26,24,18,.93), rgba(12,12,15,.93))', border: `1.5px solid ${accent}66`, boxShadow: `0 18px 50px rgba(0,0,0,.55), inset 0 0 0 1px rgba(255,255,255,.04), 0 0 34px ${accent}1f`}}>
      <div style={{position: 'absolute', left: 0, top: 22, bottom: 22, width: 4, borderRadius: 4, background: accent}} />
      {children}
    </div>
  );
};
export const Chip: React.FC<{x: number; y: number; w?: number; d: number; text: string; sub?: string; accent?: string; size?: number}> = ({x, y, w = 560, d, text, sub, accent = GOLD, size = 34}) => (
  <Card x={x} y={y} w={w} h={sub ? 118 : 88} d={d} accent={accent} pad={20}>
    <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 600, fontSize: size, color: INK, lineHeight: 1.1}}>{text}</div>
    {sub && <div style={{marginLeft: 14, marginTop: 8, fontFamily: SW, fontWeight: 500, fontSize: 24, color: DIM}}>{sub}</div>}
  </Card>
);
export const Kicker: React.FC<{t: string; x?: number; y?: number}> = ({t, x = 160, y = 58}) => {
  const s = useS();
  return <div style={{position: 'absolute', left: x, top: y, fontFamily: SW, fontWeight: 600, fontSize: 22, letterSpacing: 6, color: GOLD, opacity: ease(0, 0.6, s)}}>{t}</div>;
};
export const Num: React.FC<{to: number; d: number; dur?: number; dec?: number; comma?: boolean}> = ({to, d, dur = 1.6, dec = 0, comma = true}) => {
  const s = useS(); const v = to * ease(d, d + dur, s);
  const str = v.toFixed(dec);
  return <>{comma ? Number(str).toLocaleString('en-IN', {minimumFractionDigits: dec, maximumFractionDigits: dec}) : str}</>;
};
export const Stat: React.FC<{x: number; y: number; w?: number; d: number; to: number; dec?: number; label: string; suffix?: string; accent?: string; size?: number}> = ({x, y, w = 400, d, to, dec = 0, label, suffix = '', accent = GOLD, size = 96}) => (
  <Card x={x} y={y} w={w} h={size + 92} d={d} accent={accent}>
    <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: size, color: accent === GOLD ? GOLD2 : accent, lineHeight: 1}}><Num to={to} d={d + 0.2} dec={dec} />{suffix}</div>
    <div style={{marginLeft: 14, marginTop: 10, fontFamily: SW, fontWeight: 600, fontSize: 24, letterSpacing: 2, color: DIM}}>{label}</div>
  </Card>
);

export const Ecg: React.FC<{x: number; y: number; w: number; h?: number; color?: string; abnormal?: boolean}> = ({x, y, w, h = 120, color = TEAL, abnormal = false}) => {
  const t = useS(); const n = 520;
  const beat = (u: number) => { const m = ((u % 1) + 1) % 1; if (m < 0.1) return 0; if (m < 0.16) return -0.15; if (m < 0.2) return 0.1; if (m < 0.23) return abnormal ? -0.5 : -0.2; if (m < 0.27) return abnormal ? 1.3 : 1; if (m < 0.31) return -0.35; if (m < 0.5) return 0; if (m < 0.62) return abnormal ? -0.2 : 0.22; return 0; };
  const d = Array.from({length: n}).map((_, i) => `${i === 0 ? 'M' : 'L'}${(i / (n - 1)) * w},${h / 2 - beat(i / 80 - t * 1.1) * h * 0.46}`).join(' ');
  return <svg width={w} height={h} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}><path d={d} fill="none" stroke={color} strokeWidth={4} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 10px ${color})`}} /></svg>;
};

// horizontal odds-ratio bars against the "no change" line at 1.0
export const OddsBars: React.FC<{x: number; y: number; w: number; rows: {label: string; v: number; d: number; c?: string; dec?: number}[]; max: number; rowH?: number; size?: number}> = ({x, y, w, rows, max, rowH = 120, size = 34}) => {
  const s = useS(); const labW = Math.round(w * 0.38); const bw = w - labW - 160;
  const one = labW + bw * (1 / max);
  return (
    <svg width={w} height={rows.length * rowH + 70} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      <line x1={one} y1={0} x2={one} y2={rows.length * rowH + 10} stroke={INK} strokeWidth={2} strokeDasharray="8 8" opacity={0.6} />
      <text x={one} y={rows.length * rowH + 48} textAnchor="middle" fontFamily={SW} fontWeight={600} fontSize={22} fill={DIM}>1× = no change in risk</text>
      {rows.map((r, i) => {
        const p = ease(r.d, r.d + 1.4, s, Easing.out(Easing.cubic)); const c = r.c || (r.v >= 1 ? RED : GREEN);
        const len = bw * (r.v / max) * p;
        return (
          <g key={i} transform={`translate(0 ${i * rowH})`} opacity={ease(r.d - 0.2, r.d + 0.3, s)}>
            <text x={0} y={rowH * 0.5 + 10} fontFamily={CD} fontWeight={600} fontSize={size} fill={INK}>{r.label}</text>
            <rect x={labW} y={rowH * 0.2} width={bw} height={rowH * 0.6} rx={12} fill="#1d1a12" />
            <rect x={labW} y={rowH * 0.2} width={Math.max(0, len)} height={rowH * 0.6} rx={12} fill={c} style={{filter: `drop-shadow(0 0 14px ${c}88)`}} />
            <text x={labW + len + 18} y={rowH * 0.5 + 14} fontFamily={CD} fontWeight={700} fontSize={size + 8} fill={c}>{(r.v * p).toFixed(r.dec ?? (r.v < 10 && r.v % 1 ? 1 : 0))}×</text>
          </g>
        );
      })}
    </svg>
  );
};

// dot pictogram: cols x rows people-dots, 'hot' of them highlighted in order
export const DotGrid: React.FC<{x: number; y: number; cols: number; rows: number; hot: number; d: number; c?: string; r?: number; gap?: number; label?: string}> = ({x, y, cols, rows, hot, d, c = RED, r = 16, gap = 46, label}) => {
  const s = useS(); const n = cols * rows;
  return (
    <svg width={cols * gap} height={rows * gap + 60} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      {Array.from({length: n}).map((_, i) => {
        const cx = (i % cols) * gap + gap / 2, cy = Math.floor(i / cols) * gap + gap / 2;
        const on = i < hot && s > d + 0.6 + (i / Math.max(1, hot)) * 1.2;
        const app = ease(d + (i / n) * 0.8, d + (i / n) * 0.8 + 0.3, s);
        return <g key={i} opacity={app}><circle cx={cx} cy={cy - r * 0.55} r={r * 0.42} fill={on ? c : '#5a5446'} /><path d={`M${cx - r * 0.7},${cy + r * 0.95} q0,-${r * 1.1} ${r * 0.7},-${r * 1.1} q${r * 0.7},0 ${r * 0.7},${r * 1.1}z`} fill={on ? c : '#5a5446'} /></g>;
      })}
      {label && <text x={0} y={rows * gap + 44} fontFamily={SW} fontWeight={600} fontSize={26} fill={DIM} opacity={ease(d + 1, d + 2, s)}>{label}</text>}
    </svg>
  );
};

export const Donut: React.FC<{cx: number; cy: number; r: number; pct: number; d: number; c?: string; label: string}> = ({cx, cy, r, pct, d, c = RED, label}) => {
  const s = useS(); const p = ease(d, d + 1.8, s, Easing.inOut(Easing.cubic)); const L = 2 * Math.PI * r;
  return (
    <svg width={r * 2 + 80} height={r * 2 + 80} style={{position: 'absolute', left: cx - r - 40, top: cy - r - 40, overflow: 'visible'}}>
      <circle cx={r + 40} cy={r + 40} r={r} fill="none" stroke="#2a261b" strokeWidth={38} />
      <circle cx={r + 40} cy={r + 40} r={r} fill="none" stroke={c} strokeWidth={38} strokeDasharray={L} strokeDashoffset={L * (1 - (pct / 100) * p)} transform={`rotate(-90 ${r + 40} ${r + 40})`} strokeLinecap="round" />
      <text x={r + 40} y={r + 52} textAnchor="middle" fontFamily={CD} fontWeight={700} fontSize={r * 0.5} fill={INK}>{(pct * p).toFixed(0)}%</text>
      <text x={r + 40} y={r + 40 + r * 0.42} textAnchor="middle" fontFamily={SW} fontWeight={600} fontSize={24} fill={DIM}>{label}</text>
    </svg>
  );
};

export const Mark: React.FC<{ok: boolean; size?: number}> = ({ok, size = 54}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={ok ? GREEN : RED} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{flex: 'none'}}>{ok ? <path d="M4 12l5 5L20 6" /> : <path d="M6 6l12 12M18 6L6 18" />}</svg>
);

// emblem + progress hairline + subscribe pill windows (seconds)
export const Persist: React.FC<{total: number; subs: [number, number][]; vertical?: boolean}> = ({total, subs, vertical}) => {
  const f = useCurrentFrame(); const s = f / FPS;
  const win = subs.find(([a, b]) => s > a && s < b); const ls = win ? s - win[0] : 0;
  const p = win ? ease(0, 0.5, ls, Easing.out(Easing.back(1.6))) : 0;
  const shake = win ? Math.sin(s * 18) * 8 * (1 - ease(0, 2, ls)) : 0;
  return (
    <>
      <Img src={staticFile('emblem.png')} style={{position: 'absolute', left: vertical ? 60 : 70, top: vertical ? 120 : 48, width: 66, height: 93, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.6))'}} />
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 4, width: `${(f / total) * 100}%`, background: `linear-gradient(90deg, ${GOLD}00, ${GOLD})`}} />
      {win && (
        <div style={{position: 'absolute', right: vertical ? 70 : 80, bottom: vertical ? 420 : 70, display: 'flex', gap: 14, alignItems: 'center', opacity: Math.min(1, p), transform: `scale(${0.7 + 0.3 * Math.min(1, p)})`, transformOrigin: 'right bottom'}}>
          <div style={{padding: '16px 30px', borderRadius: 40, background: RED, color: '#fff', fontFamily: CD, fontWeight: 700, fontSize: 30, letterSpacing: 2, boxShadow: '0 10px 34px rgba(238,59,82,.45)'}}>SUBSCRIBE</div>
          <div style={{width: 58, height: 58, borderRadius: 58, background: 'rgba(255,255,255,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${shake}deg)`}}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={GOLD2} strokeWidth="2"><path d="M6 9a6 6 0 1 1 12 0c0 6 2 7 2 7H4s2-1 2-7" /><path d="M10 20a2 2 0 0 0 4 0" /></svg>
          </div>
          {!vertical && <div style={{padding: '16px 26px', borderRadius: 40, background: 'rgba(255,255,255,.14)', color: INK, fontFamily: CD, fontWeight: 600, fontSize: 28, letterSpacing: 2}}>SHARE</div>}
        </div>
      )}
    </>
  );
};

export const Scenes: React.FC<{st: number[]; end: number; scenes: React.FC[]}> = ({st, end, scenes}) => (
  <>
    {scenes.map((Sc, i) => {
      const from = Math.round(st[i] * FPS); const to = Math.round((i + 1 < st.length ? st[i + 1] : end) * FPS);
      return <Sequence key={i} from={from} durationInFrames={to - from + 6}><Sc /></Sequence>;
    })}
  </>
);
