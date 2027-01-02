import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WIDTH, STEPS, ARC, CRITICAL, buildRayTable, impactAt, observerAngle } from '../src/physics/optics.js';

const rays = buildRayTable();
function sample(i, phi, channel = 0) {
  const row = phi / ARC * STEPS / Math.min(1,impactAt(i)/3);
  const start = Math.floor(row);
  const idx = ((start+1)*WIDTH+i)*2+channel;
  return rays[idx] + (row-start)*(rays[idx+2*WIDTH]-rays[idx]);
}

// Independent midpoint quadrature of the first integral, not the RK4 system.
function integral(f, start, end, n = 16384) {
  let sum = 0;
  const step = (end-start)/n;
  for (let j=0; j<n; ++j) sum += f(start+(j+.5)*step);
  return sum*step;
}

test('No invalid texels or phantom crossings on the captured branch', () => {
  assert.ok(rays.every(Number.isFinite));
  const atEnd = 2*WIDTH*(STEPS+1);
  for (let i=0; i<WIDTH; ++i) {
    const b = impactAt(i);
    if (b < CRITICAL-.001) assert.equal(rays[atEnd+2*i],1);
    if (b > CRITICAL+.001) assert.equal(rays[atEnd+2*i],0);
  }
});

test('Escape angles agree with turning-point quadrature', () => {
  for (const i of [410,430,470,530,610,700,760]) {
    const b = impactAt(i);
    let lo = 0, hi = 2/3;
    for (let j=0; j<55; ++j) {
      const m = (lo+hi)/2;
      if (m*m*(1-m) < 1/(b*b)) lo = m; else hi = m;
    }
    // u = u_max (1-x²) removes the square-root singularity at periapsis.
    const a = (lo+hi)/2;
    const total = 2*integral(x => {
      const u = a*(1-x*x);
      return 2*Math.sqrt(a/(a+u-a*a-a*u-u*u));
    },0,1);
    assert.ok(Math.abs(rays[2*i]-total)<.0001, 'b=' + b);
  }
});

test('Finite observer and inverse radii agree on both sides of the shadow', () => {
  for (const R of [9.2,9.665,10.77,11.16]) {
    for (let i=0; i<WIDTH; i+=7) {
      const b = impactAt(i);
      if (b > R) continue;
      const phi = observerAngle(b,R);
      const expected = integral(u=>b/Math.sqrt(1-b*b*u*u*(1-u)),0,1/R,2048);
      assert.ok(Math.abs(phi-expected)<.00008);
      assert.ok(Math.abs(sample(i,phi)-1/R)<.000025);
    }
  }
});

test('Inbound travel time agrees with the Schwarzschild coordinate-time integral', () => {
  const R = 9.66, r = 4.5;
  for (const i of [9, 135, 380, 407, 540, 600]) {
    const b = impactAt(i);
    const ph = radius => integral(u=>b/Math.sqrt(1-b*b*u*u*(1-u)),0,1/radius);
    const time = radius => sample(i,ph(radius),1) - radius - Math.log(radius-1);
    const expected = integral(x=>1/((1-1/x)*Math.sqrt(1-b*b/(x*x)*(1-1/x))),r,R);
    assert.ok(Math.abs(time(r)-time(R)-expected)<.001,'b='+b);
  }
});
