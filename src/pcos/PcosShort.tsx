import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, spring, interpolate, useCurrentFrame, Easing} from 'remotion';
import {FontLoader, GOLD, GOLD2, INK, DIM, TEAL, RED, CD, SW} from '../lumina/kit';

export const PCOS_FPS = 30;
export const PCOS_FRAMES = Math.round(57.4 * PCOS_FPS);
const PINK = '#ff6f9c', PINK2 = '#ffd36e';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const f2s = (f: number) => f / PCOS_FPS;

type Kind = 'hook' | 'qmark' | 'dots' | 'dots2' | 'worry' | 'balance' | 'three' | 's1' | 's2gap' | 's2' | 's2b' | 's3' | 's3b' | 'check' | 'nodiag' | 'notonly' | 'sugar' | 'sugar2' | 'life' | 'life2' | 'doc' | 'share' | 'end';
type Shot = {a: number; b: number; clip: number; ss: number; k: Kind; zoom?: [number, number]; pan?: [number, number]};
// beat table (times from voice segment timings, see ep-pcos-short/beats)
export const SHOTS: Shot[] = [
  {a: 0.0, b: 2.0, clip: 1, ss: 0.0, k: 'hook', zoom: [1.0, 1.12]},
  {a: 2.0, b: 4.0, clip: 1, ss: 4.0, k: 'qmark', zoom: [1.05, 1.2]},
  {a: 4.0, b: 6.5, clip: 2, ss: 0.0, k: 'dots', zoom: [1.0, 1.1]},
  {a: 6.5, b: 8.7, clip: 2, ss: 3.5, k: 'dots2', zoom: [1.1, 1.18]},
  {a: 8.7, b: 11.0, clip: 1, ss: 5.6, k: 'worry', zoom: [1.1, 1.0]},
  {a: 11.0, b: 14.2, clip: 3, ss: 0.0, k: 'balance', zoom: [1.0, 1.14]},
  {a: 14.2, b: 16.12, clip: 3, ss: 3.3, k: 'three', zoom: [1.14, 1.04]},
  {a: 16.12, b: 19.62, clip: 4, ss: 0.0, k: 's1', zoom: [1.0, 1.12]},
  {a: 19.62, b: 22.76, clip: 4, ss: 3.6, k: 's2gap', zoom: [1.12, 1.2]},
  {a: 22.76, b: 25.0, clip: 5, ss: 0.0, k: 's2', zoom: [1.0, 1.12]},
  {a: 25.0, b: 27.12, clip: 5, ss: 2.4, k: 's2b', zoom: [1.12, 1.2]},
  {a: 27.12, b: 29.6, clip: 6, ss: 0.0, k: 's3', zoom: [1.0, 1.12]},
  {a: 29.6, b: 32.12, clip: 6, ss: 2.6, k: 's3b', zoom: [1.12, 1.22]},
  {a: 32.12, b: 35.1, clip: 7, ss: 0.0, k: 'check', zoom: [1.0, 1.1]},
  {a: 35.1, b: 37.14, clip: 7, ss: 3.2, k: 'nodiag', zoom: [1.1, 1.18]},
  {a: 37.14, b: 39.8, clip: 5, ss: 4.0, k: 'notonly', zoom: [1.0, 1.12]},
  {a: 39.8, b: 42.0, clip: 7, ss: 5.0, k: 'sugar', zoom: [1.1, 1.25]},
  {a: 42.0, b: 44.0, clip: 7, ss: 5.9, k: 'sugar2', zoom: [1.25, 1.1]},
  {a: 44.0, b: 46.12, clip: 8, ss: 0.0, k: 'life', zoom: [1.0, 1.1]},
  {a: 46.12, b: 48.94, clip: 8, ss: 2.5, k: 'life2', zoom: [1.1, 1.2]},
  {a: 48.94, b: 52.1, clip: 1, ss: 2.0, k: 'doc', zoom: [1.0, 1.14]},
  {a: 52.1, b: 54.02, clip: 8, ss: 5.0, k: 'share', zoom: [1.0, 1.12]},
  {a: 54.02, b: 57.4, clip: 2, ss: 4.6, k: 'end', zoom: [1.1, 1.2]},
];

