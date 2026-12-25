import React from 'react';
import {AbsoluteFill, Img, Audio, staticFile, useCurrentFrame, Sequence, OffthreadVideo} from 'remotion';
import type * as Kit from '../st11/kit';

/** Science Today long-video template: one real clip or photo per spoken line, matched to the words. */
export type Txt = [string, string?, boolean?];
export type Part = {k?: string; node?: (t: number, d: number) => React.ReactNode; on?: string; lab?: Txt; cr?: string};
export type Cfg = {
  dir: string; kinds: Record<string, string | number>; txt: Record<number, Txt>; cred: Record<number, string>; parts: Record<number, Part[]>;
  dark?: Record<string, number>; pos?: Record<string, string>; contain?: string[]; low?: string[]; right?: number[]; ch: number[];
  sub: number; share: number; save: number; qr: [number, number];
  /** new line numbers added later; their media keys are x0, x1…; every other number in the config stays as first written */
  ins?: number[]; xtxt?: (Txt | null)[];
};
const shift = (c: Cfg): Cfg => {
  if (!c.ins) return c;
  const ins = c.ins, up = (i: number) => { let n = i; ins.forEach((x) => { if (x <= n) n++; }); return n; };
  const m = <T,>(o: Record<number, T>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [up(+k), v])) as Record<number, T>;
  const txt = m(c.txt); c.xtxt?.forEach((x, i) => { if (x) txt[ins[i]] = x; });
  return {...c, txt, cred: m(c.cred), parts: m(c.parts), right: c.right?.map(up), ch: c.ch.map(up), sub: up(c.sub), share: up(c.share), save: up(c.save), qr: [up(c.qr[0]), up(c.qr[1])]};
};
export const makeLong = (K: typeof Kit, cfg: Cfg) => {
  const c = shift(cfg), ins = c.ins ?? [], key = (i: number) => (ins.includes(i) ? 'x' + ins.indexOf(i) : String(i - ins.filter((x) => x < i).length));
  const {SENT, FPS, W, H, ez, pop, tw, C, HEAD, BODY} = K, N = SENT.length, TAIL = 3.6;
  const FRAMES = Math.ceil((SENT[N - 1][2] + TAIL) * FPS);
  const D = (i: number) => (i + 1 < N ? SENT[i + 1][1] : SENT[i][2] + TAIL) - SENT[i][1];
  const at = (i: number, re?: string) => (re ? tw(new RegExp(re, 'i'), SENT[i][1]) - SENT[i][1] : 0);
  const GRADE = 'contrast(1.07) saturate(0.94) brightness(1.02)';
  const Shot: React.FC<{k: string; t: number; d: number; n: number; cut?: boolean}> = ({k, t, d, n, cut}) => {
    const c2 = cut && !c.low?.includes(k) && t > d * 0.52, dir = n % 2 ? 1 : -1, z = (c2 ? 1.2 : 1.03) + 0.012 * t, x = dir * (c2 ? -34 : 10) * (0.3 + t / 9), q = c.kinds[k];
    const st: React.CSSProperties = {position: 'absolute', transformOrigin: c.low?.includes(k) ? '50% 100%' : '50% 38%', width: W, height: H, objectFit: 'cover', objectPosition: c.pos?.[k] ?? '50% 50%', filter: GRADE + (c.dark?.[k] ? ` brightness(${c.dark[k]})` : ''), transform: `scale(${z}) translateX(${x}px)`};
    if (q === 'p') { const src = staticFile(`${c.dir}/p/${k}.jpg`); return <AbsoluteFill style={{background: '#04070F'}}>{c.contain?.includes(k)
      ? <><Img src={src} style={{...st, filter: 'blur(28px) brightness(0.45)', transform: 'scale(1.25)'}} /><Img src={src} style={{...st, objectFit: 'contain', objectPosition: c.pos?.[k] ?? '68% 50%', transform: `scale(${0.96 + 0.02 * t})`}} /></>
      : <Img src={src} style={{...st, transform: `scale(${(c2 ? 1.2 : 1.05) + 0.02 * t}) translateX(${x * 1.4}px)`}} />}</AbsoluteFill>; }
    // clips shorter than the line play slower instead of freezing or repeating
    const rate = typeof q === 'number' && q < d + 0.15 ? Math.max(0.3, (q - 0.1) / (d + 0.1)) : 1;
    return <AbsoluteFill style={{background: '#04070F'}}><OffthreadVideo src={staticFile(`${c.dir}/c/${k}.mp4`)} muted playbackRate={rate} style={st} /></AbsoluteFill>;
  };
  const Card: React.FC<{t: number; x: Txt; right?: boolean; s?: number}> = ({t, x: [a, b, big], right, s = 0.1}) => (
    <div style={{position: 'absolute', [right ? 'right' : 'left']: 84, bottom: 196, maxWidth: 1500, whiteSpace: 'nowrap', textAlign: right ? 'right' : 'left', opacity: ez(s, s + 0.25, t), transform: `translateY(${(1 - ez(s, s + 0.4, t)) * 34}px)`, padding: '18px 34px 22px', borderRadius: 24, background: 'linear-gradient(110deg, rgba(4,9,22,0.86), rgba(4,9,22,0.62))', borderLeft: right ? undefined : `10px solid ${C.amber}`, borderRight: right ? `10px solid ${C.amber}` : undefined}}>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: big ? 150 : 74, lineHeight: 1.04, color: big ? C.amber : C.ice, fontVariantNumeric: 'tabular-nums'}}>{a}</div>
      {b && <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 40, color: big ? C.ice : C.amber, marginTop: 8}}>{b}</div>}
    </div>
  );
  const Cr: React.FC<{s: string}> = ({s}) => <div style={{position: 'absolute', right: 44, top: 36, fontFamily: BODY, fontSize: 23, color: '#fff', background: 'rgba(3,7,18,0.62)', padding: '6px 14px', borderRadius: 10}}>{s}</div>;
  const Parts: React.FC<{i: number; t: number}> = ({i, t}) => {
    const d = D(i), ps = c.parts[i], ts = ps.map((p) => at(i, p.on)); let j = 0; ts.forEach((s, q) => { if (t >= s - 0.05) j = q; });
    const s0 = j ? ts[j] - 0.05 : 0, e = j + 1 < ps.length ? ts[j + 1] : d, p = ps[j], u = t - s0;
    return <>{p.node ? p.node(u, e - s0) : <Sequence key={j} from={Math.round(s0 * FPS)}><Shot k={p.k!} t={u} d={e - s0} n={i + j} /></Sequence>}{p.lab && <Card key={'l' + j} t={u} x={p.lab} s={0} />}{p.cr && <Cr s={p.cr} />}</>;
  };
  const End: React.FC<{t: number}> = ({t}) => <AbsoluteFill><K.Bg t={t} /><div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, color: C.ice, fontSize: 90}}>Follow<div style={{fontSize: 190, lineHeight: 1.1, color: C.amber, transform: `scale(${0.8 + 0.2 * pop(t, 0.1)})`}}>Science Today</div></div></AbsoluteFill>;
  const Scene: React.FC<{i: number}> = ({i}) => {
    const t = useCurrentFrame() / FPS, d = D(i), e = c.ch.includes(i) ? ez(0, 0.35, t) : 1, x = c.txt[i];
    return <AbsoluteFill style={{background: '#04070F'}}><AbsoluteFill style={e < 1 ? {opacity: e, transform: `scale(${1.1 - 0.1 * e})`} : undefined}>
      {i === N - 1 ? <End t={t} /> : c.parts[i] ? <Parts i={i} t={t} /> : <Shot k={key(i)} t={t} d={d} n={i} cut={d > 3.9} />}
      {x && <Card t={t} x={x} right={c.right?.includes(i)} />}{c.cred[i] && <Cr s={c.cred[i]} />}
    </AbsoluteFill></AbsoluteFill>;
  };
  const Long: React.FC = () => {
    const abs = useCurrentFrame() / FPS, s = (i: number) => SENT[i][1];
    return (
      <AbsoluteFill style={{background: '#050A18'}}>
        <K.Fonts />
        <Audio src={staticFile(`${c.dir}/voice.mp3`)} />
        <Audio src={staticFile(`${c.dir}/music.mp3`)} loop volume={0.2} />
        {c.ch.map((i) => <Sequence key={'w' + i} from={Math.max(0, Math.round(s(i) * FPS) - 6)} durationInFrames={20}><Audio src={staticFile(`${c.dir}/whoosh.mp3`)} volume={0.14} /></Sequence>)}
        {SENT.map((_, i) => { const from = i ? Math.round(s(i) * FPS) : 0, to = i + 1 < N ? Math.round(s(i + 1) * FPS) : FRAMES; return <Sequence key={i} from={from} durationInFrames={Math.max(1, to - from)}><Scene i={i} /></Sequence>; })}
        <AbsoluteFill style={{opacity: 0.45}}><K.Vignette /></AbsoluteFill>
        <K.Logo />
        <K.Captions abs={abs} />
        <K.SubPill abs={abs} at={s(c.sub)} kind="subscribe" dur={4} y={110} />
        <K.SubPill abs={abs} at={s(c.share)} kind="share" dur={4} y={110} />
        <K.SubPill abs={abs} at={s(c.save)} kind="save" dur={4} y={110} />
        <K.SubPill abs={abs} at={s(N - 2)} kind="share" dur={3.5} y={110} />
        <K.SubPill abs={abs} at={s(N - 1)} kind="subscribe" dur={5} x={760} y={760} />
        {c.qr.map((q) => <K.QrAd key={q} abs={abs} at={s(q)} dur={6} />)}
      </AbsoluteFill>
    );
  };
  return {Long, FRAMES};
};
