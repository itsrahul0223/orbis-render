import React from 'react';
import { Img, staticFile } from 'remotion';
const NEWDUR: Record<string, number> = {"hook-timeline": 871, "hook-three-cards": 687, "ch1-weighted-meter": 638, "ch1-aggregators": 887, "ch1-outlets": 554, "ch1-scale-comparison": 1166, "ch1-embargo": 773, "ch2-quote": 495, "ch2-budget-range": 1022, "ch2-flow-diagram": 509, "ch2-payroll-curve": 912, "ch2-icon-grid": 1051, "ch2-balance-scale": 613, "ch3-legend": 356, "ch3-preorder-timeline": 908, "ch3-newzoo-projection": 648, "ch3-sensor-tower-steps": 676, "ch3-official-announce": 1069, "ch3-launch-benchmarks": 1208, "ch3-analytics-funnel": 1012, "ch4-spec-card": 1126, "ch4-no-disc-comparison": 1070, "ch4-pc-gap": 1265, "ch4-price-step": 801, "ch5-attach-waffle": 1411, "ch5-revenue-funnel": 394, "ch5-checklist": 1478, "ch6-split-99": 385, "ch6-city-grid": 657, "ch6-narrative-curve": 411, "ch6-score-distribution": 754, "ch7-ripple": 393, "ch7-pricing-pressure": 781, "ch7-retail-crossover": 577, "ch7-industry-pyramid": 1282, "ch8-three-truths": 1410, "ch8-stress-test": 671};
const TimeScaleCtx = React.createContext(1);
const useCurrentFrame = () => useRemotionFrame() * React.useContext(TimeScaleCtx);
import {
AbsoluteFill,
Easing,
Sequence,
interpolate,
spring,
useCurrentFrame as useRemotionFrame,
} from 'remotion';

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
| 'ESTIMATE'
| 'PROJECTION'
| 'SINGLE SOURCE'
| 'ANALYSIS';

const TAG_COLOR: Record<TagKind, string> = {
OFFICIAL: COLORS.official,
'OFFICIAL COMPANY ESTIMATE': COLORS.official,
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
rightTag?: React.ReactNode;
}> = ({ eyebrow, title, rightTag }) => {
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
display: 'flex',
justifyContent: 'space-between',
alignItems: 'flex-start',
gap: 24,
}}
>
<div>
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
{rightTag && <div style={{ marginTop: 8 }}>{rightTag}</div>}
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
// CHAPTER 4: NO DISC, HIGHER PRICES, AND NO PC
// ============================================================================

const SceneCh4SpecCard: React.FC = () => {
const frame = useCurrentFrame();
const specs = [
{ label: 'Release Date', value: 'Nov 19, 2026', sub: 'Global console unlock' },
{ label: 'Platforms', value: 'PS5 · Xbox X|S', sub: 'Console launch only' },
{ label: 'Pricing', value: '$79.99 / $99.99', sub: 'Standard & Ultimate Editions' },
{ label: 'Delivery Format', value: 'No Disc', sub: 'Digital delivery · Retail box = code' },
{ label: 'PC Version', value: 'Not Announced', sub: 'No release window disclosed' },
];

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader
eyebrow="CHAPTER 04 // LAUNCH STRATEGY"
title="Three Official Decisions That Define Launch"
rightTag={<Tag kind="OFFICIAL" label="ALL OFFICIAL SPECS" size="md" />}
/>

<div
style={{
position: 'absolute',
top: 248,
left: 96,
right: 96,
display: 'grid',
gridTemplateColumns: 'repeat(3, 1fr)',
gap: 28,
}}
>
{specs.map((s, idx) => {
const p = spring({ frame: frame - idx * 10, fps: FPS, config: { damping: 18, stiffness: 88 } });
return (
<div
key={s.label}
style={glassStyle({
padding: '38px 34px',
opacity: clamp01(p),
transform: `translateY(${(1 - clamp01(p)) * 24}px)`,
gridColumn: idx === 3 ? 'span 2' : 'span 1',
display: 'flex',
flexDirection: 'column',
justifyContent: 'space-between',
minHeight: 230,
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
<span style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.muted, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
{s.label}
</span>
<Tag kind="OFFICIAL" />
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 52,
fontWeight: 700,
color: idx === 2 || idx === 3 ? COLORS.official : COLORS.white,
whiteSpace: 'nowrap',
margin: '18px 0 10px',
}}
>
{s.value}
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 20, color: COLORS.muted }}>{s.sub}</div>
</div>
);
})}
</div>
</AbsoluteFill>
);
};

