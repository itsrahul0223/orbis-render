import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile} from 'remotion';
import {FPS, BG, GOLD, GOLD2, RED, GREEN, TEAL, INK, DIM, CD, SW, Clips, Backdrop, Txt, Card, Chip, Kicker, Stat, OddsBars, DotGrid, Donut, Mark, Ecg, Persist, Scenes, FontLoader, useS, ease} from './kit';

// ===== Lumina long video: "Covid vaccine & heart attacks in young Indians". 1920x1080 @30.
// Scene starts = sentence starts from Scribe word timings of voice v2 (gen aRMhlMFJIv0IO4jdkayv).
const ST = [0, 6.96, 24.74, 46.34, 55.63, 71.33, 92.99, 114.27, 134.85, 144.99, 173.7];
const END = 183.4;
export const TOTAL = Math.round(END * FPS);
const sec = (s: number) => Math.round(s * FPS);

const L0: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['8335615', 2.4], ['6520283', 2.2], ['6611954', 2.5]]} dim={0.3} side="left" />
    <Kicker t="THE WHATSAPP FORWARD" />
    <Txt t="“The Covid vaccine did it.”" x={110} y={330} size={96} w={1700} d={0.4} />
    <Txt t="India tested that claim." x={110} y={600} size={64} c={GOLD2} w={1300} d={4.4} />
    <Txt t="TWICE." x={110} y={700} size={120} c={TEAL} w={900} d={6.2} />
  </AbsoluteFill>
);
const L1: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['6130551', 9.2], ['6067664', 4.0], ['3981738', 4.8]]} dim={0.62} side="left" />
    <Kicker t="WHY THE FEAR FEELS REAL" />
    <Txt t="Young Indians' share of heart attack admissions" x={110} y={170} size={54} w={1300} d={1.4} />
    <Card x={110} y={330} w={560} h={210} d={3.2} accent={RED}>
      <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 110, color: RED, lineHeight: 1}}>10–12%</div>
      <div style={{marginLeft: 14, marginTop: 10, fontFamily: SW, fontWeight: 600, fontSize: 26, color: DIM, letterSpacing: 2}}>INDIA</div>
    </Card>
    <Card x={710} y={330} w={560} h={210} d={5.8}>
      <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 110, color: GOLD2, lineHeight: 1}}>~8%</div>
      <div style={{marginLeft: 14, marginTop: 10, fontFamily: SW, fontWeight: 600, fontSize: 26, color: DIM, letterSpacing: 2}}>EUROPE · NORTH AMERICA</div>
    </Card>
    <Chip x={110} y={610} w={900} d={9.2} text="Since 2021: almost every adult vaccinated" accent={TEAL} size={38} />
    <Txt t="The easiest thing to blame." x={110} y={790} size={78} c={RED} w={1400} d={13.4} />
  </AbsoluteFill>
);
const L2: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['8381409', 7.2], ['3735771', 6.8], ['6248600', 7.8]]} dim={0.76} side="dark" />
    <Kicker t="STUDY 1 · ICMR · 2023" />
    <Txt t="Easy is not the same as true." x={110} y={150} size={66} w={1600} />
    <Stat x={110} y={290} w={420} d={2.4} to={47} label="HOSPITALS" />
    <Stat x={570} y={290} w={420} d={4.0} to={19} label="STATES / UTs" />
    <Stat x={1030} y={290} w={520} d={7.3} to={729} label="SUDDEN DEATHS · AGE 18–45" accent={RED} />
    <Txt t="Healthy adults, no clear cause of death" x={1040} y={500} size={28} font={SW} weight={500} c={DIM} w={700} d={8.5} />
    <DotGrid x={130} y={600} cols={5} rows={1} hot={1} d={13.6} r={46} gap={170} label="Each death matched with 4 living people: same age, gender, neighbourhood" />
    <Stat x={1030} y={610} w={560} d={18.8} to={2916} label="LIVING CONTROLS" accent={TEAL} />
  </AbsoluteFill>
);
const L3: React.FC = () => (
  <AbsoluteFill>
    <Backdrop hue={GREEN} />
    <Kicker t="THE RESULT" />
    <Txt t="Vaccine vs odds of sudden death" x={110} y={170} size={70} w={1600} />
    <OddsBars x={110} y={360} w={1700} max={2} rowH={170} size={40} rows={[
      {label: 'Two doses', v: 0.51, d: 2.0, c: GREEN, dec: 2},
      {label: 'One dose', v: 1.0, d: 7.2, c: GOLD2, dec: 1},
    ]} />
    <Txt t="Odds cut roughly in half" x={1000} y={300} size={44} c={GREEN} w={800} d={5.2} align="right" />
    <Txt t="Adjusted odds ratios · ICMR, IJMR 2023" x={110} y={900} size={26} font={SW} weight={500} c={DIM} w={1200} d={2.6} />
  </AbsoluteFill>
);
const L4: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['8096768', 4.5], ['6129930', 3.1], ['8456207', 4.5], ['7039146', 3.8]]} dim={0.8} side="dark" />
    <Kicker t="WHAT DID RAISE THE RISK" />
    <Txt t="So what did raise the risk?" x={110} y={150} size={70} w={1600} />
    <OddsBars x={110} y={300} w={1700} max={6} rowH={150} size={36} rows={[
      {label: 'Family history of sudden death', v: 2.53, d: 1.5, dec: 1},
      {label: 'Past Covid hospitalisation', v: 3.8, d: 4.5},
      {label: 'Unaccustomed hard exercise (48 h)', v: 3.7, d: 7.6},
      {label: 'Binge drinking (48 h)', v: 5.29, d: 12.1, dec: 1},
    ]} />
  </AbsoluteFill>
);
const L5: React.FC = () => {
  const s = useS(); const p = ease(15.4, 17.2, s);
  return (
    <AbsoluteFill>
      <Clips list={[['6631150', 6], ['6130032', 8.6], ['5973485', 7.2]]} dim={0.78} side="dark" />
      <Kicker t="STUDY 2 · ICMR · JULY 2026" />
      <Sequence durationInFrames={sec(14.4)}>
        <Txt t="Second study: clots in young adults" x={110} y={150} size={66} w={1600} />
        <Stat x={110} y={320} w={460} d={5.6} to={767} label="PATIENTS · NEW CLOT EVENT" accent={RED} />
        <Donut cx={900} cy={420} r={130} pct={56} d={7.4} label="heart attacks" />
        <Stat x={1180} y={320} w={300} d={10.0} to={25} label="HOSPITALS" />
        <Stat x={110} y={620} w={520} d={12.2} to={2144} label="HEALTHY CONTROLS" accent={TEAL} />
      </Sequence>
      <Sequence from={sec(14.4)}>
        <Txt t="Odds of heart attack" x={110} y={150} size={66} w={1600} />
        {[['No vaccine', GOLD2], ['2 or more doses', TEAL]].map(([l, c], i) => (
          <div key={l} style={{position: 'absolute', left: 110, top: 330 + i * 190, width: 1500}}>
            <div style={{fontFamily: CD, fontWeight: 600, fontSize: 44, color: INK}}>{l}</div>
            <div style={{marginTop: 14, height: 70, borderRadius: 16, background: '#1d1a12'}}><div style={{width: `${70 * p}%`, height: '100%', borderRadius: 16, background: c, boxShadow: `0 0 24px ${c}66`}} /></div>
          </div>
        ))}
        <Txt t="≈ the same" x={1250} y={455} size={64} c={TEAL} w={500} d={2.4} />
        <Chip x={110} y={760} w={900} d={5.0} text="Covishield = Covaxin" sub="No difference between the two vaccines" accent={TEAL} size={40} />
      </Sequence>
    </AbsoluteFill>
  );
};
const L6: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['4310186', 6.6], ['1721313', 2.8], ['7658937', 12.2]]} dim={0.74} side="dark" />
    <Kicker t="WHAT STOOD OUT INSTEAD" />
    <Sequence durationInFrames={sec(9.3)}>
      <Txt t="SMOKING" x={110} y={150} size={140} c={RED} w={1200} d={1.2} />
      <DotGrid x={130} y={420} cols={10} rows={1} hot={4} d={2.3} r={30} gap={90} label="Patients: 40% smoked" />
      <DotGrid x={130} y={620} cols={10} rows={1} hot={2} d={3.4} r={30} gap={90} c={GOLD2} label="Healthy group: 20% smoked" />
      <Card x={1150} y={430} w={640} h={240} d={6.4} accent={RED}>
        <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 130, color: RED, lineHeight: 1}}>3.5×</div>
        <div style={{marginLeft: 14, marginTop: 10, fontFamily: SW, fontWeight: 600, fontSize: 28, color: DIM}}>odds of heart attack</div>
      </Card>
    </Sequence>
    <Sequence from={sec(9.3)}>
      <Txt t="Heart attack odds" x={110} y={150} size={66} w={1600} />
      <OddsBars x={110} y={290} w={1700} max={6} rowH={150} size={36} rows={[
        {label: 'Smoking', v: 3.5, d: 0.1},
        {label: 'Existing condition*', v: 4.6, d: 0.9},
      ]} />
      <Txt t="*High BP, diabetes, kidney disease or high cholesterol" x={110} y={600} size={26} font={SW} weight={500} c={DIM} w={1400} d={1.2} />
      <Card x={110} y={680} w={1100} h={190} d={8.0} accent={RED}>
        <div style={{display: 'flex', alignItems: 'center', marginLeft: 14, height: '100%'}}>
          <div style={{fontFamily: CD, fontWeight: 700, fontSize: 120, color: RED, marginRight: 34}}>30×</div>
          <div style={{fontFamily: CD, fontWeight: 600, fontSize: 40, color: INK, lineHeight: 1.2}}>One earlier clot: odds of another</div>
        </div>
      </Card>
    </Sequence>
  </AbsoluteFill>
);
const L7: React.FC = () => {
  const s = useS();
  const Row: React.FC<{y: number; d: number; ok: boolean; a: string; b: string}> = ({y, d, ok, a, b}) => (
    <div style={{position: 'absolute', left: 110, top: y, display: 'flex', alignItems: 'center', opacity: ease(d, d + 0.6, s), transform: `translateX(${(1 - ease(d, d + 0.6, s)) * -40}px)`}}>
      <Mark ok={ok} size={70} />
      <div style={{marginLeft: 26}}><div style={{fontFamily: CD, fontWeight: 700, fontSize: 54, color: INK}}>{a}</div><div style={{fontFamily: SW, fontWeight: 600, fontSize: 28, color: ok ? GREEN : RED}}>{b}</div></div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Clips list={[['6129930', 5.6], ['6151283', 8.6], ['6130110', 6.6]]} dim={0.74} side="left" />
      <Kicker t="NOTICE THE PATTERN" />
      <Row y={190} d={1.2} ok={false} a="Severe Covid infection" b="Raised risk in both studies" />
      <Row y={340} d={4.4} ok a="Covid vaccine" b="No added risk" />
      <Chip x={110} y={540} w={1100} d={5.8} text="GB Pant Hospital, Delhi · ~1,600 heart attack patients" sub="Vaccinated patients were less likely to die" accent={GREEN} size={34} />
      <Chip x={110} y={720} w={1100} d={14.4} text="Health Ministry (citing ICMR & AIIMS)" sub="No link between Covid vaccines and sudden deaths" accent={GOLD} size={34} />
    </AbsoluteFill>
  );
};
const L8: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['7552429', 5], ['6558517', 5.2]]} dim={0.74} side="dark" />
    <Kicker t="HONEST LIMITS" />
    <Txt t="Are these studies perfect?" x={110} y={150} size={70} w={1400} />
    <Txt t="No." x={1350} y={130} size={120} c={RED} w={300} d={1.5} />
    <Chip x={110} y={340} w={900} d={2.0} text="Some families could not be traced" accent={AMBER2} size={38} />
    <Chip x={110} y={470} w={900} d={3.8} text="Vaccine history partly from memory" accent={AMBER2} size={38} />
    <Txt t="2 large Indian studies · different designs · same answer" x={110} y={680} size={50} c={GOLD2} w={1700} d={6.4} />
  </AbsoluteFill>
);
const AMBER2 = '#f5b942';
const L9: React.FC = () => {
  const S: [string, number][] = [['Stop smoking, even the occasional one', 2.05], ['Check BP, sugar and cholesterol', 5.0], ['Family sudden death young? Get your heart checked', 9.0], ['No zero-to-extreme workouts. Build up slowly', 14.5], ['Never: heavy drinking night + intense workout', 18.5]];
  return (
    <AbsoluteFill>
      <Clips list={[['2836356', 5.0], ['4352132', 4.0], ['8096768', 5.5], ['4742528', 4.0], ['7039146', 4.1], ['7297851', 6.2]]} dim={0.55} side="left" />
      <Kicker t="WHAT ACTUALLY PROTECTS YOU" />
      {S.map(([t, d], i) => <Chip key={t} x={110} y={140 + i * 122} w={1150} d={d} text={`${i + 1}.  ${t}`} accent={i % 2 ? GOLD2 : GOLD} size={34} />)}
      <Card x={110} y={790} w={1400} h={170} d={22.6} accent={RED}>
        <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 40, color: RED}}>Chest pain · breathlessness · fainting during exercise</div>
        <div style={{marginLeft: 14, marginTop: 10, fontFamily: SW, fontWeight: 600, fontSize: 32, color: INK}}>Stop. Get help immediately.</div>
      </Card>
    </AbsoluteFill>
  );
};
const L10: React.FC = () => {
  const s = useS();
  return (
    <AbsoluteFill>
      <Clips list={[['6130550', 10]]} dim={0.7} side="dark" />
      <Txt t="Covid vaccine behind heart attacks in fit young Indians?" x={110} y={170} size={64} w={1500} />
      <Txt t="India's own data says NO." x={110} y={380} size={96} c={GREEN} w={1500} d={3.8} />
      <Txt t="The real risks are quieter, and mostly in your hands." x={112} y={540} size={46} font={SW} weight={600} c={GOLD2} w={1400} d={5.5} />
      <Ecg x={110} y={700} w={1350} h={120} />
      <Img src={staticFile('emblem.png')} style={{position: 'absolute', left: 1600, top: 640, width: 132, height: 186, opacity: ease(6.5, 8, s), transform: `scale(${0.9 + 0.1 * ease(6.5, 8.5, s)})`}} />
      <Txt t="Educational information, not medical advice. Sources: ICMR, IJMR 2023;158(4):351-62 · IJMR 2026;164(1):137-48 · MoHFW (Jul 2025) · GB Pant Hospital study." x={110} y={980} size={22} font={SW} weight={500} c={DIM} w={1700} d={6} />
    </AbsoluteFill>
  );
};

export const Covid: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <FontLoader />
    <Scenes st={ST} end={END} scenes={[L0, L1, L2, L3, L4, L5, L6, L7, L8, L9, L10]} />
    <Persist total={TOTAL} subs={[[26, 32], [146, 151]]} />
  </AbsoluteFill>
);