const CAPS: [number, number, string][] = [
  [0.0, 3.32, 'Period late aate hain, aur sab kehte hain, theek ho jayega?'],
  [4.0, 8.7, 'Bharat mein lagbhag har nau mein se ek ladki ko PCOS ho sakta hai,'],
  [8.7, 10.4, 'aur zyadatar ko pata hi nahi chalta.'],
  [11.0, 14.2, 'PCOS matlab badan ke hormone ka balance bigad jaana.'],
  [14.2, 16.12, 'Iske teen nishaan hote hain.'],
  [16.12, 19.62, 'Pehla, period saal mein aath baar se kam aayein,'],
  [19.62, 22.76, 'ya do periods ke beech 35 din se zyada ka gap ho.'],
  [22.76, 27.12, 'Doosra, chehre ya pet par zyada baal, aur bahut pimples.'],
  [27.12, 32.12, 'Teesra, ultrasound mein ovary mein bahut saare chhote follicle dikhein.'],
  [32.12, 35.1, 'Do nishaan hon, toh doctor PCOS bata sakte hain.'],
  [35.1, 37.14, 'Khud se PCOS mat maan lena.'],
  [37.14, 39.78, 'PCOS sirf periods ka masla nahi hai.'],
  [39.78, 41.74, 'Isse sugar ka khatra badhta hai,'],
  [41.74, 44.0, 'toh jaanch ke time sugar test karwayein.'],
  [44.0, 46.12, 'Pehla kadam dawa nahi,'],
  [46.12, 48.94, 'roz chalna, kam meetha aur poori neend hai.'],
  [48.94, 52.1, 'Periods irregular hain? Doctor se baat karein.'],
  [52.1, 54.02, 'Ye video apni behen ko bhejein.'],
  [54.02, 56.98, 'Channel ko subscribe karein, aur video save kar lein.'],
];
const KEY = /^(PCOS|nau|ek|teen|aath|35|do|Pehla|Doosra|Teesra|sugar|dawa|subscribe|save|bhejein\.?|doctor)[,.?]?$/i;

// ---------- shared pieces ----------
const sp = (f: number, d = 0, cfg = {damping: 14, stiffness: 120, mass: 0.8}) => spring({frame: f - d, fps: PCOS_FPS, config: cfg});

