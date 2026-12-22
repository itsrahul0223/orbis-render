import React, {useEffect} from 'react';
import {OffthreadVideo, AbsoluteFill, useCurrentFrame, useVideoConfig, delayRender, continueRender, Img, staticFile, interpolate, Easing} from 'remotion';
// @ts-ignore
import Aurora from './Aurora.jsx';
import {continueRender as cr2, delayRender as dr2, staticFile as sf2} from 'remotion';
const CD = "'ClashD', sans-serif"; const SW = "'Switzer', sans-serif";
const Fonts: React.FC = () => {
  const [h] = React.useState(() => dr2('fonts2'));
  React.useEffect(() => {
    const css = ['500','600','700'].map(w => `@font-face{font-family:'ClashD';font-weight:${w};src:url(${sf2('fonts/clash-display-'+w+'.woff2')}) format('woff2');}`).concat(['500','600','700'].map(w => `@font-face{font-family:'Switzer';font-weight:${w};src:url(${sf2('fonts/switzer-'+w+'.woff2')}) format('woff2');}`)).join('\n');
    const st = document.createElement('style'); st.innerHTML = css; document.head.appendChild(st);
    Promise.all([document.fonts.load("700 40px 'ClashD'"), document.fonts.load("600 40px 'ClashD'"), document.fonts.load("600 40px 'Switzer'")]).then(() => cr2(h)).catch(() => cr2(h));
  }, [h]);
  return null;
};

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ez = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});

const Card: React.FC<{x: number; label: string; value: string; tag: string; col: string; f: number; d: number}> = ({x, label, value, tag, col, f, d}) => {
  const p = ez(f, d, d + 24);
  return (
    <div style={{position: 'absolute', left: x, top: 640, width: 520, height: 250, borderRadius: 28, padding: '30px 36px', boxSizing: 'border-box', opacity: p, transform: `translateY(${(1 - p) * 40}px)`,
      background: 'linear-gradient(160deg, rgba(255,255,255,.14), rgba(255,255,255,.05))', border: '1px solid rgba(255,255,255,.28)', backdropFilter: 'blur(18px)', boxShadow: '0 24px 70px rgba(20,0,40,.45)'}}>
      <div style={{fontFamily: SW, fontWeight: 600, fontSize: 22, letterSpacing: 5, color: 'rgba(255,255,255,.75)'}}>{label}</div>
      <div style={{fontFamily: CD, fontWeight: 600, fontSize: 92, color: '#fff', marginTop: 14, lineHeight: 1}}>{value}</div>
      <div style={{marginTop: 18, display: 'inline-block', fontFamily: SW, fontWeight: 700, fontSize: 20, letterSpacing: 4, color: '#1a0a2e', background: col, padding: '6px 16px', borderRadius: 999}}>{tag}</div>
    </div>
  );
};

export const GtaSample: React.FC = () => {
  const f = useCurrentFrame(); const {fps, width, height} = useVideoConfig();
  useEffect(() => { const h = delayRender('gl'); const t = setTimeout(() => continueRender(h), 400); return () => clearTimeout(t); }, [f]);
  const score = Math.round(99 * ez(f, 20, 90));
  const o = ez(f, 6, 30);
  return (
    <AbsoluteFill style={{background: '#12062a'}}>
      <Fonts />
      <div style={{position: 'absolute', inset: 0, width, height}}>
        <OffthreadVideo src={staticFile('bg/pexels_gradient_29397255.mp4')} muted style={{width, height, objectFit: 'cover'}} />
      </div>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(18,6,42,.55) 0%, rgba(12,4,30,.25) 70%)'}} />
      <div style={{position: 'absolute', left: 0, width, top: 120, textAlign: 'center', fontFamily: SW, fontWeight: 600, fontSize: 28, letterSpacing: 10, color: 'rgba(255,255,255,.85)', opacity: ez(f, 4, 26)}}>METACRITIC · PS5 · OFFICIAL</div>
      <div style={{position: 'absolute', left: 0, width, top: 150, textAlign: 'center', fontFamily: CD, fontWeight: 700, fontSize: 420, lineHeight: 1.05, letterSpacing: -8, color: '#fff', textShadow: '0 10px 80px rgba(255,61,139,.55)', opacity: ez(f, 8, 30)}}>{score}</div>
      <Card x={130} label="BUDGET" value="$1–1.5B" tag="ESTIMATE" col="#ffd166" f={f} d={100} />
      <Card x={700} label="DAY ONE" value="~$1.84B" tag="ESTIMATE" col="#ffd166" f={f} d={118} />
      <Card x={1270} label="WEEK ONE" value="$3.3–5.2B" tag="PROJECTION" col="#7fd8ff" f={f} d={136} />
      <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', left: 64, top: 48, width: 96, height: 96, borderRadius: 20, opacity: o, boxShadow: '0 4px 24px rgba(0,0,0,.6)'}} />
    </AbsoluteFill>
  );
};
