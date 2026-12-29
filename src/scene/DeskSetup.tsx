import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { worldState } from '../lib/state';
import { codeScreenTexture, neonSignTexture, softGlowTexture, terminalScreenTexture } from '../lib/textures';

function Monitor({
  x, y, z, w, h, ry = 0, tex, terminalTex,
}: {
  x: number; y: number; z: number; w: number; h: number; ry?: number;
  tex: THREE.CanvasTexture; terminalTex?: THREE.CanvasTexture;
}) {
  const emissiveRef = useRef<THREE.MeshBasicMaterial>(null);
  const termRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(() => {
    const L = worldState.layers;
    if (emissiveRef.current) emissiveRef.current.opacity = 0.15 + L.monitorLight * 0.85;
    if (termRef.current) termRef.current.opacity = L.terminalScreen;
  });

  return (
    <group position={[x, y, z]} rotation={[0, ry, 0]}>
      {/* Stand */}
      <mesh position={[0, -h / 2 - 0.12, -0.04]} castShadow>
        <boxGeometry args={[0.08, 0.26, 0.07]} />
        <meshStandardMaterial color="#1a1f35" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, -h / 2 - 0.25, 0]} castShadow>
        <boxGeometry args={[0.62, 0.025, 0.42]} />
        <meshStandardMaterial color="#14182b" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* Bezel & chassis */}
      <mesh castShadow>
        <boxGeometry args={[w + 0.08, h + 0.08, 0.06]} />
        <meshStandardMaterial color="#0d1020" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Screen */}
      <mesh position={[0, 0, 0.034]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial ref={emissiveRef} map={tex} transparent opacity={0.4} toneMapped={false} />
      </mesh>
      {terminalTex && (
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[w, h]} />
          <meshBasicMaterial ref={termRef} map={terminalTex} transparent opacity={0} toneMapped={false} depthWrite={false} />
        </mesh>
      )}
      {/* Under-monitor LED bias */}
      <mesh position={[0, -h / 2 - 0.01, 0.05]}>
        <planeGeometry args={[w * 0.8, 0.025]} />
        <meshBasicMaterial color="#9B5CFF" transparent opacity={0.75} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
    </group>
  );
}

function RGBTower() {
  const fans = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (fans.current && !worldState.reducedMotion) fans.current.rotation.z = state.clock.elapsedTime * 0.45;
  });
  return (
    <group position={[2.05, 0, -2.4]}>
      <mesh position={[0, 0.36, 0]} castShadow>
        <boxGeometry args={[0.54, 0.72, 0.66]} />
        <meshStandardMaterial color="#0d1022" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0.275, 0.36, 0]}>
        <planeGeometry args={[0.62, 0.68]} />
        <meshStandardMaterial color="#1b2350" transparent opacity={0.28} roughness={0.05} metalness={0.6} depthWrite={false} />
      </mesh>
      {[-0.2, 0.05, 0.3].map((y, i) => (
        <group key={i} position={[0.29, y + 0.16, 0]} rotation={[0, Math.PI / 2, 0]}>
          <mesh>
            <torusGeometry args={[0.095, 0.014, 8, 24]} />
            <meshBasicMaterial color={i === 1 ? '#00C8FF' : '#9B5CFF'} toneMapped={false} />
          </mesh>
          <group ref={i === 1 ? fans : undefined}>
            <mesh rotation={[0, 0, 0.4]}><boxGeometry args={[0.16, 0.02, 0.01]} /><meshBasicMaterial color="#6d4aff" /></mesh>
            <mesh rotation={[0, 0, 1.4]}><boxGeometry args={[0.16, 0.02, 0.01]} /><meshBasicMaterial color="#6d4aff" /></mesh>
          </group>
        </group>
      ))}
      <mesh position={[0.1, 0.72, 0]}>
        <boxGeometry args={[0.02, 0.02, 0.6]} />
        <meshBasicMaterial color="#9B5CFF" toneMapped={false} />
      </mesh>
    </group>
  );
}

