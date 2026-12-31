import React from 'react';
import {Composition, AbsoluteFill} from 'remotion';
import {RbTest, RbClip} from './rb/RbTest';
import {GtaSample} from './rb/Gta';
import {GtaThumb} from './rb/GtaThumb';
import {GtaFull, GTA_TOTAL, GTA2_TOTAL, GTA_ALL} from './rb/GtaFull';
import {FontLoader, W, H, FPS, C} from './lib';
import {G} from './graphics';
import {Video, TOTAL_FRAMES} from './Video';
import {Proto} from './math/Proto';
import {AntLong} from './ant/AntLong';
import {AntShort} from './ant/AntShort';
import {AntThumb} from './ant/Thumb';
import {ANT_LONG_FRAMES, ANT_SHORT_FRAMES} from './ant/shared';
import {AntLong2} from './ant2/AntLong2';
import {AntLong3, AntShort3} from './ant3/Real';
import {AntShort2} from './ant2/AntShort2';
import {AntThumbA, AntThumbB, AntThumbC} from './ant2/Thumbnails';
import {RoVideo, RO_TOTAL_FRAMES} from './ro/Ro';
import {St03, ST03_FRAMES} from './st03/Video';
import {St04, ST04_FRAMES} from './st04/Video';
import {ThumbSt04} from './st04/Thumb';
import {St05, ST05_FRAMES} from './st05/Video';
import {St06, ST06_FRAMES} from './st06/Video';
import {St07, ST07_FRAMES} from './st07/Video';
import {St08, ST08_FRAMES} from './st08/Video';
import {St09, ST09_FRAMES} from './st09/Video';
import {St10, ST10_FRAMES} from './st10/Video';
import {St10L, ST10L_FRAMES} from './st10L/Long';
import {St12L, ST12L_FRAMES} from './st12L/Long';
import {St09L, ST09L_FRAMES} from './st09L/Long';
import {St11L, ST11L_FRAMES} from './st11/Long';

const Gfx: React.FC<{name: string; p?: any}> = ({name, p}) => {
  const Comp = G[name];
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at 30% 30%, #14264d, ${C.ink} 70%)`}}><FontLoader />{Comp ? <Comp p={p} /> : null}</AbsoluteFill>;
};
export const Root: React.FC = () => (
  <>
    <Composition id="Gfx" component={Gfx as any} width={W} height={H} fps={FPS} durationInFrames={FPS * 14} defaultProps={{name: 'StraitMap', p: {}}} />
    <Composition id="ThumbSt04" component={ThumbSt04} width={1920} height={1080} fps={30} durationInFrames={1} />
    <Composition id="St04" component={St04} width={1920} height={1080} fps={30} durationInFrames={ST04_FRAMES} />
      <Composition id="St06" component={St06} width={1920} height={1080} fps={30} durationInFrames={ST06_FRAMES} />
      <Composition id="St07" component={St07} width={1920} height={1080} fps={30} durationInFrames={ST07_FRAMES} />
      <Composition id="St08" component={St08} width={1920} height={1080} fps={30} durationInFrames={ST08_FRAMES} />
      <Composition id="St09" component={St09} width={1920} height={1080} fps={30} durationInFrames={ST09_FRAMES} />
      <Composition id="St10" component={St10} width={1920} height={1080} fps={30} durationInFrames={ST10_FRAMES} />
      <Composition id="St10L" component={St10L} width={1920} height={1080} fps={30} durationInFrames={ST10L_FRAMES} />
      <Composition id="St12L" component={St12L} width={1920} height={1080} fps={30} durationInFrames={ST12L_FRAMES} />
      <Composition id="St09L" component={St09L} width={1920} height={1080} fps={30} durationInFrames={ST09L_FRAMES} />
      <Composition id="St11" component={St11L} width={1920} height={1080} fps={30} durationInFrames={ST11L_FRAMES} />
      <Composition id="St05" component={St05} width={1920} height={1080} fps={30} durationInFrames={ST05_FRAMES} />
    <Composition id="St03" component={St03} width={1920} height={1080} fps={30} durationInFrames={ST03_FRAMES} />
    <Composition id="MathProto" component={Proto} width={W} height={H} fps={FPS} durationInFrames={720} />
    <Composition id="RbAurora" component={RbTest as any} width={W} height={H} fps={FPS} durationInFrames={120} defaultProps={{kind: 'aurora'}} />
    <Composition id="RbGalaxy" component={RbTest as any} width={W} height={H} fps={FPS} durationInFrames={120} defaultProps={{kind: 'galaxy'}} />
    <Composition id="RbChrome" component={RbTest as any} width={W} height={H} fps={FPS} durationInFrames={120} defaultProps={{kind: 'chrome'}} />
    <Composition id="RbClip" component={RbClip} width={W} height={H} fps={FPS} durationInFrames={360} />
    <Composition id="GtaSample" component={GtaSample} width={W} height={H} fps={FPS} durationInFrames={210} />
    <Composition id="ThumbA" component={GtaThumb as any} width={1920} height={1080} fps={FPS} durationInFrames={1} defaultProps={{v: 'A'}} />
    <Composition id="ThumbB" component={GtaThumb as any} width={1920} height={1080} fps={FPS} durationInFrames={1} defaultProps={{v: 'B'}} />
    <Composition id="ThumbC" component={GtaThumb as any} width={1920} height={1080} fps={FPS} durationInFrames={1} defaultProps={{v: 'C'}} />
    <Composition id="GtaFull" component={GtaFull as any} width={W} height={H} fps={FPS} durationInFrames={GTA_ALL} defaultProps={{part: 0}} />
    <Composition id="GtaP1" component={GtaFull as any} width={W} height={H} fps={FPS} durationInFrames={GTA_TOTAL} defaultProps={{part: 1}} />
    <Composition id="GtaP2" component={GtaFull as any} width={W} height={H} fps={FPS} durationInFrames={GTA2_TOTAL} defaultProps={{part: 2}} />
    <Composition id="Video" component={Video} width={W} height={H} fps={FPS} durationInFrames={TOTAL_FRAMES} />
    <Composition id="AntLong" component={AntLong} durationInFrames={ANT_LONG_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="AntShort" component={AntShort} durationInFrames={ANT_SHORT_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="AntThumb" component={AntThumb as any} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="AntLong3" component={AntLong3} durationInFrames={6300} fps={30} width={1920} height={1080} />
    <Composition id="AntShort3" component={AntShort3} durationInFrames={1890} fps={30} width={1080} height={1920} />
    <Composition id="AntLong2" component={AntLong2} durationInFrames={ANT_LONG_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="AntShort2" component={AntShort2} durationInFrames={ANT_SHORT_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="AntThumbA" component={AntThumbA} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="AntThumbB" component={AntThumbB} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="AntThumbC" component={AntThumbC} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="RoFull" component={RoVideo} durationInFrames={RO_TOTAL_FRAMES} fps={30} width={1920} height={1080} />
  </>
);
