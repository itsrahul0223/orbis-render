import {Ep08, Ep08Thumb, EP8} from './ep08/Ep08';
import {Ep12, Ep12Thumb, EP12} from './ep12/Ep12';
import {Ep13, Ep13Thumb, EP13} from './ep13/Ep13';
import {Ep14, EP14} from './ep14/Ep14';
import {Ep14Thumb} from './ep14/Thumb';
import {Ep15, EP15} from './ep15/Ep15';
import {Ep15Thumb} from './ep15/Thumb';
import {Ep16, EP16} from './ep16/Ep16';
import {Ep16Thumb} from './ep16/Thumb';
import {Ep11, Ep11Thumb, EP11} from './ep11/Ep11';
import {Ep09, Ep09Thumb, EP9} from './ep09/Ep09';
import {Ep10, Ep10Thumb, EP10} from './ep10/Ep10';
import {Ep07Thumb} from './ep07/Thumb';
import React from 'react';
import {Composition, Still, AbsoluteFill} from 'remotion';
import {RbTest, RbClip} from './rb/RbTest';
import {GtaSample} from './rb/Gta';
import {GtaThumb} from './rb/GtaThumb';
import {GtaFull, GTA_TOTAL, GTA2_TOTAL, GTA_ALL} from './rb/GtaFull';
import {FontLoader, W, H, FPS, C} from './lib';
import {G} from './graphics';
import {Video, TOTAL_FRAMES} from './Video';
import {Proto} from './math/Proto';
import {Hba1c, DUR as HBA_DUR} from './hba1c/Hba1c';
import {Statins, DUR as STAT_DUR} from './statins/Statins';
import {Thyroid, DUR as THY_DUR} from './thyroid/Thyroid';
import {ShortB, SBDUR} from './shortb/ShortB';
import {ShortB2, SBDUR2} from './shortb/ShortB2';
import {ShortC, SCDUR} from './shortc/ShortC';
import {ShortD, SDDUR} from './shortd/ShortD';
import {Ep07v2, durV2} from './ep07/Ep07v2';
import {ShortE, SEDUR} from './shorte/ShortE';
import {Ep07, durEn as EP7EN, durHi as EP7HI} from './ep07/Ep07';
import {ShortA2, SDUR2} from './thyroid/ShortA2';
import {ShortA, SDUR} from './thyroid/ShortA';
import {AntLong} from './ant/AntLong';
import {AntShort} from './ant/AntShort';
import {AntThumb} from './ant/Thumb';
import {ANT_LONG_FRAMES, ANT_SHORT_FRAMES} from './ant/shared';
import {AntLong2} from './ant2/AntLong2';
import {AntLong3, AntShort3} from './ant3/Real';
import {AntShort2} from './ant2/AntShort2';
import {AntThumbA, AntThumbB, AntThumbC} from './ant2/Thumbnails';
import {RoVideo, RO_TOTAL_FRAMES} from './ro/Ro';
import {LuminaVideo, LUMINA} from './lumina/Video';

