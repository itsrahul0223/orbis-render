import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, interpolate, useCurrentFrame, delayRender, continueRender, Easing} from 'remotion';

// ===== Lumina Medical & Aesthetics: "gym regular, heart attack" long video. 1920x1080 @30. Gold on charcoal, crimson danger accent.
const FPS = 30;
const BG = '#0b0c0f', GOLD = '#D4AF37', GOLD2 = '#f3dc92', RED = '#ee3b52', TEAL = '#5ad1c7', INK = '#f6f1e4', DIM = '#a9a08c';
const CD = "'CD','Helvetica',sans-serif", SW = "'SW','Helvetica',sans-serif";
const clampO = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = (a: number, b: number, t: number, e: (x: number) => number = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {...clampO, easing: e});
const useS = () => useCurrentFrame() / FPS;
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// scene starts (seconds) from forced alignment of the voiceover
const ST = [0, 10.48, 24.32, 36.46, 52.04, 66.26, 77.08, 89.34, 102.76, 114.8, 127.0, 143.24, 156.36, 169.78, 184.1, 194.52, 204.76, 214.22];
const END = 227.0;
export const TOTAL = Math.round(END * FPS);

const FontLoader: React.FC = () => {
  const [h] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => {
    const f = (n: string) => staticFile('fonts/' + n);
    const faces = ['500', '600', '700'].map((w) => `@font-face{font-family:'CD';font-weight:${w};src:url(${f(`clash-display-${w}.woff2`)}) format('woff2');}`).concat(['400', '500', '600', '700'].map((w) => `@font-face{font-family:'SW';font-weight:${w};src:url(${f(`switzer-${w}.woff2`)}) format('woff2');}`));
    const st = document.createElement('style'); st.innerHTML = faces.join('\n'); document.head.appendChild(st);
    Promise.all([...['500', '600', '700'].map((w) => document.fonts.load(`${w} 40px 'CD'`)), ...['400', '500', '600', '700'].map((w) => document.fonts.load(`${w} 40px 'SW'`))]).then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
  return null;
};

// ---------- footage: crossfading segments of real clips, slow push, legibility scrim
const Clips: React.FC<{list: [string, number][]; dim?: number; side?: 'left' | 'full' | 'dark'}> = ({list, dim = 0.45, side = 'full'}) => {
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
              <OffthreadVideo src={staticFile(`clips/c${id}.mp4`)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(.92) contrast(1.06)'}} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
      <AbsoluteFill style={{background: side === 'left' ? `linear-gradient(90deg, rgba(11,12,15,${dim + 0.45}) 0%, rgba(11,12,15,${dim}) 55%, rgba(11,12,15,${dim * 0.5}) 100%)` : side === 'dark' ? `rgba(11,12,15,${dim})` : `linear-gradient(rgba(11,12,15,${dim * 0.9}), rgba(11,12,15,${dim * 0.5}) 40%, rgba(11,12,15,${dim + 0.2}))`}} />
    </AbsoluteFill>
  );
};

// ---------- dark animated backdrop for graphic scenes (slow drifting gold glows, never still)
const Backdrop: React.FC<{hue?: string}> = ({hue = GOLD}) => {
  const t = useS();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at ${30 + 8 * Math.sin(t * 0.4)}% ${35 + 6 * Math.cos(t * 0.3)}%, #1d1a10 0%, ${BG} 62%)`}}>
      <div style={{position: 'absolute', left: 1100 + 120 * Math.sin(t * 0.35), top: 120 + 60 * Math.cos(t * 0.5), width: 760, height: 760, borderRadius: 760, background: `radial-gradient(circle, ${hue}22, transparent 65%)`}} />
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: 0.07}}>
        {Array.from({length: 24}).map((_, i) => <line key={i} x1={i * 90 - ((t * 20) % 90)} y1={0} x2={i * 90 - ((t * 20) % 90)} y2={1080} stroke={GOLD} strokeWidth={1} />)}
      </svg>
    </AbsoluteFill>
  );
};

// ---------- type + cards
const Txt: React.FC<{t: string; x: number; y: number; size?: number; c?: string; d?: number; w?: number; font?: string; weight?: number; align?: 'left' | 'center' | 'right'; ls?: number; lh?: number}> = ({t, x, y, size = 64, c = INK, d = 0, w = 1000, font = CD, weight = 700, align = 'left', ls = 0, lh = 1.08}) => {
  const s = useS(); const p = ease(d, d + 0.7, s);
  return <div style={{position: 'absolute', left: align === 'center' ? x - w / 2 : align === 'right' ? x - w : x, top: y, width: w, textAlign: align, fontFamily: font, fontWeight: weight, fontSize: size, color: c, letterSpacing: ls, lineHeight: lh, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, textShadow: '0 4px 24px rgba(0,0,0,.55)'}}>{t}</div>;
};
const Card: React.FC<{x: number; y: number; w: number; h: number; d?: number; accent?: string; children?: React.ReactNode; pad?: number}> = ({x, y, w, h, d = 0, accent = GOLD, children, pad = 26}) => {
  const s = useS(); const p = ease(d, d + 0.6, s); const bob = Math.sin(s * 1.3 + x) * 3;
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - p) * 40 + bob, width: w, height: h, opacity: p, borderRadius: 20, padding: pad, boxSizing: 'border-box', background: 'linear-gradient(145deg, rgba(26,24,18,.93), rgba(12,12,15,.93))', border: `1.5px solid ${accent}66`, boxShadow: `0 18px 50px rgba(0,0,0,.55), inset 0 0 0 1px rgba(255,255,255,.04), 0 0 34px ${accent}1f`}}>
      <div style={{position: 'absolute', left: 0, top: 22, bottom: 22, width: 4, borderRadius: 4, background: accent}} />
      {children}
    </div>
  );
};
const Chip: React.FC<{x: number; y: number; w?: number; d: number; text: string; sub?: string; accent?: string; size?: number}> = ({x, y, w = 560, d, text, sub, accent = GOLD, size = 34}) => (
  <Card x={x} y={y} w={w} h={sub ? 118 : 88} d={d} accent={accent} pad={20}>
    <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 600, fontSize: size, color: INK, lineHeight: 1.1}}>{text}</div>
    {sub && <div style={{marginLeft: 14, marginTop: 8, fontFamily: SW, fontWeight: 500, fontSize: 24, color: DIM}}>{sub}</div>}
  </Card>
);
const Kicker: React.FC<{t: string}> = ({t}) => {
  const s = useS();
  return <div style={{position: 'absolute', left: 160, top: 58, fontFamily: SW, fontWeight: 600, fontSize: 22, letterSpacing: 6, color: GOLD, opacity: ease(0, 0.6, s)}}>{t}</div>;
};

