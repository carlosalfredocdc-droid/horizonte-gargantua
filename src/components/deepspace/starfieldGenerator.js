import * as THREE from 'three';
import { BLACK_HOLE_CONFIG } from '../../config/universeConfig.js';
import { GALACTIC_FRAME } from './deepSpaceConfig.js';

/**
 * High-quality deterministic PRNG (Mulberry32) avoiding LCG lattice patterns
 * so procedural stars show zero grid alignment or repetition.
 */
function createRng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash3(ix, iy, iz) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(iz, 2147483647);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function smooth3(x, y, z) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fy = y - iy;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const uz = fz * fz * (3 - 2 * fz);

  const c000 = hash3(ix, iy, iz);
  const c100 = hash3(ix + 1, iy, iz);
  const c010 = hash3(ix, iy + 1, iz);
  const c110 = hash3(ix + 1, iy + 1, iz);
  const c001 = hash3(ix, iy, iz + 1);
  const c101 = hash3(ix + 1, iy, iz + 1);
  const c011 = hash3(ix, iy + 1, iz + 1);
  const c111 = hash3(ix + 1, iy + 1, iz + 1);

  const x00 = c000 + (c100 - c000) * ux;
  const x10 = c010 + (c110 - c010) * ux;
  const x01 = c001 + (c101 - c001) * ux;
  const x11 = c011 + (c111 - c011) * ux;

  const y0 = x00 + (x10 - x00) * uy;
  const y1 = x01 + (x11 - x01) * uy;
  return y0 + (y1 - y0) * uz;
}

function fbm3(x, y, z) {
  return (
    smooth3(x, y, z) * 0.56 +
    smooth3(x * 2.13 + 11.7, y * 2.13 - 4.3, z * 2.13 + 7.1) * 0.30 +
    smooth3(x * 4.41 - 6.2, y * 4.41 + 19.4, z * 4.41 - 13.8) * 0.14
  );
}

/**
 * Orthonormal galactic basis matching the backdrop shader's galactic plane.
 */
function buildGalacticBasis() {
  const n = new THREE.Vector3(...GALACTIC_FRAME.normal).normalize();
  const ref = new THREE.Vector3(...GALACTIC_FRAME.coreDir).normalize();
  const u = new THREE.Vector3().crossVectors(n, ref).normalize();
  const v = new THREE.Vector3().crossVectors(u, n).normalize();
  return { u, v, n };
}

/**
 * Physically plausible stellar spectral temperature distribution (0 = cool amber/K-M,
 * 0.55 = neutral white F/G, 1.0 = subtle blue-white O/B).
 * Skewed toward realistic neutral & warm-white main-sequence stars with rare blue giants.
 */
function sampleSpectralTemp(rand, galacticWeight) {
  const r = rand();
  // Galactic plane hosts slightly more hot young blue-white B/A stars
  const blueBias = galacticWeight * 0.08;
  if (r < 0.11 + blueBias) {
    return 0.78 + rand() * 0.22; // Subtle blue-white (B/A)
  }
  if (r < 0.52) {
    return 0.46 + rand() * 0.30; // Crisp white / ivory-white (A/F)
  }
  if (r < 0.84) {
    return 0.24 + rand() * 0.24; // Warm white / pale cream (G)
  }
  return rand() * 0.24; // Faint amber / ochre (K/M)
}

/**
 * Power-law apparent brightness distribution: exponentially more faint stars
 * than bright beacons, mimicking astronomical star catalogues (Gaia / Hipparcos).
 */
function sampleMagnitude(rand, brightBoost = 0) {
  const u = rand();
  // Heavy tail toward faint stars (0.08..0.38), rare bright stars (0.75..1.0)
  const raw = Math.pow(u, 3.35);
  return Math.min(1.0, 0.06 + raw * 0.94 + brightBoost * Math.pow(rand(), 4.5));
}

function createUnitBillboardGeometry() {
  const geo = new THREE.InstancedBufferGeometry();
  const positions = new Float32Array([
    -0.5, -0.5, 0,
     0.5, -0.5, 0,
     0.5,  0.5, 0,
    -0.5,  0.5, 0,
  ]);
  const uvs = new Float32Array([
    -1, -1,
     1, -1,
     1,  1,
    -1,  1,
  ]);
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aCorner', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  return geo;
}

/**
 * Builds an instanced 3D stellar population with realistic galactic density
 * gradients, irregular clustering, dark-rift depletion, and true spatial depth.
 */
