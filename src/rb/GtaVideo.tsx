import React from 'react';
import {
AbsoluteFill,
Easing,
Sequence,
interpolate,
spring,
useCurrentFrame as useRemotionFrame,
} from 'remotion';
const NEWDUR: Record<string, number> = {"hook-timeline": 871, "hook-three-cards": 687, "ch1-weighted-meter": 638, "ch1-aggregators": 887, "ch1-outlets": 554, "ch1-scale-comparison": 1166, "ch1-embargo": 773, "ch2-quote": 495, "ch2-budget-range": 1022, "ch2-flow-diagram": 509, "ch2-payroll-curve": 912, "ch2-icon-grid": 1051, "ch2-balance-scale": 613, "ch3-legend": 356, "ch3-preorder-timeline": 908, "ch3-newzoo-projection": 648, "ch3-sensor-tower-steps": 676, "ch3-official-announce": 1069, "ch3-launch-benchmarks": 1208, "ch3-analytics-funnel": 1012, "ch4-spec-card": 1126, "ch4-no-disc-comparison": 1070, "ch4-pc-gap": 1265, "ch4-price-step": 801, "ch5-attach-waffle": 1411, "ch5-revenue-funnel": 394, "ch5-checklist": 1478, "ch6-split-99": 385, "ch6-city-grid": 657, "ch6-narrative-curve": 411, "ch6-score-distribution": 754, "ch7-ripple": 393, "ch7-pricing-pressure": 781, "ch7-retail-crossover": 577, "ch7-industry-pyramid": 1282, "ch8-three-truths": 1410, "ch8-stress-test": 671};
const TimeScaleCtx = React.createContext(1);
const useCurrentFrame = () => useRemotionFrame() * React.useContext(TimeScaleCtx);

const FPS = 30;

const COLORS = {
white: '#ffffff',
muted: 'rgba(255,255,255,0.74)',
faint: 'rgba(255,255,255,0.46)',
hairline: 'rgba(255,255,255,0.2)',
official: '#6ee7a8',
estimate: '#ffd166',
projection: '#7fd8ff',
neutral: 'rgba(255,255,255,0.82)',
glassBg: 'rgba(255,255,255,0.12)',
glassBorder: 'rgba(255,255,255,0.28)',
};

const FONTS = {
display: "'ClashD', sans-serif",
body: "'Switzer', sans-serif",
};

type TagKind =
| 'OFFICIAL'
| 'OFFICIAL COMPANY ESTIMATE'
| 'OFFICIAL FILING'
| 'ESTIMATE'
| 'PROJECTION'
| 'SINGLE SOURCE'
| 'ANALYSIS';

const TAG_COLOR: Record<TagKind, string> = {
OFFICIAL: COLORS.official,
'OFFICIAL COMPANY ESTIMATE': COLORS.official,
'OFFICIAL FILING': COLORS.official,
ESTIMATE: COLORS.estimate,
PROJECTION: COLORS.projection,
'SINGLE SOURCE': COLORS.estimate,
ANALYSIS: COLORS.neutral,
};

const glassStyle = (extra?: React.CSSProperties): React.CSSProperties => ({
background: 'rgba(6,3,16,0.34)',
border: 'none',
borderLeft: `3px solid ${COLORS.glassBorder}`,
borderRadius: 6,
boxSizing: 'border-box',
...extra,
});

const Tag: React.FC<{
kind: TagKind;
label?: string;
size?: 'sm' | 'md';
}> = ({ kind, label, size = 'sm' }) => {
const color = TAG_COLOR[kind];
const isMd = size === 'md';
return (
<span
style={{
display: 'inline-flex',
alignItems: 'center',
gap: 8,
padding: isMd ? '6px 0' : '4px 0',
borderRadius: 0,
border: 'none',
background: 'transparent',
color,
fontFamily: FONTS.body,
fontSize: isMd ? 17 : 13,
fontWeight: 600,
letterSpacing: '0.09em',
textTransform: 'uppercase',
whiteSpace: 'nowrap',
}}
>
<span
style={{
width: isMd ? 8 : 6,
height: isMd ? 8 : 6,
borderRadius: '50%',
background: color,
flexShrink: 0,
}}
/>
{label ?? kind}
</span>
);
};

const ChapterHeader: React.FC<{
eyebrow: string;
title: string;
}> = ({ eyebrow, title }) => {
const frame = useCurrentFrame();
const op = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
const y = interpolate(frame, [0, 20], [12, 0], {
extrapolateRight: 'clamp',
easing: Easing.out(Easing.cubic),
});
return (
<div
style={{
position: 'absolute',
top: 64,
left: 96,
right: 96,
opacity: op,
transform: `translateY(${y}px)`,
}}
>
<div
style={{
fontFamily: FONTS.body,
fontSize: 16,
fontWeight: 600,
letterSpacing: '0.18em',
textTransform: 'uppercase',
color: COLORS.muted,
marginBottom: 8,
}}
>
{eyebrow}
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 44,
fontWeight: 600,
color: COLORS.white,
lineHeight: 1.1,
}}
>
{title}
</div>
</div>
);
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const easeOutProgress = (frame: number, start: number, duration: number) =>
interpolate(frame, [start, start + duration], [0, 1], {
extrapolateLeft: 'clamp',
extrapolateRight: 'clamp',
easing: Easing.out(Easing.cubic),
});

// ============================================================================
// HOOK SCENES
// ============================================================================

const SceneHookTimeline: React.FC = () => {
const frame = useCurrentFrame();
const lineProg = easeOutProgress(frame, 10, 40);
const scoreProg = easeOutProgress(frame, 30, 55);
const revProg = easeOutProgress(frame, 95, 65);

const scoreVal = Math.round(scoreProg * 99);
const revVal = (revProg * 3.79).toFixed(2);

const card1Scale = spring({ frame: frame - 25, fps: FPS, config: { damping: 18, stiffness: 90 } });
const card2Scale = spring({ frame: frame - 85, fps: FPS, config: { damping: 18, stiffness: 90 } });

return (
<AbsoluteFill style={{ backgroundColor: 'transparent', padding: '96px' }}>
<ChapterHeader eyebrow="ORBIS REPORT // NOVEMBER 2026" title="A 28-Year Record & a $3.79B Day One" />

{/* Horizontal 1998 -> 2026 Timeline */}
<div style={{ position: 'absolute', top: 248, left: 96, right: 96 }}>
<svg width="1728" height="120" viewBox="0 0 1728 120">
<line x1="60" y1="60" x2="1668" y2="60" stroke={COLORS.hairline} strokeWidth="2" />
<line
x1="60"
y1="60"
x2={60 + 1608 * lineProg}
y2="60"
stroke={COLORS.white}
strokeWidth="3"
/>
<circle cx="60" cy="60" r="8" fill={COLORS.white} />
<circle
cx={60 + 1608 * lineProg}
cy="60"
r="8"
fill={COLORS.official}
opacity={lineProg > 0.05 ? 1 : 0}
/>
<text
x="60"
y="104"
fill={COLORS.muted}
fontFamily={FONTS.display}
fontSize="26"
textAnchor="start"
>
1998 · OCARINA OF TIME (22 REVIEWS)
</text>
<text
x="1668"
y="104"
fill={COLORS.white}
fontFamily={FONTS.display}
fontSize="26"
textAnchor="end"
opacity={easeOutProgress(frame, 42, 18)}
>
NOV 18–20, 2026 · GTA 6 (~150 REVIEWS)
</text>
</svg>
</div>

{/* Two Primary Counters */}
<div
style={{
position: 'absolute',
top: 410,
left: 96,
right: 96,
display: 'flex',
gap: 44,
}}
>
<div
style={glassStyle({
flex: 1,
padding: '40px 44px',
opacity: clamp01(card1Scale),
transform: `translateY(${(1 - clamp01(card1Scale)) * 28}px)`,
display: 'flex',
flexDirection: 'column',
justifyContent: 'space-between',
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 21, color: COLORS.muted, fontWeight: 500 }}>
Metacritic Score (PS5 · ~150 Reviews)
</span>
<Tag kind="OFFICIAL" />
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 80,
fontWeight: 700,
color: COLORS.white,
whiteSpace: 'nowrap',
fontVariantNumeric: 'tabular-nums',
margin: '24px 0 18px',
}}
>
{scoreVal}
<span style={{ fontSize: 40, color: COLORS.faint }}> / 100</span>
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 19, color: COLORS.muted }}>
Ties all-time Metacritic record set in 1998
</div>
</div>

