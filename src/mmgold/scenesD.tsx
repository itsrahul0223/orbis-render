import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {Stage, ease, EO, EIO, GOLD, GOLD2, RED, GREEN, ICE, WHITE, NAVY, HG, BD, MN, IS, TN, Count, rnd, FPS} from './theme';
import {Ingot, IngotStack, Panel, LineChart, denseSeries, mapXY, Flag, Bars, BigStat, Chip, Kinetic, Source, Icon, Pt} from './parts';
import {SP, ClipBG, Lower} from './base';

export const Wgc: React.FC<SP> = ({t, c}) => (
  <Stage>
    <Panel x={420} y={300} w={1080} h={420} t={t - 0.1}>
      <div style={{display: 'flex', alignItems: 'center', gap: 36, marginTop: 20}}>
        <div style={{width: 150, height: 150, borderRadius: 75, border: `3px solid ${GOLD}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 50px ${GOLD}55`}}><Icon k="bank" size={90} /></div>
        <div><div style={{fontFamily: HG, fontWeight: 800, fontSize: 70, color: WHITE, letterSpacing: -1.5, lineHeight: 1}}>World Gold Council</div><div style={{fontFamily: BD, fontWeight: 500, fontSize: 36, color: ICE, marginTop: 10}}>the industry’s own data body</div></div>
      </div>
      <div style={{marginTop: 46, display: 'flex', gap: 16}}>{['Gold Demand Trends', 'Q3 2026', 'published 3 Nov 2026'].map((s, i) => <div key={i} style={{fontFamily: MN, fontWeight: 700, fontSize: 24, color: GOLD, border: `1.5px solid ${GOLD}66`, padding: '8px 18px', borderRadius: 999, opacity: ease(0.8 + i * 0.4, 1.2 + i * 0.4, t)}}>{s}</div>)}</div>
    </Panel>
  </Stage>
);

export const Y1980a: React.FC<SP> = ({t, d, c}) => (
  <AbsoluteFill>
    <ClipBG file="c6.mp4" t={t} d={d} dim={0.2} side="left" hue={-8} />
    <Lower text="We have seen this before" sub="a gold rush, 1980" t={t} at={0.3} y={780} />
  </AbsoluteFill>
);
export const Y1980b: React.FC<SP> = ({t, c}) => {
  const k = c('$850');
  return (
    <Stage tone="warm">
      <Chip x={150} y={190} text="JANUARY 1980 · LBMA" t={ease(0, 1, t)} color={ICE} />
      <BigStat x={120} y={280} value={<>$<Count to={850} start={k - 0.1} dur={1.4} /></>} label="gold's peak, per ounce" t={t - 0.1} size={400} w={1400} />
      <div style={{position: 'absolute', left: 120, top: 820, fontFamily: BD, fontWeight: 500, fontSize: 30, color: 'rgba(255,255,255,.6)'}}>Source: London Bullion Market Association</div>
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}><Ingot id="y8" w={260} x={1380} y={560} shine={((t * 0.6) % 3) - 0.8} /><Ingot id="y9" w={260} x={1500} y={470} shine={((t * 0.6 + 1) % 3) - 0.8} /></svg>
    </Stage>
  );
};

const FALL80 = denseSeries([[0, 850], [1, 400]], 7, 0.04, 0.02);
export const Fall1: React.FC<SP> = ({t, c}) => {
  const pr = ease(0, 5.6, t, EIO);
  return (
    <Stage tone="red">
      <Chip x={150} y={190} text="THE FEVER BROKE" t={ease(0, 1, t)} color={RED} />
      <div style={{position: 'absolute', left: 150, top: 380}}><LineChart series={FALL80} w={1100} h={520} xr={[0, 1]} yr={[300, 950]} progress={pr} color={RED} id="f80" yTicks={[400, 600, 850]} fmtY={(n) => '$' + n} /></div>
      <div style={{position: 'absolute', left: 150, top: 920, fontFamily: MN, fontSize: 22, color: ICE}}>JAN 1980 ──────────────▶ 1989</div>
      <Kinetic t={t} x={1330} y={400} size={72} maxW={520} words={[{w: 'Almost', at: c('almost')}, {w: 'no', at: c('without')}, {w: 'break', at: c('break'), color: RED}, {w: 'for', at: c('for the rest')}, {w: 'a', at: c('rest')}, {w: 'decade.', at: c('decade'), color: RED}]} />
      <Source text="Illustrative path between two reported prices · LBMA" t={t} />
    </Stage>
  );
};
export const Fall2: React.FC<SP> = ({t, c}) => {
  const k = c('$400');
  return (
    <Stage tone="red">
      <BigStat x={120} y={230} value={<>$<Count to={400} from={850} start={0.2} dur={2.0} /></>} label="end of 1989: just above $400" t={t - 0.1} size={340} color={RED} w={1400} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <rect x="160" y="720" width="620" height="90" rx="10" fill="rgba(242,193,78,.25)" stroke={GOLD} strokeWidth="3" /><text x="190" y="780" fontFamily={MN} fontWeight="700" fontSize="44" fill={GOLD}>$850</text>
        <rect x="160" y="840" width={620 * ease(1, 2.4, t) * 0.47} height="90" rx="10" fill="rgba(255,59,48,.35)" stroke={RED} strokeWidth="3" /><text x="190" y="900" fontFamily={MN} fontWeight="700" fontSize="44" fill={RED}>$400</text>
      </svg>
      <Chip x={900} y={780} text="A FALL OF ROUGHLY HALF" t={t - c('roughly half') + 0.2} color={RED} size={42} />
    </Stage>
  );
};