export function buildStarLayerGeometry({
  count,
  minRadius,
  maxRadius,
  galacticFraction,
  galacticSpread,
  clusterCount,
  avoidCorridor = false,
  seed,
  baseSize,
}) {
  const rand = createRng(seed);
  const { u, v, n } = buildGalacticBasis();

  // Pre-seed irregular open-cluster / association centers on the celestial sphere
  const clusters = [];
  for (let c = 0; c < clusterCount; c++) {
    const lon = rand() * Math.PI * 2;
    const lat = (rand() + rand() - 1.0) * 0.42;
    const dir = new THREE.Vector3()
      .addScaledVector(u, Math.cos(lon) * Math.cos(lat))
      .addScaledVector(v, Math.sin(lon) * Math.cos(lat))
      .addScaledVector(n, Math.sin(lat))
      .normalize();
    clusters.push({
      dir,
      spread: 0.045 + rand() * 0.11,
      radiusBias: rand(),
    });
  }

  const worldPos = new Float32Array(count * 3);
  // Packed vec4: (luminosity, spectralTemp, apparentSize, twinkleSeed)
  const meta = new Float32Array(count * 4);

  const bhPos = new THREE.Vector3(...BLACK_HOLE_CONFIG.position);
  const camOrigin = new THREE.Vector3(-25, 6, 26);
  const dir = new THREE.Vector3();
  const pos = new THREE.Vector3();

  let written = 0;
  let attempts = 0;
  const maxAttempts = count * 8;

  while (written < count && attempts < maxAttempts) {
    attempts++;

    const modeRoll = rand();
    let galacticWeight = 0;

    if (modeRoll < galacticFraction) {
      // Concentrated toward the tilted galactic plane with organic Gaussian-like spread
      const lon = rand() * Math.PI * 2;
      // Box-Muller-like irregular latitude concentration
      const gLat = (rand() + rand() + rand() - 1.5) * galacticSpread;
      const cosLat = Math.cos(gLat);
      dir
        .set(0, 0, 0)
        .addScaledVector(u, Math.cos(lon) * cosLat)
        .addScaledVector(v, Math.sin(lon) * cosLat)
        .addScaledVector(n, Math.sin(gLat))
        .normalize();

      // Irregular galactic density & dark dust rift rejection
      const density = fbm3(dir.x * 3.4, dir.y * 3.4, dir.z * 3.4);
      const rift = Math.abs(gLat) < 0.075 ? smooth3(dir.x * 7.5 + 3.1, dir.y * 7.5, dir.z * 7.5 - 2.4) : 1.0;
      if (rand() > 0.28 + density * 0.85 * (0.45 + 0.55 * rift)) continue;
      galacticWeight = Math.max(0, 1.0 - Math.abs(gLat) / (galacticSpread * 1.4));
    } else if (clusters.length > 0 && modeRoll < galacticFraction + 0.14) {
      // Subtle irregular stellar association / open-cluster enhancement
      const cl = clusters[Math.floor(rand() * clusters.length)];
      const spread = cl.spread;
      dir
        .copy(cl.dir)
        .add(
          new THREE.Vector3(
            (rand() + rand() - 1.0) * spread,
            (rand() + rand() - 1.0) * spread,
            (rand() + rand() - 1.0) * spread
          )
        )
        .normalize();
      galacticWeight = 0.45;
    } else {
      // Isotropic deep-field halo stars with gentle large-scale density modulation
      const z = rand() * 2 - 1;
      const phi = rand() * Math.PI * 2;
      const rXY = Math.sqrt(Math.max(0, 1 - z * z));
      dir.set(rXY * Math.cos(phi), z, rXY * Math.sin(phi));
      const fieldDensity = smooth3(dir.x * 2.1 + 5.2, dir.y * 2.1 - 3.7, dir.z * 2.1 + 1.9);
      if (rand() > 0.42 + fieldDensity * 0.65) continue;
    }

    // Volume-weighted radial distribution inside the spherical shell
    const tR = Math.cbrt(rand());
    const radius = minRadius + tR * (maxRadius - minRadius);

    // Anchor shells around the Gargantua system center so zoom-out parallax is balanced
    pos.copy(bhPos).addScaledVector(dir, radius);

    // Keep nearby stars safely outside the camera travel corridor and immediate BH silhouette
    if (avoidCorridor) {
      if (pos.distanceTo(camOrigin) < 115) continue;
      if (pos.distanceTo(bhPos) < 175) continue;
    }

    const mag = sampleMagnitude(rand, galacticWeight * 0.08);
    const temp = sampleSpectralTemp(rand, galacticWeight);
    // Apparent size scales with magnitude and subtle per-star optical variation
    const size = baseSize * (0.48 + Math.pow(mag, 0.72) * 1.65) * (0.82 + rand() * 0.36);

    const i3 = written * 3;
    worldPos[i3] = pos.x;
    worldPos[i3 + 1] = pos.y;
    worldPos[i3 + 2] = pos.z;

    const i4 = written * 4;
    meta[i4] = mag;
    meta[i4 + 1] = temp;
    meta[i4 + 2] = size;
    meta[i4 + 3] = rand() * 6.2831853;

    written++;
  }

  const geo = createUnitBillboardGeometry();
  geo.instanceCount = written;
  geo.setAttribute('aWorldPos', new THREE.InstancedBufferAttribute(worldPos.subarray(0, written * 3), 3));
  geo.setAttribute('aMeta', new THREE.InstancedBufferAttribute(meta.subarray(0, written * 4), 4));
  geo.boundingSphere = new THREE.Sphere(bhPos.clone(), maxRadius + 200);
  return geo;
}

