import React from 'react';
import {AbsoluteFill, Img, Audio, staticFile, useCurrentFrame, Sequence, OffthreadVideo} from 'remotion';
import {Fonts, Logo, Captions, Vignette, SubPill, QrAd, SENT, FPS, ez, C, HEAD} from './kit';
import * as D from './diagrams';
import * as K from './climate';

const N = SENT.length;
export const ST07_FRAMES = Math.ceil((SENT[N - 1][2] + 3) * FPS);
// every footage file is used by exactly one scene and never loops (Rahul, 23 Dec)
const Clip: React.FC<{n: string; t: number; text?: string; z?: number; credit?: string; steps?: [number, string][]}> = ({n, t, text, z = 1.04, credit, steps}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <OffthreadVideo src={staticFile(`st07/clips/${n}.mp4`)} muted style={{width: 1920, height: 1080, objectFit: 'cover', transform: `scale(${z + t * 0.008})`}} />
    {text && <AbsoluteFill style={{background: 'linear-gradient(105deg, rgba(4,9,22,0.85) 0%, rgba(4,9,22,0.45) 32%, transparent 52%)'}} />}
    {text && <div style={{position: 'absolute', left: 90, top: 190, maxWidth: 900, fontFamily: HEAD, fontWeight: 700, fontSize: 84, color: C.ice, textShadow: '0 4px 24px #000', opacity: ez(0.3, 0.8, t)}}>{text}</div>}
    {steps?.map(([at, label], i) => t >= at && (steps[i + 1] ? t < steps[i + 1][0] : true) && <div key={label} style={{position: 'absolute', left: 90, top: 190, padding: '18px 34px', borderRadius: 20, background: 'rgba(6,14,32,0.84)', border: `3px solid ${C.amber}`, fontFamily: HEAD, fontWeight: 700, fontSize: 54, color: C.ice, opacity: ez(at, at + 0.3, t), transform: `translateX(${(1 - ez(at, at + 0.4, t)) * -80}px)`}}>{label}</div>)}
    {credit && <div style={{position: 'absolute', right: 90, top: 56, fontFamily: HEAD, fontSize: 28, color: 'rgba(232,241,255,0.75)', textShadow: '0 2px 8px #000'}}>{credit}</div>}
  </AbsoluteFill>
);
// [first sentence index, scene, optional seconds offset]; each footage file and photo-led clip appears once
const LIST: [number, (t: number) => React.ReactNode, number?][] = [
  [0, (t) => <Clip n="m_sun" t={t} text="The hottest year may still be ahead" />],
  [1, (t) => <Clip n="m_redsun" t={t} text="2027" />],
  [2, (t) => <K.MetOffice t={t} />],
  [4, (t) => <Clip n="i_street" t={t} text="India: a summer warning" />],
  [5, (t) => <K.Back.Provider value="k07"><K.Questions t={t} /></K.Back.Provider>],
  [8, (t) => <Clip n="i_jalmahal" t={t} text="One part of this story is good news" />],
  [9, (t) => <K.Big t={t} vid="b_valley" top="First" big="The number" />],
  [10, (t) => <Clip n="m_factory" t={t} text="Compared with the late 1800s" />],
  [11, (t) => <K.Back.Provider value="k01"><K.Bars t={t} /></K.Back.Provider>],
  [12, (t) => <K.Back.Provider value="k03"><K.Bars t={t} next /></K.Back.Provider>],
  [13, (t) => <K.Back.Provider value="k25"><K.Tiny t={t} /></K.Back.Provider>],
  [15, (t) => <K.Back.Provider value="k24"><K.Tiny t={t + 3} avg /></K.Back.Provider>],
  [16, (t) => <Clip n="n_sst" t={t} text="The whole planet, a full year" credit="NASA data visualisation" />],
  [17, (t) => <Clip n="m_sea" t={t} text="Every tenth of a degree is a staggering amount of heat" />],
  [18, (t) => <K.Big t={t} vid="b_clouds" top="The first answer" big="A blanket" />],
  [20, (t) => <K.Back.Provider value="k05"><K.Blanket t={t} /></K.Back.Provider>],
  [21, (t) => <K.Back.Provider value="k02"><K.Blanket t={t} thick why /></K.Back.Provider>],
  [22, (t) => <Clip n="n_co2" t={t} credit="NASA: carbon dioxide, 2014-15" />],
  [23, (t) => <K.Big t={t} top="The second answer is in the Pacific" big="EL NIÑO" img="glint1" />],
  [25, (t) => <Clip n="n_elnino" t={t} steps={[[0.3, 'Every few years the Pacific turns unusually warm'], [5.4, 'Winds weaken, warm water spreads east'], [11.2, 'Stored ocean heat moves into the air']]} credit="NASA: Pacific ocean heat, 2015 El Niño" />],
  [28, (t) => <K.Big t={t} vid="b_storm" top="This one" big="Not ordinary" color={C.red} />],
  [29, (t) => <K.Back.Provider value="k18"><K.Anomaly t={t} /></K.Back.Provider>],
  [30, (t) => <K.Back.Provider value="k00"><K.Since1950 t={t} /></K.Back.Provider>],
  [31, (t) => <K.Back.Provider value="k20"><K.Lag t={t} /></K.Back.Provider>],
  [35, (t) => <K.Big t={t} vid="b_forest" top="But do not blame" big="only El Niño" />],
  [36, (t) => <K.Back.Provider value="k11"><K.Stack t={t} /></K.Back.Provider>],
  [37, (t) => <K.Back.Provider value="k10"><K.Stack t={t + 2} push /></K.Back.Provider>],
  [38, (t) => <K.Back.Provider value="k09"><K.Stack t={t + 2} high /></K.Back.Provider>],
  [39, (t) => <K.Big t={t} top="Now" big="What about India?" vid="i_flag" size={150} />],
  [40, (t) => <K.Back.Provider value="k12"><K.Fade t={t} /></K.Back.Provider>],
  [41, (t) => <Clip n="m_ghat" t={t} text="Temperatures over our region tend to rise" />],
  [42, (t) => <K.Months t={t} />],
  [43, (t) => <K.Big t={t} vid="b_humid" top="Notice the word" big="STICKY" />],
  [44, (t) => <K.Back.Provider value="k06"><K.Sweat t={t} /></K.Back.Provider>],
  [46, (t) => <K.Back.Provider value="k16"><K.Sweat t={t} humid /></K.Back.Provider>],
  [47, (t) => <Clip n="m_sweat" t={t} text="The heat stays inside you" />],
  [48, (t) => <K.Back.Provider value="k22"><K.Compare t={t} /></K.Back.Provider>],
  [49, (t) => <Clip n="m_wheat" t={t} text="A warm winter can hurt wheat" />],
  [51, (t) => <K.Big t={t} vid="b_harvest" top="That was" big="the bad news" color={C.red} />],
  [52, (t) => <Clip n="m_window" t={t} text="The part most headlines skip" />],
  [54, (t) => <Clip n="i_space" t={t} steps={[[0.3, 'El Niño expected to fade by June']]} />],
  [54, (t) => <Clip n="i_space2" t={t} steps={[[0.1, 'Monsoon 2027: normal or above normal']]} />, 5.2],
  [55, (t) => <Clip n="m_drops" t={t} text="Good for farms and reservoirs" />],
  [56, (t) => <K.Back.Provider value="k14"><K.April t={t} /></K.Back.Provider>],
  [58, (t) => <K.Big t={t} top="The famous limit" big="1.5 °C" />],
  [59, (t) => <K.Big t={t} vid="b_sky" top="You may hear" big="“It is all over”" size={150} color={C.red} />],
  [61, (t) => <K.Back.Provider value="k08"><K.Limit t={t} avg /></K.Back.Provider>],
  [62, (t) => <K.Back.Provider value="k13"><K.Limit t={t + 2} /></K.Back.Provider>],
  [63, (t) => <Clip n="n_graph" t={t} credit="NASA: global temperature, 1880-2015" />],
  [64, (t) => <K.Big t={t} vid="b_field" top="Before the heat arrives" big="What to do" />],
  [65, (t) => <K.Back.Provider value="k19"><K.Fan t={t} /></K.Back.Provider>],
  [66, (t) => <Clip n="m_curtain" t={t} text="Shade your water and windows" />],
  [67, (t) => <Clip n="m_drink" t={t} text="Drink water often, before you feel thirsty" />],
  [68, (t) => <K.Back.Provider value="k04"><K.Noon t={t} /></K.Back.Provider>],
  [69, (t) => <K.Back.Provider value="k23"><K.Tips t={t} title="Keep it simple" items={['Light, loose cotton', 'A packet of ORS at home']} n={1.6} /></K.Back.Provider>],
  [70, (t) => <K.Back.Provider value="k17"><K.Tips t={t} title="Heatstroke danger signs" items={['Very hot skin', 'Confusion', 'Fainting']} color={C.red} n={1.3} /></K.Back.Provider>],
  [72, (t) => <K.Back.Provider value="k15"><K.Big t={t} top="Heatstroke is" big="an EMERGENCY" size={160} color={C.red} /></K.Back.Provider>],
  [73, (t) => <K.Back.Provider value="k26"><K.Big t={t} top="Call now, and cool the person at once" big="108" size={360} color={C.red} /></K.Back.Provider>],
  [74, (t) => <Clip n="m_elder" t={t} text="Check on older relatives" />],
  [75, (t) => <Clip n="m_kids" t={t} text="Small children" />, 1.3],
  [75, (t) => <Clip n="m_workers" t={t} text="Anyone working outdoors" />, 2.6],
  [76, (t) => <K.Recap t={t} />],
  [78, (t) => <K.Recap t={t} india />],
  [79, (t) => <K.Follow t={t} />],
];
const starts = LIST.map(([i, , o], k) => (k === 0 ? 0 : SENT[i][1] + (o || 0)));
const SentCam: React.FC<{abs: number; children: React.ReactNode}> = ({abs, children}) => {
  let k = SENT.findIndex((x) => x[2] >= abs); if (k < 0) k = N - 1;
  const t0 = SENT[k][1], t = Math.max(0, abs - t0), p = Math.min(1, t / Math.max(1, SENT[k][2] - t0));
  const d = k % 4;
  const sc = [1 + 0.05 * p, 1.05 - 0.05 * p, 1.02 + 0.03 * p, 1.03][d];
  const dx = [-18 * p, 18 * p, 0, 14 - 28 * p][d];
  return <AbsoluteFill style={{transform: `translateX(${dx}px) scale(${sc})`}}>{children}</AbsoluteFill>;
};
const Scene: React.FC<{k: number}> = ({k}) => {
  const f = useCurrentFrame();
  const e = k === 0 ? 1 : ez(0, 0.3, f / FPS);
  return <AbsoluteFill style={{opacity: e, transform: `scale(${1.08 - 0.08 * e})`, filter: e < 1 ? `blur(${(1 - e) * 14}px)` : undefined}}>{LIST[k][1](f / FPS)}</AbsoluteFill>;
};
export const St07: React.FC = () => {
  const f = useCurrentFrame();
  const abs = f / FPS;
  return (
    <AbsoluteFill style={{background: '#050A18'}}>
      <Fonts />
      <Audio src={staticFile('st07/voice.mp3')} />
      <Audio src={staticFile('st07/music.mp3')} loop volume={0.22} />
      {starts.slice(1).map((at, i) => <Sequence key={'w' + i} from={Math.max(0, Math.round(at * FPS) - 6)} durationInFrames={20}><Audio src={staticFile('st07/whoosh.mp3')} volume={0.16} /></Sequence>)}
      {['iss_delhi', 'delhi_night'].map((n) => <Img key={n} src={D.na(n)} style={{position: 'absolute', width: 1, height: 1, opacity: 0}} />)}
      <SentCam abs={abs}>
        {LIST.map((_, k) => {
          const from = Math.round(starts[k] * FPS), to = k + 1 < LIST.length ? Math.round(starts[k + 1] * FPS) : ST07_FRAMES;
          return <Sequence key={k} from={from} durationInFrames={Math.max(1, to - from)}><Scene k={k} /></Sequence>;
        })}
      </SentCam>
      <Vignette />
      <Logo />
      <Captions abs={abs} />
      <SubPill abs={abs} at={40} kind="subscribe" dur={4} />
      <SubPill abs={abs} at={130} kind="share" dur={4} />
      <SubPill abs={abs} at={SENT[79][1]} kind="save" dur={4} />
      <SubPill abs={abs} at={SENT[79][1] + 4} kind="subscribe" dur={5} />
      <QrAd abs={abs} at={196} dur={12} />
    </AbsoluteFill>
  );
};