export const Perfect: React.FC<SP & {part: 1 | 2}> = ({t, c, part}) => {
  if (part === 1) {
    const k = c('perfect');
    return (
      <Stage tone="warm">
        <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
          {Array.from({length: 18}).map((_, i) => <line key={i} x1="1260" y1="560" x2={1260 + Math.cos(i * 0.35) * 900} y2={560 + Math.sin(i * 0.35) * 900} stroke={GOLD} strokeWidth="3" opacity={0.08 + 0.1 * Math.sin(t * 2 + i)} />)}
          <circle cx="1260" cy="560" r={220 + 20 * Math.sin(t * 2)} fill="url(#pf)" />
          <defs><radialGradient id="pf"><stop offset="0" stopColor="#FFE9A0" stopOpacity=".7" /><stop offset="1" stopColor={GOLD} stopOpacity="0" /></radialGradient></defs>
          <Ingot id="pfi" w={420} x={1050} y={520} shine={((t * 0.5) % 3) - 0.8} />
          <text x="1260" y="440" textAnchor="middle" fontFamily={MN} fontWeight="700" fontSize="34" fill="#fff" opacity={ease(0.4, 0.9, t)}>★ ★ ★ ★ ★</text>
        </svg>
        <div style={{position: 'absolute', left: 120, top: 250, fontFamily: MN, fontWeight: 700, fontSize: 40, color: GOLD, letterSpacing: '0.2em', opacity: ease(0, 0.4, t)}}>JANUARY 1980</div>
        <Kinetic t={t} x={120} y={330} size={104} maxW={900} words={[{w: 'Why', at: 0.2}, {w: 'does', at: 0.35}, {w: 'that', at: 0.5}, {w: 'matter', at: 0.65}, {w: 'now?', at: 0.8, color: GOLD}]} />
        <Kinetic t={t} x={120} y={620} size={84} maxW={900} words={[{w: 'The', at: c('the story') - 0.1}, {w: 'story', at: c('story')}, {w: 'sounded', at: c('sounded')}, {w: 'perfect.', at: k, color: GOLD, serif: true}]} />
      </Stage>
    );
  }
  const items: [string, string, number][] = [['Inflation was high', 'warn', c('inflation')], ['Trust in money was low', 'lock', c('trust in')], ['Gold looked like the only safe place', 'coin', c('and gold')]];
  return (
    <Stage tone="warm">
      <Kinetic t={t} x={120} y={190} size={72} maxW={1600} words={[{w: '1980:', at: 0.1, color: GOLD}, {w: 'the', at: 0.3}, {w: 'perfect', at: 0.4}, {w: 'story', at: 0.5, serif: true}]} />
      {items.map(([s, ic, at], i) => (
        <Panel key={i} x={160} y={340 + i * 210} w={1560} h={170} t={t - at}>
          <div style={{display: 'flex', alignItems: 'center', gap: 34}}><Icon k={ic as any} size={86} color={GOLD} /><div style={{fontFamily: HG, fontWeight: 700, fontSize: 58, color: WHITE, letterSpacing: -1}}>{s}</div><div style={{marginLeft: 'auto'}}><Icon k="check" size={76} color={GREEN} /></div></div>
        </Panel>
      ))}
    </Stage>
  );
};

