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
              {i === 0 && <path d={`M${-18 * u} ${20 * u} C${-34 * u} ${-30 * u} ${10 * u} ${-44 * u} ${24 * u} ${-8 * u} C${34 * u} ${16 * u} ${6 * u} ${22 * u} ${10 * u} ${44 * u}`} fill="none" stroke={INK} strokeWidth={6 * u} strokeLinecap="round" />}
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
