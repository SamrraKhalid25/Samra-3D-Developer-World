import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { worldState } from '../lib/state';
import { glyphTexture, softGlowTexture } from '../lib/textures';

const GLYPHS = '{}[]<>;=/&01';
const GLYPH_COLORS = ['#9B5CFF', '#00C8FF', '#F4F4FF'];

export function DigitalVoid() {
  const portalRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const glyphGroup = useRef<THREE.Group>(null);
  const gridRef = useRef<THREE.GridHelper>(null);
  const glow = useMemo(() => softGlowTexture(), []);

  const glyphs = useMemo(() => Array.from({ length: 34 }, (_, i) => {
    const ch = GLYPHS[i % GLYPHS.length];
    const color = GLYPH_COLORS[i % 3];
    return {
      tex: glyphTexture(ch, color),
      pos: [(Math.sin(i * 12.7) * 0.5) * 14, ((i * 37) % 70) / 10 - 0.5, 6 + ((i * 19) % 120) / 10] as [number, number, number],
      scale: 0.28 + (i % 5) * 0.07,
      baseY: ((i * 37) % 70) / 10 - 0.5,
      speed: 0.12 + (i % 4) * 0.05,
    };
  }), []);

  const particles = useMemo(() => {
    const positions = new Float32Array(3 * 3 * 220);
    for (let l = 0; l < 3; l++) {
      for (let i = 0; i < 220; i++) {
        const idx = (l * 220 + i) * 3;
        positions[idx] = (Math.random() - 0.5) * (16 + l * 5);
        positions[idx + 1] = (Math.random() - 0.5) * (10 + l * 3);
        positions[idx + 2] = 4 + l * 4 + (Math.random() - 0.5) * 6;
      }
    }
    return positions;
  }, []);

  const pointGeos = useMemo(() => [0, 1, 2].map((l) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(particles.slice(l * 220 * 3, (l + 1) * 220 * 3), 3));
    return geo;
  }), [particles]);

  useFrame((state) => {
    const { layers: L, reducedMotion, cam } = worldState;
    const t = state.clock.elapsedTime;
    if (portalRef.current) {
      portalRef.current.visible = L.portal > 0.02 && cam.z > 5.6;
      portalRef.current.position.z = 9 - L.cityShift * 1.2;
    }
    if (outerRef.current) {
      const m = outerRef.current.material as THREE.MeshBasicMaterial;
      m.opacity = L.portal * 0.85;
      if (!reducedMotion) outerRef.current.rotation.z = t * 0.18;
    }
    if (innerRef.current) {
      const m = innerRef.current.material as THREE.MeshBasicMaterial;
      m.opacity = L.portal * 0.65;
      if (!reducedMotion) innerRef.current.rotation.z = -t * 0.26;
    }
    if (glyphGroup.current) {
      glyphGroup.current.visible = L.voidGlyphs > 0.02;
      glyphGroup.current.children.forEach((child, i) => {
        const g = glyphs[i];
        const m = (child as THREE.Sprite).material as THREE.SpriteMaterial;
        m.opacity = L.voidGlyphs * (0.45 + (reducedMotion ? 0 : Math.sin(t * 0.9 + i) * 0.25));
        if (!reducedMotion) child.position.y = g.baseY + Math.sin(t * g.speed + i) * 0.22;
      });
    }
    if (gridRef.current) {
      const m = gridRef.current.material as THREE.Material;
      m.opacity = Math.max(0, L.portal * 0.28);
      gridRef.current.visible = m.opacity > 0.01;
    }
  });

  return (
    <group>
      <gridHelper
        ref={gridRef}
        args={[60, 40, '#9B5CFF', '#3b2878']}
        position={[0, -0.9, 8]}
        rotation={[0, 0, 0]}
      />

      {/* Parallax particle layers at independent depths */}
      {pointGeos.map((geo, l) => (
        <points key={l} geometry={geo}>
          <pointsMaterial
            map={glow}
            color={l === 1 ? '#00C8FF' : '#9B5CFF'}
            size={0.07 + l * 0.03}
            transparent
            opacity={0.55 - l * 0.09}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            sizeAttenuation
          />
        </points>
      ))}

      {/* Floating programming characters */}
      <group ref={glyphGroup}>
        {glyphs.map((g, i) => (
          <sprite key={i} position={g.pos} scale={[g.scale, g.scale, 1]}>
            <spriteMaterial
              map={g.tex}
              transparent
              opacity={0.7}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </sprite>
        ))}
      </group>

      {/* Portal rings flown through during transition */}
      <group ref={portalRef} position={[0.6, 2.35, 9]}>
        <mesh ref={outerRef}>
          <torusGeometry args={[3.1, 0.055, 12, 64]} />
          <meshBasicMaterial color="#9B5CFF" transparent opacity={0.85} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        <mesh ref={innerRef}>
          <torusGeometry args={[2.65, 0.025, 10, 64]} />
          <meshBasicMaterial color="#00C8FF" transparent opacity={0.65} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        <mesh position={[0, 0, -0.15]}>
          <planeGeometry args={[7.5, 7.5]} />
          <meshBasicMaterial map={glow} color="#7c4dff" transparent opacity={0.24} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}
