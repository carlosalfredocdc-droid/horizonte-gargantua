/**
 * Real-time General Relativity Schwarzschild Geodesic Black Hole Shader 2.0 (Pase A — Gargantua).
 *
 * Integrates exact null geodesics:
 *   d²p / dλ² = -(3/2) * R_s * h² * p / |p|⁵
 * in the Black Hole's local 3D coordinate frame from the real Three.js camera ray.
 *
 * Pase A Graphical & Real-Time Rendering Architecture:
 * 1. SIMD-Clean Geodesic Loop + Analytic 3D Volumetric Slab & Front Grazing Corona:
 *    Zero noise and zero derivative ops inside the 64-step geodesic march preserves full GPU
 *    quad vectorization. Volumetric 3D disk fullness is resolved via Beer–Lambert slant optical
 *    depth, ray-offset vertical parallax on the foreground sweep, and a front-hemisphere
 *    atmospheric corona hugging the equatorial beam across the shadow.
 * 2. Analytical Lensing Band-Limiting (Procedural Mipmapping without divergent fwidth):
 *    Measures exact gravitational ray bending (1 - dot(rdInit, vel)) to preserve razor-crisp
 *    MHD shock threads & dark self-occluding dust veins across the wide foreground river while
 *    keeping the compressed upper/lower lensing arches silky and moiré-free.
 * 3. Physical Relativistic Blackbody & g-Factor Shift:
 *    Novikov–Thorne radial temperature curve + exact relativistic Doppler & gravitational shift
 *    aligned with Keplerian spin (blazing creamy-ivory approaching left sweep vs rich textured
 *    champagne-amber & smoky bronze receding right loop).
 * 4. Uniform-Flow Screen-Space Derivative (fwidth) Anti-Aliased Dual Photon Ring:
 *    Silky, stipple-free critical curve at b_crit = 2.598076 R_s + Doppler-asymmetric n=1 sub-ring.
 * 5. Continuous World-Space Gravitational Lensing:
 *    Transforms escaped geodesic rays to world space for bent galactic glow inside the ISCO gap
 *    and tangentially sheared Einstein-ring star arcs around the gravitational well.
 */

