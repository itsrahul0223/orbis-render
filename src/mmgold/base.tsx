import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {Stage, wt, FPS, ease, NAVY, GOLD, WHITE, HG, BD, MN, ICE, rnd, EO, IS} from './theme';
import {IngotStack, Kinetic} from './parts';

export type SP = {t: number; a: number; d: number; c: (phrase: string, after?: number) => number};
export const HAVE: Record<string, boolean> = {};
// try-load clip availability from a generated json
try { Object.assign(HAVE, require('./have.json')); } catch (e) {}

// hero clip with push-in, grade, scrims. falls back to a lit ingot-stack scene when the clip file is not there yet
export const ClipBG: React.FC<{file: string; t: number; d: number; dim?: number; side?: 'left' | 'bottom' | 'none'; start?: number; hue?: number}> = ({file, t, d, dim = 0.35, side = 'left', start = 0, hue = 0}) => {
  const f = useCurrentFrame(); const p = Math.min(1, t / Math.max(d, 1));
  const body = HAVE[file] ? (
    <AbsoluteFill style={{transform: `scale(${1.18 + 0.06 * p}) translate(${(p - 0.5) * -26}px, ${(p - 0.5) * -10}px)`}}>
      <OffthreadVideo src={staticFile(`mmgold/${file}`)} startFrom={Math.round(start * FPS)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: `contrast(1.08) saturate(1.12) hue-rotate(${hue}deg)`}} />
    </AbsoluteFill>
  ) : (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 60%, #3b2a0c, #0A111C 70%)'}}><IngotStack cx={1100} base={900} rows={5} w={190} progress={1} seed={'fb' + file} /></AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{background: NAVY}}>
      {body}
      <AbsoluteFill style={{background: `rgba(6,10,18,${dim})`}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(12,26,52,.30), rgba(70,46,10,.22))', mixBlendMode: 'soft-light'}} />
      {side === 'left' && <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,8,14,.85) 0%, rgba(5,8,14,.5) 38%, transparent 70%)'}} />}
      {side === 'bottom' && <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(5,8,14,.88) 0%, rgba(5,8,14,.35) 32%, transparent 60%)'}} />}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(0,0,0,.5) 100%)'}} />
    </AbsoluteFill>
  );
};

export const Lower: React.FC<{text: string; sub?: string; t: number; at?: number; x?: number; y?: number}> = ({text, sub, t, at = 0.2, x = 120, y = 800}) => {
  const p = ease(at, at + 0.5, t);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: p, transform: `translateX(${(1 - p) * -60}px)`}}>
      <div style={{display: 'flex', alignItems: 'stretch', gap: 18}}>
        <div style={{width: 8, background: GOLD, borderRadius: 4, boxShadow: `0 0 24px ${GOLD}`}} />
        <div>
          <div style={{fontFamily: HG, fontWeight: 800, fontSize: 64, color: WHITE, letterSpacing: -1.5, lineHeight: 1.05, textShadow: '0 4px 30px rgba(0,0,0,.7)'}}>{text}</div>
          {sub && <div style={{fontFamily: BD, fontWeight: 500, fontSize: 30, color: ICE, marginTop: 8, textShadow: '0 2px 14px rgba(0,0,0,.8)'}}>{sub}</div>}
        </div>
      </div>
    </div>
  );
};
