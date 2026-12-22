import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {GOLD, GOLD2, GOLD3, RED, GREEN, ICE, WHITE, NAVY, NAVY2, HG, BD, MN, IS, EO, EIO, ease, TN, clampO, FPS, rnd, pop} from './theme';

// ---------- gold ingot (oblique 3-face, lit) ----------
export const Ingot: React.FC<{x: number; y: number; w?: number; shine?: number; id: string; op?: number}> = ({x, y, w = 150, shine = -1, id, op = 1}) => {
  const h = w * 0.34, dx = w * 0.26, dy = w * 0.17, t = w * 0.09;
  return (
    <g transform={`translate(${x},${y})`} opacity={op}>
      <defs>
        <linearGradient id={`f${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE08A" /><stop offset="0.5" stopColor={GOLD} /><stop offset="1" stopColor={GOLD2} /></linearGradient>
        <linearGradient id={`t${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFF3C4" /><stop offset="1" stopColor="#F7D26B" /></linearGradient>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={GOLD2} /><stop offset="1" stopColor={GOLD3} /></linearGradient>
        <linearGradient id={`sh${id}`} gradientUnits="userSpaceOnUse" x1={shine * w - 30} y1="0" x2={shine * w + 30} y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <polygon points={`${t},0 ${w - t},0 ${w},${h} 0,${h}`} fill={`url(#f${id})`} />
      <polygon points={`${t},0 ${w - t},0 ${w - t + dx},${-dy} ${t + dx},${-dy}`} fill={`url(#t${id})`} />
      <polygon points={`${w - t},0 ${w},${h} ${w + dx},${h - dy} ${w - t + dx},${-dy}`} fill={`url(#s${id})`} />
      <polygon points={`${t},0 ${w - t},0 ${w},${h} 0,${h}`} fill={`url(#sh${id})`} opacity={shine >= 0 && shine <= 1.2 ? 1 : 0} />
      <line x1={w * 0.22} y1={h * 0.45} x2={w * 0.78} y2={h * 0.45} stroke="rgba(120,80,0,.35)" strokeWidth="2" />
      <line x1={w * 0.3} y1={h * 0.65} x2={w * 0.7} y2={h * 0.65} stroke="rgba(120,80,0,.25)" strokeWidth="1.5" />
      <polyline points={`0,${h} ${w},${h} ${w + dx},${h - dy}`} fill="none" stroke="rgba(0,0,0,.25)" strokeWidth="1.5" />
    </g>
  );
};
// pyramid-ish stack of ingots that drops in one by one. count = number of ingots visible (float ok)
export const IngotStack: React.FC<{cx: number; base: number; rows: number; w?: number; progress: number; seed?: string; fade?: number}> = ({cx, base, rows, w = 150, progress, seed = 'a', fade = 1}) => {
  const f = useCurrentFrame(); const items: React.ReactElement[] = []; let n = 0; const total = (rows * (rows + 1)) / 2;
  for (let r = 0; r < rows; r++) for (let c = 0; c < rows - r; c++) {
    const idx = n++; const p = ease(idx / total, idx / total + 0.12, progress, EO); if (p <= 0) continue;
    const x = cx - ((rows - r) * (w * 1.04)) / 2 + c * w * 1.04 + (r * 0), y = base - r * w * 0.36;
    items.push(<Ingot key={idx} id={`${seed}${idx}`} x={x} y={y - (1 - p) * 220} w={w} op={Math.min(1, p * 2) * fade} shine={((f / 40 + idx * 0.13) % 3) - 0.8} />);
  }
  return <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>{items}</svg>;
};

// ---------- glass panel ----------
export const Panel: React.FC<{x: number; y: number; w: number; h: number; t?: number; children?: React.ReactNode; glow?: string; pad?: number}> = ({x, y, w, h, t = 1, children, glow = 'rgba(242,193,78,.25)', pad = 28}) => {
  const p = pop(t);
  const fl = Math.sin(t * 1.1 + x * 0.01) * 6;
  const side = x + w / 2 < 960 ? 1 : -1;
  const ry = (1 - p) * -55 * side + side * (7 + Math.sin(t * 0.7 + x) * 4), rx = (1 - p) * 14 + Math.cos(t * 0.6 + y) * 2.5;
  const sh = ((t + x * 0.0009) % 4.5) / 0.9;
  const ghost = t < 0.5 ? <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 26, border: '2.5px dashed rgba(242,193,78,.34)', background: 'rgba(8,14,24,.28)', boxSizing: 'border-box', opacity: 1 - ease(0, 0.5, t)}} /> : null;
  return (
    <>{ghost}
    <div style={{position: 'absolute', left: x, transform: `perspective(1500px) rotateY(${ry}deg) rotateX(${rx}deg) scale(${0.88 + 0.12 * p})`, top: y + (1 - p) * 26 + fl, width: w, height: h, opacity: Math.min(1, p * 1.6), borderRadius: 26, padding: pad, boxSizing: 'border-box', background: 'linear-gradient(160deg, rgba(30,46,76,.82), rgba(12,20,34,.9))', border: '1.5px solid rgba(255,255,255,.14)', boxShadow: `${side * -14}px 16px 0 -2px rgba(6,10,18,.85), 0 46px 90px rgba(0,0,0,.6), 0 0 60px ${glow}, inset 0 1px 0 rgba(255,255,255,.12)`, backdropFilter: 'blur(6px)'}}>{children}{t > 0.8 && sh < 1 && <div style={{position: 'absolute', inset: 0, borderRadius: 26, pointerEvents: 'none', background: `linear-gradient(105deg, transparent ${sh * 150 - 40}%, rgba(255,255,255,.09) ${sh * 150 - 20}%, transparent ${sh * 150}%)`}} />}</div></>
  );
};

