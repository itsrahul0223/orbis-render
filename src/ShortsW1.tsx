import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FPS, BG, GOLD, GOLD2, RED, GREEN, TEAL, INK, DIM, AMBER, CD, SW, Clips, Backdrop, Txt, Card, Chip, Kicker, Stat, Mark, Persist, Scenes, FontLoader, useS, ease, Verdict, LoopBridge} from './kit';

// ===== Lumina week-1 Shorts. 1080x1920 @30. Safe area: x 80-1000, y 220-1480. On-screen text English only.
const X = 80, W = 920;
const tot = (end: number) => Math.round(end * FPS);

const Hex: React.FC<{x: number; y: number; d: number; label: string; c?: string; size?: number}> = ({x, y, d, label, c = RED, size = 250}) => {
  const s = useS(); const p = ease(d, d + 0.35, s);
  return (
    <svg style={{position: 'absolute', left: x, top: y, opacity: p, transform: `scale(${1.6 - 0.6 * p})`, transformOrigin: 'center'}} width={size} height={size} viewBox="0 0 100 100">
      <polygon points="50,3 93,27 93,73 50,97 7,73 7,27" fill={c} stroke="#fff" strokeWidth={2.5} />
      {label.split(' ').map((w, i, a) => <text key={i} x={50} y={52 + (i - (a.length - 1) / 2) * 15} textAnchor="middle" dominantBaseline="middle" fill="#fff" style={{fontFamily: 'CD', fontWeight: 700, fontSize: 13}}>{w}</text>)}
    </svg>
  );
};
const Row: React.FC<{y: number; d: number; ok: boolean; t: string; size?: number}> = ({y, d, ok, t, size = 50}) => {
  const s = useS(); const p = ease(d, d + 0.5, s);
  return (
    <div style={{position: 'absolute', left: X, top: y, width: W, display: 'flex', alignItems: 'center', gap: 22, opacity: p, transform: `translateX(${(1 - p) * -40}px)`}}>
      <Mark ok={ok} size={70} />
      <div style={{fontFamily: CD, fontWeight: 700, fontSize: size, color: INK, lineHeight: 1.1, textShadow: '0 4px 24px rgba(0,0,0,.55)'}}>{t}</div>
    </div>
  );
};
const Disc: React.FC<{t: string; d?: number}> = ({t, d = 0.5}) => <Txt t={t} x={X} y={1400} size={26} font={SW} weight={500} c={DIM} w={W} d={d} />;

