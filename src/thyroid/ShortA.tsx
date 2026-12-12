import React from 'react';
import {AbsoluteFill, Sequence, Audio, OffthreadVideo, Loop, staticFile, useCurrentFrame, Easing} from 'remotion';
import {K, SERIF, SANS, FPS, ez, FontLoader2} from '../statins/kit';

export const SDUR = Math.round(57.66 * FPS);
const SC = [
  {a: 0, b: 9.71, clip: '5453380', title: ['TSH 6 aaya?', 'Goli zindagi bhar?'], cards: [] as [string, number, string][]},
  {a: 9.71, b: 24.75, clip: '6036538', title: ['Thyroid =', 'body ka accelerator'], cards: [['Zyada chale: dil tez bhaagta hai', 14.5, K.amber], ['Kam chale: sab kuch sust', 17.5, K.teal], ['Thakaan, wajan, thand', 21.0, K.teal]] as [string, number, string][]},
  {a: 24.75, b: 36.77, clip: '6290542', title: ['TSH ek message hai', 'Blood test'], cards: [['Thyroid kam kaam karta hai', 27.5, K.teal], ['Dimaag zor se message bhejta hai', 31.0, K.amber], ['TSH upar jata hai', 34.4, K.teal]] as [string, number, string][]},
  {a: 36.77, b: 57.66, clip: '6998077', title: ['Thoda TSH', 'bimari nahi'], cards: [['10 mein 1 ka TSH halka upar', 42.5, K.amber], ['Bahut baar apne aap theek', 46.5, K.teal], ['Ek report = dawai nahi', 50.8, K.teal], ['Kuch hafton baad dobara test', 54.0, K.amber]] as [string, number, string][]},
];
const Scene: React.FC<{s: typeof SC[0]; i: number}> = ({s, i}) => {
  const f = useCurrentFrame() / FPS;
  const p = ez(0.05, 0.5, f, Easing.out(Easing.exp));
  return <AbsoluteFill style={{background: K.ink, overflow: 'hidden'}}>
    <Loop durationInFrames={360}><OffthreadVideo src={staticFile(`thyroid/vid/${s.clip}.mp4`)} muted startFrom={(i * 40) % 100} style={{width: 1080 * 1.78 * 1.0, height: 1920, objectFit: 'cover', marginLeft: -((1080 * 1.78 - 1080) / 2), transform: `scale(${1.04 + f * 0.003})`}} /></Loop>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,13,27,.92) 0%, rgba(5,13,27,.6) 30%, rgba(5,13,27,.72) 55%, rgba(5,13,27,.96) 100%)'}} />
    <div style={{position: 'absolute', left: 70, right: 70, top: 230, textAlign: 'center', fontFamily: SANS, fontWeight: 800, color: '#fff', fontSize: 112, lineHeight: 1.05, textShadow: '0 4px 30px rgba(0,0,0,.8)', opacity: p, transform: `translateY(${(1 - p) * 40}px)`}}>
      {s.title[0]}<br /><span style={{color: K.amber, fontSize: 80, fontWeight: 700}}>{s.title[1]}</span></div>
    {s.cards.map(([x, at, c], k) => { const q = ez(at - s.a, at - s.a + 0.35, f, Easing.out(Easing.cubic)); const nx = s.cards[k + 2]; const gone = nx ? ez(nx[1] - s.a, nx[1] - s.a + 0.3, f) : 0; const slideX = gone * -120; const slot = Math.max(0, Math.min(k, (s.cards.filter((c, j) => j > k && j <= k + 1 && f >= c[1] - s.a).length ? k : k)) ); return <div key={k} style={{position: 'absolute', left: 70, right: 70, top: 760 + (k % 2) * 160, opacity: f < at - s.a ? 0 : q * (1 - gone), transform: `translate(${slideX}px, ${(1 - q) * 30}px)`, padding: '24px 40px', minHeight: 70, display: 'flex', alignItems: 'center', borderRadius: 36, background: 'rgba(8,18,36,.78)', border: '1.5px solid rgba(255,255,255,.25)', boxShadow: `0 0 70px ${c}44`, backdropFilter: 'blur(22px)', fontFamily: SANS, fontWeight: 600, fontSize: 50, color: '#fff'}}><span style={{color: c}}>● </span>{x}</div>; })}
  </AbsoluteFill>;
};
export const ShortA: React.FC<{audio?: boolean}> = ({audio = true}) => {
  const f = useCurrentFrame() / FPS;
  return <AbsoluteFill style={{background: K.ink}}>
    <FontLoader2 />
    {SC.map((s, i) => <Sequence key={i} from={Math.round(s.a * FPS)} durationInFrames={Math.round((s.b - s.a) * FPS)}><Scene s={s} i={i} /></Sequence>)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 38, letterSpacing: 10, color: K.teal}}>LUMINA <span style={{color: K.dim, fontWeight: 500}}>MEDICAL</span></div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', fontFamily: SANS, fontSize: 28, color: '#eaf6ff', textShadow: '0 2px 12px rgba(0,0,0,.9)'}}>Educational content only, not medical advice · AI-generated narration</div>
    {f > 54.2 && <div style={{position: 'absolute', left: 90, right: 90, top: 1250, textAlign: 'center', padding: '26px 30px', borderRadius: 40, background: 'rgba(255,184,77,.95)', fontFamily: SERIF, fontStyle: 'italic', fontSize: 72, color: '#0a1424'}}>Poora video: Lumina Medical</div>}
    {audio && <Audio src={staticFile('thyroid/voice.mp3')} endAt={Math.round(57.66 * FPS)} />}
  </AbsoluteFill>;
};
