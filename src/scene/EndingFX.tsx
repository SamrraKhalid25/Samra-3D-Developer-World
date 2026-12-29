import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { worldState } from '../lib/state';
import { codeRainTexture, holoTexture, softGlowTexture } from '../lib/textures';

export function EndingFX() {
  const root = useRef<THREE.Group>(null);
  const nebulaRef = useRef<THREE.MeshBasicMaterial>(null);
  const cyanRef = useRef<THREE.MeshBasicMaterial>(null);
  const rainRef = useRef<THREE.MeshBasicMaterial>(null);
  const rainMesh = useRef<THREE.Mesh>(null);
  const halos = useRef<THREE.Mesh[]>([]);
  const streaks = useRef<THREE.Mesh[]>([]);
  const orbs = useRef<THREE.Sprite[]>([]);
  const cards = useRef<THREE.Mesh[]>([]);
  const bokehRef = useRef<THREE.Points>(null);

  const glow = useMemo(() => softGlowTexture(), []);
  const rainTex = useMemo(() => codeRainTexture(), []);
  const cardTextures = useMemo(() => [
    holoTexture('STATUS // ONLINE', '#7ef7c0', 'wave'),
    holoTexture('STACK // 2026', '#00C8FF', 'bars'),
    holoTexture('UPLINK // READY', '#9B5CFF', 'wave'),
  ], []);

  const bokehGeo = useMemo(() => {
    const n = 90;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = (Math.sin(i * 21.7) * 0.5) * 9.5;
      arr[i * 3 + 1] = (Math.cos(i * 13.3) * 0.5) * 5.5;
      arr[i * 3 + 2] = (Math.sin(i * 7.9) * 0.5) * 2.4;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);

  useFrame((state) => {
    const op = worldState.layers.endingFx;
    const t = state.clock.elapsedTime;
    const rm = worldState.reducedMotion;
    if (root.current) root.current.visible = op > 0.02;
    if (nebulaRef.current) nebulaRef.current.opacity = op * (0.32 + (rm ? 0 : Math.sin(t * 0.8) * 0.05));
    if (cyanRef.current) cyanRef.current.opacity = op * 0.24;
    if (rainRef.current) rainRef.current.opacity = op * 0.18;
    if (rainMesh.current && !rm) rainMesh.current.position.y = Math.sin(t * 0.25) * 0.18;
    halos.current.forEach((h, i) => {
      const m = h.material as THREE.MeshBasicMaterial;
      m.opacity = op * (0.32 - i * 0.06);
      if (!rm) h.rotation.z = t * (i % 2 ? -0.12 : 0.09) + i * 0.5;
    });
    streaks.current.forEach((s) => {
      const m = s.material as THREE.MeshBasicMaterial;
      m.opacity = op * (0.22 + (rm ? 0 : Math.max(0, Math.sin(t * 1.5 + s.userData.phase)) * 0.45));
      if (!rm) {
        s.position.x -= s.userData.speed * 0.016;
        if (s.position.x < -5.5) s.position.x = 5.5;
      }
    });
    orbs.current.forEach((o, i) => {
      const a = (rm ? i * 2.1 : t * 0.35 + i * 2.1);
      o.position.set(Math.cos(a) * (1.55 + i * 0.18), Math.sin(a * 1.3) * 0.55, 0.6 + Math.sin(a) * 0.35);
      (o.material as THREE.SpriteMaterial).opacity = op * 0.55;
    });
    cards.current.forEach((c, i) => {
      const m = c.material as THREE.MeshBasicMaterial;
      m.opacity = op * (0.62 + (rm ? 0 : Math.sin(t * 1.1 + i * 2) * 0.12));
      if (!rm) c.position.y = c.userData.baseY + Math.sin(t * 0.7 + i * 2) * 0.055;
    });
    if (bokehRef.current) {
      const m = bokehRef.current.material as THREE.PointsMaterial;
      m.opacity = op * 0.55;
      if (!rm) {
        bokehRef.current.rotation.z = t * 0.012;
        bokehRef.current.position.y = Math.sin(t * 0.32) * 0.12;
      }
    }
  });

  return (
    <group ref={root} position={[0.35, 1.68, -2.9]} visible={false}>
      <mesh position={[0, 0, -0.35]}>
        <planeGeometry args={[6.5, 4.4]} />
        <meshBasicMaterial ref={nebulaRef} map={glow} color="#7c4dff" transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh position={[-1.4, 0.7, -0.3]}>
        <planeGeometry args={[4.6, 3.2]} />
        <meshBasicMaterial ref={cyanRef} map={glow} color="#00C8FF" transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh ref={rainMesh} position={[0, 0, -0.15]}>
        <planeGeometry args={[5.6, 3.8]} />
        <meshBasicMaterial ref={rainRef} map={rainTex} transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {[0xb18cff, 0x00C8FF, 0xFF8A72].map((c, i) => (
        <mesh key={i} ref={(m) => { if (m) halos.current[i] = m; }} rotation={[0, 0, i * 0.5]}>
          <torusGeometry args={[1.65 + i * 0.32, 0.012, 6, 48]} />
          <meshBasicMaterial color={c} transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}

      {Array.from({ length: 16 }, (_, i) => (
        <mesh
          key={i}
          ref={(m) => { if (m) streaks.current[i] = m; }}
          position={[(Math.sin(i * 27.3) * 0.5) * 7, 0.65 + (i / 16) * 2.35, -0.05 - (i % 3) * 0.08]}
          userData={{ speed: 0.7 + (i % 5) * 0.28, phase: i }}
        >
          <planeGeometry args={[0.5 + (i % 4) * 0.32, 0.012]} />
          <meshBasicMaterial
            color={i % 3 === 0 ? '#00C8FF' : i % 3 === 1 ? '#9B5CFF' : '#FF8A72'}
            transparent opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}

      <points ref={bokehRef} geometry={bokehGeo}>
        <pointsMaterial map={glow} color="#c4b5fd" size={0.14} transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} sizeAttenuation />
      </points>

      {[
        { pos: [-2.6, 0.5, 0.35], ry: 0.36 },
        { pos: [2.3, 0.37, 0.2], ry: -0.38 },
        { pos: [-2.95, -0.63, 0.85], ry: 0.44 },
      ].map((c, i) => (
        <mesh
          key={i}
          ref={(m) => { if (m) { cards.current[i] = m; m.userData.baseY = c.pos[1]; } }}
          position={c.pos as [number, number, number]}
          rotation={[0, c.ry, 0]}
        >
          <planeGeometry args={[1.18, 0.72]} />
          <meshBasicMaterial map={cardTextures[i]} transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
        </mesh>
      ))}

      {[0x00C8FF, 0x9B5CFF, 0xFF8A72].map((c, i) => (
        <sprite key={i} ref={(s) => { if (s) orbs.current[i] = s; }} scale={[0.42, 0.42, 1]}>
          <spriteMaterial map={glow} color={c} transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
        </sprite>
      ))}
    </group>
  );
}
