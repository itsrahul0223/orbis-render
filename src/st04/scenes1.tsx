import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, Easing, interpolate} from 'remotion';
import {C, W, H, HEAD, BODY, Bg, Kinetic, Glass, Counter, Cam, Chip, Label, BarRow, Arrow, useLocal, ez, pop, tw, clampO} from './kit';
import {IndiaMap} from './maps';

export type SP = {a: number; b: number};
/** Flow clips that exist in public/st04/clips (names without .mp4). Missing ones fall back to a code scene. */
import clipsList from './clips.json';
export const CLIPS: string[] = clipsList as string[];
export const Clip: React.FC<{n: string; from?: number; scale?: number; fallback: React.ReactNode}> = ({n, from = 0, scale = 1.04, fallback}) => {
  const t = useLocal();
  const has = CLIPS.includes(n);
  // Flow clips are 8 s: show them for 7.4 s with a soft fade, the code scene continues beneath. Zoom 1.12 anchored top-left pushes the corner watermark out of frame.
  const o = has ? 1 - ez(6.6, 7.4, t) : 0;
  return (
    <AbsoluteFill>
      {fallback}
      {has && o > 0 && (
        <AbsoluteFill style={{opacity: o}}>
          <OffthreadVideo src={staticFile(`st04/clips/${n}.mp4`)} startFrom={Math.round(from * 24)} muted style={{width: W, height: H, objectFit: 'cover', transform: `scale(${scale * 1.12})`, transformOrigin: '0% 0%'}} />
          <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,40,70,0.18), rgba(5,10,24,0.22))', mixBlendMode: 'multiply'}} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** shared human silhouette (front view) drawn in SVG; parts can be scaled for effects */
export const Body: React.FC<{x: number; y: number; s?: number; head?: number; legs?: number; glow?: string; skin?: string}> = ({x, y, s = 1, head = 1, legs = 1, glow = C.teal, skin = '#d9a37a'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx="0" cy="-250" rx={46 * head} ry={56 * head} fill={skin} stroke={glow} strokeWidth="3" />
    <rect x="-70" y="-190" width="140" height="210" rx="52" fill="#2b4a7a" stroke={glow} strokeWidth="3" />
    <rect x="-118" y="-180" width="40" height="190" rx="20" fill="#2b4a7a" stroke={glow} strokeWidth="3" />
    <rect x="78" y="-180" width="40" height="190" rx="20" fill="#2b4a7a" stroke={glow} strokeWidth="3" />
    <rect x={-62} y="14" width={54 * legs} height="200" rx={24 * legs} fill="#1d3358" stroke={glow} strokeWidth="3" transform={`translate(${(1 - legs) * 27},0)`} />
    <rect x={8} y="14" width={54 * legs} height="200" rx={24 * legs} fill="#1d3358" stroke={glow} strokeWidth="3" transform={`translate(${(1 - legs) * 27},0)`} />
  </g>
);

const Sec: React.FC<{abs: number; at: number; title: string; sub?: string; color?: string}> = ({abs, at, title, sub, color = C.amber}) => (
  <>
    <Label x={110} y={150} text={title} at={at} abs={abs} size={34} color={color} weight={700} font={HEAD} />
    {sub && <Label x={110} y={196} text={sub} at={at + 0.15} abs={abs} size={62} color={C.ice} weight={700} font={HEAD} />}
  </>
);

/** 1 HOOK: capsule/ocean + stretcher + 286 counter */
export const Hook: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const sea = (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#f2a65a 0%,#e8795a 30%,#2a4f86 52%,#0c2447 100%)'}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M0 ${590 + i * 36} q120 -${14 + i} 240 0 t240 0 t240 0 t240 0 t240 0 t240 0 t240 0 t240 0`} stroke="rgba(255,255,255,0.18)" strokeWidth="3" fill="none" transform={`translate(${-(t * (30 + i * 6)) % 480},0)`} />)}
        <g transform={`translate(1120,${560 + Math.sin(t * 2) * 8}) rotate(${Math.sin(t * 1.6) * 4})`}>
          <path d="M-70 40 L-40 -120 Q0 -190 40 -120 L70 40 Z" fill="#f4f6fb" stroke="#9fb5d6" strokeWidth="4" />
          <rect x="-26" y="-86" width="52" height="52" rx="26" fill="#1c2b4a" stroke="#9fb5d6" strokeWidth="4" />
          <ellipse cx="0" cy="48" rx="110" ry="16" fill="rgba(255,255,255,0.35)" />
        </g>
      </svg>
    </AbsoluteFill>
  );
  const day = ez(tw('286', a), tw('286', a) + 1.2, abs, Easing.out(Easing.exp));
  return (
    <AbsoluteFill>
      <Clip n="p1_splash" scale={1.0 + t * 0.003} fallback={sea} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,10,24,0.6) 0%, transparent 40%, rgba(5,10,24,0.78) 100%)'}} />
      <Kinetic words={[['WHAT', tw('^what$', 0)], ['DOES', tw('^does$', 0)], ['SPACE', tw('^space$', 0)], ['DO TO', tw('^do$', 0)], ['YOUR BODY?', tw('^body\\?', 0)]]} abs={abs} size={118} y={90} hl={[2]} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 220, color: C.amber, opacity: day, textShadow: '0 0 70px rgba(255,176,32,0.5)', transform: `scale(${0.85 + day * 0.15})`}}>
        {Math.round(286 * day)}<span style={{fontSize: 70, color: C.ice}}> DAYS</span>
      </div>
      <Chip x={960} y={870} text="Carried out on a stretcher" at={tw('stretcher', a)} abs={abs} color={C.red} size={46} />
    </AbsoluteFill>
  );
};

