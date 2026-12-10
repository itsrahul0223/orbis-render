import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame, useVideoConfig} from 'remotion';
import {BG, GOLD, GOLD2, RED, TEAL, INK, DIM, GREEN, AMBER, CD, SW, ease, useS, rnd, Grain, StudyCard, Mark, TermDecode} from './kit';
import {type as T} from '../brand/lumina';

// Lumina W50 component library. Everything lays out from the composition size, so the same component serves
// the 1920x1080 long and the 1080x1920 Shorts. Colour roles (docs/style/lumina.md): gold = key idea,
// crimson = danger only, teal = data, green = non-drug actions.
export type P = Record<string, any>;
export const useCfg = () => {
  const {width: W, height: H} = useVideoConfig();
  const vert = H > W;
  return {W, H, vert, u: vert ? W / 1080 : W / 1920};
};

// ---------- shared pieces ----------
export const Bg: React.FC<{hue?: string; vignette?: boolean}> = ({hue = GOLD}) => {
  const t = useS(); const {W, H} = useCfg();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at ${30 + 8 * Math.sin(t * 0.4)}% ${35 + 6 * Math.cos(t * 0.3)}%, #14203a 0%, #080b14 64%)`}}>
      <div style={{position: 'absolute', left: W * 0.55, top: H * 0.08, width: 760, height: 760, borderRadius: 760, transform: `translate(${90 * Math.sin(t * 0.35)}px, ${50 * Math.cos(t * 0.5)}px)`, background: `radial-gradient(circle, ${hue}20, transparent 65%)`}} />
      <Grain />
    </AbsoluteFill>
  );
};

