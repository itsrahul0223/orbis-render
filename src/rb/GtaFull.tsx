import React from 'react';
import {spring, Sequence as Seq2, AbsoluteFill, OffthreadVideo, Img, Loop, staticFile, useVideoConfig, delayRender, continueRender, useCurrentFrame, interpolate} from 'remotion';
import {GtaVideo, SCENES} from './GtaVideo';
import {GtaVideo2, SCENES2} from './GtaVideo2';
import {Sequence} from 'remotion';

const Fonts: React.FC = () => {
  const [h] = React.useState(() => delayRender('fonts3'));
  React.useEffect(() => {
    const css = ['500','600','700'].map(w => `@font-face{font-family:'ClashD';font-weight:${w};src:url(${staticFile('fonts/clash-display-'+w+'.woff2')}) format('woff2');}`).concat(['400','500','600','700'].map(w => `@font-face{font-family:'Switzer';font-weight:${w};src:url(${staticFile('fonts/switzer-'+w+'.woff2')}) format('woff2');}`)).join('\n');
    const st = document.createElement('style'); st.innerHTML = css; document.head.appendChild(st);
    Promise.all([document.fonts.load("700 40px 'ClashD'"), document.fonts.load("600 40px 'ClashD'"), document.fonts.load("600 40px 'Switzer'")]).then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
  return null;
};


const REAL = ['g00', 'g01', 'g02', 'g03', 'g04', 'g05', 'g06', 'g07', 'g08', 'g12', 'g13', 'g14', 'g15', 'g16', 'g17', 'g18', 'g19', 'g20', 'g21', 'g22', 'g23', 'g24', 'g25', 'g26', 'g27', 'g28', 'g29', 'g30', 'g31', 'g32', 'g33', 'g34', 'g35', 'g36', 'g37', 'g38', 'g39', 'g40', 'g41', 'g42', 'g43', 'g44', 'g45', 'g46', 'g47', 'g48'];
const KEY = ['k00','k02','k03','k04','k05','k06','k08','k10','k11'];
const MAP: Record<string, string[]> = new Proxy({} as Record<string, string[]>, {get: (_t, id: any) => { if (typeof id !== 'string') return undefined;
  const sid = SCENES.concat(SCENES2 as any).findIndex((x: any) => x.id === id);
  const k = Math.max(0, sid); const out: string[] = [];
  for (let j = 0; j < 8; j++) { out.push(j % 4 === 3 ? 'img:' + KEY[(k * 2 + j) % KEY.length] : REAL[(k * 7 + j * 3) % REAL.length]); }
  return out; }});
const Drift: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  const sc = 1 + 0.018 * Math.sin(f / 70); const x = 14 * Math.sin(f / 95); const y = 8 * Math.cos(f / 80);
  return <AbsoluteFill style={{transform: `translate(${x}px, ${y}px) scale(${sc})`}}>{children}</AbsoluteFill>;
};
const CUT = 120; // new shot every 4 s
const GRADES = ['linear-gradient(135deg, rgba(120,20,90,.10), rgba(10,30,70,.12))', 'linear-gradient(135deg, rgba(255,120,40,.08), rgba(40,10,70,.14))', 'linear-gradient(135deg, rgba(0,120,140,.08), rgba(60,10,70,.14))'];
const Shot: React.FC<{clip: string; n: number; k: number; width: number; height: number}> = ({clip, n, k, width, height}) => {
  const f = useCurrentFrame();
  const z = 1.03 + 0.07 * Math.min(1, f / CUT) * (k % 2 === 0 ? 1 : -1) + (k % 2 === 0 ? 0 : 0.07);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`}}>
        {clip.startsWith('img:') ? <Img src={staticFile('real/' + clip.slice(4) + '.jpg')} style={{width, height, objectFit: 'cover'}} /> : <OffthreadVideo src={staticFile('real/' + clip + '.mp4')} muted style={{width, height, objectFit: 'cover'}} />}
      </div>
    </AbsoluteFill>
  );
};
const Backdrop: React.FC<{offset: number}> = ({offset}) => {
  const f = useCurrentFrame(); const {width, height} = useVideoConfig();
  const all = [...SCENES, ...SCENES2.map(x => ({...x, start: x.start + GTA_TOTAL}))];
  const sc = all.find(x => f >= x.start && f < x.start + x.dur) || all[0];
  const clips = MAP[sc.id] || ['synth1'];
  const local = f - sc.start; const idx = Math.floor(local / CUT); const loc = local - idx * CUT;
  const clip = clips[idx % clips.length]; const prev = clips[(idx - 1 + clips.length) % clips.length];
  const fade = interpolate(loc, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  const g = GRADES[(sc.start / 1000 | 0) % GRADES.length];
  return (
    <AbsoluteFill>
      {idx > 0 && fade < 1 && <Shot clip={prev} n={idx - 1} k={idx - 1} width={width} height={height} />}
      <AbsoluteFill style={{opacity: idx > 0 ? fade : 1}}><Shot clip={clip} n={idx} k={idx} width={width} height={height} /></AbsoluteFill>
      <AbsoluteFill style={{background: g}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(6,3,16,0) 0%, rgba(6,3,16,.38) 100%)'}} />
    </AbsoluteFill>
  );
};


const MidCta: React.FC<{kind: 'sub' | 'share'}> = ({kind}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const inn = spring({frame: f, fps, config: {damping: 16, stiffness: 110}});
  const out = interpolate(f, [100, 118], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const press = interpolate(f, [46, 52, 60], [1, 0.93, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const done = f >= 52;
  const ring = interpolate(f, [50, 76], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const label = kind === 'sub' ? (done ? 'SUBSCRIBED' : 'SUBSCRIBE') : (done ? 'LINK COPIED' : 'SHARE');
  const icon = kind === 'sub'
    ? <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>
    : <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/></svg>;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', right: 96 + (1 - inn) * 120, bottom: 56, opacity: out, transform: `scale(${press})`, transformOrigin: 'right bottom'}}>
        <div style={{position: 'absolute', inset: -10 * ring, borderRadius: 999, border: '2px solid rgba(255,255,255,' + (0.7 * (1 - ring)) + ')'}} />
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '16px 34px', borderRadius: 999, background: done ? 'rgba(255,255,255,.95)' : 'rgba(10,5,24,.72)', border: '1px solid rgba(255,255,255,.55)', fontFamily: "'Switzer', sans-serif", fontWeight: 700, fontSize: 21, letterSpacing: '0.14em', color: done ? '#160a2c' : '#fff'}}>
          {done ? <span style={{fontSize: 24}}>✓</span> : icon}
          <span>{label}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const GTA_TOTAL = SCENES[SCENES.length - 1].start + SCENES[SCENES.length - 1].dur;

export const GTA2_TOTAL = SCENES2[SCENES2.length - 1].start + SCENES2[SCENES2.length - 1].dur;
export const GTA_ALL = GTA_TOTAL + GTA2_TOTAL;

export const GtaFull: React.FC<{part?: 1 | 2 | 0}> = ({part = 0}) => {
  const {width, height, fps} = useVideoConfig();
  const f = useCurrentFrame();
  const o = interpolate(f, [6, 36], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#12062a'}}>
      <Fonts />
      <Backdrop offset={0} />
      {<Sequence from={0} durationInFrames={GTA_TOTAL}><Drift><GtaVideo /></Drift></Sequence>}
      {part !== 1 && <Sequence from={part === 2 ? 0 : GTA_TOTAL} durationInFrames={GTA2_TOTAL}><Drift><GtaVideo2 /></Drift></Sequence>}
      <Seq2 from={10186} durationInFrames={120}><MidCta kind="sub" /></Seq2>
      <Seq2 from={23994} durationInFrames={120}><MidCta kind="share" /></Seq2>
      <Img src={staticFile('orbis_icon.png')} style={{position: 'absolute', left: 64, bottom: 44, width: 72, height: 72, borderRadius: 16, opacity: o * 0.95, boxShadow: '0 4px 24px rgba(0,0,0,.6)'}} />
    </AbsoluteFill>
  );
};
