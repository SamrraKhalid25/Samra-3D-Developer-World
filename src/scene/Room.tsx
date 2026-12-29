import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { worldState } from '../lib/state';

function AcousticPanels() {
  const panels = useMemo(() => [0, 1, 2, 3, 4].map((i) => ({
    x: 2.4 + (i % 2) * 0.85,
    y: 1.1 + Math.floor(i / 2) * 1.05,
    z: -4.52,
  })), []);
  return (
    <>
      {panels.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]} castShadow>
          <boxGeometry args={[0.68, 0.88, 0.06]} />
          <meshStandardMaterial color="#11162d" roughness={0.85} metalness={0.1} />
        </mesh>
      ))}
    </>
  );
}

export function NightCity() {
  const group = useRef<THREE.Group>(null);
  const bldgRef = useRef<THREE.InstancedMesh>(null);
  const winRef = useRef<THREE.InstancedMesh>(null);

  const { buildings, windows } = useMemo(() => {
    const b: { x: number; z: number; w: number; h: number; d: number }[] = [];
    const w: { x: number; y: number; z: number; h: number; color: THREE.Color }[] = [];
    for (let i = 0; i < 34; i++) {
      const col = i % 9;
      const row = Math.floor(i / 9);
      const x = -16 + col * 4.1 + (Math.sin(i * 7.1) * 0.6);
      const z = -10 - row * 4.2 - (Math.cos(i * 3.7) * 1.2);
      const h = 3 + ((i * 17) % 11) * 0.85;
      const bw = 1.6 + (i % 3) * 0.55;
      const bd = 1.6 + ((i + 1) % 3) * 0.5;
      b.push({ x, z, w: bw, h, d: bd });
      const c = i % 3 === 0 ? new THREE.Color('#00C8FF') : i % 3 === 1 ? new THREE.Color('#9B5CFF') : new THREE.Color('#ffe1b8');
      for (let k = 0; k < 3; k++) {
        w.push({ x, y: 0.8 + k * (h / 3.4), z: z + bd / 2 + 0.02, h: 0.12 + (k % 2) * 0.08, color: c });
      }
    }
    return { buildings: b, windows: w };
  }, []);

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    if (bldgRef.current) {
      buildings.forEach((b, i) => {
        dummy.position.set(b.x, b.h / 2 - 0.4, b.z);
        dummy.scale.set(b.w, b.h, b.d);
        dummy.updateMatrix();
        bldgRef.current!.setMatrixAt(i, dummy.matrix);
      });
      bldgRef.current.instanceMatrix.needsUpdate = true;
    }
    if (winRef.current) {
      windows.forEach((w, i) => {
        dummy.position.set(w.x, w.y, w.z);
        dummy.scale.set(w.h * 4, 0.09, 0.02);
        dummy.updateMatrix();
        winRef.current!.setMatrixAt(i, dummy.matrix);
        winRef.current!.setColorAt(i, w.color);
      });
      winRef.current.instanceMatrix.needsUpdate = true;
      if (winRef.current.instanceColor) winRef.current.instanceColor.needsUpdate = true;
    }
  }, [buildings, windows]);

  useFrame(() => {
    if (group.current) {
      group.current.position.x = worldState.layers.cityShift;
      group.current.position.y = worldState.layers.cityLift;
    }
  });

  return (
    <group ref={group}>
      <instancedMesh ref={bldgRef} args={[undefined, undefined, buildings.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#0a1026" roughness={0.55} metalness={0.45} emissive="#11183a" emissiveIntensity={0.3} />
      </instancedMesh>
      <instancedMesh ref={winRef} args={[undefined, undefined, windows.length]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      {/* Distant horizon glow */}
      <mesh position={[-2, 3.5, -24]}>
        <planeGeometry args={[55, 18]} />
        <meshBasicMaterial color="#2c1a6e" transparent opacity={0.28} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}

export function RoomShell() {
  const roomLight = useRef<THREE.Group>(null);
  const roomRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const L = worldState.layers;
    if (roomRef.current) roomRef.current.visible = L.roomLight > 0.02;
    if (roomLight.current) {
      roomLight.current.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshBasicMaterial) {
          obj.material.opacity = L.roomLight * (obj.userData.baseOpacity ?? 0.8);
        }
      });
    }
  });

  return (
    <>
      <NightCity />
      <group ref={roomRef}>
        {/* Floor with realistic reflections */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, -1]}>
          <planeGeometry args={[14, 14]} />
          <meshStandardMaterial color="#080b18" roughness={0.22} metalness={0.72} />
        </mesh>

        {/* Walls */}
        <mesh position={[0, 2.2, -4.7]} receiveShadow>
          <boxGeometry args={[12, 4.4, 0.16]} />
          <meshStandardMaterial color="#0b0f20" roughness={0.82} metalness={0.12} />
        </mesh>
        <mesh position={[-5.4, 2.2, -1]} receiveShadow>
          <boxGeometry args={[0.16, 4.4, 10]} />
          <meshStandardMaterial color="#0a0e1f" roughness={0.78} metalness={0.14} />
        </mesh>
        <mesh position={[5.4, 2.2, -1]} receiveShadow>
          <boxGeometry args={[0.16, 4.4, 10]} />
          <meshStandardMaterial color="#0a0e1f" roughness={0.78} metalness={0.14} />
        </mesh>
        <mesh position={[0, 4.35, -1]}>
          <boxGeometry args={[12, 0.14, 10]} />
          <meshStandardMaterial color="#070a16" roughness={0.9} />
        </mesh>

        {/* Large glass window overlooking the night city */}
        <group position={[-2.35, 2.35, -4.58]}>
          <mesh>
            <planeGeometry args={[4.8, 3.3]} />
            <meshPhysicalMaterial
              color="#0d1b38"
              transparent
              opacity={0.14}
              roughness={0.05}
              metalness={0.15}
              transmission={0.2}
              depthWrite={false}
            />
          </mesh>
          {[-2.42, -0.8, 0.8, 2.42].map((x, i) => (
            <mesh key={i} position={[x, 0, 0.03]}>
              <boxGeometry args={[0.07, 3.4, 0.08]} />
              <meshStandardMaterial color="#151c36" metalness={0.8} roughness={0.25} />
            </mesh>
          ))}
          {[-1.68, 0, 1.68].map((y, i) => (
            <mesh key={i} position={[0, y, 0.03]}>
              <boxGeometry args={[4.9, 0.07, 0.08]} />
              <meshStandardMaterial color="#151c36" metalness={0.8} roughness={0.25} />
            </mesh>
          ))}
        </group>

        <AcousticPanels />

        {/* Ceiling LED strips */}
        <group ref={roomLight}>
          {[-2.9, 0.4, 3.2].map((z, i) => (
            <mesh key={i} position={[0, 4.24, z]}>
              <boxGeometry args={[8.5, 0.035, 0.09]} />
              <meshBasicMaterial color={i === 1 ? '#00C8FF' : '#9B5CFF'} transparent opacity={0.8} toneMapped={false} />
            </mesh>
          ))}
          <mesh position={[-5.28, 2.2, -1.5]}>
            <planeGeometry args={[5.5, 0.035]} />
            <meshBasicMaterial color="#9B5CFF" transparent opacity={0.85} toneMapped={false} />
          </mesh>
        </group>
      </group>
    </>
  );
}
