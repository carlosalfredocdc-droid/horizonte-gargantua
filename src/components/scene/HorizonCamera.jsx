import { useEffect, useLayoutEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { BLACK_HOLE_CONFIG, CAMERA_CONFIG } from '../../config/universeConfig';
import { ZOOM_CAMERA_EXTENSION } from '../deepspace/deepSpaceConfig';

function smoothEase(t) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

/**
 * Grounded cinematic camera rig with subtle pointer/touch parallax and slow organic breathing.
 * Keeps the viewer firmly on Earth looking up toward the towering Gargantua horizon at zoom = 0,
 * and seamlessly extends into a wide deep-space zoom-out trajectory when requested.
 */
export default function HorizonCamera({ quality, pointerRef, deepSpaceRef }) {
  const { camera, invalidate } = useThree();
  const targetVec = useMemo(() => new THREE.Vector3(), []);
  const bhPosVec = useMemo(() => new THREE.Vector3(...BLACK_HOLE_CONFIG.position), []);

  const isMobileCam = quality.isPortrait || quality.isMobileViewport;
  const preset = isMobileCam ? CAMERA_CONFIG.mobile : CAMERA_CONFIG.desktop;
  const zoomExt = isMobileCam ? ZOOM_CAMERA_EXTENSION.mobile : ZOOM_CAMERA_EXTENSION.desktop;

  useLayoutEffect(() => {
    camera.far = ZOOM_CAMERA_EXTENSION.farPlane;
    camera.fov = preset.fov;
    camera.position.set(...preset.basePosition);
    camera.lookAt(...preset.lookAt);
    camera.updateProjectionMatrix();
    if (deepSpaceRef?.current) {
      deepSpaceRef.current.fov = preset.fov;
      deepSpaceRef.current.distanceRs =
        camera.position.distanceTo(bhPosVec) / BLACK_HOLE_CONFIG.scale;
    }
  }, [bhPosVec, camera, deepSpaceRef, preset]);

  // In prefers-reduced-motion demand mode, wake the renderer whenever zoom input changes
  useEffect(() => {
    if (!quality.prefersReducedMotion || !deepSpaceRef) return undefined;
    const wake = () => invalidate();
    window.addEventListener('wheel', wake, { passive: true });
    window.addEventListener('keydown', wake);
    window.addEventListener('pointerup', wake);
    window.addEventListener('touchend', wake, { passive: true });
    return () => {
      window.removeEventListener('wheel', wake);
      window.removeEventListener('keydown', wake);
      window.removeEventListener('pointerup', wake);
      window.removeEventListener('touchend', wake);
    };
  }, [deepSpaceRef, invalidate, quality.prefersReducedMotion]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    const ds = deepSpaceRef?.current;
    let zRaw = 0;
    let soloRaw = 0;
    let panX = 0;
    let panY = 0;

    if (ds) {
      if (quality.prefersReducedMotion) {
        ds.zoom = ds.targetZoom;
        ds.solo = ds.targetSolo;
        ds.panX = ds.targetPanX;
        ds.panY = ds.targetPanY;
      } else {
        const zLerp = 1 - Math.exp(-dt * ZOOM_CAMERA_EXTENSION.damping);
        const sLerp = 1 - Math.exp(-dt * ZOOM_CAMERA_EXTENSION.soloDamping);
        const pLerp = 1 - Math.exp(-dt * ZOOM_CAMERA_EXTENSION.panDamping);
        ds.zoom += (ds.targetZoom - ds.zoom) * zLerp;
        ds.solo += (ds.targetSolo - ds.solo) * sLerp;
        ds.panX += (ds.targetPanX - ds.panX) * pLerp;
        ds.panY += (ds.targetPanY - ds.panY) * pLerp;
        if (Math.abs(ds.targetZoom - ds.zoom) < 0.0002) ds.zoom = ds.targetZoom;
        if (Math.abs(ds.targetSolo - ds.solo) < 0.0002) ds.solo = ds.targetSolo;
      }
      zRaw = ds.zoom;
      soloRaw = ds.solo;
      panX = ds.panX;
      panY = ds.panY;
    }

    const zEase = smoothEase(zRaw);
    const soloEase = smoothEase(soloRaw);
    // Pan weight activates smoothly only once zoomed out past the Earth horizon
    const panWeight = smoothEase((zRaw - 0.08) / 0.45);

    const breatheY = quality.prefersReducedMotion ? 0 : Math.sin(t * 0.34) * 0.14;
    const breatheX = quality.prefersReducedMotion ? 0 : Math.cos(t * 0.22) * 0.18;

    // Unified Zoom-Out stops cleanly at the 2-tap cinematic sweet spot (maxPositionHorizon);
    // Solo Gargantua ("Ver Gargantua completo") pulls further out to maxPosition.
    const targetPosX = THREE.MathUtils.lerp(zoomExt.maxPositionHorizon[0], zoomExt.maxPosition[0], soloEase);
    const targetPosY = THREE.MathUtils.lerp(zoomExt.maxPositionHorizon[1], zoomExt.maxPosition[1], soloEase);
    const targetPosZ = THREE.MathUtils.lerp(zoomExt.maxPositionHorizon[2], zoomExt.maxPosition[2], soloEase);

    const baseX = THREE.MathUtils.lerp(preset.basePosition[0], targetPosX, zEase);
    const baseY = THREE.MathUtils.lerp(preset.basePosition[1], targetPosY, zEase);
    const baseZ = THREE.MathUtils.lerp(preset.basePosition[2], targetPosZ, zEase);

    const effParallaxX = THREE.MathUtils.lerp(preset.parallaxX, zoomExt.maxParallaxX, zEase);
    const effParallaxY = THREE.MathUtils.lerp(preset.parallaxY, zoomExt.maxParallaxY, zEase);

    const desiredX = baseX + px * effParallaxX + breatheX;
    const desiredY = baseY - py * effParallaxY + breatheY;
    const desiredZ = baseZ;

    const lerpAmt = quality.prefersReducedMotion ? 1 : 1 - Math.exp(-dt * 2.8);
    camera.position.x += (desiredX - camera.position.x) * lerpAmt;
    camera.position.y += (desiredY - camera.position.y) * lerpAmt;
    camera.position.z += (desiredZ - camera.position.z) * lerpAmt;

    // Blend between Unified Horizon zoom-out framing (Gargantua resting on the receding horizon)
    // and Full Solo Gargantua framing (Gargantua centered in 360° deep space)
    const zoomTargetFov = THREE.MathUtils.lerp(zoomExt.maxFovHorizon, zoomExt.maxFov, soloEase);
    const desiredFov = THREE.MathUtils.lerp(preset.fov, zoomTargetFov, zEase);
    if (Math.abs(camera.fov - desiredFov) > 0.005) {
      camera.fov += (desiredFov - camera.fov) * (quality.prefersReducedMotion ? 1 : 1 - Math.exp(-dt * 4.5));
      camera.updateProjectionMatrix();
    }

    const zoomLookX = THREE.MathUtils.lerp(zoomExt.maxLookAtHorizon[0], zoomExt.maxLookAt[0], soloEase);
    const zoomLookY = THREE.MathUtils.lerp(zoomExt.maxLookAtHorizon[1], zoomExt.maxLookAt[1], soloEase);
    const zoomLookZ = THREE.MathUtils.lerp(zoomExt.maxLookAtHorizon[2], zoomExt.maxLookAt[2], soloEase);

    const lookBaseX = THREE.MathUtils.lerp(preset.lookAt[0], zoomLookX, zEase);
    const lookBaseY = THREE.MathUtils.lerp(preset.lookAt[1], zoomLookY, zEase);
    const lookBaseZ = THREE.MathUtils.lerp(preset.lookAt[2], zoomLookZ, zEase);

    const lookParallaxX = THREE.MathUtils.lerp(0.65, zoomExt.maxLookParallaxX, zEase);
    const lookParallaxY = THREE.MathUtils.lerp(0.45, zoomExt.maxLookParallaxY, zEase);

    targetVec.set(
      lookBaseX + px * lookParallaxX + panX * zoomExt.maxPanX * panWeight,
      lookBaseY - py * lookParallaxY + panY * zoomExt.maxPanY * panWeight,
      lookBaseZ
    );
    camera.lookAt(targetVec);

    if (ds) {
      ds.fov = camera.fov;
      ds.distanceRs = camera.position.distanceTo(bhPosVec) / BLACK_HOLE_CONFIG.scale;
    }
  });

  return null;
}
