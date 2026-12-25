import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, Easing, interpolate} from 'remotion';
import {C, W, H, HEAD, BODY, Bg, Kinetic, Glass, Counter, Chip, Rocket, BarRow, Label, Arrow, useLocal, ez, pop, tw, sS, clampO} from './kit';
import {Globe, IndiaMap, SRI, KULA} from './maps';
import type {SP} from './scenesA';

const clip = (n: string, from = 0, scale = 1.04) => <OffthreadVideo src={staticFile(`st03/clips/${n}.mp4`)} startFrom={Math.round(from * 30)} muted style={{width: W, height: H, objectFit: 'cover', transform: `scale(${scale})`}} />;
const T = (re: string, a: number, n = 0) => tw(re, a - 0.3, n);

/** polar view: person standing on rotating Earth (north pole looking down) */
export const PolarSpin: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const R = 330, cx = 960, cy = 560, ang = t * 38;
  const tDay = T('spins', a);
  return (
    <AbsoluteFill><Bg t={abs} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="pe" cx="40%" cy="35%"><stop offset="0" stopColor="#3f86d9" /><stop offset="1" stopColor="#0c2a5e" /></radialGradient></defs>
        <circle cx={cx} cy={cy} r={R + 40} fill="rgba(90,170,255,0.13)" />
        <g transform={`rotate(${ang} ${cx} ${cy})`}>
          <circle cx={cx} cy={cy} r={R} fill="url(#pe)" stroke="rgba(170,215,255,0.7)" strokeWidth={3} />
          {[0.35, 0.62, 0.86].map((k, i) => <circle key={i} cx={cx} cy={cy} r={R * k} fill="none" stroke="rgba(190,225,255,0.22)" strokeWidth={2} />)}
          {Array.from({length: 12}, (_, i) => <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(i * Math.PI / 6) * R} y2={cy + Math.sin(i * Math.PI / 6) * R} stroke="rgba(190,225,255,0.14)" strokeWidth={2} />)}
          <path d={`M${cx + 60} ${cy - 150} q70 -30 120 10 q40 60 -30 90 q-80 10 -90 -100z`} fill="rgba(90,200,150,0.5)" /><path d={`M${cx - 190} ${cy + 60} q60 -50 110 0 q20 70 -60 90 q-80 -20 -50 -90z`} fill="rgba(90,200,150,0.5)" />
          <circle cx={cx + R - 4} cy={cy} r={20} fill={C.amber} /><circle cx={cx + R - 4} cy={cy} r={44} fill={C.amber} opacity={0.25} />
        </g>
        <path d={`M${cx + R + 90} ${cy + 20} A${R + 90} ${R + 90} 0 0 1 ${cx + 40} ${cy + R + 88}`} stroke={C.teal} strokeWidth={10} fill="none" strokeLinecap="round" opacity={ez(tDay - 0.3, tDay + 0.6, abs)} />
        <path d={`M${cx + 70} ${cy + R + 62} L${cx + 40} ${cy + R + 88} L${cx + 72} ${cy + R + 114}`} stroke={C.teal} strokeWidth={10} fill="none" strokeLinecap="round" opacity={ez(tDay - 0.3, tDay + 0.6, abs)} />
      </svg>
      <Chip x={1450} y={560} text="You" at={T('Stand', a)} abs={abs} color={C.amber} size={42} />
      <Kinetic words={[['You are', T('you', a)], ['not still', T('not', a)]]} abs={abs} size={96} x={110} y={150} align="left" hl={[1]} />
      <Kinetic words={[['One spin', T('once', a)], ['= one day', T('day', a)]]} abs={abs} size={70} x={110} y={820} align="left" color={C.teal} hl={[1]} />
    </AbsoluteFill>
  );
};

export const SpeedRing: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const tN = T('1667', a);
  return (
    <AbsoluteFill>
      {clip('c3_spin', 2, 1.0 + t * 0.012)}
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,10,24,0.88) 0%, rgba(5,10,24,0.2) 60%)'}} />
      <Label x={110} y={170} text="AT THE EQUATOR" at={T('equator', a)} abs={abs} size={40} color={C.teal} weight={700} />
      <Glass x={110} y={260} w={900} h={300} style={{opacity: ez(tN - 0.2, tN + 0.4, abs)}}>
        <div style={{padding: '34px 44px'}}><div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 190, color: C.amber, lineHeight: 1, textShadow: '0 0 50px rgba(255,176,32,0.4)'}}><Counter to={1667} at={tN} dur={1.5} abs={abs} /></div><div style={{fontFamily: BODY, fontWeight: 600, fontSize: 54, color: C.ice}}>kilometres an hour, from the ground itself</div></div>
      </Glass>
      <Label x={110} y={640} text="The ground is moving" at={T('ground', a)} abs={abs} size={62} weight={600} />
    </AbsoluteFill>
  );
};

