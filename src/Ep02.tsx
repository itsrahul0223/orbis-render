import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, Easing, delayRender, continueRender, interpolate} from 'remotion';
import {P, END, W} from './ep02t';

// ===== Money Machine · Ep 02 · Starbucks "The bank that isn't a bank". 1920x1080 @30.
// Brand: navy / white / one red accent. Fonts: Cabinet Grotesk (head), Satoshi (body), JetBrains Mono (numbers).
const FPS = 30;
const TAIL = 12; // silent end-screen hold after the voice
const END_ALL = END + TAIL;
export const EP02_TOTAL = Math.round(END_ALL * FPS);
const NAVY = '#0E1621', NAVY2 = '#16233a', WHITE = '#FFFFFF', RED = '#FF3B30', ICE = '#9fb3cf', SOFT = '#dfe6f1', OK = '#3ad07a', DIMC = '#5d6f8a';
const HG = "'HG', 'Helvetica', sans-serif", BD = "'BD', 'Helvetica', sans-serif", MN = "'MN', monospace", IS = "'IS', serif";
const EO = Easing.bezier(0.16, 1, 0.3, 1), EI = Easing.bezier(0.7, 0, 0.84, 0);
const clampO = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const ease = (a: number, b: number, t: number, e = EO) => interpolate(t, [a, b], [0, 1], {...clampO, easing: e});
const useS = () => useCurrentFrame() / FPS;
const sh = '0 8px 30px rgba(0,0,0,.35)';
const TN: React.CSSProperties = {fontFeatureSettings: "'tnum' 1", fontVariantNumeric: 'tabular-nums'};

// local time (s, from paragraph start) of the nth occurrence of a script word in paragraph i
const kw = (i: number, w: string, fb = 0, nth = 0) => {
  let n = 0;
  for (const [x, t] of W[i]) if (x === w.toLowerCase().replace(/[^a-z0-9]/g, '')) { if (n === nth) return t; n++; }
  return fb;
};
const dur = (i: number) => (i + 1 < P.length ? P[i + 1] : END_ALL) - P[i];

// ---------- fonts ----------
const Fonts: React.FC = () => {
  const [h] = React.useState(() => delayRender('mm-fonts'));
  React.useEffect(() => {
    const f = (n: string) => staticFile('fonts/mm/' + n);
    const css = [
      ['HG', 700, 'cabinet-700.woff2'], ['HG', 800, 'cabinet-800.woff2'], ['BD', 500, 'satoshi-500.woff2'], ['BD', 700, 'satoshi-700.woff2'],
      ['MN', 500, 'jbm-500.woff2'], ['MN', 700, 'jbm-700.woff2'],
    ].map(([n, w, file]) => `@font-face{font-family:'${n}';font-weight:${w};src:url(${f(file as string)}) format('woff2');}`)
      .concat([`@font-face{font-family:'IS';font-style:italic;font-weight:400;src:url(${f('is-italic.ttf')}) format('truetype');}`]);
    const st = document.createElement('style'); st.innerHTML = css.join('\n'); document.head.appendChild(st);
    Promise.all(["800 40px 'HG'", "700 40px 'HG'", "500 40px 'BD'", "700 40px 'BD'", "500 40px 'MN'", "700 40px 'MN'", "italic 400 40px 'IS'"].map((x) => document.fonts.load(x)))
      .then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
  return null;
};

// ---------- ambient ----------
const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width="100%" height="100%" style={{position: 'absolute', opacity: 0.06, mixBlendMode: 'overlay'}}>
        <filter id={`g${f % 6}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 6} /></filter>
        <rect width="100%" height="100%" filter={`url(#g${f % 6})`} />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 58%, rgba(0,0,0,.5) 100%)'}} />
    </AbsoluteFill>
  );
};

const Slate: React.FC = () => {
  const s = useS();
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at ${40 + 8 * Math.sin(s / 5)}% ${35 + 6 * Math.cos(s / 6)}%, ${NAVY2} 0%, ${NAVY} 62%, #070b12 100%)`}} />;
};

// clips: split the scene evenly, crossfade 10f, slow push-in, alternating drift; scrim for legibility
type Side = 'left' | 'right' | 'full' | 'dark' | 'bottom';
const Bg: React.FC<{ids: string[]; len: number; dim?: number; side?: Side; dir?: string}> = ({ids, len, dim = 0.5, side = 'left', dir}) => {
  const f = useCurrentFrame(); const xf = 10; const each = len / ids.length;
  return (
    <AbsoluteFill style={{background: NAVY}}>
      {ids.map((id, k) => {
        const from = Math.round(k * each * FPS); const l = Math.round(each * FPS) + xf;
        if (f < from - 2 || f > from + l + 2) return null;
        const lf = f - from; const p = Math.min(1, lf / l);
        return (
          <Sequence key={k} from={from} durationInFrames={l}>
            <AbsoluteFill style={{opacity: k === 0 ? 1 : Math.min(1, lf / xf), transform: `scale(${1.02 + 0.05 * p}) translateX(${(k % 2 ? -1 : 1) * 12 * p}px)`}}>
              <OffthreadVideo src={staticFile(`${dir || 'ep02'}/c${id}.mp4`)} startFrom={12} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
      <AbsoluteFill style={{background: side === 'left'
        ? `linear-gradient(90deg, rgba(14,22,33,${Math.min(0.95, dim + 0.4)}) 0%, rgba(14,22,33,${dim}) 52%, rgba(14,22,33,${dim * 0.3}) 100%)`
        : side === 'right' ? `linear-gradient(270deg, rgba(14,22,33,${Math.min(0.95, dim + 0.4)}) 0%, rgba(14,22,33,${dim}) 52%, rgba(14,22,33,${dim * 0.3}) 100%)`
        : side === 'dark' ? `rgba(14,22,33,${dim})`
        : side === 'bottom' ? `linear-gradient(180deg, rgba(14,22,33,${dim * 0.2}) 30%, rgba(14,22,33,${Math.min(0.95, dim + 0.4)}) 100%)`
        : `linear-gradient(rgba(14,22,33,${dim * 0.6}), rgba(14,22,33,${dim * 0.25}) 45%, rgba(14,22,33,${dim + 0.2}))`}} />
    </AbsoluteFill>
  );
};

// ---------- type ----------
const Kicker: React.FC<{t: string; x?: number; y?: number; d?: number}> = ({t, x = 120, y = 120, d = 0}) => {
  const s = useS(); const p = ease(d, d + 0.5, s);
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 16, opacity: p}}>
      <div style={{width: 44 * p, height: 4, background: RED, borderRadius: 2}} />
      <div style={{fontFamily: BD, fontWeight: 700, fontSize: 26, letterSpacing: 6, color: SOFT, textTransform: 'uppercase'}}>{t}</div>
    </div>
  );
};

const Head: React.FC<{t: string; x?: number; y: number; size?: number; d?: number; w?: number; hi?: string[]; align?: 'left' | 'center'; c?: string; serif?: string[]}> = ({t, x = 120, y, size = 84, d = 0, w = 1400, hi = [], align = 'left', c = WHITE, serif = []}) => {
  const s = useS(); const words = t.split(' '); const st = (z: string) => z.replace(/[.,!?:;’']/g, ''); const H = hi.map(st), SR = serif.map(st);
  return (
    <div style={{position: 'absolute', left: align === 'center' ? 960 - w / 2 : x, top: y, width: w, textAlign: align, fontFamily: HG, fontWeight: 800, fontSize: size, lineHeight: 1.02, letterSpacing: -size * 0.025, color: c, textShadow: sh, textWrap: 'balance' as any}}>
      {words.map((wd, i) => {
        const p = ease(d + i * 0.05, d + i * 0.05 + 0.5, s); const bare = st(wd);
        const isS = SR.includes(bare);
        return (
          <span key={i} style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', marginRight: size * 0.22, paddingBottom: size * 0.08}}>
            <span style={{display: 'inline-block', transform: `translateY(${(1 - p) * 100}%)`, filter: `blur(${(1 - p) * 6}px)`, color: H.includes(bare) ? RED : undefined, fontFamily: isS ? IS : undefined, fontStyle: isS ? 'italic' : undefined, fontWeight: isS ? 400 : undefined, letterSpacing: isS ? 0 : undefined}}>{wd}</span>
          </span>
        );
      })}
    </div>
  );
};

const Body: React.FC<{t: string; x?: number; y: number; d?: number; size?: number; w?: number; c?: string; align?: 'left' | 'center'}> = ({t, x = 120, y, d = 0, size = 40, w = 1100, c = SOFT, align = 'left'}) => {
  const s = useS(); const p = ease(d, d + 0.6, s);
  return <div style={{position: 'absolute', left: align === 'center' ? 960 - w / 2 : x, top: y + (1 - p) * 18, width: w, opacity: p, textAlign: align, fontFamily: BD, fontWeight: 500, fontSize: size, lineHeight: 1.3, color: c, textShadow: sh}}>{t}</div>;
};

const Src: React.FC<{t: string; d?: number}> = ({t, d = 0.6}) => {
  const s = useS(); return <div style={{position: 'absolute', left: 120, bottom: 64, opacity: 0.6 * ease(d, d + 0.6, s), fontFamily: BD, fontWeight: 500, fontSize: 24, color: SOFT, letterSpacing: 0.5}}>Source: {t}</div>;
};

const Glass: React.FC<{x: number; y: number; w: number; h: number; d?: number; children?: React.ReactNode; pad?: number; accent?: string}> = ({x, y, w, h, d = 0, children, pad = 34, accent = RED}) => {
  const s = useS(); const p = ease(d, d + 0.55, s); const r = ease(d + 0.15, d + 0.6, s);
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - p) * 22, width: w, height: h, opacity: p, transform: `scale(${0.96 + 0.04 * p})`, transformOrigin: 'left center', borderRadius: 24, padding: pad, boxSizing: 'border-box', background: 'linear-gradient(160deg, rgba(30,44,68,.78), rgba(14,22,33,.86))', backdropFilter: 'blur(18px) saturate(140%)', border: '1px solid rgba(255,255,255,.12)', boxShadow: '0 24px 60px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.10)'}}>
      <div style={{position: 'absolute', left: 0, top: 26, height: (h - 52) * r, width: 4, borderRadius: 3, background: accent}} />
      {children}
    </div>
  );
};

const Count: React.FC<{to: number; d: number; dur?: number; dec?: number; pre?: string; suf?: string; from?: number}> = ({to, d, dur: du = 0.9, dec = 0, pre = '', suf = '', from = 0}) => {
  const s = useS(); const v = from + (to - from) * ease(d, d + du, s);
  return <span style={TN}>{pre}{v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec})}{suf}</span>;
};