const SceneCh4NoDiscComparison: React.FC = () => {
const frame = useCurrentFrame();
const leftProg = spring({ frame: frame - 12, fps: FPS, config: { damping: 18, stiffness: 85 } });
const rightProg = spring({ frame: frame - 34, fps: FPS, config: { damping: 18, stiffness: 85 } });
const noteProg = easeOutProgress(frame, 90, 28);

const traditional = [
'Optical disc pressing & manufacturing overhead',
'Physical supply-chain bottlenecks at launch',
'High risk of early street-date disc leaks',
'Secondhand used-disc resale market',
];

const codeInBox = [
'Retail shelf presence kept for walk-in & gift buyers',
'Zero optical disc pressing costs',
'No early disc leaks before server unlock',
'Single-use code removes used-disc resale',
];

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader
eyebrow="CHAPTER 04 // DISTRIBUTION ECONOMICS"
title="No Disc, Code-in-Box: Why Publishers Prefer It"
rightTag={<Tag kind="ANALYSIS" label="BUSINESS ANALYSIS" size="md" />}
/>

<div
style={{
position: 'absolute',
top: 245,
left: 96,
right: 96,
display: 'flex',
gap: 40,
}}
>
<div
style={glassStyle({
flex: 1,
padding: '44px 44px',
opacity: clamp01(leftProg),
transform: `translateY(${(1 - clamp01(leftProg)) * 26}px)`,
})}
>
<div style={{ fontFamily: FONTS.display, fontSize: 32, color: COLORS.muted, marginBottom: 28 }}>
Traditional Disc Retail
</div>
<div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
{traditional.map((t) => (
<div key={t} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
<span style={{ width: 10, height: 10, borderRadius: '50%', background: COLORS.faint, flexShrink: 0 }} />
<span style={{ fontFamily: FONTS.body, fontSize: 21, color: COLORS.muted, lineHeight: 1.4 }}>{t}</span>
</div>
))}
</div>
</div>

<div
style={glassStyle({
flex: 1,
padding: '44px 44px',
borderColor: `${COLORS.official}77`,
opacity: clamp01(rightProg),
transform: `translateY(${(1 - clamp01(rightProg)) * 26}px)`,
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
<span style={{ fontFamily: FONTS.display, fontSize: 32, color: COLORS.official }}>
No-Disc / Code-in-Box
</span>
<Tag kind="OFFICIAL" label="GTA 6 FORMAT" />
</div>
<div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
{codeInBox.map((t) => (
<div key={t} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
<span style={{ width: 10, height: 10, borderRadius: '50%', background: COLORS.official, flexShrink: 0 }} />
<span style={{ fontFamily: FONTS.body, fontSize: 21, color: COLORS.white, lineHeight: 1.4 }}>{t}</span>
</div>
))}
</div>
</div>
</div>

{/* Store cut context bar */}
<div
style={glassStyle({
position: 'absolute',
bottom: 72,
left: 96,
right: 96,
padding: '24px 36px',
display: 'flex',
justifyContent: 'space-between',
alignItems: 'center',
borderColor: `${COLORS.estimate}66`,
opacity: noteProg,
})}
>
<div style={{ fontFamily: FONTS.body, fontSize: 20, color: COLORS.white }}>
Digital Storefront Platform Cut:{' '}
<span style={{ fontFamily: FONTS.display, fontSize: 26, color: COLORS.estimate, whiteSpace: 'nowrap' }}>
~30%
</span>{' '}
<span style={{ color: COLORS.muted }}>(widely reported industry norm; GTA 6 actual deal not public)</span>
</div>
<Tag kind="ESTIMATE" label="WIDELY REPORTED" />
</div>
</AbsoluteFill>
);
};

const SceneCh4PcGap: React.FC = () => {
const frame = useCurrentFrame();
const line1 = easeOutProgress(frame, 18, 55);
const line2 = easeOutProgress(frame, 75, 55);

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader
eyebrow="CHAPTER 04 // THE STAGGERED PC PLAYBOOK"
title="Console First, PC Later: Rockstar’s Two-Wave Strategy"
rightTag={<Tag kind="ANALYSIS" label="BUSINESS ANALYSIS" size="md" />}
/>

<div
style={glassStyle({
position: 'absolute',
top: 245,
left: 96,
right: 96,
padding: '50px 64px',
})}
>
{/* Wave 1: GTA 5 Historical Playbook */}
<div style={{ marginBottom: 60 }}>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
<span style={{ fontFamily: FONTS.display, fontSize: 28, color: COLORS.white }}>
GTA 5 Historical Timeline
</span>
<Tag kind="OFFICIAL" label="OFFICIAL DATES" />
</div>

<svg width="1600" height="145" viewBox="0 0 1600 145">
<line x1="80" y1="64" x2="1520" y2="64" stroke={COLORS.hairline} strokeWidth="2" />
<line
x1="80"
y1="64"
x2={80 + 1140 * line1}
y2="64"
stroke={COLORS.official}
strokeWidth="4"
/>
<circle cx="80" cy="64" r="10" fill={COLORS.official} />
<circle cx="1220" cy="64" r="10" fill={COLORS.official} opacity={line1 > 0.95 ? 1 : 0} />

<text x="80" y="108" fill={COLORS.white} fontFamily={FONTS.display} fontSize="24">
SEP 2013 · CONSOLE LAUNCH
</text>
<text x="1220" y="108" fill={COLORS.official} fontFamily={FONTS.display} fontSize="24" textAnchor="middle" opacity={line1 > 0.85 ? 1 : 0}>
APR 14, 2015 · PC LAUNCH
</text>
<rect
x="510"
y="14"
width="280"
height="38"
rx="10"
fill="rgba(110,231,168,0.14)"
stroke={COLORS.official}
strokeWidth="1"
opacity={line1 > 0.5 ? 1 : 0}
/>
<text x="650" y="39" fill={COLORS.official} fontFamily={FONTS.body} fontSize="17" fontWeight="600" textAnchor="middle" opacity={line1 > 0.5 ? 1 : 0}>
~19 Months Later
</text>
</svg>
</div>

{/* Wave 2: GTA 6 */}
<div>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
<span style={{ fontFamily: FONTS.display, fontSize: 28, color: COLORS.white }}>
GTA 6 Timeline
</span>
<Tag kind="OFFICIAL" label="PC NOT ANNOUNCED" />
</div>

<svg width="1600" height="145" viewBox="0 0 1600 145">
<line x1="80" y1="64" x2="1520" y2="64" stroke={COLORS.hairline} strokeWidth="2" />
<line
x1="80"
y1="64"
x2={80 + 1140 * line2}
y2="64"
stroke={COLORS.projection}
strokeWidth="3.5"
strokeDasharray="10 10"
/>
<circle cx="80" cy="64" r="10" fill={COLORS.official} />
<circle cx="1220" cy="64" r="10" fill="none" stroke={COLORS.projection} strokeWidth="3" opacity={line2 > 0.9 ? 1 : 0} />

<text x="80" y="108" fill={COLORS.white} fontFamily={FONTS.display} fontSize="24">
NOV 19, 2026 · PS5 & XBOX SERIES X|S
</text>
<text x="1220" y="108" fill={COLORS.projection} fontFamily={FONTS.display} fontSize="24" textAnchor="middle" opacity={line2 > 0.85 ? 1 : 0}>
FUTURE PC WAVE? (UNANNOUNCED)
</text>
</svg>
</div>

{/* 3 Strategic Reasons */}
<div style={{ display: 'flex', gap: 24, marginTop: 22 }}>
{[
'Fixed console hardware optimization',
'Lower day-one piracy & datamining risk',
'Second full-price commercial wave',
].map((reason) => (
<div
key={reason}
style={{
flex: 1,
padding: '18px 22px',
borderRadius: 12,
background: 'rgba(255,255,255,0.06)',
border: `1px solid ${COLORS.hairline}`,
fontFamily: FONTS.body,
fontSize: 19,
color: COLORS.muted,
textAlign: 'center',
}}
>
{reason}
</div>
))}
</div>
</div>
</AbsoluteFill>
);
};

const SceneCh4PriceStep: React.FC = () => {
const frame = useCurrentFrame();
const s1 = easeOutProgress(frame, 12, 35);
const s2 = easeOutProgress(frame, 42, 35);
const s3 = easeOutProgress(frame, 72, 35);

const steps = [
{
label: 'Usual AAA Console Baseline',
sub: 'Standard since ~2020',
price: '$69.99',
height: 190 * s1,
color: COLORS.muted,
tag: 'ANALYSIS' as TagKind,
tagLabel: 'INDUSTRY BASELINE',
},
{
label: 'GTA 6 Standard Edition',
sub: 'New launch baseline',
price: '$79.99',
height: 290 * s2,
color: COLORS.official,
tag: 'OFFICIAL' as TagKind,
tagLabel: 'OFFICIAL',
},
{
label: 'GTA 6 Ultimate Edition',
sub: 'Top-tier launch SKU',
price: '$99.99',
height: 390 * s3,
color: COLORS.official,
tag: 'OFFICIAL' as TagKind,
tagLabel: 'OFFICIAL',
},
];

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 04 // PRICE ELASTICITY" title="Testing a Higher Ceiling Above $69.99" />

<div
style={glassStyle({
position: 'absolute',
top: 235,
left: 96,
right: 96,
height: 730,
padding: '44px 72px',
display: 'flex',
flexDirection: 'column',
justifyContent: 'flex-end',
})}
>
<div
style={{
display: 'flex',
alignItems: 'flex-end',
justifyContent: 'space-around',
height: 530,
borderBottom: `2px solid ${COLORS.hairline}`,
paddingBottom: 20,
}}
>
{steps.map((st) => (
<div key={st.label} style={{ width: 380, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
<div style={{ marginBottom: 10 }}>
<Tag kind={st.tag} label={st.tagLabel} />
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 64,
fontWeight: 700,
color: st.color,
whiteSpace: 'nowrap',
marginBottom: 14,
}}
>
{st.price}
</div>
<div
style={{
width: 190,
height: st.height,
borderRadius: '14px 14px 4px 4px',
background: st.tag === 'OFFICIAL' ? `${COLORS.official}cc` : 'rgba(255,255,255,0.22)',
border: `1px solid ${st.color}`,
}}
/>
</div>
))}
</div>

<div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 22 }}>
{steps.map((st) => (
<div key={st.label} style={{ width: 380, textAlign: 'center' }}>
<div style={{ fontFamily: FONTS.body, fontSize: 21, fontWeight: 600, color: COLORS.white }}>
{st.label}
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 17, color: COLORS.muted, marginTop: 4 }}>
{st.sub}
</div>
</div>
))}
</div>
</div>
</AbsoluteFill>
);
};

