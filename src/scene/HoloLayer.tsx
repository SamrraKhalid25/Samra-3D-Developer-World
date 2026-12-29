import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { worldState } from '../lib/state';
import { holoTexture, projectPanelTexture, softGlowTexture } from '../lib/textures';
import { PROJECTS } from '../data/content';

const skillScale = new THREE.Vector3();

function SkillNode({ angle, color, index }: { angle: number; color: string; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<THREE.Sprite>(null);
  const glow = useMemo(() => softGlowTexture(), []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const a = angle + (worldState.reducedMotion ? 0 : t * 0.22);
    ref.current.position.set(
      0.2 + Math.cos(a) * 2.7,
      2.15 + Math.sin(angle * 2) * 0.55 + (worldState.reducedMotion ? 0 : Math.sin(t * 0.9 + index) * 0.06),
      -1.8 + Math.sin(a) * 0.9,
    );
    const s = hovered ? 0.52 : 0.3;
    ref.current.scale.lerp(skillScale.set(s, s, 1), 0.15);
    (ref.current.material as THREE.SpriteMaterial).opacity = worldState.layers.skillOrbs * (hovered ? 0.95 : 0.65 + (worldState.reducedMotion ? 0 : Math.sin(t * 1.6 + index) * 0.2));
    if (hovered) document.body.style.cursor = 'pointer';
  });

  return (
    <sprite
      ref={ref}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = ''; }}
    >
      <spriteMaterial map={glow} color={color} transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
    </sprite>
  );
}

function ProjectPanel({
  x, y, z, ry, index,
}: {
  x: number; y: number; z: number; ry: number; index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const group = useRef<THREE.Group>(null);
  const panelMat = useRef<THREE.MeshBasicMaterial>(null);
  const frameMat = useRef<THREE.LineBasicMaterial>(null);
  const p = PROJECTS[index];
  const tex = useMemo(() => projectPanelTexture(p.index, p.title, p.category, p.accent), [p]);

  useFrame((state) => {
    const L = worldState.layers;
    const op = L.glassPanels;
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const hov = hovered ? 1 : 0;
    group.current.visible = op > 0.02;
    group.current.position.y = y + (1 - op) * 0.4 + hov * 0.1 + (worldState.reducedMotion ? 0 : Math.sin(t * 0.8 + index) * 0.04);
    group.current.position.z = z + (1 - op) * 0.6 + hov * 0.22;
    group.current.rotation.y = ry + hov * worldState.pointer.x * 0.18;
    group.current.rotation.x = -hov * worldState.pointer.y * 0.12;
    group.current.scale.setScalar((worldState.isMobile ? 0.72 : 1.12) + hov * 0.04);
    if (panelMat.current) panelMat.current.opacity = op * (0.72 + hov * 0.25);
    if (frameMat.current) frameMat.current.opacity = op * (0.85 + hov * 0.15);
    if (hovered) document.body.style.cursor = 'pointer';
  });

  const borderGeo = useMemo(() => {
    const pts = [
      new THREE.Vector3(-1.12, -0.74, 0.01),
      new THREE.Vector3(1.12, -0.74, 0.01),
      new THREE.Vector3(1.12, 0.74, 0.01),
      new THREE.Vector3(-1.12, 0.74, 0.01),
    ];
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  return (
    <group ref={group} position={[x, y, z]} rotation={[0, ry, 0]}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = ''; }}
      onClick={(e) => { e.stopPropagation(); if (p.links[0]) window.open(p.links[0].href, '_blank', 'noopener,noreferrer'); }}
    >
      <mesh>
        <planeGeometry args={[2.24, 1.48]} />
        <meshBasicMaterial ref={panelMat} map={tex} transparent opacity={0} side={THREE.DoubleSide} toneMapped={false} depthWrite={false} />
      </mesh>
      <lineLoop geometry={borderGeo}>
        <lineBasicMaterial ref={frameMat} color={p.accent} transparent opacity={0} />
      </lineLoop>
    </group>
  );
}

export function HoloLayer() {
  const aboutRef = useRef<THREE.MeshBasicMaterial>(null);
  const terminalBloomRef = useRef<THREE.MeshBasicMaterial>(null);
  const aboutTex = useMemo(() => holoTexture('ABOUT // SAMRA KHALID', '#9B5CFF', 'about'), []);
  const glow = useMemo(() => softGlowTexture(), []);

  const orbitColors = ['#00C8FF', '#9B5CFF', '#F4F4FF', '#7EA8FF'];

  useFrame((state) => {
    const L = worldState.layers;
    const t = state.clock.elapsedTime;
    if (aboutRef.current) aboutRef.current.opacity = L.aboutHolo * (0.85 + (worldState.reducedMotion ? 0 : Math.sin(t * 1.2) * 0.1));
    if (terminalBloomRef.current) terminalBloomRef.current.opacity = L.terminalScreen * (0.28 + (worldState.reducedMotion ? 0 : Math.sin(t * 1.3) * 0.05));
  });

  return (
    <>
      {/* Scene 02 — dedicated About holographic projection by the window */}
      <mesh position={[-3.5, 2.6, -4.6]} rotation={[0, 0.42, 0]}>
        <planeGeometry args={[2.5, 1.56]} />
        <meshBasicMaterial
          ref={aboutRef}
          map={aboutTex}
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>

      {/* Scene 03 — 16-node interactive skill constellation */}
      {Array.from({ length: 16 }, (_, i) => (
        <SkillNode
          key={i}
          index={i}
          angle={(i / 16) * Math.PI * 2}
          color={orbitColors[i % 4]}
        />
      ))}

      {/* Scene 04 — 3 floating glass project panels */}
      <ProjectPanel x={-3.05 * 1.18 + 0.05} y={2.32} z={-1.25} ry={0.32} index={0} />
      <ProjectPanel x={-0.05} y={2.52} z={-1.43} ry={0} index={1} />
      <ProjectPanel x={3.05 * 1.18 - 0.05} y={2.32} z={-1.25} ry={-0.32} index={2} />

      {/* Scene 05 — terminal bloom behind main monitor */}
      <mesh position={[0.35, 1.68, -2.73]}>
        <planeGeometry args={[3.4, 2.2]} />
        <meshBasicMaterial ref={terminalBloomRef} map={glow} color="#9B5CFF" transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </>
  );
}
