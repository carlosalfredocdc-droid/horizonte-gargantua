import * as THREE from 'three';
import { buildRayTable, WIDTH, STEPS } from './optics.js';
import { gasBakeVertexShader, gasBakeFragmentShader } from '../shaders/gasBake.js';

export function lensMap(floatLinear) {
  const values = buildRayTable();
  const pixels = floatLinear ? values : Uint16Array.from(values, THREE.DataUtils.toHalfFloat);
  const map = new THREE.DataTexture(pixels, WIDTH, STEPS + 2, THREE.RGFormat,
    floatLinear ? THREE.FloatType : THREE.HalfFloatType);
  map.minFilter = map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

// Four independent periodic value fields, each band-limited by the GPU's mip chain.
// Packing a turbulence spectrum into one lookup saves recomputing it for each image.
export function gasMap() {
  const n = 512, pixels = new Uint8Array(n * n * 4);
  let seed = 251;
  const grid = Float32Array.from({length: n*n}, () => (seed = seed * 16807 % 2147483647) / 2147483647);
  for (let c = 0; c < 4; c++) {
    const freq = [8, 24, 72, 210][c];
    const offset = c * 17363;
    for (let y = 0; y < n; y++) {
      const v = y * freq / n;
      const iy = Math.floor(v), fy = v - iy, t = fy * fy * (3 - 2 * fy);
      const row = offset + iy * freq, next = offset + (iy + 1) % freq * freq;
      for (let x = 0; x < n; x++) {
        const u = x * freq / n;
        const ix = Math.floor(u), j = (ix + 1) % freq, fx = u - ix;
        const s = fx * fx * (3 - 2 * fx);
        const lo = grid[row+ix] * (1-s) + grid[row+j] * s;
        const hi = grid[next+ix] * (1-s) + grid[next+j] * s;
        pixels[4*(y*n+x)+c] = Math.round(255 * (lo * (1-t) + hi * t));
      }
    }
  }
  const map = new THREE.DataTexture(pixels,n,n);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

// High-resolution accretion gas, drawn once by the GPU and then only sampled.
// Returns the render target. Call bakeGas again if the WebGL context is restored.
export function createGasTarget() {
  return new THREE.WebGLRenderTarget(2048, 1024, {
    depthBuffer: false, generateMipmaps: true,
    wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping,
    minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter,
  });
}

export function bakeGas(gl, target) {
  const material = new THREE.ShaderMaterial({
    vertexShader: gasBakeVertexShader, fragmentShader: gasBakeFragmentShader,
    depthTest: false, depthWrite: false, toneMapped: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  const previous = gl.getRenderTarget();
  gl.setRenderTarget(target);
  gl.render(quad, new THREE.Camera());
  gl.setRenderTarget(previous);
  quad.geometry.dispose();
  material.dispose();
}
