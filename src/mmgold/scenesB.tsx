import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {Stage, ease, EO, EIO, GOLD, GOLD2, RED, GREEN, ICE, WHITE, NAVY, HG, BD, MN, IS, TN, Count, rnd, FPS, useT} from './theme';
import {Ingot, IngotStack, Panel, LineChart, denseSeries, mapXY, Flag, Bars, BigStat, Chip, Kinetic, Source, Icon, Pt} from './parts';
import {SP, ClipBG, Lower} from './base';
import {CHW, CHH, CHX, CHY} from './scenesA';

export const Silver: React.FC<SP> = ({t, c}) => {
  const k = c('jumped');
  return (
    <Stage>
      <Chip x={150} y={190} text="SILVER · SAME MONTH" t={ease(0, 1, t)} color={ICE} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0, filter: 'saturate(0) brightness(1.25)'}}>
        {[0, 1, 2].map((i) => <Ingot key={i} id={`sv${i}`} w={240} x={300 + i * 200} y={620 - i * 90 - (1 - ease(0.2 + i * 0.25, 0.9 + i * 0.25, t)) * 400} op={ease(0.2 + i * 0.25, 0.7 + i * 0.25, t)} shine={((t * 0.7 + i * 0.3) % 3) - 0.8} />)}
      </svg>
      <BigStat x={1050} y={330} value={<>+<Count to={5} start={k} dur={0.9} />%</>} label="in one day (almost)" t={t - 0.2} size={230} color={ICE} w={760} />
      <BigStat x={1050} y={680} value={<>≈$<Count to={108} start={k + 0.6} dur={1.4} /></>} label="per ounce" t={t - 1.2} size={120} color={WHITE} w={760} />
    </Stage>
  );
};

export const Infl: React.FC<SP> = ({t, c}) => {
  const pr = ease(0, 4.2, t, EIO); const {X, Y} = mapXY(CHW, CHH, [3.4, 4.1], [4800, 5800]);
  const S = denseSeries([[3.4, 4950], [3.85, 5100], [4.0, 5595]], 9, 0.012, 0.02);
  return (
    <Stage tone="warm">
      <Chip x={150} y={190} text="END OF JANUARY" t={ease(0, 1, t)} />
      <div style={{position: 'absolute', left: CHX, top: CHY}}><LineChart series={S} w={CHW} h={CHH} xr={[3.4, 4.1]} yr={[4800, 5800]} progress={pr} yTicks={[]} id="inf1" /></div>
      <Flag x={CHX + X(4.0)} y={CHY + Y(5595) - 6} label="$5,595" sub="about, at the peak" t={t - c('touched')} dir="up" w={340} />
      <BigStat x={1330} y={420} value={<>$<Count to={5595} from={5100} start={c('touched')} dur={1.4} /></>} label="gold touched" t={t} size={110} w={560} />
      <Source text="Reported by lovemoney market review" t={t} />
    </Stage>
  );
};
export const Infl2: React.FC<SP> = ({t, c}) => {
  const pr = ease(0, 5.5, t, EIO); const {X, Y} = mapXY(CHW, CHH, [3.4, 4.1], [4800, 5800]);
  const S = denseSeries([[3.4, 4950], [3.85, 5100], [4.0, 5595], [4.1, 5560]], 9, 0.012, 0.02);
  const lineY = CHY + Y(5330);
  return (
    <Stage tone="warm">
      <Chip x={150} y={190} text="ADJUSTED FOR INFLATION" t={ease(0, 1, t)} />
      <div style={{position: 'absolute', left: CHX, top: CHY}}><LineChart series={S} w={CHW} h={CHH} xr={[3.4, 4.1]} yr={[4800, 5800]} progress={pr} yTicks={[]} id="inf" /></div>
      <div style={{position: 'absolute', left: CHX, top: lineY, width: CHW * ease(0.3, 1.5, t), borderTop: `3px dashed ${RED}`, opacity: 0.9}} />
      <div style={{position: 'absolute', left: CHX + CHW + 24, top: lineY - 56, fontFamily: BD, fontWeight: 700, fontSize: 30, color: RED, width: 470, opacity: ease(0.8, 1.4, t)}}>1980 record,<br />adjusted for inflation</div>
      <Flag x={CHX + X(4.0)} y={CHY + Y(5595) - 6} label="JAN 2026 PEAK" sub="above the old record" t={t - c('after adjusting')} dir="up" w={380} />
      <Source text="Comparison per intellinews / lovemoney market review" t={t} />
    </Stage>
  );
};