/** 2 THE PLAN: 8 days vs 286 days bars + ISS orbit at 400 km */
export const Plan: React.FC<SP> = ({a, b}) => {
  const t = useLocal(), abs = a + t;
  const cx = 1380, cy = 560;
  const ang = t * 0.9;
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={10} />
      <Sec abs={abs} at={a} title="THE PLAN" sub="8 days. Not 286." />
      <BarRow x={110} y={420} w={760} label="Planned trip" value={8} max={286} at={tw('^8$', a)} abs={abs} color={C.teal} unit=" days" />
      <BarRow x={110} y={580} w={760} label="Actual stay" value={286} max={286} at={tw('^286$|286', a, 0)} abs={abs} color={C.amber} unit=" days" dur={2.2} />
      <Chip x={500} y={800} text="Starliner came home empty" at={tw('empty', a)} abs={abs} color={C.red} size={38} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <circle cx={cx} cy={cy} r={170} fill="#1d5fb4" stroke="#7fd0ff" strokeWidth="4" />
        <circle cx={cx - 40} cy={cy - 30} r={120} fill="#2a8a5a" opacity={0.55} />
        <circle cx={cx} cy={cy} r={250} fill="none" stroke="rgba(255,255,255,0.35)" strokeDasharray="10 14" strokeWidth="3" />
        <g transform={`translate(${cx + Math.cos(ang) * 250},${cy + Math.sin(ang) * 250}) rotate(${ang * 57.3})`}>
          <rect x="-30" y="-8" width="60" height="16" fill="#e8f1ff" /><rect x="-60" y="-24" width="24" height="48" fill="#ffb020" /><rect x="36" y="-24" width="24" height="48" fill="#ffb020" />
        </g>
      </svg>
      <Chip x={cx} y={cy + 330} text="ISS - 400 km up" at={tw('400', a)} abs={abs} color={C.teal} size={40} />
    </AbsoluteFill>
  );
};

