// Data-driven scenes. `at` = frame (scene-local) at which each item appears, anchored to the narration.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {geoOrthographic, geoPath, geoGraticule10} from 'd3-geo';
import {feature} from 'topojson-client';
import land50 from 'world-atlas/land-50m.json';
import {color as C, logo} from '../brand/orbis';
import {W, H, HEAD, BODY, MONO, TNUM, ein, emove, lerp, Camera, Kicker, Headline, Text, Source, Panel, Count, Footage} from './kit';
import {Spacecraft, Focus} from './hero3d';

export type P = {dur: number; at: number[]; kicker?: string; title?: string; src?: string; clip?: string; [k: string]: any};
const a = (p: P, i: number) => p.at[i] ?? 0;
const LAND = feature(land50 as any, (land50 as any).objects.land) as any;

export const Clip: React.FC<P> = (p) => (
  <AbsoluteFill>
    <Footage src={p.clip!} dur={p.dur} start={p.start || 0} />
    {p.kicker ? <Kicker t={p.kicker} y={560} /> : null}
    {p.title ? <Headline t={p.title} y={620} w={1250} size={86} d={4} /> : null}
    {(p.chips || []).map((t: string, i: number) => <Chip key={i} t={t} x={1800} y={200 + i * 96} d={a(p, i + 1)} />)}
    <Text t="STOCK FOOTAGE · ILLUSTRATIVE" x={1300} y={H - 76} w={500} align="right" size={20} fam={MONO} c={C.ink.tertiary} />
    <Source t={p.src} />
  </AbsoluteFill>
);
const Chip: React.FC<{t: string; x: number; y: number; d: number}> = ({t, x, y, d}) => {
  const f = useCurrentFrame(); const q = ein(d, 18, f);
  return <div style={{position: 'absolute', right: W - x, top: y, padding: '16px 28px', background: 'rgba(16,17,31,0.88)', borderLeft: `4px solid ${C.accent}`, borderRadius: 8, fontFamily: MONO, fontWeight: 600, fontSize: 34, color: C.ink.primary, opacity: q, transform: `translateX(${(1 - q) * 50}px)`, ...TNUM, whiteSpace: 'nowrap'}}>{t}</div>;
};

export const Stat: React.FC<P> = (p) => (
  <AbsoluteFill>
    {p.clip ? <Footage src={p.clip} dur={p.dur} /> : null}
    <Camera len={p.dur}>
      <Kicker t={p.kicker!} y={170} />
      <div style={{position: 'absolute', left: 120, top: 270, display: 'flex', alignItems: 'baseline', gap: 22, whiteSpace: 'nowrap'}}>
        {p.prefix ? <span style={{fontFamily: HEAD, fontSize: 120, color: C.ink.secondary}}>{p.prefix}</span> : null}
        <Count v={p.value} dec={p.dec || 0} d={a(p, 0)} comma={p.comma !== false} size={p.size || 280} />
        <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 80, color: C.accent}}>{p.unit}</span>
      </div>
      <Text t={p.title!} x={120} y={610} w={1300} size={52} c={C.ink.primary} d={a(p, 0) + 10} />
      {(p.subs || []).map((s: string, i: number) => <Chip key={i} t={s} x={1800} y={300 + i * 120} d={a(p, i + 1)} />)}
    </Camera>
    <Source t={p.src} />
  </AbsoluteFill>
);

