import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {geoOrthographic, geoPath, geoGraticule10} from 'd3-geo';
import {feature} from 'topojson-client';
import {Stage, ease, EO, EIO, GOLD, GOLD2, RED, GREEN, ICE, WHITE, NAVY, HG, BD, MN, IS, TN, Count, rnd, FPS} from './theme';
import {Ingot, IngotStack, Panel, LineChart, denseSeries, mapXY, Flag, Bars, BigStat, Chip, Kinetic, Source, Icon, Pt} from './parts';
import {SP, ClipBG, Lower} from './base';
const world = require('world-atlas/countries-110m.json');
const COUNTRIES: any = feature(world, world.objects.countries);

export const Greenland: React.FC<SP> = ({t, c}) => {
  const rot = [40 - t * 2.2, -62 + Math.min(t, 3) * 1.2];
  const proj = geoOrthographic().translate([1000, 560]).scale(430).rotate(rot as any).clipAngle(90);
  const path = geoPath(proj);
  const gl = COUNTRIES.features.find((f: any) => String(f.id) === '304');
  const k = c('greenland');
  return (
    <Stage>
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <defs><radialGradient id="gb" cx="40%" cy="35%"><stop offset="0" stopColor="#1c3a63" /><stop offset="1" stopColor="#0a1a30" /></radialGradient></defs>
        <circle cx="1000" cy="560" r="445" fill="rgba(80,140,255,.10)" />
        <circle cx="1000" cy="560" r="430" fill="url(#gb)" stroke="rgba(160,200,255,.4)" strokeWidth="2" />
        <path d={path(geoGraticule10() as any) || ''} fill="none" stroke="rgba(255,255,255,.08)" />
        {COUNTRIES.features.map((f: any, i: number) => f.id !== gl.id && <path key={i} d={path(f) || ''} fill="#24415f" stroke="rgba(255,255,255,.2)" strokeWidth="1" />)}
        <path d={path(gl) || ''} fill={GOLD} fillOpacity={0.25 + 0.5 * ease(k - 0.3, k + 0.6, t)} stroke={GOLD} strokeWidth="3" style={{filter: `drop-shadow(0 0 ${20 * ease(k - 0.3, k + 0.6, t)}px ${GOLD})`}} />
      </svg>
      <Flag x={1090} y={400} label="GREENLAND" sub="dispute" t={t - k} color={GOLD} w={300} />
      <div style={{position: 'absolute', left: 140, top: 340, transform: `rotate(-6deg) scale(${0.7 + 0.3 * ease(0.2, 0.6, t, EO)})`, opacity: ease(0.2, 0.5, t), border: `6px solid ${RED}`, color: RED, fontFamily: HG, fontWeight: 800, fontSize: 96, padding: '12px 36px', borderRadius: 14, letterSpacing: 6}}>TARIFFS</div>
      <Kinetic t={t} x={140} y={560} size={60} maxW={560} words={[{w: 'doubt', at: 1.4, color: RED}, {w: 'got', at: 1.6}, {w: 'louder', at: c('louder'), color: GOLD}]} />
    </Stage>
  );
};

export const Etf: React.FC<SP> = ({t, c}) => {
  const k = c('211');
  return (
    <Stage tone="warm">
      <Chip x={150} y={190} text="GOLD ETFs · Q3 2026" t={ease(0, 1, t)} />
      <BigStat x={120} y={300} value={<>+<Count to={211} start={k - 0.2} dur={1.8} /></>} unit="tonnes" label="flowed into gold funds in one quarter" t={t - 0.1} size={300} w={1000} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <rect x="1250" y="500" width="520" height="380" rx="26" fill="rgba(20,32,54,.9)" stroke={GOLD} strokeWidth="3" />
        <text x="1510" y="560" textAnchor="middle" fontFamily={MN} fontWeight="700" fontSize="34" fill={GOLD}>GOLD ETF</text>
        {[0, 1, 2, 3, 4, 5].map((i) => { const st = 0.5 + i * 0.55, p = ease(st, st + 0.9, t, EO); return <Ingot key={i} id={`et${i}`} w={150} x={1150 + (i % 3) * 190 + (1 - p) * -700} y={620 + Math.floor(i / 3) * 70 - (1 - p) * 300} op={p > 0 ? 1 : 0} shine={((t * 0.7 + i * 0.2) % 3) - 0.8} />; })}
      </svg>
    </Stage>
  );
};