/** 3 IGNORE THE SCARY PHOTOS: myth card struck out vs science card */
export const Ignore: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const strike = ez(tw('ignore', a) + 1.2, tw('ignore', a) + 2.0, abs);
  const clock = ez(tw('first', a), tw('first', a) + 2, abs);
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={-20} />
      <Sec abs={abs} at={a} title="FACT CHECK" sub="Photos vs. space medicine" />
      <Glass x={110} y={380} w={800} h={420}>
        <div style={{padding: 40, fontFamily: BODY, color: C.ice}}>
          <div style={{fontSize: 34, color: C.red, fontWeight: 700, letterSpacing: 4}}>VIRAL PHOTOS</div>
          <div style={{fontSize: 60, fontFamily: HEAD, fontWeight: 700, marginTop: 20, position: 'relative', display: 'inline-block'}}>"Thin, gaunt faces"
            <div style={{position: 'absolute', left: 0, top: '52%', height: 8, width: `${strike * 100}%`, background: C.red, borderRadius: 4}} /></div>
          <div style={{fontSize: 36, marginTop: 24, color: C.dim}}>Camera angle. Fluid shifts. Not a diagnosis.</div>
        </div>
      </Glass>
      <Glass x={1010} y={380} w={800} h={420}>
        <div style={{padding: 40, fontFamily: BODY, color: C.ice}}>
          <div style={{fontSize: 34, color: C.teal, fontWeight: 700, letterSpacing: 4}}>SPACE MEDICINE</div>
          <div style={{fontSize: 60, fontFamily: HEAD, fontWeight: 700, marginTop: 20}}>What research shows</div>
          <div style={{fontSize: 36, marginTop: 24, color: C.dim}}>NASA human research, measured over decades.</div>
        </div>
      </Glass>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <g transform="translate(960,930)"><circle r="70" fill="none" stroke={C.amber} strokeWidth="8" />
          <line x1="0" y1="0" x2="0" y2="-48" stroke="#fff" strokeWidth="7" strokeLinecap="round" transform={`rotate(${clock * 360})`} />
          <line x1="0" y1="0" x2="34" y2="0" stroke={C.amber} strokeWidth="7" strokeLinecap="round" /></g>
      </svg>
      <Label x={1060} y={900} text="Change #1 starts within the first hour" at={tw('first', a)} abs={abs} size={42} color={C.amber} />
    </AbsoluteFill>
  );
};

/** 4 BLOOD MOVES: body with fluid arrows rising, face puffs, legs thin */
export const Fluid: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const up = ez(tw('nothing', a), tw('nothing', a) + 2.2, abs);
  const gravity = 1 - up;
  const drops = Array.from({length: 18}, (_, i) => i);
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={20} />
      <Sec abs={abs} at={a} title="CHANGE #1" sub="Your blood moves" />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <Body x={1130} y={600} s={1.55} head={1 + up * 0.28} legs={1 - up * 0.36} />
        {drops.map((i) => {
          const base = 130 + (i % 6) * 30; const pos = ((t * 0.25 + i * 0.173) % 1);
          const yy = gravity > 0.5 ? 900 - pos * 120 : 880 - pos * 560;
          return <circle key={i} cx={1130 - 60 + (i % 6) * 24} cy={yy} r={9} fill="#6fd0ff" opacity={0.85} />;
        })}
        <Arrow x1={760} y1={520} x2={760} y2={900} p={ez(tw('pulls', a), tw('pulls', a) + 1, abs)} color={C.red} />
        <Arrow x1={1500} y1={880} x2={1500} y2={430} p={up} color={C.teal} />
      </svg>
      <Label x={110} y={470} text="On Earth: gravity pulls fluid down" at={tw('earth', a)} abs={abs} size={46} color={C.red} />
      <Label x={110} y={560} text="In orbit: fluid drifts up" at={tw('orbit', a)} abs={abs} size={46} color={C.teal} />
      <Chip x={1130} y={190} text="Puffy face" at={tw('puffs', a)} abs={abs} color={C.amber} />
      <Chip x={1130} y={960} text="Bird legs" at={tw('thin', a)} abs={abs} color={C.amber} />
      <Chip x={470} y={760} text="About 2 litres move up" at={tw('liters', a)} abs={abs} color={C.blue} size={40} />
    </AbsoluteFill>
  );
};