// Words reveal one after another (accent words in gold)
export const Words: React.FC<{text: string; size?: number; c?: string; d?: number; step?: number; weight?: number; align?: 'left' | 'center'; hl?: string[]; hlc?: string; font?: string; lh?: number; max?: number}> = ({text, size = T.head, c = INK, d = 0, step = 0.09, weight = 700, align = 'center', hl = [], hlc = GOLD, font = CD, lh = 1.1, max}) => {
  const s = useS(); const {vert} = useCfg();
  size = size * (vert ? 1.32 : 1);
  const words = text.split(' ');
  let bal = max;
  if (max && words.length >= 3) {
    const cw = size * 0.6; const gap = size * 0.28;
    const wl = words.map((w) => w.length * cw);
    const total = wl.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
    const lines = Math.max(1, Math.ceil(total / max));
    if (lines > 1) bal = Math.min(max, Math.max(Math.max(...wl) * 1.05, (total / lines) * 1.12));
  }
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', columnGap: size * 0.28, rowGap: size * 0.08, maxWidth: bal, fontFamily: font, fontWeight: weight, fontSize: size, lineHeight: lh, textShadow: '0 4px 28px rgba(0,0,0,.6)'}}>
      {words.map((w, i) => {
        const p = ease(d + i * step, d + i * step + 0.5, s);
        const k = w.replace(/[.,:;?!]/g, '').toLowerCase();
        return <span key={i} style={{display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 26}px)`, color: hl.map((x) => x.toLowerCase()).includes(k) ? hlc : c}}>{w}</span>;
      })}
    </div>
  );
};

const Center: React.FC<{children: React.ReactNode; top?: number; pad?: number; gap?: number}> = ({children, top = 0, pad = 0, gap = 0}) => (
  <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: top, paddingLeft: pad, paddingRight: pad, gap}}>{children}</AbsoluteFill>
);

const Label: React.FC<{t: string; c?: string; size?: number; d?: number}> = ({t, c = GOLD, size = 32, d = 0}) => {
  const s = useS(); const {vert} = useCfg(); size = size * (vert ? 1.3 : 1);
  return <div style={{fontFamily: SW, fontWeight: 600, fontSize: size, letterSpacing: 5, color: c, opacity: ease(d, d + 0.5, s), textTransform: 'uppercase'}}>{t}</div>;
};

// ---------- 1. HERO heart + ECG ----------
const HEART = 'M0 -62 C-30 -112 -118 -92 -118 -22 C-118 38 -50 78 0 128 C50 78 118 38 118 -22 C118 -92 30 -112 0 -62 Z';
export const HeartHero: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const t = useS();
  const bpm = p.bpm ?? 96; const calm = !!p.calm; const per = 60 / bpm;
  const ph = (t % per) / per; const env = Math.exp(-ph * 7) * (calm ? 0.5 : 1);
  const sc = (vert ? 2.3 : 3.0) * (1 + 0.07 * env);
  const cx = vert ? W / 2 : W * 0.34, cy = vert ? H * 0.55 : H * 0.46;
  const col = calm ? TEAL : GOLD;
  const n = 360; const wv = vert ? W - 160 : W * 0.78;
  const beat = (x: number) => { const m = ((x % 1) + 1) % 1; if (m < 0.1) return 0; if (m < 0.16) return -0.15; if (m < 0.2) return 0.1; if (m < 0.23) return -0.2; if (m < 0.27) return 1; if (m < 0.31) return -0.35; if (m < 0.5) return 0; if (m < 0.62) return 0.22; return 0; };
  const ey = vert ? H * 0.66 : H * 0.8, eh = 150 * u;
  const path = Array.from({length: n}).map((_, i) => `${i === 0 ? 'M' : 'L'}${(i / (n - 1)) * wv},${eh / 2 - beat(i / 70 - t / per * 0.25 * (bpm / 60) * 1.0) * eh * 0.46}`).join(' ');
  return (
    <AbsoluteFill>
      <Bg hue={col} />
      {[0, 1, 2].map((k) => { const q = ((t / per) + k / 3) % 1; return <div key={k} style={{position: 'absolute', left: cx - 200 * u * (1 + q * 1.4), top: cy - 200 * u * (1 + q * 1.4), width: 400 * u * (1 + q * 1.4), height: 400 * u * (1 + q * 1.4), borderRadius: 999, border: `3px solid ${col}`, opacity: (1 - q) * 0.35}} />; })}
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${cx} ${cy}) scale(${sc * u})`}>
          <path d={HEART} fill={`${col}22`} stroke={col} strokeWidth={4 / (sc * u) * 2.2} style={{filter: `drop-shadow(0 0 ${22 + 30 * env}px ${col})`}} />
          <path d="M-70 8 L-34 8 L-18 -34 L2 58 L22 -8 L38 8 L72 8" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />
        </g>
      </svg>
      <svg width={wv} height={eh} style={{position: 'absolute', left: (W - wv) / 2, top: ey, overflow: 'visible'}}><path d={path} fill="none" stroke={col} strokeWidth={4} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 10px ${col})`}} /></svg>
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.56, top: vert ? H * 0.14 : H * 0.28, width: vert ? W - 160 : W * 0.36, textAlign: vert ? 'center' : 'left'}}>
        {p.kicker && <Label t={p.kicker} c={col} />}
        {p.t && <div style={{marginTop: 18}}><Words text={p.t} size={(vert ? T.head * 0.82 : T.head) * 1} align={vert ? 'center' : 'left'} hl={p.hl ?? []} hlc={col} max={vert ? W - 160 : W * 0.36} /></div>}
        {p.sub && <div style={{marginTop: 22, fontFamily: SW, fontWeight: 500, fontSize: T.body * 0.8, color: DIM, opacity: ease(1, 1.8, t)}}>{p.sub}</div>}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 2. Statement ----------
export const Statement: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const s = useS();
  const sz = (p.size ?? T.head) * (vert ? 0.9 : 1.4);
  return (
    <AbsoluteFill>
      <Bg hue={p.hue ?? GOLD} />
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: 1}}>{[0.22, 0.34, 0.46, 0.58].map((k, i) => <circle key={i} cx={W / 2} cy={H / 2} r={Math.min(W, H) * k * (0.9 + 0.1 * ease(0, 1.5, s))} fill="none" stroke={p.hlc ?? GOLD} strokeOpacity={0.46 - i * 0.07} strokeWidth={4} strokeDasharray={p.dash ? `${60 + i * 20} ${40 + i * 10}` : undefined} />)}<line x1={0} y1={H * 0.5} x2={W} y2={H * 0.5} stroke={p.hlc ?? GOLD} strokeOpacity={0.06} /></svg>
      <Center pad={vert ? 80 : 200} gap={30 * u}>
        {p.kicker && <Label t={p.kicker} c={p.kc ?? GOLD} />}
        <Words text={p.l1} size={sz} hl={p.hl ?? []} hlc={p.hlc ?? GOLD} max={vert ? W - 160 : W - 400} />
        {p.l2 && <Words text={p.l2} size={sz * 0.74} c={p.c2 ?? GOLD2} d={0.9} weight={600} max={vert ? W - 160 : W - 400} />}
        {p.sub && <div style={{fontFamily: SW, fontWeight: 500, fontSize: T.body * 1.05, color: DIM, textAlign: 'center', maxWidth: vert ? W - 200 : W - 700, opacity: ease(1.4, 2.1, s), lineHeight: 1.35}}>{p.sub}</div>}
      </Center>
      {p.rule && <div style={{position: 'absolute', left: W / 2 - 80, top: H * 0.74, width: 160 * ease(0.4, 1.2, s), height: 4, background: p.hlc ?? GOLD, borderRadius: 4}} />}
    </AbsoluteFill>
  );
};

// ---------- 3. EVIDENCE source card ----------
export const Source: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const s = useS();
  const w = vert ? W - 140 : 1040;
  return (
    <AbsoluteFill>
      <Bg hue={p.hue ?? GOLD} />
      <div style={{position: 'absolute', left: vert ? 70 : W * 0.08, top: vert ? H * 0.14 : H * 0.14, width: vert ? W - 140 : W * 0.27}}>
        <Label t="Evidence" />
        {p.l && <div style={{marginTop: 16}}><Words text={p.l} size={(vert ? 64 : 68)} d={0.1} max={vert ? W - 140 : W * 0.27} hl={p.hl ?? []} /></div>}
        {p.note && <div style={{marginTop: 20, fontFamily: SW, fontWeight: 500, fontSize: 36, color: DIM, lineHeight: 1.35, opacity: ease(0.9, 1.6, s)}}>{p.note}</div>}
      </div>
      <div style={{position: 'absolute', left: vert ? 70 : 0, top: vert ? H * 0.36 : H * 0.02, width: vert ? 800 : W, filter: p.dark ? 'invert(0.92) hue-rotate(180deg) saturate(0.8)' : undefined, transform: vert ? 'scale(1.17)' : 'scale(1.05)', transformOrigin: vert ? 'top left' : '93% 30%'}}>
      <StudyCard x={vert ? 0 : W - w - W * 0.07} y={vert ? 0 : H * 0.2} w={vert ? 800 : w} d={0.15} journal={p.journal} title={p.title} lines={p.lines} hi={p.hi ?? 0} hiAt={p.hiAt ?? 1.4} tilt={p.tilt ?? -1.5} />
      </div>
      {p.stamp && <div style={{position: 'absolute', right: vert ? 90 : W * 0.1, bottom: vert ? H * 0.27 : H * 0.14, fontFamily: CD, fontWeight: 700, fontSize: vert ? 70 : 54, letterSpacing: 5, color: p.stampc ?? GOLD, border: `5px solid ${p.stampc ?? GOLD}`, borderRadius: 12, padding: '4px 22px', transform: 'rotate(-6deg)', opacity: ease(2.1, 2.4, s), background: 'rgba(11,12,15,.6)'}}>{p.stamp}</div>}
    </AbsoluteFill>
  );
};

// ---------- 4. HERO timeline of the 2026 regulatory review ----------
const EV = [
  {d: '15 Jul 2026', t: 'Working group writes to the MHRA', who: 'Royal College of Pharmacy + Royal College of Physicians', c: GOLD},
  {d: '6 Aug', t: 'MHRA reviews overdose harm data', who: 'Regulator', c: RED},
  {d: '17 Sep', t: 'Benefit and risk in anxiety, stronger warnings?', who: 'Regulator', c: GOLD},
  {d: '25 Sep 2026', t: 'Four organisations write to NICE', who: 'Open letter', c: TEAL},
];
export const Timeline: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const s = useS();
  const upto = p.upto ?? 4; const focus = p.focus ?? upto - 1;
  const x0 = vert ? 160 : W * 0.1, x1 = vert ? 160 : W * 0.9;
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.1, top: vert ? H * 0.14 : H * 0.12}}><Label t="2026 · licensed, and under review" /></div>
      {vert ? (
        <>
          <div style={{position: 'absolute', left: 160, top: H * 0.2, width: 6, height: H * 0.62 * ease(0, 1.4, s), background: `linear-gradient(${GOLD}, ${TEAL})`, borderRadius: 6}} />
          {EV.slice(0, upto).map((e, i) => {
            const q = ease(0.2 + i * 0.35, 0.8 + i * 0.35, s); const f = i === focus;
            return (
              <div key={i} style={{position: 'absolute', left: 130, top: H * 0.2 + i * (H * 0.17), width: W - 210, opacity: q, transform: `translateX(${(1 - q) * 40}px)`}}>
                <div style={{position: 'absolute', left: 0, top: 10, width: 66, height: 66, borderRadius: 66, background: BG, border: `5px solid ${e.c}`, boxShadow: f ? `0 0 40px ${e.c}` : 'none'}} />
                <div style={{marginLeft: 100, fontFamily: CD, fontWeight: 700, fontSize: 72, color: e.c}}>{e.d}</div>
                <div style={{marginLeft: 100, fontFamily: SW, fontWeight: 600, fontSize: 46, color: f ? INK : DIM, lineHeight: 1.25}}>{e.t}</div>
              </div>
            );
          })}
        </>
      ) : (
        <>
          <div style={{position: 'absolute', left: x0, top: H * 0.5, width: (x1 - x0) * ease(0, 1.6, s), height: 6, background: `linear-gradient(90deg, ${GOLD}, ${TEAL})`, borderRadius: 6}} />
          {EV.slice(0, upto).map((e, i) => {
            const cx = x0 + ((x1 - x0) * (i + 0.5)) / 4; const q = ease(0.3 + i * 0.4, 0.9 + i * 0.4, s); const f = i === focus; const up = i % 2 === 0;
            return (
              <React.Fragment key={i}>
                <div style={{position: 'absolute', left: cx - 30, top: H * 0.5 - 27, width: 60, height: 60, borderRadius: 60, background: BG, border: `6px solid ${e.c}`, opacity: q, boxShadow: f ? `0 0 46px ${e.c}` : 'none', transform: `scale(${0.6 + 0.4 * q})`}} />
                <div style={{position: 'absolute', left: cx - 260, top: up ? H * 0.2 : H * 0.6, width: 520, textAlign: 'center', opacity: q, transform: `translateY(${(1 - q) * (up ? -30 : 30)}px)`}}>
                  <div style={{fontFamily: CD, fontWeight: 700, fontSize: 64, color: e.c}}>{e.d}</div>
                  <div style={{fontFamily: SW, fontWeight: 600, fontSize: 34, color: f ? INK : DIM, lineHeight: 1.25, marginTop: 8}}>{e.t}</div>
                  <div style={{fontFamily: SW, fontWeight: 500, fontSize: 24, color: DIM, marginTop: 8}}>{e.who}</div>
                </div>
              </React.Fragment>
            );
          })}
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- 5. METAPHOR split: two documents with different jobs ----------
export const Split: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const s = useS();
  const cw = vert ? W - 140 : W * 0.38; const ch = vert ? H * 0.3 : H * 0.5;
  const card = (x: number, y: number, title: string, body: string, c: string, d: number, on: boolean, mark?: string) => {
    const q = ease(d, d + 0.7, s);
    return (
      <div style={{position: 'absolute', left: x, top: y + (1 - q) * 40, width: cw, height: ch, opacity: q * (on ? 1 : 0.45), borderRadius: 22, padding: 44 * u, boxSizing: 'border-box', background: 'linear-gradient(145deg, rgba(24,36,62,.96), rgba(12,18,34,.96))', border: `2px solid ${on ? c : c + '55'}`, boxShadow: on ? `0 0 60px ${c}44, 0 24px 60px rgba(0,0,0,.6)` : '0 24px 60px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: SW, fontWeight: 600, fontSize: vert ? 34 : 40, letterSpacing: 5, color: c}}>{title}</div>
        <div style={{marginTop: 24, fontFamily: CD, fontWeight: 600, fontSize: vert ? 66 : 78, color: INK, lineHeight: 1.15}}>{body}</div>
        {mark && <div style={{position: 'absolute', right: 34, bottom: 24, fontFamily: CD, fontWeight: 700, fontSize: 40, color: c, opacity: ease(d + 0.9, d + 1.3, s)}}>{mark}</div>}
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Bg />
      {p.kicker && <div style={{position: 'absolute', left: vert ? 80 : W * 0.08, top: vert ? H * 0.14 : H * 0.16}}><Label t={p.kicker} /></div>}
      {card(vert ? 70 : W * 0.08, vert ? H * 0.16 : H * 0.26, p.lt, p.lb, TEAL, 0.1, p.hl !== 'r', p.lm)}
      {card(vert ? 70 : W * 0.54, vert ? H * 0.52 : H * 0.26, p.rt, p.rb, GOLD, p.rd ?? 0.9, p.hl !== 'l', p.rm)}
      {p.mid && <div style={{position: 'absolute', left: 0, width: W, top: vert ? H * 0.46 : H * 0.84, textAlign: 'center', fontFamily: CD, fontWeight: 600, fontSize: vert ? 44 : 64, color: GOLD2, opacity: ease(p.midd ?? 1.8, (p.midd ?? 1.8) + 0.6, s)}}>{p.mid}</div>}
    </AbsoluteFill>
  );
};

// ---------- 6. HERO receptor docking (adrenaline docks, the blocker sits in the way) ----------
export const Receptor: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const t = useS();
  const mode: string = p.mode ?? 'dock'; // cells | dock | block
  const n = vert ? 4 : 7; const baseY = vert ? H * 0.62 : H * 0.7;
  const rx = (i: number) => (W * (vert ? 0.14 : 0.12)) + (i * (W * (vert ? 0.72 : 0.76))) / (n - 1);
  return (
    <AbsoluteFill>
      <Bg hue={mode === 'block' ? TEAL : GOLD} />
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        <defs><linearGradient id="mem" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f2e48" /><stop offset="1" stopColor="#0d1424" /></linearGradient></defs>
        <rect x={0} y={baseY} width={W} height={H - baseY} fill="url(#mem)" />
        <path d={`M0 ${baseY} ${Array.from({length: 30}).map((_, i) => `Q${(i + 0.5) * (W / 30)} ${baseY + (i % 2 ? 14 : -14)} ${(i + 1) * (W / 30)} ${baseY}`).join(' ')}`} fill="none" stroke="#c9a24a" strokeWidth={6} />
        {Array.from({length: n}).map((_, i) => {
          const x = rx(i);
          const arrive = 0.2 + i * 0.12;
          const q = Math.min(1, Math.max(0, (t - arrive) / 0.6));
          const bounced = mode === 'block';
          const blk = ease(0.4 + i * 0.12, 1.1 + i * 0.12, t);
          const dockedGlow = mode === 'dock' ? q : 0;
          // adrenaline particle path
          let py = baseY - 560 * u + (baseY - 60 * u - (baseY - 560 * u)) * q;
          let px = x;
          if (bounced) { const bq = Math.min(1, Math.max(0, (t - (1.6 + i * 0.3)) / 1.0)); py = baseY - 300 * u - 260 * u * Math.sin(bq * Math.PI) * 0 - 340 * u * bq; px = x + (i % 2 ? 1 : -1) * 120 * u * bq; if (t < 1.6 + i * 0.3) { const dq = Math.min(1, Math.max(0, (t - (0.4 + i * 0.3)) / 1.2)); py = baseY - 560 * u + 300 * u * dq; px = x; } }
          const a = mode === 'cells' ? 0 : 1;
          const pulse = mode === 'dock' && p.msgs ? ease(0.6 + i * 0.08, 1.2 + i * 0.08, t) : 0;
          return (
            <g key={i}>
              <g transform={`translate(${x} ${baseY})`}>
                <path d={`M-18 0 L-18 -${70 * u} L-${46 * u} -${130 * u} L-${28 * u} -${142 * u} L0 -${96 * u} L${28 * u} -${142 * u} L${46 * u} -${130 * u} L18 -${70 * u} L18 0 Z`} fill={dockedGlow > 0.5 ? '#b8892a' : '#7a5a2a'} stroke={dockedGlow > 0.5 ? GOLD : '#c79a52'} strokeWidth={3} style={{filter: dockedGlow > 0.5 ? `drop-shadow(0 0 ${26 * dockedGlow}px ${GOLD})` : 'none'}} />
                {mode === 'block' && <path d={`M-${60 * u} -${150 * u} Q0 -${215 * u} ${60 * u} -${150 * u} L${44 * u} -${112 * u} L-${44 * u} -${112 * u} Z`} fill={`${TEAL}cc`} stroke={TEAL} strokeWidth={3} opacity={blk} transform={`translate(0 ${(1 - blk) * -90})`} style={{filter: `drop-shadow(0 0 22px ${TEAL})`}} />}
              </g>
              {pulse > 0 && [0, 1].map((k) => <path key={k} d={`M${x - 26} ${baseY - 190 * u - k * 34 * u} l 26 -22 l 26 22`} stroke={GOLD} strokeWidth={8} strokeLinecap="round" fill="none" opacity={pulse * (0.8 - k * 0.35)} />)}
              {a > 0 && <circle cx={px} cy={py - 150 * u} r={17 * u} fill={GOLD} opacity={bounced && t > 1.6 + i * 0.3 ? 1 - Math.min(1, (t - 1.6 - i * 0.3) / 1.4) : 1} style={{filter: `drop-shadow(0 0 16px ${GOLD})`}} />}
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.08, top: vert ? H * 0.14 : H * 0.1, width: vert ? W - 160 : W * 0.8}}>
        {p.kicker && <Label t={p.kicker} c={mode === 'block' ? TEAL : GOLD} />}
        <div style={{marginTop: 16}}><Words text={p.t ?? ''} size={vert ? 70 : T.head} max={vert ? W - 160 : W * 0.8} hl={p.hl ?? []} hlc={mode === 'block' ? TEAL : GOLD} align="left" /></div>
      </div>
      {mode === 'dock' && p.msgs && (
        <div style={{position: 'absolute', left: 0, width: W, top: vert ? H * 0.32 : H * 0.22, textAlign: 'center'}}>
          {p.msgs.map((m: string, i: number) => <div key={i} style={{fontFamily: CD, fontWeight: 700, fontSize: vert ? 64 : 76, color: GOLD2, letterSpacing: 4, opacity: ease(p.msgd + i * 0.6, p.msgd + i * 0.6 + 0.4, t), transform: `translateY(${(1 - ease(p.msgd + i * 0.6, p.msgd + i * 0.6 + 0.4, t)) * 20}px)`, textTransform: 'uppercase'}}>{m}</div>)}
        </div>
      )}
      <div style={{position: 'absolute', left: 0, width: W, bottom: vert ? H * 0.2 : H * 0.07, textAlign: 'center', fontFamily: SW, fontWeight: 600, fontSize: 38, letterSpacing: 4, color: DIM}}>{p.cap ?? ''}</div>
    </AbsoluteFill>
  );
};

// ---------- 7. METAPHOR phone on a desk ----------
export const PhoneDesk: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const t = useS();
  const stage: string = p.stage ?? 'rattle'; // rattle | cloth | calm | flip
  const deskY = vert ? H * 0.62 : H * 0.7;
  const rattle = stage === 'rattle' ? 1 : stage === 'cloth' ? Math.max(0, 1 - t / 1.4) : 0;
  const jx = Math.sin(t * 60) * 7 * rattle, jy = Math.cos(t * 47) * 5 * rattle;
  const flip = stage === 'flip' ? ease(0.2, 1.1, t, Easing.inOut(Easing.cubic)) : 0;
  const big = stage === 'flip' ? 1.25 : 1;
  const pw = 230 * u * (vert ? 1.25 : 1.35) * big, ph = 430 * u * (vert ? 1.25 : 1.35) * big;
  const cx = vert ? W / 2 : W * 0.7, top = deskY;
  const cloth = stage === 'cloth' ? ease(0, 1.2, t, Easing.out(Easing.cubic)) : stage === 'calm' || stage === 'flip' ? 1 : 0;
  const msgs = ['09:41  “Are you ready?”', '09:42  “One hour left”', '09:43  “Did you revise?”', '09:44  “Hall opens now”'];
  return (
    <AbsoluteFill>
      <Bg hue={stage === 'calm' || stage === 'flip' ? TEAL : GOLD} />
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={0} y={deskY} width={W} height={H - deskY} fill="#15213a" />
        <rect x={0} y={deskY} width={W} height={10} fill="#c9a24a" />
        {stage === 'calm' && p.rings !== false && [0, 1, 2, 3].map((k) => <circle key={k} cx={cx} cy={deskY - ph * 0.5} r={ph * (0.5 + k * 0.2)} fill="none" stroke={TEAL} strokeWidth={5} strokeOpacity={(0.6 - k * 0.12) * ease(0, 1.2, t)} />)}
        {stage === 'calm' && p.rings !== false && <circle cx={cx} cy={deskY - ph * 0.5} r={ph * 0.9} fill={`${TEAL}14`} />}
        {rattle > 0 && [-1, 1].map((sg) => [0, 1, 2].map((k) => <path key={`${sg}${k}`} d={`M${cx + sg * (pw / 2 + 40 + k * 34)} ${deskY - 80 - k * 12} q ${sg * 22} 40 0 80`} stroke={GOLD} strokeWidth={5} fill="none" opacity={(0.8 - k * 0.22) * rattle * (0.5 + 0.5 * Math.sin(t * 40 + k))} />))}
        {/* cloth */}
        <g opacity={cloth > 0 ? 1 : 0} transform={`translate(${-(1 - cloth) * 520} 0)`}><rect x={cx - pw * 1.0} y={deskY - 22} width={pw * 2.0} height={22} rx={11} fill="#14565e" /><rect x={cx - pw * 0.9} y={deskY - 44} width={pw * 1.8} height={26} rx={13} fill="#1d6f78" /><rect x={cx - pw * 0.78} y={deskY - 64} width={pw * 1.56} height={26} rx={13} fill={TEAL} /><path d={`M${cx - pw * 0.7} ${deskY - 52} q ${pw * 0.35} 8 ${pw * 1.4} 0`} stroke="#ffffff" strokeOpacity={0.3} strokeWidth={3} fill="none" /></g>
        {/* phone */}
        <g transform={`translate(${cx + jx} ${top - 62 * cloth + jy}) scale(${Math.cos(flip * Math.PI)} 1)`}>
          <rect x={-pw / 2} y={-ph} width={pw} height={ph} rx={36 * u} fill={flip > 0.5 ? '#14161b' : '#0e0e11'} stroke={stage === 'rattle' ? GOLD : TEAL} strokeWidth={5} />
          <rect x={pw / 2 - 1} y={-ph * 0.7} width={8} height={ph * 0.14} rx={4} fill={stage === 'rattle' ? GOLD : TEAL} opacity={0.8} />
          <rect x={-pw / 2 - 7} y={-ph * 0.76} width={8} height={ph * 0.08} rx={4} fill={stage === 'rattle' ? GOLD : TEAL} opacity={0.8} />
          <rect x={-pw / 2 + 4} y={-ph + 4} width={pw * 0.42} height={ph - 8} rx={30 * u} fill="#ffffff" opacity={0.035} />
          {flip < 0.5 && <g><rect x={-pw / 2 + 26} y={-ph + 30} width={pw * 0.34} height={pw * 0.34} rx={18} fill="#0a0c12" stroke={stage === 'rattle' ? GOLD : TEAL} strokeWidth={3} /><circle cx={-pw / 2 + 26 + pw * 0.09} cy={-ph + 30 + pw * 0.09} r={pw * 0.055} fill="#1a2540" stroke={INK} strokeWidth={2} /><circle cx={-pw / 2 + 26 + pw * 0.25} cy={-ph + 30 + pw * 0.09} r={pw * 0.055} fill="#1a2540" stroke={INK} strokeWidth={2} /><circle cx={-pw / 2 + 26 + pw * 0.17} cy={-ph + 30 + pw * 0.25} r={pw * 0.055} fill="#1a2540" stroke={INK} strokeWidth={2} /></g>}
          <rect x={-pw * 0.14} y={-ph + 18} width={pw * 0.28} height={14} rx={7} fill="#05060a" />
          {flip < 0.5 && <rect x={-pw / 2 + 14} y={-ph + 14} width={pw - 28} height={ph - 28} rx={26 * u} fill={`${stage === 'rattle' ? GOLD : TEAL}18`} />}
          {flip > 0.5 && msgs.slice(0, 3).map((m, i) => <g key={i} transform="scale(-1 1)"><rect x={-pw / 2 + 18} y={-ph + 60 + i * 120 * u} width={pw - 36} height={96 * u} rx={14} fill={`${GOLD}33`} stroke={GOLD} strokeWidth={2} /><text x={-pw / 2 + 28} y={-ph + 60 + i * 120 * u + 58 * u} fill={INK} fontFamily={SW} fontSize={29 * u} fontWeight={700}>{m.slice(7)}</text></g>)}
        </g>
      </svg>
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.08, top: vert ? H * 0.14 : H * 0.12, width: vert ? W - 160 : W * 0.42}}>
        {p.kicker && <Label t={p.kicker} c={stage === 'calm' || stage === 'flip' ? TEAL : GOLD} />}
        <div style={{marginTop: 16}}><Words text={p.t ?? ''} size={vert ? 72 : T.head + 4} align="left" hl={p.hl ?? []} hlc={stage === 'rattle' ? GOLD : TEAL} max={vert ? W - 160 : W * 0.42} /></div>
      </div>
      {p.cap && <div style={{position: 'absolute', left: vert ? 80 : W * 0.08, top: vert ? H * 0.72 : H * 0.56, width: vert ? W - 160 : W * 0.42, textAlign: vert ? 'center' : 'left', fontFamily: SW, fontWeight: 600, fontSize: 52, color: stage === 'flip' ? GOLD2 : DIM, lineHeight: 1.3, opacity: ease(0.6, 1.2, t)}}>{p.cap}</div>}
    </AbsoluteFill>
  );
};

// ---------- 8. DATA people grid for the Steenen 2016 review ----------
const GROUPS = [
  {k: 'Panic disorder', n: 130, s: 4, c: TEAL},
  {k: 'Specific phobia', n: 37, s: 2, c: GOLD},
  {k: 'Social phobia', n: 16, s: 1, c: AMBER},
  {k: 'PTSD', n: 19, s: 1, c: '#c9b9ff'},
];
export const People: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const t = useS();
  const upto = p.upto ?? 4; const total = !!p.total;
  const cols = vert ? 14 : 21; const gap = vert ? 56 : 40; const r = vert ? 20 : 14;
  const gx = vert ? (W - (cols - 1) * gap) / 2 : W * 0.08, gy = vert ? H * 0.34 : H * 0.34;
  let idx = 0;
  const dots: React.ReactElement[] = [];
  GROUPS.forEach((g, gi) => {
    for (let i = 0; i < g.n; i++) {
      const id = idx++; const col = id % cols, row = Math.floor(id / cols);
      const shown = gi < upto; const at = gi * 0.9 + (i / g.n) * 0.7;
      const q = shown ? ease(at * (p.fast ? 0.2 : 1), at * (p.fast ? 0.2 : 1) + 0.35, t) : 0;
      dots.push(<circle key={id} cx={gx + col * gap} cy={gy + row * gap} r={r * (0.4 + 0.6 * q)} fill={g.c} opacity={q * (total ? 1 : 0.95)} />);
    }
  });
  const rows = Math.ceil(202 / cols);
  return (
    <AbsoluteFill>
      <Bg hue={TEAL} />
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.08, top: vert ? H * 0.14 : H * 0.1}}>
        <Label t="Steenen 2016 · 8 studies" c={TEAL} />
        <div style={{marginTop: 14, fontFamily: CD, fontWeight: 700, fontSize: vert ? 64 : T.subhead + 8, color: INK}}>{total ? '202 people, 4 conditions' : p.t ?? 'Who was in the trials?'}</div>
      </div>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        {dots}
        {total && <rect x={gx - gap} y={gy - gap} width={(cols - 1) * gap + 2 * gap} height={(rows - 1) * gap + 2 * gap} rx={18} fill="none" stroke={GOLD} strokeWidth={4} strokeDasharray="14 12" opacity={ease(0.3, 1, t)} />}
      </svg>
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.08, top: vert ? H * 0.78 : H * 0.74, width: vert ? W - 160 : W * 0.84, display: 'flex', flexWrap: 'wrap', gap: vert ? '14px 28px' : '14px 44px'}}>
        {GROUPS.map((g, i) => i < upto && (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: ease(i * 0.9, i * 0.9 + 0.4, t) }}>
            <div style={{width: 22, height: 22, borderRadius: 22, background: g.c}} />
            <div style={{fontFamily: CD, fontWeight: 700, fontSize: vert ? 40 : 44, color: g.c}}>{g.n}</div>
            <div style={{fontFamily: SW, fontWeight: 500, fontSize: vert ? 28 : 32, color: INK}}>{g.k}, {g.s} {g.s === 1 ? 'study' : 'studies'}</div>
          </div>
        ))}
      </div>
      {total && <div style={{position: 'absolute', left: 0, width: W, top: vert ? H * 0.9 : H * 0.88, textAlign: 'center', fontFamily: SW, fontWeight: 600, fontSize: 34, letterSpacing: 4, color: GOLD2, opacity: ease(1, 1.7, t)}}>ABOUT ONE LECTURE HALL</div>}
    </AbsoluteFill>
  );
};

// ---------- 9. METAPHOR exam hall ----------
export const Hall: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const t = useS();
  const stage: string = p.stage ?? 'silent'; // silent | heart | pen | clock | gone
  const cols = vert ? 5 : 9, rows = vert ? 6 : 4;
  const sx = vert ? W * 0.12 : W * 0.1, sw = vert ? W * 0.76 : W * 0.8, sy = vert ? H * 0.3 : H * 0.28, sh = vert ? H * 0.4 : H * 0.5;
  const fx = Math.floor(cols / 2), fy = Math.floor(rows / 2);
  const per = 0.55; const env = Math.exp(-((t % per) / per) * 6);
  return (
    <AbsoluteFill>
      <Bg hue={stage === 'heart' || stage === 'pen' ? RED : GOLD} />
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: cols * rows}).map((_, k) => {
          const c = k % cols, r = Math.floor(k / cols);
          const x = sx + (c * sw) / (cols - 1), y = sy + (r * sh) / (rows - 1);
          const focus = c === fx && r === fy;
          const dw = (vert ? 120 : 112) * u * (focus ? 1.5 : 1), dh = (vert ? 72 : 62) * u * (focus ? 1.5 : 1);
          const appear = ease(0.05 + rnd(k) * 0.8, 0.6 + rnd(k) * 0.8, t);
          return (
            <g key={k} opacity={appear * (focus ? 1 : 0.55)}>
              {focus && stage !== 'silent' && [0, 1, 2].map((q) => { const z = ((t / per) + q / 3) % 1; return <circle key={q} cx={x} cy={y} r={60 * u + z * 260 * u} fill="none" stroke={RED} strokeWidth={4} opacity={(1 - z) * 0.55} />; })}
              <rect x={x - dw / 2} y={y - dh / 2} width={dw} height={dh} rx={10} fill={focus ? '#2a2217' : '#171512'} stroke={focus ? (stage === 'silent' ? GOLD : RED) : '#4a3d27'} strokeWidth={focus ? 4 : 2} />
              {focus && stage === 'pen' && <line x1={x - 30 * u + Math.sin(t * 70) * 6} y1={y - 8} x2={x + 36 * u + Math.sin(t * 70) * 6} y2={y + 6} stroke={INK} strokeWidth={5} strokeLinecap="round" />}
              {focus && stage === 'heart' && <circle cx={x} cy={y} r={(14 + 10 * env) * u} fill={RED} opacity={0.9} />}
              {focus && stage === 'clock' && <g><circle cx={x} cy={y} r={34 * u} fill="none" stroke={GOLD} strokeWidth={4} /><line x1={x} y1={y} x2={x + Math.sin(t * 2) * 24 * u} y2={y - Math.cos(t * 2) * 24 * u} stroke={GOLD} strokeWidth={4} strokeLinecap="round" /></g>}
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.1, top: vert ? H * 0.14 : H * 0.09, width: vert ? W - 160 : W * 0.8}}>
        {p.kicker && <Label t={p.kicker} />}
        <div style={{marginTop: 16}}><Words text={p.t ?? ''} size={vert ? 76 : T.head - 6} align="left" max={vert ? W - 160 : W * 0.8} hl={p.hl ?? []} hlc={stage === 'silent' || stage === 'clock' ? GOLD : RED} /></div>
      </div>
      {p.cap && <div style={{position: 'absolute', left: 0, width: W, top: vert ? H * 0.78 : H * 0.84, textAlign: 'center', fontFamily: SW, fontWeight: 600, fontSize: 36, color: DIM, opacity: ease(0.8, 1.4, t)}}>{p.cap}</div>}
    </AbsoluteFill>
  );
};

// ---------- 10. DATA qualitative bars (musicians / comparisons) ----------
export const Bars: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const t = useS();
  const rows: {l: string; v: number; c?: string; tag?: string; d?: number}[] = p.rows;
  const bw = vert ? W - 200 : W * 0.5;
  return (
    <AbsoluteFill>
      <Bg hue={p.hue ?? TEAL} />
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.08, top: vert ? H * 0.14 : H * 0.12, width: vert ? W - 160 : W * 0.8}}>
        {p.kicker && <Label t={p.kicker} c={TEAL} />}
        <div style={{marginTop: 14}}><Words text={p.t ?? ''} size={vert ? 66 : T.head - 4} align="left" max={vert ? W - 160 : W * 0.8} hl={p.hl ?? []} /></div>
      </div>
      <div style={{position: 'absolute', left: vert ? 100 : W * 0.08, top: vert ? H * 0.34 : H * 0.4, width: W - (vert ? 200 : W * 0.16)}}>
        {rows.map((r, i) => {
          const d = r.d ?? 0.4 + i * 0.7; const q = ease(d, d + 1.1, t);
          const c = r.c ?? TEAL;
          return (
            <div key={i} style={{marginBottom: (vert ? 56 : 44) * u, opacity: ease(d, d + 0.3, t)}}>
              <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: CD, fontWeight: 600, fontSize: vert ? 40 : 40, color: INK}}><span>{r.l}</span><span style={{color: c}}>{r.tag ?? ''}</span></div>
              <div style={{marginTop: 12, height: 44 * u, width: bw * 1.0, borderRadius: 12, background: '#1d1a12'}}><div style={{width: `${r.v * q * 100}%`, height: '100%', borderRadius: 12, background: c, boxShadow: `0 0 26px ${c}66`}} /></div>
            </div>
          );
        })}
      </div>
      {p.note && <div style={{position: 'absolute', left: vert ? 80 : W * 0.08, bottom: vert ? H * 0.17 : H * 0.12, width: vert ? W - 160 : W * 0.8, fontFamily: SW, fontWeight: 600, fontSize: 32, color: GOLD2, lineHeight: 1.3, opacity: ease(2.2, 2.9, t)}}>{p.note}</div>}
    </AbsoluteFill>
  );
};

// ---------- 11. HERO before vs after the concert ----------
export const BeforeAfter: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const t = useS();
  const step = p.step ?? 2; // 1 = before, 2 = after
  const phase = step === 1 ? 0 : ease(0.8, 2.0, t, Easing.inOut(Easing.cubic));
  const colw = vert ? W - 200 : W * 0.34;
  const mk = (x: number, y: number, title: string, c: string, before: number, after: number, note: string) => {
    const v = before + (after - before) * phase;
    const a = ease(0.1, 0.8, t);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: colw, opacity: a}}>
        <div style={{fontFamily: CD, fontWeight: 700, fontSize: vert ? 52 : 58, color: c}}>{title}</div>
        <div style={{marginTop: 18, height: 70 * u, borderRadius: 16, background: '#1d1a12'}}><div style={{height: '100%', width: `${v * 100}%`, borderRadius: 16, background: c, boxShadow: `0 0 30px ${c}77`}} /></div>
        <div style={{marginTop: 14, fontFamily: SW, fontWeight: 500, fontSize: 30, color: DIM}}>{note}</div>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Bg hue={step === 1 ? RED : TEAL} />
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.1, top: vert ? H * 0.14 : H * 0.12}}>
        <Label t={step === 1 ? 'Before the performance' : 'Right after the concert'} c={step === 1 ? RED : TEAL} />
        <div style={{marginTop: 14}}><Words text={p.t ?? ''} size={vert ? 70 : T.head + 4} align="left" max={vert ? W - 160 : W * 0.8} hl={p.hl ?? []} /></div>
      </div>
      {mk(vert ? 100 : W * 0.1, vert ? H * 0.36 : H * 0.45, 'Heart rate', TEAL, 0.38, 0.38, 'lower on the beta blocker')}
      {mk(vert ? 100 : W * 0.56, vert ? H * 0.58 : H * 0.45, 'Stage fright', RED, 0.82, step === 1 ? 0.82 : 0.42, step === 1 ? 'unchanged before' : 'lower after')}
    </AbsoluteFill>
  );
};

// ---------- 12. Body map: receptors run heart AND airways ----------
export const BodyMap: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const t = useS();
  const per = 0.9; const env = Math.exp(-((t % per) / per) * 5);
  const cx = vert ? W / 2 : W * 0.66, cy = vert ? H * 0.5 : H * 0.52; const s = (vert ? 1.1 : 1.15) * u * 1.25;
  const lungGlow = p.focus === 'lungs' || p.focus === 'both' ? ease(0.4, 1.2, t) : 0;
  const heartGlow = p.focus === 'heart' || p.focus === 'both' ? ease(0.2, 0.9, t) : 0;
  return (
    <AbsoluteFill>
      <Bg hue={p.focus === 'lungs' ? RED : GOLD} />
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${cx} ${cy}) scale(${s})`}>
          <path d="M-60 -170 C-190 -170 -270 -40 -250 110 C-240 190 -150 210 -100 170 C-70 140 -60 80 -60 20 Z" fill={`${RED}14`} stroke={lungGlow > 0 ? RED : '#6b5a3a'} strokeWidth={5} style={{filter: lungGlow > 0 ? `drop-shadow(0 0 ${30 * lungGlow}px ${RED})` : 'none'}} />
          <path d="M60 -170 C190 -170 270 -40 250 110 C240 190 150 210 100 170 C70 140 60 80 60 20 Z" fill={`${RED}14`} stroke={lungGlow > 0 ? RED : '#6b5a3a'} strokeWidth={5} style={{filter: lungGlow > 0 ? `drop-shadow(0 0 ${30 * lungGlow}px ${RED})` : 'none'}} />
          <path d="M0 -190 L0 -60 M0 -60 L-40 -10 M0 -60 L40 -10" stroke="#9c8650" strokeWidth={8} fill="none" strokeLinecap="round" />
          <g transform={`translate(-14 40) scale(${0.62 * (1 + 0.07 * env)})`}><path d={HEART} fill={`${GOLD}33`} stroke={heartGlow > 0 ? GOLD : '#8a7440'} strokeWidth={8} style={{filter: heartGlow > 0 ? `drop-shadow(0 0 ${28 * heartGlow}px ${GOLD})` : 'none'}} /></g>
          {[[-150, -10], [-190, 70], [-120, 90], [150, -10], [190, 70], [120, 90]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill={TEAL} opacity={ease(0.6 + i * 0.12, 1.0 + i * 0.12, t) * (0.5 + 0.5 * Math.sin(t * 4 + i))} style={{filter: `drop-shadow(0 0 10px ${TEAL})`}} />)}
          {[[-26, 20], [30, 36], [4, 70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={TEAL} opacity={ease(0.4 + i * 0.12, 0.8 + i * 0.12, t)} style={{filter: `drop-shadow(0 0 10px ${TEAL})`}} />)}
        </g>
      </svg>
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.07, top: vert ? H * 0.14 : H * 0.2, width: vert ? W - 160 : W * 0.36}}>
        {p.kicker && <Label t={p.kicker} />}
        <div style={{marginTop: 16}}><Words text={p.t ?? ''} size={vert ? 68 : T.head + 6} align="left" max={vert ? W - 160 : W * 0.36} hl={p.hl ?? []} hlc={p.hlc ?? GOLD} /></div>
        {p.sub && <div style={{marginTop: 22, fontFamily: SW, fontWeight: 500, fontSize: 32, color: DIM, lineHeight: 1.35, opacity: ease(1.2, 1.9, t)}}>{p.sub}</div>}
      </div>
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.07, bottom: vert ? H * 0.17 : H * 0.12, display: 'flex', alignItems: 'center', gap: 14, fontFamily: SW, fontWeight: 600, fontSize: 28, color: TEAL, opacity: ease(0.8, 1.4, t)}}><div style={{width: 18, height: 18, borderRadius: 18, background: TEAL}} />beta receptors</div>
    </AbsoluteFill>
  );
};

