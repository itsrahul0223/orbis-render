import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FPS, BG, GOLD2, RED, GREEN, TEAL, INK, DIM, SW, Clips, Txt, Card, Kicker, Stat, OddsBars, DotGrid, Mark, Ecg, Persist, Scenes, FontLoader, useS, ease, CD} from './kit';

// ===== Lumina Short: Covid vaccine & heart attacks. 1080x1920 @30. Safe area: x 80-1000, y 220-1480.
const ST = [0, 6.08, 16.65, 24.41, 38.73, 42.57];
const END = 45.0;
export const SHORT_TOTAL = Math.round(END * FPS);

const X = 80, W = 920;
const A: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['8335615', 2.2], ['6520283', 2.0], ['5973485', 2.2]]} dim={0.45} side="full" />
    <Kicker t="FACT CHECK · INDIA DATA" x={X} y={260} />
    <Txt t="COVID VACCINE" x={X} y={420} size={104} w={W} />
    <Txt t="BEHIND YOUNG" x={X} y={540} size={104} c={GOLD2} w={W} d={0.5} />
    <Txt t="HEART ATTACKS?" x={X} y={660} size={104} c={RED} w={W} d={1} />
    <Card x={X} y={1180} w={W} h={130} d={3.6} accent={TEAL}><div style={{marginLeft: 14, fontFamily: CD, fontWeight: 600, fontSize: 44, color: INK}}>ICMR checked real hospital data</div></Card>
  </AbsoluteFill>
);
const B: React.FC = () => {
  const s = useS();
  return (
    <AbsoluteFill>
      <Clips list={[['8381409', 5.4], ['3735771', 5.4]]} dim={0.72} side="dark" />
      <Kicker t="ICMR STUDY · 2023" x={X} y={260} />
      <Stat x={X} y={340} w={440} d={0.4} to={729} label="SUDDEN DEATHS, 18-45" accent={RED} size={100} />
      <Stat x={X + 480} y={340} w={440} d={1.6} to={2916} label="LIVING CONTROLS" size={100} />
      <DotGrid x={X + 40} y={620} cols={5} rows={1} hot={1} d={2.2} r={44} gap={168} label="Each death compared with 4 matched people" />
      <Txt t="2 DOSES:" x={X} y={940} size={70} c={INK} w={W} d={6.3} />
      <Txt t="ODDS ~HALVED" x={X} y={1030} size={110} c={GREEN} w={W} d={7.4} />
      <Txt t="adjusted odds ratio 0.51" x={X} y={1170} size={40} font={SW} weight={600} c={DIM} w={W} d={8.2} />
    </AbsoluteFill>
  );
};
const C: React.FC = () => {
  const s = useS(); const p = ease(4.6, 6.2, s);
  return (
    <AbsoluteFill>
      <Clips list={[['6631150', 3.8], ['6130551', 4.2]]} dim={0.72} side="dark" />
      <Kicker t="ICMR STUDY · JULY 2026" x={X} y={260} />
      <Txt t="Clots & heart attacks in young adults" x={X} y={330} size={66} w={W} />
      {[['Unvaccinated', 1], ['2+ doses', 1.0]].map(([l, v], i) => (
        <div key={l as string} style={{position: 'absolute', left: X, top: 700 + i * 220, width: W, opacity: ease(4.4 + i * 0.4, 5 + i * 0.4, s)}}>
          <div style={{fontFamily: CD, fontWeight: 600, fontSize: 44, color: INK}}>{l}</div>
          <div style={{marginTop: 14, height: 70, borderRadius: 16, background: '#1d1a12'}}><div style={{width: `${78 * p}%`, height: '100%', borderRadius: 16, background: i ? TEAL : GOLD2}} /></div>
        </div>
      ))}
      <Txt t="≈ SAME ODDS" x={X} y={1180} size={110} c={TEAL} w={W} d={5.6} />
    </AbsoluteFill>
  );
};
const D: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['4310186', 4.6], ['6998170', 4.6], ['7039146', 5.4]]} dim={0.74} side="dark" />
    <Kicker t="WHAT ACTUALLY RAISED RISK" x={X} y={260} />
    <Txt t="So what did matter?" x={X} y={330} size={80} w={W} />
    <OddsBars x={X} y={560} w={W} max={6} rowH={190} size={34} rows={[
      {label: 'Smoking', v: 3.5, d: 1.4},
      {label: 'BP / sugar / lipids', v: 4.6, d: 4.9},
      {label: 'Binge drinking', v: 5.3, d: 9.6},
    ]} />
    <Txt t="Binge drinking = odds of sudden death (2023 study)" x={X} y={1240} size={30} font={SW} weight={500} c={DIM} w={W} d={10.4} />
  </AbsoluteFill>
);
const E: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['7658937', 2.0], ['4742528', 2.0]]} dim={0.7} side="dark" />
    {['Check BP, sugar, cholesterol', 'Quit smoking', 'Build exercise slowly'].map((t, i) => (
      <Card key={t} x={X} y={480 + i * 200} w={W} h={150} d={0.1 + i * 1.1} accent={GREEN}>
        <div style={{display: 'flex', alignItems: 'center', marginLeft: 14, height: '100%'}}><Mark ok size={60} /><div style={{marginLeft: 22, fontFamily: CD, fontWeight: 600, fontSize: 46, color: INK}}>{t}</div></div>
      </Card>
    ))}
  </AbsoluteFill>
);
const F: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['6130551', 3]]} dim={0.7} side="dark" />
    <Txt t="Still think it was the vaccine?" x={X} y={560} size={100} c={GOLD2} w={W} />
    <Ecg x={0} y={1060} w={1080} h={140} />
    <Txt t="Educational information, not medical advice. ICMR IJMR 2023 & 2026." x={X} y={1380} size={26} font={SW} weight={500} c={DIM} w={W} d={0.8} />
  </AbsoluteFill>
);

export const ShortCovid: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <FontLoader />
    <Scenes st={ST} end={END} scenes={[A, B, C, D, E, F]} />
    <Persist total={SHORT_TOTAL} subs={[[30, 35]]} vertical />
  </AbsoluteFill>
);
