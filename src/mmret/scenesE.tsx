import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Stage, ease, EO, GOLD, RED, GREEN, ICE, WHITE, HG, BD, MN, IS, Logo} from './theme';
import {Chip, Icon, Panel, Kinetic} from './parts';
import {SP} from './base';
const QR = require('qrcode');
export const WA_LINK = 'https://whatsapp.com/channel/0029Vb9PHDi7IUYOCbDnuX0P';
const QRM: {size: number; data: Uint8Array} = QR.create(WA_LINK, {errorCorrectionLevel: 'M'}).modules;

export const QrCode: React.FC<{size: number}> = ({size}) => {
  const n = QRM.size, cell = size / n; const rects: React.ReactElement[] = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (QRM.data[y * n + x]) rects.push(<rect key={x + '_' + y} x={x * cell} y={y * cell} width={cell + 0.4} height={cell + 0.4} fill="#0A111C" />);
  return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{background: '#fff', borderRadius: 10, padding: 8, boxSizing: 'content-box'}}>{rects}</svg>;
};

export const SubButton: React.FC<{t: number; at?: number; scale?: number}> = ({t, at = 0.6, scale = 1}) => {
  const press = ease(at, at + 0.12, t) - ease(at + 0.2, at + 0.4, t);
  const done = ease(at + 0.15, at + 0.5, t);
  const bell = Math.sin(Math.max(0, t - at - 0.5) * 22) * 18 * Math.exp(-Math.max(0, t - at - 0.5) * 2.2) * ease(at + 0.5, at + 0.55, t);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 22, transform: `scale(${scale})`, transformOrigin: 'left center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '20px 40px', borderRadius: 999, background: done > 0.5 ? 'linear-gradient(180deg,#3a3f4c,#232834)' : 'linear-gradient(180deg,#ff5a4f,#e0261b)', boxShadow: `0 ${10 - 8 * press}px 0 ${done > 0.5 ? '#12151c' : '#9b140c'}, 0 24px 60px rgba(0,0,0,.5), 0 0 50px ${done > 0.5 ? 'transparent' : 'rgba(255,59,48,.5)'}`, transform: `translateY(${press * 8}px)`, fontFamily: HG, fontWeight: 800, fontSize: 52, color: WHITE}}>
        {done > 0.5 ? <Icon k="check" size={50} color={GREEN} /> : <svg width="44" height="44" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#fff" /></svg>}
        {done > 0.5 ? 'Subscribed' : 'Subscribe'}
      </div>
      <div style={{width: 84, height: 84, borderRadius: 42, background: 'rgba(255,255,255,.12)', border: '2px solid rgba(255,255,255,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${bell}deg)`, transformOrigin: '50% 15%'}}>
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" /></svg>
      </div>
    </div>
  );
};
export const ShareButton: React.FC<{t: number; at?: number}> = ({t, at = 0.6}) => {
  const p = ease(at, at + 0.7, t, EO);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 38px', borderRadius: 999, background: 'linear-gradient(180deg,#2c80ff,#1759c9)', boxShadow: '0 10px 0 #0e3a85, 0 24px 60px rgba(0,0,0,.5), 0 0 50px rgba(44,128,255,.45)', fontFamily: HG, fontWeight: 800, fontSize: 50, color: WHITE}}>
      <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{transform: `translateX(${p * 6}px)`}}><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" /><path d="M16 6l-4-4-4 4" /><path d="M12 2v13" /></svg>
      Share
    </div>
  );
};

// mid-video overlays (sit on top of any scene): sub pill, share pill, QR ad
export const Slide: React.FC<{t: number; a: number; len: number; children: React.ReactNode; x: number; y: number}> = ({t, a, len, children, x, y}) => {
  const lt = t - a; if (lt < -0.1 || lt > len + 0.6) return null;
  const inn = ease(0, 0.6, lt, EO), out = ease(len, len + 0.5, lt);
  return <div style={{position: 'absolute', left: x + (1 - inn) * 500 + out * 500, top: y, opacity: inn * (1 - out)}}>{children}</div>;
};
export const QrAd: React.FC<{t: number}> = ({t}) => (
  <div style={{width: 360, padding: 22, borderRadius: 24, background: 'linear-gradient(160deg, rgba(30,46,76,.94), rgba(10,17,28,.96))', border: '1.5px solid rgba(255,255,255,.2)', boxShadow: '0 30px 70px rgba(0,0,0,.55)', display: 'flex', gap: 18, alignItems: 'center'}}>
    <QrCode size={120} />
    <div><div style={{fontFamily: MN, fontWeight: 700, fontSize: 17, color: GOLD, letterSpacing: '0.14em'}}>SCAN · FREE</div><div style={{fontFamily: HG, fontWeight: 800, fontSize: 30, color: WHITE, lineHeight: 1.05, marginTop: 6}}>Lumina Care</div><div style={{fontFamily: BD, fontWeight: 500, fontSize: 19, color: ICE, marginTop: 4}}>WhatsApp channel · health tips</div></div>
  </div>
);

export const SubScene: React.FC<SP> = ({t, c}) => {
  const k = c('subscribe');
  return (
    <Stage tone="warm">
      <Kinetic t={t} x={0} y={250} size={110} maxW={1920} align="center" words={[{w: 'Subscribe', at: k, color: RED}, {w: 'to', at: k + 0.2}, {w: 'Money', at: k + 0.35}, {w: 'Machine', at: k + 0.5, color: RED}]} />
      <div style={{position: 'absolute', left: 600, top: 560}}><SubButton t={t} at={2.2} scale={1.25} /></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', fontFamily: BD, fontWeight: 500, fontSize: 38, color: ICE, opacity: ease(c('follow'), c('follow') + 0.5, t)}}>next: we follow the money behind the headlines</div>
    </Stage>
  );
};
export const ShareScene: React.FC<SP> = ({t, c}) => (
  <Stage tone="warm">
    <Kinetic t={t} x={0} y={230} size={96} maxW={1920} align="center" words={[{w: 'Share', at: c('share'), color: '#6aa6ff'}, {w: 'this', at: c('this video')}, {w: 'with', at: c('with one')}, {w: 'one', at: c('one person'), color: GOLD}, {w: 'person.', at: c('person'), color: GOLD}]} />
    <div style={{position: 'absolute', left: 760, top: 520}}><ShareButton t={t} at={c('person')} /></div>
    <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
      {[0, 1, 2, 3].map((i) => { const p = ease(c('who keeps') + i * 0.15, c('who keeps') + 0.7 + i * 0.15, t); const ang = -2.4 + i * 0.55; return <g key={i} opacity={p}><circle cx={960 + Math.cos(ang) * 420 * p} cy={560 + Math.sin(ang) * 220 * p + 100} r="44" fill="rgba(255,255,255,.1)" stroke={GOLD} strokeWidth="3" /><circle cx={960 + Math.cos(ang) * 420 * p} cy={560 + Math.sin(ang) * 220 * p + 80} r="14" fill={GOLD} /></g>; })}
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', fontFamily: BD, fontWeight: 700, fontSize: 40, color: ICE, opacity: ease(c('keeps'), c('keeps') + 0.5, t)}}>…the one who keeps asking whether to buy gold</div>
  </Stage>
);
export const EndScene: React.FC<SP> = ({t}) => (
  <Stage tone="warm">
    <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: ease(0, 0.8, t)}}>
      <Logo size={190} />
      <div style={{fontFamily: HG, fontWeight: 800, fontSize: 100, color: WHITE, letterSpacing: -3, marginTop: 14}}>Money <span style={{color: RED}}>Machine</span></div>
      <div style={{fontFamily: IS, fontStyle: 'italic', fontSize: 50, color: GOLD, marginTop: 6}}>how the money really works</div>
    </div>
    <div style={{position: 'absolute', left: 360, top: 600}}><SubButton t={t} at={1.2} scale={1.1} /></div>
    <div style={{position: 'absolute', left: 1180, top: 596}}><ShareButton t={t} at={2.0} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', fontFamily: BD, fontWeight: 500, fontSize: 28, color: 'rgba(255,255,255,.7)', opacity: ease(1.5, 2.2, t)}}>Sources: Delta Air Lines FY2025 10-K · American Airlines and United Airlines 10-Ks · United Airlines 2020 filing · Skift</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', fontFamily: BD, fontWeight: 700, fontSize: 30, color: ICE, opacity: ease(2, 2.6, t)}}>Not financial advice. Educational content only. AI-generated voice and visuals. Get free health tips: Lumina Care app and WhatsApp channel.</div>
  </Stage>
);

export const Recap: React.FC<SP> = ({t, c}) => (
  <Stage tone="warm">
    <Kinetic t={t} x={0} y={210} size={84} maxW={1920} align="center" words={[{w: 'The', at: c('the gold story')}, {w: 'gold', at: c('gold story'), color: GOLD}, {w: 'story,', at: c('story'), color: GOLD}, {w: 'more', at: c('more clearly')}, {w: 'clearly.', at: c('clearly'), serif: true}]} />
    {[['bank', 'WHO BOUGHT', GOLD], ['ring', 'WHO STOPPED', RED], ['fund', 'WHAT NEXT', ICE]].map(([ic, l, col], i) => <Panel key={i} x={200 + i * 540} y={460} w={480} h={340} t={t - 0.4 - i * 0.35} glow={(col as string) + '55'}><div style={{textAlign: 'center'}}><Icon k={ic as any} size={110} color={col as string} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 44, color: col as string, marginTop: 20}}>{l}</div></div></Panel>)}
  </Stage>
);