const Gfx: React.FC<{name: string; p?: any}> = ({name, p}) => {
  const Comp = G[name];
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at 30% 30%, #14264d, ${C.ink} 70%)`}}><FontLoader />{Comp ? <Comp p={p} /> : null}</AbsoluteFill>;
};
export const Root: React.FC = () => (
  <>
    <Composition id="Gfx" component={Gfx as any} width={W} height={H} fps={FPS} durationInFrames={FPS * 14} defaultProps={{name: 'StraitMap', p: {}}} />
    <Composition id="Ep07En" component={Ep07 as any} width={1920} height={1080} fps={30} durationInFrames={EP7EN} defaultProps={{lang: 'en'}} />
    <Composition id="Ep07Hi" component={Ep07 as any} width={1920} height={1080} fps={30} durationInFrames={EP7HI} defaultProps={{lang: 'hi'}} />
    <Composition id="Hba1c" component={Hba1c as any} width={1920} height={1080} fps={30} durationInFrames={HBA_DUR} />
    <Composition id="Statins" component={Statins as any} width={1920} height={1080} fps={30} durationInFrames={STAT_DUR} />
    <Composition id="Thyroid" component={Thyroid as any} width={1920} height={1080} fps={30} durationInFrames={THY_DUR} />
    <Composition id="ShortB" component={ShortB as any} width={1080} height={1920} fps={30} durationInFrames={SBDUR} />
    <Composition id="ShortC" component={ShortC as any} width={1080} height={1920} fps={30} durationInFrames={SCDUR} />
    <Composition id="ShortD" component={ShortD as any} width={1080} height={1920} fps={30} durationInFrames={SDDUR} />
    <Composition id="Ep09En" component={Ep09} width={1920} height={1080} fps={30} durationInFrames={EP9} />
      <Still id="Ep09Thumb" component={Ep09Thumb} width={1280} height={720} />
      <Composition id="Ep12En" component={Ep12} durationInFrames={EP12} fps={30} width={1920} height={1080} />
      <Still id="Ep12Thumb" component={Ep12Thumb} width={1280} height={720} />
      <Composition id="Ep13En" component={Ep13} durationInFrames={EP13} fps={30} width={1920} height={1080} />
      <Composition id="Ep14En" component={Ep14} durationInFrames={EP14} fps={30} width={1920} height={1080} />
      <Composition id="Ep15En" component={Ep15} durationInFrames={EP15} fps={30} width={1920} height={1080} />
      <Still id="Ep14Thumb" component={Ep14Thumb} width={1280} height={720} />
      <Composition id="Ep16En" component={Ep16} durationInFrames={EP16} fps={30} width={1920} height={1080} />
      <Still id="Ep16Thumb" component={Ep16Thumb} width={1280} height={720} />
      <Still id="Ep15Thumb" component={Ep15Thumb} width={1280} height={720} />
      <Still id="Ep13Thumb" component={Ep13Thumb} width={1280} height={720} />
      <Composition id="Ep11En" component={Ep11} durationInFrames={EP11} fps={30} width={1920} height={1080} />
      <Still id="Ep11Thumb" component={Ep11Thumb} width={1280} height={720} />
      <Composition id="Ep10En" component={Ep10} width={1920} height={1080} fps={30} durationInFrames={EP10} />
      <Still id="Ep10Thumb" component={Ep10Thumb} width={1280} height={720} />
      <Composition id="Ep08En" component={Ep08 as any} width={1920} height={1080} fps={30} durationInFrames={EP8} />
    <Still id="Ep08Thumb" component={Ep08Thumb as any} width={1280} height={720} />
    <Still id="Ep07Thumb" component={Ep07Thumb as any} width={1280} height={720} />
    <Composition id="Ep07V2" component={Ep07v2 as any} width={1920} height={1080} fps={30} durationInFrames={durV2} />
    <Composition id="ShortE" component={ShortE as any} width={1080} height={1920} fps={30} durationInFrames={SEDUR} />
    <Composition id="ShortB2" component={ShortB2 as any} width={1080} height={1920} fps={30} durationInFrames={SBDUR2} />
    <Composition id="ThyroidShortA2" component={ShortA2 as any} width={1080} height={1920} fps={30} durationInFrames={SDUR2} />
    <Composition id="ThyroidShortA" component={ShortA as any} width={1080} height={1920} fps={30} durationInFrames={SDUR} />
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
    <Composition id="PropranololLong" component={LuminaVideo as any} durationInFrames={LUMINA.long.frames} fps={30} width={1920} height={1080} defaultProps={{which: 'long'}} />
    <Composition id="PropranololS1" component={LuminaVideo as any} durationInFrames={LUMINA.s1.frames} fps={30} width={1080} height={1920} defaultProps={{which: 's1'}} />
    <Composition id="PropranololS2" component={LuminaVideo as any} durationInFrames={LUMINA.s2.frames} fps={30} width={1080} height={1920} defaultProps={{which: 's2'}} />
    <Composition id="PropranololS3" component={LuminaVideo as any} durationInFrames={LUMINA.s3.frames} fps={30} width={1080} height={1920} defaultProps={{which: 's3'}} />
  </>
);