const Stat: React.FC<{x: number; y: number; w?: number; d: number; to: number; dec?: number; pre?: string; suf?: string; label: string; size?: number; c?: string; from?: number}> = ({x, y, w = 640, d, to, dec = 0, pre = '', suf = '', label, size = 120, c = WHITE, from}) => {
  const s = useS(); const pulse = 1 + 0.02 * Math.max(0, 1 - Math.abs(s - (d + 1.05)) * 8);
  return (
    <Glass x={x} y={y} w={w} h={size + 110} d={d - 0.15}>
      <div style={{marginLeft: 14, fontFamily: MN, fontWeight: 700, fontSize: size, color: c, lineHeight: 1, letterSpacing: -size * 0.04, transform: `scale(${pulse})`, transformOrigin: 'left center', whiteSpace: 'nowrap'}}><Count to={to} d={d} dec={dec} pre={pre} suf={suf} from={from} /></div>
      <div style={{marginLeft: 14, marginTop: 16, fontFamily: BD, fontWeight: 700, fontSize: 28, letterSpacing: 2.5, color: ICE, textTransform: 'uppercase', opacity: ease(d + 0.1, d + 0.5, s)}}>{label}</div>
    </Glass>
  );
};

const Chip: React.FC<{x: number; y: number; d: number; t: string; c?: string; bg?: string; size?: number}> = ({x, y, d, t, c = WHITE, bg = RED, size = 32}) => {
  const s = useS(); const p = ease(d, d + 0.4, s);
  return <div style={{position: 'absolute', left: x, top: y, opacity: p, transform: `translateX(${(1 - p) * -24}px)`, padding: '12px 26px', borderRadius: 40, background: bg, color: c, fontFamily: BD, fontWeight: 700, fontSize: size, whiteSpace: 'nowrap'}}>{t}</div>;
};

// ---------- recurring structures ----------
const Chapter: React.FC<{n: string; t: string; ids: string[]; len: number; dir?: string}> = ({n, t, ids, len, dir}) => {
  const s = useS(); const r = ease(0.15, 0.75, s); const out = 1 - ease(2.6, 3.1, s, EI);
  return (
    <>
      <Bg ids={ids} len={len} dim={0.55 + 0.3 * out} side="dark" dir={dir} />
      <div style={{position: 'absolute', inset: 0, opacity: out}}>
        <div style={{position: 'absolute', left: 120, top: 360, fontFamily: MN, fontWeight: 700, fontSize: 40, color: RED, letterSpacing: 4, opacity: ease(0, 0.4, s)}}>CHAPTER {n}</div>
        <div style={{position: 'absolute', left: 120, top: 425, height: 4, width: 760 * r, background: RED}} />
        <Head t={t} y={460} size={128} d={0.25} />
      </div>
    </>
  );
};

const ChapterOver: React.FC<{n: string; t: string}> = ({n, t}) => {
  const s = useS(); const r = ease(0.15, 0.75, s); const out = 1 - ease(2.7, 3.2, s, EI);
  if (out <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: out, background: 'rgba(10,16,26,.86)'}}>
      <div style={{position: 'absolute', left: 120, top: 360, fontFamily: MN, fontWeight: 700, fontSize: 40, color: RED, letterSpacing: 4, opacity: ease(0, 0.4, s)}}>CHAPTER {n}</div>
      <div style={{position: 'absolute', left: 120, top: 425, height: 4, width: 760 * r, background: RED}} />
      <Head t={t} y={460} size={128} d={0.25} />
    </div>
  );
};