export const Nodup: React.FC<SP & {part: 1 | 2}> = ({t, c, part}) => {
  if (part === 1) {
    const k = c('history');
    return (
      <Stage>
        <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
          <polyline points="160,880 400,820 640,850 880,700 1120,760 1360,560 1500,470" fill="none" stroke={ICE} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1800" strokeDashoffset={1800 * (1 - ease(0, 2.4, t))} />
          <circle cx="1500" cy="470" r="22" fill={RED} opacity={ease(2.2, 2.6, t)} />
          {Array.from({length: 16}).map((_, i) => <g key={i} opacity={ease(1 + i * 0.05, 1.4 + i * 0.05, t) * 0.9}><circle cx={1180 + (i % 8) * 70} cy={290 + Math.floor(i / 8) * 80} r="18" fill={RED} /><rect x={1180 + (i % 8) * 70 - 8} y={290 + Math.floor(i / 8) * 80 + 18} width="16" height="28" rx="7" fill={RED} /></g>)}
        </svg>
        <Chip x={1150} y={190} text="BOUGHT NEAR THE TOP" t={t - 0.9} color={RED} />
        <Kinetic t={t} x={120} y={230} size={72} maxW={900} words={[{w: 'Many', at: 0.1}, {w: 'people', at: 0.3}, {w: 'bought', at: 0.5}, {w: 'near', at: 0.7, color: RED}, {w: 'the', at: 0.85, color: RED}, {w: 'top.', at: 1.0, color: RED}]} />
        <Kinetic t={t} x={120} y={500} size={80} maxW={1000} words={[{w: 'History', at: k}, {w: 'does', at: c('does not')}, {w: 'not', at: c('not repeat'), color: RED}, {w: 'repeat', at: c('repeat exactly'), color: RED}, {w: 'exactly.', at: c('exactly'), color: GOLD, serif: true}]} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Panel x={160} y={260} w={780} h={620} t={t} glow="rgba(255,59,48,.25)"><div style={{fontFamily: MN, fontWeight: 700, fontSize: 28, color: ICE}}>1980</div><div style={{marginTop: 40, display: 'flex', justifyContent: 'center'}}><Icon k="crowd" size={220} color={ICE} /></div><div style={{fontFamily: HG, fontWeight: 700, fontSize: 48, color: WHITE, textAlign: 'center', marginTop: 40}}>did not look the same</div></Panel>
      <Panel x={980} y={260} w={780} h={620} t={t - c('today')} glow="rgba(242,193,78,.4)"><div style={{fontFamily: MN, fontWeight: 700, fontSize: 28, color: GOLD}}>TODAY</div><div style={{marginTop: 40, display: 'flex', justifyContent: 'center'}}><Icon k="bank" size={220} color={GOLD} /></div><div style={{fontFamily: HG, fontWeight: 700, fontSize: 48, color: WHITE, textAlign: 'center', marginTop: 40}}>central banks buying heavily</div></Panel>
    </Stage>
  );
};

export const Lesson: React.FC<SP> = ({t, c}) => (
  <Stage tone="warm">
    <div style={{position: 'absolute', left: 120, top: 220, fontFamily: IS, fontStyle: 'italic', fontSize: 340, color: GOLD, opacity: 0.25, lineHeight: 0.8}}>“</div>
    <Kinetic t={t} x={200} y={290} size={92} maxW={1500} words={[{w: 'A', at: c('a record')}, {w: 'record', at: c('record price'), color: GOLD}, {w: 'price', at: c('price tells')}, {w: 'tells', at: c('tells you')}, {w: 'you', at: c('you what')}, {w: 'what', at: c('what happened')}, {w: 'happened.', at: c('happened'), color: GOLD}]} />
    <Kinetic t={t} x={200} y={650} size={92} maxW={1500} words={[{w: 'It', at: c('it does')}, {w: 'does', at: c('does not tell')}, {w: 'not', at: c('not tell'), color: RED}, {w: 'tell', at: c('tell you')}, {w: 'you', at: c('you what happens')}, {w: 'what', at: c('what happens')}, {w: 'happens', at: c('happens next'), color: RED}, {w: 'next.', at: c('next'), color: RED, serif: true}]} />
  </Stage>
);

export const NewTerr: React.FC<SP> = ({t, c}) => {
  const p = ease(0, 4.2, t, EIO); const fog = ease(3, 5.5, t);
  const S = denseSeries([[0, 3900], [1, 4900], [1.5, 5560]], 4, 0.02, 0.02);
  return (
    <Stage tone="warm">
      <Chip x={150} y={190} text="AFTER INFLATION" t={ease(0, 1, t)} />
      <div style={{position: 'absolute', left: 150, top: 380}}><LineChart series={S} w={1300} h={520} xr={[0, 2.3]} yr={[3600, 6200]} progress={p} id="nt" /></div>
      <div style={{position: 'absolute', left: 150, top: 380 + 520 - ((5350 - 3600) / 2600) * 520, width: 1300, borderTop: `3px dashed ${RED}`}} />
      <div style={{position: 'absolute', left: 1450 - 330, top: 330, width: 560, height: 600, background: `linear-gradient(90deg, transparent, rgba(10,17,28,${0.96 * fog}) 55%)`}} />
      <div style={{position: 'absolute', left: 1480, top: 560, fontFamily: HG, fontWeight: 800, fontSize: 120, color: GOLD, opacity: fog}}>? ? ?</div>
      <Kinetic t={t} x={1280} y={200} size={64} maxW={560} words={[{w: 'New', at: c('new territory'), color: GOLD}, {w: 'territory.', at: c('territory'), color: GOLD}]} />
      <Chip x={150} y={950} text="NOBODY HAS A MAP" t={t - c('nobody')} color={RED} />
    </Stage>
  );
};

export const Fed1: React.FC<SP> = ({t, d, c}) => (
  <AbsoluteFill>
    <ClipBG file="c8.mp4" t={t} d={d} dim={0.25} side="left" />
    <Lower text="Interest rates and the Fed" sub="the first thing that could end the run" t={t} at={0.3} y={700} />
    <Kinetic t={t} x={120} y={190} size={78} maxW={900} words={[{w: 'Gold', at: c('gold pays'), color: GOLD}, {w: 'pays', at: c('pays no')}, {w: 'no', at: c('no interest'), color: RED}, {w: 'interest.', at: c('interest'), color: RED}]} />
  </AbsoluteFill>
);

export const NoInterest: React.FC<SP> = ({t, c}) => {
  const k = c('rates rise'); const needle = -80 + 160 * ease(k, k + 2.2, t, EIO);
  return (
    <Stage>
      <Kinetic t={t} x={120} y={190} size={72} maxW={1700} words={[{w: 'When', at: k - 0.1}, {w: 'rates', at: k + 0.2, color: RED}, {w: 'rise,', at: k + 0.5, color: RED}, {w: 'holding', at: c('holding gold')}, {w: 'gold', at: c('gold costs'), color: GOLD}, {w: 'costs', at: c('costs more')}, {w: 'more.', at: c('more in'), color: GOLD}]} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M560 860 A400 400 0 0 1 1360 860" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="46" strokeLinecap="round" />
        <path d="M560 860 A400 400 0 0 1 1360 860" fill="none" stroke="url(#gg)" strokeWidth="46" strokeLinecap="round" strokeDasharray="1260" strokeDashoffset={1260 * (1 - ease(k, k + 2.2, t, EIO))} />
        <defs><linearGradient id="gg" x1="0" x2="1"><stop offset="0" stopColor={GREEN} /><stop offset="0.5" stopColor={GOLD} /><stop offset="1" stopColor={RED} /></linearGradient></defs>
        <g transform={`rotate(${needle} 960 860)`}><polygon points="955,860 965,860 960,500" fill={WHITE} /><circle cx="960" cy="860" r="22" fill={WHITE} /></g>
        <text x="560" y="940" fontFamily={MN} fontSize="30" fill={ICE} textAnchor="middle">LOW RATES</text><text x="1360" y="940" fontFamily={MN} fontSize="30" fill={ICE} textAnchor="middle">HIGH RATES</text>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: HG, fontWeight: 800, fontSize: 60, color: WHITE, opacity: ease(0.4, 1, t)}}>what you give up by holding gold</div>
    </Stage>
  );
};

