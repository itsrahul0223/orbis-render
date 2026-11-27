import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile} from 'remotion';
import {FPS, BG, GOLD, GOLD2, RED, GREEN, TEAL, INK, DIM, AMBER, CD, SW, Clips, Backdrop, Txt, Card, Chip, Kicker, Stat, DotGrid, Donut, Mark, Persist, Scenes, FontLoader, useS, ease, StudyCard, Verdict, TermDecode} from './kit';

// ===== Lumina long video: "Normal haemoglobin, still tired?" (ICMR-NIN SAMPADA). 1920x1080 @30.
// Voice = part A (0-183.25) + 0.7 s gap + part B (starts 183.95). Scene starts from Scribe word timings.
const B = 183.95;
const ST = [0, 10.52, 26.6, 49.54, 70.22, 86.28, 106.38, 125.4, 160.59, B, B + 26.4, B + 50.46, B + 66.13, B + 82.66, B + 109.68, B + 138.48, B + 153.09];
const END = 365.5;
export const ANAEMIA_TOTAL = Math.round(END * FPS);
const sec = (s: number) => Math.round(s * FPS);
const r = (abs: number, i: number) => +(abs - ST[i]).toFixed(2); // absolute voice time -> scene-relative

// Horizontal comparison bar (percent of 100)
const PBar: React.FC<{x: number; y: number; w: number; label: string; v: number; d: number; c: string; size?: number; note?: string}> = ({x, y, w, label, v, d, c, size = 40, note}) => {
  const s = useS(); const p = ease(d, d + 1.2, s);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: ease(d, d + 0.4, s)}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: CD, fontWeight: 600, fontSize: size, color: INK}}><span>{label}</span><span style={{color: c}}>{(v * p).toFixed(0)}%</span></div>
      <div style={{marginTop: 12, height: 56, borderRadius: 14, background: '#1d1a12'}}><div style={{width: `${v * p}%`, height: '100%', borderRadius: 14, background: c, boxShadow: `0 0 24px ${c}66`}} /></div>
      {note && <div style={{marginTop: 8, fontFamily: SW, fontWeight: 500, fontSize: 24, color: DIM}}>{note}</div>}
    </div>
  );
};

// Tap + tank diagram: tank drains while tap keeps flowing
const TapTank: React.FC<{x: number; y: number; d: number; drainAt: number}> = ({x, y, d, drainAt}) => {
  const s = useS(); const o = ease(d, d + 0.8, s); const lvl = 1 - 0.78 * ease(drainAt, drainAt + 5, s);
  const flow = (s * 3) % 1;
  return (
    <svg style={{position: 'absolute', left: x, top: y, opacity: o}} width={760} height={720} viewBox="0 0 760 720">
      <rect x={60} y={40} width={300} height={300} rx={18} fill="#14161b" stroke={GOLD} strokeWidth={5} />
      <rect x={68} y={48 + 284 * (1 - lvl)} width={284} height={284 * lvl} rx={12} fill={lvl < 0.35 ? RED : TEAL} opacity={0.75} />
      <text x={210} y={385} textAnchor="middle" fill={INK} style={{fontFamily: 'CD', fontWeight: 700, fontSize: 40}}>FERRITIN</text>
      <text x={210} y={425} textAnchor="middle" fill={DIM} style={{fontFamily: 'SW', fontWeight: 600, fontSize: 24}}>the tank: iron stores</text>
      <path d="M210 340 L210 470 L560 470 L560 520" stroke={GOLD} strokeWidth={14} fill="none" strokeLinecap="round" />
      <rect x={530} y={510} width={60} height={34} rx={8} fill={GOLD} />
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={560} cy={560 + ((flow + k / 4) % 1) * 100} r={10} fill={RED} />)}
      <text x={560} y={705} textAnchor="middle" fill={INK} style={{fontFamily: 'CD', fontWeight: 700, fontSize: 40}}>HAEMOGLOBIN</text>
      <text x={430} y={655} textAnchor="end" fill={DIM} style={{fontFamily: 'SW', fontWeight: 600, fontSize: 24}}>the tap: still flowing</text>
    </svg>
  );
};

