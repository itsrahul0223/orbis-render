import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';

// ===== Lumina 3D-lite kit. Procedural models only (no external assets = no licence risk).
// Renders on GitHub runners without a GPU: low poly, no shadows, 1 key + 1 ambient light.

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const k = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});

// Skin block: epidermis (wavy top) / dermis / fat. `thick` 0..1 = acanthosis (thicker, folded, darker top layer).
const SkinBlock: React.FC<{thick: number; dark: number}> = ({thick, dark}) => {
  const top = useMemo(() => new THREE.PlaneGeometry(4, 4, 80, 80), []);
  const geo = useMemo(() => {
    const g = top.clone();
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      const ridge = Math.sin(x * 7) * 0.5 + Math.sin(x * 13 + y * 3) * 0.25 + Math.cos(y * 9) * 0.25;
      p.setZ(i, ridge * (0.02 + 0.16 * thick));
    }
    g.computeVertexNormals();
    return g;
  }, [top, thick]);
  const epiH = 0.18 + 0.32 * thick;
  const epiCol = new THREE.Color('#d9a982').lerp(new THREE.Color('#5a3a26'), dark);
  return (
    <group rotation={[-Math.PI / 2, 0, 0]}>
      {/* fat */}
      <mesh position={[0, 0, -1.25]}><boxGeometry args={[4, 4, 1.0]} /><meshStandardMaterial color="#f2d27a" roughness={0.8} /></mesh>
      {/* dermis */}
      <mesh position={[0, 0, -0.45]}><boxGeometry args={[4, 4, 0.6]} /><meshStandardMaterial color="#e58f8f" roughness={0.7} /></mesh>
      {/* epidermis */}
      <mesh position={[0, 0, -0.15 + epiH / 2 - 0.09]}><boxGeometry args={[4, 4, epiH]} /><meshStandardMaterial color={epiCol} roughness={0.6} /></mesh>
      {/* folded surface */}
      <mesh geometry={geo} position={[0, 0, -0.15 + epiH - 0.09]}><meshStandardMaterial color={epiCol} roughness={0.9 - 0.4 * thick} side={THREE.DoubleSide} /></mesh>
    </group>
  );
};

// Insulin particles raining into the block. `n` 0..1 = how many (more insulin = more growth signal).
const Insulin: React.FC<{n: number; t: number}> = ({n, t}) => {
  const pts = useMemo(() => Array.from({length: 60}, (_, i) => ({x: ((i * 37) % 40) / 10 - 2, z: ((i * 53) % 40) / 10 - 2, o: (i * 0.137) % 1})), []);
  return (
    <group>
      {pts.slice(0, Math.round(60 * n)).map((p, i) => {
        const y = 2.4 - ((t * 0.6 + p.o) % 1) * 2.4;
        return <mesh key={i} position={[p.x, y, p.z]}><sphereGeometry args={[0.06, 10, 10]} /><meshStandardMaterial color="#5ad1c7" emissive="#5ad1c7" emissiveIntensity={0.8} /></mesh>;
      })}
    </group>
  );
};

// Full-frame 3D stage on the Lumina charcoal void.
export const SkinScene: React.FC<{from?: number; thickAt?: [number, number]; insulinAt?: [number, number]; spin?: number}> = ({from = 0, thickAt = [2, 6], insulinAt = [1, 3], spin = 0.25}) => {
  const f = useCurrentFrame() - from;
  const {width, height, fps} = useVideoConfig();
  const t = f / fps;
  const thick = k(t, thickAt[0], thickAt[1]);
  const ins = k(t, insulinAt[0], insulinAt[1]);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #1a1c22 0%, #0b0c0f 70%)'}}>
      <ThreeCanvas linear width={width} height={height} camera={{position: [0, 3.2, 6.2], fov: 38}}>
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 6, 4]} intensity={1.6} />
        <group rotation={[0.15, t * spin, 0]} position={[0, -0.6, 0]}>
          <SkinBlock thick={thick} dark={thick * 0.85} />
          <Insulin n={ins} t={t} />
        </group>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

// Whole-video 3D stage driven by global time. thick/dark/ins/cam are functions of seconds (0..1).
// cam: 0 = close top view of the surface, 1 = pulled-back side view showing all layers.
export const SkinStage: React.FC<{thick: (t: number) => number; dark: (t: number) => number; ins: (t: number) => number; cam: (t: number) => number; dim?: (t: number) => number; spin?: number}> = ({thick, dark, ins, cam, dim = () => 0, spin = 0.12}) => {
  const f = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  const t = f / fps;
  const c = cam(t);
  const pos: [number, number, number] = [0, 4.6 - 2.2 * c, 2.4 + 6.4 * c];
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #1a1c22 0%, #0b0c0f 70%)'}}>
      <ThreeCanvas linear width={width} height={height} camera={{position: pos, fov: 40}}>
        <CamLook pos={pos} y={-0.4} />
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 6, 4]} intensity={1.6} />
        <group rotation={[0, 0.5 * c + t * spin * c, 0]} position={[0, -0.4, 0]}>
          <SkinBlock thick={thick(t)} dark={dark(t)} />
          <Insulin n={ins(t)} t={t} />
        </group>
      </ThreeCanvas>
      <AbsoluteFill style={{background: '#0b0c0f', opacity: dim(t)}} />
    </AbsoluteFill>
  );
};

// Re-aim the camera every frame (camera position comes from props).
const CamLook: React.FC<{pos: [number, number, number]; y: number}> = ({pos, y}) => {
  const {camera} = useThree();
  camera.position.set(pos[0], pos[1], pos[2]);
  camera.lookAt(0, y, 0);
  return null;
};