export const Warsh: React.FC<SP & {part: 1 | 2}> = ({t, c, part}) => (
  <Stage tone="warm">
    <div style={{position: 'absolute', left: 360, top: 230, width: 1200, height: 640, background: '#F4F0E6', borderRadius: 10, boxShadow: '0 40px 100px rgba(0,0,0,.6)', transform: `rotate(-1.2deg) translateY(${(1 - ease(0, 0.7, t)) * 80}px)`, opacity: ease(0, 0.5, t), padding: '56px 70px', boxSizing: 'border-box'}}>
      <div style={{fontFamily: MN, fontWeight: 700, fontSize: 22, letterSpacing: '0.2em', color: '#6b6250'}}>MARKET REPORT · REPORTED</div>
      <div style={{fontFamily: IS, fontStyle: 'italic', fontSize: 82, color: '#1b1b1b', lineHeight: 1.08, marginTop: 24}}>
        Kevin Warsh reported as the choice to lead the Fed
      </div>
      <div style={{position: 'relative', fontFamily: BD, fontWeight: 500, fontSize: 38, color: '#2a2a2a', marginTop: 34, width: 900}}>
        <span style={{background: `linear-gradient(90deg, rgba(255,214,0,.7) ${100 * (part === 1 ? 0 : ease(0.2, 3, t))}%, transparent 0)`}}>Very aggressive rate cuts become less likely.</span>
      </div>
    </div>
    <div style={{position: 'absolute', left: 1100, top: 640, transform: `rotate(-8deg) scale(${0.7 + 0.3 * ease(part === 1 ? c('reported') : 0.6, (part === 1 ? c('reported') : 0.6) + 0.35, t, EO)})`, opacity: ease(part === 1 ? c('reported') : 0.6, (part === 1 ? c('reported') : 0.6) + 0.3, t), border: `6px solid ${RED}`, color: RED, fontFamily: HG, fontWeight: 800, fontSize: 70, padding: '10px 30px', borderRadius: 12}}>{part === 2 ? 'NOT A CERTAINTY' : 'REPORTED'}</div>
  </Stage>
);

export const Peace: React.FC<SP & {part: 1 | 2}> = ({t, c, part}) => {
  const lvl = part === 1 ? 0.9 : 0.9 - 0.55 * ease(c('cools') - 0.2, c('cools') + 1.6, t, EIO);
  return (
    <Stage tone={part === 1 ? 'red' : 'navy'}>
      <Kinetic t={t} x={120} y={190} size={72} maxW={1100} words={part === 1 ? [{w: 'Second:', at: 0.1}, {w: 'peace.', at: c('peace'), color: GOLD}, {w: 'Part', at: c('part of')}, {w: 'of', at: c('of golds')}, {w: 'the', at: c('golds price')}, {w: 'price', at: c('price is')}, {w: 'is', at: c('is fear')}, {w: 'fear.', at: c('fear'), color: RED}] : [{w: 'Tension', at: c('tension'), color: GOLD}, {w: 'cools', at: c('cools'), color: GREEN}, {w: '→', at: c('some of')}, {w: 'fear', at: c('that fear'), color: RED}, {w: 'leaves.', at: c('leaves'), color: RED}]} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <rect x="1440" y="260" width="120" height="640" rx="60" fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.3)" strokeWidth="3" />
        <rect x="1440" y={260 + 640 * (1 - lvl)} width="120" height={640 * lvl} rx="60" fill={lvl > 0.6 ? RED : lvl > 0.45 ? GOLD : GREEN} style={{filter: `drop-shadow(0 0 24px ${lvl > 0.6 ? RED : GOLD})`}} />
        <circle cx="1500" cy="930" r="70" fill={lvl > 0.6 ? RED : lvl > 0.45 ? GOLD : GREEN} />
      </svg>
      <div style={{position: 'absolute', left: 1100, top: 560, fontFamily: MN, fontWeight: 700, fontSize: 30, color: ICE, width: 300, textAlign: 'right'}}>FEAR<br />IN THE PRICE</div>
      <div style={{position: 'absolute', left: 120, top: 520, display: 'flex', gap: 26}}>
        {[['TRADE', 'dollar'], ['TERRITORY', 'peace']].map(([l, ic], i) => <Panel key={i} x={i * 330} y={0} w={300} h={220} t={t - 0.8 - i * 0.5}><div style={{textAlign: 'center'}}><Icon k={ic as any} size={90} color={part === 2 ? GREEN : RED} /><div style={{fontFamily: MN, fontWeight: 700, fontSize: 28, color: WHITE, marginTop: 14}}>{l}</div></div></Panel>)}
      </div>
    </Stage>
  );
};

