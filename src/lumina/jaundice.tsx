import React from 'react';
import {AbsoluteFill} from 'remotion';
import {GOLD, GOLD2, RED, TEAL, INK, DIM, AMBER, CD, SW, ease, useS, rnd} from './kit';
import {Bg, Words, useCfg, P} from './ui';
import {type as T} from '../brand/lumina';

const YEL = '#f2c230';
const Lab: React.FC<{t: string; c?: string; size?: number; d?: number}> = ({t, c = GOLD, size = 32, d = 0}) => {
  const s = useS();
  return <div style={{fontFamily: SW, fontWeight: 600, fontSize: size, letterSpacing: 5, color: c, opacity: ease(d, d + 0.5, s), textTransform: 'uppercase'}}>{t}</div>;
};

// ---------- HERO: the hearing pathway ear -> nerve -> brainstem -> cortex ----------
export const Pathway: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const t = useS();
  const mode: string = p.mode ?? 'normal';
  const nodes = vert
    ? [[W / 2, H * 0.30, 'EAR'], [W / 2, H * 0.43, 'NERVE'], [W / 2, H * 0.56, 'BRAINSTEM'], [W / 2, H * 0.69, 'BRAIN']]
    : [[W * 0.14, H * 0.72, 'EAR'], [W * 0.38, H * 0.60, 'AUDITORY NERVE'], [W * 0.62, H * 0.72, 'BRAINSTEM'], [W * 0.86, H * 0.60, 'HEARING CENTRES']];
  const hitIdx = mode === 'hit' || mode === 'barrier' ? 2 : mode === 'nerve' ? 1 : -1;
  const col = (i: number) => (i === hitIdx ? RED : TEAL);
  const segs = nodes.slice(0, -1).map((n, i) => ({a: n, b: nodes[i + 1]}));
  const pulses: JSX.Element[] = [];
  const nP = 9;
  for (let k = 0; k < nP; k++) {
    const prog = ((t * 0.28 + k / nP) % 1) * 3; // 0..3 across 3 segments
    const si = Math.min(2, Math.floor(prog)); const f = prog - si;
    let jitter = 0;
    if (mode === 'ansd' && si >= 1) jitter = (rnd(k * 7 + si) - 0.5) * 0.55 * (si - 0.4);
    const ff = Math.max(0, Math.min(1, f + jitter));
    const a = segs[si].a as any, b = segs[si].b as any;
    const x = (a[0] as number) + ((b[0] as number) - (a[0] as number)) * ff, y = (a[1] as number) + ((b[1] as number) - (a[1] as number)) * ff + (mode === 'ansd' && si >= 1 ? (rnd(k * 3 + si) - 0.5) * 60 * u : 0);
    const dead = (mode === 'hit' && si >= 2) || (mode === 'barrier' && si >= 2);
    pulses.push(<circle key={k} cx={x} cy={y} r={(dead ? 7 : 11) * u} fill={dead ? DIM : mode === 'ansd' && si >= 1 ? AMBER : TEAL} opacity={dead ? 0.35 : 0.95} style={{filter: `drop-shadow(0 0 12px ${dead ? DIM : TEAL})`}} />);
  }
  const dots = mode === 'hit' || mode === 'barrier' ? Array.from({length: 18}).map((_, i) => {
    const n = nodes[2] as any; const ang = rnd(i) * Math.PI * 2; const r = (40 + 90 * ((t * 0.5 + rnd(i + 9)) % 1)) * u;
    return <circle key={i} cx={n[0] + Math.cos(ang) * r} cy={n[1] + Math.sin(ang) * r} r={6 * u} fill={YEL} opacity={ease(0.3, 1.0, t) * 0.9} style={{filter: `drop-shadow(0 0 8px ${YEL})`}} />;
  }) : null;
  return (
    <AbsoluteFill>
      <Bg hue={hitIdx >= 0 ? RED : TEAL} />
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        {segs.map((s, i) => <line key={i} x1={(s.a as any)[0]} y1={(s.a as any)[1]} x2={(s.b as any)[0]} y2={(s.b as any)[1]} stroke={i >= 1 && hitIdx >= 0 && hitIdx <= i + 1 ? `${RED}88` : `${TEAL}55`} strokeWidth={6 * u} strokeLinecap="round" />)}
        {mode === 'barrier' && <g><line x1={(nodes[2] as any)[0] - 150 * u} y1={(nodes[2] as any)[1] - 190 * u} x2={(nodes[2] as any)[0] - 150 * u} y2={(nodes[2] as any)[1] + 190 * u} stroke={GOLD} strokeWidth={6 * u} strokeDasharray="18 12" /><text x={(nodes[2] as any)[0] - 150 * u} y={(nodes[2] as any)[1] - 210 * u} textAnchor="middle" fill={GOLD} fontFamily={SW} fontWeight={600} fontSize={26 * u}>BLOOD-BRAIN BARRIER</text>
          {Array.from({length: 10}).map((_, i) => { const q = (t * 0.45 + i / 10) % 1; const x = (nodes[2] as any)[0] - 150 * u - 190 * u + q * 380 * u; const y = (nodes[2] as any)[1] + (rnd(i) - 0.5) * 300 * u; return <circle key={i} cx={x} cy={y} r={8 * u} fill={YEL} style={{filter: `drop-shadow(0 0 10px ${YEL})`}} opacity={0.9} />; })}</g>}
        {pulses}{dots}
        {nodes.map((n: any, i) => {
          const hit = i === hitIdx; const c = col(i); const pr = 1 + (hit ? 0.06 * Math.sin(t * 5) : 0);
          return (
            <g key={i} transform={`translate(${n[0]} ${n[1]}) scale(${pr})`}>
              <circle r={(vert ? 54 : 66) * u} fill={`${c}22`} stroke={c} strokeWidth={6 * u} style={{filter: `drop-shadow(0 0 ${hit ? 34 : 18}px ${c})`}} />
              {i === 0 && <g transform={`scale(${0.2 * u})`}><path d="M-60 170 C-140 100 -170 -40 -90 -140 C-20 -220 110 -190 130 -80 C145 0 60 40 40 100 C25 150 -10 190 -60 170 Z" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M-60 -70 C-20 -120 60 -100 60 -40 C60 10 0 20 -10 70" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /></g>}
              {i === 3 && <g transform={`scale(${0.2 * u})`}><path d="M-30 -150 C-140 -170 -230 -90 -200 0 C-250 50 -200 150 -110 150 C-80 190 -20 190 0 150 C20 190 90 190 110 150 C200 150 250 50 200 0 C230 -90 140 -170 30 -150 C20 -190 -20 -190 -30 -150 Z" fill="none" stroke={INK} strokeWidth={26} strokeLinejoin="round" /></g>}
              {i === 2 && <circle r={18 * u} fill={hit ? RED : INK} opacity={0.9} />}
              <text y={(vert ? 98 : 118) * u} textAnchor="middle" fill={hit ? RED : INK} fontFamily={SW} fontWeight={700} fontSize={(vert ? 26 : 30) * u} letterSpacing={3}>{n[2]}</text>
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.07, top: vert ? H * 0.08 : H * 0.1, width: vert ? W - 160 : W * 0.86}}>
        {p.kicker && <Lab t={p.kicker} c={hitIdx >= 0 ? RED : TEAL} />}
        <div style={{marginTop: 16}}><Words text={p.t ?? ''} size={vert ? 64 : T.head * 0.86} align="left" max={vert ? W - 160 : W * 0.8} hl={p.hl ?? []} hlc={hitIdx >= 0 ? RED : GOLD} /></div>
      </div>
      {p.cap && <div style={{position: 'absolute', left: 0, width: '100%', textAlign: 'center', bottom: vert ? H * 0.2 : H * 0.12, fontFamily: SW, fontWeight: 600, fontSize: 34 * u, color: p.capc ?? GOLD2, opacity: ease(1.0, 1.7, t)}}>{p.cap}</div>}
    </AbsoluteFill>
  );
};

// ---------- METAPHOR: where bilirubin comes from and who clears it ----------
export const Bili: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const t = useS();
  const mode: string = p.mode ?? 'make';
  const cx = vert ? W / 2 : W * 0.5, cy = vert ? H * 0.52 : H * 0.58;
  const els: JSX.Element[] = [];
  if (mode === 'make') {
    // red cells age, break, release yellow particles
    for (let i = 0; i < 7; i++) {
      const x = cx + (i - 3) * 150 * u, y = cy + Math.sin(t * 1.1 + i) * 30 * u; const br = ease(0.6 + i * 0.25, 1.4 + i * 0.25, t);
      els.push(<g key={i} transform={`translate(${x} ${y})`}><ellipse rx={54 * u * (1 - 0.3 * br)} ry={34 * u * (1 - 0.3 * br)} fill={`${RED}${br > 0.5 ? '33' : '88'}`} stroke={RED} strokeWidth={4 * u} opacity={1 - 0.3 * br} />
        {Array.from({length: 5}).map((_, k) => { const a = rnd(i * 9 + k) * Math.PI * 2; const r = br * (60 + 60 * rnd(k + i)) * u; return <circle key={k} cx={Math.cos(a) * r} cy={Math.sin(a) * r - br * 30 * u} r={7 * u} fill={YEL} opacity={br} style={{filter: `drop-shadow(0 0 8px ${YEL})`}} />; })}</g>);
    }
  } else {
    // adult vs newborn liver: filter capacity, particles stack up in the newborn column
    const colW = (vert ? W * 0.42 : W * 0.3) ; const xs = vert ? [W * 0.26, W * 0.74] : [W * 0.3, W * 0.7];
    [0, 1].forEach((c) => {
      const newborn = c === 1; const x0 = xs[c];
      els.push(<g key={'c' + c}><rect x={x0 - colW / 2} y={cy - 190 * u} width={colW} height={380 * u} rx={26 * u} fill="none" stroke={newborn ? AMBER : TEAL} strokeWidth={5 * u} strokeDasharray={newborn ? '14 10' : undefined} />
        <rect x={x0 - colW / 2 + 30 * u} y={cy + 20 * u} width={colW - 60 * u} height={14 * u} rx={7 * u} fill={newborn ? AMBER : TEAL} opacity={newborn ? 0.45 : 0.9} />
        <text x={x0} y={cy - 215 * u} textAnchor="middle" fill={newborn ? AMBER : TEAL} fontFamily={SW} fontWeight={700} fontSize={30 * u} letterSpacing={3}>{newborn ? 'NEWBORN LIVER' : 'ADULT LIVER'}</text></g>);
      for (let i = 0; i < (newborn ? 26 : 14); i++) {
        const q = (t * (newborn ? 0.22 : 0.4) + i / (newborn ? 26 : 14)) % 1; const gx = x0 + (rnd(i + c * 50) - 0.5) * (colW - 90 * u);
        let y = cy - 170 * u + q * 340 * u;
        if (!newborn && y > cy + 20 * u) { y = cy + 20 * u + (y - cy - 20 * u) * 1.2; } // passes through and out
        if (newborn && y > cy + 10 * u) y = cy + 10 * u - ((i * 13) % 130) * u * ease(0.5, 3, t); // stacks above the filter
        els.push(<circle key={'p' + c + '-' + i} cx={gx} cy={y} r={8 * u} fill={YEL} opacity={0.95} style={{filter: `drop-shadow(0 0 8px ${YEL})`}} />);
      }
    });
  }
  return (
    <AbsoluteFill>
      <Bg hue={YEL} />
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>{els}</svg>
      <div style={{position: 'absolute', left: vert ? 80 : W * 0.07, top: vert ? H * 0.08 : H * 0.1, width: vert ? W - 160 : W * 0.86}}>
        {p.kicker && <Lab t={p.kicker} c={YEL} />}
        <div style={{marginTop: 16}}><Words text={p.t ?? ''} size={vert ? 64 : T.head * 0.9} align="left" max={vert ? W - 160 : W * 0.8} hl={p.hl ?? []} hlc={YEL} /></div>
      </div>
      {p.cap && <div style={{position: 'absolute', left: 0, width: '100%', textAlign: 'center', bottom: vert ? H * 0.2 : H * 0.12, fontFamily: SW, fontWeight: 600, fontSize: 34 * u, color: GOLD2, opacity: ease(1.0, 1.7, t)}}>{p.cap}</div>}
    </AbsoluteFill>
  );
};

// ---------- SCENE: text left, big animated illustration right (replaces bare text cards) ----------
const GRN = '#4fd37f';
const Motif: React.FC<{m: string; c: string; t: number}> = ({m, c, t}) => {
  const pulse = 1 + 0.04 * Math.sin(t * 3);
  const st = {fill: 'none', stroke: c, strokeWidth: 9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const glow = {filter: `drop-shadow(0 0 22px ${c})`};
  const ear = <g style={glow}><path d="M-60 170 C-140 100 -170 -40 -90 -140 C-20 -220 110 -190 130 -80 C145 0 60 40 40 100 C25 150 -10 190 -60 170 Z" {...st} /><path d="M-60 -70 C-20 -120 60 -100 60 -40 C60 10 0 20 -10 70" {...st} strokeWidth={7} /></g>;
  const waves = (n: number, amp: number, jit: boolean) => <g style={glow}>{Array.from({length: n}).map((_, i) => { const x = -240 + (i * 480) / (n - 1); const h = amp * (0.35 + 0.65 * Math.abs(Math.sin(i * 1.3 + t * 4))) * (jit ? 0.4 + rnd(i + Math.floor(t * 6)) : 1); const dx = jit ? (rnd(i * 5 + Math.floor(t * 5)) - 0.5) * 30 : 0; return <line key={i} x1={x + dx} y1={-h} x2={x + dx} y2={h} stroke={c} strokeWidth={14} strokeLinecap="round" />; })}</g>;
  const brain = <g style={glow}><path d="M-30 -150 C-140 -170 -230 -90 -200 0 C-250 50 -200 150 -110 150 C-80 190 -20 190 0 150 C20 190 90 190 110 150 C200 150 250 50 200 0 C230 -90 140 -170 30 -150 C20 -190 -20 -190 -30 -150 Z" {...st} /><path d="M0 -150 L0 150 M-120 -60 C-60 -40 -60 20 -120 40 M120 -60 C60 -40 60 20 120 40" {...st} strokeWidth={6} /></g>;
  switch (m) {
    case 'baby': return <g transform={`scale(${pulse})`} style={glow}><circle r={150} fill={`${c}22`} stroke={c} strokeWidth={9} /><circle cx={-50} cy={-20} r={12} fill={c} /><circle cx={50} cy={-20} r={12} fill={c} /><path d="M-45 50 C-15 80 15 80 45 50" {...st} /><path d="M-20 -150 C-5 -190 25 -190 30 -150" {...st} strokeWidth={7} /></g>;
    case 'sun': return <g style={glow}><circle r={90} fill={`${c}33`} stroke={c} strokeWidth={9} />{Array.from({length: 12}).map((_, i) => { const a = (i / 12) * Math.PI * 2 + t * 0.4; return <line key={i} x1={Math.cos(a) * 130} y1={Math.sin(a) * 130} x2={Math.cos(a) * 190} y2={Math.sin(a) * 190} stroke={c} strokeWidth={9} strokeLinecap="round" />; })}</g>;
    case 'nosun': return <g><Motif m="sun" c={c} t={t} /><line x1={-200} y1={-200} x2={200} y2={200} stroke={RED} strokeWidth={22} strokeLinecap="round" style={{filter: `drop-shadow(0 0 20px ${RED})`}} /></g>;
    case 'ear': return ear;
    case 'wave': return <g><g transform="translate(0 -20)">{waves(15, 150, false)}</g></g>;
    case 'scatter': return waves(15, 150, true);
    case 'brain': return brain;
    case 'hitbrain': return <g>{brain}{Array.from({length: 14}).map((_, i) => <circle key={i} cx={Math.cos(i * 2.1) * (40 + 120 * ((t * 0.4 + rnd(i)) % 1))} cy={Math.sin(i * 2.1) * (30 + 90 * ((t * 0.4 + rnd(i)) % 1))} r={9} fill={YEL} style={{filter: `drop-shadow(0 0 10px ${YEL})`}} />)}</g>;
    case 'sync': { const pts = (ph: number, amp: number) => Array.from({length: 49}).map((_, i) => { const x = -240 + i * 10; return `${i ? 'L' : 'M'}${x} ${Math.sin(i * 0.5 + t * 4 + ph) * amp}`; }).join(' '); return <g style={glow}><path d={pts(0, 90)} {...st} /><path d={pts(1.9 + Math.sin(t * 2), 90)} {...st} stroke={AMBER} opacity={0.8} /></g>; }
    case 'network': { const N = [[-200, -80], [-80, 60], [60, -100], [190, 40], [0, 150], [-130, 150]]; return <g style={glow}>{N.map((a, i) => i < N.length - 1 && <line key={i} x1={a[0]} y1={a[1]} x2={N[i + 1][0] + (i % 2 ? (rnd(i + Math.floor(t * 4)) - 0.5) * 60 : 0)} y2={N[i + 1][1]} stroke={c} strokeWidth={6} strokeDasharray={i % 2 ? '8 14' : undefined} />)}{N.map((a, i) => <circle key={'n' + i} cx={a[0]} cy={a[1]} r={22 + 4 * Math.sin(t * 3 + i)} fill={`${c}44`} stroke={c} strokeWidth={6} />)}</g>; }
    case 'book': return <g style={glow}><path d="M0 -120 C-60 -150 -150 -150 -210 -120 V130 C-150 100 -60 100 0 130 C60 100 150 100 210 130 V-120 C150 -150 60 -150 0 -120 Z M0 -120 V130" {...st} />{[-60, 0, 60].map((y, i) => <line key={i} x1={-170} y1={y - 40} x2={-50} y2={y - 40 + 8} {...st} strokeWidth={5} opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))} />)}</g>;
    case 'mouth': return <g style={glow}><path d={`M-190 0 C-100 ${-90 - 25 * Math.sin(t * 5)} 100 ${-90 - 25 * Math.sin(t * 5)} 190 0 C100 ${90 + 25 * Math.sin(t * 5)} -100 ${90 + 25 * Math.sin(t * 5)} -190 0 Z`} fill={`${c}22`} stroke={c} strokeWidth={9} />{[1, 2, 3].map((k) => <path key={k} d={`M${200 + k * 36} ${-30 * k} Q${230 + k * 36} 0 ${200 + k * 36} ${30 * k}`} {...st} strokeWidth={6} opacity={0.3 + 0.6 * Math.abs(Math.sin(t * 3 - k))} />)}</g>;
    case 'exit': return <g style={glow}><rect x={-200} y={-150} width={260} height={300} rx={26} fill={`${c}14`} stroke={c} strokeWidth={9} />{Array.from({length: 5}).map((_, i) => <circle key={i} cx={-60 + ((t * 120 + i * 70) % 330)} cy={(i - 2) * 40} r={12} fill={YEL} />)}<path d="M70 0 H210 M160 -50 L215 0 L160 50" {...st} /></g>;
    case 'drop': return <path d="M0 -190 C70 -90 150 -20 150 70 C150 150 80 200 0 200 C-80 200 -150 150 -150 70 C-150 -20 -70 -90 0 -190 Z" fill={`${c}33`} stroke={c} strokeWidth={9} style={glow} transform={`scale(${pulse})`} />;
    case 'liver': return <g style={glow}><path d="M-220 -40 C-200 -140 -60 -150 60 -130 C180 -110 240 -50 220 30 C200 110 110 150 20 130 C-60 110 -90 60 -150 60 C-200 60 -230 20 -220 -40 Z" fill={`${c}22`} stroke={c} strokeWidth={9} /><path d="M-40 -60 C-20 -10 20 30 60 50" {...st} strokeWidth={6} /></g>;
    case 'wall': return <g style={glow}>{Array.from({length: 6}).map((_, i) => <rect key={i} x={-34} y={-200 + i * 68} width={68} height={58} rx={8} fill={`${c}33`} stroke={c} strokeWidth={6} />)}{Array.from({length: 5}).map((_, i) => <circle key={i} cx={-190 + ((t * 70 + i * 60) % 150)} cy={-130 + i * 65} r={11} fill={YEL} />)}</g>;
    case 'clock': return <g style={glow}><circle r={170} fill="none" stroke={c} strokeWidth={10} /><line x1={0} y1={0} x2={0} y2={-110} {...st} /><line x1={0} y1={0} x2={Math.cos(t * 2) * 80} y2={Math.sin(t * 2) * 80} {...st} /></g>;
    case 'lamp': return <g style={glow}>{[-120, -60, 0, 60, 120].map((x, i) => <line key={i} x1={x * 0.4} y1={-190} x2={x * 1.5} y2={170} stroke={c} strokeWidth={12} strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 3 + i))} />)}<rect x={-150} y={-230} width={300} height={44} rx={14} fill={`${c}55`} stroke={c} strokeWidth={8} /></g>;
    case 'tick': return <g style={glow}><circle r={180} fill={`${c}22`} stroke={c} strokeWidth={10} /><path d="M-90 5 L-25 70 L95 -65" {...st} strokeWidth={22} /></g>;
    case 'cross': return <g style={glow}><circle r={180} fill={`${c}22`} stroke={c} strokeWidth={10} /><path d="M-70 -70 L70 70 M70 -70 L-70 70" {...st} strokeWidth={22} /></g>;
    case 'plus': return <g style={glow}><rect x={-170} y={-170} width={340} height={340} rx={50} fill={`${c}22`} stroke={c} strokeWidth={9} /><path d="M0 -100 L0 100 M-100 0 L100 0" {...st} strokeWidth={30} /></g>;
    case 'q': return <g style={glow}><circle r={180} fill={`${c}18`} stroke={c} strokeWidth={9} /><text y={85} textAnchor="middle" fill={c} fontFamily={CD} fontWeight={700} fontSize={250}>?</text></g>;
    case 'speech': return <g style={glow}><path d="M-200 -120 H200 Q240 -120 240 -80 V60 Q240 100 200 100 H20 L-80 180 L-70 100 H-200 Q-240 100 -240 60 V-80 Q-240 -120 -200 -120 Z" fill={`${c}18`} stroke={c} strokeWidth={9} />{[-90, 0, 90].map((x, i) => <circle key={i} cx={x} cy={-10} r={16} fill={c} opacity={0.3 + 0.7 * Math.abs(Math.sin(t * 3 + i))} />)}</g>;
    case 'infinity': return <path d="M0 0 C-60 -110 -230 -110 -230 0 C-230 110 -60 110 0 0 C60 -110 230 -110 230 0 C230 110 60 110 0 0 Z" {...st} strokeWidth={16} style={glow} />;
    case 'doc': return <g style={glow}><rect x={-140} y={-190} width={280} height={380} rx={26} fill={`${c}14`} stroke={c} strokeWidth={9} />{[-110, -50, 10, 70].map((y, i) => <line key={i} x1={-90} y1={y} x2={i === 3 ? 20 : 90} y2={y} {...st} strokeWidth={9} />)}</g>;
    default: return <circle r={150} {...st} />;
  }
};

