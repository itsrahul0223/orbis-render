// ep05 diagrams. Every component is driven by local time t (seconds) so beats can be retimed from word timings.
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Bg, C, HEAD, BODY, Glass, ez, pop, W, H} from './kit';

const Label: React.FC<{x: number; y: number; t: number; at: number; size?: number; color?: string; children: React.ReactNode}> = ({x, y, t, at, size = 46, color = C.ice, children}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: HEAD, fontWeight: 700, fontSize: size, color, whiteSpace: 'nowrap', opacity: ez(at, at + 0.4, t), transform: `translateY(${(1 - pop(t, at)) * 30}px)`, textShadow: '0 4px 20px #000'}}>{children}</div>
);
const Sun: React.FC<{cx: number; cy: number; r: number; t: number}> = ({cx, cy, r, t}) => (
  <g>{[2.2, 1.6, 1.25].map((k, i) => <circle key={i} cx={cx} cy={cy} r={r * k * (1 + 0.03 * Math.sin(t * 2 + i))} fill="#FFB020" opacity={0.07 + i * 0.05} />)}<circle cx={cx} cy={cy} r={r} fill="url(#sg)" /><defs><radialGradient id="sg"><stop offset="0%" stopColor="#FFF4C2" /><stop offset="70%" stopColor="#FFB020" /><stop offset="100%" stopColor="#FF7A18" /></radialGradient></defs></g>
);
const Earth: React.FC<{cx: number; cy: number; r: number; tilt?: number; spin?: number}> = ({cx, cy, r, tilt = 23.5, spin = 0}) => {
  const id = `e${Math.round(cx)}${Math.round(cy)}`;
  return (
    <g transform={`rotate(${tilt} ${cx} ${cy})`}>
      <clipPath id={id}><circle cx={cx} cy={cy} r={r} /></clipPath>
      <circle cx={cx} cy={cy} r={r} fill="#1D6FD1" />
      <g clipPath={`url(#${id})`}>{Array.from({length: 9}, (_, i) => <ellipse key={i} cx={cx - r * 2 + ((i * r * 0.55 + spin * r) % (r * 4))} cy={cy + (random('c' + i) - 0.5) * r * 1.6} rx={r * (0.18 + random('a' + i) * 0.22)} ry={r * (0.1 + random('b' + i) * 0.18)} fill="#3FAE6B" />)}<rect x={cx} y={cy - r} width={r} height={2 * r} fill="#000" opacity={0.28} /></g>
      <line x1={cx} y1={cy - r * 1.45} x2={cx} y2={cy + r * 1.45} stroke={C.ice} strokeWidth={Math.max(2, r * 0.035)} opacity={0.85} />
      <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke={C.ice} strokeWidth={2} opacity={0.45} strokeDasharray="8 8" />
    </g>
  );
};

/** elliptical orbit; eccentricity exaggerated and labelled */
export const Orbit: React.FC<{t: number; focus?: 'near' | 'far' | 'both'; speed?: boolean}> = ({t, focus = 'both', speed = false}) => {
  const a = 700, b = 360, cx = 960, cy = 540, sx = cx - 190;
  // faster near the Sun (left side) for the Kepler beat
  const phase = speed ? t * 0.9 + 0.55 * Math.sin(t * 0.9) : t * 0.55;
  const ex = cx + a * Math.cos(phase + Math.PI), ey = cy + b * Math.sin(phase + Math.PI);
  const d = ez(0, 1.6, t);
  return (
    <AbsoluteFill><Bg t={t} />
      <svg width={W} height={H}>
        <ellipse cx={cx} cy={cy} rx={a} ry={b} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray={3400} strokeDashoffset={3400 * (1 - d)} opacity={0.8} />
        <Sun cx={sx} cy={cy} r={90} t={t} />
        <Earth cx={ex} cy={ey} r={46} spin={t * 0.3} />
        {focus !== 'far' && <g opacity={ez(1.2, 1.8, t)}><line x1={cx - a} y1={cy} x2={sx - 100} y2={cy} stroke={C.amber} strokeWidth={5} /><circle cx={cx - a} cy={cy} r={14} fill={C.amber} /></g>}
        {focus !== 'near' && <g opacity={ez(2.2, 2.8, t)}><line x1={sx + 100} y1={cy} x2={cx + a} y2={cy} stroke={C.blue} strokeWidth={5} /><circle cx={cx + a} cy={cy} r={14} fill={C.blue} /></g>}
      </svg>
      {focus !== 'far' && <><Label x={90} y={380} t={t} at={1.2} color={C.amber}>3 Jan 2027</Label><Label x={90} y={445} t={t} at={1.5} size={64}>147.1 million km</Label></>}
      {focus !== 'near' && <><Label x={1500} y={380} t={t} at={2.4} color={C.blue}>Early July</Label><Label x={1400} y={445} t={t} at={2.7} size={64}>152.1 million km</Label></>}
      {speed && <Label x={720} y={110} t={t} at={0.6} size={60}>Fastest when closest</Label>}
      <Label x={60} y={1000} t={t} at={0.3} size={26} color={C.dim}>Orbit shape exaggerated</Label>
    </AbsoluteFill>
  );
};

