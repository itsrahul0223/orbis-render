import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, Easing} from 'remotion';
import {FPS, CD, SW, ease, useS, FontLoader, Scenes, Grain} from './kit';

// ===== Money Machine · Ep 01 · Costco "It's not the food". 1920x1080 @30.
// Palette: navy / white / red. Scene starts = sentence starts from Scribe timings (gen yJOwtusiO0P7bERl4WfL).
export const NAVY = '#0E1621', NAVY2 = '#16233a', NAVY3 = '#22324f', WHITE = '#FFFFFF', RED = '#FF3B30', ICE = '#9fb3cf', SOFT = '#dfe6f1', OK = '#3ad07a';
const ST = [0, 15.68, 34.88, 54.8, 76.88, 104.8, 118.48, 134.32, 159.24, 177.28, 207.64];
const END = 222;
export const MONEY_TOTAL = Math.round(END * FPS);
const sec = (s: number) => Math.round(s * FPS);
const sh = '0 6px 30px rgba(0,0,0,.6)';

// ---------- primitives ----------
type ClipT = [string, number, number?];
const Clips: React.FC<{list: ClipT[]; dim?: number; side?: 'left' | 'full' | 'dark' | 'right'}> = ({list, dim = 0.55, side = 'left'}) => {
  const f = useCurrentFrame();
  let at = 0; const xf = 10;
  return (
    <AbsoluteFill style={{background: NAVY}}>
      {list.map(([id, d, off = 0], k) => {
        const from = Math.round(at * FPS); const len = Math.round(d * FPS) + xf; at += d;
        if (f < from - 2 || f > from + len + 2) return null;
        const lf = f - from; const z = 1.03 + 0.09 * Math.min(1, lf / len);
        const op = k === 0 ? 1 : Math.min(1, lf / xf);
        return (
          <Sequence key={k} from={from} durationInFrames={len}>
            <AbsoluteFill style={{opacity: op, transform: `scale(${z}) translateX(${(k % 2 ? -1 : 1) * 14 * Math.min(1, lf / len)}px)`}}>
              <OffthreadVideo src={staticFile(`money/c${id}.mp4`)} startFrom={Math.round(off * FPS)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(.85) contrast(1.08) brightness(.95)'}} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
      <AbsoluteFill style={{background: side === 'left'
        ? `linear-gradient(90deg, rgba(14,22,33,${Math.min(0.96, dim + 0.38)}) 0%, rgba(14,22,33,${dim}) 50%, rgba(14,22,33,${dim * 0.35}) 100%)`
        : side === 'right' ? `linear-gradient(270deg, rgba(14,22,33,${Math.min(0.96, dim + 0.38)}) 0%, rgba(14,22,33,${dim}) 50%, rgba(14,22,33,${dim * 0.35}) 100%)`
        : side === 'dark' ? `rgba(14,22,33,${dim})`
        : `linear-gradient(rgba(14,22,33,${dim * 0.7}), rgba(14,22,33,${dim * 0.3}) 45%, rgba(14,22,33,${dim + 0.25}))`}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(14,22,33,.0) 70%, rgba(14,22,33,.55))'}} />
      <Grain />
    </AbsoluteFill>
  );
};

const Kicker: React.FC<{t: string; x?: number; y?: number; d?: number}> = ({t, x = 110, y = 150, d = 0}) => {
  const s = useS(); const p = ease(d, d + 0.6, s);
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 16, opacity: p}}>
      <div style={{width: 46 * p, height: 5, background: RED, borderRadius: 3}} />
      <div style={{fontFamily: SW, fontWeight: 700, fontSize: 24, letterSpacing: 7, color: SOFT, textShadow: sh}}>{t}</div>
    </div>
  );
};

// word-by-word headline reveal
const Head: React.FC<{t: string; x: number; y: number; size?: number; c?: string; d?: number; w?: number; stagger?: number; weight?: number; hi?: string[]; align?: 'left' | 'center'}> = ({t, x, y, size = 72, c = WHITE, d = 0, w = 1500, stagger = 0.06, weight = 700, hi = [], align = 'left'}) => {
  const s = useS();
  const words = t.split(' ');
  return (
    <div style={{position: 'absolute', left: align === 'center' ? x - w / 2 : x, top: y, width: w, textAlign: align, fontFamily: CD, fontWeight: weight, fontSize: size, lineHeight: 1.08, color: c, textShadow: sh}}>
      {words.map((wd, i) => {
        const p = ease(d + i * stagger, d + i * stagger + 0.55, s);
        const isHi = hi.includes(wd.replace(/[.,!?]/g, ''));
        return <span key={i} style={{display: 'inline-block', marginRight: size * 0.24, opacity: p, transform: `translateY(${(1 - p) * size * 0.45}px)`, filter: `blur(${(1 - p) * 6}px)`, color: isHi ? RED : undefined}}>{wd}</span>;
      })}
    </div>
  );
};

const Glass: React.FC<{x: number; y: number; w: number; h: number; d?: number; accent?: string; children?: React.ReactNode; pad?: number}> = ({x, y, w, h, d = 0, accent = RED, children, pad = 28}) => {
  const s = useS(); const p = ease(d, d + 0.6, s, Easing.out(Easing.back(1.2)));
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - p) * 36, width: w, height: h, opacity: Math.min(1, p), transform: `scale(${0.94 + 0.06 * Math.min(1, p)})`, transformOrigin: 'left center', borderRadius: 22, padding: pad, boxSizing: 'border-box', background: 'linear-gradient(150deg, rgba(28,42,66,.92), rgba(14,22,33,.94))', border: '1.5px solid rgba(255,255,255,.12)', boxShadow: `0 24px 60px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.08)`}}>
      <div style={{position: 'absolute', left: 0, top: 24, bottom: 24, width: 5, borderRadius: 4, background: accent, boxShadow: `0 0 18px ${accent}`}} />
      {children}
    </div>
  );
};