/** person in a chair: everything around moves together */
export const ChairMove: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tNot = T('not', a, 0), tAll = T('everything', a);
  const sx = (t * 140) % 2400;
  const obj = (i: number, kind: string) => { const x = ((i * 520 + sx + 400) % 2400) - 300; return <g key={i} transform={`translate(${x},0)`}>{kind === 'tree' ? <g><rect x="-8" y="730" width="16" height="80" fill="#5a3b24" /><circle cx="0" cy="700" r="60" fill="#2e8a5a" /></g> : kind === 'house' ? <g><rect x="-60" y="750" width="120" height="70" fill="#c9b79a" /><path d="M-70 750 L0 690 L70 750Z" fill="#a8473a" /></g> : <g><ellipse cx="0" cy="200" rx="110" ry="36" fill="rgba(255,255,255,0.22)" /><ellipse cx="60" cy="180" rx="70" ry="34" fill="rgba(255,255,255,0.22)" /></g>}</g>; };
  return (
    <AbsoluteFill><Bg t={abs} hue={-15} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x="0" y="810" width={W} height="270" fill="#0d2447" />
        {[0, 1, 2, 3].map((i) => obj(i, 'tree'))}{[0, 1].map((i) => obj(i + 4, 'house'))}{[0, 1, 2].map((i) => obj(i + 6, 'cloud'))}
        <g transform="translate(960,0)">
          <path d="M-90 640 L-90 790 M90 640 L90 790 M-110 640 L110 640 L110 700 L-110 700Z M-110 560 L-110 700" stroke="#8aa0c4" strokeWidth="14" fill="rgba(120,150,200,0.35)" strokeLinejoin="round" />
          <circle cx="-10" cy="470" r="42" fill="#f2c9a0" /><rect x="-45" y="515" width="70" height="125" rx="26" fill={C.teal} /><rect x="-45" y="620" width="120" height="34" rx="16" fill="#2d4b86" />
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-420 - ((t * 900 + i * 170) % 520)} y1={500 + i * 36} x2={-340 - ((t * 900 + i * 170) % 520)} y2={500 + i * 36} stroke="#cfe2ff" strokeWidth="3" opacity={0.0} />)}
        </g>
        <Arrow x1={1180} y1={420} x2={1580} y2={420} p={ez(a, a + 0.8, abs)} color={C.amber} w={12} />
      </svg>
      <Label x={1180} y={330} text="moving at 1,667 km/h" at={a + 0.2} abs={abs} size={46} color={C.amber} weight={700} />
      <Kinetic words={[['You sit', a + 0.1], ['in a chair…', T('chair', a)]]} abs={abs} size={86} x={110} y={140} align="left" hl={[1]} />
      <Kinetic words={[['…and feel nothing.', T('feel', a)]]} abs={abs} size={86} x={110} y={270} align="left" color={C.teal} />
      <Label x={0} y={930} text="Everything around you moves with you" at={tAll} abs={abs} size={52} color={C.amber} weight={700} align="center" />
    </AbsoluteFill>
  );
};

/** lane diagram: ground moving east, rocket on pad / flying */
export const Lane: React.FC<SP & {mode: 'pad' | 'adds' | 'ew'}> = ({a, b, mode}) => {
  const t = useLocal(), abs = a + t;
  const tEast = T('east', a), tFree = T('free', a), tWest = T('west', a), tOwn = T('own', a);
  const gx = (t * 260) % 160;
  return (
    <AbsoluteFill><Bg t={abs} hue={mode === 'ew' ? 0 : 6} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x="0" y="780" width={W} height="300" fill="#0b2347" />
        {Array.from({length: 16}, (_, i) => <line key={i} x1={i * 160 + gx - 160} y1={790} x2={i * 160 + gx - 160 + 60} y2={790} stroke={C.teal} strokeWidth={6} opacity={0.6} />)}
        {mode !== 'ew' && <g><rect x="800" y="720" width="320" height="62" rx="10" fill="#3a4a66" />{mode === 'pad' ? <Rocket x={960} y={560} h={300} flame={0} t={abs} /> : <Rocket x={960 + ez(tEast, b, abs, Easing.in(Easing.quad)) * 700} y={560 - ez(tEast, b, abs, Easing.in(Easing.quad)) * 240} h={300} rot={ez(tEast, tEast + 2, abs) * 62} flame={1} t={abs} />}</g>}
        {mode === 'pad' && <Arrow x1={1130} y1={640} x2={1520} y2={640} p={ez(a + 0.3, a + 1.1, abs)} color={C.teal} w={14} />}
        {mode === 'adds' && <g><Arrow x1={560} y1={330} x2={1000} y2={330} p={ez(tEast, tEast + 1, abs)} color={C.teal} w={14} /><Arrow x1={1010} y1={330} x2={1430} y2={330} p={ez(T('adds', a), T('adds', a) + 1, abs)} color={C.amber} w={14} /></g>}
        {mode === 'ew' && <g>
          <g opacity={ez(tFree - 0.2, tFree + 0.4, abs)}><rect x="200" y="250" width="720" height="360" rx="30" fill="rgba(74,222,128,0.12)" stroke={C.green} strokeWidth="3" /><Arrow x1={260} y1={510} x2={800} y2={510} p={ez(tFree, tFree + 1, abs)} color={C.green} w={16} /><Rocket x={560} y={420} h={200} rot={90} flame={1} t={abs} /></g>
          <g opacity={ez(tWest - 0.2, tWest + 0.4, abs)}><rect x="1000" y="250" width="720" height="360" rx="30" fill="rgba(255,92,106,0.12)" stroke={C.red} strokeWidth="3" /><Arrow x1={1660} y1={510} x2={1120} y2={510} p={ez(tWest, tWest + 1, abs)} color={C.red} w={16} /><Rocket x={1360} y={420} h={200} rot={-90} flame={1} t={abs} /></g>
        </g>}
      </svg>
      {mode === 'pad' && <><Label x={110} y={140} text="A rocket on the pad" at={a + 0.1} abs={abs} size={76} weight={700} font={HEAD} /><Chip x={1330} y={560} text="Same 1,667 km/h" at={T('same', a)} abs={abs} color={C.teal} size={42} /></>}
      {mode === 'adds' && <><Label x={110} y={120} text="Fly east: keep Earth's speed…" at={a + 0.2} abs={abs} size={64} weight={700} font={HEAD} /><Chip x={780} y={290} text="Earth's spin" at={tEast} abs={abs} color={C.teal} /><Chip x={1220} y={290} text="Its own engines" at={T('adds', a)} abs={abs} color={C.amber} /><Label x={110} y={900} text="…and add your own." at={T('adds', a)} abs={abs} size={72} color={C.amber} weight={700} font={HEAD} /></>}
      {mode === 'ew' && <><Label x={560} y={650} text="FREE SPEED" at={tFree} abs={abs} size={74} color={C.green} weight={700} align="center" font={HEAD} /><Label x={1360} y={650} text="YOU PAY" at={tWest} abs={abs} size={74} color={C.red} weight={700} align="center" font={HEAD} /><Label x={560} y={150} text="EAST" at={tFree} abs={abs} size={90} color={C.ice} weight={700} align="center" font={HEAD} /><Label x={1360} y={150} text="WEST" at={tWest} abs={abs} size={90} color={C.ice} weight={700} align="center" font={HEAD} /></>}
    </AbsoluteFill>
  );
};

