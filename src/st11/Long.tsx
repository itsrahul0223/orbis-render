import React from 'react';
import {AbsoluteFill, Img, Audio, staticFile, useCurrentFrame, Sequence, OffthreadVideo} from 'remotion';
import {Fonts, Logo, Captions, Vignette, SubPill, QrAd, SENT, FPS, ez, pop, tw, C, HEAD, BODY, W, H} from './kit';
import {Join, IsCO, Versus, Seat, Big} from './Video';
import kinds from './shots.json';

/** Footage-first cut: one real clip or photo per spoken line, matched to the words. Only molecules are drawn. */
const N = SENT.length;
export const ST11L_FRAMES = Math.ceil((SENT[N - 1][2] + 3.6) * FPS);
const D = (i: number) => (i + 1 < N ? SENT[i + 1][1] : SENT[i][2] + 3.6) - SENT[i][1];
const K = kinds as Record<string, string>;
const at = (i: number, re: string) => tw(new RegExp(re, 'i'), SENT[i][1]) - SENT[i][1];

const GRADE = 'contrast(1.07) saturate(0.94) brightness(1.02)';
const DARK: Record<string, number> = {'4': 1.35, '3': 1.25, '5': 1.3, '18': 1.3, '20': 1.05, '39': 1.7, '68': 1.9, '107': 1.8, '114': 1.8, '115': 1.5, '124': 1.8, '54': 1.1, '128': 1.4, '112': 1.25, '103': 1.4, '60': 0.95, '82': 1.3, '34': 1.2, '26': 1.2};
const POS: Record<string, string> = {bath: '60% 12%', '88': '60% 12%', '37': '50% 45%', '84': '50% 62%', '132': '60% 30%', '44': '60% 35%', '15': '50% 30%', '10': '50% 30%'};
const CONTAIN = new Set(['-']);
const NOCUT = new Set(['7', '77', '103', '104', '58', '143', '9']);
/** a single shot. cut = second framing of a long line, so the picture changes without replaying the clip */
const Shot: React.FC<{k: string; t: number; d: number; n: number; cut?: boolean}> = ({k, t, d, n, cut}) => {
  const c2 = cut && !NOCUT.has(k) && t > d * 0.52, dir = n % 2 ? 1 : -1;
  const z = (c2 ? 1.2 : 1.03) + 0.012 * t, x = dir * (c2 ? -34 : 10) * (0.3 + t / 9);
  const st: React.CSSProperties = {transformOrigin: '50% 38%', width: W, height: H, objectFit: 'cover', objectPosition: POS[k] ?? '50% 50%', filter: GRADE + (DARK[k] ? ` brightness(${DARK[k]})` : ''), transform: `scale(${z}) translateX(${x}px)`};
  if (K[k] === 'p') return <AbsoluteFill style={{background: '#04070F'}}>{CONTAIN.has(k) ? <><Img src={staticFile(`st11/p/${k}.jpg`)} style={{...st, filter: 'blur(30px) brightness(0.5)', transform: 'scale(1.2)', position: 'absolute'}} /><Img src={staticFile(`st11/p/${k}.jpg`)} style={{...st, objectFit: 'contain', transform: `scale(${1 + 0.02 * t})`, position: 'absolute'}} /></> : <Img src={staticFile(`st11/p/${k}.jpg`)} style={{...st, transform: `scale(${(c2 ? 1.2 : 1.05) + 0.02 * t}) translateX(${x * 1.4}px)`}} />}</AbsoluteFill>;
  return <AbsoluteFill style={{background: '#04070F'}}><OffthreadVideo src={staticFile(`st11/c/${k}.mp4`)} muted style={st} /></AbsoluteFill>;
};
const Card: React.FC<{t: number; a: string; b?: string; big?: boolean; at?: number; right?: boolean; col?: string}> = ({t, a, b, big, at: s = 0.1, right, col = C.ice}) => (
  <div style={{position: 'absolute', [right ? 'right' : 'left']: 84, bottom: 196, maxWidth: 1500, whiteSpace: 'nowrap', textAlign: right ? 'right' : 'left', opacity: ez(s, s + 0.25, t), transform: `translateY(${(1 - ez(s, s + 0.4, t)) * 34}px)`, padding: '18px 34px 22px', borderRadius: 24, background: 'linear-gradient(110deg, rgba(4,9,22,0.86), rgba(4,9,22,0.62))', borderLeft: right ? undefined : `10px solid ${C.amber}`, borderRight: right ? `10px solid ${C.amber}` : undefined}}>
    <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: big ? 150 : 74, lineHeight: 1.04, color: big ? C.amber : col, fontVariantNumeric: 'tabular-nums'}}>{a}</div>
    {b && <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 40, color: big ? C.ice : C.amber, marginTop: 8}}>{b}</div>}
  </div>
);
const Cr: React.FC<{s: string}> = ({s}) => <div style={{position: 'absolute', right: 44, top: 36, fontFamily: BODY, fontSize: 23, color: '#fff', background: 'rgba(3,7,18,0.62)', padding: '6px 14px', borderRadius: 10}}>{s}</div>;