const Footage: React.FC<{s: Shot; len: number}> = ({s, len}) => {
  const f = useCurrentFrame();
  const t = f / Math.max(1, len);
  const e = Easing.inOut(Easing.cubic)(t);
  const [z0, z1] = s.zoom ?? [1, 1.1];
  const z = Math.max(1.13, z0 + (z1 - z0) * e);
  const [px, py] = s.pan ?? [0, 0];
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#0b0c0f'}}>
      <AbsoluteFill style={{transform: `translateY(95px) scale(${z}) translate(${px * e}px, ${py * e}px)`, transformOrigin: '50% 45%'}}>
        <OffthreadVideo src={staticFile(`pcos/c${s.clip}.mp4`)} startFrom={Math.round(s.ss * PCOS_FPS)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Glass: React.FC<{style?: React.CSSProperties; children: React.ReactNode}> = ({style, children}) => (
  <div style={{background: 'linear-gradient(160deg, rgba(20,22,27,.78), rgba(11,12,15,.66))', border: '1.5px solid rgba(243,220,146,.38)', borderRadius: 34, backdropFilter: 'blur(14px)', boxShadow: '0 18px 60px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.12)', ...style}}>{children}</div>
);

const Tag: React.FC<{n: string; label: string; f: number}> = ({n, label, f}) => {
  const a = sp(f);
  return (
    <div style={{position: 'absolute', left: 70, top: 230, transform: `translateY(${(1 - a) * 40}px)`, opacity: a}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 18, background: `linear-gradient(90deg, ${GOLD}, ${GOLD2})`, color: '#14161b', borderRadius: 999, padding: '10px 30px 10px 14px', fontFamily: CD, fontWeight: 700, fontSize: 40, letterSpacing: 2, boxShadow: '0 10px 30px rgba(212,175,55,.35)'}}>
        <span style={{width: 62, height: 62, borderRadius: 31, background: '#14161b', color: GOLD2, display: 'grid', placeItems: 'center', fontSize: 38}}>{n}</span>{label}
      </div>
    </div>
  );
};

const Headline: React.FC<{lines: [string, string?][]; f: number; top?: number; size?: number; left?: number}> = ({lines, f, top = 400, size = 118, left = 70}) => (
  <div style={{position: 'absolute', left, right: 70, top: Math.min(top, 340), fontFamily: CD, fontWeight: 700, fontSize: Math.min(size, 96), lineHeight: 1.02, color: INK, textShadow: '0 4px 0 rgba(0,0,0,.5), 0 8px 40px rgba(0,0,0,.85)', WebkitTextStroke: '5px rgba(11,12,15,.85)', paintOrder: 'stroke fill' as any}}>
    {lines.map(([t, c], i) => {
      const a = sp(f, 4 + i * 5);
      return <div key={i} style={{opacity: a, transform: `translateY(${(1 - a) * 60}px) rotate(${(1 - a) * -2}deg)`, color: c ?? INK}}>{t}</div>;
    })}
  </div>
);

const Dots: React.FC<{f: number; lit?: boolean}> = ({f, lit}) => {
  const pulse = 1 + 0.08 * Math.sin(f / 6);
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 250}}>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(9, 1fr)', gap: 14}}>
        {Array.from({length: 9}).map((_, i) => {
          const a = sp(f, i * 3);
          const on = i === 4 && (lit ?? true) && f > 30;
          return <div key={i} style={{aspectRatio: '1', borderRadius: '50%', transform: `scale(${a * (on ? pulse : 1)})`, background: on ? `radial-gradient(circle at 35% 30%, ${PINK2}, ${PINK})` : 'rgba(246,241,228,.28)', boxShadow: on ? `0 0 40px ${PINK}` : 'none'}} />;
        })}
      </div>
      <div style={{marginTop: 14, fontFamily: CD, fontWeight: 700, fontSize: 120, color: INK, lineHeight: 1, textShadow: '0 6px 40px rgba(0,0,0,.6)'}}>
        <span style={{color: PINK2}}>{Math.min(1, Math.round(interpolate(f, [10, 30], [0, 1], clamp)))}</span> in {Math.round(interpolate(f, [4, 26], [0, 9], clamp))}
      </div>
      <div style={{fontFamily: SW, fontWeight: 500, fontSize: 34, color: INK, marginTop: 4, textShadow: '0 3px 16px rgba(0,0,0,.9)'}}>women in India (study estimate: 11%)</div>
    </div>
  );
};

const Balance: React.FC<{f: number}> = ({f}) => {
  const a = sp(f);
  const tilt = f < 50 ? 0 : Math.sin((f - 50) / 5) * 11 * Math.min(1, (f - 50) / 20);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 260, opacity: a, display: 'grid', placeItems: 'center'}}>
      <Glass style={{padding: '34px 54px', textAlign: 'center'}}>
        <div style={{fontFamily: SW, fontWeight: 600, fontSize: 32, letterSpacing: 6, color: GOLD2}}>PCOS MEANS</div>
        <div style={{fontFamily: CD, fontWeight: 700, fontSize: 88, color: INK, lineHeight: 1.05}}>hormone<br />imbalance</div>
        <svg width="560" height="150" viewBox="0 0 560 150" style={{marginTop: 6}}>
          <g transform={`rotate(${tilt} 280 70)`}>
            <rect x="60" y="64" width="440" height="12" rx="6" fill={GOLD} />
            <circle cx="95" cy="40" r="26" fill={PINK} /><circle cx="470" cy="40" r="26" fill={TEAL} />
          </g>
          <polygon points="280,76 250,140 310,140" fill={GOLD2} />
        </svg>
      </Glass>
    </div>
  );
};