export const Bars: React.FC<P> = (p) => {
  const f = useCurrentFrame(); const max = p.max || Math.max(...p.items.map((i: any) => i.v));
  const n = p.items.length; const rowH = Math.min(190, 560 / n);
  return (
    <AbsoluteFill>
      <Camera len={p.dur} to={1.03}>
        <Kicker t={p.kicker!} />
        <Headline t={p.title!} y={165} w={1600} size={76} />
        {p.items.map((it: any, i: number) => {
          const d = a(p, i); const g = ein(d, 36, f); const y = 400 + i * rowH; const c = it.hot ? C.accent : C.ink.tertiary;
          return (
            <div key={i} style={{opacity: ein(d, 10, f)}}>
              <div style={{position: 'absolute', left: 120, top: y, fontFamily: BODY, fontWeight: 600, fontSize: 36, color: C.ink.primary}}>{it.label}</div>
              <div style={{position: 'absolute', left: 120, top: y + 54, height: 60, width: Math.max(6, (it.v / max) * 1300 * g), background: c, borderRadius: 6}} />
              <div style={{position: 'absolute', left: 140 + Math.max(6, (it.v / max) * 1300 * g), top: y + 54, fontFamily: HEAD, fontWeight: 700, fontSize: 52, lineHeight: '60px', color: it.hot ? C.accent : C.ink.primary, whiteSpace: 'nowrap', ...TNUM}}>{it.text}</div>
            </div>
          );
        })}
        {p.note ? <Text t={p.note} x={120} y={950} w={1500} size={38} c={C.ink.primary} d={a(p, n)} /> : null}
      </Camera>
      <Source t={p.src} />
    </AbsoluteFill>
  );
};

export const Flow: React.FC<P> = (p) => {
  const f = useCurrentFrame(); const n = p.items.length; const gap = 36; const w = (1680 - gap * (n - 1)) / n;
  let cur = -1; for (let i = 0; i < n; i++) if (f >= a(p, i)) cur = i;
  return (
    <AbsoluteFill>
      {p.clip ? <><Footage src={p.clip} dur={p.dur} scrim={false} /><AbsoluteFill style={{background: 'rgba(7,7,15,0.82)'}} /></> : null}
      <Camera len={p.dur} to={1.03}>
        <Kicker t={p.kicker!} />
        <Headline t={p.title!} y={165} w={1650} size={72} />
        {p.items.map((it: any, i: number) => {
          const x = 120 + i * (w + gap);
          return (
            <React.Fragment key={i}>
              <Panel x={x} y={430} w={w} h={380} d={a(p, i)} hot={i === cur} c={it.heat ? C.heat : C.accent}>
                <div style={{padding: '34px 26px'}}>
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: it.heat ? C.heat : C.accent}}>{String(i + 1).padStart(2, '0')}</div>
                  <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: n > 4 ? 38 : 46, lineHeight: 1.12, color: C.ink.primary, marginTop: 20}}>{it.h}</div>
                  <div style={{fontFamily: BODY, fontWeight: 500, fontSize: 34, lineHeight: 1.3, color: C.ink.secondary, marginTop: 18}}>{it.s}</div>
                </div>
              </Panel>
              {i < n - 1 ? <svg width={gap + 8} height={20} style={{position: 'absolute', left: x + w - 4, top: 610, opacity: ein(a(p, i + 1) - 8, 10, f)}}><line x1={0} y1={10} x2={gap + 8} y2={10} stroke={C.accent} strokeWidth={4} strokeDasharray="10 6" strokeDashoffset={-f * 1.2} /></svg> : null}
            </React.Fragment>
          );
        })}
        {p.note ? <Text t={p.note} x={120} y={860} w={1600} size={42} c={C.ink.primary} d={a(p, n)} /> : null}
      </Camera>
      <Source t={p.src} />
    </AbsoluteFill>
  );
};

export const Statement: React.FC<P> = (p) => (
  <AbsoluteFill>
    {p.clip ? <><Footage src={p.clip} dur={p.dur} scrim={false} /><AbsoluteFill style={{background: 'rgba(7,7,15,0.72)'}} /></> : null}
    <Camera len={p.dur} to={1.06}>
      {p.kicker ? <Kicker t={p.kicker} x={180} y={260} /> : null}
      <Headline t={p.title!} x={180} y={340} w={1560} size={p.size || 118} d={2} accent={p.heat ? C.heat : C.accent} />
      {(p.subs || []).map((s: string, i: number) => <Text key={i} t={s} x={180} y={760 + i * 70} w={1500} size={46} d={a(p, i + 1)} />)}
    </Camera>
    <Source t={p.src} />
  </AbsoluteFill>
);

