import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { FONTS, PALETTE } from './shared';

const ThumbLogo: React.FC = () => (
  <Img
    src={staticFile('ant/logo.png')}
    style={{
      position: 'absolute',
      top: 42,
      left: 48,
      width: 76,
      height: 76,
      objectFit: 'contain',
      zIndex: 20,
    }}
  />
);

export const AntThumbA: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PALETTE.abyss, overflow: 'hidden' }}>
    <Img
      src={staticFile('ant/thumb_ice.jpg')}
      style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.72 }}
    />
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, rgba(6,11,17,0.52) 0%, rgba(6,11,17,0.22) 42%, rgba(122,37,27,0.82) 100%)',
      }}
    />
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0 }}>
      <path
        d="M 0 720 L 240 480 L 470 570 L 720 420 L 980 545 L 1280 460 L 1280 720 Z"
        fill={PALETTE.ochre}
        fillOpacity={0.42}
        stroke={PALETTE.gold}
        strokeWidth={4}
      />
    </svg>
    <ThumbLogo />
    <div style={{ position: 'absolute', bottom: 54, left: 56, right: 56 }}>
      <div
        style={{
          fontFamily: FONTS.serif,
          fontSize: 168,
          lineHeight: 0.86,
          color: PALETTE.chalk,
          letterSpacing: -2,
        }}
      >
        UNDER <span style={{ fontStyle: 'italic', color: PALETTE.gold }}>ICE</span>
      </div>
    </div>
  </AbsoluteFill>
);

export const AntThumbB: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PALETTE.abyss, overflow: 'hidden' }}>
    <Img
      src={staticFile('ant/thumb_himalaya.jpg')}
      style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.68 }}
    />
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(90deg, rgba(6,11,17,0.92) 0%, rgba(6,11,17,0.58) 54%, rgba(6,11,17,0.2) 100%)',
      }}
    />
    <ThumbLogo />
    <div style={{ position: 'absolute', top: '26%', left: 56 }}>
      <div
        style={{
          fontFamily: FONTS.serif,
          fontSize: 164,
          lineHeight: 0.88,
          color: PALETTE.chalk,
          letterSpacing: -2,
        }}
      >
        BURIED
        <span style={{ display: 'block', fontStyle: 'italic', color: PALETTE.amber }}>
          HIMALAYAS
        </span>
      </div>
    </div>
  </AbsoluteFill>
);

export const AntThumbC: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PALETTE.abyss, overflow: 'hidden' }}>
    <Img
      src={staticFile('ant/thumb_crystal.jpg')}
      style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.74 }}
    />
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 72% 48%, rgba(233,196,106,0.22), rgba(6,11,17,0.88) 76%)',
      }}
    />
    <ThumbLogo />
    <div style={{ position: 'absolute', top: '24%', left: 56 }}>
      <div
        style={{
          fontFamily: FONTS.serif,
          fontSize: 176,
          lineHeight: 0.88,
          color: PALETTE.gold,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        1,712
        <span style={{ display: 'block', fontStyle: 'italic', color: PALETTE.iceLight, fontSize: 146 }}>
          CRYSTALS
        </span>
      </div>
    </div>
  </AbsoluteFill>
);