const Three: React.FC<{f: number}> = ({f}) => {
  const a = sp(f, 0, {damping: 9, stiffness: 140, mass: 0.9});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 240, display: 'grid', placeItems: 'center', transform: `scale(${0.4 + 0.6 * a})`, opacity: Math.min(1, a * 2)}}>
      <div style={{fontFamily: CD, fontWeight: 700, fontSize: 440, lineHeight: 0.9, background: `linear-gradient(180deg, ${GOLD2}, ${GOLD})`, WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,.55))'}}>3</div>
      <div style={{fontFamily: CD, fontWeight: 700, fontSize: 96, color: INK, letterSpacing: 10, marginTop: -30}}>SIGNS</div>
    </div>
  );
};

const GapCounter: React.FC<{f: number; n: number; label: string; sub: string}> = ({f, n, label, sub}) => {
  const v = Math.round(interpolate(f, [4, 60], [0, n], {...clamp, easing: Easing.out(Easing.cubic)}));
  return (
    <div style={{position: 'absolute', left: 70, top: 330}}>
      <div style={{fontFamily: CD, fontWeight: 700, fontSize: 200, lineHeight: 0.95, color: PINK2, textShadow: '0 10px 50px rgba(0,0,0,.6)'}}>{v}<span style={{fontSize: 120, color: INK}}>{label}</span></div>
      <div style={{fontFamily: SW, fontWeight: 600, fontSize: 48, color: INK, textShadow: '0 4px 24px rgba(0,0,0,.7)'}}>{sub}</div>
    </div>
  );
};

const Chips: React.FC<{items: string[]; f: number; top?: number; color?: string}> = ({items, f, top = 480, color = GOLD2}) => (
  <div style={{position: 'absolute', left: 70, right: 70, top: Math.min(top, 330), display: 'flex', flexDirection: 'column', gap: 22}}>
    {items.map((t, i) => {
      const a = sp(f, 4 + i * 8);
      return <div key={i} style={{alignSelf: 'flex-start', opacity: a, transform: `translateX(${(1 - a) * -120}px)`, background: 'rgba(11,12,15,.72)', border: `2px solid ${color}`, color: INK, fontFamily: CD, fontWeight: 600, fontSize: 64, padding: '14px 34px', borderRadius: 22, boxShadow: '0 12px 36px rgba(0,0,0,.4)'}}><span style={{color}}>● </span>{t}</div>;
    })}
  </div>
);

const Check: React.FC<{f: number}> = ({f}) => {
  const rows = [['Irregular periods', true], ['Excess hair / pimples', true], ['Many small follicles', false]] as const;
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 260}}>
      <Glass style={{padding: '34px 40px'}}>
        {rows.map(([t, on], i) => {
          const a = sp(f, 5 + i * 10); const tick = sp(f, 22 + i * 12, {damping: 8, stiffness: 180, mass: 0.6});
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 28, marginBottom: i < 2 ? 26 : 0, opacity: a, transform: `translateX(${(1 - a) * 80}px)`}}>
              <div style={{width: 74, height: 74, borderRadius: 18, border: `3px solid ${on ? GOLD : DIM}`, display: 'grid', placeItems: 'center', background: on ? 'rgba(212,175,55,.2)' : 'transparent'}}>
                {on && <svg width="50" height="50" viewBox="0 0 50 50" style={{transform: `scale(${tick})`}}><path d="M8 26 L21 38 L43 12" stroke={GOLD2} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>}
              </div>
              <div style={{fontFamily: CD, fontWeight: 600, fontSize: 58, color: on ? INK : DIM}}>{t}</div>
            </div>
          );
        })}
        <div style={{marginTop: 30, fontFamily: CD, fontWeight: 700, fontSize: 64, color: GOLD2, opacity: sp(f, 52)}}>2 of 3 = ask a doctor</div>
      </Glass>
    </div>
  );
};

