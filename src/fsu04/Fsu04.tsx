import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, staticFile, Audio, OffthreadVideo, Img, random} from 'remotion';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/600.css';
import words from '../../public/fsu04/words.json';
type Wd = {w: string; s: number; e: number};
const W: Wd[] = words as any;
export const FSU4_FPS = 30;
const FPS = FSU4_FPS;
const END = W[W.length - 1].e + 1.3;
export const FSU4_TOTAL = Math.round(END * FPS);
const F = "'Poppins', sans-serif";
const Y = '#FFD23F', P = '#FF4D8D', V = '#7C5CFF', G = '#3DDC84', INK = '#12062B';
const f = (s: number) => Math.round(s * FPS);
const A = (n: string) => staticFile('fsu04/' + n);
const norm = (x: string) => x.toLowerCase().replace(/[^a-z0-9]/g, '');
const at = (word: string, after = 0, fallback = after) => { const h = W.find(w => w.s >= after && norm(w.w).startsWith(word)); return h ? h.s : fallback; };
// scene bounds come from the word timings
const T_SHOPS = at('shops', 0, 5);
const T_NOW = at('now', T_SHOPS, 12) - 0.15;
const T_TWO = at('two', T_NOW, 22) - 0.15;
const T_PETS = at('pets', T_TWO, 25) - 0.1;
const T_FOLLOW = at('follow', T_PETS, 30) - 0.15;
const T_HOOK = Math.max(2.6, T_SHOPS - 0.2);
const pop = (fr: number, d = 0) => spring({frame: fr - d, fps: FPS, config: {damping: 10, stiffness: 190, mass: 0.6}});
const useT = () => useCurrentFrame() / FPS;

const Bg: React.FC<{c: string}> = ({c}) => { const fr = useCurrentFrame(); return (<AbsoluteFill style={{background: `radial-gradient(ellipse at ${50 + Math.sin(fr / 38) * 22}% 30%, ${c} 0%, ${INK} 74%)`}}>
  {Array.from({length: 26}).map((_, i) => { const x = random('x' + i) * 1080, y = (random('y' + i) * 1920 - fr * (0.6 + random('s' + i) * 1.6) + 6000) % 1920, z = 8 + random('r' + i) * 22;
    return <div key={i} style={{position: 'absolute', left: x, top: y, width: z, height: z, borderRadius: i % 2 ? 99 : 5, background: [Y, P, V][i % 3], opacity: 0.18, transform: `rotate(${fr * 2 + i * 30}deg)`}} />; })}
</AbsoluteFill>); };

// depth: blurred drifting copy behind, sharp framed clip in front, punch-in reframes on cuts
type Shot = {t: number; from: number; z: number; x: number; y?: number; rate?: number};
const Clip: React.FC<{file: string; shots: Shot[]; start: number; end: number; y?: number; h?: number; tilt?: boolean}> = ({file, shots, start, end, y = 330, h = 900}) => {
  const fr = useCurrentFrame(); const t = start + fr / FPS;
  return (<>{shots.map((s, i) => { const next = i + 1 < shots.length ? shots[i + 1].t : end; const d = Math.max(1, f(next - s.t));
    return (<Sequence key={i} from={f(s.t - start)} durationInFrames={d}><ShotView file={file} s={s} d={d} y={y} h={h} idx={i} /></Sequence>); })}</>);
};
const ShotView: React.FC<{file: string; s: Shot; d: number; y: number; h: number; idx: number}> = ({file, s, d, y, h, idx}) => {
  const fr = useCurrentFrame(); const k = fr / d;
  const whip = s.t === 0 ? 0 : 1 - spring({frame: fr, fps: FPS, config: {damping: 20, stiffness: 320, mass: 0.5}, durationInFrames: 7});
  const dir = idx % 2 ? -1 : 1; const z = s.z * (1 + 0.07 * k); const w = h * 16 / 9;
  const vid = <OffthreadVideo src={A(file)} startFrom={f(s.from)} playbackRate={s.rate ?? 1} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />;
  return (<AbsoluteFill>
    <div style={{position: 'absolute', left: (1080 - 1920 * 16 / 9) / 2 - dir * 60 * k, top: 0, width: 1920 * 16 / 9, height: 1920, filter: 'blur(34px) brightness(0.42) saturate(1.3)', transform: 'scale(1.1)'}}>{vid}</div>
    <div style={{position: 'absolute', left: 30, top: y, width: 1020, height: h, overflow: 'hidden', borderRadius: 44, border: `8px solid ${Y}`, boxShadow: `0 30px 70px #000c, 0 0 50px ${V}88`, transform: `translateX(${whip * dir * 420}px) rotate(${whip * dir * 8 + dir * 0.6}deg)`, filter: `blur(${whip * 9}px)`, background: '#000'}}>
      <div style={{position: 'absolute', left: (1020 - w) / 2 + s.x * (1 - 0.25 * k), top: s.y ?? 0, width: w, height: h, transform: `scale(${z})`, transformOrigin: `${50 - s.x / 30}% 60%`}}>{vid}</div>
      <AbsoluteFill style={{boxShadow: 'inset 0 0 120px #0009'}} />
    </div>
  </AbsoluteFill>);
};

