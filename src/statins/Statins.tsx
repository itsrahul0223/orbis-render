import React from 'react';
import {AbsoluteFill, Sequence, Audio, OffthreadVideo, Loop, staticFile, useCurrentFrame, interpolate, Easing, Img} from 'remotion';
import {K, SERIF, SANS, FPS, ez, cl, FontLoader2} from './kit';

const W = 1920, H = 1080;
export const DUR = Math.round(284.84 * FPS);

type S = {a: number; b: number; k: string; clip?: string; head?: [string, string?, boolean?][]; tag?: string; sub?: string};
export const SCENES: S[] = [
  {a: 0.0, b: 6.1, k: 'clip', clip: '6344516', tag: 'WhatsApp forward', head: [['"Kidney kharab,', K.ice], ['muscle gala deti hai"', K.amber]]},
  {a: 6.1, b: 16.3, k: 'clip', clip: '4492599', tag: 'Dawa band kar di', head: [['Phir LDL', K.ice], ['wapas upar.', K.amber]]},
  {a: 16.3, b: 20.4, k: 'clip', clip: '4492623', head: [['Darr ya data?', K.teal]], sub: 'Trials ke asli numbers'},
  {a: 20.4, b: 44.8, k: 'artery'},
  {a: 44.8, b: 52.5, k: 'ctt1'},
  {a: 52.5, b: 73.9, k: 'ctt2'},
  {a: 73.9, b: 96.7, k: 'kidney'},
  {a: 96.7, b: 106.5, k: 'clip', clip: '8636873', tag: 'Muscle dard', head: [['Statin se?', K.ice], ['Ya kisi aur wajah se?', K.teal]]},
  {a: 106.5, b: 117.5, k: 'bars2'},
  {a: 117.5, b: 129.1, k: 'clip', clip: '7299358', tag: 'SAMSON trial', head: [['Dard kahan', K.ice], ['se aata hai?', K.amber]]},
  {a: 129.1, b: 163.3, k: 'samson'},
  {a: 163.3, b: 193.2, k: 'flags'},
  {a: 193.2, b: 217.7, k: 'india'},
  {a: 217.7, b: 241.2, k: 'clip', clip: '5453380', tag: 'Kisko sabse zyada fayda', head: [['Dil ki beemari, stroke,', K.ice], ['bahut high LDL', K.teal]]},
  {a: 241.2, b: 262.0, k: 'steps'},
  {a: 262.0, b: 284.84, k: 'clip', clip: '4352132', head: [['Darr nahi,', K.ice], ['sahi jaankari.', K.teal]]},
];
const Num: React.FC<{v: number; d?: number; t0: number; t1: number; fmt?: (x: number) => string}> = ({v, d = 0, t0, t1, fmt}) => {
  const f = useCurrentFrame() / FPS; const x = v * ez(t0, t1, f, Easing.out(Easing.quad));
  return <>{fmt ? fmt(x) : x.toFixed(d)}</>;
};
const cnt = (t: string, p: number) => { const m = t.match(/^([−-]?)(\d+(?:\.\d+)?)(%?)$/); if (!m) return t; const d = (m[2].split('.')[1] || '').length; return m[1] + (parseFloat(m[2]) * p).toFixed(d) + m[3]; };
const Bar: React.FC<{x: number; y: number; w: number; label: string; val: number; max: number; c: string; t0: number; txt: string}> = ({x, y, w, label, val, max, c, t0, txt}) => {
  const f = useCurrentFrame() / FPS; const p = ez(t0, t0 + 1.4, f, Easing.out(Easing.exp));
  return <div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: SANS}}>
    <div style={{fontSize: 36, color: K.ice, fontWeight: 500, opacity: ez(t0, t0 + 0.5, f)}}>{label}</div>
    <div style={{marginTop: 12, height: 70, width: w, background: 'rgba(255,255,255,.08)', borderRadius: 18, overflow: 'hidden'}}><div style={{height: 70, width: (w * val / max) * p, background: c, borderRadius: 18, boxShadow: `0 0 40px ${c}66`}} /></div>
    <div style={{position: 'absolute', right: 0, top: 0, fontSize: 52, fontWeight: 700, color: c, opacity: ez(t0 + 0.3, t0 + 0.8, f)}}>{cnt(txt, p)}</div>
  </div>;
};
const CountBig: React.FC<{t: string; t0: number}> = ({t, t0}) => { const f = useCurrentFrame() / FPS; const p = ez(t0 + 0.2, t0 + 1.6, f, Easing.out(Easing.exp)); return <>{cnt(t, p)}</>; };
const Stat: React.FC<{x: number; y: number; big: string; small: string; c: string; t0: number; w?: number}> = ({x, y, big, small, c, t0, w = 520}) => (
  <Glass x={x} y={y} w={w} t0={t0} glow={c}><div style={{fontSize: 120, fontWeight: 700, letterSpacing: -4, color: c, lineHeight: 1}}><CountBig t={big} t0={t0} /></div><div style={{fontSize: 36, color: K.ice, marginTop: 10}}>{small}</div></Glass>
);
const Artery: React.FC = () => {
  const f = useCurrentFrame() / FPS; const grow = ez(1, 10, f); const drop = ez(11, 19, f);
  const parts = Array.from({length: 22}, (_, i) => { const x = 200 + ((i * 197 + f * 140 * (1 + drop * 2)) % 1500); const ph = (f * 0.5 + i * 0.137) % 1; return {x, y: 330 + ph * 260 * (1 - drop * 0.6), o: 1 - drop * 0.7}; });
  return <><Bg2 /><Title t="Statin kya karti hai?" sub="Jigar ka cholesterol enzyme dheema" />
    <div style={{position: 'absolute', left: 120, top: 380, width: 1680, height: 380, borderRadius: 190, border: '3px solid rgba(45,212,191,.5)', background: 'linear-gradient(180deg, rgba(45,212,191,.16), rgba(255,255,255,.04))', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: -60, right: -60, top: -90 + 0, height: 160 + grow * 90 * (1 - drop), borderRadius: '50%', background: 'radial-gradient(ellipse at 50% 100%, #fbbf24, #b45309)', opacity: .8, boxShadow: '0 20px 40px rgba(0,0,0,.4)'}} />
      <div style={{position: 'absolute', left: -60, right: -60, bottom: -90, height: 160 + grow * 90 * (1 - drop), borderRadius: '50%', background: 'radial-gradient(ellipse at 50% 0%, #fbbf24, #b45309)', opacity: .8, boxShadow: '0 -20px 40px rgba(0,0,0,.4)'}} />
      {parts.map((p, i) => <div key={i} style={{position: 'absolute', left: p.x - 120, top: p.y - 330 + 40, width: 34, height: 34, borderRadius: 17, background: 'radial-gradient(circle at 35% 30%, #fff, #fb7185 60%, #9f1239)', border: '2px solid rgba(255,255,255,.5)', opacity: p.o, boxShadow: `0 0 16px ${K.amber}`}} />)}
    </div>
    <Glass x={120} y={790} w={900} t0={1} glow={K.amber}><div style={{fontSize: 64}}>LDL <span style={{color: K.amber, fontWeight: 700}}><span style={{display: 'inline-block', opacity: drop < 0.1 ? 1 : ez(11, 12, f), transform: `translateY(${drop < 0.1 ? 0 : (1 - ez(11, 12, f)) * 24}px)`}}>{drop < 0.1 ? 'jamta hai, saalon tak' : 'kam hota hai'}</span></span></div></Glass>
    <div style={{position: 'absolute', right: 120, top: 810, fontFamily: SANS, fontSize: 40, color: K.dim, opacity: ez(30, 36, f)}}>Report: mg/dL</div></>;
};
const Ctt1: React.FC = () => { const f = useCurrentFrame() / FPS; return <><Bg2 /><Title t="Sabse bada saboot" sub="The Lancet, 2010 · CTT" />
  <Stat x={110} y={400} big="1,69,138" small="log, 26 trials mein" c={K.teal} t0={0.5} w={760} /><Stat x={960} y={400} big="26" small="trials jodkar dekhe" c={K.teal} t0={1.5} w={760} />
  <Glass x={110} y={720} w={1610} t0={3} glow={K.sky}><div style={{fontSize: 52}}>Tulna: LDL lagbhag <b style={{color: K.sky}}>39 mg/dL</b> ghatane par</div></Glass></>; };