const CheckRow: React.FC<{y: number; d: number; ok: boolean; t: string; size?: number}> = ({y, d, ok, t, size = 52}) => {
  const s = useS(); const p = ease(d, d + 0.6, s);
  return (
    <div style={{position: 'absolute', left: 110, top: y, display: 'flex', alignItems: 'center', gap: 26, opacity: p, transform: `translateX(${(1 - p) * -40}px)`}}>
      <Mark ok={ok} size={80} />
      <div style={{fontFamily: CD, fontWeight: 700, fontSize: size, color: INK, textShadow: '0 4px 24px rgba(0,0,0,.55)'}}>{t}</div>
    </div>
  );
};

// Smoke alarm graphic with blinking LED
const Alarm: React.FC<{x: number; y: number; d: number}> = ({x, y, d}) => {
  const s = useS(); const o = ease(d, d + 0.6, s); const blink = Math.sin(s * 8) > 0 ? 1 : 0.25;
  return (
    <svg style={{position: 'absolute', left: x, top: y, opacity: o}} width={420} height={420} viewBox="0 0 420 420">
      <circle cx={210} cy={210} r={180} fill="#e9e4d8" />
      <circle cx={210} cy={210} r={130} fill="none" stroke="#b9b2a2" strokeWidth={6} />
      {[...Array(12)].map((_, i) => <rect key={i} x={205} y={95} width={10} height={36} rx={4} fill="#b9b2a2" transform={`rotate(${i * 30} 210 210)`} />)}
      <circle cx={210} cy={210} r={26} fill={RED} opacity={blink} />
      <circle cx={210} cy={210} r={60} fill={RED} opacity={blink * 0.25} />
    </svg>
  );
};