const Count: React.FC<{to: number; d: number; dur?: number; dec?: number; pre?: string; suf?: string}> = ({to, d, dur = 1.4, dec = 0, pre = '', suf = ''}) => {
  const s = useS(); const v = to * ease(d, d + dur, s, Easing.out(Easing.cubic));
  return <>{pre}{v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec})}{suf}</>;
};

const BigStat: React.FC<{x: number; y: number; w?: number; d: number; to: number; dec?: number; pre?: string; suf?: string; label: string; c?: string; size?: number; accent?: string}> = ({x, y, w = 560, d, to, dec = 0, pre = '', suf = '', label, c = WHITE, size = 110, accent = RED}) => (
  <Glass x={x} y={y} w={w} h={size + 100} d={d} accent={accent}>
    <div style={{marginLeft: 16, fontFamily: CD, fontWeight: 700, fontSize: size, color: c, lineHeight: 1, letterSpacing: -1}}><Count to={to} d={d + 0.15} dec={dec} pre={pre} suf={suf} /></div>
    <div style={{marginLeft: 16, marginTop: 12, fontFamily: SW, fontWeight: 600, fontSize: 24, letterSpacing: 3, color: ICE}}>{label}</div>
  </Glass>
);

const Pill: React.FC<{x: number; y: number; d: number; t: string; c?: string; bg?: string; size?: number}> = ({x, y, d, t, c = WHITE, bg = RED, size = 34}) => {
  const s = useS(); const p = ease(d, d + 0.45, s, Easing.out(Easing.back(1.8)));
  return <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.5), transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: 'left center', padding: '14px 28px', borderRadius: 60, background: bg, color: c, fontFamily: CD, fontWeight: 700, fontSize: size, letterSpacing: 1, boxShadow: `0 12px 34px ${bg === RED ? 'rgba(255,59,48,.45)' : 'rgba(0,0,0,.5)'}`, whiteSpace: 'nowrap'}}>{t}</div>;
};

const Stamp: React.FC<{x: number; y: number; d: number; t: string; c?: string; size?: number; rot?: number}> = ({x, y, d, t, c = RED, size = 80, rot = -7}) => {
  const s = useS(); const p = ease(d, d + 0.32, s, Easing.out(Easing.back(2.4))); const o = ease(d, d + 0.1, s);
  return <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `rotate(${rot}deg) scale(${2 - p})`, transformOrigin: 'left top', border: `7px solid ${c}`, borderRadius: 14, padding: '4px 24px', fontFamily: CD, fontWeight: 700, fontSize: size, letterSpacing: 5, color: c, background: 'rgba(14,22,33,.6)', boxShadow: `0 0 40px ${c}44`, whiteSpace: 'nowrap'}}>{t}</div>;
};

// horizontal bar with label and value, animates width
const Bar: React.FC<{x: number; y: number; w: number; frac: number; d: number; label: string; val: string; c?: string; h?: number; ghost?: boolean}> = ({x, y, w, frac, d, label, val, c = RED, h = 64, ghost = false}) => {
  const s = useS(); const p = ease(d, d + 1.2, s, Easing.out(Easing.cubic)); const o = ease(d - 0.2, d + 0.3, s);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o * (ghost ? 0.55 : 1)}}>
      <div style={{fontFamily: CD, fontWeight: 600, fontSize: 34, color: SOFT, marginBottom: 10, textShadow: sh}}>{label}</div>
      <div style={{position: 'relative', height: h, borderRadius: 12, background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.08)'}}>
        <div style={{width: `${frac * p * 100}%`, height: '100%', borderRadius: 12, background: ghost ? 'transparent' : `linear-gradient(90deg, ${c}cc, ${c})`, border: ghost ? `3px dashed ${c}` : 'none', boxSizing: 'border-box', boxShadow: ghost ? 'none' : `0 0 26px ${c}66`}} />
        <div style={{position: 'absolute', left: `calc(${frac * p * 100}% + 18px)`, top: 0, height: h, display: 'flex', alignItems: 'center', fontFamily: CD, fontWeight: 700, fontSize: h * 0.72, color: c === RED ? WHITE : c}}>{val}</div>
      </div>
    </div>
  );
};

const Ring: React.FC<{cx: number; cy: number; r: number; pct: number; d: number; label: string; c?: string}> = ({cx, cy, r, pct, d, label, c = RED}) => {
  const s = useS(); const p = ease(d, d + 1.6, s, Easing.inOut(Easing.cubic)); const L = 2 * Math.PI * r; const o = ease(d - 0.2, d + 0.3, s);
  return (
    <svg width={r * 2 + 80} height={r * 2 + 130} style={{position: 'absolute', left: cx - r - 40, top: cy - r - 40, overflow: 'visible', opacity: o}}>
      <circle cx={r + 40} cy={r + 40} r={r} fill="rgba(14,22,33,.7)" stroke="rgba(255,255,255,.1)" strokeWidth={30} />
      <circle cx={r + 40} cy={r + 40} r={r} fill="none" stroke={c} strokeWidth={30} strokeDasharray={L} strokeDashoffset={L * (1 - (pct / 100) * p)} transform={`rotate(-90 ${r + 40} ${r + 40})`} strokeLinecap="round" style={{filter: `drop-shadow(0 0 14px ${c}aa)`}} />
      <text x={r + 40} y={r + 40 + r * 0.16} textAnchor="middle" fontFamily={CD} fontWeight={700} fontSize={r * 0.46} fill={WHITE}>{(pct * p).toFixed(1)}%</text>
      <text x={r + 40} y={r * 2 + 125} textAnchor="middle" fontFamily={SW} fontWeight={700} fontSize={26} letterSpacing={3} fill={SOFT}>{label}</text>
    </svg>
  );
};