export const Pullback: React.FC<SP> = ({t, c}) => {
  const steps = 5; const p = ease(0.2, 4.6, t, EIO);
  const k = c('pulled back');
  return (
    <Stage tone="red">
      <Chip x={150} y={190} text="SINCE THE PEAK" t={ease(0, 1, t)} color={RED} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: steps}).map((_, i) => <rect key={i} x={160 + i * 190} y={400 + i * 70} width="190" height={560 - i * 70} fill={`rgba(255,59,48,${0.1 + i * 0.05})`} stroke="rgba(255,255,255,.18)" />)}
        <Ingot id="pbk" w={150} x={170 + p * 4 * 190} y={330 + p * 4 * 70 - 14} shine={((t * 0.8) % 3) - 0.8} />
      </svg>
      <BigStat x={1150} y={360} value={<>−<Count to={10} start={0.2} dur={2.2} />%</>} label="pulled back from the peak" t={t} size={300} color={RED} w={700} />
      <Chip x={1150} y={760} text="ACCORDING TO ONE REVIEW" t={t - c('according')} color={ICE} size={26} />
    </Stage>
  );
};

export const Keep: React.FC<SP> = ({t, c}) => (
  <Stage tone="warm">
    <Kinetic t={t} x={120} y={330} size={120} maxW={1500} words={[{w: 'This', at: 0.2}, {w: 'story', at: 0.4}, {w: 'is', at: 0.6}, {w: 'not', at: c('not only'), color: RED}, {w: 'only', at: c('only about'), color: RED}, {w: 'about', at: c('about going')}, {w: 'going', at: c('going up')}, {w: 'up.', at: c('up'), color: GOLD}]} />
    <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
      <path d="M1250 880 L1450 700 L1560 780 L1760 560" fill="none" stroke={GOLD} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1000" strokeDashoffset={1000 * (1 - ease(0.4, 2.2, t))} style={{filter: `drop-shadow(0 0 16px ${GOLD})`}} />
      <path d="M1760 560 L1880 680" fill="none" stroke={RED} strokeWidth="14" strokeLinecap="round" strokeDasharray="200" strokeDashoffset={200 * (1 - ease(c('only'), c('only') + 0.8, t))} />
    </svg>
  </Stage>
);

export const CenterBanks: React.FC<SP> = ({t, d, c}) => (
  <AbsoluteFill>
    <ClipBG file="c2.mp4" t={t} d={d} dim={0.25} side="left" />
    <Lower text="Central banks" sub="not people like you and me" t={t} at={c('central banks')} y={760} />
  </AbsoluteFill>
);

export const T321: React.FC<SP> = ({t, c}) => {
  const k = c('321');
  return (
    <Stage tone="warm">
      <Chip x={150} y={190} text="WORLD GOLD COUNCIL · Q3 2026" t={t - 0.3} />
      <BigStat x={120} y={300} value={<><Count to={321} start={k - 0.2} dur={2.0} /></>} unit="tonnes" label="of gold added by central banks in one quarter" t={t - 0.1} size={300} w={1000} />
      <IngotStack cx={1420} base={900} rows={5} w={160} progress={ease(k - 0.4, k + 3.6, t)} seed="t321" />
    </Stage>
  );
};

export const P42: React.FC<SP> = ({t, c}) => (
  <Stage>
    <Chip x={150} y={190} text="CENTRAL BANK BUYING · Q3" t={ease(0, 1, t)} />
    <Bars x={200} y={260} w={900} h={720} t={t} max={150} bw={230} items={[{label: 'Q3 2025', v: 100, shown: 'baseline', color: ICE, at: 0.2}, {label: 'Q3 2026', v: 142, shown: '+42%', color: GOLD, at: c('42') - 0.4}]} />
    <Kinetic t={t} x={1200} y={380} size={78} maxW={640} words={[{w: 'Highest', at: c('highest')}, {w: 'quarter', at: c('quarter since') }, {w: 'since', at: c('since the')}, {w: 'the', at: c('the end')}, {w: 'end', at: c('end of')}, {w: 'of', at: c('of 2024')}, {w: '2024', at: c('2024'), color: GOLD}]} />
    <Source text="Bars indexed: Q3 2025 = 100 · World Gold Council" t={t} />
  </Stage>
);