export const GlobeLat: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const tBall = T('ball', a);
  return (
    <AbsoluteFill><Bg t={abs} />
      <div style={{position: 'absolute', left: 960 - 330 + 280, top: 130, width: 660, height: 660}}>
        <Globe size={660} rot={-40 + t * 14} tilt={-18}>{(P) => {
          const pts: [string, [number, number], string][] = [['Equator', [30, 0], C.amber], ['Mid', [-20, 40], C.teal], ['Pole', [10, 85], C.blue]];
          return <g>{pts.map(([n, c, col], i) => { const p = P(c); if (!p) return null; const k = pop(abs, a + 0.5 + i * 0.7); return <g key={n}><circle cx={p[0]} cy={p[1]} r={14 * k} fill={col} stroke="#fff" strokeWidth={3} /></g>; })}</g>;
        }}</Globe>
      </div>
      <Kinetic words={[['Not the same', T('same', a)], ['everywhere', T('everywhere', a)]]} abs={abs} size={92} x={110} y={170} align="left" hl={[1]} />
      <Kinetic words={[['Earth is a ball.', tBall]]} abs={abs} size={72} x={110} y={420} align="left" color={C.teal} />
      <Chip x={420} y={740} text="Equator: fastest ground" at={a + 0.8} abs={abs} color={C.amber} size={34} />
      <Chip x={380} y={830} text="Middle: slower" at={a + 1.5} abs={abs} color={C.teal} size={34} />
      <Chip x={340} y={920} text="Pole: almost still" at={a + 2.2} abs={abs} color={C.blue} size={34} />
    </AbsoluteFill>
  );
};

