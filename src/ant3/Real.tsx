import React from 'react';
import {AbsoluteFill, Audio, Img, Loop, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {ChannelLogo, EditorialLowerThird, FONTS, FPS, PALETTE, SubscribePill} from '../ant2/shared';
import {Scene9DecayCurve} from '../ant2/scenes6_9';
import {Scene11DensityPlot, Scene12AgeCurve} from '../ant2/scenes10_13';

export type M = {s: string; at?: number; kb?: 0 | 1 | 2 | 3};
export type Sc = {id: number; a: number; b: number; m: M[]; text?: string; hero?: string; sub?: string; al?: 'left' | 'right' | 'center'; data?: React.FC<{duration: number}>};
const E = (f: number, s: number, d: number) => interpolate(f, [s, s + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const isImg = (s: string) => s.endsWith('.jpg');
const url = (s: string) => staticFile(s.startsWith('c:') ? `ant/clip_${s.slice(2)}.mp4` : `ant3/${s}`);

const Media: React.FC<{m: M; len: number; portrait: boolean}> = ({m, len, portrait}) => {
  const f = useCurrentFrame();
  const p = f / Math.max(1, len);
  const kb = m.kb ?? 0;
  const z = [1.06 + 0.12 * p, 1.2 - 0.12 * p, 1.08 + 0.1 * p, 1.14][kb];
  const px = [(-2 + 4 * p), (3 - 5 * p), 0, (-3 + 2 * p)][kb];
  const py = [(1 - 2 * p), 0, (2 - 3 * p), (-1 + 2 * p)][kb];
  const st: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', transform: `translate(${px}%, ${py}%) scale(${z})`, filter: 'contrast(1.1) saturate(0.92) brightness(0.92)'};
  const src = url(m.s);
  return (
    <AbsoluteFill>
      {isImg(m.s) ? <Img src={src} style={st} /> : (
        <Loop durationInFrames={600}><OffthreadVideo src={src} startFrom={Math.round((m.at ?? 0) * FPS)} muted style={st} /></Loop>
      )}
    </AbsoluteFill>
  );
};

const RealScene: React.FC<{sc: Sc; duration: number; portrait: boolean}> = ({sc, duration, portrait}) => {
  const f = useCurrentFrame();
  const n = sc.m.length;
  const seg = duration / n;
  const X = 14;
  const hp = E(f, 6, 26);
  return (
    <AbsoluteFill style={{backgroundColor: PALETTE.abyss}}>
      {sc.m.map((m, i) => {
        const from = Math.max(0, Math.round(i * seg - (i ? X : 0)));
        const len = Math.round(seg + (i ? X : 0) + (i < n - 1 ? X : 0));
        return (
          <Sequence key={i} from={from} durationInFrames={len}>
            <AbsoluteFill style={{opacity: i ? E(f - from, 0, X) : 1}}><Media m={m} len={len} portrait={portrait} /></AbsoluteFill>
          </Sequence>
        );
      })}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(6,11,17,0) 40%, rgba(6,11,17,0.72) 100%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(6,11,17,0.35) 0%, rgba(6,11,17,0) 28%, rgba(6,11,17,0) 55%, rgba(6,11,17,0.78) 100%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(135deg, rgba(42,123,155,0.20), rgba(217,107,67,0.12))', mixBlendMode: 'soft-light'}} />
      {sc.hero ? (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: sc.al === 'right' ? 'flex-end' : sc.al === 'left' ? 'flex-start' : 'center', padding: '0 8%', opacity: hp, transform: `translateY(${(1 - hp) * 24}px)`}}>
          <div style={{fontFamily: FONTS.serif, fontSize: portrait ? 300 : 260, lineHeight: 0.95, color: PALETTE.chalk, textShadow: '0 6px 40px rgba(0,0,0,0.55)', fontVariantNumeric: 'tabular-nums'}}>{sc.hero}</div>
          {sc.sub ? <div style={{fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: portrait ? 64 : 62, color: PALETTE.gold, marginTop: 6, textShadow: '0 4px 24px rgba(0,0,0,0.6)'}}>{sc.sub}</div> : null}
        </AbsoluteFill>
      ) : null}
      {sc.text ? <EditorialLowerThird label={sc.text} align={sc.al ?? 'left'} portrait={portrait} instant={sc.id === 1} /> : null}
    </AbsoluteFill>
  );
};

export const LONG: Sc[] = [
  {id: 1, a: 0, b: 7.1, m: [{s: 'c:ice_aerial_l', kb: 0}], text: 'Beneath three kilometres of ice'},
  {id: 2, a: 7.1, b: 13, m: [{s: 'c:ice_shelf_l', kb: 1}], text: 'A new study. A hidden range.'},
  {id: 3, a: 13, b: 18.8, m: [{s: 'himB.jpg', kb: 0}], text: 'The peaks are gone. The roots remain.'},
  {id: 4, a: 18.8, b: 27.1, m: [{s: 'pig.mp4', at: 2, kb: 1}, {s: 'larsen.mp4', at: 4, kb: 0}], hero: '99.5%', sub: 'of the rock is under ice', al: 'left'},
  {id: 5, a: 27.1, b: 34.4, m: [{s: 'c:ocean_drill_l', kb: 0}], text: 'The seafloor keeps the archive'},
  {id: 6, a: 34.4, b: 40.7, m: [{s: 'c:lab_laser_l', kb: 2}], hero: '1,712', sub: 'zircon crystals dated', al: 'center'},
  {id: 7, a: 40.7, b: 46.9, m: [{s: 'c:crystal_macro_l', kb: 0}], text: 'A crystal is a time capsule'},
  {id: 8, a: 46.9, b: 55.9, m: [{s: 'c:crystal_macro_l', at: 8, kb: 1}, {s: 'c:lab_laser_l', at: 8, kb: 3}], text: 'Uranium in. Lead out.', al: 'right'},
  {id: 9, a: 55.9, b: 62.4, m: [], data: Scene9DecayCurve},
  {id: 10, a: 62.4, b: 72.5, m: [{s: 'c:volcano_earth_l', kb: 0}, {s: 'byrd.jpg', kb: 2}], text: 'Deep crust. High pressure. Garnet.', al: 'left'},
  {id: 11, a: 72.5, b: 82.5, m: [], data: Scene11DensityPlot},
  {id: 12, a: 82.5, b: 89.6, m: [], data: Scene12AgeCurve},
  {id: 13, a: 89.6, b: 96.7, m: [{s: 'himC.jpg', kb: 1}, {s: 'byrd.jpg', kb: 0}], text: 'Gondwana assembles', al: 'right'},
  {id: 14, a: 96.7, b: 105.3, m: [{s: 'curve.jpg', kb: 0}], hero: '20,000 km', sub: 'of ancient mountain belts', al: 'left'},
  {id: 15, a: 105.3, b: 113.9, m: [{s: 'c:himalaya_l', kb: 1}, {s: 'himA.jpg', kb: 2}], hero: '2,400 km', sub: 'the Himalaya, for scale', al: 'right'},
  {id: 16, a: 113.9, b: 126.9, m: [{s: 'c:glacier_river_l', kb: 0}, {s: 'himA.jpg', kb: 3}], text: 'Where the rivers deposit it: the Bengal Fan', al: 'left'},
  {id: 17, a: 126.9, b: 134.9, m: [{s: 'peaks.jpg', kb: 1}, {s: 'himB.jpg', kb: 3}], text: 'Many belts. Over 200 million years.', al: 'center'},
  {id: 18, a: 134.9, b: 142.1, m: [{s: 'c:himalaya_l', at: 8, kb: 0}], text: 'Crust thickness, not summit height', al: 'right'},
  {id: 19, a: 142.1, b: 148.7, m: [{s: 'larsen.mp4', at: 20, kb: 2}], hero: '46% · 55%', sub: 'from Antarctica', al: 'center'},
  {id: 20, a: 148.7, b: 163.6, m: [{s: 'trav1.mp4', at: 2, kb: 0}, {s: 'matus.jpg', kb: 1}, {s: 'larsen.mp4', at: 14, kb: 3}], text: 'Gamburtsev stands. Others are roots.', al: 'left'},
  {id: 21, a: 163.6, b: 172.3, m: [{s: 'c:glacier_river_l', at: 9, kb: 1}, {s: 'c:ocean_bloom_l', kb: 0}], text: 'Phosphorus. Iron. Into the sea.', al: 'right'},
  {id: 22, a: 172.3, b: 183.3, m: [{s: 'c:ocean_bloom_l', at: 7, kb: 2}, {s: 'c:ocean_bloom_l', at: 14, kb: 3}], text: 'Algae bloom. Oxygen rises. Carbon is buried.', al: 'left'},
  {id: 23, a: 183.3, b: 190.1, m: [{s: 'c:ocean_drill_l', at: 9, kb: 1}], hero: '539 Ma', sub: 'the Cambrian explosion', al: 'center'},
  {id: 24, a: 190.1, b: 202.4, m: [{s: 'trav2.mp4', at: 4, kb: 0}, {s: 'ross.mp4', at: 4, kb: 1}], text: 'What we know. What we still do not.', al: 'center'},
  {id: 25, a: 202.4, b: 210, m: [{s: 'limb.jpg', kb: 3}], text: 'Mountains leave a signature', al: 'center'},
];

export const AntLong3: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PALETTE.abyss}}>
    <Audio src={staticFile('ant/long_voice.mp3')} />
    {LONG.map((sc) => {
      const from = Math.round(sc.a * FPS);
      const d = Math.max(1, Math.round((sc.b - sc.a) * FPS));
      const D = sc.data;
      return (
        <Sequence key={sc.id} from={from} durationInFrames={d}>
          {D ? <D duration={d} /> : <RealScene sc={sc} duration={d} portrait={false} />}
        </Sequence>
      );
    })}
    <ChannelLogo />
    <SubscribePill startFrame={100 * FPS} />
  </AbsoluteFill>
);

