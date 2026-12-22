import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, staticFile, Sequence, useCurrentFrame, spring} from 'remotion';
import {C, HEAD, BODY, FPS, SENT} from './kit';

/** punch-in inserts: a new full-frame shot (re-framed Flow clip) + the key words, about every 10 s, so no layout holds too long */
type Ins = [string, string, string, string, number, number, string]; // sentence prefix, big, small, clip, startSec, zoom, origin
const L: Ins[] = [
  ['Because after', 'A BODY FORGETS', 'how to stand', 'p6_recovery', 1, 1.35, '50% 40%'],
  ['And one of the changes', 'HOW YOU CRY', 'stay till the end', 'p2_float', 2, 1.6, '55% 30%'],
  ['8 days turned', '8 → 286', 'days', 'p2_float', 4, 1.25, '70% 50%'],
  ['We will only use', 'ONLY SCIENCE', 'no viral rumours', 'p4_sunrise', 3, 1.3, '50% 50%'],
  ['So about a couple', '2 LITRES', 'of fluid move upward', 'p10_fluid', 1, 1.7, '55% 35%'],
  ['The face puffs', 'PUFFY FACE', 'thin legs', 'p10_fluid', 2, 1.45, '50% 35%'],
  ['Your bones are not', 'LIVING BONE', 'not dead stone', 'p7_bone', 2, 1.6, '50% 60%'],
  ['Take the push', 'NO PUSH', 'bones weaken', 'p7_bone', 4, 1.3, '40% 60%'],
  ['Some of it comes', 'SLOW TO RETURN', '', 'p7_bone', 3, 1.5, '50% 50%'],
  ['Here is the trick', '2 HOURS A DAY', 'every single day', 'p3_treadmill', 3, 1.25, '50% 45%'],
  ['Without that', 'UP TO 20%', 'muscle can shrink', 'p3_treadmill', 5, 1.8, '55% 55%'],
  ['That is why astronauts feel', 'DIZZY', 'on day one', 'p8_heart', 4, 1.4, '45% 40%'],
  ['Back pain', 'BACK PAIN', 'from stretching', 'p11_spine', 3, 1.6, '50% 50%'],
  ['Another oddity', 'BORING FOOD', 'blocked nose', 'p2_float', 5, 1.5, '30% 40%'],
  ['The body is reorganizing', 'NO FLOOR', 'the body adapts', 'p4_sunrise', 1, 1.2, '50% 50%'],
  ['Imagine crying', 'THE TEAR STAYS', '', 'p12_tear', 4, 1.7, '45% 45%'],
  ['But it shows', 'STRANGE SENSES', '', 'p12_tear', 3, 1.35, '65% 45%'],
  ['Imagine trying to sleep', 'SLEEP?', '16 sunrises a day', 'p5_sleep', 1, 1.25, '50% 45%'],
  ['It is within limits', 'NOT FOREVER', 'radiation adds up', 'p13_radiation', 2, 1.45, '60% 40%'],
  ['Without all three', 'ALL THREE', 'gym, pharmacy, planner', 'p3_treadmill', 1, 1.4, '50% 40%'],
  ['Many astronauts take', 'READING GLASSES', 'packed for orbit', 'p9_eye', 4, 1.55, '50% 30%'],
  ['The crew were checked', 'BACK ON EARTH', 'checked by doctors', 'p1_splash', 3, 1.45, '45% 55%'],
  ['Because for nine months', 'LET GO', 'and it floats', 'p5_sleep', 5, 1.55, '55% 40%'],
  ['So India has time', 'TIME TO PREPARE', 'for long missions', 'p4_sunrise', 4, 1.3, '40% 50%'],
  ['The aim is simple', 'STAY CALM', 'body and mind', 'p3_treadmill', 6, 1.5, '45% 40%'],
  ['The science you just heard', 'USER MANUAL', 'for the next crew', 'p2_float', 0, 1.2, '50% 50%'],
  ['It was not weakness', 'NOT WEAKNESS', 'the bill for adapting', 'p6_recovery', 0, 1.3, '50% 40%'],
];
const DUR = 2.6;

const Card: React.FC<{i: Ins; k: number}> = ({i, k}) => {
  const f = useCurrentFrame();
  const [, big, small, clip, st, zoom, origin] = i;
  const p = spring({frame: f, fps: FPS, config: {damping: 13, stiffness: 150, mass: 0.6}});
  const o = Math.min(1, f / 4, (DUR * FPS - f) / 5);
  const z = zoom + (f / (DUR * FPS)) * 0.12;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <OffthreadVideo src={staticFile(`st04/clips/${clip}.mp4`)} startFrom={Math.round(st * 24)} muted style={{width: 1920, height: 1080, objectFit: 'cover', transform: `scale(${z})`, transformOrigin: origin}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,10,24,0.15), rgba(5,10,24,0.72))'}} />
      <div style={{position: 'absolute', left: k % 2 ? 0 : 110, right: k % 2 ? 110 : 0, bottom: 220, textAlign: k % 2 ? 'right' : 'left', fontFamily: HEAD, fontWeight: 700}}>
        <div style={{fontSize: big.length > 11 ? 130 : 180, color: '#fff', transform: `translateY(${(1 - p) * 60}px)`, textShadow: '0 8px 40px rgba(0,0,0,0.85)'}}>{big}</div>
        <div style={{fontSize: 56, color: C.amber, fontFamily: BODY, fontWeight: 700, opacity: p}}>{small}</div>
      </div>
    </AbsoluteFill>
  );
};

export const Inserts: React.FC<{abs: number}> = () => (
  <>
    {L.map((i, k) => {
      const s = SENT.find((x) => x[3].toLowerCase().startsWith(i[0].toLowerCase()));
      if (!s) throw new Error('insert: no sentence ' + i[0]);
      return (
        <Sequence key={k} from={Math.round(s[1] * FPS)} durationInFrames={Math.round(DUR * FPS)}>
          <Card i={i} k={k} />
          <Audio src={staticFile('st04/whoosh.mp3')} volume={0.18} />
        </Sequence>
      );
    })}
  </>
);
