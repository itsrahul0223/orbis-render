import React from 'react';
import {AbsoluteFill, interpolate, Easing} from 'remotion';
import {Stage, ease, EO, EIO, GOLD, GOLD2, RED, GREEN, ICE, WHITE, NAVY, HG, BD, MN, IS, TN, Count, rnd, FPS} from './theme';
import {Ingot, IngotStack, Panel, LineChart, denseSeries, mapXY, Flag, Bars, BigStat, Chip, Kinetic, Source, Icon, Pt} from './parts';
import {SP, ClipBG, Lower} from './base';

// ===== price data: ONLY reported anchor points; path between them is illustrative (disclosed on screen) =====
const UP: Pt[] = [[0, 4000], [3.85, 5100], [4.0, 5595]];
const UPS = denseSeries(UP, 3, 0.02, 0.012);
const FALL: Pt[] = [[0, 4000], [3.85, 5100], [4.0, 5595], [4.7, 5036]];
const FALLS = denseSeries(FALL, 3, 0.02, 0.01);
export const CHW = 1120, CHH = 520, CHX = 150, CHY = 400;
const Axis: React.FC<{labels: [number, string][]; xr: Pt; w: number; x: number; y: number; t: number}> = ({labels, xr, w, x, y, t}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: ease(0, 0.6, t)}}>
    {labels.map(([v, l], i) => <div key={i} style={{position: 'absolute', left: ((v - xr[0]) / (xr[1] - xr[0])) * w, transform: 'translateX(-50%)', fontFamily: MN, fontSize: 27, color: ICE, whiteSpace: 'nowrap'}}>{l}</div>)}
  </div>
);
const Illus: React.FC<{t: number}> = ({t}) => <div style={{position: 'absolute', left: CHX, top: CHY + CHH + 18, fontFamily: BD, fontSize: 25, color: 'rgba(255,255,255,.6)', opacity: ease(0.3, 1, t)}}>Path between reported prices is illustrative</div>;

export const Hook: React.FC<SP> = ({t, d, c}) => (
  <AbsoluteFill>
    <ClipBG file="c1.mp4" t={t} d={d} dim={0.28} side="left" />
    <Kinetic t={t} x={120} y={300} size={104} maxW={1000} words={[
      {w: 'What', at: 0.1}, {w: 'if', at: 0.3}, {w: 'the', at: 0.45}, {w: 'safest', at: c('safest') , color: GOLD}, {w: 'asset', at: c('asset')}, {w: 'in', at: c('in the world')}, {w: 'the', at: c('the world')}, {w: 'world', at: c('world')},
    ]} />
    <Kinetic t={t} x={120} y={640} size={84} maxW={1100} words={[{w: 'is', at: c('is also')}, {w: 'the', at: c('is also') + 0.1}, {w: 'one', at: c('one most')}, {w: 'most', at: c('most')}, {w: 'people', at: c('people buy')}, {w: 'buy', at: c('buy at')}, {w: 'at', at: c('at the worst') }, {w: 'the', at: c('the worst')}, {w: 'worst', at: c('worst'), color: RED}, {w: 'time?', at: c('time'), color: RED}]} />
  </AbsoluteFill>
);

export const Peak: React.FC<SP> = ({t, c}) => {
  const k = c('went above'); const pr = ease(0, 5.6, t, Easing.bezier(0.3, 0.6, 0.2, 1));
  const price = 4000 + 1595 * pr;
  const {X, Y} = mapXY(CHW, CHH, [0, 4.7], [3800, 5800]);
  return (
    <Stage tone="warm">
      <Chip x={150} y={190} text="GOLD · USD / OZ" t={ease(0, 1, t) * 1} />
      <div style={{position: 'absolute', left: CHX, top: CHY}}>
        <LineChart series={UPS} w={CHW} h={CHH} xr={[0, 4.7]} yr={[3800, 5800]} progress={pr * (4.0 / 4.7) * 1.0 + 0} yTicks={[4000, 4500, 5000, 5500]} id="pk" />
      </div>
      <Axis labels={[[0, 'OCT 2025'], [3.85, 'JAN 2026']]} xr={[0, 4.7]} w={CHW} x={CHX} y={CHY + CHH + 20} t={t} />
      <Illus t={t} />
      <Flag x={CHX + X(3.85)} y={CHY + Y(5100)} label="$5,000 +" sub="first time ever" t={t - c('went above')} dir="up" color={GOLD} />
      <Flag x={CHX + X(4.0) + 80} y={CHY + Y(5595) + 4} label="$5,595" sub="touched" t={t - c('nearly')} dir="up" color={WHITE} />
      <BigStat x={1330} y={380} value={<>${Math.round(price).toLocaleString('en-US')}</>} label="gold, per ounce" t={t} size={118} w={560} />
      <Source text="Reported prices: intellinews, 26 Jan 2026 · lovemoney review" t={t} />
    </Stage>
  );
};