<div
style={glassStyle({
flex: 1,
padding: '40px 44px',
borderColor: `${COLORS.official}66`,
opacity: clamp01(card2Scale),
transform: `translateY(${(1 - clamp01(card2Scale)) * 28}px)`,
display: 'flex',
flexDirection: 'column',
justifyContent: 'space-between',
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 21, color: COLORS.muted, fontWeight: 500 }}>
Day-One Worldwide Retail Sales
</span>
<Tag kind="OFFICIAL COMPANY ESTIMATE" />
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 80,
fontWeight: 700,
color: COLORS.official,
whiteSpace: 'nowrap',
fontVariantNumeric: 'tabular-nums',
margin: '20px 0 8px',
}}
>
${revVal}B
</div>
<div
style={{
fontFamily: FONTS.body,
fontSize: 21,
fontWeight: 600,
color: COLORS.white,
marginBottom: 10,
whiteSpace: 'nowrap',
}}
>
32.5M units before release
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 17, color: COLORS.muted, lineHeight: 1.4 }}>
Take-Two / Rockstar, 20 Nov 2026 - company estimate through end of 19 Nov
</div>
</div>
</div>
</AbsoluteFill>
);
};

const SceneHookThreeCards: React.FC = () => {
const frame = useCurrentFrame();
const cards: Array<{
title: string;
value: string;
sub: string;
kind: TagKind;
tagLabel?: string;
color: string;
}> = [
{
title: 'Metacritic PS5',
value: '99',
sub: '~150 reviews · 100% positive',
kind: 'OFFICIAL',
color: COLORS.official,
},
{
title: 'Production Budget',
value: '$1B-$1.5B',
sub: 'Analysts via Business Insider',
kind: 'ESTIMATE',
tagLabel: 'ESTIMATE (ANALYSTS)',
color: COLORS.estimate,
},
{
title: 'Day One',
value: '$3.79B',
sub: '32.5M units before release',
kind: 'OFFICIAL COMPANY ESTIMATE',
color: COLORS.official,
},
];

const brandOp = easeOutProgress(frame, 80, 30);

return (
<AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', padding: '0 96px' }}>
<div style={{ display: 'flex', gap: 36, width: '100%' }}>
{cards.map((c, idx) => {
const prog = spring({
frame: frame - idx * 14,
fps: FPS,
config: { damping: 18, stiffness: 85 },
});
return (
<div
key={c.title}
style={glassStyle({
flex: 1,
padding: '40px 34px',
opacity: clamp01(prog),
transform: `translateY(${(1 - clamp01(prog)) * 36}px)`,
display: 'flex',
flexDirection: 'column',
justifyContent: 'space-between',
minHeight: 340,
})}
>
<div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start' }}>
<span style={{ fontFamily: FONTS.body, fontSize: 21, color: COLORS.muted, fontWeight: 500 }}>
{c.title}
</span>
<Tag kind={c.kind} label={c.tagLabel} />
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 64,
fontWeight: 700,
color: c.color,
whiteSpace: 'nowrap',
margin: '26px 0',
}}
>
{c.value}
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 19, color: COLORS.muted }}>{c.sub}</div>
</div>
);
})}
</div>

<div
style={{
marginTop: 72,
textAlign: 'center',
opacity: brandOp,
transform: `translateY(${(1 - brandOp) * 16}px)`,
}}
>
<div
style={{
fontFamily: FONTS.display,
fontSize: 34,
letterSpacing: '0.26em',
color: COLORS.white,
fontWeight: 600,
}}
>
ORBIS REPORT
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.faint, marginTop: 10 }}>
WHY A 99 SCORE, A $1B+ BUDGET & A $3.79B DAY ONE ARE HARDER THAN THEY LOOK
</div>
</div>
</AbsoluteFill>
);
};

// ============================================================================
// CHAPTER 1: WHAT A 99 SCORE ACTUALLY MEANS
// ============================================================================

const SceneCh1WeightedMeter: React.FC = () => {
const frame = useCurrentFrame();
const barProg = easeOutProgress(frame, 12, 48);
const dropProg = spring({ frame: frame - 85, fps: FPS, config: { damping: 14, stiffness: 80 } });
const weightedX = 120 + 1360 * (0.99 * barProg);
const lowMarkerX = 120 + 1360 * 0.85;
const lowMarkerY = interpolate(clamp01(dropProg), [0, 1], [-80, 0]);

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 01 // METACRITIC MECHANICS" title="Why Holding a 99 Average Is Mathematically Rare" />

<div
style={glassStyle({
position: 'absolute',
top: 260,
left: 96,
right: 96,
padding: '56px 64px',
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 36 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 24, color: COLORS.white, fontWeight: 500 }}>
Metacritic 100-Point Weighted Average Scale
</span>
<Tag kind="OFFICIAL" label="OFFICIAL SCALE: 99 / 100" />
</div>

<svg width="1600" height="320" viewBox="0 0 1600 320">
<rect x="120" y="150" width="1360" height="22" rx="11" fill="rgba(255,255,255,0.12)" />
<rect
x="120"
y="150"
width={1360 * 0.99 * barProg}
height="22"
rx="11"
fill={COLORS.official}
/>

{[0, 25, 50, 75, 90, 100].map((t) => {
const x = 120 + (1360 * t) / 100;
return (
<g key={t}>
<line x1={x} y1="184" x2={x} y2="198" stroke={COLORS.faint} strokeWidth="2" />
<text
x={x}
y="226"
fill={COLORS.muted}
fontFamily={FONTS.body}
fontSize="18"
textAnchor="middle"
>
{t}
</text>
</g>
);
})}

<g opacity={barProg > 0.1 ? 1 : 0}>
<line x1={weightedX} y1="78" x2={weightedX} y2="150" stroke={COLORS.official} strokeWidth="3" />
<circle cx={weightedX} cy="161" r="10" fill={COLORS.white} stroke={COLORS.official} strokeWidth="4" />
<text
x={weightedX - 10}
y="58"
fill={COLORS.official}
fontFamily={FONTS.display}
fontSize="44"
fontWeight="700"
textAnchor="end"
>
{Math.round(99 * barProg)}
</text>
</g>

<g transform={`translate(0, ${lowMarkerY})`} opacity={clamp01(dropProg)}>
<line
x1={lowMarkerX}
y1="172"
x2={lowMarkerX}
y2="255"
stroke={COLORS.estimate}
strokeWidth="2.5"
strokeDasharray="6 6"
/>
<circle cx={lowMarkerX} cy="161" r="7" fill={COLORS.estimate} />
<rect
x={lowMarkerX - 165}
y="258"
width="330"
height="46"
rx="10"
fill="rgba(255,209,102,0.16)"
stroke={COLORS.estimate}
strokeWidth="1"
/>
<text
x={lowMarkerX}
y="287"
fill={COLORS.estimate}
fontFamily={FONTS.body}
fontSize="18"
fontWeight="600"
textAnchor="middle"
>
Single 80–90 Score Pulls Down Avg
</text>
</g>
</svg>

<div
style={{
marginTop: 20,
fontFamily: FONTS.body,
fontSize: 21,
color: COLORS.muted,
lineHeight: 1.5,
}}
>
Holding a 99 across ~150 weighted reviews requires near-universal 100s to offset even a handful of 80–90 scores.
</div>
</div>
</AbsoluteFill>
);
};

const SceneCh1Aggregators: React.FC = () => {
const frame = useCurrentFrame();
const leftProg = spring({ frame: frame - 10, fps: FPS, config: { damping: 18, stiffness: 85 } });
const rightProg = spring({ frame: frame - 35, fps: FPS, config: { damping: 18, stiffness: 85 } });
const ps5Num = Math.round(easeOutProgress(frame, 15, 40) * 99);
const xboxNum = Math.round(easeOutProgress(frame, 30, 40) * 99);
const ocNum = Math.round(easeOutProgress(frame, 45, 40) * 99);

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 01 // AGGREGATOR CONSENSUS" title="November 18, 2026: Official Review Scores" />

<div
style={{
position: 'absolute',
top: 250,
left: 96,
right: 96,
display: 'flex',
gap: 44,
}}
>
<div
style={glassStyle({
flex: 1,
padding: '44px 48px',
opacity: clamp01(leftProg),
transform: `translateY(${(1 - clamp01(leftProg)) * 28}px)`,
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
<span style={{ fontFamily: FONTS.display, fontSize: 32, color: COLORS.white }}>Metacritic</span>
<Tag kind="OFFICIAL" />
</div>

<div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
<div
style={{
padding: '28px 32px',
borderRadius: 16,
background: 'rgba(255,255,255,0.06)',
border: `1px solid ${COLORS.hairline}`,
display: 'flex',
justifyContent: 'space-between',
alignItems: 'center',
}}
>
<div>
<div style={{ fontFamily: FONTS.body, fontSize: 22, color: COLORS.white, fontWeight: 600 }}>
PlayStation 5
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.muted, marginTop: 6 }}>
~150 reviews · 100% positive
</div>
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 78,
fontWeight: 700,
color: COLORS.official,
whiteSpace: 'nowrap',
}}
>
{ps5Num}
</div>
</div>

