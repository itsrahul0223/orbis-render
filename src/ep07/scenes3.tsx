import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Bg, Earth, Sat, Missile, Trail, Title, Chip, Stamp, Counter, Card, Src, C, SERIF, SANS, ease, clamp, useL, mix, rng} from './kit7';

// CH6 Russia nuclear satellite claim
export const Ch6A: React.FC = () => {
  const s = useL();
  return (
    <AbsoluteFill><Bg tone="red" /><Earth cy={1750} R={1100} glow="#ff6a5a" />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <circle cx={960} cy={1750} r={1200} fill="none" stroke={C.red} strokeOpacity={0.35} strokeDasharray="6 14" />
        {(() => { const a = s * 0.12 - 1.95; const x = 960 + Math.cos(a) * 1200, y = 1750 + Math.sin(a) * 1200; return <g><Sat x={x} y={y} s={0.7} glow={C.red} /><g transform={`translate(${x + 80},${y - 50})`}><circle r={26} fill="#ffd54a" /><path d="M0 0 L0 -14 M0 0 L12 7 M0 0 L-12 7" stroke="#2a1c08" strokeWidth={5} strokeLinecap="round" /></g></g>; })()}
      </svg>
      <Card x={120} y={110} w={800} h={290} t0={0.8} c={C.red}><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: C.red}}>US DEFENSE INTELLIGENCE AGENCY CLAIM</div><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 60, color: C.ice, marginTop: 12, lineHeight: 1.1}}>Russia is developing a satellite meant to carry a nuclear weapon</div></Card>
      <Stamp x={120} y={450} t="Allegation" c={C.amber} t0={3.2} />
      <Chip x={120} y={640} t="Cosmos 2553 · odd orbit · Moscow: radiation test" c={C.cyan} t0={7} size={26} />
    </AbsoluteFill>
  );
};
export const Ch6B: React.FC = () => {
  const s = useL();
  return (
    <AbsoluteFill><Bg /><Title k="Treat with care" t="Not proven in public" x={120} y={110} w={1200} size={104} />
      <Card x={120} y={440} w={780} h={250} t0={0.8} c={C.amber}><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: C.amber}}>"LAUNCH DATE" ON WEBSITES</div><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 60, color: C.ice, marginTop: 12}}>Only press talk</div></Card>
      <Card x={1020} y={440} w={780} h={250} t0={2} c={C.green}><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: C.green}}>OUTER SPACE TREATY, 1967</div><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 60, color: C.ice, marginTop: 12}}>Bans nuclear weapons in orbit</div></Card>
      <Src t="Source: DIA 'Challenges to Security in Space 2026'; Outer Space Treaty" />
    </AbsoluteFill>
  );
};
// CH7 Starfish Prime
export const Ch7A: React.FC = () => {
  const s = useL(); const up = ease(1, 7, s, Easing.in(Easing.quad)); const boom = ease(7, 10, s);
  return (
    <AbsoluteFill><Bg /><Earth cy={2230} R={1500} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <defs><radialGradient id="fl"><stop offset="0" stopColor="#fff" /><stop offset="0.25" stopColor="#ffe9a0" /><stop offset="0.6" stopColor="#ff9a3a" stopOpacity="0.5" /><stop offset="1" stopColor="#ff5a2a" stopOpacity="0" /></radialGradient></defs>
        <ellipse cx={420} cy={738} rx={120} ry={20} fill="#1e5a3a" /><text x={420} y={800} textAnchor="middle" fill={C.cyan} fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={4}>JOHNSTON ATOLL</text>
        <line x1={1160} y1={330} x2={1260} y2={330} stroke={C.line} /><text x={1280} y={338} fill={C.dim} fontFamily={SANS} fontWeight={600} fontSize={32}>400 km up</text>
        <Trail pts={[[420, 730], [mix(420, 1000, up), mix(730, 330, up)]]} w={7} />
        {up < 1 && <Missile x={mix(420, 1000, up)} y={mix(730, 330, up)} s={0.8} rot={mix(10, 62, up) * 0.45} />}
        {boom > 0 && <><circle cx={1000} cy={330} r={30 + 640 * boom} fill="url(#fl)" opacity={1 - boom * 0.55} /><circle cx={1000} cy={330} r={40 + 900 * boom} fill="none" stroke="#fff" strokeWidth={5} strokeOpacity={0.6 * (1 - boom)} /></>}
      </svg>
      <Title k="9 July 1962 · Starfish Prime" t="America tests it for real" x={120} y={90} w={1100} size={86} />
      <Chip x={120} y={870} t="1.4 megaton nuclear bomb, exploded in space" c={C.amber} t0={7.5} size={34} />
    </AbsoluteFill>
  );
};
export const Ch7B: React.FC = () => {
  const s = useL(); const lights = Array.from({length: 22}, (_, i) => i);
  const aur = ease(0, 3, s) * (1 - ease(8, 12, s) * 0.5);
  return (
    <AbsoluteFill><Bg />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <defs><linearGradient id="au" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff3a5a" stopOpacity="0" /><stop offset="0.6" stopColor="#ff5a3a" stopOpacity="0.5" /><stop offset="1" stopColor="#ffb347" stopOpacity="0" /></linearGradient></defs>
        <rect x={0} y={0} width={1920} height={760} fill="url(#au)" opacity={aur * 0.7} />
        <circle cx={960} cy={-340} r={380 + 900 * ease(0, 5, s)} fill="none" stroke={C.amber} strokeWidth={5} strokeOpacity={0.6 * (1 - ease(0, 6, s))} />
        <path d="M0 800 L0 740 L120 740 L120 700 L220 700 L220 760 L330 760 L330 690 L450 690 L450 750 L600 750 L600 720 L720 720 L720 770 L900 770 L900 710 L1020 710 L1020 760 L1200 760 L1200 700 L1330 700 L1330 750 L1500 750 L1500 720 L1650 720 L1650 770 L1920 770 L1920 1080 L0 1080Z" fill="#04101f" />
        {lights.map((i) => { const x = 60 + i * 86; const off = ease(3 + (i % 9) * 0.14, 3.4 + (i % 9) * 0.14, s); return <g key={i}><line x1={x} y1={800} x2={x} y2={900} stroke="#3b4a66" strokeWidth={5} /><circle cx={x} cy={895} r={14} fill={off > 0.5 ? '#2c3447' : '#ffd54a'} />{off < 0.5 && <path d={`M${x - 60} 1000 L${x - 10} 900 L${x + 10} 900 L${x + 60} 1000Z`} fill="#ffd54a" opacity={0.14} />}</g>; })}
      </svg>
      <Title k="Hawaii, far away" t="About 300 streetlights go dark" x={120} y={90} w={1300} size={96} />
      <Chip x={120} y={420} t="Alarms ring" c={C.amber} t0={4.5} /><Chip x={120} y={530} t="Phone link between islands fails" c={C.red} t0={6.2} />
      <Src t="Source: Starfish Prime test records (US, 1962)" />
    </AbsoluteFill>
  );
};
export const Ch7C: React.FC = () => {
  const s = useL(); const sats = [{n: 'TRAAC', t: 1.5}, {n: 'TRANSIT 4B', t: 2.5}, {n: 'TELSTAR 1', t: 5}, {n: 'ARIEL 1', t: 6.5}];
  return (
    <AbsoluteFill><Bg tone="amber" /><Earth cy={1650} R={1100} glow="#ffb347" />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <ellipse cx={960} cy={560} rx={900} ry={300} fill="#ff9a3a" opacity={0.08 + 0.05 * Math.sin(s * 2)} />
        <ellipse cx={960} cy={560} rx={620} ry={190} fill="#ffd54a" opacity={0.07} />
        {sats.map((q, i) => { const x = 320 + i * 400, y = 420 + (i % 2) * 90; const dead = ease(q.t, q.t + 0.5, s); return <g key={i} opacity={mix(1, 0.4, dead)}><Sat x={x} y={y} s={0.5} glow={dead > 0.5 ? C.red : C.blue} />{dead > 0.5 && <><line x1={x - 60} y1={y - 40} x2={x + 60} y2={y + 40} stroke={C.red} strokeWidth={7} /><line x1={x + 60} y1={y - 40} x2={x - 60} y2={y + 40} stroke={C.red} strokeWidth={7} /></>}<text x={x} y={y + 90} textAnchor="middle" fill={dead > 0.5 ? C.red : C.ice} fontFamily={SANS} fontWeight={700} fontSize={22} letterSpacing={3}>{q.n}</text></g>; })}
      </svg>
      <Title k="Radiation belts filled with fast electrons" t="Satellites fail one by one" x={120} y={90} w={1500} size={80} />
      <Chip x={120} y={800} t="Some radiation stayed for years" c={C.amber} t0={8} />
    </AbsoluteFill>
  );
};
export const Ch7D: React.FC = () => {
  const s = useL(); const r = rng(77); const total = 420; const n = Math.round(150 + (total - 150) * ease(0.3, 6, s));
  const dots = Array.from({length: total}, (_, i) => ({a: r() * 6.28, sh: 0.55 + r() * 0.75, sp: 0.02 + r() * 0.05}));
  return (
    <AbsoluteFill><Bg /><Earth cy={1250} R={560} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>{dots.slice(0, n).map((d, i) => { const a = Math.PI + (((d.a + s * d.sp) % 6.28) / 6.28) * Math.PI; const R = 560 * (1.05 + d.sh * 0.5); return <circle key={i} cx={960 + Math.cos(a) * R * 1.5} cy={1250 + Math.sin(a) * R * 0.95} r={5.5} fill={C.cyan} opacity={0.9} style={{filter: 'drop-shadow(0 0 6px #4fd8ff)'}} />; })}</svg>
      <Title k="1962 vs today" t="A few satellites then. Thousands now." x={120} y={90} w={1100} size={84} />
      <Chip x={1180} y={420} t="Phones · payments · weather · maps" c={C.cyan} t0={4} size={32} w={640} />
      <Chip x={120} y={820} t="Test ban treaty 1963 · Outer Space Treaty 1967" c={C.green} t0={9} size={32} />
    </AbsoluteFill>
  );
};
// CH8 debris
export const Ch8A: React.FC = () => {
  const s = useL(); const hit = ease(4, 4.4, s); const fall = ease(4.4, 12, s);
  const r = rng(31); const bits = Array.from({length: 40}, () => ({a: r() * 6.28, v: 40 + r() * 140}));
  return (
    <AbsoluteFill><Bg /><Earth cy={1750} R={1100} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <circle cx={960} cy={1750} r={1180} fill="none" stroke={C.green} strokeOpacity={0.5} strokeDasharray="4 12" /><text x={1500} y={640} fill={C.green} fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={3}>283 KM</text>
        {hit < 0.5 && <Sat x={mix(300, 1000, ease(0, 4, s))} y={mix(620, 580, ease(0, 4, s))} s={0.5} />}
        {hit > 0.5 && bits.map((b, i) => <circle key={i} cx={1000 + Math.cos(b.a) * b.v * hit * 3 + 10 * fall * b.v / 40} cy={580 + Math.sin(b.a) * b.v * hit * 3 + 420 * fall * (b.v / 180)} r={3} fill={C.amber} opacity={1 - fall} />)}
      </svg>
      <Title k="India, Mission Shakti, 2019" t="Low orbit: the pieces fell back" x={120} y={90} w={1300} size={78} />
      <Chip x={120} y={860} t="About 50 pieces tracked · last one burned up in 2022" c={C.green} t0={7} size={26} />
    </AbsoluteFill>
  );
};
export const Ch8B: React.FC = () => {
  const s = useL(); const r = rng(41); const bits = Array.from({length: 320}, () => ({a: r() * 6.28, rr: 0.85 + r() * 0.5, sp: 0.04 + r() * 0.14}));
  return (
    <AbsoluteFill><Bg tone="red" /><Earth cy={1750} R={1000} glow="#ff6a5a" />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {bits.map((b, i) => { const a = b.a + s * b.sp; const R = 1000 * 1.5 * b.rr; return <circle key={i} cx={960 + Math.cos(a) * R} cy={1750 + Math.sin(a) * R * 0.95} r={3.5} fill={C.red} opacity={0.85} />; })}
      </svg>
      <Title k="Higher orbit" t="Debris stays for decades. Faster than a bullet." x={120} y={90} w={1500} size={80} />
      <Chip x={120} y={760} t="A 'successful' test can hurt every country's satellites, including ours" c={C.amber} t0={5} size={26} />
    </AbsoluteFill>
  );
};
// CH9 myth vs fact
export const Ch9: React.FC<{items: [string, string][]}> = ({items}) => {
  const s = useL();
  return (
    <AbsoluteFill><Bg /><Title k="Myth versus fact" t="Sort the claims" x={120} y={60} w={1200} size={80} />
      {items.map(([m, f], i) => {
        const t0 = 1 + i * 7; const p = ease(t0, t0 + 0.6, s); const flip = ease(t0 + 3.4, t0 + 4.0, s); const fact = flip > 0.5;
        return <div key={i} style={{position: 'absolute', left: 120 + (i % 2) * 880, top: 300 + Math.floor(i / 2) * 340, width: 800, height: 300, opacity: p, borderRadius: 24, border: `3px solid ${fact ? C.green : C.red}`, background: 'rgba(10,22,48,.88)', padding: 32, boxSizing: 'border-box', boxShadow: `0 0 50px ${(fact ? C.green : C.red)}44`, transform: `scaleY(${Math.abs(1 - 2 * Math.min(flip, 1)) < 0.001 ? 0.02 : 1})`}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, letterSpacing: 8, color: fact ? C.green : C.red}}>{fact ? 'FACT' : 'MYTH'}</div>
          <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 48, color: C.ice, marginTop: 14, lineHeight: 1.12}}>{fact ? f : m}</div>
        </div>;
      })}
    </AbsoluteFill>
  );
};
