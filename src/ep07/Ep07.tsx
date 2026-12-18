import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {FontLoader} from '../lib';
import {Scn, Logo, ChapterTitle, QrAd, FPS} from './kit7';
import * as A from './scenes1';
import * as B from './scenes2';
import * as D from './scenes3';
import * as E from './scenes4';
import tEn from './timing_en.json';
import tHi from './timing_hi.json';

type T = {total: number; paras: {i: number; t0: number; t1: number; text: string}[]};
const isHead = (x: string) => /^Chapter /.test(x) || /अध्याय/.test(x);
const NAMES = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN', 'ELEVEN'];
const TITLES = ['The test nobody was meant to see', 'Why space matters', 'Why this is different', 'America\u2019s answer', 'The limit of the shield', 'A bomb in orbit?', 'Why a blast in space differs', 'Debris never leaves', 'Myth versus fact', 'India\u2019s dilemma', 'What to watch next'];
export const chapters = (t: T) => {
  const heads = t.paras.filter((p) => isHead(p.text));
  const starts = heads.map((h) => h.t0);
  const wins: {a: number; b: number}[] = [{a: 0, b: starts[0]}];
  starts.forEach((a, i) => wins.push({a, b: i + 1 < starts.length ? starts[i + 1] : t.total}));
  return wins;
};
export const Ep07: React.FC<{lang: 'en' | 'hi'}> = ({lang}) => {
  const t = (lang === 'en' ? tEn : tHi) as T; const w = chapters(t);
  // sub-scene fractions per chapter [from,to] of the window
  const S = (k: number, f0: number, f1: number, node: React.ReactNode) => { const {a, b} = w[k]; const d = b - a; return <Scn key={`${k}-${f0}`} a={a + f0 * d} b={a + f1 * d}>{node}</Scn>; };
  const C9 = [['China has already destroyed a missile from space', 'A test is reported. The result is unknown.'], ['Russia has put a nuclear bomb in orbit', 'The US claims Russia is working on one. Nothing proven in public.'], ['Golden Dome makes America safe from every missile', 'Its own budget office says a big power could overwhelm it.'], ['India is far behind', 'India hit a satellite in 2019. It has not shown a weapon that sits in orbit.']] as [string, string][];
  const last = w[11];
  return (
    <AbsoluteFill style={{background: '#050b1a'}}>
      <FontLoader />
      <Audio src={staticFile(`ep07/voice_${lang}.mp3`)} />
      {S(0, 0, 0.18, <A.HookA />)}{S(0, 0.18, 0.62, <A.HookB />)}{S(0, 0.62, 1, <A.HookC />)}
      {S(1, 0.1, 0.52, <A.Ch1A />)}{S(1, 0.52, 1, <A.Ch1B />)}
      {S(2, 0.1, 0.78, <A.Ch2A />)}{S(2, 0.78, 1, <A.Ch2B />)}
      {S(3, 0.1, 0.55, <B.Ch3A />)}{S(3, 0.55, 1, <B.Ch3B />)}
      {S(4, 0.06, 0.28, <B.Ch4A />)}{S(4, 0.28, 0.5, <B.Ch4B />)}{S(4, 0.5, 0.75, <B.Ch4C />)}{S(4, 0.75, 1, <B.Ch4D />)}
      {S(5, 0.0, 0.12, <B.Ch5A />)}{S(5, 0.12, 0.42, <B.Ch5B />)}{S(5, 0.42, 0.72, <B.Ch5C />)}{S(5, 0.72, 1, <B.Ch5D />)}
      {S(6, 0.1, 0.5, <D.Ch6A />)}{S(6, 0.5, 1, <D.Ch6B />)}
      {S(7, 0.07, 0.34, <D.Ch7A />)}{S(7, 0.34, 0.54, <D.Ch7B />)}{S(7, 0.54, 0.78, <D.Ch7C />)}{S(7, 0.78, 1, <D.Ch7D />)}
      {S(8, 0.08, 0.6, <D.Ch8A />)}{S(8, 0.6, 1, <D.Ch8B />)}
      {S(9, 0.1, 1, <D.Ch9 items={C9} />)}
      {S(10, 0.08, 0.54, <E.Ch10A />)}{S(10, 0.54, 1, <E.Ch10B />)}
      {S(11, 0.04, 0.58, <E.Ch11A />)}{S(11, 0.58, 0.82, <E.Ch11B />)}{S(11, 0.82, 1, <E.EndCard />)}
      {w.slice(1).map((c, i) => <Scn key={'t' + i} a={c.a} b={c.a + 3.8} fade={0.3}><ChapterTitle n={`CHAPTER ${NAMES[i]}`} t={TITLES[i]} /></Scn>)}
      <Scn a={t.total * 0.38} b={t.total * 0.38 + 8} fade={0.3}><QrAd /></Scn>
      <Scn a={last.a + (last.b - last.a) * 0.92 - 14} b={last.a + (last.b - last.a) * 0.92 - 8.1} fade={0.2}><QrAd /></Scn>
      <Scn a={t.total * 0.30} b={t.total * 0.30 + 6} fade={0.2}><E.MidCta kind="sub" /></Scn>
      <Scn a={t.total * 0.62} b={t.total * 0.62 + 6} fade={0.2}><E.MidCta kind="share" /></Scn>
      <svg width={1920} height={1080} style={{position: 'absolute', mixBlendMode: 'overlay', opacity: 0.12, pointerEvents: 'none'}}><filter id="gr"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={4} /></filter><rect width="1920" height="1080" filter="url(#gr)" /></svg>
      <Logo />
    </AbsoluteFill>
  );
};
export const durEn = Math.ceil((tEn as T).total * FPS) + 20;
export const durHi = Math.ceil((tHi as T).total * FPS) + 20;
