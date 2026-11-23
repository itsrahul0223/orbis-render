import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, Sequence, OffthreadVideo, Loop, Img, staticFile, interpolate, spring, useCurrentFrame, useVideoConfig, delayRender, continueRender, Easing} from 'remotion';
import {animate, stagger} from 'animejs';
import timing from '../data/timing.json';
import choice from '../data/clips.json';

// ART DIRECTION "CLEAR WATER": real footage graded cool-teal, Cormorant italic hero type, glowing dot pictograms, SVG physiology diagrams drawn per frame. Landscape 1920x1080.
const C = {cream: '#f7efe2', amber: '#ffb347', cyan: '#6fe0d8', rose: '#ff6f83', gold: '#d4af37', dim: '#b9c6c4', ink: '#05100f', blue: '#7fb6ff', green: '#8be3a0'};
const SERIF = "'CG','Georgia',serif";
const SANS = "'IN','Helvetica',sans-serif";
const FPS = 30;
const W = 1920, H = 1080;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sc = timing.scenes as {id: string; start: number; end: number}[];
export const FRAMES = Math.round(timing.total * FPS);
const expo = Easing.out(Easing.exp);
const ease = (a: number, b: number, t: number, e = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});

const FontLoader: React.FC = () => {
  const [h] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => {
    const f = (n: string) => staticFile('fonts/' + n);
    let css = '';
    for (const w of ['500', '600', '700']) for (const s of ['normal', 'italic']) css += `@font-face{font-family:'CG';font-weight:${w};font-style:${s};src:url(${f(`cormorant-garamond-latin-${w}-${s}.woff2`)}) format('woff2');}\n`;
    for (const w of ['500', '600', '700']) css += `@font-face{font-family:'IN';font-weight:${w};src:url(${f('in' + w + '.woff2')}) format('woff2');}\n`;
    const st = document.createElement('style'); st.innerHTML = css; document.head.appendChild(st);
    Promise.all([...['500', '600', '700'].flatMap((w) => ['normal', 'italic'].map((s) => document.fonts.load(`${s} ${w} 40px 'CG'`))), ...['500', '600', '700'].map((w) => document.fonts.load(`${w} 40px 'IN'`))]).then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
  return null;
};

// time inside scene (s) and scene length (s)
const useU = () => { const f = useCurrentFrame(); const {durationInFrames} = useVideoConfig(); const D = durationInFrames / FPS; return {t: f / FPS, D, f}; };

// ---------- footage: one or more clips cross-faded across the scene
const Clip: React.FC<{src: string; grade: string; push: [number, number]; dim: number; o: number; tint?: string; start?: number}> = ({src, grade, push, dim, o, tint = '4,14,16', start = 0}) => {
  const f = useCurrentFrame(); const {durationInFrames} = useVideoConfig(); const p = f / durationInFrames; const z = push[0] + (push[1] - push[0]) * p; dim = dim * 0.5;
  return (
    <AbsoluteFill style={{overflow: 'hidden', opacity: o}}>
      <AbsoluteFill style={{transform: `scale(${z})`, filter: grade}}>
        <Loop durationInFrames={12 * FPS}><OffthreadVideo src={staticFile('clips/' + src + '.mp4')} muted startFrom={Math.round(start * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Loop>
      </AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(rgba(${tint},${dim + 0.15}), rgba(${tint},${dim * 0.7}) 40%, rgba(${tint},${dim * 0.8}) 65%, rgba(${tint},${dim + 0.35}))`}} />
    </AbsoluteFill>
  );
};
const Footage: React.FC<{clips: string[]; grade?: string; dim?: number; tint?: string; push?: [number, number]}> = ({clips, grade = 'saturate(.8) contrast(1.1) brightness(.85) hue-rotate(-4deg)', dim = 0.4, tint, push = [1.04, 1.14]}) => {
  const {t, D} = useU(); const n = clips.length; const seg = D / n;
  return <>{clips.map((c, i) => {
    const a = i * seg, b = (i + 1) * seg; const o = n === 1 ? 1 : Math.min(ease(a - 0.5, a + 0.3, t), 1 - ease(b - 0.3, b + 0.5, t) * (i < n - 1 ? 1 : 0));
    if (t < a - 0.6 || (t > b + 0.6 && i < n - 1)) return null;
    return <Clip key={c + i} src={c} grade={grade} push={push} dim={dim} o={i === 0 ? 1 - ease(b - 0.3, b + 0.5, t) * (n > 1 ? 1 : 0) : o} tint={tint} />;
  })}</>;
};

// ---------- type
const Rise: React.FC<{children: React.ReactNode; at?: number; x?: number; y: number; size?: number; c?: string; italic?: boolean; weight?: number; align?: 'left' | 'center'; w?: number; lh?: number}> = ({children, at = 0, x = 960, y, size = 110, c = C.cream, italic = true, weight = 600, align = 'center', w = 1500, lh = 1.05}) => {
  const {t} = useU(); const p = ease(at, at + 0.9, t, expo);
  return (
    <div style={{position: 'absolute', left: align === 'center' ? x - w / 2 : x, top: y, width: w, textAlign: align, overflow: 'hidden', paddingBottom: size * 0.2}}>
      <div style={{fontFamily: SERIF, fontStyle: italic ? 'italic' : 'normal', fontWeight: weight, fontSize: size, lineHeight: lh, color: c, transform: `translateY(${(1 - p) * 115}%)`, opacity: Math.min(1, p * 3), textShadow: '0 4px 40px rgba(0,0,0,.6)'}}>{children}</div>
    </div>
  );
};
const Kicker: React.FC<{children: React.ReactNode; y: number; at?: number; c?: string; size?: number; ls?: number; align?: 'left' | 'center'; x?: number; w?: number}> = ({children, y, at = 0, c = C.amber, size = 28, ls = 9, align = 'center', x = 960, w = 1500}) => {
  const {t} = useU(); const p = ease(at, at + 0.7, t);
  if (align === 'left' && y < 150 && x < 200) { x += 100; w -= 100; }
  return <div style={{position: 'absolute', left: align === 'center' ? x - w / 2 : x, top: y, width: w, textAlign: align, fontFamily: SANS, fontWeight: 600, fontSize: size, letterSpacing: ls, color: c, opacity: p, textTransform: 'uppercase', transform: `translateY(${(1 - p) * 14}px)`, textShadow: '0 2px 20px rgba(0,0,0,.8)'}}>{children}</div>;
};
const Num: React.FC<{children: React.ReactNode; x: number; y: number; size?: number; c?: string; o?: number; align?: 'left' | 'center'; w?: number}> = ({children, x, y, size = 200, c = C.cream, o = 1, align = 'center', w = 700}) => (
  <div style={{position: 'absolute', left: align === 'center' ? x - w / 2 : x, top: y, width: w, textAlign: align, fontFamily: SERIF, fontWeight: 600, fontSize: size, lineHeight: 1, color: c, opacity: o, textShadow: '0 6px 60px rgba(0,0,0,.65)', whiteSpace: 'nowrap', fontVariantNumeric: 'lining-nums'}}>{children}</div>
);
const Stamp: React.FC<{children: React.ReactNode; at: number; x: number; y: number; c?: string; size?: number; rot?: number}> = ({children, at, x, y, c = C.rose, size = 64, rot = -6}) => {
  const {t} = useU(); const p = ease(at, at + 0.35, t, Easing.out(Easing.back(2)));
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${1.5 - 0.5 * p})`, opacity: p, border: `6px solid ${c}`, borderRadius: 10, padding: '8px 28px', fontFamily: SANS, fontWeight: 700, fontSize: size, letterSpacing: 6, color: c, background: 'rgba(5,16,15,.55)', textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{children}</div>;
};
const Row: React.FC<{at: number; y: number; x?: number; w?: number; c?: string; mark?: string; children: React.ReactNode; size?: number}> = ({at, y, x = 260, w = 1400, c = C.cream, mark = '✓', children, size = 56}) => {
  const {t} = useU(); const p = ease(at, at + 0.6, t);
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, transform: `translateX(${(1 - p) * -60}px)`, display: 'flex', alignItems: 'center', gap: 36, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: size, color: c, textShadow: '0 4px 40px rgba(0,0,0,.7)'}}><span style={{fontFamily: SANS, fontStyle: 'normal', fontWeight: 700, fontSize: size * 0.8, color: c === C.cream ? C.amber : c}}>{mark}</span><span>{children}</span></div>;
};

// ---------- anime.js dot field, seeked per frame
const Dots: React.FC<{n: number; cols: number; gap: number; r: number; x0: number; y0: number; split: number; on: string; on2?: string; off: string; startAt?: number; grid: [number, number]}> = ({n, cols, gap, r, x0, y0, split, on, on2, off, startAt = 0, grid}) => {
  const f = useCurrentFrame(); const ref = useRef<HTMLDivElement>(null); const anim = useRef<any>(null);
  useLayoutEffect(() => {
    if (!ref.current) return;
    if (!anim.current) anim.current = animate(ref.current.querySelectorAll('.dot'), {opacity: [0, 1], scale: [0.2, 1], duration: 600, delay: stagger(16, {grid, from: 'first'}), ease: 'outBack', autoplay: false});
    anim.current.seek(Math.max(0, f / FPS - startAt) * 1000);
  });
  return <div ref={ref} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}}>{new Array(n).fill(0).map((_, i) => { const col = i < split ? on : on2 || off; const lit = i < split || !!on2; return <div key={i} className="dot" style={{position: 'absolute', left: x0 + (i % cols) * gap - r, top: y0 + Math.floor(i / cols) * gap - r, width: r * 2, height: r * 2, borderRadius: '50%', background: lit ? col : off, boxShadow: lit ? `0 0 ${r * 1.6}px ${col}` : 'none', opacity: 0}} />; })}</div>;
};

