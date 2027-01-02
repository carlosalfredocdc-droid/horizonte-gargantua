import * as THREE from 'three';
import { cosmosBakeVertexShader, cosmosBakeFragmentShader } from './deepSpaceShaders';

export function createCosmosTarget(size) {
  return new THREE.WebGLCubeRenderTarget(size, {
    type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: false,
    minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
  });
}

/** Draw the static deep-space field into the six faces of a cube map. */
export function bakeCosmos(gl, target, galacticNormal, galacticCore) {
  const material = new THREE.ShaderMaterial({
    vertexShader: cosmosBakeVertexShader, fragmentShader: cosmosBakeFragmentShader,
    uniforms: {
      uFace: { value: 0 },
      uGalacticNormal: { value: galacticNormal },
      uGalacticCore: { value: galacticCore },
    },
    depthTest: false, depthWrite: false, toneMapped: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  const camera = new THREE.Camera();
  const previous = gl.getRenderTarget();
  for (let face = 0; face < 6; face++) {
    material.uniforms.uFace.value = face;
    gl.setRenderTarget(target, face);
    gl.render(quad, camera);
  }
  gl.setRenderTarget(previous);
  quad.geometry.dispose();
  material.dispose();
}