const NoDiag: React.FC<{f: number}> = ({f}) => {
  const a = sp(f, 0, {damping: 10, stiffness: 150, mass: 0.8});
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 280, textAlign: 'center', transform: `scale(${0.7 + 0.3 * a})`, opacity: a}}>
      <Glass style={{padding: '40px 36px', borderColor: RED}}>
        <div style={{fontFamily: SW, fontWeight: 700, fontSize: 34, letterSpacing: 6, color: RED}}>DO NOT</div>
        <div style={{fontFamily: CD, fontWeight: 700, fontSize: 104, color: INK, lineHeight: 1.0}}>self-diagnose</div>
        <div style={{fontFamily: SW, fontWeight: 500, fontSize: 40, color: DIM, marginTop: 12}}>Doctor decides: tests + history</div>
      </Glass>
    </div>
  );
};

const Sugar: React.FC<{f: number; big?: boolean}> = ({f, big}) => {
  const a = sp(f);
  const v = Math.round(interpolate(f, [8, 50], [60, 98], {...clamp, easing: Easing.out(Easing.quad)}));
  return (
    <div style={{position: 'absolute', right: 70, top: 590, opacity: a, transform: `translateY(${(1 - a) * -50}px)`}}>
      <Glass style={{padding: '30px 44px', textAlign: 'center'}}>
        <svg width="90" height="120" viewBox="0 0 90 120"><path d="M45 6 C45 6 10 52 10 78 a35 35 0 0 0 70 0 C80 52 45 6 45 6Z" fill={RED} /><ellipse cx="32" cy="76" rx="8" ry="14" fill="rgba(255,255,255,.35)" /></svg>
        <div style={{fontFamily: CD, fontWeight: 700, fontSize: big ? 130 : 110, color: INK, lineHeight: 1}}>{v}</div>
        <div style={{fontFamily: SW, fontWeight: 600, fontSize: 30, color: GOLD2, letterSpacing: 3}}>MG/DL · SUGAR TEST</div>
      </Glass>
    </div>
  );
};

const Pill: React.FC<{label: string; icon: 'bell' | 'share' | 'save'; f: number; x: number; y: number; hot?: boolean}> = ({label, icon, f, x, y, hot}) => {
  const a = sp(f, 0, {damping: 9, stiffness: 160, mass: 0.7});
  const press = hot ? 1 + 0.06 * Math.sin(f / 4) : 1;
  const ic = icon === 'bell' ? 'M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6zm-2 15a2 2 0 0 0 4 0' : icon === 'share' ? 'M4 12v7h16v-7M12 4v11M7 9l5-5 5 5' : 'M6 3h12v18l-6-4-6 4z';
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `scale(${a * press})`, transformOrigin: '0 0', opacity: a}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, background: icon === 'bell' ? `linear-gradient(135deg, ${RED}, #b11d33)` : `linear-gradient(135deg, ${GOLD2}, ${GOLD})`, color: icon === 'bell' ? '#fff' : '#14161b', padding: '16px 34px 16px 22px', borderRadius: 999, fontFamily: CD, fontWeight: 700, fontSize: 46, boxShadow: '0 14px 40px rgba(0,0,0,.5), inset 0 2px 0 rgba(255,255,255,.35)'}}>
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={ic} /></svg>{label}
      </div>
    </div>
  );
};

const QrAd: React.FC<{f: number}> = ({f}) => {
  const a = sp(f, 0, {damping: 13, stiffness: 110, mass: 0.9});
  return (
    <div style={{position: 'absolute', left: 40, top: 940, opacity: a, transform: `translateX(${(1 - a) * -240}px)`}}>
      <Glass style={{padding: 14, display: 'flex', alignItems: 'center', gap: 16, borderRadius: 26}}>
        <Img src={staticFile('pcos/qr.png')} style={{width: 150, height: 150, borderRadius: 14}} />
        <div style={{fontFamily: SW, fontWeight: 600, fontSize: 25, color: INK, lineHeight: 1.25, width: 190}}>
          <span style={{color: '#4fd37f', fontWeight: 700}}>WhatsApp</span><br />Lumina Care channel<br /><span style={{color: GOLD2}}>Scan to follow</span>
        </div>
      </Glass>
    </div>
  );
};

