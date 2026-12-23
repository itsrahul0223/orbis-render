import React from 'react';
import {AbsoluteFill, Img, Audio, staticFile, useCurrentFrame, Sequence, OffthreadVideo} from 'remotion';
import {Fonts, Logo, Captions, Vignette, SubPill, QrAd, SENT, FPS, ez, C, HEAD} from './kit';
import * as D from './diagrams';
import * as E from './eclipse';

const N = SENT.length;
export const ST06_FRAMES = Math.ceil((SENT[N - 1][2] + 3) * FPS);
// every footage file is used by exactly one scene and never loops (Rahul, 23 Dec)
const Clip: React.FC<{n: string; t: number; text?: string; z?: number; credit?: string}> = ({n, t, text, z = 1.04, credit}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <OffthreadVideo src={staticFile(`st06/clips/${n}.mp4`)} muted style={{width: 1920, height: 1080, objectFit: 'cover', transform: `scale(${z + t * 0.008})`}} />
    {text && <AbsoluteFill style={{background: 'linear-gradient(105deg, rgba(4,9,22,0.85) 0%, rgba(4,9,22,0.45) 32%, transparent 52%)'}} />}
    {text && <div style={{position: 'absolute', left: 90, top: 190, maxWidth: 900, fontFamily: HEAD, fontWeight: 700, fontSize: 84, color: C.ice, textShadow: '0 4px 24px #000', opacity: ez(0.3, 0.8, t)}}>{text}</div>}
    {credit && <div style={{position: 'absolute', right: 90, top: 56, fontFamily: HEAD, fontSize: 28, color: 'rgba(232,241,255,0.75)', textShadow: '0 2px 8px #000'}}>{credit}</div>}
  </AbsoluteFill>
);
const S1 = ['Kanyakumari', 'Thiruvananthapuram'], S2 = [...S1, 'Kochi'], S3 = [...S2, 'Chennai'], S4 = [...S3, 'Mumbai'], S5 = [...S4, 'Bhopal'], S6 = [...S5, 'Delhi'], S7 = [...S6, 'Kolkata'], S8 = [...S7, 'Guwahati'], S9 = [...S8, 'Itanagar'];
// [first sentence index, scene]
const LIST: [number, (t: number) => React.ReactNode][] = [
  [0, (t) => <Clip n="n_ring" t={t} text="2 August 2027" credit="Real footage: NASA (2024 eclipse)" />],
  [1, (t) => <E.PathMap t={t} luxor />],
  [2, (t) => <E.BigText t={t} top="The headlines are calling it" big="Eclipse of the century" img="sunrise2" />],
  [3, (t) => <Clip n="c1_shawl" t={t} text="Will India go dark?" />],
  [5, (t) => <E.BigText t={t} top="Will India go dark?" big="NO" img="sahara2" color={C.red} />],
  [6, (t) => <Clip n="c2_shadow" t={t} text="What happens over your own roof" />],
  [7, (t) => <E.IndiaMap t={t} show={S9} focus="Mumbai" />],
  [8, (t) => <E.BigText t={t} top="First" big="What is happening?" img="moon3" />],
  [9, (t) => <E.Align t={t} />],
  [10, (t) => <E.Sizes t={t} />],
  [13, (t) => <E.Sizes t={t} match />],
  [15, (t) => <E.Coin t={t} />],
  [16, (t) => <E.Align t={t} narrow />],
  [18, (t) => <E.PathMap t={t} />],
  [19, (t) => <E.PathMap t={t + 20} india />],
  [21, (t) => <E.PathMap t={t} luxor />],
  [22, (t) => <E.Bars t={t} />],
  [24, (t) => <E.Totality t={t} />],
  [25, (t) => <E.Totality t={t} corona />],
  [27, (t) => <E.BigText t={t} top="Over six minutes" big="Why so long?" img="sunrise4" />],
  [28, (t) => <E.Distance t={t} step={0} />],
  [32, (t) => <E.Distance t={t} step={1} />],
  [33, (t) => <E.Distance t={t} step={2} />],
  [34, (t) => <Clip n="n_epic" t={t} text="The shadow racing across Earth" credit="NASA EPIC, 2017 eclipse" />],
  [36, (t) => <Clip n="c3_torch" t={t} text="Where the headlines get it wrong" />],
  [37, (t) => <E.Bars t={t} record />],
  [39, (t) => <E.Year t={t} top="That eclipse crossed India" a="2009" b="Ask your parents" />],
  [41, (t) => <E.BigText t={t} top="That morning" big="The sky went dark" img="hima3" />],
  [42, (t) => <Clip n="n_jet" t={t} text="So why the noise about 2027?" credit="Real footage: NASA (2026 eclipse)" />],
  [44, (t) => <E.PathMap t={t} luxor />],
  [45, (t) => <E.Year t={t} top="Nothing longer on easy land until" a="2114" b="For most of us: the best chance ever" />],
  [48, (t) => <E.BigText t={t} top="Now" big="Your city" img="delhi1" />],
  [49, (t) => <E.IndiaMap t={t} show={S9} focus="Mumbai" />],
  [52, (t) => <E.IndiaMap t={t} show={S2} focus="Kanyakumari" />],
  [53, (t) => <E.IndiaMap t={t} show={S2} focus="Kochi" />],
  [54, (t) => <E.IndiaMap t={t} show={S3} focus="Chennai" />],
  [55, (t) => <E.IndiaMap t={t} show={S4} focus="Mumbai" />],
  [56, (t) => <E.IndiaMap t={t} show={S5} focus="Bhopal" />],
  [57, (t) => <E.IndiaMap t={t} show={S6} focus="Delhi" />],
  [58, (t) => <E.IndiaMap t={t} show={S7} focus="Kolkata" />],
  [59, (t) => <E.IndiaMap t={t} show={S8} focus="Guwahati" />],
  [60, (t) => <E.IndiaMap t={t} show={S9} focus="Itanagar" />],
  [61, (t) => <E.Bright t={t} top="Streets go dark?" sub="Not even close" />],
  [63, (t) => <E.Bright t={t + 2} top="Half the Sun showing" sub="Still bright daytime" />],
  [65, (t) => <E.BigText t={t} top="And that makes it" big="DANGEROUS" img="sunrise4" color={C.red} />],
  [66, (t) => <E.Bright t={t} top="It does not look dimmer" sub="“Just one quick look?”" f={0.7} />],
  [68, (t) => <E.Retina t={t} />],
  [69, (t) => <E.Retina t={t} nopain />],
  [70, (t) => <E.NotSafe t={t} n={1} />],
  [71, (t) => <E.NotSafe t={t} n={2} />],
  [72, (t) => <E.NotSafe t={t} n={3} />],
  [73, (t) => <E.Glasses t={t} />],
  [74, (t) => <E.BigText t={t} top="Or do something" big="Better, and free" img="thar0" />],
  [75, (t) => <E.Pinhole t={t} />],
  [77, (t) => <E.Pinhole t={t} result />],
  [78, (t) => <E.Leaves t={t} />],
  [81, (t) => <E.BigText t={t} top="What about" big="Things we hear?" img="bm" />],
  [82, (t) => <E.Myth t={t} items={['Food turns poisonous', 'Harmful new rays come out']} />],
  [84, (t) => <E.Myth t={t} items={['Same sunlight as any day', 'Risk: looking straight at it']} verdict="TRUE" />],
  [86, (t) => <E.Myth t={t} items={['The whole world goes dark', 'Gravity will change']} />],
  [89, (t) => <E.Recap3 t={t} />],
  [93, (t) => <E.PathMap t={t + 3} speed={2} />],
  [94, (t) => <E.Pinhole t={t + 3} result />],
  [95, (t) => <E.IndiaMap t={t} show={S9} focus="Delhi" />],
  [96, (t) => <D.EndCta t={t} />],
];
const starts = LIST.map(([i], k) => (k === 0 ? 0 : SENT[i][1]));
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
export const St06: React.FC = () => {
  const f = useCurrentFrame();
  const abs = f / FPS;
  return (
    <AbsoluteFill style={{background: '#050A18'}}>
      <Fonts />
      <Audio src={staticFile('st06/voice.mp3')} />
      <Audio src={staticFile('st06/music.mp3')} loop volume={0.22} />
      {starts.slice(1).map((at, i) => <Sequence key={'w' + i} from={Math.max(0, Math.round(at * FPS) - 6)} durationInFrames={20}><Audio src={staticFile('st06/whoosh.mp3')} volume={0.16} /></Sequence>)}
      {['bm', 'sun0'].map((n) => <Img key={n} src={D.na(n)} style={{position: 'absolute', width: 1, height: 1, opacity: 0}} />)}
      <SentCam abs={abs}>
        {LIST.map((_, k) => {
          const from = Math.round(starts[k] * FPS), to = k + 1 < LIST.length ? Math.round(starts[k + 1] * FPS) : ST06_FRAMES;
          return <Sequence key={k} from={from} durationInFrames={Math.max(1, to - from)}><Scene k={k} /></Sequence>;
        })}
      </SentCam>
      <Vignette />
      <Logo />
      <Captions abs={abs} />
      <SubPill abs={abs} at={40} kind="subscribe" dur={4} />
      <SubPill abs={abs} at={140} kind="share" dur={4} />
      <SubPill abs={abs} at={SENT[95][1]} kind="save" dur={4} />
      <SubPill abs={abs} at={SENT[96][1]} kind="subscribe" dur={5} />
      <QrAd abs={abs} at={200} dur={12} />
    </AbsoluteFill>
  );
};
