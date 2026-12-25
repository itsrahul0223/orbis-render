import React from 'react';
import * as Kit from './kit';
import kinds from './shots.json';
import {makeLong} from '../stL/foot';
import {Stage, El, OneAtom, Atom, T, ELEC} from '../st10/Video';
const {Label, HEAD, C, ez} = Kit;

const Jump: React.FC<{t: number; d: number}> = ({t, d}) => <Stage t={t} svg={<><Atom x={520} y={620} s={1.2} t={t} big /><Atom x={1400} y={620} s={1.2} t={t + 1} big />{[0, 1, 2].map((i) => { const p = ez(d * (0.35 + i * 0.14), d * (0.55 + i * 0.14), t); return <El key={i} x={700 + p * 520} y={560 + i * 60 - Math.sin(p * Math.PI) * 150} r={24} />; })}</>}><T t={t} a="Two things rub, electrons jump across" y={90} /></Stage>;
const Sign: React.FC<{t: number; neg?: boolean}> = ({t, neg}) => <Stage t={t} warm={!neg} svg={<><Atom x={620} y={610} s={1.3} t={t} big />{[0, 1, 2].map((i) => { const p = ez(0.2 + i * 0.25, 0.9 + i * 0.25, t); return <El key={i} x={neg ? -60 + p * (400 + i * 70) : 860 + p * 1200} y={440 + i * 160} r={24} />; })}<circle cx={1400} cy={620} r={170} fill={neg ? ELEC : '#ff7a6b'} /><rect x={1300} y={598} width={200} height={44} rx={8} fill="#062338" />{!neg && <rect x={1378} y={520} width={44} height={200} rx={8} fill="#062338" />}</>}><T t={t} a={neg ? 'Gains electrons = negative' : 'Loses electrons = positive'} y={90} /></Stage>;
/** paper bits leaping up to a charged comb */
const CombPaper: React.FC<{t: number}> = ({t}) => <Stage t={t} svg={<><g><rect x={420} y={330} width={1080} height={90} rx={30} fill="#d99a3b" />{Array.from({length: 27}, (_, i) => <rect key={i} x={440 + i * 39} y={400} width={18} height={130} rx={8} fill="#d99a3b" />)}{Array.from({length: 9}, (_, i) => <El key={i} x={490 + i * 118} y={376} r={16} />)}</g>{Array.from({length: 16}, (_, i) => { const p = ez(0.15 + (i * 7 % 16) * 0.05, 0.5 + (i * 7 % 16) * 0.05, t); return <rect key={i} x={470 + i * 62} y={880 - p * 335} width={42} height={30} fill="#fff" transform={`rotate(${(i * 47) % 90 + p * 60},${490 + i * 62},${895 - p * 335})`} />; })}</>}><Label x={0} y={170} align="center" text="Paper jumps to the comb" at={0} abs={t + 0.2} size={82} font={HEAD} color={C.ice} /></Stage>;

