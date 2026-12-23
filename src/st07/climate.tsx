import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile, random} from 'remotion';
import {Bg as Plain, ez, pop, C, HEAD, BODY, W, H} from './kit';
import {na} from './diagrams';

// real orbit photo behind a graphic scene (one photo per scene, never reused)
export const Back = React.createContext<string | null>(null);
const Bg: React.FC<{t: number}> = ({t}) => {
  const n = React.useContext(Back);
  return n ? <Still n={n} t={t} dim={0.66} /> : <Plain t={t} />;
};

// text block; x is the centre unless left
const T: React.FC<{x?: number; y: number; t: number; at?: number; size?: number; color?: string; left?: boolean; font?: string; children: React.ReactNode}> = ({x = 960, y, t, at = 0, size = 56, color = C.ice, left, font = HEAD, children}) => {
  const p = pop(t, at, {damping: 15, stiffness: 120, mass: 0.7});
  return <div style={{position: 'absolute', left: left ? x : x - 900, width: left ? undefined : 1800, top: y, textAlign: left ? 'left' : 'center', fontFamily: font, fontWeight: 700, fontSize: size, lineHeight: 1.12, color, textShadow: '0 4px 24px rgba(0,0,0,0.85)', opacity: ez(at, at + 0.25, t), transform: `translateY(${(1 - p) * 46}px)`}}>{children}</div>;
};
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} style={{position: 'absolute'}}>{children}</svg>;
const Box: React.FC<{x: number; y: number; w: number; h: number; t: number; at: number; color?: string; children?: React.ReactNode}> = ({x, y, w, h, t, at, color = C.teal, children}) => {
  const p = pop(t, at);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 30, background: 'rgba(10,22,48,0.82)', border: `3px solid ${color}`, boxShadow: '0 24px 60px rgba(0,0,0,0.5)', transform: `scale(${p})`, opacity: ez(at, at + 0.2, t), textAlign: 'center', fontFamily: HEAD, fontWeight: 700, color: C.ice}}>{children}</div>;
};
const Still: React.FC<{n: string; t: number; dim?: number}> = ({n, t, dim = 0.5}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <Img src={na(n)} style={{width: W, height: H, objectFit: 'cover', transform: `scale(${1.06 + t * 0.012})`}} />
    <AbsoluteFill style={{background: `rgba(4,9,22,${dim})`}} />
  </AbsoluteFill>
);

export const Big: React.FC<{t: number; top: string; big: string; img?: string; vid?: string; color?: string; size?: number}> = ({t, top, big, img, vid, color = C.amber, size = 190}) => (
  <AbsoluteFill>{vid ? <AbsoluteFill style={{background: '#000'}}><OffthreadVideo muted src={staticFile(`st07/clips/${vid}.mp4`)} style={{width: W, height: H, objectFit: 'cover', transform: `scale(${1.05 + t * 0.01})`}} /><AbsoluteFill style={{background: 'rgba(4,9,22,0.58)'}} /></AbsoluteFill> : img ? <Still n={img} t={t} dim={0.55} /> : <Bg t={t} />}
    <T y={300} t={t} at={0.05} size={60}>{top}</T>
    <T y={440} t={t} at={0.35} size={size} color={color}>{big}</T>
  </AbsoluteFill>
);

export const MetOffice: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Still n="iss_sunset" t={t} dim={0.45} />
    <Box x={260} y={230} w={1400} h={560} t={t} at={0.2} color={C.blue}>
      <div style={{marginTop: 46, fontSize: 42, color: C.blue}}>UK MET OFFICE · 10 December 2026</div>
      <div style={{marginTop: 40, fontSize: 78}}>Global temperature forecast for 2027</div>
      <div style={{marginTop: 46, fontSize: 92, color: C.amber, opacity: ez(3, 3.6, t)}}>“very likely” a new record</div>
    </Box>
  </AbsoluteFill>
);