// ---------- persistent overlay: real emblem all video, subscribe/share pill, progress hairline
const Persist: React.FC = () => {
  const f = useCurrentFrame(); const s = f / FPS;
  const showSub = (s > 14 && s < 20) || (s > 196 && s < 203);
  const p = showSub ? ease(0, 0.5, s > 100 ? s - 196 : s - 14, Easing.out(Easing.back(1.6))) : 0;
  const shake = showSub ? Math.sin(s * 18) * 8 * (1 - ease(0, 2, s > 100 ? s - 196 : s - 14)) : 0;
  return (
    <>
      <Img src={staticFile('emblem.png')} style={{position: 'absolute', left: 70, top: 48, width: 66, height: 93, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.6))'}} />
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 4, width: `${(f / TOTAL) * 100}%`, background: `linear-gradient(90deg, ${GOLD}00, ${GOLD})`}} />
      {showSub && (
        <div style={{position: 'absolute', right: 80, bottom: 70, display: 'flex', gap: 14, alignItems: 'center', opacity: Math.min(1, p), transform: `scale(${0.7 + 0.3 * Math.min(1, p)})`, transformOrigin: 'right bottom'}}>
          <div style={{padding: '16px 30px', borderRadius: 40, background: RED, color: '#fff', fontFamily: CD, fontWeight: 700, fontSize: 30, letterSpacing: 2, boxShadow: '0 10px 34px rgba(238,59,82,.45)'}}>SUBSCRIBE</div>
          <div style={{width: 58, height: 58, borderRadius: 58, background: 'rgba(255,255,255,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${shake}deg)`}}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={GOLD2} strokeWidth="2"><path d="M6 9a6 6 0 1 1 12 0c0 6 2 7 2 7H4s2-1 2-7" /><path d="M10 20a2 2 0 0 0 4 0" /></svg>
          </div>
          <div style={{padding: '16px 26px', borderRadius: 40, background: 'rgba(255,255,255,.14)', color: INK, fontFamily: CD, fontWeight: 600, fontSize: 28, letterSpacing: 2}}>SHARE</div>
        </div>
      )}
    </>
  );
};

// ---------- own animated medical graphics (SVG)
// longitudinal artery with blood cells; narrow=0 straight, otherwise a plaque bump narrows the lumen by that fraction
const Artery: React.FC<{x: number; y: number; w: number; h: number; bump?: number; bumpX?: number; grow?: number; speed?: number}> = ({x, y, w, h, bump = 0, bumpX = 0.55, grow = 1, speed = 160}) => {
  const t = useS();
  const prof = (u: number) => 1 - bump * grow * Math.exp(-Math.pow((u - bumpX) / 0.09, 2));
  const pts = Array.from({length: 61}).map((_, i) => i / 60);
  const top = pts.map((u) => `${u * w},${h / 2 - (h / 2) * prof(u)}`).join(' L');
  const bot = pts.map((u) => `${u * w},${h / 2 + (h / 2) * prof(u)}`).join(' L');
  const wall = 34;
  const cells = Array.from({length: 22}).map((_, i) => { const u = ((i / 22 + (t * speed) / w) % 1); const yy = h / 2 + (rnd(i + 3) - 0.5) * h * prof(u) * 0.7; return {u, yy, r: 9 + rnd(i) * 6}; });
  return (
    <svg width={w} height={h + wall * 2 + 20} style={{position: 'absolute', left: x, top: y - wall - 10, overflow: 'visible'}}>
      <g transform={`translate(0 ${wall + 10})`}>
        <path d={`M${top} L${w},${-wall} L0,${-wall} Z`} fill="#6b2a2f" />
        <path d={`M${bot} L${w},${h + wall} L0,${h + wall} Z`} fill="#6b2a2f" />
        <path d={`M${top}`} fill="none" stroke="#c9515a" strokeWidth={4} />
        <path d={`M${bot}`} fill="none" stroke="#c9515a" strokeWidth={4} />
        {bump > 0 && <path d={`M${bot} L${w},${h} L0,${h} Z`} fill="none" />}
        <path d={`M${pts.map((u) => `${u * w},${h / 2 + (h / 2) * prof(u) - 2}`).join(' L')} L${w},${h / 2 + h / 2 + 2} L0,${h / 2 + h / 2 + 2} Z`} fill="none" />
        {bump > 0 && <ellipse cx={bumpX * w} cy={h / 2 + (h / 2) * prof(bumpX)} rx={0.12 * w * grow} ry={Math.max(1, 26 * grow)} fill="#e8c25a" opacity={0.9} />}
        {cells.map((c, i) => <circle key={i} cx={c.u * w} cy={c.yy} r={c.r} fill={i % 5 === 0 ? '#ff6b7a' : '#d6273d'} opacity={0.92} />)}
      </g>
    </svg>
  );
};