// ---------- line chart ----------
export type Pt = [number, number];
export const denseSeries = (anchors: Pt[], seed: number, jitter = 0.012, step = 0.02): Pt[] => {
  const out: Pt[] = []; const x0 = anchors[0][0], x1 = anchors[anchors.length - 1][0];
  for (let x = x0; x <= x1 + 1e-9; x += (x1 - x0) * step) {
    let k = 0; while (k < anchors.length - 2 && x > anchors[k + 1][0]) k++;
    const [ax, ay] = anchors[k], [bx, by] = anchors[k + 1]; const u = (x - ax) / (bx - ax || 1);
    const s = u * u * (3 - 2 * u); // smoothstep between reported points
    const base = ay + (by - ay) * (0.5 * u + 0.5 * s);
    const edge = Math.min(1, Math.min(x - x0, x1 - x) / ((x1 - x0) * 0.04 + 1e-9));
    out.push([x, base * (1 + (rnd(out.length + seed) - 0.5) * jitter * 2 * edge)]);
  }
  return out;
};
export const LineChart: React.FC<{series: Pt[]; w: number; h: number; xr: Pt; yr: Pt; progress: number; color?: string; fill?: boolean; sw?: number; dot?: boolean; id?: string; yTicks?: number[]; fmtY?: (n: number) => string}> = ({series, w, h, xr, yr, progress, color = GOLD, fill = true, sw = 6, dot = true, id = 'lc', yTicks = [], fmtY = (n) => '$' + n.toLocaleString('en-US')}) => {
  const X = (x: number) => ((x - xr[0]) / (xr[1] - xr[0])) * w, Y = (y: number) => h - ((y - yr[0]) / (yr[1] - yr[0])) * h;
  const n = series.length, upto = progress * (n - 1), i0 = Math.floor(upto), fr = upto - i0;
  const pts = series.slice(0, i0 + 1).map(([x, y]) => [X(x), Y(y)]);
  if (i0 < n - 1) { const [ax, ay] = series[i0], [bx, by] = series[i0 + 1]; pts.push([X(ax + (bx - ax) * fr), Y(ay + (by - ay) * fr)]); }
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const last = pts[pts.length - 1] || [0, 0];
  return (
    <svg width={w} height={h} style={{overflow: 'visible'}}>
      <defs><linearGradient id={`fl${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} stopOpacity=".38" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      {yTicks.map((v) => (<g key={v}><line x1="0" x2={w} y1={Y(v)} y2={Y(v)} stroke="rgba(255,255,255,.12)" strokeDasharray="4 8" /><text x="-14" y={Y(v) + 8} textAnchor="end" fontFamily={MN} fontSize="28" fill={ICE}>{fmtY(v)}</text></g>))}
      {fill && pts.length > 1 && <path d={`${d} L${last[0]} ${h} L0 ${h} Z`} fill={`url(#fl${id})`} />}
      <path d={d} fill="none" stroke={color} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" style={{filter: `drop-shadow(0 0 14px ${color})`}} />
      {dot && pts.length > 1 && <><circle cx={last[0]} cy={last[1]} r="20" fill={color} opacity=".25" /><circle cx={last[0]} cy={last[1]} r="9" fill={WHITE} stroke={color} strokeWidth="4" /></>}
    </svg>
  );
};
export const mapXY = (w: number, h: number, xr: Pt, yr: Pt) => ({X: (x: number) => ((x - xr[0]) / (xr[1] - xr[0])) * w, Y: (y: number) => h - ((y - yr[0]) / (yr[1] - yr[0])) * h});

// annotation flag on a chart
export const Flag: React.FC<{x: number; y: number; label: string; sub?: string; t: number; color?: string; dir?: 'up' | 'down' | 'left'; w?: number}> = ({x, y, label, sub, t, color = GOLD, dir = 'up', w = 260}) => {
  const p = ease(0, 0.45, t); const up = dir === 'up';
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: p, transform: `translate(-50%, ${up ? -100 : 0}%) translateY(${(1 - p) * (up ? 14 : -14)}px)`, textAlign: 'center', width: w, marginLeft: 0}}>
      <div style={{display: 'inline-block', padding: '10px 18px', borderRadius: 14, background: 'rgba(8,14,24,.92)', border: `1.5px solid ${color}`, boxShadow: `0 0 30px ${color}55`, margin: up ? '0 0 10px' : '10px 0 0'}}>
        <div style={{fontFamily: MN, fontWeight: 700, fontSize: 34, color}}>{label}</div>
        {sub && <div style={{fontFamily: BD, fontWeight: 500, fontSize: 25, color: ICE, marginTop: 2}}>{sub}</div>}
      </div>
    </div>
  );
};