const S0: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['8534426', 4], ['6290543', 3.5], ['6290525', 3.5]]} dim={0.55} side="left" />
    <Kicker t="INDIA'S NEW BLOOD SURVEY" />
    <Stat x={110} y={250} w={900} d={0.2} to={56} suffix="%" label="INDIAN WOMEN 15–49: ANAEMIC" accent={RED} size={220} />
    <Txt t="ICMR-NIN SAMPADA survey · venous blood" x={112} y={640} size={34} font={SW} weight={600} c={DIM} w={1200} d={2} />
  </AbsoluteFill>
);
const S1: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['8381320', 6.5], ['7845437', 5], ['6927290', 5.5]]} dim={0.72} side="dark" />
    <Kicker t="THE STRANGE PART" />
    <PBar x={110} y={190} w={1500} label="Anaemic" v={56} d={0.4} c={RED} />
    <PBar x={110} y={360} w={1500} label="Low iron stores" v={34} d={r(11.89, 1)} c={GOLD2} note="ferritin, adjusted for inflammation" />
    <Txt t="So what's going on with everyone else?" x={110} y={620} size={62} c={TEAL} w={1500} d={r(20.11, 1)} />
    <Txt t="“Normal” report. Exhausted by 4 p.m." x={110} y={780} size={52} w={1500} d={r(22.2, 1)} />
  </AbsoluteFill>
);
const S2: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['11075637', 6], ['13048933', 7.5], ['6290539', 10]]} dim={0.74} side="dark" />
    <Kicker t="THE OLD ANSWER" />
    <Sequence durationInFrames={sec(r(40.54, 2))}>
      <Txt t="Anaemic?" x={110} y={220} size={120} w={1400} />
      <Txt t="→ Take iron." x={110} y={380} size={120} c={GOLD2} w={1400} d={1.4} />
      <Chip x={110} y={620} w={1100} d={r(34.78, 2)} text="Iron deficiency: the world's most common cause" accent={TEAL} size={38} />
    </Sequence>
    <Sequence from={sec(r(40.54, 2))}>
      <Txt t="NFHS-5 · the last national survey" x={110} y={160} size={56} w={1600} />
      <Stat x={110} y={300} w={640} d={0.6} to={57} suffix="%" label="WOMEN 15–49 ANAEMIC" accent={RED} size={150} />
      <Stat x={860} y={300} w={760} d={2.0} to={67} suffix="%" label="CHILDREN 6–59 MONTHS ANAEMIC" accent={RED} size={150} />
      <Chip x={110} y={700} w={1000} d={r(49.54, 2) - r(40.54, 2) - 0.2} text="Measured with a finger-prick drop of blood" accent={AMBER} size={38} />
    </Sequence>
  </AbsoluteFill>
);
const S3: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['6290533', 4], ['4206127', 6], ['8381320', 5], ['14939638', 6]]} dim={0.72} side="left" />
    <Kicker t="SAMPADA · ICMR-NIN · NOV 2026" />
    <Txt t="Finger prick  →  vein" x={110} y={150} size={72} c={GOLD2} w={1600} />
    <Stat x={110} y={330} w={460} d={r(57.5, 3)} to={183} label="DISTRICTS" />
    <Stat x={600} y={330} w={560} d={r(60.5, 3)} to={2} suffix=" lakh+" label="PEOPLE" />
    <Stat x={110} y={600} w={900} d={r(66.5, 3)} to={1.7} dec={1} suffix=" lakh+" label="VENOUS BLOOD SAMPLES · LAB ANALYSERS" accent={TEAL} />
  </AbsoluteFill>
);
const S4: React.FC = () => (
  <AbsoluteFill>
    <Backdrop hue={TEAL} />
    <Kicker t="THE PICTURE CHANGED" />
    <Stat x={110} y={170} w={700} d={r(71.84, 4)} to={41.8} dec={1} suffix="%" label="CHILDREN 12–59 MONTHS (vs 67% in NFHS-5)" accent={GOLD2} size={130} />
    <Stat x={110} y={480} w={700} d={r(76.13, 4)} to={2} suffix="%" label="SEVERE ANAEMIA: UNDER THIS IN MOST AGE GROUPS" accent={GREEN} size={130} />
    <Donut cx={1400} cy={420} r={170} pct={50} d={r(79.8, 4)} c={GOLD2} label="of anaemic women: mild" />
    <Txt t="Better news. Not the whole story." x={110} y={850} size={58} c={TEAL} w={1700} d={r(83.46, 4)} />
    <Txt t="Different methods: not a like-for-like comparison" x={110} y={950} size={24} font={SW} weight={500} c={DIM} w={1200} d={0.5} />
  </AbsoluteFill>
);
const S5: React.FC = () => (
  <AbsoluteFill>
    <Backdrop hue={RED} />
    <Kicker t="DECODE THE WORD" />
    <Txt t="ANAEMIA" x={110} y={170} size={150} c={INK} w={1400} d={0.2} ls={8} />
    <TermDecode x={110} y={400} d={r(91.0, 5)} step={1.6} size={110} parts={[{p: 'AN', m: 'without'}, {p: 'HAIMA', m: 'blood'}]} />
    <Card x={110} y={720} w={1500} h={180} d={r(97.12, 5)} accent={RED}>
      <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 50, color: INK}}>Too little haemoglobin</div>
      <div style={{marginLeft: 14, marginTop: 10, fontFamily: SW, fontWeight: 600, fontSize: 30, color: DIM}}>the iron protein in red cells that carries oxygen to every tissue</div>
    </Card>
  </AbsoluteFill>
);
const S6: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['14939638', 7], ['8531295', 6], ['8534426', 7]]} dim={0.76} side="dark" />
    <Kicker t="WHO 2024 CUT-OFFS" />
    <Txt t="Haemoglobin below" x={110} y={150} size={60} w={1600} />
    <Stat x={110} y={260} w={700} d={0.6} to={12} suffix=" g/dL" label="NON-PREGNANT WOMEN" accent={GOLD2} size={140} />
    <Stat x={900} y={260} w={700} d={2.2} to={13} suffix=" g/dL" label="MEN" accent={GOLD2} size={140} />
    <Card x={110} y={640} w={1300} h={200} d={r(118.88, 6)} accent={TEAL}>
      <div style={{display: 'flex', alignItems: 'center', height: '100%', marginLeft: 14, gap: 40, fontFamily: CD, fontWeight: 700, fontSize: 72}}>
        <span style={{color: GREEN}}>IF ✓</span><span style={{color: RED}}>WHY ✗</span>
      </div>
    </Card>
  </AbsoluteFill>
);
const S7: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['5571843', 7], ['5407517', 7], ['4484511', 8], ['3478700', 14]]} dim={0.7} side="left" />
    <Kicker t="TAP vs TANK" />
    <Sequence durationInFrames={sec(r(137.39, 7))}>
      <Chip x={110} y={240} w={900} d={r(128.77, 7)} text="Haemoglobin = the tap" sub="iron in use, right now" accent={RED} size={44} />
      <Chip x={110} y={460} w={900} d={r(132.53, 7)} text="Ferritin = the tank" sub="Latin ferrum: iron" accent={TEAL} size={44} />
    </Sequence>
    <Sequence from={sec(r(137.39, 7))}>
      <TapTank x={1040} y={150} d={0} drainAt={r(147.87, 7) - r(137.39, 7)} />
      <Txt t="Liver · spleen · bone marrow" x={110} y={220} size={44} c={GOLD2} w={850} d={0.6} />
      <Txt t="Body protects the tap first" x={110} y={400} size={58} w={850} d={r(147.87, 7) - r(137.39, 7)} />
      <Txt t="Normal Hb. Emptying tank." x={110} y={600} size={64} c={RED} w={850} d={r(154.4, 7) - r(137.39, 7)} />
    </Sequence>
  </AbsoluteFill>
);
const S8: React.FC = () => (
  <AbsoluteFill>
    <Backdrop hue={AMBER} />
    <Kicker t="THE CATCH" />
    <Txt t="Inflammation can fake a full tank" x={110} y={170} size={74} c={AMBER} w={1600} d={r(164.32, 8)} />
    <Chip x={110} y={420} w={1000} d={r(167.57, 8)} text="Infection → ferritin rises" accent={AMBER} size={44} />
    <Chip x={110} y={560} w={1000} d={r(169.63, 8)} text="“Normal” ferritin, low iron" accent={RED} size={44} />
    <Card x={110} y={740} w={1500} h={170} d={r(174.45, 8)} accent={TEAL}>
      <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 44, color: INK}}>SAMPADA adjusted every ferritin result</div>
      <div style={{marginLeft: 14, marginTop: 10, fontFamily: SW, fontWeight: 600, fontSize: 28, color: DIM}}>using 2 inflammation markers (CRP + AGP)</div>
    </Card>
  </AbsoluteFill>
);
const S9: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['8531295', 8], ['14939638', 9], ['4206127', 10]]} dim={0.76} side="dark" />
    <Kicker t="WHERE IS “EMPTY”?" />
    <Stat x={110} y={170} w={800} d={2.1} to={15} suffix=" µg/L" label="WHO: FERRITIN BELOW = IRON DEFICIENT" accent={GOLD2} size={130} />
    <Chip x={110} y={470} w={1200} d={7.8} text="2023 · US CDC team (Mei et al.)" sub="4,600+ healthy non-pregnant women" accent={TEAL} size={40} />
    <Txt t="Haemoglobin starts falling near" x={110} y={700} size={52} w={1000} d={22.2} />
    <Txt t="~25, not 15" x={1150} y={670} size={110} c={RED} w={700} d={23.2} />
  </AbsoluteFill>
);
const S10: React.FC = () => (
  <AbsoluteFill>
    <Backdrop hue={GOLD} />
    <Kicker t="SHOW ME THE STUDY" />
    <StudyCard x={160} y={160} w={1180} d={0.2} hiAt={1.6} journal="J Nutr 2023 · Mei et al. · US data (NHANES III)" title="Physiologically based serum ferritin thresholds for iron deficiency in women" lines={['4,639 non-pregnant women, 15–49 y', 'Ferritin threshold by haemoglobin: 24.8 µg/L', 'Physiological thresholds detect the onset of iron-deficient', 'erythropoiesis; WHO thresholds identify a later, more severe stage.']} hi={3} />
    <Txt t="A starting point, not a verdict." x={160} y={820} size={60} c={GOLD2} w={1500} d={r(B + 46, 10)} />
    <Txt t="Cut-off still debated" x={1400} y={200} size={34} font={SW} weight={600} c={DIM} w={420} d={r(B + 44, 10)} />
  </AbsoluteFill>
);
const S11: React.FC = () => (
  <AbsoluteFill>
    <Backdrop hue={RED} />
    <Kicker t="BACK TO THE MYSTERY" />
    <PBar x={110} y={200} w={1500} label="Anaemic" v={56} d={r(B + 51.96, 11)} c={RED} />
    <PBar x={110} y={370} w={1500} label="Low iron" v={34} d={r(B + 53.92, 11)} c={GOLD2} />
    <Chip x={110} y={580} w={1300} d={r(B + 56.24, 11)} text="Govt release: iron deficiency ≈ half of anaemia" sub="women, adolescent girls and children (PIB, 23 Nov 2026)" accent={GOLD} size={38} />
    <Verdict x={1180} y={740} d={r(B + 60, 11)} text="HALF THE STORY" size={64} />
  </AbsoluteFill>
);
const S12: React.FC = () => {
  const s = useS();
  const D: [string, number][] = [['Low B12 or folate', B + 67.74], ['Inflammation / infection', B + 70.3], ['Blood loss', B + 72.79], ['Thalassaemia trait', B + 73.74]];
  return (
    <AbsoluteFill>
      <Clips list={[['8534426', 6], ['6290543', 6], ['4206127', 6]]} dim={0.78} side="dark" />
      <Kicker t="ANAEMIA HAS MANY DOORS" />
      {D.map(([t, at], i) => { const p = ease(r(at, 12), r(at, 12) + 0.5, s); return (
        <div key={t} style={{position: 'absolute', left: 110 + i * 430, top: 260, width: 390, height: 520, borderRadius: 22, border: `4px solid ${i % 2 ? TEAL : GOLD}`, background: 'rgba(20,22,27,.8)', opacity: p, transform: `translateY(${(1 - p) * 40}px)`}}>
          <div style={{position: 'absolute', right: 40, top: 250, width: 22, height: 22, borderRadius: 22, background: GOLD2}} />
          <div style={{position: 'absolute', left: 30, bottom: 40, width: 330, fontFamily: CD, fontWeight: 700, fontSize: 42, color: INK, lineHeight: 1.1}}>{t}</div>
        </div>); })}
      <Txt t="Can shrink red cells even with a full iron tank" x={110} y={850} size={34} font={SW} weight={600} c={DIM} w={1600} d={r(B + 75.5, 12)} />
    </AbsoluteFill>
  );
};
const S13: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['13048933', 9], ['11075637', 9], ['6610614', 10]]} dim={0.78} side="dark" />
    <Kicker t="SAMPADA · VITAMIN B12" />
    <Sequence durationInFrames={sec(r(B + 96.38, 13))}>
      <Stat x={110} y={160} w={700} d={0.4} to={57} suffix="%" label="WOMEN: LOW B12" accent={AMBER} size={140} />
      <Stat x={900} y={160} w={700} d={2.6} to={60} suffix="%" label="MEN: LOW B12" accent={AMBER} size={140} />
      <Chip x={110} y={520} w={1300} d={r(B + 88.26, 13)} text="Just as common in people WITHOUT anaemia" accent={TEAL} size={42} />
      <Txt t="“Not iron, therefore B12”" x={110} y={720} size={64} c={INK} w={1200} d={r(B + 92.59, 13)} />
      <Verdict x={1250} y={700} d={r(B + 93.8, 13)} text="TOO SIMPLE" size={60} />
    </Sequence>
    <Sequence from={sec(r(B + 96.38, 13))}>
      <Txt t="“You're anaemic, take iron”" x={110} y={180} size={76} w={1600} />
      <Txt t="= half an answer" x={110} y={290} size={76} c={GOLD2} w={1600} d={1.6} />
      <CheckRow y={480} ok={true} t="Empty tank → iron is right" size={52} d={r(B + 100.64, 13) - r(B + 96.38, 13)} />
      <CheckRow y={640} ok={false} t="Other causes → iron doesn't fix it" size={52} d={r(B + 104, 13) - r(B + 96.38, 13)} />
      <Txt t="Unneeded iron isn't harmless" x={110} y={830} size={44} c={RED} w={1400} d={r(B + 106.5, 13) - r(B + 96.38, 13)} />
    </Sequence>
  </AbsoluteFill>
);
const S14: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['12514557', 6], ['4213778', 5], ['10038337', 5], ['7456566', 5], ['4213747', 8]]} dim={0.62} side="left" />
    <Kicker t="THE SUSPECT AT BREAKFAST" />
    <Txt t="CHAI" x={110} y={170} size={170} c={GOLD2} w={900} d={r(B + 114.74, 14)} />
    <Chip x={110} y={430} w={1000} d={r(B + 115.79, 14)} text="Most Indian iron is plant iron" sub="dal · roti · leafy greens: harder to absorb" accent={GREEN} size={40} />
    <Chip x={110} y={600} w={1000} d={r(B + 126.8, 14)} text="Tea polyphenols bind iron in the gut" accent={AMBER} size={40} />
    <Card x={110} y={770} w={1200} h={190} d={r(B + 130.83, 14)} accent={RED}>
      <div style={{display: 'flex', alignItems: 'center', marginLeft: 14, height: '100%'}}>
        <div style={{fontFamily: CD, fontWeight: 700, fontSize: 96, color: RED, marginRight: 30}}>−79 to 94%</div>
        <div style={{fontFamily: SW, fontWeight: 600, fontSize: 30, color: INK, lineHeight: 1.25}}>iron absorbed: black tea<br />with a meal (Hurrell 1999)</div>
      </div>
    </Card>
  </AbsoluteFill>
);
const S15: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['855732', 5], ['6910595', 6], ['4213778', 5]]} dim={0.64} side="left" />
    <Kicker t="THE FIX" />
    <CheckRow y={200} ok={false} t="Adding milk doesn't cancel it" size={60} d={r(B + 141.57, 15)} />
    <Card x={110} y={420} w={1300} h={220} d={r(B + 144.16, 15)} accent={GREEN}>
      <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 80, color: GREEN}}>1 hour gap</div>
      <div style={{marginLeft: 14, marginTop: 10, fontFamily: SW, fontWeight: 600, fontSize: 30, color: INK}}>tea & coffee away from meals · ICMR-NIN Dietary Guidelines 2024</div>
    </Card>
    <Txt t="Not giving up chai. Just moving it." x={110} y={780} size={64} c={GOLD2} w={1600} d={r(B + 150.5, 15)} />
  </AbsoluteFill>
);
const S16: React.FC = () => {
  const s = useS();
  return (
    <AbsoluteFill>
      <Clips list={[['5998352', 8], ['4352136', 8], ['8534426', 14]]} dim={0.72} side="left" />
      <Kicker t="WHAT YOUR REPORT CAN'T TELL YOU" />
      <Alarm x={1380} y={140} d={r(B + 155.44, 16)} />
      <Txt t="Haemoglobin = the smoke alarm" x={110} y={170} size={66} w={1200} d={r(B + 155.44, 16)} />
      <Txt t="Not the fire." x={110} y={290} size={66} c={RED} w={1200} d={r(B + 159.52, 16)} />
      <Chip x={110} y={470} w={1500} d={r(B + 161.63, 16)} text="Tired with a “normal” report? Anaemic but nobody asked why?" sub="Talk to your doctor, with the full report in hand." accent={TEAL} size={34} />
      <Txt t="More than half anaemic. Only about half of them short of iron." x={110} y={700} size={50} c={GOLD2} w={1600} d={r(B + 172.31, 16)} />
      <Img src={staticFile('emblem.png')} style={{position: 'absolute', left: 1640, top: 640, width: 132, height: 186, opacity: ease(r(B + 176, 16), r(B + 177.5, 16), s)}} />
      <Txt t="Educational information, not medical advice. Talk to your doctor before taking iron or any supplement. Sources: ICMR-NIN SAMPADA (PIB, 23 Nov 2026) · NFHS-5 · WHO 2024 & 2020 · Mei et al., J Nutr 2023 · Hurrell et al., Br J Nutr 1999 · ICMR-NIN DGI 2024." x={110} y={960} size={22} font={SW} weight={500} c={DIM} w={1700} d={r(B + 162, 16)} />
    </AbsoluteFill>
  );
};

export const Anaemia: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <FontLoader />
    <Scenes st={ST} end={END} scenes={[S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16]} />
    <Persist total={ANAEMIA_TOTAL} subs={[[118, 124], [300, 306]]} />
  </AbsoluteFill>
);