export const Supply1: React.FC<SP> = ({t, d, c}) => (
  <AbsoluteFill>
    <ClipBG file="c7.mp4" t={t} d={d} dim={0.2} side="left" />
    <Lower text="Third: supply" sub="mines produced a record in Q3" t={t} at={0.3} y={620} />
    <BigStat x={120} y={800} value={<><Count to={1071} start={c('record 1') - 0.2} dur={1.4} /></>} unit="tonnes" label="" t={t - c('record 1')} size={110} color={GOLD} w={900} />
  </AbsoluteFill>
);
export const Supply2: React.FC<SP> = ({t, c}) => {
  const rise = ease(0.2, 3, t, EIO);
  return (
    <Stage>
      <Kinetic t={t} x={120} y={190} size={66} maxW={1000} words={[{w: 'More', at: 0.1}, {w: 'gold', at: 0.3, color: GOLD}, {w: 'out', at: c('coming out')}, {w: 'of', at: c('of the ground')}, {w: 'the', at: c('the ground')}, {w: 'ground', at: c('ground'), color: GOLD}, {w: 'can', at: c('can cap')}, {w: 'cap', at: c('cap a'), color: RED}, {w: 'a', at: c('a rally')}, {w: 'rally.', at: c('rally'), color: RED}]} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <line x1="700" y1="420" x2="1800" y2="420" stroke={RED} strokeWidth="6" strokeDasharray="16 10" /><text x="1790" y="395" textAnchor="end" fontFamily={MN} fontWeight="700" fontSize="28" fill={RED}>CEILING</text>
        <polyline points={`700,900 900,${900 - 150 * rise} 1100,${900 - 250 * rise} 1300,${900 - 380 * rise} 1450,${Math.max(430, 900 - 470 * rise)} 1550,${Math.max(430, 900 - 470 * rise) + 12 * Math.sin(t * 6)}`} fill="none" stroke={GOLD} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 14px ${GOLD})`}} />
        {Array.from({length: 7}).map((_, i) => <Ingot key={i} id={`sp${i}`} w={110} x={180 + (i % 3) * 140} y={780 - Math.floor(i / 3) * 56 - (1 - ease(0.4 + i * 0.3, 1 + i * 0.3, t)) * 200} op={ease(0.4 + i * 0.3, 0.8 + i * 0.3, t)} />)}
      </svg>
    </Stage>
  );
};

export const Buyers4: React.FC<SP & {part: 1 | 2}> = ({t, c, part}) => {
  const rows: [string, string, string, number][] = [['Central banks', 'bank', 'SLOW DOWN', c('central banks slow', 0)], ['ETF money', 'fund', 'LEAVES', c('etf money')], ['Jewelry', 'ring', 'STAYS WEAK', c('jewelry stays')]];
  return (
    <Stage tone="red">
      <Chip x={150} y={190} text="FOURTH: THE BUYERS THEMSELVES" t={ease(0, 1, t)} />
      {(part === 1 ? rows.slice(0, 2) : rows).map(([n, ic, s, at], i) => <Panel key={i} x={150 + i * 570} y={340} w={520} h={380} t={t - (part === 1 ? 0.5 + i * 1.2 : at)} glow="rgba(255,59,48,.3)"><div style={{textAlign: 'center'}}><Icon k={ic as any} size={110} color={GOLD} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 46, color: WHITE, marginTop: 14}}>{n}</div><div style={{fontFamily: MN, fontWeight: 700, fontSize: 34, color: RED, marginTop: 14}}>{s}</div></div></Panel>)}
      {part === 2 && <Kinetic t={t} x={150} y={800} size={74} maxW={1600} words={[{w: 'Nobody', at: c('nobody'), color: RED}, {w: 'left', at: c('left to')}, {w: 'to', at: c('to buy')}, {w: 'buy', at: c('buy at')}, {w: 'at', at: c('at the top')}, {w: 'the', at: c('the top')}, {w: 'top.', at: c('top.'), color: GOLD}]} />}
    </Stage>
  );
};

export const Balance: React.FC<SP> = ({t, c}) => {
  const k = c('finely'); const ang = Math.sin(t * 1.7) * 7 * ease(0.3, 1.2, t) * Math.exp(-Math.max(0, t - k - 1.2) * 0.25);
  return (
    <Stage tone="warm">
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <polygon points="960,880 880,980 1040,980" fill="#4b5c78" /><rect x="950" y="420" width="20" height="470" fill="#4b5c78" />
        <g transform={`rotate(${ang} 960 430)`}>
          <rect x="360" y="418" width="1200" height="24" rx="12" fill={GOLD} />
          <line x1="440" y1="430" x2="440" y2="640" stroke={ICE} /><line x1="1480" y1="430" x2="1480" y2="640" stroke={ICE} />
          <rect x="300" y="640" width="280" height="14" rx="7" fill={ICE} /><rect x="1340" y="640" width="280" height="14" rx="7" fill={ICE} />
          <Ingot id="bl" w={200} x={340} y={570} shine={((t * 0.6) % 3) - 0.8} />
          <g><circle cx="1480" cy="570" r="64" fill="#26405f" stroke={ICE} strokeWidth="3" /><text x="1480" y="598" textAnchor="middle" fontFamily={HG} fontWeight="800" fontSize="84" fill={WHITE}>?</text></g>
        </g>
      </svg>
      <Kinetic t={t} x={120} y={190} size={78} maxW={1600} words={[{w: 'Outlook:', at: 0.1}, {w: '“finely', at: c('finely'), color: GOLD}, {w: 'balanced”', at: c('balanced'), color: GOLD}]} />
      <Source text="World Gold Council, Louise Street" t={t} />
    </Stage>
  );
};

export const Forecast: React.FC<SP> = ({t, c}) => {
  const {Y} = mapXY(1, 560, [0, 1], [4800, 5600]);
  return (
    <Stage tone="warm">
      <Chip x={150} y={190} text="YEAR-END FORECASTS" t={ease(0, 1, t)} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <line x1="260" y1="360" x2="260" y2="920" stroke="rgba(255,255,255,.3)" strokeWidth="3" />
        {[5600, 5400, 5200, 5000].map((v) => <g key={v}><line x1="250" x2="1500" y1={360 + Y(v)} y2={360 + Y(v)} stroke="rgba(255,255,255,.1)" strokeDasharray="4 10" /><text x="236" y={368 + Y(v)} textAnchor="end" fontFamily={MN} fontSize="26" fill={ICE}>${v.toLocaleString('en-US')}</text></g>)}
      </svg>
      <Flag x={700} y={360 + Y(5400)} label="$5,400" sub="Goldman Sachs · December" t={t - c('goldman')} dir="up" w={420} />
      <Flag x={1180} y={360 + Y(5200)} label="$5,200" sub="another bank" t={t - c('another bank')} dir="up" w={360} color={ICE} />
    </Stage>
  );
};
export const Wrong: React.FC<SP> = ({t, c}) => (
  <Stage tone="red">
    <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
      <path d="M200 720 L500 420 L700 640 L1000 340 L1250 620 L1600 300" fill="none" stroke={GOLD} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1800" strokeDashoffset={1800 * (1 - ease(0, 2.6, t))} />
      <path d="M1450 360 L1750 360" stroke={RED} strokeWidth="0" />
    </svg>
    <Kinetic t={t} x={120} y={780} size={80} maxW={1700} words={[{w: 'Wrong', at: c('wrong'), color: RED}, {w: 'in', at: c('in both')}, {w: 'both', at: c('both directions'), color: GOLD}, {w: 'directions.', at: c('directions'), color: GOLD}]} />
    <Chip x={1200} y={190} text="FORECASTS" t={ease(0, 1, t)} color={RED} />
  </Stage>
);

export const Disclaimer: React.FC<SP> = ({t, c}) => (
  <Stage>
    <Panel x={260} y={300} w={1400} h={440} t={t} glow="rgba(255,59,48,.3)">
      <div style={{display: 'flex', alignItems: 'center', gap: 40}}><Icon k="warn" size={140} color={RED} /><div><div style={{fontFamily: HG, fontWeight: 800, fontSize: 92, color: WHITE, letterSpacing: -2}}>Not investment advice.</div><div style={{fontFamily: BD, fontWeight: 500, fontSize: 40, color: ICE, marginTop: 20, opacity: ease(c('i do not'), c('i do not') + 0.5, t)}}>I do not know where gold goes next, and neither does anyone else.</div></div></div>
    </Panel>
  </Stage>
);

export const Rules3: React.FC<SP> = ({t, c}) => (
  <Stage tone="warm">
    <Kinetic t={t} x={120} y={190} size={96} maxW={1500} words={[{w: 'Three', at: c('three')}, {w: 'useful', at: c('useful')}, {w: 'rules', at: c('rules'), color: GOLD}]} />
    {[1, 2, 3].map((n, i) => <div key={n} style={{position: 'absolute', left: 260 + i * 520, top: 480, width: 400, height: 400, borderRadius: 28, border: `3px solid ${GOLD}`, background: 'rgba(242,193,78,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HG, fontWeight: 800, fontSize: 280, color: GOLD, opacity: ease(0.6 + i * 0.4, 1.1 + i * 0.4, t), transform: `scale(${0.8 + 0.2 * ease(0.6 + i * 0.4, 1.1 + i * 0.4, t, EO)})`, boxShadow: `0 0 60px ${GOLD}33`}}>{n}</div>)}
  </Stage>
);

const RuleHead: React.FC<{n: number; title: string; t: number}> = ({n, title, t}) => (
  <div style={{position: 'absolute', left: 120, top: 180, display: 'flex', alignItems: 'center', gap: 28, opacity: ease(0, 0.5, t)}}>
    <div style={{width: 110, height: 110, borderRadius: 55, background: GOLD, color: '#3b2a08', fontFamily: HG, fontWeight: 800, fontSize: 76, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 40px ${GOLD}`}}>{n}</div>
    <div style={{fontFamily: HG, fontWeight: 800, fontSize: 84, color: WHITE, letterSpacing: -2}}>{title}</div>
  </div>
);
export const R1: React.FC<SP> = ({t, c}) => (
  <Stage tone="warm">
    <RuleHead n={1} title="Ask who is buying" t={t} />
    <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: 120}).map((_, i) => { const p = ease(c('millions') - 0.2 + i * 0.01, c('millions') + 0.5 + i * 0.01, t); return <circle key={i} cx={960 + (rnd(i) - 0.5) * 1500} cy={700 + (rnd(i + 5) - 0.5) * 300} r="7" fill={ICE} opacity={p * 0.8} />; })}
      {[0, 1, 2].map((i) => <circle key={i} cx={560 + i * 400} cy={620 + (i % 2) * 40} r={90 * ease(1 + i * 0.4, 1.8 + i * 0.4, t, EO)} fill={GOLD} opacity=".9" style={{filter: `drop-shadow(0 0 30px ${GOLD})`}} />)}
    </svg>
    <Chip x={380} y={430} text="CENTRAL BANKS + FUNDS" t={t - 1.0} />
    <Chip x={1100} y={850} text="MILLIONS OF SMALL SAVERS" t={t - c('millions')} color={ICE} />
  </Stage>
);
export const R2: React.FC<SP> = ({t, c}) => {
  const fill = ease(0.4, 3.4, t, EIO);
  return (
    <Stage>
      <RuleHead n={2} title="What does the price assume?" t={t} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <rect x="740" y="330" width="440" height="600" rx="40" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.35)" strokeWidth="4" />
        <rect x="748" y={922 - 584 * fill} width="424" height={584 * fill} rx="32" fill="url(#gl)" />
        <defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={GOLD} /><stop offset="1" stopColor={GOLD2} /></linearGradient></defs>
      </svg>
      <div style={{position: 'absolute', left: 1240, top: 440, fontFamily: HG, fontWeight: 800, fontSize: 64, color: WHITE, width: 560, lineHeight: 1.05, opacity: ease(c('good news'), c('good news') + 0.5, t)}}>Good news is <span style={{color: GOLD}}>already in the price.</span></div>
      <Chip x={1240} y={720} text="AT RECORD LEVELS" t={t - c('record levels')} color={RED} />
    </Stage>
  );
};
export const R3: React.FC<SP> = ({t, c}) => {
  const split = ease(c('whether'), c('whether') + 1.4, t, EIO);
  return (
    <Stage tone="warm">
      <RuleHead n={3} title="Do not bet it all on one thing" t={t} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 1, 2].map((i) => { const x = 360 + i * 560 + (1 - split) * (1 - i) * 560 * (i === 1 ? 0 : 1), on = i === 1 ? 1 : split; return <g key={i} opacity={on}><path d={`M${x - 150} 640 H${x + 150} L${x + 120} 880 H${x - 120} Z`} fill="rgba(80,60,20,.7)" stroke={GOLD} strokeWidth="4" /><text x={x} y="940" textAnchor="middle" fontFamily={MN} fontWeight="700" fontSize="30" fill={ICE}>{['SHARES', 'GOLD', 'OTHER'][i]}</text>{Array.from({length: i === 1 ? 3 : 2}).map((_, j) => <Ingot key={j} id={`r3${i}${j}`} w={90} x={x - 110 + j * 80} y={620 - j * 4} />)}</g>; })}
      </svg>
      <Chip x={620} y={440} text={split < 0.3 ? 'ALL EGGS IN ONE BASKET' : 'SPREAD IT'} t={t - 0.6} color={split < 0.3 ? RED : GREEN} size={40} />
    </Stage>
  );
};