/** cross-section: Earth with parallel circles; dots circle at equal angular speed */
export const Circles: React.FC<SP & {mode: 'compare' | 'sameday'}> = ({a, b, mode}) => {
  const t = useLocal(), abs = a + t;
  const R = 330, cx = 560, cy = 540;
  const cities = [{lat: 82, col: C.blue}, {lat: 0, col: C.amber}];
  const showP = mode === 'compare' ? 1 : 1;
  const tiny = T('tiny', a), huge = T('huge', a);
  return (
    <AbsoluteFill><Bg t={abs} hue={-8} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="ce" cx="40%" cy="35%"><stop offset="0" stopColor="#3b7fd0" /><stop offset="1" stopColor="#0b2a5a" /></radialGradient></defs>
        <circle cx={cx} cy={cy} r={R} fill="url(#ce)" stroke="rgba(170,215,255,0.6)" strokeWidth={3} />
        <line x1={cx} y1={cy - R - 70} x2={cx} y2={cy + R + 70} stroke="rgba(255,255,255,0.35)" strokeWidth={3} strokeDasharray="12 10" />
        {cities.map((c, i) => { const r = Math.cos(c.lat * Math.PI / 180) * R; const y = cy - Math.sin(c.lat * Math.PI / 180) * R; return <g key={i}><ellipse cx={cx} cy={y} rx={r} ry={r * 0.22} fill="none" stroke={c.col} strokeWidth={5} opacity={0.9} /><circle cx={cx + Math.cos(t * 2.4 + i) * r} cy={y + Math.sin(t * 2.4 + i) * r * 0.22} r={13} fill={c.col} stroke="#fff" strokeWidth={3} /></g>; })}
        {/* top-down circles on the right: path lengths */}
        <g transform="translate(1380,540)">
          <circle r={70} fill="none" stroke={C.blue} strokeWidth={6} opacity={ez(tiny - 0.2, tiny + 0.5, abs) || 0.25} /><circle r={250} fill="none" stroke={C.amber} strokeWidth={6} opacity={mode === 'compare' ? ez(huge - 0.2, huge + 0.5, abs) : 1} />
          <circle cx={Math.cos(t * 2.4) * 70} cy={Math.sin(t * 2.4) * 70} r={14} fill={C.blue} stroke="#fff" strokeWidth={3} /><circle cx={Math.cos(t * 2.4 + 1) * 250} cy={Math.sin(t * 2.4 + 1) * 250} r={14} fill={C.amber} stroke="#fff" strokeWidth={3} />
        </g>
      </svg>
      {mode === 'compare' && <><Label x={1380} y={870} text="Near the pole: a tiny circle" at={tiny} abs={abs} size={42} color={C.blue} weight={700} align="center" /><Label x={1380} y={140} text="Near the equator: a huge one" at={huge} abs={abs} size={42} color={C.amber} weight={700} align="center" /></>}
      {mode === 'sameday' && <><Label x={110} y={150} text="Same one day." at={a + 0.1} abs={abs} size={96} weight={700} font={HEAD} /><Label x={110} y={880} text="Bigger circle  →  faster ground" at={T('bigger', a)} abs={abs} size={62} color={C.amber} weight={700} /></>}
    </AbsoluteFill>
  );
};

export const Formula: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tTake = T('equator', a, 0);
  const lat = interpolate(t, [2.2, 6.2], [0, 80], clampO);
  const v = 1667 * Math.cos(lat * Math.PI / 180);
  const tShrink = T('shrink', a);
  return (
    <AbsoluteFill><Bg t={abs} hue={14} />
      <Glass x={160} y={150} w={1600} h={330}><div style={{padding: '40px 60px', fontFamily: HEAD, fontWeight: 700, fontSize: 118, color: C.ice, display: 'flex', gap: 30, alignItems: 'baseline'}}>
        <span style={{color: C.amber, opacity: ez(tTake, tTake + 0.4, abs)}}>Speed</span><span>=</span><span style={{opacity: ez(tTake + 0.3, tTake + 0.8, abs)}}>1,667</span><span style={{opacity: ez(tShrink, tShrink + 0.4, abs)}}>×</span><span style={{color: C.teal, opacity: ez(tShrink, tShrink + 0.5, abs)}}>shrink</span></div>
        <div style={{padding: '0 60px', fontFamily: BODY, fontWeight: 600, fontSize: 46, color: C.dim, opacity: ez(tShrink + 0.8, tShrink + 1.4, abs)}}>a little for every degree you move away from the equator</div></Glass>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <g transform="translate(560,820)"><path d="M-300 0 A300 300 0 0 1 300 0" fill="none" stroke={C.line} strokeWidth={4} /><line x1={0} y1={0} x2={Math.cos(lat * Math.PI / 180) * 300} y2={-Math.sin(lat * Math.PI / 180) * 300} stroke={C.amber} strokeWidth={8} strokeLinecap="round" /><line x1={0} y1={0} x2={300} y2={0} stroke={C.teal} strokeWidth={6} />
          <path d={`M110 0 A110 110 0 0 0 ${Math.cos(lat * Math.PI / 180) * 110} ${-Math.sin(lat * Math.PI / 180) * 110}`} stroke="#fff" strokeWidth={5} fill="none" /></g>
      </svg>
      <Label x={620} y={410 + 330} text="Latitude" at={a + 2} abs={abs} size={36} color={C.dim} />
      <Glass x={1000} y={560} w={760} h={360} style={{opacity: ez(a + 2, a + 2.6, abs)}}><div style={{padding: '30px 44px', fontFamily: BODY, fontWeight: 600, fontSize: 40, color: C.dim}}>Latitude {Math.round(lat)}°<div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 130, color: C.amber, marginTop: 10, lineHeight: 1}}>{Math.round(v).toLocaleString('en-US')}<span style={{fontSize: 48, color: C.ice}}> km/h</span></div></div></Glass>
    </AbsoluteFill>
  );
};

export const NorthBars: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const rows: [string, number][] = [['0° Equator', 1667], ['20°', 1566], ['40°', 1277], ['60°', 834], ['80°', 289]];
  return (
    <AbsoluteFill><Bg t={abs} />
      <Kinetic words={[['Further north', T('further', a)], ['= smaller gift', T('smaller', a)]]} abs={abs} size={86} x={110} y={110} align="left" hl={[1]} />
      {rows.map(([l, v], i) => <BarRow key={l} x={160} y={300 + i * 135} w={1300} label={l} value={v} max={1700} at={a + 0.4 + i * 0.45} abs={abs} color={i === 0 ? C.amber : i < 3 ? C.teal : C.blue} unit=" km/h" h={44} labelSize={34} />)}
      <Arrow x1={1640} y1={330} x2={1640} y2={900} p={ez(a + 0.4, a + 3, abs)} color={C.red} w={12} />
      <Label x={1640} y={930} text="North" at={a + 0.4} abs={abs} size={40} color={C.red} weight={700} align="center" />
    </AbsoluteFill>
  );
};