export const Questions: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} />
    {['How hot is hot?', 'Why next year?', 'What should your family do?'].map((q, i) => (
      <Box key={q} x={360} y={190 + i * 220} w={1200} h={170} t={t} at={[0.05, 1.75, 3.0][i]} color={[C.amber, C.teal, C.red][i]}><div style={{fontSize: 64, lineHeight: '170px'}}>{q}</div></Box>
    ))}
  </AbsoluteFill>
);

const Y0 = 860, PER = 330;
export const Bars: React.FC<{t: number; next?: boolean}> = ({t, next = false}) => {
  const bar = (x: number, v: number, at: number, col: string, label: string, val: string) => {
    const h = v * PER * ez(at, at + 1.2, t);
    return (
      <React.Fragment key={label}>
        <div style={{position: 'absolute', left: x, top: Y0 - h, width: 260, height: h, background: col, borderRadius: '18px 18px 0 0'}} />
        <T x={x + 130} y={Y0 - h - 90} t={t} at={at + 0.9} size={64} color={col}>{val}</T>
        <T x={x + 130} y={Y0 + 20} t={t} at={at} size={38}>{label}</T>
      </React.Fragment>
    );
  };
  return (
    <AbsoluteFill><Bg t={t} />
      <T y={90} t={t} size={62}>Warmth above the late 1800s</T>
      <Svg><line x1={300} x2={1620} y1={Y0} y2={Y0} stroke={C.line} strokeWidth={4} /></Svg>
      <T x={520} y={Y0 - 80} t={t} at={0.3} size={44} color={C.dim}>0 °C</T>
      <T x={520} y={Y0 + 20} t={t} at={0.3} size={38} color={C.dim}>1850–1900</T>
      {bar(830, 1.55, next ? -2 : 1.2, C.amber, '2024 record', '1.55 °C')}
      {next && bar(1240, 1.7, 0.4, C.red, '2027 forecast', '1.70 °C')}
      {next && <T x={1680} y={360} t={t} at={2.2} size={36} color={C.dim}>range<br />1.58–1.82</T>}
    </AbsoluteFill>
  );
};

export const Tiny: React.FC<{t: number; avg?: boolean}> = ({t, avg = false}) => (
  <AbsoluteFill><Bg t={t} />
    <T y={130} t={t} size={70}>{avg ? 'Not one morning' : '1.7 degrees sounds tiny'}</T>
    <Box x={250} y={380} w={620} h={330} t={t} at={0.3} color={C.blue}><div style={{marginTop: 60, fontSize: 56}}>A cool morning</div><div style={{fontSize: 110, color: C.blue}}>18 °C</div></Box>
    <Box x={1050} y={380} w={620} h={330} t={t} at={1.3} color={C.amber}><div style={{marginTop: 60, fontSize: 56}}>A bit less cool</div><div style={{fontSize: 110, color: C.amber}}>19.7 °C</div></Box>
    {avg && <Svg><path d="M300 330 L1620 760 M1620 330 L300 760" stroke={C.red} strokeWidth={22} strokeLinecap="round" opacity={ez(0.8, 1.2, t)} /></Svg>}
  </AbsoluteFill>
);

