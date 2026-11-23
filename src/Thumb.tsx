import React from 'react';
import {AbsoluteFill, Img, staticFile, delayRender, continueRender} from 'remotion';
const SERIF = "'CG','Georgia',serif"; const SANS = "'IN','Helvetica',sans-serif";
const C = {cream: '#f7efe2', amber: '#ffb347', cyan: '#6fe0d8', rose: '#ff6f83'};
const Fonts: React.FC = () => {
  const [h] = React.useState(() => delayRender('f'));
  React.useEffect(() => {
    const f = (n: string) => staticFile('fonts/' + n);
    const css = `@font-face{font-family:'CG';font-weight:700;font-style:italic;src:url(${f('cormorant-garamond-latin-700-italic.woff2')}) format('woff2');}@font-face{font-family:'CG';font-weight:700;font-style:normal;src:url(${f('cormorant-garamond-latin-700-normal.woff2')}) format('woff2');}@font-face{font-family:'IN';font-weight:700;src:url(${f('in700.woff2')}) format('woff2');}`;
    const st = document.createElement('style'); st.innerHTML = css; document.head.appendChild(st);
    Promise.all([document.fonts.load("italic 700 40px 'CG'"), document.fonts.load("700 40px 'CG'"), document.fonts.load("700 40px 'IN'")]).then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
  return null;
};
const Logo = () => <Img src={staticFile('emblem.png')} style={{position: 'absolute', right: 40, top: 30, width: 66, height: 93, filter: 'drop-shadow(0 2px 12px rgba(0,0,0,.7))'}} />;
const Shade = ({a = 0.55}: {a?: number}) => <AbsoluteFill style={{background: `linear-gradient(90deg, rgba(5,16,15,${a + 0.3}), rgba(5,16,15,${a * 0.35}) 70%)`}} />;
export const T1: React.FC = () => (
  <AbsoluteFill style={{background: '#05100f'}}><Fonts />
    <Img src={staticFile('tb1.jpg')} style={{width: 1280, height: 720, objectFit: 'cover', filter: 'saturate(.85) contrast(1.1)'}} /><Shade />
    <div style={{position: 'absolute', left: 60, top: 70, fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: C.amber}}>LYMPHATIC DRAINAGE</div>
    <div style={{position: 'absolute', left: 60, top: 130, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 150, lineHeight: 0.95, color: C.cream, textShadow: '0 6px 40px rgba(0,0,0,.8)'}}>Slimming<br />hack?<div style={{position: 'absolute', left: 0, top: '44%', width: '100%', height: 12, background: C.rose, transform: 'rotate(-4deg)'}} /></div>
    <div style={{position: 'absolute', left: 60, top: 470, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 118, lineHeight: 1, color: C.cyan, textShadow: '0 6px 40px rgba(0,0,0,.8)'}}>Fluid,<br />not fat.</div>
    <Logo />
  </AbsoluteFill>
);
export const T2: React.FC = () => (
  <AbsoluteFill style={{background: '#05100f'}}><Fonts />
    <Img src={staticFile('tb3.jpg')} style={{width: 1280, height: 720, objectFit: 'cover', filter: 'saturate(.8) contrast(1.1) brightness(.9)'}} /><Shade a={0.5} />
    <div style={{position: 'absolute', left: 60, top: 60, fontFamily: SERIF, fontStyle: 'normal', fontWeight: 700, fontSize: 330, lineHeight: 1, color: C.cyan, textShadow: '0 6px 50px rgba(0,0,0,.8)'}}>84%</div>
    <div style={{position: 'absolute', left: 70, top: 400, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 96, lineHeight: 1.02, color: C.cream, textShadow: '0 6px 40px rgba(0,0,0,.8)'}}>of fat leaves<br />through your lungs</div>
    <div style={{position: 'absolute', left: 70, top: 625, fontFamily: SANS, fontWeight: 700, fontSize: 36, letterSpacing: 6, color: C.rose}}>NOT YOUR LYMPH NODES</div>
    <Logo />
  </AbsoluteFill>
);

const Chip: React.FC<{children: React.ReactNode; bg: string; c?: string; style?: React.CSSProperties}> = ({children, bg, c = '#fff', style}) => <div style={{position: 'absolute', background: bg, color: c, fontFamily: SANS, fontWeight: 700, letterSpacing: 4, padding: '10px 26px', textTransform: 'uppercase', boxShadow: '0 8px 30px rgba(0,0,0,.5)', ...style}}>{children}</div>;
export const T3: React.FC = () => (
  <AbsoluteFill style={{background: '#05100f'}}><Fonts />
    <Img src={staticFile('tb1.jpg')} style={{width: 1280, height: 720, objectFit: 'cover', filter: 'saturate(1.15) contrast(1.2) brightness(.95)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,10,10,.92), rgba(5,10,10,.55) 55%, rgba(5,10,10,0) 85%)'}} />
    <Chip bg={C.rose} style={{left: 50, top: 46, fontSize: 40}}>Ananya Panday's massage</Chip>
    <div style={{position: 'absolute', left: 50, top: 130, fontFamily: SANS, fontWeight: 700, fontSize: 118, lineHeight: 1.0, color: '#fff', textTransform: 'uppercase', textShadow: '0 6px 30px rgba(0,0,0,.9)'}}>Makes you<br /><span style={{color: '#ffd23f'}}>slim?</span></div>
    <Chip bg="#ffd23f" c="#111" style={{left: 0, bottom: 70, fontSize: 56, padding: '14px 60px 14px 50px'}}>What science says</Chip>
    <div style={{position: 'absolute', left: 50, bottom: 14, fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: C.cyan}}>FLUID, NOT FAT</div>
    <Logo />
  </AbsoluteFill>
);
export const T4: React.FC = () => (
  <AbsoluteFill style={{background: '#05100f'}}><Fonts />
    <Img src={staticFile('tb1.jpg')} style={{position: 'absolute', left: 0, width: 640, height: 720, objectFit: 'cover', objectPosition: '75% 50%', filter: 'saturate(1.1) contrast(1.15)'}} />
    <Img src={staticFile('tb3.jpg')} style={{position: 'absolute', left: 640, width: 640, height: 720, objectFit: 'cover', objectPosition: '50% 50%', filter: 'saturate(.9) contrast(1.15)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(120,10,30,.62) 0%, rgba(120,10,30,.35) 50%, rgba(0,70,70,.45) 50%, rgba(0,40,45,.7) 100%)'}} />
    <div style={{position: 'absolute', left: 36, top: 40, fontFamily: SANS, fontWeight: 700, fontSize: 34, letterSpacing: 5, color: '#fff', background: C.rose, padding: '8px 22px'}}>ANANYA PANDAY</div>
    <div style={{position: 'absolute', left: 36, top: 130, width: 580, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 92, lineHeight: 1.0, color: '#fff', textShadow: '0 6px 30px rgba(0,0,0,.9)'}}>“Lymphatic massage before the show”</div>
    <div style={{position: 'absolute', left: 676, top: 40, fontFamily: SANS, fontWeight: 700, fontSize: 34, letterSpacing: 5, color: '#111', background: '#ffd23f', padding: '8px 22px'}}>SCIENCE SAYS</div>
    <div style={{position: 'absolute', left: 676, top: 120, fontFamily: SERIF, fontWeight: 700, fontSize: 250, lineHeight: 1, color: C.cyan, textShadow: '0 6px 40px rgba(0,0,0,.9)'}}>84%</div>
    <div style={{position: 'absolute', left: 676, top: 390, width: 570, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 78, lineHeight: 1.02, color: '#fff', textShadow: '0 6px 30px rgba(0,0,0,.9)'}}>of fat leaves through the lungs</div>
    <div style={{position: 'absolute', left: 640 - 55, top: 300, width: 110, height: 110, borderRadius: 55, background: '#fff', color: '#111', fontFamily: SANS, fontWeight: 700, fontSize: 46, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 30px rgba(0,0,0,.6)'}}>VS</div>
    <div style={{position: 'absolute', left: 36, bottom: 40, fontFamily: SANS, fontWeight: 700, fontSize: 44, letterSpacing: 4, color: '#ffd23f', textShadow: '0 4px 20px rgba(0,0,0,.9)'}}>DOES IT MAKE YOU SLIM?</div>
  </AbsoluteFill>
);

export const T5: React.FC = () => (
  <AbsoluteFill style={{background: '#05100f'}}><Fonts />
    <Img src={staticFile('ananya.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 660, height: 720, objectFit: 'cover', objectPosition: '50% 8%', filter: 'saturate(1.1) contrast(1.12)'}} />
    <Img src={staticFile('tb3.jpg')} style={{position: 'absolute', left: 640, width: 640, height: 720, objectFit: 'cover', filter: 'saturate(.9) contrast(1.15)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 38%, rgba(10,10,20,.55) 50%, rgba(0,40,45,.55) 52%, rgba(0,40,45,.78) 100%)'}} />
    <div style={{position: 'absolute', left: 0, top: 330, width: 640, height: 300, background: 'linear-gradient(rgba(0,0,0,0), rgba(0,0,0,.78) 45%)'}} /><div style={{position: 'absolute', left: 24, top: 425, width: 600, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 56, lineHeight: 1.02, color: '#fff', textShadow: '0 4px 24px rgba(0,0,0,.95)'}}>Had a lymphatic drainage massage to fit her outfit</div><div style={{position: 'absolute', left: 20, top: 345, fontFamily: SANS, fontWeight: 700, fontSize: 40, letterSpacing: 4, color: '#fff', background: C.rose, padding: '8px 22px'}}>ANANYA PANDAY</div>
    <div style={{position: 'absolute', left: 676, top: 40, fontFamily: SANS, fontWeight: 700, fontSize: 34, letterSpacing: 5, color: '#111', background: '#ffd23f', padding: '8px 22px'}}>SCIENCE SAYS</div>
    <div style={{position: 'absolute', left: 676, top: 110, fontFamily: SERIF, fontWeight: 700, fontSize: 250, lineHeight: 1, color: C.cyan, textShadow: '0 6px 40px rgba(0,0,0,.9)'}}>84%</div>
    <div style={{position: 'absolute', left: 676, top: 380, width: 570, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 76, lineHeight: 1.02, color: '#fff', textShadow: '0 6px 30px rgba(0,0,0,.9)'}}>of fat leaves through the lungs</div>
    <div style={{position: 'absolute', left: 640 - 55, top: 300, width: 110, height: 110, borderRadius: 55, background: '#fff', color: '#111', fontFamily: SANS, fontWeight: 700, fontSize: 46, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 30px rgba(0,0,0,.6)'}}>VS</div>
    <div style={{position: 'absolute', left: 0, bottom: 0, width: 1280, background: '#ffd23f', color: '#111', fontFamily: SANS, fontWeight: 700, fontSize: 46, letterSpacing: 3, padding: '14px 24px', textTransform: 'uppercase', whiteSpace: 'nowrap'}}>Does lymphatic massage make you slim?</div>
  </AbsoluteFill>
);
