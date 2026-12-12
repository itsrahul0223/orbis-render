import React from 'react';
import {AbsoluteFill, Sequence, Audio, OffthreadVideo, Loop, staticFile, useCurrentFrame, interpolate, Easing, Img} from 'remotion';
import {K, SERIF, SANS, FPS, ez, cl, FontLoader2} from '../statins/kit';

const W = 1920, H = 1080;
export const DUR = Math.round(134.11 * FPS);


type S = {a: number; b: number; k: string; clips?: string[]; head?: [string, string?, boolean?][]; tag?: string; sub?: string};
export const SCENES: S[] = [
  {a: 0, b: 9.71, k: 'clip', clips: ['5453380', '4352132'], tag: 'Thyroid report', head: [['TSH 6 aaya.', K.ice], ['Goli zindagi bhar?', K.amber]]},
  {a: 9.71, b: 24.75, k: 'gland'},
  {a: 24.75, b: 36.77, k: 'msg'},
  {a: 36.77, b: 50.06, k: 'common'},
  {a: 50.06, b: 57.66, k: 'retest'},
  {a: 57.66, b: 69.69, k: 'when'},
  {a: 69.69, b: 79.46, k: 'mild'},
  {a: 79.46, b: 93.66, k: 'other'},
  {a: 93.66, b: 113.57, k: 'tips'},
  {a: 113.57, b: 123.44, k: 'steps'},
  {a: 123.44, b: 134.11, k: 'clip', clips: ['4352132', '5453380'], head: [['Darr nahi,', K.ice], ['samajhna hai.', K.teal]], sub: 'Share karein, doctor se baat karein'},
];
const useT = (a: number) => useCurrentFrame() / FPS;
const Cards: React.FC<{bg: string; A: number; title: string; sub: string; items: [string, string, number, string?][]; foot?: [string, number]}> = ({bg, A, title, sub, items, foot}) => { const t = (x: number) => x - A;
  return <><Vid id={bg} seed={A} /><Title t={title} sub={sub} />
    {items.map(([big, small, at, c], i) => <Glass key={i} x={110 + (i % 3) * 560} y={380} w={470} t0={t(at)} glow={c || K.teal}><div style={{fontSize: 66, fontFamily: SERIF, fontStyle: 'italic', color: c || K.teal}}>{big}</div><div style={{fontSize: 42, marginTop: 10}}>{small}</div></Glass>)}
    {foot && <Glass x={110} y={760} w={1700} t0={t(foot[1])} glow={K.amber}><div style={{fontSize: 54}}>{foot[0]}</div></Glass>}</>; };
const List: React.FC<{bg: string; A: number; title: string; sub: string; items: [string, number][]; c?: string}> = ({bg, A, title, sub, items, c = K.teal}) => { const t = (x: number) => x - A;
  return <><Vid id={bg} seed={A} /><Title t={title} sub={sub} />
    {items.map(([x, at], i) => <Glass key={i} x={110} y={340 + i * 190} w={1550} t0={t(at)} glow={c}><div style={{fontSize: 56}}><b style={{color: c}}>{i + 1}</b>  {x}</div></Glass>)}</>; };
const Gland: React.FC = () => <Cards bg="6036538" A={9.71} title="Thyroid: body ka accelerator" sub="Gale ki chhoti si granthi" items={[['Zyada chale', 'dil tez bhaagta hai', 14.5, K.amber], ['Kam chale', 'sab kuch sust', 17.5, K.teal], ['Kam chale to', 'thakaan, wajan, thand', 21.0, K.teal]]} />;
const Msg: React.FC = () => <Cards bg="6290542" A={24.75} title="TSH ek message hai" sub="Blood test, thyroid ka haal" items={[['Thyroid', 'kam kaam karta hai', 27.5, K.teal], ['Dimaag', 'zor se message bhejta hai', 31.0, K.amber], ['TSH', 'upar jata hai', 34.4, K.teal]]} />;
const Common: React.FC = () => { const A = 36.77; const t = (x: number) => x - A; return <><Vid id="4352132" seed={3} /><Title t="Thoda TSH = bimari nahi" sub="Bahut aam baat" />
  <Stat x={110} y={380} big="1 / 10" small="logon ka TSH halka upar" c={K.teal} t0={t(42.5)} w={640} />
  <Glass x={900} y={380} w={820} t0={t(46.5)} glow={K.amber}><div style={{fontSize: 52}}>Bahut baar <b style={{color: K.amber}}>apne aap theek</b> ho jata hai</div></Glass></>; };