export const Chapter: React.FC<P> = (p) => {
  const f = useCurrentFrame(); const s = ein(4, 50, f);
  return (
    <AbsoluteFill>
      <Camera len={p.dur}>
        <svg width={W} height={H}>
          {[0, 1, 2].map((k) => { const r = 250 + k * 80; return <ellipse key={k} cx={1440} cy={540} rx={r} ry={r * 0.42} fill="none" stroke={k === 1 ? C.accent : C.stroke} strokeWidth={k === 1 ? 3 : 1.5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - s} transform={`rotate(${-22 + k * 11} 1440 540)`} />; })}
          <circle cx={1440} cy={540} r={96 * ein(0, 24, f)} fill={C.mars} />
          <circle cx={1440 + 330 * Math.cos(f / 38)} cy={540 + 138 * Math.sin(f / 38)} r={12} fill={C.accent} />
        </svg>
        <div style={{position: 'absolute', left: 120, top: 250, fontFamily: MONO, fontWeight: 600, fontSize: 190, color: C.accent, opacity: ein(0, 20, f), transform: `translateY(${(1 - ein(0, 24, f)) * 40}px)`, ...TNUM}}>{String(p.n).padStart(2, '0')}</div>
        <Headline t={p.title!} y={520} w={900} size={96} d={8} />
        <div style={{position: 'absolute', left: 120, top: 820, display: 'flex', gap: 14}}>{Array.from({length: 7}).map((_, i) => <div key={i} style={{width: i + 1 === p.n ? 66 : 22, height: 7, borderRadius: 4, background: i + 1 <= p.n ? C.accent : C.stroke}} />)}</div>
      </Camera>
    </AbsoluteFill>
  );
};

export const Doc: React.FC<P> = (p) => {
  const f = useCurrentFrame(); const q = ein(0, 34, f); const t = lerp(-9, -2.5, q);
  return (
    <AbsoluteFill>
      <Camera len={p.dur} to={1.05}>
        <Kicker t={p.kicker!} />
        <div style={{position: 'absolute', left: 120, top: 190, width: 1100, perspective: 1600}}>
          <div style={{background: C.paper, borderRadius: 8, padding: '52px 58px', boxShadow: '0 40px 90px rgba(0,0,0,0.5)', transform: `rotateY(${t}deg) rotateZ(${t * 0.18}deg) translateY(${(1 - q) * 60}px)`, opacity: q}}>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, letterSpacing: '0.1em', color: '#27607A'}}>{p.org}</div>
            <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, color: '#63667A', marginTop: 8}}>{p.meta}</div>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, lineHeight: 1.12, color: C.paperInk, marginTop: 26}}>{p.title}</div>
            <div style={{height: 2, background: '#C9C8C0', margin: '28px 0'}} />
            {p.items.map((l: string, i: number) => (
              <div key={i} style={{position: 'relative', fontFamily: BODY, fontWeight: 500, fontSize: 36, lineHeight: 1.4, color: f >= a(p, i) ? C.paperInk : '#9A9BA6', marginBottom: 22}}>
                <span style={{position: 'absolute', left: -8, top: 0, bottom: 0, width: `${ein(a(p, i), 20, f) * 101}%`, background: C.highlighter, borderRadius: 4}} />
                <span style={{position: 'relative'}}>{l}</span>
              </div>
            ))}
          </div>
        </div>
        <Text t="Summary card of the public record" x={1300} y={880} w={500} size={26} fam={MONO} c={C.ink.tertiary} />
        {p.big ? <><div style={{position: 'absolute', left: 1320, top: 330, fontFamily: HEAD, fontWeight: 700, fontSize: 130, lineHeight: 1.05, color: C.accent, width: 520, opacity: ein(a(p, 0), 20, f), ...TNUM}}>{p.big}</div><Text t={p.bigSub} x={1320} y={640} w={500} size={40} c={C.ink.primary} d={a(p, 0) + 10} /></> : null}
      </Camera>
      <Source t={p.src} />
    </AbsoluteFill>
  );
};