export const SiteCard: React.FC<SP & {site: 'canav' | 'baik'}> = ({a, b, site}) => {
  const t = useLocal(), abs = a + t;
  const info = site === 'canav' ? {name: 'Cape Canaveral', place: 'Florida', lat: '28.5° N', v: 1472, rot: 78, c: [-80.6, 28.5] as [number, number], col: C.teal} : {name: 'Baikonur', place: 'Kazakhstan', lat: '45.6° N', v: 1174, rot: -63, c: [63.3, 45.6] as [number, number], col: C.blue};
  const tV = T(String(info.v), a);
  const tPoles = T('^poles', a);
  return (
    <AbsoluteFill><Bg t={abs} hue={site === 'canav' ? 0 : -12} />
      <div style={{position: 'absolute', left: 1020, top: 150, width: 760, height: 760}}>
        <Globe size={760} rot={info.rot + Math.sin(t * 0.5) * 6} tilt={-22}>{(P) => { const p = P(info.c); if (!p) return null; const k = pop(abs, a + 0.4); const pulse = (t * 1.3) % 1; return <g><circle cx={p[0]} cy={p[1]} r={16 + pulse * 60} fill="none" stroke={C.amber} strokeWidth={4 * (1 - pulse)} /><circle cx={p[0]} cy={p[1]} r={15 * k} fill={C.amber} stroke="#fff" strokeWidth={3} /></g>; }}</Globe>
      </div>
      <Label x={110} y={150} text={info.name} at={a + 0.1} abs={abs} size={110} weight={700} font={HEAD} />
      <Label x={110} y={290} text={`${info.place}  ·  ${info.lat}`} at={a + 0.5} abs={abs} size={48} color={info.col} weight={600} />
      <Glass x={110} y={470} w={760} h={330} style={{opacity: ez(tV - 0.3, tV + 0.3, abs)}}><div style={{padding: '36px 48px'}}><div style={{fontFamily: BODY, fontWeight: 600, fontSize: 36, color: C.dim, letterSpacing: 3}}>FREE SPEED FROM THE GROUND</div><div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 150, color: C.amber, lineHeight: 1.1, marginTop: 8}}><Counter to={info.v} at={tV} dur={1.3} abs={abs} /><span style={{fontSize: 52, color: C.ice}}> km/h</span></div></div></Glass>
      {site === 'baik' && <div style={{position: 'absolute', left: 110, top: 860, fontFamily: HEAD, fontWeight: 700, fontSize: 68, color: C.red, opacity: ez(tPoles - 0.1, tPoles + 0.5, abs)}}>Near the poles: almost nothing.</div>}
    </AbsoluteFill>
  );
};

export const IndiaLat: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tLat = T('^13', a);
  const z = interpolate(t, [0, b - a], [1.2, 1.9], clampO);
  return (
    <AbsoluteFill><Bg t={abs} />
      <IndiaMap w={W} h={H} center={[80, 17]} scale={z}>{(P) => {
        const [x, y] = P(SRI); const [x0] = P([68, 13.7]); const [x1] = P([97, 13.7]); const [ex, ey] = P([68, 0]);
        const lp = ez(tLat - 0.2, tLat + 1.0, abs); const pulse = (t * 1.3) % 1;
        return <g><line x1={x0} y1={y} x2={x0 + (x1 - x0) * lp} y2={y} stroke={C.amber} strokeWidth={4} strokeDasharray="14 10" />
          <circle cx={x} cy={y} r={14 + pulse * 60} fill="none" stroke={C.amber} strokeWidth={4 * (1 - pulse)} /><circle cx={x} cy={y} r={13} fill={C.amber} stroke="#fff" strokeWidth={3} /></g>;
      }}</IndiaMap>
      <Kinetic words={[['Now,', a + 0.1], ['India.', T('India', a)]]} abs={abs} size={110} x={110} y={120} align="left" hl={[1]} />
      <Chip x={1300} y={640} text="Sriharikota" at={T('Sriharikota', a)} abs={abs} color={C.amber} size={46} />
      <Glass x={110} y={760} w={560} h={190} style={{opacity: ez(tLat - 0.2, tLat + 0.5, abs)}}><div style={{padding: '24px 36px', fontFamily: HEAD, fontWeight: 700, fontSize: 96, color: C.amber}}>13.7° <span style={{fontSize: 44, color: C.ice}}>North</span></div></Glass>
    </AbsoluteFill>
  );
};

