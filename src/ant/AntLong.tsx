// FILE: src/ant/AntLong.tsx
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
  GondwanaMapDiagram,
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

export interface LongSceneDef {
  id: number;
  start: number;
  end: number;
  clipKey: string;
  kicker: string;
  headline: string;
  sub?: string;
  historyMa?: number;
  visual:
    | 'ice_peaks'
    | 'journal'
    | 'ice_eroded'
    | 'ice_cover'
    | 'sediment'
    | 'zircon_count'
    | 'zircon_tough'
    | 'upb_start'
    | 'upb_ratio'
    | 'lutetium'
    | 'low_lu'
    | 'histogram'
    | 'gondwana'
    | 'scale_20k'
    | 'himalaya'
    | 'bengal_fan'
    | 'multi_belts'
    | 'crust_limit'
    | 'global_share'
    | 'gamburtsev'
    | 'nutrients'
    | 'carbon_burial'
    | 'cambrian'
    | 'honesty'
    | 'closing';
}

export const SCENES: LongSceneDef[] = [
  { id: 1, start: 0.0, end: 7.1, clipKey: 'ice_aerial_l', kicker: 'ANTARCTICA · 3 KM ICE', headline: 'HIDDEN UNDER THE ICE', sub: 'ANCIENT ROOTS OF COMPLEX LIFE?', visual: 'ice_peaks' },
  { id: 2, start: 7.1, end: 13.0, clipKey: 'ice_aerial_l', kicker: 'EARTH & PLANETARY SCIENCE LETTERS', headline: 'HIMALAYA-SCALE RANGES', sub: 'ANU & GFZ · 2026 STUDY', visual: 'journal' },
  { id: 3, start: 13.0, end: 18.8, clipKey: 'ice_shelf_l', kicker: 'THE GEOLOGICAL TWIST', headline: 'ONLY DEEP ROOTS REMAIN', sub: 'SUMMITS ERODED LONG AGO', historyMa: 500, visual: 'ice_eroded' },
  { id: 4, start: 18.8, end: 27.1, clipKey: 'ice_aerial_l', kicker: 'THE ACCESS BARRIER', headline: '99.5% COVERED IN ICE', sub: 'DIRECT DRILLING IMPOSSIBLE', visual: 'ice_cover' },
  { id: 5, start: 27.1, end: 34.4, clipKey: 'ice_shelf_l', kicker: 'OFFSHORE ARCHIVE', headline: 'GLACIAL SEAFLOOR DEBRIS', sub: 'NATURAL BEDROCK SAMPLER', visual: 'sediment' },
  { id: 6, start: 34.4, end: 40.7, clipKey: 'ocean_drill_l', kicker: 'IODP OCEAN DRILL CORES', headline: '1,712 ZIRCON CRYSTALS', sub: 'ANTARCTIC CONTINENTAL MARGIN', visual: 'zircon_count' },
  { id: 7, start: 40.7, end: 46.9, clipKey: 'crystal_macro_l', kicker: 'MINERAL TIME CAPSULE', headline: 'SURVIVES EROSION', sub: 'BILLION-YEAR CRYSTAL LATTICE', visual: 'zircon_tough' },
  { id: 8, start: 46.9, end: 55.9, clipKey: 'crystal_macro_l', kicker: 'CRYSTALLISATION RULE', headline: 'ACCEPTS U · REJECTS Pb', sub: 'STARTS LEAD-FREE', visual: 'upb_start' },
  { id: 9, start: 55.9, end: 62.4, clipKey: 'lab_laser_l', kicker: 'URANIUM-LEAD DATING', headline: 'FIXED RADIOACTIVE CLOCK', sub: 'Pb / U RATIO = ROCK AGE', visual: 'upb_ratio' },
  { id: 10, start: 62.4, end: 72.5, clipKey: 'lab_laser_l', kicker: 'DEPTH & PRESSURE PROXY', headline: 'GARNET ABSORBS LUTETIUM', sub: 'EXTREME CRUSTAL PRESSURE', visual: 'lutetium' },
  { id: 11, start: 72.5, end: 82.5, clipKey: 'crystal_macro_l', kicker: 'CHEMICAL FINGERPRINT', headline: 'LOW-LUTETIUM ZIRCON', sub: 'THICK MOUNTAIN ROOTS', visual: 'low_lu' },
  { id: 12, start: 82.5, end: 89.6, clipKey: 'himalaya_l', kicker: 'DOMINANT AGE SPIKE', headline: '650 TO 450 MILLION YEARS', sub: 'N = 1,712 ANTARCTIC GRAINS', historyMa: 550, visual: 'histogram' },
  { id: 13, start: 89.6, end: 96.7, clipKey: 'himalaya_l', kicker: 'GONDWANA ASSEMBLY', headline: 'ANTARCTICA + INDIA + AFRICA', sub: 'CONTINENTAL COLLISION', historyMa: 600, visual: 'gondwana' },
  { id: 14, start: 96.7, end: 105.3, clipKey: 'himalaya_l', kicker: 'ESTIMATED BELT LENGTH', headline: '~20,000 KM OF COLLISION', sub: '>2× ALPINE-HIMALAYAN SYSTEM', historyMa: 580, visual: 'scale_20k' },
  { id: 15, start: 105.3, end: 113.9, clipKey: 'himalaya_l', kicker: 'MODERN BENCHMARK', headline: 'THE HIMALAYA · 2,400 KM', sub: 'PEAKS ABOVE 8,000 M', historyMa: 0, visual: 'himalaya' },
  { id: 16, start: 113.9, end: 126.9, clipKey: 'glacier_river_l', kicker: 'EROSION VOLUME', headline: 'BENGAL FAN SCALE', sub: 'GANGA–BRAHMAPUTRA COMPARISON', historyMa: 520, visual: 'bengal_fan' },
  { id: 17, start: 126.9, end: 134.9, clipKey: 'himalaya_l', kicker: 'SEQUENTIAL OROGENS', headline: '200 MILLION YEAR BUILD', sub: 'MANY BELTS · NOT ONE RIDGE', historyMa: 500, visual: 'multi_belts' },
  { id: 18, start: 134.9, end: 142.1, clipKey: 'crystal_macro_l', kicker: 'METHOD PRECISION', headline: 'THICK CRUST ≠ EXACT HEIGHT', sub: 'ZIRCONS MEASURE PRESSURE', historyMa: 500, visual: 'crust_limit' },
  { id: 19, start: 142.1, end: 148.7, clipKey: 'himalaya_l', kicker: 'GLOBAL CAMBRIAN DATABASE', headline: '46% ZIRCONS · 55% ROOTS', sub: 'SOURCED FROM ANTARCTICA', historyMa: 539, visual: 'global_share' },
  { id: 20, start: 148.7, end: 163.6, clipKey: 'ice_shelf_l', kicker: 'CRITICAL CONTRAST', headline: 'GAMBURTSEV VS ERODED ROOTS', sub: '3,400 M PEAKS VS ANCIENT BASEMENT', historyMa: 35, visual: 'gamburtsev' },
  { id: 21, start: 163.6, end: 172.3, clipKey: 'glacier_river_l', kicker: 'BIOGEOCHEMICAL ENGINE', headline: 'PHOSPHORUS & IRON FLUX', sub: 'WEATHERING DRAWS DOWN CO₂', historyMa: 580, visual: 'nutrients' },
  { id: 22, start: 172.3, end: 183.3, clipKey: 'ocean_bloom_l', kicker: 'OXYGEN LOCK-IN', headline: 'ALGAL BLOOM + CARBON BURIAL', sub: 'SEDIMENT SEALS ORGANIC MATTER', historyMa: 560, visual: 'carbon_burial' },
  { id: 23, start: 183.3, end: 190.1, clipKey: 'ocean_bloom_l', kicker: 'EVOLUTIONARY PULSE', headline: 'CAMBRIAN EXPLOSION', sub: '~539 MILLION YEARS AGO', historyMa: 539, visual: 'cambrian' },
  { id: 24, start: 190.1, end: 202.4, clipKey: 'volcano_earth_l', kicker: 'SCIENTIFIC HONESTY', headline: 'STRONG TIMING · NOT PROOF', sub: 'O₂ BEGAN RISING ~800 Ma', historyMa: 800, visual: 'honesty' },
  { id: 25, start: 202.4, end: 210.0, clipKey: 'ice_aerial_l', kicker: 'DEEP TIME PERSPECTIVE', headline: 'FROZEN DUST FED THE OCEAN', sub: 'ANTARCTICA · 650–450 Ma', visual: 'closing' },
];