/** 5 BONES: cross-section loses density 1%/month over 9 months */
export const Bones: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const m = ez(a + 3, a + 24, abs, Easing.inOut(Easing.cubic)) * 9;
  const holes = React.useMemo(() => Array.from({length: 120}, (_, i) => ({x: 40 + ((i * 97) % 340), y: 40 + ((i * 59) % 340), r: 6 + (i % 5) * 2, k: (i % 40) / 40})), []);
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={-30} />
      <Sec abs={abs} at={a} title="CHANGE #2" sub="Bones need gravity's push" />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <g transform="translate(250,380)"><circle cx="210" cy="210" r="190" fill="#e8dcc2" stroke="#fff" strokeWidth="5" />
          <circle cx="210" cy="210" r="120" fill="#8a6a42" opacity={0.5} />
          {holes.map((h, i) => <circle key={i} cx={h.x} cy={h.y} r={h.r * (0.6 + m * 0.14 * (h.k + 0.4))} fill="#2a1a10" opacity={0.2 + m * 0.06} />)}
        </g>
        {Array.from({length: 9}, (_, i) => {
          const hh = 44 + i * 26; const on = m > i; return <g key={i}><rect x={820 + i * 100} y={900 - (on ? 40 + i * 14 : 8)} width="68" height={on ? 40 + i * 14 : 8} rx="10" fill={on ? C.amber : 'rgba(255,255,255,0.12)'} />
            <text x={854 + i * 100} y={950} fill={C.dim} fontSize="30" textAnchor="middle" fontFamily="Inter, sans-serif">{i + 1}</text></g>;
        })}
      </svg>
      <div style={{position: 'absolute', left: 820, top: 330, fontFamily: HEAD, fontWeight: 700, color: C.amber, fontSize: 130}}>-{m.toFixed(0)}%<span style={{fontSize: 44, color: C.ice}}> density by month {Math.round(m)}</span></div>
      <Label x={820} y={970} text="Months in orbit" at={a + 1} abs={abs} size={30} color={C.dim} />
      <Chip x={480} y={880} text="About 1% lost every month" at={tw('one', a + 3)} abs={abs} color={C.amber} size={38} />
    </AbsoluteFill>
  );
};

/** 6 EXERCISE: two hours a day, three machines, muscle 20% */
export const Exercise: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const items: [string, string, number][] = [['TREADMILL', 'Strapped in with a harness', tw('treadmill', a)], ['BIKE', 'Pedalling in zero g', tw('bike', a)], ['LIFTING MACHINE', 'Heavy weights, no gravity', tw('machine', a)]];
  return (
    <AbsoluteFill>
      <Clip n="p3_treadmill" scale={1.02 + t * 0.004} fallback={<Bg t={abs} hue={40} />} />
      <AbsoluteFill style={{background: 'rgba(5,10,24,0.55)'}} />
      <Sec abs={abs} at={a} title="THE FIX" sub="2 hours of exercise. Every day." />
      {items.map(([h, s, at], i) => (
        <Glass key={h} x={110 + i * 590} y={430} w={540} h={250} style={{opacity: ez(at, at + 0.5, abs), transform: `translateY(${(1 - ez(at, at + 0.5, abs)) * 40}px)`}}>
          <div style={{padding: 30, fontFamily: BODY, color: C.ice}}><div style={{fontFamily: HEAD, fontSize: 48, fontWeight: 700, color: C.teal}}>{h}</div><div style={{fontSize: 32, marginTop: 14, color: C.dim}}>{s}</div></div>
        </Glass>
      ))}
      <BarRow x={110} y={780} w={1700} label="Muscle lost in a few weeks WITHOUT exercise (up to)" value={20} max={100} at={tw('fifth', a)} abs={abs} color={C.red} unit="%" labelSize={34} />
    </AbsoluteFill>
  );
};