export const Hero: React.FC<P> = (p) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Spacecraft focus={(p.focus || 'full') as Focus} dur={p.dur} plume={p.plume ? ein(p.plumeAt || 20, 30, f) : 0} shiftX={p.focus === 'reactor' || p.focus === 'radiator' ? 460 : p.shift ?? 330} />
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(7,7,15,0.96) 0%, rgba(7,7,15,0.85) 32%, transparent 52%)'}} />
      <Kicker t={p.kicker!} />
      <Headline t={p.title!} y={175} w={760} size={78} d={4} />
      {(p.items || []).map((it: any, i: number) => {
        const q = ein(a(p, i), 18, f); const y = 530 + i * 112;
        return (
          <div key={i} style={{position: 'absolute', left: 120, top: y, opacity: q, transform: `translateX(${(1 - q) * -30}px)`, borderLeft: `3px solid ${C.accent}`, paddingLeft: 22}}>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 38, color: C.ink.primary, ...TNUM}}>{it.h}</div>
            <div style={{fontFamily: BODY, fontWeight: 500, fontSize: 34, color: C.ink.secondary}}>{it.s}</div>
          </div>
        );
      })}
      <Text t="ORIGINAL 3D ILLUSTRATION · NOT TO SCALE · NOT NASA CAD" x={920} y={H - 76} w={880} align="right" size={20} fam={MONO} c={C.ink.tertiary} />
      <Source t={p.src} />
    </AbsoluteFill>
  );
};

// Sun – Earth – Mars transfer schematic; items light with the narration
export const Traj: React.FC<P> = (p) => {
  const f = useCurrentFrame(); const cx = 1230, cy = 590, re = 230, rm = 390;
  const g = emove(a(p, 0), p.dur - 20, f);
  const pt = (t: number) => { const th = Math.PI * (1 - t) ; const r = lerp(re, rm, t); return [cx + r * Math.cos(th + Math.PI), cy - r * Math.sin(th) * 0.62] as const; };
  const path = Array.from({length: 61}, (_, i) => pt(i / 60)).map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ');
  const [sx, sy] = pt(g);
  return (
    <AbsoluteFill>
      <Camera len={p.dur}>
        <svg width={W} height={H}>
          <circle cx={cx} cy={cy} r={54} fill="#ffd27a" /><circle cx={cx} cy={cy} r={82 + 5 * Math.sin(f / 15)} fill="#ffd27a" opacity={0.16} />
          {[re, rm].map((r) => <ellipse key={r} cx={cx} cy={cy} rx={r} ry={r * 0.62} fill="none" stroke={C.stroke} strokeWidth={2} />)}
          <path d={path} fill="none" stroke={C.accent} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - g} />
          <circle cx={pt(0)[0]} cy={pt(0)[1]} r={26} fill="#4f8dff" /><text x={pt(0)[0] - 44} y={pt(0)[1] + 8} textAnchor="end" fontFamily={MONO} fontWeight={600} fontSize={34} fill={C.ink.primary}>EARTH</text>
          <circle cx={pt(1)[0]} cy={pt(1)[1]} r={22} fill={C.mars} /><text x={pt(1)[0] + 38} y={pt(1)[1] + 8} fontFamily={MONO} fontWeight={600} fontSize={34} fill={C.ink.primary}>MARS</text>
          <circle cx={sx} cy={sy} r={13} fill={C.ink.primary} /><circle cx={sx} cy={sy} r={26 + 4 * Math.sin(f / 6)} fill="none" stroke={C.accent} strokeWidth={2} />
        </svg>
        <Kicker t={p.kicker!} />
        <Headline t={p.title!} y={165} w={760} size={70} />
        {(p.items || []).map((t: string, i: number) => <Chip key={i} t={t} x={120 + 600} y={0} d={0} />).map((_: any, i: number) => {
          const q = ein(a(p, i), 18, f);
          return <div key={i} style={{position: 'absolute', left: 120, top: 440 + i * Math.min(88, 520 / p.items.length), fontFamily: MONO, fontWeight: 600, fontSize: 34, color: C.ink.primary, borderLeft: `4px solid ${C.accent}`, paddingLeft: 20, opacity: q, transform: `translateX(${(1 - q) * -30}px)`}}>{p.items[i]}</div>;
        })}
        <Text t="SCHEMATIC · NOT TO SCALE" x={1300} y={H - 76} w={500} align="right" size={20} fam={MONO} c={C.ink.tertiary} />
      </Camera>
      <Source t={p.src} />
    </AbsoluteFill>
  );
};

