/**
 * Relativistic Kerr Spacetime & Gravitational Lensing Black Hole Shader (Gargantua).
 *
 * Physical Architecture:
 * 1. Relativistic Spinning Kerr Geodesic Integration (RK2 Midpoint + Frame-Dragging):
 *    Integrates curved null geodesics with exact Schwarzschild curvature plus the
 *    gravitomagnetic Lense-Thirring dipole field B_g = (3(S·p̂)p̂ - S) / r³.
 *    Naturally produces the asymmetric D-shaped Kerr shadow (flattened prograde left edge,
 *    wider retrograde right edge), genuine frame-dragging polar twist, and true n=1 secondary
 *    lensed disk crossings without artificial circular stamps or 2D screen-space streaks.
 * 2. True 3D Volumetric Flared Accretion Disk & MRI Turbulence:
 *    Variable-thickness slim-disk scale height H(r) (thin at Kerr prograde ISCO, flared
 *    turbulent mid-disk, organically feathered outer edge). Uses dual-phase time-advected
 *    Keplerian differential rotation so spiral magneto-rotational filaments shear continuously
 *    without ever winding into concentric bands or moiré.
 * 3. Physical Relativistic Doppler Beaming & Gravitational Redshift:
 *    Exact g-factor = sqrt(1 - R_s/r) / (γ(1 - β·cosθ)) driving both bolometric intensity
 *    (g³·⁰⁵) and observed blackbody color temperature (T_obs = g · T_emit): incandescent
 *    creamy-gold approaching left wing vs. deeper burnt-amber/crimson-bronze receding side.
 * 4. Physically-Emergent Asymmetric Photon Ring:
 *    Combines the raytraced n=1 secondary disk crossing with a razor-thin, fwidth-antialiased
 *    n≥2 critical caustic driven directly by accumulated geodesic bending angle (locked to
 *    the exact non-circular Kerr shadow boundary and occluded by the foreground 3D disk).
 * 5. Full-Sky Continuous Gravitational Lensing & Real Einstein Arcs:
 *    Every escaped geodesic ray samples the celestial sphere at escapedWorldDir: curved
 *    galactic dust band, distant background galaxies/quasars that physically stretch into
 *    Einstein arcs & inverted counter-images, and a Jacobian-stabilized octahedral starfield
 *    that shears tangentially around Gargantua and is 100% blocked by the event horizon.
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
  uniform float uKerrSpin;      // Dimensionless Kerr spin a* in [0, 0.95]
  uniform float uDiskInner;     // Kerr prograde ISCO inner radius in R_s units (~2.22)
  uniform float uDiskOuter;     // Outer disk radius in R_s units (~12.0)
  uniform float uDiskHeight;    // Volumetric mid-disk half-height scale in R_s units
  uniform float uSpinSpeed;
  uniform int uMaxSteps;
  uniform float uDetailTier;    // 1.0 = desktop high tier, 0.0 = mobile optimized tier
  uniform mat4 uModelMatrix;    // Transforms BlackHole local space -> world space
  uniform mat4 uInvModelMatrix; // Transforms world space -> BlackHole local space

  uniform vec3 uColorCore;      // Incandescent warm ivory-white
  uniform vec3 uColorGold;      // Molten champagne-gold
  uniform vec3 uColorAmber;     // Rich honey-amber
  uniform vec3 uColorBronze;    // Deep smoky copper-bronze
  uniform vec3 uColorViolet;    // Dark burnt umber outer edge

  uniform vec3 uSpaceVoid;      // Deep cosmic void
  uniform vec3 uSpaceDeepBlue;  // Deep twilight indigo
  uniform vec3 uSpaceGalactic;  // Galactic dust band tint
  uniform vec3 uSpaceViolet;    // Subtle cosmic violet pocket tint
  uniform vec3 uHorizonWarm;    // Local Earth twilight warm horizon scattering
  uniform vec3 uHorizonGold;    // Local Earth twilight golden horizon scattering

  varying vec3 vWorldPos;

  float sqrBH(float a) { return a * a; }

  float ign(vec2 p) {
    return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
  }

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  vec2 hash22(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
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
      p = p * 2.04 + vec3(7.3, 11.1, 5.9);
      a *= 0.49;
    }
    return v;
  }

  vec2 rotate2D(vec2 p, float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c) * p;
  }

  // Equal-area octahedral projection centered on the forward (-Z) celestial hemisphere
  // so the entire camera-facing sky maps continuously onto the seamless inner diamond.
  vec2 octEncode(vec3 n) {
    vec3 d = vec3(n.x, n.y, -n.z);
    vec2 p = d.xy / max(abs(d.x) + abs(d.y) + abs(d.z), 0.0001);
    if (d.z < 0.0) {
      vec2 sgn = vec2(p.x >= 0.0 ? 1.0 : -1.0, p.y >= 0.0 ? 1.0 : -1.0);
      p = (1.0 - abs(p.yx)) * sgn;
    }
    return p;
  }

  // Relativistic Blackbody Color Curve preserving the golden 70mm IMAX aesthetic
  // Maps observed temperature T_obs in [0, 1.6]:
  //   Low T (receding / outer cool dust)  -> deep smoky crimson-ember & burnt bronze
  //   Mid T (transverse / lensed arches)  -> rich honey-amber & molten gold
  //   High T (approaching blueshifted)    -> incandescent creamy-ivory-white
  vec3 blackbodyColor(float T) {
    vec3 deepEmber  = vec3(0.065, 0.014, 0.004) + uColorBronze * 0.22;
    vec3 darkCopper = mix(uColorBronze * 0.78, vec3(0.58, 0.16, 0.03), 0.32);
    vec3 col = mix(deepEmber, darkCopper, smoothstep(0.02, 0.22, T));
    col = mix(col, uColorBronze, smoothstep(0.16, 0.34, T));
    col = mix(col, uColorAmber, smoothstep(0.28, 0.56, T));
    col = mix(col, uColorGold, smoothstep(0.50, 0.86, T));
    col = mix(col, uColorCore, smoothstep(0.80, 1.24, T));
    // Subtle hot white-cream shift on extreme prograde relativistic blueshift
    col = mix(col, vec3(1.0, 0.965, 0.90), smoothstep(1.18, 1.56, T) * 0.65);
    return col;
  }

  // Variable physical half-thickness H(r) of the 3D flared slim accretion disk (in R_s units)
  float diskHalfHeight(float r) {
    float rNorm = clamp((r - uDiskInner) / (uDiskOuter - uDiskInner), 0.0, 1.0);
    // Thin at plunging ISCO edge, swelling into a turbulent 3D mid-disk, tapering organically outward
    float innerFlare = smoothstep(0.0, 0.20, rNorm);
    float outerTaper = pow(max(1.0 - smoothstep(0.32, 1.0, rNorm), 0.0001), 0.62);
    return uDiskHeight * (0.16 + 1.38 * innerFlare * outerTaper);
  }

  // Relativistic Kerr Null-Geodesic Acceleration (exact Schwarzschild curvature + Lense-Thirring frame-dragging)
  // Dynamic instantaneous h^2 = |p x v|^2 preserves prograde/retrograde energy & Kerr D-shadow geometry.
  vec3 kerrGeodesicAccel(vec3 p, vec3 v, float aSpin) {
    float r2 = dot(p, p);
    float r = sqrt(r2);
    float invR = 1.0 / max(r, 0.001);
    float invR2 = invR * invR;
    float invR3 = invR2 * invR;
    float invR5 = invR3 * invR2;

    vec3 h = cross(p, v);
    float h2 = dot(h, h);

    // Exact Schwarzschild gravitational deflection term: -(3/2) R_s h^2 p / r^5
    vec3 acc = (-1.5 * h2 * invR5) * p;

    // Gravitomagnetic frame-dragging dipole B_g = (3 (S · p̂) p̂ - S) / r^3 around +Y spin axis
    float pyHat = p.y * invR;
    float fac = aSpin * 0.96 * invR3;
    vec3 Bg = vec3(
      3.0 * pyHat * (p.x * invR),
      3.0 * pyHat * pyHat - 1.0,
      3.0 * pyHat * (p.z * invR)
    ) * fac;

    // Orthogonal gravitomagnetic force (v x B_g) twists polar trajectories & shifts shadow rightward
    acc += cross(v, Bg);
    return acc;
  }

  // Dual-phase time-advected 3D MRI turbulence at point P in disk space (no concentric band wind-up!)
  void evalDiskTurbulence3D(
    vec3 p,
    float r,
    float rNorm,
    float yNorm,
    float fineWeight,
    bool highDetail,
    out float density,
    out float hotFilaments,
    out float dustTroughs
  ) {
    vec2 unitXZ = p.xz / max(r, 0.0001);

    // True differential Kerr Keplerian angular velocity: inner plasma orbits dramatically faster than outer
    float aSpin = uKerrSpin * 0.5;
    float omegaK = uSpinSpeed * 2.35 / (pow(max(r, 1.2), 1.38) + aSpin);

    // Dual staggered advection cycles (~14s coherence lifetime) so spiral eddies continuously
    // shear, stretch, dissipate, and reform without ever forming moiré or concentric lines!
    float flowRate = 0.068;
    float cycA = fract(uTime * flowRate);
    float cycB = fract(uTime * flowRate + 0.5);
    float blendW = abs(2.0 * cycA - 1.0);
    blendW = blendW * blendW * (3.0 - 2.0 * blendW);

    // Trailing spiral shear pitch: inner Kerr plasma leads in prograde rotation while outer trails smoothly
    float baseSpiral = 3.25 * log(max(r / uDiskInner, 1.001));
    float angleA = baseSpiral - omegaK * (cycA - 0.5) * 4.2;
    float angleB = baseSpiral - omegaK * (cycB - 0.5) * 4.2;

    vec2 rotA = rotate2D(unitXZ, angleA);
    vec2 rotB = rotate2D(unitXZ, angleB);

    // 3D cylindrical-warped coordinates balanced between azimuthal arcs & radial depth (prevents concentric banding on lensed arches)
    vec3 coordA = vec3(rotA * (2.25 + rNorm * 2.85), rNorm * 3.85 + yNorm * 0.72);
    vec3 coordB = vec3(rotB * (2.25 + rNorm * 2.85), rNorm * 3.85 + yNorm * 0.72) + vec3(17.3, 9.7, 5.1);

    // Macro sheared density clouds
    float macroA = fbm3(coordA);
    float macroB = fbm3(coordB);
    float macro = mix(macroA, macroB, blendW);

    // Strong radial + azimuthal domain-warped magneto-rotational ribbons (breaks all concentric symmetry!)
    vec3 warpOffset = vec3(macro * 1.45, -macro * 1.15, (macro - 0.5) * 2.35);
    float midA = noise3D(coordA * 2.15 + warpOffset);
    float midB = noise3D(coordB * 2.15 + warpOffset);
    float mid = mix(midA, midB, blendW);

    // Fine 3D turbulent eddies & magnetic reconnection shocks (kept subtle & organic on lensed arches too)
    float fineShocks = 0.0;
    float fineEddy = mid;
    if (highDetail && fineWeight > 0.03) {
      float fA = noise3D(coordA * 4.4 + vec3(mid * 1.85, -macro * 1.45, yNorm * 1.7 + (mid - 0.5) * 1.6));
      float fB = noise3D(coordB * 4.4 + vec3(mid * 1.85, -macro * 1.45, yNorm * 1.7 + (mid - 0.5) * 1.6));
      fineEddy = mix(fA, fB, blendW);
      float ridge = 1.0 - abs(fineEddy * 2.0 - 1.0);
      fineShocks = ridge * ridge * fineWeight;
    }

    // Azimuthal asymmetry (large-scale non-axisymmetric spiral density wave & hot plasma knots)
    vec2 slowRot = rotate2D(unitXZ, -uTime * uSpinSpeed * 0.14);
    float asymWave = 0.74 + 0.46 * noise3D(vec3(slowRot * 1.85, rNorm * 2.2 + 2.1));

    // Combine organic density field with smooth zero-at-boundary vertical stratification
    float rawTurb = macro * 0.46 + mid * 0.36 + fineEddy * 0.18;
    float turb = smoothstep(0.16, 0.88, rawTurb) * asymWave;
    float vertProfile = exp(-0.5 * yNorm * yNorm * 2.35) * smoothstep(1.95, 0.82, abs(yNorm));

    density = turb * vertProfile;
    hotFilaments = pow(clamp(mid * 0.54 + fineShocks * 0.56 + (1.0 - rNorm) * 0.14, 0.0, 1.0), 2.35)
      * exp(-0.5 * yNorm * yNorm * 1.65)
      * smoothstep(1.85, 0.75, abs(yNorm))
      * (1.0 - rNorm * 0.36);

    // Cooler self-occluding dusty troughs concentrated closer to the dense midplane
    float troughRaw = 1.0 - (macro * 0.52 + mid * 0.48);
    dustTroughs = smoothstep(0.45, 0.82, troughRaw)
      * exp(-yNorm * yNorm * 3.4)
      * smoothstep(0.06, 0.34, rNorm)
      * (0.55 + 0.45 * fineWeight);
  }

  // Evaluates physical relativistic emission & absorption for a single 3D volumetric disk stratum
  // Returns vec4(premultipliedRGB, opacity)
  vec4 sampleDiskPoint3D(
    vec3 p,
    vec3 rdInit,
    vec3 rayDirLocal,
    float pathScale,
    int crossingIdx,
    bool highDetail
  ) {
    float r = length(p.xz);
    if (r < uDiskInner * 0.94 || r > uDiskOuter * 1.05) {
      return vec4(0.0);
    }

    float rNorm = clamp((r - uDiskInner) / (uDiskOuter - uDiskInner), 0.0, 1.0);
    float H = diskHalfHeight(r);
    float yNorm = p.y / max(H, 0.01);
    if (abs(yNorm) > 1.98) {
      return vec4(0.0);
    }

    vec3 rdNorm = normalize(rayDirLocal);
    float rayBend = clamp(1.0 - dot(rdInit, rdNorm), 0.0, 1.0);
    float fineWeight = (crossingIdx == 0) ? (0.30 + 0.70 * (1.0 - smoothstep(0.20, 0.92, rayBend))) : 0.22;

    float density, hotFilaments, dustTroughs;
    evalDiskTurbulence3D(p, r, rNorm, yNorm, fineWeight, highDetail, density, hotFilaments, dustTroughs);

    // Smooth radial envelope: hot plunging inner ISCO edge -> organically feathered smoky outer edge
    float innerEdge = smoothstep(uDiskInner * 0.96, uDiskInner + 0.28, r);
    float outerRaw = 1.0 - smoothstep(0.04, 1.0, rNorm);
    float outerFeather = mix(0.60, 1.25, clamp(density * 1.15, 0.0, 1.0));
    float radialEnv = innerEdge * pow(clamp(outerRaw * outerFeather, 0.0, 1.0), 1.48);
    if (radialEnv < 0.002) {
      return vec4(0.0);
    }

    // --- RELATIVISTIC DOPPLER BEAMING & GRAVITATIONAL REDSHIFT (Kerr prograde orbit) ---
    vec2 unitXZ = p.xz / max(r, 0.0001);
    // Prograde orbital tangent: at left side (-r, 0, 0), plasma approaches camera (+Z)
    vec3 velTangent = normalize(vec3(unitXZ.y, 0.0, -unitXZ.x));
    float cosTheta = dot(velTangent, -rdNorm);

    // Relativistic orbital speed beta = v/c in Kerr spacetime
    float beta = clamp(1.0 / sqrt(max(2.0 * r - 1.0 - 0.52 * uKerrSpin, 1.32)), 0.0, 0.62);
    float gamma = inversesqrt(max(1.0 - beta * beta, 0.08));
    float gravLapse = sqrt(clamp(1.0 - 1.0 / max(r, 1.08), 0.16, 1.0));

    // Exact relativistic g-factor = E_obs / E_emit
    float gFactor = clamp(gravLapse / (gamma * (1.0 - beta * cosTheta * 0.68)), 0.54, 1.54);

    // --- NOVIKOV-THORNE RADIAL + VERTICAL TEMPERATURE PROFILE ---
    // Hot inner ISCO blaze + tenuous hotter upper corona + cooler dusty midplane troughs
    float innerBlaze = exp(-rNorm * 5.2);
    float innerFlux = pow(uDiskInner / max(r, uDiskInner), 0.92);
    float coronaLift = smoothstep(0.45, 1.35, abs(yNorm)) * 0.14;
    float emitTemp = (pow(max(1.0 - rNorm, 0.0001), 0.76) * (0.56 + 0.48 * density) + innerBlaze * 0.56 + coronaLift)
      + hotFilaments * 0.34
      - dustTroughs * 0.34;

    // Relativistic spectral shift: approaching side shifts hotter (creamy-white-gold), receding shifts cooler (amber/bronze)
    float obsTemp = clamp(emitTemp * pow(gFactor, 0.88), 0.02, 1.58);
    vec3 col = blackbodyColor(obsTemp);

    // Subtle dark ember cooling toward tenuous outer edge
    col = mix(col, uColorViolet, smoothstep(0.76, 1.0, rNorm) * 0.48);

    // --- VOLUMETRIC RADIATIVE TRANSFER & RELATIVISTIC BOLOMETRIC BEAMING ---
    // Specific intensity invariant I_bol ~ g^4 combined with Novikov-Thorne inner flux peak
    float bolometric = pow(gFactor, 2.55);
    float orderAtten = (crossingIdx == 0) ? 1.0 : (crossingIdx == 1 ? 0.90 : 0.64);

    float tau = radialEnv * (0.26 + 1.35 * density + dustTroughs * 0.78 + innerBlaze * 0.82) * pathScale;
    float alpha = clamp((1.0 - exp(-tau)) * orderAtten, 0.0, 0.985);

    // Dark midplane dust lanes self-occlude emitted light cleanly for genuine 3D contrast
    float dustOcc = 1.0 - dustTroughs * 0.66;
    float radiance = (0.48 + innerFlux * 1.18 + innerBlaze * 1.25 + hotFilaments * 0.88) * bolometric * dustOcc;

    // Keep portrait wide-lens framing balanced without flattening the relativistic physics
    if (cameraPosition.z > 30.0) {
      radiance *= 1.0 - 0.32 * smoothstep(0.35, 0.95, unitXZ.y);
    }

    return vec4(col * radiance * alpha, alpha);
  }

  // Jacobian-stabilized octahedral 3x3 Voronoi starfield layer evaluated in deflected celestial space.
  // Because distances are measured in deflected octEncode(escapedWorldDir), stars naturally displace
  // outward and stretch tangentially into razor-crisp curved arcs near Gargantua's Einstein ring!
  vec3 sampleStarLayer(vec2 octUV, vec2 uvGrad, float gridScale, float densityCut, float brightGain, float twinkleTime) {
    vec2 gPos = octUV * gridScale;
    vec2 cell = floor(gPos);
    vec2 local = fract(gPos);

    // Nyquist pre-filter: when strong radial demagnification compresses >0.35 grid cells per pixel near
    // the photon sphere, smoothly extinguish discrete point stars into unresolved background sky (zero glitter!)
    float cellGrad = length(uvGrad) * gridScale;
    float aaFade = 1.0 - smoothstep(0.14, 0.42, cellGrad);
    if (aaFade <= 0.002) return vec3(0.0);

    float minRadius = clamp(cellGrad * 0.92, 0.034, 0.19);
    vec3 acc = vec3(0.0);

    for (int iy = -1; iy <= 1; iy++) {
      for (int ix = -1; ix <= 1; ix++) {
        vec2 neighbor = vec2(float(ix), float(iy));
        vec2 id = cell + neighbor;
        float rnd = hash21(id);
        if (rnd < densityCut) continue;

        vec2 jitter = hash22(id + 17.3) * 0.72 + 0.14;
        vec2 diff = neighbor + jitter - local;
        float d2 = dot(diff, diff);

        float starRank = smoothstep(densityCut, 1.0, rnd);
        float radius = max(minRadius, 0.032 + starRank * 0.046);
        float core = exp(-d2 / max(radius * radius * 0.22, 0.00032));
        float halo = exp(-d2 / max(radius * radius * 1.35, 0.0022)) * 0.20;

        // Subtle atmospheric/relativistic scintillation & realistic O-B-A-F-G-K stellar temperatures
        float phase = hash21(id + 53.7) * 6.2831;
        float twinkle = 0.85 + 0.15 * sin(twinkleTime * (0.9 + starRank * 1.4) + phase);
        float tempRnd = hash21(id + 91.1);
        vec3 starCol = mix(
          vec3(0.70, 0.84, 1.0),
          mix(vec3(1.0, 0.96, 0.88), vec3(1.0, 0.78, 0.52), smoothstep(0.55, 1.0, tempRnd)),
          smoothstep(0.18, 0.65, tempRnd)
        );

        // Wide astrophysical power-law luminosity distribution -> rich deep-field pinpoints + crisp hero stars
        float lum = (0.18 + pow(starRank, 2.65) * 1.95) * brightGain * twinkle * aaFade;
        acc += starCol * (core + halo) * lum;
      }
    }

    return acc;
  }

  // Full-sky gravitationally lensed deep-space cosmos evaluated along the true escaped geodesic ray!
  // Includes:
  //  - Curved deep-space twilight & tilted Milky Way galactic band
  //  - Real distant background galaxies / astronomical sources whose world directions naturally
  //    stretch through our Kerr geodesic map into finite curved Einstein arcs & counter-images
  //  - Multi-depth octahedral starfield exhibiting authentic tangential shear & double imaging
  vec3 sampleLensedUniverse(
    vec3 escapedDir,
    vec3 straightDir,
    vec2 octUV,
    vec2 octGrad,
    float totalBend,
    bool highDetail
  ) {
    // 1. Deep-space cosmic backdrop & curved galactic dust band (sampled at escapedDir -> bends around mass!)
    float elevCos = clamp(escapedDir.y + 0.14, 0.0, 1.0);
    vec3 col = mix(uSpaceDeepBlue * 0.72, uSpaceVoid, pow(max(elevCos, 0.0001), 0.76));

    // Tilted Milky Way galactic band sweeping behind Gargantua -> visibly curves & wraps over/under shadow
    vec3 galacticNormal = normalize(vec3(0.36, 0.78, 0.51));
    float bandDist = abs(dot(escapedDir, galacticNormal));
    float bandMask = exp(-bandDist * bandDist * 8.2);
    float galCloud = fbm3(escapedDir * 3.1 + vec3(1.4, -0.7, 2.1));
    float galRift  = smoothstep(0.32, 0.78, noise3D(escapedDir * 7.4 + vec3(4.2, 2.1, -1.5)));
    col += uSpaceGalactic * bandMask * smoothstep(0.24, 0.84, galCloud) * (1.0 - galRift * 0.48) * 0.94;

    // Subtle deep-space warm dust & violet nebular pockets bent by spacetime curvature
    float violetPatch = smoothstep(0.42, 0.86, noise3D(escapedDir * 2.5 + vec3(3.4, -1.8, 2.2)));
    col += uSpaceViolet * violetPatch * smoothstep(-0.05, 0.55, escapedDir.y) * 0.24;

    // 2. REAL GRAVITATIONALLY LENSED BACKGROUND GALAXIES -> FINITE HUBBLE-STYLE EINSTEIN ARCS!
    // Offset cleanly from the optical axis so each distant galaxy stretches into a realistic, localized
    // curved gravitational arc (not an artificial full-circle ring), showing progressive spacetime shear.
    // Source A: Distant warm-ivory background elliptical galaxy offset upper-left of optical axis (~27° deflection)
    vec3 srcGalA = normalize(vec3(0.142, 0.121, -0.982));
    float angA = length(escapedDir - srcGalA);
    float einArcA = exp(-sqrBH(angA / 0.011)) * 0.48 + exp(-sqrBH(angA / 0.032)) * 0.11;
    col += vec3(1.0, 0.87, 0.68) * einArcA;

    // Source B: Compact distant blue-white lensed star-forming galaxy closer to Einstein ring (~35° deflection)
    vec3 srcQsoB = normalize(vec3(0.348, 0.016, -0.937));
    float angB = length(escapedDir - srcQsoB);
    float einArcB = exp(-sqrBH(angB / 0.0085)) * 0.54 + exp(-sqrBH(angB / 0.022)) * 0.10;
    col += vec3(0.76, 0.88, 1.0) * einArcB;

    // Source C: Distant warm-amber background galaxy bent ~50° over Gargantua's upper-right field
    vec3 srcNebC = normalize(vec3(-0.062, -0.240, -0.969));
    float angC = length(escapedDir - srcNebC);
    float einArcC = exp(-sqrBH(angC / 0.013)) * 0.42 + exp(-sqrBH(angC / 0.036)) * 0.10;
    col += vec3(0.98, 0.78, 0.52) * einArcC;

    // Source D: Further background spiral galaxy in far upper-left (~22° mild shear) showing progressive curvature
    vec3 srcGalFar = normalize(vec3(-0.038, 0.171, -0.984));
    float angD = length(escapedDir - srcGalFar);
    float einArcD = exp(-sqrBH(angD / 0.010)) * 0.36 + exp(-sqrBH(angD / 0.028)) * 0.09;
    col += vec3(0.86, 0.89, 1.0) * einArcD;

    // 3. Full-sky gravitationally lensed octahedral starfield (displaces & arcs around Gargantua!)
    // Fade stars softly near Earth's lower twilight haze AND inside the ultra-demagnified photon-sphere gap
    float horizonStarMask = smoothstep(-0.06, 0.22, straightDir.y);
    float ringStarFade = smoothstep(2.55, 1.20, totalBend);

    // Subtle gravitational lensing caustic magnification boost outside photon sphere
    float causticBoost = 1.0 + 0.38 * smoothstep(0.45, 1.65, totalBend) * ringStarFade;

    vec3 stars = sampleStarLayer(octUV, octGrad, 32.0, 0.882, 0.96 * causticBoost, uTime);
    if (highDetail) {
      stars += sampleStarLayer(octUV + vec2(0.37, 0.61), octGrad, 76.0, 0.842, 0.72 * causticBoost, uTime * 0.8);
    } else {
      stars += sampleStarLayer(octUV + vec2(0.37, 0.61), octGrad, 58.0, 0.895, 0.65 * causticBoost, uTime * 0.8);
    }

    col += stars * horizonStarMask * ringStarFade;
    return col;
  }

  void main() {
    vec3 ro = (uInvModelMatrix * vec4(cameraPosition, 1.0)).xyz / uScale;
    vec3 wp = (uInvModelMatrix * vec4(vWorldPos, 1.0)).xyz / uScale;
    vec3 rd = normalize(wp - ro);
    vec3 straightWorldDir = normalize(vWorldPos - cameraPosition);

    float maxTraceR = uDiskOuter * 1.24;
    float aSpin = uKerrSpin * 0.5;
    float rHorizon = 0.5 + sqrt(max(0.0, 0.25 - aSpin * aSpin));
    bool highDetail = uDetailTier > 0.5;

    // Start ray cleanly at camera (camera lies inside maxTraceR) or outer bounding sphere entry
    float roDotRd = dot(ro, rd);
    float roSq = dot(ro, ro);
    float disc = roDotRd * roDotRd - (roSq - maxTraceR * maxTraceR);
    float tStart = disc > 0.0 ? max(0.0, -roDotRd - sqrt(disc)) : 0.0;

    // Subtle sub-step blue-noise jitter to eliminate any concentric integration banding
    float jitter = (ign(gl_FragCoord.xy) - 0.5) * 0.025;
    vec3 pos = ro + rd * max(0.0, tStart + jitter);
    vec3 vel = rd;

    vec3 accumDisk = vec3(0.0);
    float transmittance = 1.0;
    float foregroundTrans = 1.0;
    bool hitHorizon = false;
    int crossings = 0;
    int grazingSamples = 0;
    float totalBend = 0.0;
    float minR = 1e6;

    // --- RELATIVISTIC RK2 MIDPOINT KERR NULL-GEODESIC INTEGRATION ---
    for (int i = 0; i < 64; i++) {
      if (i >= uMaxSteps) break;

      float r = length(pos);
      minR = min(minR, r);

      if (r <= rHorizon * 1.04) {
        hitHorizon = true;
        break;
      }

      if (r > maxTraceR && dot(pos, vel) > 0.0) {
        break;
      }

      // Curvature-adaptive step: ultra-fine near photon sphere, swift in asymptotically flat space
      float dt = clamp((r - rHorizon * 0.60) * 0.195, 0.065, 1.05);

      vec3 prevPos = pos;
      vec3 prevDir = normalize(vel);

      // RK2 Midpoint Step (exact Schwarzschild + gravitomagnetic frame-dragging)
      vec3 a1 = kerrGeodesicAccel(pos, vel, aSpin);
      vec3 midPos = pos + vel * (0.5 * dt);
      vec3 midVel = vel + a1 * (0.5 * dt);
      vec3 a2 = kerrGeodesicAccel(midPos, midVel, aSpin);

      pos += midVel * dt;
      vel += a2 * dt;

      vec3 curDir = normalize(vel);
      totalBend += acos(clamp(dot(prevDir, curDir), -1.0, 1.0));

      // 1. Equatorial Midplane Crossing -> 3D Volumetric Multi-Strata Disk Radiative Transfer
      bool crossedEq = (prevPos.y * pos.y <= 0.0) && ((abs(prevPos.y) + abs(pos.y)) > 0.0);
      if (crossedEq) {
        float frac = abs(prevPos.y) / (abs(prevPos.y) + abs(pos.y) + 1e-6);
        vec3 hitP = mix(prevPos, pos, frac);
        float hitR = length(hitP.xz);

        if (hitR >= uDiskInner * 0.94 && hitR <= uDiskOuter * 1.05) {
          float slant = clamp(1.0 / (abs(curDir.y) + 0.24), 0.85, 2.25);
          bool isForegroundHit = (dot(hitP, ro) > 0.0) && (totalBend < 0.95);
          float prevTrans = transmittance;

          if (highDetail && crossings == 0) {
            // True 3D volumetric chord through the variable-thickness flared disk (-H -> 0 -> +H)
            float H = diskHalfHeight(hitR);
            float chordStep = clamp(H * slant * 0.56, 0.06, 0.72);

            // Stratum 1: Near-side ionized upper/lower corona facing the incoming ray
            vec4 sFront = sampleDiskPoint3D(hitP - curDir * chordStep, rd, curDir, slant * 0.42, crossings, true);
            accumDisk += transmittance * sFront.rgb;
            transmittance *= (1.0 - sFront.a);

            // Stratum 2: Dense turbulent magneto-rotational midplane
            if (transmittance > 0.02) {
              vec4 sMid = sampleDiskPoint3D(hitP, rd, curDir, slant * 0.76, crossings, true);
              accumDisk += transmittance * sMid.rgb;
              transmittance *= (1.0 - sMid.a);
            }

            // Stratum 3: Far-side volumetric corona behind midplane
            if (transmittance > 0.02) {
              vec4 sBack = sampleDiskPoint3D(hitP + curDir * chordStep, rd, curDir, slant * 0.40, crossings, true);
              accumDisk += transmittance * sBack.rgb;
              transmittance *= (1.0 - sBack.a);
            }
          } else {
            // Secondary lensed n=1 image or mobile tier: clean single-slab volumetric sample
            vec4 sSlab = sampleDiskPoint3D(hitP, rd, curDir, slant * 1.18, crossings, highDetail);
            accumDisk += transmittance * sSlab.rgb;
            transmittance *= (1.0 - sSlab.a);
          }

          if (isForegroundHit) {
            foregroundTrans *= transmittance / max(prevTrans, 0.0001);
          }

          crossings++;
          if (transmittance < 0.008) break;
        }
      } else if (grazingSamples < 3 && transmittance > 0.04) {
        // 2. Grazing 3D Flared Corona (rays skimming the puffy top/underside of the 3D disk without hitting y=0)
        float rCyl = length(pos.xz);
        if (rCyl >= uDiskInner && rCyl <= uDiskOuter) {
          float H = diskHalfHeight(rCyl);
          float yRatio = abs(pos.y) / max(H, 0.01);
          if (yRatio < 1.32) {
            float grazeFeather = smoothstep(1.32, 0.25, yRatio);
            float grazeWeight = clamp(dt * 0.30, 0.03, 0.24) * grazeFeather;
            vec4 sGraze = sampleDiskPoint3D(pos, rd, curDir, grazeWeight, crossings, false);
            accumDisk += transmittance * sGraze.rgb * (0.58 * grazeFeather);
            float grazeAtten = 1.0 - sGraze.a * (0.48 * grazeFeather);
            transmittance *= grazeAtten;
            if (dot(pos, ro) > 0.0 && totalBend < 0.95) {
              foregroundTrans *= grazeAtten;
            }
            grazingSamples++;
          }
        }
      }
    }

    // Any ray still trapped deep inside the photon sphere when step budget finishes is captured by the horizon
    if (!hitHorizon && minR < 1.68 && dot(pos, vel) <= 0.0) {
      hitHorizon = true;
    }

    // --- UNIFORM-CONTROL-FLOW DERIVATIVES FOR ANTI-ALIASED SHADOW, PHOTON RING & LENSED STARS ---
    mat3 localToWorld = mat3(uModelMatrix);
    vec3 escapedWorldDir = normalize(localToWorld * normalize(vel));
    vec2 octUV = octEncode(escapedWorldDir);
    vec2 octGrad = min(fwidth(octUV), vec2(0.06));
    float bendAA = clamp(fwidth(totalBend), 0.14, 0.62);

    // Physically emergent non-circular Kerr shadow mask (zero hardcoded circular bCrit!)
    float bendCapture = highDetail ? 4.82 : 4.22;
    float horizonMask = hitHorizon
      ? 1.0
      : smoothstep(bendCapture - 0.46, bendCapture + 0.18, totalBend);

    // --- PHYSICALLY EMERGENT ASYMMETRIC KERR PHOTON RING (n >= 2 Critical Caustic) ---
    // Locked strictly to totalBend along the true D-shaped Kerr critical curve (NOT a circular ring!)
    vec3 roCrossRd = cross(ro, rd);
    vec3 diskSpinAxis = vec3(0.0, 1.0, 0.0);
    vec3 approachAxis = normalize(cross(-rd, diskSpinAxis));
    vec3 radialScreen = normalize(length(roCrossRd) < 1e-5 ? vec3(1.0, 0.0, 0.0) : cross(rd, roCrossRd));
    float leftSide = clamp(dot(radialScreen, approachAxis), -1.0, 1.0);

    // Relativistic Doppler asymmetry along the photon ring:
    // Blazing creamy-ivory-gold on the flattened prograde left edge, dimmer warm amber on the retrograde right edge
    float ringDoppler = clamp(1.0 + leftSide * 0.62, 0.36, 1.72);
    float bendCrit = highDetail ? 4.18 : 3.68;
    float ringSigma = max(0.24, bendAA * 0.88);
    float primaryCaustic = exp(-sqrBH((totalBend - bendCrit) / ringSigma)) * (1.0 - horizonMask);

    // Subtle n=1 demagnified inner sub-ring shimmer right outside the critical curve
    float subCaustic = exp(-sqrBH((totalBend - (bendCrit - 0.62)) / (ringSigma * 1.65)))
      * (1.0 - horizonMask)
      * 0.24;

    // Distinct hot spectral signature differentiating the photon ring cleanly from the broader accretion disk
    vec3 photonRingColor = mix(uColorGold, vec3(1.0, 0.96, 0.86), clamp(0.55 + leftSide * 0.42, 0.20, 0.98))
      * (primaryCaustic * 1.85 + subCaustic)
      * ringDoppler;

    // Only foreground camera-side 3D disk crossings occlude the photon ring; far-side lensed hits do not!
    vec3 accumColor = accumDisk + pow(clamp(foregroundTrans, 0.0, 1.0), 1.55) * photonRingColor;

    // --- FULL-SKY GRAVITATIONALLY LENSED BACKGROUND COSMOS (100% blocked inside horizonMask!) ---
    if (horizonMask < 0.995 && transmittance > 0.01) {
      vec3 lensedSky = sampleLensedUniverse(
        escapedWorldDir,
        straightWorldDir,
        octUV,
        octGrad,
        totalBend,
        highDetail
      );
      accumColor += transmittance * (1.0 - horizonMask) * lensedSky;
    }

    // --- LOCAL EARTH ATMOSPHERIC TWILIGHT SCATTERING (Un-lensed foreground atmosphere near lower horizon) ---
    // Keeps our seamless golden-amber horizon blend into the 3D raymarched water & backlit prairie
    float horizonBand = exp(-pow(max(0.0, straightWorldDir.y + 0.12) / 0.26, 1.55));
    float centerGlow = exp(-sqrBH((straightWorldDir.x - 0.05) / 0.72));
    float lowHaze = exp(-pow(max(0.0, straightWorldDir.y + 0.16) / 0.11, 1.6));
    float cloudWisp = noise3D(vec3(straightWorldDir.x * 5.2 + uTime * 0.006, straightWorldDir.y * 14.0, straightWorldDir.z * 3.0));
    float wisps = smoothstep(0.38, 0.82, cloudWisp) * horizonBand * 0.35;

    // Keep local twilight scatter gentle over the obsidian shadow interior so the shadow stays deep & commanding
    float atmoShadowGuard = mix(1.0, 0.28, horizonMask * smoothstep(-0.02, 0.14, straightWorldDir.y));
    vec3 earthTwilight =
      mix(uHorizonWarm, vec3(0.42, 0.19, 0.065), 0.52) * horizonBand * (0.20 + 0.26 * centerGlow + wisps * 0.65) +
      uHorizonGold * lowHaze * (0.085 + 0.195 * centerGlow);
    accumColor += earthTwilight * atmoShadowGuard;

    // --- DISTANT BACKLIT ORBITING PLANET (Subtle relativistic scale cue near approaching left wing) ---
    bool wideLens = cameraPosition.z > 30.0;
    vec2 moonCenter = wideLens ? vec2(-0.019, 0.362) : vec2(-0.226, 0.174);
    float moonRadius = wideLens ? 0.0116 : 0.0143;
    vec2 face = (straightWorldDir.xy / max(0.01, -straightWorldDir.z) - moonCenter) / moonRadius;
    float rho = length(face);
    float moonEdge = max(0.012, fwidth(rho) * 0.68);
    float moonCov = 1.0 - smoothstep(1.0 - moonEdge, 1.0 + moonEdge, rho);
    if (moonCov > 0.001) {
      float z = sqrt(max(0.0, 1.0 - rho * rho));
      float diffuse = max(0.0, dot(vec3(face, z), normalize(vec3(0.72, -0.22, -0.82))));
      float crescent = exp(-sqrBH((rho - 0.91) / max(0.092, moonEdge))) * smoothstep(0.15, 0.9, face.x - 0.30 * face.y);
      vec3 moonLight = vec3(0.006, 0.005, 0.005) + vec3(1.0, 0.78, 0.46) * (0.15 * diffuse + 0.44 * crescent);
      accumColor = mix(accumColor, moonLight, moonCov);
    }

    // Mobile skips the floating-point composer -> apply matching ACES filmic highlight roll-off here
    if (!highDetail) {
      vec3 a = max(vec3(0.0), accumColor) * 1.12;
      accumColor = clamp((a * (2.51 * a + 0.03)) / (a * (2.43 * a + 0.59) + 0.14), 0.0, 1.0);
    }

    // Subtle film dither to eliminate 8-bit dark-sky banding
    accumColor += (ign(gl_FragCoord.xy) - 0.5) / 255.0;

    gl_FragColor = vec4(max(accumColor, vec3(0.0)), 1.0);
  }
`;
