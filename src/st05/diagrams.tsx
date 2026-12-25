// ep05 diagrams. Every component is driven by local time t (seconds) so beats can be retimed from word timings.
import React from 'react';
import {AbsoluteFill, Img, staticFile, OffthreadVideo, Loop} from 'remotion';
import {Bg, C, HEAD, BODY, Glass, ez, pop, W, H} from './kit';

const Label: React.FC<{x: number; y: number; t: number; at: number; size?: number; color?: string; children: React.ReactNode}> = ({x, y, t, at, size = 46, color = C.ice, children}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: HEAD, fontWeight: 700, fontSize: size, color, whiteSpace: 'nowrap', opacity: ez(at, at + 0.4, t), transform: `translateY(${(1 - pop(t, at)) * 30}px)`, textShadow: '0 4px 20px #000'}}>{children}</div>
);
export const na = (n: string) => staticFile(`st05/nasa/${n}.jpg`);
export const Photo: React.FC<{n: string; t: number; dim?: number; credit?: boolean}> = ({n, t, dim = 0.55, credit = true}) => (
  <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
    <Img src={na(n)} style={{width: W, height: H, objectFit: 'cover', transform: `scale(${1.06 + t * 0.012}) translateX(${-t * 4}px)`}} />
    <AbsoluteFill style={{background: `rgba(4,9,22,${dim})`}} />
    {credit && <div style={{position: 'absolute', right: 24, top: 20, fontFamily: BODY, fontSize: 24, color: 'rgba(232,241,255,0.6)'}}>Photo: NASA</div>}
  </AbsoluteFill>
);
// real SDO Sun photo, black sky removed by screen blend
const Sun: React.FC<{cx: number; cy: number; r: number; t: number}> = ({cx, cy, r, t}) => {
  const w = r * 2 * (720 / 410) * (1280 / 720);
  return (
    <g>{[2, 1.5].map((k, i) => <circle key={i} cx={cx} cy={cy} r={r * k * (1 + 0.04 * Math.sin(t * 2 + i))} fill="#FF7A18" opacity={0.08 + i * 0.07} />)}
      <image href={na('sun0')} x={cx - w / 2} y={cy - (w * 9) / 32} width={w} height={(w * 9) / 16} style={{mixBlendMode: 'screen', filter: 'brightness(1.35) saturate(1.2)'}} transform={`rotate(${t * 3} ${cx} ${cy})`} /></g>
  );
};
// NASA Blue Marble wrapped on a shaded globe
const Earth: React.FC<{cx: number; cy: number; r: number; tilt?: number; spin?: number}> = ({cx, cy, r, tilt = 23.5, spin = 0}) => {
  const id = `e${Math.round(r)}`;
  const tw = r * 4, off = (((spin * r + r * 1.87) % tw) + tw) % tw;
  return (
    <g transform={`rotate(${tilt} ${cx} ${cy})`}>
      <defs><clipPath id={`c${id}${Math.round(cx)}`}><circle cx={cx} cy={cy} r={r} /></clipPath>
        <radialGradient id={`s${id}`} cx="35%" cy="35%" r="72%"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.75} /></radialGradient></defs>
      <circle cx={cx} cy={cy} r={r * 1.06} fill="#4aa8ff" opacity={0.3} />
      <g clipPath={`url(#c${id}${Math.round(cx)})`}>{[-1, 0, 1].map((k) => <image key={k} href={na('bm')} x={cx - r - off + k * tw} y={cy - r} width={tw} height={r * 2} preserveAspectRatio="none" />)}</g>
      <circle cx={cx} cy={cy} r={r} fill={`url(#s${id})`} />
      <line x1={cx} y1={cy - r * 1.4} x2={cx} y2={cy + r * 1.4} stroke={C.ice} strokeWidth={Math.max(2, r * 0.02)} opacity={0.8} />
      <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke={C.ice} strokeWidth={2} opacity={0.4} strokeDasharray="8 8" />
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
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <ellipse cx={cx} cy={cy} rx={a} ry={b} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray={3400} strokeDashoffset={3400 * (1 - d)} opacity={0.8} />
        <Sun cx={sx} cy={cy} r={90} t={t} />
        <Earth cx={ex} cy={ey} r={46} spin={t * 0.3} />
        {focus !== 'far' && <g opacity={ez(1.2, 1.8, t)}><line x1={cx - a} y1={cy} x2={sx - 100} y2={cy} stroke={C.amber} strokeWidth={5} /><circle cx={cx - a} cy={cy} r={14} fill={C.amber} /></g>}
        {focus !== 'near' && <g opacity={ez(2.2, 2.8, t)}><line x1={sx + 100} y1={cy} x2={cx + a} y2={cy} stroke={C.blue} strokeWidth={5} /><circle cx={cx + a} cy={cy} r={14} fill={C.blue} /></g>}
      </svg>
      {focus !== 'far' && <><Label x={90} y={380} t={t} at={1.2} color={C.amber}>3 Jan 2027</Label><Label x={90} y={445} t={t} at={1.5} size={64}>147.1 million km</Label></>}
      {focus !== 'near' && <><Label x={1380} y={380} t={t} at={2.4} color={C.blue}>Early July</Label><Label x={1330} y={445} t={t} at={2.7} size={64}>152.1 million km</Label></>}
      {speed && <Label x={720} y={110} t={t} at={0.6} size={60}>Fastest when closest</Label>}
      <Label x={60} y={1000} t={t} at={0.3} size={26} color={C.dim}>Orbit shape exaggerated</Label>
    </AbsoluteFill>
  );
};