const Strike: React.FC<{x: number; y: number; d: number; from: string; to: string; label: string; d2: number}> = ({x, y, d, from, to, label, d2}) => {
  const s = useS(); const o = ease(d, d + 0.4, s); const st = ease(d2 - 0.1, d2 + 0.3, s); const n = ease(d2, d2 + 0.5, s, Easing.out(Easing.back(2)));
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      <div style={{fontFamily: SW, fontWeight: 700, fontSize: 26, letterSpacing: 4, color: ICE, marginBottom: 6}}>{label}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 34}}>
        <div style={{position: 'relative', fontFamily: CD, fontWeight: 700, fontSize: 104, color: SOFT, opacity: 1 - 0.45 * st}}>
          {from}
          <div style={{position: 'absolute', left: -6, top: '52%', height: 8, width: `calc(${st * 100}% + 12px)`, background: RED, borderRadius: 4, transform: 'rotate(-6deg)'}} />
        </div>
        <svg width={70} height={40} style={{opacity: n}}><path d="M2 20h56M42 6l16 14-16 14" stroke={WHITE} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <div style={{fontFamily: CD, fontWeight: 700, fontSize: 124, color: RED, opacity: Math.min(1, n * 1.3), transform: `scale(${0.7 + 0.3 * n})`, transformOrigin: 'left center', textShadow: '0 0 30px rgba(255,59,48,.5)'}}>{to}</div>
      </div>
    </div>
  );
};

const PriceTag: React.FC<{x: number; y: number; d: number; price: string; sub: string; rot?: number; size?: number}> = ({x, y, d, price, sub, rot = -4, size = 190}) => {
  const s = useS(); const p = ease(d, d + 0.55, s, Easing.out(Easing.back(1.7))); const swing = Math.sin(s * 1.6) * 1.6 * Math.min(1, p);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.4), transform: `rotate(${rot + swing}deg) scale(${0.5 + 0.5 * p})`, transformOrigin: '50% 0%'}}>
      <div style={{position: 'relative', background: WHITE, borderRadius: 24, padding: '26px 54px 22px 84px', boxShadow: '0 30px 80px rgba(0,0,0,.6)'}}>
        <div style={{position: 'absolute', left: 30, top: '50%', width: 26, height: 26, marginTop: -13, borderRadius: 26, background: NAVY, boxShadow: 'inset 0 2px 4px rgba(0,0,0,.5)'}} />
        <div style={{fontFamily: CD, fontWeight: 700, fontSize: size, color: NAVY, lineHeight: 0.95, letterSpacing: -4}}>{price}</div>
        <div style={{fontFamily: SW, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: RED, marginTop: 6}}>{sub}</div>
      </div>
    </div>
  );
};

const QuoteCard: React.FC<{x: number; y: number; w: number; d: number; text: string; hiFrom: number; hiAt: number; who: string; size?: number}> = ({x, y, w, d, text, hiFrom, hiAt, who, size = 66}) => {
  const s = useS(); const p = ease(d, d + 0.7, s); const words = text.split(' ');
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - p) * 40, width: w, opacity: p}}>
      <div style={{fontFamily: CD, fontWeight: 700, fontSize: 200, color: RED, lineHeight: 0.6, height: 90}}>“</div>
      <div style={{fontFamily: CD, fontWeight: 700, fontSize: size, lineHeight: 1.18, color: WHITE, textShadow: sh}}>
        {words.map((wd, i) => {
          const q = ease(d + 0.1 + i * 0.07, d + 0.5 + i * 0.07, s);
          const hiOn = i >= hiFrom ? ease(hiAt, hiAt + 0.5, s) : 0;
          return <span key={i} style={{display: 'inline-block', marginRight: size * 0.24, opacity: q, position: 'relative'}}>
            {i >= hiFrom && <span style={{position: 'absolute', left: -4, right: -10, top: '18%', bottom: '4%', background: RED, transformOrigin: 'left', transform: `scaleX(${hiOn})`, borderRadius: 4, zIndex: 0}} />}
            <span style={{position: 'relative'}}>{wd}</span>
          </span>;
        })}
      </div>
      <div style={{marginTop: 28, fontFamily: SW, fontWeight: 600, fontSize: 30, color: ICE, opacity: ease(d + 1.2, d + 1.8, s)}}>{who}</div>
    </div>
  );
};

const MemberCard: React.FC<{x: number; y: number; d: number; w?: number; tier?: string}> = ({x, y, d, w = 620, tier = 'MEMBER'}) => {
  const s = useS(); const p = ease(d, d + 0.9, s, Easing.out(Easing.cubic)); const sheen = ((s - d) * 0.5) % 1.6;
  const h = w * 0.63;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: p, perspective: 1200}}>
      <div style={{width: '100%', height: '100%', borderRadius: 30, overflow: 'hidden', position: 'relative', transform: `rotateY(${(1 - p) * -40 + Math.sin(s * 0.8) * 4}deg) rotateX(${Math.cos(s * 0.7) * 3}deg)`, background: `linear-gradient(135deg, ${NAVY3}, ${NAVY} 60%, #0a1018)`, border: '1.5px solid rgba(255,255,255,.18)', boxShadow: '0 40px 90px rgba(0,0,0,.65)'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.2, height: h * 0.13, background: RED}} />
        <div style={{position: 'absolute', left: 44, top: h * 0.46, width: 90, height: 68, borderRadius: 12, background: 'linear-gradient(135deg,#e9d9a6,#b99a4a)'}} />
        <div style={{position: 'absolute', left: 44, bottom: 40, fontFamily: SW, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: SOFT}}>{tier}</div>
        <div style={{position: 'absolute', right: 44, bottom: 36, fontFamily: CD, fontWeight: 700, fontSize: 44, color: WHITE}}>$</div>
        <div style={{position: 'absolute', top: 0, bottom: 0, width: 160, left: `${(sheen - 0.3) * 100}%`, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.18), transparent)', transform: 'skewX(-20deg)'}} />
      </div>
    </div>
  );
};

