import {wt} from './theme';
export type Beat = {a: number; b: number; k: string; o?: any};
// start times come from the word timestamps (tts/words_en.json); fixed numbers are sentence starts read from that file
const raw: [number, string][] = [
  [0, 'hook'], [6.2, 'peak'], [13.2, 'fell'], [17.0, 'three'], [24.2, 'ch1'], [28.8, 's65a'], [34.4, 's65b'], [38.8, 'oct'], [46.0, 'silver'],
  [54.0, 'infl1'], [wt('after adjusting', 54) - 0.3, 'infl2'], [65.4, 'pullback'], [73.1, 'keep'], [78.4, 'ch2'], [82.7, 'cbanks'], [88.4, 'wgc'], [wt('it says', 88) - 0.2, 't321'],
  [97.6, 'p42'], [104.6, 'rate'], [112.4, 'trust'], [120.4, 'keystroke'], [124.6, 'dollar'], [130.2, 'greenland'], [135.9, 'ch3'], [139.7, 'etf'], [147.0, 'record'], [151.8, 'west500'],
  [157.3, 'fomo'], [163.2, 'loop1'], [168.5, 'loop2'], [172.7, 'ch4'], [176.3, 'back'], [181.5, 'jew'], [187.4, 'jew2'], [192.4, 'barcoin'], [197.5, 'total'], [203.9, 'value'],
  [211.4, 'tech'], [219.6, 'devices'], [224.0, 'slice'], [229.0, 'thin1'], [234.0, 'thin2'], [240.5, 'ch5'], [244.4, 'y1980a'], [247.3, 'y1980b'], [254.8, 'fall1'], [261.2, 'fall2'],
  [267.3, 'perfect1'], [273.0, 'perfect2'], [278.1, 'nodup1'], [283.0, 'nodup2'], [287.1, 'lesson'], [293.6, 'newterr'], [301.6, 'ch6'], [306.8, 'fed1'], [312.0, 'nointerest'],
  [317.5, 'warsh1'], [324.1, 'warsh2'], [330.7, 'peace1'], [335.0, 'peace2'], [339.8, 'supply1'], [346.0, 'supply2'], [349.5, 'buyers1'], [354.3, 'buyers2'], [359.1, 'balance'],
  [366.0, 'forecast'], [372.2, 'wrong'], [375.8, 'ch7'], [379.6, 'disclaimer'], [385.4, 'rules3'], [388.3, 'r1'], [395.6, 'r2'], [401.9, 'r3'], [408.1, 'panic'],
  [415.9, 'remember'], [423.5, 'wholeft'], [429.8, 'mirror1'], [434.4, 'mirror2'], [438.8, 'recap'], [441.5, 'sub'], [446.0, 'share'], [450.0, 'end'],
];
export const TOTAL_S = 456.5;
export const BEATS: Beat[] = raw.map(([a, k], i) => ({a, b: i + 1 < raw.length ? raw[i + 1][0] : TOTAL_S, k}));
