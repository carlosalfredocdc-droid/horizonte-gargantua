import { WIDTH, STEPS, ARC, CRITICAL, B_MAX } from '../physics/optics.js';

/**
 * GLSL access to the precomputed Schwarzschild ray table. Shared by the black hole
 * itself and by everything that must be hidden behind its disk.
 */
export const RAY_TABLE_GLSL = /* glsl */ `
  uniform highp sampler2D uRays;
  const float CRIT = ${CRITICAL};
  const float BMAX = ${B_MAX}.0;
  const float ROWS = ${STEPS + 2}.0;
  const float STEPS_PER_RAD = ${STEPS / ARC};

  // The same incoming-angle quadrature as observerAngle() in optics.js.
  float jacobian(float z, float b) {
    float s = sin(z)/b;
    float u = s;
    for(int i=0; i<3; i++) u = s * inversesqrt(1.-u);
    return sqrt(1.-u)/(1.-1.5*u);
  }
  float phaseAtCamera(float z, float b) {
    return z * (.173927423*(jacobian(.069431844*z,b) + jacobian(.930568156*z,b))
              + .326072577*(jacobian(.330009478*z,b) + jacobian(.669990522*z,b)));
  }
  float rayColumn(float b) {
    float diff = b-CRIT;
    return .5+.5*sign(diff)*pow(abs(diff)/(diff < 0. ? CRIT : BMAX-CRIT),1./3.);
  }
  float rayRows(float b) { return STEPS_PER_RAD / min(1.,b/3.); }
  vec2 orbit(float column, float row) {
    return textureLod(uRays, vec2(column, (row+1.5)/ROWS), 0.).rg;
  }
`;