export const SHORT: Sc[] = [
  {id: 1, a: 0, b: 6.2, m: [{s: 'c:ice_aerial_p', kb: 0}], hero: '99.5%', sub: 'of Antarctica is ice', al: 'center'},
  {id: 2, a: 6.2, b: 13, m: [{s: 'himB.jpg', kb: 0}], text: 'Himalaya-sized roots, hidden', al: 'center'},
  {id: 3, a: 13, b: 20.2, m: [{s: 'c:polar_ship_p', kb: 1}], text: 'Seafloor mud keeps the clues', al: 'center'},
  {id: 4, a: 20.2, b: 30.2, m: [{s: 'c:crystal_macro_p', kb: 0}], hero: '1,712', sub: 'zircon crystals dated', al: 'center'},
  {id: 5, a: 30.2, b: 37.9, m: [{s: 'c:glacier_river_p', kb: 0}], text: 'Uranium in. Lead out.', al: 'center'},
  {id: 6, a: 37.9, b: 45, m: [{s: 'himA.jpg', kb: 2}], hero: '20,000 km', sub: 'of ancient belts', al: 'center'},
  {id: 7, a: 45, b: 54.8, m: [{s: 'c:himalaya_p', kb: 1}], text: 'Erosion feeds the ocean', al: 'center'},
  {id: 8, a: 54.8, b: 63, m: [{s: 'limb.jpg', kb: 3}], text: 'Mountains leave a signature', al: 'center'},
];

export const AntShort3: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PALETTE.abyss}}>
    <Audio src={staticFile('ant/short_voice.mp3')} />
    {SHORT.map((sc) => {
      const from = Math.round(sc.a * FPS);
      const d = Math.max(1, Math.round((sc.b - sc.a) * FPS));
      return (
        <Sequence key={sc.id} from={from} durationInFrames={d}>
          <RealScene sc={sc} duration={d} portrait />
        </Sequence>
      );
    })}
    <ChannelLogo portrait />
  </AbsoluteFill>
);
