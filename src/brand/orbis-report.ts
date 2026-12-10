// Orbis Report design tokens: the ONLY place colours/type/motion values live (broadcast-motion-design-system).
// Sampled from the existing Orbis look in src/lib.tsx (dark navy, ice-blue, signal red; Cormorant serif display + Inter labels).
import {Easing} from 'remotion';

export const color = {
  bg: {base: '#050B1A', raised: '#0A1630', overlay: '#10224A'},
  ink: {primary: '#EAF2FF', secondary: 'rgba(234,242,255,0.72)', tertiary: 'rgba(234,242,255,0.46)'},
  accent: '#FF4A3A',                       // signal red: the ONE highlight colour (the thing being spoken)
  accentDim: 'rgba(255,74,58,0.32)',
  signal: '#8FBCFF',                       // ice blue: data series, fields, map lines
  signalDim: 'rgba(143,188,255,0.28)',
  warm: '#FF8F7E', cool: '#6FE0D8',        // anomaly ramp ends (warm = above normal, cool = below)
  up: '#FF4A3A', down: '#6FE0D8',
  paper: '#EEF3FA',                        // DocumentCard (WMO / NOAA page)
  highlighter: 'rgba(255,74,58,0.36)',
  stroke: 'rgba(234,242,255,0.12)',
};
export const font = {head: 'CG', body: 'IN', num: 'IN', deva: 'Mukta'};
export const type = {
  label: {size: 26, track: 0.08, lh: 1.2}, caption: {size: 34, track: 0.01, lh: 1.3}, body: {size: 42, track: 0, lh: 1.3},
  subhead: {size: 64, track: -0.01, lh: 1.1}, head: {size: 104, track: -0.02, lh: 1.0}, hero: {size: 150, track: -0.03, lh: 0.96}, stat: {size: 280, track: -0.04, lh: 0.9},
};
export const space = {unit: 8, margin: 120, columns: 12, colW: 116, gutter: 24};
export const radius = {none: 0, sm: 12, lg: 24, pill: 999};
export const shadow = '0 30px 80px rgba(0,0,0,0.4)';
export const motion = {
  xs: 8, s: 14, m: 22, l: 34, stagger: 2,
  enter: Easing.bezier(0.16, 1, 0.3, 1), exit: Easing.bezier(0.7, 0, 0.84, 0), move: Easing.bezier(0.65, 0, 0.35, 1),
};
export const logo = {src: 'orbis_icon.png', bug: {size: 72, right: 56, top: 48, opacity: 0.7}, endCard: {size: 260}};
export const finish = {grain: 0.03, vignette: 0.22, halation: 0.25};
export const grade = 'eq=contrast=1.05:brightness=-0.02:saturation=0.92,colorbalance=bs=0.05:bm=0.04:gm=0.0';