// ---------- compare bars (vertical) ----------
export const Bars: React.FC<{items: {label: string; v: number; color?: string; shown: string; at: number}[]; max: number; x: number; y: number; w: number; h: number; t: number; bw?: number}> = ({items, max, x, y, w, h, t, bw = 150}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 58, height: 3, background: 'rgba(255,255,255,.4)'}} />
    {items.map((it, i) => {
      const p = ease(it.at, it.at + 0.9, t, EO); const bh = ((h - 140) * it.v / max) * p; const cx = (w / items.length) * (i + 0.5);
      const c = it.color || GOLD;
      return (
        <div key={i}>
          {(() => {
            const full = (h - 140) * it.v / max, ch = 26, n = Math.max(3, Math.round(full / ch)), step = full / n, rx = bw / 2, ry = bw * 0.13;
            return (
              <svg width={bw + 40} height={full + 260} style={{position: 'absolute', left: cx - bw / 2 - 20, bottom: 60 - ry - 10, overflow: 'visible', filter: `drop-shadow(0 0 26px ${c}66)`}}>
                {Array.from({length: n}).map((_, k) => {
                  const q = ease(it.at + k * (0.9 / n), it.at + k * (0.9 / n) + 0.35, t, EO);
                  if (q <= 0) return null;
                  const yy = full + 260 - ry - 10 - (k + 1) * step - (1 - q) * 190 - Math.sin(Math.min(1, Math.max(0, (t - it.at - k * (0.9 / n) - 0.35) / 0.3)) * Math.PI) * 9, jit = Math.sin(k * 7.3 + i * 3) * 6, side = step * 0.84;
                  return (
                    <g key={k} opacity={Math.min(1, q * 2)} transform={`translate(${20 + jit},${yy})`}>
                      <path d={`M0 0 V${side} A${rx} ${ry} 0 0 0 ${bw} ${side} V0 Z`} fill={c} />
                      <path d={`M0 0 V${side} A${rx} ${ry} 0 0 0 ${bw} ${side} V0 Z`} fill="rgba(0,0,0,.34)" />
                      <path d={`M${bw * 0.16} ${ry * 0.6} V${side + ry * 0.6} M${bw * 0.3} ${ry * 0.9} V${side + ry * 0.9}`} stroke="rgba(255,255,255,.3)" strokeWidth="5" />
                      <ellipse cx={rx} cy={0} rx={rx} ry={ry} fill={c} />
                      <ellipse cx={rx} cy={0} rx={rx * 0.74} ry={ry * 0.72} fill="rgba(255,255,255,.18)" stroke="rgba(0,0,0,.25)" strokeWidth="2" />
                    </g>
                  );
                })}
              </svg>
            );
          })()}
          <div style={{position: 'absolute', left: cx - 150, width: 300, bottom: 60 + ((h - 140) * it.v / max) + 40, textAlign: 'center', fontFamily: MN, fontWeight: 700, fontSize: 56, color: c, opacity: ease(it.at + 0.4, it.at + 0.9, t), textShadow: "0 3px 6px #000, 0 0 18px #000, 0 0 30px #000", ...TN}}>{it.shown.replace(/[\d.]+/, (m) => (parseFloat(m) * ease(it.at, it.at + 1.1, t, EO)).toFixed(m.includes('.') ? 1 : 0))}</div>
          <div style={{position: 'absolute', left: cx - 230, width: 460, bottom: -26, textAlign: 'center', fontFamily: BD, fontWeight: 700, fontSize: 36, lineHeight: 1.1, color: WHITE, padding: '8px 12px', borderRadius: 14, background: 'rgba(8,14,24,.82)', opacity: ease(0.3 + i * 0.2, 0.8 + i * 0.2, t)}}>{it.label}</div>
          <div style={{position: 'absolute', left: cx - bw / 2, bottom: 60, width: bw, height: (h - 140) * it.v / max, borderRadius: 18, border: `2.5px dashed ${c}`, boxSizing: 'border-box', opacity: 0.4 * ease(0.3 + i * 0.2, 0.8 + i * 0.2, t) * (1 - ease(it.at, it.at + 0.9, t))}} />
        </div>
      );
    })}
  </div>
);