// ============================================================================
// CHAPTER 5: WHAT THE NUMBERS CANNOT TELL US
// ============================================================================

const SceneCh5AttachWaffle: React.FC = () => {
const frame = useCurrentFrame();
const fillProg = easeOutProgress(frame, 18, 65);
const litCount = Math.round(fillProg * 38);

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 05 // THE SANITY CHECK" title="Attach-Rate Math Across ~134M Consoles" />

<div
style={{
position: 'absolute',
top: 245,
left: 96,
right: 96,
display: 'flex',
gap: 40,
}}
>
{/* Left: 10x10 Waffle Grid */}
<div style={glassStyle({ flex: 1.25, padding: '44px 48px' })}>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 21, color: COLORS.white, fontWeight: 600 }}>
PS5 + Xbox Series Install Base (~134M)
</span>
<Tag kind="ESTIMATE" label="~134M CONSOLES" />
</div>

<div
style={{
display: 'grid',
gridTemplateColumns: 'repeat(10, 1fr)',
gap: 12,
}}
>
{Array.from({ length: 100 }).map((_, idx) => {
const isCore = idx < 28 && idx < litCount;
const isRange = idx >= 28 && idx < 38 && idx < litCount;
return (
<div
key={idx}
style={{
height: 36,
borderRadius: 6,
background: isCore
? COLORS.projection
: isRange
? 'rgba(127,216,255,0.48)'
: 'rgba(255,255,255,0.1)',
border: isCore || isRange ? `1px solid ${COLORS.projection}` : `1px solid ${COLORS.hairline}`,
}}
/>
);
})}
</div>

<div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24, fontFamily: FONTS.body, fontSize: 17, color: COLORS.muted }}>
<span>Each block = 1% of global PS5 + Xbox Series consoles</span>
<span style={{ color: COLORS.projection, fontWeight: 600 }}>28%–38% Highlighted</span>
</div>
</div>

{/* Right: Comparisons */}
<div style={{ flex: 0.95, display: 'flex', flexDirection: 'column', gap: 26 }}>
<div style={glassStyle({ padding: '32px 34px', borderColor: `${COLORS.projection}66` })}>
<Tag kind="PROJECTION" label="NEWZOO WEEK-1 PROJECTION" />
<div style={{ fontFamily: FONTS.display, fontSize: 60, color: COLORS.projection, whiteSpace: 'nowrap', margin: '16px 0 8px' }}>
28%–38%
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 19, color: COLORS.muted }}>
37M–51M units across ~134M current-gen consoles
</div>
</div>

<div style={glassStyle({ padding: '32px 34px', borderColor: `${COLORS.official}66` })}>
<Tag kind="OFFICIAL COMPANY ESTIMATE" />
<div style={{ fontFamily: FONTS.display, fontSize: 60, color: COLORS.official, whiteSpace: 'nowrap', margin: '16px 0 8px' }}>
32.5M
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 19, color: COLORS.muted }}>
Units sold before release — puts projection within reach
</div>
</div>

<div style={glassStyle({ padding: '28px 34px', borderColor: `${COLORS.estimate}55` })}>
<Tag kind="ESTIMATE" label="ONE OUTLET'S ESTIMATE" />
<div style={{ fontFamily: FONTS.display, fontSize: 48, color: COLORS.estimate, whiteSpace: 'nowrap', margin: '12px 0 6px' }}>
~10%
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.muted }}>
GTA 5 first-week console attach rate (2013)
</div>
</div>
</div>
</div>
</AbsoluteFill>
);
};

const SceneCh5RevenueFunnel: React.FC = () => {
const frame = useCurrentFrame();
const topProg = spring({ frame: frame - 8, fps: FPS, config: { damping: 18, stiffness: 85 } });
const caveats: Array<{ title: string; detail: string; kind: TagKind; label: string }> = [
{
title: 'Platform Store Cut',
detail: '~30% widely reported across digital storefronts (GTA 6 deal not public)',
kind: 'ESTIMATE',
label: 'WIDELY REPORTED',
},
{
title: 'Regional Pricing & FX',
detail: 'Local pricing & currency exchange mean copies vary from $79.99 USD',
kind: 'ANALYSIS',
label: 'MARKET FACTOR',
},
{
title: 'Pre-Order Overlap',
detail: 'Unclear how much of the $3.79B total includes earlier pre-orders',
kind: 'OFFICIAL COMPANY ESTIMATE',
label: 'DISCLOSURE NOTE',
},
{
title: 'GAAP Accounting',
detail: 'Retail sales tally is not audited financial revenue or net profit',
kind: 'ANALYSIS',
label: 'ACCOUNTING',
},
];

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 05 // GROSS VS. NET" title="From $3.79B Retail Sales to Audited Reality" />

<div style={{ position: 'absolute', top: 235, left: 96, right: 96 }}>
{/* Top Gross Bar */}
<div
style={glassStyle({
padding: '30px 44px',
borderColor: `${COLORS.official}88`,
display: 'flex',
justifyContent: 'space-between',
alignItems: 'center',
opacity: clamp01(topProg),
transform: `translateY(${(1 - clamp01(topProg)) * 20}px)`,
})}
>
<div>
<div style={{ fontFamily: FONTS.body, fontSize: 17, color: COLORS.muted, letterSpacing: '0.1em' }}>
GROSS DAY-ONE WORLDWIDE RETAIL SALES
</div>
<div style={{ fontFamily: FONTS.display, fontSize: 64, color: COLORS.official, whiteSpace: 'nowrap', marginTop: 4 }}>
$3.79B
</div>
</div>
<Tag kind="OFFICIAL COMPANY ESTIMATE" size="md" />
</div>

{/* Funnel Arrows */}
<svg width="1728" height="72" viewBox="0 0 1728 72" style={{ display: 'block' }}>
<polygon
points="220,4 1508,4 1340,66 388,66"
fill="rgba(255,209,102,0.12)"
stroke={COLORS.estimate}
strokeWidth="1.5"
/>
<text x="864" y="42" fill={COLORS.estimate} fontFamily={FONTS.body} fontSize="17" fontWeight="600" textAnchor="middle" letterSpacing="0.14em">
DEDUCTIONS, ADJUSTMENTS & ACCOUNTING FILTERS
</text>
</svg>

{/* 4 Caveat Filters */}
<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
{caveats.map((c, idx) => {
const p = spring({ frame: frame - 32 - idx * 14, fps: FPS, config: { damping: 18, stiffness: 88 } });
return (
<div
key={c.title}
style={glassStyle({
padding: '28px 32px',
opacity: clamp01(p),
transform: `translateY(${(1 - clamp01(p)) * 22}px)`,
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
<span style={{ fontFamily: FONTS.display, fontSize: 28, color: COLORS.white }}>{c.title}</span>
<Tag kind={c.kind} label={c.label} />
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 19, color: COLORS.muted, lineHeight: 1.45 }}>
{c.detail}
</div>
</div>
);
})}
</div>
</div>
</AbsoluteFill>
);
};

