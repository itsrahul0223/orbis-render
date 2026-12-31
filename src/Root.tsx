import {Fsu33, FSU33_TOTAL, FsuThumb33} from './fsu33/Fsu33';
import {Fsu32, FSU32_TOTAL, FsuThumb32} from './fsu32/Fsu32';
import {Fsu31, FSU31_TOTAL, FsuThumb31} from './fsu31/Fsu31';
import {Fsu30, FSU30_TOTAL, FsuThumb30} from './fsu30/Fsu30';
import {Fsu29, FSU29_TOTAL, FsuThumb29} from './fsu29/Fsu29';
import {Fsu28, FSU28_TOTAL, FsuThumb28} from './fsu28/Fsu28';
import {Fsu27, FSU27_TOTAL, FsuThumb27} from './fsu27/Fsu27';
import {Fsu26, FSU26_TOTAL, FsuThumb26} from './fsu26/Fsu26';
import {Fsu25, FSU25_TOTAL, FsuThumb25} from './fsu25/Fsu25';
import {Fsu24, FSU24_TOTAL, FsuThumb24} from './fsu24/Fsu24';
import {Fsu23, FSU23_TOTAL, FsuThumb23} from './fsu23/Fsu23';
import {Fsu22, FSU22_TOTAL, FsuThumb22} from './fsu22/Fsu22';
import {Fsu21, FSU21_TOTAL, FsuThumb21} from './fsu21/Fsu21';
import {Fsu20, FSU20_TOTAL, FsuThumb20} from './fsu20/Fsu20';
import {Fsu19, FSU19_TOTAL, FsuThumb19} from './fsu19/Fsu19';
import {Fsu18, FSU18_TOTAL, FsuThumb18} from './fsu18/Fsu18';
import {Fsu17, FSU17_TOTAL, FsuThumb17} from './fsu17/Fsu17';
import {Fsu16, FSU16_TOTAL, FsuThumb16} from './fsu16/Fsu16';
import {Fsu15, FSU15_TOTAL, FsuThumb15} from './fsu15/Fsu15';
import {Fsu14, FSU14_TOTAL, FsuThumb14} from './fsu14/Fsu14';
import {Fsu13, FSU13_TOTAL, FsuThumb13} from './fsu13/Fsu13';
import {Fsu12, FSU12_TOTAL, FsuThumb12} from './fsu12/Fsu12';
import {Fsu11, FSU11_TOTAL, FsuThumb11} from './fsu11/Fsu11';
import {Fsu10, FSU10_TOTAL, FsuThumb10} from './fsu10/Fsu10';
import {Fsu09, FSU9_TOTAL, FsuThumb9} from './fsu09/Fsu09';
import {Fsu08, FSU8_TOTAL, FsuThumb8} from './fsu08/Fsu08';
import {Fsu07, FSU7_TOTAL, FsuThumb7} from './fsu07/Fsu07';
import {Fsu06, FSU6_TOTAL, FsuThumb6} from './fsu06/Fsu06';
import {Fsu05, FSU5_TOTAL, FsuThumb5} from './fsu05/Fsu05';
import {Fsu04, FSU4_TOTAL, FsuThumb4} from './fsu04/Fsu04';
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