export const Record: React.FC<SP> = ({t, c}) => {
  const p = ease(0.2, 3.0, t, EIO);
  return (
    <Stage tone="warm">
      <Chip x={150} y={190} text="ETF HOLDINGS · ALL-TIME HIGH" t={ease(0, 1, t)} />
      <div style={{position: 'absolute', left: 160, top: 420, width: 1600, height: 90, borderRadius: 45, background: 'rgba(255,255,255,.08)', border: '2px solid rgba(255,255,255,.2)', overflow: 'hidden'}}>
        <div style={{width: `${p * 96}%`, height: '100%', background: `linear-gradient(90deg, ${GOLD3()}, ${GOLD})`, boxShadow: `0 0 60px ${GOLD}`}} />
      </div>
      <BigStat x={160} y={580} value={<><Count to={4256} start={0.2} dur={2.8} /></>} unit="tonnes held" label="a record for gold funds" t={t} size={220} w={1500} />
      <Chip x={1380} y={310} text="★ RECORD" t={t - 3.0} size={38} />
    </Stage>
  );
};
const GOLD3 = () => '#8A6A1C';

export const West500: React.FC<SP> = ({t, c}) => {
  const k = c('500');
  return (
    <Stage>
      <Chip x={150} y={190} text="WESTERN FUNDS · START OF 2025 → JAN 2026" t={ease(0, 1, t)} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 10}).map((_, i) => { const p = ease(k - 0.3 + i * 0.22, k + 0.3 + i * 0.22, t, EO); return <Ingot key={i} id={`w5${i}`} w={140} x={160 + (i % 5) * 190 + (1 - p) * 400} y={470 + Math.floor(i / 5) * 140 - (1 - p) * 200} op={p} shine={((t * 0.7 + i * 0.15) % 3) - 0.8} />; })}
      </svg>
      <BigStat x={1130} y={380} value={<>+<Count to={500} start={k - 0.2} dur={1.8} /></>} unit="t" label="added by Western funds (Goldman Sachs)" t={t} size={210} w={700} />
      <Source text="Each ingot icon = 50 tonnes · Goldman Sachs" t={t} />
    </Stage>
  );
};

// crowd of faceless dots rushing toward a golden core (FOMO), pure code
export const Fomo: React.FC<SP> = ({t, c}) => {
  const k = c('fear');
  return (
    <Stage tone="warm">
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <defs><radialGradient id="cg"><stop offset="0" stopColor="#FFE9A0" /><stop offset="0.35" stopColor={GOLD} stopOpacity=".6" /><stop offset="1" stopColor={GOLD} stopOpacity="0" /></radialGradient></defs>
        <circle cx="1080" cy="560" r={160 + 40 * Math.sin(t * 3)} fill="url(#cg)" />
        {Array.from({length: 150}).map((_, i) => {
          const ang = rnd(i) * Math.PI * 2, r0 = 380 + rnd(i + 1) * 650, sp = 0.18 + rnd(i + 2) * 0.22; const ph = ((t * sp + rnd(i + 3)) % 1);
          const r = r0 * (1 - ph) + 30, x = 1080 + Math.cos(ang + ph * 1.4) * r * 1.4, y = 560 + Math.sin(ang + ph * 1.4) * r * 0.78;
          return <g key={i} opacity={Math.min(1, ph * 6) * (1 - ph * 0.3)}><circle cx={x} cy={y} r={7} fill={WHITE} /><rect x={x - 3} y={y + 6} width="6" height="14" rx="3" fill={WHITE} /><rect x={x + 6} y={y - 2} width="5" height="8" rx="1" fill={GOLD} opacity=".9" /></g>;
        })}
      </svg>
      <Kinetic t={t} x={120} y={230} size={96} maxW={900} words={[{w: 'Fear', at: k, color: RED}, {w: 'of', at: k + 0.2}, {w: 'missing', at: k + 0.35}, {w: 'out', at: k + 0.5}]} />
      <Chip x={120} y={500} text="FOMO" t={t - k - 0.6} color={RED} size={44} />
    </Stage>
  );
};