const Dots: React.FC<{x: number; y: number; n: number; cols: number; t: number; at: number; color: string; r?: number}> = ({x, y, n, cols, t, at, color, r = 17}) => (
  <svg width="900" height="700" style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
    {Array.from({length: n}).map((_, i) => { const p = ease(at + i * 0.04, at + i * 0.04 + 0.35, t, EO); return <circle key={i} cx={(i % cols) * (r * 2.7) + r} cy={Math.floor(i / cols) * (r * 2.7) + r} r={r * p} fill={color} style={{filter: `drop-shadow(0 0 8px ${color})`}} />; })}
  </svg>
);
export const Rate: React.FC<SP> = ({t, c}) => (
  <Stage tone="warm">
    <Kinetic t={t} x={120} y={190} size={64} maxW={1500} words={[{w: 'Tonnes', at: 0.1}, {w: 'bought', at: 0.3}, {w: 'per', at: 0.45}, {w: 'month', at: 0.6, color: GOLD}]} />
    <div style={{position: 'absolute', left: 150, top: 340, fontFamily: MN, fontWeight: 700, fontSize: 30, color: ICE, opacity: ease(0.3, 0.8, t)}}>BEFORE 2022</div>
    <Dots x={150} y={400} n={17} cols={6} t={t} at={c('17')} color={ICE} />
    <div style={{position: 'absolute', left: 150, top: 640, fontFamily: HG, fontWeight: 800, fontSize: 130, color: ICE, ...TN, opacity: ease(c('17'), c('17') + 0.4, t)}}>17 t</div>
    <div style={{position: 'absolute', left: 900, top: 340, fontFamily: MN, fontWeight: 700, fontSize: 30, color: GOLD, opacity: ease(c('now'), c('now') + 0.5, t)}}>NOW</div>
    <Dots x={900} y={400} n={60} cols={12} t={t} at={c('60') - 0.2} color={GOLD} r={14} />
    <div style={{position: 'absolute', left: 900, top: 640, fontFamily: HG, fontWeight: 800, fontSize: 130, color: GOLD, ...TN, opacity: ease(c('60'), c('60') + 0.4, t)}}>≈60 t</div>
    <Source text="1 dot = 1 tonne a month · Goldman Sachs" t={t} />
  </Stage>
);

export const Trust: React.FC<SP> = ({t, c}) => {
  const fz = ease(c('frozen'), c('frozen') + 0.9, t);
  return (
    <Stage>
      <Panel x={150} y={260} w={780} h={620} t={t - 0.1} glow="rgba(120,180,255,.3)">
        <div style={{fontFamily: MN, fontWeight: 700, fontSize: 26, color: ICE, letterSpacing: '0.12em'}}>DOLLARS IN A FOREIGN BANK</div>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 56, position: 'relative'}}>
          <div style={{opacity: 1 - fz * 0.4, filter: `drop-shadow(0 0 ${30 * fz}px #8cd0ff)`}}><Icon k="dollar" size={220} color={fz > 0.4 ? '#8cd0ff' : ICE} /></div>
          <div style={{position: 'absolute', right: 120, top: -10, opacity: fz, transform: `scale(${0.6 + 0.4 * fz})`}}><Icon k="lock" size={130} color="#8cd0ff" /></div>
        </div>
        <div style={{textAlign: 'center', marginTop: 50, fontFamily: HG, fontWeight: 800, fontSize: 80, color: '#8cd0ff', opacity: fz, letterSpacing: 6}}>FROZEN</div>
      </Panel>
      <Panel x={990} y={260} w={780} h={620} t={t - c('gold sits') + 2} glow="rgba(242,193,78,.4)">
        <div style={{fontFamily: MN, fontWeight: 700, fontSize: 26, color: GOLD, letterSpacing: '0.12em'}}>GOLD IN YOUR OWN VAULT</div>
        <svg width="720" height="400" style={{marginTop: 20}}><Ingot id="tv" w={300} x={210} y={190} shine={((t * 0.6) % 3) - 0.8} /><Ingot id="tv2" w={300} x={60} y={190 + 80} shine={((t * 0.6 + 1) % 3) - 0.8} /></svg>
        <div style={{display: 'flex', justifyContent: 'center', gap: 16, alignItems: 'center', opacity: ease(c('gold sits'), c('gold sits') + 0.4, t)}}><Icon k="check" size={70} color={GREEN} /><span style={{fontFamily: HG, fontWeight: 800, fontSize: 56, color: GREEN}}>YOURS</span></div>
      </Panel>
      <div style={{position: 'absolute', left: 905, top: 540, fontFamily: IS, fontStyle: 'italic', fontSize: 56, color: WHITE, opacity: ease(1.5, 2, t)}}>vs</div>
    </Stage>
  );
};