export const MapScene: React.FC<P> = (p) => {
  const f = useCurrentFrame(); const m = emove(0, 60, f);
  const rot: [number, number] = [lerp(p.from[0], p.to[0], m) + f * 0.012, lerp(p.from[1], p.to[1], m)];
  const cx = 1300, cy = 560, r = lerp(360, p.zoom || 470, m);
  const proj = geoOrthographic().scale(r).translate([cx, cy]).rotate([-rot[0], -rot[1]]).clipAngle(90); const path = geoPath(proj);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <circle cx={cx} cy={cy} r={r + 26} fill={C.accentDim} opacity={0.35} />
        <circle cx={cx} cy={cy} r={r} fill={C.bg.raised} stroke={C.accent} strokeWidth={2} />
        <path d={path(geoGraticule10()) || ''} fill="none" stroke={C.stroke} />
        <path d={path(LAND) || ''} fill={C.bg.overlay} stroke={C.ink.secondary} strokeWidth={1.3} />
        {(p.pins || []).map((pin: any, i: number) => {
          const d = a(p, pin.i ?? i); const q = ein(d, 18, f); const xy = proj(pin.ll); if (!xy) return null;
          return <g key={i} opacity={q}>
            <circle cx={xy[0]} cy={xy[1]} r={12} fill={C.heat} /><circle cx={xy[0]} cy={xy[1]} r={20 + ((f - d) % 30)} fill="none" stroke={C.heat} strokeWidth={2} opacity={1 - ((f - d) % 30) / 30} />
            <text x={xy[0] + 24} y={xy[1] - 14} fontFamily={MONO} fontWeight={600} fontSize={34} fill={C.ink.primary} paintOrder="stroke" stroke={C.bg.base} strokeWidth={9}>{pin.label}</text>
          </g>;
        })}
      </svg>
      <Kicker t={p.kicker!} />
      <Headline t={p.title!} y={175} w={720} size={74} d={4} />
      {(p.items || []).map((t: string, i: number) => <Text key={i} t={t} x={120} y={560 + i * 110} w={640} size={40} c={C.ink.primary} d={a(p, i)} />)}
      <Source t={p.src} />
    </AbsoluteFill>
  );
};

export const List: React.FC<P> = (p) => (
  <AbsoluteFill>
    {p.clip ? <><Footage src={p.clip} dur={p.dur} scrim={false} /><AbsoluteFill style={{background: 'rgba(7,7,15,0.84)'}} /></> : null}
    <Camera len={p.dur} to={1.03}>
      <Kicker t={p.kicker!} />
      <Headline t={p.title!} y={165} w={1650} size={72} />
      {p.items.map((it: any, i: number) => {
        const h = Math.min(160, 620 / p.items.length - 22);
        const c = it.mark === 'x' ? C.heat : C.accent;
        return (
          <Panel key={i} x={120} y={350 + i * (h + 22)} w={1680} h={h} d={a(p, i)} c={c}>
            <div style={{display: 'flex', alignItems: 'center', gap: 34, height: '100%', padding: '0 40px'}}>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 44, color: c, minWidth: 60}}>{it.mark === 'x' ? '✕' : it.mark === 'ok' ? '✓' : it.mark === 'q' ? '?' : String(i + 1).padStart(2, '0')}</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.ink.primary, minWidth: 520}}>{it.h}</div>
              <div style={{fontFamily: BODY, fontWeight: 500, fontSize: 34, color: C.ink.secondary}}>{it.s}</div>
            </div>
          </Panel>
        );
      })}
    </Camera>
    <Source t={p.src} />
  </AbsoluteFill>
);