const Ctt2: React.FC = () => <><Bg2 /><Title t="Kya badla?" sub="Har 39 mg/dL LDL kam hone par" />
  <Stat x={110} y={330} big="−22%" small="Bade heart events" c={K.teal} t0={0.4} w={800} /><Stat x={1010} y={330} big="−10%" small="Maut ka khatra" c={K.teal} t0={2.2} w={800} />
  <Stat x={110} y={640} big="−20%" small="Dil se maut" c={K.teal} t0={4} w={800} /><Stat x={1010} y={640} big="0%" small="Cancer par asar: koi nahi" c={K.amber} t0={7} w={800} /></>;
const Kidney: React.FC = () => { const f = useCurrentFrame() / FPS; return <><Bg2 /><Title t="Aur kidney?" sub="Cochrane, 2023 · kidney ke mareez" />
  <Stat x={110} y={380} big="50,725" small="log, 63 studies" c={K.teal} t0={0.5} w={640} />
  <Bar x={830} y={400} w={900} label="Kidney failure: placebo" val={100} max={100} c={K.dim} t0={3} txt="100" />
  <Bar x={830} y={540} w={900} label="Kidney failure: statin" val={98} max={100} c={K.teal} t0={4.5} txt="98" />
  <Stat x={110} y={620} big="−28%" small="Dil ke bade events" c={K.amber} t0={12} w={640} />
  <div style={{position: 'absolute', left: 114, top: 890, width: 1700, fontFamily: SANS, fontSize: 48, lineHeight: 1.3, color: K.ice, opacity: ez(16, 17, f)}}>Statin kidney ko kharab nahi karti.</div></>; };