function Keyboard() {
  const keys = useRef<THREE.InstancedMesh>(null);
  const keyPositions = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 15; c++) arr.push([(c - 7) * 0.09, 0.045, (r - 1.5) * 0.09]);
    }
    return arr;
  }, []);
  useLayoutEffect(() => {
    const d = new THREE.Object3D();
    keyPositions.forEach((p, i) => {
      d.position.set(...p);
      d.updateMatrix();
      keys.current?.setMatrixAt(i, d.matrix);
    });
    if (keys.current) keys.current.instanceMatrix.needsUpdate = true;
  }, [keyPositions]);
  return (
    <group position={[0.2, 0.76, -1.45]} rotation={[-0.06, 0, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.44, 0.045, 0.46]} />
        <meshStandardMaterial color="#0e1224" metalness={0.55} roughness={0.35} />
      </mesh>
      <instancedMesh ref={keys} args={[undefined, undefined, keyPositions.length]}>
        <boxGeometry args={[0.078, 0.026, 0.072]} />
        <meshStandardMaterial color="#242a48" roughness={0.45} metalness={0.35} emissive="#2a1d5c" emissiveIntensity={0.35} />
      </instancedMesh>
      <mesh position={[0, -0.025, 0.235]}>
        <boxGeometry args={[1.44, 0.012, 0.02]} />
        <meshBasicMaterial color="#9B5CFF" toneMapped={false} />
      </mesh>
    </group>
  );
}

