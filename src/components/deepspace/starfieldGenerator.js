import * as THREE from 'three';
import { BLACK_HOLE_CONFIG } from '../../config/universeConfig.js';
import { GALACTIC_FRAME } from './deepSpaceConfig.js';

/**
 * High-quality deterministic PRNG (Mulberry32) avoiding LCG lattice artifacts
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

function buildGalacticBasis() {
  const n = new THREE.Vector3(...GALACTIC_FRAME.normal).normalize();
  const ref = new THREE.Vector3(...GALACTIC_FRAME.coreDir).normalize();
  const u = new THREE.Vector3().crossVectors(n, ref).normalize();
  const v = new THREE.Vector3().crossVectors(u, n).normalize();
  return { u, v, n };
}

/**
 * Physically plausible 6-class blackbody stellar temperature distribution:
 *  0.00..0.14: deep amber / ochre K-M giants
 *  0.14..0.38: warm pale-gold / cream G-K stars
 *  0.38..0.68: crisp pure white A-F stars
 *  0.68..0.88: cool silver-white B-A stars
 *  0.88..1.00: luminous sapphire-blue O-B giants (enriched in young open clusters & galactic plane)
 */
function sampleSpectralTemp(rand, galacticWeight, youngCluster = false) {
  const r = rand();
  const blueBias = galacticWeight * 0.10 + (youngCluster ? 0.34 : 0);
  if (r < 0.12 + blueBias) {
    return 0.76 + rand() * 0.24;
  }
  if (r < 0.54) {
    return 0.44 + rand() * 0.32;
  }
  if (r < 0.84) {
    return 0.18 + rand() * 0.26;
  }
  return rand() * 0.18;
}

/**
 * Steep power-law apparent magnitude function mimicking Gaia/Hipparcos catalogues:
 * vast sea of fine faint stars punctuated by rare high-contrast beacon stars.
 */
function sampleMagnitude(rand, brightBoost = 0) {
  const u = rand();
  const raw = Math.pow(u, 3.25);
  return Math.min(1.0, 0.05 + raw * 0.95 + brightBoost * Math.pow(rand(), 3.8));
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
 * gradients, dark-rift depletion, open clusters (Pleiades-like associations),
 * occasional visual binary pairs, and true astronomical depth.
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

  // Pre-seed irregular open-cluster & OB-association centers
  const clusters = [];
  for (let c = 0; c < clusterCount; c++) {
    const lon = rand() * Math.PI * 2;
    const lat = (rand() + rand() - 1.0) * 0.48;
    const dir = new THREE.Vector3()
      .addScaledVector(u, Math.cos(lon) * Math.cos(lat))
      .addScaledVector(v, Math.sin(lon) * Math.cos(lat))
      .addScaledVector(n, Math.sin(lat))
      .normalize();
    clusters.push({
      dir,
      spread: 0.028 + rand() * 0.085,
      young: rand() < 0.55,
    });
  }

  const worldPos = new Float32Array(count * 3);
  const meta = new Float32Array(count * 4);

  const bhPos = new THREE.Vector3(...BLACK_HOLE_CONFIG.position);
  const camOrigin = new THREE.Vector3(-25, 6, 26);
  const dir = new THREE.Vector3();
  const pos = new THREE.Vector3();

  let written = 0;
  let attempts = 0;
  const maxAttempts = count * 9;

  const pushStar = (starPos, mag, temp, size) => {
    if (written >= count) return;
    const i3 = written * 3;
    worldPos[i3] = starPos.x;
    worldPos[i3 + 1] = starPos.y;
    worldPos[i3 + 2] = starPos.z;

    const i4 = written * 4;
    meta[i4] = mag;
    meta[i4 + 1] = temp;
    meta[i4 + 2] = size;
    meta[i4 + 3] = rand() * 6.2831853;
    written++;
  };

  while (written < count && attempts < maxAttempts) {
    attempts++;

    const modeRoll = rand();
    let galacticWeight = 0;
    let isYoungCluster = false;

    if (modeRoll < galacticFraction) {
      const lon = rand() * Math.PI * 2;
      const gLat = (rand() + rand() + rand() - 1.5) * galacticSpread;
      const cosLat = Math.cos(gLat);
      dir
        .set(0, 0, 0)
        .addScaledVector(u, Math.cos(lon) * cosLat)
        .addScaledVector(v, Math.sin(lon) * cosLat)
        .addScaledVector(n, Math.sin(gLat))
        .normalize();

      const density = fbm3(dir.x * 3.6, dir.y * 3.6, dir.z * 3.6);
      const rift =
        Math.abs(gLat) < 0.08
          ? smooth3(dir.x * 7.8 + 3.1, dir.y * 7.8, dir.z * 7.8 - 2.4)
          : 1.0;
      if (rand() > 0.24 + density * 0.88 * (0.40 + 0.60 * rift)) continue;
      galacticWeight = Math.max(0, 1.0 - Math.abs(gLat) / (galacticSpread * 1.4));
    } else if (clusters.length > 0 && modeRoll < galacticFraction + 0.17) {
      const cl = clusters[Math.floor(rand() * clusters.length)];
      // Concentrated cluster core with softer outer halo
      const coreSpread = cl.spread * (rand() < 0.55 ? 0.45 : 1.0);
      dir
        .copy(cl.dir)
        .add(
          new THREE.Vector3(
            (rand() + rand() - 1.0) * coreSpread,
            (rand() + rand() - 1.0) * coreSpread,
            (rand() + rand() - 1.0) * coreSpread
          )
        )
        .normalize();
      galacticWeight = 0.52;
      isYoungCluster = cl.young;
    } else {
      const z = rand() * 2 - 1;
      const phi = rand() * Math.PI * 2;
      const rXY = Math.sqrt(Math.max(0, 1 - z * z));
      dir.set(rXY * Math.cos(phi), z, rXY * Math.sin(phi));
      const fieldDensity = smooth3(dir.x * 2.2 + 5.2, dir.y * 2.2 - 3.7, dir.z * 2.2 + 1.9);
      if (rand() > 0.40 + fieldDensity * 0.68) continue;
    }

    const tR = Math.cbrt(rand());
    const radius = minRadius + tR * (maxRadius - minRadius);
    pos.copy(bhPos).addScaledVector(dir, radius);

    if (avoidCorridor) {
      if (pos.distanceTo(camOrigin) < 115) continue;
      if (pos.distanceTo(bhPos) < 175) continue;
    }

    const mag = sampleMagnitude(rand, galacticWeight * 0.09 + (isYoungCluster ? 0.10 : 0));
    const temp = sampleSpectralTemp(rand, galacticWeight, isYoungCluster);
    const size = baseSize * (0.44 + Math.pow(mag, 0.78) * 1.72) * (0.80 + rand() * 0.38);

    pushStar(pos, mag, temp, size);

    // Subtle astronomical visual binary / companion star (~2.5% of bright stars)
    if (mag > 0.62 && written < count && rand() < 0.09) {
      const sep = radius * (0.0022 + rand() * 0.0045);
      const compPos = pos.clone().add(
        new THREE.Vector3((rand() - 0.5) * sep, (rand() - 0.5) * sep, (rand() - 0.5) * sep)
      );
      const compMag = Math.max(0.14, mag * (0.38 + rand() * 0.36));
      const compTemp = Math.max(0, Math.min(1, temp + (rand() - 0.5) * 0.35));
      const compSize = baseSize * (0.42 + Math.pow(compMag, 0.78) * 1.45);
      pushStar(compPos, compMag, compTemp, compSize);
    }
  }

  const geo = createUnitBillboardGeometry();
  geo.instanceCount = written;
  geo.setAttribute('aWorldPos', new THREE.InstancedBufferAttribute(worldPos.subarray(0, written * 3), 3));
  geo.setAttribute('aMeta', new THREE.InstancedBufferAttribute(meta.subarray(0, written * 4), 4));
  geo.boundingSphere = new THREE.Sphere(bhPos.clone(), maxRadius + 200);
  return geo;
}