// ---------- 13. Checklist (danger crosses or green actions) ----------
export const Checklist: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const t = useS();
  const items: {t: string; ok?: boolean; d?: number}[] = p.items;
  return (
    <AbsoluteFill>
      <Bg hue={p.green ? GREEN : p.danger ? RED : GOLD} />
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.1, top: vert ? H * 0.14 : H * 0.14, width: vert ? W - 160 : W * 0.8}}>
        {p.kicker && <Label t={p.kicker} c={p.green ? GREEN : p.danger ? RED : GOLD} />}
        <div style={{marginTop: 16}}><Words text={p.t ?? ''} size={vert ? 68 : T.head + 6} align="left" max={vert ? W - 160 : W * 0.8} hl={p.hl ?? []} hlc={p.green ? GREEN : p.danger ? RED : GOLD} /></div>
      </div>
      <div style={{position: 'absolute', left: vert ? 100 : W * 0.1, top: vert ? H * 0.34 : H * 0.42}}>
        {items.map((it, i) => {
          const d = it.d ?? 0.7 + i * 0.7; const q = ease(d, d + 0.5, t);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 28, marginBottom: (vert ? 34 : 24) * u, opacity: q, transform: `translateX(${(1 - q) * -50}px)`}}>
              <Mark ok={it.ok ?? true} size={(vert ? 76 : 84)} />
              <div style={{fontFamily: CD, fontWeight: 600, fontSize: vert ? 52 : 80, color: INK, maxWidth: vert ? W - 260 : W * 0.8, lineHeight: 1.15}}>{it.t}</div>
            </div>
          );
        })}
      </div>
      {p.note && <div style={{position: 'absolute', left: vert ? 80 : W * 0.1, bottom: vert ? H * 0.17 : H * 0.12, width: vert ? W - 160 : W * 0.8, fontFamily: SW, fontWeight: 600, fontSize: 32, color: GOLD2, opacity: ease(p.noted ?? 2.5, (p.noted ?? 2.5) + 0.6, t)}}>{p.note}</div>}
    </AbsoluteFill>
  );
};

