// Science Today ep01 — diagrams, documents, statements and clip scenes.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {color as C, motion as M, space, radius, type as TY} from '../brand/science-today';
import {Camera, Kicker, Headline, Body, SourceTag, ChapterCard, DocCard, AltitudeLadder, Odometer, ein, eout, emove, lerp, HEAD, BODY, TNUM, W, H} from './kit';
import {SceneProps, cue, at, Tag, Words, ClipLayer, LowerThird} from './parts';

const rnd = (s: number) => { const x = Math.sin(s * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };

// ---------- chapters ----------
const CH: Record<string, [number, string, string]> = {
  ch1_card: [1, 'The dent in the shield', ''],
  ch2_card: [2, 'Where radiation touches orbit', ''],
  ch3_card: [3, 'The myth and the ancient lava', 'Two alarming claims'],
  ch4_card: [4, 'The engine beneath Africa', 'What we know for sure · what is still a hypothesis'],
  ch5_card: [5, 'Living with a growing dent', 'So why watch it so closely?'],
};
export const Chapter: React.FC<SceneProps & {id: string}> = ({id, cues}) => {
  const f = useCurrentFrame(); const [n, t, sub] = CH[id];
  const k = cues.claims ?? cues.hyp ?? cues.q; const safe = cue(cues, 'safe', f);
  return (
    <AbsoluteFill>
      <ChapterCard n={n} title={t} />
      {sub && k !== undefined ? <div style={{position: 'absolute', left: space.margin, top: 820, fontFamily: BODY, fontWeight: 600, fontSize: 36, color: C.ink.secondary, opacity: ein(k, k + M.m, f)}}>{id === 'ch4_card' ? <span><span style={{opacity: ein(at(cues, 'sure', k), at(cues, 'sure', k) + M.m, f)}}>What we know for sure</span><span style={{color: C.ink.tertiary}}> · </span><span style={{opacity: ein(k, k + M.m, f), color: C.accent}}>what is still a hypothesis</span></span> : sub}</div> : null}
      {id === 'ch5_card' ? <div style={{position: 'absolute', left: space.margin, top: 880, display: 'flex', gap: 34, fontFamily: BODY, fontWeight: 600, fontSize: 30, color: C.ink.primary, opacity: safe}}><span>✓ No flip tomorrow</span><span>✓ Passengers safe</span></div> : null}
    </AbsoluteFill>
  );
};

// ---------- clips ----------
const CLIPTXT: Record<string, [string, string]> = {
  ch1_ocean: ['Between South America and Africa', 'South Atlantic Ocean'],
  ch1_rio: ['Inside the anomaly · on the ground', 'Rio de Janeiro'],
  ch1_compass: ['On the ground', 'Compasses still work'],
  ch2_iss: ['About 420 km up', 'International Space Station'],
  ch2_flyq: ['A scary question', 'What about passengers?'],
  ch3_plane: ['Meier et al. · 2023', 'The Atlantic Kiss flight · 13 km'],
};
export const Clip: React.FC<SceneProps & {id: string}> = ({id, cues, dur, clip}) => {
  const f = useCurrentFrame(); const names = (clip || 'ocean_dark').split('|');
  const swap = cues.cape !== undefined && f >= cues.cape;
  const [k, t] = CLIPTXT[id] || ['', ''];
  const xt = cue(cues, 'xtal', f, 30);
  return (
    <AbsoluteFill>
      <ClipLayer name={swap ? names[1] : names[0]} len={dur} from={id === 'ch3_plane' ? 240 : 0} />
      {id === 'ch1_rio' ? (swap ? <LowerThird key="c" k="Inside the anomaly · on the ground" t="Cape Town" d={at(cues, 'cape') + 4} /> : <LowerThird k={k} t={t} />) : null}
      {id === 'ch2_flyq' ? <LowerThird k={k} t={t} d={at(cues, 'q', 20)} /> : null}
      {id === 'ch2_flyq' ? <svg width={W} height={H} style={{position: 'absolute'}}><path d={`M0,${lerp(140, 420, cue(cues, 'dip', f, 40))} C600,${lerp(140, 520, cue(cues, 'dip', f, 40))} 1300,${lerp(140, 520, cue(cues, 'dip', f, 40))} 1920,${lerp(140, 420, cue(cues, 'dip', f, 40))}`} fill="none" stroke={C.down} strokeWidth={4} strokeDasharray="14 10" opacity={cue(cues, 'dip', f)} /></svg> : null}
      {id === 'ch3_plane' ? <><Tag t="Meier et al." x={space.margin} y={170} p={cue(cues, 'team', f)} /><LowerThird k={k} t={t} d={at(cues, 'name', 30)} /></> : null}
      {['ch1_ocean', 'ch1_compass', 'ch2_iss'].includes(id) ? <LowerThird k={k} t={t} /> : null}
      {id === 'ch3_lava' ? <Crystals p={xt} /> : null}
      {id === 'ch3_lava' ? <LowerThird k="As lava cools" t="Iron-rich grains lock in the field" d={at(cues, 'xtal', 10)} /> : null}
      <SourceTag t={`Footage: Pexels`} y={H - 60} d={4} />
    </AbsoluteFill>
  );
};
const Crystals: React.FC<{p: number}> = ({p}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', right: 140, top: 160, width: 560, height: 420, borderRadius: radius.lg, background: 'rgba(5,24,30,0.72)', border: `1.5px solid ${C.stroke}`, opacity: p}}>
      <svg width={560} height={420}>
        <line x1={60} y1={60} x2={500} y2={60} stroke={C.accent} strokeWidth={4} /><path d="M480,48 L500,60 L480,72" fill="none" stroke={C.accent} strokeWidth={4} />
        <text x={60} y={44} fontFamily={HEAD} fontWeight={600} fontSize={22} fill={C.accent}>FIELD DIRECTION</text>
        {Array.from({length: 24}, (_, i) => { const x = 70 + (i % 6) * 84, y = 130 + Math.floor(i / 6) * 72; const a0 = rnd(i) * 360; const a = lerp(a0, 0, Math.min(1, p * 1.2)) + (1 - p) * 10 * Math.sin(f / 5 + i);
          return <g key={i} transform={`translate(${x},${y}) rotate(${a})`}><rect x={-22} y={-7} width={44} height={14} rx={4} fill={p > 0.8 ? C.accent : '#8a9a97'} /><circle cx={18} cy={0} r={4} fill={C.bg.base} /></g>; })}
      </svg>
    </div>
  );
};

export const Question: React.FC<SceneProps> = ({cues, dur, clip}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ClipLayer name={clip || 'ocean_calm'} len={dur} scrim={0.7} />
      <Words t="So why do space agencies treat this empty stretch of ocean like a" y={330} w={1300} size={84} d={4} />
      <div style={{position: 'absolute', left: space.margin, top: 620, fontFamily: HEAD, fontWeight: 700, fontSize: 140, color: C.accent, letterSpacing: '-0.03em', opacity: cue(cues, 'mf', f), transform: `translateY(${(1 - cue(cues, 'mf', f)) * 30}px)`}}>minefield?</div>
      <SourceTag t="Footage: Pexels" y={H - 60} d={4} />
    </AbsoluteFill>
  );
};