export const Panic: React.FC<SP> = ({t, c}) => {
  const p = ease(0, 6.4, t, EIO);
  const sell = denseSeries([[0, 100], [0.4, 108], [0.6, 82], [1, 70]], 11, 0.02, 0.02), hold = denseSeries([[0, 100], [0.4, 108], [0.6, 90], [1, 104]], 12, 0.02, 0.02);
  return (
    <Stage>
      <Chip x={150} y={190} text="ILLUSTRATION, NOT DATA" t={ease(0, 1, t)} color={ICE} />
      <div style={{position: 'absolute', left: 150, top: 340}}><LineChart series={hold} w={1150} h={520} xr={[0, 1]} yr={[60, 120]} progress={p} color={GREEN} fill={false} id="hd" /></div>
      <div style={{position: 'absolute', left: 150, top: 340}}><LineChart series={sell} w={1150} h={520} xr={[0, 1]} yr={[60, 120]} progress={p} color={RED} fill={false} id="sl" /></div>
      <div style={{position: 'absolute', left: 1360, top: 400, width: 480, fontFamily: HG, fontWeight: 800, fontSize: 52, color: RED, opacity: ease(c('panic'), c('panic') + 0.5, t)}}>Sold in a panic: lost money</div>
      <div style={{position: 'absolute', left: 1360, top: 640, width: 480, fontFamily: HG, fontWeight: 800, fontSize: 52, color: GREEN, opacity: ease(c('held'), c('held') + 0.5, t)}}>Held a small share, did nothing: far better</div>
    </Stage>
  );
};