export const Maths: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const t452 = T('452', a), t1627 = T('1627', a);
  return (
    <AbsoluteFill><Bg t={abs} hue={16} />
      <Label x={110} y={130} text="Do the maths." at={a + 0.1} abs={abs} size={100} font={HEAD} weight={700} />
      <Glass x={110} y={300} w={1700} h={190} style={{opacity: ez(a + 0.8, a + 1.4, abs)}}><div style={{padding: '34px 56px', fontFamily: HEAD, fontWeight: 600, fontSize: 80, color: C.ice}}>1,667 <span style={{color: C.dim}}>×</span> cos(13.7°) <span style={{color: C.dim}}>=</span> <span style={{color: C.amber}}>452</span> <span style={{fontSize: 46, color: C.dim}}>m/s</span></div></Glass>
      <Glass x={110} y={560} w={800} h={340} style={{opacity: ez(t452 - 0.2, t452 + 0.4, abs)}}><div style={{padding: '34px 48px'}}><div style={{fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.dim, letterSpacing: 3}}>FREE SPEED</div><div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 170, color: C.amber, lineHeight: 1.05}}><Counter to={452} at={t452} dur={1.2} abs={abs} /></div><div style={{fontFamily: BODY, fontWeight: 600, fontSize: 48, color: C.ice}}>metres every second</div></div></Glass>
      <Glass x={1010} y={560} w={800} h={340} style={{opacity: ez(t1627 - 0.2, t1627 + 0.4, abs)}}><div style={{padding: '34px 48px'}}><div style={{fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.dim, letterSpacing: 3}}>THE SAME THING</div><div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 170, color: C.teal, lineHeight: 1.05}}><Counter to={1627} at={t1627} dur={1.4} abs={abs} /></div><div style={{fontFamily: BODY, fontWeight: 600, fontSize: 48, color: C.ice}}>kilometres an hour</div></div></Glass>
    </AbsoluteFill>
  );
};

export const AlmostFull: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill><Bg t={abs} />
      <Kinetic words={[['Almost the', a + 0.1], ['full', T('full', a)], ['equator bonus', T('equator', a)]]} abs={abs} size={96} y={130} hl={[1]} gap={26} />
      <BarRow x={220} y={400} w={1480} label="Equator (0°)" value={1667} max={1700} at={a + 0.4} abs={abs} color={C.dim} unit=" km/h" h={60} />
      <BarRow x={220} y={600} w={1480} label="Sriharikota (13.7°)" value={1627} max={1700} at={a + 1.0} abs={abs} color={C.amber} unit=" km/h" h={60} />
      <Chip x={1520} y={800} text="98% of the equator bonus" at={a + 2.0} abs={abs} color={C.green} size={44} />
    </AbsoluteFill>
  );
};

/** stacked bar: the 7.8 km/s job and the free 6% slice */
export const JobBar: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const t6 = T('^6', a);
  return (
    <AbsoluteFill><Bg t={abs} hue={8} />
      <Label x={110} y={120} text="What a satellite needs" at={a + 0.1} abs={abs} size={64} color={C.dim} weight={700} />
      <Label x={110} y={200} text="7.8 km every second" at={a + 0.4} abs={abs} size={110} color={C.ice} font={HEAD} weight={700} />
      <div style={{position: 'absolute', left: 110, top: 480, width: 1700, height: 120, borderRadius: 20, background: 'rgba(255,255,255,0.08)', overflow: 'hidden', border: `2px solid ${C.line}`}}>
        <div style={{width: `${ez(a + 0.6, a + 2.0, abs) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${C.blue}66, ${C.blue})`}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: `${ez(t6 - 0.3, t6 + 0.9, abs) * 5.8}%`, height: '100%', background: C.amber, boxShadow: `0 0 40px ${C.amber}`}} />
      </div>
      <Label x={120} y={640} text="Free gift: 452 m/s" at={t6} abs={abs} size={54} color={C.amber} weight={700} />
      <div style={{position: 'absolute', right: 130, top: 640, fontFamily: HEAD, fontWeight: 700, fontSize: 200, color: C.amber, opacity: ez(t6, t6 + 0.5, abs)}}>~6%</div>
      <Label x={110} y={900} text="of the whole job" at={t6 + 0.6} abs={abs} size={58} color={C.ice} weight={600} />
    </AbsoluteFill>
  );
};

/** every extra kg of fuel needs more fuel to lift it: snowball of tanks */
export const SnowFuel: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tEvery = T('every', a), tNeeds = T('needs', a);
  const n = Math.min(6, Math.floor((abs - tEvery) / 0.7) + 1);
  return (
    <AbsoluteFill><Bg t={abs} hue={-6} />
      <Label x={110} y={120} text="Every extra kilogram of fuel…" at={tEvery} abs={abs} size={72} weight={700} font={HEAD} />
      <Label x={110} y={230} text="…needs more fuel to lift it." at={tNeeds} abs={abs} size={72} weight={700} font={HEAD} color={C.amber} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x="0" y="880" width={W} height="200" fill="#0b2347" />
        {Array.from({length: 6}, (_, i) => { if (i + 1 > n || abs < tEvery) return null; const k = pop(abs, tEvery + i * 0.7); const s = 1 + i * 0.28; const x = 200 + i * 270; const hh = 90 * s; return <g key={i} transform={`translate(${x},${880 - hh * k}) scale(1)`}><rect x="0" y="0" width={110 * s} height={hh * k} rx="14" fill={i === 0 ? C.teal : i < 3 ? C.amber : C.red} opacity="0.92" /><text x={55 * s} y={hh * k / 2 + 16} textAnchor="middle" fontFamily={HEAD} fontWeight="700" fontSize={42} fill="#06101f">+{i === 0 ? '1 kg' : `${i + 1}`}</text></g>; })}
      </svg>
      <Label x={0} y={955} text="a snowball of weight" at={tNeeds + 1.2} abs={abs} size={46} color={C.dim} weight={600} align="center" />
    </AbsoluteFill>
  );
};

