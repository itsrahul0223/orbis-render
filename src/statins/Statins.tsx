import React from 'react';
import {AbsoluteFill, Sequence, Audio, OffthreadVideo, Loop, staticFile, useCurrentFrame, interpolate, Easing, Img} from 'remotion';
import {K, SERIF, SANS, FPS, ez, cl, FontLoader2} from './kit';

const W = 1920, H = 1080;
export const DUR = Math.round(284.84 * FPS);


type S = {a: number; b: number; k: string; clips?: string[]; head?: [string, string?, boolean?][]; tag?: string; sub?: string};
// absolute times (s) come from ElevenLabs Scribe word timings of voice_v2
export const SCENES: S[] = [
  {a: 0, b: 20.4, k: 'clip', clips: ['6344516', '4492599', '4492623', '6344516', '4492599'], tag: 'WhatsApp forward', head: [['"Kidney kharab,', K.ice], ['muscle gala deti hai"', K.amber]]},
  {a: 20.4, b: 34.0, k: 'flow'},
  {a: 34.0, b: 43.2, k: 'artery'},
  {a: 43.2, b: 52.5, k: 'ctt1'},
  {a: 52.5, b: 74.0, k: 'ctt2'},
  {a: 74.0, b: 98.2, k: 'kidney'},
  {a: 98.2, b: 109.3, k: 'clip', clips: ['8636873', '7299358', '7299360'], tag: 'Muscle dard', head: [['Statin se?', K.ice], ['Ya kisi aur wajah se?', K.amber]]},
  {a: 109.3, b: 129.0, k: 'bars2'},
  {a: 129.0, b: 132.6, k: 'clip', clips: ['7659130'], tag: 'SAMSON trial', head: [['Dard kahan', K.ice], ['se aata hai?', K.amber]]},
  {a: 132.6, b: 169.0, k: 'samson'},
  {a: 169.0, b: 199.4, k: 'flags'},
  {a: 199.4, b: 224.0, k: 'india'},
  {a: 224.0, b: 245.0, k: 'clip', clips: ['5453380', '5238594', '4352132'], tag: 'Kisko sabse zyada fayda', head: [['Dil ki beemari, stroke,', K.ice], ['bahut high LDL', K.teal]]},
  {a: 245.0, b: 264.0, k: 'steps'},
  {a: 264.0, b: 284.84, k: 'clip', clips: ['4352132', '5453380'], head: [['Darr nahi,', K.ice], ['sahi jaankari.', K.teal]]},
];
const useT = (a: number) => useCurrentFrame() / FPS;  // local seconds; absolute = a + local
const Flow: React.FC = () => { const f = useT(0); const A = 20.4; const t = (x: number) => x - A;
  const nodes = [{x: 120, l: 'Jigar', s: 'cholesterol banata hai', at: 23.2, c: K.teal}, {x: 700, l: 'Enzyme', s: 'is kaam ka switch', at: 25.5, c: K.amber}, {x: 1280, l: 'LDL', s: 'khoon mein kharab cholesterol', at: 31.0, c: K.teal}];
  return <><Bg2 /><Title t="Statin karti kya hai?" sub="Jigar ka cholesterol enzyme" />
    {nodes.map((n, i) => <Glass key={i} x={n.x} y={400} w={520} t0={t(n.at)} glow={n.c}><div style={{fontSize: 74, fontFamily: SERIF, fontStyle: 'italic', color: n.c}}>{n.l}</div><div style={{fontSize: 42, marginTop: 8}}>{n.s}</div></Glass>)}
    {[0, 1].map(i => { const p = ez(t(i ? 28.3 : 24.6), t(i ? 29.5 : 25.6), f); return <div key={i} style={{position: 'absolute', left: 650 + i * 580, top: 470, width: 60 * p, height: 8, background: K.ice, opacity: p, borderRadius: 4}} />; })}
    <Glass x={700} y={640} w={520} t0={t(27.4)} glow={K.amber}><div style={{fontSize: 46, color: K.amber, fontWeight: 700}}>Statin: dheema</div></Glass>
    <Glass x={1280} y={640} w={520} t0={t(32.0)} glow={K.teal}><div style={{fontSize: 46, color: K.teal, fontWeight: 700}}>LDL kam</div></Glass></>; };