// ---------- SHORT 1: red hexagons (Supreme Court, 26 Nov 2026) ----------
const H_ST = [0, 5.25, 14.0, 21.68, 29.32, 35.16];
export const HEX_TOTAL = tot(42.2);
const H0: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['7033784', 2.6], ['7034153', 2.8]]} dim={0.5} side="full" />
    <Kicker t="SUPREME COURT · 26 NOV 2026" x={X} y={260} />
    <Txt t="The back of your snack pack" x={X} y={420} size={86} w={W} />
    <Txt t="is moving to the FRONT." x={X} y={620} size={86} c={GOLD2} w={W} d={2.6} />
    <Txt t="IN RED." x={X} y={850} size={150} c={RED} w={W} d={4.3} />
  </AbsoluteFill>
);
const H1: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['6699964', 4.4], ['10901926', 5]]} dim={0.74} side="dark" />
    <Kicker t="THE ORDER" x={X} y={260} />
    <Txt t="Front-of-pack warnings" x={X} y={330} size={76} w={W} />
    <Hex x={60} y={640} d={5.9} label="HIGH SUGAR" />
    <Hex x={415} y={640} d={7.2} label="HIGH SALT" />
    <Hex x={770} y={640} d={8.1} label="HIGH FAT" size={250} />
    <Txt t="Separate warnings, not one combined" x={X} y={1080} size={44} font={SW} weight={600} c={GOLD2} w={W} d={7.6} />
  </AbsoluteFill>
);
const H2: React.FC = () => (
  <AbsoluteFill>
    <Backdrop hue={RED} />
    <Kicker t="FSSAI PROPOSAL vs COURT" x={X} y={260} />
    <Hex x={X} y={380} d={0.3} label="HIGH IN 2+" c="#7a2433" size={280} />
    <Verdict x={420} y={470} d={3.4} text="REJECTED" size={78} />
    <Row y={820} d={3.4} ok t="One label per problem" />
    <Row y={960} d={5.0} ok t="See exactly what's wrong" />
  </AbsoluteFill>
);
const H3: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['8420777', 4], ['7033784', 4]]} dim={0.76} side="dark" />
    <Kicker t="THE MATHS CHANGES" x={X} y={260} />
    <Card x={X} y={420} w={W} h={220} d={2.4} accent={RED}>
      <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 70, color: INK}}>TOTAL sugar</div>
      <div style={{marginLeft: 14, marginTop: 8, fontFamily: SW, fontWeight: 600, fontSize: 36, color: DIM, textDecoration: 'line-through'}}>added sugar only</div>
    </Card>
    <Card x={X} y={720} w={W} h={220} d={5.2} accent={AMBER}>
      <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 70, color: INK}}>SATURATED fat</div>
      <div style={{marginLeft: 14, marginTop: 8, fontFamily: SW, fontWeight: 600, fontSize: 36, color: DIM, textDecoration: 'line-through'}}>added fat only</div>
    </Card>
  </AbsoluteFill>
);
const H4: React.FC = () => (
  <AbsoluteFill>
    <Backdrop hue={GOLD} />
    <Kicker t="THE TIMELINE" x={X} y={260} />
    <Stat x={X} y={400} w={W} d={0.6} to={4} suffix=" months" label="FSSAI TO AMEND THE RULES" accent={GOLD2} size={130} />
    <Stat x={X} y={760} w={W} d={3.2} to={365} suffix=" days" label="FOR COMPANIES TO CHANGE PACKS" accent={TEAL} size={130} />
  </AbsoluteFill>
);
const H5: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['7034153', 3.5], ['7033784', 4]]} dim={0.6} side="full" />
    <Txt t="Until then:" x={X} y={420} size={80} w={W} />
    <Txt t="FLIP THE PACK." x={X} y={540} size={130} c={GOLD2} w={W} d={0.5} />
    <LoopBridge text="The back of your snack pack" at={6.2} x={X} y={900} size={70} w={W} />
    <Disc t="Supreme Court judgment, 26 Nov 2026 (3S and Our Health Society v Union of India). Educational information." />
  </AbsoluteFill>
);
export const ShortHex: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <FontLoader />
    <Scenes st={H_ST} end={42.2} scenes={[H0, H1, H2, H3, H4, H5]} />
    <Persist total={HEX_TOTAL} subs={[[30, 35]]} vertical />
  </AbsoluteFill>
);