export const Blanket: React.FC<{t: number; thick?: boolean; why?: boolean}> = ({t, thick = false, why = false}) => {
  const th = thick ? 70 + 90 * ez(0, 4, t) : 70;
  return (
    <AbsoluteFill><Bg t={t} />
      <Svg>
        <circle cx={220} cy={170} r={90} fill="#FFD05A" />
        <circle cx={960} cy={2350} r={1500} fill="#14406b" />
        <circle cx={960} cy={2350} r={1500} fill="none" stroke="#3f8f5f" strokeWidth={22} />
        <circle cx={960} cy={2350} r={1710} fill="none" stroke="#ff9a52" strokeWidth={th} opacity={0.35} />
        {[0, 1, 2, 3].map((i) => {
          const p = (t * 0.45 + i * 0.25) % 1;
          return <line key={'s' + i} x1={340 + i * 150 + p * 330} y1={200 + p * 610} x2={340 + i * 150 + p * 330 + 46} y2={200 + p * 610 + 85} stroke="#FFD05A" strokeWidth={12} strokeLinecap="round" />;
        })}
        {[0, 1, 2, 3].map((i) => {
          const p = (t * 0.4 + i * 0.25) % 1, up = p < 0.5 ? p * 2 : 2 - p * 2;
          const x = 1180 + i * 130 + p * 110;
          return <path key={'h' + i} d={`M${x} ${840 - up * 420} q24 -30 0 -60 q-24 -30 0 -60`} stroke={C.red} strokeWidth={12} fill="none" strokeLinecap="round" />;
        })}
        {Array.from({length: thick ? 26 : 12}).map((_, i) => {
          const a = -Math.PI / 2 + (random('a' + i) - 0.5) * 1.05, r = 1710 + (random('r' + i) - 0.5) * th * 0.8 + Math.sin(t * 2 + i) * 6;
          return <g key={i} transform={`translate(${960 + Math.cos(a) * r} ${2350 + Math.sin(a) * r})`} opacity={ez(0.1 + i * 0.08, 0.5 + i * 0.08, t)}><circle r={14} fill="#c9d4e8" /><circle cx={-24} r={11} fill={C.red} /><circle cx={24} r={11} fill={C.red} /></g>;
        })}
      </Svg>
      <T y={70} t={t} size={64} x={1150}>{why ? 'Coal, oil and gas made it thicker' : thick ? 'This is the main reason' : 'Heat gets in. Less gets out.'}</T>
      <T y={170} t={t} at={0.8} size={38} color={C.dim} x={1150}>carbon dioxide + methane</T>
    </AbsoluteFill>
  );
};

export const Anomaly: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} />
    <T y={120} t={t} size={60}>Key Pacific patch (Niño 3.4), December 2026</T>
    <T y={340} t={t} at={0.4} size={260} color={C.red}>+{(2.4 * ez(0.4, 2.2, t)).toFixed(1)} °C</T>
    <T y={700} t={t} at={2.2} size={56}>warmer than normal</T>
  </AbsoluteFill>
);

export const Since1950: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} />
    <T y={160} t={t} size={76}>Strongest since 1950</T>
    <T y={270} t={t} at={0.3} size={40} color={C.dim}>World Meteorological Organization</T>
    <Svg><line x1={260} x2={260 + 1400 * ez(0.5, 2.6, t)} y1={620} y2={620} stroke={C.teal} strokeWidth={10} />
      <circle cx={260} cy={620} r={22} fill={C.teal} />
      <circle cx={1660} cy={620} r={34 + Math.sin(t * 5) * 5} fill={C.red} opacity={ez(2.5, 2.8, t)} /></Svg>
    <T x={260} y={680} t={t} at={0.5} size={56}>1950</T>
    <T x={1660} y={680} t={t} at={2.5} size={56} color={C.red}>Now</T>
  </AbsoluteFill>
);

export const Lag: React.FC<{t: number}> = ({t}) => {
  const curve = (peak: number) => Array.from({length: 121}, (_, i) => `${i ? 'L' : 'M'}${220 + i * 12.4} ${820 - 430 * Math.exp(-Math.pow((i - peak) / 24, 2))}`).join(' ');
  const clip = 220 + 1500 * ez(0.3, 7, t, (x) => x);
  return (
    <AbsoluteFill><Bg t={t} />
      <T y={80} t={t} size={64}>The air takes time to catch up</T>
      <Svg>
        <defs><clipPath id="lag"><rect x={0} y={0} width={clip} height={1080} /></clipPath></defs>
        <line x1={220} x2={1720} y1={822} y2={822} stroke={C.line} strokeWidth={4} />
        <g clipPath="url(#lag)" fill="none" strokeWidth={14} strokeLinecap="round">
          <path d={curve(42)} stroke={C.blue} />
          <path d={curve(76)} stroke={C.amber} />
        </g>
      </Svg>
      <T x={741} y={300} t={t} at={2.6} size={46} color={C.blue}>Ocean peaks<br />this winter</T>
      <T x={1330} y={300} t={t} at={5} size={46} color={C.amber}>Air peaks<br />months later</T>
      <T y={185} t={t} at={9} size={46} color={C.teal}>This winter's El Niño heats 2027</T>
      <T x={430} y={850} t={t} at={0.3} size={36} color={C.dim}>late 2026</T>
      <T x={1520} y={850} t={t} at={0.3} size={36} color={C.dim}>2027</T>
    </AbsoluteFill>
  );
};