export const Fell: React.FC<SP> = ({t, c}) => {
  const pr = ease(0, 2.6, t, EIO); const price = 5595 - 559 * pr;
  const {X, Y} = mapXY(CHW, CHH, [0, 4.7], [3800, 5800]);
  const prog = 4.0 / 4.7 + (0.7 / 4.7) * pr;
  return (
    <Stage tone="red">
      <Chip x={150} y={190} text="THEN IT FELL BACK" t={ease(0, 1, t)} color={RED} />
      <div style={{position: 'absolute', left: CHX, top: CHY}}><LineChart series={FALLS} w={CHW} h={CHH} xr={[0, 4.7]} yr={[3800, 5800]} progress={prog} color={pr > 0.05 ? RED : GOLD} yTicks={[4000, 4500, 5000, 5500]} id="fl" /></div>
      <Axis labels={[[0, 'OCT 2025'], [3.85, 'JAN 2026'], [4.7, 'LATER']]} xr={[0, 4.7]} w={CHW} x={CHX} y={CHY + CHH + 20} t={t} />
      <Illus t={t} />
      <Flag x={CHX + X(4.0)} y={CHY + Y(5595) - 6} label="PEAK" t={1} color={GOLD} w={160} />
      <BigStat x={1330} y={380} value={<>${Math.round(price).toLocaleString('en-US')}</>} label="and then it fell back" t={1} size={118} color={RED} w={560} />
    </Stage>
  );
};

export const Three: React.FC<SP> = ({t, c}) => {
  const items: [string, string, 'bank' | 'ring' | 'fund', number, string][] = [
    ['WHO WAS BUYING', 'central banks, funds', 'bank', c('who was buying'), GOLD],
    ['WHO STOPPED', 'everyday buyers', 'ring', c('who stopped'), RED],
    ['WHAT NEXT', 'what could happen', 'fund', c('what could'), ICE],
  ] as any;
  return (
    <AbsoluteFill>
      <ClipBG file="c1.mp4" t={t + 6} d={13} dim={0.55} side="none" start={4} />
      {items.map(([h, s, ic, at, col], i) => (
        <Panel key={i} x={150 + i * 560} y={360} w={510} h={420} t={t - at} glow={col + '55'}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, marginTop: 20}}>
            <div style={{width: 130, height: 130, borderRadius: 65, border: `2px solid ${col}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 40px ${col}55`}}><Icon k={ic} size={78} color={col} /></div>
            <div style={{fontFamily: HG, fontWeight: 800, fontSize: 46, color: col, letterSpacing: -1, textAlign: 'center'}}>{h}</div>
            <div style={{fontFamily: BD, fontWeight: 500, fontSize: 28, color: ICE}}>{s}</div>
          </div>
        </Panel>
      ))}
    </AbsoluteFill>
  );
};