const SceneCh5Checklist: React.FC = () => {
const frame = useCurrentFrame();
const rows = [
{ item: 'Net Profit', status: 'Pending audited quarterly filings' },
{ item: 'Actual Platform Store Cut', status: 'Private deal (~30% widely reported)' },
{ item: 'Pre-Order Overlap', status: 'Not broken out in Nov 20 release' },
{ item: 'Marketing Spend', status: 'Undisclosed by Take-Two' },
{ item: 'Audited GAAP Revenue', status: 'Recognized over reporting periods' },
];

return (
<AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', padding: '0 130px' }}>
<ChapterHeader eyebrow="CHAPTER 05 // BLIND SPOTS" title="What Day-One Retail Estimates Cannot Show" />

<div style={glassStyle({ marginTop: 90, padding: '44px 56px' })}>
<div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
{rows.map((r, idx) => {
const p = spring({ frame: frame - 10 - idx * 12, fps: FPS, config: { damping: 18, stiffness: 90 } });
return (
<div
key={r.item}
style={{
display: 'flex',
justifyContent: 'space-between',
alignItems: 'center',
padding: '22px 28px',
borderRadius: 14,
background: 'rgba(255,255,255,0.06)',
border: `1px solid ${COLORS.hairline}`,
opacity: clamp01(p),
transform: `translateX(${(1 - clamp01(p)) * -24}px)`,
}}
>
<div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
<span
style={{
width: 12,
height: 12,
borderRadius: 3,
border: `2px solid ${COLORS.estimate}`,
flexShrink: 0,
}}
/>
<span style={{ fontFamily: FONTS.display, fontSize: 28, color: COLORS.white }}>{r.item}</span>
</div>
<span style={{ fontFamily: FONTS.body, fontSize: 20, color: COLORS.muted }}>{r.status}</span>
</div>
);
})}
</div>
</div>
</AbsoluteFill>
);
};

// ============================================================================
// CHAPTER 6: WHAT THE CRITICISM ACTUALLY SAYS
// ============================================================================

const SceneCh6Split99: React.FC = () => {
const frame = useCurrentFrame();
const split = easeOutProgress(frame, 18, 45);
const gap = interpolate(split, [0, 1], [0, 44]);
const cardsOp = easeOutProgress(frame, 42, 26);

return (
<AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', padding: '0 96px' }}>
<ChapterHeader eyebrow="CHAPTER 06 // BEYOND THE HEADLINE SCORE" title="Even a 99 Comes With Friction Points" />

<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 64, marginTop: 80 }}>
{/* Left Callout */}
<div
style={glassStyle({
width: 480,
padding: '44px 40px',
borderColor: `${COLORS.estimate}66`,
opacity: cardsOp,
transform: `translateX(${(1 - cardsOp) * 28}px)`,
})}
>
<Tag kind="OFFICIAL" label="CRITIC FEEDBACK" />
<div style={{ fontFamily: FONTS.display, fontSize: 38, color: COLORS.white, marginTop: 22, marginBottom: 14 }}>
World Congestion
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 20, color: COLORS.muted, lineHeight: 1.5 }}>
Some critics noted Vice City can feel congested.
</div>
</div>

{/* Center Splitting 99 */}
<div style={{ display: 'flex', alignItems: 'center', gap }}>
<div style={{ fontFamily: FONTS.display, fontSize: 84, fontWeight: 700, color: COLORS.official, whiteSpace: 'nowrap' }}>
9
</div>
<div
style={{
width: 2,
height: 110 * split,
background: COLORS.hairline,
}}
/>
<div style={{ fontFamily: FONTS.display, fontSize: 84, fontWeight: 700, color: COLORS.official, whiteSpace: 'nowrap' }}>
9
</div>
</div>

{/* Right Callout */}
<div
style={glassStyle({
width: 480,
padding: '44px 40px',
borderColor: `${COLORS.estimate}66`,
opacity: cardsOp,
transform: `translateX(${(1 - cardsOp) * -28}px)`,
})}
>
<Tag kind="OFFICIAL" label="CRITIC FEEDBACK" />
<div style={{ fontFamily: FONTS.display, fontSize: 38, color: COLORS.white, marginTop: 22, marginBottom: 14 }}>
Story Concerns
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 20, color: COLORS.muted, lineHeight: 1.5 }}>
Some reviewers noted writing and pacing did not land with equal force throughout.
</div>
</div>
</div>
</AbsoluteFill>
);
};

const SceneCh6CityGrid: React.FC = () => {
const frame = useCurrentFrame();

// Deterministic moving dots simulating congestion on central avenue
const dots = Array.from({ length: 36 }).map((_, i) => {
const lane = i % 3;
const base = (i * 47) % 1400;
const rawX = (base + frame * (lane === 1 ? 1.1 : 2.1)) % 1400;
// Slow down / bunch near center intersection (x: 560..840)
const distCenter = Math.abs(rawX - 700);
const congested = distCenter < 180;
const x = 100 + rawX;
const y = 210 + lane * 28 + (congested ? Math.sin(i * 2.1) * 4 : 0);
return { x, y, congested, id: i };
});

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 06 // VICE CITY DENSITY" title="When Ambition Creates Traffic Bottlenecks" />

<div
style={glassStyle({
position: 'absolute',
top: 245,
left: 96,
right: 96,
padding: '44px 64px',
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 21, color: COLORS.muted }}>
Conceptual traversal density — heavy car & NPC clusters along central corridors
</span>
<Tag kind="ANALYSIS" label="REVIEW CONSENSUS" />
</div>

<svg width="1600" height="460" viewBox="0 0 1600 460">
{/* City Grid Blocks */}
{[140, 420, 700, 980, 1260].map((x) => (
<g key={x}>
<rect x={x} y="30" width="210" height="130" rx="10" fill="rgba(255,255,255,0.06)" stroke={COLORS.hairline} />
<rect x={x} y="310" width="210" height="120" rx="10" fill="rgba(255,255,255,0.06)" stroke={COLORS.hairline} />
</g>
))}

{/* Central Avenue */}
<rect x="80" y="180" width="1440" height="112" rx="8" fill="rgba(255,255,255,0.05)" stroke={COLORS.hairline} />
<line x1="80" y1="236" x2="1520" y2="236" stroke={COLORS.faint} strokeWidth="1.5" strokeDasharray="12 12" />

{/* Congestion Highlight Zone */}
<rect
x="580"
y="180"
width="440"
height="112"
fill="rgba(255,209,102,0.12)"
stroke={COLORS.estimate}
strokeWidth="1.5"
strokeDasharray="6 6"
/>
<text x="800" y="168" fill={COLORS.estimate} fontFamily={FONTS.body} fontSize="16" fontWeight="600" textAnchor="middle">
HIGH-DENSITY BOTTLENECK ZONE
</text>

{/* Moving Dots */}
{dots.map((d) => (
<circle
key={d.id}
cx={d.x}
cy={d.y}
r={d.congested ? 6 : 5}
fill={d.congested ? COLORS.estimate : COLORS.white}
opacity={d.congested ? 0.95 : 0.72}
/>
))}
</svg>
</div>
</AbsoluteFill>
);
};