<div
style={{
padding: '28px 32px',
borderRadius: 16,
background: 'rgba(255,255,255,0.06)',
border: `1px solid ${COLORS.hairline}`,
display: 'flex',
justifyContent: 'space-between',
alignItems: 'center',
}}
>
<div>
<div style={{ fontFamily: FONTS.body, fontSize: 22, color: COLORS.white, fontWeight: 600 }}>
Xbox Series X|S
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.muted, marginTop: 6 }}>
14 reviews · smaller sample pool
</div>
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 78,
fontWeight: 700,
color: COLORS.official,
whiteSpace: 'nowrap',
}}
>
{xboxNum}
</div>
</div>
</div>
</div>

<div
style={glassStyle({
flex: 1,
padding: '44px 48px',
opacity: clamp01(rightProg),
transform: `translateY(${(1 - clamp01(rightProg)) * 28}px)`,
display: 'flex',
flexDirection: 'column',
justifyContent: 'space-between',
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
<span style={{ fontFamily: FONTS.display, fontSize: 32, color: COLORS.white }}>OpenCritic</span>
<Tag kind="OFFICIAL" />
</div>

<div style={{ display: 'flex', alignItems: 'baseline', gap: 24, margin: '24px 0' }}>
<div
style={{
fontFamily: FONTS.display,
fontSize: 84,
fontWeight: 700,
color: COLORS.official,
whiteSpace: 'nowrap',
}}
>
~{ocNum}
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 22, color: COLORS.muted }}>
Top Critic Average
</div>
</div>

<div style={{ display: 'flex', gap: 24 }}>
<div
style={{
flex: 1,
padding: '22px 24px',
borderRadius: 14,
background: 'rgba(255,255,255,0.06)',
border: `1px solid ${COLORS.hairline}`,
}}
>
<div style={{ fontFamily: FONTS.body, fontSize: 16, color: COLORS.faint, textTransform: 'uppercase' }}>
Tracked Reviews
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 48,
color: COLORS.white,
whiteSpace: 'nowrap',
marginTop: 6,
}}
>
89
</div>
</div>
<div
style={{
flex: 1,
padding: '22px 24px',
borderRadius: 14,
background: 'rgba(255,255,255,0.06)',
border: `1px solid ${COLORS.hairline}`,
}}
>
<div style={{ fontFamily: FONTS.body, fontSize: 16, color: COLORS.faint, textTransform: 'uppercase' }}>
Critics Recommend
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 48,
color: COLORS.official,
whiteSpace: 'nowrap',
marginTop: 6,
}}
>
99%
</div>
</div>
</div>
</div>
</div>
</AbsoluteFill>
);
};

const SceneCh1Outlets: React.FC = () => {
const frame = useCurrentFrame();
const outlets = [
{ name: 'IGN', score: '10 / 10' },
{ name: 'GameSpot', score: '10 / 10' },
{ name: 'Forbes', score: '10 / 10' },
{ name: 'Game Informer', score: '10 / 10' },
{ name: 'Eurogamer', score: '5 / 5 Stars' },
{ name: 'VGC', score: '5 / 5 Stars' },
{ name: 'GamesRadar+', score: '5 / 5 Stars' },
];

const noteOp = easeOutProgress(frame, 85, 25);

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 01 // MAJOR PUBLICATIONS" title="Near-Unanimous Top Marks" />

<div
style={{
position: 'absolute',
top: 250,
left: 96,
right: 96,
display: 'grid',
gridTemplateColumns: 'repeat(4, 1fr)',
gap: 24,
}}
>
{outlets.map((o, idx) => {
const p = spring({ frame: frame - idx * 8, fps: FPS, config: { damping: 18, stiffness: 95 } });
return (
<div
key={o.name}
style={glassStyle({
padding: '32px 28px',
opacity: clamp01(p),
transform: `translateY(${(1 - clamp01(p)) * 22}px)`,
display: 'flex',
flexDirection: 'column',
justifyContent: 'space-between',
minHeight: 190,
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
<span style={{ fontFamily: FONTS.body, fontSize: 22, fontWeight: 600, color: COLORS.white }}>
{o.name}
</span>
<Tag kind="OFFICIAL" />
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 46,
fontWeight: 700,
color: COLORS.official,
whiteSpace: 'nowrap',
marginTop: 20,
}}
>
{o.score}
</div>
</div>
);
})}

<div
style={glassStyle({
padding: '32px 28px',
opacity: noteOp,
borderColor: 'rgba(255,209,102,0.45)',
display: 'flex',
flexDirection: 'column',
justifyContent: 'space-between',
minHeight: 190,
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
<span style={{ fontFamily: FONTS.body, fontSize: 20, fontWeight: 600, color: COLORS.muted }}>
Lowest Reported
</span>
<Tag kind="ESTIMATE" label="SOURCES DIFFER" />
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 46,
fontWeight: 700,
color: COLORS.estimate,
whiteSpace: 'nowrap',
marginTop: 20,
}}
>
80–90
</div>
</div>
</div>
</AbsoluteFill>
);
};

const SceneCh1ScaleComparison: React.FC = () => {
const frame = useCurrentFrame();
const bar1H = easeOutProgress(frame, 15, 45) * 410;
const bar2H = easeOutProgress(frame, 45, 55) * 410;
const segCount = 50; // 3 columns x 50 slices = 150 reviews visual density

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 01 // HISTORICAL CONTEXT" title="22 Reviews vs. ~150 Reviews: Same 99, Different Scale" />

<div
style={glassStyle({
position: 'absolute',
top: 235,
left: 96,
right: 96,
height: 720,
padding: '44px 64px',
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 22, color: COLORS.muted }}>
Metacritic internal ranking lists GTA 6 #1 and Ocarina of Time #2
</span>
<Tag kind="OFFICIAL" label="OFFICIAL METACRITIC SCORES" />
</div>

<svg width="1600" height="580" viewBox="0 0 1600 580">
<line x1="80" y1="490" x2="1520" y2="490" stroke={COLORS.hairline} strokeWidth="2" />
<line x1="80" y1="80" x2="1520" y2="80" stroke={COLORS.official} strokeWidth="1.5" strokeDasharray="8 8" opacity="0.6" />
<text x="80" y="64" fill={COLORS.official} fontFamily={FONTS.display} fontSize="22">
99 / 100 RECORD LINE
</text>

{/* 1998 Bar: 22 reviews */}
<rect
x="335"
y={490 - bar1H}
width="100"
height={bar1H}
rx="8"
fill="rgba(255,255,255,0.22)"
stroke={COLORS.white}
strokeWidth="2"
/>
<text x="385" y={466 - bar1H} fill={COLORS.white} fontFamily={FONTS.display} fontSize="38" textAnchor="middle">
#2 · 99
</text>
<text x="385" y="530" fill={COLORS.white} fontFamily={FONTS.display} fontSize="26" textAnchor="middle">
1998 · Ocarina of Time
</text>
<text x="385" y="560" fill={COLORS.muted} fontFamily={FONTS.body} fontSize="19" textAnchor="middle">
22 critic reviews (Metacritic launched 2001)
</text>

{/* 2026 Bar: ~150 reviews */}
<g>
{Array.from({ length: segCount }).map((_, i) => {
const sliceH = 410 / segCount;
const y = 490 - (i + 1) * sliceH;
const visible = (i + 1) * sliceH <= bar2H;
return (
<g key={i} opacity={visible ? 0.92 : 0}>
<rect x="860" y={y + 1} width="136" height={sliceH - 2} rx="2" fill={COLORS.official} />
<rect x="1002" y={y + 1} width="136" height={sliceH - 2} rx="2" fill={COLORS.official} />
<rect x="1144" y={y + 1} width="136" height={sliceH - 2} rx="2" fill={COLORS.official} />
</g>
);
})}
<text x="1070" y={466 - bar2H} fill={COLORS.official} fontFamily={FONTS.display} fontSize="38" textAnchor="middle">
#1 · 99
</text>
<text x="1070" y="530" fill={COLORS.white} fontFamily={FONTS.display} fontSize="26" textAnchor="middle">
2026 · Grand Theft Auto 6 (PS5)
</text>
<text x="1070" y="560" fill={COLORS.official} fontFamily={FONTS.body} fontSize="19" textAnchor="middle">
~150 independent modern reviews (100% positive)
</text>
</g>
</svg>
</div>
</AbsoluteFill>
);
};

const SceneCh1Embargo: React.FC = () => {
const frame = useCurrentFrame();
const curveProg = easeOutProgress(frame, 18, 65);
const dashLen = 1800;

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 01 // EMBARGO WINDOW" title="Synchronized Acclaim Before Launch" />

<div
style={glassStyle({
position: 'absolute',
top: 250,
left: 96,
right: 96,
padding: '48px 64px',
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 22, color: COLORS.muted }}>
Coverage compressed between November 18 embargo lift and November 19 launch
</span>
<Tag kind="OFFICIAL" label="OFFICIAL LAUNCH DATES" />
</div>

<svg width="1600" height="440" viewBox="0 0 1600 440">
<line x1="100" y1="350" x2="1500" y2="350" stroke={COLORS.hairline} strokeWidth="2" />

<path
d="M 100 350 C 320 350, 420 95, 760 95 C 1100 95, 1220 350, 1500 350"
fill="none"
stroke={COLORS.official}
strokeWidth="5"
strokeDasharray={dashLen}
strokeDashoffset={dashLen * (1 - curveProg)}
/>

<line x1="460" y1="80" x2="460" y2="350" stroke={COLORS.white} strokeWidth="2" strokeDasharray="6 6" />
<circle cx="460" cy="350" r="8" fill={COLORS.white} />
<text x="460" y="392" fill={COLORS.white} fontFamily={FONTS.display} fontSize="26" textAnchor="middle">
NOV 18, 2026
</text>
<text x="460" y="422" fill={COLORS.muted} fontFamily={FONTS.body} fontSize="18" textAnchor="middle">
Review Embargo Lifts
</text>

<line x1="1060" y1="80" x2="1060" y2="350" stroke={COLORS.official} strokeWidth="2" strokeDasharray="6 6" />
<circle cx="1060" cy="350" r="8" fill={COLORS.official} />
<text x="1060" y="392" fill={COLORS.official} fontFamily={FONTS.display} fontSize="26" textAnchor="middle">
NOV 19, 2026
</text>
<text x="1060" y="422" fill={COLORS.muted} fontFamily={FONTS.body} fontSize="18" textAnchor="middle">
Global Launch
</text>

<g opacity={easeOutProgress(frame, 60, 20)}>
<rect
x="600"
y="26"
width="320"
height="44"
rx="10"
fill="rgba(110,231,168,0.14)"
stroke={COLORS.official}
strokeWidth="1"
/>
<text x="760" y="54" fill={COLORS.official} fontFamily={FONTS.body} fontSize="17" fontWeight="600" textAnchor="middle">
Synchronized Review Wave
</text>
</g>
</svg>
</div>
</AbsoluteFill>
);
};

// ============================================================================
// CHAPTER 2: THE ANATOMY OF A BILLION-DOLLAR BUDGET
// ============================================================================

const SceneCh2Quote: React.FC = () => {
const frame = useCurrentFrame();
const quoteProg = spring({ frame: frame - 10, fps: FPS, config: { damping: 18, stiffness: 80 } });
const barProg = easeOutProgress(frame, 55, 35);

return (
<AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', padding: '0 160px' }}>
<ChapterHeader eyebrow="CHAPTER 02 // THE UNDISCLOSED COST" title="What Take-Two Has Officially Confirmed" />

<div
style={glassStyle({
padding: '64px 72px',
marginTop: 80,
opacity: clamp01(quoteProg),
transform: `translateY(${(1 - clamp01(quoteProg)) * 28}px)`,
})}
>
<div style={{ marginBottom: 28 }}>
<Tag kind="OFFICIAL" label="OFFICIAL STATEMENT" size="md" />
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 78,
fontWeight: 600,
color: COLORS.white,
lineHeight: 1.15,
whiteSpace: 'nowrap',
}}
>
“It was expensive.”
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 24, color: COLORS.muted, marginTop: 22 }}>
— Strauss Zelnick, CEO, Take-Two Interactive
</div>