// arrows chain
const Chain: React.FC<{x: number; y: number; items: {t: string; d: number; red?: boolean}[]}> = ({x, y, items}) => {
  const s = useS();
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 22}}>
      {items.map((it, i) => {
        const p = ease(it.d, it.d + 0.5, s, Easing.out(Easing.back(1.6)));
        return <React.Fragment key={i}>
          {i > 0 && <svg width={70} height={40} style={{opacity: p}}><path d="M2 20h56M42 6l16 14-16 14" stroke={WHITE} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>}
          <div style={{opacity: Math.min(1, p * 1.3), transform: `scale(${0.7 + 0.3 * p})`, padding: '20px 30px', borderRadius: 18, background: it.red ? RED : 'rgba(28,42,66,.92)', border: '1.5px solid rgba(255,255,255,.14)', fontFamily: CD, fontWeight: 700, fontSize: 40, color: WHITE, boxShadow: '0 16px 40px rgba(0,0,0,.5)', whiteSpace: 'nowrap'}}>{it.t}</div>
        </React.Fragment>;
      })}
    </div>
  );
};

// ---------- persistent brand layer ----------
const Brand: React.FC = () => {
  const f = useCurrentFrame(); const s = f / FPS;
  const subs: [number, number][] = [[56, 61], [150, 155]];
  const win = subs.find(([a, b]) => s > a && s < b); const ls = win ? s - win[0] : 0;
  const p = win ? ease(0, 0.5, ls, Easing.out(Easing.back(1.6))) : 0;
  const out = win ? 1 - ease(win[1] - win[0] - 0.4, win[1] - win[0], ls) : 0;
  const endFade = 1 - ease(END - 6.5, END - 5.5, s);
  return (
    <>
      <div style={{position: 'absolute', left: 70, top: 52, display: 'flex', alignItems: 'center', gap: 14, opacity: 0.92 * endFade}}>
        <div style={{width: 46, height: 46, borderRadius: 10, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: CD, fontWeight: 700, fontSize: 32, color: WHITE, boxShadow: '0 6px 20px rgba(255,59,48,.4)'}}>$</div>
        <div style={{fontFamily: CD, fontWeight: 700, fontSize: 26, letterSpacing: 5, color: WHITE, textShadow: sh}}>MONEY MACHINE</div>
      </div>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 5, width: `${(f / MONEY_TOTAL) * 100}%`, background: RED, boxShadow: `0 0 12px ${RED}`}} />
      {win && (
        <div style={{position: 'absolute', right: 80, bottom: 70, display: 'flex', gap: 14, alignItems: 'center', opacity: Math.min(1, p) * out, transform: `scale(${0.7 + 0.3 * Math.min(1, p)})`, transformOrigin: 'right bottom'}}>
          <div style={{padding: '16px 32px', borderRadius: 40, background: RED, color: WHITE, fontFamily: CD, fontWeight: 700, fontSize: 30, letterSpacing: 2, boxShadow: '0 10px 34px rgba(255,59,48,.45)'}}>SUBSCRIBE</div>
          <div style={{width: 60, height: 60, borderRadius: 60, background: 'rgba(255,255,255,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${Math.sin(s * 18) * 10 * (1 - ease(0, 2, ls))}deg)`}}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={WHITE} strokeWidth="2"><path d="M6 9a6 6 0 1 1 12 0c0 6 2 7 2 7H4s2-1 2-7" /><path d="M10 20a2 2 0 0 0 4 0" /></svg>
          </div>
        </div>
      )}
    </>
  );
};

// ---------- scenes ----------
// A · 0.00 hook: $4.99 chicken
const A: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['41054339', 3.9], ['19537505', 3.4], ['6326861', 4.9], ['4030670', 3.6]]} dim={0.42} side="left" />
    <Sequence durationInFrames={sec(7.3)}>
      <Kicker t="COSTCO ROTISSERIE CHICKEN" d={0.2} />
      <PriceTag x={140} y={300} d={2.3} price="$4.99" sub="SINCE 2009" />
      <Stamp x={180} y={700} d={5.75} t="17 YEARS" size={64} />
    </Sequence>
    <Sequence from={sec(7.3)} durationInFrames={sec(4.85)}>
      <Head t="Costco gives up money on that chicken" x={110} y={300} size={84} w={1200} hi={['money']} />
      <Pill x={110} y={560} d={1.8} t="EVERY SINGLE YEAR" />
      <Head t="…and doesn't care." x={110} y={690} size={56} c={SOFT} w={1000} d={3.4} />
    </Sequence>
    <Sequence from={sec(12.15)}>
      <Head t="Because Costco isn't really selling" x={110} y={320} size={78} w={1300} />
      <Stamp x={120} y={520} d={2.55} t="FOOD" size={150} rot={-5} />
    </Sequence>
  </AbsoluteFill>
);

// B · 15.68 the number: fees ≈ half of profit
const B: React.FC = () => {
  const s = useS(); const half = ease(13.8, 15.2, s, Easing.inOut(Easing.cubic)); const barIn = ease(10.9, 11.8, s);
  return (
    <AbsoluteFill>
      <Clips list={[['28846955', 2.3], ['11272053', 6.2], ['6700250', 4.4], ['7457423', 6.4]]} dim={0.6} side="left" />
      <Kicker t="FISCAL 2025 · THE NUMBER" d={0.1} />
      <Head t="The number that explains everything." x={110} y={210} size={60} w={1500} />
      <BigStat x={110} y={340} w={640} d={5.2} to={5.3} dec={1} pre="$" suf="B" label="MEMBERSHIP FEES" c={RED} />
      <BigStat x={800} y={340} w={640} d={10.9} to={10.4} dec={1} pre="$" suf="B" label="TOTAL OPERATING INCOME" />
      <div style={{position: 'absolute', left: 110, top: 640, width: 1330, opacity: barIn}}>
        <div style={{height: 70, borderRadius: 14, background: 'rgba(255,255,255,.12)', overflow: 'hidden', border: '1.5px solid rgba(255,255,255,.15)'}}>
          <div style={{width: `${51 * half}%`, height: '100%', background: `linear-gradient(90deg, ${RED}bb, ${RED})`, boxShadow: `0 0 30px ${RED}`}} />
        </div>
        <div style={{position: 'absolute', left: `${51 * half}%`, top: -18, height: 106, width: 4, background: WHITE, opacity: half}} />
      </div>
      <Pill x={110} y={745} d={13.9} t="≈ HALF OF ALL PROFIT" />
      <Head t="= people paying for permission to shop." x={110} y={850} size={50} c={SOFT} w={1600} d={17.3} hi={['permission']} />
    </AbsoluteFill>
  );
};