// on-screen words: only numbers, names and the rules. [big text, small text, big?]
const TXT: Record<number, [string, string?, boolean?]> = {
  6: ['A gas you cannot see'], 7: ['3 simple rules', 'at the end of this video'], 9: ['15 deaths', 'Delhi, January 2024', true], 10: ['AIIMS, New Delhi', '15 years of records'], 11: ['56', 'people', true], 12: ['53 of 56', 'died in winter', true], 13: ['44 of 56', 'coal or wood, burnt to warm a room', true], 16: ['About 10 hours', 'before most were found'],
  20: ['Coal = mostly carbon'], 26: ['Closed room', 'the fire runs short of air'], 30: ['No colour. No smell.'], 35: ['1896', 'Mine explosion, Wales', true], 36: ['57', 'miners died', true], 37: ['John Scott Haldane', 'the scientist who went to find out'], 40: ['Still bright red', 'the clue in the blood'], 42: ['The canary'], 45: ['Until 1986', 'canaries in British mines', true],
  50: ['Red cells = oxygen taxis'], 53: ['245x', 'stronger grip than oxygen', true], 57: ['Over 5 hours', 'to clear half, in normal air', true], 58: ['80 minutes', 'to clear half, on pure oxygen', true], 66: ['It feels like flu'], 73: ['200 ppm', '2 hours: a slight headache', true], 74: ['800 ppm', 'dizzy, sick, then you pass out', true], 76: ['800 grams', 'of charcoal', true], 80: ['Floor to ceiling', 'spread evenly'], 83: ['Smoke alarm: silent'], 84: ['CO alarm: rang'], 85: ['Within seconds'],
  88: ['Gas geyser, closed bathroom'], 92: ['26 patients', 'a Delhi hospital', true], 94: ['11 of 26', 'looked like a fit', true], 95: ['4 of 26', 'close to cardiac arrest', true], 96: ['2 of 26', "early signs of Parkinson's", true], 98: ['The flame must be outside'], 99: ['Check it once a year'], 100: ['Yellow flame = warning'], 106: ['Over 20 feet', 'from any door or window', true],
  108: ['3 myths that kill'], 109: ['Myth 1', '“The smoke has gone, so it is safe”'], 110: ['False', 'red coal still makes the gas'], 111: ['Myth 2', '“I will smell it and wake up”'], 112: ['False', 'it has no smell'], 114: ['Myth 3', '“A gap under the door is enough”'], 115: ['False', 'you cannot see how much stays'],
  127: ['Remember 3 rules'], 128: ['1. Never sleep with burning coal'], 129: ['2. Gas geyser outside the bathroom'], 130: ['3. Something burning? Window open'], 131: ['Still never sleep beside the fire'], 132: ['Carbon monoxide alarm'], 134: ['Whole family has a headache?', 'Do not lie down'], 135: ['Call 112', 'everyone out, into fresh air', true], 139: ['A normal number can be wrong'], 141: ['Only a blood test can tell'], 143: ['Memory trouble, weeks later'],
};
const CRED: Record<number, string> = {10: 'Photo: Vishnoi M, CC BY-SA 4.0', 37: 'Photo: Jpbowen, CC BY-SA 3.0', 38: 'Miners, about 1910. Photo: MOHAI', 44: 'Photo: US Bureau of Mines', 45: 'Britain, 1942. Photo: Ministry of Information', 84: 'Photo: Donald Trung Quoc Don, CC BY-SA 4.0', 88: 'Photo: Glavarkhiv Moskvy, CC BY 4.0', 105: 'Photo: CC BY-SA 3.0, Wikimedia Commons', 119: 'Photo: Gaurav Dhwaj Khadka, CC BY-SA 4.0', 129: 'Photo: Wikimedia Commons', 132: 'Photo: US CPSC', 148: 'Video: Jihei, CC BY-SA 3.0'};

const RIGHT = new Set([84, 24]);
const Ppm: React.FC<{t: number; d: number}> = ({t, d}) => { const v = Math.round(3000 * ez(0.1, d * 0.8, t, (x) => x) / 10) * 10; return <Card t={t} a={`${v.toLocaleString('en-US')} ppm`} b="in about 2 hours" big at={0} />; };
/** several shots inside one line, each starting on its own word */
const Multi: React.FC<{t: number; ks: string[]; ts: number[]; d: number; n: number; lab?: string[]; cr?: string[]}> = ({t, ks, ts, d, n, lab, cr}) => { let j = 0; ts.forEach((s, i) => { if (t >= s - 0.05) j = i; }); const s0 = j === 0 ? 0 : ts[j] - 0.05; return <><Sequence key={j} from={Math.round(s0 * FPS)}><Shot k={ks[j]} t={t - s0} d={d} n={n + j} /></Sequence>{lab && <Card key={'l' + j} t={t - s0} a={lab[j]} at={0} />}{cr && <Cr s={cr[j]} />}</>; };