// ---------- documents ----------
type DocSpec = {journal: string; meta: string; title: string; lines: string[]; hi: number[]; keys: string[]; kicker: string; head: string; hiW?: number[]; src: string};
const DOCS: Record<string, DocSpec> = {
  ch1_finlay: {journal: 'Physics of the Earth and Planetary Interiors', meta: 'Finlay, Kloss & Gillet · 2025 · vol. 368, 107447', title: 'Core field changes from eleven years of Swarm satellite observations',
    lines: ['Swarm satellite data, 2014.0 → 2025.0', 'At the Earth’s surface, the region in the South Atlantic', 'where the field strength is weakest (below 26,000 nT)', 'has expanded by 0.9% of the Earth’s surface.'], hi: [0, 3], keys: ['hl', 'push'], kicker: 'The evidence', head: 'Eleven years of Swarm data', src: 'doi.org/10.1016/j.pepi.2025.107447'},
  ch2_stsci: {journal: 'Space Telescope Science Institute', meta: 'HST Primer · Orbital constraints · summary', title: 'The South Atlantic Anomaly and Hubble',
    lines: ['Hubble’s detectors are protected during SAA passages.', 'No astronomical observations are made inside the SAA.', 'SAA passages limit uninterrupted observing', 'to about 5–6 orbits per day.'], hi: [1, 3], keys: ['hl', 'hl'], kicker: 'Hubble’s rule book', head: 'No observations inside the zone', src: 'hst-docs.stsci.edu · HST Primer'},
  ch2_jaxa: {journal: 'JAXA · Hitomi (ASTRO-H)', meta: 'Anomaly investigation report · 2016 · summary', title: 'Hitomi loss: root cause analysis',
    lines: ['Attitude error after a star-tracker problem during an SAA pass.', 'Root cause: a software and commanding error.', 'The spacecraft spun faster instead of steadying.', 'Solar panels and other parts broke away.'], hi: [1, 2, 3], keys: ['soft', 'spin', 'panels'], kicker: 'The investigation', head: 'What actually killed Hitomi', src: 'global.jaxa.jp'},
  ch3_meier: {journal: 'Scientific Reports', meta: 'Meier et al. · 2023 · 13:9348 · doi.org/10.1038/s41598-023-36190-5', title: 'Impact of the South Atlantic Anomaly on radiation exposure at flight altitudes during solar minimum',
    lines: ['… an altitude of 13 km in a unique', 'flight mission—Atlantic Kiss.', 'No indication of increased radiation', 'exposure was found.'], hi: [0, 2, 3], keys: ['alt', 'hl', 'hl'], kicker: 'Claim 1 · tested', head: 'At cruising altitude, nothing extra', src: 'Scientific Reports 13:9348 (2023)'},
  ch3_engbers: {journal: 'PNAS · Proceedings of the National Academy of Sciences', meta: 'Engbers, Biggin & Bono · 2020 · 117(31):18258', title: 'Elevated paleomagnetic dispersion at Saint Helena suggests long-lived anomalous behavior in the South Atlantic',
    lines: ['Lavas from 34 eruptions on Saint Helena,', '8 to 11 million years old.', 'Field directions far more scattered', 'than expected at that latitude.'], hi: [0, 1], keys: ['n', 'age'], kicker: 'The lava record', head: '34 eruptions, 8–11 million years old', src: 'doi.org/10.1073/pnas.2001217117'},
  ch4_tarduno: {journal: 'Nature Communications', meta: 'Tarduno et al. · 2015 · 6:7865', title: 'Antiquity of the South Atlantic Anomaly and evidence for top-down control on the geodynamo',
    lines: ['… core flux expulsion promoted by the unusual', 'core–mantle boundary composition and structure', 'beneath southern Africa defined by the African', 'large low shear velocity province (LLSVP).'], hi: [2, 3], keys: ['hl', 'hl'], kicker: 'The hypothesis', head: 'Something huge beneath Africa', src: 'doi.org/10.1038/ncomms8865'},
  ch5_esa: {journal: 'European Space Agency · Swarm', meta: 'News · 13 October 2025', title: 'Swarm reveals growing weak spot in Earth’s magnetic field',
    lines: ['Satellites over the region face higher radiation doses,', 'which can lead to malfunctions or damage', 'to critical hardware, and even blackouts.'], hi: [0, 1, 2], keys: ['b', 'b', 'c'], kicker: 'What missions need', head: 'Updated maps · smarter software · onboard monitors', src: 'esa.int · Swarm'},
};
export const Doc: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const d = DOCS[id];
  const hiAts = d.keys.map((k) => at(cues, k, 24));
  const push = id === 'ch1_finlay' ? cue(cues, 'push', f, 40) : 0;
  const n = id === 'ch3_engbers' ? cue(cues, 'n', f) : 0; const pn = id === 'ch3_engbers' ? cue(cues, 'pnas', f) : 0;
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.04}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + push * 0.12})`, transformOrigin: '72% 62%'}}>
          <DocCard d={4} journal={d.journal} meta={d.meta} title={d.title} lines={d.lines} hi={d.hi} hiAts={hiAts} x={900} y={150} w={860} />
        </div>
      </Camera>
      <Kicker t={d.kicker} y={170} />
      <Headline t={d.head} y={230} w={680} size={72} d={2} />
      {id === 'ch5_esa' ? <div style={{position: 'absolute', left: space.margin, top: 560, display: 'flex', flexDirection: 'column', gap: 18}}>
        {['Updated field models (Swarm)', 'Smarter, failure-proof software', 'Onboard particle monitors'].map((t, i) => <Tag key={i} t={`${i + 1}  ${t}`} x={0} y={i * 78} p={i === 0 ? ein(4, 4 + M.m, f) : cue(cues, i === 1 ? 'b' : 'c', f)} c={i === 0 ? C.accent : C.ink.primary} />)}
      </div> : null}
      {id === 'ch3_engbers' ? <><Tag t="34 eruptions" x={space.margin} y={560} p={n} c={C.accent} /><Tag t="8–11 million years old" x={space.margin} y={640} p={cue(cues, 'age', f)} c={C.accent} /><Tag t="PNAS · 2020" x={space.margin} y={720} p={pn} /></> : null}
      <SourceTag t={`Source: ${d.src}`} d={10} />
    </AbsoluteFill>
  );
};

// ---------- statements ----------
const ST: Record<string, {t: string; hi: number[]; sub?: string; key?: string}> = {
  ch2_glitch: {t: 'Sometimes a small glitch sets off a much bigger disaster', hi: [7, 8]},
  ch2_trigger: {t: 'The anomaly didn’t kill Hitomi on its own. It pulled the trigger.', hi: [9, 10]},
  ch3_head: {t: 'The ancient lava turned the doomsday story on its head', hi: [5, 6]},
  syn_clock: {t: 'Not a countdown clock', hi: [2, 3], sub: 'A local change in the deep Earth, playing out in real time', key: 'local'},
  syn_bermuda: {t: '“The Bermuda Triangle of space”', hi: [1, 2], sub: 'Mysterious? Sinister? Neither.', key: 'x'},
};
export const Statement: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const s = ST[id]; const sub = s.key ? cue(cues, s.key, f) : 0;
  const tri = cue(cues, 'tri', f, 40);
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.03}>
        {id === 'syn_clock' ? <svg width={W} height={H} style={{position: 'absolute'}}><g transform="translate(1520,300)" opacity={ein(0, 20, f)}><circle r={130} fill="none" stroke={C.ink.tertiary} strokeWidth={6} /><line x1={0} y1={0} x2={0} y2={-90} stroke={C.ink.tertiary} strokeWidth={6} transform={`rotate(${f * 2})`} /><line x1={-150} y1={150} x2={150} y2={-150} stroke={C.down} strokeWidth={8} strokeDasharray={430} strokeDashoffset={430 * (1 - ein(12, 30, f))} /></g></svg> : null}
        {id === 'syn_bermuda' ? <svg width={W} height={H} style={{position: 'absolute'}}><path d="M1300,180 L1720,700 L980,700 Z" fill="none" stroke={C.accent} strokeWidth={4} strokeDasharray={1800} strokeDashoffset={1800 * (1 - tri)} opacity={1 - sub * 0.7} /></svg> : null}
        <Words t={s.t} y={id === 'syn_clock' || id === 'syn_bermuda' ? 360 : 380} w={1400} size={id === 'syn_clock' ? 140 : 96} hi={s.hi} d={3} />
        {id === 'syn_bermuda' ? <div style={{position: 'absolute', left: space.margin, top: 560, height: 8, width: 1100 * sub, background: C.down}} /> : null}
        {s.sub ? <div style={{position: 'absolute', left: space.margin, top: id === 'syn_clock' ? 720 : 680, fontFamily: BODY, fontWeight: 600, fontSize: 44, color: C.ink.secondary, opacity: sub, transform: `translateY(${(1 - sub) * 16}px)`}}>{s.sub}</div> : null}
      </Camera>
    </AbsoluteFill>
  );
};

// ---------- magnetosphere ----------
export const Magnetosphere: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const cx = 1160, cy = 560, R = 120; const dfl = Math.max(0.35, cue(cues, 'deflect', f, 40));
  const lines: string[] = [];
  for (const L of [1.8, 2.5, 3.4, 4.5]) for (const side of [-1, 1]) { const pts: string[] = []; for (let i = -80; i <= 80; i += 4) { const lat = (i * Math.PI) / 180; const r = L * R * Math.cos(lat) ** 2; pts.push(`${cx + side * r * Math.cos(lat) * (side < 0 ? 0.8 : 1.25)},${cy - r * Math.sin(lat)}`); } lines.push('M' + pts.join(' L')); }
  return (
    <AbsoluteFill>
      <Camera len={dur}>
        <div style={{position: 'absolute', left: -300, top: cy - 500, width: 700, height: 1000, background: 'radial-gradient(circle at 20% 50%, rgba(245,200,76,0.55), rgba(245,200,76,0.08) 45%, transparent 70%)'}} />
        <svg width={W} height={H} style={{position: 'absolute'}}>
          {lines.map((d, i) => <path key={i} d={d} fill="none" stroke={C.signal} strokeWidth={2.5} opacity={0.75} strokeDasharray={2400} strokeDashoffset={2400 * (1 - ein(i * 2, i * 2 + 40, f))} />)}
          <path d={`M${cx - 560},${cy - 520} Q${cx - 760},${cy} ${cx - 560},${cy + 520}`} fill="none" stroke={C.signal} strokeWidth={2} strokeDasharray="10 12" opacity={0.6 * dfl} />
          {Array.from({length: 46}, (_, i) => { const y0 = 140 + rnd(i) * 800; const sp = 9 + rnd(i + 3) * 7; const x = ((f * sp + rnd(i + 9) * 1900) % 1500) - 60;
            const near = Math.max(0, 1 - Math.abs(y0 - cy) / 460); const bend = x > cx - 760 ? Math.min(1, (x - (cx - 760)) / 300) : 0; const y = y0 + Math.sign(y0 - cy || 1) * bend * near * 340 * dfl;
            return <line key={i} x1={x - 50} y1={y - (bend > 0 ? Math.sign(y0 - cy) * near * 20 * dfl : 0)} x2={x} y2={y} stroke={C.accent} strokeWidth={3} strokeLinecap="round" opacity={0.85} />; })}
          <circle cx={cx} cy={cy} r={R} fill={C.deep} stroke={C.signal} strokeWidth={2} />
          <ellipse cx={cx} cy={cy} rx={R} ry={R * 0.25} fill="none" stroke={C.stroke} />
        </svg>
      </Camera>
      <Kicker t="Earth's magnetic shield" y={150} />
      <Tag t="Charged particles from the Sun" x={space.margin} y={830} p={ein(10, 30, f)} c={C.accent} />
      <Tag t="Deflected by the magnetic field" x={1200} y={880} p={cue(cues, 'deflect', f)} c={C.signal} />
      <SourceTag t="Schematic, not to scale" d={10} />
    </AbsoluteFill>
  );
};

// ---------- ceiling of radiation ----------
export const Ceiling: React.FC<SceneProps> = ({cues}) => {
  const f = useCurrentFrame(); const d = cue(cues, 'drop', f, 50);
  const top = 260; const orbitY = 650;
  const path = `M0,${top} L540,${top} C760,${top} 760,${lerp(top, orbitY - 10, d)} 960,${lerp(top, orbitY - 10, d)} C1160,${lerp(top, orbitY - 10, d)} 1160,${top} 1380,${top} L1920,${top} L1920,0 L0,0 Z`;
  return (
    <AbsoluteFill>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="rad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.down} stopOpacity={0.05} /><stop offset="1" stopColor={C.down} stopOpacity={0.45} /></linearGradient></defs>
        <path d={path} fill="url(#rad)" stroke={C.down} strokeWidth={3} />
        <line x1={0} y1={orbitY} x2={W} y2={orbitY} stroke={d > 0.8 ? C.down : C.signal} strokeWidth={3} strokeDasharray="14 10" />
        <ellipse cx={W / 2} cy={H + 2600} rx={3600} ry={2800} fill={C.bg.raised} stroke={C.signal} strokeWidth={2} />
        <text x={space.margin} y={orbitY - 20} fontFamily={HEAD} fontWeight={600} fontSize={26} fill={C.signal} letterSpacing="2">LOW EARTH ORBIT</text>
        <text x={space.margin} y={top - 24} fontFamily={HEAD} fontWeight={600} fontSize={26} fill={C.down} letterSpacing="2">CEILING OF SPACE RADIATION</text>
        <text x={W / 2} y={orbitY + 60} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={30} fill={C.accent} opacity={d}>over the South Atlantic</text>
      </svg>
      <Words t="A couple of hundred kilometres up" y={830} w={1400} size={64} d={4} />
      <SourceTag t="Schematic, not to scale" y={H - 60} d={10} />
    </AbsoluteFill>
  );
};

// ---------- Van Allen belts, side view ----------
export const VanAllen: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const cx = 1180, cy = 560, R = 150;
  const sag = cue(cues, 'sag', f, 50); const south = cue(cues, 'south', f); const leo = cue(cues, 'leo', f); const k200 = cue(cues, 'k200', f); const trap = cue(cues, 'trap', f);
  // belt cross-sections: crescents between L1..L2 along dipole lines; inner belt left lobe (South Atlantic side) sags inward
  const lobe = (L1: number, L2: number, side: number, sagAmt: number) => { const pts: string[] = []; const back: string[] = [];
    for (let i = -50; i <= 50; i += 3) { const lat = (i * Math.PI) / 180; const k = side < 0 ? 1 - sagAmt * Math.exp(-(((i + 18) / 22) ** 2)) * 0.45 : 1;
      const r1 = L1 * R * Math.cos(lat) ** 2 * k, r2 = L2 * R * Math.cos(lat) ** 2 * (side < 0 ? 1 - sagAmt * 0.12 : 1);
      pts.push(`${cx + side * r1 * Math.cos(lat)},${cy - r1 * Math.sin(lat)}`); back.unshift(`${cx + side * r2 * Math.cos(lat)},${cy - r2 * Math.sin(lat)}`); }
    return 'M' + pts.concat(back).join(' L') + ' Z'; };
  const grow = ein(0, 40, f);
  const fl: string[] = []; for (const L of [1.5, 2.2, 3.2, 4.6]) for (const side of [-1, 1]) { const pts: string[] = []; for (let i = -70; i <= 70; i += 4) { const lat = (i * Math.PI) / 180; const r = L * R * Math.cos(lat) ** 2; pts.push(`${cx + side * r * Math.cos(lat)},${cy - r * Math.sin(lat)}`); } fl.push('M' + pts.join(' L')); }
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.05}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          {fl.map((d, i) => <path key={i} d={d} fill="none" stroke={C.stroke} strokeWidth={2} />)}
          <path d={lobe(3.0, 4.6, 1, 0)} fill={C.signal} opacity={0.28 * grow} /><path d={lobe(3.0, 4.6, -1, 0)} fill={C.signal} opacity={0.28 * grow} />
          <path d={lobe(1.25, 2.0, 1, 0)} fill={C.down} opacity={0.55 * grow} /><path d={lobe(1.25, 2.0, -1, sag)} fill={C.down} opacity={0.55 * grow + 0.25 * sag} />
          {Array.from({length: 18}, (_, i) => { const L = 1.3 + rnd(i) * 0.6; const ph = f / (8 + rnd(i + 4) * 6) + rnd(i) * 9; const lat = Math.sin(ph) * 0.7; const side = i % 2 ? 1 : -1; const r = L * R * Math.cos(lat) ** 2;
            return <circle key={i} cx={cx + side * r * Math.cos(lat)} cy={cy - r * Math.sin(lat)} r={4} fill={C.ink.primary} opacity={trap} />; })}
          <circle cx={cx} cy={cy} r={R} fill={C.deep} stroke={C.signal} strokeWidth={2} />
          <path d={`M${cx - R * 0.98},${cy + R * 0.2} A${R},${R} 0 0,1 ${cx - R * 0.55},${cy + R * 0.83}`} fill="none" stroke={C.accent} strokeWidth={8} opacity={south} />
          <circle cx={cx} cy={cy} r={R * 1.12} fill="none" stroke={C.ink.primary} strokeWidth={2} strokeDasharray="6 8" opacity={leo} />
        </svg>
      </Camera>
      <Kicker t="Van Allen radiation belts" y={150} />
      <Headline t="Trapped by our magnetic field" y={210} w={620} size={76} d={2} />
      <Tag t="Inner belt · protons" x={1520} y={340} p={grow} c={C.down} />
      <Tag t="Outer belt · electrons" x={1520} y={220} p={grow} c={C.signal} />
      <Tag t="Low Earth orbit" x={space.margin} y={520} p={leo} />
      <Tag t="South Atlantic side" x={space.margin} y={600} p={south} c={C.accent} />
      <Tag t="Inner belt sags to ~200 km" x={space.margin} y={680} p={k200} c={C.down} />
      <SourceTag t="NASA (inner belt ~200 km over the SAA) · schematic, not to scale" d={10} />
    </AbsoluteFill>
  );
};

// ---------- altitude ladder ----------
export const Ladder: React.FC<SceneProps & {id: string}> = ({id, cues}) => {
  const f = useCurrentFrame(); const iss = id === 'ch2_issalt';
  return (
    <AbsoluteFill>
      <Kicker t={iss ? 'International Space Station' : 'Chapter 2 · where radiation touches orbit'} y={150} />
      <Headline t={iss ? 'Orbiting right through the sagging belt' : 'Right in the path of satellites and astronauts'} y={210} w={760} size={80} hi={iss ? [3, 4] : [3]} d={2} />
      <AltitudeLadder items={iss ? [{km: 420, label: 'ISS', hot: true}] : [{km: 420, label: 'ISS'}, {km: 650, label: 'AstroSat', hot: true}]} band={[200, 800]} maxKm={800} d={iss ? 0 : at(cues, 'items', 6) - 6} y={290} h={620} />
      {iss ? <div style={{position: 'absolute', left: 1460, top: 300, width: 200, height: 520, borderRadius: 100, boxShadow: `0 0 ${40 * cue(cues, 'sag', f)}px ${C.down}`, opacity: 0.5 * cue(cues, 'sag', f)}} /> : null}
      <SourceTag t="NASA (ISS ~420 km; belt ~200 km over the SAA) · HEASARC (AstroSat 650 km)" d={10} />
    </AbsoluteFill>
  );
};

// ---------- single-event upset ----------
export const BitFlip: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const fl = at(cues, 'flip', 60); const hit = ein(fl - 18, fl, f); const flipped = f >= fl;
  const data = cue(cues, 'data', f); const cpu = cue(cues, 'cpu', f);
  const cols = 16, rows = 8, s = 64, x0 = 820, y0 = 240; const tx = x0 + 9 * s + 32, ty = y0 + 3 * s + 32;
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.06}>
        <div style={{position: 'absolute', left: x0 - 30, top: y0 - 30, width: cols * s + 60, height: rows * s + 60, borderRadius: radius.lg, background: 'linear-gradient(135deg, #0d3a44, #082a32)', border: `2px solid ${C.stroke}`}} />
        {Array.from({length: rows * cols}, (_, i) => { const c = i % cols, r = Math.floor(i / cols); const isT = c === 9 && r === 3; const v = isT ? (flipped ? 1 : 0) : (rnd(i) > 0.5 ? 1 : 0);
          const glitch = r === 6 && data > 0 && rnd(i + Math.floor(f / 3)) > 0.5;
          return <div key={i} style={{position: 'absolute', left: x0 + c * s, top: y0 + r * s, width: s - 8, height: s - 8, borderRadius: 8, background: isT && flipped ? C.accent : glitch ? C.down : 'rgba(244,251,248,0.06)', border: `1px solid ${C.stroke}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: isT && flipped ? C.bg.base : C.ink.tertiary, ...TNUM}}>{glitch ? (v ? 0 : 1) : v}</div>; })}
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <line x1={lerp(tx + 700, tx, hit) + 0} y1={lerp(ty - 520, ty, hit)} x2={lerp(tx + 760, tx + 30, hit)} y2={lerp(ty - 590, ty - 35, hit)} stroke={C.down} strokeWidth={6} strokeLinecap="round" opacity={hit > 0 && f < fl + 6 ? 1 : 0} />
          <circle cx={tx} cy={ty} r={20 + 120 * ein(fl, fl + 14, f)} fill="none" stroke={C.accent} strokeWidth={4} opacity={f >= fl ? 1 - ein(fl, fl + 14, f) : 0} />
        </svg>
        <div style={{position: 'absolute', left: x0, top: y0 + rows * s + 50, padding: '16px 24px', borderRadius: radius.sm, border: `2px solid ${cpu > 0 && Math.floor(f / 4) % 2 ? C.down : C.stroke}`, background: C.bg.raised, opacity: cpu, fontFamily: HEAD, fontWeight: 700, fontSize: 28, color: C.ink.primary}}>FLIGHT COMPUTER</div>
      </Camera>
      <Kicker t="When a proton hits a chip" y={150} />
      <Words t={flipped ? '0 → 1' : 'One bit'} y={220} w={600} size={120} d={flipped ? fl : 0} c={flipped ? C.accent : C.ink.primary} />
      <Tag t="Single-event upset" x={space.margin} y={430} p={cue(cues, 'name', f)} c={C.accent} size={34} />
      <Tag t="At best: corrupted data" x={space.margin} y={530} p={data} />
      <Tag t="At worst: a confused flight computer" x={space.margin} y={610} p={cpu} c={C.down} />
      <SourceTag t="Schematic · NASA: SAA particles can disrupt onboard electronics" d={10} />
    </AbsoluteFill>
  );
};

