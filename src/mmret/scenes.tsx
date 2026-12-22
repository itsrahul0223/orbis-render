import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {Stage, ease, EO, EIO, GOLD, RED, GREEN, ICE, WHITE, HG, BD, MN, IS, TN, Logo, pop, rnd} from './theme';
import {Clip, In, Card, Big, Sm, Tag, Ic, IK, IconCard, Stamp, Link, Note, count, BLUE} from './gfx';
import {SubButton, ShareButton} from './scenesE';

export type P = {T: number; t: number; d: number};
type S = React.FC<P>;
const Title: React.FC<{t: number; text: React.ReactNode; y?: number; size?: number; sub?: string}> = ({t, text, y = 180, size = 82, sub}) => (
  <In t={t} x={110} y={y} dx={-90} dy={0} s={false}><div style={{display: 'flex', gap: 22}}><div style={{width: 9, borderRadius: 5, background: GOLD, boxShadow: `0 0 24px ${GOLD}`}} /><div><Big size={size}>{text}</Big>{sub && <Sm size={42}>{sub}</Sm>}</div></div></In>
);
const R = ({c}: {c: React.ReactNode}) => <span style={{color: RED}}>{c}</span>;
const G = ({c}: {c: React.ReactNode}) => <span style={{color: GOLD}}>{c}</span>;
const Chapter: React.FC<{T: number; at: number; n: number; name: string}> = ({T, at, n, name}) => {
  const t = T - at; if (t < 0 || t > 3.2) return null;
  const p = ease(0, 0.45, t), o = ease(2.6, 3.1, t);
  return (
    <div style={{position: 'absolute', left: -1000 * (1 - p) - 1200 * o, top: 836, display: 'flex', alignItems: 'center', gap: 28, padding: '20px 60px 20px 110px', background: 'linear-gradient(90deg, #FF3B30, #b5140c)', boxShadow: '0 20px 50px rgba(0,0,0,.6)', borderRadius: '0 80px 80px 0'}}>
      <div style={{fontFamily: MN, fontWeight: 700, fontSize: 36, color: WHITE}}>CHAPTER {n}</div>
      <div style={{width: 4, height: 54, background: WHITE}} />
      <div style={{fontFamily: HG, fontWeight: 800, fontSize: 58, color: WHITE}}>{name}</div>
    </div>
  );
};
const RewindArrows: React.FC<{t: number; y: number}> = ({t, y}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 110, top: y, display: 'flex', gap: 4, opacity: ease(0, 0.4, t)}}>{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{fontFamily: HG, fontWeight: 800, fontSize: 130, color: GOLD, opacity: 0.25 + 0.75 * Math.max(0, Math.sin(f / 5 + i * 0.9))}}>‹</div>)}</div>;
};