/** 3% closer / 7% more sunlight */
export const Percent: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Photo n="sunrise2" t={t} dim={0.35} />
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
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <Sun cx={jan ? 1720 : 200} cy={540} r={150} t={t} />
        {Array.from({length: 7}, (_, i) => { const y = 330 + i * 70; const off = ((t * 260 + i * 37) % 120); return <line key={i} x1={jan ? 1520 : 400} y1={y} x2={jan ? 1240 : 680} y2={y} stroke={C.amber} strokeWidth={6} strokeDasharray="50 70" strokeDashoffset={jan ? -off : off} opacity={0.75 * ez(0.4, 1, t)} />; })}
        <Earth cx={960} cy={540} r={260} tilt={23.5} spin={t * 0.15} />
      </svg>
      <Label x={180} y={60} t={t} at={0.2} size={84}>{month}</Label>
      <Label x={640} y={140} t={t} at={1} color={C.amber}>{jan ? 'North leans AWAY' : 'North leans TOWARDS'}</Label>
      <Label x={1250} y={840} t={t} at={1.6} size={60}>23.5 degree tilt</Label>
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
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <rect x={0} y={gy} width={W} height={H - gy} fill="#3b2a22" /><rect x={gx} y={gy} width={len} height={22} rx={11} fill="#000" opacity={0.75} />
        <g transform={`translate(${gx} ${gy})`}><circle cx={0} cy={-200} r={34} fill="#F2C9A0" /><path d="M-48 -160 Q0 -185 48 -160 L58 -55 L-58 -55 Z" fill="#8E2436" /><rect x={-30} y={-55} width={22} height={55} fill="#C9962A" /><rect x={8} y={-55} width={22} height={55} fill="#C9962A" /></g>
        <line x1={sx} y1={sy} x2={gx} y2={gy - 200} stroke={C.amber} strokeWidth={6} strokeDasharray="30 24" strokeDashoffset={-t * 80} />
        <Sun cx={sx} cy={sy} r={70} t={t} />
      </svg>
      <Label x={180} y={60} t={t} at={0.2} size={72}>Delhi at noon</Label>
      <Label x={1300} y={300} t={t} at={0.6} size={150} color={C.amber}>{Math.round(alt)}°</Label>
      <Label x={1300} y={500} t={t} at={0.6} size={56}>{k < 0.5 ? 'June' : 'Early January'}</Label>
    </AbsoluteFill>
  );
};

export const DayLength: React.FC<{t: number; energy?: boolean}> = ({t, energy = false}) => {
  const rows: [string, number, string, string][] = energy ? [['June', 473, '473', C.amber], ['January', 242, '242', C.blue]] : [['June', 13.8, '13.8 hours', C.amber], ['January', 10.2, '10.2 hours', C.blue]];
  const max = energy ? 473 : 13.8;
  return (
    <AbsoluteFill><Photo n="hima0" t={t} dim={0.72} />
      <Label x={130} y={120} t={t} at={0.1} size={70}>{energy ? 'Sunlight arriving above Delhi, per day' : 'Daylight in Delhi'}</Label>
      {rows.map(([n, v, s, col], i) => { const p = ez(0.5 + i * 0.9, 1.8 + i * 0.9, t); return (
        <React.Fragment key={n}>
          <Label x={130} y={360 + i * 260} t={t} at={0.4 + i * 0.9}>{n}</Label>
          <div style={{position: 'absolute', left: 420, top: 330 + i * 260, height: 130, width: (v / max) * 1100 * p, borderRadius: 24, background: `linear-gradient(90deg, ${col}55, ${col})`}} />
          <Label x={440 + (v / max) * 1100 * p} y={362 + i * 260} t={t} at={1.2 + i * 0.9} size={52}>{s}</Label>
        </React.Fragment>); })}
      {energy && <div style={{position: 'absolute', left: 700, top: 465, whiteSpace: 'nowrap', fontFamily: HEAD, fontWeight: 700, fontSize: 100, color: C.amber, opacity: ez(5, 5.4, t), transform: `scale(${0.6 + 0.4 * pop(t, 5) + 0.02 * Math.sin(t * 4)})`, textShadow: '0 6px 30px #000'}}>almost 2x</div>}
      {energy && <Label x={130} y={820} t={t} at={2.6} size={30} color={C.dim}>Watts per square metre, averaged over 24 hours, top of atmosphere</Label>}
    </AbsoluteFill>
  );
};

