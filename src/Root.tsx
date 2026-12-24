import React from 'react';
import {MfLong, DR_FRAMES as MF_FRAMES, MfThumb} from './lab/MfLong';
import {EdLong, DR_FRAMES as ED_FRAMES, EdThumb} from './lab/EdLong';
import {BpLong, DR_FRAMES as BP_FRAMES, BpThumb} from './lab/BpLong';
import {PkLong, DR_FRAMES as PK_FRAMES, PkThumb} from './lab/PkLong';
import {AcidLong, DR_FRAMES as AC_FRAMES, AcidThumb} from './lab/AcidLong';
import {CreamLong, DR_FRAMES as CR_FRAMES, CreamThumb} from './lab/CreamLong';
import {VitdLong, DR_FRAMES as VD_FRAMES, VitdThumb} from './lab/VitdLong';
import {NyeLong, DR_FRAMES as NY_FRAMES, NyeThumb} from './lab/NyeLong';
import {HrtLong, DR_FRAMES as HR_FRAMES, HrtThumb} from './lab/HrtLong';
import {AbxLong, DR_FRAMES as AB_FRAMES, AbxThumb} from './lab/AbxLong';
import {CoughLong, DR_FRAMES as CG_FRAMES, CoughThumb} from './lab/CoughLong';
import {StrokeLong, DR_FRAMES as ST_FRAMES, StrokeThumb} from './lab/StrokeLong';
import {Composition, AbsoluteFill} from 'remotion';
import {PcosShort, PCOS_FRAMES} from './pcos/PcosShort';
import {PcosLong, PL_FRAMES} from './pcoslong/PcosLong';
import {NipahLong, NP_FRAMES, NipahThumb} from './nipah/NipahLong';
import {LabelLong, DR_FRAMES, LabelThumb} from './lab/LabelLong';
import {COLong, DR_FRAMES as CO_FRAMES, COThumb} from './lab/COLong';
import {RbTest, RbClip} from './rb/RbTest';
import {GtaSample} from './rb/Gta';
import {GtaThumb} from './rb/GtaThumb';
import {GtaFull, GTA_TOTAL, GTA2_TOTAL, GTA_ALL} from './rb/GtaFull';
import {FontLoader, W, H, FPS, C} from './lib';
import {G} from './graphics';
import {Video, TOTAL_FRAMES} from './Video';
import {Proto} from './math/Proto';
import {Hba1c, DUR as HBA_DUR} from './hba1c/Hba1c';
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
    <Composition id="Hba1c" component={Hba1c as any} width={1920} height={1080} fps={30} durationInFrames={HBA_DUR} />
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
    <Composition id="PcosShort" component={PcosShort} width={1080} height={1920} fps={30} durationInFrames={PCOS_FRAMES} />
    <Composition id="NipahThumb" component={NipahThumb} width={1280} height={720} fps={30} durationInFrames={1} />
    <Composition id="StrokeLong" component={StrokeLong} durationInFrames={ST_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="StrokeThumb" component={StrokeThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="MfLong" component={MfLong} durationInFrames={MF_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="MfThumb" component={MfThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="EdLong" component={EdLong} durationInFrames={ED_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="EdThumb" component={EdThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="BpLong" component={BpLong} durationInFrames={BP_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="BpThumb" component={BpThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="PkLong" component={PkLong} durationInFrames={PK_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="PkThumb" component={PkThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="AcidLong" component={AcidLong} durationInFrames={AC_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="AcidThumb" component={AcidThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="CreamLong" component={CreamLong} durationInFrames={CR_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="CreamThumb" component={CreamThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="VitdLong" component={VitdLong} durationInFrames={VD_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="VitdThumb" component={VitdThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="NyeLong" component={NyeLong} durationInFrames={NY_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="NyeThumb" component={NyeThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="HrtLong" component={HrtLong} durationInFrames={HR_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HrtThumb" component={HrtThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="AbxLong" component={AbxLong} durationInFrames={AB_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="AbxThumb" component={AbxThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="CoughLong" component={CoughLong} durationInFrames={CG_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="CoughThumb" component={CoughThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="COLong" component={COLong} durationInFrames={CO_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="COThumb" component={COThumb} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="LabelLong" component={LabelLong} width={1920} height={1080} fps={30} durationInFrames={DR_FRAMES} />
      <Composition id="LabelThumb" component={LabelThumb} width={1280} height={720} fps={30} durationInFrames={1} />
      <Composition id="NipahLong" component={NipahLong} width={1920} height={1080} fps={30} durationInFrames={NP_FRAMES} />
    <Composition id="PcosLong" component={PcosLong} width={1920} height={1080} fps={30} durationInFrames={PL_FRAMES} />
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