<div
style={{
marginTop: 48,
padding: '24px 32px',
borderRadius: 14,
background: 'rgba(255,255,255,0.06)',
border: `1px solid ${COLORS.hairline}`,
display: 'flex',
justifyContent: 'space-between',
alignItems: 'center',
opacity: barProg,
}}
>
<span style={{ fontFamily: FONTS.body, fontSize: 20, letterSpacing: '0.14em', color: COLORS.muted }}>
OFFICIAL BUDGET: UNDISCLOSED
</span>
<Tag kind="ESTIMATE" label="NO OFFICIAL FIGURE" />
</div>
</div>
</AbsoluteFill>
);
};

const SceneCh2BudgetRange: React.FC = () => {
const frame = useCurrentFrame();
const bar1 = easeOutProgress(frame, 18, 45);
const bar2 = easeOutProgress(frame, 55, 45);

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 02 // BUDGET ESTIMATES & FILINGS" title="What Analysts and UK Filings Show" />

<div
style={glassStyle({
position: 'absolute',
top: 245,
left: 96,
right: 96,
padding: '52px 64px',
})}
>
{/* Row 1: Business Insider Analysts */}
<div style={{ marginBottom: 56 }}>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 23, color: COLORS.white, fontWeight: 600 }}>
GTA 6 Production Budget (Analysts via Business Insider)
</span>
<div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
<span
style={{
fontFamily: FONTS.display,
fontSize: 42,
color: COLORS.estimate,
whiteSpace: 'nowrap',
}}
>
$1.0B–$1.5B
</span>
<Tag kind="ESTIMATE" />
</div>
</div>
<div
style={{
height: 32,
borderRadius: 16,
background: 'rgba(255,255,255,0.08)',
position: 'relative',
overflow: 'hidden',
}}
>
<div
style={{
position: 'absolute',
left: '33%',
width: `${17 * bar1}%`,
height: '100%',
borderRadius: 16,
background: COLORS.estimate,
}}
/>
</div>
<div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontFamily: FONTS.body, fontSize: 16, color: COLORS.faint }}>
<span>$0</span>
<span>$1.0B</span>
<span>$2.0B</span>
<span>$3.0B</span>
</div>
</div>

{/* Row 2: Rockstar North UK Staff Costs */}
<div>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
<div>
<div style={{ fontFamily: FONTS.body, fontSize: 23, color: COLORS.white, fontWeight: 600 }}>
Rockstar North Staff Costs (UK Filings, 2019–2025)
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 17, color: COLORS.muted, marginTop: 4 }}>
Multi-project, single studio — not a standalone GTA 6 budget
</div>
</div>
<div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
<span
style={{
fontFamily: FONTS.display,
fontSize: 40,
color: COLORS.official,
whiteSpace: 'nowrap',
}}
>
~GBP 2.1B / ~$2.7B
</span>
<Tag kind="OFFICIAL FILING" />
</div>
</div>
<div
style={{
height: 32,
borderRadius: 16,
background: 'rgba(255,255,255,0.08)',
position: 'relative',
overflow: 'hidden',
marginTop: 14,
}}
>
<div
style={{
width: `${90 * bar2}%`,
height: '100%',
borderRadius: 16,
background: 'repeating-linear-gradient(45deg, rgba(110,231,168,0.55), rgba(110,231,168,0.55) 14px, rgba(110,231,168,0.22) 14px, rgba(110,231,168,0.22) 28px)',
border: `1px solid ${COLORS.official}`,
}}
/>
</div>
</div>
</div>
</AbsoluteFill>
);
};

const SceneCh2FlowDiagram: React.FC = () => {
const frame = useCurrentFrame();
const nodes = [
{ label: 'Multi-Year Payroll', desc: 'Compounding global studio salaries' },
{ label: 'Engine & R&D', desc: 'Proprietary physics, AI & lighting' },
{ label: 'Asset Production', desc: 'Dense worlds, NPCs & voice work' },
{ label: 'Global Marketing', desc: 'Worldwide launch campaigns' },
];
const lineProg = easeOutProgress(frame, 18, 40);

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 02 // INDUSTRY ANALYSIS" title="Where a Modern AAA Budget Goes" />

<div style={{ position: 'absolute', top: 240, left: 96, right: 96 }}>
<div style={{ display: 'flex', justifyContent: 'center' }}>
<div style={glassStyle({ padding: '24px 44px', display: 'flex', alignItems: 'center', gap: 20 })}>
<span style={{ fontFamily: FONTS.display, fontSize: 36, color: COLORS.estimate, whiteSpace: 'nowrap' }}>
$1B–$1.5B Capital Pool
</span>
<Tag kind="ESTIMATE" />
</div>
</div>

<svg width="1728" height="120" viewBox="0 0 1728 120" style={{ display: 'block' }}>
{[216, 648, 1080, 1512].map((x) => (
<path
key={x}
d={`M 864 0 L 864 56 L ${x} 56 L ${x} 120`}
fill="none"
stroke={COLORS.glassBorder}
strokeWidth="2.5"
strokeDasharray="1000"
strokeDashoffset={1000 * (1 - lineProg)}
/>
))}
</svg>

<div style={{ display: 'flex', gap: 28 }}>
{nodes.map((n, idx) => {
const p = spring({ frame: frame - 30 - idx * 10, fps: FPS, config: { damping: 18, stiffness: 85 } });
return (
<div
key={n.label}
style={glassStyle({
flex: 1,
padding: '36px 28px',
opacity: clamp01(p),
transform: `translateY(${(1 - clamp01(p)) * 24}px)`,
})}
>
<div style={{ fontFamily: FONTS.display, fontSize: 28, color: COLORS.white, marginBottom: 14 }}>
{n.label}
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 19, color: COLORS.muted, lineHeight: 1.45 }}>
{n.desc}
</div>
</div>
);
})}
</div>
</div>
</AbsoluteFill>
);
};