export const Timeline: React.FC<P> = (p) => {
  const f = useCurrentFrame(); const n = p.items.length; const x = (i: number) => 230 + (i * 1460) / Math.max(1, n - 1);
  let prog = 0; for (let i = 0; i < n; i++) if (f >= a(p, i)) prog = i === 0 ? 0 : (i - 1 + ein(a(p, i), 24, f)) / (n - 1);
  return (
    <AbsoluteFill>
      <Camera len={p.dur} to={1.03}>
        <Kicker t={p.kicker!} />
        <Headline t={p.title!} y={165} w={1650} size={72} />
        <div style={{position: 'absolute', left: 230, top: 600, width: 1460, height: 3, background: C.stroke}} />
        <div style={{position: 'absolute', left: 230, top: 599, width: 1460 * prog, height: 5, background: C.accent}} />
        {p.items.map((it: any, i: number) => {
          const q = ein(a(p, i), 18, f);
          return (
            <div key={i} style={{position: 'absolute', left: x(i) - 170, top: 470, width: 340, textAlign: 'center', opacity: q, transform: `translateY(${(1 - q) * 24}px)`}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 66, color: C.ink.primary, ...TNUM}}>{it.y}</div>
              <div style={{width: 30, height: 30, borderRadius: 15, background: it.hot ? C.heat : C.accent, margin: '30px auto 36px'}} />
              <div style={{fontFamily: BODY, fontWeight: 500, fontSize: 34, lineHeight: 1.3, color: C.ink.secondary}}>{it.t}</div>
            </div>
          );
        })}
      </Camera>
      <Source t={p.src} />
    </AbsoluteFill>
  );
};

// capsule release → three helicopters (schematic)
export const Helis: React.FC<P> = (p) => {
  const f = useCurrentFrame(); const open = ein(a(p, 1), 40, f);
  const heli = (x: number, y: number, k: number) => (
    <g key={k} transform={`translate(${x},${y + 6 * Math.sin(f / 14 + k * 2)})`}>
      <ellipse cx={0} cy={-34} rx={110 * Math.abs(Math.cos(f * 0.9 + k))+14} ry={7} fill={C.ink.primary} opacity={0.75} />
      <line x1={0} y1={-34} x2={0} y2={0} stroke={C.ink.primary} strokeWidth={6} />
      <rect x={-34} y={0} width={68} height={48} rx={9} fill={C.accent} />
      {[-1, 1].map((s) => <line key={s} x1={s * 24} y1={44} x2={s * 66} y2={96} stroke={C.ink.primary} strokeWidth={5} />)}
    </g>
  );
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.bg.base} 0%, #2a1512 70%, ${C.mars} 130%)`}}>
      <Camera len={p.dur}>
        <svg width={W} height={H}>
          <path d="M0,980 Q300,900 620,955 T1240,935 T1920,965 V1080 H0 Z" fill={C.mars} opacity={0.85} />
          <g transform={`translate(1300,${lerp(130, 270, ein(0, 60, f))})`} opacity={1 - open * 0.55}><path d="M-120,40 Q0,-110 120,40 Z" fill="#d8d4cb" /><rect x={-120} y={40} width={240} height={22} fill="#b8924f" /></g>
          {open > 0 ? [0, 1, 2].map((k) => heli(lerp(1300, 940 + k * 360, open), lerp(330, 520 + (k % 2) * 130, open), k)) : null}
        </svg>
        <Kicker t={p.kicker!} />
        <Headline t={p.title!} y={175} w={760} size={74} />
        {(p.items || []).map((t: string, i: number) => <div key={i} style={{position: 'absolute', left: 120, top: 520 + i * 86, fontFamily: MONO, fontWeight: 600, fontSize: 34, color: C.ink.primary, borderLeft: `4px solid ${C.accent}`, paddingLeft: 20, opacity: ein(a(p, i), 18, f)}}>{t}</div>)}
        <Text t="SCHEMATIC ILLUSTRATION" x={1300} y={H - 76} w={500} align="right" size={20} fam={MONO} c={C.ink.tertiary} />
      </Camera>
      <Source t={p.src} />
    </AbsoluteFill>
  );
};