/** same day, opposite seasons */
export const Hemis: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} />
    <svg width={W} height={H} style={{position: 'absolute'}}><Earth cx={960} cy={560} r={250} spin={t * 0.2} /></svg>
    <Label x={600} y={80} t={t} at={0.2} size={70}>Same day. Same distance.</Label>
    <Glass x={120} y={300} w={460} h={200}><Img src={na('hima3')} style={{width: 460, height: 200, objectFit: 'cover', borderRadius: 28, opacity: 0.55}} /><div style={{position: 'absolute', top: 0, padding: 40, fontFamily: HEAD, fontSize: 56, color: C.ice}}>India<br />Winter</div></Glass>
    <Glass x={1340} y={640} w={480} h={200}><Img src={na('aus0')} style={{width: 480, height: 200, objectFit: 'cover', borderRadius: 28, opacity: 0.75}} /><div style={{position: 'absolute', top: 0, padding: 40, fontFamily: HEAD, fontSize: 56, color: C.amber, textShadow: '0 3px 12px #000'}}>Australia<br />Summer</div></Glass>
  </AbsoluteFill>
);

/** closest date slides through the calendar over ~21,000 years */
export const Cycle: React.FC<{t: number; past?: boolean}> = ({t, past = false}) => {
  const m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const ang = past ? Math.PI * ez(0.8, 4, t) : t * 0.5;
  return (
    <AbsoluteFill><Photo n={past ? 'aus4' : 'sunrise4'} t={t} dim={0.6} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <circle cx={960} cy={500} r={320} fill="none" stroke={C.line} strokeWidth={60} />
        {m.map((n, i) => { const a = (i / 12) * 2 * Math.PI - Math.PI / 2; return <text key={n} x={960 + Math.cos(a) * 410} y={515 + Math.sin(a) * 395} textAnchor="middle" fontSize={40} fill={C.ice} fontFamily={BODY}>{n}</text>; })}
        <circle cx={960 + Math.cos(ang - Math.PI / 2) * 330} cy={500 + Math.sin(ang - Math.PI / 2) * 320} r={42} fill={C.amber} />
      </svg>
      <Label x={790} y={465} t={t} at={0.2} size={58}>Closest day</Label>
      <Label x={800} y={545} t={t} at={0.6} size={40} color={C.dim}>{past ? '~11,000 years ago' : '~21,000-year cycle'}</Label>
    </AbsoluteFill>
  );
};