// ---------------- HOOK ----------------
const Hook1: S = ({T, t}) => (<>
  <Clip file="r1" t={t} z={1.04} ox={70} side="left" />
  <Title t={T - 0.15} y={230} size={104} text={<>Millions of<br />Christmas <R c="gifts" /></>} />
  <In t={T - 2.2} x={110} y={520}><Big size={104}>are going <G c="BACKWARDS" /></Big></In>
  <RewindArrows t={T - 2.6} y={660} />
  <In t={T - 4.9} x={110} y={860}><Tag color={GREEN} size={40}>✓ REFUND PAID</Tag></In>
</>);
const Hook2: S = ({T, t}) => (<>
  <Clip file="r7" t={t} z={1.34} ox={0} oy={10} side="left" />
  <Title t={T - 6.8} y={220} size={100} text={<>But the gift?</>} />
  <In t={T - 7.4} x={120} y={440}><IconCard dt={T - 7.4} t={t} k="shelf" title="The shelf" w={460} h={420} /></In>
  <In t={T - 7.9} x={660} y={520}><Big size={220} color={GOLD}>?</Big></In>
  <Stamp t={T - 8.7} x={140} y={900} text="MAY NEVER SEE IT AGAIN" size={56} />
</>);
const Hook3: S = ({T, t}) => (<>
  <Clip file="r2" t={t} z={1.08} side="left" />
  <Title t={T - 9.2} y={170} size={64} text="US returns, 2025 estimate" />
  <In t={T - 10.8} x={110} y={300}><Big size={300} color={GOLD}>${count(849.9, T - 10.8, 2.3, 1)}B</Big></In>
  <In t={T - 13.3} x={120} y={640}><Big size={70}>sent back to stores</Big></In>
  <Stamp t={T - 14.7} x={130} y={780} text="NOT A ROUNDING ERROR" size={54} rot={-3} />
  <Note t={T - 10} text="Source: National Retail Federation & Happy Returns, October 2025 (expected figure)" />
</>);
const Hook4: S = ({T, t}) => (<>
  <Clip file="r14" t={t} z={1.1} side="full" />
  <Title t={T - 17} y={180} size={84} text={<>About <R c="1 in every 6" /> dollars spent</>} />
  {[0, 1, 2, 3, 4, 5].map((i) => { const back = i === 5 && T > 19.3; return (
    <In key={i} t={T - 17.5 - i * 0.22} x={150 + i * 278} y={450} dy={-200}>
      <div style={{width: 230, height: 230, borderRadius: 115, background: back ? 'radial-gradient(circle at 35% 30%, #ff8a80, #c01a10)' : 'radial-gradient(circle at 35% 30%, #ffe9a8, #c99a2e)', border: '8px solid rgba(255,255,255,.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HG, fontWeight: 800, fontSize: 130, color: back ? WHITE : '#6b4a08', transform: `translateY(${back ? ease(19.3, 19.9, T) * 120 : Math.sin(t * 3 + i) * 8}px) rotate(${back ? ease(19.3, 20.3, T) * -360 : 0}deg)`, boxShadow: '0 30px 50px rgba(0,0,0,.5)'}}>$</div>
    </In>); })}
  <In t={T - 19.6} x={1340} y={840}><Tag color={RED} size={40}>↩ COMES BACK</Tag></In>
</>);
const Hook5: S = ({T, t}) => (<>
  <Clip file="r3" t={t} z={1.12} side="full" dim={0.55} />
  <In t={T - 21.2} x={130} y={300}><IconCard dt={T - 21.2} t={t} k="truck" title="Where does it go?" w={520} h={480} fs={52} /></In>
  <In t={T - 23} x={700} y={300}><IconCard dt={T - 23} t={t + 1} k="tag" title="Who pays?" color={RED} w={520} h={480} fs={52} /></In>
  <In t={T - 26.4} x={1270} y={300}><IconCard dt={T - 26.4} t={t + 2} k="eye" title="Who profits?" color={GREEN} w={520} h={480} fs={52} sub="from your wrong size" /></In>
</>);
// ---------------- CH1 ----------------
const C1a: S = ({T, t}) => (<>
  <Clip file="r2" t={t} z={1.3} ox={80} side="left" />
  <Title t={T - 29.1} text="Who counted this?" y={190} />
  <In t={T - 30.3} x={120} y={390} dx={-120}><Card w={760} h={170} center={false}><Big size={56}>National Retail Federation</Big><Sm>the US retail trade group</Sm></Card></In>
  <In t={T - 31.9} x={120} y={590} dx={-120}><Card w={760} h={170} center={false} color={BLUE}><Big size={56}>Happy Returns</Big><Sm>a returns company (more on it later)</Sm></Card></In>
  <Chapter T={T} at={29} n={1} name="The number" />
</>);
const Donut: React.FC<{p: number; size: number; color: string; label: string}> = ({p, size, color, label}) => { const r = 42, c = 2 * Math.PI * r; return (
  <div style={{position: 'relative', width: size, height: size}}><svg width={size} height={size} viewBox="0 0 100 100"><circle cx="50" cy="50" r={r} fill="rgba(8,14,24,.85)" stroke="rgba(255,255,255,.16)" strokeWidth="11" /><circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="11" strokeDasharray={`${c * p} ${c}`} strokeLinecap="round" transform="rotate(-90 50 50)" style={{filter: `drop-shadow(0 0 4px ${color})`}} /></svg>
  <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Big size={size * 0.2} color={color}>{label}</Big></div></div>); };
const C1b: S = ({T, t}) => (<>
  <Clip file="r14" t={t} z={1.3} ox={30} side="left" />
  <Title t={T - 33.7} text="Of ALL sales" y={180} />
  <In t={T - 34.4} x={150} y={330}><Donut size={560} color={GOLD} p={0.158 * ease(34.6, 36.2, T)} label={`${count(15.8, T - 34.6, 1.6, 1)}%`} /></In>
  <In t={T - 36.4} x={790} y={560}><Tag size={46}>COME BACK</Tag></In>
</>);
const C1c: S = ({T, t}) => (<>
  <Clip file="r2" t={t} z={1.1} ox={20} side="full" />
  <Title t={T - 37.4} text={<>Online it is <R c="worse" /></>} y={160} />
  <In t={T - 38} x={320} y={340}><Donut size={500} color={GOLD} p={0.158 * ease(38, 39, T)} label="15.8%" /></In>
  <In t={T - 39} x={1100} y={340}><Donut size={500} color={RED} p={0.193 * ease(39.2, 40.6, T)} label={`${count(19.3, T - 39.2, 1.4, 1)}%`} /></In>
  <In t={T - 38.3} x={430} y={880}><Tag>ALL SALES</Tag></In>
  <In t={T - 39.3} x={1220} y={880}><Tag color={RED}>ONLINE ONLY</Tag></In>
</>);
const C1d: S = ({T, t}) => (<>
  <Clip file="r1" t={t} z={1.4} ox={20} oy={60} side="left" />
  <Title t={T - 42.8} text="Holiday season" y={220} />
  <In t={T - 44.2} x={120} y={370}><Big size={340} color={RED}>{count(17, T - 44.2, 1.4)}%</Big></In>
  <In t={T - 46} x={130} y={750}><Big size={66}>expected to be returned</Big></In>
  <Note text="NRF & Happy Returns estimate for the 2025 holiday season" t={T - 43} />
</>);
const Toys: S = ({T, t}) => (<>
  <Clip file="r14" t={t} z={1.1} side="full" dim={0.72} />
  <Title t={T - 48.1} text="A shop sells 100 toys" y={150} size={74} />
  <div style={{position: 'absolute', left: 130, top: 300}}>
    {Array.from({length: 100}).map((_, i) => { const x = i % 20, y = Math.floor(i / 20); const inn = pop(T - 48.4 - i * 0.012); const back = i >= 83 && T > 51.3 + (i - 83) * 0.09; const col = back ? RED : GOLD; return (
      <div key={i} style={{position: 'absolute', left: x * 84, top: y * 104 + (back ? Math.sin(t * 6 + i) * 6 : 0), width: 66, height: 66, borderRadius: 14, background: col, transform: `scale(${inn}) rotate(${back ? -8 : 0}deg)`, boxShadow: back ? `0 0 28px ${RED}` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HG, fontWeight: 800, fontSize: 40, color: back ? WHITE : '#6b4a08'}}>{back ? '↩' : '★'}</div>); })}
  </div>
  <In t={T - 52} x={130} y={880}><Big size={84}><R c={`${Math.min(17, Math.max(0, Math.floor((T - 51.3) / 0.09) + 1))} walk back in`} /></Big></In>
  <Note text="Illustration of the 17% holiday estimate" t={T - 49} />
</>);
const Damage: S = ({T, t}) => (<>
  <Clip file="r9" t={t} z={1.06} ox={60} side="left" />
  <Title t={T - 54.9} text="Now it is January" y={170} />
  {([['Opened', 'box', 58], ['Taped', 'tag', 59], ['Scratched', 'phones', 59.9], ['Cable missing', 'charger', 61]] as [string, IK, number][]).map(([n, k, at], i) => (
    <In key={n} t={T - at} x={110 + (i % 2) * 400} y={330 + Math.floor(i / 2) * 300} dx={-100}><IconCard dt={T - at} t={t + i} k={k} title={n} color={RED} w={370} h={270} size={110} fs={42} /></In>))}
</>);
const Stuck: S = ({T, t}) => (<>
  <Clip file="r10" t={t} z={1.08} side="bottom" />
  <Title t={T - 63.4} text="The store is stuck" y={140} />
  <In t={T - 63.9} x={140} y={680}><Card w={760} h={220} color={RED}><Big size={58}>It does not want them back</Big></Card></In>
  <In t={T - 65.2} x={1020} y={680}><Card w={760} h={220} color={GREEN}><Big size={58}>It can hardly say no</Big><Sm>easy returns made you buy</Sm></Card></In>
</>);
const LOOP: [string, IK, number, number, string][] = [['Easy returns', 'door', 69.6, 71.4, GREEN], ['You buy more', 'shop', 72.3, 74.4, GOLD], ['More comes back', 'box', 76.3, 77.5, RED], ['Profit shrinks', 'bin', 80, 81, RED]];
const Trap: S = ({T, t}) => {
  const pos = [[150, 420], [600, 420], [1050, 420], [1500, 420]];
  return (<>
    <Clip file="r2" t={t} z={1.25} oy={30} side="full" />
    <Title t={T - 68.9} text={<>That is the <R c="trap" /></>} y={180} size={100} />
    {LOOP.map(([n, k, at, , col], i) => <In key={n} t={T - at} x={pos[i][0] - 30} y={pos[i][1]} dy={90}><IconCard dt={T - at} t={t + i} k={k} title={n} color={col} w={330} h={360} size={130} fs={40} /></In>)}
    {[0, 1, 2].map((i) => <In key={i} t={T - LOOP[i + 1][2] + 0.25} x={pos[i][0] + 310} y={555}><Big size={96} color={GOLD}>›</Big></In>)}
    <Link t={T - 81} d="M1620 800 Q960 1060 270 800" color={RED} parcels={4} speed={0.3} />
  </>);
};
// ---------------- REHOOK 1 + CH2 ----------------
const Rehook1: S = ({T, t}) => (<>
  <Clip file="r1" t={t} z={1.1} ox={80} side="left" />
  <Title t={T - 83.1} text={<>What the checkout<br />never tells you</>} y={190} />
  <In t={T - 87.2} x={130} y={520}><Tag size={44}>A GIFT COMES BACK…</Tag></In>
  <In t={T - 88.4} x={130} y={640}><Big size={110}><R c="…and loses value" /></Big></In>
  <Link t={T - 89} d="M130 830 C 400 830 520 880 900 980" color={RED} parcels={0} />
</>);
const Follow1: S = ({T, t}) => (<>
  <Clip file="r10" t={t} z={1.32} ox={75} side="left" />
  <Title t={T - 90.2} text="Follow one gift" y={190} />
  <In t={T - 92} x={120} y={340}><Tag color={RED} size={40}>MADE-UP NUMBERS · TO SHOW THE LOGIC</Tag></In>
  <In t={T - 94} x={120} y={460}><IconCard dt={T - 94} t={t} k="phones" title="$50" sub="headphones" w={460} h={440} size={190} fs={96} /></In>
  <In t={T - 96.8} x={620} y={560}><Tag size={36}>YOU ALREADY OWN A PAIR</Tag></In>
  <Stamp t={T - 98.4} x={660} y={700} text="RETURNED" />
  <In t={T - 94.6} x={1180} y={200} dx={160}><div style={{width: 620, height: 349, borderRadius: 24, overflow: 'hidden', border: `3px solid ${GOLD}`, boxShadow: '0 40px 80px rgba(0,0,0,.65)'}}><OffthreadVideo muted startFrom={72} src={staticFile('mmret/r4.mp4')} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div></In>
  <Chapter T={T} at={90} n={2} name="Follow one gift" />
</>);
const Steps: React.FC<{T: number}> = ({T}) => (
  <div style={{position: 'absolute', left: 1230, top: 56, display: 'flex', gap: 14}}>{[['1 SHIP', 100], ['2 INSPECT', 106], ['3 REPACK', 112]].map(([n, at]) => <div key={n} style={{opacity: T >= (at as number) ? 1 : 0.35}}><Tag size={24} color={T >= (at as number) ? GOLD : ICE}>{n}</Tag></div>)}</div>
);
const Ship: S = ({T, t}) => (<>
  <Clip file="r2" t={t} z={1.18} ox={50} side="left" />
  <Steps T={T} />
  <Title t={T - 99.9} text="Someone moves the box" y={190} />
  <In t={T - 100.6} x={120} y={430}><IconCard dt={T - 100.6} t={t} k="house" title="Your door" w={360} h={340} size={130} fs={44} color={BLUE} /></In>
  <In t={T - 101.6} x={1420} y={430}><IconCard dt={T - 101.6} t={t} k="factory" title="Returns centre" w={390} h={340} size={130} fs={44} /></In>
  <Link t={T - 102} d="M500 600 C 800 420 1100 780 1400 600" />
  <In t={T - 104} x={790} y={820}><Card w={340} h={140} color={RED}><Big size={60}>SHIPPING</Big></Card></In>
</>);
const Inspect: S = ({T, t}) => (<>
  <Clip file="r3" t={t} z={1.02} ox={80} side="left" />
  <Steps T={T} />
  <Title t={T - 106} text="A person judges it" y={190} />
  {[['Is it new?', 108], ['Is the seal broken?', 108.8], ['Does it work?', 109.8]].map(([q, at], i) => <In key={q} t={T - (at as number)} x={120} y={360 + i * 150} dx={-120}><Card w={720} h={126} center={false}><Big size={52}>☐ {q}</Big></Card></In>)}
  <Stamp t={T - 110.7} x={300} y={850} text="LABOUR COST" />
</>);
const Repack: S = ({T, t}) => (<>
  <Clip file="r9" t={t} z={1.4} ox={20} oy={40} side="full" />
  <Steps T={T} />
  <Title t={T - 112} text="Repack. Restock. Reprice." y={180} />
  <In t={T - 113} x={150} y={370}><IconCard dt={T - 113} t={t} k="box" title="Repack" w={380} h={360} /></In>
  <In t={T - 114} x={590} y={370}><IconCard dt={T - 114} t={t + 1} k="shelf" title="Restock" w={380} h={360} /></In>
  <In t={T - 115} x={1030} y={370}><IconCard dt={T - 115} t={t + 2} k="tag" title="Reprice" w={380} h={360} /></In>
  <In t={T - 117.3} x={1470} y={370}><IconCard dt={T - 117.3} t={t} k="calendar" title={T < 119 ? 'December' : 'February'} color={RED} w={320} h={360} fs={44} /></In>
  <In t={T - 118.6} x={420} y={830}><Big size={70}>a December product in February = <R c="discount" /></Big></In>
</>);
const Receipt: S = ({T, t}) => (<>
  <Clip file="r7" t={t} z={1.5} ox={0} oy={0} side="full" />
  <Title t={T - 121.2} text="Add it up" y={250} size={110} sub="our made-up example" />
  <In t={T - 121.6} x={990} y={130} dy={400}>
    <div style={{width: 760, background: '#f6f3ea', borderRadius: 12, padding: '40px 56px 50px', fontFamily: MN, color: '#141a26', boxShadow: '0 50px 90px rgba(0,0,0,.6)', transform: `rotate(${Math.sin(t) * 0.8 - 1.5}deg)`}}>
      <div style={{fontWeight: 700, fontSize: 36, textAlign: 'center', borderBottom: '4px dashed #141a26', paddingBottom: 18}}>RETURN COST · ILLUSTRATION</div>
      {[['Ship', 8, 122.3], ['Inspect', 6, 124], ['Repack', 4, 125.4]].map(([n, v, at]) => <div key={n} style={{display: 'flex', justifyContent: 'space-between', fontSize: 62, marginTop: 30, opacity: ease(at as number, (at as number) + 0.25, T), transform: `translateX(${(1 - ease(at as number, (at as number) + 0.3, T)) * 60}px)`}}><span>{n}</span><b>${v}</b></div>)}
      <div style={{borderTop: '4px dashed #141a26', marginTop: 34, paddingTop: 22, display: 'flex', justifyContent: 'space-between', fontSize: 84, fontWeight: 700, color: '#c01a10', opacity: ease(127, 127.3, T)}}><span>TOTAL</span><span>${count(18, T - 127, 0.8)}</span></div>
    </div>
  </In>
  <In t={T - 128.6} x={130} y={620}><Card w={740} h={180} color={RED}><Big size={58}>on a $50 item</Big><Sm>before any discount</Sm></Card></In>
</>);
const Discount: S = ({T, t}) => (<>
  <Clip file="r14" t={t} z={1.4} ox={80} side="full" />
  <Title t={T - 130.9} text="Now sell it again" y={180} />
  <In t={T - 131.2} x={260} y={380}><Card w={520} h={420}><Ic k="phones" size={170} /><Big size={120}>$50</Big><Sm>in December</Sm></Card></In>
  <In t={T - 132} x={880} y={500}><Big size={160} color={GOLD}>→</Big></In>
  <In t={T - 132.4} x={1140} y={380}><Card w={520} h={420} color={RED}><Ic k="tag" size={170} color={RED} /><Big size={120} color={RED}>$35</Big><Sm>after the season</Sm></Card></In>
  <In t={T - 135} x={420} y={860}><Big size={74}>most of the profit is <R c="gone" /></Big></In>
</>);
const Cold: S = ({T, t}) => {
  const tilt = Math.sin((T - 138) * 1.7) * 8 * ease(138.5, 139.5, T);
  return (<>
    <Clip file="r3" t={t} z={1.45} ox={50} oy={70} side="full" />
    <Title t={T - 137} text="The cold question" y={180} size={100} />
    <div style={{position: 'absolute', left: 310, top: 560, width: 1300, height: 14, borderRadius: 7, background: GOLD, transform: `rotate(${tilt}deg)`, opacity: ease(138, 138.5, T)}} />
    <div style={{position: 'absolute', left: 920, top: 575, borderLeft: '40px solid transparent', borderRight: '40px solid transparent', borderBottom: `260px solid ${GOLD}`, opacity: ease(138, 138.5, T)}} />
    <In t={T - 139.6} x={240} y={330 - tilt * 11}><IconCard dt={T - 139.6} t={t} k="truck" title="Take it back?" w={500} h={290} size={120} /></In>
    <In t={T - 141.6} x={1180} y={330 + tilt * 11}><IconCard dt={T - 141.6} t={t + 1} k="bin" title="Get rid of it?" color={RED} w={500} h={290} size={120} /></In>
  </>);
};
// ---------------- CH3 doors ----------------
const DOORS: [string, IK, string][] = [['Shelf', 'shelf', GREEN], ['Open box', 'tag', GOLD], ['Maker', 'factory', BLUE], ['Bulk sale', 'pallet', GOLD], ['Trash', 'bin', RED], ['Keep it', 'house', GREEN]];
const Strip: React.FC<{n: number; t: number}> = ({n, t}) => (
  <div style={{position: 'absolute', left: 110, top: 850, display: 'flex', gap: 22}}>{DOORS.map(([name, k, col], i) => { const on = i + 1 === n, past = i + 1 < n; return (
    <div key={name} style={{width: 264, height: 170, borderRadius: 20, background: on ? 'rgba(30,46,76,.97)' : 'rgba(8,14,24,.86)', border: `3px solid ${on ? col : past ? 'rgba(255,255,255,.3)' : 'rgba(255,255,255,.12)'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `translateY(${on ? -24 * pop(t) : 0}px)`, boxShadow: on ? `0 0 44px ${col}88` : 'none'}}>
      <Ic k={i < n ? k : 'door'} size={76} color={i < n ? col : ICE} /><div style={{fontFamily: BD, fontWeight: 700, fontSize: 30, color: i < n ? WHITE : ICE}}>{i < n ? name : `Door ${i + 1}`}</div></div>); })}</div>
);
const DoorScene: React.FC<P & {n: number; at: number; file: string; title: React.ReactNode; sub: string; k: IK; col: string; ox?: number; z?: number; children?: React.ReactNode}> = ({T, t, n, at, file, title, sub, k, col, ox = 70, z = 1.15, children}) => (<>
  <Clip file={file} t={t} z={z} ox={ox} side="left" />
  <In t={T - at} x={110} y={170}><Tag color={col} size={38}>DOOR {n}</Tag></In>
  <In t={T - at - 0.3} x={110} y={270} dx={-100}><Big size={100}>{title}</Big></In>
  <In t={T - at - 1.3} x={110} y={400}><Sm size={46}>{sub}</Sm></In>
  <In t={T - at - 0.6} x={1430} y={300} dx={140}><Card w={360} h={360} color={col}><div style={{transform: `scale(${1 + 0.05 * Math.sin(t * 3)})`}}><Ic k={k} size={230} color={col} /></div></Card></In>
  <Link t={T - at - 1.8} d="M820 700 C 1050 760 1340 740 1560 640" color={col} parcels={2} speed={0.4} />
  <In t={T - at - 0.8} x={1430} y={300} w={360}><svg width="360" height="360" viewBox="0 0 100 100" style={{transform: `rotate(${t * 30}deg)`, opacity: 0.6}}><circle cx="50" cy="50" r="44" fill="none" stroke={col} strokeWidth="0.9" strokeDasharray="10 7" /></svg></In>
  {children}
  <Strip n={n} t={T - at} />
</>);
const Doors0: S = ({T, t}) => (<>
  <Clip file="r2" t={t} z={1.05} side="full" />
  <Title t={T - 143.1} text="Several doors open" y={260} size={110} />
  {DOORS.map((_, i) => <In key={i} t={T - 143.5 - i * 0.16} x={130 + i * 290} y={480} dy={200}><Card w={250} h={380}><Ic k="door" size={190} /><Big size={52}>{i + 1}</Big></Card></In>)}
  <Chapter T={T} at={142.9} n={3} name="The exits" />
</>);
const D1: S = (p) => <DoorScene {...p} n={1} at={145.3} file="r10" title="Back on the shelf" sub="clean and sealed: the good ending" k="shelf" col={GREEN}><Stamp t={p.T - 148.4} x={160} y={560} text="SEALED ✓" color={GREEN} /></DoorScene>;
const D2: S = (p) => <DoorScene {...p} n={2} at={150.7} file="r3" title="Open box discount" sub="same item, cheaper, with a label" k="tag" col={GOLD}><Stamp t={p.T - 155} x={160} y={560} text="OPEN BOX · SALE" color={GOLD} /></DoorScene>;
const D3: S = (p) => <DoorScene {...p} n={3} at={158.9} file="r2" title="Back to the maker" sub="only if the contract allows" k="factory" col={BLUE} ox={20} z={1.3} />;
const D4: S = (p) => <DoorScene {...p} n={4} at={163.5} file="r7" title="Sold in bulk" sub="to strangers" k="pallet" col={GOLD} z={1.3} ox={0}><In t={p.T - 166.7} x={110} y={560}><Big size={64}><G c="This gets interesting." /></Big></In></DoorScene>;
const D5: S = (p) => <DoorScene {...p} n={5} at={169.8} file="r9" title={<R c="Thrown away" />} sub="moving it costs more than it is worth" k="bin" col={RED}><Stamp t={p.T - 172.6} x={160} y={580} text="COST > VALUE" /></DoorScene>;
const D6: S = (p) => <DoorScene {...p} n={6} at={175.5} file="r14" title={<>“Refunded.<br />Keep it.”</>} sub="" k="house" col={GREEN} z={1.25}><In t={p.T - 182.4} x={110} y={600}><Card w={820} h={130}><Big size={56}>Not kindness. <G c="Arithmetic." /></Big></Card></In></DoorScene>;
const Math6: S = ({T, t}) => (<>
  <Clip file="r10" t={t} z={1.5} ox={30} side="full" />
  <Title t={T - 187.3} text="The arithmetic" y={170} />
  <In t={T - 188} x={180} y={360}><Card w={640} h={380} color={RED}><Ic k="truck" size={160} color={RED} /><Big size={60}>Cost to collect</Big></Card></In>
  <In t={T - 189.2} x={890} y={480}><Big size={180} color={GOLD}>{'>'}</Big></In>
  <In t={T - 190} x={1100} y={360}><Card w={640} h={380}><Ic k="tag" size={160} /><Big size={60}>What it can earn</Big></Card></In>
  <In t={T - 191.3} x={300} y={830}><Big size={66}>→ cheapest warehouse: <G c="your house" /></Big></In>
</>);
// ---------------- REHOOK 2 + CH4 ----------------
const Rehook2: S = ({T, t}) => (<>
  <Clip file="r7" t={t} z={1.3} ox={0} side="left" />
  <Title t={T - 193.3} text={<>Door four is a<br /><G c="whole industry" /></>} y={200} size={96} />
  <In t={T - 197.8} x={130} y={530}><Tag size={42}>YOUR GIFT, SOLD BY THE PALLET</Tag></In>
  <In t={T - 202.2} x={130} y={660}><Card w={720} h={200} color={GREEN} center={false}><Big size={52}>One seller is on the stock market</Big><Sm>Nasdaq ticker: LQDT ▲▼</Sm></Card></In>
</>);
const Meet: S = ({T, t}) => (<>
  <Clip file="r2" t={t} z={1.2} ox={60} side="left" />
  <Title t={T - 206.2} text="Meet" y={180} />
  <In t={T - 206.6} x={120} y={300}><Big size={120}>Liquidity <G c="Services" /></Big></In>
  <In t={T - 208.4} x={130} y={460}><Tag color={BLUE}>US COMPANY · LISTED ON NASDAQ: LQDT</Tag></In>
  <In t={T - 209.6} x={120} y={580}><IconCard dt={T - 209.6} t={t} k="box" title="Surplus & returns" w={440} h={350} size={120} fs={42} /></In>
  <In t={T - 211.8} x={600} y={580}><IconCard dt={T - 211.8} t={t + 1} k="gavel" title="Online auctions" w={440} h={350} size={120} fs={42} color={BLUE} /></In>
  <Chapter T={T} at={206} n={4} name="The liquidators" />
</>);
const HBar: React.FC<{T: number; at: number; y: number; label: string; v: number; max: number; color: string; dp?: number; unit: string}> = ({T, at, y, label, v, max, color, dp = 2, unit}) => { const p = ease(at, at + 1.3, T, EO); if (T < at) return null; return (
  <div style={{position: 'absolute', left: 130, top: y}}><Sm size={40} color={WHITE}>{label}</Sm><div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 10}}><div style={{width: Math.max(14, 1200 * (v / max) * p), height: 96, borderRadius: 14, background: `linear-gradient(90deg, ${color}, ${color}bb)`, boxShadow: `0 0 36px ${color}66`}} /><Big size={84} color={color}>${(v * p).toFixed(dp)}{unit}</Big></div></div>); };
const Numbers: S = ({T, t}) => (<>
  <Clip file="r14" t={t} z={1.2} side="full" dim={0.7} />
  <Title t={T - 214} text="Year to September 2025" y={130} size={70} />
  <HBar T={T} at={216.3} y={290} label="Goods moved through its marketplaces" v={1.57} max={1.57} color={GOLD} unit="B" />
  <HBar T={T} at={219.4} y={500} label="Its revenue" v={477} max={1570} color={BLUE} dp={0} unit="M" />
  <HBar T={T} at={223.6} y={710} label="Its profit" v={28} max={1570} color={GREEN} dp={0} unit="M" />
  <Note text="Source: Liquidity Services fiscal 2025 results (GMV $1.57B, revenue $476.7M, net income $28.1M)" t={T - 215} />
</>);
const Buyers: S = ({T, t}) => (<>
  <Clip file="r9" t={t} z={1.1} side="left" />
  <Title t={T - 228.1} text="Who is buying?" y={140} />
  <In t={T - 228.6} x={120} y={270}><Big size={150} color={GOLD}>~{count(6, T - 228.6, 1.5, 1)}M</Big><Sm size={46} color={WHITE}>registered buyers</Sm></In>
  {([['Small resellers', 'person', 234], ['Discount shops', 'shop', 235.7], ['Market traders', 'tag', 237.2], ['Garage sellers', 'house', 238.3]] as [string, IK, number][]).map(([n, k, at], i) => <In key={n} t={T - at} x={110 + i * 440} y={640} dy={140}><IconCard dt={T - at} t={t + i} k={k} title={n} w={400} h={310} size={120} fs={42} /></In>)}
</>);
const Gamble: S = ({T, t}) => { const open = T >= 247.4; const lose = T >= 251.4; return (<>
  <Clip file="r7" t={t} z={1.2} ox={10} side="full" dim={0.68} />
  <Title t={T - 240.6} text={open ? (lose ? <R c="Lose" /> : <G c="Win" />) : 'A pallet is a gamble'} y={140} size={96} />
  {!open && <><In t={T - 241.5} x={730} y={320}><Card w={460} h={500}><Ic k="pallet" size={260} /><div style={{fontFamily: HG, fontWeight: 800, fontSize: 180, color: GOLD, transform: `scale(${1 + 0.12 * Math.sin(t * 5)})`}}>?</div></Card></In><In t={T - 244.2} x={130} y={880}><Big size={60}>mixed box · often untested</Big></In></>}
  {open && !lose && <><div style={{position: 'absolute', left: 250, top: 370}}>{Array.from({length: 10}).map((_, i) => <In key={i} t={T - 247.6 - i * 0.12} x={(i % 5) * 290} y={Math.floor(i / 5) * 240}><Card w={240} h={200} color={GREEN}><Ic k="phones" size={110} color={GREEN} /><Big size={40} color={GREEN}>SOLD $</Big></Card></In>)}</div></>}
  {lose && <><div style={{position: 'absolute', left: 170, top: 330}}>{Array.from({length: 40}).map((_, i) => <In key={i} t={T - 251.5 - i * 0.035} x={(i % 10) * 160 + rnd(i) * 30} y={Math.floor(i / 10) * 150} dy={-400}><div style={{transform: `rotate(${(rnd(i + 3) - 0.5) * 50}deg)`}}><Ic k="charger" size={120} color={RED} /></div></In>)}</div><In t={T - 253} x={560} y={950}><Tag color={RED} size={40}>40 BROKEN CHARGERS</Tag></In></>}
  <Note text="Illustration" t={T - 242} />
</>); };
const TwoWays: S = ({T, t}) => (<>
  <Clip file="r10" t={t} z={1.3} ox={50} side="full" />
  <Title t={T - 254.5} text="Two ways to play it" y={140} />
  <In t={T - 257.8} x={160} y={330}><Card w={760} h={440}><Ic k="box" size={150} /><Big size={64}>1. Buy and resell</Big><Sm>owns the goods · carries the risk</Sm></Card></In>
  <In t={T - 260.8} x={1000} y={330}><Card w={760} h={440} color={GREEN}><Ic k="gavel" size={150} color={GREEN} /><Big size={64}>2. Sell for others</Big><Sm>takes a cut · owns nothing</Sm></Card></In>
  <Stamp t={T - 263.3} x={1100} y={800} text="THE QUIET ENGINE" color={GREEN} size={56} rot={-4} />
  <In t={T - 265.8} x={170} y={850}><Big size={52}>no need to own the broken charger</Big></In>
</>);
const Toll: S = ({T, t}) => (<>
  <Clip file="r3" t={t} z={1.2} ox={20} side="left" />
  <Title t={T - 269.3} text="Its retail arm alone" y={200} />
  <In t={T - 270.2} x={120} y={330}><Big size={260} color={GOLD}>${count(418, T - 270.2, 1.4)}M</Big></In>
  <In t={T - 272.4} x={130} y={640}><Big size={60}>of goods moved</Big></In>
  <Note text="Liquidity Services retail segment GMV, fiscal 2025: $418.4M" t={T - 270} />
</>);
const House: S = ({T, t}) => (<>
  <Clip file="r2" t={t} z={1.35} ox={40} side="full" />
  <Title t={T - 274.4} text="Who carries the risk?" y={140} />
  <In t={T - 275} x={120} y={450}><IconCard dt={T - 275} t={t} k="factory" title="Seller" w={370} h={360} color={BLUE} /></In>
  <In t={T - 276} x={775} y={450}><IconCard dt={T - 276} t={t + 1} k="gavel" title="Auction site" w={370} h={360} /></In>
  <In t={T - 277} x={1430} y={450}><IconCard dt={T - 277} t={t + 2} k="person" title="Buyer" w={370} h={360} color={RED} /></In>
  <Link t={T - 277.4} d="M510 630 L 760 630" /><Link t={T - 277.8} d="M1165 630 L 1415 630" />
  <In t={T - 278.6} x={790} y={850}><Tag color={GREEN} size={40}>EARNS A CUT</Tag></In>
  <In t={T - 280.6} x={560} y={300}><Big size={66}>whether the buyer <G c="wins" /> or <R c="loses" /></Big></In>
</>);
const Calendar: S = ({T, t}) => (<>
  <Clip file="r14" t={t} z={1.2} ox={20} side="full" dim={0.72} />
  <Title t={T - 283.4} text="Now look at the calendar" y={140} />
  {[['SEP', 0.2], ['OCT', 0.25], ['NOV', 0.45], ['DEC', 0.65], ['JAN', 1], ['FEB', 0.45]].map(([m, v], i) => { const p = ease(285 + i * 0.3, 286.2 + i * 0.3, T); const hot = m === 'JAN' && T > 289; return (
    <div key={m} style={{position: 'absolute', left: 220 + i * 260, bottom: 190, width: 190, height: 560 * (v as number) * p, borderRadius: '16px 16px 0 0', background: hot ? RED : GOLD, boxShadow: hot ? `0 0 60px ${RED}` : 'none', opacity: p}}><div style={{position: 'absolute', bottom: -76, width: '100%', textAlign: 'center', fontFamily: MN, fontWeight: 700, fontSize: 48, color: WHITE}}>{m}</div></div>); })}
  <Stamp t={T - 289.4} x={1130} y={230} text="THE WAVE" size={60} />
  <In t={T - 290.8} x={150} y={300}><Card w={720} h={130} color={RED}><Big size={48}>full-price season is ending</Big></Card></In>
  <In t={T - 294.2} x={150} y={460}><Card w={720} h={130} color={RED}><Big size={48}>most goods, lowest value</Big></Card></In>
  <Note text="Shape shown for illustration only" t={T - 284} />
</>);
// ---------------- REHOOK 3 + CH5 ----------------
const Barrier: S = ({T, t}) => { const up = ease(303.8, 304.8, T, EIO); return (<>
  <Clip file="r2" t={t} z={1.15} ox={90} side="full" />
  <Title t={T - 298.5} text={<>But first: a <G c="toll booth" /></>} y={160} size={96} />
  <div style={{position: 'absolute', left: 560, top: 440, width: 180, height: 420, borderRadius: 20, background: 'linear-gradient(180deg,#27354f,#121a2a)', border: `3px solid ${GOLD}`, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 40, boxSizing: 'border-box'}}><Big size={90} color={GOLD}>$</Big></div>
  <div style={{position: 'absolute', left: 740, top: 600, width: 720, height: 46, borderRadius: 12, transformOrigin: 'left center', transform: `rotate(${-up * 62}deg)`, background: `repeating-linear-gradient(115deg, ${RED} 0 60px, #fff 60px 120px)`}} />
  <div style={{position: 'absolute', left: 60 + ease(299, 303, T) * 320 + up * 900, top: 690}}><Ic k="box" size={180} /></div>
  <In t={T - 302.2} x={480} y={920}><Big size={54}>…and a delivery giant wanted to own it</Big></In>
</>); };
const Happy: S = ({T, t}) => (<>
  <Clip file="r10" t={t} z={1.1} side="left" dim={0.35} />
  <Title t={T - 305.2} text="Happy Returns" y={150} sub="a simple idea" />
  {([['Start online', 'phone', 309], ['Walk into a drop-off', 'shop', 312.4], ['Hand it over', 'person', 314.6]] as [string, IK, number][]).map(([n, k, at], i) => <In key={n} t={T - at} x={110 + i * 400} y={420} dy={120}><IconCard dt={T - at} t={t + i} k={k} title={n} w={370} h={360} size={130} fs={40} /></In>)}
  <Stamp t={T - 316.7} x={250} y={840} text="NO BOX" /><Stamp t={T - 317.6} x={720} y={840} text="NO LABEL" rot={5} />
  <Chapter T={T} at={305} n={5} name="The toll booth" />
</>);
const Bundle: S = ({T, t}) => (<>
  <Clip file="r7" t={t} z={1.4} ox={60} side="full" />
  <Title t={T - 316.9 - 1.6} text="Bundled before they travel" y={160} />
  {Array.from({length: 8}).map((_, i) => { const p = ease(319 + i * 0.18, 320.6 + i * 0.18, T, EIO); return <div key={i} style={{position: 'absolute', left: 140 + (i % 2) * 140 + p * (1250 - (i % 2) * 140), top: 340 + i * 80 + p * (540 - (340 + i * 80)), opacity: ease(318.6 + i * 0.1, 318.9 + i * 0.1, T) * (1 - ease(320.4 + i * 0.18, 320.7 + i * 0.18, T))}}><Ic k="box" size={110} /></div>; })}
  <In t={T - 319.2} x={1330} y={420}><Card w={420} h={360}><Ic k="truck" size={230} /><Big size={46}>one trip</Big></Card></In>
  <In t={T - 321} x={140} y={920}><Big size={52}>nobody pays to ship one lonely parcel</Big></In>
</>);
const Deal: S = ({T, t}) => (<>
  <Clip file="r2" t={t} z={1.2} ox={30} side="full" />
  <Title t={T - 322.2} text="Who owns the booth?" y={160} />
  <In t={T - 322.6} x={160} y={420}><Card w={560} h={300} color={BLUE}><Big size={96}>PayPal</Big><Sm>owned Happy Returns</Sm></Card></In>
  <In t={T - 324.3} x={800} y={500}><Big size={140} color={GOLD}>→</Big></In>
  <In t={T - 325.5} x={1100} y={420}><Card w={660} h={300}><Big size={120}>UPS</Big><Sm>agreed to buy it in 2023</Sm></Card></In>
  <Stamp t={T - 327} x={820} y={790} text="2023 DEAL" color={GOLD} />
  <Note text="Source: UPS announcement, 25 October 2023" t={T - 323} />
</>);
const Network: S = ({T, t}) => (<>
  <Clip file="r14" t={t} z={1.3} ox={60} side="full" dim={0.74} />
  <Title t={T - 329} text="At the time of the deal" y={140} />
  {Array.from({length: 70}).map((_, i) => <div key={i} style={{position: 'absolute', left: 900 + rnd(i) * 900, top: 330 + rnd(i + 50) * 600, width: 22, height: 22, borderRadius: 11, background: GOLD, boxShadow: `0 0 22px ${GOLD}`, transform: `scale(${pop(T - 334 - i * 0.05) * (1 + 0.25 * Math.sin(t * 4 + i))})`}} />)}
  <In t={T - 330} x={130} y={330}><Big size={170} color={GOLD}>{count(800, T - 330, 1.4)}+</Big><Sm size={46} color={WHITE}>merchants</Sm></In>
  <In t={T - 333.6} x={130} y={640}><Big size={170} color={GOLD}>{count(12000, T - 333.6, 2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}+</Big><Sm size={46} color={WHITE}>box-free return places in the US</Sm></In>
  <Note text="Source: UPS announcement, 25 October 2023. Dots are illustrative." t={T - 330} />
</>);
const TwoTrips: S = ({T, t}) => (<>
  <Clip file="r3" t={t} z={1.3} ox={70} side="full" dim={0.7} />
  <Title t={T - 338.2} text="Why would UPS want it?" y={140} sub="it earns by moving parcels" />
  <In t={T - 340} x={130} y={480}><IconCard dt={T - 340} t={t} k="factory" title="Store" w={340} h={340} color={BLUE} /></In>
  <In t={T - 340.4} x={1450} y={480}><IconCard dt={T - 340.4} t={t} k="house" title="You" w={340} h={340} /></In>
  <Link t={T - 345} d="M490 560 C 800 420 1120 420 1430 560" /><Link t={T - 347.2} d="M1430 740 C 1120 900 800 900 490 740" color={RED} />
  <In t={T - 345.2} x={790} y={420}><Tag>TRIP 1 · DELIVERY</Tag></In>
  <In t={T - 347.4} x={800} y={890}><Tag color={RED}>TRIP 2 · RETURN</Tag></In>
  <In t={T - 352.3} x={610} y={620}><Big size={56}>a failed gift is <G c="still a parcel" /></Big></In>
</>);
// ---------------- CH6 ----------------
const Fraud: S = ({T, t}) => (<>
  <Clip file="r9" t={t} z={1.25} ox={70} side="left" />
  <Title t={T - 354.9} text={<>The part retailers <R c="hate" /></>} y={180} />
  <In t={T - 359.2} x={130} y={330}><Donut size={520} color={RED} p={0.09 * ease(359.3, 360.6, T)} label={`${count(9, T - 359.3, 1.2)}%`} /></In>
  <In t={T - 360.6} x={700} y={520}><Big size={60}>of returns are<br /><R c="fraud" /></Big></In>
  <Note text="Estimate from the NRF & Happy Returns report, 2025" t={T - 359} />
  <Chapter T={T} at={354.8} n={6} name="The dark side" />
</>);
const Tricks: S = ({T, t}) => (<>
  <Clip file="r3" t={t} z={1.1} ox={20} side="full" />
  <Title t={T - 362} text="What that looks like" y={160} />
  {([['An empty box', 'box', 362.2], ['A different item', 'charger', 363.4], ['Worn, sent as new', 'jacket', 365.2]] as [string, IK, number][]).map(([n, k, at], i) => <In key={n} t={T - at} x={160 + i * 560} y={360} dy={130}><IconCard dt={T - at} t={t + i} k={k} title={n} color={RED} w={500} h={440} size={190} fs={50} /></In>)}
  <In t={T - 367.2} x={490} y={880}><Big size={60}>every honest shopper helps <R c="pay" /></Big></In>
</>);
const Rules: S = ({T, t}) => (<>
  <Clip file="r2" t={t} z={1.1} side="left" />
  <Title t={T - 369.8} text="So the rules tighten" y={180} />
  {([['Shorter return windows', 374], ['Restocking fees', 375.8], ['Fees to mail it back', 376.8]] as [string, number][]).map(([n, at], i) => <In key={n} t={T - at} x={120} y={370 + i * 170} dx={-150}><Card w={820} h={140} color={RED} center={false}><Big size={54}>▲ {n}</Big></Card></In>)}
  <In t={T - 371} x={1180} y={420}><IconCard dt={T - 371} t={t} k="tag" title="Higher prices" w={520} h={420} size={200} /></In>
</>);
const NotFree: S = ({T, t}) => (<>
  <Clip file="r1" t={t} z={1.3} ox={50} oy={40} side="full" />
  <Title t={T - 378.9} text={<>“Free returns” were <R c="never free" /></>} y={180} />
  <In t={T - 380.6} x={560} y={400} dy={200}><div style={{width: 800, borderRadius: 22, overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,.6)', fontFamily: HG, fontWeight: 800, color: WHITE, textAlign: 'center'}}><div style={{background: '#22304c', padding: 80, fontSize: 70}}>Price of the item</div><div style={{background: RED, padding: `${20 + 30 * ease(381, 382, T)}px`, fontSize: 56}}>+ cost of returns</div></div></In>
  <Note text="Illustration" t={T - 380} />
</>);
const Hidden: S = ({T, t}) => (<>
  <Clip file="r7" t={t} z={1.25} ox={30} side="full" />
  <Title t={T - 382.6} text="Not on your receipt" y={160} />
  {([['Trucks drive twice', 'truck', 385.5], ['Packaging used twice', 'box', 387.1], ['Some is never resold', 'bin', 388.8]] as [string, IK, number][]).map(([n, k, at], i) => <In key={n} t={T - at} x={160 + i * 560} y={380} dy={130}><IconCard dt={T - at} t={t + i} k={k} title={n} w={500} h={440} size={190} fs={46} color={i === 2 ? RED : GOLD} /></In>)}
</>);
// ---------------- CH7 ----------------
const Tip: React.FC<P & {n: number; at: number; file: string; head: string; sub: string; k: IK; ox?: number; z?: number}> = ({T, t, n, at, file, head, sub, k, ox = 70, z = 1.15}) => (<>
  <Clip file={file} t={t} z={z} ox={ox} side="left" />
  <div style={{position: 'absolute', left: 1330, top: 56, display: 'flex', gap: 14}}>{[1, 2, 3, 4].map((i) => <div key={i} style={{width: 108, height: 14, borderRadius: 7, background: i <= n ? GOLD : 'rgba(255,255,255,.25)'}} />)}</div>
  <In t={T - at} x={110} y={200}><Big size={260} color={GOLD}>{n}</Big></In>
  <In t={T - at - 0.5} x={340} y={260} dx={-100} w={900}><Big size={76}>{head}</Big></In>
  <In t={T - at - 2.2} x={120} y={580} w={1000}><Card w={960} h={150} center={false}><Sm size={46} color={WHITE}>{sub}</Sm></Card></In>
  <In t={T - at - 1} x={1360} y={420} dx={160}><Card w={420} h={420}><div style={{transform: `translateY(${Math.sin(t * 2.4) * 8}px)`}}><Ic k={k} size={260} /></div></Card></In>
</>);
const TipIntro: S = ({T, t}) => (<>
  <Clip file="r10" t={t} z={1.05} side="left" />
  <Title t={T - 393.5} text={<>How not to lose<br />money in this <G c="machine" /></>} y={300} size={92} />
  <Chapter T={T} at={393.4} n={7} name="What it means for you" />
</>);
const T1: S = (p) => <Tip {...p} n={1} at={395} file="r2" head="Read the return window first" sub="Some shops extend it for holidays. Some do not." k="calendar" />;
const T2: S = (p) => <Tip {...p} n={2} at={400.3} file="r3" head="Unsure? Keep the seal closed" sub="Best chance of the shelf, and a full refund" k="box" ox={30} />;
const T3: S = (p) => <Tip {...p} n={3} at={408.5} file="r10" head="Ask for a gift receipt" sub="It saves someone you love an awkward question" k="tag" z={1.3} />;
const T4: S = (p) => <Tip {...p} n={4} at={413} file="r7" head="Return pallets are a risk" sub="Never spend money you need" k="pallet" ox={10} z={1.3} />;
const Advice: S = ({T, t}) => (<>
  <Clip file="r9" t={t} z={1.3} ox={50} side="full" />
  <In t={T - 418.5} x={360} y={300}><Card w={1200} h={440} color={BLUE}><Ic k="eye" size={120} color={BLUE} /><Big size={72}>An explanation, not financial advice</Big><Sm size={44}>A company that runs auctions is not automatically a good stock</Sm></Card></In>
</>);
const Recap: S = ({T, t}) => (<>
  <Clip file="r1" t={t} z={1.1} side="full" />
  <Title t={T - 425.8} text="You saw a refund." y={150} size={90} />
  <In t={T - 428.5} x={120} y={290}><Sm size={50} color={WHITE}>The system saw:</Sm></In>
  {([['Truck', 'truck', 430], ['Inspector', 'eye', 430.5], ['Discount', 'tag', 431.7], ['Auction', 'gavel', 432.5], ['Fee', 'scan', 433.4]] as [string, IK, number][]).map(([n, k, at], i) => <In key={n} t={T - at + 0.1} x={115 + i * 345} y={440} dy={160}><IconCard dt={T - at + 0.1} t={t + i} k={k} title={n} w={310} h={360} size={140} fs={46} /></In>)}
  <Link t={T - 431} d="M120 900 L 1800 900" parcels={4} />
</>);
const Journey: S = ({T, t}) => (<>
  <Clip file="r1" t={t} z={1.2} ox={75} side="left" />
  <Title t={T - 434.1} text={<>The most expensive<br />part of a gift can be</>} y={260} size={86} />
  <In t={T - 435.3} x={130} y={560}><Big size={130}><G c="the journey back" /></Big></In>
  <RewindArrows t={T - 435.6} y={730} />
</>);
const Follow: S = ({T, t}) => (<>
  <Clip file="r10" t={t} z={1.1} side="full" dim={0.74} />
  <In t={T - 437} x={0} y={190} w={1920}><div style={{textAlign: 'center'}}><Big size={104}><R c="Follow" /> Money Machine</Big><Big size={104}>and <span style={{color: BLUE}}>share</span> this</Big></div></In>
  <In t={T - 438} x={400} y={560}><SubButton t={T - 438} at={1.2} scale={1.15} /></In>
  <In t={T - 439.4} x={1180} y={558}><ShareButton t={T - 439.4} at={0.8} /></In>
  <In t={T - 440.3} x={0} y={790} w={1920}><div style={{textAlign: 'center'}}><Sm size={48} color={WHITE}>…with someone holding a gift receipt</Sm></div></In>
</>);
const Next: S = ({T, t}) => (<>
  <Clip file="r2" t={t} z={1.2} side="full" />
  <In t={T - 442.4} x={130} y={220}><Tag size={44}>NEXT WEEK</Tag></In>
  <In t={T - 443} x={130} y={340}><Big size={110}>Another company.</Big></In>
  <In t={T - 444.1} x={130} y={480}><Big size={110}>Another hidden <G c="profit engine." /></Big></In>
  {['shop', 'eye', 'factory'].map((k, i) => <In key={k} t={T - 443.4 - i * 0.3} x={260 + i * 500} y={680}><Card w={360} h={270}><Ic k={k as IK} size={130} /><Big size={70} color={GOLD}>?</Big></Card></In>)}
</>);
const End: S = ({T, t}) => (
  <Stage tone="warm">
    <div style={{position: 'absolute', left: 0, right: 0, top: 130, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: ease(0, 0.6, t)}}>
      <div style={{transform: `rotate(${(1 - ease(0, 1, t)) * -120}deg)`}}><Logo size={200} /></div>
      <Big size={104}>Money <R c="Machine" /></Big><div style={{fontFamily: IS, fontStyle: 'italic', fontSize: 52, color: GOLD}}>how the money really works</div>
    </div>
    <div style={{position: 'absolute', left: 360, top: 620}}><SubButton t={t} at={1.0} scale={1.1} /></div>
    <div style={{position: 'absolute', left: 1180, top: 616}}><ShareButton t={t} at={1.8} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 830, textAlign: 'center', fontFamily: BD, fontWeight: 500, fontSize: 28, color: 'rgba(255,255,255,.75)'}}>Sources: NRF & Happy Returns (2025) · UPS (2023) · Liquidity Services fiscal 2025 results</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 890, textAlign: 'center', fontFamily: BD, fontWeight: 700, fontSize: 28, color: ICE}}>Not financial advice. AI-generated voice and visuals. Free health tips: Lumina Care app and WhatsApp channel.</div>
  </Stage>
);

export const BEATS: [number, S][] = [
  [0, Hook1], [6.6, Hook2], [9.1, Hook3], [16.9, Hook4], [21.15, Hook5], [29, C1a], [33.6, C1b], [37.3, C1c], [42.7, C1d], [48, Toys], [54.8, Damage], [63.3, Stuck], [68.85, Trap],
  [83, Rehook1], [90, Follow1], [99.8, Ship], [105.9, Inspect], [111.9, Repack], [121.1, Receipt], [130.8, Discount], [136.9, Cold],
  [142.9, Doors0], [145.25, D1], [150.65, D2], [158.85, D3], [163.5, D4], [169.75, D5], [175.45, D6], [187.2, Math6],
  [193.2, Rehook2], [206.1, Meet], [213.8, Numbers], [228.1, Buyers], [240.55, Gamble], [254.4, TwoWays], [269.2, Toll], [274.3, House], [283.3, Calendar],
  [298.4, Barrier], [305, Happy], [318.4, Bundle], [322.1, Deal], [328.8, Network], [338.1, TwoTrips], [354.7, Fraud], [361.9, Tricks], [369.6, Rules], [378.8, NotFree], [382.5, Hidden],
  [393.4, TipIntro], [395, T1], [400.3, T2], [408.4, T3], [413, T4], [418.4, Advice], [425.7, Recap], [434, Journey], [436.9, Follow], [442.3, Next], [446.2, End],
];
export const TOTAL_S = 452;