export const Loop: React.FC<SP & {part: 1 | 2}> = ({t, c, part}) => {
  const labels = ['PRICE JUMPS', 'FEAR OF MISSING OUT', 'MORE BUYERS'];
  const end = part === 2 ? c('until it does not') : 99; const crack = ease(end, end + 0.6, t);
  const rot = (t * 40) % 360;
  return (
    <Stage tone={crack > 0 ? 'red' : 'warm'}>
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx="960" cy="590" r="300" fill="none" stroke={crack > 0.3 ? RED : GOLD} strokeWidth="6" strokeDasharray="30 18" strokeDashoffset={-rot * 3} opacity={1 - crack * 0.5} />
        {[0, 1, 2].map((i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 3; const on = ease(0.3 + i * 0.9, 0.8 + i * 0.9, t); return <g key={i} opacity={on}><circle cx={960 + Math.cos(a) * 300} cy={590 + Math.sin(a) * 300} r="22" fill={GOLD} /></g>; })}
        <circle cx="960" cy="590" r={90 + 70 * ease(0, 6, t) * (1 - crack)} fill={GOLD} opacity=".25" />
        <g transform={`translate(960 590) scale(${1 + 0.5 * (1 - crack)})`}><circle r="60" fill={GOLD} stroke="#fff" strokeWidth="3" /><text textAnchor="middle" y="16" fontFamily={HG} fontWeight="800" fontSize="46" fill="#5a4210">$</text></g>
      </svg>
      {labels.map((l, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 3; const on = ease(0.3 + i * 0.9, 0.8 + i * 0.9, t); return <div key={i} style={{position: 'absolute', left: 960 + Math.cos(a) * 300, top: 590 + Math.sin(a) * 300 + (i === 0 ? -80 : 50), transform: 'translateX(-50%)', opacity: on, fontFamily: MN, fontWeight: 700, fontSize: 30, color: WHITE, whiteSpace: 'nowrap', background: 'rgba(8,14,24,.85)', padding: '8px 18px', borderRadius: 12, border: `1.5px solid ${GOLD}`}}>{l}</div>; })}
      {crack > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 880, textAlign: 'center', fontFamily: HG, fontWeight: 800, fontSize: 84, color: RED, opacity: crack}}>…until it does not.</div>}
    </Stage>
  );
};

export const Back: React.FC<SP> = ({t, d, c}) => (
  <AbsoluteFill>
    <ClipBG file="c5.mp4" t={t} d={d} dim={0.2} side="left" />
    <Lower text="Who stepped back?" sub="Jewelry is the biggest everyday use of gold" t={t} at={0.3} y={780} />
  </AbsoluteFill>
);

export const Jew: React.FC<SP> = ({t, c}) => {
  const k = c('17'); const p = ease(k - 0.2, k + 1.2, t, EO);
  return (
    <Stage tone="red">
      <Chip x={150} y={190} text="JEWELRY DEMAND · Q3" t={ease(0, 1, t)} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <rect x="200" y="420" width="400" height="460" rx="14" fill="rgba(242,193,78,.18)" stroke={GOLD} strokeDasharray="10 8" strokeWidth="3" />
        <rect x="200" y={420 + 460 * 0.17 * p} width="400" height={460 * (1 - 0.17 * p)} rx="14" fill={`url(#jg)`} style={{filter: `drop-shadow(0 0 30px ${GOLD}66)`}} />
        <defs><linearGradient id="jg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={GOLD} /><stop offset="1" stopColor={GOLD2} /></linearGradient></defs>
      </svg>
      <div style={{position: 'absolute', left: 230, top: 520}}><Icon k="ring" size={140} color="#6b4a08" /></div>
      <BigStat x={720} y={360} value={<>−<Count to={17} start={k - 0.2} dur={1.2} />%</>} label="jewelry demand, year on year" t={t} size={300} color={RED} w={1000} />
      <BigStat x={720} y={720} value={<><Count to={313} start={k + 0.6} dur={1.2} /></>} unit="tonnes" label="" t={t - k - 0.4} size={120} color={WHITE} w={800} />
    </Stage>
  );
};
export const Jew2: React.FC<SP> = ({t, c}) => (
  <Stage tone="red">
    <div style={{position: 'absolute', left: 140, top: 250, transform: `rotate(-3deg) scale(${0.7 + 0.3 * ease(c('weakest') - 0.1, c('weakest') + 0.4, t, EO)})`, opacity: ease(c('weakest') - 0.1, c('weakest') + 0.3, t), border: `7px solid ${RED}`, color: RED, fontFamily: HG, fontWeight: 800, fontSize: 130, padding: '20px 50px', borderRadius: 18, lineHeight: 1}}>WEAKEST<br />Q3 ON RECORD</div>
    <Kinetic t={t} x={140} y={700} size={60} maxW={1500} words={[{w: 'the', at: 0.3}, {w: 'World', at: 0.5}, {w: 'Gold', at: 0.7}, {w: 'Council’s', at: 0.9}, {w: 'data', at: 1.1}, {w: 'goes', at: 1.3}, {w: 'back', at: 1.5, color: GOLD}, {w: 'years', at: 1.7, color: GOLD}]} />
    <svg width="700" height="300" style={{position: 'absolute', left: 1100, top: 480}}><polyline points="0,40 120,70 240,110 360,150 480,190 600,240" fill="none" stroke={RED} strokeWidth="10" strokeLinecap="round" strokeDasharray="800" strokeDashoffset={800 * (1 - ease(0.4, 2.8, t))} /></svg>
  </Stage>
);