const Artery: React.FC = () => { const f = useT(0); const A = 34.0; const grow = ez(0.3, 5, f); const drop = ez(6.2, 8.8, f); const t = (x: number) => x - A;
  const parts = Array.from({length: 22}, (_, i) => { const x = 200 + ((i * 197 + f * 140 * (1 + drop * 2)) % 1500); const ph = (f * 0.5 + i * 0.137) % 1; return {x, y: 330 + ph * 260 * (1 - drop * 0.6), o: 1 - drop * 0.7}; });
  return <><Bg2 /><Title t="LDL naali mein jamta hai" sub="Saalon tak, dheere dheere" />
    <div style={{position: 'absolute', left: 120, top: 380, width: 1680, height: 380, borderRadius: 190, border: '3px solid rgba(45,212,191,.5)', background: 'linear-gradient(180deg, rgba(45,212,191,.16), rgba(255,255,255,.04))', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: -60, right: -60, top: -90, height: 160 + grow * 90 * (1 - drop), borderRadius: '50%', background: 'radial-gradient(ellipse at 50% 100%, #fbbf24, #b45309)', opacity: .8}} />
      <div style={{position: 'absolute', left: -60, right: -60, bottom: -90, height: 160 + grow * 90 * (1 - drop), borderRadius: '50%', background: 'radial-gradient(ellipse at 50% 0%, #fbbf24, #b45309)', opacity: .8}} />
      {parts.map((p, i) => <div key={i} style={{position: 'absolute', left: p.x - 120, top: p.y - 330 + 40, width: 34, height: 34, borderRadius: 17, background: 'radial-gradient(circle at 35% 30%, #fff, #fb7185 60%, #9f1239)', border: '2px solid rgba(255,255,255,.5)', opacity: p.o}} />)}
    </div>
    <Glass x={120} y={790} w={900} t0={0.6} glow={K.amber}><div style={{fontSize: 60}}>LDL <span style={{color: K.amber, fontWeight: 700}}>{drop < 0.15 ? 'jamta hai' : 'jab LDL kam ho'}</span></div></Glass>
    <Glass x={1100} y={790} w={700} t0={t(40.0)} glow={K.sky}><div style={{fontSize: 44}}>Lab: <b>mg/dL</b></div></Glass></>; };
const Ctt1: React.FC = () => { const A = 43.2; const t = (x: number) => x - A; return <><Bg2 /><Title t="Sabse bada saboot" sub="The Lancet, 2010 · CTT" />
  <Stat x={110} y={400} big="26" small="trials jodkar dekhe" c={K.teal} t0={t(48.1)} w={760} /><Stat x={960} y={400} big="1,69,138" small="log" c={K.teal} t0={t(50.5)} w={800} /></>; };
const Ctt2: React.FC = () => { const A = 52.5; const t = (x: number) => x - A; return <><Bg2 /><Title t="Kya badla?" sub="Har 39 mg/dL LDL kam hone par" />
  <Stat x={110} y={330} big="−22%" small="Bade heart events" c={K.teal} t0={t(62.0)} w={800} /><Stat x={1010} y={330} big="−10%" small="Maut ka khatra" c={K.amber} t0={t(64.5)} w={800} />
  <Stat x={110} y={640} big="−20%" small="Dil se maut" c={K.teal} t0={t(67.0)} w={800} /><Stat x={1010} y={640} big="0%" small="Cancer par asar: koi nahi" c={K.amber} t0={t(68.5)} w={800} /></>; };
const Kidney: React.FC = () => { const f = useT(0); const A = 74.0; const t = (x: number) => x - A; return <><Bg2 /><Title t="Aur kidney?" sub="Cochrane, 2023 · kidney ke mareez" />
  <Stat x={110} y={380} big="50,725" small="log, 63 studies" c={K.teal} t0={t(78.4)} w={640} />
  <Bar x={830} y={400} w={900} label="Kidney failure: placebo" val={100} max={100} c={K.dim} t0={t(84.6)} txt="100" />
  <Bar x={830} y={540} w={900} label="Kidney failure: statin" val={98} max={100} c={K.teal} t0={t(85.6)} txt="98" />
  <Stat x={110} y={620} big="−28%" small="Dil ke bade events" c={K.amber} t0={t(89.4)} w={640} />
  <Glass x={830} y={720} w={900} t0={t(91.2)} glow={K.teal}><div style={{fontSize: 52}}>Statin kidney ko kharab nahi karti.</div></Glass></>; };