const End: React.FC<{f: number}> = ({f}) => (
  <>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(11,12,15,.55), rgba(11,12,15,.9))'}} />
    <div style={{position: 'absolute', left: 60, right: 60, top: 330, textAlign: 'center', fontFamily: CD, fontWeight: 700, fontSize: 104, color: INK, lineHeight: 1.05, opacity: sp(f, 0), transform: `translateY(${(1 - sp(f, 0)) * 50}px)`}}>
      Send this to a<br /><span style={{color: PINK2}}>sister or friend</span>
    </div>
    <Pill label="Subscribe" icon="bell" f={f - 14} x={190} y={760} hot />
    <Pill label="Save" icon="save" f={f - 24} x={190} y={900} />
    <Pill label="Share" icon="share" f={f - 34} x={530} y={900} />
    <div style={{position: 'absolute', left: 60, right: 60, top: 1090, display: 'flex', justifyContent: 'center', opacity: sp(f, 44)}}>
      <Glass style={{padding: 16, display: 'flex', alignItems: 'center', gap: 22}}>
        <Img src={staticFile('pcos/qr.png')} style={{width: 190, height: 190, borderRadius: 16}} />
        <div style={{fontFamily: SW, fontWeight: 600, fontSize: 32, color: INK, lineHeight: 1.3}}><span style={{color: '#4fd37f', fontWeight: 700}}>Follow Lumina Care</span><br />on WhatsApp for<br />cheap-medicine tips</div>
      </Glass>
    </div>
  </>
);

const Overlay: React.FC<{k: Kind; f: number}> = ({k, f}) => {
  switch (k) {
    case 'hook': return <Headline f={f} top={380} size={150} lines={[['PERIOD', INK], ['LATE?', PINK2]]} />;
    case 'qmark': return <Headline f={f} top={400} size={100} lines={[['"It will be fine"', INK], ['…will it?', '#ff7a8c']]} />;
    case 'dots': return <Dots f={f} />;
    case 'dots2': return <Dots f={f + 60} />;
    case 'worry': return <Headline f={f} top={400} size={104} lines={[['Most women', INK], ['never find out', PINK2]]} />;
    case 'balance': return <Balance f={f} />;
    case 'three': return <Three f={f} />;
    case 's1': return <><Tag n="1" label="SIGN ONE" f={f} /><Headline f={f} top={440} size={104} lines={[['Fewer than', INK], ['8 periods', PINK2], ['in a year', INK]]} /></>;
    case 's2gap': return <><Tag n="1" label="OR A GAP OF" f={f} /><GapCounter f={f} n={35} label=" days+" sub="between two periods" /></>;
    case 's2': return <><Tag n="2" label="SIGN TWO" f={f} /><Headline f={f} top={440} size={110} lines={[['Extra hair', INK], ['on face / belly', PINK2]]} /></>;
    case 's2b': return <><Tag n="2" label="SIGN TWO" f={f + 60} /><Chips f={f} items={['Extra hair', 'Pimples']} top={470} /></>;
    case 's3': return <><Tag n="3" label="SIGN THREE" f={f} /><Headline f={f} top={440} size={104} lines={[['Ultrasound:', INK], ['many small', PINK2], ['follicles', PINK2]]} /></>;
    case 's3b': return <><Tag n="3" label="SIGN THREE" f={f + 60} /><QrAd f={f} /><Pill label="Subscribe" icon="bell" f={f} x={600} y={120} hot /></>;
    case 'check': return <Check f={f} />;
    case 'nodiag': return <NoDiag f={f} />;
    case 'notonly': return <Headline f={f} top={400} size={118} lines={[['Not just', INK], ['a periods', PINK2], ['problem', INK]]} />;
    case 'sugar': return <><Headline f={f} top={400} size={104} left={70} lines={[['Higher', INK], ['sugar risk', '#ff7a8c']]} /><Sugar f={f} /></>;
    case 'sugar2': return <><Headline f={f + 40} top={400} size={92} lines={[['Ask for a', INK], ['sugar test', GOLD2]]} /><Sugar f={f + 30} big /></>;
    case 'life': return <Headline f={f} top={400} size={112} lines={[['First step:', INK], ['not a pill', PINK2]]} />;
    case 'life2': return <Chips f={f} items={['Walk daily', 'Less sugar', 'Good sleep']} top={430} color={TEAL} />;
    case 'doc': return <><Headline f={f} top={400} size={104} lines={[['Irregular periods?', INK], ['Talk to a doctor', GOLD2]]} /></>;
    case 'share': return <><Headline f={f} top={400} size={110} lines={[['Share it with', INK], ['your sister', PINK2]]} /><Pill label="Share" icon="share" f={f} x={650} y={120} hot /></>;
    case 'end': return <End f={f} />;
  }
};