const SceneCh6NarrativeCurve: React.FC = () => {
const frame = useCurrentFrame();
const prog = easeOutProgress(frame, 14, 65);
const pathLen = 1800;

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 06 // NARRATIVE RECEPTION" title="Critical Caveats: Story & Pacing" />

<div
style={glassStyle({
position: 'absolute',
top: 245,
left: 96,
right: 96,
padding: '48px 64px',
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 22, color: COLORS.muted }}>
Overwhelming overall acclaim paired with uneven narrative moments for some critics
</span>
<Tag kind="ANALYSIS" label="CRITICAL CAVEAT" />
</div>

<svg width="1600" height="420" viewBox="0 0 1600 420">
{[100, 200, 300].map((y) => (
<line key={y} x1="80" y1={y} x2="1520" y2={y} stroke={COLORS.hairline} strokeWidth="1" />
))}
<line x1="80" y1="350" x2="1520" y2="350" stroke={COLORS.white} strokeWidth="2" />

<path
d="M 80 180 C 260 80, 420 90, 560 120 C 700 150, 760 270, 880 265 C 1020 260, 1140 95, 1300 90 C 1410 86, 1470 110, 1520 95"
fill="none"
stroke={COLORS.official}
strokeWidth="5"
strokeDasharray={pathLen}
strokeDashoffset={pathLen * (1 - prog)}
/>

<g opacity={easeOutProgress(frame, 55, 22)}>
<circle cx="880" cy="265" r="10" fill={COLORS.estimate} />
<rect
x="720"
y="292"
width="320"
height="44"
rx="10"
fill="rgba(255,209,102,0.16)"
stroke={COLORS.estimate}
strokeWidth="1"
/>
<text x="880" y="320" fill={COLORS.estimate} fontFamily={FONTS.body} fontSize="17" fontWeight="600" textAnchor="middle">
Story & Pacing Concerns Noted
</text>
</g>
</svg>
</div>
</AbsoluteFill>
);
};

const SceneCh6ScoreDistribution: React.FC = () => {
const frame = useCurrentFrame();
const curveProg = easeOutProgress(frame, 14, 60);
const tailOp = easeOutProgress(frame, 62, 24);
const pathLen = 1900;

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 06 // SCORE DISTRIBUTION" title="Broad Admiration, Not Universal Agreement" />

<div
style={glassStyle({
position: 'absolute',
top: 245,
left: 96,
right: 96,
padding: '48px 64px',
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 22, color: COLORS.muted }}>
Tight cluster near 95–100 with a small tail into the 80–90 zone
</span>
<Tag kind="ESTIMATE" label="LOWEST REPORTED: 80–90 (SOURCES DIFFER)" />
</div>

<svg width="1600" height="440" viewBox="0 0 1600 440">
<line x1="100" y1="350" x2="1500" y2="350" stroke={COLORS.white} strokeWidth="2" />

{/* Score Ticks 75 to 100 */}
{[75, 80, 85, 90, 95, 100].map((v, idx) => {
const x = 140 + idx * 264;
return (
<g key={v}>
<line x1={x} y1="350" x2={x} y2="366" stroke={COLORS.muted} strokeWidth="2" />
<text x={x} y="396" fill={COLORS.muted} fontFamily={FONTS.display} fontSize="22" textAnchor="middle">
{v}
</text>
</g>
);
})}

{/* Tail highlight zone 80-90 */}
<rect
x="404"
y="245"
width="528"
height="105"
fill="rgba(255,209,102,0.12)"
stroke={COLORS.estimate}
strokeWidth="1.5"
strokeDasharray="6 6"
opacity={tailOp}
/>
<text x="668" y="232" fill={COLORS.estimate} fontFamily={FONTS.body} fontSize="17" fontWeight="600" textAnchor="middle" opacity={tailOp}>
Lowest Reported Outliers (80–90)
</text>

{/* Distribution Curve peaking at 99-100 */}
<path
d="M 140 348 C 420 348, 620 335, 900 326 C 1080 316, 1180 220, 1290 95 C 1360 30, 1435 40, 1460 348"
fill="none"
stroke={COLORS.official}
strokeWidth="5"
strokeDasharray={pathLen}
strokeDashoffset={pathLen * (1 - curveProg)}
/>

<text x="1350" y="60" fill={COLORS.official} fontFamily={FONTS.display} fontSize="26" textAnchor="middle" opacity={curveProg > 0.8 ? 1 : 0}>
99 CLUSTER (~150 REVIEWS)
</text>
</svg>
</div>
</AbsoluteFill>
);
};

// ============================================================================
// CHAPTER 7: WHAT THIS MEANS FOR THE INDUSTRY
// ============================================================================

