import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BLACK_HOLE_CONFIG, UNIVERSE_COLORS } from '../../config/universeConfig';
import {
  blackHoleGeodesicVertexShader,
  blackHoleGeodesicFragmentShader,
} from '../../shaders/blackHoleGeodesic';

/**
 * Giant real-time 3D Relativistic Kerr Geodesic Gargantua rising over the Earth horizon.
 */
export default function BlackHole({ quality }) {
  const meshRef = useRef(null);
  const matRef = useRef(null);
  const invMatrix = useMemo(() => new THREE.Matrix4(), []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScale: { value: BLACK_HOLE_CONFIG.scale },
      uKerrSpin: { value: BLACK_HOLE_CONFIG.kerrSpin },
      uDiskInner: { value: BLACK_HOLE_CONFIG.diskInnerRs },
      uDiskOuter: { value: BLACK_HOLE_CONFIG.diskOuterRs },
      uDiskHeight: { value: BLACK_HOLE_CONFIG.diskHeightRs },
      uSpinSpeed: { value: BLACK_HOLE_CONFIG.spinSpeed },
      uMaxSteps: { value: quality.blackHoleSteps },
      uDetailTier: { value: quality.tier === 'high' ? 1.0 : 0.0 },
      uModelMatrix: { value: new THREE.Matrix4() },
      uInvModelMatrix: { value: new THREE.Matrix4() },
      uColorCore: { value: new THREE.Color(UNIVERSE_COLORS.blackHoleCore) },
      uColorGold: { value: new THREE.Color(UNIVERSE_COLORS.blackHoleGold) },
      uColorAmber: { value: new THREE.Color(UNIVERSE_COLORS.blackHoleAmber) },
      uColorBronze: { value: new THREE.Color(UNIVERSE_COLORS.blackHoleBronze) },
      uColorViolet: { value: new THREE.Color(UNIVERSE_COLORS.blackHoleVioletEdge) },
      uSpaceVoid: { value: new THREE.Color(UNIVERSE_COLORS.spaceVoid) },
      uSpaceDeepBlue: { value: new THREE.Color(UNIVERSE_COLORS.spaceDeepBlue) },
      uSpaceGalactic: { value: new THREE.Color(UNIVERSE_COLORS.spaceGalacticBand) },
      uSpaceViolet: { value: new THREE.Color(UNIVERSE_COLORS.spaceVioletTint) },
      uHorizonWarm: { value: new THREE.Color(UNIVERSE_COLORS.horizonGlowWarm) },
      uHorizonGold: { value: new THREE.Color(UNIVERSE_COLORS.horizonGlowGold) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const mesh = meshRef.current;
    const mat = matRef.current;
    if (!mesh || !mat) return;

    mat.uniforms.uTime.value += dt;
    mat.uniforms.uMaxSteps.value = quality.blackHoleSteps;
    mat.uniforms.uDetailTier.value = quality.tier === 'high' ? 1.0 : 0.0;

    // Imperceptible majestic precession in the sky
    const t = state.clock.elapsedTime;
    mesh.rotation.x = BLACK_HOLE_CONFIG.rotation[0] + Math.sin(t * 0.09) * 0.012;
    mesh.rotation.z = BLACK_HOLE_CONFIG.rotation[2] + Math.cos(t * 0.07) * 0.010;

    mesh.updateMatrixWorld();
    mat.uniforms.uModelMatrix.value.copy(mesh.matrixWorld);
    invMatrix.copy(mesh.matrixWorld).invert();
    mat.uniforms.uInvModelMatrix.value.copy(invMatrix);
  });

  const boundingRadius = BLACK_HOLE_CONFIG.diskOuterRs * BLACK_HOLE_CONFIG.scale * 1.28;

  return (
    <mesh
      ref={meshRef}
      name="gargantua-black-hole"
      position={BLACK_HOLE_CONFIG.position}
      rotation={BLACK_HOLE_CONFIG.rotation}
      renderOrder={0}
      frustumCulled={false}
    >
      <sphereGeometry args={[boundingRadius, 40, 32]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={blackHoleGeodesicVertexShader}
        fragmentShader={blackHoleGeodesicFragmentShader}
        uniforms={uniforms}
        side={THREE.BackSide}
        transparent
        depthWrite={false}
        depthTest
        blending={THREE.CustomBlending}
        blendEquation={THREE.AddEquation}
        blendSrc={THREE.OneFactor}
        blendDst={THREE.OneMinusSrcAlphaFactor}
      />
    </mesh>
  );
}
