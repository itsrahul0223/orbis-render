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
import {Gold, GOLD_TOTAL} from './mmgold/Gold';
import {Air, AIR_TOTAL} from './mmair/Air';
import {Ret, RET_TOTAL} from './mmret/Ret';
import {Gift, GIFT_TOTAL} from './mmgift/Gift';
import {RetThumb} from './mmret/Thumb';
import {Gym, GYM_TOTAL} from './mmgym/Gym';
import {Xmas, XMAS_TOTAL} from './mmxmas/Xmas';
import {GiftThumb} from './mmgift/Thumb';
import {GymThumb} from './mmgym/Thumb';
import {XmasThumb} from './mmxmas/Thumb';
import {Bnpl, BNPL_TOTAL} from './mmbnpl/Bnpl';
import {Costco, COSTCO_TOTAL} from './mmcostco/Costco';
import {CostcoThumb} from './mmcostco/Thumb';
import {FreeTax, FREETAX_TOTAL} from './mmfreetax/FreeTax';
import {FreeTaxThumb} from './mmfreetax/Thumb';
import {InkEp, INKEP_TOTAL} from './mmink/InkEp';
import {InkThumb} from './mmink/Thumb';
import {WarEp, WAREP_TOTAL} from './mmwar/WarEp';
import {WarThumb} from './mmwar/Thumb';
import {TixEp, TIXEP_TOTAL} from './mmtix/TixEp';
import {McdEp, MCDEP_TOTAL} from './mmmcd/McdEp';
import {TipsEp, TIPSEP_TOTAL} from './mmtips/TipsEp';
import {TipsThumb} from './mmtips/Thumb';
import {FoodEp, FOODEP_TOTAL} from './mmair2/FoodEp';
import {FoodThumb} from './mmair2/Thumb';
import {StoreEp, STOREEP_TOTAL} from './mmsto/StoreEp';
import {StoreThumb} from './mmsto/Thumb';
import {GlassEp, GLASSEP_TOTAL} from './mmgls/GlassEp';
import {DollarEp, DOLLAREP_TOTAL} from './mmdol/DollarEp';
import {DollarThumb} from './mmdol/Thumb';
import {PopcornEp, POPCORNEP_TOTAL} from './mmpop/PopcornEp';
import {PopcornThumb} from './mmpop/Thumb';
import {SuperEp, SUPEREP_TOTAL} from './mmsup/SuperEp';
import {SuperThumb} from './mmsup/Thumb';
import {RoseEp, ROSEEP_TOTAL} from './mmrose/RoseEp';
import {RoseThumb} from './mmrose/Thumb';
import {GlassThumb} from './mmgls/Thumb';
import {McdThumb} from './mmmcd/Thumb';
import {TixThumb} from './mmtix/Thumb';
import {BnplThumb} from './mmbnpl/Thumb';
import {RoVideo, RO_TOTAL_FRAMES} from './ro/Ro';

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
    <Composition id="Air" component={Air} durationInFrames={AIR_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="Ret" component={Ret} durationInFrames={RET_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="RetThumb" component={RetThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="Gift" component={Gift} durationInFrames={GIFT_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="Gym" component={Gym} durationInFrames={GYM_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="Xmas" component={Xmas} durationInFrames={XMAS_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="Bnpl" component={Bnpl} durationInFrames={BNPL_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="Costco" component={Costco} durationInFrames={COSTCO_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="FreeTax" component={FreeTax} durationInFrames={FREETAX_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="TipsEp" component={TipsEp} durationInFrames={TIPSEP_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="FoodEp" component={FoodEp} durationInFrames={FOODEP_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="FoodThumb" component={FoodThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="StoreEp" component={StoreEp} durationInFrames={STOREEP_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="StoreThumb" component={StoreThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="GlassEp" component={GlassEp} durationInFrames={GLASSEP_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="DollarEp" component={DollarEp} durationInFrames={DOLLAREP_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="DollarThumb" component={DollarThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="PopcornEp" component={PopcornEp} durationInFrames={POPCORNEP_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="PopcornThumb" component={PopcornThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="SuperEp" component={SuperEp} durationInFrames={SUPEREP_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="SuperThumb" component={SuperThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="RoseEp" component={RoseEp} durationInFrames={ROSEEP_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="RoseThumb" component={RoseThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="GlassThumb" component={GlassThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="TipsThumb" component={TipsThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="McdEp" component={McdEp} durationInFrames={MCDEP_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="McdThumb" component={McdThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="TixEp" component={TixEp} durationInFrames={TIXEP_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="TixThumb" component={TixThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="WarEp" component={WarEp} durationInFrames={WAREP_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="WarThumb" component={WarThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="InkEp" component={InkEp} durationInFrames={INKEP_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="GiftThumb" component={GiftThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="GymThumb" component={GymThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="XmasThumb" component={XmasThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="BnplThumb" component={BnplThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="CostcoThumb" component={CostcoThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="FreeTaxThumb" component={FreeTaxThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="InkThumb" component={InkThumb} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="Gold" component={Gold} durationInFrames={GOLD_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="RoFull" component={RoVideo} durationInFrames={RO_TOTAL_FRAMES} fps={30} width={1920} height={1080} />
  </>
);
