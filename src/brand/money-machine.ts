// Money Machine design tokens — the ONLY place colours/type/motion values live (broadcast-motion-design-system).
import {Easing} from 'remotion';

export const color = {
  bg: {base: '#0E1621', raised: '#152131', overlay: '#1C2B3F'},
  ink: {primary: '#FFFFFF', secondary: 'rgba(255,255,255,0.70)', tertiary: 'rgba(255,255,255,0.45)'},
  accent: '#FF3B30',
  accentDim: 'rgba(255,59,48,0.35)',
  up: '#34C77B',
  down: '#FF3B30',
  paper: '#F4F0E6', // DocumentCard
  highlighter: 'rgba(255,59,48,0.35)',
  stroke: 'rgba(255,255,255,0.12)',
};

export const font = {
  head: 'HG',   // Cabinet Grotesk 700/800 (Fontshare, ITF FFL)
  body: 'BD',   // Satoshi 500/700 (Fontshare, ITF FFL)
  mono: 'MN',   // JetBrains Mono 500/700 (OFL) — all numbers, tabular
  serif: 'IS',  // Instrument Serif Italic (OFL) — one emphasis word max
};

// 1080p type scale (px) with tracking (em) and line-height
export const type = {
  label: {size: 18, track: 0.1, lh: 1.2},
  caption: {size: 26, track: 0.02, lh: 1.3},
  body: {size: 36, track: 0, lh: 1.3},
  subhead: {size: 56, track: -0.01, lh: 1.1},
  head: {size: 84, track: -0.02, lh: 1.0},
  hero: {size: 128, track: -0.03, lh: 0.96},
  stat: {size: 240, track: -0.04, lh: 0.9},
};

export const space = {unit: 8, margin: 120, columns: 12, colW: 116, gutter: 24};
export const radius = {none: 0, sm: 12, lg: 24};
export const shadow = '0 30px 80px rgba(0,0,0,0.35)';

export const motion = {
  xs: 8, s: 14, m: 22, l: 34, stagger: 2, // frames @30fps
  enter: Easing.bezier(0.16, 1, 0.3, 1),
  exit: Easing.bezier(0.7, 0, 0.84, 0),
  move: Easing.bezier(0.65, 0, 0.35, 1),
};

export const finish = {grain: 0.03, vignette: 0.2, halation: 0.25};
export const grade =
  'eq=contrast=1.06:brightness=-0.02:saturation=0.85,colorbalance=bs=0.06:bm=0.03:rh=0.03,curves=preset=medium_contrast';