const SceneCh2PayrollCurve: React.FC = () => {
const frame = useCurrentFrame();
const prog = easeOutProgress(frame, 15, 70);
const pathLen = 1600;
const staffCount = Math.round(2441 + prog * (4711 - 2441));

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 02 // TIME & HEADCOUNT" title="~8 Years of Expanding Global Payroll" />

<div
style={glassStyle({
position: 'absolute',
top: 245,
left: 96,
right: 96,
padding: '44px 64px',
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 22, color: COLORS.muted }}>
Rockstar workforce growth across 12 global offices (post-RDR2 cycle)
</span>
<div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
<span style={{ fontFamily: FONTS.display, fontSize: 34, color: COLORS.estimate, whiteSpace: 'nowrap' }}>
~{staffCount.toLocaleString()} Staff
</span>
<Tag kind="ESTIMATE" />
</div>
</div>

<svg width="1600" height="450" viewBox="0 0 1600 450">
{[100, 200, 300, 390].map((y) => (
<line key={y} x1="100" y1={y} x2="1500" y2={y} stroke={COLORS.hairline} strokeWidth="1" />
))}
<line x1="100" y1="390" x2="1500" y2="390" stroke={COLORS.white} strokeWidth="2" />
<line x1="100" y1="60" x2="100" y2="390" stroke={COLORS.white} strokeWidth="2" />

<path
d="M 100 280 C 480 265, 920 190, 1480 96"
fill="none"
stroke={COLORS.estimate}
strokeWidth="5"
strokeDasharray={pathLen}
strokeDashoffset={pathLen * (1 - prog)}
/>

<circle cx="100" cy="280" r="8" fill={COLORS.white} />
<text x="120" y="264" fill={COLORS.white} fontFamily={FONTS.display} fontSize="24">
~2,441 (2018)
</text>

<circle cx="1480" cy="96" r="8" fill={COLORS.estimate} opacity={prog > 0.9 ? 1 : 0} />
<text
x="1460"
y="78"
fill={COLORS.estimate}
fontFamily={FONTS.display}
fontSize="26"
textAnchor="end"
opacity={prog > 0.85 ? 1 : 0}
>
~4,711 ACROSS 12 OFFICES (2026)
</text>

<text x="100" y="428" fill={COLORS.muted} fontFamily={FONTS.body} fontSize="18">
2018 · POST-RDR2
</text>
<text x="790" y="428" fill={COLORS.muted} fontFamily={FONTS.body} fontSize="18" textAnchor="middle">
~8-YEAR DEVELOPMENT CYCLE
</text>
<text x="1480" y="428" fill={COLORS.white} fontFamily={FONTS.body} fontSize="18" textAnchor="end">
2026 · LAUNCH
</text>
</svg>
</div>
</AbsoluteFill>
);
};

const SceneCh2IconGrid: React.FC = () => {
const frame = useCurrentFrame();
const items = [
{
title: 'Engine & Physics',
desc: 'Custom traffic systems, NPC routines, and lighting pipelines.',
icon: (
<svg width="48" height="48" viewBox="0 0 48 48" fill="none">
<circle cx="24" cy="24" r="10" stroke={COLORS.white} strokeWidth="2.5" />
<circle cx="24" cy="24" r="20" stroke={COLORS.estimate} strokeWidth="2" strokeDasharray="6 6" />
</svg>
),
},
{
title: 'Asset Density',
desc: 'City-scale environments built for current-gen hardware.',
icon: (
<svg width="48" height="48" viewBox="0 0 48 48" fill="none">
<rect x="6" y="22" width="10" height="20" stroke={COLORS.white} strokeWidth="2.5" />
<rect x="19" y="10" width="10" height="32" stroke={COLORS.estimate} strokeWidth="2.5" />
<rect x="32" y="16" width="10" height="26" stroke={COLORS.white} strokeWidth="2.5" />
</svg>
),
},
{
title: 'QA & Localization',
desc: 'Global language adaptation, voice talent, and music licensing.',
icon: (
<svg width="48" height="48" viewBox="0 0 48 48" fill="none">
<circle cx="24" cy="24" r="18" stroke={COLORS.white} strokeWidth="2.5" />
<ellipse cx="24" cy="24" rx="8" ry="18" stroke={COLORS.estimate} strokeWidth="2" />
<line x1="6" y1="24" x2="42" y2="24" stroke={COLORS.white} strokeWidth="2" />
</svg>
),
},
{
title: 'Global Marketing',
desc: 'Marketing spend is undisclosed by Take-Two — a separate layer of capital.',
icon: (
<svg width="48" height="48" viewBox="0 0 48 48" fill="none">
<path d="M8 34 L18 22 L28 28 L40 12" stroke={COLORS.estimate} strokeWidth="3" strokeLinecap="round" />
<circle cx="40" cy="12" r="4" fill={COLORS.white} />
</svg>
),
},
];

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 02 // COST DRIVERS" title="Four Pillars of Modern AAA Production" />

<div
style={{
position: 'absolute',
top: 250,
left: 96,
right: 96,
display: 'grid',
gridTemplateColumns: '1fr 1fr',
gap: 32,
}}
>
{items.map((item, idx) => {
const p = spring({ frame: frame - idx * 14, fps: FPS, config: { damping: 18, stiffness: 85 } });
return (
<div
key={item.title}
style={glassStyle({
padding: '44px 48px',
opacity: clamp01(p),
transform: `translateY(${(1 - clamp01(p)) * 24}px)`,
display: 'flex',
gap: 28,
alignItems: 'flex-start',
})}
>
<div
style={{
width: 80,
height: 80,
borderRadius: 16,
background: 'rgba(255,255,255,0.08)',
display: 'flex',
alignItems: 'center',
justifyContent: 'center',
flexShrink: 0,
}}
>
{item.icon}
</div>
<div>
<div style={{ fontFamily: FONTS.display, fontSize: 32, color: COLORS.white, marginBottom: 10 }}>
{item.title}
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 21, color: COLORS.muted, lineHeight: 1.45 }}>
{item.desc}
</div>
</div>
</div>
);
})}
</div>
</AbsoluteFill>
);
};

const SceneCh2BalanceScale: React.FC = () => {
const frame = useCurrentFrame();
const tilt = interpolate(easeOutProgress(frame, 15, 50), [0, 1], [-8, 0]);
const pillProg = spring({ frame: frame - 180, fps: FPS, config: { damping: 16, stiffness: 90 } });

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 02 // RISK PROFILE" title="When a Normal Hit Is No Longer Enough" />

<div
style={glassStyle({
position: 'absolute',
top: 240,
left: 96,
right: 96,
height: 600,
padding: '40px 64px',
display: 'flex',
alignItems: 'center',
justifyContent: 'center',
})}
>
<svg width="1400" height="480" viewBox="0 0 1400 480">
<polygon points="700,320 660,410 740,410" fill="rgba(255,255,255,0.22)" stroke={COLORS.white} strokeWidth="2" />
<line x1="540" y1="410" x2="860" y2="410" stroke={COLORS.white} strokeWidth="3" />

<g transform={`rotate(${tilt} 700 320)`}>
<line x1="240" y1="320" x2="1160" y2="320" stroke={COLORS.white} strokeWidth="4" />

<rect
x="220"
y="165"
width="340"
height="140"
rx="16"
fill="rgba(255,209,102,0.16)"
stroke={COLORS.estimate}
strokeWidth="2.5"
/>
<text x="390" y="232" fill={COLORS.estimate} fontFamily={FONTS.display} fontSize="46" fontWeight="700" textAnchor="middle">
$1B–$1.5B
</text>
<text x="390" y="274" fill={COLORS.white} fontFamily={FONTS.body} fontSize="18" textAnchor="middle">
ESTIMATED CAPITAL COMMITMENT
</text>

<g transform="translate(860, 120)">
<rect x="20" y="120" width="52" height="65" rx="6" fill="rgba(110,231,168,0.45)" />
<rect x="92" y="80" width="52" height="105" rx="6" fill="rgba(110,231,168,0.7)" />
<rect x="164" y="25" width="52" height="160" rx="6" fill={COLORS.official} />
<text x="118" y="-8" fill={COLORS.official} fontFamily={FONTS.body} fontSize="18" fontWeight="600" textAnchor="middle">
REQUIRED COMMERCIAL RETURN
</text>
</g>
</g>
</svg>
</div>

{/* [PILL: SUBSCRIBE] */}
<div
style={{
position: 'absolute',
bottom: 56,
right: 96,
display: 'none',
opacity: clamp01(pillProg),
transform: `translateY(${(1 - clamp01(pillProg)) * 28}px)`,
}}
>
<div
style={glassStyle({
padding: '16px 30px',
borderRadius: 999,
display: 'flex',
alignItems: 'center',
gap: 16,
borderColor: COLORS.white,
})}
>
<span
style={{
width: 10,
height: 10,
borderRadius: '50%',
background: COLORS.official,
}}
/>
<span style={{ fontFamily: FONTS.body, fontSize: 19, fontWeight: 600, color: COLORS.white, letterSpacing: '0.08em' }}>
SUBSCRIBE TO ORBIS REPORT
</span>
</div>
</div>
</AbsoluteFill>
);
};