export const Remember: React.FC<SP> = ({t, d, c}) => (
  <AbsoluteFill>
    <ClipBG file="c9.mp4" t={t} d={d} dim={0.3} side="left" />
    <Kinetic t={t} x={120} y={260} size={92} maxW={820} words={[{w: 'No', at: c('no profit'), color: RED}, {w: 'profit.', at: c('profit'), color: RED}, {w: 'No', at: c('no interest')}, {w: 'interest.', at: c('interest'), color: RED}]} />
    <Kinetic t={t} x={120} y={640} size={66} maxW={780} words={[{w: 'Its', at: c('its price')}, {w: 'price', at: c('price is')}, {w: 'is', at: c('is only')}, {w: 'only', at: c('only what')}, {w: 'what', at: c('what the')}, {w: 'the', at: c('the next')}, {w: 'next', at: c('next buyer'), color: GOLD}, {w: 'buyer', at: c('buyer will'), color: GOLD}, {w: 'will', at: c('will pay')}, {w: 'pay.', at: c('pay'), color: GOLD}]} />
  </AbsoluteFill>
);

export const WhoLeft: React.FC<SP> = ({t, c}) => {
  return (
    <Stage tone="warm">
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 18}).map((_, i) => { const gone = ease(1.0 + i * 0.1, 1.5 + i * 0.1, t) ; const last = i === 17; return <g key={i} opacity={last ? 1 : 1 - gone}><circle cx={240 + (i % 9) * 180} cy={620 + Math.floor(i / 9) * 150} r="34" fill={last ? GOLD : ICE} /><rect x={240 + (i % 9) * 180 - 16} y={620 + Math.floor(i / 9) * 150 + 40} width="32" height="52" rx="14" fill={last ? GOLD : ICE} /></g>; })}
        <Ingot id="wl" w={240} x={1400} y={330} shine={((t * 0.6) % 3) - 0.8} />
      </svg>
      <Kinetic t={t} x={120} y={190} size={80} maxW={1600} words={[{w: 'Who', at: c('who is')}, {w: 'is', at: c('is left')}, {w: 'left', at: c('left to'), color: GOLD}, {w: 'to', at: c('to buy')}, {w: 'buy', at: c('buy it')}, {w: 'it', at: c('it at')}, {w: 'at', at: c('at this')}, {w: 'this', at: c('this price')}, {w: 'price?', at: c('price'), color: GOLD}]} />
    </Stage>
  );
};

