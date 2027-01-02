// Schwarzschild units, Rs = c = 1. Ray plane coordinates follow the past-directed
// photon from infinity. This table is independent of observer position and disk tilt.
// See Bruneton (2020), https://arxiv.org/abs/2010.08735, for the table approach.
export const CRITICAL = 1.5 * Math.sqrt(3);
export const B_MAX = 14;
export const WIDTH = 768;
export const STEPS = 960;
export const ARC = Math.PI * 5;

// Pack both branches separately, with cubic spacing at the critical curve.
export function impactAt(i) {
  const m = WIDTH / 2;
  const x = i < m ? (m - i - 0.5) / m : (i - m + 0.5) / m;
  return CRITICAL + x ** 3 * (i < m ? -CRITICAL : B_MAX - CRITICAL);
}

// z is the local incoming angle measured by a static observer.
// dφ/dz = sqrt(1-u)/(1-3u/2), sin(z) = b*u*sqrt(1-u).
// Reference version of the four-node quadrature used in the fragment shader.
export function observerAngle(b, radius) {
  const z = Math.asin(b * Math.sqrt(1 - 1 / radius) / radius);
  function jac(x) {
    const s = Math.sin(z * x) / b;
    let u = s;
    for (let i = 0; i < 3; i++) u = s / Math.sqrt(1 - u);
    return Math.sqrt(1 - u) / (1 - 1.5 * u);
  }
  return z * (0.173927423 * (jac(0.069431844) + jac(0.930568156))
    + 0.326072577 * (jac(0.330009478) + jac(0.669990522)));
}

// Table channels = u and regularized coordinate travel time. With u = 1/r,
// q = b du/dφ, the null constraint reads q² + b² u² (1-u) = 1.
// Integrating T = t + r + ln(r-1) removes the divergence at incoming infinity.
// dT/dφ = b/(1+q). Recover travel time by subtracting the difference in r*.
// Row zero holds the exit angle. Sampling past a physical endpoint must never
// yield a spurious new disk crossing, so extend with empty space or the horizon.
export function buildRayTable() {
  const data = new Float32Array(WIDTH * (STEPS + 2) * 2);
  for (let i = 0; i < WIDTH; i++) {
    const b = impactAt(i);
    const h = ARC / STEPS * Math.min(1, b / 3);
    const a = h / b, k = h * b;
    let u = 0, q = 1, time = 0, finished = false;
    let exit = h * STEPS;
    for (let j = 1; j <= STEPS; j++) {
      if (!finished) {
        // Classical fourth-order Runge-Kutta, including the two turning branches.
        const u2 = u + 0.5 * a * q;
        const q2 = q + 0.5 * k * u * (1.5 * u - 1);
        const u3 = u + 0.5 * a * q2;
        const q3 = q + 0.5 * k * u2 * (1.5 * u2 - 1);
        const u4 = u + a * q3;
        const q4 = q + k * u3 * (1.5 * u3 - 1);
        const last = u;
        // No emitter outside 12 Rs. Stop accumulating time well past it.
        if (q > 0 || u > 1 / 16) {
          time += k / 6 * (1 / (1 + q) + 2 / (1 + q2) + 2 / (1 + q3) + 1 / (1 + q4));
        }
        u += a / 6 * (q + 2 * q2 + 2 * q3 + q4);
        q += k / 6 * (u4 * (1.5 * u4 - 1) + 2 * u3 * (1.5 * u3 - 1)
          + 2 * u2 * (1.5 * u2 - 1) + last * (1.5 * last - 1));
        if (u <= 0) {
          exit = h * (j - 1 + last / (last - u));
          u = 0;
          finished = true;
        } else if (u >= 1) {
          u = 1;
          finished = true;
        }
      }
      const idx = ((j + 1) * WIDTH + i) * 2;
      data[idx] = u;
      data[idx + 1] = time;
    }
    data[2 * i] = exit;
  }
  return data;
}