// ---------- 14. Action scenes (green = non-drug actions) ----------
export const Action: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const t = useS();
  const kind: string = p.kind;
  const cx = vert ? W / 2 : W * 0.7, cy = vert ? H * 0.5 : H * 0.5;
  const sc = (vert ? 1.15 : 1.4) * u;
  const icon = (() => {
    if (kind === 'clock') return (<g><circle r={120} fill="none" stroke={GREEN} strokeWidth={9} />{Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-100} x2={0} y2={-112} stroke={GREEN} strokeWidth={5} transform={`rotate(${i * 30})`} />)}<line x1={0} y1={0} x2={0} y2={-84} stroke={INK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 36})`} /><line x1={0} y1={0} x2={0} y2={-56} stroke={GOLD} strokeWidth={9} strokeLinecap="round" transform={`rotate(${t * 3})`} /></g>);
    if (kind === 'breath') { const b = 0.5 + 0.5 * Math.sin(t * 1.2 - Math.PI / 2); return (<g><circle r={60 + 90 * b} fill={`${GREEN}22`} stroke={GREEN} strokeWidth={8} style={{filter: `drop-shadow(0 0 ${20 + 24 * b}px ${GREEN})`}} /><text y={14} textAnchor="middle" fill={INK} fontFamily={CD} fontWeight={700} fontSize={40}>{b > 0.5 ? 'out' : 'in'}</text></g>); }
    if (kind === 'sleep') return (<g><path d="M40 -120 A130 130 0 1 0 110 80 A100 100 0 1 1 40 -120 Z" fill={`${GREEN}33`} stroke={GREEN} strokeWidth={8} style={{filter: `drop-shadow(0 0 22px ${GREEN})`}} />{[[-120, -120, 10], [100, -140, 7], [140, -40, 9]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={GOLD2} opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />)}</g>);
    if (kind === 'therapy') return (<g><circle cx={-110} cy={-20} r={90} fill="none" stroke={GREEN} strokeWidth={8} /><circle cx={110} cy={-20} r={90} fill="none" stroke={GOLD} strokeWidth={8} /><path d={`M-20 ${-20 + 40 * Math.sin(t * 2)} L20 ${-20 + 40 * Math.sin(t * 2)}`} stroke={INK} strokeWidth={8} /><text x={-110} y={-6} textAnchor="middle" fill={GREEN} fontFamily={CD} fontWeight={700} fontSize={30}>thought</text><text x={110} y={-6} textAnchor="middle" fill={GOLD} fontFamily={CD} fontWeight={700} fontSize={30}>feeling</text><path d="M-110 90 Q0 190 110 90" fill="none" stroke={INK} strokeWidth={6} strokeDasharray="12 10" strokeDashoffset={-t * 40} /></g>);
    if (kind === 'talk') return (<g>{[[-130, -60, 'friend'], [90, -120, 'tutor'], [-60, 70, 'supervisor'], [150, 40, 'family']].map(([x, y, l], i) => { const q = ease(0.4 + i * 0.5, 0.9 + i * 0.5, t); return <g key={i} opacity={q} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * q})`}><rect x={-80} y={-34} width={160} height={68} rx={34} fill={`${GREEN}22`} stroke={GREEN} strokeWidth={5} /><text y={10} textAnchor="middle" fill={INK} fontFamily={CD} fontWeight={600} fontSize={28}>{l as string}</text></g>; })}</g>);
    return null;
  })();
  return (
    <AbsoluteFill>
      <Bg hue={GREEN} />
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}><g transform={`translate(${cx} ${cy}) scale(${sc})`}>{icon}</g></svg>
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.08, top: vert ? H * 0.14 : H * 0.28, width: vert ? W - 160 : W * 0.46}}>
        {p.kicker && <Label t={p.kicker} c={GREEN} />}
        <div style={{marginTop: 16}}><Words text={p.t ?? ''} size={vert ? 76 : T.head - 4} align="left" max={vert ? W - 160 : W * 0.46} hl={p.hl ?? []} hlc={GREEN} /></div>
        {p.sub && <div style={{marginTop: 22, fontFamily: SW, fontWeight: 500, fontSize: 34, color: DIM, lineHeight: 1.35, opacity: ease(1.1, 1.8, t)}}>{p.sub}</div>}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 15. Scale: too few, too small ----------
