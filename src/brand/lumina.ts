// Lumina design tokens: the only place colour/type/motion values live. Matches src/kit.tsx.
import {Easing} from 'remotion';

export const color = {
  bg: {base: '#0b0c0f', raised: '#14161b', overlay: '#1d2027'},
  ink: {primary: '#f6f1e4', secondary: '#a9a08c'},
  accent: '#D4AF37', accentSoft: '#f3dc92',
  danger: '#ee3b52', data: '#5ad1c7', good: '#4fd37f', caution: '#f5b942',
};
export const font = {head: 'CD', body: 'SW'}; // Clash Display, Switzer (public/fonts)
export const type = {label: 24, caption: 30, body: 40, subhead: 60, head: 88, hero: 132, stat: 240};
export const space = {unit: 8, margin: 120, shortsSafe: {top: 220, bottom: 1480, x: 80}};
export const motion = {
  s: 14, m: 22, l: 34, stagger: 2,
  enter: Easing.bezier(0.16, 1, 0.3, 1),
  exit: Easing.bezier(0.7, 0, 0.84, 0),
};
export const brand = {emblem: 'emblem.png', emblemBox: {w: 66, h: 93}};