// ============================================================================
// CHAPTER 3: THE LAUNCH MATHS AND HOW ANALYSTS MODEL IT
// ============================================================================

const SceneCh3Legend: React.FC = () => {
const frame = useCurrentFrame();
const badges: Array<{ kind: TagKind; title: string; desc: string; color: string }> = [
{
kind: 'OFFICIAL',
title: 'Verified Fact',
desc: 'Confirmed directly by publishers, platforms, or aggregators.',
color: COLORS.official,
},
{
kind: 'OFFICIAL COMPANY ESTIMATE',
title: 'Publisher Estimate',
desc: 'Company-reported retail tally — not yet audited GAAP revenue.',
color: COLORS.official,
},
{
kind: 'ESTIMATE',
title: 'Third-Party Model',
desc: 'Modeled externally from storefront charts and telemetry panels.',
color: COLORS.estimate,
},
{
kind: 'PROJECTION',
title: 'Pre-Launch Forecast',
desc: 'Forward-looking scenarios built before release day.',
color: COLORS.projection,
},
];

return (
<AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', padding: '0 96px' }}>
<ChapterHeader eyebrow="CHAPTER 03 // READING THE DATA" title="Four Labels That Separate Fact From Forecast" />

<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 110 }}>
{badges.map((b, idx) => {
const p = spring({ frame: frame - idx * 10, fps: FPS, config: { damping: 18, stiffness: 90 } });
return (
<div
key={b.kind}
style={glassStyle({
padding: '36px 36px',
borderColor: `${b.color}66`,
opacity: clamp01(p),
transform: `translateY(${(1 - clamp01(p)) * 24}px)`,
})}
>
<Tag kind={b.kind} size="md" />
<div style={{ fontFamily: FONTS.display, fontSize: 30, color: COLORS.white, marginTop: 22, marginBottom: 10 }}>
{b.title}
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 19, color: COLORS.muted, lineHeight: 1.45 }}>
{b.desc}
</div>
</div>
);
})}
</div>
</AbsoluteFill>
);
};

const SceneCh3PreorderTimeline: React.FC = () => {
const frame = useCurrentFrame();
const lineProg = easeOutProgress(frame, 10, 45);
const events: Array<{ date: string; title: string; metric: string; kind: TagKind; color: string }> = [
{
date: 'JUNE 24, 2026',
title: 'Global Digital Pre-Orders Open',
metric: '~$260M Week 1 (Newzoo)',
kind: 'ESTIMATE',
color: COLORS.estimate,
},
{
date: 'AUGUST 2026',
title: 'Extended Gameplay via Netflix',
metric: 'Reported Demand Boost',
kind: 'SINGLE SOURCE',
color: COLORS.estimate,
},
{
date: 'NOVEMBER 19, 2026',
title: 'PS5 & Xbox Series X|S Launch',
metric: '$79.99 Std · $99.99 Ult',
kind: 'OFFICIAL',
color: COLORS.official,
},
];

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 03 // ROAD TO LAUNCH" title="2026 Demand Milestones" />

<div style={{ position: 'absolute', top: 270, left: 96, right: 96 }}>
<svg width="1728" height="80" viewBox="0 0 1728 80">
<line x1="120" y1="40" x2="1608" y2="40" stroke={COLORS.hairline} strokeWidth="2" />
<line x1="120" y1="40" x2={120 + 1488 * lineProg} y2="40" stroke={COLORS.white} strokeWidth="3" />
{[260, 864, 1468].map((x, idx) => (
<circle
key={x}
cx={x}
cy="40"
r="10"
fill={idx === 2 ? COLORS.official : COLORS.estimate}
opacity={lineProg > idx * 0.3 ? 1 : 0}
/>
))}
</svg>

<div style={{ display: 'flex', gap: 36, marginTop: 28 }}>
{events.map((e, idx) => {
const p = spring({ frame: frame - 18 - idx * 20, fps: FPS, config: { damping: 18, stiffness: 85 } });
return (
<div
key={e.date}
style={glassStyle({
flex: 1,
padding: '38px 34px',
opacity: clamp01(p),
transform: `translateY(${(1 - clamp01(p)) * 28}px)`,
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 16, letterSpacing: '0.12em', color: COLORS.muted }}>
{e.date}
</span>
<Tag kind={e.kind} />
</div>
<div style={{ fontFamily: FONTS.display, fontSize: 30, color: COLORS.white, lineHeight: 1.2, marginBottom: 20 }}>
{e.title}
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 22, fontWeight: 600, color: e.color }}>
{e.metric}
</div>
</div>
);
})}
</div>
</div>
</AbsoluteFill>
);
};

const SceneCh3NewzooProjection: React.FC = () => {
const frame = useCurrentFrame();
const cardProg = spring({ frame: frame - 8, fps: FPS, config: { damping: 18, stiffness: 85 } });
const p = easeOutProgress(frame, 18, 50);
const lowB = (p * 3.25).toFixed(2);
const highB = (p * 5.2).toFixed(1);

return (
<AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', padding: '0 120px' }}>
<ChapterHeader eyebrow="CHAPTER 03 // PRE-LAUNCH FORECAST" title="Newzoo Launch-Week Model" />

<div
style={glassStyle({
marginTop: 80,
padding: '56px 64px',
borderColor: `${COLORS.projection}88`,
opacity: clamp01(cardProg),
transform: `translateY(${(1 - clamp01(cardProg)) * 26}px)`,
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 24, color: COLORS.white, fontWeight: 600 }}>
Newzoo Launch-Week Sales Forecast
</span>
<Tag kind="PROJECTION" label="PROJECTION · WEEK ONE" size="md" />
</div>

<div
style={{
fontFamily: FONTS.display,
fontSize: 80,
fontWeight: 700,
color: COLORS.projection,
whiteSpace: 'nowrap',
marginBottom: 40,
}}
>
${lowB}B – ${highB}B
</div>

<div style={{ display: 'flex', gap: 32 }}>
<div
style={{
flex: 1,
padding: '26px 32px',
borderRadius: 14,
background: 'rgba(127,216,255,0.1)',
border: `1px solid ${COLORS.projection}44`,
}}
>
<div style={{ fontFamily: FONTS.body, fontSize: 16, color: COLORS.muted, textTransform: 'uppercase' }}>
Projected Volume
</div>
<div style={{ fontFamily: FONTS.display, fontSize: 48, color: COLORS.white, whiteSpace: 'nowrap', marginTop: 8 }}>
37M – 51M Units
</div>
</div>

<div
style={{
flex: 1,
padding: '26px 32px',
borderRadius: 14,
background: 'rgba(127,216,255,0.1)',
border: `1px solid ${COLORS.projection}44`,
}}
>
<div style={{ fontFamily: FONTS.body, fontSize: 16, color: COLORS.muted, textTransform: 'uppercase' }}>
Assumed Avg. Selling Price
</div>
<div style={{ fontFamily: FONTS.display, fontSize: 48, color: COLORS.projection, whiteSpace: 'nowrap', marginTop: 8 }}>
$88
</div>
</div>
</div>
</div>
</AbsoluteFill>
);
};

const SceneCh3SensorTowerSteps: React.FC = () => {
const frame = useCurrentFrame();
const c1 = spring({ frame: frame - 10, fps: FPS, config: { damping: 18, stiffness: 85 } });
const c2 = spring({ frame: frame - 75, fps: FPS, config: { damping: 18, stiffness: 85 } });
const rev1 = (easeOutProgress(frame, 18, 45) * 1.84).toFixed(2);
const rev2 = (easeOutProgress(frame, 85, 45) * 2.36).toFixed(2);

return (
<AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', padding: '0 96px' }}>
<ChapterHeader eyebrow="CHAPTER 03 // OUTSIDE TRACKERS" title="Sensor Tower: Initial vs. Revised Estimates" />

<div style={{ display: 'flex', alignItems: 'center', gap: 36, marginTop: 80 }}>
<div
style={glassStyle({
flex: 1,
padding: '48px 44px',
borderColor: `${COLORS.estimate}77`,
opacity: clamp01(c1),
transform: `translateY(${(1 - clamp01(c1)) * 24}px)`,
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 26 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 21, color: COLORS.muted, fontWeight: 600 }}>
Sensor Tower · Initial Release-Day
</span>
<Tag kind="ESTIMATE" />
</div>
<div style={{ fontFamily: FONTS.display, fontSize: 78, fontWeight: 700, color: COLORS.estimate, whiteSpace: 'nowrap' }}>
~${rev1}B
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 24, color: COLORS.white, marginTop: 14 }}>
~19M copies estimated
</div>
</div>

<svg width="80" height="48" viewBox="0 0 80 48" style={{ flexShrink: 0, opacity: clamp01(c2) }}>
<line x1="8" y1="24" x2="64" y2="24" stroke={COLORS.estimate} strokeWidth="3" />
<polyline points="52,12 66,24 52,36" fill="none" stroke={COLORS.estimate} strokeWidth="3" />
</svg>

<div
style={glassStyle({
flex: 1,
padding: '48px 44px',
borderColor: `${COLORS.estimate}99`,
opacity: clamp01(c2),
transform: `translateY(${(1 - clamp01(c2)) * 24}px)`,
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 26 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 21, color: COLORS.muted, fontWeight: 600 }}>
Sensor Tower · Revised Estimate
</span>
<Tag kind="ESTIMATE" />
</div>
<div style={{ fontFamily: FONTS.display, fontSize: 78, fontWeight: 700, color: COLORS.estimate, whiteSpace: 'nowrap' }}>
~${rev2}B
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 24, color: COLORS.white, marginTop: 14 }}>
~24.6M copies estimated
</div>
</div>
</div>
</AbsoluteFill>
);
};