const SceneBody: React.FC<{ scene: LongSceneDef; durationInFrames: number }> = ({
  scene,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const isFirst = scene.id === 1;
  const enter = isFirst && frame === 0 ? 1 : easeOut(frame, 0, 18);
  const beat2 = frame > durationInFrames * 0.5;
  const barGrow = easeOut(frame, 4, 28);

  const renderVisual = () => {
    switch (scene.visual) {
      case 'ice_peaks':
        return <IceCutawayDiagram mode="peaks" />;
      case 'ice_eroded':
        return <IceCutawayDiagram mode="eroded" />;
      case 'gamburtsev':
        return <IceCutawayDiagram mode={beat2 ? 'eroded' : 'gamburtsev'} />;
      case 'upb_start':
      case 'upb_ratio':
        return <ZirconAtomDiagram mode="upb" />;
      case 'lutetium':
      case 'low_lu':
        return <ZirconAtomDiagram mode="lutetium" />;
      case 'histogram':
        return <AgeHistogramDiagram />;
      case 'gondwana':
        return <GondwanaMapDiagram />;
      case 'cambrian':
      case 'honesty':
        return <OxygenCurveDiagram />;
      case 'scale_20k':
      case 'himalaya':
        return (
          <div style={{ width: 800, backgroundColor: 'rgba(11,17,23,0.84)', border: `1px solid ${PALETTE.cyan}44`, padding: 32 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 16, color: PALETTE.gold, marginBottom: 20 }}>COLLISION BELT SCALE</div>
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 17, color: PALETTE.chalk, marginBottom: 8 }}>GONDWANA BELTS · ~20,000 KM</div>
              <div style={{ height: 34, width: `${100 * barGrow}%`, backgroundColor: PALETTE.ochre }} />
            </div>
            <div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 17, color: PALETTE.cyan, marginBottom: 8 }}>HIMALAYA · ~2,400 KM (PEAKS &gt;8,000 M)</div>
              <div style={{ height: 34, width: `${14 * barGrow}%`, backgroundColor: PALETTE.cyan }} />
            </div>
          </div>
        );
      case 'global_share':
        return (
          <div style={{ display: 'flex', gap: 24, width: 780 }}>
            <div style={{ flex: 1 }}><MetricCard kicker="GLOBAL ZIRCONS" value="46%" sub="ANTARCTICA SHARE" accent={PALETTE.cyan} /></div>
            <div style={{ flex: 1 }}><MetricCard kicker="HIGH-PRESSURE ROOTS" value="55%" sub="CAMBRIAN WINDOW" accent={PALETTE.ochre} delay={8} /></div>
          </div>
        );
      case 'bengal_fan':
        return (
          <MetricCard
            kicker={beat2 ? 'ANCIENT AUSTRALIAN TAIL' : 'MODERN BENCHMARK'}
            value={beat2 ? 'SUPERMOUNTAIN DEBRIS' : 'BENGAL FAN SCALE'}
            sub={beat2 ? 'MILLIONS OF KM³ ERODED SEDIMENT' : 'WORLD’S LARGEST RIVER SEDIMENT FAN'}
            accent={beat2 ? PALETTE.ochre : PALETTE.cyan}
          />
        );
      case 'nutrients':
      case 'carbon_burial':
        return (
          <div style={{ display: 'flex', gap: 16, width: 820 }}>
            {['EROSION → P + Fe', 'ALGAL BLOOM → O₂', 'RAPID BURIAL → LOCK-IN'].map((step, i) => (
              <div
                key={step}
                style={{
                  flex: 1,
                  padding: '22px 18px',
                  backgroundColor: 'rgba(28,37,48,0.9)',
                  borderTop: `3px solid ${i === 2 ? PALETTE.gold : PALETTE.cyan}`,
                  fontFamily: FONTS.mono,
                  fontSize: 17,
                  color: PALETTE.chalk,
                  opacity: easeOut(frame, i * 10, 16),
                }}
              >
                {step}
              </div>
            ))}
          </div>
        );
      default:
        return (
          <MetricCard
            kicker={scene.kicker}
            value={scene.headline}
            sub={scene.sub}
            accent={scene.id % 2 === 0 ? PALETTE.gold : PALETTE.cyan}
          />
        );
    }
  };

  return (
    <AbsoluteFill>
      <BackgroundVideo clipKey={scene.clipKey} durationInFrames={durationInFrames} gradeOpacity={0.6} />
      <TopoBackdrop opacity={0.14} />

      <div
        style={{
          position: 'absolute',
          top: '19%',
          left: '6.5%',
          right: '6.5%',
          bottom: '15%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 56,
        }}
      >
        <div
          style={{
            flex: '0 0 42%',
            opacity: isFirst && frame === 0 ? 1 : enter,
            transform: `translate3d(0, ${(1 - enter) * 20}px, 0)`,
          }}
        >
          <div style={{ fontFamily: FONTS.mono, fontSize: 18, letterSpacing: 2.2, color: PALETTE.cyan, marginBottom: 12 }}>
            {scene.kicker}
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 64, fontWeight: 700, lineHeight: 1.04, color: PALETTE.chalk }}>
            {scene.headline}
          </div>
          <div style={{ margin: '18px 0' }}>
            <SeismicDivider width={360} color={PALETTE.ochre} />
          </div>
          {scene.sub && (
            <div style={{ fontFamily: FONTS.mono, fontSize: 21, color: PALETTE.gold, letterSpacing: 1 }}>
              {scene.sub}
            </div>
          )}
        </div>

        <div
          style={{
            flex: '1 1 54%',
            display: 'flex',
            justifyContent: 'flex-end',
            transform: `translate3d(0, ${interpolate(frame, [0, durationInFrames], [6, -6])}px, 0) scale(1.2)`,
            transformOrigin: 'right center',
          }}
        >
          {renderVisual()}
        </div>
      </div>

      {scene.historyMa !== undefined && <DeepTimeScrubber activeMa={scene.historyMa} />}
    </AbsoluteFill>
  );
};

export const AntLong: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PALETTE.basalt }}>
    <Audio src={staticFile('ant/long_voice.mp3')} />
    {SCENES.map((scene) => {
      const from = Math.round(scene.start * FPS);
      const durationInFrames = Math.max(1, Math.round((scene.end - scene.start) * FPS));
      return (
        <Sequence key={scene.id} from={from} durationInFrames={durationInFrames}>
          <SceneBody scene={scene} durationInFrames={durationInFrames} />
        </Sequence>
      );
    })}
    <ChannelLogo />
    <SubscribePill startFrame={100 * FPS} />
  </AbsoluteFill>
);
