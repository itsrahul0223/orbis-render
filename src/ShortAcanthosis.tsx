import React from 'react';
import {AbsoluteFill, interpolate, Easing} from 'remotion';
import {FPS, BG, GOLD2, RED, GREEN, TEAL, INK, DIM, AMBER, SW, CD, Txt, Card, Chip, Kicker, Mark, Persist, Scenes, FontLoader, StudyCard, Verdict, TermDecode} from './kit';
import {SkinStage} from './Scene3D';

// ===== Lumina Short (3D-lite pilot): acanthosis nigricans. 1080x1920 @30. Voice: v3 Dr Rahul, 48.4 s.
// Scene starts = Scribe word timings of each beat.
const ST = [0, 3.06, 5.25, 7.94, 10.46, 13.71, 16.93, 21.09, 25.01, 28.91, 32.69, 35.78, 39.64, 44.11];
const END = 49.5;
export const ACN_TOTAL = Math.round(END * FPS);
const X = 80, W = 920;

// 3D keyframes in global seconds.
const kf = (pts: [number, number][]) => (t: number) => interpolate(t, pts.map((p) => p[0]), pts.map((p) => p[1]), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const thick = kf([[0, 1], [7.9, 1], [9.4, 0], [21.0, 0], [24.6, 1], [37.6, 1], [39.6, 0.25], [44.0, 0.25], [48.6, 1]]);
const dark = kf([[0, 0.9], [7.9, 0.9], [9.4, 0], [21.6, 0], [24.8, 0.9], [37.6, 0.9], [39.6, 0.2], [44.0, 0.2], [48.6, 0.9]]);
const ins = kf([[0, 0], [13.6, 0], [15.4, 1], [24.6, 1], [26.0, 0.3], [37.0, 0.3], [38.6, 0]]);
const cam = kf([[0, 0], [7.9, 0], [10.2, 1], [44.0, 1], [48.6, 0]]);
const dim = kf([[0, 0.15], [25.0, 0.15], [25.4, 0.55], [39.5, 0.55], [39.9, 0.7], [44.0, 0.7], [44.4, 0.2]]);

const B1: React.FC = () => (
  <AbsoluteFill>
    <Kicker t="SKIN SIGN · INSIDE YOUR BODY" x={X} y={260} />
    <Txt t="That dark patch" x={X} y={420} size={86} w={W} />
    <Txt t="on your neck?" x={X} y={515} size={86} w={W} d={0.4} />
    <Txt t="NOT DIRT" x={X} y={1180} size={150} c={RED} w={W} d={1.9} />
  </AbsoluteFill>
);
const B2: React.FC = () => (
  <AbsoluteFill>
    <Txt t="Scrubbing harder?" x={X} y={420} size={86} w={W} />
    <Verdict x={X + 20} y={1160} d={0.9} text="WON'T WASH OFF" size={84} />
  </AbsoluteFill>
);
const B3: React.FC = () => (
  <AbsoluteFill>
    <Kicker t="DECODE THE TERM" x={X} y={260} />
    <TermDecode x={X} y={1120} d={0.6} size={84} vertical parts={[{p: 'acanthosis', m: 'thickened top skin layer'}, {p: 'nigricans', m: 'darkening'}]} />
  </AbsoluteFill>
);
const B4: React.FC = () => (
  <AbsoluteFill>
    <Txt t="It starts" x={X} y={300} size={86} w={W} />
    <Txt t="UNDER THE SKIN" x={X} y={395} size={100} c={GOLD2} w={W} d={0.6} />
    <Txt t="top layer · dermis · fat" x={X} y={1400} size={40} font={SW} weight={600} c={DIM} w={W} d={1.4} />
  </AbsoluteFill>
);
const B5: React.FC = () => (
  <AbsoluteFill>
    <Txt t="INSULIN" x={X} y={300} size={110} c={TEAL} w={W} />
    <Txt t="RESISTANCE" x={X} y={415} size={110} w={W} d={0.3} />
    <Chip x={X} y={1300} w={W} d={1.0} text="Cells stop responding well to insulin" accent={TEAL} size={40} />
  </AbsoluteFill>
);
const B6: React.FC = () => (
  <AbsoluteFill>
    <Txt t="EXTRA INSULIN" x={X} y={300} size={110} c={TEAL} w={W} />
    <Txt t="to keep blood sugar steady" x={X} y={430} size={46} font={SW} weight={600} c={INK} w={W} d={0.6} />
  </AbsoluteFill>
);
const B7: React.FC = () => (
  <AbsoluteFill>
    <Txt t="GROWTH SIGNAL" x={X} y={300} size={110} c={GOLD2} w={W} />
    <Chip x={X} y={1300} w={W} d={0.9} text="Insulin → IGF-1 receptors" sub="on skin cells (keratinocytes)" accent={GOLD2} size={44} />
  </AbsoluteFill>
);
const B8: React.FC = () => (
  <AbsoluteFill>
    <Txt t="Cells multiply" x={X} y={300} size={86} w={W} />
    <Txt t="THICKER" x={X} y={1180} size={130} c={RED} w={W} d={1.6} />
    <Txt t="DARKER" x={X} y={1310} size={130} c={RED} w={W} d={2.6} />
  </AbsoluteFill>
);
const B9: React.FC = () => (
  <AbsoluteFill>
    <Kicker t="WHERE IT SHOWS" x={X} y={260} />
    <Txt t="Usually in folds" x={X} y={330} size={90} w={W} />
    {['Neck', 'Armpits', 'Knuckles'].map((t, i) => (
      <Chip key={t} x={X} y={700 + i * 170} w={W} d={1.4 + i * 0.6} text={t} accent={RED} size={56} />
    ))}
  </AbsoluteFill>
);
const B10: React.FC = () => (
  <AbsoluteFill>
    <Kicker t="WHAT THE TEXTBOOK SAYS" x={X} y={260} />
    <StudyCard x={X} y={520} w={W} d={0.2} hiAt={1.6} journal="StatPearls · NCBI Bookshelf · 2023" title="Acanthosis Nigricans" lines={['Velvety darkening of the skin, usually in folds.', 'Most commonly associated with diabetes', 'and insulin resistance.', 'Rarely, a sign of internal malignancy.']} hi={2} />
  </AbsoluteFill>
);
const B11: React.FC = () => (
  <AbsoluteFill>
    <Txt t="Often linked to" x={X} y={330} size={86} w={W} />
    <Chip x={X} y={700} w={W} d={0.5} text="Type 2 diabetes" accent={AMBER} size={64} />
    <Chip x={X} y={880} w={W} d={1.8} text="PCOS" accent={AMBER} size={64} />
  </AbsoluteFill>
);
const B12: React.FC = () => (
  <AbsoluteFill>
    <Kicker t="THE GOOD NEWS" x={X} y={260} />
    <Txt t="CAN FADE" x={X} y={330} size={140} c={GREEN} w={W} d={1.2} />
    <Card x={X} y={1280} w={W} h={130} d={2.0} accent={GREEN}>
      <div style={{display: 'flex', alignItems: 'center', marginLeft: 14, height: '100%'}}><Mark ok size={56} /><div style={{marginLeft: 22, fontFamily: CD, fontWeight: 600, fontSize: 44, color: INK}}>when the cause is treated</div></div>
    </Card>
  </AbsoluteFill>
);
const B13: React.FC = () => (
  <AbsoluteFill>
    <Kicker t="ONE EXCEPTION" x={X} y={260} />
    <Card x={X} y={560} w={W} h={420} d={0.9} accent={AMBER}>
      <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 64, color: AMBER, lineHeight: 1.1}}>Many patches,<br />appearing suddenly?</div>
      <div style={{marginLeft: 14, marginTop: 40, fontFamily: CD, fontWeight: 600, fontSize: 56, color: INK}}>→ See a doctor soon</div>
    </Card>
  </AbsoluteFill>
);
const B14: React.FC = () => (
  <AbsoluteFill>
    <Txt t="Before another scrub…" x={X} y={300} size={80} w={W} />
    <Txt t="LOOK BENEATH THE SURFACE" x={X} y={520} size={92} c={GOLD2} w={W} d={1.9} />
    <Card x={X} y={1150} w={W} h={200} d={2.6} accent={TEAL}>
      <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 600, fontSize: 42, color: INK, lineHeight: 1.2}}>Check your HbA1c or fasting sugar numbers free</div>
      <div style={{marginLeft: 14, marginTop: 10, fontFamily: SW, fontWeight: 700, fontSize: 36, color: TEAL}}>app.luminamedical.in</div>
    </Card>
    <Txt t="Educational information, not medical advice. Sources: StatPearls (NCBI), American Academy of Dermatology." x={X} y={1390} size={24} font={SW} weight={500} c={DIM} w={W} d={2.8} />
  </AbsoluteFill>
);

export const ShortAcanthosis: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <FontLoader />
    <SkinStage thick={thick} dark={dark} ins={ins} cam={cam} dim={dim} />
    <Scenes st={ST} end={END} scenes={[B1, B2, B3, B4, B5, B6, B7, B8, B9, B10, B11, B12, B13, B14]} />
    <Persist total={ACN_TOTAL} subs={[[30.5, 34.5]]} vertical />
  </AbsoluteFill>
);