const SceneCh3OfficialAnnouncement: React.FC = () => {
const frame = useCurrentFrame();
const cardProg = spring({ frame: frame - 10, fps: FPS, config: { damping: 18, stiffness: 85 } });
const p = easeOutProgress(frame, 18, 55);
const rev = (p * 3.79).toFixed(2);
const units = (p * 32.5).toFixed(1);

return (
<AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', padding: '0 110px' }}>
<ChapterHeader eyebrow="CHAPTER 03 // NOVEMBER 20, 2026" title="Take-Two & Rockstar Official Announcement" />

<div
style={glassStyle({
marginTop: 80,
padding: '52px 60px',
borderColor: `${COLORS.official}99`,
opacity: clamp01(cardProg),
transform: `translateY(${(1 - clamp01(cardProg)) * 26}px)`,
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 34 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 24, color: COLORS.white, fontWeight: 600 }}>
Day-One Worldwide Retail Sales
</span>
<Tag kind="OFFICIAL COMPANY ESTIMATE" size="md" />
</div>

<div style={{ display: 'flex', gap: 48, marginBottom: 36 }}>
<div style={{ flex: 1 }}>
<div style={{ fontFamily: FONTS.body, fontSize: 17, color: COLORS.muted, marginBottom: 10 }}>
WORLDWIDE RETAIL SALES (DAY ONE)
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 82,
fontWeight: 700,
color: COLORS.official,
whiteSpace: 'nowrap',
}}
>
${rev}B
</div>
</div>
<div style={{ width: 1, background: COLORS.hairline }} />
<div style={{ flex: 1 }}>
<div style={{ fontFamily: FONTS.body, fontSize: 17, color: COLORS.muted, marginBottom: 10 }}>
UNITS SOLD BEFORE RELEASE (RECORD)
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 82,
fontWeight: 700,
color: COLORS.white,
whiteSpace: 'nowrap',
}}
>
{units}M
</div>
</div>
</div>

<div
style={{
padding: '20px 28px',
borderRadius: 12,
background: 'rgba(110,231,168,0.1)',
border: `1px solid ${COLORS.official}44`,
fontFamily: FONTS.body,
fontSize: 19,
color: COLORS.muted,
lineHeight: 1.45,
}}
>
Footnote: “based on company estimates through end of day November 19th worldwide.” Not audited GAAP revenue; pre-order inclusion unclear.
</div>
</div>
</AbsoluteFill>
);
};

const SceneCh3LaunchBenchmarks: React.FC = () => {
const frame = useCurrentFrame();
const bars: Array<{
label: string;
sub: string;
val: number;
text: string;
kind: TagKind;
color: string;
delay: number;
}> = [
{
label: 'Sensor Tower (Init.)',
sub: '~19M copies',
val: 1.84,
text: '~$1.84B',
kind: 'ESTIMATE',
color: COLORS.estimate,
delay: 10,
},
{
label: 'Sensor Tower (Rev.)',
sub: '~24.6M copies',
val: 2.36,
text: '~$2.36B',
kind: 'ESTIMATE',
color: COLORS.estimate,
delay: 28,
},
{
label: 'GTA 6 Day One',
sub: '32.5M pre-release',
val: 3.79,
text: '$3.79B',
kind: 'OFFICIAL COMPANY ESTIMATE',
color: COLORS.official,
delay: 48,
},
{
label: 'GTA 5 (2013)',
sub: 'Take-Two Day One',
val: 0.8,
text: '~$800M',
kind: 'OFFICIAL',
color: COLORS.official,
delay: 68,
},
{
label: 'Black Ops II',
sub: 'Pre-2013 Record',
val: 0.5,
text: '$500M',
kind: 'OFFICIAL',
color: COLORS.official,
delay: 82,
},
];
const maxVal = 4.2;
const bandOp = easeOutProgress(frame, 60, 28);

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 03 // TRACKERS VS. OFFICIAL HISTORY" title="Day-One Sales Already Inside Week-One Forecast" />

<div
style={glassStyle({
position: 'absolute',
top: 230,
left: 72,
right: 72,
height: 750,
padding: '36px 48px',
display: 'flex',
flexDirection: 'column',
justifyContent: 'space-between',
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
<span style={{ fontFamily: FONTS.body, fontSize: 21, fontWeight: 600, color: COLORS.estimate }}>
Official figure ran ~60% above the revised tracker estimate
</span>
<Tag kind="PROJECTION" label="BLUE BAND: NEWZOO WEEK-1 PROJECTION ($3.25B–$5.2B)" />
</div>

<div style={{ position: 'relative', height: 500, borderBottom: `2px solid ${COLORS.hairline}` }}>
{/* Translucent Newzoo Week-1 Projection Band ($3.25B+) */}
<div
style={{
position: 'absolute',
top: 0,
left: 0,
right: 0,
height: `${((maxVal - 3.25) / maxVal) * 420}px`,
background: 'rgba(127,216,255,0.12)',
borderBottom: `1.5px dashed ${COLORS.projection}`,
opacity: bandOp,
}}
/>

<div
style={{
position: 'absolute',
inset: 0,
display: 'flex',
alignItems: 'flex-end',
justifyContent: 'space-between',
padding: '0 24px 16px',
}}
>
{bars.map((b) => {
const prog = easeOutProgress(frame, b.delay, 48);
const h = (b.val / maxVal) * 390 * prog;
const shortTag = b.kind === 'OFFICIAL COMPANY ESTIMATE' ? 'OFFICIAL CO. EST.' : b.kind;
return (
<div
key={b.label}
style={{
width: 280,
display: 'flex',
flexDirection: 'column',
alignItems: 'center',
}}
>
<div style={{ marginBottom: 8 }}>
<Tag kind={b.kind} label={shortTag} />
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 40,
fontWeight: 700,
color: b.color,
whiteSpace: 'nowrap',
marginBottom: 10,
}}
>
{b.text}
</div>
<div
style={{
width: 130,
height: h,
borderRadius: '12px 12px 4px 4px',
background: `${b.color}cc`,
border: `1px solid ${b.color}`,
}}
/>
</div>
);
})}
</div>
</div>

<div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 24px' }}>
{bars.map((b) => (
<div key={b.label} style={{ width: 280, textAlign: 'center' }}>
<div style={{ fontFamily: FONTS.body, fontSize: 19, fontWeight: 600, color: COLORS.white }}>
{b.label}
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 16, color: COLORS.muted, marginTop: 4 }}>
{b.sub}
</div>
</div>
))}
</div>
</div>
</AbsoluteFill>
);
};

