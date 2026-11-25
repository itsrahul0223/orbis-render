import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, Easing} from 'remotion';
import {FPS, BG, GOLD, GOLD2, RED, INK, DIM, CD, SW, GREEN, AMBER, ease, useS, FontLoader, Clips, Txt, Card, Chip, Kicker, GutLanes} from './Fruits';

const ST = [0, 9.1, 18.0, 42.0, 50.1, 74.4];
const END = 80.6;
export const SHORT_TOTAL = Math.round(END * FPS);
const Lbl: React.FC<{t: string; x: number; y: number; c?: string; size?: number; d?: number; w?: number}> = ({t, x, y, c = INK, size = 36, d = 0, w = 940}) => <Txt t={t} x={x} y={y} size={size} c={c} d={d} w={w} font={SW} weight={500} />;
const K: React.FC<{t: string}> = ({t}) => { const s = useS(); return <div style={{position: 'absolute', left: 170, top: 66, fontFamily: SW, fontWeight: 600, fontSize: 24, letterSpacing: 5, color: GOLD, opacity: ease(0, 0.6, s)}}>{t}</div>; };

const S0: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['4799859', 5], ['6739355', 5]]} dim={0.55} side="dark" />
    <K t="BLOOD SUGAR · FRUIT · WINTER" />
    <Txt t="Whole Fruit vs Juice Spike" x={70} y={380} size={96} w={940} />
    <Lbl t="The winter sugar truth" x={72} y={720} size={40} d={1.2} c={GOLD2} />
  </AbsoluteFill>
);
const S1: React.FC = () => {
  const P = [['GI', 'Speed'], ['GL', 'Total load'], ['FIBRE', 'Slows sugar'], ['PORTION', 'How much']];
  return (
    <AbsoluteFill>
      <Clips list={[['3214097', 10]]} dim={0.68} side="dark" />
      <K t="THE RULE" />
      <Txt t="Fruit is not banned in diabetes." x={70} y={330} size={70} w={940} />
      {P.map(([a, b], i) => <Card key={a} x={70 + (i % 2) * 480} y={700 + Math.floor(i / 2) * 200} w={450} h={170} d={2.5 + i * 1.5} accent={i % 2 ? GOLD2 : GOLD}><div style={{marginLeft: 12}}><div style={{fontFamily: CD, fontWeight: 700, fontSize: 52, color: GOLD2}}>{a}</div><div style={{fontFamily: SW, fontWeight: 500, fontSize: 28, color: DIM}}>{b}</div></div></Card>)}
    </AbsoluteFill>
  );
};
const S2: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['4061789', 7], ['7458246', 8.5], ['4061799', 9.5]]} dim={0.74} side="dark" />
    <K t="FIBRE SCIENCE" />
    <Txt t="Fibre slows sugar. Juice loses it." x={70} y={250} size={64} w={940} />
    <GutLanes x={60} y={520} w={960} />
    <Chip x={70} y={1090} w={940} d={15} text="ICMR-NIN 2024: whole fruit, not juice" accent={GOLD} size={34} />
  </AbsoluteFill>
);
const S3: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['20034299', 9]]} dim={0.66} side="dark" />
    <K t="WINTER MYTH" />
    <Txt t="Winter does NOT raise every Indian's sugar." x={70} y={520} size={72} w={940} />
    <Lbl t="Indian data is mixed." x={72} y={900} size={40} d={2.5} c={GOLD2} />
  </AbsoluteFill>
);
const S4: React.FC = () => {
  const R = [['1  Whole fruit, not juice', '', 1.2], ['2  One small bowl or one medium fruit', 'Half a medium mango ≈ 15 g carbs', 5], ['3  Pair with nuts or roasted chana', '', 14], ['4  Glucometer check, 2 hours after', 'Common target: below 180 mg/dL', 18]] as [string, string, number][];
  return (
    <AbsoluteFill>
      <Clips list={[['4490462', 6], ['20584218', 6], ['5645035', 6], ['8670945', 7]]} dim={0.74} side="dark" />
      <K t="4 EASY RULES" />
      {R.map(([t, s2, d], i) => <Chip key={t} x={70} y={330 + i * 190} w={940} d={d} text={t} sub={s2 || undefined} accent={i % 2 ? GOLD2 : GOLD} size={34} />)}
    </AbsoluteFill>
  );
};
const S5: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['9208172', 8]]} dim={0.66} side="dark" />
    <Txt t="Choose whole fruit." x={70} y={620} size={88} w={940} />
    <Lbl t="Your blood sugar tells the truth." x={72} y={900} size={42} c={GOLD2} d={1.2} />
  </AbsoluteFill>
);
const Persist: React.FC = () => {
  const f = useCurrentFrame(); const s = f / FPS; const show = s > 75;
  const p = show ? ease(0, 0.5, s - 75, Easing.out(Easing.back(1.6))) : 0;
  return (
    <>
      <Img src={staticFile('emblem.png')} style={{position: 'absolute', left: 60, top: 48, width: 66, height: 93, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.6))'}} />
      {show && <div style={{position: 'absolute', left: 70, top: 1130, display: 'flex', gap: 12, opacity: Math.min(1, p), transform: `scale(${0.7 + 0.3 * Math.min(1, p)})`, transformOrigin: 'left top'}}>
        <div style={{padding: '14px 28px', borderRadius: 40, background: RED, color: '#fff', fontFamily: CD, fontWeight: 700, fontSize: 30, letterSpacing: 2}}>SUBSCRIBE</div>
        <div style={{padding: '14px 24px', borderRadius: 40, background: 'rgba(255,255,255,.16)', color: INK, fontFamily: CD, fontWeight: 600, fontSize: 28, letterSpacing: 2}}>SHARE</div>
      </div>}
    </>
  );
};
const SC = [S0, S1, S2, S3, S4, S5];
export const ShortFruits: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <FontLoader />
    {SC.map((Sc, i) => {
      const from = Math.round(ST[i] * FPS); const to = Math.round((i + 1 < ST.length ? ST[i + 1] : END) * FPS);
      return <Sequence key={i} from={from} durationInFrames={to - from + 6}><Sc /></Sequence>;
    })}
    <Persist />
  </AbsoluteFill>
);