const SceneCh7Ripple: React.FC = () => {
const frame = useCurrentFrame();
const r1 = easeOutProgress(frame, 10, 45);
const r2 = easeOutProgress(frame, 26, 45);
const r3 = easeOutProgress(frame, 42, 45);

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 07 // INDUSTRY RIPPLES" title="Three Shockwaves Across Global Gaming" />

<div
style={glassStyle({
position: 'absolute',
top: 235,
left: 96,
right: 96,
height: 730,
display: 'flex',
alignItems: 'center',
justifyContent: 'center',
})}
>
<svg width="1600" height="680" viewBox="0 0 1600 680">
{/* Concentric Rings */}
<circle cx="800" cy="340" r={150 * r1} fill="none" stroke={COLORS.official} strokeWidth="2" opacity={0.8} />
<circle cx="800" cy="340" r={235 * r2} fill="none" stroke={COLORS.projection} strokeWidth="2" strokeDasharray="8 8" opacity={0.7} />
<circle cx="800" cy="340" r={315 * r3} fill="none" stroke={COLORS.estimate} strokeWidth="2" strokeDasharray="6 10" opacity={0.65} />

{/* Center Core */}
<circle cx="800" cy="340" r="102" fill="rgba(110,231,168,0.16)" stroke={COLORS.official} strokeWidth="2.5" />
<text x="800" y="332" fill={COLORS.white} fontFamily={FONTS.display} fontSize="34" fontWeight="700" textAnchor="middle">
$3.79B
</text>
<text x="800" y="362" fill={COLORS.official} fontFamily={FONTS.body} fontSize="15" fontWeight="600" textAnchor="middle">
OFFICIAL CO. EST.
</text>
<text x="800" y="384" fill={COLORS.muted} fontFamily={FONTS.body} fontSize="15" textAnchor="middle">
32.5M Pre-Release
</text>

{/* 3 Ring Labels */}
<g opacity={r1 > 0.7 ? 1 : 0}>
<line x1="948" y1="310" x2="1150" y2="200" stroke={COLORS.official} strokeWidth="2" />
<text x="1166" y="196" fill={COLORS.white} fontFamily={FONTS.display} fontSize="28">
01 · PRICING ($79.99 / $99.99)
</text>
<text x="1166" y="224" fill={COLORS.muted} fontFamily={FONTS.body} fontSize="18">
New psychological ceiling above $69.99
</text>
</g>

<g opacity={r2 > 0.7 ? 1 : 0}>
<line x1="572" y1="340" x2="430" y2="340" stroke={COLORS.projection} strokeWidth="2" />
<text x="414" y="336" fill={COLORS.white} fontFamily={FONTS.display} fontSize="28" textAnchor="end">
02 · NO-DISC DELIVERY
</text>
<text x="414" y="364" fill={COLORS.muted} fontFamily={FONTS.body} fontSize="18" textAnchor="end">
Storefronts + code-in-box retail
</text>
</g>

<g opacity={r3 > 0.7 ? 1 : 0}>
<line x1="990" y1="560" x2="1150" y2="560" stroke={COLORS.estimate} strokeWidth="2" />
<text x="1166" y="556" fill={COLORS.white} fontFamily={FONTS.display} fontSize="28">
03 · CAPITAL BARRIERS
</text>
<text x="1166" y="584" fill={COLORS.muted} fontFamily={FONTS.body} fontSize="18">
$1B–$1.5B tier out of reach for most
</text>
</g>
</svg>
</div>
</AbsoluteFill>
);
};

const SceneCh7PricingPressure: React.FC = () => {
const frame = useCurrentFrame();
const prog = easeOutProgress(frame, 14, 60);
const pathLen = 1600;

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 07 // RIPPLE 01: PRICING" title="Will Other Publishers Follow to $79.99?" />

<div
style={glassStyle({
position: 'absolute',
top: 245,
left: 96,
right: 96,
padding: '48px 64px',
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 22, color: COLORS.muted }}>
Players absorbed higher prices at record volume — but few studios hold Rockstar’s leverage
</span>
<Tag kind="OFFICIAL" label="$79.99 STD / $99.99 ULT" />
</div>

<svg width="1600" height="430" viewBox="0 0 1600 430">
<line x1="100" y1="350" x2="1500" y2="350" stroke={COLORS.hairline} strokeWidth="2" />

{/* Step path */}
<path
d="M 120 270 L 680 270 L 680 170 L 1160 170 L 1160 80 L 1480 80"
fill="none"
stroke={COLORS.official}
strokeWidth="5"
strokeDasharray={pathLen}
strokeDashoffset={pathLen * (1 - prog)}
/>

<text x="380" y="250" fill={COLORS.muted} fontFamily={FONTS.display} fontSize="34" textAnchor="middle">
$69.99 (SINCE ~2020)
</text>
<text x="920" y="150" fill={COLORS.official} fontFamily={FONTS.display} fontSize="36" textAnchor="middle" opacity={prog > 0.5 ? 1 : 0}>
$79.99 STANDARD
</text>
<text x="1320" y="60" fill={COLORS.white} fontFamily={FONTS.display} fontSize="36" textAnchor="middle" opacity={prog > 0.85 ? 1 : 0}>
$99.99 ULTIMATE
</text>
</svg>
</div>
</AbsoluteFill>
);
};

const SceneCh7RetailCrossover: React.FC = () => {
const frame = useCurrentFrame();
const prog = easeOutProgress(frame, 14, 65);
const pathLen = 1600;

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 07 // RIPPLE 02: DISTRIBUTION" title="Accelerating the End of Physical Game Discs" />

<div
style={glassStyle({
position: 'absolute',
top: 245,
left: 96,
right: 96,
padding: '48px 64px',
})}
>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
<span style={{ fontFamily: FONTS.body, fontSize: 22, color: COLORS.muted }}>
Retail shelves remain via code-in-box, while optical discs and used resale decline
</span>
<Tag kind="ANALYSIS" label="DIRECTIONAL TREND" />
</div>

<svg width="1600" height="430" viewBox="0 0 1600 430">
<line x1="100" y1="360" x2="1500" y2="360" stroke={COLORS.hairline} strokeWidth="2" />
<line x1="100" y1="60" x2="100" y2="360" stroke={COLORS.hairline} strokeWidth="2" />

{/* Rising Digital Delivery */}
<path
d="M 120 310 C 460 280, 960 150, 1460 85"
fill="none"
stroke={COLORS.official}
strokeWidth="5"
strokeDasharray={pathLen}
strokeDashoffset={pathLen * (1 - prog)}
/>
<text x="1450" y="65" fill={COLORS.official} fontFamily={FONTS.display} fontSize="24" textAnchor="end" opacity={prog > 0.7 ? 1 : 0}>
DIGITAL DELIVERY (STOREFRONTS + CODE-IN-BOX)
</text>

{/* Falling Physical Discs & Used Resale */}
<path
d="M 120 110 C 480 140, 980 265, 1460 330"
fill="none"
stroke={COLORS.estimate}
strokeWidth="4.5"
strokeDasharray="10 8"
opacity={prog}
/>
<text x="1450" y="312" fill={COLORS.estimate} fontFamily={FONTS.display} fontSize="24" textAnchor="end" opacity={prog > 0.7 ? 1 : 0}>
PHYSICAL DISCS & USED-GAME RESALE
</text>
</svg>
</div>
</AbsoluteFill>
);
};

