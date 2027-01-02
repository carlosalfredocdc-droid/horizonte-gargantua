import { useLayoutEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { CAMERA_CONFIG } from '../../config/universeConfig';

/**
 * Grounded cinematic camera rig with subtle pointer/touch parallax and slow organic breathing.
 * Keeps the viewer firmly on Earth looking up toward the towering Gargantua horizon.
 */
export default function HorizonCamera({ quality, pointerRef }) {
  const { camera } = useThree();
  const targetVec = useMemo(() => new THREE.Vector3(), []);

  const preset =
    quality.isPortrait || quality.isMobileViewport
      ? CAMERA_CONFIG.mobile
      : CAMERA_CONFIG.desktop;

  useLayoutEffect(() => {
    camera.fov = preset.fov;
    camera.position.set(...preset.basePosition);
    camera.lookAt(...preset.lookAt);
    camera.updateProjectionMatrix();
  }, [camera, preset]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    const breatheY = quality.prefersReducedMotion ? 0 : Math.sin(t * 0.34) * 0.14;
    const breatheX = quality.prefersReducedMotion ? 0 : Math.cos(t * 0.22) * 0.18;

    const desiredX = preset.basePosition[0] + px * preset.parallaxX + breatheX;
    const desiredY = preset.basePosition[1] - py * preset.parallaxY + breatheY;
    const desiredZ = preset.basePosition[2];

    const lerpAmt = 1 - Math.exp(-dt * 2.8);
    camera.position.x += (desiredX - camera.position.x) * lerpAmt;
    camera.position.y += (desiredY - camera.position.y) * lerpAmt;
    camera.position.z += (desiredZ - camera.position.z) * lerpAmt;

    targetVec.set(
      preset.lookAt[0] + px * 0.65,
      preset.lookAt[1] - py * 0.45,
      preset.lookAt[2]
    );
    camera.lookAt(targetVec);
  });

  return null;
}
