import React from 'react';
import * as Kit from './kit';
import kinds from './shots.json';
import ins from './ins.json';
import {makeLong} from '../stL/foot';
import {Page, Fest, Space, Wob, Sight} from '../st09/Video';
const {Label, HEAD, BODY, C, ez, pop} = Kit;

const Flip: React.FC<{t: number; from?: string; to: string; yr?: string; head: string; col?: string}> = ({t, from, to, yr, head, col}) => { const p = from ? ez(0.8, 1.3, t) : 1; return (
  <Fest t={t}><div style={{position: 'absolute', inset: 0, perspective: 1600}}>
    <Page x={960} y={580} day={to} yr={yr} col={col} s={from ? 1.15 : 0.6 + 0.55 * pop(t, 0)} />
    {from && p < 1 && <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 33%', transform: `rotateX(${-p * 95}deg)`}}><Page x={960} y={580} day={from} yr={yr} s={1.15} /></div>}</div>
    <Label x={0} y={150} align="center" text={head} at={0.1} abs={t} size={78} font={HEAD} /></Fest>); };
const Three: React.FC<{t: number; d: number}> = ({t, d}) => <Space t={t}>{([['Festival', 'follows the stars', C.amber, 0], ['Calendar', 'follows the seasons', C.teal, 0.3], ["Earth's slow wobble", 'keeps them drifting apart', '#5AA9FF', 0.55]] as [string, string, string, number][]).map(([a, b, col, q], i) => { const s = 0.7 + 0.3 * pop(t, q * d); return <div key={a} style={{position: 'absolute', left: i === 2 ? 360 : 200 + i * 780, top: i === 2 ? 560 : 200, width: i === 2 ? 1200 : 740, height: 290, borderRadius: 32, border: `5px solid ${col}`, background: 'rgba(8,18,44,0.8)', textAlign: 'center', opacity: ez(q * d, q * d + 0.25, t), transform: `scale(${s})`}}><div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 86, color: col, marginTop: 50}}>{a}</div><div style={{fontFamily: BODY, fontWeight: 600, fontSize: 46, color: C.ice, marginTop: 14}}>{b}</div></div>; })}</Space>;