const SceneCh7IndustryPyramid: React.FC = () => {
const frame = useCurrentFrame();
const apexProg = spring({ frame: frame - 12, fps: FPS, config: { damping: 18, stiffness: 85 } });
const baseProg = spring({ frame: frame - 36, fps: FPS, config: { damping: 18, stiffness: 85 } });
// [PILL: SHARE] appears comfortably inside Ch7 (~12:40 of full video)
const sharePillProg = spring({ frame: frame - 150, fps: FPS, config: { damping: 16, stiffness: 90 } });

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 07 // RIPPLE 03: CAPITAL BARRIERS" title="A Market Splitting Into Two Tiers" />

<div
style={glassStyle({
position: 'absolute',
top: 235,
left: 96,
right: 96,
height: 630,
padding: '36px 64px',
display: 'flex',
alignItems: 'center',
justifyContent: 'space-between',
})}
>
<svg width="780" height="540" viewBox="0 0 780 540">
{/* Apex */}
<g opacity={clamp01(apexProg)} transform={`translate(0, ${(1 - clamp01(apexProg)) * -18})`}>
<polygon
points="390,40 280,210 500,210"
fill="rgba(255,209,102,0.2)"
stroke={COLORS.estimate}
strokeWidth="2.5"
/>
<text x="390" y="160" fill={COLORS.estimate} fontFamily={FONTS.display} fontSize="24" textAnchor="middle">
ULTRA-AAA
</text>
<text x="390" y="188" fill={COLORS.white} fontFamily={FONTS.body} fontSize="16" textAnchor="middle">
$1B–$1.5B EST.
</text>
</g>

{/* Base */}
<g opacity={clamp01(baseProg)} transform={`translate(0, ${(1 - clamp01(baseProg)) * 18})`}>
<polygon
points="265,235 515,235 690,490 90,490"
fill="rgba(110,231,168,0.14)"
stroke={COLORS.official}
strokeWidth="2.5"
/>
<text x="390" y="365" fill={COLORS.white} fontFamily={FONTS.display} fontSize="30" textAnchor="middle">
MID-TIER & INDIE STUDIOS
</text>
<text x="390" y="402" fill={COLORS.muted} fontFamily={FONTS.body} fontSize="20" textAnchor="middle">
Leaner Budgets · Tighter Scopes
</text>
</g>
</svg>

{/* Right Side Details */}
<div style={{ width: 760, display: 'flex', flexDirection: 'column', gap: 28 }}>
<div style={glassStyle({ padding: '32px 36px', borderColor: `${COLORS.estimate}66` })}>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
<span style={{ fontFamily: FONTS.display, fontSize: 30, color: COLORS.estimate }}>
Ultra-AAA Tier
</span>
<Tag kind="ESTIMATE" />
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 20, color: COLORS.white, lineHeight: 1.5 }}>
$1B–$1.5B budgets, ~4,711 staff across 12 offices, and ~8-year cycles. A single misstep is existential.
</div>
</div>

<div style={glassStyle({ padding: '32px 36px', borderColor: `${COLORS.official}66` })}>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
<span style={{ fontFamily: FONTS.display, fontSize: 30, color: COLORS.official }}>
The Rest of the Industry
</span>
<Tag kind="ANALYSIS" />
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 20, color: COLORS.muted, lineHeight: 1.5 }}>
Competing head-on with a generational outlier is financially irrational — pushing studios toward focused, sustainable budgets.
</div>
</div>
</div>
</div>

{/* [PILL: SHARE] bottom-right glass pill */}
<div
style={{
position: 'absolute',
bottom: 56,
right: 96,
display: 'none',
opacity: clamp01(sharePillProg),
transform: `translateY(${(1 - clamp01(sharePillProg)) * 28}px)`,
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
background: COLORS.projection,
}}
/>
<span style={{ fontFamily: FONTS.body, fontSize: 19, fontWeight: 600, color: COLORS.white, letterSpacing: '0.08em' }}>
SHARE THIS WITH A GAMER FRIEND
</span>
</div>
</div>
</AbsoluteFill>
);
};

// ============================================================================
// CHAPTER 8: CLOSING TAKEAWAY & END CARD
// ============================================================================

const SceneCh8ThreeTruths: React.FC = () => {
const frame = useCurrentFrame();
const rows: Array<{
num: string;
metric: string;
title: string;
sub: string;
kind: TagKind;
color: string;
delay: number;
}> = [
{
num: '01',
metric: '99',
title: 'Metacritic Score (#1 Ranked)',
sub: '~150 reviews vs. Ocarina of Time’s 22 — yet real critiques on congestion & story.',
kind: 'OFFICIAL',
color: COLORS.official,
delay: 14,
},
{
num: '02',
metric: '$1B–$1.5B',
title: 'Estimated Production Cost',
sub: '~8 years of development & ~4,711 staff across 12 offices — a high-stakes capital bet.',
kind: 'ESTIMATE',
color: COLORS.estimate,
delay: 46,
},
{
num: '03',
metric: '$3.79B',
title: 'Day-One Worldwide Retail Sales',
sub: 'Day one alone already sits inside Newzoo\'s week-one range; outside tracker estimates ($1.84B–$2.36B) came in well below.',
kind: 'OFFICIAL COMPANY ESTIMATE',
color: COLORS.official,
delay: 78,
},
];

return (
<AbsoluteFill style={{ backgroundColor: 'transparent' }}>
<ChapterHeader eyebrow="CHAPTER 08 // CLOSING TAKEAWAY" title="Three Truths Behind the Noise" />

<div
style={{
position: 'absolute',
top: 245,
left: 96,
right: 96,
display: 'flex',
flexDirection: 'column',
gap: 28,
}}
>
{rows.map((r) => {
const p = spring({ frame: frame - r.delay, fps: FPS, config: { damping: 18, stiffness: 86 } });
return (
<div
key={r.num}
style={glassStyle({
padding: '34px 44px',
borderColor: `${r.color}55`,
display: 'flex',
alignItems: 'center',
gap: 40,
opacity: clamp01(p),
transform: `translateY(${(1 - clamp01(p)) * 24}px)`,
})}
>
<div style={{ fontFamily: FONTS.display, fontSize: 32, color: COLORS.faint, width: 54 }}>
{r.num}
</div>
<div
style={{
fontFamily: FONTS.display,
fontSize: 60,
fontWeight: 700,
color: r.color,
whiteSpace: 'nowrap',
minWidth: 330,
}}
>
{r.metric}
</div>
<div style={{ flex: 1 }}>
<div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 8 }}>
<span style={{ fontFamily: FONTS.display, fontSize: 28, color: COLORS.white }}>{r.title}</span>
<Tag kind={r.kind} />
</div>
<div style={{ fontFamily: FONTS.body, fontSize: 19, color: COLORS.muted, lineHeight: 1.45 }}>
{r.sub}
</div>
</div>
</div>
);
})}
</div>
</AbsoluteFill>
);
};

const SceneCh8StressTest: React.FC = () => {
const frame = useCurrentFrame();
const pillars = ['Review Systems', '$79.99 Pricing', 'No-Disc Retail', 'Third-Party Analytics'];
const footOp = easeOutProgress(frame, 60, 28);

return (
<AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', padding: '0 96px' }}>
<ChapterHeader eyebrow="CHAPTER 08 // THE STRESS TEST" title="Read This Launch With Admiration and Discipline" />

<div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginTop: 90 }}>
{pillars.map((pill, idx) => {
const p = spring({ frame: frame - idx * 12, fps: FPS, config: { damping: 18, stiffness: 88 } });
return (
<div
key={pill}
style={glassStyle({
padding: '44px 30px',
textAlign: 'center',
opacity: clamp01(p),
transform: `translateY(${(1 - clamp01(p)) * 22}px)`,
})}
>
<div style={{ fontFamily: FONTS.body, fontSize: 15, letterSpacing: '0.16em', color: COLORS.faint, marginBottom: 14 }}>
STRESS TEST 0{idx + 1}
</div>
<div style={{ fontFamily: FONTS.display, fontSize: 30, color: COLORS.white, lineHeight: 1.2 }}>
{pill}
</div>
</div>
);
})}
</div>

<div
style={{
marginTop: 52,
textAlign: 'center',
fontFamily: FONTS.body,
fontSize: 23,
color: COLORS.muted,
opacity: footOp,
}}
>
Until Take-Two Interactive publishes its audited quarterly earnings, every headline deserves context.
</div>
</AbsoluteFill>
);
};

