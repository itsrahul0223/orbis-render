import React from 'react';
import {AbsoluteFill, Sequence, Img, staticFile, spring, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import data from './scenes.json';
import {G} from './graphics';
import {C, FPS, SANS, SERIF, Footage, Kicker, Rise, Body, Count, SceneWrap, LogoIcon, FontLoader, useS, ScaleCtx, ease, W, H} from './lib';

export const TOTAL_FRAMES = Math.round(data.total * FPS);

const Lines: React.FC<{t: string}> = ({t}) => <>{t.split('\n').map((l, i) => <React.Fragment key={i}>{i > 0 && <br />}{l}</React.Fragment>)}</>;

const Beat: React.FC<{s: any}> = ({s}) => {
  const hasG = !!s.g; const Gc = hasG ? G[s.g] : null;
  const headSize = s.head && s.head.split('\n').some((l: string) => l.length > 18) ? 84 : 100;
  const kickY = s.count ? 300 : 330;
  return (
    <>
      <Footage src={s.clip} start={1 + (s.para % 5)} dim={hasG ? 0.62 : 0.38} push={[1.03, 1.14]} panX={s.para % 2 ? -40 : 40} />
      {s.kick ? <Kicker y={kickY} delay={0.2}>{s.kick.split('\n').join(' ')}</Kicker> : null}
      {s.head ? <Rise y={kickY + 56} delay={0.45} size={headSize} w={hasG ? 740 : 1000}><Lines t={s.head} /></Rise> : null}
      {s.count ? <Count y={kickY + 56} value={s.count.value} prefix={s.count.prefix || ''} suffix={s.count.suffix || ''} dec={s.count.dec || 0} size={s.count.size || 220} w={1500} /> : null}
      {s.count?.label ? <Body y={kickY + 56 + (s.count.size || 220) * 1.08} delay={1.2} w={1000} size={38}>{s.count.label}</Body> : null}
      {s.body ? <Body y={s.head ? kickY + 56 + (s.head.split('\n').length) * headSize * 1.08 + 30 : s.count ? kickY + 56 + (s.count.size || 220) * 1.08 + 150 : kickY + 56} delay={1.0} w={hasG ? 740 : 1000} size={36}>{s.body.split('\n').map((l: string, i: number) => <div key={i} style={{marginBottom: 12}}>{l}</div>)}</Body> : null}
      {Gc ? <Gc p={s.gp} /> : null}
    </>
  );
};

const EndCard: React.FC = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const t = useS();
  const lg = spring({frame: f, fps, config: {damping: 14, stiffness: 90}});
  const cta = (d: number) => Math.max(0, spring({frame: f - d, fps, config: {damping: 11, stiffness: 140}}));
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 35%, #14264d, ${C.ink} 72%)`}}>
      <div style={{position: 'absolute', left: W / 2 - 130, top: 110, width: 260, height: 260, transform: `scale(${0.85 + 0.15 * lg})`, opacity: lg, filter: 'drop-shadow(0 0 60px rgba(143,188,255,.35))'}}><Img src={staticFile('orbis_icon.png')} style={{width: 260, height: 260, borderRadius: 52}} /></div>
      <div style={{position: 'absolute', left: 0, width: W, top: 400, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 96, color: C.ice, opacity: ease(0.3, 1.0, t)}}>Orbis Report</div>
      <div style={{position: 'absolute', left: 0, width: W, top: 520, textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 26, letterSpacing: 10, color: C.blue, opacity: ease(0.6, 1.2, t)}}>THE WORLD, EXPLAINED IN DEPTH</div>
      <div style={{position: 'absolute', left: W / 2 - 250, top: 640, display: 'flex', gap: 24, transform: `scale(${cta(22)})`, opacity: Math.min(1, cta(22))}}>
        <div style={{width: 230, height: 68, borderRadius: 34, background: C.red, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 24, color: '#fff', letterSpacing: 2}}>SUBSCRIBE</div>
        <div style={{width: 230, height: 68, borderRadius: 34, border: `2px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 24, color: C.ice, letterSpacing: 2}}>SHARE</div>
      </div>
    </AbsoluteFill>
  );
};


const MidCta: React.FC<{kind: 'sub' | 'share'}> = ({kind}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const inn = spring({frame: f, fps, config: {damping: 16, stiffness: 110}});
  const out = interpolate(f, [100, 118], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const press = interpolate(f, [46, 52, 60], [1, 0.93, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const done = f >= 52;
  const x = (1 - inn) * 120;
  const ring = interpolate(f, [50, 76], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const label = kind === 'sub' ? (done ? 'Subscribed' : 'Subscribe') : (done ? 'Thanks for sharing' : 'Share this video');
  return (
    <div style={{position: 'absolute', right: 80, bottom: 84, transform: `translateX(${x}px) scale(${press})`, opacity: inn * out, display: 'flex', alignItems: 'center', gap: 16, padding: '14px 26px 14px 18px', borderRadius: 60, background: 'rgba(8,16,38,.78)', border: '1px solid rgba(143,188,255,.28)', boxShadow: '0 14px 50px rgba(0,0,0,.45)', backdropFilter: 'blur(10px)'}}>
      <div style={{position: 'relative', width: 56, height: 56}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 28, background: done ? 'rgba(143,188,255,.18)' : C.red, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          {kind === 'sub'
            ? <svg width="28" height="28" viewBox="0 0 24 24" fill={done ? C.blue : '#fff'}><path d="M12 22a2.4 2.4 0 0 0 2.4-2.4h-4.8A2.4 2.4 0 0 0 12 22Zm7-6.2V11a7 7 0 0 0-5-6.7V3.5a2 2 0 0 0-4 0v.8A7 7 0 0 0 5 11v4.8L3 18v1h18v-1l-2-2.2Z" style={{transformOrigin: '12px 3px', transform: `rotate(${done ? Math.sin(f * 0.9) * 14 * (1 - ring) : 0}deg)`}} /></svg>
            : <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={done ? C.blue : '#fff'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13" /></svg>}
        </div>
        <div style={{position: 'absolute', inset: -ring * 14, borderRadius: 40, border: `2px solid ${C.blue}`, opacity: done ? 0.7 * (1 - ring) : 0}} />
      </div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, color: C.ice, letterSpacing: 0.5}}>{label}</div>
    </div>
  );
};

export const Video: React.FC = () => (
  <AbsoluteFill style={{background: C.ink}}>
    <FontLoader />
    {(data.scenes as any[]).map((s, i) => {
      const pre = i === 0 ? 0 : 6;
      const from = Math.round(s.start * FPS) - pre; const dur = Math.round((s.end - s.start) * FPS) + pre;
      return <Sequence key={i} from={from} durationInFrames={dur}><SceneWrap><ScaleCtx.Provider value={s.od ? s.od / (s.end - s.start) : 1}>{s.end_card ? <EndCard /> : <Beat s={s} />}</ScaleCtx.Provider></SceneWrap></Sequence>;
    })}
    <Sequence from={0} durationInFrames={TOTAL_FRAMES - Math.round(14 * FPS)}><LogoIcon /></Sequence>
    <Sequence from={Math.round(331.97 * FPS)} durationInFrames={120}><MidCta kind="sub" /></Sequence>
    <Sequence from={Math.round(764.98 * FPS)} durationInFrames={120}><MidCta kind="share" /></Sequence>
  </AbsoluteFill>
);
