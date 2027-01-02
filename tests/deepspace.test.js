import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { BLACK_HOLE_CONFIG, CAMERA_CONFIG } from '../src/config/universeConfig.js';
import { DEEP_SPACE_PROFILES, ZOOM_CAMERA_EXTENSION } from '../src/components/deepspace/deepSpaceConfig.js';
import {
  buildStarLayerGeometry,
  buildDistantGalaxiesGeometry,
} from '../src/components/deepspace/starfieldGenerator.js';

test('Procedural starfield layers generate plausible magnitude, temperature, and 3D bounds', () => {
  const distant = buildStarLayerGeometry({
    count: DEEP_SPACE_PROFILES.high.distantStarCount,
    minRadius: 1450,
    maxRadius: 3150,
    galacticFraction: 0.56,
    galacticSpread: 0.24,
    clusterCount: 16,
    seed: 104729,
    baseSize: 1.05,
  });

  const pos = distant.getAttribute('aWorldPos');
  const meta = distant.getAttribute('aMeta');
  assert.ok(distant.instanceCount > 4500, 'Should generate thousands of distant stars');

  let dimCount = 0;
  let brightCount = 0;
  let coolCount = 0;
  let warmCount = 0;

  for (let i = 0; i < distant.instanceCount; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    assert.ok(Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z));

    const mag = meta.getX(i);
    const temp = meta.getY(i);
    const size = meta.getZ(i);
    assert.ok(mag >= 0 && mag <= 1, 'Magnitude in [0, 1]');
    assert.ok(temp >= 0 && temp <= 1, 'Spectral temp in [0, 1]');
    assert.ok(size > 0 && Number.isFinite(size), 'Positive finite star size');

    if (mag < 0.35) dimCount++;
    if (mag > 0.75) brightCount++;
    if (temp > 0.75) coolCount++;
    if (temp < 0.25) warmCount++;
  }

  assert.ok(dimCount > brightCount * 5, 'Power-law distribution should have far more dim than bright stars');
  assert.ok(coolCount > 100 && warmCount > 100, 'Stellar population should span cool-amber to blue-white');
  distant.dispose();
});

test('Nearby star layer respects camera corridor and distant galaxies are valid', () => {
  const nearby = buildStarLayerGeometry({
    count: DEEP_SPACE_PROFILES.high.nearbyStarCount,
    minRadius: 185,
    maxRadius: 375,
    galacticFraction: 0.14,
    galacticSpread: 0.55,
    clusterCount: 6,
    avoidCorridor: true,
    seed: 350377,
    baseSize: 1.48,
  });

  const bhPos = new THREE.Vector3(...BLACK_HOLE_CONFIG.position);
  const pos = nearby.getAttribute('aWorldPos');
  const tmp = new THREE.Vector3();
  assert.ok(nearby.instanceCount > 400);
  for (let i = 0; i < nearby.instanceCount; i++) {
    tmp.set(pos.getX(i), pos.getY(i), pos.getZ(i));
    assert.ok(tmp.distanceTo(bhPos) >= 174.9, 'Nearby stars must not intrude inside Gargantua inner sphere');
  }
  nearby.dispose();

  const galaxies = buildDistantGalaxiesGeometry({
    count: DEEP_SPACE_PROFILES.high.distantGalaxyCount,
    minRadius: 2350,
    maxRadius: 3250,
    seed: 479909,
  });
  assert.ok(galaxies.instanceCount >= 15);
  galaxies.dispose();
});

test('Extended zoom-out camera stays inside Gargantua bounding sphere with zero wideLens snap', () => {
  const bhPos = new THREE.Vector3(...BLACK_HOLE_CONFIG.position);
  const sphereR = BLACK_HOLE_CONFIG.diskOuterRs * BLACK_HOLE_CONFIG.scale * 1.22;
  const bhMatrix = new THREE.Matrix4().compose(
    bhPos,
    new THREE.Quaternion().setFromEuler(new THREE.Euler(...BLACK_HOLE_CONFIG.rotation, 'XYZ')),
    new THREE.Vector3(1, 1, 1)
  );
  const invBhMatrix = bhMatrix.clone().invert();

  for (const mode of ['desktop', 'mobile']) {
    const base = CAMERA_CONFIG[mode];
    const ext = ZOOM_CAMERA_EXTENSION[mode];
    const baseWide = base.basePosition[2] > 30;

    for (const targetKey of ['maxPositionHorizon', 'maxPosition']) {
      const targetPos = ext[targetKey];
      for (let step = 0; step <= 20; step++) {
        const t = step / 20;
        const x = THREE.MathUtils.lerp(base.basePosition[0], targetPos[0], t);
        const y = THREE.MathUtils.lerp(base.basePosition[1], targetPos[1], t);
        const z = THREE.MathUtils.lerp(base.basePosition[2], targetPos[2], t);

        assert.equal(z > 30, baseWide, `${mode} ${targetKey} step ${t} must not cross wideLens z=30`);

        const p = new THREE.Vector3(x, y, z);
        const dist = p.distanceTo(bhPos);
        assert.ok(dist < sphereR - 10, `${mode} ${targetKey} step ${t} must stay inside BlackHole sphere (${dist} < ${sphereR})`);

        const ro = p.clone().applyMatrix4(invBhMatrix).divideScalar(BLACK_HOLE_CONFIG.scale);
        assert.ok(ro.y > 0, `${mode} ${targetKey} step ${t} must keep observer above equatorial disk plane`);
      }
    }
  }
});
