import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { BLACK_HOLE_CONFIG } from '../../config/universeConfig';
import { DEEP_SPACE_PROFILES, GALACTIC_FRAME } from './deepSpaceConfig';
import { createCosmosTarget, bakeCosmos } from './cosmosBake';
import { buildStarLayerGeometry, buildDistantGalaxiesGeometry } from './starfieldGenerator';
import {
  deepSpaceBackdropVertexShader,
  deepSpaceBackdropFragmentShader,
  starfieldVertexShader,
  starfieldFragmentShader,
  distantGalaxiesVertexShader,
  distantGalaxiesFragmentShader,
} from './deepSpaceShaders';

/**
 * Additive, non-invasive Deep Space Environment module.
 *
 * Mounts alongside the frozen Gargantua renderer inside the existing R3F Canvas:
 *  - 1 draw call: Procedural deep-space backdrop (tilted galactic band, dark dust rifts,
 *                 subtle interstellar cirrus, smooth zoom-out twilight transition)
 *  - 1 draw call: GPU-instanced ultra-distant astronomical galaxies
 *  - 3 draw calls: GPU-instanced multi-depth parallax star populations
 *                  (distant background, intermediate shell, nearby parallax layer)
 *
 * Reads the `gargantua-black-hole` mesh's world matrix and ray table directly from the
 * scene graph, so the sky is hidden exactly where the hole and its disk are.
 */