// document card (10-K rows) with rotateX settle, push-in and highlighter wipe
const DocCard: React.FC<{d: number; hiAt: number; rows: [string, string, string][]; hi: number}> = ({d, hiAt, rows, hi}) => {
  const s = useS(); const p = ease(d, d + 1.1, s); const z = 1 + 0.06 * ease(d + 1, d + 6, s, Easing.inOut(Easing.cubic)); const h = ease(hiAt, hiAt + 0.6, s);
  return (
    <div style={{position: 'absolute', left: 260, top: 150, width: 1400, perspective: 1200}}>
      <div style={{transform: `rotateX(${(1 - p) * 12}deg) translateY(${(1 - p) * 60}px) scale(${z})`, transformOrigin: '50% 30%', opacity: p, background: '#f4f1ea', borderRadius: 6, padding: '46px 60px', boxShadow: '0 40px 90px rgba(0,0,0,.5)', color: '#1b1b1b'}}>
        <div style={{fontFamily: BD, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: '#555'}}>FORM 10-K · FISCAL 2026 · CONSOLIDATED BALANCE SHEETS (IN MILLIONS)</div>
        <div style={{display: 'flex', justifyContent: 'flex-end', gap: 80, marginTop: 26, fontFamily: BD, fontWeight: 700, fontSize: 26, color: '#333', borderBottom: '2px solid #222', paddingBottom: 10}}><span>FY2026</span><span>FY2025</span></div>
        {rows.map(([a, b, c], k) => (
          <div key={k} style={{position: 'relative', display: 'flex', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #ccc', opacity: k === hi ? 1 : 1 - 0.5 * h}}>
            {k === hi && <div style={{position: 'absolute', left: -14, top: 4, bottom: 4, width: `calc(${h * 100}% + 28px)`, background: 'rgba(255,59,48,.30)', mixBlendMode: 'multiply', borderRadius: 4}} />}
            <div style={{flex: 1, fontFamily: BD, fontWeight: k === hi ? 700 : 500, fontSize: 32}}>{a}</div>
            <div style={{width: 160, textAlign: 'right', fontFamily: MN, fontWeight: 700, fontSize: 32, ...TN}}>{b}</div>
            <div style={{width: 180, textAlign: 'right', fontFamily: MN, fontWeight: 500, fontSize: 32, color: '#555', ...TN}}>{c}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Phone: React.FC<{x: number; y: number; d: number; children?: React.ReactNode; scale?: number}> = ({x, y, d, children, scale = 1}) => {
  const s = useS(); const p = ease(d, d + 0.7, s);
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - p) * 60, width: 420, height: 840, opacity: p, transform: `scale(${scale})`, transformOrigin: 'top left', borderRadius: 58, background: '#05080d', border: '3px solid rgba(255,255,255,.18)', boxShadow: '0 40px 100px rgba(0,0,0,.6)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 150, top: 16, width: 120, height: 32, borderRadius: 20, background: '#000'}} />
      <div style={{position: 'absolute', inset: 14, top: 64, borderRadius: 44, background: 'linear-gradient(180deg, #13203a, #0b1322)', overflow: 'hidden'}}>{children}</div>
    </div>
  );
};

// ---------- scenes ----------
type SC = React.FC<{i: number}>;
const L = (i: number) => dur(i);

const s0: SC = ({i}) => {
  const s = useS(); const t1 = kw(i, 'one', 1.6);
  return (<>
    <Bg ids={['6602062', '39681347']} len={L(i)} dim={0.5} side="left" />
    <Kicker t="Right now" d={0.1} />
    <Head t="Customers are lending one company" y={190} size={72} d={0.2} w={1000} />
    <Stat x={120} y={420} w={900} d={t1} to={1678700000} pre="$" label="Stored value card liability" size={104} />
    <Chip x={120} y={700} d={kw(i, 'interestfree', 3.6)} t="Interest-free" />
    <Src t="Starbucks FY2026 Form 10-K" d={t1 + 0.4} />
  </>);
};

const Row: React.FC<{y: number; d: number; label: string; a: boolean; b: boolean}> = ({y, d, label, a, b}) => {
  const s = useS(); const p = ease(d, d + 0.45, s);
  const mk = (ok: boolean) => <span style={{fontFamily: MN, fontWeight: 700, fontSize: 40, color: ok ? WHITE : RED}}>{ok ? 'Yes' : 'No'}</span>;
  return (
    <div style={{position: 'absolute', left: 120, top: y, width: 1680, display: 'flex', alignItems: 'center', opacity: p, transform: `translateY(${(1 - p) * 16}px)`, borderBottom: '1px solid rgba(255,255,255,.1)', paddingBottom: 18}}>
      <div style={{flex: 1, fontFamily: BD, fontWeight: 500, fontSize: 40, color: SOFT}}>{label}</div>
      <div style={{width: 360, textAlign: 'center'}}>{mk(a)}</div>
      <div style={{width: 360, textAlign: 'center'}}>{mk(b)}</div>
    </div>
  );
};
const s1: SC = ({i}) => {
  const s = useS();
  return (<>
    <Bg ids={['39060937', '5651775']} len={L(i)} dim={0.78} side="dark" />
    <Kicker t="Same deposit, different rules" d={0.1} />
    <div style={{position: 'absolute', left: 120, top: 250, width: 1680, display: 'flex', opacity: ease(0.3, 0.8, s)}}>
      <div style={{flex: 1}} />
      <div style={{width: 360, textAlign: 'center', fontFamily: HG, fontWeight: 800, fontSize: 52, color: WHITE}}>A bank</div>
      <div style={{width: 360, textAlign: 'center', fontFamily: HG, fontWeight: 800, fontSize: 52, color: RED}}>The coffee app</div>
    </div>
    <Row y={370} d={kw(i, 'interest', 4)} label="Pays you interest" a b={false} />
    <Row y={470} d={kw(i, 'insurance', 5.5)} label="Pays for federal deposit insurance" a b={false} />
    <Row y={570} d={kw(i, 'lending', 7)} label="Follows strict lending laws" a b={false} />
    <Row y={670} d={kw(i, 'star', 11)} label="What you get back" a={false} b={false} />
    <Chip x={120 + 1680 - 360 + 40} y={700} d={kw(i, 'star', 11)} t="A digital star" bg={WHITE} c={NAVY} />
  </>);
};

const s2: SC = ({i}) => {
  const s = useS(); const tb = kw(i, 'bank', 5.5); const out = ease(L(i) - 0.8, L(i), s, EI);
  return (<>
    <Bg ids={['4832152', '19276639']} len={L(i)} dim={0.45} side="full" />
    <Head t="Not a story about coffee beans or milk foam." y={260} size={64} d={0.2} w={1300} c={SOFT} />
    <div style={{opacity: 1 - out}}>
      <Head t="A bank that is not legally a bank." y={470} size={110} d={tb} w={1500} hi={['legally']} />
    </div>
    <div style={{position: 'absolute', left: 120, top: 760, fontFamily: MN, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: ICE, opacity: ease(tb + 1, tb + 1.6, s) * (1 - out)}}>MONEY MACHINE · EPISODE 02</div>
  </>);
};

// world dots (deterministic pseudo-map of light points)
const Dots: React.FC<{d: number; n?: number}> = ({d, n = 160}) => {
  const s = useS();
  return (<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    {Array.from({length: n}).map((_, k) => {
      const x = 900 + ((Math.sin(k * 12.9898) * 43758.5453) % 1 + 1) % 1 * 900; const y = 200 + ((Math.sin(k * 78.233) * 12345.678) % 1 + 1) % 1 * 620;
      const p = ease(d + k * 0.008, d + k * 0.008 + 0.3, s);
      return <circle key={k} cx={x} cy={y} r={3 + 2 * p} fill={k % 9 === 0 ? RED : WHITE} opacity={0.75 * p} />;
    })}
  </svg>);
};
const s3: SC = ({i}) => (<>
  <Bg ids={['2675509', '13882353', '29719125']} len={L(i)} dim={0.55} side="left" />
  <Kicker t="From the sidewalk" d={3.2} />
  <Head t="Roast beans. Pour drinks. Collect a markup." y={190} size={70} d={3.3} w={1000} />
  <Dots d={kw(i, 'fortyone', 7)} />
  <Stat x={120} y={420} w={640} d={kw(i, 'fortyone', 7)} to={41607} label="Coffeehouses" size={110} />
  <Stat x={120} y={680} w={640} d={kw(i, 'thirtyseven', 10)} to={37.9} dec={1} pre="$" suf="B" label="Net revenue · +2.1%" size={110} />
  <Src t="Starbucks FY2026 Form 10-K" d={kw(i, 'thirtyseven', 10)} />
  <ChapterOver n="01" t="The coffee shop illusion" />
</>);

const Donut: React.FC<{cx: number; cy: number; r: number; pct: number; d: number}> = ({cx, cy, r, pct, d}) => {
  const s = useS(); const p = ease(d, d + 1.2, s); const C = 2 * Math.PI * r;
  return (<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,.18)" strokeWidth={56} opacity={ease(d - 0.3, d, s)} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={RED} strokeWidth={56} strokeDasharray={C} strokeDashoffset={C * (1 - (pct / 100) * p)} transform={`rotate(-90 ${cx} ${cy})`} />
  </svg>);
};
const s4: SC = ({i}) => {
  const s = useS(); const d = 0.4;
  return (<>
    <Bg ids={['39515873', '39506490']} len={L(i)} dim={0.62} side="right" />
    <Donut cx={560} cy={520} r={230} pct={68} d={d} />
    <div style={{position: 'absolute', left: 330, top: 430, width: 460, textAlign: 'center', fontFamily: MN, fontWeight: 700, fontSize: 120, color: WHITE, opacity: ease(d, d + 0.5, s)}}><Count to={68} d={d} suf="%" /></div>
    <div style={{position: 'absolute', left: 330, top: 570, width: 460, textAlign: 'center', fontFamily: BD, fontWeight: 700, fontSize: 30, letterSpacing: 3, color: ICE, opacity: ease(d + 0.4, d + 0.9, s)}}>LICENSED</div>
    <div style={{position: 'absolute', left: 330, top: 800, width: 460, textAlign: 'center', fontFamily: BD, fontWeight: 500, fontSize: 34, color: SOFT, opacity: ease(d + 0.6, d + 1.1, s)}}><span style={{fontFamily: MN, fontWeight: 700, ...TN}}>32%</span> company-operated</div>
    <Glass x={1020} y={360} w={780} h={300} d={kw(i, 'china', 10)}>
      <div style={{marginLeft: 14, fontFamily: BD, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: ICE}}>FY2026</div>
      <div style={{marginLeft: 14, marginTop: 14, fontFamily: HG, fontWeight: 800, fontSize: 56, color: WHITE, lineHeight: 1.05}}>China business → licensed joint venture</div>
      <div style={{marginLeft: 14, marginTop: 16, fontFamily: BD, fontWeight: 500, fontSize: 32, color: SOFT}}>Less operating risk. Less real estate.</div>
    </Glass>
    <Src t="Starbucks FY2026 Form 10-K" d={1} />
  </>);
};

const s5: SC = ({i}) => (<>
  <Bg ids={['2849995', '5028622']} len={L(i)} dim={0.5} side="left" />
  <Head t="Shops are capital-intensive." y={260} size={64} d={0.2} w={1100} c={SOFT} />
  <Head t="So customers finance the company first." y={400} size={100} d={kw(i, 'customers', 3)} w={1150} hi={['first']} />
</>);

const ReloadBtn: React.FC<{x: number; y: number; v: string; on: number}> = ({x, y, v, on}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 110, height: 76, borderRadius: 18, border: `2px solid ${on > 0.5 ? RED : 'rgba(255,255,255,.25)'}`, background: on > 0.5 ? 'rgba(255,59,48,.25)' : 'rgba(255,255,255,.04)', transform: `scale(${1 - 0.06 * Math.sin(Math.PI * Math.min(1, on))})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MN, fontWeight: 700, fontSize: 32, color: WHITE}}>{v}</div>
);
const s6: SC = ({i}) => {
  const s = useS(); const tap = kw(i, 'twentyfive', 10);
  return (<>
    <Bg ids={['4109600', '8298005']} len={L(i)} dim={0.6} side="left" />
    <Kicker t="The app" d={3.2} />
    <Head t="Preload money before you order." y={190} size={84} d={3.3} w={900} />
    <Body t="You can still pay by card. The app keeps nudging you to load a balance." y={420} d={kw(i, 'nudges', 6)} w={820} />
    <Phone x={1240} y={120} d={3.4}>
      <div style={{position: 'absolute', left: 30, top: 50, fontFamily: BD, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: ICE}}>ADD MONEY</div>
      <div style={{position: 'absolute', left: 30, top: 100, fontFamily: MN, fontWeight: 700, fontSize: 72, color: WHITE}}><Count to={25} d={tap} dur={0.4} pre="$" dec={2} /></div>
      <ReloadBtn x={30} y={240} v="$10" on={0} />
      <ReloadBtn x={150} y={240} v="$25" on={ease(tap, tap + 0.3, s)} />
      <ReloadBtn x={270} y={240} v="$50" on={0} />
      <div style={{position: 'absolute', left: 30, right: 30, top: 600, height: 80, borderRadius: 40, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: BD, fontWeight: 700, fontSize: 30, color: WHITE, opacity: 0.6 + 0.4 * ease(tap, tap + 0.3, s)}}>Load balance</div>
    </Phone>
    <ChapterOver n="02" t="The shadow bank" />
  </>);
};

const s7: SC = ({i}) => {
  const s = useS(); const n = kw(i, 'transfers', 6); const p = ease(n, n + 0.6, s);
  return (<>
    <Bg ids={['7534330', '6755016']} len={L(i)} dim={0.55} side="right" />
    <Kicker t="Auto-reload" x={1060} d={0.1} />
    <Head t="Balance drops below $10. Another $25 goes in." x={1060} y={190} size={68} d={kw(i, 'below', 3)} w={760} hi={['$25']} />
    <div style={{position: 'absolute', left: 120, top: 220 + (1 - p) * -120, width: 760, opacity: p, borderRadius: 26, padding: '28px 34px', background: 'rgba(240,244,250,.94)', boxShadow: '0 30px 70px rgba(0,0,0,.45)'}}>
      <div style={{fontFamily: BD, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: '#5b6b82'}}>COFFEE APP · NOW</div>
      <div style={{marginTop: 10, fontFamily: BD, fontWeight: 700, fontSize: 44, color: NAVY}}>Reload successful: <span style={{fontFamily: MN, ...TN}}>$25.00</span></div>
    </div>
    <Body t="“I’m just buying next week’s coffee in advance.”" x={120} y={520} d={kw(i, 'tell', 9)} size={44} w={780} c={WHITE} />
  </>);
};

const s8: SC = ({i}) => {
  const s = useS(); const f = kw(i, 'float', 6);
  return (<>
    <Bg ids={['4319342', '8480244']} len={L(i)} dim={0.7} side="dark" />
    <Head t="A zero-cost loan from you to the company." y={250} size={80} d={kw(i, 'zerocost', 2.5)} w={1500} align="center" hi={['zero-cost']} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 520, textAlign: 'center', fontFamily: IS, fontStyle: 'italic', fontSize: 230, color: WHITE, opacity: ease(f, f + 0.6, s), transform: `translateY(${(1 - ease(f, f + 0.6, s)) * 30}px)`}}>float</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', fontFamily: BD, fontWeight: 500, fontSize: 36, color: ICE, opacity: ease(f + 0.5, f + 1, s)}}>money you hold that belongs to someone else</div>
  </>);
};

// Buffett float: premiums in → invested pool → claims out years later
const Node: React.FC<{x: number; y: number; d: number; t: string; sub?: string; w?: number; accent?: boolean}> = ({x, y, d, t, sub, w = 420, accent}) => {
  const s = useS(); const p = ease(d, d + 0.5, s);
  return (<div style={{position: 'absolute', left: x, top: y + (1 - p) * 20, width: w, opacity: p, padding: '26px 30px', borderRadius: 22, background: accent ? 'rgba(255,59,48,.16)' : 'rgba(255,255,255,.06)', border: `1.5px solid ${accent ? RED : 'rgba(255,255,255,.16)'}`, boxSizing: 'border-box'}}>
    <div style={{fontFamily: HG, fontWeight: 800, fontSize: 46, color: WHITE}}>{t}</div>
    {sub && <div style={{marginTop: 8, fontFamily: BD, fontWeight: 500, fontSize: 30, color: ICE}}>{sub}</div>}
  </div>);
};
const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; d: number}> = ({x1, y1, x2, y2, d}) => {
  const s = useS(); const p = ease(d, d + 0.5, s); const Lh = Math.hypot(x2 - x1, y2 - y1);
  return (<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={WHITE} strokeWidth={4} strokeDasharray={Lh} strokeDashoffset={Lh * (1 - p)} opacity={0.7} />
    <circle cx={x1 + (x2 - x1) * p} cy={y1 + (y2 - y1) * p} r={7} fill={RED} opacity={p > 0.02 && p < 0.99 ? 1 : 0} />
  </svg>);
};
const s9: SC = ({i}) => (<>
  <Slate />
  <Kicker t="Buffett’s float" d={0.1} />
  <Head t="Collect today. Pay years later." y={180} size={84} d={0.3} w={1400} />
  <Node x={120} y={470} d={kw(i, 'premiums', 5.5)} t="Premiums in" sub="today" />
  <Arrow x1={545} y1={540} x2={735} y2={540} d={kw(i, 'premiums', 5.5) + 0.4} />
  <Node x={740} y={470} d={kw(i, 'invests', 8.5)} t="Invested pool" sub="someone else’s money" accent />
  <Arrow x1={1165} y1={540} x2={1355} y2={540} d={kw(i, 'claims', 7) + 0.6} />
  <Node x={1360} y={470} d={kw(i, 'claims', 7)} t="Claims out" sub="years later" />
  <Chip x={740} y={720} d={kw(i, 'interest', 11)} t="No interest paid" />
</>);

const s10: SC = ({i}) => {
  const s = useS(); const c = kw(i, 'cup', 10);
  return (<>
    <Bg ids={['6769791', '6202068']} len={L(i)} dim={0.6} side="dark" />
    <Head t="Same float. Better terms." y={150} size={84} d={0.2} w={1400} align="center" />
    <Glass x={170} y={380} w={760} h={420} d={kw(i, 'insurer', 2.2)}>
      <div style={{marginLeft: 14, fontFamily: BD, fontWeight: 700, fontSize: 28, letterSpacing: 3, color: ICE}}>AN INSURER SETTLES IN</div>
      <div style={{marginLeft: 14, marginTop: 24, fontFamily: HG, fontWeight: 800, fontSize: 96, color: WHITE}}>Cash</div>
      <div style={{marginLeft: 14, marginTop: 10, fontFamily: BD, fontWeight: 500, fontSize: 34, color: SOFT}}>when an accident happens</div>
    </Glass>
    <Glass x={990} y={380} w={760} h={420} d={c}>
      <div style={{marginLeft: 14, fontFamily: BD, fontWeight: 700, fontSize: 28, letterSpacing: 3, color: ICE}}>THE COFFEE COMPANY SETTLES IN</div>
      <div style={{marginLeft: 14, marginTop: 24, fontFamily: HG, fontWeight: 800, fontSize: 96, color: RED}}>A paper cup</div>
      <div style={{marginLeft: 14, marginTop: 10, fontFamily: BD, fontWeight: 500, fontSize: 34, color: SOFT}}>water and roasted coffee grounds</div>
    </Glass>
    <div style={{opacity: ease(c, c + 0.4, s)}} />
  </>);
};

const s11: SC = ({i}) => (<>
  <Slate />
  <DocCard d={0.3} hiAt={kw(i, 'totaled', 10)} hi={1} rows={[
    ['Accrued payroll and benefits', '…', '…'],
    ['Stored value card liability and current portion of deferred revenue', '1,758.4', '1,840.6'],
    ['Other current liabilities', '…', '…'],
  ]} />
  <Src t="Starbucks FY2026 Form 10-K (filed November 2026)" d={1} />
</>);

const s12: SC = ({i}) => (<>
  <Bg ids={['30804767', '32017747']} len={L(i)} dim={0.55} side="left" />
  <Kicker t="Stored value cards + loyalty only" d={0.2} />
  <Stat x={120} y={260} w={1100} d={kw(i, 'billion', 7.5)} to={1678.7} dec={1} pre="$" suf="M" label="Customer cash on the balance sheet" size={170} />
  <Src t="Starbucks FY2026 Form 10-K" d={kw(i, 'billion', 7.5)} />
</>);

const Stamp: React.FC<{x: number; y: number; d: number; t: string; rot?: number; size?: number}> = ({x, y, d, t, rot = -6, size = 64}) => {
  const s = useS(); const p = ease(d, d + 0.3, s);
  return <div style={{position: 'absolute', left: x, top: y, opacity: p, transform: `rotate(${rot}deg) scale(${1.25 - 0.25 * p})`, transformOrigin: 'left top', border: `6px solid ${RED}`, borderRadius: 12, padding: '6px 26px', fontFamily: HG, fontWeight: 800, fontSize: size, letterSpacing: 3, color: RED, background: 'rgba(14,22,33,.55)', whiteSpace: 'nowrap'}}>{t}</div>;
};
const s13: SC = ({i}) => (<>
  <Bg ids={['31750573', '39060937']} len={L(i)} dim={0.75} side="dark" />
  <Node x={160} y={240} d={kw(i, 'commercial', 3)} t="Bank deposit" sub="Government steps in if the bank fails" w={760} />
  <Node x={1000} y={240} d={kw(i, 'starbucks', 7, 1)} t="App balance" sub="You become an unsecured creditor" w={760} accent />
  <Stamp x={1040} y={520} d={0.6} t="NOT FDIC-INSURED" />
  <Head t="A claim for caramel macchiatos." y={760} size={72} d={kw(i, 'electronic', 10)} w={1600} align="center" serif={['macchiatos.']} />
</>);

const s14: SC = ({i}) => {
  const s = useS(); const z = kw(i, 'zero', 9);
  return (<>
    <Bg ids={['6951297', '6326928']} len={L(i)} dim={0.7} side="left" />
    <Kicker t="What banks pay for deposits" d={0.1} />
    <Chip x={120} y={220} d={kw(i, 'advertising', 3)} t="Advertising" bg="rgba(255,255,255,.12)" />
    <Chip x={360} y={220} d={kw(i, 'branch', 4)} t="Branch networks" bg="rgba(255,255,255,.12)" />
    <Chip x={680} y={220} d={kw(i, 'interest', 5)} t="Interest" bg="rgba(255,255,255,.12)" />
    <div style={{position: 'absolute', left: 120, top: 360, fontFamily: MN, fontWeight: 700, fontSize: 300, letterSpacing: -12, color: RED, opacity: ease(z, z + 0.5, s), lineHeight: 1}}><Count to={0} from={4.5} d={z} dur={1} dec={2} suf="%" /></div>
    <Body t="interest paid on about $1.7 billion" y={720} d={z + 0.6} size={44} c={WHITE} />
  </>);
};

const s15: SC = ({i}) => {
  const s = useS(); const a = kw(i, 'fifteen', 9); const b = kw(i, 'fourteen', 17);
  const lvl = ease(a, b + 1.5, s, Easing.inOut(Easing.cubic));
  return (<>
    <Slate />
    <Kicker t="FY2026 · the closed loop" d={0.1} />
    <Head t="Money in. Money out. The pool stays." y={170} size={60} d={0.3} w={1400} />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={760} y={300} width={400} height={480} rx={30} fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.2)" strokeWidth={2} />
      <rect x={762} y={780 - 300 * lvl} width={396} height={300 * lvl} rx={26} fill={RED} opacity={0.35} />
      {Array.from({length: 18}).map((_, k) => { const t = (s * 0.9 + k / 18) % 1; return <circle key={k} cx={960 + 30 * Math.sin(k)} cy={140 + t * 220} r={6} fill={WHITE} opacity={ease(a, a + 0.5, s) * 0.8} />; })}
      {Array.from({length: 18}).map((_, k) => { const t = (s * 0.9 + k / 18) % 1; return <circle key={k} cx={960 + 30 * Math.cos(k)} cy={790 + t * 220} r={6} fill={ICE} opacity={ease(b, b + 0.5, s) * 0.8} />; })}
    </svg>
    <Stat x={120} y={300} w={600} d={a} to={15130.7} dec={1} pre="$" suf="M" label="Loaded & earned" size={84} />
    <Stat x={1200} y={560} w={600} d={b} to={14995.1} dec={1} pre="$" suf="M" label="Redeemed & recognized" size={84} />
    <div style={{position: 'absolute', left: 760, top: 640, width: 400, textAlign: 'center', fontFamily: BD, fontWeight: 700, fontSize: 30, letterSpacing: 3, color: WHITE, opacity: ease(b + 1, b + 1.5, s)}}>THE FLOAT</div>
    <Src t="Starbucks FY2026 Form 10-K, stored value card activity" d={a} />
  </>);
};

const s16: SC = ({i}) => {
  const s = useS(); const r = kw(i, 'reload', 8); const m = ease(r + 0.6, r + 1.4, s);
  return (<>
    <Bg ids={['5226464', '4109600']} len={L(i)} dim={0.65} side="dark" />
    <Head t="$15.1 billion through a coffee company’s payment system." y={140} size={72} d={0.2} w={1600} align="center" hi={['billion']} />
    {[0, 1, 2, 3, 4].map((k) => (
      <div key={k} style={{position: 'absolute', left: 300 + k * 270 + (960 - 120 - (300 + k * 270)) * m, top: 520, width: 240, height: 120, borderRadius: 18, border: '2px solid rgba(255,255,255,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MN, fontWeight: 700, fontSize: 40, color: WHITE, opacity: ease(r - 1.2 + k * 0.1, r - 0.8 + k * 0.1, s) * (1 - m)}}>$5</div>
    ))}
    <div style={{position: 'absolute', left: 760, top: 480, width: 400, height: 200, borderRadius: 26, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MN, fontWeight: 700, fontSize: 96, color: WHITE, opacity: m, transform: `scale(${0.9 + 0.1 * m})`}}>$25</div>
    <Body t="One reload replaces five card payments. The company holds the cash in between." y={760} d={r + 1.6} align="center" w={1300} />
  </>);
};

const s17: SC = ({i}) => (<>
  <Bg ids={['4074925', '29719125']} len={L(i)} dim={0.5} side="left" />
  <Head t="They will drink coffee again tomorrow." y={240} size={88} d={kw(i, 'drink', 5)} w={1000} />
  <Head t="So the pool refills itself." y={540} size={88} d={kw(i, 'selfreplenishing', 9)} w={1000} hi={['refills']} />
</>);

const s18: SC = ({i}) => {
  const s = useS(); const z = kw(i, 'zero', 9);
  return (<>
    <Bg ids={['854750', '4052733']} len={L(i)} dim={0.6} side="left" />
    <Kicker t="Every morning" d={0.1} />
    <div style={{position: 'absolute', left: 120, top: 250, fontFamily: MN, fontWeight: 700, fontSize: 180, letterSpacing: -6, color: WHITE, lineHeight: 1}}><Count to={1.7} d={0.3} dur={Math.max(1, z - 0.6)} dec={2} pre="$" suf="B" /></div>
    <div style={{position: 'absolute', left: 120, top: 460, height: 4, width: 900 * ease(z - 0.5, z, s), background: RED}} />
    <Chip x={120} y={520} d={z} t="Interest cost: $0" />
  </>);
};

const s19: SC = ({i}) => {
  const s = useS(); const dust = 0.3 + 0.7 * ease(1, 6, s);
  return (<>
    <Slate />
    <div style={{position: 'absolute', left: 1180, top: 330, width: 560, height: 350, borderRadius: 26, background: 'linear-gradient(140deg, #2a3a55, #142038)', transform: `rotate(-8deg) translateY(${(1 - ease(0, 1.2, s)) * 40}px)`, boxShadow: '0 40px 90px rgba(0,0,0,.6)', opacity: ease(0, 0.8, s)}}>
      <div style={{position: 'absolute', left: 40, top: 40, fontFamily: BD, fontWeight: 700, fontSize: 28, letterSpacing: 4, color: ICE}}>GIFT CARD</div>
      <div style={{position: 'absolute', left: 40, bottom: 40, fontFamily: MN, fontWeight: 700, fontSize: 44, color: WHITE}}>$ ? .??</div>
      <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: `rgba(160,150,130,${0.35 * dust})`, mixBlendMode: 'screen'}} />
    </div>
    <Head t="What happens to the money customers load and forget?" y={330} size={92} d={kw(i, 'what', 3)} w={980} hi={['forget?']} />
  </>);
};

const s20: SC = ({i}) => {
  const s = useS(); const b = kw(i, 'breakage', 3); const sh2 = 3.4;
  return (<>
    <Bg ids={['32971137', '8608578']} len={L(i)} dim={0.6} side="left" />
    {s >= sh2 && <>
      <div style={{position: 'absolute', left: 120, top: 230, fontFamily: IS, fontStyle: 'italic', fontSize: 170, color: WHITE, opacity: ease(sh2, sh2 + 0.6, s)}}>breakage</div>
      <div style={{position: 'absolute', left: 125, top: 430, fontFamily: MN, fontWeight: 500, fontSize: 30, color: ICE, opacity: ease(sh2 + 0.3, sh2 + 0.8, s)}}>/ˈbreɪkɪdʒ/ · noun · accounting</div>
      <Body t="Cash loaded onto gift cards or stored balances that is never redeemed." y={510} d={Math.max(b + 1, sh2 + 0.5)} size={46} w={1000} c={WHITE} />
      <Chip x={120} y={700} d={kw(i, 'profit', 15)} t="At scale: a profit engine" />
    </>}
    <ChapterOver n="03" t="The breakage machine" />
  </>);
};

const s21: SC = ({i}) => {
  const s = useS(); const t3 = kw(i, 'remaining', 5); const rec = kw(i, 'recognizes', 11);
  const pts = Array.from({length: 13}).map((_, m) => [700 + m * 85, 380 + 360 * (1 - Math.exp(-m / 4))]);
  const path = 'M' + pts.map(([x, y]) => `${x} ${y}`).join(' L');
  const Lp = 1400; const p = ease(t3 + 0.5, rec + 1, s, Easing.inOut(Easing.cubic));
  return (<>
    <Slate />
    <Kicker t="Example" d={0.1} />
    <div style={{position: 'absolute', left: 120, top: 200, fontFamily: BD, fontWeight: 500, fontSize: 40, color: SOFT, lineHeight: 1.7}}>
      <div style={{opacity: ease(0.2, 0.7, s)}}>Load <span style={{fontFamily: MN, fontWeight: 700, color: WHITE}}>$25.00</span></div>
      <div style={{opacity: ease(kw(i, 'spend', 2.5), kw(i, 'spend', 2.5) + 0.5, s)}}>Spend <span style={{fontFamily: MN, fontWeight: 700, color: WHITE}}>−$22.00</span></div>
      <div style={{opacity: ease(t3, t3 + 0.5, s)}}>Left <span style={{fontFamily: MN, fontWeight: 700, color: RED}}>$3.00</span></div>
    </div>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <line x1={700} y1={760} x2={1740} y2={760} stroke="rgba(255,255,255,.2)" strokeWidth={2} />
      <path d={path} fill="none" stroke={RED} strokeWidth={6} strokeDasharray={Lp} strokeDashoffset={Lp * (1 - p)} strokeLinecap="round" />
    </svg>
    <div style={{position: 'absolute', left: 700, top: 780, width: 1040, display: 'flex', justifyContent: 'space-between', fontFamily: MN, fontWeight: 500, fontSize: 26, color: ICE, opacity: ease(t3, t3 + 0.5, s)}}><span>Month 0</span><span>Month 12</span></div>
    <div style={{position: 'absolute', left: 1300, top: 330, fontFamily: BD, fontWeight: 700, fontSize: 30, letterSpacing: 2, color: WHITE, opacity: ease(rec, rec + 0.5, s)}}>RECOGNIZED AS REVENUE ↓</div>
  </>);
};

const Step: React.FC<{x: number; y: number; d: number; t: string; n: string}> = ({x, y, d, t, n}) => {
  const s = useS(); const p = ease(d, d + 0.5, s);
  return <div style={{position: 'absolute', left: x, top: y, width: 520, opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
    <div style={{fontFamily: MN, fontWeight: 700, fontSize: 30, color: RED}}>{n}</div>
    <div style={{marginTop: 8, fontFamily: HG, fontWeight: 800, fontSize: 50, color: WHITE, lineHeight: 1.05}}>{t}</div>
  </div>;
};
const s22: SC = ({i}) => (<>
  <Bg ids={['6615523', '8836122']} len={L(i)} dim={0.8} side="dark" />
  <Kicker t="Accounting standard ASC 606" d={0.1} />
  <Head t="It can’t pocket your balance the day you load it." y={180} size={70} d={0.3} w={1500} />
  <Step x={120} y={480} d={kw(i, 'expiration', 6)} n="01" t="No expiration dates in the U.S." />
  <Step x={700} y={480} d={kw(i, 'fees', 9)} n="02" t="No monthly fees on inactive cards" />
  <Step x={1280} y={480} d={kw(i, 'yours', 12)} n="03" t="Legally, the money stays yours" />
  <Src t="Starbucks FY2026 Form 10-K, revenue recognition note" d={1} />
</>);

const s23: SC = ({i}) => {
  const s = useS(); const e = kw(i, 'estimate', 13);
  return (<>
    <Bg ids={['1085656', '5028622']} len={L(i)} dim={0.75} side="dark" />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: 220}).map((_, k) => {
        const r1 = ((Math.sin(k * 91.7) * 4375.85) % 1 + 1) % 1, r2 = ((Math.sin(k * 17.3) * 9871.1) % 1 + 1) % 1;
        const t = ((s * 0.25 + r1) % 1); const x = 200 + t * 1500; const y = 540 + (r2 - 0.5) * 700 * (1 - t) ** 1.5;
        return <circle key={k} cx={x} cy={y} r={2.5} fill={t > 0.88 && k % 7 === 0 ? RED : WHITE} opacity={0.7 * ease(0.3, 1, s)} />;
      })}
    </svg>
    <Head t="Recognize breakage in proportion to how customers redeem." y={150} size={64} d={0.3} w={1500} />
    <Glass x={1180} y={620} w={620} h={220} d={e}>
      <div style={{marginLeft: 14, fontFamily: BD, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: ICE}}>MODEL OUTPUT</div>
      <div style={{marginLeft: 14, marginTop: 12, fontFamily: HG, fontWeight: 800, fontSize: 52, color: WHITE}}>% never redeemed</div>
    </Glass>
  </>);
};

const s24: SC = ({i}) => {
  const a = kw(i, 'hundred', 9, 1); const b = kw(i, 'twentyfour', 20);
  return (<>
    <Slate />
    <Kicker t="FY2026 breakage revenue" d={0.1} />
    <Stat x={120} y={240} w={540} d={a} to={198.2} dec={1} pre="$" suf="M" label="Company-operated" size={90} />
    <div style={{position: 'absolute', left: 690, top: 290, fontFamily: MN, fontWeight: 700, fontSize: 90, color: ICE}}>+</div>
    <Stat x={780} y={240} w={460} d={b} to={24.0} dec={1} pre="$" suf="M" label="Licensed" size={90} />
    <Stat x={120} y={560} w={1120} d={kw(i, 'twentytwo', 4)} to={222.2} dec={1} pre="$" suf="M" label="Total breakage revenue" size={170} />
    <Src t="Starbucks FY2026 Form 10-K" d={1} />
  </>);
};

const s25: SC = ({i}) => {
  const s = useS(); const base = 0.4; const costs = [['Beans', kw(i, 'beans', 8)], ['Cups', kw(i, 'cups', 9)], ['Freight', kw(i, 'freight', 10)], ['Labor', kw(i, 'baristas', 11)]] as [string, number][];
  const left = 1 - costs.reduce((acc, [, t]) => acc + 0.2 * ease(t, t + 0.5, s), 0); const bk = kw(i, 'drops', 13);
  return (<>
    <Slate />
    <Kicker t="Where each dollar goes" d={0.1} />
    <div style={{position: 'absolute', left: 120, top: 220, fontFamily: BD, fontWeight: 700, fontSize: 34, color: SOFT, opacity: ease(base, base + 0.5, s)}}>A coffee sale</div>
    <div style={{position: 'absolute', left: 120, top: 280, width: 1500, height: 90, borderRadius: 14, background: 'rgba(255,255,255,.08)', opacity: ease(base, base + 0.5, s)}}>
      <div style={{width: `${left * 100}%`, height: '100%', borderRadius: 14, background: ICE, opacity: 0.8}} />
    </div>
    <div style={{position: 'absolute', left: 120, top: 390, display: 'flex', gap: 18}}>{costs.map(([n, t]) => <div key={n} style={{opacity: ease(t, t + 0.4, s), padding: '8px 20px', borderRadius: 30, border: '1.5px solid rgba(255,255,255,.3)', fontFamily: BD, fontWeight: 700, fontSize: 28, color: SOFT}}>− {n}</div>)}</div>
    <div style={{position: 'absolute', left: 120, top: 560, fontFamily: BD, fontWeight: 700, fontSize: 34, color: WHITE, opacity: ease(0.6, 1.1, s)}}>Breakage revenue</div>
    <div style={{position: 'absolute', left: 120, top: 620, width: 1500 * ease(0.8, 1.8, s), height: 90, borderRadius: 14, background: RED}} />
    <Chip x={120} y={740} d={bk} t="Drops almost untouched to operating profit" bg={WHITE} c={NAVY} />
  </>);
};

const s26: SC = ({i}) => {
  const s = useS(); const bars: [string, number, string, number][] = [['FY2024', 207.6, '$187.6M + $20.0M', kw(i, 'trend', 6)], ['FY2025', 222.4, '$200.4M + $22.0M', kw(i, 'trend', 6) + 0.6], ['FY2026', 222.2, '$198.2M + $24.0M', kw(i, 'holding', 12)]];
  const tot = kw(i, 'six', 22);
  return (<>
    <Slate />
    <Kicker t="Breakage revenue, three fiscal years" d={0.1} />
    {bars.map(([y, v, sub, d], k) => { const p = ease(d, d + 1, s); const H = 440 * (v / 230); return (
      <div key={y} style={{position: 'absolute', left: 160 + k * 330, top: 260, width: 220, height: 560}}>
        <div style={{position: 'absolute', bottom: 80, width: 220, height: H * p, borderRadius: '12px 12px 0 0', background: k === 2 ? RED : 'rgba(159,179,207,.55)'}} />
        <div style={{position: 'absolute', bottom: 80 + H * p + 14, width: 220, textAlign: 'center', fontFamily: MN, fontWeight: 700, fontSize: 42, color: WHITE, opacity: ease(d + 0.6, d + 1, s), ...TN}}>${v.toFixed(1)}M</div>
        <div style={{position: 'absolute', bottom: 30, width: 220, textAlign: 'center', fontFamily: MN, fontWeight: 500, fontSize: 30, color: ICE}}>{y}</div>
        <div style={{position: 'absolute', bottom: -18, width: 220, textAlign: 'center', fontFamily: BD, fontWeight: 500, fontSize: 24, color: SOFT, opacity: 0.8 * ease(d + 0.6, d + 1, s)}}>{sub}</div>
      </div>); })}
    <Stat x={1180} y={360} w={620} d={tot} to={650} pre=">$" suf="M" label="3-year total (=$652.2M)" size={110} />
    <Src t="Starbucks FY2024–FY2026 Form 10-K filings" d={1} />
  </>);
};

const s27: SC = ({i}) => {
  const s = useS();
  return (<>
    <Bg ids={['8298005', '29719125']} len={L(i)} dim={0.6} side="left" />
    <Head t="Why lend a corporation your money at zero interest?" y={300} size={84} d={3.3} w={1100} hi={['zero']} />
    <ChapterOver n="04" t="The loyalty loop" />
  </>);
};

const s28: SC = ({i}) => (<>
  <Bg ids={['2849945', '6602062']} len={L(i)} dim={0.6} side="left" />
  <Kicker t="Q4 FY2026 · record" d={0.2} />
  <Dots d={kw(i, 'thirtysix', 7)} n={220} />
  <Stat x={120} y={300} w={760} d={kw(i, 'thirtysix', 7)} to={36} suf="M" label="90-day active U.S. Rewards members" size={170} />
  <Src t="Starbucks Q4 FY2026 earnings release" d={kw(i, 'thirtysix', 7)} />
</>);

const s29: SC = ({i}) => {
  const s = useS(); const st = kw(i, 'stars', 9);
  return (<>
    <Bg ids={['11251879', '8849051']} len={L(i)} dim={0.6} side="left" />
    <Head t="Caffeine, turned into a game." y={220} size={92} d={0.3} w={900} hi={['game.']} />
    {['Earn stars', 'Personal challenges', 'Milestones', 'Bonus offers'].map((t, k) => <Chip key={t} x={120} y={460 + k * 92} d={st + k * 0.9} t={t} bg="rgba(255,255,255,.12)" />)}
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: 14}).map((_, k) => { const t0 = st + k * 0.35; const p = ease(t0, t0 + 0.9, s, Easing.in(Easing.quad)); const x = 1350 + ((k * 73) % 260); return <text key={k} x={x} y={200 + p * 520} fontSize={48} fill={k % 4 === 0 ? RED : WHITE} opacity={p > 0 && p < 1 ? 1 : p >= 1 ? 0.9 : 0} textAnchor="middle">★</text>; })}
      <path d="M1300 640 L1300 860 Q1300 900 1340 900 L1640 900 Q1680 900 1680 860 L1680 640" fill="none" stroke="rgba(255,255,255,.5)" strokeWidth={4} opacity={ease(st - 0.5, st, s)} />
    </svg>
  </>);
};

const s30: SC = ({i}) => {
  const s = useS(); const d = kw(i, 'january', 0.5);
  return (<>
    <Slate />
    <Kicker t="Timeline" d={0.1} />
    <div style={{position: 'absolute', left: 120, top: 330, height: 4, width: 1680 * ease(d, d + 1.2, s), background: 'rgba(255,255,255,.3)'}} />
    <div style={{position: 'absolute', left: 520, top: 310, width: 44, height: 44, borderRadius: 22, background: RED, opacity: ease(d + 0.5, d + 0.8, s)}} />
    <div style={{position: 'absolute', left: 440, top: 200, fontFamily: MN, fontWeight: 700, fontSize: 40, color: WHITE, opacity: ease(d + 0.5, d + 1, s)}}>January 2026</div>
    <Head t="New loyalty tiers." y={400} x={440} size={96} d={d + 0.8} w={1200} />
    {['Tier 1', 'Tier 2', 'Tier 3'].map((t, k) => <Glass key={t} x={440 + k * 420} y={600} w={380} h={200} d={kw(i, 'milestones', 5) + k * 0.4}>
      <div style={{marginLeft: 14, fontFamily: MN, fontWeight: 700, fontSize: 30, color: k === 2 ? RED : ICE}}>{t}</div>
      <div style={{marginLeft: 14, marginTop: 12, fontFamily: HG, fontWeight: 800, fontSize: 40, color: WHITE}}>{['Fresh milestones', 'Targeted offers', 'Stay in the app'][k]}</div>
    </Glass>)}
  </>);
};

const s31: SC = ({i}) => {
  const s = useS(); const t = kw(i, 'preloaded', 5); const f = ease(t - 0.4, t + 0.6, s);
  return (<>
    <Slate />
    <Head t="Away from cash and cards. Toward a preloaded balance." y={170} size={72} d={0.2} w={1500} align="center" hi={['preloaded']} />
    {['Cash', 'Card'].map((n, k) => <div key={n} style={{position: 'absolute', left: 420 + k * 420, top: 470, width: 340, height: 220, borderRadius: 24, border: '2px solid rgba(255,255,255,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HG, fontWeight: 800, fontSize: 64, color: SOFT, opacity: ease(0.6 + k * 0.2, 1 + k * 0.2, s) * (1 - f), transform: `scale(${1 - 0.15 * f})`}}>{n}</div>)}
    <div style={{position: 'absolute', left: 1260, top: 440 - 30 * (1 - f), width: 420, height: 280, borderRadius: 28, background: RED, opacity: f, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: BD, fontWeight: 700, fontSize: 28, letterSpacing: 3, color: WHITE}}>APP BALANCE</div>
      <div style={{fontFamily: MN, fontWeight: 700, fontSize: 80, color: WHITE}}>$50.00</div>
    </div>
  </>);
};

const s32: SC = ({i}) => {
  const s = useS(); const t = kw(i, 'exchange', 4); const tilt = -10 * ease(t + 0.5, t + 2, s, Easing.inOut(Easing.cubic));
  return (<>
    <Bg ids={['7488713', '4374541']} len={L(i)} dim={0.7} side="dark" />
    <Head t="You get a free pastry. They get your liquidity." y={150} size={72} d={0.2} w={1500} align="center" hi={['liquidity.']} />
    <div style={{position: 'absolute', left: 960, top: 520, width: 1000, height: 6, marginLeft: -500, background: WHITE, transform: `rotate(${tilt}deg)`, opacity: ease(t, t + 0.5, s)}}>
      <div style={{position: 'absolute', left: 20, top: -150, width: 300, textAlign: 'center', fontFamily: BD, fontWeight: 700, fontSize: 34, color: SOFT}}>Free drinks &amp; upgrades</div>
      <div style={{position: 'absolute', right: 20, top: -150, width: 320, textAlign: 'center', fontFamily: BD, fontWeight: 700, fontSize: 34, color: RED}}><span style={{fontFamily: MN}}>$25–$50</span> locked in an app</div>
    </div>
    <div style={{position: 'absolute', left: 930, top: 526, width: 0, height: 0, borderLeft: '30px solid transparent', borderRight: '30px solid transparent', borderBottom: `60px solid ${ICE}`, opacity: ease(t, t + 0.5, s)}} />
    <Body t="Out of an interest-earning bank account. Into balance that only buys high-margin coffee." y={760} d={kw(i, 'locking', 14)} align="center" w={1400} />
  </>);
};

const s33: SC = ({i}) => {
  const s = useS(); const c = kw(i, 'seven', 4); const b = kw(i, 'preloaded', 9);
  return (<>
    <Bg ids={['6326929', '5466769']} len={L(i)} dim={0.72} side="dark" />
    <Kicker t="The pain of paying" d={0.1} />
    <Glass x={170} y={260} w={760} h={460} d={c}>
      <div style={{marginLeft: 14, fontFamily: MN, fontWeight: 700, fontSize: 120, color: WHITE}}>$7.00</div>
      <div style={{marginLeft: 14, marginTop: 6, fontFamily: BD, fontWeight: 700, fontSize: 32, letterSpacing: 3, color: ICE}}>HANDED OVER IN CASH</div>
      <div style={{marginLeft: 14, marginTop: 40, fontFamily: HG, fontWeight: 800, fontSize: 64, color: RED}}>You feel it.</div>
    </Glass>
    <Glass x={990} y={260} w={760} h={460} d={b} accent={WHITE}>
      <div style={{marginLeft: 14, fontFamily: MN, fontWeight: 700, fontSize: 120, color: WHITE}}>1 sec</div>
      <div style={{marginLeft: 14, marginTop: 6, fontFamily: BD, fontWeight: 700, fontSize: 32, letterSpacing: 3, color: ICE}}>PAID FROM A PRELOADED BALANCE</div>
      <div style={{marginLeft: 14, marginTop: 40, fontFamily: HG, fontWeight: 800, fontSize: 64, color: WHITE}}>You don’t.</div>
    </Glass>
    <Body t="The money felt spent when you reloaded." y={800} d={kw(i, 'felt', 15)} align="center" w={1400} c={WHITE} size={44} />
  </>);
};

const s34: SC = ({i}) => {
  const s = useS(); const t = kw(i, 'tap', 1.2); const bal = kw(i, 'balance', 2.5); const st = kw(i, 'stars', 3.6); const ok = ease(t, t + 0.4, s);
  return (<>
    <Bg ids={['5226464', '6755016']} len={L(i)} dim={0.6} side="left" />
    <Phone x={160} y={120} d={0}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 160, display: 'flex', justifyContent: 'center'}}>
        <svg width={200} height={200} style={{opacity: ok}}><circle cx={100} cy={100} r={86} fill="none" stroke={OK} strokeWidth={10} /><path d="M60 102 L90 132 L144 74" stroke={OK} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={140} strokeDashoffset={140 * (1 - ease(t + 0.2, t + 0.6, s))} /></svg>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 390, textAlign: 'center', fontFamily: BD, fontWeight: 700, fontSize: 34, color: WHITE, opacity: ok}}>Payment accepted</div>
      <div style={{position: 'absolute', left: 30, right: 30, top: 500, display: 'flex', justifyContent: 'space-between', fontFamily: MN, fontWeight: 700, fontSize: 36, color: WHITE}}>
        <span><Count to={18.0} from={25} d={bal} dur={0.8} dec={2} pre="$" /></span>
        <span style={{color: RED}}>★ <Count to={128} from={114} d={st} dur={0.8} /></span>
      </div>
    </Phone>
    <Head t="You walk away feeling like you spent nothing." x={800} y={360} size={84} d={kw(i, 'walk', 5)} w={1000} hi={['nothing.']} />
  </>);
};

const s35: SC = ({i}) => {
  const s = useS();
  return (<>
    <Bg ids={['41054339', '19537505']} len={L(i)} dim={0.6} side="left" dir="money" />
    {<>
      <Kicker t="Episode 01 · Costco" d={3.3} />
      <Head t="Not a warehouse club. A membership company." y={200} size={84} d={kw(i, 'membership', 7)} w={1000} hi={['membership']} />
      <Body t="Bulk groceries are the low-margin delivery vehicle." y={460} d={kw(i, 'bulk', 9)} w={900} />
    </>}
    <ChapterOver n="05" t="The fintech in a green apron" />
  </>);
};

const Col: React.FC<{x: number; d: number; title: string; rows: string[]; accent?: boolean}> = ({x, d, title, rows, accent}) => (
  <Glass x={x} y={300} w={760} h={480} d={d} accent={accent ? RED : WHITE}>
    <div style={{marginLeft: 14, fontFamily: HG, fontWeight: 800, fontSize: 56, color: accent ? RED : WHITE}}>{title}</div>
    {rows.map((r, k) => <div key={r} style={{marginLeft: 14, marginTop: 28, fontFamily: BD, fontWeight: 500, fontSize: 38, color: SOFT}}>— {r}</div>)}
  </Glass>
);
const s36: SC = ({i}) => (<>
  <Slate />
  <Head t="Same philosophy." y={130} size={84} d={0.2} w={1500} align="center" />
  <Col x={170} d={kw(i, 'costco', 3)} title="Membership card" rows={['Customer pays up front', 'Store is the acquisition engine', 'Profit comes from the card']} />
  <Col x={990} d={kw(i, 'preloaded', 6)} title="Preloaded wallet" rows={['Customer pays up front', 'Store is the acquisition engine', 'Profit from float + breakage']} accent />
</>);

const s37: SC = ({i}) => (<>
  <Bg ids={['6769788', '7174271']} len={L(i)} dim={0.5} side="left" />
  <Head t="Traditional retail metrics miss half the story." y={220} size={64} d={0.2} w={1000} c={SOFT} />
  <Head t="A consumer fintech platform in a green apron." y={420} size={100} d={kw(i, 'consumer', 8)} w={1050} hi={['fintech']} />
</>);

const s38: SC = ({i}) => {
  const s = useS(); const b = kw(i, 'money', 1.8);
  return (<>
    <AbsoluteFill style={{background: '#06090f'}} />
    <Head t="The coffee is the bait." y={330} size={110} d={0.1} w={1600} align="center" c={SOFT} />
    <Head t="The money machine is the bank." y={500} size={110} d={b} w={1600} align="center" hi={['bank.']} />
    <AbsoluteFill style={{background: '#000', opacity: ease(L(i) - 0.7, L(i), s, EI)}} />
  </>);
};

const s39: SC = ({i}) => (<>
  <Bg ids={['19276639', '6615304']} len={L(i)} dim={0.55} side="left" />
  <Kicker t="Next episode" d={0.1} />
  <Head t="McDonald’s doesn’t make its billions flipping burgers." y={200} size={80} d={kw(i, 'mcdonalds', 2)} w={1100} />
  <Head t="It may be one of the biggest real estate businesses on earth." y={520} size={56} d={kw(i, 'real', 7)} w={1000} c={SOFT} hi={['real', 'estate']} />
</>);

const s40: SC = ({i}) => {
  const s = useS();
  return (<>
    <Slate />
    <div style={{position: 'absolute', left: 120, top: 200, fontFamily: HG, fontWeight: 800, fontSize: 110, color: WHITE, opacity: ease(0.1, 0.6, s)}}>Money Machine</div>
    <div style={{position: 'absolute', left: 124, top: 330, fontFamily: MN, fontWeight: 500, fontSize: 34, color: ICE, opacity: ease(0.3, 0.8, s)}}>@MoneyMachineDecoded</div>
    <Chip x={120} y={430} d={kw(i, 'subscribe', 0.3)} t="Subscribe" size={40} />
    <Body t="Which company should we decode next? Tell us in the comments." y={560} d={kw(i, 'comment', 5)} w={800} />
    <div style={{position: 'absolute', left: 1060, top: 200, width: 740, height: 416, borderRadius: 20, border: '2px dashed rgba(255,255,255,.25)', opacity: ease(0.4, 0.9, s)}} />
  </>);
};

const s41: SC = () => {
  const s = useS();
  return (<>
    <Slate />
    <div style={{position: 'absolute', left: 120, top: 120, fontFamily: HG, fontWeight: 800, fontSize: 72, color: WHITE, opacity: ease(0.2, 0.8, s)}}>Keep decoding</div>
    {[0, 1].map((k) => <div key={k} style={{position: 'absolute', left: 120 + k * 880, top: 300, width: 800, height: 450, borderRadius: 20, border: '2px solid rgba(255,255,255,.18)', background: 'rgba(255,255,255,.03)', opacity: ease(0.4 + k * 0.2, 0.9 + k * 0.2, s)}} />)}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 90, textAlign: 'center', fontFamily: BD, fontWeight: 500, fontSize: 36, color: SOFT, opacity: ease(0.2, 0.8, s)}}>Not financial advice. Educational content only.</div>
  </>);
};

const SC_LIST: SC[] = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25, s26, s27, s28, s29, s30, s31, s32, s33, s34, s35, s36, s37, s38, s39, s40, s41];

export const Ep02: React.FC = () => (
  <AbsoluteFill style={{background: NAVY}}>
    <Fonts />
    {SC_LIST.map((Sc, i) => {
      const from = Math.round(P[i] * FPS); const to = Math.round((i + 1 < P.length ? P[i + 1] : END_ALL) * FPS);
      return <Sequence key={i} from={from} durationInFrames={Math.max(1, to - from)}><Sc i={i} /></Sequence>;
    })}
    <Grain />
  </AbsoluteFill>
);