export const Savings: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const tBig = T('big', a), tSat = T('bigger', a);
  const tilt = ez(a + 0.4, a + 2.2, abs, Easing.inOut(Easing.cubic)) * -9;
  return (
    <AbsoluteFill><Bg t={abs} hue={12} />
      <Kinetic words={[['A small speed gain', a + 0.1], ['→ a big', tBig], ['fuel saving', T('saving', a)]]} abs={abs} size={78} y={110} hl={[2]} gap={24} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <g transform={`rotate(${tilt} 960 700)`}><rect x="260" y="690" width="1400" height="18" rx="9" fill="#cfe2ff" />
          <g transform="translate(420,540)"><rect width="190" height="150" rx="14" fill={C.dim} /><text x="95" y="90" textAnchor="middle" fontFamily={HEAD} fontWeight="700" fontSize={40} fill="#06101f">fuel</text></g>
          <g transform="translate(1180,400)" opacity={ez(tSat - 0.2, tSat + 0.6, abs)}><rect width="330" height="290" rx="18" fill={C.amber} /><text x="165" y="150" textAnchor="middle" fontFamily={HEAD} fontWeight="700" fontSize={54} fill="#06101f">bigger</text><text x="165" y="210" textAnchor="middle" fontFamily={HEAD} fontWeight="700" fontSize={54} fill="#06101f">satellite</text></g></g>
        <polygon points="960,708 900,800 1020,800" fill="#8fa3c4" />
      </svg>
    </AbsoluteFill>
  );
};

export const HalfReason: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill><Bg t={abs} />
      <Glass x={150} y={280} w={780} h={430}><div style={{padding: '40px 48px', fontFamily: HEAD, fontWeight: 700, color: C.green}}><div style={{fontSize: 40, fontFamily: BODY, color: C.dim, letterSpacing: 4}}>REASON 1</div><div style={{fontSize: 110, lineHeight: 1.05, marginTop: 10}}>Speed</div><div style={{fontSize: 140, marginTop: 10}}>✓</div></div></Glass>
      <Glass x={990} y={280} w={780} h={430} style={{opacity: ez(a + 1.2, a + 1.8, abs)}}><div style={{padding: '40px 48px', fontFamily: HEAD, fontWeight: 700, color: C.amber}}><div style={{fontSize: 40, fontFamily: BODY, color: C.dim, letterSpacing: 4}}>REASON 2</div><div style={{fontSize: 110, lineHeight: 1.05, marginTop: 10}}>The map</div><div style={{fontSize: 140, marginTop: 10}}>?</div></div></Glass>
      <Kinetic words={[['Speed is only half.', a + 0.1]]} abs={abs} size={72} y={100} hl={[0]} />
    </AbsoluteFill>
  );
};

export const IslandClip: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill>
      {clip('c6_wrap', 0, 1.03 + t * 0.006)}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,10,24,0.45), transparent 35%, transparent 70%, rgba(5,10,24,0.55))'}} />
      <Chip x={470} y={640} text="Lagoon (lake) side" at={T('lake', a)} abs={abs} color={C.teal} size={40} />
      <Chip x={1360} y={520} text="Bay of Bengal" at={T('Bay', a)} abs={abs} color={C.blue} size={44} />
      <Label x={110} y={120} text="A long, thin barrier island" at={T('thin', a)} abs={abs} size={78} weight={700} font={HEAD} />
      <Chip x={960} y={330} text="East coast of India" at={T('India', a)} abs={abs} color={C.amber} size={40} />
    </AbsoluteFill>
  );
};

