import React from 'react';
import * as A from './scenesAir';
import * as E from './scenesE';
const ch = (n: number, title: string) => (p: any) => <A.Chapter {...p} n={n} title={title} />;
export const REG: Record<string, any> = {
  hook1: A.Hook1, hook2: A.Hook2, hook3: A.Hook3,
  ch1: ch(1, 'The loan that made no sense'), c1a: A.C1a, c1b: A.C1b, c1c: A.C1c, c1d: A.C1d,
  ch2: ch(2, 'The product is not the seat'), c2a: A.C2a, c2b: A.C2b, c2c: A.C2c, c2d: A.C2d, c2e: A.C2e, c2f: A.C2f, c2g: A.C2g, rehook1: A.Rehook1,
  ill1: A.Ill1, ill2: A.Ill2, ill3: A.Ill3, ill4: A.Ill4, ill5: A.Ill5, ill6: A.Ill6,
  ch3: ch(3, 'The thing American Express is buying'), c3a: A.C3a, c3b: A.C3b, c3c: A.C3c, c3d: A.C3d, c3e: A.C3e,
  ch4: ch(4, 'Why the plane is the marketing'), c4a: A.C4a, c4b: A.C4b, c4c: A.C4c, c4d: A.C4d, c4e: A.C4e, c4f: A.C4f, c4g: A.C4g, rehook2: A.Rehook2,
  ch5: ch(5, 'What happened when the planes stopped'), c5a: A.C5a, c5b: A.C5b, c5c: A.C5c, c5d: A.C5d,
  ch6: ch(6, 'The catch'), c6a: A.C6a, c6b: A.C6b, c6c: A.C6c, c6d: A.C6d, c6e: A.C6e, c6f: A.C6f, c6g: A.C6g,
  ch7: ch(7, 'What it means for you'), c7a: A.C7a, c7b: A.C7b, c7c: A.C7c, close1: A.Close1, close2: A.Close2,
  follow: A.FollowShare, next: A.NextWeek, end: E.EndScene,
};