/**
 * Generates an instanced layer of ultra-distant, restrained astronomical galaxies:
 * inclined spirals, edge-on dust-lane disks, and distant ellipticals.
 */
export function buildDistantGalaxiesGeometry({ count, minRadius, maxRadius, seed }) {
  const rand = createRng(seed);
  const { n } = buildGalacticBasis();
  const bhPos = new THREE.Vector3(...BLACK_HOLE_CONFIG.position);

  const worldPos = new Float32Array(count * 3);
  // aGalaxyMeta: (worldSize, axisRatio/tilt, positionAngle, morphTypeSeed)
  const galaxyMeta = new Float32Array(count * 4);
  // aGalaxyTint: (r, g, b, luminosity)
  const galaxyTint = new Float32Array(count * 4);

  const dir = new THREE.Vector3();
  const pos = new THREE.Vector3();
  let written = 0;
  let attempts = 0;

  while (written < count && attempts < count * 14) {
    attempts++;
    const z = rand() * 2 - 1;
    const phi = rand() * Math.PI * 2;
    const rXY = Math.sqrt(Math.max(0, 1 - z * z));
    dir.set(rXY * Math.cos(phi), z, rXY * Math.sin(phi));

    // Extragalactic objects appear clearest away from the local galactic dust plane
    if (Math.abs(dir.dot(n)) < 0.12) continue;

    const radius = minRadius + rand() * (maxRadius - minRadius);
    pos.copy(bhPos).addScaledVector(dir, radius);

    const i3 = written * 3;
    worldPos[i3] = pos.x;
    worldPos[i3 + 1] = pos.y;
    worldPos[i3 + 2] = pos.z;

    const i4 = written * 4;
    galaxyMeta[i4] = 36.0 + Math.pow(rand(), 1.65) * 86.0;
    galaxyMeta[i4 + 1] = 0.18 + rand() * 0.60;
    galaxyMeta[i4 + 2] = rand() * Math.PI;
    galaxyMeta[i4 + 3] = rand(); // 0..0.33 elliptical, 0.33..0.68 edge-on dust disk, 0.68..1.0 faint spiral

    const warmth = rand();
    const r = 0.74 + warmth * 0.24;
    const g = 0.76 + warmth * 0.14;
    const b = 0.92 - warmth * 0.20;
    const lum = 0.065 + Math.pow(rand(), 2.0) * 0.135;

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
