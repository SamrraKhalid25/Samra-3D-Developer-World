import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { worldState } from '../lib/state';
import { softGlowTexture } from '../lib/textures';

export function LightingFX() {
  const roomFill = useRef<THREE.PointLight>(null);
  const purpleLight = useRef<THREE.PointLight>(null);
  const blueLight = useRef<THREE.PointLight>(null);
  const beamMats = useRef<THREE.MeshBasicMaterial[]>([]);
  const glow = softGlowTexture();

  useFrame((state) => {
    const L = worldState.layers;
    const t = state.clock.elapsedTime;
    if (roomFill.current) roomFill.current.intensity = 0.15 + L.roomLight * 1.1;
    if (purpleLight.current) purpleLight.current.intensity = 0.2 + L.roomLight * 1.5 + L.endingFx * 1.2;
    if (blueLight.current) blueLight.current.intensity = 0.1 + L.monitorLight * 1.15;
    beamMats.current.forEach((m, i) => {
      m.opacity = L.roomLight * (0.06 + (worldState.reducedMotion ? 0 : Math.sin(t * 0.5 + i * 1.7) * 0.012));
    });
  });

  return (
    <>
      <ambientLight intensity={0.16} color="#2c2a55" />
      <hemisphereLight args={['#5140a8', '#060814', 0.3]} />

      {/* Main soft-shadow key light above the desk */}
      <spotLight
        position={[0.5, 4.1, -0.6]}
        angle={0.72}
        penumbra={0.9}
        intensity={1.2}
        color="#c8b6ff"
        castShadow={false}
      />

      <pointLight ref={roomFill} position={[0, 3.2, 1]} color="#9B5CFF" distance={12} intensity={0.3} />
      <pointLight ref={purpleLight} position={[-2.6, 2.8, -3.2]} color="#9B5CFF" distance={9} intensity={0.4} />
      <pointLight ref={blueLight} position={[0.35, 1.8, -1.9]} color="#00C8FF" distance={6} intensity={0.3} />

      {/* Volumetric ceiling light shafts */}
      {[-2.9, 0.4, 3.2].map((z, i) => (
        <mesh key={i} position={[0, 2.1, z]}>
          <cylinderGeometry args={[2.2, 3.6, 4.2, 20, 1, true]} />
          <meshBasicMaterial
            ref={(m) => { if (m) beamMats.current[i] = m; }}
            color={i === 1 ? '#00C8FF' : '#9B5CFF'}
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Desk lamp volumetric cone */}
      <mesh position={[2.35, 1.04, -2.59]} rotation={[0.6, 0, 0]}>
        <coneGeometry args={[0.7, 1.15, 20, 1, true]} />
        <meshBasicMaterial color="#ffcf9e" transparent opacity={0.05} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* Soft floor glow pools */}
      <mesh position={[2.0, 0.008, -2.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.6, 2.6]} />
        <meshBasicMaterial map={glow} color="#9B5CFF" transparent opacity={0.22} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh position={[-1.6, 0.008, -2.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.2, 2.4]} />
        <meshBasicMaterial map={glow} color="#00C8FF" transparent opacity={0.14} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </>
  );
}
