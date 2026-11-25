import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, interpolate, useCurrentFrame, delayRender, continueRender, Easing} from 'remotion';

// ===== Lumina Medical & Aesthetics: "blood sugar and fruits" long video. 1920x1080 @30. Gold on charcoal, crimson danger accent.
const FPS = 30;
const BG = '#0b0c0f', GOLD = '#D4AF37', GOLD2 = '#f3dc92', RED = '#ee3b52', TEAL = '#5ad1c7', INK = '#f6f1e4', DIM = '#a9a08c';
const CD = "'CD','Helvetica',sans-serif", SW = "'SW','Helvetica',sans-serif";
const clampO = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = (a: number, b: number, t: number, e: (x: number) => number = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {...clampO, easing: e});
const useS = () => useCurrentFrame() / FPS;
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// scene starts (seconds) from forced alignment of the voiceover
export const ST = [0, 15.4, 26.5, 39.3, 55.7, 69.1, 86.2, 103.2, 116.9, 138.9, 159.7, 182.4, 195.5, 217.1, 256.0, 271.2, 285.4, 300.6, 329.0];
export const END = 339.7;
export const TOTAL = Math.round(END * FPS);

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

// ---------- footage: crossfading segments of real clips, slow push, legibility scrim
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
export const Kicker: React.FC<{t: string}> = ({t}) => {
  const s = useS();
  return <div style={{position: 'absolute', left: 160, top: 58, fontFamily: SW, fontWeight: 600, fontSize: 22, letterSpacing: 6, color: GOLD, opacity: ease(0, 0.6, s)}}>{t}</div>;
};