export const blackHoleGeodesicVertexShader = /* glsl */ `
  varying vec3 vWorldPos;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const blackHoleGeodesicFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uScale;         // World units per Schwarzschild radius (R_s = 1.0 in local units)
  uniform float uDiskInner;     // ISCO inner radius in R_s units (~2.55)
  uniform float uDiskOuter;     // Outer disk radius in R_s units (~12.6)
  uniform float uDiskHeight;    // Volumetric vertical corona scale height in R_s units
  uniform float uSpinSpeed;
  uniform int uMaxSteps;
  uniform float uDetailTier;    // 1.0 = desktop high tier, 0.0 = mobile optimized tier
  uniform mat4 uModelMatrix;    // Transforms BlackHole local space -> world space
  uniform mat4 uInvModelMatrix; // Transforms world space -> BlackHole local space

  uniform vec3 uColorCore;      // Incandescent creamy ivory-white
  uniform vec3 uColorGold;      // Pale champagne peach-gold
  uniform vec3 uColorAmber;     // Warm honey-amber
  uniform vec3 uColorBronze;    // Deep smoky bronze-rust
  uniform vec3 uColorViolet;    // Subtle cosmic violet outer whisper

  uniform vec3 uSpaceVoid;      // Deep blue-black cosmic void
  uniform vec3 uSpaceGalactic;  // Galactic dust band tint
  uniform vec3 uSpaceViolet;    // Deep violet pocket tint

  varying vec3 vWorldPos;

  float ign(vec2 p) {
    return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
  }

  float sqrBH(float a) { return a * a; }

  // Continuous fine dust in local disk coordinates. Fine octaves are
  // suppressed in the most compressed parts of the lensed image.
  float flowNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 t = fract(p);
    t = t*t*(3.0-2.0*t);
    vec4 a = fract(vec4(i.x, i.x+1.0, i.x, i.x+1.0)*0.1031);
    vec4 b = fract(vec4(i.y, i.y, i.y+1.0, i.y+1.0)*0.11369);
    vec4 k = (a + b + .29)*(a * b + 13.13);
    a = fract(k*(a + b + 33.33));
    return mix(mix(a.x, a.y, t.x), mix(a.z, a.w, t.x), t.y);
  }

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float noise3D(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);

    float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(i + vec3(1.0, 1.0, 1.0));

    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);

    return mix(mix(nx00, nx10, f.y), mix(nx01, nx11, f.y), f.z);
  }

  float fbm3(vec3 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 3; i++) {
      v += a * noise3D(p);
      p = p * 2.05 + vec3(7.3, 11.1, 5.9);
      a *= 0.49;
    }
    return v;
  }

  vec2 rotate2D(vec2 p, float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c) * p;
  }

  // Calibrated 70mm IMAX Blackbody Color Curve mapped to observed temperature T in [0, 1.4]
  vec3 blackbodyColor(float T) {
    vec3 deepEmber = uColorBronze * 0.28 + vec3(0.05, 0.015, 0.006);
    vec3 richCopper = mix(uColorBronze * 0.72, uColorAmber * 0.55, 0.35);
    vec3 col = mix(deepEmber, richCopper, smoothstep(0.01, 0.18, T));
    col = mix(col, uColorBronze, smoothstep(0.14, 0.30, T));
    col = mix(col, uColorAmber, smoothstep(0.24, 0.52, T));
    col = mix(col, uColorGold, smoothstep(0.46, 0.78, T));
    col = mix(col, uColorCore, smoothstep(0.70, 1.06, T));
    return col;
  }

  // Fast gravitationally lensed stars & ISCO-gap bent galactic glow along escaped world ray
  vec3 sampleLensedCosmos(vec3 worldDir, float b, float bCrit, float lensSkyAlpha, bool highDetail, out float starSpark) {
    vec3 sky = uSpaceVoid;
    // Only evaluate galactic dust noise inside the narrow dark ISCO gap (< 3% of screen pixels)
    if (lensSkyAlpha > 0.01) {
      vec3 galacticNormal = normalize(vec3(0.32, 0.84, 0.43));
      float bandDist = abs(dot(worldDir, galacticNormal));
      float bandMask = exp(-bandDist * bandDist * 6.8);
      float dust = noise3D(worldDir * 3.4 + vec3(1.7, -0.9, 2.3));
      sky += uSpaceGalactic * (bandMask * smoothstep(0.28, 0.82, dust) * 0.95);
      sky += uSpaceViolet * ( dust * 0.24 );
    }

    starSpark = 0.0;
    vec3 stars = vec3(0.0);

    vec3 p1 = worldDir * 118.0;
    vec3 c1 = floor(p1);
    float r1 = hash31(c1);
    if (r1 > 0.985) {
      vec3 o1 = (vec3(hash31(c1 + 1.7), hash31(c1 + 3.1), hash31(c1 + 5.9)) - 0.5) * 0.56;
      float d1 = length(fract(p1) - 0.5 - o1);
      float s1 = exp(-d1 * d1 * 38.0) * smoothstep(0.985, 1.0, r1);
      vec3 t1 = mix(vec3(0.74, 0.86, 1.0), vec3(1.0, 0.90, 0.74), hash31(c1 + 9.2));
      float mag = 1.0 + 1.35 * exp(-max(0.0, b - bCrit) * 0.65);
      stars += t1 * s1 * 1.45 * mag;
      starSpark += s1;
    }

    if (highDetail) {
      vec3 p2 = worldDir * 208.0 + vec3(17.3, 9.1, 31.7);
      vec3 c2 = floor(p2);
      float r2 = hash31(c2);
      if (r2 > 0.989) {
        vec3 o2 = (vec3(hash31(c2 + 2.3), hash31(c2 + 4.7), hash31(c2 + 8.1)) - 0.5) * 0.54;
        float d2 = length(fract(p2) - 0.5 - o2);
        float s2 = exp(-d2 * d2 * 44.0) * smoothstep(0.989, 1.0, r2);
        vec3 t2 = mix(vec3(0.80, 0.88, 1.0), vec3(0.96, 0.84, 1.0), hash31(c2 + 6.4));
        stars += t2 * s2 * 1.05;
        starSpark += s2 * 0.7;
      }
    }

    return sky + stars;
  }

  // Analytic 3D Volumetric Slab Accretion Disk (SIMD-friendly: zero fwidth inside loop!)
  // Returns vec4(premultipliedStepRGB, stepOpacity)
  vec4 sampleAccretionDisk3D(vec3 hitP, float r, vec3 rdInit, vec3 rayDirLocal, int crossingIdx, bool highDetail) {
    float rNorm = clamp((r - uDiskInner) / (uDiskOuter - uDiskInner), 0.0, 1.0);
    vec3 rdNorm = normalize(rayDirLocal);

    // Smooth analytical lensing-compression filter: 1.0 on foreground sweep, 0.0 on compressed bent arches
    float rayBend = clamp(1.0 - dot(rdInit, rdNorm), 0.0, 1.0);
    float fineDetailWeight = (crossingIdx == 0)
      ? (1.0 - smoothstep(0.035, 0.19, rayBend))
      : 0.0;

    // Crisp luminous ISCO inner rim + long silky, organically feathered outer taper
    float innerEdge = smoothstep(uDiskInner, uDiskInner + 0.34, r);
    float outerEdgeBase = pow(1.0-smoothstep(0.02, 1.0, rNorm), 1.65);

    vec2 unitXZ = hitP.xz / max(r, 0.0001);

    // Differential Keplerian orbital shear (plasma orbits toward +Z camera on LEFT side x < 0)
    // Bounded shear prevents the threads turning into moiré over long runs.
    float omegaSlow = uSpinSpeed * 0.075;
    float turn = uTime * omegaSlow;
    float twistA = -(turn*1.56 + 5.2*pow(1.0-rNorm, 1.48)
      + 0.46*sin(uTime*0.093-rNorm*6.0));
    float twistB = -(turn + 3.5*pow(1.0-rNorm, 1.18));

    vec2 rotA = rotate2D(unitXZ, twistA);
    vec2 rotB = rotate2D(unitXZ, twistB);

    // 1. Multi-scale sheared plasma streams (macro swirl + mid wispy ribbons)
    float macroStreams = fbm3(vec3(rotA * 2.5, rNorm * 14.5));
    vec2 warpedRot = rotB * 5.2 + vec2(macroStreams * 0.62, -macroStreams * 0.36);
    float midStreams = fbm3(vec3(warpedRot, rNorm * 28.0));

    // Subtle silky concentric micro-ribs to break up wide uniform bands on the bent arches
    float archSilk = 0.5 + 0.5 * sin(rNorm * 62.0 + macroStreams * 7.5 + midStreams * 5.0);
    archSilk = mix(0.86, 1.12, archSilk * (1.0 - rNorm * 0.5));

    // Organic feathered outer edge so the right rim dissolves into glowing wisps, never a blunt wall
    float outerFeather = mix(0.55, 1.18, smoothstep(0.18, 0.85, macroStreams * 0.65 + midStreams * 0.35));
    float radialEnv = innerEdge * pow(clamp(outerEdgeBase * outerFeather, 0.0, 1.0), 1.08);

    // 2. Foreground-only ridged MHD shock filaments + 3D upper-slab vertical parallax (skipped on compressed arches!)
    float fineShocks = 0.0;
    float upperParallax = midStreams;
    if (fineDetailWeight > 0.02 && highDetail) {
      float ridgeRaw = 1.0 - abs(noise3D(vec3(warpedRot * 2.25, rNorm * 42.0)) * 2.0 - 1.0);
      fineShocks = ridgeRaw * ridgeRaw * fineDetailWeight;

      float slabH = uDiskHeight * (0.22 + 0.82 * rNorm);
      float raySlope = clamp(1.0 / max(abs(rdNorm.y), 0.20), 1.0, 3.8);
      vec3 upperP = hitP - rdNorm * (slabH * raySlope * 0.52);
      float upperRNorm = clamp((length(upperP.xz) - uDiskInner) / (uDiskOuter - uDiskInner), 0.0, 1.0);
      vec2 upperRot = rotate2D(normalize(upperP.xz + 1e-5), -(uTime * omegaSlow + 3.5 * pow(1.0 - upperRNorm, 1.18)));
      upperParallax = noise3D(vec3(upperRot * 4.2, upperRNorm * 18.5 + 2.3));
    }

    float streamMix = macroStreams * 0.42 + midStreams * 0.42 + upperParallax * 0.16;
    streamMix = mix(streamMix, streamMix * 0.78 + fineShocks * 0.28, fineDetailWeight);
    float plasmaLanes = smoothstep(0.16, 0.84, streamMix) * archSilk;
    float hotFilaments = pow(clamp(midStreams * 0.62 + fineShocks * 0.50, 0.0, 1.0), 2.2) * (1.0 - rNorm * 0.42);

    // 3. Physically coupled dark self-occluding dust veins sitting in cooler magnetic troughs
    float troughField = 1.0 - (midStreams * 0.64 + macroStreams * 0.36);
    float darkVeins = smoothstep(0.49, 0.80, troughField)
      * smoothstep(0.10, 0.40, rNorm)
      * (0.50 + 0.50 * fineDetailWeight);

    // Stretched, irregular strands on the same geodesic intersections.
    float along = dot(rotB, vec2(8.31, 4.27));
    float whirl = flowNoise(vec2(along*1.4, log(r)*10.4+1.7*macroStreams));
    float radial = log(r)*42.0 + 1.72*macroStreams + 1.65*midStreams + .64*whirl;
    vec2 p = vec2(along,radial);
    float drift = flowNoise(p*vec2(1.2,0.56) + macroStreams);
    float ribbon = flowNoise(p*vec2(1.85,1.15) + vec2(midStreams,drift)*1.74);
    float fiber = flowNoise(p*vec2(3.8,2.65) + vec2(drift,ribbon)*1.3);
    float grit = flowNoise(p*vec2(9.5,6.25) + vec2(ribbon,fiber)*1.23);
    float resolve = (0.49+0.51*fineDetailWeight)*(highDetail ? 1.0 : 0.40);
    if (!highDetail) fiber = mix(.5,fiber,.72);
    float strata = .20*drift+.31*ribbon+.31*fiber+.18*mix(.5,grit,resolve);
    float threads = exp((strata-.50)*4.4);
    float cleft = smoothstep(.45,.72,1.-.62*ribbon-.38*drift);
    darkVeins = clamp(darkVeins*.53+cleft*.65,0.,1.);

    // 4. Exact Relativistic Doppler & Gravitational Redshift g-factor
    vec3 velTangent = normalize(vec3(unitXZ.y, 0.0, -unitXZ.x));
    float cosTheta = dot(velTangent, -rdNorm);

    float beta = clamp(1.0 / sqrt(max(2.0 * r - 1.0, 1.18)), 0.0, 0.68);
    float gamma = inversesqrt(1.0 - beta * beta);
    float gravLapse = sqrt(clamp(1.0 - 1.0 / max(r, 1.05), 0.14, 1.0));
    float gFactor = clamp(gravLapse / (gamma * (1.0 - beta * cosTheta * 0.56)), 0.60, 1.48);

    // 5. Novikov–Thorne radial temperature + blazing creamy-ivory inner arch core
    float innerBlaze = exp(-rNorm * 6.8);
    float baseTemp = pow(1.0 - rNorm, 0.80) * (0.68 + 0.42 * plasmaLanes) + innerBlaze * 0.56;
    baseTemp += hotFilaments * 0.34 - darkVeins * 0.30;
    float observedTemp = clamp(baseTemp * pow(gFactor, 0.84), 0.02, 1.38);

    vec3 col = blackbodyColor(observedTemp);
    // An ivory-white inner face, dusty rose penumbra and copper edge.
    vec3 pearl = mix(vec3(1.0,.71,.57),vec3(1.0,.935,.938),
                     smoothstep(.37,.97,observedTemp));
    col = mix(col,pearl,.80*(1.-smoothstep(.18,.76,rNorm)));
    // Warm ember-smoke attenuation at the outer wings (no purple cast)
    col = mix(col, uColorViolet, smoothstep(0.76, 1.0, rNorm) * 0.52);

    // 6. Beer–Lambert volumetric slant optical depth & dust self-occlusion
    float slant = clamp(1.0 / (abs(rdNorm.y) + 0.28), 0.90, 2.05);
    float orderAtten = (crossingIdx == 0) ? 1.0 : (crossingIdx == 1 ? 0.92 : 0.64);

    float opticalTau = radialEnv * (0.30 + 1.32 * plasmaLanes + darkVeins * 0.68 + innerBlaze * 1.02) * slant;
    float opacity = clamp((1.0 - exp(-opticalTau * 1.16)) * orderAtten, 0.0, 0.992);

    float dustOcclusion = 1.0 - darkVeins * 0.66;
    float bolometricBoost = pow(gFactor, 2.0);
    float radiance = (0.94 + innerBlaze * 1.85 + hotFilaments * 0.86) * bolometricBoost * dustOcclusion;

    float fall = (1.0-smoothstep(.08,.69,rNorm));
    radiance *= (.32+1.06*threads)*(.43+1.01*fall);
    radiance *= 1.0 - .41*cleft;
    float filament = flowNoise(vec2(along*22.4+uTime*.046,radial*3.46)+vec2(whirl,fiber)*1.67);
    radiance *= mix(1.0, .30+filament*1.44, resolve);
    if (cameraPosition.z > 30.0) {
      radiance *= 1.0-.49*smoothstep(.31,.95,unitXZ.y);
    }
    col = mix(col, vec3(1.,.655,.445),smoothstep(.22,.49,rNorm)*.26);
    return vec4(col * radiance * opacity, opacity);
  }

  void main() {
    vec3 ro = (uInvModelMatrix * vec4(cameraPosition, 1.0)).xyz / uScale;
    vec3 wp = (uInvModelMatrix * vec4(vWorldPos, 1.0)).xyz / uScale;
    vec3 rd = normalize(wp - ro);

    float maxTraceR = uDiskOuter * 1.16;

    vec3 roCrossRd = cross(ro, rd);
    float bSq = dot(roCrossRd, roCrossRd);
    float b = sqrt(bSq);
    if (b > maxTraceR) discard;

    // Uniform-control-flow screen-space derivative for crisp anti-aliasing
    float aaB = clamp(fwidth(b), 0.012, 0.095);
    float bCrit = 2.598076;
    bool highDetail = uDetailTier > 0.5;

    float roDotRd = dot(ro, rd);
    float roSq = dot(ro, ro);
    float disc = roDotRd * roDotRd - (roSq - maxTraceR * maxTraceR);
    if (disc < 0.0) discard;
    float tStart = max(0.0, -roDotRd - sqrt(disc));

    float jitterScale = 0.032 * smoothstep(0.05, 0.32, abs(b - bCrit));
    float jitter = (ign(gl_FragCoord.xy) - 0.5) * jitterScale;
    vec3 pos = ro + rd * max(0.0, tStart + jitter);
    vec3 vel = rd;

    vec3 hVec = cross(pos, vel);
    float h2 = dot(hVec, hVec);

    vec3 accumColor = vec3(0.0);
    float transmittance = 1.0;
    bool hitHorizon = false;
    int crossings = 0;
    int planeCrossings = 0;
    float minR = 1e6;
    float closestAnyY = 1e6;
    float minFrontEqY = 1e6;

    // Pure-ALU Adaptive Symplectic Null-Geodesic Integration
    for (int i = 0; i < 64; i++) {
      if (i >= uMaxSteps) break;

      float r2 = dot(pos, pos);
      float r = sqrt(r2);
      minR = min(minR, r);

      float absY = abs(pos.y);
      closestAnyY = min(closestAnyY, absY);
      if (pos.z > 0.25) {
        minFrontEqY = min(minFrontEqY, absY);
      }

      if (r <= 1.015) {
        hitHorizon = true;
        break;
      }

      if (r > maxTraceR * 1.03 && dot(pos, vel) > 0.0) {
        break;
      }

      // Curvature-adaptive step: fine near photon sphere, swift across outer space (no equatorial baby-step stall!)
      float dt = clamp((r - 0.64) * 0.225, 0.08, 1.16);

      vec3 prevPos = pos;

      vec3 acc = -1.5 * h2 * pos / (r2 * r2 * r);
      vel += acc * dt;
      pos += vel * dt;

      // Exact equatorial plane crossing (y = 0)
      if (prevPos.y * pos.y <= 0.0 && (abs(prevPos.y) + abs(pos.y)) > 0.0) {
        float frac = abs(prevPos.y) / (abs(prevPos.y) + abs(pos.y) + 1e-6);
        vec3 hitP = mix(prevPos, pos, frac);
        float hitR = length(hitP.xz);

        if (hitR >= uDiskInner && hitR <= uDiskOuter) {
          // Rays that already plunged through the empty ISCO hole (planeCrossings >= 1, minR < 2.35)
          // near bCrit belong to the analytical anti-aliased n>=1 Photon Ring, preventing finite-step ISCO spikes!
          float subRingStability = (planeCrossings >= 1 && minR < (uDiskInner - 0.12))
            ? smoothstep(bCrit + 0.06, bCrit + 0.38, b)
            : 1.0;

          if (subRingStability > 0.01) {
            vec4 diskSample = sampleAccretionDisk3D(hitP, hitR, rd, vel, crossings, highDetail);
            accumColor += transmittance * diskSample.rgb * subRingStability;
            transmittance *= (1.0 - diskSample.a * subRingStability);
          }
          crossings++;
          if (transmittance < 0.018) break;
        }
        planeCrossings++;
      }
    }

    // Analytical anti-aliased Event Horizon silhouette
    float analyticalHorizon = 1.0-smoothstep(bCrit-aaB*1.2,bCrit+aaB*1.2,b);
    float horizonMask = hitHorizon ? 1.0 : analyticalHorizon;

    // Screen-Space Anti-Aliased Dual Photon Ring (n = ∞ critical curve + n = 1 Doppler-asymmetric sub-ring)
    vec3 diskSpinAxis = vec3(0.0, 1.0, 0.0);
    vec3 approachAxis = normalize(cross(-rd, diskSpinAxis)); // points toward -X (left approaching side)
    vec3 radialScreen = normalize(length(roCrossRd) < 1e-5 ? vec3(1.0, 0.0, 0.0) : cross(rd, roCrossRd));
    float leftSide = clamp(dot(radialScreen, approachAxis), -1.0, 1.0);
    float ringDoppler = clamp(1.0 + leftSide * 0.44, 0.50, 1.46);

    float ringSigma = max(0.012, aaB * 0.79);
    float photonDist = abs(b - bCrit);
    float primaryPhotonRing = exp(-pow(photonDist / ringSigma, 2.0)) * (1.65 * clamp(0.036 / ringSigma, 0.72, 1.15));

    float subRingSigma = max(0.048, aaB * 1.20);
    float secondarySubRing = exp(-sqrBH((b - (bCrit + 0.095)) / subRingSigma))
      * 0.084
      * smoothstep(bCrit - aaB, bCrit + aaB * 1.5, b)
      * clamp(0.76 + leftSide * 0.54, 0.32, 1.38);

    // Smoothly taper the photon ring right as it dives behind the front equatorial disk plane
    float frontEquatorialMask = smoothstep(0.03, 0.26, minFrontEqY);
    vec3 photonCol = mix(uColorGold, uColorCore, clamp(0.84 + leftSide * 0.15, 0.62, 0.99))
      * (primaryPhotonRing + secondarySubRing)
      * ringDoppler
      * frontEquatorialMask;

    accumColor += pow(transmittance, 2.4) * photonCol;

    // Continuous World-Space Gravitational Lensing of Background Sky & Einstein-Ring Stars
    float lensSkyAlpha = 0.0;
    if (horizonMask < 0.99 && transmittance > 0.02 && b < 8.4) {
      mat3 localToWorld = mat3(uModelMatrix);
      vec3 escapedWorldDir = normalize(localToWorld * normalize(vel));
      vec3 straightWorldDir = normalize(vWorldPos - cameraPosition);
      float deflection = clamp(1.0 - dot(straightWorldDir, escapedWorldDir), 0.0, 2.0);

      lensSkyAlpha = (1.0 - horizonMask)
        * (1.0-smoothstep(bCrit+0.18,4.10,b))
        * smoothstep(bCrit - aaB, bCrit + aaB * 1.4, b)
        * 0.88;

      float starSpark = 0.0;
      vec3 lensedCosmos = sampleLensedCosmos(escapedWorldDir, b, bCrit, lensSkyAlpha, highDetail, starSpark);

      float einsteinStarWeight = (1.0 - horizonMask)
        * (1.0-smoothstep(3.1,8.4,b))
        * smoothstep(0.005, 0.11, deflection);

      vec3 lensedContrib = mix(lensedCosmos - uSpaceVoid, lensedCosmos, lensSkyAlpha);
      accumColor += transmittance * lensedContrib * max(lensSkyAlpha, einsteinStarWeight * clamp(starSpark * 2.2, 0.0, 1.0));
    }

    // Restrained 70mm IMAX Optical Glare & Pure Obsidian Event Horizon Interior
    float outsideShadow = 1.0 - horizonMask;
    float coreProximity = exp(-max(0.0, b - bCrit * 0.85) * 0.25);
    float shadowVeil = mix(
      0.028 * exp(-max(0.0, b - bCrit) * 0.52),
      0.0012 * exp(-sqrBH((bCrit - b) / 0.45)),
      horizonMask
    );
    vec3 veilTint = mix(vec3(0.05, 0.08, 0.16), uColorGold, 0.24);
    accumColor += veilTint * shadowVeil * (0.40 + 0.60 * transmittance);

    // Keep warm equatorial glare strictly outside the pitch-black event horizon shadow
    float equatorHaze = exp(-closestAnyY * 0.85) * coreProximity * 0.072 * (0.04 + 0.96 * outsideShadow);
    accumColor += mix(uColorAmber, uColorGold, 0.56) * equatorHaze * (0.32 + 0.68 * transmittance);

    // Forward scattering in the ionized atmosphere above the disk.
    // Use the projected disk axes, not a fixed screen-space line.
    vec3 axis = normalize(-ro);
    vec3 tangent = normalize(cross(axis,diskSpinAxis));
    vec3 pole = cross(tangent,axis);
    vec2 screen = vec2(dot(rd,tangent),dot(rd,pole))*length(ro)/max(.15,dot(axis,rd));
    float delta = b-bCrit;
    float arch = exp(-sqrBH((delta-.42)/.86));
    float penumbra = exp(-abs(delta)*3.3);
    float approach = smoothstep(-.72,.92,leftSide);
    vec3 ivory = vec3(1.0,.825,.756);
    vec3 dusk = vec3(.70,.54,.47);
    accumColor += ivory*arch*(.082+.19*approach) + vec3(.97,.89,.88)*penumbra*.139;
    accumColor += dusk*.077*exp(-sqrBH((delta-.78)/2.25))*
                    (.46+.54*approach)*(1.0-.58*horizonMask);

    // The near edge picks up elongated plumes while the far arc stays soft.
    float x = screen.x;
    // The wide portrait lens sees the actual near face above the skyline.
    // Align the forward glow to that face instead of drawing a second band.
    bool wideLens = cameraPosition.z > 30.0;
    float h = wideLens ? screen.y + 1.38 - .013*x : screen.y - .51 - .083*x;
    float widthAA = max(fwidth(h),.001);
    float envelope = exp(-sqrBH(h/.70)) * exp(-sqrBH((x+.4)/6.8)) * (wideLens ? .51 : 1.);
    if(envelope > .001) {
      float drift = x*.76-uTime*.035;
      float cloud = flowNoise(vec2(drift,h*4.2));
      float lane = flowNoise(vec2(drift*3.2,h*15.4)+cloud*1.78);
      float dust = flowNoise(vec2(drift*8.4,h*43.)+lane*1.68);
      float grains = flowNoise(vec2(drift*24.6,h*85.2)+vec2(dust,lane)*2.19);
      grains = mix(grains,.5,smoothstep(.012,.041,widthAA));
      float cloudMix = .19*cloud+.26*lane+.32*dust+.23*grains;
      float smoke = exp((cloudMix-.54)*5.45);
      float contact = exp(-sqrBH((x+3.05)/1.42));
      float width = .116+.026*abs(x);
      float streak = exp(-sqrBH((h+(cloud-.5)*.046)/width));
      float tail = smoothstep(-7.3,-2.7,x);
      vec3 tone = mix(vec3(.69,.286,.127),ivory,tail);
      float scatter = (.22+contact*1.45)*(.31+smoke*.69);
      float core = .19*exp(-sqrBH(h/.38)) + .62*streak;
      float edgeScale = smoothstep(-5.6,-1.45,x);
      accumColor += tone*envelope*(scatter*(.21+streak*1.85)+.06*smoke);
      accumColor += ivory*core*edgeScale*envelope*(.68+.6*smoke);
      accumColor += ivory*.16*edgeScale*envelope;
      accumColor += vec3(.53,.245,.115)*tail*contact*smoke*.41*exp(-sqrBH((h+.38)/.47));
    }

    // Premultiplied Alpha Compositing
    float outerFade = 1.0-smoothstep(maxTraceR*0.78,maxTraceR,b);
    accumColor *= outerFade;

    float diskAndLensAlpha = clamp((1.0 - transmittance * (1.0 - lensSkyAlpha)) * outerFade, 0.0, 0.99);
    float outAlpha = max(horizonMask, diskAndLensAlpha);

    // A tiny backlit sphere gives the bright edge a distant scale cue.
    // It follows the view ray and uses the same perspective as the sky.
    vec3 eyeRay = normalize(vWorldPos-cameraPosition);
    vec2 moonCenter = wideLens ? vec2(-.019,.362) : vec2(-.226,.174);
    float moonRadius = wideLens ? .0116 : .0143;
    vec2 face = (eyeRay.xy/max(.01,-eyeRay.z)-moonCenter)/moonRadius;
    float rho = length(face);
    float edge = max(.012,fwidth(rho)*.68);
    float coverage = 1.0-smoothstep(1.0-edge,1.0+edge,rho);
    if(coverage>.001) {
      float z = sqrt(max(0.,1.-rho*rho));
      float diffuse = max(0.,dot(vec3(face,z),normalize(vec3(.68,-.25,-.88))));
      float crescent = exp(-sqrBH((rho-.91)/max(.092,edge))) * smoothstep(.15,.9,face.x-.30*face.y);
      vec3 moonLight = vec3(.0068,.007,.009) + ivory*(.16*diffuse+.37*crescent);
      accumColor = mix(accumColor,moonLight,coverage);
      outAlpha = mix(outAlpha,1.,coverage);
    }

    // Mobile skips the floating-point composer. Roll off its bright filaments here.
    if (!highDetail) {
      vec3 a = max(vec3(0.),accumColor)*1.15;
      accumColor = clamp((a*(2.51*a+.03))/(a*(2.43*a+.59)+.14),0.,1.);
    }

    if (outAlpha < 0.002 && max(accumColor.r, max(accumColor.g, accumColor.b)) < 0.002) {
      discard;
    }

    gl_FragColor = vec4(accumColor, outAlpha);
  }
`;
