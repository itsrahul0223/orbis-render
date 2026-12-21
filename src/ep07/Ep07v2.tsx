import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {FontLoader} from '../lib';
import {Scn, Logo, ChapterTitle, QrAd, FPS, C} from './kit7';
import * as A from './scenes1';
import * as B from './scenes2';
import * as D from './scenes3';
import * as E from './scenes4';
import {Gen, YearHit, Shot, Quote, Num} from './heroes';
import {FC} from './flow';
import {RP} from './real';
import tEn from './timing_en.json';
import sEn from './sentences_en.json';

type Sn = {p: number; t0: number; t1: number; text: string};
const S = sEn as Sn[]; const TOTAL = (tEn as {total: number}).total;
const T = (i: number) => S[i].t0; const End = (i: number) => (i + 1 < S.length ? S[i + 1].t0 : TOTAL);
const NAMES = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN', 'ELEVEN'];
const TITLES = ['The test nobody was meant to see', 'Why space matters', 'Why this is different', 'America\u2019s answer', 'The limit of the shield', 'A bomb in orbit?', 'Why a blast in space differs', 'Debris never leaves', 'Myth versus fact', 'India\u2019s dilemma', 'What to watch next'];
const CH = [6, 18, 30, 43, 57, 67, 79, 97, 107, 119, 134];
const C9: [string, string][] = [['China has already destroyed a missile from space', 'A test is reported. The result is unknown.'], ['Russia has put a nuclear bomb in orbit', 'The US claims Russia is working on one. Nothing proven in public.'], ['Golden Dome makes America safe from every missile', 'Its own budget office says a big power could overwhelm it.'], ['India is far behind', 'India hit a satellite in 2019. It has not shown an orbital weapon.']];
const Sh: React.FC<{off: number; children: React.ReactNode}> = ({off, children}) => <Sequence from={-Math.round(off * FPS)}>{children}</Sequence>;
// beat: sentences s0..s1 (inclusive), optional time offset into the node's own timeline
const W = (s0: number, s1: number, node: React.ReactNode, off = 0, key?: string) => <Scn key={key ?? `${s0}-${s1}-${off}`} a={T(s0)} b={End(s1)} fade={0.25}>{off ? <Sh off={off}>{node}</Sh> : node}</Scn>;

