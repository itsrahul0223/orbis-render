import React from 'react';
import {AbsoluteFill, Sequence, Audio, OffthreadVideo, Loop, staticFile, useCurrentFrame, interpolate, Easing, Img} from 'remotion';
import {K, SERIF, SANS, FPS, ez, cl, FontLoader2} from './kit';

const W = 1920, H = 1080;
export const DUR = Math.round(126.2 * FPS);


type S = {a: number; b: number; k: string; clips?: string[]; head?: [string, string?, boolean?][]; tag?: string; sub?: string};
// absolute times (s) from silence anchors of voice_v7 (plain-language script)
export const SCENES: S[] = [
  {a: 0, b: 9.24, k: 'clip', clips: ['6344516', '4492599'], tag: 'WhatsApp forward', head: [['"Kidney kharab,', K.ice], ['muscle gala deti hai"', K.amber]]},
  {a: 9.24, b: 23.37, k: 'flow'},
  {a: 23.37, b: 33.62, k: 'artery'},
  {a: 33.62, b: 47.34, k: 'kidney'},
  {a: 47.34, b: 63.0, k: 'muscle'},
  {a: 63.0, b: 78.45, k: 'clip', clips: ['5453380', '4352132'], tag: 'Dard ho to', head: [['Dawai band nahi,', K.ice], ['doctor ko batao', K.teal]]},
  {a: 78.45, b: 90.93, k: 'flags'},
  {a: 90.93, b: 102.75, k: 'clip', clips: ['5238594', '7659130'], tag: 'Bharat ka sach', head: [['Zaroorat hai,', K.ice], ['dawai mil nahi rahi', K.amber]]},
  {a: 102.75, b: 113.42, k: 'steps'},
  {a: 113.42, b: 126.2, k: 'clip', clips: ['4352132', '5453380'], head: [['Darr nahi,', K.ice], ['sahi jaankari.', K.teal]], sub: 'Share karein, doctor se baat karein'},
];
const useT = (a: number) => useCurrentFrame() / FPS;
const Flow: React.FC = () => { const A = 9.24; const t = (x: number) => x - A;
  const nodes = [{x: 110, l: 'Liver', s: 'yaani jigar, cholesterol banata hai', at: 11.7, c: K.teal}, {x: 675, l: 'Dawai', s: 'factory ki speed dheemi', at: 15.6, c: K.amber}, {x: 1240, l: 'Kam cholesterol', s: 'naso mein kam charbi', at: 19.1, c: K.teal}];
  return <><Bg2 /><Title t="Ye dawai karti kya hai?" sub="Simple si baat" />
    {nodes.map((n, i) => <Glass key={i} x={n.x} y={400} w={470} t0={t(n.at)} glow={n.c}><div style={{fontSize: 66, fontFamily: SERIF, fontStyle: 'italic', color: n.c}}>{n.l}</div><div style={{fontSize: 40, marginTop: 10}}>{n.s}</div></Glass>)}
    <Glass x={110} y={760} w={1700} t0={t(21.0)} glow={K.amber}><div style={{fontSize: 54}}>Cholesterol <b style={{color: K.amber}}>kam banta hai</b>, naso mein kam jamta hai</div></Glass></>; };
const Artery: React.FC = () => { const f = useT(0); const A = 23.37; const grow = ez(0.3, 4.5, f); const drop = ez(5.5, 8.5, f); const t = (x: number) => x - A;
  const parts = Array.from({length: 22}, (_, i) => { const x = 200 + ((i * 197 + f * 140 * (1 + drop * 2)) % 1500); const ph = (f * 0.5 + i * 0.137) % 1; return {x, y: 330 + ph * 260 * (1 - drop * 0.6), o: 1 - drop * 0.7}; });
  return <><Bg2 /><Title t="Nal ki pipe jaisi nas" sub="Roz thoda mail jamta hai" />
    <div style={{position: 'absolute', left: 120, top: 380, width: 1680, height: 380, borderRadius: 190, border: '3px solid rgba(45,212,191,.5)', background: 'linear-gradient(180deg, rgba(45,212,191,.16), rgba(255,255,255,.04))', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: -60, right: -60, top: -90, height: 160 + grow * 90 * (1 - drop), borderRadius: '50%', background: 'radial-gradient(ellipse at 50% 100%, #fbbf24, #b45309)', opacity: .8}} />
      <div style={{position: 'absolute', left: -60, right: -60, bottom: -90, height: 160 + grow * 90 * (1 - drop), borderRadius: '50%', background: 'radial-gradient(ellipse at 50% 0%, #fbbf24, #b45309)', opacity: .8}} />
      {parts.map((p, i) => <div key={i} style={{position: 'absolute', left: p.x - 120, top: p.y - 330 + 40, width: 34, height: 34, borderRadius: 17, background: 'radial-gradient(circle at 35% 30%, #fff, #fb7185 60%, #9f1239)', border: '2px solid rgba(255,255,255,.5)', opacity: p.o}} />)}
    </div>
    <Glass x={110} y={800} w={1700} t0={t(30.4)} glow={K.amber}><div style={{fontSize: 54}}>Pipe band = <b style={{color: K.amber}}>dil ka daura</b> ya <b style={{color: K.amber}}>dimaag ka daura</b></div></Glass></>; };