const Gfx: React.FC<{name: string; p?: any}> = ({name, p}) => {
  const Comp = G[name];
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at 30% 30%, #14264d, ${C.ink} 70%)`}}><FontLoader />{Comp ? <Comp p={p} /> : null}</AbsoluteFill>;
};
export const Root: React.FC = () => (
  <>
    <Composition id="FsuThumb20" component={FsuThumb20} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu20" component={Fsu20} width={1080} height={1920} fps={30} durationInFrames={FSU20_TOTAL} />
    <Composition id="FsuThumb25" component={FsuThumb25} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu25" component={Fsu25} width={1080} height={1920} fps={30} durationInFrames={FSU25_TOTAL} />
    <Composition id="FsuThumb26" component={FsuThumb26} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu26" component={Fsu26} width={1080} height={1920} fps={30} durationInFrames={FSU26_TOTAL} />
    <Composition id="FsuThumb27" component={FsuThumb27} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu27" component={Fsu27} width={1080} height={1920} fps={30} durationInFrames={FSU27_TOTAL} />
    <Composition id="FsuThumb28" component={FsuThumb28} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu28" component={Fsu28} width={1080} height={1920} fps={30} durationInFrames={FSU28_TOTAL} />
    <Composition id="FsuThumb29" component={FsuThumb29} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu29" component={Fsu29} width={1080} height={1920} fps={30} durationInFrames={FSU29_TOTAL} />
    <Composition id="FsuThumb30" component={FsuThumb30} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu30" component={Fsu30} width={1080} height={1920} fps={30} durationInFrames={FSU30_TOTAL} />
    <Composition id="FsuThumb31" component={FsuThumb31} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu31" component={Fsu31} width={1080} height={1920} fps={30} durationInFrames={FSU31_TOTAL} />
    <Composition id="FsuThumb32" component={FsuThumb32} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu32" component={Fsu32} width={1080} height={1920} fps={30} durationInFrames={FSU32_TOTAL} />
    <Composition id="FsuThumb33" component={FsuThumb33} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu33" component={Fsu33} width={1080} height={1920} fps={30} durationInFrames={FSU33_TOTAL} />
    <Composition id="FsuThumb24" component={FsuThumb24} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu24" component={Fsu24} width={1080} height={1920} fps={30} durationInFrames={FSU24_TOTAL} />
    <Composition id="FsuThumb23" component={FsuThumb23} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu23" component={Fsu23} width={1080} height={1920} fps={30} durationInFrames={FSU23_TOTAL} />
    <Composition id="FsuThumb22" component={FsuThumb22} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu22" component={Fsu22} width={1080} height={1920} fps={30} durationInFrames={FSU22_TOTAL} />
    <Composition id="FsuThumb21" component={FsuThumb21} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu21" component={Fsu21} width={1080} height={1920} fps={30} durationInFrames={FSU21_TOTAL} />
    <Composition id="FsuThumb19" component={FsuThumb19} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu19" component={Fsu19} width={1080} height={1920} fps={30} durationInFrames={FSU19_TOTAL} />
    <Composition id="FsuThumb18" component={FsuThumb18} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu18" component={Fsu18} width={1080} height={1920} fps={30} durationInFrames={FSU18_TOTAL} />
    <Composition id="FsuThumb17" component={FsuThumb17} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu17" component={Fsu17} width={1080} height={1920} fps={30} durationInFrames={FSU17_TOTAL} />
    <Composition id="FsuThumb16" component={FsuThumb16} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu16" component={Fsu16} width={1080} height={1920} fps={30} durationInFrames={FSU16_TOTAL} />
    <Composition id="FsuThumb15" component={FsuThumb15} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu15" component={Fsu15} width={1080} height={1920} fps={30} durationInFrames={FSU15_TOTAL} />
    <Composition id="FsuThumb14" component={FsuThumb14} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu14" component={Fsu14} width={1080} height={1920} fps={30} durationInFrames={FSU14_TOTAL} />
    <Composition id="FsuThumb13" component={FsuThumb13} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu13" component={Fsu13} width={1080} height={1920} fps={30} durationInFrames={FSU13_TOTAL} />
    <Composition id="FsuThumb12" component={FsuThumb12} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu12" component={Fsu12} width={1080} height={1920} fps={30} durationInFrames={FSU12_TOTAL} />
    <Composition id="FsuThumb11" component={FsuThumb11} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu11" component={Fsu11} width={1080} height={1920} fps={30} durationInFrames={FSU11_TOTAL} />
    <Composition id="FsuThumb10" component={FsuThumb10} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu10" component={Fsu10} width={1080} height={1920} fps={30} durationInFrames={FSU10_TOTAL} />
    <Composition id="FsuThumb9" component={FsuThumb9} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu09" component={Fsu09} width={1080} height={1920} fps={30} durationInFrames={FSU9_TOTAL} />
    <Composition id="FsuThumb8" component={FsuThumb8} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu08" component={Fsu08} width={1080} height={1920} fps={30} durationInFrames={FSU8_TOTAL} />
    <Composition id="FsuThumb7" component={FsuThumb7} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu07" component={Fsu07} width={1080} height={1920} fps={30} durationInFrames={FSU7_TOTAL} />
    <Composition id="FsuThumb6" component={FsuThumb6} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu06" component={Fsu06} width={1080} height={1920} fps={30} durationInFrames={FSU6_TOTAL} />
    <Composition id="FsuThumb5" component={FsuThumb5} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu05" component={Fsu05} width={1080} height={1920} fps={30} durationInFrames={FSU5_TOTAL} />
    <Composition id="FsuThumb4" component={FsuThumb4} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="Fsu04" component={Fsu04} width={1080} height={1920} fps={30} durationInFrames={FSU4_TOTAL} />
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
  </>
);