/**
 * Generates an instanced layer of ultra-distant, restrained astronomical galaxies
 * (faint tilted ellipticals and spirals) placed near the outer celestial shell.
 */
export function buildDistantGalaxiesGeometry({ count, minRadius, maxRadius, seed }) {
  const rand = createRng(seed);
  const { n } = buildGalacticBasis();
  const bhPos = new THREE.Vector3(...BLACK_HOLE_CONFIG.position);

  const worldPos = new Float32Array(count * 3);
  // aGalaxyMeta: (angularSize, axisRatio/tilt, rotationAngle, styleSeed)
  const galaxyMeta = new Float32Array(count * 4);
  // aGalaxyTint: (r, g, b, luminosity)
  const galaxyTint = new Float32Array(count * 4);

  const dir = new THREE.Vector3();
  const pos = new THREE.Vector3();
  let written = 0;
  let attempts = 0;

  while (written < count && attempts < count * 12) {
    attempts++;
    const z = rand() * 2 - 1;
    const phi = rand() * Math.PI * 2;
    const rXY = Math.sqrt(Math.max(0, 1 - z * z));
    dir.set(rXY * Math.cos(phi), z, rXY * Math.sin(phi));

    // Distant galaxies are clearest outside the densest dust lane of the local galactic plane
    if (Math.abs(dir.dot(n)) < 0.14) continue;

    const radius = minRadius + rand() * (maxRadius - minRadius);
    pos.copy(bhPos).addScaledVector(dir, radius);

    const i3 = written * 3;
    worldPos[i3] = pos.x;
    worldPos[i3 + 1] = pos.y;
    worldPos[i3 + 2] = pos.z;

    const i4 = written * 4;
    galaxyMeta[i4] = 32.0 + Math.pow(rand(), 1.8) * 68.0; // World billboard size at ~2600 distance
    galaxyMeta[i4 + 1] = 0.22 + rand() * 0.56;           // Inclination axis ratio
    galaxyMeta[i4 + 2] = rand() * Math.PI;               // Position angle on sky
    galaxyMeta[i4 + 3] = rand();                         // Morphological seed (elliptical vs faint spiral)

    // Ultra-restrained desaturated astronomical tints (warm ivory core or pale cool-silver)
    const warmth = rand();
    const r = 0.72 + warmth * 0.24;
    const g = 0.74 + warmth * 0.14;
    const b = 0.88 - warmth * 0.18;
    const lum = 0.045 + Math.pow(rand(), 2.2) * 0.095;

    galaxyTint[i4] = r;
    galaxyTint[i4 + 1] = g;
    galaxyTint[i4 + 2] = b;
    galaxyTint[i4 + 3] = lum;

    written++;
  }

  const geo = createUnitBillboardGeometry();
  geo.instanceCount = written;
  geo.setAttribute('aWorldPos', new THREE.InstancedBufferAttribute(worldPos.subarray(0, written * 3), 3));
  geo.setAttribute('aGalaxyMeta', new THREE.InstancedBufferAttribute(galaxyMeta.subarray(0, written * 4), 4));
  geo.setAttribute('aGalaxyTint', new THREE.InstancedBufferAttribute(galaxyTint.subarray(0, written * 4), 4));
  geo.boundingSphere = new THREE.Sphere(bhPos.clone(), maxRadius + 200);
  return geo;
}