/** 3% closer / 7% more sunlight */
export const Percent: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} hue={8} />
    {[['Distance change', 3.4, C.teal, 0.2], ['Extra sunlight', 6.9, C.amber, 1.6]].map(([n, v, col, at], i) => (
      <Glass key={i} x={220 + i * 780} y={230} w={700} h={620}>
        <div style={{textAlign: 'center', fontFamily: HEAD, color: C.ice, paddingTop: 70}}>
          <div style={{fontSize: 52}}>{n}</div>
          <div style={{fontSize: 230, fontWeight: 700, color: col as string}}>{(Number(v) * ez(Number(at), Number(at) + 1.4, t)).toFixed(1)}%</div>
          <div style={{margin: '30px 80px 0', height: 26, borderRadius: 13, background: C.line}}><div style={{height: 26, borderRadius: 13, width: `${(Number(v) / 7) * 100 * ez(Number(at), Number(at) + 1.4, t)}%`, background: col as string}} /></div>
          <div style={{fontSize: 34, color: C.dim, marginTop: 40, fontFamily: BODY}}>January compared with July</div>
        </div>
      </Glass>
    ))}
  </AbsoluteFill>
);

/** tilted Earth, hemispheres leaning toward / away */
export const Tilt: React.FC<{t: number; month: 'June' | 'January'}> = ({t, month}) => {
  const jan = month === 'January';
  return (
    <AbsoluteFill><Bg t={t} />
      <svg width={W} height={H}>
        <Sun cx={jan ? 1720 : 200} cy={540} r={150} t={t} />
        {Array.from({length: 7}, (_, i) => { const y = 330 + i * 70; const off = ((t * 260 + i * 37) % 120); return <line key={i} x1={jan ? 1520 : 400} y1={y} x2={jan ? 1240 : 680} y2={y} stroke={C.amber} strokeWidth={6} strokeDasharray="50 70" strokeDashoffset={jan ? -off : off} opacity={0.75 * ez(0.4, 1, t)} />; })}
        <Earth cx={960} cy={540} r={260} tilt={23.5} spin={t * 0.15} />
      </svg>
      <Label x={70} y={70} t={t} at={0.2} size={84}>{month}</Label>
      <Label x={640} y={140} t={t} at={1} color={C.amber}>{jan ? 'North leans AWAY' : 'North leans TOWARDS'}</Label>
      <Label x={800} y={900} t={t} at={1.6} size={60}>23.5 degree tilt</Label>
    </AbsoluteFill>
  );
};