export const BigQuestion: React.FC<{t: number; top: string; big: string; img?: string}> = ({t, top, big, img = 'sunrise4'}) => (
  <AbsoluteFill><Photo n={img} t={t} dim={0.5} />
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
      <svg width={W} height={H} style={{position: 'absolute'}}>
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
    {[['North: mostly land', 'heats fast', 'hima0', C.amber], ['South: mostly ocean', 'heats slowly', 'glint1', C.blue]].map(([a, b, img, col], i) => (
      <div key={i} style={{position: 'absolute', left: 130 + i * 870, top: 210, width: 790, height: 640, borderRadius: 34, overflow: 'hidden', border: `4px solid ${col}`, opacity: ez(0.2 + i * 0.6, 0.7 + i * 0.6, t)}}>
        <Img src={na(img)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.05 + t * 0.015})`}} />
        <AbsoluteFill style={{background: 'linear-gradient(transparent 45%, rgba(3,8,20,0.92))'}} />
        <div style={{position: 'absolute', left: 40, bottom: 110, fontFamily: HEAD, fontSize: 60, color: C.ice}}>{a}</div>
        <div style={{position: 'absolute', left: 40, bottom: 44, fontFamily: HEAD, fontSize: 46, color: col}}>{b}</div>
      </div>
    ))}
    <Label x={640} y={90} t={t} at={0.1} size={70}>Why the south stays mild</Label>
  </AbsoluteFill>
);

export const Recap: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Plate n="c1_shawl" t={t} blur={10} />
    {['Not caused by being near the Sun', 'Caused by the tilt: height and hours', 'Distance: only a small supporting role'].map((s, i) => (
      <Glass key={i} x={260} y={190 + i * 240} w={1400} h={180} style={{opacity: ez(0.5 + i * 2.2, 1 + i * 2.2, t)}}>
        <div style={{padding: '48px 60px', fontFamily: HEAD, fontSize: 60, color: i === 1 ? C.amber : C.ice}}>{s}</div>
      </Glass>
    ))}
  </AbsoluteFill>
);

export const EndCta: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Photo n="sunrise4" t={t} dim={0.35} />
    <Label x={520} y={260} t={t} at={0.2} size={110}>Follow Science Today</Label>
    <Label x={690} y={480} t={t} at={1.2} size={80} color={C.amber}>Share this video</Label>
    <Label x={560} y={680} t={t} at={2.4} size={48} color={C.dim}>Ask your friend first. Then send this.</Label>
  </AbsoluteFill>
);

export const MoonScale: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Earth cx={260} cy={560} r={110} spin={t * 0.3} />
      {Array.from({length: 13}, (_, i) => (<g key={i} opacity={ez(0.4 + i * 0.18, 0.6 + i * 0.18, t)}><circle cx={470 + i * 105} cy={560} r={20} fill="#cfd6e4" /><path d={`M ${375 + i * 105} 530 q 45 -50 90 0`} stroke={C.amber} strokeWidth={4} fill="none" /></g>))}
    </svg>
    <Label x={560} y={200} t={t} at={0.2} size={110} color={C.amber}>5 million km</Label>
    <Label x={520} y={760} t={t} at={1.5} size={60}>about 13 trips to the Moon</Label>
  </AbsoluteFill>
);

export const Lamp: React.FC<{t: number}> = ({t}) => {
  const k = ez(2, 4, t);
  return (
    <AbsoluteFill><Plate n="c3_torch" t={t} blur={18} dim={0.65} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <Sun cx={380 + 46 * k} cy={540} r={120} t={t} />
        <circle cx={1540} cy={540} r={90} fill="#F2C9A0" /><path d="M1430 850 Q1540 560 1650 850 Z" fill="#8E2436" />
        <line x1={540} y1={720} x2={1420} y2={720} stroke={C.ice} strokeWidth={5} />
        <rect x={540} y={700} width={46 * k} height={40} fill={C.amber} />
      </svg>
      <Label x={830} y={750} t={t} at={0.4} size={60}>1 metre</Label>
      <Label x={560} y={220} t={t} at={2.2} size={70} color={C.amber}>Closer by two finger widths</Label>
    </AbsoluteFill>
  );
};

export const Spread: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Sun cx={260} cy={540} r={110} t={t} />
      {[360, 700, 1040, 1380].map((d, i) => <path key={d} d={`M ${260 + d * Math.cos(0.42)} ${540 - d * Math.sin(0.42)} A ${d} ${d} 0 0 1 ${260 + d * Math.cos(0.42)} ${540 + d * Math.sin(0.42)}`} stroke={C.amber} strokeWidth={14 - i * 3} opacity={ez(0.3 + i * 0.5, 0.8 + i * 0.5, t) * (1 - i * 0.18)} fill="none" />)}
    </svg>
    <Label x={620} y={90} t={t} at={0.3} size={70}>Sunlight thins as it spreads</Label>
  </AbsoluteFill>
);

export const Top: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <ellipse cx={960} cy={560} rx={680} ry={250} fill="none" stroke={C.teal} strokeWidth={4} opacity={0.7} />
      <Sun cx={960} cy={560} r={100} t={t} />
      {[0, 1, 2, 3].map((i) => { const a = t * 0.5 + (i * Math.PI) / 2; return <Earth key={i} cx={960 + 680 * Math.cos(a)} cy={560 + 250 * Math.sin(a)} r={70 + i} spin={t * 0.5} />; })}
    </svg>
    <Label x={520} y={90} t={t} at={0.3} size={70}>The lean always points the same way</Label>
  </AbsoluteFill>
);

export const Card: React.FC<{t: number; img: string; top: string; big: string; small?: string}> = ({t, img, top, big, small}) => (
  <AbsoluteFill><Photo n={img} t={t} dim={0.45} />
    <div style={{position: 'absolute', left: 140, right: 140, top: 300, fontFamily: HEAD, fontWeight: 700, textShadow: '0 4px 24px #000'}}>
      <div style={{fontSize: 68, color: C.ice, opacity: ez(0.1, 0.5, t), transform: `translateX(${(1 - pop(t, 0.1)) * -60}px)`}}>{top}</div>
      <div style={{fontSize: 140, lineHeight: 1.05, color: C.amber, opacity: ez(0.5, 0.8, t), transform: `translateY(${(1 - pop(t, 0.5)) * 60}px)`}}>{big}</div>
      {small && <div style={{fontSize: 56, color: C.ice, marginTop: 30, opacity: ez(1.3, 1.8, t)}}>{small}</div>}
    </div>
  </AbsoluteFill>
);

/** real-looking footage (our own Flow clips) as a graded plate under graphics */
export const Plate: React.FC<{n: string; t: number; from?: number; blur?: number; dim?: number; z?: number}> = ({n, t, from = 0, blur = 6, dim = 0.55, z = 1.15}) => (
  <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
    <Loop durationInFrames={Math.floor((7.9 - from) * 30)}>
      <OffthreadVideo muted startFrom={Math.round(from * 30)} src={staticFile(`st05/clips/${n}.mp4`)} style={{width: W, height: H, objectFit: 'cover', transform: `scale(${z + t * 0.006})`, filter: `blur(${blur}px) saturate(0.9)`}} />
    </Loop>
    <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(4,9,22,${dim + 0.2}), rgba(4,9,22,${dim - 0.15}) 50%, rgba(4,9,22,${dim + 0.25}))`}} />
  </AbsoluteFill>
);