export const Stack: React.FC<{t: number; push?: boolean; high?: boolean}> = ({t, push = false, high = false}) => (
  <AbsoluteFill><Bg t={t} />
    <T y={90} t={t} size={60}>Why 2027 starts so high</T>
    <div style={{position: 'absolute', left: 700, top: 880 - 520 * ez(0, 1, t), width: 520, height: 520 * ez(0, 1, t), background: '#ff8a3d', borderRadius: 8}} />
    <T y={580} t={t} at={0.8} size={60} color="#1a0d05">The blanket<br />of gases</T>
    {(push || high) && <div style={{position: 'absolute', left: 700, top: 270, width: 520, height: 80, background: C.blue, borderRadius: 8, transform: `translateY(${high ? 0 : (1 - pop(t, 0.3)) * -200}px)`}} />}
    {(push || high) && <T x={1540} y={285} t={t} at={0.3} size={46} color={C.blue}>+ El Niño push</T>}
    {!push && !high && <T x={1540} y={285} t={t} at={1} size={46} color={C.dim}>Even without El Niño:<br />among the warmest</T>}
  </AbsoluteFill>
);

export const Fade: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} />
    <T y={140} t={t} size={70}>El Niño, the official outlook (IMD)</T>
    {['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((m, i) => (
      <React.Fragment key={m}>
        <div style={{position: 'absolute', left: 190 + i * 230, bottom: 340, width: 180, height: [360, 360, 300, 240, 180, 120, 24][i] * ez(0.3 + i * 0.35, 0.8 + i * 0.35, t), background: i < 6 ? C.red : C.green, borderRadius: '14px 14px 0 0', opacity: i < 6 ? 1 - i * 0.09 : 1}} />
        <T x={280 + i * 230} y={760} t={t} at={0.3 + i * 0.35} size={52}>{m}</T>
      </React.Fragment>
    ))}
    <T x={1660} y={620} t={t} at={2.8} size={44} color={C.green}>neutral</T>
  </AbsoluteFill>
);

export const Months: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Still n="delhi_heat" t={t} dim={0.62} />
    <T y={110} t={t} size={66}>March to May 2027: higher chance of</T>
    {['Heatwaves', 'Hot days', 'Hot, sticky days'].map((s, i) => (
      <Box key={s} x={200 + i * 520} y={420} w={480} h={230} t={t} at={1 + i * 1.3} color={[C.red, C.amber, C.teal][i]}><div style={{fontSize: 56, lineHeight: '230px'}}>{s}</div></Box>
    ))}
    <T x={1500} y={880} t={t} at={0.5} size={30} color={C.dim} font={BODY}>Image: NASA ECOSTRESS, Delhi region, 2022 heatwave</T>
  </AbsoluteFill>
);