// ---------- SHORT 2 (Hinglish voice): analogue paneer ----------
const P_ST = [0, 4.08, 12.75, 21.16, 29.92, 36.84];
export const PANEER_TOTAL = tot(42.0);
const P0: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['4518619', 2.2], ['4518621', 2.2]]} dim={0.5} side="full" />
    <Kicker t="FSSAI DRAFT RULE" x={X} y={260} />
    <Txt t="Your paneer may have" x={X} y={480} size={92} w={W} />
    <Txt t="NO MILK." x={X} y={700} size={170} c={RED} w={W} d={2.6} />
  </AbsoluteFill>
);
const P1: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['9574814', 4.5], ['17603745', 4.5]]} dim={0.74} side="dark" />
    <Kicker t="ANALOGUE PANEER" x={X} y={260} />
    <Chip x={X} y={380} w={W} d={1.9} text="Vegetable oil" accent={AMBER} size={56} />
    <Chip x={X} y={520} w={W} d={3.1} text="+ Starch" accent={AMBER} size={56} />
    <Chip x={X} y={660} w={W} d={4.1} text="+ Emulsifiers" accent={AMBER} size={56} />
    <Txt t="Looks real. Costs less." x={X} y={900} size={80} c={GOLD2} w={W} d={5.7} />
  </AbsoluteFill>
);
const P2: React.FC = () => (
  <AbsoluteFill>
    <Backdrop hue={TEAL} />
    <Kicker t="FSSAI DRAFT · SEP 2026" x={X} y={260} />
    <Txt t="New draft rule" x={X} y={330} size={60} c={TEAL} w={W} d={0.3} />
    <Txt t="Not made from milk?" x={X} y={440} size={90} w={W} d={3.8} />
    <Txt t="Can't be sold as" x={X} y={640} size={80} c={DIM} w={W} d={6.2} />
    <Txt t="“PANEER”" x={X} y={760} size={170} c={TEAL} w={W} d={6.6} />
    <Txt t="Still a draft, not final law" x={X} y={1080} size={40} font={SW} weight={600} c={AMBER} w={W} d={1.2} />
  </AbsoluteFill>
);
const P3: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['4518621', 4.5], ['9574814', 4.5]]} dim={0.76} side="dark" />
    <Kicker t="READ THIS CAREFULLY" x={X} y={260} />
    <Row y={420} d={1.0} ok={false} t="NOT banned" size={64} />
    <Row y={580} d={3.6} ok={false} t="NOT poison" size={64} />
    <Row y={740} d={5.9} ok t="Just NOT paneer" size={64} />
    <Txt t="Different nutrition, too" x={X} y={960} size={56} c={GOLD2} w={W} d={7.2} />
  </AbsoluteFill>
);
const P4: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['855732', 3.4], ['4518619', 3.5]]} dim={0.72} side="dark" />
    <Kicker t="FLIP THE PACKET" x={X} y={260} />
    <Card x={X} y={420} w={W} h={200} d={1.3} accent={GREEN}>
      <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 64, color: GREEN}}>Real: MILK</div>
    </Card>
    <Card x={X} y={680} w={W} h={240} d={3.5} accent={RED}>
      <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 56, color: RED}}>Analogue:</div>
      <div style={{marginLeft: 14, marginTop: 8, fontFamily: CD, fontWeight: 600, fontSize: 48, color: INK}}>“non-dairy” / vegetable oil</div>
    </Card>
  </AbsoluteFill>
);
const P5: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['4518619', 5.5]]} dim={0.55} side="full" />
    <LoopBridge text="Your paneer may have NO MILK." at={0.3} x={X} y={520} size={100} w={W} />
    <Disc t="FSSAI draft Prohibition & Restrictions on Sales Amendment Regulations, 2026. Educational information." />
  </AbsoluteFill>
);
export const ShortPaneer: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <FontLoader />
    <Scenes st={P_ST} end={42.0} scenes={[P0, P1, P2, P3, P4, P5]} />
    <Persist total={PANEER_TOTAL} subs={[[30, 35]]} vertical />
  </AbsoluteFill>
);

