import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, Sequence} from 'remotion';
import {Fonts, Logo, Captions, Vignette, SubPill, QrAd, SENT, FPS, tw} from './kit';
import * as A from './scenes1';
import * as B from './scenes2';
import * as D from './scenes3';

export const TOTAL_SEC = 463;
export const ST04_FRAMES = TOTAL_SEC * FPS;
/** start time (s) of the first sentence that starts with the prefix */
const ss = (prefix: string): number => { const r = SENT.find((x) => x[3].toLowerCase().startsWith(prefix.toLowerCase())); if (!r) throw new Error('no sentence ' + prefix); return r[1]; };

type Sc = {from: number; C: React.FC<any>};
const LIST: Sc[] = [
  {from: 0, C: A.Hook},
  {from: ss('It was supposed'), C: A.Plan},
  {from: ss('Ignore the scary'), C: A.Ignore},
  {from: ss('Change number one'), C: A.Fluid},
  {from: ss('Change number two'), C: A.Bones},
  {from: ss('But wait'), C: A.Exercise},
  {from: ss('Change number three'), C: A.Heart},
  {from: ss('And here is a strange'), C: A.Taller},
  {from: ss('Another oddity'), C: B.FoodSkin},
  {from: ss('Here is the one I promised'), C: B.Tears},
  {from: ss('And the smell'), C: B.Smell},
  {from: ss('Let me ask'), C: B.Sunrises},
  {from: ss('Change number 4'), C: B.Radiation},
  {from: ss('So how do crews'), C: B.ThreeTools},
  {from: ss('Now the scariest'), C: B.Eyes},
  {from: ss('So what happened on landing'), C: D.Landing},
  {from: ss('Here is the part'), C: D.Brain},
  {from: ss('Now the India'), C: D.India},
  {from: ss('India has already'), C: D.Centrifuge},
  {from: ss('But here is a twist'), C: D.Future},
  {from: ss('So remember the stretcher'), C: D.Recap},
  {from: ss('If this changed'), C: D.EndCta},
];
export const SCENES = LIST.map((s, i) => ({...s, to: i + 1 < LIST.length ? LIST[i + 1].from : TOTAL_SEC}));

export const St04: React.FC = () => {
  const f = useCurrentFrame();
  const abs = f / FPS;
  return (
    <AbsoluteFill style={{background: '#050A18'}}>
      <Fonts />
      <Audio src={staticFile('st04/voice.mp3')} />
      {SCENES.map((sc, i) => (
        <Sequence key={i} from={Math.round(sc.from * FPS)} durationInFrames={Math.max(1, Math.round((sc.to - sc.from) * FPS))} layout="none">
          <sc.C a={sc.from} b={sc.to} />
        </Sequence>
      ))}
      <Vignette />
      <Logo />
      <Captions abs={abs} />
      <SubPill abs={abs} at={40} kind="subscribe" dur={4} />
      <SubPill abs={abs} at={150} kind="share" dur={4} />
      <SubPill abs={abs} at={290} kind="save" dur={4} />
      <SubPill abs={abs} at={ss('If this changed')} kind="subscribe" dur={5} />
      <QrAd abs={abs} at={200} dur={8} />
      <QrAd abs={abs} at={340} dur={8} />
    </AbsoluteFill>
  );
};