export const Ep07v2: React.FC = () => (
  <AbsoluteFill style={{background: '#050b1a'}}>
    <FontLoader />
    <Audio src={staticFile('ep07/voice_en.mp3')} />
    {/* HOOK */}
    {W(0, 0, <A.HookA />)}
    {W(1, 1, <FC src="sat_gold" k="Reported test" t="A satellite fires at a rising missile" />)}
    {W(2, 2, <Gen k="Reported test" t="Nobody outside knows if it hit" icon="q" c={C.amber} seed={2} />)}
    {W(3, 3, <Gen k="America answered" t="We test weapons in space too" icon="shield" c={C.cyan} side="r" seed={3} />)}
    {W(4, 4, <Gen k="A new race" t="India is standing at its edge" icon="radar" c={C.red} tone="red" seed={4} />)}
    {W(5, 5, <A.HookC />)}
    {/* CH1 */}
    {W(8, 8, <RP src="reuters_head.png" k="Reuters exclusive · 4 Dec 2026" t="In late October, China did something new" credit="Reuters (headline capture)" frame ar={2.76} tilt={0} />)}
    {W(9, 9, <A.Ch1A />, 0.5)}
    {W(10, 10, <Gen k="Reuters had" t="Three anonymous sources" icon="eye" c={C.amber} seed={6} />)}
    {W(11, 11, <Gen k="Beijing" t="China has not confirmed it" icon="cross" c={C.red} tone="red" seed={7} side="r" />)}
    {W(12, 12, <Quote src="CHINESE STATE MEDIA" q={'\u201CScientific experiments about the space environment\u201D'} c={C.amber} />)}
    {W(13, 14, <RP src="reuters_head.png" k="The important part" t="Reuters could not find out if it hit" credit="Reuters (headline capture)" frame ar={2.76} tilt={0} />)}
    {W(15, 15, <A.Ch1B />)}
    {W(16, 17, <Gen k="Be careful" t="Many videos say China destroyed a missile" sub="That has not been proven." icon="cross" c={C.red} tone="red" stamp="Not proven" seed={9} />)}
    {/* CH2 */}
    {W(20, 21, <Gen k="Imagine" t="Every satellite goes quiet" icon="sat" c={C.cyan} seed={10} side="r" />)}
    {W(22, 22, <FC src="phone" k="Your phone" t="The map would freeze" center />)}
    {W(23, 23, <FC src="atm2" k="Money" t="Cards and cash machines slow" side="r" center />)}
    {W(24, 24, <FC src="radar" k="Weather" t="Warnings would stop" center />)}
    {W(25, 25, <FC src="farm" k="Farmers" t="No rain forecasts" side="r" center />)}
    {W(26, 26, <FC src="ship" k="The army" t="Half blind" sub="Missiles, drones and ships use satellites" center />)}
    {W(27, 28, <A.Ch2B />)}
    {W(29, 29, <Gen k="Now you see" t="Why an orbital weapon worries everyone" icon="sat" c={C.red} tone="red" seed={16} side="r" />)}
    {/* CH3 */}
    {W(32, 32, <FC src="launcher" k="For decades" t="Attack from the ground only" center />)}
    {W(33, 33, <YearHit y="2007" who="CHINA" c={C.red} />)}
    {W(34, 34, <RP src="usa193.jpg" k="2008 · America" t="A US missile destroys its own satellite" credit="US Navy / public domain" frame ar={1.31} />)}
    {W(35, 35, <YearHit y="2021" who="RUSSIA" c={C.amber} />)}
    {W(36, 36, <RP src="shakti.jpg" k="2019 · India · Mission Shakti" t="Interceptor leaves Abdul Kalam Island" credit="DRDO / Govt of India (GODL)" pos="50% 35%" />)}
    {W(37, 37, <Gen big="4" t="countries can destroy a satellite from the ground" icon="globe" c={C.cyan} seed={18} side="r" />)}
    {W(38, 41, <B.Ch3B />)}
    {W(42, 42, <Gen k="Planners worry" t="One test from orbit beats ten from the ground" icon="sat" c={C.red} tone="red" seed={19} />)}
    {/* CH4 */}
    {W(45, 45, <FC src="swarm2" k="Golden Dome" t="A shield with sensors and interceptors in space" />)}
    {W(46, 46, <FC src="t10" k="The first promise" t="$175 billion in about three years" side="r" />)}
    {W(47, 47, <FC src="t11" k="A year later" t="The official figure: $185 billion" />)}
    {W(48, 48, <B.Ch4B />)}
    {W(49, 49, <B.Ch4B />, 4)}
    {W(50, 50, <B.Ch4C />)}
    {W(51, 51, <Gen k="Why so many?" t="" icon="q" c={C.amber} seed={21} />)}
    {W(52, 52, <B.Ch4D />, 0)}
    {W(53, 54, <B.Ch4D />, 4)}
    {W(55, 55, <Gen k="Space Force" t="First interceptor test aimed for 2028" icon="cal" c={C.cyan} seed={22} side="r" />)}
    {W(56, 56, <Quote src="TRUMP, ON THE CHINESE TEST" q={'We test weapons in space. We are leading.'} c={C.cyan} />)}
    {/* CH5 */}
    {W(59, 60, <B.Ch5A />)}
    {W(61, 61, <Gen k="The sales pitch skips" t="" icon="eye" c={C.amber} seed={23} side="r" />)}
    {W(62, 62, <B.Ch5B />)}
    {W(63, 63, <FC src="decoys" k="Decoys" t="Real warheads can hide among fakes" center />)}
    {W(64, 64, <Num k="MIT PHYSICISTS" from={0} to={300000} post="+" sub="satellites needed against Russia or China" c={C.red} tone="red" icon="sat" />)}
    {W(65, 66, <B.Ch5D />)}
    {/* CH6 */}
    {W(69, 69, <Gen k="The scariest weapon" t="Not a shield. A bomb in orbit." icon="bomb" c={C.red} tone="red" seed={24} />)}
    {W(70, 70, <RP src="dia_cover.png" k="US Defense Intelligence Agency · 2026" t="Russia is developing a nuclear-armed satellite" credit="US Defense Intelligence Agency (public report)" frame ar={1.18} tilt={-0.8} side="r" />)}
    {W(71, 71, <FC src="darksat" k="Before" t="Cosmos 2553, in a strange empty orbit" center />)}
    {W(72, 72, <Gen k="Moscow said" t="Testing radiation on electronics" icon="radar" c={C.dim} seed={27} side="r" />)}
    {W(73, 74, <Quote src="TREAT THIS CAREFULLY" q="An American intelligence claim, not proven in public" c={C.amber} stamp="Unverified" />)}
    {W(75, 76, <Gen k="Launch dates online" t="Only press talk" icon="cal" c={C.dim} seed={28} />)}
    {W(77, 78, <Gen k="What we do know" t="The Outer Space Treaty bans nuclear weapons in orbit" sub="Russia signed it." icon="shield" c={C.green} seed={29} side="r" />)}
    {/* CH7 */}
    {W(81, 81, <RP src="starfish1.jpg" k="History already tested it" t="1962 · Starfish Prime" credit="US Air Force / public domain" frame ar={0.98} />)}
    {W(82, 83, <FC src="flash" k="1962" t="A bomb 400 km above the Pacific" side="r" />)}
    {W(84, 85, <Num k="STARFISH PRIME · 1962" from={0} to={1.4} post=" Mt" dec={1} sub="400 km above the Pacific. Nothing on the ground was hurt." c={C.amber} tone="amber" icon="bomb" />)}
    {W(86, 86, <FC src="blackout_a" k="Hawaii" t="About 300 streetlights went dark" />)}
    {W(87, 88, <FC src="goingdark" k="Up in orbit" t="Fast electrons filled the radiation belts" side="r" />)}
    {W(89, 89, <D.Ch7C />)}
    {W(90, 90, <D.Ch7C />, 3.5)}
    {W(91, 91, <RP src="telstar.jpg" k="Telstar and others" t="Radiation stayed for years" credit="Public domain" frame ar={0.87} side="r" />)}
    {W(92, 93, <D.Ch7D />)}
    {W(94, 95, <FC src="blackout_b" k="They carry" t="Phones, payments, weather, maps" sub="One blast could disable thousands." />)}
    {W(96, 96, <Gen k="So the world signed" t="Test ban 1963 · Outer Space Treaty 1967" icon="doc" c={C.green} seed={34} />)}
    {/* CH8 */}
    {W(99, 99, <RP src="johnston.jpg" k="Another danger" t="Failed launches scatter debris" credit="US Government / public domain" frame ar={1.48} side="r" />)}
    {W(100, 101, <FC src="strike" k="India, 2019" t="Low orbit: the pieces fell back" sub="NASA tracked about fifty." side="r" />)}
    {W(102, 103, <FC src="debris" k="A careful test" t="The last piece burned up in 2022" />)}
    {W(104, 104, <D.Ch8B />)}
    {W(105, 106, <Gen k="Even a successful test" t="Hurts every country's satellites. Including ours." icon="globe" c={C.red} tone="red" seed={36} />)}
    {/* CH9 */}
    {W(109, 109, <Gen k="Myth" t="China has already destroyed a missile from space" icon="cross" c={C.red} tone="red" seed={50} />)}
    {W(110, 110, <Gen k="Fact" t="A test is reported. The result is unknown." icon="check" c={C.green} seed={51} side="r" />)}
    {W(111, 111, <Gen k="Myth" t="Russia has put a nuclear bomb in orbit" icon="cross" c={C.red} tone="red" seed={52} />)}
    {W(112, 113, <Gen k="Fact" t="America claims Russia is working on one" sub="Nothing is proven in public." icon="check" c={C.green} seed={53} side="r" />)}
    {W(114, 114, <Gen k="Myth" t="Golden Dome makes America safe from every missile" icon="cross" c={C.red} tone="red" seed={54} />)}
    {W(115, 115, <RP src="cbo_cover.png" k="Fact" t="Its own budget office says a big power could overwhelm it" credit="Congressional Budget Office (public document)" frame ar={1.31} tilt={0.8} side="r" />)}
    {W(116, 116, <Gen k="Myth" t="India is far behind" icon="cross" c={C.red} tone="red" seed={56} />)}
    {W(117, 118, <Gen k="Fact" t="India hit a satellite in 2019" sub="But it has not shown a weapon that sits in orbit." icon="check" c={C.green} seed={57} side="r" />)}
    {/* CH10 */}
    {W(121, 122, <FC src="control" k="The question that matters to us" t="Should India build its own space weapons?" center />)}
    {W(123, 123, <FC src="himalaya" k="Reason for yes" t="China, India's neighbour, is testing" side="r" center />)}
    {W(124, 124, <RP src="shakti.jpg" k="Reason for yes" t="India showed in 2019 it can hit a satellite" credit="DRDO / Govt of India (GODL)" pos="50% 60%" side="r" />)}
    {W(125, 125, <FC src="launch" k="Mission Sudarshan Chakra" t="A layered national shield" sub="Target: 2035" side="r" />)}
    {W(126, 126, <RP src="cbo_text.png" k="CBO report · May 2026" t="A space interceptor fleet is a trillion-dollar bet" credit="Congressional Budget Office (public document)" frame ar={1.11} tilt={0.8} side="r" />)}
    {W(127, 127, <Gen k="Reason for no" t="India's money is limited" icon="card" c={C.red} tone="red" seed={62} side="r" />)}
    {W(128, 128, <D.Ch8B />)}
    {W(129, 130, <Gen k="My view" t="Do not copy the American fleet" icon="cross" c={C.red} tone="red" seed={40} />)}
    <Scn a={T(131)} b={T(131) + 5} fade={0.25}><FC src="pawradar" k="Step one" t="Build the eyes" sub="Early-warning satellites, better radars" side="r" center /></Scn>
    <Scn a={T(131) + 5} b={End(131)} fade={0.25}><FC src="radar" k="Step one" t="Tough, spare satellites" sub="So one hit cannot blind us" center /></Scn>
    {W(132, 132, <RP src="sm3night.jpg" k="Step two" t="Shooters on the ground, in layers" credit="US Navy / public domain" pos="50% 45%" />)}
    <Scn a={T(133)} b={T(133) + 6.2} fade={0.25}><FC src="hall" k="Step three" t="At the UN, push for a ban" side="r" center /></Scn>
    <Scn a={T(133) + 6.2} b={End(133)} fade={0.25}><Gen k="Step three" t="A ban on nuclear weapons and debris-making tests in orbit" icon="globe" c={C.green} seed={65} side="r" /></Scn>
    {/* CH11 */}
    {W(136, 137, <Gen k="Signal one" t="Any official word from China on Shiyan-33" icon="eye" c={C.cyan} seed={66} />)}
    {W(138, 138, <Gen k="Signal two" t="Whether Russia really launches that satellite" icon="sat" c={C.amber} tone="amber" seed={67} side="r" />)}
    {W(139, 139, <Gen k="Signal three" t="The American interceptor test planned for 2028" sub="And whether the price keeps rising" icon="cal" c={C.red} tone="red" seed={68} />)}
    {W(140, 141, <Gen k="A simple rule" t="Ask three questions" icon="q" c={C.cyan} seed={41} side="r" />)}
    {W(142, 142, <Gen k="Question one" t="Measured, announced, or only imagined?" icon="doc" c={C.cyan} seed={69} />)}
    {W(143, 143, <Gen k="Question two" t="Who said it?" icon="people" c={C.amber} tone="amber" seed={70} side="r" />)}
    {W(144, 144, <Gen k="Question three" t="Who gains if you believe it?" icon="dollar" c={C.green} seed={71} />)}
    {W(145, 146, <E.EndCard />)}
    {/* chapter cards + overlays */}
    {CH.map((si, i) => <Scn key={'t' + i} a={T(si)} b={T(si) + 3.6} fade={0.3}><AbsoluteFill style={{background: '#050b1a'}}><ChapterTitle n={`CHAPTER ${NAMES[i]}`} t={TITLES[i]} /></AbsoluteFill></Scn>)}
    <Scn a={TOTAL * 0.38} b={TOTAL * 0.38 + 8} fade={0.3}><QrAd /></Scn>
    <Scn a={TOTAL - 22} b={TOTAL - 14} fade={0.2}><QrAd /></Scn>
    <Scn a={TOTAL * 0.30} b={TOTAL * 0.30 + 6} fade={0.2}><E.MidCta kind="sub" /></Scn>
    <Scn a={TOTAL * 0.62} b={TOTAL * 0.62 + 6} fade={0.2}><E.MidCta kind="share" /></Scn>
    <svg width={1920} height={1080} style={{position: 'absolute', mixBlendMode: 'overlay', opacity: 0.12, pointerEvents: 'none'}}><filter id="gr"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={4} /></filter><rect width="1920" height="1080" filter="url(#gr)" /></svg>
    <Logo />
  </AbsoluteFill>
);
export const durV2 = Math.ceil(TOTAL * FPS) + 20;
