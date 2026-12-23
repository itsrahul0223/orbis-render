import React from 'react';
import {AbsoluteFill, Img, Audio, staticFile, useCurrentFrame, Sequence, OffthreadVideo, random} from 'remotion';
import {Fonts, Logo, Captions, Vignette, SubPill, QrAd, Bg, Label, Glass, Arrow, SENT, FPS, ez, pop, C, HEAD, BODY, W, H} from './kit';

const N = SENT.length;
export const ST08_FRAMES = Math.ceil((SENT[N - 1][2] + 3) * FPS);
const dur = (i: number) => (i + 1 < N ? SENT[i + 1][1] : SENT[i][2] + 3) - SENT[i][1];

const Title: React.FC<{text?: string; sub?: string; credit?: string; t: number}> = ({text, sub, credit, t}) => (
  <>
    {text && <AbsoluteFill style={{background: 'linear-gradient(105deg, rgba(4,9,22,0.85) 0%, rgba(4,9,22,0.4) 34%, transparent 55%)'}} />}
    {text && <div style={{position: 'absolute', left: 90, top: 180, maxWidth: 900, opacity: ez(0.15, 0.6, t)}}>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 82, lineHeight: 1.08, color: C.ice, textShadow: '0 4px 24px #000'}}>{text}</div>
      {sub && <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 40, color: C.amber, marginTop: 18, textShadow: '0 3px 16px #000'}}>{sub}</div>}
    </div>}
    {credit && <div style={{position: 'absolute', right: 60, top: 40, fontFamily: BODY, fontSize: 24, color: 'rgba(232,241,255,0.75)', textShadow: '0 2px 8px #000'}}>{credit}</div>}
  </>
);
// each footage file is used by one scene only and never loops
const V: React.FC<{n: string; t: number; text?: string; sub?: string; credit?: string; lift?: boolean}> = ({n, t, lift, ...p}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <OffthreadVideo src={staticFile(`st08/clips/${n}.mp4`)} muted style={{width: W, height: H, objectFit: 'cover', transform: lift ? 'translateY(-70px) scale(0.87)' : undefined}} />
    <Title t={t} {...p} />
  </AbsoluteFill>
);
const P: React.FC<{n: string; t: number; text?: string; sub?: string; credit?: string; fit?: 'cover' | 'contain'; out?: boolean}> = ({n, t, fit = 'cover', out, ...p}) => (
  <AbsoluteFill style={{background: '#04070F'}}>
    <Img src={staticFile(`st08/img/${n}.jpg`)} style={{width: W, height: H, objectFit: fit, objectPosition: fit === 'contain' && p.text ? '88% 50%' : '50% 50%', transformOrigin: fit === 'contain' && p.text ? '88% 50%' : '50% 50%', transform: `scale(${out ? 1.14 - 0.012 * t : 1.02 + 0.014 * t})`}} />
    <Title t={t} {...p} />
  </AbsoluteFill>
);

const Space: React.FC<{t: number; children?: React.ReactNode; svg?: React.ReactNode; hue?: number}> = ({t, children, svg, hue}) => (
  <AbsoluteFill><Bg t={t} hue={hue} /><svg width={W} height={H} style={{position: 'absolute'}}>{svg}</svg>{children}</AbsoluteFill>
);
const Big: React.FC<{t: number; top?: string; big: string; size?: number; color?: string; hue?: number}> = ({t, top, big, size = 170, color = C.amber, hue}) => (
  <Space t={t} hue={hue}>
    {top && <Label x={0} y={290} align="center" text={top} at={0.1} abs={t} size={58} />}
    <div style={{position: 'absolute', left: 0, right: 0, top: 410, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: size, color, transform: `scale(${0.7 + 0.3 * pop(t, 0.2)})`, opacity: ez(0.15, 0.4, t), textShadow: `0 0 60px ${color}66`}}>{big}</div>
  </Space>
);
/** one consistent Apophis look (ESA artist's render) and a real Earth photograph (Apollo 17) */
const Rock: React.FC<{x: number; y: number; r: number; rot?: number}> = ({x, y, r, rot = 0}) => (
  <image href={staticFile('st08/img/rock.png')} x={-r * 1.3} y={-r * 0.9} width={r * 2.6} height={r * 1.8} preserveAspectRatio="xMidYMid meet" transform={`translate(${x},${y}) rotate(${rot})`} />
);
const Earth: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x},${y})`}>
    <clipPath id={`ec${r}`}><circle r={r} /></clipPath>
    <circle r={r * 1.05} fill="none" stroke="#5AA9FF" strokeOpacity={0.35} strokeWidth={r * 0.07} />
    <image href={staticFile('st08/img/earth.jpg')} x={-r} y={-r} width={r * 2} height={r * 2} clipPath={`url(#ec${r})`} />
  </g>
);

