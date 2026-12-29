import { useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { worldState } from '../lib/state';
import { CameraRig } from './CameraRig';
import { DigitalVoid } from './DigitalVoid';
import { RoomShell } from './Room';
import { DeskSetup } from './DeskSetup';
import { LightingFX } from './LightingFX';
import { HoloLayer } from './HoloLayer';
import { EndingFX } from './EndingFX';

// HUD/scroll run at full display rate; 3D renders at a capped 30 FPS to stay smooth on integrated GPUs.
function FrameGovernor() {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    let last = 0;
    let settle = 0;
    const tick = () => {
      const now = performance.now();
      if (worldState.reducedMotion) {
        if (settle > 0) { settle--; invalidate(); }
        return;
      }
      if (now - last >= 32) {
        last = now;
        invalidate();
      }
    };
    const onScroll = () => { settle = 6; invalidate(); };
    gsap.ticker.add(tick);
    window.addEventListener('scroll', onScroll, { passive: true });
    invalidate();
    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('scroll', onScroll);
    };
  }, [invalidate]);
  return null;
}

export function World() {
  const mobile = worldState.isMobile;
  return (
    <Canvas
      frameloop="demand"
      shadows={false}
      dpr={1}
      gl={{ antialias: false, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping }}
      camera={{ position: [1.8, 2.6, 10.6], fov: 58, near: 0.1, far: 80 }}
      className="!absolute inset-0 !h-full !w-full"
    >
      <color attach="background" args={['#050609']} />
      <fogExp2 attach="fog" args={['#080B18', 0.036]} />
      <FrameGovernor />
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