// cross-section: lumen + wall + plaque (type: 'stable' | 'vuln' | 'none'); progress props let callers animate
const Cross: React.FC<{cx: number; cy: number; r?: number; kind: 'stable' | 'vuln' | 'none'; pulse?: boolean; crack?: number; clot?: number; spill?: number; platelets?: number}> = ({cx, cy, r = 170, kind, pulse = true, crack = 0, clot = 0, spill = 0, platelets = 0}) => {
  const t = useS(); const pl = pulse ? 1 + 0.012 * Math.sin(t * 5) : 1;
  const wallR = r + 62;
  const px = cx, py = cy + r + 6; // plaque sits on the lower wall
  const plR = kind === 'vuln' ? 120 : kind === 'stable' ? 88 : 0;
  return (
    <g>
      <circle cx={cx} cy={cy} r={wallR * pl} fill="#7a2f36" stroke="#c9515a" strokeWidth={5} />
      <circle cx={cx} cy={cy} r={(wallR - 24) * pl} fill="#6b2a2f" opacity={0.9} />
      <circle cx={cx} cy={cy} r={r * pl} fill={clot > 0 ? '#2a0a10' : '#2b070d'} stroke="#e0646f" strokeWidth={3} />
      {kind === 'stable' && (
        <g>
          <ellipse cx={px} cy={py - 8} rx={plR + 36} ry={plR * 0.62} fill="#cfc29a" opacity={0.95} />
          <ellipse cx={px} cy={py + 6} rx={plR - 6} ry={plR * 0.34} fill="#9a8a5e" />
          {Array.from({length: 9}).map((_, i) => <circle key={i} cx={px - 80 + i * 20} cy={py - 34 + (i % 3) * 14} r={5} fill="#fff" opacity={0.9} />)}
          <path d={`M${px - plR - 30},${py - 34} Q${px},${py - 78} ${px + plR + 30},${py - 34}`} fill="none" stroke="#e9dcb0" strokeWidth={16} strokeLinecap="round" />
        </g>
      )}
      {kind === 'vuln' && (
        <g>
          <ellipse cx={px} cy={py - 10} rx={plR + 24} ry={plR * 0.75} fill="#e8c25a" opacity={0.96} />
          <ellipse cx={px} cy={py - 14} rx={plR - 20} ry={plR * 0.5} fill="#f6d97c" />
          <path d={`M${px - plR - 22},${py - 52} Q${px},${py - 108 - (spill > 0 ? 0 : 0)} ${px + plR + 22},${py - 52}`} fill="none" stroke={RED} strokeWidth={Math.max(3, 8 - crack * 5)} strokeLinecap="round" opacity={0.9 + 0.1 * Math.sin(t * 7)} />
          {crack > 0 && <path d={`M${px - 20},${py - 96} l12,18 l-16,12 l18,16 l-10,14`} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray={140} strokeDashoffset={140 * (1 - crack)} />}
        </g>
      )}
      {spill > 0 && Array.from({length: 14}).map((_, i) => { const a = -Math.PI / 2 + (rnd(i) - 0.5) * 1.4; const d = spill * (40 + rnd(i + 9) * 130); return <circle key={i} cx={px - 20 + Math.cos(a) * d * 0.6} cy={py - 100 + Math.sin(a) * d} r={7 + rnd(i + 4) * 8} fill="#f1cf6a" opacity={0.85 * (1 - spill * 0.35)} />; })}
      {platelets > 0 && Array.from({length: 26}).map((_, i) => { const a = rnd(i) * Math.PI * 2; const rr0 = r * (0.3 + rnd(i + 5) * 0.65); const sx = cx + Math.cos(a) * rr0, sy = cy + Math.sin(a) * rr0; const tx = px + (rnd(i + 2) - 0.5) * 120, ty = py - 120 + (rnd(i + 8) - 0.5) * 50; const q = Math.min(1, platelets * 1.2); return <ellipse key={i} cx={sx + (tx - sx) * q} cy={sy + (ty - sy) * q} rx={11} ry={5} fill={TEAL} transform={`rotate(${i * 30} ${sx + (tx - sx) * q} ${sy + (ty - sy) * q})`} />; })}
      {clot > 0 && <g><circle cx={px} cy={py - 120} r={Math.min(r * 0.98, 30 + clot * (r - 30))} fill="#4a0a14" stroke="#8c1426" strokeWidth={6} opacity={0.97} />{Array.from({length: 16}).map((_, i) => <circle key={i} cx={px + (rnd(i) - 0.5) * clot * r * 1.3} cy={py - 120 + (rnd(i + 3) - 0.5) * clot * r * 1.3} r={6} fill="#b21c33" opacity={0.7} />)}</g>}
    </g>
  );
};