const Retest: React.FC = () => <List bg="6290531" A={50.06} title="Pehla kadam" sub="Ghabrayein nahi" items={[['Ek report = dawai nahi', 50.8], ['Kuch hafton baad dobara test', 54.0]]} />;
const When: React.FC = () => <List bg="7089940" A={57.66} title="Dawai kab chahiye?" sub="Doctor ke saath" items={[['TSH 10 se upar', 58.8], ['Antibody test (anti TPO) positive', 61.5], ['Pregnant ya planning', 65.5]]} c={K.amber} />;
const Mild: React.FC = () => { const A = 69.69; const t = (x: number) => x - A; return <><Vid id="6998077" seed={5} /><Title t="Halka TSH: 5 se 10" sub="Koi dikkat nahi to" />
  <Stat x={110} y={380} big="5 – 10" small="dawai ka fayda saabit nahi" c={K.amber} t0={t(71.0)} w={760} />
  <Glass x={950} y={380} w={770} t0={t(75.0)} glow={K.teal}><div style={{fontSize: 52}}>Doctor dekh kar <b style={{color: K.teal}}>dhyan se</b> decide karte hain</div></Glass></>; };
const Other: React.FC = () => <List bg="6927290" A={79.46} title="Thakaan = sirf thyroid?" sub="Zaroori nahi" items={[['Neend ya vitamin ki kami bhi wajah', 83.5], ['TSH normal + thakaan: dawai badhane se kuch nahi', 88.0]]} c={K.amber} />;
const Tips: React.FC = () => <List bg="7214681" A={93.66} title="Dawai le rahe hain to" sub="Yaad rakhein" items={[['Roz ek hi samay par', 95.5], ['Ek hi brand', 98.0], ['Zyada dawai: dhadkan be-taal, haddiyan kamzor', 101.5], ['Halke TSH par ultrasound / T3 zaroori nahi', 108.5]]} />;
const Steps: React.FC = () => <List bg="6998077" A={113.57} title="To kya karein?" sub="3 aasaan kadam" items={[['Ek report par ghabrayein nahi', 114.8], ['Dobara test karwayein', 117.5], ['Doctor se poochiye: dawai kyun?', 120.0]]} />;
const Scene: React.FC<{s: S; i: number}> = ({s, i}) => {
  const m: any = {gland: Gland, msg: Msg, common: Common, retest: Retest, when: When, mild: Mild, other: Other, tips: Tips, steps: Steps};
  if (m[s.k]) { const C = m[s.k]; return <C />; }
  const n = s.clips!.length; const len = Math.round(((s.b - s.a) / n) * FPS);
  return <>{s.clips!.map((c, k) => <Sequence key={k} from={k * len} durationInFrames={k === n - 1 ? 99999 : len}><Vid id={c} seed={i * 3 + k} /></Sequence>)}{s.tag && <Tag t={s.tag} />}{s.head && <Head lines={s.head} y={s.tag ? 530 : 470} size={104} />}{s.sub && <Sub t={s.sub} />}</>;
};
const cnt = (t: string, p: number) => { const m = t.match(/^([−-]?)(\d+(?:\.\d+)?)(%?)$/); if (!m) return t; const d = (m[2].split('.')[1] || '').length; return m[1] + (parseFloat(m[2]) * p).toFixed(d) + m[3]; };
const Bar: React.FC<{x: number; y: number; w: number; label: string; val: number; max: number; c: string; t0: number; txt: string}> = ({x, y, w, label, val, max, c, t0, txt}) => {
  const f = useCurrentFrame() / FPS; const p = ez(t0, t0 + 1.4, f, Easing.out(Easing.exp));
  return <div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: SANS}}>
    <div style={{fontSize: 44, color: '#ffffff', fontWeight: 500, opacity: ez(t0, t0 + 0.5, f)}}>{label}</div>
    <div style={{marginTop: 12, height: 70, width: w, background: 'rgba(255,255,255,.08)', borderRadius: 18, overflow: 'hidden'}}><div style={{height: 70, width: (w * val / max) * p, background: c, borderRadius: 18, boxShadow: `0 0 40px ${c}66`}} /></div>
    <div style={{position: 'absolute', right: 0, top: 0, fontSize: 52, fontWeight: 700, color: c, opacity: ez(t0 + 0.3, t0 + 0.8, f)}}>{cnt(txt, p)}</div>
  </div>;
};
const CountBig: React.FC<{t: string; t0: number}> = ({t, t0}) => { const f = useCurrentFrame() / FPS; const p = ez(t0 + 0.2, t0 + 1.6, f, Easing.out(Easing.exp)); return <>{cnt(t, p)}</>; };
const Stat: React.FC<{x: number; y: number; big: string; small: string; c: string; t0: number; w?: number}> = ({x, y, big, small, c, t0, w = 520}) => (
  <Glass x={x} y={y} w={w} t0={t0} glow={c}><div style={{fontSize: 120, fontWeight: 700, letterSpacing: -4, color: c, lineHeight: 1}}><CountBig t={big} t0={t0} /></div><div style={{fontSize: 46, color: '#ffffff', marginTop: 14}}>{small}</div></Glass>
);
export const Thyroid: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <AbsoluteFill style={{background: K.ink}}>
    <FontLoader2 />
    {SCENES.map((s, i) => <Sequence key={i} from={Math.round(s.a * FPS)} durationInFrames={Math.round((s.b - s.a) * FPS)}><Scene s={s} i={i} /></Sequence>)}
    <Overlay />
    {audio && <Audio src={staticFile('thyroid/voice.mp3')} />}
  </AbsoluteFill>
);