export function DeskSetup() {
  const codeTex = useMemo(() => codeScreenTexture('src/workspace/scene.ts — Samra Khalid', '#9B5CFF', 3), []);
  const sideTex = useMemo(() => codeScreenTexture('src/skills/toolkit.ts', '#00C8FF', 7), []);
  const terminalTex = useMemo(() => terminalScreenTexture(), []);
  const signTex = useMemo(() => neonSignTexture('SAMRA // DEV STUDIO'), []);
  const glow = useMemo(() => softGlowTexture(), []);
  const glowRef = useRef<THREE.MeshBasicMaterial>(null);
  const deskGlowRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(() => {
    const L = worldState.layers;
    if (glowRef.current) glowRef.current.opacity = L.roomLight * 0.7;
    if (deskGlowRef.current) deskGlowRef.current.opacity = 0.2 + L.monitorLight * 0.45;
  });

  return (
    <group>
      {/* Premium black wooden desk */}
      <mesh position={[0, 0.75, -1.95]} castShadow receiveShadow>
        <boxGeometry args={[4.4, 0.09, 1.65]} />
        <meshStandardMaterial color="#0a0c14" roughness={0.28} metalness={0.25} />
      </mesh>
      {[-1.9, 1.9].map((x, i) => (
        <mesh key={i} position={[x, 0.36, -1.95]} castShadow>
          <boxGeometry args={[0.1, 0.72, 1.4]} />
          <meshStandardMaterial color="#121624" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
      {/* Under-desk neon strip */}
      <mesh position={[0, 0.7, -1.12]}>
        <boxGeometry args={[4.2, 0.02, 0.02]} />
        <meshBasicMaterial color="#9B5CFF" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.01, -1.95]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.5, 2.6]} />
        <meshBasicMaterial ref={deskGlowRef} map={glow} color="#9B5CFF" transparent opacity={0.3} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* Dual ultra-wide monitors */}
      <Monitor x={0.35} y={1.68} z={-2.65} w={2.25} h={1.28} tex={codeTex} terminalTex={terminalTex} />
      <Monitor x={-1.85} y={1.63} z={-2.35} w={1.65} h={0.98} ry={0.28} tex={sideTex} />

      {/* Ergonomic chair */}
      <group position={[-0.4, 0, 0.35]} rotation={[0, 0.12, 0]}>
        <mesh position={[0, 0.52, 0]} castShadow>
          <boxGeometry args={[0.95, 0.12, 0.95]} />
          <meshStandardMaterial color="#121626" roughness={0.6} metalness={0.2} />
        </mesh>
        <mesh position={[0, 1.15, 0.44]} rotation={[-0.12, 0, 0]} castShadow>
          <boxGeometry args={[0.9, 1.2, 0.13]} />
          <meshStandardMaterial color="#151a2e" roughness={0.55} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.27, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.08, 0.5, 12]} />
          <meshStandardMaterial color="#1c2238" metalness={0.8} roughness={0.25} />
        </mesh>
        {[-0.42, 0.42].map((x, i) => (
          <mesh key={i} position={[x, 0.78, 0.2]} rotation={[0, 0, i ? 0.15 : -0.15]} castShadow>
            <boxGeometry args={[0.1, 0.07, 0.6]} />
            <meshStandardMaterial color="#1c2238" metalness={0.7} roughness={0.3} />
          </mesh>
        ))}
        <mesh position={[0, 0.08, 0]} castShadow>
          <cylinderGeometry args={[0.48, 0.52, 0.06, 5]} />
          <meshStandardMaterial color="#151a2e" metalness={0.5} roughness={0.4} />
        </mesh>
      </group>

      <Keyboard />

      {/* Gaming mouse + pad */}
      <mesh position={[1.22, 0.765, -1.45]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.46, 0.4]} />
        <meshStandardMaterial color="#0c1020" roughness={0.7} />
      </mesh>
      <mesh position={[1.22, 0.79, -1.45]} scale={[0.065, 0.035, 0.11]} castShadow>
        <sphereGeometry args={[1, 14, 10]} />
        <meshStandardMaterial color="#1b223c" metalness={0.45} roughness={0.3} emissive="#9B5CFF" emissiveIntensity={0.35} />
      </mesh>

      {/* Coffee mug */}
      <mesh position={[1.78, 0.86, -1.48]} castShadow>
        <cylinderGeometry args={[0.075, 0.065, 0.15, 16]} />
        <meshStandardMaterial color="#e8e4f4" roughness={0.35} metalness={0.1} />
      </mesh>
      <mesh position={[1.78, 0.935, -1.48]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.065, 16]} />
        <meshStandardMaterial color="#2a1812" roughness={0.3} />
      </mesh>

      {/* Stack of books */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[-2.35, 0.82 + i * 0.055, -1.55]} rotation={[0, i * 0.1, 0]} castShadow>
          <boxGeometry args={[0.42, 0.05, 0.3]} />
          <meshStandardMaterial color={i === 1 ? '#3a245e' : i === 0 ? '#14203c' : '#22284a'} roughness={0.7} />
        </mesh>
      ))}

      {/* Headphones on stand */}
      <group position={[-2.5, 0.8, -2.25]}>
        <mesh position={[0, 0.16, 0]}><cylinderGeometry args={[0.02, 0.05, 0.32, 10]} /><meshStandardMaterial color="#1c2238" metalness={0.7} roughness={0.3} /></mesh>
        <mesh position={[0, 0.34, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.14, 0.022, 8, 24, Math.PI]} />
          <meshStandardMaterial color="#222a48" metalness={0.5} roughness={0.4} />
        </mesh>
        {[-0.14, 0.14].map((x, i) => (
          <mesh key={i} position={[x, 0.3, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.06, 12]} />
            <meshStandardMaterial color="#121626" roughness={0.5} emissive="#9B5CFF" emissiveIntensity={0.25} />
          </mesh>
        ))}
      </group>

      {/* Desk lamp with warm cone */}
      <group position={[2.35, 0.8, -2.35]}>
        <mesh position={[0, 0.02, 0]}><cylinderGeometry args={[0.12, 0.13, 0.03, 16]} /><meshStandardMaterial color="#1b2036" metalness={0.8} roughness={0.25} /></mesh>
        <mesh position={[0, 0.28, -0.08]} rotation={[0.18, 0, 0]}><cylinderGeometry args={[0.016, 0.016, 0.55, 8]} /><meshStandardMaterial color="#1b2036" metalness={0.8} roughness={0.25} /></mesh>
        <mesh position={[0, 0.56, -0.24]} rotation={[0.6, 0, 0]}>
          <coneGeometry args={[0.13, 0.18, 16, 1, true]} />
          <meshStandardMaterial color="#252c4a" metalness={0.7} roughness={0.3} side={THREE.DoubleSide} />
        </mesh>
        <pointLight position={[0, 0.48, -0.24]} color="#ffd2a8" intensity={1.6} distance={3.2} />
      </group>

      {/* Potted plant */}
      <group position={[3.0, 0, -3.8]}>
        <mesh position={[0, 0.22, 0]} castShadow><cylinderGeometry args={[0.16, 0.12, 0.44, 12]} /><meshStandardMaterial color="#1b2238" roughness={0.6} /></mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[Math.cos(i * 1.3) * 0.12, 0.62 + (i % 2) * 0.18, Math.sin(i * 1.3) * 0.12]} rotation={[0.3, i, 0.3]}>
            <coneGeometry args={[0.09, 0.5, 6]} />
            <meshStandardMaterial color="#1d5b48" roughness={0.7} emissive="#0d3328" emissiveIntensity={0.4} />
          </mesh>
        ))}
      </group>

      {/* Neon wall sign */}
      <mesh position={[2.35, 3.1, -4.56]}>
        <planeGeometry args={[3.4, 0.64]} />
        <meshBasicMaterial ref={glowRef} map={signTex} transparent opacity={0.7} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>

      <RGBTower />
    </group>
  );
}