export const Scene: React.FC<{p: P}> = ({p}) => {
  const {W, H, vert, u} = useCfg(); const t = useS();
  const hc = p.hlc ?? GOLD; const accent = p.mc ?? hc;
  const enter = ease(0, 0.7, t);
  const label: string = p.k ?? (p.hl ?? []).slice(0, 2).join(' ');
  const drift = Math.sin(t * 0.8) * 10;
  return (
    <AbsoluteFill>
      <Bg hue={p.hue ?? GOLD} />
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${W / 2} ${(vert ? H * 0.42 : H * 0.44) + drift}) scale(${(vert ? 1.5 : 1.55) * (0.85 + 0.15 * enter)})`} opacity={enter}>
          {[330, 400].map((r, i) => <circle key={i} r={r} fill="none" stroke={`${accent}${i ? '14' : '26'}`} strokeWidth={3} />)}
          <circle r={290} fill={`${accent}0d`} stroke={`${accent}33`} strokeWidth={3} />
          <g transform={`rotate(${t * 18})`}>{Array.from({length: 10}).map((_, i) => { const a = (i / 10) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 345} cy={Math.sin(a) * 345} r={i % 3 ? 6 : 10} fill={accent} opacity={0.35 + 0.5 * Math.abs(Math.sin(t * 2 + i))} />; })}</g>
          <g transform={`rotate(${-t * 10})`}><circle r={400} fill="none" stroke={`${accent}30`} strokeWidth={3} strokeDasharray="30 40" /></g>
          <g transform={`scale(${1 + 0.035 * Math.sin(t * 2.2)}) rotate(${3 * Math.sin(t * 1.3)})`}><Motif m={p.m ?? 'q'} c={accent} t={t} /></g>
        </g>
      </svg>
      {p.kicker && <div style={{position: 'absolute', left: 0, width: '100%', top: H * 0.07, display: 'flex', justifyContent: 'center'}}><Lab t={p.kicker} c={hc} /></div>}
      <div style={{position: 'absolute', left: 0, width: '100%', top: vert ? H * 0.78 : H * 0.8, display: 'flex', justifyContent: 'center'}}>
        <Words text={label} size={vert ? 84 : T.head * 1.0} align="center" hl={p.hl ?? []} hlc={hc} max={W - 240} />
      </div>
    </AbsoluteFill>
  );
};