const Roof: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <P n="sky" t={t} credit="Photo: NOIRLab/NSF/AURA (CC BY 4.0), illustrative sky" />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <circle cx={620 + t * 110} cy={300 - t * 16} r={9} fill="#fff" /><circle cx={620 + t * 110} cy={300 - t * 16} r={28 + Math.sin(t * 5) * 6} fill="none" stroke={C.amber} strokeWidth={4} />
      <path d="M0 1080 V900 H260 V840 H420 V900 H1500 V860 H1640 V790 H1760 V860 H1920 V1080Z" fill="#03050b" />
      <g fill="#03050b"><circle cx="980" cy="800" r="30" /><path d="M945 910 q5 -80 35 -80 q30 0 35 80Z" /></g>
    </svg>
  </AbsoluteFill>
);
const NotThese: React.FC<{t: number}> = ({t}) => (
  <Space t={t} svg={[600, 1320].map((x, i) => {
    const at = i ? dur(2) * 0.55 : 0.1, p = pop(t, at);
    return <g key={x} transform={`translate(${x},470) scale(${p})`}>
      <circle r={220} fill="rgba(255,255,255,0.07)" />
      {i === 0 ? <path d="M-130 10 L-20 -10 L20 -130 L48 -130 L35 -12 L110 -16 L140 -55 L160 -55 L148 0 L160 55 L140 55 L110 16 L35 12 L48 130 L20 130 L-20 10 L-130 -10 q-25 10 0 20Z" fill="#E8F1FF" />
        : <g fill="#E8F1FF"><rect x="-40" y="-55" width="80" height="110" rx="10" /><rect x="-170" y="-30" width="110" height="60" fill="#5AA9FF" /><rect x="60" y="-30" width="110" height="60" fill="#5AA9FF" /><circle cy="-85" r="24" /></g>}
      <path d="M-150 -150 L150 150 M150 -150 L-150 150" stroke={C.red} strokeWidth={24} strokeLinecap="round" opacity={ez(at + 0.3, at + 0.6, t)} />
    </g>;
  })}>
    <Label x={600} y={740} align="center" text="Not a plane" at={0.2} abs={t} size={54} />
    <Label x={1320} y={740} align="center" text="Not a satellite" at={dur(2) * 0.55} abs={t} size={54} />
  </Space>
);
const Apep: React.FC<{t: number}> = ({t}) => {
  let d = 'M260 760';
  for (let x = 260; x <= 1500; x += 20) d += ` L${x} ${700 + Math.sin((x - 260) / 120 - t * 2) * 90}`;
  return (
    <Space t={t} hue={150} svg={<>
      <circle cx="960" cy="470" r="240" fill="#ff9a3c" opacity={0.16} />
      <path d={d} fill="none" stroke="#c9a14a" strokeWidth={62} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={2400} strokeDashoffset={2400 * (1 - ez(0, 1.4, t))} />
      <path d={d} fill="none" stroke="#5a3d10" strokeWidth={30} strokeDasharray="6 26" opacity={ez(1, 1.4, t)} />
      <g transform={`translate(1500,${700 + Math.sin(1240 / 120 - t * 2) * 90})`} opacity={ez(0.2, 0.7, t)}><ellipse cx="50" rx="80" ry="55" fill="#c9a14a" /><circle cx="75" cy="-16" r="11" fill={C.red} /><path d="M128 8 l55 0 m0 0 l25 -16 m-25 16 l25 16" stroke={C.red} strokeWidth={7} fill="none" /></g>
    </>}>
      <Label x={0} y={220} align="center" text="Apep: serpent of chaos in ancient Egypt" at={0.3} abs={t} size={62} font={HEAD} />
      <Label x={0} y={310} align="center" text="Illustration" at={0.5} abs={t} size={28} color={C.dim} />
    </Space>
  );
};
const Ask: React.FC<{t: number; q: string; icon: 'hit' | 'worry' | 'where'}> = ({t, q, icon}) => (
  <Space t={t} svg={<g transform="translate(960,640)">
    {icon === 'hit' && <><Earth x={260} y={0} r={130} /><Rock x={-420 + t * 70} y={0} r={60} rot={t * 30} /><Arrow x1={-280 + t * 70} y1={0} x2={60} y2={0} p={ez(0.3, 1, t)} /></>}
    {icon === 'worry' && <><Earth x={260} y={0} r={120} />{[-120, -50, 10, 70, 140].map((dy, i) => <line key={i} x1={-460} y1={0} x2={-460 + 800 * ez(0.2 + i * 0.1, 1.2 + i * 0.1, t)} y2={dy * ez(0.2 + i * 0.1, 1.2 + i * 0.1, t)} stroke={i === 2 ? C.red : C.dim} strokeWidth={5} strokeDasharray="14 12" />)}<Rock x={-460} y={0} r={50} /></>}
    {icon === 'where' && <><path d="M-420 120 A420 300 0 0 1 420 120" fill="none" stroke={C.teal} strokeWidth={5} /><line x1={-520} y1={120} x2={520} y2={120} stroke={C.ice} strokeWidth={6} />{['East', 'South', 'West'].map((s, i) => <text key={s} x={-420 + i * 420} y={175} textAnchor="middle" fontSize={40} fill={C.ice} fontFamily="sans-serif">{s}</text>)}<circle cx={Math.sin(t * 2) * 250} cy={-150} r={14} fill={C.amber} /></>}
  </g>}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 110, color: C.ice, transform: `scale(${0.8 + 0.2 * pop(t, 0.05)})`}}>{q}</div>
  </Space>
);
const Cards: React.FC<{t: number; title: string; items: [number, string, string?][]; hue?: number}> = ({t, title, items, hue}) => (
  <Space t={t} hue={hue}>
    <Label x={0} y={190} align="center" text={title} at={0.1} abs={t} size={74} font={HEAD} />
    {items.map(([at, big, small], i) => { const w = 1600 / items.length - 40; return (
      <Glass key={big} x={160 + i * (w + 40)} y={400} w={w} h={320} style={{transform: `scale(${pop(t, at)})`, opacity: ez(at, at + 0.2, t)}}>
        <div style={{textAlign: 'center', paddingTop: small ? 70 : 110, fontFamily: HEAD, fontWeight: 700, fontSize: 68, color: C.amber}}>{big}</div>
        {small && <div style={{textAlign: 'center', padding: '24px 30px', fontFamily: BODY, fontWeight: 600, fontSize: 36, color: C.ice}}>{small}</div>}
      </Glass>);
    })}
  </Space>
);
/** possible paths narrowing until Earth is outside */
const Cone: React.FC<{t: number; from: number; to: number; text: string; touch?: boolean}> = ({t, from, to, text, touch}) => {
  const k = from + (to - from) * ez(0.3, 2.6, t);
  return (
    <Space t={t} svg={<g>
      <Rock x={260} y={720} r={55} rot={t * 14} />
      {Array.from({length: 17}, (_, i) => { const off = ((i - 8) / 8) * k; return <path key={i} d={`M320 720 Q900 ${620 + off * 0.2} 1700 ${420 + off}`} fill="none" stroke={i === 8 ? C.amber : 'rgba(160,190,235,0.45)'} strokeWidth={i === 8 ? 6 : 3} />; })}
      <Earth x={1400} y={680} r={75} />
    </g>}>
      <Label x={0} y={190} align="center" text={text} at={0.2} abs={t} size={66} font={HEAD} />
      <Label x={1400} y={790} align="center" text={touch ? 'Some paths pass through Earth' : 'Earth'} at={0.6} abs={t} size={36} color={touch ? C.red : C.ice} />
    </Space>
  );
};
const Tug: React.FC<{t: number; mode: 'pull' | 'grad' | 'spin' | 'slide' | 'push' | 'study' | 'watch'; text: string}> = ({t, mode, text}) => {
  const spin = mode === 'spin' ? t * 20 + Math.pow(t, 2) * 14 : mode === 'slide' || mode === 'study' ? Math.sin(t * 6) * 3 : 0;
  const rx = mode === 'push' ? 640 + ez(1.2, 3, t) * 120 : 640, ry = mode === 'push' ? 660 - ez(1.2, 3, t) * 160 : 560;
  return (
    <Space t={t} svg={<g>
      {mode !== 'push' && mode !== 'study' && <Earth x={1560} y={560} r={190} />}
      {mode === 'push' && <><Earth x={1560} y={700} r={130} /><line x1={760} y1={660} x2={1400} y2={700} stroke={C.red} strokeWidth={5} strokeDasharray="16 14" /><line x1={rx} y1={ry} x2={1600} y2={330} stroke={C.green} strokeWidth={6} opacity={ez(1.4, 2.2, t)} /><g transform={`translate(${180 + ez(0.2, 1.2, t) * 290},660)`}><rect x="-30" y="-22" width="60" height="44" fill="#E8F1FF" /><rect x="-20" y="-80" width="40" height="55" fill="#5AA9FF" /><rect x="-20" y="25" width="40" height="55" fill="#5AA9FF" /></g></>}
      <Rock x={rx} y={ry} r={180} rot={spin} />
      {mode === 'pull' && [0, 1, 2].map((i) => <circle key={i} cx={1560} cy={560} r={260 + ((t * 160 + i * 190) % 600)} fill="none" stroke="#5AA9FF" strokeWidth={4} opacity={1 - ((t * 160 + i * 190) % 600) / 600} />)}
      {mode === 'grad' && <><Arrow x1={840} y1={500} x2={1220} y2={500} p={ez(0.3, 1.2, t)} color={C.amber} w={18} /><Arrow x1={440} y1={620} x2={620} y2={620} p={ez(0.9, 1.8, t)} color={C.teal} w={10} /></>}
      {mode === 'spin' && <path d="M640 280 A280 280 0 0 1 920 560" fill="none" stroke={C.amber} strokeWidth={12} strokeDasharray="30 18" />}
      {mode === 'slide' && Array.from({length: 26}, (_, i) => { const k = ((t * (0.5 + random('sl' + i)) + random('so' + i)) % 1); return <circle key={i} cx={720 + random('sx' + i) * 90 + k * 170} cy={420 + k * k * 300} r={5 + random('sr' + i) * 9} fill="#c9c0b2" opacity={1 - k} />; })}
      {mode === 'study' && [0, 1, 2].map((i) => <circle key={i} cx={640} cy={560} r={240 + ((t * 120 + i * 110) % 330)} fill="none" stroke={C.teal} strokeWidth={4} opacity={1 - ((t * 120 + i * 110) % 330) / 330} />)}
      {mode === 'study' && <g transform="translate(1340,560)" opacity={ez(0.8, 1.4, t)}><circle r="190" fill="#3a352f" stroke={C.teal} strokeWidth={8} />{Array.from({length: 22}, (_, i) => <circle key={i} cx={Math.cos(i * 2.4) * (i * 7.5)} cy={Math.sin(i * 2.4) * (i * 7.5)} r={16 + (i % 3) * 8} fill={i % 4 ? '#8d8478' : '#b9c2cf'} />)}<text y="260" textAnchor="middle" fontSize="40" fill={C.ice} fontFamily="sans-serif">What is inside?</text></g>}
    </g>}>
      <Label x={0} y={190} align="center" text={text} at={0.15} abs={t} size={66} font={HEAD} />
      <Label x={960} y={880} align="center" text="Illustration, not to scale" at={0.3} abs={t} size={26} color={C.dim} />
    </Space>
  );
};
const Orbit: React.FC<{t: number; after?: boolean}> = ({t, after}) => {
  const rx = after ? 500 : 380, ry = after ? 310 : 250, a = t * (after ? 1.1 : 1.6);
  return (
    <Space t={t} svg={<g transform="translate(960,570)">
      <circle r="62" fill="#ffd257" /><circle r="360" fill="none" stroke="#5AA9FF" strokeOpacity={0.5} strokeWidth={3} strokeDasharray="10 10" /><Earth x={360} y={0} r={28} />
      {after && <ellipse rx={380} ry={250} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="8 10" />}
      <ellipse rx={rx} ry={ry} fill="none" stroke={C.amber} strokeWidth={6} />
      <Rock x={Math.cos(a) * rx} y={Math.sin(a) * ry} r={26} />
    </g>}>
      <Label x={90} y={190} text={after ? 'After the visit' : 'Before the visit'} at={0.1} abs={t} size={60} font={HEAD} />
      <Label x={90} y={280} text={after ? 'About 1 year 2 months per orbit' : 'Under 1 year per orbit'} at={0.4} abs={t} size={44} color={C.amber} />
      <Label x={960} y={862} align="center" text="Schematic" at={0.3} abs={t} size={26} color={C.dim} />
    </Space>
  );
};
const Peanut: React.FC<{t: number}> = ({t}) => (
  <Space t={t} svg={<g transform={`translate(600,600) rotate(${Math.sin(t * 0.8) * 12})`} opacity={ez(0.1, 0.5, t)}>
    <Rock x={-150 - (1 - ez(0.8, 2, t)) * 120} y={0} r={170} /><Rock x={150 + (1 - ez(0.8, 2, t)) * 120} y={20} r={130} rot={40} />
  </g>}>
    <Label x={0} y={180} align="center" text="Maybe peanut-shaped: two lumps joined" at={0.2} abs={t} size={64} font={HEAD} />
    <Label x={600} y={860} align="center" text="Illustration" at={0.3} abs={t} size={28} color={C.dim} />
    <Img src={staticFile('st08/img/radar.jpg')} style={{position: 'absolute', right: 90, top: 440, width: 800, borderRadius: 18, border: `3px solid ${C.teal}`, opacity: ez(1.2, 1.7, t)}} />
    <Label x={1430} y={790} align="center" text="Real radar images of Apophis: NASA/JPL-Caltech, NSF/GBO" at={1.5} abs={t} size={28} />
  </Space>
);
const Closer: React.FC<{t: number}> = ({t}) => (
  <Space t={t} svg={<g>
    <Earth x={260} y={620} r={90} />
    <line x1={350} y1={620} x2={1700} y2={620} stroke={C.dim} strokeWidth={5} strokeDasharray="14 12" />
    <circle cx={1700} cy={620} r={45} fill="#cfd3da" />
    <g opacity={ez(0.4, 0.9, t)}><Rock x={470} y={620} r={30} /></g>
  </g>}>
    <Label x={0} y={210} align="center" text="More than 10 times closer than the Moon" at={0.1} abs={t} size={68} font={HEAD} />
    <Label x={470} y={500} align="center" text="Apophis: 32,000 km" at={0.6} abs={t} size={40} color={C.amber} />
    <Label x={1610} y={700} align="center" text="Moon: 3,84,000 km" at={0.6} abs={t} size={40} />
  </Space>
);
const CutRock: React.FC<{t: number}> = ({t}) => (
  <Space t={t} svg={<><Rock x={700} y={580} r={270} />{Array.from({length: 24}, (_, i) => <circle key={i} cx={700 + Math.cos(i * 2.4) * i * 10} cy={580 + Math.sin(i * 2.4) * i * 6.5} r={8 + (i % 3) * 5} fill="#cfd8e6" opacity={ez(0.8 + i * 0.03, 1.1 + i * 0.03, t)} />)}</>}>
    <Label x={1150} y={440} text="Rock" at={0.3} abs={t} size={90} font={HEAD} />
    <Label x={1150} y={580} text="Nickel + iron" at={1} abs={t} size={90} font={HEAD} color={C.amber} />
  </Space>
);
/** Delhi sky from JPL Horizons: azimuth, altitude */
const SKY: [number, number, string][] = [[182, 42, '11:30 pm'], [245, 28, '1:30 am'], [279, 3, '2:30 am']];
const sx = (az: number) => 160 + ((az - 90) / 210) * 1600, sy = (el: number) => 850 - (el / 60) * 640;
const Chart: React.FC<{t: number; upto: number; move?: number; text: string; sub?: string; stars?: boolean}> = ({t, upto, move, text, sub, stars}) => {
  const k = move === undefined ? upto : upto - 1 + ez(0.3, 2.4, t);
  const seg = Math.min(1, Math.floor(k)), f = Math.min(1, k - seg);
  const az = SKY[seg][0] + (SKY[seg + 1][0] - SKY[seg][0]) * f, el = SKY[seg][1] + (SKY[seg + 1][1] - SKY[seg][1]) * f;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#030717, #0b1a3c 78%)'}}>
      <svg width={W} height={H}>
        {Array.from({length: 140}, (_, i) => <circle key={i} cx={random('cx' + i) * W} cy={180 + random('cy' + i) * 660} r={0.8 + random('cr' + i) * 2} fill="#cfe2ff" opacity={0.6} />)}
        {[[30, 'halfway to overhead: 45°'], [15, '']].map(([e, l]) => <g key={e}><line x1={160} x2={1760} y1={sy(e === 30 ? 45 : 20)} y2={sy(e === 30 ? 45 : 20)} stroke="rgba(160,190,235,0.22)" strokeWidth={2} strokeDasharray="10 14" /><text x={1760} y={sy(e === 30 ? 45 : 20) - 12} textAnchor="end" fontSize={28} fill={C.dim} fontFamily="sans-serif">{e === 30 ? l : '20°'}</text></g>)}
        <path d={`M0 850 H${W} V1080 H0Z`} fill="#04060c" />
        <path d="M0 852 V820 H90 V790 H170 V832 H330 V805 H360 V775 H385 V805 H430 V852 H1440 V815 H1530 V835 H1600 V780 H1660 V835 H1780 V800 H1920 V852Z" fill="#04060c" /><line x1={0} y1={850} x2={W} y2={850} stroke={C.teal} strokeWidth={4} />
        {[[90, 'East'], [135, 'SE'], [180, 'South'], [225, 'SW'], [270, 'West']].map(([a, s]) => <text key={s} x={sx(a as number)} y={905} textAnchor="middle" fontSize={40} fill={C.ice} fontFamily="sans-serif">{s}</text>)}
        {!stars && SKY.slice(0, Math.floor(k) + 1).map(([a, e, l]) => <g key={l}><circle cx={sx(a)} cy={sy(e)} r={8} fill={C.dim} /><text x={sx(a)} y={sy(e) - 40} textAnchor="middle" fontSize={40} fill={C.amber} fontFamily="sans-serif">{l}</text></g>)}
        {!stars && <><circle cx={sx(az)} cy={sy(el)} r={13} fill="#fff" /><circle cx={sx(az)} cy={sy(el)} r={30 + Math.sin(t * 5) * 6} fill="none" stroke={C.amber} strokeWidth={4} /></>}
        {stars && <>{[[800, 360], [1010, 420], [1180, 330], [930, 560]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={9} fill="#cfe2ff" />)}<line x1={760} y1={640} x2={760 + t * 75} y2={640 - t * 44} stroke={C.amber} strokeWidth={3} strokeDasharray="6 10" /><circle cx={760 + t * 75} cy={640 - t * 44} r={11} fill="#fff" /></>}
      </svg>
      <Label x={150} y={130} text={text} at={0.1} abs={t} size={60} font={HEAD} />
      {sub && <Label x={150} y={215} text={sub} at={0.4} abs={t} size={36} color={C.dim} />}
    </AbsoluteFill>
  );
};
const End: React.FC<{t: number; a: string; b: string}> = ({t, a, b}) => <Big t={t} top={a} big={b} size={130} />;
const S = (i: number) => dur(i);

