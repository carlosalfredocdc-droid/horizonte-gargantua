/**
 * Real-time General Relativity Schwarzschild Geodesic Black Hole Shader 3.0 (Volumetric IMAX 70mm Gargantua).
 *
 * Integrates exact null geodesics:
 *   d²p / dλ² = -(3/2) * R_s * h² * p / |p|⁵
 * in the Black Hole's local 3D coordinate frame from the real Three.js camera ray.
 *
 * Volumetric & Photorealistic Architecture (70mm Interstellar champagne-ivory / amber / espresso-copper):
 * 1. Blue-Noise-Jittered 3-Stratum Volumetric Radiative Transfer:
 *    Primary disk crossings integrate a jittered 3-layer volumetric chord (near ionized corona,
 *    dense turbulent midplane, far illuminated stratum) with Beer-Lambert optical depth, carved
 *    dark espresso-copper dust canyons, and warm molten-amber subsurface rim-scattering.
 * 2. C2 Quintic Domain-Warped Fluid Turbulence (Zero Pixel Stipple / Zero Pinstripe Moiré):
 *    Anisotropic sheared plasma strands + multi-octave C2 quintic fluid noise with analytical
 *    lensing band-limiting preserve film-grade gaseous detail across both the wide foreground
 *    sweep and the compressed upper/lower lensed arches.
 * 3. Variance-Preserving Dual-Phase Differential Keplerian Flow:
 *    Inner ISCO plasma visibly races faster than outer smoky clouds while spiraling gently inward,
 *    maintaining 100% crisp turbulent contrast forever with zero wind-up moiré.
 * 4. 3-Layer Anisotropic Parallax Volumetric Equatorial Gas Stream:
 *    Sweeping filamentous backlit dust & ionized mist crossing the pitch-black shadow with
 *    differential layer drift, subtle foreground dust occlusion, and luminous silver-lined wisps.
 * 5. Anti-Aliased Dual Photon Ring & Pure Obsidian Event Horizon:
 *    Silky fwidth-antialiased n=∞ critical curve + Doppler-asymmetric n=1 sub-ring with subtle
 *    relativistic orbital light-echo shimmer and deep velvety obsidian shadow interior.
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
  uniform float uDiskInner;     // ISCO inner radius in R_s units (~2.72)
  uniform float uDiskOuter;     // Outer disk radius in R_s units (~12.0)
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
  uniform vec3 uColorViolet;    // Deep burnt umber outer ember

  uniform vec3 uSpaceVoid;      // Deep blue-black cosmic void
  uniform vec3 uSpaceGalactic;  // Galactic dust band tint
  uniform vec3 uSpaceViolet;    // Deep violet pocket tint

  varying vec3 vWorldPos;

  float ign(vec2 p) {
    return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
  }

  float sqrBH(float a) { return a * a; }

  // Variance-preserving crossfade between two staggered flow phases so contrast stays 100% crisp
  float mixVar(float a, float b, float w) {
    float invNorm = inversesqrt(max(w * w + (1.0 - w) * (1.0 - w), 0.25));
    return clamp(0.5 + (mix(a, b, w) - 0.5) * invNorm, 0.0, 1.0);
  }

  // Smooth C2 quintic 2D value noise (zero lattice creases in stretched plasma filaments)
  float flowNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    vec4 a = fract(vec4(i.x, i.x + 1.0, i.x, i.x + 1.0) * 0.1031);
    vec4 b = fract(vec4(i.y, i.y, i.y + 1.0, i.y + 1.0) * 0.11369);
    vec4 k = (a + b + 0.29) * (a * b + 13.13);
    a = fract(k * (a + b + 33.33));
    return mix(mix(a.x, a.y, u.x), mix(a.z, a.w, u.x), u.y);
  }

  // Anisotropically sheared 3-octave wispy FBM for elongated wind-swept plasma clouds (zero round spots!)
  float wispyFbm2(vec2 p) {
    const mat2 gentleTilt = mat2(0.985, -0.174, 0.174, 0.985);
    float v = 0.0;
    float a = 0.54;
    for (int i = 0; i < 3; i++) {
      v += a * flowNoise(p);
      p = gentleTilt * (p * vec2(2.08, 1.94)) + vec2(11.7, 5.3);
      a *= 0.48;
    }
    return v;
  }

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  // Smooth C2 quintic 3D value noise for true volumetric vertical disk strata
  float noise3D(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

    float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(i + vec3(1.0, 1.0, 1.0));

    float nx00 = mix(n000, n100, u.x);
    float nx10 = mix(n010, n110, u.x);
    float nx01 = mix(n001, n101, u.x);
    float nx11 = mix(n011, n111, u.x);

    return mix(mix(nx00, nx10, u.y), mix(nx01, nx11, u.y), u.z);
  }

  float fbm3(vec3 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 3; i++) {
      v += a * noise3D(p);
      p = p * 2.04 + vec3(7.3, 11.1, 5.9);
      a *= 0.48;
    }
    return v;
  }

  vec2 rotate2D(vec2 p, float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c) * p;
  }

  // Variable physical half-height H(r) of the flared 3D volumetric accretion disk (in R_s units)
  float diskHalfHeight(float rNorm) {
    float innerFlare = smoothstep(0.0, 0.24, rNorm);
    float outerTaper = pow(max(1.0 - rNorm * 0.72, 0.02), 0.90);
    return uDiskHeight * (0.18 + 1.18 * innerFlare * outerTaper);
  }

  // Calibrated 70mm IMAX Blackbody Color Curve preserving the exact champagne-ivory / rose-gold / espresso-copper soul
  vec3 blackbodyColor(float T) {
    vec3 deepEmber = uColorBronze * 0.22 + vec3(0.036, 0.010, 0.003);
    vec3 richCopper = mix(uColorBronze * 0.76, uColorAmber * 0.52, 0.34);
    vec3 col = mix(deepEmber, richCopper, smoothstep(0.01, 0.20, T));
    col = mix(col, uColorBronze, smoothstep(0.15, 0.34, T));
    col = mix(col, uColorAmber, smoothstep(0.28, 0.56, T));
    col = mix(col, uColorGold, smoothstep(0.50, 0.84, T));
    col = mix(col, uColorCore, smoothstep(0.76, 1.14, T));
    return col;
  }

  // Gravitationally lensed stars & ISCO-gap bent galactic glow along escaped world ray
  vec3 sampleLensedCosmos(vec3 worldDir, float b, float bCrit, float lensSkyAlpha, bool highDetail, out float starSpark) {
    vec3 sky = uSpaceVoid;
    if (lensSkyAlpha > 0.01) {
      vec3 galacticNormal = normalize(vec3(0.32, 0.84, 0.43));
      float bandDist = abs(dot(worldDir, galacticNormal));
      float bandMask = exp(-bandDist * bandDist * 6.8);
      float dust = noise3D(worldDir * 3.4 + vec3(1.7, -0.9, 2.3));
      sky += uSpaceGalactic * (bandMask * smoothstep(0.28, 0.82, dust) * 0.95);
      sky += uSpaceViolet * (dust * 0.22);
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

  // Evaluates a single 3D volumetric stratum of the turbulent, differentially rotating accretion disk.
  // Uses variance-preserving dual-phase Keplerian advection for silky endless motion with rich 3D depth.
  // Returns vec4(premultipliedStepRGB, stepOpacity)
  vec4 sampleDiskStratum3D(
    vec3 sampleP,
    vec3 rdInit,
    vec3 rdNorm,
    float pathWeight,
    float fineDetailWeight,
    int crossingIdx,
    bool highDetail
  ) {
    float r = length(sampleP.xz);
    if (r < uDiskInner * 0.95 || r > uDiskOuter * 1.04) {
      return vec4(0.0);
    }

    float rNorm = clamp((r - uDiskInner) / (uDiskOuter - uDiskInner), 0.0, 1.0);
    float H = diskHalfHeight(rNorm);
    float yNorm = sampleP.y / max(H, 0.01);
    float absY = abs(yNorm);
    if (absY > 1.75) {
      return vec4(0.0);
    }

    // Smooth vertical Gaussian density + zero-at-boundary feather (silky 3D cloud thickness)
    float vertDensity = exp(-0.5 * yNorm * yNorm * 2.25) * smoothstep(1.75, 0.60, absY);
    float coronaHeight = smoothstep(0.32, 1.15, absY);

    vec2 unitXZ = sampleP.xz / max(r, 0.0001);

    // --- DIFFERENTIAL KEPLERIAN DUAL-PHASE ADVECTION (Alive, Fluid, Endless Motion) ---
    // Inner ISCO plasma orbits ~4.5x faster than outer smoky clouds and gently spirals inward
    float omegaDiff = uSpinSpeed * (0.36 + 1.50 * pow(1.0 - rNorm, 1.45));
    float flowPeriod = 11.0;
    float pA = fract(uTime / flowPeriod);
    float pB = fract(uTime / flowPeriod + 0.5);
    float phaseW = abs(2.0 * pA - 1.0);
    phaseW = phaseW * phaseW * (3.0 - 2.0 * phaseW);

    float dtA = (pA - 0.5) * flowPeriod;
    float dtB = (pB - 0.5) * flowPeriod;

    // Continuous global slow background swirl + differential phase shear (never winds into rings!)
    float baseSpiral = 4.45 * pow(1.0 - rNorm, 1.24);
    float slowOrbit = uTime * uSpinSpeed * 0.16;
    float twistA = -(slowOrbit + baseSpiral + omegaDiff * dtA * 0.30);
    float twistB = -(slowOrbit + baseSpiral + omegaDiff * dtB * 0.30);

    vec2 rotA = rotate2D(unitXZ, twistA);
    vec2 rotB = rotate2D(unitXZ, twistB);

    // Subtle radial inward accretion drift in log(r) space
    float logR = log(max(r, 1.01));
    float rAdvA = rNorm + dtA * 0.007 * (0.4 + 0.6 * (1.0 - rNorm));
    float rAdvB = rNorm + dtB * 0.007 * (0.4 + 0.6 * (1.0 - rNorm));

    // 1. Multi-scale 3D volumetric swirling plasma clouds (domain-warped, zero lattice artifacts)
    vec3 c3A = vec3(rotA * (2.45 + rNorm * 1.65), rAdvA * 10.2 + yNorm * 0.72);
    vec3 c3B = vec3(rotB * (2.45 + rNorm * 1.65), rAdvB * 10.2 + yNorm * 0.72) + vec3(13.7, 7.9, 4.3);
    float macro = mixVar(fbm3(c3A), fbm3(c3B), phaseW);

    vec2 warpOff = vec2(macro * 0.96 - 0.48, -macro * 0.62 + 0.31);
    float midA = noise3D(vec3(rotA * 5.2 + warpOff, rAdvA * 20.0 + yNorm * 1.15));
    float midB = noise3D(vec3(rotB * 5.2 + warpOff, rAdvB * 20.0 + yNorm * 1.15) + vec3(9.1, 15.3, 6.7));
    float mid = mixVar(midA, midB, phaseW);

    // 2. Crisp sheared gas filaments & volumetric fluid ribbons (silky on arches, ultra-detailed across foreground!)
    float alongA = dot(rotA, vec2(7.2, 3.8));
    float alongB = dot(rotB, vec2(7.2, 3.8));
    float radFreq = highDetail ? 24.5 : 19.5;
    float radCoordA = logR * radFreq + dtA * 0.24 + 1.95 * macro + 1.65 * mid;
    float radCoordB = logR * radFreq + dtB * 0.24 + 1.95 * macro + 1.65 * mid + 7.4;

    // Band-limit higher frequencies smoothly on strongly bent/compressed lensed arches -> ZERO pixel stipple!
    float resolve = (0.34 + 0.66 * fineDetailWeight) * (highDetail ? 1.0 : 0.28);

    float whirlA = flowNoise(vec2(alongA * 1.18, radCoordA * 0.40 + yNorm * 0.92));
    float whirlB = flowNoise(vec2(alongB * 1.18, radCoordB * 0.40 + yNorm * 0.92) + vec2(11.3, 6.1));
    float whirl = mixVar(whirlA, whirlB, phaseW);

    vec2 uvA = vec2(alongA, radCoordA + whirl * 1.32);
    vec2 uvB = vec2(alongB, radCoordB + whirl * 1.32) + vec2(19.4, 8.7);

    float ribbon = mixVar(
      flowNoise(uvA * vec2(1.22, 0.78) + vec2(mid, macro) * 1.42),
      flowNoise(uvB * vec2(1.22, 0.78) + vec2(mid, macro) * 1.42),
      phaseW
    );

    float fiber = mixVar(
      flowNoise(uvA * vec2(2.65, 1.62) + vec2(whirl, ribbon) * 1.20),
      flowNoise(uvB * vec2(2.65, 1.62) + vec2(whirl, ribbon) * 1.20),
      phaseW
    );

    // Fine incandescent plasma threads & shock ridges across the entire foreground sweep
    float microThread = 0.5;
    float shockRidge = 0.0;
    if (highDetail && resolve > 0.12) {
      float mA = flowNoise(uvA * vec2(5.8, 3.15) + vec2(ribbon, fiber) * 1.28);
      float mB = flowNoise(uvB * vec2(5.8, 3.15) + vec2(ribbon, fiber) * 1.28);
      microThread = mixVar(mA, mB, phaseW);
      float ridge = 1.0 - abs(microThread * 2.0 - 1.0);
      shockRidge = ridge * ridge * resolve;
    }

    // 3. Sculpted volumetric cloud contrast: incandescent plasma rivers vs carved dark espresso-copper dust canyons
    float strata = 0.22 * macro + 0.30 * ribbon + 0.29 * fiber + 0.19 * mix(0.5, microThread, resolve);
    float plasmaThreads = exp(clamp((strata - 0.52) * 4.35, -2.8, 1.68));

    // Cooler dark dust veins concentrated in the dense midplane -> deep sculptural 3D relief even on bright regions!
    float cleftRaw = 1.0 - (0.48 * ribbon + 0.28 * fiber + 0.24 * macro);
    float darkCleft = smoothstep(0.42, 0.72, cleftRaw)
      * exp(-yNorm * yNorm * 2.35)
      * smoothstep(0.04, 0.26, rNorm);

    // Warm molten-amber subsurface rim-scattering along the backlit edges of dark volumetric dust clouds
    float dustRimScatter = smoothstep(0.30, 0.48, cleftRaw) * (1.0 - smoothstep(0.50, 0.70, cleftRaw))
      * (0.45 + 0.55 * fineDetailWeight)
      * (1.0 - rNorm * 0.42);

    // Smooth radial envelope: luminous ISCO inner rim -> long silky wispy feathered outer decay
    float innerEdge = smoothstep(uDiskInner * 0.98, uDiskInner + 0.34, r);
    float outerBase = pow(1.0 - smoothstep(0.02, 1.0, rNorm), 1.66);
    float outerFeather = mix(0.50, 1.26, smoothstep(0.16, 0.86, macro * 0.56 + ribbon * 0.44));
    float radialEnv = innerEdge * pow(clamp(outerBase * outerFeather, 0.0, 1.0), 1.08);
    if (radialEnv < 0.002) {
      return vec4(0.0);
    }

    float plasmaLanes = smoothstep(0.15, 0.86, macro * 0.36 + mid * 0.36 + ribbon * 0.28) * vertDensity;
    float hotFilaments = pow(clamp(fiber * 0.50 + shockRidge * 0.60 + coronaHeight * 0.12, 0.0, 1.0), 2.25)
      * (1.0 - rNorm * 0.38)
      * vertDensity;

    // 4. Relativistic Doppler & Gravitational Redshift g-factor (prograde approaching left sweep)
    vec3 velTangent = normalize(vec3(unitXZ.y, 0.0, -unitXZ.x));
    float cosTheta = dot(velTangent, -rdNorm);

    float beta = clamp(1.0 / sqrt(max(2.0 * r - 1.0, 1.18)), 0.0, 0.68);
    float gamma = inversesqrt(1.0 - beta * beta);
    float gravLapse = sqrt(clamp(1.0 - 1.0 / max(r, 1.05), 0.14, 1.0));
    float gFactor = clamp(gravLapse / (gamma * (1.0 - beta * cosTheta * 0.58)), 0.58, 1.48);

    // 5. Novikov-Thorne radial + vertical temperature & calibrated 70mm champagne-ivory / honey-amber / copper palette
    float innerBlaze = exp(-rNorm * 6.8);
    float baseTemp = pow(max(1.0 - rNorm, 0.0001), 0.82) * (0.62 + 0.44 * plasmaLanes)
      + innerBlaze * 0.52
      + hotFilaments * 0.34
      + dustRimScatter * 0.24
      + coronaHeight * 0.08
      - darkCleft * 0.44;

    float observedTemp = clamp(baseTemp * pow(gFactor, 0.86), 0.02, 1.38);
    vec3 col = blackbodyColor(observedTemp);

    // Signature Interstellar 70mm ivory-pearl core, warm champagne-rose penumbra & rich sculpted copper-amber wings
    vec3 pearl = mix(
      vec3(1.0, 0.70, 0.52),
      vec3(1.0, 0.94, 0.91),
      smoothstep(0.42, 1.02, observedTemp)
    );
    col = mix(col, pearl, 0.68 * (1.0 - smoothstep(0.16, 0.72, rNorm)) * (1.0 - darkCleft * 0.55));
    // Warm sunlit honey-copper bounce on mid-disk volumetric cloud crests
    col = mix(col, vec3(0.98, 0.62, 0.36), smoothstep(0.18, 0.54, rNorm) * (0.24 + 0.22 * dustRimScatter));
    // Deep espresso-ember cooling on tenuous outer smoky trails
    col = mix(col, uColorViolet, smoothstep(0.72, 1.0, rNorm) * 0.58);

    // 6. Volumetric Beer-Lambert optical depth & crisp dynamic-range calibration (zero white-out!)
    float orderAtten = (crossingIdx == 0) ? 1.0 : (crossingIdx == 1 ? 0.90 : 0.62);
    float opticalTau = radialEnv
      * (0.24 + 1.24 * plasmaLanes + darkCleft * 1.05 + innerBlaze * 0.94)
      * pathWeight;
    float opacity = clamp((1.0 - exp(-opticalTau * 1.12)) * orderAtten, 0.0, 0.985);

    float dustOcclusion = 1.0 - darkCleft * 0.80;
    float bolometricBoost = pow(gFactor, 2.02);
    float fall = 1.0 - smoothstep(0.06, 0.72, rNorm);

    // Calibrated HDR intensity so only the hottest inner ISCO core & filaments bloom white while
    // foreground & lensed arches preserve rich sculpted caramel-gold and dark espresso-copper texture!
    float radiance = (0.64 + innerBlaze * 1.48 + hotFilaments * 0.82 + dustRimScatter * 0.52)
      * bolometricBoost
      * dustOcclusion;
    radiance *= (0.30 + 0.94 * plasmaThreads) * (0.42 + 0.94 * fall);
    radiance *= mix(1.0, 0.52 + 0.92 * microThread, resolve * 0.72);

    // Preserve balanced wide-lens portrait framing without clipping mobile highlights
    if (cameraPosition.z > 30.0) {
      radiance *= 1.0 - 0.44 * smoothstep(0.31, 0.95, unitXZ.y);
    }

    return vec4(col * radiance * opacity, opacity);
  }

  // Integrates a blue-noise-jittered 3D volumetric chord across the flared disk thickness at each geodesic hit
  vec4 integrateDiskCrossing3D(vec3 hitP, float hitR, vec3 rdInit, vec3 rayDirLocal, int crossingIdx, bool highDetail, float blueNoise) {
    vec3 rdNorm = normalize(rayDirLocal);
    float rNorm = clamp((hitR - uDiskInner) / (uDiskOuter - uDiskInner), 0.0, 1.0);
    float rayBend = clamp(1.0 - dot(rdInit, rdNorm), 0.0, 1.0);
    float fineDetailWeight = (crossingIdx == 0)
      ? (1.0 - smoothstep(0.04, 0.24, rayBend))
      : 0.0;

    float slant = clamp(1.0 / (abs(rdNorm.y) + 0.28), 0.88, 2.05);

    if (highDetail && crossingIdx == 0) {
      // Desktop primary crossing: grain-free 3-stratum volumetric radiative transfer with smooth outer-rim taper
      float H = diskHalfHeight(rNorm);
      float outerChordTaper = 1.0 - smoothstep(0.55, 0.96, rNorm) * 0.78;
      float chordStep = clamp(H * slant * 0.46 * outerChordTaper, 0.04, 0.54);

      vec3 rgb = vec3(0.0);
      float tr = 1.0;

      // Stratum 1: Near-side ionized upper/lower atmospheric corona facing the camera
      vec4 sFront = sampleDiskStratum3D(hitP - rdNorm * chordStep, rdInit, rdNorm, slant * 0.32, fineDetailWeight, 0, true);
      rgb += tr * sFront.rgb;
      tr *= (1.0 - sFront.a);

      // Stratum 2: Dense turbulent magneto-rotational midplane with sculpted dark dust canyons
      if (tr > 0.02) {
        vec4 sMid = sampleDiskStratum3D(hitP, rdInit, rdNorm, slant * 0.76, fineDetailWeight, 0, true);
        rgb += tr * sMid.rgb;
        tr *= (1.0 - sMid.a);
      }

      // Stratum 3: Far-side luminous stratum glowing warmly through translucent midplane dust clefts
      if (tr > 0.02) {
        vec4 sBack = sampleDiskStratum3D(hitP + rdNorm * chordStep, rdInit, rdNorm, slant * 0.34, fineDetailWeight * 0.72, 0, true);
        rgb += tr * sBack.rgb;
        tr *= (1.0 - sBack.a);
      }

      return vec4(rgb, 1.0 - tr);
    }

    if (highDetail && crossingIdx == 1) {
      // Desktop secondary lensed arch: 2-stratum volumetric blend for lush silky 3D depth over & under the shadow
      float H = diskHalfHeight(rNorm);
      float outerChordTaper = 1.0 - smoothstep(0.55, 0.96, rNorm) * 0.78;
      float chordStep = clamp(H * slant * 0.38 * outerChordTaper, 0.04, 0.44);

      vec4 sMid = sampleDiskStratum3D(hitP, rdInit, rdNorm, slant * 0.74, 0.0, 1, true);
      vec3 rgb = sMid.rgb;
      float tr = 1.0 - sMid.a;

      if (tr > 0.03) {
        vec4 sHalo = sampleDiskStratum3D(hitP - rdNorm * chordStep, rdInit, rdNorm, slant * 0.32, 0.0, 1, true);
        rgb += tr * sHalo.rgb;
        tr *= (1.0 - sHalo.a);
      }

      return vec4(rgb, 1.0 - tr);
    }

    // Mobile tier or higher-order crossing: clean single-slab volumetric integration
    return sampleDiskStratum3D(hitP, rdInit, rdNorm, slant * 1.10, fineDetailWeight, crossingIdx, highDetail);
  }

  // Evaluates an elongated, wind-sheared volumetric parallax layer of the foreground equatorial gas stream.
  // Anisotropic 10:1 flow stretching creates silky streaming smoky tendrils (never blotchy round spots!).
  void evalPlumeLayer(
    float x,
    float h,
    float timeSpeed,
    float freqScale,
    float seed,
    float widthAA,
    out float smokeDensity,
    out float dustVeil,
    out float silverEdge
  ) {
    float period = 14.0;
    float pA = fract(uTime / period + seed * 0.13);
    float pB = fract(uTime / period + seed * 0.13 + 0.5);
    float w = abs(2.0 * pA - 1.0);
    w = w * w * (3.0 - 2.0 * w);

    // Strong horizontal wind-shear along orbital flow direction (+X right-to-left or approaching drift)
    float driftA = x * 0.52 * freqScale - uTime * timeSpeed - (pA - 0.5) * 0.90;
    float driftB = x * 0.52 * freqScale - uTime * timeSpeed - (pB - 0.5) * 0.90;
    float hScaled = h * 5.2 * freqScale;

    // Gentle vertical undulation so gas strands curve organically like ionized smoke
    float swellA = flowNoise(vec2(driftA * 0.85, hScaled * 0.45) + vec2(seed * 2.3, seed * 1.1));
    float swellB = flowNoise(vec2(driftB * 0.85, hScaled * 0.45) + vec2(seed * 2.3 + 7.1, seed * 1.1 + 4.3));
    float swell = mixVar(swellA, swellB, w);

    float hCurved = hScaled + (swell - 0.5) * 1.35;

    // Long, continuous, anisotropically sheared gas ribbons (zero circular blotches!)
    float cA = wispyFbm2(vec2(driftA * 1.15, hCurved * 1.25) + vec2(seed * 3.1, seed * 1.7));
    float cB = wispyFbm2(vec2(driftB * 1.15, hCurved * 1.25) + vec2(seed * 3.1 + 9.4, seed * 1.7 + 5.2));
    float cloud = mixVar(cA, cB, w);

    float wA = flowNoise(vec2(driftA * 2.8, hCurved * 3.8) + vec2(cloud * 1.9, (swell - 0.5) * 1.4));
    float wB = flowNoise(vec2(driftB * 2.8, hCurved * 3.8) + vec2(cloud * 1.9 + 7.2, (swell - 0.5) * 1.4 + 3.8));
    float wisps = mixVar(wA, wB, w);

    float fine = flowNoise(vec2(driftA * 6.8, hCurved * 9.5) + vec2(wisps * 1.65, cloud * 1.15));
    fine = mix(fine, 0.5, smoothstep(0.009, 0.034, widthAA));

    float combined = 0.28 * cloud + 0.44 * wisps + 0.28 * fine;
    smokeDensity = exp(clamp((combined - 0.52) * 4.75, -2.5, 1.85));

    // Delicate elongated smoky dust filaments (smooth linear veins, never dark spots!)
    float darkRaw = 1.0 - (0.56 * wisps + 0.44 * cloud);
    dustVeil = smoothstep(0.50, 0.84, darkRaw);

    // Incandescent forward-scattered silver-lining along wispy gas edges
    silverEdge = smoothstep(0.40, 0.56, darkRaw) * (1.0 - smoothstep(0.58, 0.78, darkRaw));
  }

  void main() {
    vec3 ro = (uInvModelMatrix * vec4(cameraPosition, 1.0)).xyz / uScale;
    vec3 wp = (uInvModelMatrix * vec4(vWorldPos, 1.0)).xyz / uScale;
    vec3 rd = normalize(wp - ro);

    float maxTraceR = uDiskOuter * 1.18;

    vec3 roCrossRd = cross(ro, rd);
    float bSq = dot(roCrossRd, roCrossRd);
    float b = sqrt(bSq);
    if (b > maxTraceR) discard;

    // Uniform-control-flow screen-space derivative for silky anti-aliasing
    float aaB = clamp(fwidth(b), 0.010, 0.088);
    float bCrit = 2.598076;
    bool highDetail = uDetailTier > 0.5;

    float roDotRd = dot(ro, rd);
    float roSq = dot(ro, ro);
    float disc = roDotRd * roDotRd - (roSq - maxTraceR * maxTraceR);
    if (disc < 0.0) discard;
    float tStart = max(0.0, -roDotRd - sqrt(disc));

    float blueNoise = ign(gl_FragCoord.xy);
    float jitterScale = 0.026 * smoothstep(0.05, 0.30, abs(b - bCrit));
    float jitter = (blueNoise - 0.5) * jitterScale;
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

    // Pure-ALU Adaptive Symplectic Null-Geodesic Integration (SIMD-clean, zero noise in loop!)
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

      // Curvature-adaptive step: fine near photon sphere, swift across outer space
      float dt = clamp((r - 0.62) * 0.205, 0.070, 1.08);

      vec3 prevPos = pos;

      vec3 acc = -1.5 * h2 * pos / (r2 * r2 * r);
      vel += acc * dt;
      pos += vel * dt;

      // Exact equatorial plane crossing (y = 0) -> jittered 3D volumetric chord radiative transfer
      if (prevPos.y * pos.y <= 0.0 && (abs(prevPos.y) + abs(pos.y)) > 0.0) {
        float frac = abs(prevPos.y) / (abs(prevPos.y) + abs(pos.y) + 1e-6);
        vec3 hitP = mix(prevPos, pos, frac);
        float hitR = length(hitP.xz);

        if (hitR >= uDiskInner * 0.96 && hitR <= uDiskOuter * 1.02) {
          float subRingStability = (planeCrossings >= 1 && minR < (uDiskInner - 0.12))
            ? smoothstep(bCrit + 0.06, bCrit + 0.36, b)
            : 1.0;

          if (subRingStability > 0.01) {
            vec4 diskSample = integrateDiskCrossing3D(hitP, hitR, rd, vel, crossings, highDetail, blueNoise);
            accumColor += transmittance * diskSample.rgb * subRingStability;
            transmittance *= (1.0 - diskSample.a * subRingStability);
          }
          crossings++;
          if (transmittance < 0.014) break;
        }
        planeCrossings++;
      }
    }

    // Analytical anti-aliased Event Horizon silhouette
    float analyticalHorizon = 1.0 - smoothstep(bCrit - aaB * 1.15, bCrit + aaB * 1.15, b);
    float horizonMask = hitHorizon ? 1.0 : analyticalHorizon;

    // Screen-Space Anti-Aliased Dual Photon Ring (n = ∞ critical curve + n = 1 Doppler-asymmetric sub-ring)
    vec3 diskSpinAxis = vec3(0.0, 1.0, 0.0);
    vec3 approachAxis = normalize(cross(-rd, diskSpinAxis)); // points toward -X (left approaching side)
    vec3 radialScreen = normalize(length(roCrossRd) < 1e-5 ? vec3(1.0, 0.0, 0.0) : cross(rd, roCrossRd));
    float leftSide = clamp(dot(radialScreen, approachAxis), -1.0, 1.0);
    float ringDoppler = clamp(1.0 + leftSide * 0.46, 0.48, 1.50);

    // Subtle relativistic orbital light-echo shimmer traveling around the photon ring
    float ringAngle = atan(radialScreen.y, leftSide);
    float ringShimmer = 0.92 + 0.08 * sin(ringAngle * 2.0 - uTime * 0.65)
      + 0.05 * sin(ringAngle * 5.0 + uTime * 1.15);

    float ringSigma = max(0.011, aaB * 0.76);
    float photonDist = abs(b - bCrit);
    float primaryPhotonRing = exp(-sqrBH(photonDist / ringSigma))
      * (1.72 * clamp(0.036 / ringSigma, 0.74, 1.18));

    float subRingSigma = max(0.044, aaB * 1.18);
    float secondarySubRing = exp(-sqrBH((b - (bCrit + 0.092)) / subRingSigma))
      * 0.115
      * smoothstep(bCrit - aaB, bCrit + aaB * 1.4, b)
      * clamp(0.76 + leftSide * 0.56, 0.32, 1.42);

    // Smoothly taper the photon ring right as it dives behind the front equatorial disk plane
    float frontEquatorialMask = smoothstep(0.03, 0.25, minFrontEqY);
    vec3 photonCol = mix(uColorGold, uColorCore, clamp(0.84 + leftSide * 0.15, 0.62, 0.99))
      * (primaryPhotonRing + secondarySubRing)
      * ringDoppler
      * ringShimmer
      * frontEquatorialMask;

    accumColor += pow(transmittance, 2.3) * photonCol;

    // Continuous World-Space Gravitational Lensing of Background Sky & Einstein-Ring Stars
    float lensSkyAlpha = 0.0;
    if (horizonMask < 0.99 && transmittance > 0.02 && b < 8.4) {
      mat3 localToWorld = mat3(uModelMatrix);
      vec3 escapedWorldDir = normalize(localToWorld * normalize(vel));
      vec3 straightWorldDir = normalize(vWorldPos - cameraPosition);
      float deflection = clamp(1.0 - dot(straightWorldDir, escapedWorldDir), 0.0, 2.0);

      lensSkyAlpha = (1.0 - horizonMask)
        * (1.0 - smoothstep(bCrit + 0.18, 4.10, b))
        * smoothstep(bCrit - aaB, bCrit + aaB * 1.4, b)
        * 0.88;

      float starSpark = 0.0;
      vec3 lensedCosmos = sampleLensedCosmos(escapedWorldDir, b, bCrit, lensSkyAlpha, highDetail, starSpark);

      float einsteinStarWeight = (1.0 - horizonMask)
        * (1.0 - smoothstep(3.1, 8.4, b))
        * smoothstep(0.005, 0.11, deflection);

      vec3 lensedContrib = mix(lensedCosmos - uSpaceVoid, lensedCosmos, lensSkyAlpha);
      accumColor += transmittance * lensedContrib * max(lensSkyAlpha, einsteinStarWeight * clamp(starSpark * 2.2, 0.0, 1.0));
    }

    // Restrained 70mm IMAX Optical Glare & Pure Velvety Obsidian Event Horizon Interior
    float outsideShadow = 1.0 - horizonMask;
    float coreProximity = exp(-max(0.0, b - bCrit * 0.85) * 0.25);
    float shadowVeil = mix(
      0.026 * exp(-max(0.0, b - bCrit) * 0.54),
      0.0008 * exp(-sqrBH((bCrit - b) / 0.36)),
      horizonMask
    );
    vec3 veilTint = mix(vec3(0.09, 0.05, 0.022), uColorGold, 0.44);
    accumColor += veilTint * shadowVeil * (0.40 + 0.60 * transmittance);

    // Keep warm equatorial atmospheric scatter strictly outside the pitch-black shadow core
    float equatorHaze = exp(-closestAnyY * 0.85) * coreProximity * 0.088 * (0.02 + 0.98 * outsideShadow);
    accumColor += mix(uColorAmber, uColorGold, 0.58) * equatorHaze * (0.32 + 0.68 * transmittance);

    // Forward scattering in the ionized inner atmosphere hugging the photon sphere
    vec3 axis = normalize(-ro);
    vec3 tangent = normalize(cross(axis, diskSpinAxis));
    vec3 pole = cross(tangent, axis);
    vec2 screen = vec2(dot(rd, tangent), dot(rd, pole)) * length(ro) / max(0.15, dot(axis, rd));
    float delta = b - bCrit;
    float arch = exp(-sqrBH((delta - 0.40) / 0.84));
    float penumbra = exp(-abs(delta) * 3.45);
    float approach = smoothstep(-0.72, 0.92, leftSide);
    vec3 ivory = vec3(1.0, 0.76, 0.46);
    vec3 dusk = vec3(0.84, 0.48, 0.24);
    // Keep inner atmospheric penumbra hugging the rim without washing out the pitch-black center of the shadow
    float innerHaloGuard = mix(1.0, exp(-sqrBH(max(0.0, -delta) / 0.58)), horizonMask);
    accumColor += (ivory * arch * (0.088 + 0.195 * approach) + vec3(1.0, 0.83, 0.55) * penumbra * 0.155) * innerHaloGuard;
    accumColor += dusk * 0.084 * exp(-sqrBH((delta - 0.76) / 2.20))
      * (0.46 + 0.54 * approach)
      * (1.0 - 0.74 * horizonMask);

    // --- 3-LAYER ANISOTROPIC PARALLAX VOLUMETRIC FOREGROUND EQUATORIAL GAS STREAM ---
    // Silky wind-sheared backlit plasma & smoky tendrils sweeping across the event horizon with
    // subtle physical Beer-Lambert occlusion and glowing golden-ivory silver-lined edges.
    float x = screen.x;
    bool wideLens = cameraPosition.z > 30.0;
    float hBase = wideLens ? screen.y + 1.38 - 0.013 * x : screen.y - 0.51 - 0.083 * x;
    float widthAA = max(fwidth(hBase), 0.001);
    float envelope = exp(-sqrBH(hBase / 0.72)) * exp(-sqrBH((x + 0.35) / 6.9)) * (wideLens ? 0.54 : 1.0);

    if (envelope > 0.001) {
      float tail = smoothstep(-7.3, -2.5, x);
      float contact = exp(-sqrBH((x + 3.05) / 1.52));
      float edgeScale = smoothstep(-5.6, -1.35, x);

      // Layer 1 (Far diffused incandescent mist)
      float sBack, dBack, eBack;
      evalPlumeLayer(x, hBase + 0.025, 0.11, 0.82, 1.0, widthAA, sBack, dBack, eBack);

      // Layer 2 (Mid primary sheared backlit gas filaments)
      float sMid, dMid, eMid;
      evalPlumeLayer(x, hBase, 0.17, 1.12, 3.7, widthAA, sMid, dMid, eMid);

      // Layer 3 (Near fast-drifting fine ionized wisps & smoky dust threads on desktop)
      float sFront = sMid;
      float dFront = dMid;
      float eFront = eMid;
      if (highDetail) {
        evalPlumeLayer(x, hBase - 0.020, 0.24, 1.50, 7.3, widthAA, sFront, dFront, eFront);
      }

      float smoke = 0.28 * sBack + 0.44 * sMid + 0.28 * sFront;
      float dustSilhouette = (0.35 * dMid + 0.65 * dFront) * envelope * (0.45 + 0.55 * edgeScale);
      float silverLining = (0.45 * eMid + 0.55 * eFront) * envelope;

      // Subtle filamentous foreground dust absorption (gently veils the photon ring without blotches!)
      float absorb = clamp(dustSilhouette * 0.34 * exp(-sqrBH(hBase / 0.42)), 0.0, 0.36);
      accumColor *= (1.0 - absorb);

      // Soft curved filamentary core ribbons with organic wind-shear undulation
      float wBand = 0.112 + 0.026 * abs(x);
      float hWarp = (sMid - 1.0) * 0.024 + (dFront - 0.5) * 0.018;
      float streak = exp(-sqrBH((hBase + hWarp) / wBand));
      float coreRibbon = 0.17 * exp(-sqrBH(hBase / 0.38)) + 0.64 * streak;

      vec3 warmCopper = vec3(0.84, 0.35, 0.095);
      vec3 tone = mix(warmCopper, ivory, tail);
      vec3 pearlHot = vec3(1.0, 0.90, 0.72);

      // Volumetric forward-scattered radiance: bright approaching contact + backlit wispy smoke
      float scatter = (0.20 + contact * 1.32) * (0.34 + smoke * 0.66);
      float dustShade = 1.0 - dustSilhouette * 0.26;

      accumColor += tone * envelope * (scatter * (0.20 + streak * 1.72) + 0.052 * smoke) * dustShade;
      accumColor += ivory * coreRibbon * edgeScale * envelope * (0.60 + 0.54 * smoke) * dustShade;
      accumColor += pearlHot * silverLining * (0.26 + 0.44 * contact + 0.32 * streak) * edgeScale;
      accumColor += ivory * 0.125 * edgeScale * envelope * (1.0 - dustSilhouette * 0.22);
      // Warm dusty underside bounce below the main equatorial plume
      accumColor += vec3(0.74, 0.29, 0.085) * tail * contact * smoke * 0.40 * exp(-sqrBH((hBase + 0.36) / 0.46));
    }

    // Premultiplied Alpha Compositing
    float outerFade = 1.0 - smoothstep(maxTraceR * 0.78, maxTraceR, b);
    accumColor *= outerFade;

    float diskAndLensAlpha = clamp((1.0 - transmittance * (1.0 - lensSkyAlpha)) * outerFade, 0.0, 0.99);
    float outAlpha = max(horizonMask, diskAndLensAlpha);

    // Backlit distant orbiting moon with soft atmospheric crescent limb scattering (scale cue)
    vec3 eyeRay = normalize(vWorldPos - cameraPosition);
    vec2 moonCenter = wideLens ? vec2(-0.019, 0.362) : vec2(-0.226, 0.174);
    float moonRadius = wideLens ? 0.0116 : 0.0143;
    vec2 face = (eyeRay.xy / max(0.01, -eyeRay.z) - moonCenter) / moonRadius;
    float rho = length(face);
    float edge = max(0.012, fwidth(rho) * 0.68);
    float coverage = 1.0 - smoothstep(1.0 - edge, 1.0 + edge, rho);
    if (coverage > 0.001) {
      float z = sqrt(max(0.0, 1.0 - rho * rho));
      vec3 mNorm = vec3(face, z);
      float diffuse = max(0.0, dot(mNorm, normalize(vec3(0.70, -0.24, -0.86))));
      float terminator = smoothstep(-0.08, 0.55, diffuse);
      float crescent = exp(-sqrBH((rho - 0.92) / max(0.085, edge)))
        * smoothstep(0.12, 0.88, face.x - 0.28 * face.y);
      float atmoRim = exp(-sqrBH((rho - 0.97) / max(0.045, edge)))
        * smoothstep(0.20, 0.95, face.x - 0.25 * face.y);
      vec3 moonLight = vec3(0.006, 0.0062, 0.008)
        + ivory * (0.14 * terminator + 0.40 * crescent)
        + vec3(1.0, 0.92, 0.78) * atmoRim * 0.28;
      accumColor = mix(accumColor, moonLight, coverage);
      outAlpha = mix(outAlpha, 1.0, coverage);
    }

    // Mobile skips the floating-point composer. Roll off its bright filaments here with matching ACES curve.
    if (!highDetail) {
      vec3 a = max(vec3(0.0), accumColor) * 1.15;
      accumColor = clamp((a * (2.51 * a + 0.03)) / (a * (2.43 * a + 0.59) + 0.14), 0.0, 1.0);
    }

    if (outAlpha < 0.002 && max(accumColor.r, max(accumColor.g, accumColor.b)) < 0.002) {
      discard;
    }

    gl_FragColor = vec4(accumColor, outAlpha);
  }
`;