export const Sweat: React.FC<{t: number; humid?: boolean}> = ({t, humid = false}) => (
  <AbsoluteFill><Bg t={t} />
    <T y={90} t={t} size={68}>{humid ? 'Humid air: sweat cannot dry' : 'Sweat dries and carries heat away'}</T>
    <Svg>
      <rect x={260} y={720} width={1400} height={170} rx={40} fill="#b9785a" />
      {Array.from({length: 9}).map((_, i) => {
        const p = (t * 0.5 + i * 0.137) % 1, x = 360 + i * 150;
        const y = humid ? 700 : 700 - p * 420;
        return <g key={i}>
          <path d={`M${x} ${y - 34} q28 36 0 54 q-28 -18 0 -54z`} fill="#7cc7ff" opacity={humid ? 1 : 1 - p} />
          {!humid && <path d={`M${x + 34} ${y} q18 -22 0 -44 q-18 -22 0 -44`} stroke={C.red} strokeWidth={9} fill="none" opacity={1 - p} />}
        </g>;
      })}
      {humid && Array.from({length: 70}).map((_, i) => <circle key={i} cx={200 + random('hx' + i) * 1520} cy={260 + random('hy' + i) * 380 + Math.sin(t + i) * 10} r={8} fill="#7cc7ff" opacity={0.35} />)}
    </Svg>
  </AbsoluteFill>
);

export const Compare: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} />
    <Box x={240} y={240} w={660} h={520} t={t} at={0.2} color={C.red}><div style={{marginTop: 70, fontSize: 64}}>Humid</div><div style={{fontSize: 180, color: C.red}}>38°C</div><div style={{fontSize: 46}}>often more dangerous</div></Box>
    <Box x={1020} y={240} w={660} h={520} t={t} at={2.6} color={C.amber}><div style={{marginTop: 70, fontSize: 64}}>Dry</div><div style={{fontSize: 180, color: C.amber}}>42°C</div><div style={{fontSize: 46}}>sweat still dries</div></Box>
  </AbsoluteFill>
);

export const April: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} />
    <T y={130} t={t} size={70}>A forecast is not a promise</T>
    <Box x={710} y={320} w={500} h={500} t={t} at={0.9} color={C.amber}>
      <div style={{background: C.amber, color: '#101828', fontSize: 70, padding: '24px 0', borderRadius: '26px 26px 0 0'}}>APRIL</div>
      <div style={{fontSize: 90, marginTop: 70}}>Update<br />due</div>
    </Box>
  </AbsoluteFill>
);

export const Limit: React.FC<{t: number; avg?: boolean}> = ({t, avg = false}) => {
  const v = [1.1, 1.2, 1.18, 1.3, 1.45, 1.55, 1.42, 1.5, 1.7];
  const x = (i: number) => 300 + i * 165, y = (n: number) => 900 - (n - 0.8) * 640;
  return (
    <AbsoluteFill><Bg t={t} />
      <T y={80} t={t} size={60}>{avg ? 'Paris limit: a many-year average' : 'One hot year is a warning light'}</T>
      <Svg>
        <line x1={260} x2={1660} y1={y(1.5)} y2={y(1.5)} stroke={C.red} strokeWidth={6} strokeDasharray="22 16" />
        {v.map((n, i) => <circle key={i} cx={x(i)} cy={y(n)} r={(i === 8 ? 26 : 16) * ez(i * 0.18, i * 0.18 + 0.3, t)} fill={i === 8 ? C.amber : C.blue} />)}
        {avg && <path d={`M300 ${y(1.12)} C 700 ${y(1.22)}, 1100 ${y(1.36)}, 1620 ${y(1.46)}`} stroke={C.teal} strokeWidth={14} fill="none" strokeDasharray={1500} strokeDashoffset={1500 * (1 - ez(1.2, 3, t))} />}
      </Svg>
      <T x={430} y={y(1.5) - 70} t={t} at={0.3} size={44} color={C.red}>1.5 °C</T>
      <T x={1620} y={y(1.7) - 90} t={t} at={1.5} size={42} color={C.amber}>2027</T>
      {avg && <T x={1250} y={y(1.2)} t={t} at={2.4} size={44} color={C.teal}>long-term average</T>}
      <T x={1700} y={960} t={t} size={28} color={C.dim} font={BODY}>illustrative</T>
    </AbsoluteFill>
  );
};

