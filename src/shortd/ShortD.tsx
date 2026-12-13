import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame, Img, staticFile, Audio} from 'remotion';
import {K, FPS, ez, rng, SANS, SERIF, FontLoader2} from '../statins/kit';

export const TD = 55.41;
export const SDDUR = Math.round(TD * FPS);
const SCN = [
  {a: 0, b: 4.6, k: 'WINTER ALERT', h: 'Cold strains elderly hearts'},
  {a: 4.6, b: 9.1, k: 'RISK DOUBLES', h: 'Heart attack and stroke'},
  {a: 9.1, b: 13.9, k: 'VESSELS NARROW', h: 'Cold tightens your arteries'},
  {a: 13.9, b: 18.6, k: 'PRESSURE RISES', h: 'Your heart works harder'},
  {a: 18.6, b: 23.6, k: 'CLOT RISK', h: 'Thicker blood can clot'},
  {a: 23.6, b: 35.2, k: 'STUDY: AGE 60+', h: 'Sudden drops in temperature raise the risk'},
  {a: 35.2, b: 41.7, k: 'KEEP WARM', h: 'Chest pain can be angina'},
  {a: 41.7, b: 44.2, k: 'AVOID', h: 'No exercise in cold air'},
  {a: 44.2, b: 48.9, k: 'GET HELP NOW', h: 'Chest pain. Breathless. Sweating.'},
  {a: 48.9, b: TD, k: 'SHARE WITH PARENTS', h: 'Subscribe · Save · Share'},
];
const W = 1080, H = 1920, CX = 540, CY = 820;
const N = 70;
const cells = (() => { const r = rng(11); return Array.from({length: N}, () => ({a: r() * 6.283, rad: 0.15 + r() * 0.75, z0: r(), sp: 0.16 + r() * 0.1, s: 0.7 + r() * 0.6, wob: r() * 6.28})); })();
const specks = (() => { const r = rng(5); return Array.from({length: 40}, () => ({x: r() * W, y: r() * 1500, s: 1 + r() * 3, sp: 0.3 + r()})); })();