const Bars2: React.FC = () => <><Bg2 /><Title t="Muscle dard" sub="Lancet 2022 · 19 trials · 1,23,940 log" />
  <Bar x={110} y={450} w={1500} label="Statin lene wale" val={27.1} max={30} c={K.amber} t0={0.6} txt="27.1%" />
  <Bar x={110} y={650} w={1500} label="Placebo (chini ki goli)" val={26.6} max={30} c={K.teal} t0={2.2} txt="26.6%" />
  <Glass x={110} y={810} w={1500} t0={3} glow={K.teal}><div style={{fontSize: 46}}>Pehle saal ke 15 mein se sirf 1 dard statin ki wajah se</div></Glass></>;
const Samson: React.FC = () => { const f = useCurrentFrame() / FPS; const kinds = ['s', 'p', 'e', 'p', 's', 'e', 'p', 's', 'e', 's', 'p', 'e']; const col: any = {s: K.teal, p: K.amber, e: '#6b7a90'};
  return <><Bg2 /><Title t="SAMSON trial" sub="60 log · 12 mahine · har mahine ek bottle" />
    {kinds.map((k, i) => { const p = ez(0.4 + i * 0.25, 1 + i * 0.25, f, Easing.out(Easing.back(1.8))); return <div key={i} style={{position: 'absolute', left: 120 + i * 140, top: 340, width: 100, height: 120, borderRadius: 18, background: col[k], opacity: p, transform: `scale(${p})`, boxShadow: `0 0 30px ${col[k]}66`}} />; })}
    <div style={{position: 'absolute', left: 120, top: 480, fontFamily: SANS, fontSize: 40, color: K.dim, opacity: ez(0, 0.6, f)}}><span style={{color: K.teal}}>■ statin</span>  <span style={{color: K.amber}}>■ placebo</span>  ■ khaali</div>
    <Bar x={110} y={590} w={1500} label="Bina goli ke mahine" val={8} max={18} c="#6b7a90" t0={9} txt="8.0" />
    <Bar x={110} y={730} w={1500} label="Placebo ke mahine" val={15.4} max={18} c={K.amber} t0={12} txt="15.4" />
    <Bar x={110} y={870} w={1500} label="Statin ke mahine" val={16.3} max={18} c={K.teal} t0={15} txt="16.3" /></>; };
const Flags: React.FC = () => { const items = ['Muscle dard + gehra peshab', 'Bahut zyada kamzori', 'Aankhein ya peshab peela', 'Pet mein tez dard']; return <><Bg2 /><Title t="Ye red flags yaad rakho" sub="Usi din doctor se milein" />
  {items.map((t, i) => <Glass key={i} x={60} y={340 + i * 150} w={1100} t0={1 + i * 2.2} glow={K.amber}><div style={{fontSize: 52, fontWeight: 500}}><span style={{color: K.amber}}>● </span>{t}</div></Glass>)}
  <div style={{position: 'absolute', right: 100, top: 380, width: 560}}><Glass x={0} y={0} w={560} t0={0.5} glow={K.teal}><div style={{fontSize: 76, fontWeight: 700, color: K.teal, lineHeight: 1.1}}>1 in 10,000</div><div style={{fontSize: 36, marginTop: 14}}>rhabdomyolysis, bahut rare</div></Glass></div></>; };
const India: React.FC = () => { const f = useCurrentFrame() / FPS; return <><Bg2 /><Title t="India ka sach" sub="Purani Indian studies" />
  <Stat x={110} y={380} big="7%" small="ko ilaaj mil raha" c={K.teal} t0={0.8} w={520} /><Stat x={690} y={380} big="4%" small="mein control" c={K.teal} t0={3.5} w={520} />
  <Stat x={1270} y={380} big="5%" small="statin par (PURE)" c={K.teal} t0={6.5} w={560} />
  <Glass x={110} y={740} w={1720} t0={10} glow={K.teal}><div style={{fontSize: 54, lineHeight: 1.25}}>Kai logon ko zaroori dawa mil hi nahi rahi.<br />Data purana hai, disha saaf.</div></Glass></>; };
