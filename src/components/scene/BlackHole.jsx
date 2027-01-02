import { useMemo, useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { BLACK_HOLE_CONFIG as config } from '../../config/universeConfig';
import { lensMap, gasMap } from '../../physics/textures';
import {
  blackHoleGeodesicVertexShader,
  blackHoleGeodesicFragmentShader,
} from '../../shaders/blackHoleGeodesic';

export default function BlackHole({ quality, hdr }) {
  const meshRef = useRef(null);
  const matRef = useRef(null);
  const gl = useThree(s => s.gl);
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uScale: { value: config.scale },
    uDiskInner: { value: config.diskInnerRs },
    uDiskOuter: { value: config.diskOuterRs },
    uCoordinateTime: { value: 0 },
    uInvModelMatrix: { value: new THREE.Matrix4() },
    uRays: { value: lensMap(gl.extensions.has('OES_texture_float_linear')) },
    uNoise: { value: gasMap() },
  }), [gl]);
  useEffect(() => () => {
    uniforms.uRays.value.dispose();
    uniforms.uNoise.value.dispose();
  }, [uniforms]);

  useFrame(({ camera }, delta) => {
    const mesh = meshRef.current;
    const mat = matRef.current;
    if (!mesh || !mat) return;
    if (!quality.prefersReducedMotion) {
      const dt = Math.min(delta, .08);
      // Convert each increment of observer proper time only once. Re-scaling the
      // whole elapsed time as the camera moves would cause discontinuous orbits.
      const radius = camera.position.distanceTo(mesh.position) / config.scale;
      mat.uniforms.uTime.value += dt;
      mat.uniforms.uCoordinateTime.value += dt * config.timeScale / Math.sqrt(1 - 1 / radius);
    }
    const t = mat.uniforms.uTime.value;
    mesh.rotation.x = config.rotation[0] + Math.sin(t * .09) * .012;
    mesh.rotation.z = config.rotation[2] + Math.cos(t * .07) * .010;
    mesh.updateMatrixWorld();
    mat.uniforms.uInvModelMatrix.value.copy(mesh.matrixWorld).invert();
  });

  return (
    <mesh ref={meshRef} name="gargantua-black-hole" position={config.position}
      rotation={config.rotation} frustumCulled={false}>
      <sphereGeometry args={[config.diskOuterRs * config.scale * 1.22, 40, 32]} />
      <shaderMaterial key={String(hdr)}
        defines={hdr ? { HDR_PASS: 1 } : {}} ref={matRef} vertexShader={blackHoleGeodesicVertexShader}
        fragmentShader={blackHoleGeodesicFragmentShader} uniforms={uniforms}
        side={THREE.BackSide} depthWrite={false} depthTest={false} />
    </mesh>
  );
}
