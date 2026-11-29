// Orbis Report tokens — video 4 (SR-1 Freedom). New look per video (Hormuz doc); logo and name stay.
import {Easing} from 'remotion';
export const color = {
  bg: {base: '#07070F', raised: '#10111F', overlay: '#1A1C36'},
  ink: {primary: '#F3F1EA', secondary: 'rgba(243,241,234,0.72)', tertiary: 'rgba(243,241,234,0.48)'},
  accent: '#4FD8FF',                        // Cherenkov blue — the one highlight
  accentDim: 'rgba(79,216,255,0.28)',
  heat: '#FF7A45',                          // meaning only: heat, danger, deadline (always labelled)
  heatDim: 'rgba(255,122,69,0.28)',
  mars: '#C4502F',
  paper: '#F1EFE8', paperInk: '#15161F', highlighter: 'rgba(79,216,255,0.42)',
  stroke: 'rgba(243,241,234,0.12)',
};
export const font = {head: 'OR-Head' /* Bricolage Grotesque 700 */, body: 'OR-Body' /* IBM Plex Sans */, mono: 'OR-Mono' /* IBM Plex Mono */};
export const type = {label: 28, caption: 34, body: 44, subhead: 66, head: 104, hero: 140, stat: 270};
export const space = {unit: 8, margin: 120};
export const radius = {sm: 12, lg: 24};
export const shadow = '0 28px 70px rgba(0,0,0,0.30)';
export const motion = {xs: 8, s: 14, m: 22, l: 34, stagger: 2,
  enter: Easing.bezier(0.16, 1, 0.3, 1), exit: Easing.bezier(0.7, 0, 0.84, 0), move: Easing.bezier(0.65, 0, 0.35, 1)};
export const logo = {src: 'brand/orbis/logo_900.png', bug: {size: 72, right: 56, top: 48, opacity: 0.8}, endCard: {size: 260}};
export const finish = {grain: 0.03, vignette: 0.2};