// ---------- AstroSat charged particle monitor ----------
export const CPM: React.FC<SceneProps> = ({cues}) => {
  const f = useCurrentFrame(); const rise = cue(cues, 'rise', f, 40); const low = cue(cues, 'lower', f, 30); const clr = cue(cues, 'clear', f, 40);
  const level = Math.max(0.1, rise - clr * 0.9); const hv = 1 - low + clr;
  return (
    <AbsoluteFill>
      <Kicker t="ISRO's safeguard on AstroSat" y={150} />
      <Headline t="A charged particle monitor" y={210} w={900} size={84} hi={[2, 3]} d={2} />
      <div style={{position: 'absolute', left: 200, top: 460, width: 520, height: 400, borderRadius: radius.lg, background: C.bg.raised, border: `1.5px solid ${C.stroke}`}}>
        <div style={{position: 'absolute', left: 30, top: 24, fontFamily: HEAD, fontWeight: 600, fontSize: 24, letterSpacing: '0.08em', color: C.ink.secondary}}>PARTICLE COUNT</div>
        {Array.from({length: 12}, (_, i) => <div key={i} style={{position: 'absolute', left: 40 + i * 38, bottom: 40, width: 26, height: 280 * Math.max(0.05, Math.min(1, level * (0.75 + 0.25 * rnd(i + Math.floor(f / 4))))), borderRadius: 4, background: level > 0.6 ? C.down : C.signal}} />)}
      </div>
      <div style={{position: 'absolute', left: 820, top: 460, width: 900, height: 400, borderRadius: radius.lg, background: C.bg.raised, border: `1.5px solid ${C.stroke}`}}>
        <div style={{position: 'absolute', left: 30, top: 24, fontFamily: HEAD, fontWeight: 600, fontSize: 24, letterSpacing: '0.08em', color: C.ink.secondary}}>X-RAY INSTRUMENTS · HIGH VOLTAGE</div>
        <svg width={900} height={400} style={{position: 'absolute'}}>
          <path d="M150,300 A150,150 0 0,1 450,300" fill="none" stroke={C.stroke} strokeWidth={22} strokeLinecap="round" />
          <path d="M150,300 A150,150 0 0,1 450,300" fill="none" stroke={hv > 0.5 ? C.signal : C.accent} strokeWidth={22} strokeLinecap="round" strokeDasharray={472} strokeDashoffset={472 * (1 - Math.max(0.08, Math.min(1, hv)))} />
          <text x={300} y={290} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={44} fill={C.ink.primary}>{hv > 0.5 ? 'HV ON' : 'HV LOW'}</text>
          {[0, 1, 2].map((i) => <rect key={i} x={560 + i * 100} y={150} width={70} height={150} rx={10} fill={C.signal} opacity={0.2 + 0.7 * Math.max(0.1, Math.min(1, hv))} />)}
        </svg>
      </div>
      <Tag t="Radiation rises → lower the voltage" x={200} y={900} p={low} c={C.accent} />
      <Tag t="Zone cleared → back to work" x={1000} y={900} p={clr} c={C.signal} />
      <SourceTag t="Schematic · IUCAA/ISRO: AstroSat CPM ramps down instrument high voltage in the SAA" d={10} />
    </AbsoluteFill>
  );
};

