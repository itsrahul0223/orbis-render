// FILE: src/ant/AntShort.tsx
import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {
  AgeHistogramDiagram,
  BackgroundVideo,
  ChannelLogo,
  DeepTimeScrubber,
  FONTS,
  FPS,
  IceCutawayDiagram,
  MetricCard,
  OxygenCurveDiagram,
  PALETTE,
  SeismicDivider,
  SubscribePill,
  TopoBackdrop,
  ZirconAtomDiagram,
  easeOut,
} from './shared';

export interface ShortSceneDef {
  id: number;
  start: number;
  end: number;
  clipKey: string;
  kicker: string;
  headline: string;
  sub: string;
  historyMa?: number;
  visual:
    | 'ice_peaks'
    | 'drill_cores'
    | 'upb'
    | 'histogram'
    | 'lutetium'
    | 'ice_eroded'
    | 'oxygen'
    | 'closing';
}

export const SCENES: ShortSceneDef[] = [
  { id: 1, start: 0.0, end: 7.2, clipKey: 'ice_aerial_p', kicker: 'ANTARCTICA DISCOVERY', headline: 'HIMALAYA-LIKE ROOTS', sub: 'BURIED UNDER 3 KM OF ICE', visual: 'ice_peaks' },
  { id: 2, start: 7.2, end: 13.6, clipKey: 'polar_ship_p', kicker: '2026 EPSL STUDY', headline: 'OCEAN DRILL CORES', sub: 'ANTARCTIC MARGIN SEDIMENT', visual: 'drill_cores' },
  { id: 3, start: 13.6, end: 20.8, clipKey: 'crystal_macro_p', kicker: 'URANIUM-LEAD DATING', headline: '1,712 ZIRCON CRYSTALS', sub: 'MICROSCOPIC TIME CAPSULES', visual: 'upb' },
  { id: 4, start: 20.8, end: 31.3, clipKey: 'himalaya_p', kicker: 'GONDWANA ASSEMBLY', headline: '650–450 Ma AGE SPIKE', sub: 'ANTARCTICA · INDIA · AFRICA', historyMa: 550, visual: 'histogram' },
  { id: 5, start: 31.3, end: 38.7, clipKey: 'crystal_macro_p', kicker: 'HIGH-PRESSURE SIGNAL', headline: 'LOW LUTETIUM ZIRCONS', sub: 'DEEP MOUNTAIN ROOTS', historyMa: 520, visual: 'lutetium' },
  { id: 6, start: 38.7, end: 45.0, clipKey: 'ice_aerial_p', kicker: 'ERODED GIANTS', headline: 'PEAKS GONE · ROOTS STAY', sub: 'SEALED UNDER 3 KM ICE', historyMa: 450, visual: 'ice_eroded' },
  { id: 7, start: 45.0, end: 55.8, clipKey: 'glacier_river_p', kicker: 'NUTRIENTS → OXYGEN', headline: 'CAMBRIAN EXPLOSION', sub: 'P & Fe FLUX · ~539 Ma', historyMa: 539, visual: 'oxygen' },
  { id: 8, start: 55.8, end: 63.0, clipKey: 'ice_aerial_p', kicker: 'TIMING MATCH · NOT PROOF', headline: 'COLDEST PLACE FED LIFE', sub: 'SCIENCE TODAY', visual: 'closing' },
];

const ShortSceneBody: React.FC<{ scene: ShortSceneDef; durationInFrames: number }> = ({
  scene,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const isFirst = scene.id === 1;
  const enter = isFirst && frame === 0 ? 1 : easeOut(frame, 0, 16);
  const floatY = interpolate(frame, [0, durationInFrames], [8, -8]);

  const renderGraphic = () => {
    switch (scene.visual) {
      case 'ice_peaks':
        return <IceCutawayDiagram mode="peaks" width={920} height={480} />;
      case 'ice_eroded':
        return <IceCutawayDiagram mode="eroded" width={920} height={480} />;
      case 'upb':
        return <ZirconAtomDiagram mode="upb" width={920} height={480} />;
      case 'lutetium':
        return <ZirconAtomDiagram mode="lutetium" width={920} height={480} />;
      case 'histogram':
        return <AgeHistogramDiagram width={920} height={440} />;
      case 'oxygen':
        return <OxygenCurveDiagram width={920} height={440} />;
      default:
        return (
          <div style={{ width: '100%' }}>
            <MetricCard
              kicker={scene.kicker}
              value={scene.headline}
              sub={scene.sub}
              accent={scene.id === 8 ? PALETTE.gold : PALETTE.cyan}
              portrait
            />
          </div>
        );
    }
  };

  return (
    <AbsoluteFill>
      <BackgroundVideo clipKey={scene.clipKey} durationInFrames={durationInFrames} gradeOpacity={0.58} />
      <TopoBackdrop opacity={0.14} />

      <div
        style={{
          position: 'absolute',
          top: '15%',
          left: '6.5%',
          right: '6.5%',
          bottom: '24%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            opacity: isFirst && frame === 0 ? 1 : enter,
            transform: `translate3d(0, ${(1 - enter) * 18}px, 0)`,
          }}
        >
          <div style={{ fontFamily: FONTS.mono, fontSize: 25, letterSpacing: 2.2, color: PALETTE.cyan, marginBottom: 12 }}>
            {scene.kicker}
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 76, fontWeight: 700, lineHeight: 1.04, color: PALETTE.chalk }}>
            {scene.headline}
          </div>
          <div style={{ margin: '18px 0' }}>
            <SeismicDivider width={420} color={PALETTE.ochre} />
          </div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 26, color: PALETTE.gold }}>
            {scene.sub}
          </div>
        </div>

        <div style={{ transform: `translate3d(0, ${floatY}px, 0) scale(1.1)`, transformOrigin: "center bottom" }}>
          {renderGraphic()}
        </div>
      </div>

      {scene.historyMa !== undefined && <DeepTimeScrubber activeMa={scene.historyMa} portrait />}
    </AbsoluteFill>
  );
};

export const AntShort: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PALETTE.basalt }}>
    <Audio src={staticFile('ant/short_voice.mp3')} />
    {SCENES.map((scene) => {
      const from = Math.round(scene.start * FPS);
      const durationInFrames = Math.max(1, Math.round((scene.end - scene.start) * FPS));
      return (
        <Sequence key={scene.id} from={from} durationInFrames={durationInFrames}>
          <ShortSceneBody scene={scene} durationInFrames={durationInFrames} />
        </Sequence>
      );
    })}
    <ChannelLogo portrait />
    <SubscribePill startFrame={50 * FPS} portrait />
  </AbsoluteFill>
);
