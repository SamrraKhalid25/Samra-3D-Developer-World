import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { worldState } from '../lib/state';
import { CameraRig } from './CameraRig';
import { DigitalVoid } from './DigitalVoid';
import { RoomShell } from './Room';
import { DeskSetup } from './DeskSetup';
import { LightingFX } from './LightingFX';
import { HoloLayer } from './HoloLayer';
import { EndingFX } from './EndingFX';

const CANVAS_DPR: [number, number] = [1, 1.3];

export function World() {
  const mobile = worldState.isMobile;
  return (
    <Canvas
      shadows={false}
      dpr={CANVAS_DPR}
      gl={{ antialias: !mobile, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping }}
      camera={{ position: [1.8, 2.6, 10.6], fov: 58, near: 0.1, far: 80 }}
      className="!absolute inset-0 !h-full !w-full"
    >
      <color attach="background" args={['#050609']} />
      <fogExp2 attach="fog" args={['#080B18', 0.036]} />
      <CameraRig />
      <LightingFX />
      <DigitalVoid />
      <RoomShell />
      <DeskSetup />
      <HoloLayer />
      <EndingFX />
    </Canvas>
  );
}