// ---------- SHORT 3: 324 NSQ medicine samples ----------
const N_ST = [0, 6.59, 14.86, 29.28, 36.96, 47.28];
export const NSQ_TOTAL = tot(55.0);
const N0: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['13048933', 3.4], ['7033928', 3.4]]} dim={0.5} side="full" />
    <Kicker t="CDSCO DRUG ALERT · OCT 2026" x={X} y={260} />
    <Txt t="Flip your medicine strip." x={X} y={440} size={92} w={W} />
    <Card x={X} y={820} w={W} h={170} d={2.6} accent={GOLD}>
      <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 64, color: GOLD2, letterSpacing: 4}}>B.No. ← THIS CODE</div>
    </Card>
  </AbsoluteFill>
);
const N1: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['14939638', 4.2], ['8381320', 4.2]]} dim={0.74} side="dark" />
    <Kicker t="INDIA'S DRUG REGULATOR" x={X} y={260} />
    <Stat x={X} y={380} w={W} d={1.5} to={324} label="SAMPLES: NOT OF STANDARD QUALITY" accent={AMBER} size={200} />
    <Txt t="37 central labs · 287 state labs" x={X} y={720} size={40} font={SW} weight={600} c={DIM} w={W} d={3} />
    <Stat x={X} y={880} w={W} d={6.4} to={1} label="SPURIOUS (FAKE) · ASSAM" accent={RED} size={160} />
  </AbsoluteFill>
);
const N2: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['5406013', 7.5], ['5406007', 7.5]]} dim={0.78} side="dark" />
    <Kicker t="TWO DIFFERENT THINGS" x={X} y={260} />
    <Card x={X} y={380} w={W} h={330} d={1.3} accent={AMBER}>
      <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 60, color: AMBER}}>NSQ</div>
      <div style={{marginLeft: 14, marginTop: 10, fontFamily: CD, fontWeight: 600, fontSize: 42, color: INK, lineHeight: 1.2}}>Real maker's batch failed a lab test</div>
      <div style={{marginLeft: 14, marginTop: 10, fontFamily: SW, fontWeight: 600, fontSize: 30, color: DIM}}>e.g. dissolving speed, drug content</div>
    </Card>
    <Card x={X} y={780} w={W} h={260} d={9.7} accent={RED}>
      <div style={{marginLeft: 14, fontFamily: CD, fontWeight: 700, fontSize: 60, color: RED}}>SPURIOUS</div>
      <div style={{marginLeft: 14, marginTop: 10, fontFamily: CD, fontWeight: 600, fontSize: 42, color: INK, lineHeight: 1.2}}>Fake: someone copying a real brand</div>
    </Card>
  </AbsoluteFill>
);
const N3: React.FC = () => (
  <AbsoluteFill>
    <Backdrop hue={TEAL} />
    <Kicker t="WHAT FORWARDS SKIP" x={X} y={260} />
    <Txt t="WhatsApp forwards skip this:" x={X} y={330} size={50} c={DIM} w={W} d={0.2} />
    <Txt t="Only the batch tested." x={X} y={440} size={86} c={TEAL} w={W} d={2.7} />
    <Txt t="Not every strip of that medicine." x={X} y={620} size={70} w={W} d={5.0} />
    <Verdict x={X} y={950} d={6.0} text="ONE BATCH ≠ BRAND" c={GOLD2} size={64} rot={-4} />
  </AbsoluteFill>
);
const N4: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['5406021', 5], ['6998080', 5.5]]} dim={0.76} side="dark" />
    <Kicker t="WHAT TO DO" x={X} y={260} />
    <Chip x={X} y={380} w={W} d={0.3} text="Match your batch number" sub="cdsco.gov.in → Drug Alerts (monthly)" accent={GOLD} size={48} />
    <Chip x={X} y={560} w={W} d={4.0} text="Listed? Ask your pharmacist or doctor" accent={TEAL} size={40} />
    <Row y={760} d={8.1} ok={false} t="Don't just stop a prescribed medicine" size={48} />
  </AbsoluteFill>
);
const N5: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['13048933', 8]]} dim={0.55} side="full" />
    <LoopBridge text="Flip your medicine strip." at={0.2} x={X} y={480} size={100} w={W} />
    <Disc t="Source: CDSCO monthly drug alert, October 2026 (reported 25 Nov 2026). Educational information, not medical advice." />
  </AbsoluteFill>
);
export const ShortNSQ: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <FontLoader />
    <Scenes st={N_ST} end={55.0} scenes={[N0, N1, N2, N3, N4, N5]} />
    <Persist total={NSQ_TOTAL} subs={[[40, 45]]} vertical />
  </AbsoluteFill>
);