export default function DeepSpaceEnvironment({ quality, hdr, deepSpaceRef }) {
  const backdropMatRef = useRef(null);
  const galaxiesMatRef = useRef(null);
  const distantStarsMatRef = useRef(null);
  const midStarsMatRef = useRef(null);
  const nearStarsMatRef = useRef(null);
  const backdropMeshRef = useRef(null);

  const invBhMatrix = useMemo(() => new THREE.Matrix4(), []);
  const bhPosVec = useMemo(() => new THREE.Vector3(...BLACK_HOLE_CONFIG.position), []);
  const galacticNormal = useMemo(() => new THREE.Vector3(...GALACTIC_FRAME.normal).normalize(), []);
  const galacticCore = useMemo(() => new THREE.Vector3(...GALACTIC_FRAME.coreDir).normalize(), []);
  const resolutionVec = useMemo(() => new THREE.Vector2(1, 1), []);
  const fallbackQuat = useMemo(
    () => new THREE.Quaternion().setFromEuler(new THREE.Euler(...BLACK_HOLE_CONFIG.rotation, 'XYZ')),
    []
  );
  const fallbackScale = useMemo(() => new THREE.Vector3(1, 1, 1), []);
  const fallbackMat = useMemo(() => new THREE.Matrix4(), []);

  const profile = quality.tier === 'mobile' ? DEEP_SPACE_PROFILES.mobile : DEEP_SPACE_PROFILES.high;
  const gl = useThree((s) => s.gl);

  const invalidate = useThree((s) => s.invalidate);

  // Half-float targets are missing only on a few old GPUs. Those keep the live noise.
  const canBake = gl.extensions.has('EXT_color_buffer_float')
    || gl.extensions.has('EXT_color_buffer_half_float');
  const cosmosTarget = useMemo(
    () => (canBake ? createCosmosTarget(profile.cosmosCubeSize) : null),
    [canBake, profile.cosmosCubeSize]
  );
  useLayoutEffect(() => {
    if (!cosmosTarget) return undefined;
    const bake = () => {
      bakeCosmos(gl, cosmosTarget, galacticNormal, galacticCore);
      invalidate();
    };
    bake();
    const canvas = gl.domElement;
    canvas.addEventListener('webglcontextrestored', bake);
    return () => {
      canvas.removeEventListener('webglcontextrestored', bake);
      cosmosTarget.dispose();
    };
  }, [cosmosTarget, galacticCore, galacticNormal, gl, invalidate]);

  // Build deterministic GPU-instanced geometries once per quality tier
  const geometries = useMemo(() => {
    const distantStars = buildStarLayerGeometry({
      count: profile.distantStarCount,
      minRadius: 1450,
      maxRadius: 3150,
      galacticFraction: 0.56,
      galacticSpread: 0.24,
      clusterCount: 16,
      avoidCorridor: false,
      seed: 104729,
      baseSize: 1.05,
    });

    const intermediateStars = buildStarLayerGeometry({
      count: profile.intermediateStarCount,
      minRadius: 390,
      maxRadius: 1280,
      galacticFraction: 0.34,
      galacticSpread: 0.36,
      clusterCount: 12,
      avoidCorridor: false,
      seed: 224737,
      baseSize: 1.28,
    });

    const nearbyStars = buildStarLayerGeometry({
      count: profile.nearbyStarCount,
      minRadius: 185,
      maxRadius: 375,
      galacticFraction: 0.14,
      galacticSpread: 0.55,
      clusterCount: 6,
      avoidCorridor: true,
      seed: 350377,
      baseSize: 1.48,
    });

    const distantGalaxies = buildDistantGalaxiesGeometry({
      count: profile.distantGalaxyCount,
      minRadius: 2350,
      maxRadius: 3250,
      seed: 479909,
    });

    return {
      distantStars,
      intermediateStars,
      nearbyStars,
      distantGalaxies,
    };
  }, [
    profile.distantStarCount,
    profile.intermediateStarCount,
    profile.nearbyStarCount,
    profile.distantGalaxyCount,
  ]);

  useEffect(() => {
    return () => {
      geometries.distantStars.dispose();
      geometries.intermediateStars.dispose();
      geometries.nearbyStars.dispose();
      geometries.distantGalaxies.dispose();
    };
  }, [geometries]);

  const sharedUniforms = useMemo(
    () => ({
      uZoomOut: { value: 0 },
      uSoloMode: { value: 0 },
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uResolution: { value: resolutionVec },
      uReducedMotion: { value: quality.prefersReducedMotion ? 1 : 0 },
      uBlackHoleScale: { value: BLACK_HOLE_CONFIG.scale },
      uDiskOuter: { value: BLACK_HOLE_CONFIG.diskOuterRs },
      uRays: { value: null },
      uBlackHolePos: { value: bhPosVec },
      uBlackHoleInvMatrix: { value: invBhMatrix },
      uGalacticNormal: { value: galacticNormal },
      uGalacticCore: { value: galacticCore },
      uSizeMultiplier: { value: profile.starSizeScale },
      uEnableDiffraction: { value: profile.enableDiffractionGlint },
    }),
    [
      bhPosVec,
      galacticCore,
      galacticNormal,
      invBhMatrix,
      profile.enableDiffractionGlint,
      profile.starSizeScale,
      quality.prefersReducedMotion,
      resolutionVec,
    ]
  );

  const layerUniforms = useMemo(
    () => ({
      backdrop: {
        uZoomOut: sharedUniforms.uZoomOut,
        uSoloMode: sharedUniforms.uSoloMode,
        uBlackHoleScale: sharedUniforms.uBlackHoleScale,
        uDiskOuter: sharedUniforms.uDiskOuter,
        uBlackHoleInvMatrix: sharedUniforms.uBlackHoleInvMatrix,
        uRays: sharedUniforms.uRays,
        uGalacticNormal: sharedUniforms.uGalacticNormal,
        uGalacticCore: sharedUniforms.uGalacticCore,
        uCosmos: { value: cosmosTarget?.texture ?? null },
      },
      galaxies: {
        uZoomOut: sharedUniforms.uZoomOut,
        uSoloMode: sharedUniforms.uSoloMode,
        uBlackHoleScale: sharedUniforms.uBlackHoleScale,
        uDiskOuter: sharedUniforms.uDiskOuter,
        uBlackHoleInvMatrix: sharedUniforms.uBlackHoleInvMatrix,
        uRays: sharedUniforms.uRays,
      },
      distant: {
        ...sharedUniforms,
        uLayerRevealMin: { value: 0.02 },
        uLayerRevealMax: { value: 0.42 },
        uBaseVisibility: { value: 0.48 },
        uParallaxStrength: { value: 0.15 },
      },
      intermediate: {
        ...sharedUniforms,
        uLayerRevealMin: { value: 0.06 },
        uLayerRevealMax: { value: 0.56 },
        uBaseVisibility: { value: 0.30 },
        uParallaxStrength: { value: 0.60 },
      },
      nearby: {
        ...sharedUniforms,
        uLayerRevealMin: { value: 0.12 },
        uLayerRevealMax: { value: 0.70 },
        uBaseVisibility: { value: 0.14 },
        uParallaxStrength: { value: 1.0 },
      },
    }),
    [cosmosTarget, sharedUniforms]
  );

  const defines = useMemo(() => (hdr ? { HDR_PASS: 1 } : {}), [hdr]);
  const backdropDefines = useMemo(
    () => (canBake ? { ...defines, BAKED_COSMOS: 1 } : defines),
    [canBake, defines]
  );

  useFrame(({ scene, camera }, delta) => {
    const dt = Math.min(delta, 0.08);
    if (!quality.prefersReducedMotion) {
      sharedUniforms.uTime.value += dt;
    }

    const zoom = deepSpaceRef?.current?.zoom ?? 0;
    const solo = deepSpaceRef?.current?.solo ?? 0;
    sharedUniforms.uZoomOut.value = zoom;
    sharedUniforms.uSoloMode.value = solo;
    sharedUniforms.uReducedMotion.value = quality.prefersReducedMotion ? 1 : 0;

    const dpr = gl.getPixelRatio();
    sharedUniforms.uPixelRatio.value = dpr;
    gl.getDrawingBufferSize(resolutionVec);

    // Keep the deep-space backdrop dome centered on the camera so it never clips
    if (backdropMeshRef.current) {
      backdropMeshRef.current.position.copy(camera.position);
    }

    // Read-only sync with the frozen Gargantua mesh transform for exact shadow occlusion
    const bhMesh = scene.getObjectByName('gargantua-black-hole');
    if (bhMesh) {
      invBhMatrix.copy(bhMesh.matrixWorld).invert();
      // R3F copies uniform entries when a material mounts, so write to the materials.
      const rays = bhMesh.material.uniforms.uRays.value;
      for (const ref of [backdropMatRef, galaxiesMatRef, distantStarsMatRef, midStarsMatRef, nearStarsMatRef]) {
        if (ref.current) ref.current.uniforms.uRays.value = rays;
      }
    } else {
      fallbackMat.compose(bhPosVec, fallbackQuat, fallbackScale);
      invBhMatrix.copy(fallbackMat).invert();
    }
  });

  const matKey = String(hdr);

  return (
    <group name="deep-space-expansion">
      {/* Layer A: Procedural Deep-Space Backdrop (galactic band, dust rifts, diffuse cirrus) */}
      <mesh ref={backdropMeshRef} name="deep-space-backdrop" renderOrder={1} frustumCulled={false}>
        <sphereGeometry args={[3600, 32, 24]} />
        <shaderMaterial
          key={`backdrop-${matKey}`}
          ref={backdropMatRef}
          defines={backdropDefines}
          vertexShader={deepSpaceBackdropVertexShader}
          fragmentShader={deepSpaceBackdropFragmentShader}
          uniforms={layerUniforms.backdrop}
          side={THREE.BackSide}
          transparent
          depthWrite={false}
          depthTest={false}
        />
      </mesh>

      {/* Layer C: Ultra-Distant Astronomical Galaxies (GPU-instanced) */}
      <mesh name="deep-space-galaxies" geometry={geometries.distantGalaxies} renderOrder={2}>
        <shaderMaterial
          key={`galaxies-${matKey}`}
          ref={galaxiesMatRef}
          defines={defines}
          vertexShader={distantGalaxiesVertexShader}
          fragmentShader={distantGalaxiesFragmentShader}
          uniforms={layerUniforms.galaxies}
          transparent
          depthWrite={false}
          depthTest={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Layer B1: Distant Background Stellar Population (GPU-instanced) */}
      <mesh name="deep-space-stars-distant" geometry={geometries.distantStars} renderOrder={3}>
        <shaderMaterial
          key={`stars-distant-${matKey}`}
          ref={distantStarsMatRef}
          defines={defines}
          vertexShader={starfieldVertexShader}
          fragmentShader={starfieldFragmentShader}
          uniforms={layerUniforms.distant}
          transparent
          depthWrite={false}
          depthTest={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Layer B2: Intermediate Stellar Population (GPU-instanced, medium parallax) */}
      <mesh name="deep-space-stars-mid" geometry={geometries.intermediateStars} renderOrder={4}>
        <shaderMaterial
          key={`stars-mid-${matKey}`}
          ref={midStarsMatRef}
          defines={defines}
          vertexShader={starfieldVertexShader}
          fragmentShader={starfieldFragmentShader}
          uniforms={layerUniforms.intermediate}
          transparent
          depthWrite={false}
          depthTest={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Layer B3: Nearby Stellar Population (GPU-instanced, high parallax) */}
      <mesh name="deep-space-stars-near" geometry={geometries.nearbyStars} renderOrder={5}>
        <shaderMaterial
          key={`stars-near-${matKey}`}
          ref={nearStarsMatRef}
          defines={defines}
          vertexShader={starfieldVertexShader}
          fragmentShader={starfieldFragmentShader}
          uniforms={layerUniforms.nearby}
          transparent
          depthWrite={false}
          depthTest={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