// ECG trace that keeps drawing
const Ecg: React.FC<{x: number; y: number; w: number; h?: number; color?: string; abnormal?: boolean}> = ({x, y, w, h = 120, color = TEAL, abnormal = false}) => {
  const t = useS(); const n = 520;
  const beat = (u: number) => { const m = u % 1; if (m < 0.1) return 0; if (m < 0.16) return -0.15; if (m < 0.2) return 0.1; if (m < 0.23) return abnormal ? -0.5 : -0.2; if (m < 0.27) return abnormal ? 1.3 : 1; if (m < 0.31) return -0.35; if (m < 0.5) return 0; if (m < 0.62) return abnormal ? -0.2 : 0.22; return 0; };
  const d = Array.from({length: n}).map((_, i) => `${i === 0 ? 'M' : 'L'}${(i / (n - 1)) * w},${h / 2 - beat(i / 80 - t * 1.1) * h * 0.46}`).join(' ');
  return <svg width={w} height={h} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}><path d={d} fill="none" stroke={color} strokeWidth={4} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 10px ${color})`}} /></svg>;
};

const Counter: React.FC<{x: number; y: number; label: string; value: number; d: number; color?: string; size?: number; w?: number}> = ({x, y, label, value, d, color = GOLD2, size = 120, w = 420}) => {
  const s = useS(); const p = ease(d, d + 1.2, s);
  return (
    <Card x={x} y={y} w={w} h={size + 90} d={d} accent={color}>
      <div style={{marginLeft: 14, fontFamily: SW, fontWeight: 600, fontSize: 24, letterSpacing: 4, color: DIM}}>{label}</div>
      <div style={{marginLeft: 14, marginTop: 4, fontFamily: CD, fontWeight: 700, fontSize: size, color, lineHeight: 1}}>{Math.round(value * p)}</div>
    </Card>
  );
};

const Check: React.FC<{c?: string}> = ({c = GOLD}) => <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: 12, flex: 'none'}}><path d="M4 12l5 5L20 6" /></svg>;
const Li: React.FC<{x: number; y: number; w?: number; d: number; text: string; c?: string; size?: number}> = ({x, y, w = 760, d, text, c = GOLD, size = 36}) => {
  const s = useS(); const p = ease(d, d + 0.6, s);
  return <div style={{position: 'absolute', left: x + (1 - p) * -40, top: y, width: w, opacity: p, display: 'flex', alignItems: 'center', fontFamily: SW, fontWeight: 600, fontSize: size, color: INK, textShadow: '0 3px 16px rgba(0,0,0,.6)'}}><Check c={c} />{text}</div>;
};

// ---------- scenes
const S1: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['3196220', 5.4], ['14388669', 5.2]]} dim={0.18} side="left" />
    <Kicker t="BENGALURU · START-UP FOUNDER" />
    <Txt t="30 YEARS OLD." x={110} y={330} size={104} d={0.3} w={1700} />
    <Txt t="GYM EVERY WEEK." x={110} y={450} size={104} d={1.8} c={GOLD2} w={1700} />
    <Txt t="HEART ATTACK." x={110} y={570} size={128} d={3.9} c={RED} w={1700} />
    <Txt t="How did a healthy life hide the risk?" x={112} y={745} size={40} font={SW} weight={500} d={6.4} c={INK} />
  </AbsoluteFill>
);
const S2: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['8533122', 4.8], ['7963171', 4.6], ['6130125', 4.8]]} dim={0.35} side="left" />
    <Kicker t="THE CASE" />
    <Li x={110} y={330} d={0.5} text="Won races at school and college" />
    <Li x={110} y={420} d={2.6} text="Heavy weights, disciplined diet" />
    <Li x={110} y={510} d={4.6} text="No sugar. No junk food." />
    <Card x={110} y={720} w={900} h={104} d={8.4}>
      <div style={{marginLeft: 14, fontFamily: SW, fontWeight: 500, fontSize: 24, color: DIM, letterSpacing: 2}}>REPORTED BY</div>
      <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 600, fontSize: 34, color: INK}}>Dr Ranjan Shetty · The Indian Express</div>
    </Card>
  </AbsoluteFill>
);
const S3: React.FC = () => {
  const s = useS();
  return (
    <AbsoluteFill>
      <Backdrop />
      <Kicker t="THE UNCOMFORTABLE TRUTH" />
      <Txt t="FIT ≠ HEALTHY ARTERIES" x={110} y={180} size={96} w={1700} />
      <Artery x={110} y={560} w={1700} h={190} bump={0.3} bumpX={0.62} grow={ease(1, 10, s)} />
      <Chip x={110} y={330} w={560} d={2.2} text="Strong muscles outside" accent={GOLD} />
      <Chip x={1240} y={330} w={560} d={4.4} text="Hidden disease inside" accent={RED} />
      <Txt t="Plaque can build quietly inside the artery wall." x={110} y={900} size={36} font={SW} weight={500} d={6.4} c={DIM} w={1400} />
    </AbsoluteFill>
  );
};
const S4: React.FC = () => {
  const s = useS(); const cx = 1380, cy = 560;
  const items: [string, string, string][] = [['Cholesterol', '#f1cf6a', ''], ['Fatty material', '#ff9d4a', ''], ['Inflammatory cells', RED, ''], ['Fibrous tissue', '#b9c3d6', '']];
  return (
    <AbsoluteFill>
      <Backdrop />
      <Kicker t="WHAT IS PLAQUE?" />
      <Txt t="What hides inside the wall" x={110} y={180} size={66} w={1100} />
      {items.map(([n, col], i) => (
        <Card key={n} x={110} y={330 + i * 120} w={640} h={96} d={2.2 + i * 2.1} accent={col} pad={16}>
          <div style={{display: 'flex', alignItems: 'center', marginLeft: 14, height: '100%'}}><div style={{width: 26, height: 26, borderRadius: 26, background: col, marginRight: 20, boxShadow: `0 0 18px ${col}`}} /><div style={{fontFamily: CD, fontWeight: 600, fontSize: 36, color: INK}}>{n}</div></div>
        </Card>
      ))}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <Cross cx={cx} cy={cy} r={140} kind="none" />
        {Array.from({length: 40}).map((_, i) => {
          const col = ['#f1cf6a', '#ff9d4a', RED, '#b9c3d6'][i % 4]; const start = 2 + (i % 4) * 2.1 + rnd(i) * 1.5; const q = ease(start, start + 2.2, s);
          const a = Math.PI * 0.15 + rnd(i + 11) * Math.PI * 0.7; const tx = cx + Math.cos(a) * 190, ty = cy + Math.sin(a) * 190;
          const sx = cx + Math.cos(a) * 520, sy = cy + Math.sin(a) * 520;
          return <circle key={i} cx={sx + (tx - sx) * q} cy={sy + (ty - sy) * q} r={9 + rnd(i) * 7} fill={col} opacity={q > 0 ? 0.95 : 0} />;
        })}
      </svg>
      <Txt t="CALCIFIED  ·  SOFT  ·  PARTLY CALCIFIED" x={cx} y={900} w={1000} size={32} font={SW} weight={600} align="center" ls={3} c={GOLD2} d={10.4} />
      <Txt t="That difference changes everything." x={110} y={850} size={40} font={SW} weight={500} c={INK} d={12} w={900} />
    </AbsoluteFill>
  );
};
const S5: React.FC = () => (
  <AbsoluteFill>
    <Backdrop />
    <Kicker t="TWO PLAQUES" />
    <Txt t="Stable vs vulnerable" x={960} y={150} size={80} align="center" w={1200} />
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <Cross cx={520} cy={560} r={140} kind="stable" />
      <Cross cx={1400} cy={560} r={140} kind="vuln" />
    </svg>
    <Txt t="STABLE" x={520} y={285} size={44} c={GOLD2} align="center" w={600} d={1} ls={6} />
    <Txt t="VULNERABLE" x={1400} y={285} size={44} c={RED} align="center" w={700} d={3} ls={6} />
    <Chip x={160} y={830} w={720} d={2} text="Thick fibrous cap · may hold calcium" accent={GOLD} size={30} />
    <Chip x={1040} y={830} w={760} d={5} text="Lipid-rich core · inflamed · razor-thin cap" accent={RED} size={30} />
  </AbsoluteFill>
);
const S6: React.FC = () => {
  const s = useS();
  return (
    <AbsoluteFill>
      <Backdrop hue={TEAL} />
      <Kicker t="THE TWIST" />
      <Txt t="Blood still flows. Nothing hurts." x={110} y={180} size={84} w={1500} />
      <Artery x={110} y={470} w={1000} h={230} bump={0.16} bumpX={0.5} grow={1} speed={200} />
      <Txt t="Only a small narrowing" x={110} y={760} size={34} font={SW} weight={500} c={DIM} w={900} d={2.5} />
      <Counter x={1290} y={330} label="CHEST PAIN" value={0} d={1.2} color={GOLD2} />
      <Counter x={1290} y={600} label="BREATHLESSNESS" value={0} d={3.2} color={GOLD2} />
      <Txt t="No warning signs." x={1290} y={870} size={44} c={RED} d={5.6} w={560} />
    </AbsoluteFill>
  );
};
const S7: React.FC = () => {
  const s = useS(); const crack = ease(1.4, 2.6, s), spill = ease(2.4, 5.5, s), plat = ease(3.8, 6.4, s), clot = ease(5.8, 10.5, s);
  const steps = ['CAP TEARS', 'PLATELETS RUSH', 'CLOT FORMS', 'FLOW BLOCKED'];
  const act = s < 2.4 ? 0 : s < 4 ? 1 : s < 6 ? 2 : 3;
  return (
    <AbsoluteFill>
      <Backdrop hue={RED} />
      <Kicker t="RUPTURE" />
      <svg width={1920} height={1080} style={{position: 'absolute'}}><Cross cx={600} cy={470} r={190} kind="vuln" crack={crack} spill={spill} platelets={plat} clot={clot} /></svg>
      <Txt t="The cap tears." x={1160} y={170} size={70} w={700} c={RED} d={1} />
      {steps.map((t, i) => (
        <Card key={t} x={1160} y={320 + i * 118} w={640} h={92} d={1.4 + i * 1.8} accent={i <= act ? RED : GOLD} pad={16}>
          <div style={{display: 'flex', alignItems: 'center', marginLeft: 14, height: '100%'}}><div style={{fontFamily: CD, fontWeight: 700, fontSize: 40, color: i <= act ? RED : GOLD2, marginRight: 22, width: 40}}>{i + 1}</div><div style={{fontFamily: CD, fontWeight: 600, fontSize: 34, color: INK}}>{t}</div></div>
        </Card>
      ))}
      <Txt t="No 90% blockage needed." x={600} y={880} size={46} align="center" w={1000} c={GOLD2} d={8} />
    </AbsoluteFill>
  );
};
const S8: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['8460287', 4.8], ['8460293', 4.0], ['8460289', 4.9]]} dim={0.42} side="left" />
    <Kicker t="THE SCARIEST QUESTION" />
    <Txt t="Will tomorrow's check-up catch it?" x={110} y={250} size={70} w={1000} />
    <Txt t="NOT NECESSARILY." x={110} y={520} size={104} c={RED} d={2.4} w={1200} />
    <Chip x={110} y={720} w={420} d={5} text="Normal E C G" size={30} />
    <Chip x={560} y={720} w={420} d={6.4} text="Normal echo" size={30} />
    <Chip x={1010} y={720} w={540} d={7.8} text="Normal stress test" size={30} />
    <Txt t="≠ clear arteries" x={1580} y={742} size={40} c={RED} d={9.6} w={320} />
  </AbsoluteFill>
);
const S9: React.FC = () => {
  const s = useS();
  const cols: [string, string, string][] = [['E C G', 'Electrical rhythm', 'ecg'], ['ECHO', 'Pumping and valves', 'echo'], ['STRESS TEST', 'Flow-limiting blockages', 'stress']];
  return (
    <AbsoluteFill>
      <Clips list={[['8460069', 11.6]]} dim={0.78} side="dark" />
      <Kicker t="EACH TEST ANSWERS A DIFFERENT QUESTION" />
      {cols.map(([a, b, k], i) => (
        <Card key={a} x={110 + i * 590} y={250} w={540} h={480} d={0.6 + i * 1.4}>
          <div style={{marginLeft: 12, fontFamily: CD, fontWeight: 700, fontSize: 50, color: GOLD2}}>{a}</div>
          <div style={{marginLeft: 12, marginTop: 6, fontFamily: SW, fontWeight: 500, fontSize: 28, color: DIM}}>{b}</div>{k === 'ecg' && <Ecg x={26} y={250} w={480} h={150} />}
          <svg width={490} height={250} style={{position: 'absolute', left: 26, top: 190}}>
            {false}
            {k === 'echo' && <g><circle cx={240} cy={120} r={70 + 12 * Math.sin(s * 6)} fill="none" stroke={TEAL} strokeWidth={6} /><circle cx={240} cy={120} r={38 + 8 * Math.sin(s * 6)} fill={RED} opacity={0.85} /></g>}
            {k === 'stress' && <g>{Array.from({length: 12}).map((_, j) => <rect key={j} x={20 + j * 38} y={200 - (40 + 90 * Math.abs(Math.sin(s * 2 + j * 0.5)))} width={24} height={40 + 90 * Math.abs(Math.sin(s * 2 + j * 0.5))} rx={5} fill={j % 2 ? GOLD : GOLD2} opacity={0.9} />)}</g>}
          </svg>
        </Card>
      ))}
      <Card x={110} y={790} w={1700} h={118} d={5.5} accent={RED}>
        <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 600, fontSize: 38, color: INK}}>A soft plaque that isn't blocking flow yet can glide right past them.</div>
      </Card>
    </AbsoluteFill>
  );
};
const S10: React.FC = () => {
  const s = useS();
  return (
    <AbsoluteFill>
      <Clips list={[['7089364', 11.7]]} dim={0.62} side="dark" />
      <Kicker t="THE CALCIUM SCORE BLIND SPOT" />
      <Txt t="CORONARY CALCIUM SCORE" x={110} y={170} size={54} c={GOLD2} w={1100} ls={2} />
      <Card x={110} y={300} w={560} h={470} d={0.6}>
        <div style={{marginLeft: 14, fontFamily: SW, fontWeight: 600, fontSize: 26, letterSpacing: 4, color: DIM}}>SCORE</div>
        <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 280, color: GOLD2, lineHeight: 1.05}}>0</div>
        <div style={{marginLeft: 14, fontFamily: SW, fontWeight: 600, fontSize: 32, color: TEAL}}>Reassuring, yes…</div>
      </Card>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <circle cx={1330} cy={500} r={230} fill="rgba(20,18,12,.8)" stroke={GOLD} strokeWidth={3} />
        <circle cx={1330} cy={500} r={150} fill="rgba(60,10,16,.9)" stroke={RED} strokeWidth={3} />
        {Array.from({length: 10}).map((_, i) => <circle key={i} cx={1330 + Math.cos(i * 0.9) * 200} cy={500 + Math.sin(i * 0.9) * 200} r={8} fill="#fff" opacity={0.15} />)}
        <circle cx={1330 + 40 * Math.sin(s * 0.8)} cy={590} r={52} fill="#f1cf6a" opacity={0.4 + 0.5 * ease(3.5, 5, s)} />
        <circle cx={1330 + 40 * Math.sin(s * 0.8)} cy={590} r={86} fill="none" stroke={RED} strokeWidth={4} strokeDasharray="12 10" strokeDashoffset={-s * 30} opacity={ease(4.5, 5.5, s)} />
      </svg>
      <Txt t="…but it only sees calcified plaque." x={1330} y={790} size={38} w={820} align="center" c={INK} font={SW} weight={600} d={3} />
      <Txt t="SOFT PLAQUE: NOT SEEN" x={1330} y={860} size={44} w={820} align="center" c={RED} d={5.2} />
    </AbsoluteFill>
  );
};
const S11: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['7089952', 5.8], ['7088506', 6.0], ['6129930', 4.2]]} dim={0.55} side="dark" />
    <Kicker t="HOW DOCTORS SEE IT" />
    <Txt t="Seeing the hidden plaque" x={110} y={170} size={76} w={1200} />
    <Card x={110} y={420} w={540} h={330} d={1.6}><div style={{marginLeft: 12, fontFamily: CD, fontWeight: 700, fontSize: 64, color: GOLD2}}>C T C A</div><div style={{marginLeft: 12, marginTop: 14, fontFamily: SW, fontWeight: 500, fontSize: 30, color: INK, lineHeight: 1.35}}>CT coronary angiography shows calcified AND non-calcified plaque.</div></Card>
    <Card x={690} y={420} w={540} h={330} d={4.6}><div style={{marginLeft: 12, fontFamily: CD, fontWeight: 700, fontSize: 64, color: GOLD2}}>I V U S</div><div style={{marginLeft: 12, marginTop: 14, fontFamily: SW, fontWeight: 500, fontSize: 30, color: INK, lineHeight: 1.35}}>Ultrasound from inside the artery, in selected patients.</div></Card>
    <Card x={1270} y={420} w={540} h={330} d={7.6}><div style={{marginLeft: 12, fontFamily: CD, fontWeight: 700, fontSize: 64, color: GOLD2}}>O C T</div><div style={{marginLeft: 12, marginTop: 14, fontFamily: SW, fontWeight: 500, fontSize: 30, color: INK, lineHeight: 1.35}}>Light-based imaging of the artery wall, in selected patients.</div></Card>
    <Txt t="Invasive tools: only when a doctor decides." x={110} y={830} size={36} font={SW} weight={500} c={DIM} d={10.5} w={1200} />
  </AbsoluteFill>
);
const S12: React.FC = () => {
  const s = useS(); const act = Math.floor(s / 2.4) % 4;
  const L = ['SYMPTOMS', 'AGE', 'FAMILY HISTORY', 'CLINICAL RISK'];
  return (
    <AbsoluteFill>
      <Clips list={[['8460292', 12.7]]} dim={0.62} side="dark" />
      <Kicker t="NOT FOR EVERYONE" />
      <Txt t="Every healthy 30-year-old needs an advanced scan?" x={110} y={180} size={56} w={1750} d={0.2} />
      <Txt t="NO." x={110} y={330} size={150} c={RED} d={2} w={400} />
      {L.map((t, i) => <Chip key={t} x={110 + (i % 2) * 600} y={560 + Math.floor(i / 2) * 130} w={560} d={4 + i * 1.1} text={t} accent={i === act ? GOLD2 : GOLD} size={34} />)}
      <Txt t="The right test depends on you." x={110} y={880} size={44} font={SW} weight={600} c={GOLD2} d={9} w={1200} />
    </AbsoluteFill>
  );
};
const S13: React.FC = () => {
  const F = ['Inherited susceptibility', 'Cholesterol patterns', 'Insulin resistance', 'Diabetes', 'Abdominal fat', 'High blood pressure'];
  return (
    <AbsoluteFill>
      <Clips list={[['32665228', 7.6], ['30263129', 5.3]]} dim={0.62} side="dark" />
      <Kicker t="IN INDIA, EARLIER" />
      <Txt t="South Asians get heart disease younger" x={110} y={170} size={68} w={1500} />
      {F.map((t, i) => <Chip key={t} x={110 + (i % 2) * 880} y={400 + Math.floor(i / 2) * 140} w={820} d={1.8 + i * 1.5} text={t} size={36} accent={i % 2 ? GOLD : GOLD2} />)}
    </AbsoluteFill>
  );
};
const Particles: React.FC<{cx: number; cy: number; n: number; tail?: boolean}> = ({cx, cy, n, tail}) => {
  const s = useS();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      {Array.from({length: n}).map((_, i) => { const a = rnd(i) * 6.28 + s * (0.2 + rnd(i + 1) * 0.3); const rr = 60 + rnd(i + 2) * 240; const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * 0.8; const hot = tail && i % 6 === 0; return <g key={i}><circle cx={x} cy={y} r={hot ? 20 : 11} fill={hot ? RED : GOLD} opacity={hot ? 0.95 : 0.7} />{hot && <line x1={x} y1={y} x2={x + 36} y2={y + 14} stroke={RED} strokeWidth={5} />}</g>; })}
    </svg>
  );
};
const S14: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['31767899', 13.8]]} dim={0.72} side="dark" />
    <Kicker t="BLOOD MARKER 1" />
    <Particles cx={1380} cy={520} n={42} tail />
    <Txt t="Lp(a)" x={110} y={220} size={220} c={GOLD2} w={900} />
    <Txt t="Lipoprotein little-a" x={116} y={470} size={46} font={SW} weight={600} c={INK} w={900} d={1} />
    <Card x={110} y={600} w={800} h={110} d={3}><div style={{marginLeft: 14, fontFamily: CD, fontWeight: 600, fontSize: 36, color: INK}}>Set mostly by your genes</div></Card>
    <Card x={110} y={740} w={800} h={110} d={6} accent={RED}><div style={{marginLeft: 14, fontFamily: CD, fontWeight: 600, fontSize: 36, color: INK}}>Linked to premature heart disease</div></Card>
    <Txt t="Gym and diet may not lower it." x={110} y={900} size={36} font={SW} weight={500} c={DIM} d={9} w={900} />
  </AbsoluteFill>
);
const S15: React.FC = () => {
  const s = useS(); const n = Math.round(12 + 30 * ease(0, 8, s));
  return (
    <AbsoluteFill>
      <Clips list={[['31767903', 9.8]]} dim={0.72} side="dark" />
      <Kicker t="BLOOD MARKER 2" />
      <Particles cx={1380} cy={520} n={n} />
      <Txt t="Apo B" x={110} y={220} size={200} c={GOLD2} w={900} />
      <Txt t="Counts the plaque-forming particles" x={116} y={450} size={44} font={SW} weight={600} c={INK} w={900} d={1} />
      <Card x={110} y={650} w={1000} h={150} d={4}><div style={{marginLeft: 14, fontFamily: CD, fontWeight: 600, fontSize: 36, color: INK, lineHeight: 1.25}}>Add Lp(a) and Apo B when family history or risk warrants it</div></Card>
    </AbsoluteFill>
  );
};
const S16: React.FC = () => {
  const s = useS();
  return (
    <AbsoluteFill>
      <Clips list={[['6129930', 8.3], ['8460066', 2.2]]} dim={0.68} side="dark" />
      <Kicker t="FAMILY HISTORY" />
      <Txt t="Slim is not safe." x={110} y={190} size={104} c={RED} w={1200} d={5.4} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {[[700, 640], [1100, 640], [900, 420]].map(([x, y], i) => <line key={'l' + i} x1={900} y1={640} x2={x} y2={y} stroke={GOLD} strokeWidth={3} opacity={0} />)}
        <line x1={720} y1={470} x2={900} y2={650} stroke={GOLD} strokeWidth={4} opacity={ease(1, 2, s)} />
        <line x1={1080} y1={470} x2={900} y2={650} stroke={GOLD} strokeWidth={4} opacity={ease(1, 2, s)} />
        {[[720, 440, 'Parent'], [1080, 440, 'Sibling'], [900, 690, 'You']].map(([x, y, n]: any, i) => <g key={i}><circle cx={x} cy={y} r={58} fill="#16140e" stroke={i < 2 ? RED : GOLD2} strokeWidth={5} opacity={ease(0.3 + i * 0.5, 1 + i * 0.5, s)} /><text x={x} y={y + 9} textAnchor="middle" fontFamily={SW} fontWeight={600} fontSize={24} fill={INK} opacity={ease(0.6 + i * 0.5, 1.2 + i * 0.5, s)}>{n}</text></g>)}
        <g opacity={ease(2.2, 3, s)}><path d={`M${1260},${380} c-20,-30 -60,-8 -40,22 l40,40 l40,-40 c20,-30 -20,-52 -40,-22z`} fill={RED} transform={`scale(${1 + 0.08 * Math.sin(s * 6)})`} style={{transformOrigin: '1260px 400px'}} /></g>
      </svg>
      <Card x={1230} y={540} w={580} h={190} d={3} accent={RED}><div style={{marginLeft: 14, fontFamily: CD, fontWeight: 600, fontSize: 34, color: INK, lineHeight: 1.25}}>A close relative with a heart attack or stroke at a young age</div></Card>
    </AbsoluteFill>
  );
};
const S17: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['9778003', 4.6], ['8774547', 4.9]]} dim={0.55} side="left" />
    <Kicker t="THE TRIGGER" />
    <Txt t="Hard exercise can be the trigger" x={110} y={230} size={80} w={1000} />
    <Txt t="when a vulnerable plaque is already there." x={112} y={500} size={40} font={SW} weight={500} c={INK} d={2.4} w={1000} />
    <Card x={110} y={640} w={1060} h={200} d={4.6} accent={RED}><div style={{marginLeft: 14, fontFamily: CD, fontWeight: 600, fontSize: 38, color: INK, lineHeight: 1.25}}>After a heart attack, resume hard workouts only with your cardiologist's guidance.</div></Card>
  </AbsoluteFill>
);
const S18: React.FC = () => {
  const s = useS();
  return (
    <AbsoluteFill>
      <Clips list={[['6130551', 13.0]]} dim={0.62} side="dark" />
      <Ecg x={110} y={880} w={1700} h={120} abnormal={s > 3} />
      <Txt t="A fit body can hide a fragile artery." x={110} y={200} size={76} w={1500} />
      <Txt t="When does YOUR risk deserve a deeper look?" x={110} y={420} size={60} c={GOLD2} d={3.2} w={1500} />
      <Txt t="And which tests make sense for your age?" x={110} y={560} size={46} font={SW} weight={500} d={6} w={1500} c={INK} />
      <Img src={staticFile('emblem.png')} style={{position: 'absolute', left: 1560, top: 640, width: 132, height: 186, opacity: ease(8, 9.5, s), transform: `scale(${0.9 + 0.1 * ease(8, 10, s)})`}} />
      <Txt t="Educational information, not medical advice. Source: Dr Ranjan Shetty, The Indian Express, 24 Nov 2026." x={110} y={990} size={22} font={SW} weight={500} c={DIM} d={9} w={1500} />
    </AbsoluteFill>
  );
};

const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18];
export const Gym: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <FontLoader />
    {SCENES.map((Sc, i) => {
      const from = Math.round(ST[i] * FPS); const to = Math.round((i + 1 < ST.length ? ST[i + 1] : END) * FPS);
      return <Sequence key={i} from={from} durationInFrames={to - from + 6}><Sc /></Sequence>;
    })}
    <Persist />
  </AbsoluteFill>
);