// ---------- SHORT 4: antibiotics for a cold ----------
const A_ST = [0, 6.9, 18.14, 30.19, 42.94, 50.48];
export const ABX_TOTAL = tot(58.3);
const A0: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['6290494', 2.8], ['11075637', 4.2]]} dim={0.5} side="full" />
    <Kicker t="ANTIBIOTICS FOR A COLD?" x={X} y={260} />
    <Txt t="The virus doesn't notice." x={X} y={440} size={92} w={W} d={2.7} />
    <Txt t="Your bacteria do." x={X} y={720} size={110} c={RED} w={W} d={4.6} />
  </AbsoluteFill>
);
const A1: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['5254562', 4], ['5839028', 4], ['6290494', 4]]} dim={0.74} side="dark" />
    <Kicker t="THE MISMATCH" x={X} y={260} />
    <Chip x={X} y={380} w={W} d={0.2} text="Cold = VIRUS" accent={TEAL} size={60} />
    <Chip x={X} y={520} w={W} d={2.3} text="Antibiotic = BACTERIA only" accent={GOLD} size={52} />
    <Txt t="Cold runs its course anyway." x={X} y={760} size={64} w={W} d={4.8} />
    <Txt t="Bacteria learn to survive." x={X} y={940} size={72} c={RED} w={W} d={7.5} />
  </AbsoluteFill>
);
const A2: React.FC = () => (
  <AbsoluteFill>
    <Backdrop hue={RED} />
    <Kicker t="ANTIMICROBIAL RESISTANCE" x={X} y={260} />
    <Txt t="Antimicrobial resistance" x={X} y={330} size={76} c={GOLD2} w={W} d={0.3} />
    <Stat x={X} y={560} w={W} d={6.3} to={1.27} dec={2} suffix=" million" label="DEATHS DIRECTLY CAUSED BY AMR, 2019" accent={RED} size={140} />
    <Txt t="GRAM study · The Lancet, 2022" x={X} y={900} size={36} font={SW} weight={600} c={DIM} w={W} d={10.6} />
  </AbsoluteFill>
);
const A3: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['8381320', 6], ['14939638', 7]]} dim={0.78} side="dark" />
    <Kicker t="DRAFT RULE · 6 NOV 2026" x={X} y={260} />
    <Txt t="Antimicrobials → “new drug” rules" x={X} y={380} size={70} w={W} d={1.0} />
    <Chip x={X} y={700} w={W} d={6.5} text="Central approval before making & selling" accent={GOLD} size={40} />
    <Txt t="Quality + resistance in check" x={X} y={900} size={54} c={TEAL} w={W} d={10.3} />
  </AbsoluteFill>
);
const A4: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['5406021', 4], ['6998080', 4]]} dim={0.74} side="dark" />
    <Txt t="The rule is for regulators." x={X} y={420} size={76} w={W} />
    <Txt t="The habit is ours." x={X} y={620} size={96} c={GOLD2} w={W} d={1.9} />
    <Row y={900} d={3.4} ok t="Antibiotics only when a doctor says it's bacterial" size={44} />
  </AbsoluteFill>
);
const A5: React.FC = () => (
  <AbsoluteFill>
    <Clips list={[['11075637', 8]]} dim={0.55} side="full" />
    <LoopBridge text="The virus doesn't notice. Your bacteria do." at={0.2} x={X} y={480} size={96} w={W} />
    <Disc t="Sources: GRAM, Lancet 2022 · MoHFW draft GSR 983(E), 6 Nov 2026 · WHO. Educational information, not medical advice." />
  </AbsoluteFill>
);
export const ShortAbx: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <FontLoader />
    <Scenes st={A_ST} end={58.3} scenes={[A0, A1, A2, A3, A4, A5]} />
    <Persist total={ABX_TOTAL} subs={[[44, 49]]} vertical />
  </AbsoluteFill>
);