export const Scale: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const t = useS();
  const tilt = (p.tilt ?? 1) * ease(0.3, 1.6, t, Easing.out(Easing.back(1.3))) * 12;
  const cx = W / 2, cy = vert ? H * 0.46 : H * 0.5;
  return (
    <AbsoluteFill>
      <Bg />
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${cx} ${cy}) scale(${u * 1.1})`}>
          <line x1={0} y1={-20} x2={0} y2={240} stroke="#8a6d1d" strokeWidth={10} /><rect x={-110} y={236} width={220} height={20} rx={8} fill="#8a6d1d" />
          <g transform={`rotate(${tilt})`}>
            <line x1={-300} y1={-20} x2={300} y2={-20} stroke={GOLD} strokeWidth={10} strokeLinecap="round" />
            {[-300, 300].map((x, i) => (
              <g key={i} transform={`translate(${x} -20) rotate(${-tilt})`}>
                <line x1={0} y1={0} x2={-70} y2={150} stroke={GOLD} strokeWidth={4} /><line x1={0} y1={0} x2={70} y2={150} stroke={GOLD} strokeWidth={4} />
                <path d="M-90 150 L90 150 Q80 200 0 205 Q-80 200 -90 150 Z" fill={i === 0 ? `${TEAL}44` : `${GOLD}33`} stroke={i === 0 ? TEAL : GOLD} strokeWidth={5} />
                {i === 0 && [-30, 0, 30].map((dx, k) => <circle key={k} cx={dx} cy={134} r={10} fill={TEAL} />)}
              </g>
            ))}
          </g>
        </g>
      </svg>
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.06, top: vert ? H * 0.14 : H * 0.12, width: vert ? W - 160 : W * 0.88, textAlign: 'center'}}>
        <Label t={p.kicker ?? 'The conclusion'} />
        <div style={{marginTop: 16, display: 'flex', justifyContent: 'center'}}><Words text={p.t} size={vert ? 64 : T.head} max={vert ? W - 160 : W * 0.8} hl={p.hl ?? []} /></div>
      </div>
      <div style={{position: 'absolute', left: vert ? 70 : W * 0.1, width: vert ? 300 : 420, top: vert ? H * 0.64 : H * 0.74, textAlign: 'center', fontFamily: CD, fontWeight: 700, fontSize: vert ? 52 : 46, color: TEAL, opacity: ease(0.8, 1.4, t)}}>{p.ll ?? 'too few, too small'}</div>
      <div style={{position: 'absolute', right: vert ? 70 : W * 0.1, width: vert ? 300 : 420, top: vert ? H * 0.64 : H * 0.74, textAlign: 'center', fontFamily: CD, fontWeight: 700, fontSize: vert ? 52 : 46, color: GOLD, opacity: ease(1.1, 1.7, t)}}>{p.rr ?? 'routine use'}</div>
    </AbsoluteFill>
  );
};


// ---------- 16. Decode: split a medical word into roots ----------
export const Decode: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert} = useCfg();
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.1, top: vert ? H * 0.14 : H * 0.16}}><Label t="Split the name in two" /></div>
      <TermDecode x={vert ? 120 : W * 0.14} y={vert ? H * 0.3 : H * 0.34} d={0.3} parts={p.parts} size={vert ? 120 : 190} step={0.9} vertical={vert} />
    </AbsoluteFill>
  );
};

// ---------- 17. Players: 22 string players, audience / no audience, placebo / atenolol ----------
export const Players: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const t = useS();
  const stage = p.stage ?? 0;
  const cols = 11; const gap = (vert ? 82 : 96) * u * (vert ? 1 : 1);
  const gx = (W - (cols - 1) * gap) / 2; const gy = vert ? H * 0.4 : H * 0.42;
  return (
    <AbsoluteFill>
      <Bg hue={TEAL} />
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.08, top: vert ? H * 0.14 : H * 0.12}}>
        <Label t="1982 · string players" c={TEAL} />
        <div style={{marginTop: 14, fontFamily: CD, fontWeight: 700, fontSize: vert ? 72 : T.subhead + 14, color: INK}}>22 string players</div>
      </div>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 22}).map((_, i) => {
          const c = i % cols, r = Math.floor(i / cols); const q = ease(0.05 + i * 0.05, 0.4 + i * 0.05, t);
          const aud = stage >= 1 && i % 2 === 0; const drug = stage >= 2 && i % 4 < 2;
          const col = stage >= 2 ? (drug ? TEAL : AMBER) : GOLD;
          return <g key={i} opacity={q}><circle cx={gx + c * gap} cy={gy + r * gap * 1.3} r={28 * u * q} fill={`${col}33`} stroke={col} strokeWidth={5} />{aud && <circle cx={gx + c * gap} cy={gy + r * gap * 1.3} r={40 * u} fill="none" stroke={INK} strokeWidth={2} strokeDasharray="6 8" opacity={0.7} />}</g>;
        })}
      </svg>
      <div style={{position: 'absolute', left: 0, width: W, top: vert ? H * 0.72 : H * 0.72, textAlign: 'center', fontFamily: SW, fontWeight: 600, fontSize: vert ? 40 : 40, lineHeight: 1.5, color: INK}}>
        {stage === 1 && <span style={{opacity: ease(0.2, 0.8, t)}}>Some performances <span style={{color: GOLD2}}>with an audience</span>, some without</span>}
        {stage === 2 && <span style={{opacity: ease(0.2, 0.8, t)}}><span style={{color: AMBER}}>placebo</span> or <span style={{color: TEAL}}>atenolol</span><br /><span style={{color: DIM, fontSize: 32}}>a different beta blocker</span></span>}
        {stage === 0 && <span style={{opacity: ease(0.4, 1, t), color: DIM}}>A small, old trial</span>}
      </div>
    </AbsoluteFill>
  );
};

import {Pathway, Bili, Scene} from './jaundice';
export const COMPONENTS: Record<string, React.FC<{p: P}>> = {Pathway, Bili, Scene, HeartHero, Statement, Source, Timeline, Split, Receptor, PhoneDesk, People, Hall, Bars, BeforeAfter, BodyMap, Checklist, Action, Scale, Decode, Players};