export const {Long: St09L, FRAMES: ST09L_FRAMES} = makeLong(Kit as never, {
  dir: 'st09L', ins, xtxt: [['Full Moon width', 'the shift in 37 years'], ['Thuban', 'pole star in the age of the pyramids'], ['Maghe Sankranti, Nepal'], null, null, ['Jaggery = boiled sugarcane juice']],
  kinds: kinds as Record<string, string | number>,
  ch: [8, 16, 23, 35, 40, 51, 59, 66, 77, 83, 88, 97, 107, 115], sub: 20, share: 65, save: 88, qr: [43, 103],
  dark: {'11': 1.8, '19': 1.3, '56': 1.8, '58': 1.3, '64': 1.8, '118': 1.4, '5': 1.4, '46': 1.1, '41': 1.3, '42': 1.2}, low: ['5', '20', '7'], contain: ['0', '51', '99', '100'], pos: {'22': '50% 40%', '104': '50% 55%'},
  txt: {
    0: ['Swami Vivekananda', 'born on Makar Sankranti, 1863'], 2: ['15 January 2027', 'the same festival'], 9: ['Sankranti = a crossing'], 11: ['12 signs, 12 crossings', 'every year'], 12: ['Makar = Capricorn'], 13: ['The Sun enters Capricorn'], 17: ['You are the one moving'],
    22: ['Jantar Mantar, Jaipur'], 23: ['14 January 2027', 'about 9:15 pm in India'], 24: ['After sunset'], 25: ['15 January', 'holy bath the next morning'], 26: ['+6 hours', 'every year', true], 27: ['Not exactly 365 days'], 28: ['365 days + 6 hours'], 30: ['Leap year: one extra day'], 31: ['14 ⇄ 15', undefined, true], 32: ['2028: 15 January', '2029: 14 January'],
    33: ['Crossing by day', 'celebrate the same day'], 34: ['Crossing at night', 'celebrate the next morning'], 36: ['12 → 15', 'why did it creep?', true], 37: ['3 days', 'in about 160 years', true], 38: ['1900', 'not a leap year', true], 39: ['+1 day'], 41: ['A spinning top'], 45: ['43 km', 'wider across the middle', true],
    50: ['Precession'], 51: ['Hipparchus', 'more than 2,000 years ago'], 57: ['Polaris', "today's pole star"], 58: ['Vega', 'pole star in about 12,000 years'], 60: ['Your calendar', 'follows the seasons'], 62: ['1582', 'a pope removed 10 days', true], 63: ['4 October → 15 October', 'overnight'], 64: ['The festival', 'follows the stars'], 65: ['1 day', 'every 70 years or so', true],
    68: ['Uttarayan', 'the northward journey'], 69: ['About 22 December', 'the Sun really turns north'], 71: ['Longest noon shadow', 'in December'], 73: ['10 minutes longer', 'Delhi, by mid January'], 78: ['Early January', 'Earth is closest to the Sun'], 79: ['Not distance. Tilt.'], 83: ['1,700 years ago', 'both fell together'], 84: ['3+ weeks apart', 'today', true],
    90: ['2100', 'not a leap year', true], 92: ['Late January', 'then, much later, February'], 94: ['1 day', 'in a whole lifetime', true], 98: ['Lohri, Punjab'], 99: ['Pongal, Tamil Nadu'], 100: ['Magh Bihu, Assam'], 101: ['Uttarayan, Gujarat'], 104: ['Sesame: about half oil'], 105: ['Jaggery: quick sugar'], 106: ['Til laddu'],
    108: ['Wind pushes, kite rises'], 109: ['String: angle. Tail: balance.'], 110: ['Plain cotton thread'], 111: ['No glass or nylon string'], 112: ['Bring it down early'], 113: ['Away from electric wires'], 114: ['Stuck on a wire? Let it go'],
  },
  cred: {0: 'Chicago, 1893. Public domain', 22: 'Photo: Jakub Hałun, CC BY-SA 4.0', 51: 'Engraving: W. H. Smyth, public domain', 54: 'Photo: Jakub Hałun, CC BY-SA 4.0', 98: 'Photo: Benipal hardarshan, CC BY-SA 4.0', 99: 'Photo: V.Thamaraiselvi, CC BY-SA 4.0', 100: 'Photo: PrasenjitChoudhury1, CC BY 4.0', 104: 'Photo: Zend2020, CC BY-SA 4.0', 105: 'Photo: Thamizhpparithi Maari, CC BY-SA 3.0', 106: 'Photo: Sonia Goyal, CC BY-SA 2.0'},
  parts: {
    1: [{node: (t) => <Flip t={t} to="12" yr="1863" head="The date: 12 January" />}],
    15: [{node: (t) => <Sight t={t} />}],
    46: [{k: '46'}, {on: '^axis', node: (t) => <Wob t={t} who="pull" text="Sun and Moon pull the bulge" sub="So the axis wobbles" />}],
    47: [{node: (t) => <Wob t={t} who="turn" text="One full wobble" />}],
    49: [{k: '49', lab: ['Cave painting, Altamira'], cr: 'Photo: HTO, public domain'}, {k: '49b', on: '^mammoth', lab: ['Mammoths'], cr: 'Art: Mauricio Antón, CC BY 2.5'}],
    82: [{node: (t) => <Wob t={t} who="earth" text="The tilt stays, its direction turns" />}],
    89: [{node: (t) => <Flip t={t} from="14" to="15" head="The 15th becomes more common" col={C.teal} />}],
    91: [{node: (t) => <Flip t={t} from="15" to="16" head="After the year 2100" col={C.teal} />}],
    116: [{node: (t, d) => <Three t={t} d={d} />}],
  },
});