// local (per shot) light leak at the cut: same colour every time so the clips read as one film
const Leak: React.FC<{f: number}> = ({f}) => {
  const o = interpolate(f, [0, 3, 12], [0.55, 0.35, 0], clamp);
  return <AbsoluteFill style={{background: `radial-gradient(120% 80% at 80% 10%, ${PINK}, transparent 60%), radial-gradient(100% 70% at 10% 90%, ${TEAL}, transparent 60%)`, opacity: o, mixBlendMode: 'screen'}} />;
};

const Captions: React.FC = () => {
  const f = useCurrentFrame(); const t = f2s(f);
  const cap = CAPS.find(([a, b]) => t >= a && t < b + 0.15);
  if (!cap) return null;
  const [a, b, text] = cap;
  const words = text.split(' ');
  // chunks of <=4 words, timed by character weight inside the sentence
  const chunks: string[][] = []; for (let i = 0; i < words.length; i += 4) chunks.push(words.slice(i, i + 4));
  const w = chunks.map((c) => c.join(' ').length); const tot = w.reduce((x, y) => x + y, 0);
  let acc = 0; let idx = chunks.length - 1; let start = a; let end = b;
  for (let i = 0; i < chunks.length; i++) { const s = a + ((b - a) * acc) / tot; const e = a + ((b - a) * (acc + w[i])) / tot; if (t >= s && t < e) { idx = i; start = s; end = e; break; } acc += w[i]; }
  const k = sp(f - Math.round(start * PCOS_FPS), 0, {damping: 13, stiffness: 200, mass: 0.6});
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 1300, textAlign: 'center', transform: `translateY(${(1 - k) * 24}px) scale(${0.92 + 0.08 * k})`, opacity: Math.min(1, k * 1.5)}}>
      <span style={{display: 'inline-block', fontFamily: CD, fontWeight: 700, fontSize: 70, lineHeight: 1.12, color: INK, textShadow: '0 4px 0 rgba(0,0,0,.55), 0 8px 34px rgba(0,0,0,.8)', WebkitTextStroke: '2px rgba(11,12,15,.75)', paintOrder: 'stroke fill' as any}}>
        {chunks[idx].map((wd, i) => <span key={i} style={{color: KEY.test(wd) ? GOLD2 : INK}}>{wd}{i < chunks[idx].length - 1 ? ' ' : ''}</span>)}
      </span>
    </div>
  );
};