// C · 34.88 sales river → suppliers → break-even; the card is the profit
const C: React.FC = () => {
  const s = useS(); const flow = ease(9.4, 11.4, s, Easing.inOut(Easing.cubic));
  return (
    <AbsoluteFill>
      <Clips list={[['39238831', 7.1], ['8134702', 2.3], ['39966866', 3.06], ['4251604', 1.07], ['40723272', 0.96], ['5637840', 2.95], ['6624834', 3.2]]} dim={0.58} side="left" />
      <Kicker t="FISCAL 2026 · SALES" d={0.2} />
      <Sequence durationInFrames={sec(17.4)}>
        <Glass x={110} y={240} w={900} h={250} d={1.6}>
          <div style={{marginLeft: 18, fontFamily: CD, fontWeight: 700, fontSize: 170, color: WHITE, lineHeight: 1, letterSpacing: -3}}><Count to={297.2} d={4.3} dur={1.8} dec={1} pre="$" suf="B" /></div>
          <div style={{marginLeft: 18, marginTop: 10, fontFamily: SW, fontWeight: 700, fontSize: 26, letterSpacing: 4, color: ICE}}>NET SALES · ONE YEAR</div>
        </Glass>
        <Head t="An enormous river of money." x={110} y={530} size={52} c={SOFT} w={1200} d={7.2} />
        <div style={{position: 'absolute', left: 110, top: 630, width: 1500, opacity: ease(9.2, 9.6, s)}}>
          <div style={{display: 'flex', height: 66, borderRadius: 14, overflow: 'hidden', border: '1.5px solid rgba(255,255,255,.15)'}}>
            <div style={{flex: `${0.97 * flow + 0.0001}`, background: 'linear-gradient(90deg,#3a4f73,#5a74a0)', display: 'flex', alignItems: 'center', paddingLeft: 24, fontFamily: CD, fontWeight: 700, fontSize: 30, color: WHITE, whiteSpace: 'nowrap', overflow: 'hidden'}}>BACK OUT TO SUPPLIERS →</div>
            <div style={{flex: `${1 - 0.97 * flow}`, background: 'rgba(255,255,255,.08)'}} />
          </div>
        </div>
        {[['GROCERIES', 12.5], ['TVs', 13.5], ['TIRES', 14.45]].map(([t, d], i) => <Pill key={t as string} x={110 + i * 300} y={740} d={d as number} t={t as string} bg="rgba(28,42,66,.95)" />)}
        <Stamp x={1050} y={730} d={15.6} t="≈ BREAK-EVEN" size={58} />
      </Sequence>
      <Sequence from={sec(17.4)}>
        <Head t="The profit is the card in your wallet." x={110} y={260} size={74} w={900} hi={['card']} />
        <MemberCard x={1080} y={300} d={0.4} w={680} />
      </Sequence>
    </AbsoluteFill>
  );
};

// D · 54.80 renewals + fee hike
const D: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['7457422', 9.04], ['7535106', 2.6], ['8799885', 10.5]]} dim={0.62} side="left" />
    <Sequence durationInFrames={sec(11.65)}>
      <Kicker t="RENEWAL RATE" d={0.1} />
      <Head t="And people keep paying." x={110} y={210} size={64} w={1200} />
      <Ring cx={330} cy={530} r={170} pct={92.3} d={2.8} label="US & CANADA" />
      <Ring cx={820} cy={530} r={170} pct={89.8} d={6.8} label="WORLDWIDE" c={WHITE} />
      <Pill x={1120} y={500} d={9.0} t="Subscription businesses would kill for that" bg="rgba(28,42,66,.95)" size={30} />
    </Sequence>
    <Sequence from={sec(11.65)}>
      <Kicker t="SEPTEMBER 2024 · FEE HIKE" d={0.1} />
      <Strike x={110} y={250} d={0.6} from="$60" to="$65" label="GOLD STAR" d2={4.0} />
      <Strike x={110} y={520} d={1.2} from="$120" to="$130" label="EXECUTIVE" d2={6.7} />
      <Stamp x={1050} y={420} d={9.3} t="BARELY BLINKED" size={56} rot={-6} />
    </Sequence>
  </AbsoluteFill>
);