/** 7 HEART: smaller rounder heart + blood uphill */
export const Heart: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const sm = ez(tw('lazy', a), tw('lazy', a) + 1.6, abs);
  const beat = 1 + Math.sin(t * 7) * 0.04 * (1 - sm * 0.4);
  const up = ez(tw('uphill', a), tw('uphill', a) + 1.8, abs);
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={-60} />
      <Sec abs={abs} at={a} title="CHANGE #3" sub="Your heart gets lazy" />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <g transform={`translate(560,640) scale(${beat * (1.6 - sm * 0.45)})`}>
          <path d="M0 120 C-170 0 -170 -140 -70 -150 C-30 -154 0 -128 0 -100 C0 -128 30 -154 70 -150 C170 -140 170 0 0 120 Z" fill="#e0405a" stroke="#ffd0d8" strokeWidth="5" />
        </g>
        <path d="M900 900 C1200 900 1200 520 1500 300" stroke="rgba(255,255,255,0.18)" strokeWidth="24" fill="none" strokeLinecap="round" />
        <path d="M900 900 C1200 900 1200 520 1500 300" stroke={C.red} strokeWidth="24" fill="none" strokeLinecap="round" strokeDasharray="1400" strokeDashoffset={1400 * (1 - up)} />
        <circle cx="1560" cy="260" r="76" fill="#caa1c8" opacity={0.85} /><text x="1560" y="268" fontSize="32" fill="#222" textAnchor="middle" fontFamily="Inter">BRAIN</text>
      </svg>
      <Chip x={560} y={880} text="Smaller and rounder" at={tw('smaller', a)} abs={abs} color={C.amber} size={40} />
      <Chip x={1190} y={820} text="Back on Earth: push blood uphill" at={tw('uphill', a)} abs={abs} color={C.red} size={38} />
      <Chip x={1560} y={160} text="Dizzy, faint on day one" at={tw('dizzy', a)} abs={abs} color={C.teal} size={38} />
    </AbsoluteFill>
  );
};

/** 8 TALLER: spine discs expand +3 cm */
export const Taller: React.FC<SP> = ({a}) => {
  const t = useLocal(), abs = a + t;
  const g = ez(tw('gaps', a), tw('gaps', a) + 2, abs);
  const back = ez(tw('disappears', a), tw('disappears', a) + 1.5, abs);
  const e = g * (1 - back);
  return (
    <AbsoluteFill>
      <Bg t={abs} hue={30} />
      <Sec abs={abs} at={a} title="STRANGE BUT TRUE" sub="Astronauts grow taller" />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {Array.from({length: 9}, (_, i) => <g key={i}>
          <rect x="1000" y={260 + i * (60 + e * 26)} width="180" height="50" rx="14" fill="#e8dcc2" stroke="#fff" strokeWidth="3" />
          <rect x="1030" y={310 + i * (60 + e * 26)} width="120" height={10 + e * 16} fill="#6fd0ff" opacity="0.7" />
        </g>)}
        <g transform="translate(1400,0)"><line x1="0" y1="260" x2="0" y2="1000" stroke={C.dim} strokeWidth="3" />
          {Array.from({length: 9}, (_, i) => <line key={i} x1="0" x2={i % 2 ? 24 : 40} y1={260 + i * 90} y2={260 + i * 90} stroke={C.dim} strokeWidth="3" />)}</g>
      </svg>
      <div style={{position: 'absolute', left: 110, top: 420, fontFamily: HEAD, fontWeight: 700, fontSize: 200, color: C.amber}}>+{(3 * e).toFixed(0)}<span style={{fontSize: 70, color: C.ice}}> cm</span></div>
      <Chip x={500} y={700} text="Spine stops being squashed" at={tw('squashing', a)} abs={abs} color={C.teal} size={38} />
      <Chip x={500} y={790} text="Gone within days on Earth" at={tw('disappears', a)} abs={abs} color={C.amber} size={38} />
    </AbsoluteFill>
  );
};