const SceneCh8EndCard: React.FC = () => {
const frame = useCurrentFrame();
const lg = spring({ frame: frame - 6, fps: FPS, config: { damping: 14, stiffness: 90 } });
const t1 = easeOutProgress(frame, 30, 30);
const t2 = easeOutProgress(frame, 50, 30);
const b = (d: number) => Math.max(0, spring({ frame: frame - d, fps: FPS, config: { damping: 11, stiffness: 140 } }));
const btn: React.CSSProperties = { height: 56, padding: '0 38px', borderRadius: 28, display: 'flex', alignItems: 'center', fontFamily: FONTS.body, fontWeight: 700, fontSize: 20, letterSpacing: '0.14em', whiteSpace: 'nowrap' };
return (
<AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center' }}>
<div style={{ textAlign: 'center' }}>
<Img src={staticFile('orbis_icon.png')} style={{ width: 200, height: 200, borderRadius: 42, opacity: clamp01(lg), transform: `scale(${0.85 + 0.15 * clamp01(lg)})`, boxShadow: '0 0 70px rgba(127,216,255,.35)' }} />
<div style={{ fontFamily: FONTS.display, fontSize: 72, fontWeight: 700, letterSpacing: '0.24em', color: COLORS.white, whiteSpace: 'nowrap', marginTop: 34, opacity: t1 }}>ORBIS REPORT</div>
<div style={{ fontFamily: FONTS.body, fontSize: 24, color: COLORS.muted, letterSpacing: '0.3em', marginTop: 20, opacity: t2 }}>THE WORLD, EXPLAINED IN DEPTH</div>
<div style={{ display: 'flex', gap: 22, justifyContent: 'center', marginTop: 52 }}>
<div style={{ ...btn, background: '#fff', color: '#160a2c', transform: `scale(${b(110)})`, opacity: Math.min(1, b(110)) }}>SUBSCRIBE</div>
<div style={{ ...btn, border: '2px solid rgba(255,255,255,.7)', color: '#fff', transform: `scale(${b(126)})`, opacity: Math.min(1, b(126)) }}>SHARE</div>
</div>
</div>
</AbsoluteFill>
);
};

// ============================================================================
// SCENES2 MANIFEST (~150 WPM PACING @ 30 FPS — SCRIPT V2 CHAPTERS 4–8)
//
// CHAPTER 4 (NO DISC, HIGHER PRICES, AND NO PC):
// ch4-spec-card | start: 0 | dur: 780 (26.0s, ~65 words)
// ch4-no-disc-comparison | start: 780 | dur: 1380 (46.0s, ~115 words)
// ch4-pc-gap | start: 2160 | dur: 1260 (42.0s, ~105 words)
// ch4-price-step | start: 3420 | dur: 720 (24.0s, ~60 words)
//
// CHAPTER 5 (WHAT THE NUMBERS CANNOT TELL US):
// ch5-attach-waffle | start: 4140 | dur: 1200 (40.0s, ~100 words)
// ch5-revenue-funnel | start: 5340 | dur: 1020 (34.0s, ~85 words)
// ch5-checklist | start: 6360 | dur: 1140 (38.0s, ~95 words)
//
// CHAPTER 6 (WHAT THE CRITICISM ACTUALLY SAYS):
// ch6-split-99 | start: 7500 | dur: 420 (14.0s, ~35 words)
// ch6-city-grid | start: 7920 | dur: 780 (26.0s, ~65 words)
// ch6-narrative-curve | start: 8700 | dur: 540 (18.0s, ~45 words)
// ch6-score-distribution | start: 9240 | dur: 780 (26.0s, ~65 words)
//
// CHAPTER 7 (WHAT THIS MEANS FOR THE INDUSTRY):
// ch7-ripple | start: 10020 | dur: 420 (14.0s, ~35 words)
// ch7-pricing-pressure | start: 10440 | dur: 720 (24.0s, ~60 words)
// ch7-retail-crossover | start: 11160 | dur: 660 (22.0s, ~55 words)
// ch7-industry-pyramid | start: 11820 | dur: 1380 (46.0s, ~115 words; SHARE pill)
//
// CHAPTER 8 (CLOSING TAKEAWAY & END CARD):
// ch8-three-truths | start: 13200 | dur: 1380 (46.0s, ~115 words)
// ch8-stress-test | start: 14580 | dur: 660 (22.0s, ~55 words)
// ch8-end-card | start: 15240 | dur: 180 (6.0s, minimal end card)
// Total: 15,420 frames (514.0s / 8m 34s)
// ============================================================================

export interface SceneItem2 {
d0?: number;
id: string;
start: number;
dur: number;
Component: React.FC;
}

const RAW_SCENES2: Array<{ id: string; dur: number; Component: React.FC }> = [
// Chapter 4
{ id: 'ch4-spec-card', dur: 780, Component: SceneCh4SpecCard },
{ id: 'ch4-no-disc-comparison', dur: 1380, Component: SceneCh4NoDiscComparison },
{ id: 'ch4-pc-gap', dur: 1260, Component: SceneCh4PcGap },
{ id: 'ch4-price-step', dur: 720, Component: SceneCh4PriceStep },

// Chapter 5
{ id: 'ch5-attach-waffle', dur: 1200, Component: SceneCh5AttachWaffle },
{ id: 'ch5-revenue-funnel', dur: 1020, Component: SceneCh5RevenueFunnel },
{ id: 'ch5-checklist', dur: 1140, Component: SceneCh5Checklist },

// Chapter 6
{ id: 'ch6-split-99', dur: 420, Component: SceneCh6Split99 },
{ id: 'ch6-city-grid', dur: 780, Component: SceneCh6CityGrid },
{ id: 'ch6-narrative-curve', dur: 540, Component: SceneCh6NarrativeCurve },
{ id: 'ch6-score-distribution', dur: 780, Component: SceneCh6ScoreDistribution },

// Chapter 7
{ id: 'ch7-ripple', dur: 420, Component: SceneCh7Ripple },
{ id: 'ch7-pricing-pressure', dur: 720, Component: SceneCh7PricingPressure },
{ id: 'ch7-retail-crossover', dur: 660, Component: SceneCh7RetailCrossover },
{ id: 'ch7-industry-pyramid', dur: 1380, Component: SceneCh7IndustryPyramid },

// Chapter 8
{ id: 'ch8-three-truths', dur: 1380, Component: SceneCh8ThreeTruths },
{ id: 'ch8-stress-test', dur: 660, Component: SceneCh8StressTest },
{ id: 'ch8-end-card', dur: 450, Component: SceneCh8EndCard },
];

export const SCENES2: SceneItem2[] = RAW_SCENES2.reduce<SceneItem2[]>((acc, item) => {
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

export const GtaVideo2: React.FC = () => {
return (
<AbsoluteFill style={{ backgroundColor: 'transparent', fontFamily: FONTS.body, color: COLORS.white }}>
{SCENES2.map(({ id, start, dur, d0, Component }: any) => (
<Sequence key={id} from={start} durationInFrames={dur} name={id}>
<SceneFadeWrapper dur={dur}>
<TimeScaleCtx.Provider value={d0 / dur}><Component /></TimeScaleCtx.Provider>
</SceneFadeWrapper>
</Sequence>
))}
</AbsoluteFill>
);
};