// ---------- Hitomi cost ----------
export const Hitomi: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camera len={dur}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <g transform={`translate(1380,480) rotate(${-8 + f * 0.03})`} opacity={ein(0, 24, f)}>
            <rect x={-70} y={-190} width={140} height={380} rx={22} fill={C.bg.raised} stroke={C.ink.secondary} strokeWidth={3} />
            <rect x={-300} y={-60} width={210} height={120} rx={8} fill={C.deep} stroke={C.signal} strokeWidth={2} /><rect x={90} y={-60} width={210} height={120} rx={8} fill={C.deep} stroke={C.signal} strokeWidth={2} />
            {[-1, 1].map((s) => Array.from({length: 4}, (_, i) => <line key={s + '' + i} x1={s * (90 + i * 52 + 26)} y1={-60} x2={s * (90 + i * 52 + 26)} y2={60} stroke={C.signal} strokeWidth={1} opacity={0.5} />))}
            <rect x={-30} y={190} width={60} height={260} rx={8} fill={C.bg.raised} stroke={C.ink.tertiary} strokeWidth={2} />
          </g>
        </svg>
      </Camera>
      <Kicker t="Japan · March 2016" y={150} />
      <Headline t="Hitomi" y={210} w={600} size={120} d={at(cues, 'name', 0)} hi={[0]} />
      <Tag t="JAXA flagship X-ray observatory" x={space.margin} y={370} p={cue(cues, 'jaxa', f)} />
      <div style={{position: 'absolute', left: space.margin, top: 480, opacity: cue(cues, 'yen', f, M.s, -10)}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}><span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 120, color: C.ink.primary}}>¥</span><Odometer v={31} d={at(cues, 'yen')} size={180} /><span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 72, color: C.accent}}>billion</span></div>
      </div>
      <div style={{position: 'absolute', left: space.margin, top: 720, fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: C.ink.secondary, opacity: cue(cues, 'usd', f), ...TNUM}}>≈ $286 million</div>
      <SourceTag t="Nature News 2016 · JAXA · spacecraft drawing generic" d={10} />
    </AbsoluteFill>
  );
};