const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} style={{position: 'absolute'}}>{children}</svg>;
const Thermo: React.FC<{x: number; v: number; col: string}> = ({x, v, col}) => (
  <g transform="translate(0 -80)"><rect x={x} y={250} width={70} height={520} rx={35} fill="#0f1c38" stroke={C.ice} strokeWidth={4} /><rect x={x + 18} y={740 - 460 * v} width={34} height={460 * v} rx={17} fill={col} /><circle cx={x + 35} cy={790} r={62} fill={col} stroke={C.ice} strokeWidth={4} /></g>
);

/** Delhi skyline with drifting fog and falling temperature */
export const Fog: React.FC<{t: number; wind?: boolean}> = ({t, wind = false}) => (
  <AbsoluteFill>
    {wind ? <Photo n="hima0" t={t} dim={0.3} /> : <Plate n="c1_shawl" t={t} blur={3} dim={0.4} z={1.2} />}
    <Svg>
      {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={((i * 360 + t * (40 + i * 11)) % 2500) - 300} cy={560 + (i % 3) * 130} rx={450} ry={80} fill="#dfe8f5" opacity={0.14} style={{filter: 'blur(22px)'}} />)}
      {wind && Array.from({length: 7}, (_, i) => <path key={i} d={`M ${100 + i * 40} ${230 + i * 92} q 300 60 640 20 t 700 90`} fill="none" stroke="#d6efff" strokeWidth={6} strokeDasharray="110 80" strokeDashoffset={-t * 300} opacity={0.8} />)}
    </Svg>
    <Label x={180} y={80} t={t} at={0.2} size={80}>{wind ? 'Cold wind from the Himalaya' : 'North India, late December'}</Label>
    <Label x={180} y={185} t={t} at={wind ? 2 : 1} size={60} color={C.amber}>{wind ? 'It does not help, but it is not the cause' : 'Blankets out. Fog everywhere.'}</Label>
  </AbsoluteFill>
);

/** Earth slides to its closest distance */
export const Closer: React.FC<{t: number}> = ({t}) => {
  const k = ez(0.3, 4, t);
  return (
    <AbsoluteFill><Bg t={t} />
      <Svg><Sun cx={260} cy={540} r={150} t={t} /><line x1={440} y1={540} x2={1760} y2={540} stroke={C.line} strokeWidth={4} strokeDasharray="14 14" />
        <Earth cx={1650 - 420 * k} cy={540} r={110} spin={t * 0.3} />
        {[['May', 1520], ['Today in June', 1650], ['3 January', 1230]].map(([n, x], i) => i !== 1 && <g key={n} opacity={ez(0.5 + i, 1 + i, t)}><circle cx={x as number} cy={540} r={12} fill={i ? C.amber : C.blue} /><text x={x as number} y={740} textAnchor="middle" fontSize={52} fill={i ? C.amber : C.blue} fontFamily={HEAD}>{n}</text></g>)}
      </Svg>
      <Label x={520} y={120} t={t} at={0.3} size={90} color={C.amber}>Closest of the whole year</Label>
    </AbsoluteFill>
  );
};