/** noon sun height over Delhi with shadow */
export const NoonSun: React.FC<{t: number}> = ({t}) => {
  const k = ez(3, 6, t); const alt = 85 + (39 - 85) * k; const r = (alt * Math.PI) / 180;
  const gx = 960, gy = 830, sx = gx - Math.cos(r) * 620, sy = gy - 140 - Math.sin(r) * 560;
  const len = Math.min(760, 200 / Math.tan(r));
  return (
    <AbsoluteFill><Bg t={t} hue={-6} />
      <svg width={W} height={H}>
        <rect x={0} y={gy} width={W} height={H - gy} fill="#3b2a22" /><rect x={gx} y={gy} width={len} height={22} rx={11} fill="#000" opacity={0.75} />
        <g transform={`translate(${gx} ${gy})`}><circle cx={0} cy={-200} r={34} fill="#F2C9A0" /><path d="M-48 -160 Q0 -185 48 -160 L58 -55 L-58 -55 Z" fill="#8E2436" /><rect x={-30} y={-55} width={22} height={55} fill="#C9962A" /><rect x={8} y={-55} width={22} height={55} fill="#C9962A" /></g>
        <line x1={sx} y1={sy} x2={gx} y2={gy - 200} stroke={C.amber} strokeWidth={6} strokeDasharray="30 24" strokeDashoffset={-t * 80} />
        <Sun cx={sx} cy={sy} r={70} t={t} />
      </svg>
      <Label x={80} y={60} t={t} at={0.2} size={72}>Delhi at noon</Label>
      <Label x={1300} y={300} t={t} at={0.6} size={150} color={C.amber}>{Math.round(alt)}°</Label>
      <Label x={1300} y={500} t={t} at={0.6} size={56}>{k < 0.5 ? 'June' : 'Early January'}</Label>
    </AbsoluteFill>
  );
};

export const DayLength: React.FC<{t: number; energy?: boolean}> = ({t, energy = false}) => {
  const rows: [string, number, string, string][] = energy ? [['June', 473, '473', C.amber], ['January', 242, '242', C.blue]] : [['June', 13.8, '13.8 hours', C.amber], ['January', 10.2, '10.2 hours', C.blue]];
  const max = energy ? 473 : 13.8;
  return (
    <AbsoluteFill><Bg t={t} />
      <Label x={130} y={120} t={t} at={0.1} size={70}>{energy ? 'Sunlight arriving above Delhi, per day' : 'Daylight in Delhi'}</Label>
      {rows.map(([n, v, s, col], i) => { const p = ez(0.5 + i * 0.9, 1.8 + i * 0.9, t); return (
        <React.Fragment key={n}>
          <Label x={130} y={360 + i * 260} t={t} at={0.4 + i * 0.9}>{n}</Label>
          <div style={{position: 'absolute', left: 420, top: 330 + i * 260, height: 130, width: (v / max) * 1100 * p, borderRadius: 24, background: `linear-gradient(90deg, ${col}55, ${col})`}} />
          <Label x={440 + (v / max) * 1100 * p} y={362 + i * 260} t={t} at={1.2 + i * 0.9} size={52}>{s}</Label>
        </React.Fragment>); })}
      {energy && <Label x={130} y={900} t={t} at={2.6} size={30} color={C.dim}>Watts per square metre, averaged over 24 hours, top of atmosphere</Label>}
    </AbsoluteFill>
  );
};

/** same day, opposite seasons */
export const Hemis: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} />
    <svg width={W} height={H}><Earth cx={960} cy={560} r={250} spin={t * 0.2} /></svg>
    <Label x={600} y={80} t={t} at={0.2} size={70}>Same day. Same distance.</Label>
    <Glass x={120} y={300} w={460} h={200}><div style={{padding: 40, fontFamily: HEAD, fontSize: 56, color: C.blue}}>India<br />Winter</div></Glass>
    <Glass x={1340} y={640} w={480} h={200}><div style={{padding: 40, fontFamily: HEAD, fontSize: 56, color: C.amber}}>Australia<br />Summer</div></Glass>
  </AbsoluteFill>
);

/** closest date slides through the calendar over ~21,000 years */
export const Cycle: React.FC<{t: number; past?: boolean}> = ({t, past = false}) => {
  const m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const ang = past ? Math.PI * ez(0.8, 4, t) : t * 0.5;
  return (
    <AbsoluteFill><Bg t={t} hue={20} />
      <svg width={W} height={H}>
        <circle cx={960} cy={560} r={330} fill="none" stroke={C.line} strokeWidth={60} />
        {m.map((n, i) => { const a = (i / 12) * 2 * Math.PI - Math.PI / 2; return <text key={n} x={960 + Math.cos(a) * 410} y={575 + Math.sin(a) * 410} textAnchor="middle" fontSize={40} fill={C.ice} fontFamily="sans-serif">{n}</text>; })}
        <circle cx={960 + Math.cos(ang - Math.PI / 2) * 330} cy={560 + Math.sin(ang - Math.PI / 2) * 330} r={42} fill={C.amber} />
      </svg>
      <Label x={790} y={500} t={t} at={0.2} size={58}>Closest day</Label>
      <Label x={800} y={580} t={t} at={0.6} size={40} color={C.dim}>{past ? '~11,000 years ago' : '~21,000-year cycle'}</Label>
    </AbsoluteFill>
  );
};