// ---------- chain of failure ----------
export const Chain: React.FC<SceneProps> = ({cues}) => {
  const f = useCurrentFrame(); const c0 = at(cues, 'star', 10); const ch = at(cues, 'chain', 60);
  const nodes = ['Star tracker glitches in the SAA', 'Attitude estimate goes wrong', 'Thrusters spin it faster', 'Solar panels break away'];
  return (
    <AbsoluteFill>
      <Kicker t="Hitomi · a chain of failures" y={150} />
      {nodes.map((n, i) => { const t0 = i === 0 ? c0 : ch + (i - 1) * 24; const p = ein(t0, t0 + M.m, f); const x = 130 + i * 430;
        return <React.Fragment key={i}>
          {i > 0 ? <div style={{position: 'absolute', left: x - 30, top: 538, width: 30 * p, height: 4, background: C.accent}} /> : null}
          <div style={{position: 'absolute', left: x, top: 400, width: 400, height: 280, borderRadius: radius.lg, padding: 30, boxSizing: 'border-box', background: C.bg.raised, border: `2px solid ${p > 0.5 ? (i === 3 ? C.down : C.accent) : C.stroke}`, opacity: 0.25 + 0.75 * p, transform: `translateY(${(1 - p) * 20}px)`}}>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: i === 3 ? C.down : C.accent, ...TNUM}}>{i + 1}</div>
            <div style={{marginTop: 10, fontFamily: BODY, fontWeight: 600, fontSize: 38, lineHeight: 1.2, color: C.ink.primary}}>{n}</div>
          </div>
        </React.Fragment>; })}
      <SourceTag t="JAXA Hitomi anomaly investigation (2016) · simplified" d={10} />
    </AbsoluteFill>
  );
};