export const BarCoin: React.FC<SP> = ({t, c}) => {
  const k = c('19%');
  return (
    <Stage tone="red">
      <Chip x={150} y={190} text="BARS AND COINS · Q3" t={ease(0, 1, t)} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 1, 2, 3, 4].map((i) => { const x = 220 + i * 190, off = ease(k + i * 0.18, k + 0.4 + i * 0.18, t), y = 560 - off * 0; return <g key={i} opacity={1 - off * 0.55}><circle cx={x + 70} cy={y} r="70" fill={off > 0.5 ? '#555' : GOLD} stroke="#fff" strokeOpacity=".5" strokeWidth="3" /><circle cx={x + 70} cy={y} r="48" fill="none" stroke="rgba(0,0,0,.3)" strokeWidth="4" /><g transform={`translate(${x + 20} ${y + 90})`} opacity={off}><rect width="100" height="46" rx="8" fill={RED} /><text x="50" y="33" textAnchor="middle" fontFamily={MN} fontWeight="700" fontSize="26" fill="#fff">$$$</text></g></g>; })}
      </svg>
      <BigStat x={1180} y={360} value={<>−<Count to={19} start={k - 0.1} dur={1.0} />%</>} label="bars and coins: ordinary buyers priced out" t={t} size={250} color={RED} w={640} />
    </Stage>
  );
};

export const Total: React.FC<SP> = ({t, c}) => {
  const k = c('at 1');
  return (
    <Stage>
      <Chip x={150} y={190} text="TOTAL GOLD DEMAND · Q3" t={ease(0, 1, t)} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <line x1="160" y1="640" x2="1760" y2="640" stroke="rgba(255,255,255,.2)" strokeDasharray="6 10" />
        <polyline points="160,626 520,616 880,634 1240,622 1600,640 1760,644" fill="none" stroke={ICE} strokeWidth="9" strokeLinecap="round" strokeDasharray="1800" strokeDashoffset={1800 * (1 - ease(0.2, 2.6, t))} />
      </svg>
      <BigStat x={160} y={250} value={<><Count to={1369} start={k - 0.2} dur={1.6} /></>} unit="tonnes" label="" t={t} size={190} color={WHITE} w={1100} />
      <Chip x={160} y={760} text="ALMOST FLAT · −1%" t={t - c('flat')} color={ICE} size={46} />
    </Stage>
  );
};

export const Value: React.FC<SP> = ({t, c}) => {
  const k = c('22');
  return (
    <Stage tone="warm">
      <Chip x={150} y={190} text="SAME GOLD, HIGHER PRICE" t={ease(0, 1, t)} />
      <Bars x={140} y={250} w={860} h={760} t={t} max={130} bw={190} items={[{label: 'TONNES', v: 99, shown: '−1%', color: ICE, at: 0.2}, {label: 'VALUE', v: 122, shown: '+22%', color: GOLD, at: k - 0.3}]} />
      <BigStat x={1100} y={400} value={<>$<Count to={188} start={k} dur={1.6} />B</>} label="value of Q3 demand" t={t - k + 0.4} size={220} w={760} />
    </Stage>
  );
};

