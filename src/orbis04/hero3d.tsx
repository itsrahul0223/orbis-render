// Original procedural 3D illustration of a nuclear-electric spacecraft (not NASA CAD; labelled "illustration")
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {color as C} from '../brand/orbis';
import {lerp, W, H} from './kit';

export type Focus = 'full' | 'reactor' | 'radiator' | 'thruster' | 'capsule';
const metal = (c: string, r = 0.38, m = 0.85) => <meshStandardMaterial color={c} metalness={m} roughness={r} />;

const Craft: React.FC<{f: number; focus: Focus; lit: number; plume: number}> = ({f, focus, lit, plume}) => (
  <group>
    {/* reactor at the nose */}
    <group position={[3.6, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
      <mesh><cylinderGeometry args={[0.42, 0.42, 0.9, 48]} />{metal('#c9ced8', 0.3)}</mesh>
      {[-0.3, 0, 0.3].map((y) => <mesh key={y} position={[0, y, 0]}><torusGeometry args={[0.43, 0.025, 12, 60]} /><meshStandardMaterial color={C.accent} emissive={C.accent} emissiveIntensity={lit * (0.9 + 0.25 * Math.sin(f / 7 + y * 9))} /></mesh>)}
      <mesh position={[0, 0.62, 0]}><cylinderGeometry args={[0.24, 0.42, 0.34, 48]} />{metal('#8f96a6')}</mesh>
      {/* shadow shield */}
      <mesh position={[0, 0.78, 0]}><cylinderGeometry args={[0.7, 0.7, 0.16, 48]} />{metal('#3b3f52', 0.6, 0.5)}</mesh>
    </group>
    {/* boom truss */}
    <group position={[1.15, 0, 0]}>
      {[[0.14, 0.14], [0.14, -0.14], [-0.14, 0.14], [-0.14, -0.14]].map(([y, z], i) => <mesh key={i} position={[0, y, z]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.022, 0.022, 3.4, 10]} />{metal('#aab0bd')}</mesh>)}
      {Array.from({length: 12}).map((_, i) => <mesh key={i} position={[-1.6 + i * 0.29, 0, 0]} rotation={[0, Math.PI / 2, Math.PI / 4]}><torusGeometry args={[0.2, 0.012, 6, 4]} />{metal('#7d8394')}</mesh>)}
    </group>
    {/* radiators */}
    {[1, -1].map((s) => (
      <group key={s} position={[1.2, s * 0.98, 0]}>
        <mesh><boxGeometry args={[2.3, 1.4, 0.04]} /><meshStandardMaterial color="#e6e3dc" metalness={0.25} roughness={0.55} emissive={C.heat} emissiveIntensity={focus === 'radiator' ? 0.32 + 0.14 * Math.sin(f / 9) : 0.02} /></mesh>
        {Array.from({length: 9}).map((_, i) => <mesh key={i} position={[-1.0 + i * 0.25, 0, 0.028]}><boxGeometry args={[0.015, 1.36, 0.008]} />{metal('#8a8f9d', 0.5)}</mesh>)}
      </group>
    ))}
    {/* power and propulsion bus */}
    <group position={[-1.25, 0, 0]}>
      <mesh><boxGeometry args={[1.45, 1.05, 1.05]} />{metal('#b8924f', 0.45)}</mesh>
      <mesh position={[0.0, 0, 0.54]}><boxGeometry args={[1.1, 0.7, 0.03]} />{metal('#565b6e', 0.5)}</mesh>
      {/* solar wings, front and back */}
      {[1, -1].map((s) => (
        <group key={s} position={[0, 0, s * 1.85]} rotation={[0.0, 0, 0]}>
          <mesh rotation={[0.9, 0, 0]}><boxGeometry args={[1.05, 0.03, 2.4]} /><meshStandardMaterial color="#1d2a66" metalness={0.6} roughness={0.3} emissive="#0b1340" emissiveIntensity={0.6} /></mesh>
        </group>
      ))}
      {/* x-band dish */}
      <mesh position={[0.2, 0.85, 0]} rotation={[0.5, 0, -0.35]}><sphereGeometry args={[0.46, 40, 20, 0, Math.PI * 2, 0, 0.8]} /><meshStandardMaterial color="#eceae4" side={THREE.DoubleSide} metalness={0.3} roughness={0.5} /></mesh>
      {/* Hall thruster */}
      <group position={[-0.86, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <mesh><cylinderGeometry args={[0.32, 0.36, 0.28, 48]} />{metal('#686e80')}</mesh>
        <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.22, 0.055, 16, 60]} /><meshStandardMaterial color={C.accent} emissive={C.accent} emissiveIntensity={plume * 1.8} /></mesh>
        {plume > 0 ? <mesh position={[0, 0.95 + 0.04 * Math.sin(f / 3), 0]}><coneGeometry args={[0.3, 1.6, 40, 1, true]} /><meshBasicMaterial color={C.accent} transparent opacity={0.22 * plume} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} depthWrite={false} /></mesh> : null}
      </group>
    </group>
    {/* helicopter capsule */}
    <mesh position={[-0.2, -0.0, 0]} rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[0.5, 0.55, 40]} />{metal('#d8d4cb', 0.55, 0.3)}</mesh>
  </group>
);