export const MoonBase: React.FC<P> = (p) => {
  const f = useCurrentFrame(); const night = ein(p.nightAt ?? 9999, 50, f);
  return (
    <AbsoluteFill>
      <Camera len={p.dur}>
        <svg width={W} height={H}>
          <circle cx={1500} cy={200} r={64} fill="#4f8dff" opacity={0.9} />
          <path d="M0,830 Q480,730 960,800 T1920,770 V1080 H0 Z" fill="#6d6e7c" />
          {[[300, 930, 90], [820, 1000, 130], [1650, 900, 70]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.24} fill="#4b4c59" />)}
          <g transform="translate(1260,690)"><rect x={-60} y={0} width={120} height={110} rx={14} fill="#d8d4cb" /><rect x={-76} y={-24} width={152} height={26} rx={8} fill="#8f96a6" />
            {[-1, 1].map((s) => <g key={s}><rect x={s * 80 - (s < 0 ? 150 : 0)} y={-50} width={150} height={120} fill="#e6e3dc" opacity={0.85} /></g>)}
            <rect x={-40} y={30} width={80} height={10} fill={C.accent} opacity={0.6 + 0.4 * Math.sin(f / 8)} />
          </g>
          <path d="M1260,800 Q1420,880 1620,800" fill="none" stroke={C.accent} strokeWidth={5} strokeDasharray="14 10" strokeDashoffset={-f * 1.4} opacity={ein(a(p, 1), 20, f)} />
          <g transform="translate(1650,720)" opacity={ein(a(p, 1), 20, f)}><path d="M-80,80 Q-80,-20 0,-20 T80,80 Z" fill="#b9bccb" /><rect x={-18} y={40} width={36} height={40} fill={C.accent} /></g>
        </svg>
        <AbsoluteFill style={{background: C.bg.base, opacity: night * 0.45}} />
        <Kicker t={p.kicker!} />
        <Headline t={p.title!} y={175} w={900} size={76} />
        {(p.items || []).map((t: string, i: number) => <div key={i} style={{position: 'absolute', left: 120, top: 450 + i * 80, fontFamily: MONO, fontWeight: 600, fontSize: 34, color: C.ink.primary, borderLeft: `4px solid ${C.accent}`, paddingLeft: 20, opacity: ein(a(p, i), 18, f)}}>{t}</div>)}
        <Text t="CONCEPT ILLUSTRATION" x={1300} y={H - 76} w={500} align="right" size={20} fam={MONO} c={C.ink.primary} />
      </Camera>
      <Source t={p.src} />
    </AbsoluteFill>
  );
};

export const End: React.FC<P> = (p) => {
  const f = useCurrentFrame(); const q = ein(0, 30, f);
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <Img src={staticFile(logo.src)} style={{position: 'absolute', top: 190, width: 260, height: 260, borderRadius: '50%', opacity: q, transform: `scale(${0.94 + 0.06 * q})`}} />
      <Headline t="Orbis Report" x={0} y={500} w={W} size={120} align="center" d={6} />
      <Text t="THE WORLD, EXPLAINED IN DEPTH" x={0} y={660} w={W} align="center" size={34} fam={MONO} c={C.accent} d={16} />
      <div style={{position: 'absolute', top: 780, display: 'flex', gap: 30, opacity: ein(24, 18, f)}}>
        {['Subscribe', 'Share'].map((t, i) => <div key={t} style={{padding: '22px 58px', borderRadius: 60, background: i ? 'transparent' : C.accent, border: `3px solid ${C.accent}`, color: i ? C.accent : C.bg.base, fontFamily: BODY, fontWeight: 600, fontSize: 44, transform: `scale(${1 + 0.025 * Math.sin(f / 10 + i * 2)})`}}>{t}</div>)}
      </div>
    </AbsoluteFill>
  );
};
export const Cta: React.FC = () => {
  const f = useCurrentFrame(); const q = ein(0, 18, f) * (1 - ein(120, 18, f));
  return (
    <div style={{position: 'absolute', right: 120, bottom: 120, display: 'flex', gap: 18, opacity: q, transform: `translateY(${(1 - q) * 40}px)`}}>
      {['Subscribe', 'Share'].map((t, i) => <div key={t} style={{padding: '16px 40px', borderRadius: 50, background: i ? C.bg.overlay : C.accent, border: `2px solid ${C.accent}`, color: i ? C.ink.primary : C.bg.base, fontFamily: BODY, fontWeight: 600, fontSize: 36, transform: `scale(${1 + 0.03 * Math.sin(f / 8 + i * 2)})`}}>{t}</div>)}
    </div>
  );
};
export const REG: Record<string, React.FC<P>> = {Clip, Stat, Bars, Flow, Statement, Chapter, Doc, Hero, Traj, MapScene, List, Timeline, Helis, MoonBase, End};