const SceneWrap: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 8], [0, 1], clamp), s = interpolate(f, [0, 14], [1.06, 1], {...clamp, easing: Easing.out(Easing.cubic)}), b = interpolate(f, [0, 12], [8, 0], clamp), flash = interpolate(f, [0, 3, 14], [0, 0.5, 0], clamp);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <AbsoluteFill style={{transform: `scale(${s})`, filter: `blur(${b}px)`}}>{children}</AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at ${30 + f * 3}% 20%, rgba(255,179,71,${flash}), rgba(255,120,80,${flash * 0.4}) 40%, transparent 70%)`, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

const CL = (k: string) => (choice as any)[k] as string[];

// ===================== scenes (reveal times are fractions of scene length D, placeholder until voice timing exists)
const S1: React.FC = () => {
  const {D} = useU();
  return (<>
    <Footage clips={CL('S1')} dim={0.42} />
    <Rise y={150} x={140} w={1700} align="left" size={66} at={0.3} weight={700} c={C.amber}>ANANYA PANDAY · LYMPHATIC MASSAGE</Rise>
    <Rise y={300} x={140} w={1500} align="left" size={150} at={0.6}>It moves fluid.</Rise>
    <Rise y={480} x={140} w={1500} align="left" size={150} at={D * 0.28} c={C.rose}>Not fat.</Rise>
    <Num x={140} y={720} size={230} c={C.cyan} align="left" w={500} o={ease(D * 0.5, D * 0.5 + 0.6, useU().t)}>84%</Num>
    <Rise y={760} x={640} w={1100} align="left" size={62} at={D * 0.52} weight={500}>of lost fat leaves<br />through the lungs</Rise>
  </>);
};
const S2: React.FC = () => {
  const {D, t} = useU();
  const strike = ease(D * 0.62, D * 0.62 + 0.6, t);
  return (<>
    <Footage clips={CL('S2')} dim={0.58} grade="saturate(.55) contrast(1.1) brightness(.7)" />
    <Kicker y={150} x={140} w={900} align="left" at={0.2}>Koffee With Karan · Season 9</Kicker>
    <div style={{position: 'absolute', left: 140, top: 230, width: 1000, borderLeft: `8px solid ${C.amber}`, paddingLeft: 48, opacity: ease(0.4, 1.2, t)}}>
      <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 82, lineHeight: 1.12, color: C.cream, textShadow: '0 4px 40px rgba(0,0,0,.7)'}}>She had a lymphatic drainage massage before the show, to fit an outfit.</div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, letterSpacing: 7, color: C.amber, marginTop: 30, textTransform: 'uppercase'}}>Paraphrased from reports</div>
    </div>
    <div style={{position: 'absolute', left: 140, top: 760, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 108, color: C.cream, opacity: ease(D * 0.5, D * 0.5 + 0.6, t), textShadow: '0 4px 40px rgba(0,0,0,.7)'}}>
      “Slimming hack”<div style={{position: 'absolute', left: 0, top: '52%', height: 8, width: `${strike * 100}%`, background: C.rose}} />
    </div>
    <Stamp at={D * 0.7} x={1420} y={820} c={C.rose} size={58}>Headline framing</Stamp>
    <Rise y={910} x={140} w={1500} align="left" size={56} at={D * 0.72} weight={500} c={C.dim}>She never said it burns fat.</Rise>
  </>);
};
const S3: React.FC = () => {
  const {D, t} = useU();
  const X = (h: number) => 240 + (h / 8) * 1200, Y0 = 640;
  const dip = (h: number) => (h < 1 ? h * 70 : 70 * Math.max(0, 1 - Math.max(0, h - 3) / 4.5));
  const prog = ease(0.8, D * 0.7, t, Easing.inOut(Easing.cubic)); const hh = 8 * prog;
  const pts = Array.from({length: 81}, (_, i) => { const h = (i / 80) * 8; return h <= hh ? `${X(h)},${Y0 + dip(h)}` : null; }).filter(Boolean).join(' ');
  return (<>
    <Footage clips={CL('S3')} dim={0.55} grade="saturate(.7) contrast(1.1) brightness(.7)" />
    <Kicker y={140} x={140} w={900} align="left" at={0.2}>What a session really changes</Kicker>
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <line x1={X(0)} y1={Y0} x2={X(8)} y2={Y0} stroke="rgba(255,255,255,.25)" strokeWidth={3} strokeDasharray="10 12" />
      <line x1={X(0)} y1={Y0 + 200} x2={X(8)} y2={Y0 + 200} stroke={C.rose} strokeWidth={8} strokeLinecap="round" style={{filter: `drop-shadow(0 0 14px ${C.rose})`}} />
      <polyline points={pts} fill="none" stroke={C.cyan} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 16px ${C.cyan})`}} />
      {[0, 2, 4, 6, 8].map((h) => <text key={h} x={X(h)} y={Y0 + 290} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} letterSpacing={4} fill={C.dim}>{h === 0 ? 'SESSION' : `+${h} H`}</text>)}
    </svg>
    <Rise y={300} x={140} w={1000} align="left" size={96} at={0.5} c={C.cyan}>Water weight</Rise>
    <Rise y={410} x={140} w={1000} align="left" size={52} at={1.0} weight={500} c={C.cream}>dips for a few hours, then returns</Rise>
    <Kicker y={Y0 + 150} x={X(5.2)} w={700} align="left" at={D * 0.3} c={C.rose} size={26} ls={6}>Body fat · unchanged</Kicker>
  </>);
};
const S4: React.FC = () => {
  const {D, t} = useU();
  const run = (t % 6) / 6;
  const drops = Array.from({length: 9}, (_, i) => { const p = ((run + i / 9) % 1); const x = 330 + p * 1260; const y = p < 0.2 ? 520 + p * 5 * 40 : p < 0.7 ? 560 + Math.sin(p * 12) * 4 : p < 0.85 ? 560 : 560 - (p - 0.85) * 5 * 160; return {x, y, o: p < 0.04 ? p / 0.04 : 1}; });
  const rev = (a: number) => ease(a, a + 0.8, t);
  return (<>
    <Footage clips={CL('S4')} dim={0.68} grade="saturate(.55) contrast(1.1) brightness(.6)" />
    <Kicker y={120} x={140} w={1200} align="left" at={0.2}>The lymphatic system · no pump</Kicker>
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <g opacity={rev(0.6)}><rect x={220} y={430} width={300} height={44} rx={22} fill={C.rose} opacity={0.85} /><text x={370} y={405} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={4} fill={C.rose}>CAPILLARY</text></g>
      <g opacity={rev(D * 0.18)}><path d="M520 560 L1200 560" stroke={C.green} strokeWidth={26} strokeLinecap="round" opacity={0.75} />{[640, 820, 1000].map((x) => <path key={x} d={`M${x} 535 L${x + 26} 560 L${x} 585`} fill="none" stroke={C.cream} strokeWidth={7} strokeLinecap="round" />)}<text x={820} y={640} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={4} fill={C.green}>LYMPH VESSEL · ONE-WAY VALVES</text></g>
      <g opacity={rev(D * 0.4)}><ellipse cx={1330} cy={560} rx={110} ry={74} fill={C.amber} opacity={0.8} /><text x={1330} y={680} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={4} fill={C.amber}>LYMPH NODE · FILTER + IMMUNE CHECK</text></g>
      <g opacity={rev(D * 0.6)}><path d="M1440 560 L1640 560 L1640 420" stroke={C.rose} strokeWidth={38} strokeLinecap="round" fill="none" opacity={0.85} /><text x={1640} y={380} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={4} fill={C.rose}>BACK TO BLOOD</text></g>
      {drops.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={11} fill={C.cyan} opacity={d.o * rev(1)} style={{filter: `drop-shadow(0 0 10px ${C.cyan})`}} />)}
    </svg>
    <Rise y={800} x={140} w={1640} align="left" size={74} at={D * 0.72} weight={500}>Flow comes from vessel muscle, valves and your movement.</Rise>
  </>);
};
const S5: React.FC = () => {
  const {D, t} = useU();
  const sq = ease(D * 0.5, D * 0.5 + 1.5, t, Easing.inOut(Easing.cubic));
  const panel = (cx: number, squash: number, label: string, col: string, sub: string) => (
    <g>
      <rect x={cx - 380} y={330} width={760} height={90} rx={10} fill="rgba(247,239,226,.16)" stroke="rgba(247,239,226,.35)" strokeWidth={2} />
      <rect x={cx - 380} y={420} width={760} height={260} fill="rgba(255,111,131,.10)" />
      <ellipse cx={cx} cy={500 + squash * 14} rx={120} ry={60 * (1 - 0.82 * squash)} fill={col} opacity={0.85} style={{filter: `drop-shadow(0 0 18px ${col})`}} />
      <g transform={`translate(${cx},${210 + squash * 150})`}><rect x={-70} y={-60} width={140} height={90} rx={30} fill={C.cream} opacity={0.92} /><path d="M0 40 L0 60" stroke={C.cream} strokeWidth={6} /></g>
      <text x={cx} y={760} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={34} letterSpacing={6} fill={col}>{label}</text>
      <text x={cx} y={808} textAnchor="middle" fontFamily={SANS} fontWeight={500} fontSize={28} letterSpacing={3} fill={C.dim}>{sub}</text>
    </g>);
  return (<>
    <Footage clips={CL('S5')} dim={0.68} grade="saturate(.5) contrast(1.1) brightness(.55)" />
    <Kicker y={110} x={140} w={1300} align="left" at={0.2}>Denmark · 1930s · Emil and Estrid Vodder</Kicker>
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>{panel(520, 0.08 * 0 + 0, 'LIGHT TOUCH', C.cyan, 'vessel stays open')}{panel(1400, sq, 'DEEP PRESSURE', C.rose, 'vessel collapses')}</svg>
    <Rise y={880} x={140} w={1640} align="left" size={84} at={D * 0.55} c={C.cream}>“Harder is better” is wrong.</Rise>
  </>);
};
const S6: React.FC = () => {
  const {D, t} = useU();
  const a = Math.round(84 * ease(D * 0.35, D * 0.35 + 2.2, t));
  return (<>
    <Footage clips={CL('S6')} dim={0.6} grade="saturate(.6) contrast(1.1) brightness(.6)" />
    <Kicker y={110} x={140} w={1400} align="left" at={0.2}>BMJ 2014 · Meerman and Brown</Kicker>
    <Rise y={190} x={140} w={1640} align="left" size={86} at={0.5}>10 kg of fat lost…</Rise>
    <Dots n={100} cols={20} gap={34} r={12} x0={170} y0={520} split={84} on={C.cyan} on2={C.blue} off="rgba(255,255,255,.2)" grid={[20, 5]} startAt={D * 0.25} />
    <Num x={140} y={720} size={190} c={C.cyan} align="left" w={600}>{a}%</Num>
    <Rise y={745} x={690} w={1100} align="left" size={56} at={D * 0.4} weight={500} c={C.cyan}>breathed out as carbon dioxide</Rise>
    <Rise y={825} x={690} w={1100} align="left" size={56} at={D * 0.55} weight={500} c={C.blue}>16% leaves as water</Rise>
    <Kicker y={960} x={140} w={1700} align="left" at={D * 0.72} c={C.cream} size={30} ls={5}>29 kg oxygen in  →  28 kg CO₂ + 11 kg water out</Kicker>
  </>);
};
const S6b: React.FC = () => {
  const {D, t} = useU();
  const steps = [{x: 300, l: 'FAT CELL', s: 'triglyceride', c: C.amber}, {x: 700, l: 'BLOOD', s: 'free fatty acids', c: C.rose}, {x: 1100, l: 'MITOCHONDRIA', s: 'broken down', c: C.green}, {x: 1500, l: 'LUNGS', s: 'CO₂ exhaled', c: C.cyan}];
  const prog = ease(0.6, D * 0.85, t, Easing.inOut(Easing.cubic));
  return (<>
    <Footage clips={CL('S6b')} dim={0.65} grade="saturate(.6) contrast(1.12) brightness(.6) hue-rotate(10deg)" />
    <Kicker y={120} x={140} w={1500} align="left" at={0.2}>Follow one fat molecule</Kicker>
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <line x1={300} y1={540} x2={1500} y2={540} stroke="rgba(247,239,226,.25)" strokeWidth={4} />
      <line x1={300} y1={540} x2={300 + 1200 * prog} y2={540} stroke={C.cream} strokeWidth={8} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${C.cream})`}} />
      {steps.map((s, i) => { const p = ease(0.5 + i * (D * 0.2), 1.1 + i * (D * 0.2), t); return <g key={i} opacity={p}><circle cx={s.x} cy={540} r={64} fill="rgba(5,16,15,.7)" stroke={s.c} strokeWidth={8} style={{filter: `drop-shadow(0 0 20px ${s.c})`}} /><text x={s.x} y={650} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={4} fill={s.c}>{s.l}</text><text x={s.x} y={696} textAnchor="middle" fontFamily={SANS} fontWeight={500} fontSize={26} fill={C.dim}>{s.s}</text></g>; })}
      <circle cx={300 + 1200 * prog} cy={540} r={16} fill={C.cream} style={{filter: `drop-shadow(0 0 18px ${C.cream})`}} />
    </svg>
    <Rise y={850} x={140} w={1640} align="left" size={76} at={D * 0.7} c={C.cream}>Exit route: the lungs. Massage never touches it.</Rise>
  </>);
};
const S7: React.FC = () => {
  const {D, t} = useU(); const rev = (a: number) => ease(a, a + 0.8, t);
  return (<>
    <Footage clips={CL('S7')} dim={0.6} grade="saturate(.7) contrast(1.1) brightness(.65)" />
    <Kicker y={120} x={140} w={1500} align="left" at={0.2}>The grain of truth</Kicker>
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <g opacity={rev(0.6)}><circle cx={330} cy={520} r={90} fill="rgba(255,179,71,.25)" stroke={C.amber} strokeWidth={8} /><text x={330} y={680} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={28} letterSpacing={4} fill={C.amber}>GUT · LACTEALS</text><text x={330} y={722} textAnchor="middle" fontFamily={SANS} fontWeight={500} fontSize={26} fill={C.dim}>dietary fat as chylomicrons</text></g>
      <g opacity={rev(D * 0.25)}><path d="M420 520 L1000 520" stroke={C.green} strokeWidth={22} strokeLinecap="round" opacity={0.8} /><text x={710} y={600} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={28} letterSpacing={4} fill={C.green}>THORACIC DUCT</text></g>
      <g opacity={rev(D * 0.45)}><path d="M1000 520 L1500 520" stroke={C.rose} strokeWidth={34} strokeLinecap="round" opacity={0.85} /><text x={1250} y={600} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={28} letterSpacing={4} fill={C.rose}>INTO THE BLOOD</text></g>
    </svg>
    <Stamp at={D * 0.62} x={960} y={850} c={C.amber} size={52} rot={-3}>Dietary transport ≠ fat burning</Stamp>
  </>);
};
const S8: React.FC = () => {
  const {D, t} = useU();
  const b1 = ease(D * 0.25, D * 0.25 + 1.6, t, Easing.inOut(Easing.cubic)), b2 = ease(D * 0.5, D * 0.5 + 1.2, t, Easing.inOut(Easing.cubic));
  const n6 = Math.round(6 * ease(0.4, 1.4, t)), n208 = Math.round(208 * ease(0.5, 2.0, t));
  const sx = 14; // px per percent
  return (<>
    <Footage clips={CL('S8')} dim={0.65} grade="saturate(.55) contrast(1.1) brightness(.6)" />
    <Kicker y={110} x={140} w={1500} align="left" at={0.2}>Cochrane review 2015 · breast cancer lymphedema</Kicker>
    <Num x={140} y={190} size={170} c={C.cream} align="left" w={260}>{n6}</Num><Rise y={235} x={330} w={500} align="left" size={50} weight={500} at={0.8}>trials</Rise>
    <Num x={640} y={190} size={170} c={C.cream} align="left" w={420}>{n208}</Num><Rise y={235} x={1030} w={600} align="left" size={50} weight={500} at={1.0}>people</Rise>
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <rect x={140} y={520} width={37 * sx * 2 * b1} height={70} rx={8} fill={C.cyan} opacity={0.9} style={{filter: `drop-shadow(0 0 16px ${C.cyan})`}} />
      <rect x={140} y={700} width={7.11 * sx * 2 * b2} height={70} rx={8} fill={C.amber} opacity={0.95} style={{filter: `drop-shadow(0 0 16px ${C.amber})`}} />
    </svg>
    <Rise y={595} x={140} w={1600} align="left" size={46} weight={500} at={D * 0.3} c={C.cyan}>Compression bandaging alone: about 30–37% less swelling</Rise>
    <Rise y={775} x={140} w={1600} align="left" size={46} weight={500} at={D * 0.55} c={C.amber}>Adding drainage: +7.11% more (95% CI 1.75–12.47)</Rise>
    <Kicker y={900} x={140} w={1700} align="left" at={D * 0.72} c={C.cream} size={28} ls={5}>Two trials · 83 people · assessors often not blinded</Kicker>
    <Rise y={950} x={140} w={1700} align="left" size={56} at={D * 0.82} c={C.cream}>A real medical role. A modest one.</Rise>
  </>);
};
const S9: React.FC = () => {
  const {D, t} = useU();
  const cols = [{x: 330, l: 'MECHANICAL', c: C.dim}, {x: 960, l: 'LYMPHATIC DRAINAGE', c: C.cyan}, {x: 1590, l: 'CONNECTIVE TISSUE', c: C.dim}];
  const part2 = ease(D * 0.52, D * 0.52 + 0.8, t);
  return (<>
    <Footage clips={CL('S9')} dim={0.68} grade="saturate(.5) contrast(1.1) brightness(.55)" />
    <Kicker y={100} x={140} w={1700} align="left" at={0.2}>Cellulite trial · 2010 · 60 women, three groups of 20</Kicker>
    {cols.map((c, i) => <Dots key={i} n={20} cols={10} gap={36} r={13} x0={c.x - 160} y0={230} split={20} on={c.c === C.cyan ? C.cyan : '#cfd8d6'} off="rgba(255,255,255,.2)" grid={[10, 2]} startAt={0.4 + i * 0.3} />)}
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>{cols.map((c, i) => <text key={i} x={c.x} y={360} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={4} fill={c.c}>{c.l}</text>)}</svg>
    <Num x={960} y={400} size={150} c={C.cyan} o={ease(D * 0.12, D * 0.12 + 0.8, t)} w={700}>−2.21 mm</Num>
    <Kicker y={570} x={960} w={900} at={D * 0.15} c={C.cream} size={26} ls={5}>thigh fat · drainage group</Kicker>
    <Stamp at={D * 0.3} x={960} y={680} c={C.rose} size={50} rot={-3}>No untreated group</Stamp>
    <div style={{position: 'absolute', left: 140, top: 780, width: 1640, opacity: part2}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 26, letterSpacing: 5, color: C.amber, textTransform: 'uppercase'}}>2014 open study · 15 women · 14 weekly sessions</div>
      <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 60, color: C.cream, marginTop: 10, textShadow: '0 4px 40px rgba(0,0,0,.7)'}}>Hips −0.3 cm · thighs unchanged · ultrasound unchanged · elasticity worse</div>
    </div>
  </>);
};
const S9b: React.FC = () => {
  const {D} = useU();
  return (<>
    <Footage clips={CL('S9b')} dim={0.68} grade="saturate(.5) contrast(1.1) brightness(.55)" />
    <Kicker y={140} x={260} w={1300} align="left" at={0.2}>What a fair test needs</Kicker>
    <Row y={300} at={D * 0.2} size={72}>A control group, or a sham massage</Row>
    <Row y={460} at={D * 0.4} size={72}>Fat measured directly, not just a tape</Row>
    <Row y={620} at={D * 0.6} size={72}>A follow-up weeks later</Row>
  </>);
};
const S10: React.FC = () => {
  const {D, t} = useU();
  return (<>
    <Footage clips={CL('S10')} dim={0.62} grade="saturate(.6) contrast(1.1) brightness(.6)" />
    <Kicker y={200} x={140} w={1500} align="left" at={0.2}>What health bodies say</Kicker>
    <Kicker y={380} x={140} w={1500} align="left" at={D * 0.1} c={C.cream} size={26} ls={6}>UCLA Health</Kicker>
    <Rise y={440} x={140} w={1640} align="left" size={72} at={D * 0.15} weight={500}>No substantial evidence for weight loss or detox in healthy people.</Rise>
    <Stamp at={D * 0.6} x={1400} y={820} c={C.green} size={48} rot={-2}>Liver + kidneys detox all day</Stamp>
  </>);
};
const S11: React.FC = () => {
  const {D} = useU();
  return (<>
    <Footage clips={CL('S11')} dim={0.66} grade="saturate(.6) contrast(1.1) brightness(.6)" />
    <Kicker y={110} x={260} w={1300} align="left" at={0.2} c={C.green}>Real uses: lymphedema · some post-surgery swelling</Kicker>
    <Kicker y={230} x={260} w={1300} align="left" at={D * 0.2} c={C.rose}>Avoid, or get medical supervision</Kicker>
    <Row y={320} at={D * 0.25} c={C.rose} mark="!" size={66}>Active infection or cellulitis</Row>
    <Row y={450} at={D * 0.4} c={C.rose} mark="!" size={66}>Blood clot or DVT</Row>
    <Row y={580} at={D * 0.55} c={C.rose} mark="!" size={66}>Certain heart or kidney conditions</Row>
  </>);
};
const S12: React.FC = () => {
  const {D, t} = useU();
  return (<>
    <Footage clips={CL('S12')} dim={0.6} grade="saturate(.7) contrast(1.1) brightness(.65)" />
    <Kicker y={110} x={140} w={1500} align="left" at={0.2}>The bottom line</Kicker>
    <Rise y={190} x={140} w={1640} align="left" size={96} at={0.4}>Drainage shifts fluid for hours.</Rise>
    <div style={{position: 'absolute', left: 140, top: 480, width: 800, opacity: ease(D * 0.35, D * 0.35 + 0.7, t)}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: C.cyan, textTransform: 'uppercase'}}>Fat loss</div>
      <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 62, lineHeight: 1.15, color: C.cream, marginTop: 14}}>Calorie deficit<br />Resistance training<br />Sleep</div>
    </div>
    <div style={{position: 'absolute', left: 1020, top: 480, width: 800, opacity: ease(D * 0.55, D * 0.55 + 0.7, t)}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: C.amber, textTransform: 'uppercase'}}>Puffiness</div>
      <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 62, lineHeight: 1.15, color: C.cream, marginTop: 14}}>Less salt<br />Enough water</div>
    </div>
    <Rise y={900} x={140} w={1640} align="left" size={56} at={D * 0.8} weight={500} c={C.dim}>Swelling that stays? See a doctor.</Rise>
  </>);
};
const S13: React.FC = () => {
  const {D} = useU();
  return (<>
    <Footage clips={CL('S13')} dim={0.66} grade="saturate(.6) contrast(1.1) brightness(.6)" />
    <Kicker y={110} x={260} w={1400} align="left" at={0.2}>Before-and-after photo? Ask four questions</Kicker>
    <Row y={240} at={D * 0.15} mark="1" size={62}>Taken within hours, so water could explain it?</Row>
    <Row y={390} at={D * 0.33} mark="2" size={62}>Did posture, light or a held breath change?</Row>
    <Row y={540} at={D * 0.5} mark="3" size={62}>Was fat measured, or only a tape?</Row>
    <Row y={690} at={D * 0.66} mark="4" size={62}>Was it checked a week later?</Row>
    <Rise y={880} x={260} w={1500} align="left" size={66} at={D * 0.8} c={C.rose}>If not: fluid and framing, not fat.</Rise>
  </>);
};
const END: React.FC = () => {
  const {t, f} = useU(); const {fps} = useVideoConfig();
  const lg = spring({frame: f, fps, config: {damping: 14, stiffness: 90}});
  const cta = (d: number) => Math.max(0, spring({frame: f - d, fps, config: {damping: 11, stiffness: 140}}));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 35%, #12302d, #05100f 70%)'}}>
      <div style={{position: 'absolute', left: 960 - 118, top: 200, transform: `scale(${0.85 + 0.15 * lg})`, opacity: lg, filter: 'drop-shadow(0 0 50px rgba(212,175,55,.55))'}}><Img src={staticFile('emblem.png')} style={{width: 236, height: 332}} /></div>
      <div style={{position: 'absolute', left: 960 - 440, top: 630, width: 420, height: 96, borderRadius: 48, background: C.rose, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${cta(14)})`, fontFamily: SANS, fontWeight: 700, fontSize: 38, color: '#fff', letterSpacing: 2}}>▶ SUBSCRIBE</div>
      <div style={{position: 'absolute', left: 960 + 20, top: 630, width: 420, height: 96, borderRadius: 48, background: C.cream, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${cta(22)})`, fontFamily: SANS, fontWeight: 700, fontSize: 38, color: '#05100f', letterSpacing: 2}}>➦ SHARE</div>
      <div style={{position: 'absolute', left: 0, width: W, top: 800, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: C.cream, opacity: ease(0.6, 1.2, t)}}>Lumina Medical &amp; Aesthetics</div>
    </AbsoluteFill>
  );
};

// small mid-video subscribe/share pill (about 2:10 to 2:14)
const MidCta: React.FC = () => {
  const f = useCurrentFrame(); const at = Math.round(135 * FPS), len = 4 * FPS;
  if (f < at || f > at + len) return null;
  const p = spring({frame: f - at, fps: FPS, config: {damping: 13, stiffness: 120}}); const out = interpolate(f, [at + len - 10, at + len], [1, 0], clamp);
  const press = interpolate(f, [at + 55, at + 62, at + 70], [0, 1, 1], clamp);
  return (
    <div style={{position: 'absolute', right: 120, bottom: 110, transform: `translateY(${(1 - p) * 60}px) scale(${0.9 + 0.1 * p})`, opacity: p * out, display: 'flex', gap: 14, fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 2}}>
      <div style={{padding: '16px 34px', borderRadius: 40, background: press > 0.5 ? 'rgba(247,239,226,.92)' : C.rose, color: press > 0.5 ? '#05100f' : '#fff', boxShadow: '0 8px 40px rgba(0,0,0,.5)'}}>{press > 0.5 ? '✓ SUBSCRIBED' : '▶ SUBSCRIBE'}</div>
      <div style={{padding: '16px 34px', borderRadius: 40, background: 'rgba(5,16,15,.7)', border: '2px solid rgba(247,239,226,.6)', color: C.cream}}>➦ SHARE</div>
    </div>
  );
};

const Logo: React.FC = () => {
  const f = useCurrentFrame(); const o = interpolate(f, [4, 20], [0, 0.95], clamp);
  const cta = sc[sc.length - 1].start * FPS; const fade = interpolate(f, [cta - 6, cta], [1, 0], clamp);
  return <Img src={staticFile('emblem.png')} style={{position: 'absolute', left: 80, top: 50, width: 66, height: 93, opacity: o * fade, filter: 'drop-shadow(0 2px 14px rgba(0,0,0,.6))'}} />;
};
const Overlay: React.FC = () => (
  <>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,.45))'}} />
  </>
);
const scenes: Record<string, React.FC> = {S1, S2, S3, S4, S5, S6, S6b, S7, S8, S9, S9b, S10, S11, S12, S13, END};
export const Lymph: React.FC = () => (
  <AbsoluteFill style={{background: C.ink}}>
    <FontLoader />
    {sc.map((s, i) => {
      const Comp = scenes[s.id]; const pre = i === 0 ? 0 : 6;
      const from = Math.round(s.start * FPS) - pre, dur = Math.round((s.end - s.start) * FPS) + pre;
      return <Sequence key={s.id} from={from} durationInFrames={dur}><SceneWrap><Comp /></SceneWrap></Sequence>;
    })}
    <Overlay />
    <MidCta />
    <Logo />
  </AbsoluteFill>
);