const SceneCh3AnalyticsFunnel: React.FC = () => {
const frame = useCurrentFrame();
const inputs = ['Storefront Charts', 'Telemetry Panels', 'Pricing Models', 'Historical Curves'];
const funnelProg = easeOutProgress(frame, 26, 42);
const outProg = spring({ frame: frame - 60, fps: FPS, config: { damping: 18, stiffness: 85 } });

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 03 // METHODOLOGY GAP" title="Why Third-Party Estimates Can Miss by a Wide Margin" />

<div
style={glassStyle({
position: 'absolute',
top: 245,
left: 96,
right: 96,
height: 680,
padding: '48px 64px',
display: 'flex',
alignItems: 'center',
justifyContent: 'space-between',
})}
>
<div style={{ width: 400, display: 'flex', flexDirection: 'column', gap: 22 }}>
{inputs.map((inp, idx) => {
const p = spring({ frame: frame - idx * 10, fps: FPS, config: { damping: 18, stiffness: 90 } });
return (
<div
key={inp}
style={{
padding: '22px 26px',
borderRadius: 14,
background: 'rgba(255,255,255,0.08)',
border: `1px solid ${COLORS.glassBorder}`,
fontFamily: FONTS.body,
fontSize: 21,
fontWeight: 500,
color: COLORS.white,
opacity: clamp01(p),
transform: `translateX(${(1 - clamp01(p)) * -24}px)`,
}}
>
{inp}
</div>
);
})}
</div>

<svg width="520" height="440" viewBox="0 0 520 440">
{[55, 165, 275, 385].map((y) => (
<path
key={y}
d={`M 0 ${y} C 130 ${y}, 150 220, 240 220`}
fill="none"
stroke={COLORS.estimate}
strokeWidth="2.5"
opacity={funnelProg}
/>
))}
<polygon
points="230,90 430,165 430,275 230,350"
fill="rgba(255,209,102,0.14)"
stroke={COLORS.estimate}
strokeWidth="2.5"
opacity={funnelProg}
/>
<text x="330" y="212" fill={COLORS.white} fontFamily={FONTS.display} fontSize="24" textAnchor="middle" opacity={funnelProg}>
MODELING
</text>
<text x="330" y="244" fill={COLORS.estimate} fontFamily={FONTS.body} fontSize="17" textAnchor="middle" opacity={funnelProg}>
~$1.84B–$2.36B
</text>
<line x1="430" y1="220" x2="510" y2="220" stroke={COLORS.official} strokeWidth="3" opacity={clamp01(outProg)} />
</svg>

<div
style={{
width: 500,
padding: '40px 36px',
borderRadius: 18,
background: 'rgba(110,231,168,0.12)',
border: `1px solid ${COLORS.official}`,
opacity: clamp01(outProg),
transform: `translateX(${(1 - clamp01(outProg)) * 24}px)`,
}}
>
<Tag kind="OFFICIAL COMPANY ESTIMATE" size="md" />
<div style={{ fontFamily: FONTS.display, fontSize: 64, color: COLORS.official, whiteSpace: 'nowrap', marginTop: 22 }}>
$3.79B
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 20, fontWeight: 600, color: COLORS.white, marginTop: 10 }}>
Official figure ran ~60% above the revised tracker estimate
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.muted, marginTop: 10, lineHeight: 1.45 }}>
External models offer directional clues — never a substitute for official company disclosures or audited earnings.
</div>
</div>
</div>
</AbsoluteFill>
);
};

// ============================================================================
// SCENES MANIFEST (~150 WPM PACING @ 30 FPS — SCRIPT V2 HOOK + CHAPTERS 1–3)
//
// HOOK:
// hook-timeline | start: 0 | dur: 720 (24.0s, ~60 words)
// hook-three-cards | start: 720 | dur: 750 (25.0s, ~63 words)
//
// CHAPTER 1 (WHAT A 99 SCORE ACTUALLY MEANS):
// ch1-weighted-meter | start: 1470 | dur: 660 (22.0s, ~55 words)
// ch1-aggregators | start: 2130 | dur: 870 (29.0s, ~72 words)
// ch1-outlets | start: 3000 | dur: 540 (18.0s, ~45 words)
// ch1-scale-comparison | start: 3540 | dur: 1170 (39.0s, ~98 words)
// ch1-embargo | start: 4710 | dur: 750 (25.0s, ~63 words)
//
// CHAPTER 2 (THE ANATOMY OF A BILLION-DOLLAR BUDGET):
// ch2-quote | start: 5460 | dur: 540 (18.0s, ~45 words)
// ch2-budget-range | start: 6000 | dur: 960 (32.0s, ~80 words)
// ch2-flow-diagram | start: 6960 | dur: 540 (18.0s, ~45 words)
// ch2-payroll-curve | start: 7500 | dur: 720 (24.0s, ~60 words)
// ch2-icon-grid | start: 8220 | dur: 960 (32.0s, ~80 words)
// ch2-balance-scale | start: 9180 | dur: 660 (22.0s, ~55 words)
//
// CHAPTER 3 (THE LAUNCH MATHS AND HOW ANALYSTS MODEL IT):
// ch3-legend | start: 9840 | dur: 360 (12.0s, ~30 words)
// ch3-preorder-timeline | start: 10200 | dur: 840 (28.0s, ~70 words)
// ch3-newzoo-projection | start: 11040 | dur: 540 (18.0s, ~45 words)
// ch3-sensor-tower-steps | start: 11580 | dur: 600 (20.0s, ~50 words)
// ch3-official-announce | start: 12180 | dur: 960 (32.0s, ~80 words)
// ch3-launch-benchmarks | start: 13140 | dur: 1080 (36.0s, ~90 words)
// ch3-analytics-funnel | start: 14220 | dur: 720 (24.0s, ~60 words)
// Total: 14,940 frames (498.0s / 8m 18s)
// ============================================================================

export interface SceneItem {
d0?: number;
id: string;
start: number;
dur: number;
Component: React.FC;
}

const RAW_SCENES: Array<{ id: string; dur: number; Component: React.FC }> = [
// Hook
{ id: 'hook-timeline', dur: 720, Component: SceneHookTimeline },
{ id: 'hook-three-cards', dur: 750, Component: SceneHookThreeCards },

// Chapter 1
{ id: 'ch1-weighted-meter', dur: 660, Component: SceneCh1WeightedMeter },
{ id: 'ch1-aggregators', dur: 870, Component: SceneCh1Aggregators },
{ id: 'ch1-outlets', dur: 540, Component: SceneCh1Outlets },
{ id: 'ch1-scale-comparison', dur: 1170, Component: SceneCh1ScaleComparison },
{ id: 'ch1-embargo', dur: 750, Component: SceneCh1Embargo },

// Chapter 2
{ id: 'ch2-quote', dur: 540, Component: SceneCh2Quote },
{ id: 'ch2-budget-range', dur: 960, Component: SceneCh2BudgetRange },
{ id: 'ch2-flow-diagram', dur: 540, Component: SceneCh2FlowDiagram },
{ id: 'ch2-payroll-curve', dur: 720, Component: SceneCh2PayrollCurve },
{ id: 'ch2-icon-grid', dur: 960, Component: SceneCh2IconGrid },
{ id: 'ch2-balance-scale', dur: 660, Component: SceneCh2BalanceScale },

// Chapter 3
{ id: 'ch3-legend', dur: 360, Component: SceneCh3Legend },
{ id: 'ch3-preorder-timeline', dur: 840, Component: SceneCh3PreorderTimeline },
{ id: 'ch3-newzoo-projection', dur: 540, Component: SceneCh3NewzooProjection },
{ id: 'ch3-sensor-tower-steps', dur: 600, Component: SceneCh3SensorTowerSteps },
{ id: 'ch3-official-announce', dur: 960, Component: SceneCh3OfficialAnnouncement },
{ id: 'ch3-launch-benchmarks', dur: 1080, Component: SceneCh3LaunchBenchmarks },
{ id: 'ch3-analytics-funnel', dur: 720, Component: SceneCh3AnalyticsFunnel },
];

export const SCENES: SceneItem[] = RAW_SCENES.reduce<SceneItem[]>((acc, item) => {
const start = acc.length === 0 ? 0 : acc[acc.length - 1].start + acc[acc.length - 1].dur;
acc.push({ ...item, dur: NEWDUR[item.id] ?? item.dur, d0: item.dur, start });
return acc;
}, []);

const SceneFadeWrapper: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
const frame = useRemotionFrame();
const fadeIn = interpolate(frame, [0, 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
const fadeOut = interpolate(frame, [dur - 14, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
return (
<AbsoluteFill style={{ backgroundColor: 'transparent', opacity: Math.min(fadeIn, fadeOut) }}>
{children}
</AbsoluteFill>
);
};

export const GtaVideo: React.FC = () => {
return (
<AbsoluteFill style={{ backgroundColor: 'transparent', fontFamily: FONTS.body, color: COLORS.white }}>
{SCENES.map(({ id, start, dur, d0, Component }: any) => (
<Sequence key={id} from={start} durationInFrames={dur} name={id}>
<SceneFadeWrapper dur={dur}>
<TimeScaleCtx.Provider value={d0 / dur}><Component /></TimeScaleCtx.Provider>
</SceneFadeWrapper>
</Sequence>
))}
</AbsoluteFill>
);
};