export const Balance: React.FC<{t: number}> = ({t}) => {
  const a = 14 * ez(1.2, 3, t); const r = (a * Math.PI) / 180; const L = 520;
  const lx = 960 - L * Math.cos(r), ly = 430 - L * Math.sin(r), rx = 960 + L * Math.cos(r), ry = 430 + L * Math.sin(r);
  return (
    <AbsoluteFill><Photo n="sunrise2" t={t} dim={0.62} />
      <Svg><g transform="translate(0 -90)"><path d="M960 430 L880 860 L1040 860 Z" fill="#54698c" /><line x1={lx} y1={ly} x2={rx} y2={ry} stroke={C.ice} strokeWidth={16} />
        {[[lx, ly, '7% closer sun', C.blue, 70], [rx, ry, 'Something else', C.amber, 140]].map(([x, y, n, c, s], i) => <g key={i}><line x1={x as number} y1={y as number} x2={x as number} y2={(y as number) + 120} stroke={C.ice} strokeWidth={4} /><circle cx={x as number} cy={(y as number) + 120 + (s as number)} r={s as number} fill={c as string} /><text x={x as number} y={(y as number) + 130 + 2 * (s as number) + 60} textAnchor="middle" fontSize={52} fill={C.ice} fontFamily={HEAD}>{n}</text></g>)}</g>
      </Svg>
      <Label x={600} y={90} t={t} at={0.2} size={80}>What outweighs it?</Label>
    </AbsoluteFill>
  );
};

export const Bucket: React.FC<{t: number}> = ({t}) => {
  const k = ez(0.3, 2.5, t), sp = ez(3, 4.5, t);
  return (
    <AbsoluteFill><Plate n="c3_torch" t={t} from={2} blur={18} dim={0.65} />
      <Svg>
        <clipPath id="bk"><path d="M500 300 L1040 300 L960 860 L580 860 Z" /></clipPath>
        <rect x={480} y={860 - 480 * k} width={600} height={480 * k} fill={C.amber} opacity={0.85} clipPath="url(#bk)" />
        <path d="M500 300 L580 860 L960 860 L1040 300" fill="none" stroke={C.ice} strokeWidth={12} />
        <g transform={`translate(${1400 - 420 * sp} ${300}) rotate(${-40 * sp})`}><ellipse cx={0} cy={0} rx={70} ry={34} fill={C.blue} /><rect x={60} y={-10} width={240} height={20} rx={10} fill="#cfd6e4" /></g>
      </Svg>
      <Label x={560} y={220} t={t} at={0.8} size={48}>Tilt: the bucket</Label>
      <Label x={1250} y={420} t={t} at={3} size={54} color={C.blue}>7%: a teaspoon</Label>
      <Label x={520} y={90} t={t} at={0.2} size={76}>June gives almost 2x January</Label>
    </AbsoluteFill>
  );
};