const Pill: React.FC<{text: string; x: number; y: number; c?: string; fg?: string; size?: number; d?: number; rot?: number}> = ({text, x, y, c = Y, fg = INK, size = 64, d = 0, rot = -3}) => { const fr = useCurrentFrame(); return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${pop(fr, d)}) rotate(${rot + Math.sin((fr - d) / 12) * 1.2}deg)`, fontFamily: F, fontWeight: 800, fontSize: size, color: fg, background: c, borderRadius: 28, padding: '6px 34px', boxShadow: '0 10px 0 #0007', whiteSpace: 'nowrap'}}>{text}</div>; };

const Hook: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS;
  const n = Math.round(interpolate(t, [0, 0.9], [60, 223], {extrapolateRight: 'clamp'}));
  const sh = t > 1.3 && t < 1.55 ? Math.sin(fr * 3) * 9 : 0;
  return (<AbsoluteFill><Bg c="#5a1b8f" /><Clip file="cat.mp4" start={0} end={T_HOOK} y={520} h={820} shots={[{t: 0, from: 0.1, z: 1.1, x: 250}, {t: 1.9, from: 0.2, z: 1.55, x: 250, rate: 0.3}, {t: at('heres', 0, 3.7) - 0.1, from: 2.55, z: 1.25, x: 30}]} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: F, fontWeight: 800, color: Y, fontSize: 210, lineHeight: 1, textShadow: '0 14px 0 #000a', transform: `translateX(${sh}px)`}}>{n}M</div>
    <Pill text="PEOPLE WATCHED THIS CAT" x={540} y={430} c={P} fg="#fff" size={62} d={-20} />
    <HookTags />
  </AbsoluteFill>); };

const Todo: React.FC<{start: number}> = ({start}) => { const fr = useCurrentFrame(); const t = start + fr / FPS;
  const items: [string, number][] = [['Groceries', at('shops', start - 0.5, start)], ['Pay bills', at('pays', start, start + 1.6)], ['Mail letter', at('mails', start, start + 2.8)]];
  const s = spring({frame: fr - 3, fps: FPS, config: {damping: 13}});
  return (<div style={{position: 'absolute', left: 90, top: 1250, width: 900, background: '#FFF8E1', borderRadius: 34, padding: '14px 40px 18px', transform: `translateY(${(1 - s) * 500}px) rotate(-1.5deg)`, boxShadow: '0 16px 0 #0007', fontFamily: F, color: INK}}>
    <div style={{fontWeight: 800, fontSize: 36, color: P, letterSpacing: 3}}>THE CAT'S TO-DO LIST</div>
    {items.map(([n, a]) => { const on = t >= a; const q = on ? spring({frame: fr - f(a - start), fps: FPS, config: {damping: 8, stiffness: 220}}) : 0;
      return <div key={n} style={{display: 'flex', alignItems: 'center', gap: 22, fontSize: 50, fontWeight: 800, lineHeight: 1.35}}><span style={{width: 50, height: 50, borderRadius: 14, border: `6px solid ${INK}`, background: on ? G : 'transparent', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, transform: `scale(${on ? 0.7 + 0.3 * q : 1})`}}>{on ? '✓' : ''}</span><span style={{textDecoration: on ? 'line-through' : 'none', opacity: on ? 1 : 0.55}}>{n}</span></div>; })}
  </div>); };

const Callout: React.FC<{text: string; x: number; y: number; ax: number; ay: number; c?: string}> = ({text, x, y, ax, ay, c = '#fff'}) => { const fr = useCurrentFrame(); const d = interpolate(fr, [2, 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}); const wob = Math.sin(fr / 4) * 4;
  return (<AbsoluteFill><svg width={1080} height={1920}><path d={`M${x} ${y} Q ${(x + ax) / 2 + 80} ${(y + ay) / 2} ${ax} ${ay}`} stroke={Y} strokeWidth={12} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} /><circle cx={ax} cy={ay} r={18 + wob} fill={Y} opacity={d} /></svg><Pill text={text} x={x} y={y + wob} c={c} size={54} rot={-5} /></AbsoluteFill>); };
const Confetti: React.FC = () => { const fr = useCurrentFrame(); return <AbsoluteFill>{Array.from({length: 40}).map((_, i) => { const a = random('a' + i) * Math.PI * 2, v = 14 + random('v' + i) * 30; const x = 540 + Math.cos(a) * v * fr * 0.9, y = 1000 + Math.sin(a) * v * fr * 0.9 + fr * fr * 0.9; return <div key={i} style={{position: 'absolute', left: x, top: y, width: 18, height: 30, background: [Y, P, V, G][i % 4], transform: `rotate(${fr * 14 + i * 40}deg)`, opacity: interpolate(fr, [14, 28], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />; })}</AbsoluteFill>; };
const CatScene: React.FC = () => { const a = T_HOOK, b = T_NOW; const m = at('mails', a, a + 5), j = at('joke', a, b - 2);
  return (<AbsoluteFill><Bg c="#2b5aa8" /><Clip file="cat.mp4" start={a} end={b} y={290} h={900} shots={[
      {t: a, from: 0.2, z: 1.15, x: 220}, {t: at('pays', a, a + 1) - 0.1, from: 3.45, z: 1.05, x: 0, rate: 0.6},
      {t: at('mails', a, a + 2) - 0.1, from: 4.7, z: 1.1, x: 40}, {t: at('gray', a, a + 3.2) - 0.1, from: 5.0, z: 1.7, x: 40, rate: 0.6}, {t: j - 0.1, from: 2.6, z: 1.6, x: 30, rate: 0.3}]} />
    <Pill text="A CAT. DOING YOUR MONDAY." x={540} y={215} size={50} d={f(at('gray', a, a + 4) - a)} />
    <Sequence from={0}><Todo start={a} /></Sequence>
    <Sequence from={f(at('pays', a, a + 1) - a)} durationInFrames={f(0.75)}><Pill text="$1 MILLIONZ?!" x={540} y={1120} c="#FF0033" fg="#fff" size={84} rot={-6} /></Sequence>
    <Credit who="Aaron's Animals" />
    <Sequence from={f(j - a)} durationInFrames={f(1.9)}><Callout text="DEAD SERIOUS" x={780} y={430} ax={560} ay={640} /></Sequence>
  </AbsoluteFill>); };

const Credit: React.FC<{who: string}> = ({who}) => <div style={{position: 'absolute', left: 54, top: 1150, fontFamily: F, fontWeight: 600, fontSize: 28, color: '#fff', background: '#000b', borderRadius: 14, padding: '5px 18px'}}>Clip: {who} · YouTube</div>;

const Shift: React.FC<{start: number}> = ({start}) => { const fr = useCurrentFrame(); const t = start + fr / FPS; const s = spring({frame: fr - 3, fps: FPS, config: {damping: 13}});
  const items: [string, number][] = [['Alarm off', at('alarm', start, start + 2)], ['Coffee on', at('coffee', start, start + 3)], ['Breakfast', at('breakfast', start, start + 4)], ['Towel service', at('towel', start, start + 6)]];
  return (<div style={{position: 'absolute', left: 90, top: 1215, width: 900, background: '#FFF8E1', borderRadius: 34, padding: '12px 40px 16px', transform: `translateY(${(1 - s) * 600}px) rotate(1.5deg)`, boxShadow: '0 16px 0 #0007', fontFamily: F, color: INK}}>
    <div style={{fontWeight: 800, fontSize: 34, color: V, letterSpacing: 3}}>THE DOG'S MORNING SHIFT</div>
    {items.map(([n, a]) => { const on = t >= a; const q = on ? spring({frame: fr - f(a - start), fps: FPS, config: {damping: 8, stiffness: 220}}) : 0;
      return <div key={n} style={{display: 'flex', alignItems: 'center', gap: 22, fontSize: 46, fontWeight: 800, lineHeight: 1.35}}><span style={{width: 46, height: 46, borderRadius: 14, border: `6px solid ${INK}`, background: on ? G : 'transparent', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, transform: `scale(${on ? 0.7 + 0.3 * q : 1})`}}>{on ? '✓' : ''}</span><span style={{opacity: on ? 1 : 0.5}}>{n}</span></div>; })}
  </div>); };

const DogScene: React.FC = () => { const a = T_NOW, b = T_TWO; const al = at('alarm', a, a + 2), co = at('coffee', a, a + 3), br = at('breakfast', a, a + 4), tw = at('towel', a, a + 6), bu = at('butler', a, a + 9);
  return (<AbsoluteFill><Bg c="#a8402b" /><Clip file="dog.mp4" start={a} end={b} y={290} h={870} shots={[
      {t: a, from: 3.1, z: 1.08, x: 0, rate: 0.8}, {t: al - 0.1, from: 4.2, z: 1.35, x: -80, rate: 0.6}, {t: co - 0.1, from: 8.5, z: 1.0, x: -170, rate: 0.5},
      {t: br - 0.1, from: 15.0, z: 1.15, x: 100, rate: 0.7}, {t: tw - 0.1, from: 24.4, z: 1.2, x: 0, rate: 0.55}, {t: bu - 0.1, from: 10.6, z: 1.15, x: 0, rate: 0.6}, {t: at('thats', bu, bu + 1.4) - 0.1, from: 13.1, z: 1.2, x: -260, rate: 0.3}]} />
    <Pill text="NOW: DOG, THE BUTLER" x={540} y={215} size={62} c={P} fg="#fff" />
    <Shift start={a} /><Credit who="JustJesse197" />
    <Sequence from={f(bu - a)} durationInFrames={f(1.5)}><Callout text="5-STAR SERVICE" x={750} y={420} ax={560} ay={640} /></Sequence>
  </AbsoluteFill>); };

const Score: React.FC = () => { const fr = useCurrentFrame(); const a = T_TWO; const t = a + fr / FPS;
  const rows: [string, number, string][] = [['HUMAN JOB', at('pets', a, a + 2), V], ['SERIOUS FACE', at('serious', a, a + 3), P], ['NO WORDS NEEDED', at('story', a, a + 4), '#1f9e5a']];
  const th = (file: string, from: number, x: number, shift: number, d: number) => <div style={{position: 'absolute', left: x, top: 330, width: 480, height: 420, borderRadius: 34, overflow: 'hidden', border: `7px solid ${Y}`, transform: `scale(${pop(fr, d)}) rotate(${x < 500 ? -3 : 3}deg)`, boxShadow: '0 20px 40px #000a'}}><div style={{position: 'absolute', left: (480 - 747) / 2 + shift, width: 747, height: 420, transform: 'scale(1.15)'}}><OffthreadVideo src={A(file)} startFrom={f(from)} playbackRate={0.05} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div></div>;
  return (<AbsoluteFill><Bg c="#4a1b8f" />
    <Pill text={t < at('pets', a, a + 2) ? 'THE HIDDEN PATTERN?' : 'THE VIRAL RECIPE'} x={540} y={220} size={70} />
    {th('cat.mp4', 2.6, 40, 0, 2)}{th('dog.mp4', 15.2, 560, 80, 8)}
    {rows.map(([n, when, c], i) => { const on = t >= when; const q = on ? spring({frame: fr - f(when - a), fps: FPS, config: {damping: 9, stiffness: 200}}) : 0; const fill = on ? interpolate(t, [when, when + 0.7], [0, 1], {extrapolateRight: 'clamp'}) : 0;
      return <div key={n} style={{position: 'absolute', left: 60, top: 820 + i * 180, width: 960, height: 150, borderRadius: 34, background: '#ffffff18', overflow: 'hidden', transform: `scale(${on ? 0.92 + 0.08 * q : 0.92})`, border: `5px solid ${on ? Y : '#ffffff33'}`}}>
        <div style={{position: 'absolute', inset: 0, width: `${fill * 100}%`, background: c}} />
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', fontFamily: F, fontWeight: 800, fontSize: 56, color: '#fff', opacity: on ? 1 : 0.45}}><span>{i + 1}. {n}</span><span style={{color: Y, fontSize: 80}}>{on ? '✓' : '?'}</span></div></div>; })}
  </AbsoluteFill>); };

const Verdict: React.FC = () => { const fr = useCurrentFrame(); const s = spring({frame: fr, fps: FPS, config: {damping: 9, stiffness: 180}}); const th = (file: string, from: number, x: number, rot: number) => <div style={{position: 'absolute', left: x, top: 420, width: 500, height: 720, overflow: 'hidden', borderRadius: 40, border: `10px solid ${Y}`, transform: `translateX(${(1 - s) * (x < 500 ? -700 : 700)}px) rotate(${rot}deg)`, boxShadow: '0 25px 50px #000b'}}><div style={{position: 'absolute', left: (500 - 1280) / 2 + (x < 500 ? 0 : 260), width: 1280, height: 720, transform: `scale(${1 + fr / 500})`}}><OffthreadVideo src={A(file)} startFrom={f(from)} playbackRate={0.3} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div></div>;
  return (<AbsoluteFill><Bg c="#ff4d8d" />{th('cat.mp4', 2.6, 30, -3)}{th('dog.mp4', 15.3, 550, 3)}
    <Pill text="CAT vs BUTLER" x={540} y={250} size={90} />
    <div style={{position: 'absolute', left: 540, top: 1250, transform: `translate(-50%,-50%) scale(${pop(fr, 8)}) rotate(-5deg)`, fontFamily: F, fontWeight: 800, fontSize: 120, color: '#fff', background: '#FF0033', border: '10px solid #fff', borderRadius: 40, padding: '0 50px', whiteSpace: 'nowrap'}}>THAT'S VIRAL</div>
    <Sequence from={10} durationInFrames={30}><Confetti /></Sequence>
  </AbsoluteFill>); };
const Outro: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS; const press = t > 1.0 && t < 1.25; const heart = 1 + 0.08 * Math.sin(fr / 4);
  return (<AbsoluteFill><Bg c="#6a1b8f" />
    <Pill text="WHY CLIPS GO VIRAL" x={540} y={260} size={72} />
    {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: i ? 930 + Math.sin(fr / 3) * 18 : 40 - Math.sin(fr / 3) * 18, top: 470, fontFamily: F, fontWeight: 800, fontSize: 110, color: Y}}>{i ? '◀' : '▶'}</div>)}
    <div style={{position: 'absolute', left: 540, top: 520, transform: `translate(-50%,-50%) scale(${pop(fr, 4) * (press ? 0.9 : 1)})`, background: '#FF0033', color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 108, padding: '24px 70px', whiteSpace: 'nowrap', borderRadius: 100, boxShadow: '0 16px 0 #8a001c'}}>{t > 1.2 ? 'FOLLOWING ✓' : 'FOLLOW'}</div>
    <div style={{position: 'absolute', left: 540, top: 760, transform: `translate(-50%,-50%) scale(${pop(fr, f(1.6)) * heart})`, background: Y, color: INK, fontFamily: F, fontWeight: 800, fontSize: 80, padding: '18px 76px', borderRadius: 100, boxShadow: '0 12px 0 #0007'}}>SHARE ➜</div>
    {[['cat.mp4', 2.6, 50, -3], ['dog.mp4', 15.2, 560, 3]].map(([file, from, x, rot], i) => <div key={i} style={{position: 'absolute', left: x as number, top: 1400, width: 470, height: 300, overflow: 'hidden', borderRadius: 30, border: `7px solid ${Y}`, transform: `scale(${pop(fr, 12 + i * 5)}) rotate(${rot}deg)`, boxShadow: '0 20px 40px #000a'}}><div style={{position: 'absolute', left: -30, width: 533, height: 300}}><OffthreadVideo src={A(file as string)} startFrom={f(from as number)} playbackRate={0.35} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div></div>)}
    <Pill text="SEND TO SOMEONE WHO NEEDS HIM" x={540} y={960} c="#fff" size={52} d={f(at('someone', T_FOLLOW, T_FOLLOW + 2.5) - T_FOLLOW)} rot={2} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 1760, textAlign: 'center', fontFamily: F, fontWeight: 600, fontSize: 30, color: '#ffffffcc'}}>Clips: Aaron's Animals · JustJesse197</div>
  </AbsoluteFill>); };

const GROUPS: number[][] = (() => { const g: number[][] = []; let c: number[] = []; W.forEach((w, i) => { c.push(i); if (/[.,?!]$/.test(w.w) || c.length >= 3) { g.push(c); c = []; } }); if (c.length) g.push(c); return g; })();
const Captions: React.FC = () => { const fr = useCurrentFrame(); const t = fr / FPS;
  const gi = GROUPS.findIndex(g => t >= W[g[0]].s - 0.05 && t < W[g[g.length - 1]].e + 0.2); if (gi < 0) return null;
  const grp = GROUPS[gi]; const cur = grp.filter(i => W[i].s <= t).pop() ?? grp[0];
  const top = t >= T_FOLLOW ? 1170 : t >= at('thats', T_PETS, T_FOLLOW - 1.3) - 0.1 ? 1440 : t >= T_TWO ? 1420 : t < T_HOOK ? 1420 : t < T_NOW ? 1600 : 1640;
  return (<div style={{position: 'absolute', left: 50, right: 50, top, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 30, fontFamily: F, fontWeight: 800, fontSize: 86, lineHeight: 1.1, color: '#fff', WebkitTextStroke: '10px #12062B', paintOrder: 'stroke fill', textTransform: 'uppercase'}}>
    {grp.map(i => { const on = i === cur; const sp = on ? spring({frame: fr - f(W[i].s), fps: FPS, config: {damping: 8, stiffness: 220, mass: 0.5}}) : 1;
      return <span key={i} style={{display: 'inline-block', color: on ? Y : '#fff', opacity: W[i].s <= t + 0.03 ? 1 : 0, transform: `scale(${on ? 1 + 0.12 * Math.min(1, sp) : 1})`}}>{W[i].w.replace(/[.,?!]/g, '')}</span>; })}</div>); };
const Logo: React.FC = () => (<div style={{position: 'absolute', left: 36, top: 50, display: 'flex', alignItems: 'center', gap: 14, fontFamily: F, fontWeight: 800, color: '#fff', fontSize: 38, textShadow: '0 4px 0 #000a'}}>
  <svg width={80} height={80} viewBox="0 0 84 84"><circle cx={42} cy={42} r={40} fill={Y} stroke={INK} strokeWidth={5} /><circle cx={30} cy={34} r={6} fill={INK} /><circle cx={54} cy={34} r={6} fill={INK} /><path d="M24 50 Q42 72 60 50" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /></svg>Funny Side Up</div>);
const Mid: React.FC = () => { const fr = useCurrentFrame(); const s = pop(fr, 2); const press = fr > 40 && fr < 48;
  return (<div style={{position: 'absolute', right: 30, top: 48, display: 'flex', gap: 10, transform: `scale(${s * (press ? 0.9 : 1)})`, transformOrigin: 'right center'}}><div style={{background: '#FF0033', color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 36, padding: '12px 28px', borderRadius: 60, boxShadow: '0 6px 0 #8a001c'}}>{fr > 45 ? 'FOLLOWING ✓' : '+ FOLLOW'}</div><div style={{background: Y, color: INK, fontFamily: F, fontWeight: 800, fontSize: 36, padding: '12px 24px', borderRadius: 60}}>SHARE</div></div>); };
const Qr: React.FC = () => { const fr = useCurrentFrame(); return (<div style={{position: 'absolute', right: 30, top: 1760, transform: `translateX(${(1 - pop(fr, 2)) * 500}px)`, background: '#fff', borderRadius: 22, padding: 10, display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 8px 0 #0006'}}><Img src={A('qr.png')} style={{width: 140, height: 140}} /><div style={{fontFamily: F, fontWeight: 800, fontSize: 26, color: INK, lineHeight: 1.15, width: 200}}>Lumina Care<br /><span style={{fontWeight: 600, fontSize: 21}}>free health tips on WhatsApp</span></div></div>); };
const Punch: React.FC<{times: number[]; children: React.ReactNode}> = ({times, children}) => { const fr = useCurrentFrame(); const k = times.reduce((m, x) => { const d = fr - f(x); return d >= 0 && d < 9 ? Math.max(m, 1 - d / 9) : m; }, 0);
  return <AbsoluteFill style={{transform: `scale(${1 + 0.05 * k}) translate(${Math.sin(fr * 2.6) * 14 * k}px, ${Math.cos(fr * 3.1) * 10 * k}px)`}}>{children}</AbsoluteFill>; };
const Burst: React.FC<{kind: string}> = ({kind}) => { const fr = useCurrentFrame(); return <AbsoluteFill>{[0, 1, 2, 3, 4].map(i => { const s2 = pop(fr, i * 2); const x = 130 + i * 205 + Math.sin((fr + i * 9) / 5) * 24; const y = 1780 - fr * (9 + i * 2); return <div key={i} style={{position: 'absolute', left: x - 50, top: y, fontFamily: F, fontWeight: 800, fontSize: 96 + (i % 2) * 30, color: [Y, P, '#fff', G, Y][i], WebkitTextStroke: '10px #12062B', paintOrder: 'stroke fill', transform: `scale(${s2}) rotate(${(i - 2) * 9 + Math.sin(fr / 4 + i) * 10}deg)`, opacity: interpolate(fr, [18, 30], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>{kind}</div>; })}</AbsoluteFill>; };
const HookTags: React.FC = () => { const t = useT(); return <>{([['SHOPS?', 0.9, 260], ['PAYS BILLS?', 1.9, 540], ['SENDS MAIL?', 2.9, 820]] as const).map(([x, at0, px], i) => t >= at0 ? <Sequence key={x} from={f(at0)}><Pill text={x} x={px} y={1660 + (i % 2) * 90} size={52} c={[Y, '#fff', P][i]} rot={(i - 1) * 6} /></Sequence> : null)}</>; };
const Flash: React.FC = () => { const fr = useCurrentFrame(); return <AbsoluteFill style={{background: '#FFF4D6', opacity: interpolate(fr, [0, 2, 8], [0, 0.6, 0], {extrapolateRight: 'clamp'}), mixBlendMode: 'screen'}} />; };

export const Fsu04: React.FC = () => {
  const S = (a: number, b: number, C: React.FC) => <Sequence from={f(a)} durationInFrames={f(b) - f(a)}><C /></Sequence>;
  return (<AbsoluteFill style={{background: INK}}>
    <Audio src={A('mix.wav')} />
    <Punch times={[at('grocery', 0, 2.7), at('pays', 0, 7), at('mails', 0, 8), at('serious', 0, 12), at('butler', T_NOW, 20), at('pets', T_TWO, 26), at('serious', T_TWO, 28), at('story', T_TWO, 29)]}>{S(0, T_HOOK, Hook)}{S(T_HOOK, T_NOW, CatScene)}{S(T_NOW, T_TWO, DogScene)}{S(T_TWO, at('thats', T_PETS, T_FOLLOW - 1.3) - 0.1, Score)}{S(at('thats', T_PETS, T_FOLLOW - 1.3) - 0.1, T_FOLLOW, Verdict)}{S(T_FOLLOW, END, Outro)}</Punch>
    {[T_HOOK, T_NOW, T_TWO, T_FOLLOW].map(x => <Sequence key={x} from={f(x) - 2} durationInFrames={9}><Flash /></Sequence>)}
    <Sequence from={f(T_NOW + 0.3)} durationInFrames={f(3)}><Mid /></Sequence>
    <Sequence from={f(T_NOW - 3)} durationInFrames={f(9)}><Qr /></Sequence>
    {[at('pets', T_TWO, T_TWO + 2), at('story', T_TWO, T_TWO + 4)].map(x => <Sequence key={x} from={f(x)} durationInFrames={28}><Confetti /></Sequence>)}
    {([['!', at('serious', 0, 12)], ['HA', at('funny', T_NOW, 22)]] as const).map(([k, x]) => <Sequence key={k} from={f(x)} durationInFrames={30}><Burst kind={k} /></Sequence>)}
    <Logo /><Captions />
    <div style={{position: 'absolute', left: 0, bottom: 0, height: 14, width: `${(useCurrentFrame() / FSU4_TOTAL) * 100}%`, background: `linear-gradient(90deg, ${Y}, ${P})`}} />
  </AbsoluteFill>);
};

export const FsuThumb4: React.FC = () => (<AbsoluteFill style={{background: INK}}><Bg c="#ff4d8d" />
  {[['cat.mp4', 2.7, 250, -20, -3], ['dog.mp4', 15.4, 1010, 60, 3]].map(([file, from, y, x, rot], i) => <div key={i} style={{position: 'absolute', left: 40, top: y as number, width: 1000, height: 700, overflow: 'hidden', borderRadius: 46, border: `14px solid ${i ? '#fff' : Y}`, transform: `rotate(${rot}deg)`, boxShadow: '0 30px 60px #000c'}}><div style={{position: 'absolute', left: (1000 - 1244) / 2 + (x as number), width: 1244, height: 700, transform: 'scale(1.18)'}}><OffthreadVideo src={A(file as string)} startFrom={f(from as number)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div></div>)}
  <div style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 150, color: Y, WebkitTextStroke: '18px #12062B', paintOrder: 'stroke fill'}}>PETS WITH</div>
  <div style={{position: 'absolute', left: 540, top: 975, transform: 'translate(-50%,-50%) rotate(-4deg)', fontFamily: F, fontWeight: 800, fontSize: 190, color: '#fff', background: '#FF0033', borderRadius: 44, padding: '0 56px', border: '10px solid #fff', whiteSpace: 'nowrap'}}>JOBS?!</div>
  <div style={{position: 'absolute', left: 540, top: 1810, transform: 'translate(-50%,-50%)', fontFamily: F, fontWeight: 800, fontSize: 80, color: INK, background: Y, borderRadius: 34, padding: '4px 44px', whiteSpace: 'nowrap'}}>223M WATCHED</div>
</AbsoluteFill>);