export const Tech: React.FC<SP> = ({t, c}) => {
  const k = c('85');
  const traces = ['M960 540 H720 V380 H520', 'M960 540 H1200 V380 H1400', 'M960 600 V780 H760', 'M1020 600 V800 H1300 V900', 'M900 540 V300 H1100'];
  return (
    <Stage>
      <Chip x={150} y={190} text="TECH DEMAND · Q3" t={ease(0, 1, t)} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        {traces.map((d, i) => <path key={i} d={d} fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" strokeDasharray="900" strokeDashoffset={900 * (1 - ease(0.3 + i * 0.35, 1.6 + i * 0.35, t))} style={{filter: `drop-shadow(0 0 8px ${GOLD})`}} />)}
        <rect x="860" y="460" width="200" height="200" rx="16" fill="#101d33" stroke={GOLD} strokeWidth="4" />
        <rect x="900" y="500" width="120" height="120" rx="8" fill={GOLD} opacity=".25" />
        <text x="960" y="575" textAnchor="middle" fontFamily={MN} fontWeight="700" fontSize="34" fill={GOLD}>Au</text>
      </svg>
      <BigStat x={1230} y={280} value={<>+<Count to={3} start={k} dur={0.8} />%</>} label="" t={t - k + 0.4} size={170} w={500} />
      <BigStat x={1230} y={470} value={<><Count to={85} start={k} dur={1.2} /></>} unit="t" label="highest in almost five years" t={t - k + 0.4} size={140} color={WHITE} w={560} />
    </Stage>
  );
};

export const Slice: React.FC<SP> = ({t, c}) => {
  const R = 250, C2 = 2 * Math.PI * R, share = 85 / 1369; const p = ease(0.3, 2.2, t, EO);
  return (
    <Stage>
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <g transform="rotate(-90 640 580)">
          <circle cx="640" cy="580" r={R} fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="80" />
          <circle cx="640" cy="580" r={R} fill="none" stroke={GOLD} strokeWidth="92" strokeDasharray={`${C2 * share * p} ${C2}`} style={{filter: `drop-shadow(0 0 20px ${GOLD})`}} />
        </g>
        <text x="640" y="610" textAnchor="middle" fontFamily={HG} fontWeight="800" fontSize="120" fill={WHITE}>≈6%</text>
      </svg>
      <Kinetic t={t} x={1000} y={300} size={80} maxW={820} words={[{w: 'Small', at: c('small slice')}, {w: 'slice', at: c('slice')}, {w: 'of', at: c('of the')}, {w: 'the', at: c('the whole')}, {w: 'whole', at: c('whole market'), color: GOLD}, {w: 'market.', at: c('market'), color: GOLD}]} />
      <div style={{position: 'absolute', left: 1000, top: 620, fontFamily: BD, fontWeight: 500, fontSize: 30, color: ICE, width: 760, opacity: ease(2, 2.6, t)}}>85 t of 1,369 t total demand (our arithmetic from World Gold Council figures)</div>
      <Chip x={1000} y={760} text="CANNOT CARRY THE PRICE ALONE" t={t - c('cannot')} color={RED} size={30} />
    </Stage>
  );
};

export const Thin1: React.FC<SP> = ({t, c}) => {
  const k = c('did not win');
  return (
    <Stage tone="warm">
      <Kinetic t={t} x={120} y={220} size={84} maxW={1500} words={[{w: 'Gold', at: 0.2}, {w: 'did', at: c('did not')}, {w: 'not', at: c('not win'), color: RED}, {w: 'win', at: c('win'), color: RED}, {w: 'because', at: c('because')}, {w: 'more', at: c('more people'), color: GOLD}, {w: 'people', at: c('people bought'), color: GOLD}, {w: 'bought', at: c('bought it'), color: GOLD}, {w: 'it.', at: c('it.')}]} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 30}).map((_, i) => { const p = ease(1.2 + i * 0.05, 1.6 + i * 0.05, t); return <g key={i} opacity={p * 0.9}><circle cx={300 + (i % 10) * 120} cy={600 + Math.floor(i / 10) * 100} r="22" fill={ICE} /><rect x={300 + (i % 10) * 120 - 9} y={600 + Math.floor(i / 10) * 100 + 18} width="18" height="30" rx="8" fill={ICE} /></g>; })}
        <line x1="260" y1="500" x2="1520" y2="500" stroke={RED} strokeWidth="6" strokeDasharray="14 10" opacity={ease(3.2, 3.8, t)} />
      </svg>
      <Chip x={1100} y={400} text="NOT MORE BUYERS" t={t - 3.2} color={RED} />
    </Stage>
  );
};
export const Thin2: React.FC<SP> = ({t, c}) => {
  const k = c('thin base'); const wob = Math.sin(t * 7) * 4 * ease(k - 0.2, k + 0.8, t) * Math.exp(-(t - k) * 0.2);
  const grow = ease(0.3, 2.6, t, EO);
  return (
    <Stage tone="red">
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`rotate(${wob} 960 900)`}>
          {Array.from({length: 7}).map((_, i) => <Ingot key={i} id={`th${i}`} w={230} x={845 + (i % 2) * 10} y={880 - i * 78 * grow} op={i * 78 * grow > 0 || i === 0 ? 1 : 0} shine={((t * 0.6 + i * 0.2) % 3) - 0.8} />)}
        </g>
        <polygon points="880,900 1040,900 1000,960 920,960" fill="#4b5c78" />
        <rect x="700" y="960" width="520" height="22" rx="8" fill="#2a3b57" />
      </svg>
      <Chip x={1180} y={760} text="A THIN BASE" t={t - k} color={RED} size={44} />
      <Kinetic t={t} x={120} y={220} size={72} maxW={800} words={[{w: 'A', at: c('a few')}, {w: 'few', at: c('few huge')}, {w: 'huge', at: c('huge buyers'), color: GOLD}, {w: 'buyers', at: c('buyers paid'), color: GOLD}, {w: 'paid', at: c('paid more')}, {w: 'more', at: c('more for'), color: GOLD}]} />
    </Stage>
  );
};