// E · 76.88 the steal: markup caps, 4,000 items, supplier squeeze
const E: React.FC = () => {
  const s = useS();
  return (
    <AbsoluteFill>
      <Clips list={[['37101039', 5.12], ['29068393', 6.72], ['10901926', 3.68], ['29604470', 5.68], ['7841873', 6.8]]} dim={0.64} side="left" />
      <Sequence durationInFrames={sec(5.12)}>
        <Head t="How do you build loyalty that strong?" x={110} y={300} size={76} w={1300} />
        <Head t="Make it feel like a steal." x={110} y={520} size={76} c={RED} w={1300} d={2.9} />
      </Sequence>
      <Sequence from={sec(5.12)} durationInFrames={sec(10.4)}>
        <Kicker t="MAXIMUM MARKUP" d={0.1} />
        <Bar x={110} y={230} w={1300} frac={0.28} d={1.5} label="Costco · outside brands" val="14%" />
        <Bar x={110} y={400} w={1300} frac={0.30} d={3.9} label="Costco · Kirkland Signature" val="15%" />
        <div style={{position: 'absolute', left: 110, top: 570, width: 1300, opacity: ease(13.0, 13.5, s)}}>
          <div style={{fontFamily: CD, fontWeight: 600, fontSize: 34, color: SOFT, marginBottom: 10}}>Typical retailer</div>
          <div style={{position: 'relative', height: 64, borderRadius: 12, background: 'rgba(255,255,255,.07)'}}>
            <div style={{position: 'absolute', left: '50%', width: `${50 * ease(13.2, 14.4, s)}%`, height: '100%', borderRadius: 12, background: 'linear-gradient(90deg,#5a74a0,#8fa8d0)'}} />
            <div style={{position: 'absolute', left: `${30 * ease(13.2, 14.4, s)}%`, top: 0, height: 64, display: 'flex', alignItems: 'center', fontFamily: CD, fontWeight: 700, fontSize: 46, color: WHITE}}>25–50%</div>
          </div>
        </div>
      </Sequence>
      <Sequence from={sec(15.52)} durationInFrames={sec(5.7)}>
        <Kicker t="ITEMS ON THE SHELF" d={0.1} />
        <BigStat x={110} y={230} w={560} d={1.9} to={4000} label="COSTCO WAREHOUSE" c={RED} />
        <Glass x={720} y={230} w={560} h={210} d={3.0} accent={ICE}>
          <div style={{marginLeft: 16, fontFamily: CD, fontWeight: 700, fontSize: 110, color: SOFT, lineHeight: 1}}>~10×</div>
          <div style={{marginLeft: 16, marginTop: 12, fontFamily: SW, fontWeight: 600, fontSize: 24, letterSpacing: 3, color: ICE}}>A NORMAL SUPERMARKET</div>
        </Glass>
        <div style={{position: 'absolute', left: 110, top: 520, display: 'flex', gap: 18}}>
          {Array.from({length: 10}).map((_, i) => { const a = ease(17.1 + i * 0.08, 17.5 + i * 0.08, s); const on = i === 0 && s > 19.3; return <div key={i} style={{width: 108, height: 108, borderRadius: 16, opacity: a, background: on ? RED : 'rgba(255,255,255,.1)', border: '1.5px solid rgba(255,255,255,.18)', boxShadow: on ? `0 0 30px ${RED}` : 'none'}} />; })}
        </div>
        <Head t="Roughly one-tenth of the choice." x={110} y={680} size={50} c={SOFT} w={1400} d={3.9} />
      </Sequence>
      <Sequence from={sec(21.2)}>
        <Kicker t="THE LEVERAGE" d={0.1} />
        <Chain x={110} y={330} items={[{t: 'Fewer items', d: 0.4}, {t: 'Massive volume', d: 1.2}, {t: 'Pricing power', d: 3.0}]} />
        <Stamp x={110} y={560} d={4.6} t="SUPPLIERS SQUEEZED" size={70} />
      </Sequence>
    </AbsoluteFill>
  );
};

// F · 104.80 hot dog loss leader
const F: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['8523308', 2.05], ['4676458', 2.65], ['8677664', 2.34], ['6266262', 3.44], ['30787852', 3.3]]} dim={0.5} side="left" />
    <Kicker t="LOSS LEADER #1" d={0.1} />
    <Sequence durationInFrames={sec(7.04)}>
      <Head t="The loss leaders." x={110} y={230} size={70} w={1000} />
      <PriceTag x={140} y={400} d={4.0} price="$1.50" sub="HOT DOG + SODA · SINCE MID-1980s" size={170} />
    </Sequence>
    <Sequence from={sec(7.04)}>
      <Kicker t="ADJUSTED FOR INFLATION" x={110} y={210} d={0.1} />
      <Bar x={110} y={290} w={1250} frac={0.34} d={0.4} label="Costco price" val="$1.50" c={WHITE} h={70} />
      <Bar x={110} y={460} w={1250} frac={1.0 * 0.92} d={2.3} label="Today's money" val="≈ $4.40" h={70} />
      <BigStat x={110} y={650} w={760} d={4.6} to={200} suf=" MILLION" label="SOLD EVERY YEAR" size={86} />
    </Sequence>
  </AbsoluteFill>
);

// G · 118.48 Sinegal quote
const G: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['6814372', 10.24], ['32304951', 5.7]]} dim={0.78} side="dark" />
    <Sequence durationInFrames={sec(10.24)}>
      <Kicker t="A LATER CEO PITCHES A PRICE HIKE" d={0.3} />
      <QuoteCard x={110} y={250} w={1500} d={5.6} size={78} text="If you raise the effing hot dog, I will kill you. Figure it out." hiFrom={11} hiAt={9.1} who="— Jim Sinegal, Costco co-founder (as reported)" />
    </Sequence>
    <Sequence from={sec(10.24)}>
      <Kicker t="2009 · WHEN WILL THE PRICE GO UP?" d={0.2} />
      <Head t="Sinegal's answer:" x={110} y={300} size={62} c={SOFT} w={1200} d={0.5} />
      <Stamp x={120} y={430} d={3.9} t="“WHEN I'M DEAD.”" size={120} rot={-4} />
    </Sequence>
  </AbsoluteFill>
);