// [sentence index, scene]; a scene runs until the next entry
const LIST: [number, (t: number) => React.ReactNode][] = [
  [0, (t) => <Roof t={t} />],
  [2, (t) => <NotThese t={t} />],
  [3, (t) => <V n="sizeA" t={t} lift credit="NASA's Goddard Space Flight Center" />],
  [4, (t) => <P n="ramA" t={t} fit="contain" text="Apophis" credit="Artist's impression: ESA" />],
  [5, (t) => <Apep t={t} />],
  [6, (t) => <Ask t={t} q="Will it hit us?" icon="hit" />],
  [7, (t) => <Ask t={t} q="Why the worry?" icon="worry" />],
  [8, (t) => <Ask t={t} q="Where do you look?" icon="where" />],
  [9, (t) => <Big t={t} top="Stay till the end" big="13 April 2029" />],
  [10, (t) => <Space t={t} svg={<Rock x={960} y={600} r={260 + t * 14} rot={t * 3} />}><Label x={0} y={180} align="center" text="Meet the rock" at={0.1} abs={t} size={90} font={HEAD} /><Label x={960} y={890} align="center" text="Artist's impression: ESA" at={0.2} abs={t} size={26} color={C.dim} /></Space>],
  [11, (t) => <P n="kitt" t={t} text="Discovered June 2004" sub="Kitt Peak, Arizona" credit="Photo: NOIRLab/NSF/AURA (CC BY 4.0)" />],
  [12, (t) => <V n="sizeB" t={t} lift credit="NASA's Goddard Space Flight Center" />],
  [14, (t) => <Peanut t={t} />],
  [15, (t) => <CutRock t={t} />],
  [16, (t) => <V n="bj_neb" t={t} text="About 4.6 billion years old" credit="NASA's Goddard Space Flight Center, illustration" />],
  [18, (t) => <P n="belt" t={t} fit="contain" text="Born in the asteroid belt" sub="Between Mars and Jupiter" credit="NASA/JPL-Caltech" />],
  [19, (t) => <V n="bj_jup" t={t} text="Jupiter's pull moved it" credit="NASA's Goddard Space Flight Center, illustration" />],
  [20, (t) => <Big t={t} top="Now" big="Why the fear?" color={C.red} />],
  [21, (t) => <Cone t={t} from={150} to={340} text="A new asteroid: path not yet exact" />],
  [22, (t) => <P n="domeN" t={t} text="A few nights of observations" sub="give only a rough line ahead" credit="Photo: NOIRLab/NSF/AURA (CC BY 4.0)" />],
  [23, (t) => <Cone t={t} from={340} to={340} text="Early on" touch />],
  [24, (t) => <Big t={t} big="The world noticed" size={150} color={C.ice} />],
  [25, (t) => <P n="trails" t={t} text="Astronomers kept watching" credit="Photo: NOIRLab/NSF/AURA (CC BY 4.0)" out />],
  [26, (t) => <AbsoluteFill><Sequence durationInFrames={Math.round(S(26) * 0.4 * FPS)}><P n="laser" t={t} text="Optical telescopes" credit="Photo: NOIRLab/NSF/AURA (CC BY 4.0)" /></Sequence><Sequence from={Math.round(S(26) * 0.4 * FPS)}><P n="gold" t={t - S(26) * 0.4} text="Radar signals" sub="Very precise distance" credit="Goldstone antenna: NASA/JPL-Caltech" /></Sequence></AbsoluteFill>],
  [27, (t) => <Cone t={t} from={340} to={90} text="The cloud of paths shrank" />],
  [28, (t) => <Cards t={t} title="What NASA says today" items={[[0.3, 'No risk', 'of Apophis hitting Earth'], [1.4, '100 years', 'at least']]} hue={-60} />],
  [29, (t) => <Big t={t} top="“The world ends in 2029”" big="FALSE" size={300} color={C.red} />],
  [31, (t) => <V n="gods" t={t} text="But the close pass is real" credit="NASA's Goddard Space Flight Center" />],
  [32, (t) => <AbsoluteFill><V n="distB" t={t} credit="NASA's Goddard Space Flight Center" /><Label x={960} y={840} align="center" text="13 April 2029: about 32,000 km above the surface" at={0.2} abs={t} size={52} font={HEAD} color={C.amber} /></AbsoluteFill>],
  [33, (t) => <P n="moon" t={t} fit="contain" text="The Moon" sub="About 3,84,000 km away" credit="NASA, Apollo 17" />],
  [34, (t) => <Closer t={t} />],
  [35, (t) => <V n="distA" t={t} text="TV and weather satellites" sub="About 36,000 km up" credit="NASA's Goddard Space Flight Center" />],
  [36, (t) => <V n="sats" t={t} text="Apophis passes inside" credit="NASA's Goddard Space Flight Center" />],
  [37, (t) => <Big t={t} top="This close, this big" big="Extremely rare" />],
  [38, (t) => <Tug t={t} mode="watch" text="Earth will not just watch" />],
  [39, (t) => <Tug t={t} mode="pull" text="Earth will pull" />],
  [40, (t) => <Tug t={t} mode="grad" text="Near side pulled harder than far side" />],
  [41, (t) => <Tug t={t} mode="spin" text="The spin may change" />],
  [42, (t) => <Tug t={t} mode="slide" text="Small landslides are possible" />],
  [43, (t) => <V n="ecl" t={t} text="Its path will bend" credit="NASA's Goddard Space Flight Center" />],
  [44, (t) => <Orbit t={t} />],
  [45, (t) => <Orbit t={t} after />],
  [46, (t) => <P n="sunset" t={t} text="A free experiment" sub="for scientists" credit="Photo: NOIRLab/NSF/AURA (CC BY 4.0)" />],
  [47, (t) => <Tug t={t} mode="study" text="Shake it, and learn what is inside" />],
  [48, (t) => <Tug t={t} mode="push" text="One day we may need to push one" />],
  [49, (t) => <Cards t={t} title="Two spacecraft are planned" items={[[0.2, 'Ramses', 'Europe'], [0.6, 'OSIRIS-APEX', 'NASA']]} />],
  [50, (t) => <P n="ramE" t={t} fit="contain" text="Ramses" sub="Launch 2028, arrive two months early" credit="Artist's impression: ESA" />],
  [51, (t) => <P n="sample" t={t} text="It brought asteroid pieces home" sub="OSIRIS-REx sample capsule, 2023" credit="NASA/Keegan Barber" />],
  [52, (t) => <V n="rdv" t={t} text="OSIRIS-APEX" sub="Arrives June 2029" credit="NASA's Goddard Space Flight Center" />],
  [53, (t) => <Big t={t} top="Now" big="Your part" />],
  [54, (t) => <P n="india" t={t} text="Can you see it from India?" credit="India at night from the ISS: NASA" />],
  [55, (t) => <Cards t={t} title="Yes, if your sky is" items={[[0.3, 'Clear'], [0.8, 'Dark']]} />],
  [56, (t) => <Chart t={t} upto={0} text="Calculated for Delhi" sub="Source: NASA JPL Horizons" />],
  [57, (t) => <Chart t={t} upto={0} text="13 April, about 11:30 pm" sub="Highest: about halfway up, in the south" />],
  [58, (t) => <Chart t={t} upto={0} text="Like a faint star" sub="Get away from bright lights" />],
  [59, (t) => <Chart t={t} upto={1} move={1} text="Then it moves west" />],
  [60, (t) => <Chart t={t} upto={1} text="About 1:30 am" sub="A little brighter, and lower" />],
  [61, (t) => <Chart t={t} upto={2} move={1} text="About 2:30 am" sub="It slips below the horizon" />],
  [62, (t) => <Chart t={t} upto={0} stars text="Watch one patch for a minute" />],
  [63, (t) => <Chart t={t + S(62)} upto={0} stars text="Stars stay together" sub="Apophis slowly crawls past" />],
  [65, (t) => <Cards t={t} title="Your town" items={[[0.3, 'Timings differ', 'a little'], [1.2, '2029', 'check again']]} />],
  [66, (t) => <Big t={t} top="Your answer" big="In one breath" />],
  [67, (t) => <V n="top" t={t} text="No hit. Very close. Visible." credit="NASA's Goddard Space Flight Center" />],
  [68, (t) => <End t={t} a="Keep the date" b="SAVE this video" />],
  [69, (t) => <End t={t} a="Share it with a child who loves space" b="13 April 2029" />],
  [70, (t) => <End t={t} a="Follow" b="Science Today" />],
];
const starts = LIST.map(([i], k) => (k === 0 ? 0 : SENT[i][1]));
const Scene: React.FC<{k: number}> = ({k}) => {
  const f = useCurrentFrame();
  const e = k === 0 ? 1 : ez(0, 0.3, f / FPS);
  return <AbsoluteFill style={{opacity: e, transform: `scale(${1.08 - 0.08 * e})`, filter: e < 1 ? `blur(${(1 - e) * 14}px)` : undefined}}>{LIST[k][1](f / FPS)}</AbsoluteFill>;
};
export const St08: React.FC = () => {
  const f = useCurrentFrame();
  const abs = f / FPS;
  return (
    <AbsoluteFill style={{background: '#050A18'}}>
      <Fonts />
      <Audio src={staticFile('st08/voice.mp3')} />
      <Audio src={staticFile('st08/music.mp3')} loop volume={0.2} />
      {starts.slice(1).map((at, i) => <Sequence key={'w' + i} from={Math.max(0, Math.round(at * FPS) - 6)} durationInFrames={20}><Audio src={staticFile('st08/whoosh.mp3')} volume={0.14} /></Sequence>)}
      {LIST.map((_, k) => {
        const from = Math.round(starts[k] * FPS), to = k + 1 < LIST.length ? Math.round(starts[k + 1] * FPS) : ST08_FRAMES;
        return <Sequence key={k} from={from} durationInFrames={Math.max(1, to - from)}><Scene k={k} /></Sequence>;
      })}
      <Vignette />
      <Logo />
      <Captions abs={abs} />
      <SubPill abs={abs} at={45} kind="subscribe" dur={4} />
      <SubPill abs={abs} at={150} kind="share" dur={4} />
      <SubPill abs={abs} at={SENT[68][1]} kind="save" dur={3} />
      <SubPill abs={abs} at={SENT[70][1]} kind="subscribe" dur={4} />
      <QrAd abs={abs} at={SENT[46][1]} dur={4} />
      <QrAd abs={abs} at={SENT[62][1]} dur={9} />
    </AbsoluteFill>
  );
};
