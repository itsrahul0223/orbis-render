// Science Today design tokens — the ONLY place colours/type/motion values live (broadcast-motion-design-system).
// Colours sampled 29 Nov 2026 from the channel logo (s900 avatar) and banner (UCKsyW9ttHdloHiz01ePyGpw).
import {Easing} from 'remotion';

export const color = {
  // deep teal-navy room taken from the banner (#093B46 → #094B6E), pushed darker for documentary contrast
  bg: {base: '#05181E', raised: '#0A2C35', overlay: '#0E3B47'},
  ink: {primary: '#F4FBF8', secondary: 'rgba(244,251,248,0.72)', tertiary: 'rgba(244,251,248,0.46)'},
  accent: '#F5C84C',                       // logo gold (#F7D653 / banner rule #E8C25D) — the ONE highlight colour
  accentDim: 'rgba(245,200,76,0.32)',
  signal: '#18BCA3',                       // logo teal glow — fields, orbits, field lines, data series (not emphasis)
  signalDim: 'rgba(24,188,163,0.30)',
  deep: '#0A2E5E',                         // logo navy corner — gradients, 3D fog
  up: '#18BCA3',
  down: '#FF6B5A',                         // warning/weakening, always paired with a label (colour-blind safe)
  paper: '#EEF3F1',                        // DocumentCard (journal / agency page)
  highlighter: 'rgba(245,200,76,0.38)',
  stroke: 'rgba(244,251,248,0.12)',
};

export const font = {
  head: 'ST-Head',  // Inter 700 (OFL) — matches the banner wordmark
  body: 'ST-Body',  // Switzer 500/600 (Fontshare ITF FFL)
  num: 'ST-Head',   // Inter with font-feature-settings 'tnum' — all numbers
  deva: 'ST-Deva',  // Mukta 600/700 (OFL) — Devanagari on Hindi thumbnails/titles only (fetched by workflow)
};

export const type = {
  label: {size: 26, track: 0.08, lh: 1.2},
  caption: {size: 34, track: 0.01, lh: 1.3},
  body: {size: 42, track: 0, lh: 1.3},
  subhead: {size: 64, track: -0.01, lh: 1.1},
  head: {size: 96, track: -0.02, lh: 1.0},
  hero: {size: 136, track: -0.03, lh: 0.96},
  stat: {size: 260, track: -0.04, lh: 0.9},
};

export const space = {unit: 8, margin: 120, columns: 12, colW: 116, gutter: 24};
export const radius = {none: 0, sm: 12, lg: 24, pill: 999};
export const shadow = '0 30px 80px rgba(0,0,0,0.38)';

// Personality: curious, calm, cinematic (Kurzgesagt-clean meets ESA documentary). No overshoot.
export const motion = {
  xs: 8, s: 14, m: 22, l: 34, stagger: 2,
  enter: Easing.bezier(0.16, 1, 0.3, 1),
  exit: Easing.bezier(0.7, 0, 0.84, 0),
  move: Easing.bezier(0.65, 0, 0.35, 1),
};

// Channel logo bug: on every frame of every video (Rahul, 29 Nov 2026)
export const logo = {
  src: 'brand/science-today/logo_900.png',
  bug: {size: 72, right: 56, top: 48, opacity: 0.85}, // top-right, clear of YouTube's own overlays
  endCard: {size: 260},
};

export const finish = {grain: 0.03, vignette: 0.22, halation: 0.25};
export const grade = 'eq=contrast=1.05:brightness=-0.02:saturation=0.9,colorbalance=bs=0.05:bm=0.04:gm=0.02';