export const BigQuestion: React.FC<{t: number; top: string; big: string}> = ({t, top, big}) => (
  <AbsoluteFill><Bg t={t} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: HEAD, fontWeight: 700}}>
      <div style={{fontSize: 70, color: C.ice, opacity: ez(0.1, 0.5, t)}}>{top}</div>
      <div style={{fontSize: 150, color: C.amber, transform: `scale(${0.8 + 0.2 * pop(t, 0.5)})`}}>{big}</div>
    </div>
  </AbsoluteFill>
);

export const Beam: React.FC<{t: number}> = ({t}) => {
  const k = ez(2, 5, t);
  return (
    <AbsoluteFill><Bg t={t} />
      <svg width={W} height={H}>
        <rect x={0} y={820} width={W} height={260} fill="#1c2942" />
        <polygon points={`${940 - 420 * k},200 ${980 - 420 * k},200 ${1050 + 500 * k},840 ${870 - 40 * k},840`} fill="#FFD36B" opacity={0.5 - 0.22 * k} />
        <ellipse cx={960 + 230 * k} cy={845} rx={110 + 500 * k} ry={36} fill="#FFD36B" opacity={1 - 0.55 * k} />
        <rect x={920 - 420 * k} y={130} width={80} height={90} rx={12} fill="#8FA3C4" />
      </svg>
      <Label x={1220} y={180} t={t} at={0.4} size={60}>{k < 0.5 ? 'Straight: bright spot' : 'Tilted: same light,'}</Label>
      {k >= 0.5 && <Label x={1220} y={260} t={t} at={3.5} size={60} color={C.amber}>spread thin</Label>}
    </AbsoluteFill>
  );
};

export const LandWater: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} />
    {[['North: mostly land', 'heats fast', C.amber, 1], ['South: mostly ocean', 'heats slowly', C.blue, 0.35]].map(([a, b, col, sp], i) => {
      const h = 520 * ez(0.6, 0.6 + 2 / Number(sp), t) * (i ? 0.45 : 1);
      return (<React.Fragment key={i}>
        <div style={{position: 'absolute', left: 340 + i * 900, top: 800 - h, width: 340, height: h, borderRadius: 24, background: col as string}} />
        <Label x={250 + i * 900} y={830} t={t} at={0.2 + i * 0.5} size={54}>{a}</Label>
        <Label x={340 + i * 900} y={910} t={t} at={0.5 + i * 0.5} size={40} color={C.dim}>{b}</Label>
      </React.Fragment>); })}
    <Label x={640} y={90} t={t} at={0.1} size={70}>Why the south stays mild</Label>
  </AbsoluteFill>
);

export const Recap: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} />
    {['Not caused by being near the Sun', 'Caused by the tilt: height and hours', 'Distance: only a small supporting role'].map((s, i) => (
      <Glass key={i} x={260} y={190 + i * 240} w={1400} h={180} style={{opacity: ez(0.5 + i * 2.2, 1 + i * 2.2, t)}}>
        <div style={{padding: '48px 60px', fontFamily: HEAD, fontSize: 60, color: i === 1 ? C.amber : C.ice}}>{s}</div>
      </Glass>
    ))}
  </AbsoluteFill>
);

export const EndCta: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} />
    <Label x={520} y={260} t={t} at={0.2} size={110}>Follow Science Today</Label>
    <Label x={690} y={480} t={t} at={1.2} size={80} color={C.amber}>Share this video</Label>
    <Label x={560} y={680} t={t} at={2.4} size={48} color={C.dim}>Ask your friend first. Then send this.</Label>
  </AbsoluteFill>
);