// H · 134.32 chicken economics
const H: React.FC = () => {
  const s = useS(); const pin = ease(19.6, 20.3, s, Easing.out(Easing.back(2)));
  return (
    <AbsoluteFill>
      <Clips list={[['41054339', 2.08, 6], ['7593886', 9.36], ['34726502', 4.48], ['39703635', 4.46], ['39703648', 4.6]]} dim={0.6} side="left" />
      <Sequence durationInFrames={sec(11.44)}>
        <Kicker t="LOSS LEADER #2" d={0.1} />
        <Head t="The chicken is the same story." x={110} y={220} size={68} w={1300} />
        <Glass x={110} y={400} w={980} h={250} d={6.1}>
          <div style={{marginLeft: 18, fontFamily: CD, fontWeight: 700, fontSize: 140, color: RED, lineHeight: 1}}>$30–40M</div>
          <div style={{marginLeft: 18, marginTop: 14, fontFamily: SW, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: ICE}}>GROSS MARGIN GIVEN UP · PER YEAR</div>
        </Glass>
        <Pill x={110} y={700} d={7.3} t="Costco CFO · 2015" bg="rgba(28,42,66,.95)" size={30} />
      </Sequence>
      <Sequence from={sec(11.44)} durationInFrames={sec(4.48)}>
        <Kicker t="2023" d={0.1} />
        <BigStat x={110} y={300} w={980} d={2.0} to={137000000} label="ROTISSERIE CHICKENS SOLD" size={120} />
      </Sequence>
      <Sequence from={sec(15.92)}>
        <Kicker t="PROTECTING THE $4.99" d={0.1} />
        <Head t="Its own chicken plant." x={110} y={220} size={68} w={1200} />
        <Glass x={110} y={360} w={700} h={170} d={3.6} accent={WHITE}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, marginLeft: 16, height: '100%'}}>
            <svg width={70} height={90} viewBox="0 0 24 30" style={{transform: `scale(${0.6 + 0.4 * pin})`, opacity: pin}}><path d="M12 29s9-9.6 9-17A9 9 0 0 0 3 12c0 7.4 9 17 9 17z" fill={RED} /><circle cx={12} cy={12} r={3.6} fill={WHITE} /></svg>
            <div><div style={{fontFamily: CD, fontWeight: 700, fontSize: 60, color: WHITE, lineHeight: 1}}>NEBRASKA</div><div style={{fontFamily: SW, fontWeight: 700, fontSize: 26, letterSpacing: 4, color: ICE, marginTop: 8}}>OPENED 2019</div></div>
          </div>
        </Glass>
        <BigStat x={110} y={580} w={820} d={6.9} to={2000000} label="BIRDS PROCESSED · PER WEEK" size={104} c={RED} />
      </Sequence>
    </AbsoluteFill>
  );
};