export const Devices: React.FC<SP> = ({t, c}) => {
  const items: [string, number, React.ReactNode][] = [
    ['PHONES', c('phones'), <svg key="p" width="150" height="220" viewBox="0 0 150 220"><rect x="20" y="10" width="110" height="200" rx="22" fill="#101d33" stroke={GOLD} strokeWidth="5" /><rect x="34" y="34" width="82" height="130" rx="8" fill="#1b2f4f" /><circle cx="75" cy="188" r="8" fill="none" stroke={GOLD} strokeWidth="3" /></svg>],
    ['CHIPS', c('chips'), <Icon key="c" k="chip" size={190} color={GOLD} />],
    ['ELECTRONICS', c('electronics'), <svg key="e" width="230" height="190" viewBox="0 0 230 190"><rect x="14" y="20" width="202" height="130" rx="12" fill="#101d33" stroke={GOLD} strokeWidth="5" /><rect x="86" y="150" width="58" height="24" fill={GOLD} opacity=".6" /><rect x="60" y="172" width="110" height="10" rx="5" fill={GOLD} opacity=".6" /></svg>],
  ];
  return (
    <Stage tone="warm">
      <Chip x={150} y={190} text="A LITTLE GOLD IN EVERY DEVICE" t={ease(0, 1, t)} />
      {items.map(([n, at, ic], i) => { const p = ease(at - 0.1, at + 0.5, t, EO); return (
        <div key={i} style={{position: 'absolute', left: 190 + i * 580, top: 360, width: 500, height: 480, borderRadius: 30, background: 'linear-gradient(160deg, rgba(30,46,76,.85), rgba(12,20,34,.9))', border: '1.5px solid rgba(255,255,255,.14)', boxShadow: `0 0 70px rgba(242,193,78,${0.12 + 0.25 * p})`, opacity: 0.35 + 0.65 * p, transform: `translateY(${(1 - p) * 40}px) scale(${0.95 + 0.05 * p})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30}}>
          {ic}<div style={{fontFamily: MN, fontWeight: 700, fontSize: 34, color: GOLD, letterSpacing: '0.12em'}}>{n}</div>
        </div>); })}
    </Stage>
  );
};