const Bars2: React.FC = () => { const f = useT(0); const A = 109.3; const t = (x: number) => x - A; return <><Bg2 /><Title t="Muscle dard" sub="Lancet 2022 · 19 trials · 1,23,940 log" />
  <Bar x={110} y={420} w={1100} label="Statin lene wale" val={27.1} max={30} c={K.amber} t0={t(109.5)} txt="27.1%" />
  <Bar x={110} y={600} w={1100} label="Placebo (chini ki goli)" val={26.6} max={30} c={K.teal} t0={t(114.1)} txt="26.6%" />
  <Glass x={110} y={800} w={1500} t0={t(116.0)} glow={K.teal}><div style={{fontSize: 50}}>Fark bahut chhota. Pehle saal ke baad koi extra dard nahi.</div></Glass>
  <Stat x={1330} y={400} big="1 / 15" small="dard hi statin ki wajah se" c={K.amber} t0={t(122.4)} w={500} /></>; };
const Samson: React.FC = () => { const f = useT(0); const A = 132.6; const t = (x: number) => x - A; const kinds = ['s', 's', 's', 's', 'p', 'p', 'p', 'p', 'e', 'e', 'e', 'e']; const col: any = {s: K.teal, p: K.amber, e: '#6b7a90'}; const at = [139.3, 139.7, 140.1, 140.4, 141.2, 141.5, 141.8, 142.0, 142.3, 142.5, 142.8, 143.0];
  return <><Bg2 /><Title t="SAMSON trial" sub="60 log · 12 mahine · har mahine ek bottle" />
    <div style={{position: 'absolute', left: 120, top: 450, fontFamily: SANS, fontSize: 38, color: K.dim, opacity: ez(t(133), t(134), f)}}><span style={{color: K.teal}}>■ asli statin</span>   <span style={{color: K.amber}}>■ placebo</span>   ■ khaali</div>
    {kinds.map((k, i) => { const p = ez(t(at[i]), t(at[i]) + 0.5, f, Easing.out(Easing.back(1.8))); return <div key={i} style={{position: 'absolute', left: 120 + i * 140, top: 335, width: 100, height: 100, borderRadius: 18, background: col[k], opacity: p, transform: `scale(${p})`, boxShadow: `0 0 30px ${col[k]}66`}} />; })}
    <Bar x={110} y={530} w={1150} label="Placebo ke mahine: symptom score" val={15.4} max={18} c={K.amber} t0={t(145.6)} txt="15.4" />
    <Bar x={110} y={670} w={1150} label="Statin ke mahine" val={16.3} max={18} c={K.teal} t0={t(148.0)} txt="16.3" />
    <Bar x={110} y={810} w={1150} label="Bina goli ke mahine" val={8} max={18} c="#6b7a90" t0={t(150.9)} txt="8.0" />
    <Stat x={1350} y={560} big="~90%" small="takleef goli se nahi" c={K.amber} t0={t(152.8)} w={470} /></>; };