export const Keystroke: React.FC<SP> = ({t, d, c}) => {
  const k = c('keystroke'); const press = ease(k, k + 0.12, t) - ease(k + 0.25, k + 0.45, t);
  return (
    <AbsoluteFill>
      <ClipBG file="c3.mp4" t={t} d={d} dim={0.45} side="none" />
      <div style={{position: 'absolute', left: 560, top: 470, width: 800, height: 220, borderRadius: 32, background: 'linear-gradient(180deg,#26324a,#141c2e)', border: '2px solid rgba(255,255,255,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 ${24 - 16 * press}px 0 #0b1019, 0 40px 80px rgba(0,0,0,.6)`, transform: `translateY(${press * 16}px)`, fontFamily: MN, fontWeight: 700, fontSize: 84, color: WHITE, opacity: ease(0.1, 0.5, t)}}>ENTER ↵</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 740, textAlign: 'center', fontFamily: HG, fontWeight: 800, fontSize: 70, color: GOLD, opacity: ease(k + 0.3, k + 0.8, t), textShadow: '0 4px 30px #000'}}>Gold cannot be frozen with a keystroke</div>
    </AbsoluteFill>
  );
};

export const Dollar: React.FC<SP> = ({t, c}) => {
  const k = c('doubt'); const prog = ease(k, k + 1.6, t, EIO);
  const ang = -10 + 20 * prog; // beam tilts: dollar side rises, gold side sinks
  const rad = (ang * Math.PI) / 180, L = 560;
  const lx = 960 - Math.cos(rad) * L, ly = 760 + Math.sin(rad) * L, rx = 960 + Math.cos(rad) * L, ry = 760 - Math.sin(rad) * L;
  return (
    <Stage tone="warm">
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <polygon points="960,770 870,900 1050,900" fill="#4b5c78" /><rect x="700" y="900" width="520" height="20" rx="8" fill="#2a3b57" />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="rgba(255,255,255,.85)" strokeWidth="18" strokeLinecap="round" />
        <circle cx="960" cy="760" r="20" fill={GOLD} />
        <g transform={`translate(${lx} ${ly - 150})`}><circle cx="0" cy="60" r="86" fill="rgba(159,179,207,.15)" stroke={ICE} strokeWidth="5" /><text x="0" y="96" textAnchor="middle" fontFamily={HG} fontWeight="800" fontSize="110" fill={ICE}>$</text><line x1="0" y1="146" x2="0" y2="150" stroke={ICE} /></g>
        <g transform={`translate(${rx - 170} ${ry - 170})`}><Ingot id="dl" w={340} x={0} y={110} shine={((t * 0.7) % 3) - 0.8} /></g>
      </svg>
      <Kinetic t={t} x={120} y={190} size={74} maxW={1600} words={[{w: 'Doubt', at: k, color: RED}, {w: 'in', at: k + 0.15}, {w: 'the', at: k + 0.3}, {w: 'dollar', at: k + 0.4, color: RED}, {w: '→', at: c('outside') - 0.4}, {w: 'look', at: c('look for'), color: GOLD}, {w: 'outside', at: c('outside'), color: GOLD}]} />
    </Stage>
  );
};