const Heart3D: React.FC<{pulse: number; warm?: boolean; op: number}> = ({pulse, warm, op}) => {
  const sx = 1 + 0.10 * pulse, sy = 1 - 0.05 * pulse;
  const D = 'M200 372 C 52 272 14 176 38 106 C 62 34 156 26 200 98 C 244 26 338 34 362 106 C 386 176 348 272 200 372 Z';
  return <div style={{position: 'absolute', left: CX - 260, top: CY - 300, width: 520, height: 520, opacity: op, transform: `scale(${sx}, ${sy})`, transformOrigin: '50% 85%', filter: warm ? 'drop-shadow(0 0 80px rgba(255,179,71,.85))' : 'drop-shadow(0 0 70px rgba(255,50,90,.75))'}}>
    <svg viewBox="0 0 400 400" width={520} height={520}>
      <defs>
        <radialGradient id="hB" cx="38%" cy="28%" r="85%"><stop offset="0" stopColor="#ff9fb0" /><stop offset="0.32" stopColor="#e11d48" /><stop offset="0.75" stopColor="#7f0f27" /><stop offset="1" stopColor="#2a0410" /></radialGradient>
        <radialGradient id="hS" cx="30%" cy="22%" r="30%"><stop offset="0" stopColor="#fff" stopOpacity=".75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <linearGradient id="hA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a0f26" /><stop offset="0.45" stopColor="#ff6b81" /><stop offset="1" stopColor="#6b0a20" /></linearGradient>
        <linearGradient id="hV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#12306b" /><stop offset="0.5" stopColor="#60a5fa" /><stop offset="1" stopColor="#12306b" /></linearGradient>
        <clipPath id="hC"><path d={D} /></clipPath>
      </defs>
      <rect x="168" y="14" width="46" height="104" rx="22" fill="url(#hA)" />
      <rect x="222" y="30" width="38" height="84" rx="18" fill="url(#hV)" />
      <rect x="126" y="34" width="34" height="84" rx="16" fill="url(#hV)" />
      <path d={D} fill="url(#hB)" />
      <g clipPath="url(#hC)">
        <path d="M200 100 C 190 190 205 270 200 372" stroke="#3a0612" strokeWidth="9" fill="none" opacity=".55" />
        <path d="M120 120 C 70 170 90 250 150 300" stroke={warm ? '#ffb347' : '#ff9a3c'} strokeWidth="5" fill="none" strokeLinecap="round" opacity=".85" />
        <path d="M280 118 C 330 170 316 250 252 304" stroke={warm ? '#ffb347' : '#ff9a3c'} strokeWidth="5" fill="none" strokeLinecap="round" opacity=".85" />
        <path d="M100 150 C 130 190 120 240 160 270" stroke="#ffd18a" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".7" />
        <ellipse cx="140" cy="100" rx="70" ry="44" fill="url(#hS)" />
        <path d={D} fill="none" stroke="#ff9fb0" strokeWidth="3" opacity={0.35 + 0.4 * pulse} />
        <ellipse cx="200" cy="380" rx="170" ry="70" fill="#1a0208" opacity=".45" />
      </g>
    </svg>
  </div>;
};
export const ShortD: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  const narrow = Math.min(1, ez(9.1, 14.5, t, Easing.inOut(Easing.cubic)) * 0.9 + 0.1 * ez(18, 24, t)) * (1 - 0.6 * ez(35.2, 39, t));
  const R0 = 400; const gate = 1 - 0.55 * narrow; // lumen radius factor at plaque
  const pulse = Math.pow(0.5 + 0.5 * Math.sin(t * 7.54), 3); const tw = t + 0.05 * Math.sin(t * 7.54 - 0.6) + 0.35 * ez(2, 6, t) ; const kick = SCN.reduce((m, c) => m + 0.05 * Math.exp(-Math.max(0, t - c.a) * 5) * (t >= c.a ? 1 : 0), 0); const cam = 1 + 0.10 * Math.pow(ez(0, 9, t), 2.2) + 0.012 * pulse + kick;
  const sway = Math.sin(t * 0.9) * 10;
  // depth rings
  const rings = Array.from({length: 16}, (_, i) => {
    const z = ((i / 16) + t * 0.12) % 1; // 0 far .. 1 near
    const s = Math.pow(z, 2.2) * 3.2 + 0.05;
    return {z, s, i};
  });
  return (
    <AbsoluteFill style={{background: '#04070f'}}>
      <FontLoader2 />
      <AbsoluteFill style={{transform: `scale(${cam}) translateX(${sway}px)`, transformOrigin: `${CX}px ${CY}px`}}>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <defs>
            <radialGradient id="wall" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#1a0508" /><stop offset="0.55" stopColor="#5a0f1c" /><stop offset="0.85" stopColor="#b3203a" /><stop offset="1" stopColor="#ff6b81" /></radialGradient>
            <radialGradient id="cell" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#ff9aa8" /><stop offset="0.6" stopColor="#e11d48" /><stop offset="1" stopColor="#7f0f27" /></radialGradient>
            <radialGradient id="plaque" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffe8a3" /><stop offset="0.6" stopColor="#e0a93b" /><stop offset="1" stopColor="#7a5410" /></radialGradient>
            <radialGradient id="core" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff2d0" stopOpacity=".9" /><stop offset="1" stopColor="#ff4d6d" stopOpacity="0" /></radialGradient>
            <filter id="blur6"><feGaussianBlur stdDeviation="6" /></filter>
            <filter id="blur2"><feGaussianBlur stdDeviation="2" /></filter>
          </defs>
          <clipPath id="wc"><circle cx={CX} cy={CY} r={620} /></clipPath><circle cx={CX} cy={CY} r={620} fill="url(#wall)" />
          <g clipPath="url(#wc)">{rings.map((g) => { const rr = R0 * g.s * (g.z > 0.78 ? 1 : 1); const lum = rr * (g.z < 0.55 ? gate : gate + (1 - gate) * ((g.z - 0.55) / 0.45)); return (
            <g key={g.i} opacity={Math.min(1, g.z * 2.2) * (1 - Math.max(0, (g.z - 0.9) * 10))}>
              <circle cx={CX} cy={CY} r={rr} fill="none" stroke="#ff7a90" strokeWidth={1 + g.s * 1.5} opacity={0.18} />
              {(() => { const M = 120; const pts = (rad: (k: number) => number) => Array.from({length: M}, (_, k) => { const an = (k / M) * 6.2832; const r = rad(k); return `${k ? 'L' : 'M'}${(CX + Math.cos(an) * r).toFixed(1)} ${(CY + Math.sin(an) * r).toFixed(1)}`; }).join('') + 'Z'; const inset = Math.min(rr - lum, 150) * narrow; const outer = pts(() => rr * 1.02); const inner = pts((k) => rr - inset * (0.55 + 0.45 * (0.5 + 0.5 * Math.sin(k * 0.105 + g.i * 0.8) * Math.cos(k * 0.052 + g.i * 0.3)))); return <path d={outer + inner} fillRule="evenodd" fill="url(#plaque)" opacity={0.5 * narrow} />; })()}
          </g>); })}</g>
          <circle cx={CX} cy={CY} r={260 + 30 * pulse} fill="url(#core)" opacity={0.45 + 0.3 * pulse} />
          {cells.map((c, i) => {
            const z = (c.z0 + tw * c.sp) % 1; const s = Math.pow(z, 2.0) * 2.8 + 0.04;
            const maxR = R0 * gate * 0.9;
            const rad = c.rad * Math.min(R0 * s * 0.85, maxR * Math.max(0.2, s / 1.2) + 40);
            const x = CX + Math.cos(c.a + t * 0.2) * rad; const y = CY + Math.sin(c.a + t * 0.2) * rad * 0.9;
            const sz = 34 * s * c.s; const o = Math.min(1, z * 3) * (1 - Math.max(0, (z - 0.92) * 12));
            return <g key={i} opacity={o}>{z > 0.55 && <line x1={x} y1={y} x2={x - (x - CX) * 0.16 * s * Math.min(1, c.sp * 5)} y2={y - (y - CY) * 0.16 * s * Math.min(1, c.sp * 5)} stroke="#ff5470" strokeWidth={sz * 1.1} strokeLinecap="round" opacity={0.28} filter="url(#blur2)" />}<ellipse cx={x} cy={y} rx={sz * 1.5} ry={sz * 0.55} fill="#ff5470" opacity={0.25} filter="url(#blur6)" /><g transform={`rotate(${(c.wob * 57 + t * 25 * (i % 2 ? 1 : -1)) % 360} ${x} ${y})`} filter={z < 0.35 ? 'url(#blur2)' : undefined}><ellipse cx={x} cy={y} rx={sz} ry={sz * (0.55 + 0.3 * Math.abs(Math.sin(t * 1.3 + c.wob)))} fill="url(#cell)" /><ellipse cx={x} cy={y} rx={sz * 0.5} ry={sz * 0.22} fill="#5a0a1c" opacity={0.55} /><ellipse cx={x - sz * 0.3} cy={y - sz * 0.25} rx={sz * 0.25} ry={sz * 0.1} fill="#fff" opacity={0.35} /></g></g>; })}
          {specks.map((p, i) => <circle key={i} cx={p.x} cy={(p.y + t * 60 * p.sp) % 1500 + 150} r={p.s} fill="#ffd0d8" opacity={0.18} />)}
        </svg>
      </AbsoluteFill>
      <svg width={W} height={H} style={{position: 'absolute', mixBlendMode: 'overlay', opacity: 0.35}}><filter id="tex"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="4" seed="3" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 0.8  0 0 0 0 0.6  0 0 0 1.4 -0.35" /></filter><circle cx={CX} cy={CY} r={620} filter="url(#tex)" /></svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 43%, transparent 38%, rgba(2,4,10,.82) 100%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(4,7,15,.7) 0%, transparent 18%, transparent 62%, rgba(4,7,15,.92) 82%)'}} />
      {/* scene overlays */}
      {(() => {
        const win = (a: number, b: number) => ez(a, a + 0.6, t) * (1 - ez(b - 0.5, b, t));
        const vs = win(9.1, 13.9), pr = win(13.9, 18.6), cl = win(18.6, 23.6); const hp = win(4.6, 9.1) , hw = win(35.2, 41.7), th = win(23.6, 35.2), ek = win(44.2, 48.9), en = ez(48.9, 49.7, t);
        const dim = Math.max(hp, hw, th, ek, en, vs, pr, cl);
        const beat = 1 + 0.07 * pulse;
        const ecg = (x0: number, w: number, ph: number) => { let d = ''; for (let i = 0; i <= 120; i++) { const x = x0 + (i / 120) * w; const u = ((i / 120) * 3 + ph) % 1; let y = 0; if (u > 0.40 && u < 0.46) y = -(u - 0.40) / 0.06 * 40; else if (u >= 0.46 && u < 0.50) y = -40 + (u - 0.46) / 0.04 * 150; else if (u >= 0.50 && u < 0.54) y = 110 - (u - 0.50) / 0.04 * 110; else if (u > 0.62 && u < 0.72) y = -Math.sin((u - 0.62) / 0.1 * Math.PI) * 24; d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (CY + 235 + y).toFixed(1); } return d; };
        const temp = ez(24, 33, t, Easing.inOut(Easing.cubic));
        return <>
          <AbsoluteFill style={{background: '#04070f', opacity: (ek > 0.1 ? 0.85 : 0.72) * dim}} />
          <Heart3D pulse={pulse} op={hp} />
          <Heart3D pulse={pulse} warm op={hw} />
          <svg width={W} height={H} style={{position: 'absolute', opacity: Math.max(hp, hw, ek)}}><path d={ecg(80, 920, (t * 0.5) % 1)} stroke={ek > 0.1 ? '#ff4d6d' : '#7DD3FC'} strokeWidth={6} fill="none" strokeLinecap="round" style={{filter: 'drop-shadow(0 0 12px currentColor)'}} /></svg>

          <svg width={W} height={H} style={{position: 'absolute', opacity: vs}}>
            {[[CX - 230, 'NORMAL', 0], [CX + 230, 'COLD', 1]].map(([x, lb, k], i) => { const sh = k ? 1 - 0.55 * ez(9.5, 11.5, t, Easing.inOut(Easing.cubic)) : 1; return <g key={i}><circle cx={x as number} cy={CY - 20} r={150} fill="none" stroke="#b3203a" strokeWidth={40} /><circle cx={x as number} cy={CY - 20} r={150 * sh} fill="#e11d48" opacity={0.85} /><circle cx={x as number} cy={CY - 20} r={150 * sh} fill="none" stroke="#ffb347" strokeWidth={k ? 14 : 0} /><text x={x as number} y={CY + 250} textAnchor="middle" fontFamily="SG" fontWeight={700} fontSize={50} letterSpacing={6} fill={k ? '#ffb347' : '#c8dcf0'}>{lb as string}</text></g>; })}
            <path d={`M ${CX - 40} ${CY - 20} L ${CX + 40} ${CY - 20}`} stroke="#8fa8c4" strokeWidth={5} markerEnd="" />
          </svg>
          <svg width={W} height={H} style={{position: 'absolute', opacity: pr}}>
            <defs><radialGradient id="shock" cx="50%" cy="50%" r="50%"><stop offset="0.78" stopColor="#ff4d6d" stopOpacity="0" /><stop offset="0.95" stopColor="#ff4d6d" stopOpacity="0.9" /><stop offset="1" stopColor="#ffb347" stopOpacity="0" /></radialGradient></defs>
            {Array.from({length: 5}, (_, k) => { const u = ((t * 1.2 + k / 5) % 1); const rr = 40 + u * 520; return <circle key={k} cx={CX} cy={CY - 20} r={rr} fill="url(#shock)" opacity={(1 - u) * 0.95} transform={`rotate(0)`} />; })}
            <circle cx={CX} cy={CY - 20} r={70 + 14 * pulse} fill="#e11d48" opacity={0.95} />
            <text x={CX} y={CY - 4} textAnchor="middle" fontFamily="SG" fontWeight={700} fontSize={56} fill="#fff">↑</text>
            <text x={CX} y={CY + 300} textAnchor="middle" fontFamily="SG" fontWeight={700} fontSize={54} letterSpacing={8} fill="#ff4d6d">PRESSURE</text>
          </svg>
          <svg width={W} height={H} style={{position: 'absolute', opacity: cl}}>
            {(() => { const g = ez(19, 22, t, Easing.out(Easing.cubic)); const CC = Array.from({length: 34}, (_, k) => { const an = k * 2.399; const r = (30 + 29 * Math.sqrt(k)) * g; return {x: CX + Math.cos(an) * r, y: CY - 20 + Math.sin(an) * r * 0.9, a: k * 47}; }); return <g>
              <circle cx={CX} cy={CY - 20} r={230 * g} fill="url(#core)" opacity={0.5} />
              {CC.filter((_, k) => k % 3 === 0).map((c, k) => { const d = CC[(k * 3 + 5) % CC.length]; return <path key={'s' + k} d={`M${c.x} ${c.y} Q ${(c.x + d.x) / 2 + 40 * Math.sin(k)} ${(c.y + d.y) / 2 + 40 * Math.cos(k)} ${d.x} ${d.y}`} stroke="#ffe8a3" strokeWidth={3} fill="none" opacity={0.7 * g} />; })}
              {CC.map((c, k) => <g key={k} transform={`rotate(${c.a + t * 12} ${c.x} ${c.y})`}><ellipse cx={c.x} cy={c.y} rx={52} ry={36} fill="url(#cell)" /><ellipse cx={c.x} cy={c.y} rx={26} ry={11} fill="#5a0a1c" opacity={0.55} /><ellipse cx={c.x - 12} cy={c.y - 9} rx={10} ry={4} fill="#fff" opacity={0.35} /></g>)}
              <text x={CX} y={CY + 280} textAnchor="middle" fontFamily="SG" fontWeight={700} fontSize={54} letterSpacing={8} fill="#ff4d6d" opacity={g}>CLOT</text></g>; })()}
          </svg>
          <svg width={W} height={H} style={{position: 'absolute', opacity: th}}>
            <rect x={CX - 40} y={CY - 380} width={80} height={600} rx={40} fill="#0d1d36" stroke="#7DD3FC" strokeWidth={5} />
            <circle cx={CX} cy={CY + 280} r={70} fill="#7DD3FC" />
            <rect x={CX - 18} y={CY - 340 + temp * 420} width={36} height={500 - temp * 420} rx={18} fill="#7DD3FC" />
            {Array.from({length: 7}, (_, i) => <line key={i} x1={CX + 52} x2={CX + 90} y1={CY - 330 + i * 80} y2={CY - 330 + i * 80} stroke="#8fa8c4" strokeWidth={4} />)}
            <text x={CX + 130} y={CY - 280 + temp * 420} fontFamily="SG" fontWeight={700} fontSize={52} letterSpacing={6} fill="#7DD3FC">COLD</text>
          </svg>
          <div style={{position: 'absolute', left: 0, right: 0, top: CY - 80, textAlign: 'center', opacity: ek * (0.85 + 0.15 * pulse), fontFamily: SANS, fontWeight: 700, fontSize: 150, color: '#ff4d6d', letterSpacing: 10, textShadow: '0 0 50px rgba(255,77,109,.8)'}}>SOS</div>
          <div style={{position: 'absolute', left: 120, right: 120, top: CY - 380, height: 440, borderRadius: 40, background: 'rgba(10,26,51,.82)', border: '2px solid rgba(255,179,71,.5)', opacity: en, display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 30px'}}>
            {[['▶', 'SUBSCRIBE', '#e11d48', '#fff'], ['★', 'SAVE', '#7DD3FC', '#04070f'], ['↗', 'SHARE', '#ffb347', '#04070f']].map(([ic, lb, bg, fg], i) => { const q = ez(49.4 + i * 0.35, 50.1 + i * 0.35, t, Easing.out(Easing.back(2))); return <div key={i} style={{textAlign: 'center', transform: `scale(${q * (1 + 0.05 * pulse)})`, opacity: q}}><div style={{width: 130, height: 130, borderRadius: 65, background: bg, color: fg, fontSize: 62, lineHeight: '130px', fontFamily: SANS, fontWeight: 700}}>{ic}</div><div style={{marginTop: 18, fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 4, color: K.ice}}>{lb}</div></div>; })}
          </div>
        </>;
      })()}
      {/* logo every frame */}
      <div style={{position: 'absolute', left: 60, top: 64, display: 'flex', alignItems: 'center', gap: 18}}>
        <Img src={staticFile('shortc/emblem.png')} style={{width: 64, height: 64, objectFit: 'contain'}} />
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: K.ice}}>LUMINA <span style={{color: K.dim, fontWeight: 500}}>MEDICAL</span></div>
      </div>
      {SCN.map((c, i) => { const p = ez(c.a, c.a + 0.5, t, Easing.out(Easing.exp)); const q = 1 - ez(c.b - 0.35, c.b - 0.05, t); const o = i === SCN.length - 1 ? p : p * q; const big = i === SCN.length - 1; return (
        <div key={i} style={{position: 'absolute', left: 80, right: 80, top: big ? 960 : 1130, opacity: o, transform: `translateY(${(1 - p) * 36}px)`, textAlign: big ? 'center' : 'left'}}>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 7, color: '#ffb347'}}>{c.k}</div>
          <div style={{marginTop: 14, width: 120 * p, height: 3, background: '#ffb347', marginLeft: big ? 'auto' : 0, marginRight: big ? 'auto' : 0}} />
          <div style={{marginTop: 22, fontFamily: SERIF, fontStyle: 'italic', fontSize: big ? 120 : 104, lineHeight: 1.02, color: K.ice, textShadow: '0 6px 40px rgba(0,0,0,.9), 0 2px 6px rgba(0,0,0,.9)', WebkitTextStroke: '1.2px rgba(234,246,255,.9)', letterSpacing: -1}}>{c.h}</div>
        </div>); })}
      {(() => { const p = ez(2.2 + 18.6, 21.2 + 1, t) * (1 - ez(23.2, 23.6, t)); const q = ez(37.7, 38.5, t) * (1 - ez(41.2, 41.7, t)); return <>
        <div style={{position: 'absolute', left: 80, right: 80, top: 1380, opacity: p, transform: `scale(${0.9 + 0.1 * p})`, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: '#fff'}}><span style={{background: '#e11d48', padding: '16px 34px', borderRadius: 60}}>▶ SUBSCRIBE</span></div>
        <div style={{position: 'absolute', left: 80, right: 80, top: 1380, opacity: q, transform: `scale(${0.9 + 0.1 * q})`, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: '#04070f'}}><span style={{background: '#ffb347', padding: '16px 34px', borderRadius: 60}}>↗ SHARE</span></div></>; })()}
      {(() => { const r = ez(48.9, 49.8, t); return <div style={{position: 'absolute', left: 80, right: 80, top: 1340, opacity: r, textAlign: 'center', fontFamily: SANS, fontSize: 30, color: 'rgba(200,220,240,.95)', textShadow: '0 2px 8px #000', letterSpacing: 1}}>Source: British Heart Foundation · Illustrations: Servier Medical Art (CC BY 4.0) · Educational only</div>; })()}
      <Audio src={staticFile('shortc/voice.mp3')} />
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 6, width: `${(t / TD) * 100}%`, background: '#ffb347'}} />
    </AbsoluteFill>
  );
};