export const Chapter: React.FC<SP & {n: number; title: string}> = ({t, n, title}) => {
  const p = ease(0, 0.7, t); const names = ['THE RECORD', 'CENTRAL BANKS', 'THE CROWD', 'THE CRACK', 'LAST TIME', 'WHAT BREAKS IT', 'YOUR RULES'];
  return (
    <Stage tone="warm">
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
        <div style={{fontFamily: HG, fontWeight: 800, fontSize: 560, lineHeight: 0.8, color: 'transparent', WebkitTextStroke: `3px ${GOLD}`, opacity: 0.22 * p, position: 'absolute', transform: `scale(${1.06 - 0.06 * p})`}}>{String(n).padStart(2, '0')}</div>
        <div style={{fontFamily: MN, fontWeight: 700, fontSize: 30, letterSpacing: '0.3em', color: GOLD, opacity: ease(0.1, 0.5, t)}}>CHAPTER {n}</div>
        <div style={{width: 360 * ease(0.1, 0.9, t), height: 4, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`, margin: '26px 0', boxShadow: `0 0 24px ${GOLD}`}} />
        <div style={{fontFamily: HG, fontWeight: 800, fontSize: 112, color: WHITE, letterSpacing: -3, textAlign: 'center', maxWidth: 1500, lineHeight: 1.02, opacity: p, transform: `translateY(${(1 - p) * 34}px)`, textShadow: '0 6px 50px rgba(0,0,0,.6)'}}>{title}</div>
        <div style={{display: 'flex', gap: 14, marginTop: 56}}>{names.map((_, i) => <div key={i} style={{width: i === n - 1 ? 74 : 26, height: 10, borderRadius: 5, background: i < n ? GOLD : 'rgba(255,255,255,.2)', transition: 'none', boxShadow: i === n - 1 ? `0 0 20px ${GOLD}` : 'none'}} />)}</div>
        <div style={{fontFamily: BD, fontWeight: 700, fontSize: 26, letterSpacing: '0.16em', color: ICE, marginTop: 18, opacity: ease(0.5, 1, t)}}>{names[n - 1]}</div>
      </div>
    </Stage>
  );
};

export const S65a: React.FC<SP> = ({t, c}) => {
  const k = c('gold rose');
  return (
    <Stage tone="warm">
      <div style={{position: 'absolute', left: 120, top: 190, fontFamily: MN, fontWeight: 700, fontSize: 26, letterSpacing: '0.2em', color: GOLD, opacity: ease(0, 0.4, t)}}>2025 · GOLD</div>
      <BigStat x={120} y={300} value={<>+<Count to={65} start={k} dur={1.6} />%</>} label="in one year" t={t - 0.1} size={420} w={1300} color={GOLD} />
      <IngotStack cx={1500} base={880} rows={4} w={150} progress={ease(k, k + 2.4, t)} seed="s65" />
    </Stage>
  );
};
export const S65b: React.FC<SP> = ({t, c}) => {
  const yrs = [1979, 2025]; const p = ease(0.1, 2.2, t, EIO);
  return (
    <Stage tone="warm">
      <Kinetic t={t} x={120} y={200} size={86} maxW={1500} words={[{w: 'Best', at: 0.1}, {w: 'year', at: 0.3}, {w: 'since', at: 0.5}, {w: '1979', at: c('1979'), color: GOLD}]} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <line x1="200" y1="640" x2={200 + 1520 * p} y2="640" stroke={GOLD} strokeWidth="6" style={{filter: `drop-shadow(0 0 12px ${GOLD})`}} />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={200 + i * 380} y1="625" x2={200 + i * 380} y2="655" stroke="rgba(255,255,255,.4)" strokeWidth="3" />)}
        <circle cx="200" cy="640" r="20" fill={GOLD} /><circle cx="1720" cy="640" r="20" fill={p > 0.98 ? WHITE : 'transparent'} stroke={GOLD} strokeWidth="5" />
      </svg>
      <div style={{position: 'absolute', left: 200, top: 690, transform: 'translateX(-50%)', fontFamily: MN, fontWeight: 700, fontSize: 56, color: WHITE}}>1979</div>
      <div style={{position: 'absolute', left: 1720, top: 690, transform: 'translateX(-50%)', fontFamily: MN, fontWeight: 700, fontSize: 56, color: GOLD, opacity: ease(2, 2.5, t)}}>2025</div>
      <Chip x={620} y={450} text="46 YEARS" t={t - 1.4} />
    </Stage>
  );
};

export const Oct: React.FC<SP> = ({t, c}) => {
  const pr = ease(0, 5.2, t, Easing.bezier(0.3, 0.6, 0.2, 1)); const {X, Y} = mapXY(CHW, CHH, [0, 4.0], [3800, 5400]);
  const S = denseSeries([[0, 4000], [3.85, 5100]], 5, 0.02, 0.015);
  return (
    <Stage>
      <Chip x={150} y={190} text="OCT 2025 → JAN 2026" t={ease(0, 1, t)} />
      <div style={{position: 'absolute', left: CHX, top: CHY}}><LineChart series={S} w={CHW} h={CHH} xr={[0, 4.0]} yr={[3800, 5400]} progress={pr} yTicks={[4000, 4500, 5000]} id="oc" /></div>
      <Flag x={CHX + X(0) + 130} y={CHY + Y(4000) - 6} label="$4,000" sub="in October" t={t - c('october')} dir="up" />
      <Flag x={CHX + X(3.85) - 30} y={CHY + Y(5100) - 6} label="$5,100" sub="26 January" t={t - c('26th')} dir="up" />
      <BigStat x={1330} y={440} value={<>+<Count to={27.5} from={0} start={0.2} dur={5.2} fmt={(n) => n.toFixed(0)} />%</>} label="in under four months (from the two reported prices)" t={t} size={150} w={560} color={GOLD} />
      <Illus t={t} />
    </Stage>
  );
};