export const SeaEast: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tE = T('East', a);
  return (
    <AbsoluteFill><Bg t={abs} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x={0} y={0} width={W} height={H} fill="#07203f" opacity={0.0} />
        <path d="M0 540 Q300 500 520 540 T 900 540 L900 1080 L0 1080Z" fill="#12356a" opacity="0.6" />
        <rect x="930" y="0" width="990" height="1080" fill="url(#seaE)" />
        <defs><linearGradient id="seaE" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0e2c5a" /><stop offset="1" stopColor="#1a64b8" /></linearGradient></defs>
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${960 + ((t * 120 + i * 140) % 900)} ${240 + i * 110} q40 -26 80 0 t80 0`} stroke="rgba(255,255,255,0.4)" strokeWidth="4" fill="none" />)}
        <rect x="840" y="0" width="110" height="1080" rx="40" fill="#caa56a" /><circle cx="895" cy="540" r="16" fill={C.amber} />
        <Arrow x1={980} y1={540} x2={1700} y2={540} p={ez(tE, tE + 1.2, abs)} color={C.amber} w={14} />
      </svg>
      <Label x={110} y={150} text="Land + lake" at={a + 0.1} abs={abs} size={52} color={C.dim} weight={700} />
      <Label x={1020} y={150} text="Only open sea" at={tE} abs={abs} size={96} font={HEAD} weight={700} />
    </AbsoluteFill>
  );
};

export const StagesClip: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  return (
    <AbsoluteFill>
      {clip('c4_splash', 0, 1.0 + t * 0.008)}
      <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(5,10,24,0.6), transparent 40%)'}} />
      <Label x={110} y={110} text="Burnt-out stages fall back" at={T('drop', a)} abs={abs} size={78} font={HEAD} weight={700} />
      <Chip x={1300} y={700} text="Splash zone: open sea" at={T('wrong', a)} abs={abs} color={C.teal} size={44} />
    </AbsoluteFill>
  );
};

export const CityTick: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const tCity = T('city', a), tBoth = T('both', a);
  return (
    <AbsoluteFill><Bg t={abs} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x="0" y="560" width="620" height="520" fill="#2b3a55" /><rect x="620" y="560" width="1300" height="520" fill="#0f2f63" />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={50 + i * 110} y={430 - (i % 3) * 50} width="80" height={130 + (i % 3) * 50} fill="#8aa0c4" />)}
        <path d="M640 600 Q1100 480 1700 640" stroke={C.amber} strokeWidth="10" fill="none" strokeDasharray="22 14" opacity={ez(a + 0.3, a + 1.6, abs)} />
        <circle cx={1700} cy={640} r={34 + Math.sin(t * 5) * 4} fill={C.teal} opacity="0.7" />
        <g opacity={ez(tCity, tCity + 0.5, abs)}><circle cx="300" cy="360" r="70" fill="none" stroke={C.green} strokeWidth="12" /><path d="M265 360 L292 390 L340 330" stroke={C.green} strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
      </svg>
      <Label x={110} y={110} text="Launch east, over water…" at={a + 0.1} abs={abs} size={72} weight={700} font={HEAD} />
      <Label x={110} y={870} text="…nothing falls on a city." at={tCity} abs={abs} size={72} color={C.green} weight={700} font={HEAD} />
      <Chip x={1500} y={450} text="Empty ocean" at={tBoth} abs={abs} color={C.teal} size={44} />
      <Chip x={500} y={300} text="City: safe" at={tCity + 0.4} abs={abs} color={C.green} size={36} />
    </AbsoluteFill>
  );
};

export const BothChecks: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const rows: [string, number][] = [['Near the equator', 0.3], ['An empty ocean in front', 1.6]];
  return (
    <AbsoluteFill><Bg t={abs} hue={10} />
      <Kinetic words={[['East coast of India', a + 0.05], ['gives you both', T('both', a - 3)]]} abs={abs} size={80} y={140} hl={[1]} gap={24} />
      {rows.map(([l, d], i) => { const p = pop(abs, a + d); return <Glass key={l} x={260} y={380 + i * 220} w={1400} h={170} style={{transform: `scale(${0.9 + p * 0.1})`, opacity: Math.min(1, p * 2)}}><div style={{display: 'flex', alignItems: 'center', gap: 36, padding: '32px 52px', fontFamily: HEAD, fontWeight: 700, fontSize: 82, color: C.ice}}><svg width="90" height="90" viewBox="0 0 90 90"><circle cx="45" cy="45" r="42" fill={C.green} /><path d="M24 46 L40 62 L68 30" stroke="#06101f" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>{l}</div></Glass>; })}
    </AbsoluteFill>
  );
};

export const SCENES_B: any[] = [
  {from: sS(13), to: sS(15), C: PolarSpin},
  {from: sS(15), to: sS(16), C: SpeedRing},
  {from: sS(16), to: sS(18), C: ChairMove},
  {from: sS(18), to: sS(19), C: Lane, p: {mode: 'pad'}},
  {from: sS(19), to: sS(20) + 0.2, C: Lane, p: {mode: 'adds'}},
  {from: sS(20) + 0.2, to: sS(22), C: Lane, p: {mode: 'ew'}},
  {from: sS(22), to: sS(24), C: GlobeLat},
  {from: sS(24), to: sS(26), C: Circles, p: {mode: 'compare'}},
  {from: sS(26), to: sS(28), C: Circles, p: {mode: 'sameday'}},
  {from: sS(28), to: sS(30), C: Formula},
  {from: sS(30), to: sS(31), C: NorthBars},
  {from: sS(31), to: sS(32), C: SiteCard, p: {site: 'canav'}},
  {from: sS(32), to: sS(33), C: SiteCard, p: {site: 'baik'}},
  {from: sS(33), to: sS(35), C: IndiaLat},
  {from: sS(35), to: sS(38), C: Maths},
  {from: sS(38), to: sS(39), C: AlmostFull},
  {from: sS(39), to: sS(41), C: JobBar},
  {from: sS(41), to: sS(42), C: SnowFuel},
  {from: sS(42), to: sS(43), C: Savings},
  {from: sS(43), to: sS(45), C: HalfReason},
  {from: sS(45), to: sS(46), C: IslandClip},
  {from: sS(46), to: sS(47), C: SeaEast},
  {from: sS(47), to: sS(48), C: StagesClip},
  {from: sS(48), to: sS(50), C: CityTick},
  {from: sS(50), to: sS(51), C: BothChecks},
];