// ---------- two claims ----------
export const Claims: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const two = id === 'ch3_claim2';
  const c1 = two ? 1 : ein(0, M.l, f); const c2 = two ? 1 : cue(cues, 'c2', f, M.l); const test = cue(cues, 'test', f); const f1 = cue(cues, 'f1', f);
  const card = (n: number, t: string, p: number, x: number, dim: number, hl: number) => (
    <div style={{position: 'absolute', left: x, top: 300, width: 760, padding: 40, boxSizing: 'border-box', borderRadius: radius.lg, background: '#EEF3F1', boxShadow: '0 30px 80px rgba(0,0,0,0.38)', opacity: p * (1 - dim * 0.75), transform: `translateY(${(1 - p) * 40}px) rotate(${n === 1 ? -1.5 : 1.5}deg)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16}}><div style={{width: 56, height: 56, borderRadius: 28, background: '#C9D4D1'}} /><div><div style={{width: 180, height: 14, borderRadius: 7, background: '#C9D4D1'}} /><div style={{marginTop: 8, width: 110, height: 12, borderRadius: 6, background: '#DDE5E3'}} /></div></div>
      <div style={{marginTop: 28, fontFamily: HEAD, fontWeight: 700, fontSize: 42, lineHeight: 1.18, color: '#0B1D1F', background: hl > 0 ? `linear-gradient(90deg, ${C.highlighter} ${hl * 100}%, transparent ${hl * 100}%)` : undefined}}>{t}</div>
      <div style={{marginTop: 24, fontFamily: HEAD, fontWeight: 700, fontSize: 24, letterSpacing: '0.1em', color: '#B4473A'}}>CLAIM {n}</div>
    </div>);
  return (
    <AbsoluteFill>
      <Kicker t="What social media says" y={150} />
      <Camera len={dur} from={1} to={1.05}><div style={{position: 'absolute', inset: 0, transform: `translateY(${Math.sin(f / 40) * 6}px)`}}>
      {card(1, '“Passengers flying between South America and Africa soak up dangerous space radiation”', c1, 160, two ? 1 : 0, cue(cues, 'c1', f, 40))}
      {card(2, '“The growing weak spot is the start of a magnetic pole flip”', c2, 1000, f1, 0)}
      </div></Camera>
      <div style={{position: 'absolute', left: W / 2 - 330, top: 840, padding: '14px 30px', border: `4px solid ${C.accent}`, borderRadius: radius.sm, fontFamily: HEAD, fontWeight: 700, fontSize: 40, letterSpacing: '0.08em', color: C.accent, opacity: test, transform: `scale(${lerp(1.3, 1, test)}) rotate(-3deg)`}}>TEST AGAINST THE EVIDENCE</div>
      <SourceTag t="Claims paraphrased; no real accounts shown" d={10} />
    </AbsoluteFill>
  );
};

// ---------- atmosphere absorbs protons ----------
export const AirShield: React.FC<SceneProps> = ({cues}) => {
  const f = useCurrentFrame(); const p = cue(cues, 'p', f, 40);
  const yk = (km: number) => 940 - (Math.log10(km + 1) / Math.log10(801)) * 760;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 900, top: 160, width: 820, height: 780, borderRadius: radius.lg, background: 'linear-gradient(0deg, rgba(24,188,163,0.55), rgba(24,188,163,0.12) 45%, rgba(5,24,30,0) 80%)', border: `1.5px solid ${C.stroke}`}} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {[1, 13, 50, 200, 800].map((k) => <g key={k}><line x1={900} y1={yk(k)} x2={1720} y2={yk(k)} stroke={C.stroke} /><text x={880} y={yk(k) + 8} textAnchor="end" fontFamily={HEAD} fontWeight={500} fontSize={24} fill={C.ink.tertiary} style={TNUM}>{k} km</text></g>)}
        {Array.from({length: 9}, (_, i) => { const x = 980 + i * 82; const stop = yk(40 + rnd(i) * 60); const y = lerp(150, stop, p);
          return <g key={i}><line x1={x} y1={150} x2={x} y2={y} stroke={C.down} strokeWidth={4} strokeLinecap="round" opacity={0.85} /><circle cx={x} cy={y} r={8 + 10 * (p > 0.95 ? 1 : 0)} fill={C.down} opacity={p > 0.95 ? 0.4 : 1} /></g>; })}
        <line x1={900} y1={yk(13)} x2={1720} y2={yk(13)} stroke={C.accent} strokeWidth={3} />
        <text x={1700} y={yk(13) - 14} textAnchor="end" fontFamily={HEAD} fontWeight={700} fontSize={28} fill={C.accent}>passenger jet · 13 km</text>
      </svg>
      <Kicker t="Why flights are fine" y={170} />
      <Headline t="The thick atmosphere stops the protons first" y={230} w={680} size={72} hi={[2]} d={2} />
      <SourceTag t="Meier et al. 2023 · schematic, log altitude scale" d={10} />
    </AbsoluteFill>
  );
};

// ---------- 11 years vs 11 million years ----------
export const TimeScale: React.FC<SceneProps> = ({cues}) => {
  const f = useCurrentFrame(); const al = cue(cues, 'alarm', f); const z = cue(cues, 'zoom', f, 50); const gr = cue(cues, 'grow', f);
  const w = lerp(1600, 1600 * (11 / 11000000) * 60000, z);
  return (
    <AbsoluteFill>
      <Kicker t="Claim 2 · the pole flip" y={150} />
      <Headline t="A decade of maps looks alarming" y={210} w={1300} size={84} d={2} />
      <div style={{position: 'absolute', left: space.margin, top: 400, fontFamily: HEAD, fontWeight: 700, fontSize: 80, color: C.down, opacity: al * (1 - z)}}>“Collapsing?”</div>
      <div style={{position: 'absolute', left: 160, top: 640, width: 1600, height: 10, borderRadius: 5, background: C.stroke, opacity: z}} />
      <div style={{position: 'absolute', left: 160, top: 620, width: Math.max(6, w), height: 50, borderRadius: 6, background: C.accent, opacity: 0.9, boxShadow: `0 0 ${30 * gr}px ${C.accent}`}} />
      <div style={{position: 'absolute', left: 160, top: 700, fontFamily: BODY, fontWeight: 600, fontSize: 32, color: C.accent, opacity: 1}}>11 years of Swarm maps</div>
      <div style={{position: 'absolute', right: 160, top: 700, fontFamily: BODY, fontWeight: 600, fontSize: 32, color: C.ink.secondary, opacity: z}}>11 million years of lava record →</div>
      <SourceTag t="Swarm 2014–2025 · Saint Helena lavas 8–11 million years (Engbers et al. 2020) · to scale" d={10} />
    </AbsoluteFill>
  );
};

// ---------- recurring feature (illustrative) ----------
export const Recur: React.FC<SceneProps> = ({cues}) => {
  const f = useCurrentFrame(); const ev = cue(cues, 'ever', f); const rc = cue(cues, 'recur', f, 60); const pl = cue(cues, 'poles', f);
  return (
    <AbsoluteFill>
      <Kicker t="What the lava suggests" y={150} />
      <Headline t="A feature that comes and goes" y={210} w={1300} size={84} hi={[4, 5, 6]} d={2} />
      <div style={{position: 'absolute', left: 160, top: 600, width: 1600, height: 4, background: C.stroke}} />
      {Array.from({length: 7}, (_, i) => { const x = 220 + i * 230; const p = ein(at(cues, 'recur', 999) + i * 6, at(cues, 'recur', 999) + i * 6 + M.m, f);
        return <div key={i} style={{position: 'absolute', left: x, top: 540, width: 120, height: 120, borderRadius: 60, border: `4px solid ${C.down}`, opacity: Math.max(p * (0.5 + 0.5 * Math.sin(f / 8 + i)), i === 6 ? 1 - ev * 0.0 : 0), transform: `scale(${0.6 + 0.4 * p})`}} />; })}
      <div style={{position: 'absolute', left: 160, top: 700, fontFamily: BODY, fontWeight: 600, fontSize: 30, color: C.ink.tertiary}}>millions of years ago</div>
      <div style={{position: 'absolute', right: 160, top: 700, fontFamily: BODY, fontWeight: 600, fontSize: 30, color: C.ink.secondary}}>today</div>
      <Tag t="Poles: no flip" x={160} y={800} p={pl} c={C.signal} />
      <SourceTag t="Engbers et al. 2020, PNAS · timeline illustrative" d={10} />
    </AbsoluteFill>
  );
};

// ---------- Earth cutaway ----------
export const Cutaway: React.FC<SceneProps & {id: string}> = ({id, cues, dur}) => {
  const f = useCurrentFrame(); const cy = 560;
  const zoomIn = id === 'ch4_cmb' ? emove(0, 60, f) : 0; const cx = 1220 + 130 * zoomIn; const R = lerp(400, 500, zoomIn);
  const rc = R * (3485 / 6371), ri = R * (1220 / 6371);
  const swirl = id === 'ch3_core' ? Math.max(cue(cues, 'gen', f), 0.3) : 1; const churn = cue(cues, 'churn', f);
  const blob = id === 'ch4_llsvp' ? ein(0, 40, f) : 0; const edges = cue(cues, 'edges', f); const heat = cue(cues, 'heat', f); const spawn = cue(cues, 'spawn', f); const quake = cue(cues, 'quake', f, 50);
  const cmbHi = id === 'ch4_cmb' ? cue(cues, 'cmb', f) : id === 'syn_engine' ? 1 : 0;
  const depth = cue(cues, 'depth', f); const corner = cue(cues, 'pin', f); const win = cue(cues, 'win', f);
  const flows = Array.from({length: 26}, (_, i) => { const rr = lerp(ri + 14, rc - 14, rnd(i)); const sp = (0.012 + 0.01 * rnd(i + 2)) * (1 + churn * 1.5 + (id === 'ch4_llsvp' ? cue(cues, 'lop', f) : 0)); const a0 = rnd(i + 5) * Math.PI * 2 + f * sp; return {rr, a0}; });
  const ang = (a: number, r: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  return (
    <AbsoluteFill>
      <Camera len={dur} from={1} to={1.05}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <defs>
            <radialGradient id="mant" cx="50%" cy="50%" r="50%"><stop offset="55%" stopColor="#5a2e22" /><stop offset="100%" stopColor="#3a1f1a" /></radialGradient>
            <radialGradient id="core" cx="50%" cy="50%" r="50%"><stop offset="30%" stopColor="#f5c84c" /><stop offset="100%" stopColor="#e07b2d" /></radialGradient>
          </defs>
          <circle cx={cx} cy={cy} r={R} fill="url(#mant)" stroke={C.signal} strokeWidth={2} />
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="#6b8e7a" strokeWidth={10} opacity={0.8} />
          <circle cx={cx} cy={cy} r={rc} fill="url(#core)" opacity={0.92} />
          <circle cx={cx} cy={cy} r={rc} fill="none" stroke={C.accent} strokeWidth={4 + 6 * cmbHi} opacity={0.4 + 0.6 * cmbHi} />
          {flows.map((fl, i) => { const pts = Array.from({length: 10}, (_, k) => ang(fl.a0 - k * 0.06, fl.rr + 10 * Math.sin(fl.a0 * 3 + k * 0.3))); return <polyline key={i} points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke="#fff3d0" strokeWidth={3} strokeLinecap="round" opacity={0.55 * swirl} />; })}
          <circle cx={cx} cy={cy} r={ri} fill="#fff1c2" />
          {blob > 0 ? (() => { const a = Math.PI * 0.62; const b = ang(a, rc + (R - rc) * 0.18); return <g opacity={blob}>
            <ellipse cx={b[0]} cy={b[1]} rx={(R - rc) * 0.9} ry={(R - rc) * 0.38} transform={`rotate(${(a * 180) / Math.PI + 90} ${b[0]} ${b[1]})`} fill="#c0392b" opacity={0.75} stroke={C.accent} strokeWidth={2 + 6 * edges} />
            {Array.from({length: 7}, (_, i) => { const aa = a - 0.35 + i * 0.12; const p0 = ang(aa, rc - 4), p1 = ang(aa, rc - 4 - (20 + 40 * rnd(i)) * heat * (1 + cue(cues, 'uneven', f) * rnd(i + 3) * 1.5)); return <line key={i} x1={p0[0]} y1={p0[1]} x2={p1[0]} y2={p1[1]} stroke="#fff" strokeWidth={4} opacity={heat} />; })}
            {[0, 1].map((i) => { const p = ang(a + (i ? 0.3 : -0.3), rc - 18); return <circle key={'s' + i} cx={p[0]} cy={p[1]} r={14 * spawn} fill={C.down} stroke="#fff" strokeWidth={2} />; })}
            {Array.from({length: 4}, (_, i) => { const y = cy + 160 + i * 40; return <path key={'q' + i} d={`M${cx - R - 80},${y - 200} Q${cx - 100},${y + 40 * quake} ${cx + R + 80},${y - 200}`} fill="none" stroke={C.ink.primary} strokeWidth={2} strokeDasharray="8 10" opacity={quake * 0.6} />; })}
          </g>; })() : null}
          {corner > 0 ? (() => { const a1 = Math.PI * 0.55, a2 = Math.PI * 0.85; const p1 = ang(a1, R), p2 = ang(a2, R); return <path d={`M${cx},${cy} L${p1[0]},${p1[1]} A${R},${R} 0 0,1 ${p2[0]},${p2[1]} Z`} fill={C.accent} opacity={0.25 * corner} />; })() : null}
          <g opacity={depth}><line x1={cx} y1={cy - R} x2={cx} y2={cy - rc} stroke={C.ink.primary} strokeWidth={3} /><line x1={cx - 20} y1={cy - R} x2={cx + 20} y2={cy - R} stroke={C.ink.primary} strokeWidth={3} /><line x1={cx - 20} y1={cy - rc} x2={cx + 20} y2={cy - rc} stroke={C.ink.primary} strokeWidth={3} /></g>
          {win > 0 ? <rect x={cx - 220} y={cy - 220} width={440} height={440} rx={24} fill="none" stroke={C.accent} strokeWidth={5} opacity={win} /> : null}
        </svg>
        {depth > 0 ? <div style={{position: 'absolute', left: cx + 34, top: cy - (R + rc) / 2 - 30, fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.ink.primary, opacity: depth, ...TNUM}}>{id === 'syn_engine' ? 'nearly 3,000 km' : '~2,900 km'}</div> : null}
      </Camera>
      <Kicker t={{ch3_core: 'The deepest mystery', ch4_cmb: 'Core–mantle boundary', ch4_llsvp: 'The hypothesis · African LLSVP', syn_engine: 'A window into the engine'}[id] || ''} y={150} />
      <Headline t={{ch3_core: 'Swirling liquid iron makes the field', ch4_cmb: 'Where rock meets liquid metal', ch4_llsvp: 'A continent-sized blob of hot, dense rock', syn_engine: 'The engine beneath our feet'}[id] || ''} y={210} w={640} size={72} d={2} />
      {id === 'ch3_core' ? <><Tag t="Why the same corner, again and again?" x={space.margin} y={560} p={cue(cues, 'q', f)} c={C.accent} /><Tag t="Thousands of km below our feet" x={space.margin} y={480} p={cue(cues, 'deep', f)} /></> : null}
      {id === 'ch4_cmb' ? <><Tag t="Rocky mantle" x={space.margin} y={480} p={cue(cues, 'mantle', f)} /><Tag t="Liquid outer core" x={space.margin} y={560} p={cue(cues, 'mantle', f, M.m, 6)} c={C.accent} /></> : null}
      {id === 'ch4_llsvp' ? <><Tag t="Continent-sized" x={space.margin} y={480} p={cue(cues, 'size', f)} /><Tag t="Earthquake waves slow down" x={space.margin} y={560} p={quake} /><Tag t="Uneven heat flow → reversed patches" x={space.margin} y={640} p={heat} c={C.down} /></> : null}
      <SourceTag t={id === 'ch4_llsvp' ? 'Tarduno et al. 2015 (hypothesis) · schematic, not to scale' : 'Core–mantle boundary ~2,900 km (NASA) · layers to scale, flows schematic'} d={10} />
    </AbsoluteFill>
  );
};

// ---------- established vs hypothesis ----------
export const TwoCol: React.FC<SceneProps & {id: string}> = ({id, cues}) => {
  const f = useCurrentFrame(); const hyp = id === 'ch4_hyp';
  const col = (x: number, k: string, t: string, lit: boolean) => (
    <div style={{position: 'absolute', left: x, top: 330, width: 760, height: 460, borderRadius: radius.lg, padding: 48, boxSizing: 'border-box', background: C.bg.raised, border: `2px solid ${lit ? C.accent : C.stroke}`, opacity: lit ? 1 : 0.35}}>
      <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 26, letterSpacing: '0.1em', color: lit ? C.accent : C.ink.tertiary}}>{k}</div>
      <div style={{marginTop: 20, fontFamily: HEAD, fontWeight: 700, fontSize: 60, lineHeight: 1.06, color: C.ink.primary}}>{t}</div>
    </div>);
  return (
    <AbsoluteFill>
      <Kicker t="Separate the two" y={170} />
      {col(160, 'ESTABLISHED', 'Off-centre magnet · reversed patches at the core', !hyp)}
      {col(1000, 'HYPOTHESIS', 'Why the patches keep forming beneath Africa', hyp)}
      {hyp ? <Words t="Why beneath southern Africa?" y={850} w={1500} size={56} d={at(cues, 'q', 6)} hi={[2, 3]} /> : null}
    </AbsoluteFill>
  );
};

// ---------- tilted, off-centre dipole ----------
export const Dipole: React.FC<SceneProps> = ({cues, dur}) => {
  const f = useCurrentFrame(); const cx = 1220, cy = 560, R = 340;
  const tilt = cue(cues, 'tilt', f, 40) * 11; const sh = cue(cues, 'shift', f, 40); const weak = cue(cues, 'weak', f); const push = cue(cues, 'push', f); const cen = cue(cues, 'centre', f);
  const mx = cx + 70 * sh, my = cy - 20 * sh;
  return (
    <AbsoluteFill>
      <Camera len={dur}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <circle cx={cx} cy={cy} r={R} fill={C.deep} stroke={C.signal} strokeWidth={2} />
          {[1.1, 1.5, 2.0].map((L, i) => [-1, 1].map((side) => { const pts: string[] = []; for (let a = -70; a <= 70; a += 4) { const lat = (a * Math.PI) / 180; const r = L * R * 0.62 * Math.cos(lat) ** 2 * (side < 0 ? 1 - weak * 0.25 : 1); pts.push(`${side * r * Math.cos(lat)},${-r * Math.sin(lat)}`); }
            return <path key={i + '' + side} d={'M' + pts.join(' L')} transform={`translate(${mx},${my}) rotate(${tilt})`} fill="none" stroke={side < 0 && weak > 0 ? C.down : C.signal} strokeWidth={side < 0 ? 3 - weak * 1.5 : 3} opacity={0.8} />; }))}
          <g transform={`translate(${mx},${my}) rotate(${tilt})`}>
            <rect x={-22} y={-120} width={44} height={120} rx={6} fill={C.down} /><rect x={-22} y={0} width={44} height={120} rx={6} fill={C.signal} />
            <text x={0} y={-80} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={30} fill="#fff">S</text><text x={0} y={100} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={30} fill="#fff">N</text>
          </g>
          <g opacity={cen * (1 - sh)}><line x1={cx - 40} y1={cy} x2={cx + 40} y2={cy} stroke={C.accent} strokeWidth={3} /><line x1={cx} y1={cy - 40} x2={cx} y2={cy + 40} stroke={C.accent} strokeWidth={3} /></g>
          {sh > 0 ? <circle cx={cx} cy={cy} r={8} fill={C.accent} opacity={sh} /> : null}
          <g opacity={push}><line x1={cx + 90} y1={cy - 26} x2={cx + 240} y2={cy - 60} stroke={C.accent} strokeWidth={4} /><path d={`M${cx + 222},${cy - 76} L${cx + 240},${cy - 60} L${cx + 218},${cy - 50}`} fill="none" stroke={C.accent} strokeWidth={4} /></g>
          <text x={cx + R + 40} y={cy - R + 20} textAnchor="end" fontFamily={HEAD} fontWeight={700} fontSize={30} fill={C.signal} opacity={sh}>Pacific side →</text>
          <text x={cx - R - 40} y={cy + R + 50} fontFamily={HEAD} fontWeight={700} fontSize={30} fill={C.down} opacity={weak}>← South Atlantic side: weaker</text>
        </svg>
      </Camera>
      <Kicker t="What is established" y={150} />
      <Headline t={sh > 0.5 ? 'Tilted and off-centre' : 'Not a neat bar magnet'} y={210} w={640} size={84} d={sh > 0.5 ? at(cues, 'shift') : at(cues, 'bar', 2)} />
      <SourceTag t="Schematic, offset exaggerated · eccentric-dipole picture of the geomagnetic field" d={10} />
    </AbsoluteFill>
  );
};

// ---------- synthesis triad ----------
export const Triad: React.FC<SceneProps> = ({cues}) => {
  const f = useCurrentFrame(); const ps = [cue(cues, 'a', f), cue(cues, 'b', f), cue(cues, 'c', f)]; const hy = cue(cues, 'hyp', f);
  const items = ['Deep-Earth geology', 'Ancient lava', 'Modern satellite maps'];
  return (
    <AbsoluteFill>
      <Kicker t="One explanation ties together" y={170} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <line x1={480} y1={560} x2={960} y2={560} stroke={C.accent} strokeWidth={3} opacity={ps[1]} /><line x1={960} y1={560} x2={1440} y2={560} stroke={C.accent} strokeWidth={3} opacity={ps[2]} />
        {[480, 960, 1440].map((x, i) => <g key={i} opacity={0.18 + 0.82 * ps[i]}><circle cx={x} cy={560} r={110} fill={C.bg.raised} stroke={C.accent} strokeWidth={3} />
          {i === 0 ? <g><circle cx={x} cy={560} r={70} fill="#5a2e22" /><circle cx={x} cy={560} r={38} fill="#e07b2d" /></g> : i === 1 ? <path d={`M${x - 70},600 L${x - 20},520 L${x + 10},560 L${x + 40},500 L${x + 70},600 Z`} fill="#e07b2d" /> : <g><circle cx={x} cy={560} r={62} fill="none" stroke={C.signal} strokeWidth={3} /><rect x={x + 44} y={500} width={22} height={22} rx={4} fill={C.ink.primary} transform={`rotate(45 ${x + 55} 511)`} /></g>}
          <text x={x} y={730} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={34} fill={C.ink.primary}>{items[i]}</text></g>)}
      </svg>
      <div style={{position: 'absolute', left: W / 2 - 300, top: 830, padding: '14px 30px', border: `4px solid ${C.down}`, borderRadius: radius.sm, fontFamily: HEAD, fontWeight: 700, fontSize: 40, letterSpacing: '0.08em', color: C.down, opacity: hy, transform: `rotate(-2deg) scale(${lerp(1.3, 1, hy)})`}}>STILL A HYPOTHESIS</div>
    </AbsoluteFill>
  );
};

// ---------- polarity barcode (illustrative) ----------
export const Reversals: React.FC<SceneProps> = ({cues}) => {
  const f = useCurrentFrame(); const rv = cue(cues, 'rev', f, 60); const sl = cue(cues, 'slow', f, 40);
  const n = 34;
  return (
    <AbsoluteFill>
      <Kicker t="The big picture" y={150} />
      <Headline t="The field has reversed many times" y={210} w={1400} size={84} hi={[4]} d={2} />
      {Array.from({length: n}, (_, i) => { const w = 18 + rnd(i) * 70; const x = 160 + Array.from({length: i}, (_, k) => 18 + rnd(k) * 70).reduce((a, b) => a + b, 0) * (1600 / 1490); const on = ein(i * 1.5, i * 1.5 + 8, f * (rv > 0 ? 1 : 0.4));
        return x < 1760 ? <div key={i} style={{position: 'absolute', left: x, top: 440, width: w * (1600 / 1490), height: 160, background: i % 2 ? C.ink.primary : C.bg.raised, opacity: 0.3 + 0.7 * on, border: `1px solid ${C.stroke}`}} /> : null; })}
      <div style={{position: 'absolute', left: 160, top: 640, width: 1600, opacity: sl}}>
        <svg width={1600} height={200}><path d={`M0,150 L${600},150 C${900},150 ${900},40 ${1200},40 L1600,40`} fill="none" stroke={C.accent} strokeWidth={6} strokeDasharray={2000} strokeDashoffset={2000 * (1 - sl)} /></svg>
        <div style={{position: 'absolute', left: 620, top: 160, fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.accent}}>one reversal: thousands of years, not overnight</div>
      </div>
      <SourceTag t="Polarity pattern illustrative · reversal durations: thousands of years (Univ. of Rochester / Tarduno)" d={10} />
    </AbsoluteFill>
  );
};