export const {Long: St10L, FRAMES: ST10L_FRAMES} = makeLong(Kit as never, {
  dir: 'st10L', kinds: kinds as Record<string, string | number>,
  ch: [9, 17, 26, 40, 55, 62, 74, 80, 87, 97, 102, 109, 114, 128, 133], sub: 34, share: 79, save: 114, qr: [59, 106],
  dark: {'2': 1.5, '35': 1.5, '46': 1.4, '53': 1, '54': 1.2, '134': 1.6, '133': 1.3, '135': 1.4, '122': 1.4, '12': 1.05, '103': 1.1}, low: ['118', '85'], pos: {'61': '50% 92%'}, contain: ['10', '23', '100'],
  txt: {
    8: ['A 10 second trick', 'at the end of this video'], 9: ['2,600 years ago', 'ancient Greece', true], 11: ['Amber', 'tree resin, hard as stone'], 14: ['elektron', 'the Greek word for amber', true], 15: ['elektron → electricity'],
    17: ['Everything is made of atoms'], 24: ['Same charge', 'pushes itself apart'], 36: ['2024: a new answer', 'Northwestern University, USA'], 37: ['Front and back', 'feel different forces'], 41: ['Summer: it happens too'], 43: ['The answer: the air'], 44: ['A thin layer of water', 'on everything around you'],
    47: ['Cold air = very little water'], 48: ['−40°C', 'almost no water in the air', true], 49: ['200x', 'more water, at room temperature', true], 50: ['Heated winter air = very dry'],
    56: ['10,000+ volts', 'walking on carpet, dry air', true], 57: ['1,500 volts', 'the same walk, damp air', true], 58: ['230 volts', 'the socket in your wall', true], 59: ['Below 1,000 volts', 'most people feel nothing'], 60: ['Above 3,000 volts', 'almost everybody complains'],
    63: ['Voltage = the push'], 67: ['Tiny charge', 'gone in less than a blink'], 69: ['The socket keeps pushing', 'that is why it can kill'], 71: ['Never test a socket'], 72: ['Do not touch them'], 73: ['Main switch off first'], 75: ['Only a thin gap of air'],
    84: ['5x hotter', "than the Sun's surface", true], 88: ['The vapour burns', 'not the liquid'], 90: ['176 fires', 'reported in the USA', true], 91: ['About half', 'sat back in the car, then touched the nozzle'], 93: ['Touch bare metal first', 'away from the tank'], 94: ['Never get back in', 'while fuel is flowing'], 96: ['1400s', 'forts guarded gunpowder from sparks', true],
    98: ['Under 100 volts', 'can damage a chip', true], 100: ['Anti-static wrist strap'], 106: ['Flying bee: positive +'], 107: ['Flower: negative −'], 112: ['Rubber soles', 'the charge stays on you'], 113: ['Bare feet on stone', 'the charge leaks away'],
    114: ['The trick'], 115: ['Touch it with a key first'], 116: ['The spark hits the key', 'not your finger'], 118: ['Hold it tightly'], 121: ['Hold the metal door frame', 'while you stand up'], 123: ['Cotton, not synthetic'], 124: ['A little hand cream'], 125: ['Put water in the air'], 127: ['Wooden comb'],
    130: ['Shock again and again?', 'It can be a wiring fault'], 131: ['Switch it off', 'call an electrician'],
  },
  cred: {10: 'Thales. Engraving, public domain', 11: 'Photo: Anders L. Damgaard, CC BY-SA 4.0', 14: 'Photo: W.carter, CC BY-SA 4.0', 23: 'Photo: MikeRun, CC BY-SA 4.0', 100: 'Photo: Kms, CC BY 3.0'},
  parts: {
    18: [{node: (t) => <OneAtom t={t} />}], 19: [{node: (t, d) => <Jump t={t} d={d} />}], 20: [{node: (t) => <Sign t={t} neg />}], 21: [{node: (t) => <Sign t={t} />}],
    25: [{k: '25'}, {on: '^tiny', node: (t) => <CombPaper t={t} />}],
    52: [{k: '52', lab: ['Cracked lips']}, {k: '52b', on: '^skin', lab: ['Itchy skin']}, {k: '52c', on: '^hair', lab: ['Flying hair']}],
    81: [{k: '81'}, {k: '81b', on: '^bits'}],
    111: [{k: '111', lab: ['1. Shoes']}, {k: '111b', on: '^clothes', lab: ['2. Clothes']}, {k: '111c', on: '^dry', lab: ['3. Very dry skin']}],
    117: [{k: '117', lab: ['A coin']}, {k: '117b', on: '^ring', lab: ['or a ring']}],
    115: [{k: '115b'}],
    119: [{k: '119', lab: ['Press the wall first']}],
    126: [{k: '126a', lab: ['A bowl of water']}, {k: '126', on: '^wet', lab: ['or wet clothes on a line']}],
    129: [{k: '129a', lab: ['Tap']}, {k: '129b', on: '^fridge', lab: ['Fridge']}, {k: '129', on: '^washing', lab: ['Washing machine']}],
  },
});
