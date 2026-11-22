import React from 'react';
import {AbsoluteFill, OffthreadVideo, Img, staticFile, delayRender, continueRender} from 'remotion';

const CD = "'ClashD', sans-serif"; const SW = "'Switzer', sans-serif";
const Fonts: React.FC = () => {
  const [h] = React.useState(() => delayRender('fonts4'));
  React.useEffect(() => {
    const css = ['500','600','700'].map(w => `@font-face{font-family:'ClashD';font-weight:${w};src:url(${staticFile('fonts/clash-display-'+w+'.woff2')}) format('woff2');}`).concat(['500','600','700'].map(w => `@font-face{font-family:'Switzer';font-weight:${w};src:url(${staticFile('fonts/switzer-'+w+'.woff2')}) format('woff2');}`)).join('\n');
    const st = document.createElement('style'); st.innerHTML = css; document.head.appendChild(st);
    Promise.all([document.fonts.load("700 40px 'ClashD'"), document.fonts.load("600 40px 'Switzer'")]).then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
  return null;
};
const Bg: React.FC<{from: number; dim: number}> = ({from, dim}) => (
  <>
    <OffthreadVideo src={staticFile('bg/pexels_gradient_29397255.mp4')} muted startFrom={from} endAt={from + 2} style={{width: 1920, height: 1080, objectFit: 'cover'}} />
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, rgba(14,4,34,${dim}) 0%, rgba(10,3,26,${dim + 0.25}) 100%)`}} />
  </>
);
const Logo = () => <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', right: 56, top: 48, width: 110, height: 110, borderRadius: 24, boxShadow: '0 6px 30px rgba(0,0,0,.6)'}} />;
const Pill: React.FC<{t: string; c: string; style?: React.CSSProperties}> = ({t, c, style}) => (
  <div style={{display: 'inline-block', fontFamily: SW, fontWeight: 700, fontSize: 46, letterSpacing: 6, color: '#160a2c', background: c, padding: '12px 34px', borderRadius: 999, whiteSpace: 'nowrap', ...style}}>{t}</div>
);

export const GtaThumb: React.FC<{v: 'A' | 'B' | 'C'}> = ({v}) => {
  const glow = '0 12px 90px rgba(255,61,139,.65)';
  return (
    <AbsoluteFill style={{background: '#12062a'}}>
      <Fonts />
      <Bg from={v === 'A' ? 60 : v === 'B' ? 330 : 600} dim={0.35} />
      {v === 'A' && (<>
        <div style={{position: 'absolute', left: 40, top: 150, fontFamily: CD, fontWeight: 700, fontSize: 700, lineHeight: 1, letterSpacing: -26, color: '#fff', textShadow: glow, whiteSpace: 'nowrap'}}>99</div>
        <div style={{position: 'absolute', left: 960, top: 250, fontFamily: CD, fontWeight: 700, fontSize: 190, lineHeight: 1, color: '#6ee7a8', textShadow: '0 8px 60px rgba(0,0,0,.6)', whiteSpace: 'nowrap'}}>$3.79B</div>
        <Pill t="DAY ONE · OFFICIAL" c="#6ee7a8" style={{position: 'absolute', left: 970, top: 500}} />
        <div style={{position: 'absolute', left: 970, top: 650, fontFamily: CD, fontWeight: 600, fontSize: 64, color: '#fff', lineHeight: 1.15, whiteSpace: 'nowrap'}}>GTA 6<br/>HARDER THAN IT LOOKS</div>
      </>)}
      {v === 'B' && (<>
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
          <circle cx="620" cy="560" r="400" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="34" />
          <circle cx="620" cy="560" r="400" fill="none" stroke="#6ee7a8" strokeWidth="34" strokeLinecap="round" strokeDasharray={`${2*Math.PI*400*0.99} ${2*Math.PI*400}`} transform="rotate(-90 620 560)" />
        </svg>
        <div style={{position: 'absolute', left: 220, top: 330, width: 800, textAlign: 'center', fontFamily: CD, fontWeight: 700, fontSize: 470, lineHeight: 1, color: '#fff', textShadow: glow}}>99</div>
        <div style={{position: 'absolute', left: 1110, top: 230, fontFamily: SW, fontWeight: 700, fontSize: 54, letterSpacing: 8, color: 'rgba(255,255,255,.85)', whiteSpace: 'nowrap'}}>GTA 6 · DAY ONE</div>
        <div style={{position: 'absolute', left: 1110, top: 320, fontFamily: CD, fontWeight: 700, fontSize: 175, color: '#6ee7a8', whiteSpace: 'nowrap', lineHeight: 1}}>$3.79B</div>
        <Pill t="OFFICIAL" c="#6ee7a8" style={{position: 'absolute', left: 1120, top: 540}} />
        <div style={{position: 'absolute', left: 1110, top: 690, fontFamily: CD, fontWeight: 600, fontSize: 72, color: '#fff', lineHeight: 1.1, whiteSpace: 'nowrap'}}>HARDER THAN<br/>IT LOOKS</div>
      </>)}
      {v === 'C' && (<>
        <div style={{position: 'absolute', left: 0, width: 1920, top: 70, textAlign: 'center', fontFamily: SW, fontWeight: 700, fontSize: 60, letterSpacing: 14, color: 'rgba(255,255,255,.9)'}}>GTA 6 · IN ONE DAY</div>
        <div style={{position: 'absolute', left: 0, width: 1920, top: 190, textAlign: 'center', fontFamily: CD, fontWeight: 700, fontSize: 380, lineHeight: 1, letterSpacing: -10, color: '#6ee7a8', textShadow: '0 14px 100px rgba(0,0,0,.55)', whiteSpace: 'nowrap'}}>$3.79B</div>
        <div style={{position: 'absolute', left: 150, top: 800, display: 'flex', alignItems: 'center', gap: 36}}>
          <div style={{fontFamily: CD, fontWeight: 700, fontSize: 210, color: '#fff', lineHeight: 1, textShadow: glow}}>99</div>
          <div style={{fontFamily: CD, fontWeight: 600, fontSize: 80, color: '#fff', lineHeight: 1.05, whiteSpace: 'nowrap'}}>METACRITIC<br/>SCORE TOO</div>
        </div>
        <Pill t="OFFICIAL ESTIMATE" c="#ffd166" style={{position: 'absolute', right: 120, top: 860}} />
      </>)}
      <Logo />
    </AbsoluteFill>
  );
};