const Vid: React.FC<{id: string; seed: number}> = ({id, seed}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: K.ink, overflow: 'hidden'}}>
      <Loop durationInFrames={360}><OffthreadVideo src={staticFile(`thyroid/vid/${id}.mp4`)} muted startFrom={(seed * 47) % 120} style={{width: W, height: H, objectFit: 'cover', transform: `scale(${1.04 + f * 0.0004})`}} /></Loop>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,13,27,.93) 0%, rgba(5,13,27,.72) 50%, rgba(5,13,27,.2) 100%)'}} />
    </AbsoluteFill>
  );
};
const Bg2: React.FC = () => { const f = useCurrentFrame() / FPS; return <AbsoluteFill style={{background: `radial-gradient(ellipse at ${60 + 12 * Math.sin(f * 0.35)}% ${30 + 10 * Math.cos(f * 0.28)}%, #12305a 0%, ${K.navy} 45%, ${K.ink} 85%)`, overflow: 'hidden'}}>
  {Array.from({length: 26}, (_, i) => { const sp = 8 + (i % 5) * 4; const x = ((i * 211) % 1920 + f * sp) % 1920; const y = 1080 - ((i * 97 + f * (14 + (i % 4) * 6)) % 1180); const o = 0.10 + 0.10 * Math.sin(f * 0.8 + i); return <div key={i} style={{position: 'absolute', left: x, top: y, width: 6 + (i % 3) * 4, height: 6 + (i % 3) * 4, borderRadius: 99, background: i % 2 ? K.teal : K.amber, opacity: o, filter: 'blur(1px)'}} />; })}
  <div style={{position: 'absolute', left: -200 + 60 * Math.sin(f * 0.25), top: 500 + 40 * Math.cos(f * 0.3), width: 900, height: 500, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(45,212,191,.10), transparent)'}} />
</AbsoluteFill>; };
const Glass: React.FC<React.PropsWithChildren<{x: number; y: number; w: number; h?: number; t0?: number; glow?: string}>> = ({x, y, w, h, t0 = 0, glow = K.teal, children}) => {
  const f = useCurrentFrame() / FPS; const fl = Math.sin(f * 1.1 + x * 0.01) * 4; const p = ez(t0, t0 + 0.6, f, Easing.out(Easing.exp)); const sc = 0.94 + 0.06 * ez(t0, t0 + 0.7, f, Easing.out(Easing.back(2.2)));
  return <div style={{position: 'absolute', left: x, top: y + (1 - p) * 30 + fl, width: w, height: h, opacity: p, transform: `scale(${sc})`, transformOrigin: 'left center', padding: '46px 56px', borderRadius: 36, background: 'rgba(255,255,255,.08)', border: '1.5px solid rgba(255,255,255,.22)', boxShadow: `0 0 80px ${glow}33, inset 0 1px 0 rgba(255,255,255,.25)`, backdropFilter: 'blur(22px)', fontFamily: SANS, color: K.ice}}>{children}</div>;
};
const Head: React.FC<{lines: [string, string?, boolean?][]; x?: number; y?: number; size?: number; t0?: number}> = ({lines, x = 110, y = 600, size = 104, t0 = 0.2}) => {
  const f = useCurrentFrame() / FPS;
  return <div style={{position: 'absolute', left: x, top: y, width: 1300, fontFamily: SERIF, fontStyle: 'italic', fontSize: size, lineHeight: 1.05, letterSpacing: -1.5}}>
    {lines.map(([t, c, up], i) => { const p = ez(t0 + i * 0.3, t0 + i * 0.3 + 0.6, f, Easing.out(Easing.exp)); return <div key={i} style={{...(up ? {fontFamily: SANS, fontStyle: 'normal', fontWeight: 700, letterSpacing: -2} : {}), opacity: p, transform: `translateY(${(1 - p) * 36}px)`, color: c || K.ice, textShadow: '0 4px 30px rgba(0,0,0,.7)'}}>{t}</div>; })}
  </div>;
};
const Tag: React.FC<{t: string}> = ({t}) => { const f = useCurrentFrame() / FPS; const p = ez(0, 0.5, f); return <div style={{position: 'absolute', left: 114, top: 470, fontFamily: SANS, fontWeight: 700, fontSize: 40, letterSpacing: 7, color: K.teal, opacity: p, textTransform: 'uppercase'}}>{t}</div>; };
const Sub: React.FC<{t: string}> = ({t}) => { const f = useCurrentFrame() / FPS; const p = ez(1, 1.6, f); return <div style={{position: 'absolute', left: 114, top: 880, fontFamily: SANS, fontWeight: 500, fontSize: 46, color: K.ice, opacity: p}}>{t}</div>; };
const Title: React.FC<{t: string; sub?: string}> = ({t, sub}) => <><div style={{position: 'absolute', left: 110, top: 200, fontFamily: SERIF, fontStyle: 'italic', fontSize: 92, color: K.ice}}>{t}</div>{sub && <div style={{position: 'absolute', left: 114, top: 160, fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 8, color: K.teal, textTransform: 'uppercase'}}>{sub}</div>}</>;

const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  return <>
    <Img src={staticFile('emblem.png')} style={{position: 'absolute', left: 60, top: 44, width: 74, height: 74}} />
    <div style={{position: 'absolute', left: 150, top: 62, fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 8, color: K.teal}}>LUMINA <span style={{color: K.dim, fontWeight: 500}}>MEDICAL</span></div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 28, textAlign: 'center', fontFamily: SANS, fontSize: 27, color: '#eaf6ff', textShadow: '0 2px 12px rgba(0,0,0,.9)', fontWeight: 500}}>Educational content only, not medical advice · AI-generated narration</div>
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 5, width: W * f / DUR, background: K.teal}} />
  </>;
};