const Kidney: React.FC = () => { const A = 33.62; const t = (x: number) => x - A;
  return <><Bg2 /><Title t="Kya kidney kharab hoti hai?" sub="Bade study ka jawab" />
    <Stat x={110} y={380} big="Koi nahi" small="Dawai lene walon mein kidney nuksan" c={K.teal} t0={t(38.4)} w={560} />
    <Stat x={730} y={380} big="Koi nahi" small="Na lene walon mein kidney nuksan" c={K.ice} t0={t(40.4)} w={560} />
    <Glass x={1350} y={380} w={460} t0={t(42.0)} glow={K.teal}><div style={{fontSize: 54, fontFamily: SERIF, fontStyle: 'italic', color: K.teal}}>Lagbhag ek jaisa haal</div></Glass>
    <Glass x={110} y={790} w={1700} t0={t(36.7)} glow={K.amber}><div style={{fontSize: 52}}>Kidney ko nuksan ka <b style={{color: K.amber}}>koi saboot nahi</b> mila</div></Glass></>; };
const Muscle: React.FC = () => { const f = useT(0); const A = 47.34; const t = (x: number) => x - A;
  return <><Bg2 /><Title t="Muscle dard: dawai ya kuch aur?" sub="Chhupa kar kiya gaya study" />
    <div style={{position: 'absolute', left: 120, top: 360, display: 'flex', gap: 24}}>{Array.from({length: 10}, (_, i) => { const at = t(51.5) + i * 0.35; const p = ez(at, at + 0.5, f, Easing.out(Easing.back(2.2))); return <div key={i} style={{width: 120, height: 120, borderRadius: 30, background: i < 9 ? K.teal : K.amber, transform: `scale(${p})`, opacity: p, boxShadow: `0 0 40px ${i < 9 ? K.teal : K.amber}66`}} />; })}</div>
    <div style={{position: 'absolute', left: 120, top: 510, fontFamily: SANS, fontSize: 40, color: '#fff', opacity: ez(t(54), t(55), f) * (1 - ez(t(57.6), t(58.2), f))}}><span style={{color: K.teal}}>■ dard, par dawai ki wajah se nahi</span>   <span style={{color: K.amber}}>■ dawai ki wajah se</span></div>
    <Stat x={110} y={610} big="10 mein 9" small="baar dard ki wajah dawai nahi" c={K.teal} t0={t(58.2)} w={860} />
    <Glass x={1010} y={610} w={800} t0={t(50.0)} glow={K.amber}><div style={{fontSize: 46}}>Asli dawai ya <b style={{color: K.amber}}>bina asar wali goli</b>: dard lagbhag barabar</div></Glass></>; };
const Flags: React.FC = () => { const A = 78.45; const t = (x: number) => x - A; const items = [['Peshab bahut gehra', 81.5], ['Bahut zyada kamzori', 84.0], ['Aankhein peeli', 86.5]] as [string, number][];
  return <><Bg2 /><Title t="Inme se kuch ho to" sub="Usi din doctor ko dikhayein" />
    {items.map(([x, at], i) => <Glass key={i} x={110} y={340 + i * 190} w={1300} t0={t(at)} glow={K.amber}><div style={{fontSize: 60}}><b style={{color: K.amber}}>!</b>  {x}</div></Glass>)}
    <Glass x={1000} y={800} w={800} t0={t(88.5)} glow={K.teal}><div style={{fontSize: 44}}>Bahut kam logon ko hota hai</div></Glass></>; };
const Steps: React.FC = () => { const A = 102.75; const t = (x: number) => x - A; const items = [['Bina doctor dawai band ya shuru nahi', 103.0], ['Dard ho to doctor ko batao', 107.0], ['Saal mein ek baar blood test', 110.3]] as [string, number][]; return <><Bg2 /><Title t="To kya karein?" sub="3 aasaan kadam" />
  {items.map(([x, at], i) => <Glass key={i} x={110} y={330 + i * 210} w={1700} h={150} t0={t(at)} glow={K.teal}><div style={{fontSize: 54, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 36, minHeight: 90}}><span style={{flex: '0 0 84px', height: 84, borderRadius: 42, background: K.teal, color: K.ink, fontWeight: 700, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</span><span>{x}</span></div></Glass>)}</>; };
const Scene: React.FC<{s: S; i: number}> = ({s, i}) => {
  const m: any = {flow: Flow, artery: Artery, kidney: Kidney, muscle: Muscle, flags: Flags, steps: Steps};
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