export const Mirror: React.FC<SP & {part: 1 | 2}> = ({t, d, c, part}) => {
  const trust = part === 1 ? 0.15 + 0.1 * ease(0, 3, t) : 0.15 + 0.7 * ease(c('returns') - 0.2, c('returns') + 1.6, t, EIO);
  const gold = part === 1 ? 0.5 + 0.2 * ease(c('drops') - 0.1, c('drops') + 1, t) : 0.7 - 0.5 * ease(c('returns') - 0.2, c('returns') + 1.6, t, EIO);
  return (
    <AbsoluteFill>
      <ClipBG file="c9.mp4" t={t + 3} d={14} dim={0.55} side="none" start={3} />
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <line x1="260" y1="760" x2="1660" y2="760" stroke="rgba(255,255,255,.3)" strokeWidth="6" strokeLinecap="round" />
        <circle cx={260 + 1400 * trust} cy="760" r="26" fill={GREEN} style={{filter: `drop-shadow(0 0 18px ${GREEN})`}} />
        <circle cx={260 + 1400 * trust} cy={640 - 260 * gold} r="46" fill={GOLD} stroke="#fff" strokeWidth="4" style={{filter: `drop-shadow(0 0 28px ${GOLD})`}} />
      </svg>
      <div style={{position: 'absolute', left: 260, top: 800, fontFamily: HG, fontWeight: 800, fontSize: 50, color: RED}}>LOW TRUST</div><div style={{position: 'absolute', left: 1660, top: 800, transform: 'translateX(-100%)', fontFamily: HG, fontWeight: 800, fontSize: 50, color: GREEN}}>TRUST RETURNS</div>
      <Kinetic t={t} x={120} y={200} size={86} maxW={1500} words={part === 1 ? [{w: 'Gold', at: 0.2, color: GOLD}, {w: 'is', at: 0.4}, {w: 'not', at: c('not magic')}, {w: 'magic.', at: c('magic')}, {w: 'A', at: c('a mirror')}, {w: 'mirror', at: c('mirror of'), color: GOLD, serif: true}, {w: 'of', at: c('of fear')}, {w: 'fear', at: c('fear and'), color: RED}, {w: 'and', at: c('and trust')}, {w: 'trust.', at: c('trust'), color: GREEN}] : [{w: 'Trust', at: 0.2, color: RED}, {w: 'drops', at: c('drops'), color: RED}, {w: '→', at: c('gold rises')}, {w: 'gold', at: c('gold rises'), color: GOLD}, {w: 'rises.', at: c('rises'), color: GOLD}]} />
    </AbsoluteFill>
  );
};