const Bokeh: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{mixBlendMode: 'screen', pointerEvents: 'none'}}>
      {Array.from({length: 26}).map((_, i) => {
        const r = (n: number) => { const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return x - Math.floor(x); };
        const size = 14 + r(1) * 46; const sp0 = 0.25 + r(2) * 0.9;
        const x = (r(3) * 1200 + f * sp0 * 0.6 * (r(4) > 0.5 ? 1 : -1) + 1200) % 1200 - 60;
        const y = 1900 - ((r(5) * 2200 + f * sp0 * 1.4) % 2200) + 150;
        const tw = 0.35 + 0.35 * Math.sin(f / (12 + r(6) * 20) + i);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: size, height: size, borderRadius: '50%', background: i % 3 === 0 ? 'rgba(255,127,168,.5)' : i % 3 === 1 ? 'rgba(243,220,146,.5)' : 'rgba(90,209,199,.45)', filter: `blur(${size > 30 ? 6 : 2}px)`, opacity: tw * 0.55}} />;
      })}
    </AbsoluteFill>
  );
};

const Frame: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Bokeh />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(11,12,15,.88) 0%, rgba(11,12,15,.7) 17%, rgba(11,12,15,.25) 30%, rgba(11,12,15,0) 38%, rgba(11,12,15,0) 56%, rgba(11,12,15,.55) 66%, rgba(11,12,15,.85) 100%)'}} />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 260px rgba(0,0,0,.55)'}} />
      <Img src={staticFile('pcos/grain.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.07, mixBlendMode: 'overlay', transform: `translate(${(f * 37) % 60 - 30}px, ${(f * 53) % 60 - 30}px) scale(1.1)`}} />
      <Img src={staticFile('emblem.png')} style={{position: 'absolute', left: 60, top: 120, width: 66, height: 93, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.6))'}} />
      <div style={{position: 'absolute', left: 146, top: 148, fontFamily: CD, fontWeight: 600, fontSize: 30, letterSpacing: 6, color: GOLD2, textShadow: '0 3px 14px rgba(0,0,0,.7)'}}>LUMINA MEDICAL</div>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 6, width: `${(f / PCOS_FRAMES) * 100}%`, background: `linear-gradient(90deg, ${GOLD}00, ${GOLD})`}} />
      <div style={{position: 'absolute', left: 40, top: 1856, fontFamily: SW, fontWeight: 500, fontSize: 24, letterSpacing: 1, color: 'rgba(246,241,228,.8)'}}>Educational only, not medical advice</div>
      <div style={{position: 'absolute', right: 0, bottom: 0, width: 330, height: 120, background: 'linear-gradient(135deg, rgba(11,12,15,0) 0%, rgba(11,12,15,.97) 55%)'}} />
      <div style={{position: 'absolute', right: 26, top: 1846, fontFamily: SW, fontWeight: 600, fontSize: 24, letterSpacing: 1, color: GOLD2}}>AI-generated visuals</div>
    </>
  );
};

export const PcosShort: React.FC = () => (
  <AbsoluteFill style={{background: '#0b0c0f'}}>
    <FontLoader />
    <Audio src={staticFile('pcos/voice_mix.mp3')} />
    {SHOTS.map((s, i) => {
      const from = Math.round(s.a * PCOS_FPS); const len = Math.round((s.b - s.a) * PCOS_FPS) + 6; // 6f overlap = soft dissolve
      return (
        <Sequence key={i} from={from} durationInFrames={len} layout="none">
          <ShotView s={s} len={len} />
        </Sequence>
      );
    })}
    <Frame />
    <Captions />
  </AbsoluteFill>
);

const ShotView: React.FC<{s: Shot; len: number}> = ({s, len}) => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [0, 6], [0, 1], clamp);
  const k = interpolate(f, [0, 8], [1, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  const shake = s.k === 'three' && f < 14 ? Math.sin(f * 3.1) * 14 * (1 - f / 14) : 0;
  return (
    <AbsoluteFill style={{opacity: fade, filter: `blur(${k * 7}px)`, transform: `scale(${1 + k * 0.07}) translate(${shake}px, ${shake * 0.6}px)`}}>
      <Footage s={s} len={len} />
      <Leak f={f} />
      <Overlay k={s.k} f={f} />
    </AbsoluteFill>
  );
};