// ---------- big stat ----------
export const BigStat: React.FC<{x: number; y: number; value: React.ReactNode; unit?: string; label: string; t: number; color?: string; size?: number; align?: 'left' | 'center'; w?: number}> = ({x, y, value, unit, label, t, color = GOLD, size = 190, align = 'left', w = 900}) => {
  const p = pop(t, 14);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, opacity: Math.min(1, p * 1.6), transformOrigin: 'left center', transform: `translateY(${(1 - p) * 70}px) scale(${0.9 + 0.1 * p})`}}>
      <div style={{fontFamily: HG, fontWeight: 800, fontSize: size, lineHeight: 0.95, color, letterSpacing: -4, textShadow: `0 0 60px ${color}66`, ...TN}}>{value}{unit && <span style={{fontSize: size * 0.34, marginLeft: 14, color: WHITE, letterSpacing: 0}}>{unit}</span>}</div>
      <div style={{fontFamily: BD, fontWeight: 700, fontSize: 50, color: WHITE, marginTop: 14, opacity: 0.95, maxWidth: w}}>{label}</div>
    </div>
  );
};

// chip pill
export const Chip: React.FC<{x: number; y: number; text: string; t: number; color?: string; size?: number; icon?: React.ReactNode}> = ({x, y, text, t, color = GOLD, size = 30, icon}) => {
  const p = pop(t, 11);
  return <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 44 + Math.sin(t * 1.6 + x) * 3}px) scale(${0.7 + 0.3 * p})`, padding: '12px 26px', borderRadius: 999, background: 'rgba(8,14,24,.88)', border: `1.5px solid ${color}`, color, fontFamily: MN, fontWeight: 700, fontSize: size, letterSpacing: '0.06em', boxShadow: `0 0 30px ${color}44`, display: 'flex', alignItems: 'center', gap: 12}}>{icon}{text}</div>;
};

// kinetic heading: words reveal on cue times (scene-local seconds)
export const Kinetic: React.FC<{words: {w: string; at: number; color?: string; serif?: boolean}[]; x: number; y: number; size?: number; t: number; maxW?: number; align?: 'left' | 'center'}> = ({words, x, y, size = 96, t, maxW = 1500, align = 'left'}) => (
  <div style={{position: 'absolute', left: x, top: y, width: maxW, textAlign: align, fontFamily: HG, fontWeight: 800, fontSize: size, lineHeight: 1.04, letterSpacing: -2, color: WHITE, textShadow: '0 6px 40px rgba(0,0,0,.6)'}}>
    {words.map((o, i) => { const p = ease(o.at, o.at + 0.35, t); return <span key={i} style={{display: 'inline-block', marginRight: size * 0.26, opacity: p, transform: `translateY(${(1 - p) * 38}px) rotate(${(1 - p) * 2}deg) scale(${1 + (o.color ? Math.sin(Math.PI * ease(o.at + 0.3, o.at + 0.8, t)) * 0.09 : 0)})`, filter: `blur(${(1 - p) * 10}px)`, color: o.color || WHITE, fontFamily: o.serif ? IS : HG, fontStyle: o.serif ? 'italic' : 'normal', fontWeight: o.serif ? 400 : 800}}>{o.w}</span>; })}
  </div>
);

// source tag bottom-left
export const Source: React.FC<{text: string; t?: number}> = ({text, t = 1}) => <div style={{position: 'absolute', left: 120, bottom: 52, fontFamily: BD, fontWeight: 500, fontSize: 27, color: 'rgba(255,255,255,.7)', opacity: ease(0.4, 1, t)}}>{text}</div>;

// icon helpers (stroke icons)
export const Icon: React.FC<{k: 'fuel' | 'tower' | 'cart' | 'bill' | 'bank' | 'fund' | 'ring' | 'coin' | 'lock' | 'chip' | 'pick' | 'fed' | 'crowd' | 'dollar' | 'peace' | 'key' | 'warn' | 'check' | 'x'; size?: number; color?: string}> = ({k, size = 64, color = GOLD}) => {
  const s = {fill: 'none', stroke: color, strokeWidth: 3.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const P: Record<string, React.ReactElement> = {
    fuel: <><path d="M12 56 V12 Q12 8 16 8 H34 Q38 8 38 12 V56 M8 56 H42 M18 16 H32 V28 H18 Z M38 24 H44 Q48 24 48 30 V44 Q48 48 52 48 Q56 48 56 44 V22 L47 13" {...s} /></>,
    tower: <><path d="M24 56 L28 26 H36 L40 56 M16 56 H48 M20 12 H44 L40 26 H24 Z M32 12 V4" {...s} /></>,
    cart: <><path d="M6 10 H14 L20 42 H50 L56 20 H16" {...s} /><circle cx="24" cy="52" r="4" {...s} /><circle cx="46" cy="52" r="4" {...s} /></>,
    bill: <><path d="M16 6 H48 V58 L40 52 L32 58 L24 52 L16 58 Z M24 20 H40 M24 30 H40 M24 40 H34" {...s} /></>,
    bank: <><path d="M6 26 L32 10 L58 26 Z" {...s} /><path d="M12 28 V48 M24 28 V48 M40 28 V48 M52 28 V48" {...s} /><path d="M8 52 H56" {...s} /></>,
    fund: <><path d="M8 52 V12 M8 52 H56" {...s} /><path d="M14 42 L26 30 L36 38 L52 18" {...s} /><path d="M44 18 H52 V26" {...s} /></>,
    ring: <><circle cx="32" cy="38" r="16" {...s} /><path d="M24 18 L32 8 L40 18 L32 24 Z" {...s} /></>,
    coin: <><circle cx="32" cy="32" r="22" {...s} /><path d="M32 18 V46 M25 25 Q32 20 39 25 M25 39 Q32 44 39 39" {...s} /></>,
    lock: <><rect x="14" y="28" width="36" height="26" rx="5" {...s} /><path d="M22 28 V20 A10 10 0 0 1 42 20 V28" {...s} /><circle cx="32" cy="41" r="3" {...s} /></>,
    chip: <><rect x="16" y="16" width="32" height="32" rx="4" {...s} /><path d="M24 8 V16 M32 8 V16 M40 8 V16 M24 48 V56 M32 48 V56 M40 48 V56 M8 24 H16 M8 32 H16 M8 40 H16 M48 24 H56 M48 32 H56 M48 40 H56" {...s} /></>,
    pick: <><path d="M12 52 L40 24" {...s} /><path d="M20 14 Q38 6 54 22 L48 28 Q40 18 28 20 Z" {...s} /></>,
    fed: <><path d="M6 24 L32 8 L58 24" {...s} /><path d="M12 28 V50 M24 28 V50 M40 28 V50 M52 28 V50 M6 54 H58" {...s} /><path d="M26 22 H38" {...s} /></>,
    crowd: <><circle cx="20" cy="22" r="7" {...s} /><circle cx="44" cy="22" r="7" {...s} /><path d="M6 50 Q20 32 34 50 M30 50 Q44 32 58 50" {...s} /></>,
    dollar: <><circle cx="32" cy="32" r="22" {...s} /><path d="M38 24 Q32 18 26 24 Q24 31 32 32 Q40 33 38 40 Q32 46 26 40 M32 14 V50" {...s} /></>,
    peace: <><circle cx="32" cy="32" r="22" {...s} /><path d="M32 10 V54 M32 32 L16 48 M32 32 L48 48" {...s} /></>,
    key: <><rect x="8" y="24" width="48" height="26" rx="6" {...s} /><path d="M20 37 H44" {...s} /></>,
    warn: <><path d="M32 8 L58 54 H6 Z" {...s} /><path d="M32 24 V40 M32 46 V47" {...s} /></>,
    check: <path d="M12 34 L26 48 L52 16" {...s} />,
    x: <path d="M14 14 L50 50 M50 14 L14 50" {...s} />,
  };
  return <svg width={size} height={size} viewBox="0 0 64 64">{P[k]}</svg>;
};
