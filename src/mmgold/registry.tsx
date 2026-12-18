import React from 'react';
import * as A from './scenesA';
import * as B from './scenesB';
import * as C from './scenesC';
import * as D from './scenesD';
import * as E from './scenesE';
const ch = (n: number, title: string) => (p: any) => <A.Chapter {...p} n={n} title={title} />;
const pt = (Comp: any, part: 1 | 2) => (p: any) => <Comp {...p} part={part} />;
export const REG: Record<string, any> = {
  hook: A.Hook, peak: A.Peak, fell: A.Fell, three: A.Three, s65a: A.S65a, s65b: A.S65b, oct: A.Oct,
  silver: B.Silver, infl1: B.Infl, infl2: B.Infl2, pullback: B.Pullback, keep: B.Keep, cbanks: B.CenterBanks, wgc: D.Wgc, t321: B.T321, p42: B.P42, rate: B.Rate, trust: B.Trust, keystroke: B.Keystroke, dollar: B.Dollar,
  greenland: C.Greenland, etf: C.Etf, record: C.Record, west500: C.West500, fomo: C.Fomo, loop1: pt(C.Loop, 1), loop2: pt(C.Loop, 2), back: C.Back, jew: C.Jew, jew2: C.Jew2, barcoin: C.BarCoin, total: C.Total, value: C.Value, tech: C.Tech, slice: C.Slice, devices: C.Devices, thin1: C.Thin1, thin2: C.Thin2,
  y1980a: D.Y1980a, y1980b: D.Y1980b, fall1: D.Fall1, fall2: D.Fall2, perfect1: pt(D.Perfect, 1), perfect2: pt(D.Perfect, 2), nodup1: pt(D.Nodup, 1), nodup2: pt(D.Nodup, 2), lesson: D.Lesson, newterr: D.NewTerr,
  fed1: D.Fed1, nointerest: D.NoInterest, warsh1: pt(D.Warsh, 1), warsh2: pt(D.Warsh, 2), peace1: pt(D.Peace, 1), peace2: pt(D.Peace, 2), supply1: D.Supply1, supply2: D.Supply2, buyers1: pt(D.Buyers4, 1), buyers2: pt(D.Buyers4, 2), balance: D.Balance, forecast: D.Forecast, wrong: D.Wrong, disclaimer: D.Disclaimer,
  rules3: D.Rules3, r1: D.R1, r2: D.R2, r3: D.R3, panic: D.Panic, remember: D.Remember, wholeft: D.WhoLeft, mirror1: pt(D.Mirror, 1), mirror2: pt(D.Mirror, 2),
  sub: E.SubScene, recap: E.Recap, share: E.ShareScene, end: E.EndScene,
  ch1: ch(1, 'The year gold broke its own record'), ch2: ch(2, 'The biggest buyers you never see'), ch3: ch(3, 'The crowd that follows'), ch4: ch(4, 'The crack in the story'), ch5: ch(5, 'The last time this happened'), ch6: ch(6, 'What could break it'), ch7: ch(7, 'What this means for a normal saver'),
};