const SHOT: Record<Focus, {cam: [number, number, number]; to: [number, number, number]; look: [number, number, number]}> = {
  full: {cam: [4.5, 2.6, 8.6], to: [2.4, 1.7, 8.2], look: [0.9, 0, 0]},
  reactor: {cam: [6.6, 1.4, 3.6], to: [5.4, 1.0, 3.0], look: [3.2, 0, 0]},
  radiator: {cam: [0.2, 1.2, 5.6], to: [2.0, 0.8, 4.8], look: [1.2, 0.2, 0]},
  thruster: {cam: [-5.2, 1.1, 3.8], to: [-4.5, 0.7, 3.0], look: [-1.8, 0, 0]},
  capsule: {cam: [-0.6, 1.9, 5.0], to: [0.6, 1.4, 4.4], look: [-0.4, 0, 0]},
};

const Rig: React.FC<{focus: Focus; t: number; shift: number}> = ({focus, t, shift}) => {
  const camera = useThree((s: any) => s.camera);
  const sh = SHOT[focus]; const e = 1 - Math.pow(1 - Math.min(1, t), 2.2);
  camera.position.set(lerp(sh.cam[0], sh.to[0], e), lerp(sh.cam[1], sh.to[1], e), lerp(sh.cam[2], sh.to[2], e));
  camera.lookAt(...sh.look); (camera as THREE.PerspectiveCamera).setViewOffset(W, H, -shift, 0, W, H); camera.updateProjectionMatrix();
  return null;
};

export const Spacecraft: React.FC<{focus?: Focus; dur: number; lit?: number; plume?: number; shiftX?: number; scale?: number}> = ({focus = 'full', dur, lit = 1, plume = 0, shiftX = 0, scale = 1}) => {
  const f = useCurrentFrame(); const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{transform: `scale(${scale})`}}>
      <ThreeCanvas width={width} height={height} camera={{fov: 36, position: SHOT[focus].cam}}>
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 6, 5]} intensity={2.4} color="#fff1df" />
        <directionalLight position={[-6, -2, 3]} intensity={0.7} color="#8fb8ff" />
        <directionalLight position={[-3, 3, -6]} intensity={1.8} color={C.accent} />
        <Rig focus={focus} t={f / Math.max(1, dur)} shift={shiftX} />
        <group rotation={[0.04 * Math.sin(f / 80), 0.05 * Math.sin(f / 110), 0.02]} position={[0, 0.03 * Math.sin(f / 40), 0]}>
          <Craft f={f} focus={focus} lit={lit} plume={plume} />
        </group>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