export const Tips: React.FC<{t: number; title: string; items: string[]; color?: string; n?: number}> = ({t, title, items, color = C.teal, n = 1}) => (
  <AbsoluteFill><Bg t={t} />
    <T y={110} t={t} size={72} color={color}>{title}</T>
    {items.map((s, i) => (
      <Box key={s} x={360} y={290 + i * 200} w={1200} h={160} t={t} at={0.3 + i * n} color={color}><div style={{fontSize: 56, lineHeight: '160px'}}>{s}</div></Box>
    ))}
  </AbsoluteFill>
);

export const Fan: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Bg t={t} />
    <Svg>
      <g transform={`translate(620 530) rotate(${t * 400 * ez(0, 2, t)})`}>
        {[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={-190} rx={70} ry={180} fill="#cfd9ee" transform={`rotate(${a})`} />)}
        <circle r={62} fill={C.teal} />
      </g>
    </Svg>
    <T x={1400} y={300} t={t} at={0.2} size={66}>Fans and coolers</T>
    <T x={1400} y={420} t={t} at={1.6} size={66} color={C.amber}>check them now,</T>
    <T x={1400} y={540} t={t} at={3} size={66}>not in mid-May</T>
  </AbsoluteFill>
);

export const Noon: React.FC<{t: number}> = ({t}) => {
  const pt = (h: number, r: number) => [620 + Math.cos(h / 12 * Math.PI * 2 - Math.PI / 2) * r, 540 + Math.sin(h / 12 * Math.PI * 2 - Math.PI / 2) * r];
  const end = 4 * ez(0.3, 2.3, t);
  const [ex, ey] = pt(end, 330);
  return (
    <AbsoluteFill><Bg t={t} />
      <Svg>
        <circle cx={620} cy={540} r={340} fill="rgba(255,255,255,0.06)" stroke={C.ice} strokeWidth={10} />
        <path d={`M620 540 L620 210 A330 330 0 0 1 ${ex} ${ey} Z`} fill="rgba(255,92,106,0.75)" />
        {Array.from({length: 12}).map((_, i) => { const [a, b] = pt(i, 290); return <text key={i} x={a} y={b + 16} fontSize={46} fill={C.ice} textAnchor="middle" fontFamily="sans-serif">{i || 12}</text>; })}
      </Svg>
      <T x={1400} y={360} t={t} at={0.3} size={90} color={C.red}>12 to 4</T>
      <T x={1400} y={520} t={t} at={1.2} size={60}>Stay out of<br />strong sun</T>
    </AbsoluteFill>
  );
};

export const Recap: React.FC<{t: number; india?: boolean}> = ({t, india = false}) => (
  <AbsoluteFill><Still n={india ? 'iss_delhi' : 'iss_sunset'} t={t + 4} dim={0.66} />
    <T y={120} t={t} size={70}>{india ? 'India, 2027' : '2027: very likely the hottest year'}</T>
    {(india ? ['Prepare for a harsh spring', 'Good reason to hope for rain'] : ['A thicker blanket of gases', '+ a strong El Niño push']).map((s, i) => (
      <Box key={s} x={360} y={330 + i * 230} w={1200} h={180} t={t} at={0.6 + i * (india ? 2 : 3)} color={i ? C.teal : C.amber}><div style={{fontSize: 62, lineHeight: '180px'}}>{s}</div></Box>
    ))}
  </AbsoluteFill>
);

export const Follow: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill><Still n="delhi_night" t={t} dim={0.55} />
    <T y={220} t={t} at={0.1} size={80}>Save this video for March</T>
    <T y={420} t={t} at={1.3} size={72} color={C.amber}>Share it with someone who works in the sun</T>
    <T y={640} t={t} at={2.8} size={110} color={C.teal}>Follow Science Today</T>
  </AbsoluteFill>
);
