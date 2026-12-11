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
import {StyleFrame} from './st01/StyleFrames';
import {St01, ST01_TOTAL} from './st01/St01';
import {StThumb} from './st01/Thumbs';
import {St02, ST02_TOTAL} from './st02/St02';
import {Thumb2} from './st02/Thumbs';
import {StyleFrame as OrbStyle, STYLE_FRAMES as ORB_SF} from './orb05/StyleFrames';
import {OrbThumb} from './orb05/Thumb';
import {OrbThumb2} from './orb05/Thumb2';
import {Orb05, ORB05_TOTAL} from './orb05/Orb05';
import {Orb06, ORB06_TOTAL} from './orb06/Orb06';
import {OrbThumb6} from './orb06/Thumb';

const Gfx: React.FC<{name: string; p?: any}> = ({name, p}) => {
  const Comp = G[name];
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at 30% 30%, #14264d, ${C.ink} 70%)`}}><FontLoader />{Comp ? <Comp p={p} /> : null}</AbsoluteFill>;
};
export const Root: React.FC = () => (
  <>
    <Composition id="Gfx" component={Gfx as any} width={W} height={H} fps={FPS} durationInFrames={FPS * 14} defaultProps={{name: 'StraitMap', p: {}}} />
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
    {[0, 1, 2].map((k) => <Composition key={'t' + k} id={`StThumb${k}`} component={StThumb as any} durationInFrames={1} fps={30} width={1280} height={720} defaultProps={{k}} />)}
    {[0, 1].map((k) => <Composition key={"t2" + k} id={`St02Thumb${k}`} component={Thumb2 as any} durationInFrames={1} fps={30} width={1280} height={720} defaultProps={{k}} />)}
    {ORB_SF.map((_, k) => <Composition key={"os" + k} id={`OrbStyle${k}`} component={OrbStyle as any} durationInFrames={400} fps={30} width={1920} height={1080} defaultProps={{k}} />)}
    {[0, 1, 2].map((k) => <Composition key={"ot" + k} id={`OrbThumb${k}`} component={OrbThumb as any} durationInFrames={1} fps={30} width={1280} height={720} defaultProps={{k}} />)}
    {[0, 1, 2, 3].map((k) => <Composition key={"ot2" + k} id={`OrbThumbB${k}`} component={OrbThumb2 as any} durationInFrames={1} fps={30} width={1280} height={720} defaultProps={{k}} />)}
    {[0, 1].map((k) => <Composition key={"ot6" + k} id={`OrbThumb6${k}`} component={OrbThumb6 as any} durationInFrames={1} fps={30} width={1280} height={720} defaultProps={{k}} />)}
    <Composition id="Orb06" component={Orb06} durationInFrames={ORB06_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="Orb05" component={Orb05} durationInFrames={ORB05_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="St02" component={St02} durationInFrames={ST02_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="St01" component={St01} durationInFrames={ST01_TOTAL} fps={30} width={1920} height={1080} />
    {[0, 1, 2, 3, 4, 5].map((k) => <Composition key={k} id={`StStyle${k}`} component={StyleFrame as any} durationInFrames={150} fps={30} width={1920} height={1080} defaultProps={{k}} />)}
  </>
);