const Flags: React.FC = () => { const f = useT(0); const A = 169.0; const t = (x: number) => x - A; const items = [['Muscle dard + gehra peshab', 190.8], ['Bahut zyada kamzori', 192.0], ['Aankhein ya peshab peela', 193.8], ['Pet mein tez dard', 195.5]] as [string, number][];
  const risks = [['Rhabdomyolysis', '10,000 mein 1', 174.7], ['Liver enzymes', 'kabhi kabhi badhte', 179.7], ['Blood sugar', 'thoda badh sakta', 185.0]] as [string, string, number][];
  const ph = ez(t(188.0), t(189.0), f);
  return <><Bg2 /><Title t={ph < 0.5 ? 'Khatra hai, par rare' : 'Ye red flags yaad rakho'} sub={ph < 0.5 ? 'Kaun si dikkat, kitni baar' : 'Usi din doctor se milein'} />
    {risks.map(([a, b, at], i) => <div key={i} style={{opacity: 1 - ph}}><Glass x={110} y={340 + i * 190} w={1400} t0={t(at)} glow={K.teal}><div style={{fontSize: 56}}><b style={{color: K.teal}}>{a}</b>  {b}</div></Glass></div>)}
    {items.map(([x, at], i) => <Glass key={'i' + i} x={110} y={340 + i * 150} w={1300} t0={t(at)} glow={K.amber}><div style={{fontSize: 52, fontWeight: 500}}><span style={{color: K.amber}}>● </span>{x}</div></Glass>)}</>; };
const India: React.FC = () => { const A = 199.4; const t = (x: number) => x - A; return <><Bg2 /><Title t="India ka sach" sub="Purani Indian studies" />
  <Sequence durationInFrames={Math.round(t(215.0) * 30)}><Glass x={110} y={740} w={1700} t0={0.5} glow={K.amber}><div style={{fontSize: 56}}>Bharat mein kitne logon ko statin <b style={{color: K.amber}}>milti</b> hai?</div></Glass></Sequence>
  <Stat x={110} y={380} big="7%" small="ka ilaaj chal raha" c={K.teal} t0={t(204.4)} w={520} /><Stat x={690} y={380} big="4%" small="mein control" c={K.amber} t0={t(207.0)} w={520} />
  <Stat x={1270} y={380} big="5%" small="statin par (PURE)" c={K.teal} t0={t(213.0)} w={560} />
  <Glass x={110} y={740} w={1720} t0={t(215.2)} glow={K.teal}><div style={{fontSize: 54, lineHeight: 1.25}}>Kai logon ko zaroori dawa mil hi nahi rahi.<br />Data purana hai, disha saaf.</div></Glass></>; };
const Steps: React.FC = () => { const A = 245.0; const t = (x: number) => x - A; const items = [['Dard ho to khud band mat karo', 245.2], ['Doctor pehle dusri wajah dekhta hai: thyroid, vitamin D', 247.9], ['Phir dose kam, dawa badalna ya gap test', 254.1]] as [string, number][]; return <><Bg2 /><Title t="To kya karein?" sub="Doctor ke saath chalo" />
  {items.map(([x, at], i) => <Glass key={i} x={110} y={330 + i * 210} w={1700} h={150} t0={t(at)} glow={K.teal}><div style={{fontSize: 52, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 36, minHeight: 90}}><span style={{flex: '0 0 84px', height: 84, borderRadius: 42, background: K.teal, color: K.ink, fontWeight: 700, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</span><span>{x}</span></div></Glass>)}</>; };
const Scene: React.FC<{s: S; i: number}> = ({s, i}) => {
  const m: any = {flow: Flow, artery: Artery, ctt1: Ctt1, ctt2: Ctt2, kidney: Kidney, bars2: Bars2, samson: Samson, flags: Flags, india: India, steps: Steps};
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
export const Statins: React.FC<{audio?: boolean}> = ({audio = true}) => (
  <AbsoluteFill style={{background: K.ink}}>
    <FontLoader2 />
    {SCENES.map((s, i) => <Sequence key={i} from={Math.round(s.a * FPS)} durationInFrames={Math.round((s.b - s.a) * FPS)}><Scene s={s} i={i} /></Sequence>)}
    <Overlay />
    {audio && <Audio src={staticFile('statins/voice.mp3')} />}
  </AbsoluteFill>
);

const Vid: React.FC<{id: string; seed: number}> = ({id, seed}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: K.ink, overflow: 'hidden'}}>
      <Loop durationInFrames={360}><OffthreadVideo src={staticFile(`statins/vid/${id}.mp4`)} muted startFrom={(seed * 47) % 120} style={{width: W, height: H, objectFit: 'cover', transform: `scale(${1.04 + f * 0.0004})`}} /></Loop>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,13,27,.97) 0%, rgba(5,13,27,.88) 50%, rgba(5,13,27,.55) 100%)'}} />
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
