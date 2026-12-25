import * as Kit from './kit';
import React from 'react';
import kinds from './shots.json';
import {makeLong} from '../stL/foot';
import {Drift, Bend, Fault, Scale, Thousand, Segments, Sway, Soft, Waves, Phone, Alert} from './Draw';

const at = (i: number, re: string) => Kit.tw(new RegExp(re, 'i'), Kit.SENT[i][1]) - Kit.SENT[i][1];
const CC = 'CC BY-SA 4.0';
export const {Long: St12L, FRAMES: ST12L_FRAMES} = makeLong(Kit as never, {
  dir: 'st12L', kinds: kinds as Record<string, string | number>,
  ch: [11, 20, 32, 41, 51, 64, 75, 90, 94, 104, 122, 127], sub: 50, share: 89, save: 110, qr: [56, 97],
  dark: {'37': 1.5, '103': 1.7, '109': 1.5, '100': 1.3, '47': 1.3, '93': 1.2, '74': 1.25}, contain: ['3', '11', '33', '40', '59b'], pos: {},
  txt: {
    1: ['8:46 am, 26 January 2001', 'Kutch, Gujarat'], 3: ['20,000 lives', 'Gujarat, 2001', true], 4: ['225 km away', 'Ahmedabad', true], 5: ['100+ buildings', 'fell in Ahmedabad', true],
    11: ['Ammonite', 'a sea animal turned to stone'], 12: ['Kali Gandaki valley, Nepal'], 13: ['Its living cousin: nautilus'], 18: ['Old sea floor, now mountains', 'Nun Kun, Ladakh'], 21: ['2 cm', 'every year, still pushing', true],
    30: ['2 metres', 'of push in 100 years', true], 32: ['Nepal, 25 April 2015'], 33: ['Magnitude 7.8'], 34: ['Nearly 9,000 lives'], 35: ['6,00,000+ houses', 'destroyed', true], 38: ['2019 study', 'Nature Communications'], 40: ['M 8.5 or more', 'possible, says the model', true],
    43: ['17 February 2025, 5:36 am', 'Delhi, magnitude 4.0'], 45: ['10,00,000x', 'the energy of a magnitude 4', true], 47: ['Myth', 'small tremors let the pressure out'], 52: ['Nobody knows'], 53: ['No big earthquake', 'has ever been predicted (USGS)'], 54: ['Date and time? False.'],
    57: ['A trench across a fault', 'Hayward Fault, USA'], 65: ['Mexico City', '19 September 1985'], 66: ['350+ km away', undefined, true], 68: ['Built on a lake'], 69: ['Soft soil'], 70: ['Hard rock'], 71: ['The Ganga plain, from space'], 73: ['Parliament, March 2025', 'soft soil can amplify shaking'], 74: ['Delhi: Zone 4', 'severe'],
    76: ['6 to 15 floors', 'suffered the most'], 80: ['Back to Ahmedabad'], 87: ['It can be made stronger'], 88: ['Ask this', 'Was it designed for earthquakes?'], 91: ['Zone 6', 'the whole Himalaya, November 2025', true], 92: ['Withdrawn', 'March 2026'], 98: ['170 sensors', 'Uttarakhand warning system', true], 99: ['38 seconds', '166 km away, November 2022', true],
    100: ['A phone on charge', 'can sense shaking'], 103: ['Close to the centre', 'maybe no warning'], 105: ['Real earthquake footage'], 106: ['Do not run'], 108: ['No lift'], 109: ['No doorway'], 111: ['1. DROP'], 112: ['2. COVER'], 113: ['3. HOLD ON'], 115: ['In bed?', 'stay, cover your head'], 114: ['No table?', 'inner wall, away from glass'], 116: ['Outside?', 'go to open ground'], 117: ['Driving?', 'stop slowly, stay inside'], 118: ['Check for gas'], 119: ['Aftershocks', 'stay out'],
    120: ['Trapped? Tap on a pipe'], 125: ['3. Pack one bag', 'water, torch, medicines'], 127: ['Bhuj, today'],
  },
  cred: {0: 'Republic Day parade. Ministry of Defence, GODL-India', 2: 'Security camera, Lima, Peru, 2025', 3: 'Photo: Gabriel N, CC BY-SA 3.0', 4: `Photo: Anmay204, ${CC}`, 5: 'A similar collapse: Düzce, Turkey, 1999. Photo: Roger Bilham', 11: `Photo: Jaden7667, ${CC}`, 12: `Photo: Saddam19, ${CC}`, 13: 'Photo: J. Baecker, public domain', 18: `Photo: Kashmir photographer, ${CC}`, 20: 'Photo: Wikimedia Commons, CC BY-SA 2.0', 32: `Photo: DrooNa.Bhusal, ${CC}`, 33: 'Example seismogram. Z22, CC BY-SA 3.0', 34: `Photo: Akriti Lohorung, ${CC}`, 35: 'Barpak. Ministry of Defence, GODL-India', 40: 'Photo: Bureau of Reclamation, CC BY-SA 2.0', 53: 'Seismometer. Heidi Soosalu, CC BY-SA 3.0', 57: 'Photo: Leonard G., public domain', 60: 'NASA MODIS', 65: 'Photo: USGS', 67: `Photo: Roberto Esquivel Sánchez, ${CC}`, 68: 'Painting of Tenochtitlan. Photo: Gary Todd', 71: 'NASA MODIS', 73: 'Ministry of Parliamentary Affairs, GODL-India', 76: 'Photo: USGS', 80: `Photo: Kushagra140, ${CC}`, 86: 'Mexico City, 1985. Photo: USGS', 91: `Shimla. Photo: Slyronit, ${CC}`, 98: `Chamoli. Photo: Billjones94, ${CC}`, 105: 'Security camera, Zulia, Venezuela', 110: 'School drill. DFAT, CC BY 4.0', 111: 'DFAT, CC BY 4.0', 112: 'DFAT, CC BY 4.0', 113: 'DFAT, CC BY 4.0', 119: 'Photo: mohigan, CC BY-SA 3.0', 121: 'Indian NDRF in Turkey, 2023. GODL-India', 126: 'DFAT, CC BY 4.0', 127: 'Photo: Raman Patel, CC BY 3.0', 129: `Everest. Photo: Nir B. Gurung, ${CC}`},
  parts: {
    16: [{node: (t, d) => <Drift t={t} d={d} />}], 17: [{node: (t, d) => <Drift t={t} d={d} hit />}], 25: [{node: (t, d) => <Bend t={t} d={d} />}], 28: [{node: (t, d) => <Fault t={t} d={d} />}], 29: [{node: (t, d) => <Fault t={t} d={d} years />}],
    42: [{node: (t, d) => <Scale t={t} d={d} />}], 48: [{node: (t, d) => <Thousand t={t} d={d} />}], 61: [{node: (t, d) => <Segments t={t} d={d} />}], 79: [{node: (t) => <Sway t={t} />}], 85: [{node: (t) => <Soft t={t} />}], 96: [{node: (t, d) => <Waves t={t} d={d} />}],
    59: [{k: '59', lab: ['Bihar, 1934'], cr: `Raj Hospital. P. C. Roy Chaudhury, ${CC}`}, {k: '59b', on: '^nineteen', cr: `Darbhanga Raj Palace, 1934. P. C. Roy Chaudhury, ${CC}`}],
    94: [{node: (t) => <Alert t={t} />}],
    123: [{k: '123b', lab: ['1. Fix the cupboard']}, {k: '123', on: '^wall', lab: ['to the wall']}], 124: [{k: '124b', lab: ['2. No heavy shelf']}, {k: '124', on: '^glass', lab: ['or glass frame above the bed']}],
    101: [{node: (t) => <Phone t={t} ts={[0, at(101, '^safety'), at(101, '^earthquake')]} />}],
  },
});