const scene = (i: number, t: number): React.ReactNode => {
  const d = D(i);
  if (i === 1) return <Multi t={t} d={d} n={i} ks={['1', '1b', '1c']} ts={[0, at(i, '^window'), at(i, '^coal')]} />;
  if (i === 23) return <Join t={t} D={d} />;
  if (i === 27) return <Join t={t} D={d} one />;
  if (i === 28) return <IsCO t={t} />;
  if (i === 29) return <Versus t={t} D={d} />;
  if (i === 43) return <Multi t={t} d={d} n={i} ks={['43', '43p']} ts={[0, at(i, '^gas')]} />;
  if (i === 51) return <Multi t={t} d={d} n={i} ks={['lung', 'brain', 'heart']} ts={[0, at(i, '^drop'), at(i, '^heart')]} lab={['Pick up: lungs', 'Drop: brain', 'Drop: heart']} cr={['Photo: John Campbell, CC BY 2.0', 'Photo: Wellcome Collection, CC BY 4.0', 'Photo: علاء, CC BY-SA 3.0']} />;
  if (i === 52) return <Seat t={t} D={d} />;
  if (i === 64) return <Multi t={t} d={d} n={i} ks={['64', '64b', '64c']} ts={[0, at(i, '^dizz'), at(i, '^weak')]} lab={['1. Headache', '2. Dizziness', '3. Weakness']} />;
  if (i === 78) return <><Shot k="78" t={t} d={d} n={i} cut /><Ppm t={t} d={d} /></>;
  if (i === 128) return <><Multi t={t} d={d} n={i} ks={['128', '128b']} ts={[0, at(i, '^burning')]} /><Card t={t} a={TXT[128][0]} /></>;
  if (i === 135) return <><Multi t={t} d={d} n={i} ks={['135', 'ambul']} ts={[0, at(i, '^call')]} />{t >= at(i, '^call') && <><Card t={t - at(i, '^call')} a="Call 112" big at={0} /><Cr s="Photo: Oleg Yunakov, CC BY-SA 4.0" /></>}</>;
  if (i === 143) return <><Shot k="143" t={t} d={d} n={i} /><Card t={t} a={TXT[143][0]} /></>;
  if (i === 151) return <Big t={t} top="Follow" big="Science Today" size={190} />;
  const x = TXT[i];
  return <><Shot k={String(i)} t={t} d={d} n={i} cut={d > 3.9} />{x && <Card t={t} a={x[0]} b={x[1]} big={x[2]} right={RIGHT.has(i)} />}{CRED[i] && <Cr s={CRED[i]} />}</>;
};
// chapter starts get a soft dissolve and a whoosh, everything else is a clean cut
const CH = [8, 18, 33, 48, 60, 71, 87, 101, 108, 116, 127, 144];
const Scene: React.FC<{i: number}> = ({i}) => { const t = useCurrentFrame() / FPS, e = CH.includes(i) ? ez(0, 0.35, t) : 1; return <AbsoluteFill style={{background: '#04070F'}}><AbsoluteFill style={e < 1 ? {opacity: e, transform: `scale(${1.1 - 0.1 * e})`} : undefined}>{scene(i, t)}</AbsoluteFill></AbsoluteFill>; };
export const St11L: React.FC = () => {
  const abs = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{background: '#050A18'}}>
      <Fonts />
      <Audio src={staticFile('st11/voice.mp3')} />
      <Audio src={staticFile('st11/music.mp3')} loop volume={0.2} />
      {CH.map((i) => <Sequence key={'w' + i} from={Math.max(0, Math.round(SENT[i][1] * FPS) - 6)} durationInFrames={20}><Audio src={staticFile('st11/whoosh.mp3')} volume={0.14} /></Sequence>)}
      {SENT.map((s, i) => { const from = i ? Math.round(s[1] * FPS) : 0, to = i + 1 < N ? Math.round(SENT[i + 1][1] * FPS) : ST11L_FRAMES; return <Sequence key={i} from={from} durationInFrames={Math.max(1, to - from)}><Scene i={i} /></Sequence>; })}
      <AbsoluteFill style={{opacity: 0.45}}><Vignette /></AbsoluteFill>
      <Logo />
      <Captions abs={abs} />
      <SubPill abs={abs} at={SENT[34][1]} kind="subscribe" dur={4} y={110} />
      <SubPill abs={abs} at={SENT[86][1]} kind="share" dur={4} y={110} />
      <SubPill abs={abs} at={SENT[127][1]} kind="save" dur={4} y={110} />
      <SubPill abs={abs} at={SENT[150][1]} kind="share" dur={3.5} y={110} />
      <SubPill abs={abs} at={SENT[151][1]} kind="subscribe" dur={5} x={760} y={760} />
      <QrAd abs={abs} at={SENT[55][1]} dur={6} />
      <QrAd abs={abs} at={SENT[117][1]} dur={6} />
    </AbsoluteFill>
  );
};
