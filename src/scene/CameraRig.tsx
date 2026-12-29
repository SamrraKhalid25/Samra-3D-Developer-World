import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { worldState } from '../lib/state';

const target = new THREE.Vector3();

export function CameraRig() {
  const { camera, scene } = useThree();

  useFrame((state, delta) => {
    const { cam, pointer, reducedMotion, progress } = worldState;
    const k = Math.min(1, delta * 4);
    pointer.x += (pointer.tx - pointer.x) * k;
    pointer.y += (pointer.ty - pointer.y) * k;

    const px = reducedMotion ? 0 : pointer.x;
    const py = reducedMotion ? 0 : pointer.y;
    const t = state.clock.elapsedTime;
    const endT = progress > 0.9 ? (progress - 0.9) / 0.1 : 0;

    camera.position.set(
      cam.x + px * 0.14 + (endT > 0 && !reducedMotion ? Math.cos(t * 0.6) * 0.028 * endT : 0),
      cam.y - py * 0.09 + (endT > 0 && !reducedMotion ? Math.sin(t * 0.9) * 0.025 * endT : 0),
      cam.z,
    );
    target.set(cam.tx + px * 0.06, cam.ty - py * 0.04, cam.tz);
    camera.lookAt(target);
    camera.rotation.z += cam.roll + px * 0.004;

    const perspective = camera as THREE.PerspectiveCamera;
    if (Math.abs(perspective.fov - cam.fov) > 0.01) {
      perspective.fov = cam.fov;
      perspective.updateProjectionMatrix();
    }

    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.density = cam.fog;
    }
  });

  return null;
}