// ---------- persistent overlay: real emblem all video, subscribe/share pill, progress hairline
const Persist: React.FC = () => {
  const f = useCurrentFrame(); const s = f / FPS;
  const win = [[40, 46], [312, 318]].find(([a, b]) => s > a && s < b);
  const showSub = !!win; const ls = win ? s - win[0] : 0;
  const p = showSub ? ease(0, 0.5, ls, Easing.out(Easing.back(1.6))) : 0;
  const shake = showSub ? Math.sin(s * 18) * 8 * (1 - ease(0, 2, ls)) : 0;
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

const GREEN = '#4fd37f', AMBER = '#f5b942';
const Lbl: React.FC<{t: string; x: number; y: number; c?: string; size?: number; d?: number; w?: number; align?: 'left' | 'center' | 'right'}> = ({t, x, y, c = DIM, size = 22, d = 0, w = 800, align = 'left'}) => <Txt t={t} x={x} y={y} size={size} c={c} d={d} w={w} font={SW} weight={500} align={align} />;
export const Big: React.FC<{children: React.ReactNode; accent?: string; x: number; y: number; w: number; h: number; d: number; size?: number}> = ({children, accent = GOLD, x, y, w, h, d, size = 36}) => (
  <Card x={x} y={y} w={w} h={h} d={d} accent={accent}><div style={{marginLeft: 14, fontFamily: CD, fontWeight: 600, fontSize: size, color: INK, lineHeight: 1.22}}>{children}</div></Card>
);

// glucose curves: juice sharp early peak vs whole fruit low gentle hump (illustrative)
const GlucoseChart: React.FC<{x: number; y: number; w: number; h: number; d?: number}> = ({x, y, w, h, d = 0}) => {
  const s = useS(); const p = ease(d, d + 5, s, Easing.inOut(Easing.cubic));
  const f = (fn: (u: number) => number) => Array.from({length: 61}).map((_, i) => { const u = i / 60; return `${i ? 'L' : 'M'}${u * w},${h - fn(u) * h}`; }).join(' ');
  const juice = (u: number) => 0.18 + 0.72 * Math.exp(-Math.pow((u - 0.28) / 0.14, 2)) * (u < 0.28 ? 1 : 1) + 0.0 * u;
  const fruit = (u: number) => 0.18 + 0.30 * Math.exp(-Math.pow((u - 0.42) / 0.22, 2));
  const L = 2600;
  return (
    <svg width={w + 120} height={h + 120} style={{position: 'absolute', left: x - 70, top: y - 20, overflow: 'visible', opacity: ease(d, d + 0.6, s)}}>
      <g transform="translate(70 20)">
        <line x1={0} y1={h} x2={w} y2={h} stroke={DIM} strokeWidth={2} /><line x1={0} y1={0} x2={0} y2={h} stroke={DIM} strokeWidth={2} />
        <line x1={0} y1={h * 0.35} x2={w} y2={h * 0.35} stroke={RED} strokeWidth={1.5} strokeDasharray="8 8" opacity={0.6} />
        <text x={w} y={h * 0.35 - 10} textAnchor="end" fontFamily={SW} fontWeight={500} fontSize={20} fill={RED}>higher after-meal glucose</text>
        <path d={f(juice)} fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
        <path d={f(fruit)} fill="none" stroke={GREEN} strokeWidth={7} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
        <text x={0.28 * w + 20} y={h - 0.9 * h - 12} fontFamily={CD} fontWeight={700} fontSize={30} fill={RED} opacity={ease(d + 2, d + 3, s)}>Juice: sharp peak</text>
        <text x={0.5 * w} y={h - 0.5 * h - 20} fontFamily={CD} fontWeight={700} fontSize={30} fill={GREEN} opacity={ease(d + 3, d + 4, s)}>Whole fruit: gentler</text>
        <text x={w / 2} y={h + 50} textAnchor="middle" fontFamily={SW} fontWeight={500} fontSize={22} fill={DIM}>Time after eating</text>
        <text x={-16} y={h / 2} textAnchor="middle" fontFamily={SW} fontWeight={500} fontSize={22} fill={DIM} transform={`rotate(-90 -16 ${h / 2})`}>Blood glucose</text>
        <text x={w} y={h + 85} textAnchor="end" fontFamily={SW} fontWeight={500} fontSize={18} fill={DIM}>Illustrative curve, not patient data</text>
      </g>
    </svg>
  );
};
// gut lanes: glucose dots race through juice lane; fibre net slows them in whole-fruit lane
export const GutLanes: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => {
  const s = useS(); const lane = (yy: number, speed: number, net: boolean, label: string, col: string) => (
    <g transform={`translate(0 ${yy})`}>
      <rect x={0} y={0} width={w} height={150} rx={75} fill="#1a1510" stroke={col} strokeWidth={3} opacity={0.95} />
      {net && Array.from({length: 7}).map((_, i) => <path key={i} d={`M${w * 0.3 + i * 70},12 q30,60 0,126 M${w * 0.3 + i * 70 - 30},40 q50,35 100,0`} stroke={GREEN} strokeWidth={3} fill="none" opacity={0.75} />)}
      {Array.from({length: 14}).map((_, i) => { const u = ((i / 14 + s * speed) % 1); const jx = net && u > 0.28 && u < 0.78 ? Math.sin(s * 5 + i) * 10 : 0; return <circle key={i} cx={40 + u * (w - 80) + jx} cy={75 + (rnd(i + 9) - 0.5) * 70} r={11} fill={GOLD2} opacity={0.95} />; })}
      <text x={40} y={-14} fontFamily={CD} fontWeight={700} fontSize={30} fill={col}>{label}</text>
    </g>
  );
  return <svg width={w} height={420} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>{lane(40, 0.34, false, 'Juice: no fibre, sugar rushes in', RED)}{lane(270, 0.09, true, 'Whole fruit: fibre gel slows absorption', GREEN)}</svg>;
};
const Bars2: React.FC<{x: number; y: number}> = ({x, y}) => {
  const s = useS(); const a = ease(0.5, 2.5, s); const b = ease(1.2, 3.5, s);
  const bar = (i: number, v: number, c: string, t: string, k: number) => (
    <g key={i} transform={`translate(${i * 330} 0)`}><rect x={0} y={420 - 420 * v * k} width={220} height={420 * v * k} rx={14} fill={c} /><text x={110} y={420 - 420 * v * k - 16} textAnchor="middle" fontFamily={CD} fontWeight={700} fontSize={36} fill={INK}></text><text x={110} y={470} textAnchor="middle" fontFamily={SW} fontWeight={600} fontSize={26} fill={INK}>{t}</text></g>
  );
  return <svg width={700} height={520} style={{position: 'absolute', left: x, top: y}}><line x1={-20} y1={420} x2={640} y2={420} stroke={DIM} strokeWidth={2} />{bar(0, 0.9, GREEN, 'Early insulin burst', a)}{bar(1, 0.45, RED, 'Prediabetes / T2D', b)}<text x={320} y={510} textAnchor="middle" fontFamily={SW} fontWeight={500} fontSize={18} fill={DIM}>Illustrative, relative size</text></svg>;
};
const Liver: React.FC<{x: number; y: number}> = ({x, y}) => {
  const s = useS();
  const flow = (yy: number, n: number, sp: number, c: string, r: number) => Array.from({length: n}).map((_, i) => { const u = (i / n + s * sp) % 1; return <circle key={yy + '' + i} cx={u * 520} cy={yy + Math.sin(u * 9 + i) * 10} r={r} fill={c} opacity={0.9} />; });
  return (
    <svg width={900} height={520} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      {flow(110, 5, 0.12, GREEN, 10)}{flow(300, 22, 0.3, RED, 12)}
      <text x={0} y={60} fontFamily={CD} fontWeight={600} fontSize={28} fill={GREEN}>Whole fruit: slow trickle</text>
      <text x={0} y={250} fontFamily={CD} fontWeight={600} fontSize={28} fill={RED}>Large liquid load: sudden rush</text>
      <path d="M580,120 q120,-90 250,-10 q70,60 -20,160 q-110,90 -250,60 q-80,-60 20,-210z" fill="#7a3a2a" stroke="#c9795a" strokeWidth={5} />
      <text x={705} y={235} textAnchor="middle" fontFamily={CD} fontWeight={700} fontSize={36} fill={INK}>LIVER</text>
    </svg>
  );
};
const Clock2h: React.FC<{x: number; y: number; d?: number}> = ({x, y, d = 0}) => {
  const s = useS(); const p = ease(d, d + 4, s, Easing.inOut(Easing.cubic));
  return (
    <svg width={300} height={300} style={{position: 'absolute', left: x, top: y}}>
      <circle cx={150} cy={150} r={130} fill="#16140e" stroke={GOLD} strokeWidth={6} />
      {Array.from({length: 12}).map((_, i) => <line key={i} x1={150 + 112 * Math.sin(i * 0.5236)} y1={150 - 112 * Math.cos(i * 0.5236)} x2={150 + 124 * Math.sin(i * 0.5236)} y2={150 - 124 * Math.cos(i * 0.5236)} stroke={GOLD2} strokeWidth={4} />)}
      <path d={`M150,150 L150,40 A110,110 0 0 1 ${150 + 110 * Math.sin(p * 1.047 * 2)},${150 - 110 * Math.cos(p * 1.047 * 2)} Z`} fill={GOLD} opacity={0.22} />
      <line x1={150} y1={150} x2={150 + 100 * Math.sin(p * 2.094)} y2={150 - 100 * Math.cos(p * 2.094)} stroke={GOLD2} strokeWidth={8} strokeLinecap="round" />
      <circle cx={150} cy={150} r={10} fill={GOLD2} />
    </svg>
  );
};
const Counter: React.FC<{to: number; d: number; dur?: number; dec?: number}> = ({to, d, dur = 2.5, dec = 0}) => { const s = useS(); return <>{(to * ease(d, d + dur, s)).toFixed(dec)}</>; };

const F0: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['4799859', 5.2], ['6739355', 5.2], ['7580017', 6]]} dim={0.5} side="left" />
    <Kicker t="BLOOD SUGAR · FRUIT · WINTER" />
    <Txt t="Whole Fruit vs Juice Spike" x={110} y={230} size={92} w={1100} />
    <Card x={110} y={590} w={820} h={150} d={8.2} accent={GOLD}><div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 72, color: GOLD2, lineHeight: 1}}><Counter to={13.6} d={8.4} dec={1} /> crore</div><div style={{marginLeft: 14, marginTop: 8, fontFamily: SW, fontWeight: 500, fontSize: 26, color: DIM}}>Indians with prediabetes (ICMR estimate)</div></Card>
  </AbsoluteFill>
);
const F1: React.FC = () => {
  const P = [['GI', 'Glycemic index', 'How fast sugar rises'], ['GL', 'Glycemic load', 'Total effect per portion'], ['FIBRE', 'Fibre', 'Slows absorption'], ['PORTION', 'Portion size', 'How much you eat']];
  return (
    <AbsoluteFill>
      <Clips list={[['37447695', 5.5], ['35183819', 7]]} dim={0.62} side="dark" />
      <Kicker t="THE RULE" />
      <Txt t="Fruit is not banned in diabetes." x={110} y={170} size={72} w={1500} d={0.2} />
      {P.map(([a, b, c], i) => <Card key={a} x={110 + (i % 2) * 880} y={430 + Math.floor(i / 2) * 230} w={820} h={190} d={4.4 + i * 1.6} accent={i % 2 ? GOLD2 : GOLD}><div style={{marginLeft: 14}}><div style={{fontFamily: CD, fontWeight: 700, fontSize: 56, color: GOLD2}}>{a}</div><div style={{fontFamily: SW, fontWeight: 600, fontSize: 32, color: INK, marginTop: 4}}>{b}</div><div style={{fontFamily: SW, fontWeight: 500, fontSize: 24, color: DIM}}>{c}</div></div></Card>)}
    </AbsoluteFill>
  );
};
const F2: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['4061789', 6.4], ['5161866', 6.8]]} dim={0.6} side="dark" />
    <Kicker t="FIBRE SCIENCE" />
    <Txt t="Soluble fibre forms a gel" x={110} y={170} size={70} w={1400} />
    <Chip x={110} y={330} w={760} d={1.5} text="Slows gastric emptying" sub="Sugar enters blood more slowly" accent={GREEN} />
    <Chip x={110} y={480} w={760} d={4} text="Whole fruit = soluble + insoluble fibre" sub="Insoluble fibre keeps digestion moving" accent={GOLD} />
    <GutLanes x={960} y={300} w={880} />
  </AbsoluteFill>
);
const F3: React.FC = () => {
  const s = useS();
  return (
    <AbsoluteFill>
      <Clips list={[['7458246', 8.4], ['4061799', 8.4]]} dim={0.62} side="dark" />
      <Kicker t="JUICING REMOVES FIBRE" />
      <Txt t="Juice: the fibre is left behind" x={110} y={180} size={72} w={1500} />
      <Card x={110} y={400} w={1000} h={130} d={2.5} accent={RED}><div style={{marginLeft: 14, fontFamily: CD, fontWeight: 600, fontSize: 38, color: INK, }}>The pulp and its fibre: thrown away</div></Card>
      <Card x={110} y={570} w={1000} h={130} d={5.5} accent={GOLD}><div style={{marginLeft: 14, fontFamily: CD, fontWeight: 600, fontSize: 38, color: INK}}>ICMR-NIN 2024: eat fresh whole fruit, not juice</div></Card>
    </AbsoluteFill>
  );
};
const F4: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['6290543', 6.8], ['11218535', 7]]} dim={0.78} side="dark" />
    <Kicker t="AFTER THE MEAL" />
    <Txt t="Liquid sugar reaches blood fast" x={110} y={150} size={60} w={1500} />
    <GlucoseChart x={190} y={290} w={1280} h={470} d={0.8} />
  </AbsoluteFill>
);
const F5: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['7423604', 6], ['6998077', 5.5], ['8670945', 6.4]]} dim={0.78} side="dark" />
    <Kicker t="FIRST-PHASE INSULIN" />
    <Txt t="The pancreas fires an early insulin burst" x={110} y={150} size={58} w={1100} />
    <Chip x={110} y={430} w={760} d={5} text="Weaker in prediabetes and type 2" sub="So fast sugar overshoots" accent={RED} />
    <Bars2 x={1050} y={330} />
  </AbsoluteFill>
);
const F6: React.FC = () => {
  const s = useS();
  return (
    <AbsoluteFill>
      <Clips list={[['3214097', 8.6], ['33500295', 8.8]]} dim={0.72} side="dark" />
      <Kicker t="GI vs GL" />
      <Txt t="GI = speed.  GL = total effect." x={110} y={170} size={72} w={1500} />
      <Card x={110} y={400} w={1300} h={200} d={4.5} accent={GOLD}><div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 62, color: GOLD2}}>GL = GI × carbs per serving ÷ 100</div></Card>
      <Lbl t="Portion size changes the load." x={110} y={650} size={34} c={INK} d={9} w={1200} />
    </AbsoluteFill>
  );
};
const F7: React.FC = () => {
  const s = useS(); const gl = 7.5 * ease(3.5, 6, s);
  return (
    <AbsoluteFill>
      <Clips list={[['5944781', 6.9], ['4490462', 7.2]]} dim={0.74} side="dark" />
      <Kicker t="WORKED EXAMPLE" />
      <Txt t="GI 50  ×  15 g carbs  ÷  100" x={110} y={190} size={88} c={GOLD2} w={1500} />
      <Txt t="= 7.5" x={110} y={360} size={140} c={GREEN} w={600} d={3} />
      <svg width={1000} height={120} style={{position: 'absolute', left: 110, top: 600}}>
        <rect x={0} y={30} width={900} height={36} rx={18} fill="#2a261b" />
        <rect x={0} y={30} width={900 * (gl / 20)} height={36} rx={18} fill={GREEN} />
        <line x1={450} y1={14} x2={450} y2={84} stroke={INK} strokeWidth={3} />
        <text x={450} y={108} textAnchor="middle" fontFamily={SW} fontWeight={600} fontSize={26} fill={INK}>10 = low-load limit</text>
      </svg>
    </AbsoluteFill>
  );
};
const F8: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['13603939', 7.5], ['5738518', 7.5], ['5161866', 8]]} dim={0.78} side="dark" />
    <Kicker t="FRUCTOSE" />
    <Txt t="Fructose is handled mainly by the liver" x={110} y={150} size={58} w={1500} />
    <Liver x={150} y={330} />
    <Chip x={1180} y={420} w={640} d={9} text="Whole fruit: fibre + water buffer" accent={GREEN} size={30} />
    <Chip x={1180} y={560} w={640} d={13} text="Several fruits as juice = big rush" accent={RED} size={30} />
  </AbsoluteFill>
);
const F9: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['20034299', 7], ['19971387', 7], ['6998081', 7.2]]} dim={0.68} side="dark" />
    <Kicker t="WINTER AND SUGAR · STUDY 1" />
    <Txt t="Iranian type 2 diabetes study" x={110} y={170} size={66} w={1500} />
    <Big x={110} y={360} w={1100} h={120} d={2} accent={RED}>HbA1c higher in the cold season</Big>
    {['Less activity', 'More eating', 'Winter infections'].map((t, i) => <Chip key={t} x={110 + i * 600} y={560} w={560} d={8 + i * 2.2} text={t} sub="suggested reason" accent={GOLD} size={32} />)}
  </AbsoluteFill>
);
const F10: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['6998170', 7.6], ['6290543', 7.6], ['11218535', 8]]} dim={0.72} side="dark" />
    <Kicker t="STUDY 2 · INDIA" />
    <Txt t="8,138 Indian patients" x={110} y={150} size={80} c={GOLD2} w={1300} />
    <Txt t="The Indian pattern differs from the global trend." x={112} y={290} size={40} font={SW} weight={500} c={INK} d={1} w={1400} />
    <Big x={110} y={430} w={1200} h={110} d={4} accent={GREEN} size={34}>Controlled patients: higher in winter and monsoon</Big>
    <Big x={110} y={570} w={1200} h={110} d={9} accent={GOLD} size={34}>HbA1c 6.5+ : lower in monsoon and autumn than summer</Big>
    <Txt t="Winter does NOT raise every Indian's sugar." x={110} y={760} size={52} c={GOLD2} d={14} w={1500} />
  </AbsoluteFill>
);
const F11: React.FC = () => {
  const L = ['Guava', 'Orange', 'Amla', 'Pomegranate', 'Apple', 'Papaya'];
  return (
    <AbsoluteFill>
      <Clips list={[['34314645', 6.6], ['20686803', 7]]} dim={0.62} side="dark" />
      <Kicker t="IN SEASON IN WINTER" />
      <Txt t="Plenty of good fruit is in season" x={110} y={150} size={64} w={1500} />
      {L.map((t, i) => <Chip key={t} x={110 + (i % 3) * 590} y={380 + Math.floor(i / 3) * 130} w={550} d={1.5 + i * 0.9} text={t} accent={GREEN} size={34} />)}
      <Chip x={110} y={690} w={1150} d={8.5} text="Mango, grapes: when available, with rules" accent={AMBER} size={34} />
    </AbsoluteFill>
  );
};
export const Zone: React.FC<{c: string; name: string; sub: string}> = ({c, name, sub}) => (
  <div style={{position: 'absolute', right: 100, top: 130, display: 'flex', alignItems: 'center', gap: 18}}>
    <div style={{width: 46, height: 46, borderRadius: 46, background: c, boxShadow: `0 0 30px ${c}`}} />
    <div><div style={{fontFamily: CD, fontWeight: 700, fontSize: 44, color: c, letterSpacing: 3}}>{name}</div><div style={{fontFamily: SW, fontWeight: 500, fontSize: 22, color: DIM}}>{sub}</div></div>
  </div>
);
const F12: React.FC = () => {
  const L = [['Guava', ''], ['Orange', 'GI ~40–45'], ['Mosambi', ''], ['Apple', 'GI ~35–40'], ['Papaya', 'GI ~60, small bowl'], ['Pomegranate', ''], ['Amla', '']];
  return (
    <AbsoluteFill>
      <Clips list={[['29037662', 5.5], ['6674535', 5.5], ['19216227', 5.5], ['4061789', 6]]} dim={0.66} side="dark" />
      <Kicker t="TRAFFIC LIGHT GUIDE" />
      <Zone c={GREEN} name="GREEN" sub="Better everyday choices" />
      {L.map(([t, s2], i) => <Chip key={t} x={110 + (i % 2) * 700} y={300 + Math.floor(i / 2) * 150} w={660} d={1.3 + i * 2.5} text={t} sub={s2 || undefined} accent={GREEN} size={36} />)}
    </AbsoluteFill>
  );
};
const F13: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['4490462', 6.6], ['13603939', 6.2], ['30402204', 6.2], ['7198740', 5.4], ['13514851', 6.6], ['35166674', 7.6]]} dim={0.66} side="dark" />
    <Kicker t="TRAFFIC LIGHT GUIDE" />
    <Zone c={AMBER} name="AMBER" sub="Limited amount, right way" />
    <Chip x={110} y={300} w={1050} d={1.5} text="Mango: about half a medium fruit" sub="≈ 15 g carbohydrate (Dr Ambrish Mithal)" accent={AMBER} size={36} />
    <Chip x={110} y={470} w={1050} d={16} text="Banana: depends on ripeness" sub="Raw or light green = gentler; very ripe = faster rise" accent={AMBER} size={36} />
    <Chip x={110} y={640} w={1050} d={30} text="Grapes: a handful, when in season" accent={AMBER} size={36} />
  </AbsoluteFill>
);
const F14: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['36326071', 7.8], ['17948141', 8]]} dim={0.66} side="dark" />
    <Kicker t="TRAFFIC LIGHT GUIDE" />
    <Zone c={RED} name="RED" sub="Extra caution" />
    <Chip x={110} y={300} w={900} d={1.4} text="Chikoo" sub="Concentrated sugar in a small piece" accent={RED} size={40} />
    <Chip x={110} y={450} w={900} d={3} text="Dates" sub="Very small portion, rarely" accent={RED} size={40} />
    <Chip x={110} y={600} w={900} d={5} text="Fruit juice" sub="No fibre: straight spike" accent={RED} size={40} />
  </AbsoluteFill>
);
const F15: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['20584218', 7.4], ['20598197', 5.8], ['6004927', 3.5]]} dim={0.66} side="left" />
    <Kicker t="PAIRING AND TIMING" />
    <Txt t="Pair fruit with protein or nuts" x={110} y={170} size={72} w={1200} />
    <Chip x={110} y={470} w={1000} d={5.5} text="On insulin or sulfonylureas?" sub="Ask your treating doctor before changing meal timing" accent={RED} size={36} />
  </AbsoluteFill>
);
const F16: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['8670945', 7.6], ['7580017', 8]]} dim={0.7} side="dark" />
    <Kicker t="TEST YOUR OWN RESPONSE" />
    <Txt t="Check with a glucometer" x={110} y={170} size={74} w={1300} />
    <Clock2h x={140} y={380} d={1.5} />
    <Txt t="2 hours after eating" x={500} y={430} size={60} c={INK} d={1.8} w={1000} />
    <Txt t="Common diabetes target: below 180 mg/dL" x={500} y={560} size={50} c={GOLD2} d={7} w={1300} />
  </AbsoluteFill>
);
const F17: React.FC = () => {
  const S = [['Choose fresh whole fruit, not juice', 3.5], ['One small bowl or one medium fruit', 8], ['Pair with protein or nuts', 14], ['Check glucose 2 hours later', 18.5], ['Keep walking, stay hydrated', 23.5]] as [string, number][];
  return (
    <AbsoluteFill>
      <Clips list={[['5645035', 6], ['3214097', 5.8], ['6004927', 5.6], ['6961803', 5.8], ['19971387', 5.8]]} dim={0.74} side="dark" />
      <Kicker t="5 ACTION STEPS" />
      {S.map(([t, d], i) => <Chip key={t} x={110} y={170 + i * 150} w={1200} d={d - 1.2} text={`${i + 1}.  ${t}`} accent={i % 2 ? GOLD2 : GOLD} size={38} />)}
    </AbsoluteFill>
  );
};
const F18: React.FC = () => {
  const s = useS();
  return (
    <AbsoluteFill>
      <Clips list={[['9208172', 11]]} dim={0.66} side="dark" />
      <Txt t="Choose whole fruit." x={110} y={230} size={96} w={1400} />
      <Txt t="Your blood sugar tells the truth." x={112} y={410} size={60} c={GOLD2} d={2} w={1500} />
      <Img src={staticFile('emblem.png')} style={{position: 'absolute', left: 1560, top: 420, width: 132, height: 186, opacity: ease(4, 5.5, s), transform: `scale(${0.9 + 0.1 * ease(4, 6, s)})`}} />
      <Txt t="Sources: ICMR-NIN Dietary Guidelines 2024; Indian and Iranian seasonal HbA1c studies; Dr Ambrish Mithal." x={110} y={990} size={22} font={SW} weight={500} c={DIM} d={6} w={1700} />
    </AbsoluteFill>
  );
};

const SCENES = [F0, F1, F2, F3, F4, F5, F6, F7, F8, F9, F10, F11, F12, F13, F14, F15, F16, F17, F18];
export const Fruits: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <FontLoader />
    {SCENES.map((Sc, i) => {
      const from = Math.round(ST[i] * FPS); const to = Math.round((i + 1 < ST.length ? ST[i + 1] : END) * FPS);
      return <Sequence key={i} from={from} durationInFrames={to - from + 6}><Sc /></Sequence>;
    })}
    <Persist />
  </AbsoluteFill>
);
export {FPS, BG, GOLD, GOLD2, RED, INK, DIM, CD, SW, GREEN, AMBER, ease, useS};