const Steps: React.FC = () => { const items = ['Dard ho to khud band mat karo', 'Doctor pehle dusri wajah dekhta hai: thyroid, vitamin D', 'Phir dose kam, dawa badalna ya gap test']; return <><Bg2 /><Title t="To kya karein?" sub="Doctor ke saath chalo" />
  {items.map((t, i) => <Glass key={i} x={110} y={330 + i * 210} w={1700} h={150} t0={1 + i * 4} glow={K.teal}><div style={{fontSize: 52, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 36, minHeight: 90}}><span style={{flex: '0 0 84px', height: 84, borderRadius: 42, background: K.teal, color: K.ink, fontWeight: 700, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</span><span>{t}</span></div></Glass>)}</>; };
const Scene: React.FC<{s: S; i: number}> = ({s, i}) => {
  const m: any = {artery: Artery, ctt1: Ctt1, ctt2: Ctt2, kidney: Kidney, bars2: Bars2, samson: Samson, flags: Flags, india: India, steps: Steps};
  if (m[s.k]) { const C = m[s.k]; return <C />; }
  return <><Vid id={s.clip!} seed={i} />{s.tag && <Tag t={s.tag} />}{s.head && <Head lines={s.head} y={s.tag ? 530 : 470} size={104} />}{s.sub && <Sub t={s.sub} />}</>;
};
export const Statins: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <AbsoluteFill style={{background: K.ink}}>
    <FontLoader2 />
    {SCENES.map((s, i) => <Sequence key={i} from={Math.round(s.a * FPS)} durationInFrames={Math.round((s.b - s.a) * FPS) + 1}><Scene s={s} i={i} /></Sequence>)}
    <Overlay />
    {audio && <Audio src={staticFile('statins/voice.mp3')} />}
  </AbsoluteFill>
);

const Vid: React.FC<{id: string; seed: number}> = ({id, seed}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: K.ink, overflow: 'hidden'}}>
      <Loop durationInFrames={360}><OffthreadVideo src={staticFile(`statins/vid/${id}.mp4`)} muted startFrom={(seed * 47) % 120} style={{width: W, height: H, objectFit: 'cover', transform: `scale(${1.04 + f * 0.0004})`}} /></Loop>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,13,27,.97) 0%, rgba(5,13,27,.88) 50%, rgba(5,13,27,.25) 100%)'}} />
    </AbsoluteFill>
  );
};
const Bg2: React.FC = () => { const f = useCurrentFrame() / FPS; return <AbsoluteFill style={{background: `radial-gradient(ellipse at ${60 + 12 * Math.sin(f * 0.35)}% ${30 + 10 * Math.cos(f * 0.28)}%, #12305a 0%, ${K.navy} 45%, ${K.ink} 85%)`, overflow: 'hidden'}}>
  {Array.from({length: 26}, (_, i) => { const sp = 8 + (i % 5) * 4; const x = ((i * 211) % 1920 + f * sp) % 1920; const y = 1080 - ((i * 97 + f * (14 + (i % 4) * 6)) % 1180); const o = 0.10 + 0.10 * Math.sin(f * 0.8 + i); return <div key={i} style={{position: 'absolute', left: x, top: y, width: 6 + (i % 3) * 4, height: 6 + (i % 3) * 4, borderRadius: 99, background: i % 2 ? K.teal : K.amber, opacity: o, filter: 'blur(1px)'}} />; })}
  <div style={{position: 'absolute', left: -200 + 60 * Math.sin(f * 0.25), top: 500 + 40 * Math.cos(f * 0.3), width: 900, height: 500, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(45,212,191,.10), transparent)'}} />
</AbsoluteFill>; };
const Glass: React.FC<React.PropsWithChildren<{x: number; y: number; w: number; h?: number; t0?: number; glow?: string}>> = ({x, y, w, h, t0 = 0, glow = K.teal, children}) => {
  const f = useCurrentFrame() / FPS; const fl = Math.sin(f * 1.1 + x * 0.01) * 4; const p = ez(t0, t0 + 0.6, f, Easing.out(Easing.exp)); const sc = 0.94 + 0.06 * ez(t0, t0 + 0.7, f, Easing.out(Easing.back(2.2)));
  return <div style={{position: 'absolute', left: x, top: y + (1 - p) * 30 + fl, width: w, height: h, opacity: p, transform: `scale(${sc})`, transformOrigin: 'left center', padding: '34px 44px', borderRadius: 36, background: 'rgba(255,255,255,.08)', border: '1.5px solid rgba(255,255,255,.22)', boxShadow: `0 0 80px ${glow}33, inset 0 1px 0 rgba(255,255,255,.25)`, backdropFilter: 'blur(22px)', fontFamily: SANS, color: K.ice}}>{children}</div>;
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