export const Seasons: React.FC<{t: number; all?: boolean}> = ({t, all = false}) => {
  const rows: [string, string, number, string, string][] = all
    ? [['India', 'delhi1', 0.9, C.red, 'Hot?'], ['Australia', 'aus0', 0.9, C.red, 'Hot?'], ['Africa', 'sahara2', 0.9, C.red, 'Hot?']]
    : [['India', 'hima3', 0.25, C.blue, 'Winter'], ['Australia', 'aus0', 0.85, C.red, 'Summer'], ['South Africa', 'sahara2', 0.8, C.red, 'Summer']];
  return (
    <AbsoluteFill><Photo n="sunrise4" t={t} dim={0.45} />
      {rows.map(([n, img, v, col, season], i) => { const q = pop(t, 0.3 + i * 0.5); const k = ez(0.6 + i * 0.5, 2.4 + i * 0.5, t); return (
        <div key={n} style={{position: 'absolute', left: 110 + i * 590, top: 230, width: 520, height: 650, borderRadius: 36, overflow: 'hidden', border: `4px solid ${col}`, boxShadow: '0 30px 80px rgba(0,0,0,0.6)', opacity: ez(0.3 + i * 0.5, 0.6 + i * 0.5, t), transform: `translateY(${(1 - q) * 120}px)`}}>
          <Img src={na(img)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.1 + t * 0.012})`}} />
          <AbsoluteFill style={{background: 'linear-gradient(rgba(3,8,20,0.15), rgba(3,8,20,0.9))'}} />
          <div style={{position: 'absolute', right: 34, bottom: 40, width: 46, height: 360, borderRadius: 23, background: 'rgba(255,255,255,0.18)'}}><div style={{position: 'absolute', bottom: 0, width: 46, height: 360 * v * k, borderRadius: 23, background: col}} /></div>
          <div style={{position: 'absolute', left: 36, bottom: 120, fontFamily: HEAD, fontWeight: 700, fontSize: 54, color: C.ice}}>{n}</div>
          <div style={{position: 'absolute', left: 36, bottom: 40, fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: col}}>{season}</div>
        </div>); })}
      {all && <div style={{position: 'absolute', left: 560, top: 430, fontFamily: HEAD, fontWeight: 700, fontSize: 150, color: '#fff', background: C.red, padding: '10px 50px', borderRadius: 24, opacity: ez(3, 3.3, t), transform: `rotate(-8deg) scale(${1.4 - 0.4 * pop(t, 3)})`}}>NOT TRUE</div>}
      <Label x={440} y={90} t={t} at={0.2} size={76}>{all ? 'If distance ruled: all hot at once' : 'Same day in January'}</Label>
    </AbsoluteFill>
  );
};

/** sea cross-section soaking up sunlight */
export const Ocean: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} hue={-8} />
    <Svg>
      <Sun cx={1600} cy={180} r={90} t={t} />
      <path d={`M0 520 ${Array.from({length: 13}, (_, i) => `Q ${i * 160 + 80} ${520 + Math.sin(t * 2 + i) * 34} ${i * 160 + 160} 520`).join(' ')} L1920 1080 L0 1080 Z`} fill="#0f4c8a" />
      {Array.from({length: 7}, (_, i) => <line key={i} x1={1300 - i * 170} y1={220} x2={1050 - i * 170} y2={520 + 420 * ez(1, 4, t)} stroke={C.amber} strokeWidth={8} strokeDasharray="60 50" strokeDashoffset={-t * 180} opacity={0.6} />)}
    </Svg>
    <Label x={180} y={100} t={t} at={0.3} size={80}>The ocean soaks up the heat</Label>
    <Label x={620} y={820} t={t} at={2} size={60} color={C.amber}>and hides it deep</Label>
  </AbsoluteFill>
);

export const Planet: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} />
    <Svg><Thermo x={520} v={0.62 * ez(0.4, 2, t)} col={C.blue} /><Thermo x={1330} v={0.8 * ez(1.2, 3, t)} col={C.red} /><Earth cx={960} cy={540} r={220} spin={t * 0.4} /></Svg>
    <Label x={300} y={90} t={t} at={0.2} size={70}>Whole planet: a bit warmer in July</Label>
    <Label x={440} y={820} t={t} at={0.8} size={54} color={C.blue}>January</Label>
    <Label x={1290} y={820} t={t} at={1.4} size={54} color={C.red}>July</Label>
  </AbsoluteFill>
);

/** Kepler: equal times sweep equal areas */
export const Kepler: React.FC<{t: number}> = ({t}) => {
  const a = 640, b = 370, cx = 960, cy = 580, fx = cx - 420;
  const sweep = (p0: number, p1: number) => `M ${fx} ${cy} ` + Array.from({length: 20}, (_, i) => { const p = p0 + ((p1 - p0) * i) / 19; return `L ${cx + a * Math.cos(p)} ${cy + b * Math.sin(p)}`; }).join(' ') + ' Z';
  const k = ez(0.6, 3, t), m = ez(2.5, 5, t);
  return (
    <AbsoluteFill><Bg t={t} />
      <Svg><ellipse cx={cx} cy={cy} rx={a} ry={b} fill="none" stroke={C.teal} strokeWidth={4} />
        <path d={sweep(Math.PI - 0.75 * k, Math.PI + 0.75 * k)} fill={C.amber} opacity={0.6} />
        <path d={sweep(-0.28 * m, 0.28 * m)} fill={C.blue} opacity={0.6} />
        <Sun cx={fx} cy={cy} r={70} t={t} /></Svg>
      <Label x={180} y={70} t={t} at={0.2} size={66}>Johannes Kepler, about 400 years ago</Label>
      <Label x={180} y={170} t={t} at={3} size={52} color={C.amber}>Equal time, equal area: faster when close</Label>
    </AbsoluteFill>
  );
};

export const Speed: React.FC<{t: number}> = ({t}) => {
  const v = 29.3 + 1.0 * ez(0.5, 3, t); const ang = Math.PI + ((v - 28.5) / 2.5) * Math.PI;
  return (
    <AbsoluteFill><Bg t={t} />
      <Svg><path d="M460 760 A 500 500 0 0 1 1460 760" fill="none" stroke={C.line} strokeWidth={50} />
        <path d="M460 760 A 500 500 0 0 1 1460 760" fill="none" stroke={C.amber} strokeWidth={50} strokeDasharray={1571} strokeDashoffset={1571 * (1 - (v - 28.5) / 2.5)} />
        <line x1={960} y1={760} x2={960 + 420 * Math.cos(ang)} y2={760 + 420 * Math.sin(ang)} stroke={C.ice} strokeWidth={14} strokeLinecap="round" /><circle cx={960} cy={760} r={30} fill={C.ice} /></Svg>
      <Label x={760} y={800} t={t} at={0.2} size={110} color={C.amber}>{v.toFixed(1)} km/s</Label>
      <Label x={520} y={90} t={t} at={0.3} size={70}>Earth's speed in early January</Label>
    </AbsoluteFill>
  );
};

export const Calendar: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} hue={18} />
    {[['Spring + summer', 186, C.amber], ['Autumn + winter', 179, C.blue]].map(([n, d, c], i) => (
      <React.Fragment key={i}>
        <Label x={180} y={260 + i * 290} t={t} at={0.3 + i} size={54}>{n}</Label>
        <div style={{position: 'absolute', left: 180, top: 340 + i * 290, display: 'flex', gap: 3}}>{Array.from({length: Math.round((d as number) / 4)}, (_, k) => <div key={k} style={{width: 30, height: 110, borderRadius: 6, background: c as string, opacity: ez(0.4 + i + k * 0.03, 0.6 + i + k * 0.03, t)}} />)}</div>
        <Label x={1710} y={360 + i * 290} t={t} at={1.8 + i} size={60} color={c as string}>{d}</Label>
      </React.Fragment>
    ))}
    <Label x={430} y={90} t={t} at={0.1} size={76}>Your summer is a week longer</Label>
  </AbsoluteFill>
);

/** monsoon greening a desert */
export const Monsoon: React.FC<{t: number}> = ({t}) => {
  const g = ez(1.5, 6, t);
  return (
    <AbsoluteFill><Photo n="thar0" t={t} dim={0.5} />
      <Svg>
        <path d="M0 800 Q480 690 960 790 T1920 770 L1920 1080 L0 1080 Z" fill="#c9974f" />
        <path d="M0 800 Q480 690 960 790 T1920 770 L1920 1080 L0 1080 Z" fill="#3f9b57" opacity={g} />
        <path d="M200 1080 Q600 900 1000 960 T1920 860" fill="none" stroke="#5AA9FF" strokeWidth={60 * g} />
        {Array.from({length: 4}, (_, i) => { const x = ((i * 480 + t * 70) % 2200) - 150; return <g key={i}><ellipse cx={x} cy={300} rx={190} ry={70} fill="#8FA3C4" /><ellipse cx={x + 70} cy={260} rx={110} ry={70} fill="#a9bad6" />{Array.from({length: 9}, (_, k) => <line key={k} x1={x - 150 + k * 36} y1={380 + ((t * 500 + k * 90) % 320)} x2={x - 162 + k * 36} y2={420 + ((t * 500 + k * 90) % 320)} stroke="#bfe3ff" strokeWidth={5} opacity={g} />)}</g>; })}
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={90 + i * 135} cy={840 + (i % 3) * 60} r={30 * ez(3 + i * 0.1, 4 + i * 0.1, t)} fill="#1f7a42" />)}
      </Svg>
      <Label x={180} y={90} t={t} at={0.3} size={70}>Stronger monsoon, greener land</Label>
      <Label x={180} y={180} t={t} at={2} size={46} color={C.amber}>Scientists link this to the orbit (illustration)</Label>
    </AbsoluteFill>
  );
};

export const Shrink: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Plate n="c2_shadow" t={t} blur={7} dim={0.5} />
    <Svg><rect x={0} y={780} width={W} height={300} fill="#3b2a22" />
      {[['3 January', 560, C.blue], ['Late March', 340, C.teal], ['June', 60, C.amber]].map(([n, L, c], i) => { const x = 180 + i * 620; const l = (L as number) * ez(0.4 + i, 1.6 + i, t); return <g key={i}><rect x={x + 40} y={600} width={26} height={180} fill="#cfd6e4" /><rect x={x + 53} y={784} width={Math.min(l, 520)} height={24} rx={12} fill="#000" /><circle cx={x + 53 + Math.min(l, 520)} cy={796} r={18} fill={c as string} /><text x={x} y={880} fontSize={56} fill={c as string} fontFamily={HEAD}>{n}</text></g>; })}
    </Svg>
    <Label x={480} y={120} t={t} at={0.2} size={76}>Watch your shadow shrink</Label>
    <Label x={520} y={230} t={t} at={3} size={52} color={C.amber}>You are measuring the tilt</Label>
  </AbsoluteFill>
);