// I · 159.24 Executive membership break-even
const I: React.FC = () => {
  const s = useS();
  // chart: x = monthly spend $0..$500, reward = 2%*12*x capped 1250; extra cost = $65 (130-65)
  const W = 900, Hh = 420, X0 = 980, Y0 = 280; const maxX = 500, maxY = 130;
  const px = (v: number) => X0 + (v / maxX) * W; const py = (v: number) => Y0 + Hh - (v / maxY) * Hh;
  const draw = ease(9.2, 11.4, s, Easing.inOut(Easing.cubic)); const cross = ease(11.4, 12, s, Easing.out(Easing.back(2))); const shade = ease(15, 15.8, s);
  const xe = maxX * draw; const be = 65 / 0.24;
  return (
    <AbsoluteFill>
      <Clips list={[['6650774', 5.6], ['6624834', 2.96, 3], ['8479058', 5.56], ['4334323', 4.1]]} dim={0.7} side="left" />
      <Kicker t="THE EXECUTIVE MEMBERSHIP" d={0.1} />
      <MemberCard x={110} y={250} d={0.6} w={600} tier="EXECUTIVE" />
      <Pill x={110} y={680} d={4.5} t="$130 / YEAR" bg="rgba(28,42,66,.95)" />
      <Pill x={420} y={680} d={4.6} t="2% BACK" />
      <Pill x={110} y={780} d={6.2} t="CAPPED AT $1,250 / YEAR" bg="rgba(28,42,66,.95)" size={30} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: ease(8.6, 9.2, s)}}>
        <rect x={px(0)} y={py(0) - Hh * shade} width={(px(be) - px(0)) * shade} height={Hh * shade} fill={RED} opacity={0.18} />
        <line x1={px(0)} y1={py(0)} x2={px(maxX)} y2={py(0)} stroke="rgba(255,255,255,.35)" strokeWidth={2} />
        <line x1={px(0)} y1={py(65)} x2={px(maxX)} y2={py(65)} stroke={WHITE} strokeWidth={3} strokeDasharray="10 10" />
        <text x={px(maxX)} y={py(65) - 14} textAnchor="end" fontFamily={SW} fontWeight={700} fontSize={22} fill={SOFT}>EXTRA $65 FOR THE UPGRADE</text>
        <path d={`M${px(0)},${py(0)} L${px(xe)},${py(Math.min(maxY, xe * 0.24))}`} stroke={RED} strokeWidth={6} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${RED})`}} />
        <text x={px(0)} y={py(0) + 40} fontFamily={SW} fontWeight={700} fontSize={22} fill={ICE}>$0</text>
        <text x={px(maxX)} y={py(0) + 40} textAnchor="end" fontFamily={SW} fontWeight={700} fontSize={22} fill={ICE}>$500 / MONTH SPEND</text>
        <text x={px(80)} y={py(100)} fontFamily={SW} fontWeight={700} fontSize={22} fill={RED} opacity={draw}>2% REWARD</text>
        <g opacity={Math.min(1, cross)} transform={`translate(${px(be)} ${py(65)}) scale(${cross})`}>
          <circle r={16} fill={WHITE} /><circle r={30} fill="none" stroke={WHITE} strokeWidth={3} opacity={0.5} />
        </g>
        <text x={px(be)} y={py(65) + 70} textAnchor="middle" fontFamily={CD} fontWeight={700} fontSize={54} fill={WHITE} opacity={Math.min(1, cross)}>$271 / month</text>
        <text x={px(be / 2)} y={py(0) - 30} textAnchor="middle" fontFamily={CD} fontWeight={700} fontSize={30} fill={RED} opacity={shade}>SPEND LESS → COSTCO KEEPS IT</text>
      </svg>
      <Stamp x={1050} y={830} d={16.55} t="COSTCO WINS EITHER WAY" size={48} rot={-3} />
    </AbsoluteFill>
  );
};

// J · 177.28 the honest catch
const J: React.FC = () => {
  const s = useS();
  return (
    <AbsoluteFill>
      <Clips list={[['38698437', 8.7], ['38736274', 8.54], ['18500369', 4.88], ['20654633', 4.92], ['38698437', 3.4, 9]]} dim={0.72} side="left" />
      <Sequence durationInFrames={sec(17.24)}>
        <Kicker t="THE HONEST CATCH" d={0.1} />
        <Head t="Q4 fiscal 2026 · membership fee income" x={110} y={220} size={52} c={SOFT} w={1600} d={1.6} />
        <BigStat x={110} y={310} w={620} d={5.9} to={1.85} dec={2} pre="$" suf="B" label="ONE QUARTER" />
        <Kicker t="GROWTH, YEAR OVER YEAR" x={110} y={580} d={9.2} />
        <Bar x={110} y={630} w={1200} frac={0.5} d={12.5} label="Before" val="~14%" c={WHITE} h={58} ghost />
        <Bar x={110} y={770} w={1200} frac={0.26} d={9.8} label="Now" val="7.3%" h={58} />
        <Pill x={1380} y={790} d={14.6} t="FEE-HIKE BOOST FADING" size={28} />
      </Sequence>
      <Sequence from={sec(17.24)}>
        <Kicker t="THE MACHINE NOW DEPENDS ON" d={0.1} />
        <Glass x={110} y={240} w={820} h={300} d={0.8} accent={WHITE}>
          <div style={{marginLeft: 18, fontFamily: SW, fontWeight: 700, fontSize: 28, letterSpacing: 4, color: ICE}}>1 · NEW WAREHOUSES</div>
          <div style={{marginLeft: 18, marginTop: 14, fontFamily: CD, fontWeight: 700, fontSize: 150, color: WHITE, lineHeight: 1}}><Count to={939} d={4.8} dur={1.4} /></div>
          <div style={{marginLeft: 18, marginTop: 8, fontFamily: SW, fontWeight: 600, fontSize: 24, color: SOFT}}>open today</div>
        </Glass>
        <Glass x={980} y={240} w={820} h={300} d={8.2} accent={RED}>
          <div style={{marginLeft: 18, fontFamily: SW, fontWeight: 700, fontSize: 28, letterSpacing: 4, color: ICE}}>2 · RENEWALS</div>
          <div style={{marginLeft: 18, marginTop: 14, fontFamily: CD, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1}}>&gt; 90%</div>
          <div style={{marginLeft: 18, marginTop: 8, fontFamily: SW, fontWeight: 600, fontSize: 24, color: SOFT}}>must stay above</div>
        </Glass>
        <Head t="If either one slips, the whole model feels it." x={110} y={640} size={62} w={1600} d={10.2} hi={['slips,']} />
        <div style={{position: 'absolute', left: 110, top: 820, width: 1690 * ease(27.7, 29, s), height: 6, background: RED, boxShadow: `0 0 20px ${RED}`}} />
      </Sequence>
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const t = useS();
  return (
    <>
        <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28, opacity: ease(0.3, 1.1, t)}}>
          <div style={{width: 120, height: 120, borderRadius: 26, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: CD, fontWeight: 700, fontSize: 90, color: WHITE, boxShadow: '0 20px 60px rgba(255,59,48,.45)'}}>$</div>
          <div style={{fontFamily: CD, fontWeight: 700, fontSize: 96, letterSpacing: 10, color: WHITE}}>MONEY MACHINE</div>
        </div>
        <Head t="One company. One hidden profit engine." x={960} y={480} size={46} c={SOFT} w={1600} d={1.0} align="center" />
        <Pill x={812} y={600} d={1.8} t="SUBSCRIBE" size={40} />
        <div style={{position: 'absolute', left: 110, right: 110, top: 930, textAlign: 'center', fontFamily: SW, fontWeight: 500, fontSize: 22, lineHeight: 1.5, color: ICE, opacity: ease(2, 2.8, t)}}>
          Educational content, not financial advice. AI-generated voice. Sources: Costco Wholesale FY2025 Form 10-K; Costco Q4 & FY2026 results; Costco membership fee announcement (Jul 2024); Costco CFO remarks (2015); published interviews with Jim Sinegal and Craig Jelinek.
        </div>
    </>
  );
};

// K · 207.64 outro + end card
const K: React.FC = () => {
  const s = useS(); const endIn = ease(8.6, 9.4, s);
  return (
    <AbsoluteFill>
      <Clips list={[['5814225', 6.04], ['6305037', 9]]} dim={0.6} side="left" />
      <Sequence durationInFrames={sec(9.0)}>
        <Head t="Next time you grab that $4.99 chicken…" x={110} y={260} size={60} c={SOFT} w={1500} d={0.6} />
        <Head t="Costco isn't selling you dinner." x={110} y={420} size={86} w={1600} d={4.4} />
        <Head t="It's selling you a reason to renew." x={110} y={560} size={86} w={1600} d={6.8} hi={['renew.']} />
      </Sequence>
      <AbsoluteFill style={{background: NAVY, opacity: endIn}}>
        <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${NAVY3} 0%, ${NAVY} 65%)`}} />
        <Grain />
      </AbsoluteFill>
      <Sequence from={sec(8.6)}><EndCard /></Sequence>
    </AbsoluteFill>
  );
};

export const Money: React.FC = () => (
  <AbsoluteFill style={{background: NAVY}}>
    <FontLoader />
    <Scenes st={ST} end={END} scenes={[A, B, C, D, E, F, G, H, I, J, K]} />
    <Brand />
  </AbsoluteFill>
);
