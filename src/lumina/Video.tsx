import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import {FontLoader, GOLD, INK, DIM, SW, ease} from './kit';
import {COMPONENTS, P} from './ui';
import longData from './data/lumina-50-propranolol.json';
import s1Data from './data/lumina-50-propranolol-s1.json';
import s2Data from './data/lumina-50-propranolol-s2.json';
import s3Data from './data/lumina-50-propranolol-s3.json';
import jlData from './data/lumina-jaundice.json';

type Beat = {t: number; end: number; ch: string; comp: string; p: P; tr: string};
type Data = {id: string; fps: number; duration: number; frames: number; vertical: boolean; beats: Beat[]};
export const LUMINA: Record<string, Data> = {long: longData as Data, s1: s1Data as Data, s2: s2Data as Data, s3: s3Data as Data, jl: jlData as Data};

// camera drift on every hold (docs/style: slow camera drift on every hold)
const Drift: React.FC<{i: number; len: number; children: React.ReactNode}> = ({i, len, children}) => {
  const f = useCurrentFrame(); const k = f / Math.max(1, len);
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]]; const [dx, dy] = dirs[i % 4];
  const sc = 1.0 + 0.035 * k; const tx = dx * 26 * k, ty = dy * 18 * k;
  return <AbsoluteFill style={{transform: `translate(${tx}px, ${ty}px) scale(${sc})`, transformOrigin: '50% 50%'}}>{children}</AbsoluteFill>;
};

// only 3 transition kinds: cut, fade, wipe
const Trans: React.FC<{tr: string; children: React.ReactNode}> = ({tr, children}) => {
  const f = useCurrentFrame();
  if (tr === 'fade') return <AbsoluteFill style={{opacity: interpolate(f, [0, 9], [0, 1], {extrapolateRight: 'clamp'})}}>{children}</AbsoluteFill>;
  if (tr === 'wipe') { const q = interpolate(f, [0, 12], [0, 100], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}); return <AbsoluteFill style={{clipPath: `inset(0 ${100 - q}% 0 0)`}}>{children}</AbsoluteFill>; }
  return <>{children}</>;
};

const Overlay: React.FC<{vertical: boolean; total: number; ending: boolean}> = ({vertical, total, ending}) => {
  const f = useCurrentFrame(); const s = f / 30;
  return (
    <>
      <Img src={staticFile('emblem.png')} style={{position: 'absolute', left: vertical ? 60 : 70, top: vertical ? 120 : 48, width: 66, height: 93, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.6))'}} />
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 4, width: `${(f / total) * 100}%`, background: `linear-gradient(90deg, ${GOLD}00, ${GOLD})`}} />
      <div style={{position: 'absolute', left: 0, width: '100%', textAlign: 'center', bottom: vertical ? 1920 - 1470 : 26, fontFamily: SW, fontWeight: 500, fontSize: vertical ? 22 : 22, letterSpacing: 1.5, color: DIM, opacity: 0.85}}>
        Educational content only, not medical advice{(s < 6 || ending) ? ' · AI-generated narration' : ''}
      </div>
    </>
  );
};

export const LuminaVideo: React.FC<{which: 'long' | 's1' | 's2' | 's3' | 'jl'}> = ({which}) => {
  const d = LUMINA[which]; const {durationInFrames} = useVideoConfig();
  const f = useCurrentFrame();
  const ending = f > durationInFrames - 150;
  return (
    <AbsoluteFill style={{background: '#0b0c0f'}}>
      <FontLoader />
      {d.beats.map((b, i) => {
        const from = Math.round(b.t * d.fps); const to = i + 1 < d.beats.length ? Math.round(d.beats[i + 1].t * d.fps) : durationInFrames;
        const len = Math.max(2, to - from); const C = COMPONENTS[b.comp];
        if (!C) throw new Error('unknown component ' + b.comp);
        return (
          <Sequence key={i} from={from} durationInFrames={len + (b.tr === 'cut' ? 0 : 0)} layout="none">
            <Trans tr={b.tr}><Drift i={i} len={len}><C p={b.p} /></Drift></Trans>
          </Sequence>
        );
      })}
      <Overlay vertical={d.vertical} total={durationInFrames} ending={ending} />
    </AbsoluteFill>
  );
};
