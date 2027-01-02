import { CRITICAL } from '../../physics/optics.js';
import { BLACK_HOLE_CONFIG } from '../../config/universeConfig.js';
import { RAY_TABLE_GLSL } from '../../shaders/gargantuaRays.js';

/**
 * Display transform, used by every deep-space layer.
 */
const DISPLAY_GLSL = /* glsl */ `
  float sqrDS(float x) { return x * x; }

  vec3 filmicSDR(vec3 c) {
    c = max(vec3(0.0), c);
    return clamp((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0);
  }
`;

/**
 * Occlusion by Gargantua. Follows each view ray through the same Schwarzschild ray
 * table as the black hole shader, so stars and nebulae disappear exactly behind the
 * shadow and behind every lensed image of the disk.
 */
const SHARED_COSMOS_GLSL = /* glsl */ `
  const float BH_CRIT = ${CRITICAL};

  ${RAY_TABLE_GLSL}
  const float DISK_INNER = ${BLACK_HOLE_CONFIG.diskInnerRs.toFixed(2)};

  struct GargantuaMask {
    float b;
    float shadowClear;
    float diskClear;
    float fullClear;
  };

  GargantuaMask evalGargantuaMask(vec3 eyeRay, vec3 camPos, mat4 bhInvMat, float bhScale, float diskOuter) {
    vec3 rd = mat3(bhInvMat) * eyeRay;
    vec3 ro = (bhInvMat * vec4(camPos, 1.0)).xyz / bhScale;
    float R = max(length(ro), 1.001);
    float lapse = sqrt(max(0.001, 1.0 - 1.0 / R));
    vec3 er = ro / R;
    vec3 normal = cross(er, rd);
    float sine = max(0.00001, length(normal));
    float b = R * sine / lapse;

    float facing = dot(-er, rd);
    if (facing <= 0.0) {
      return GargantuaMask(99.0, 1.0, 1.0, 1.0);
    }

    float shadowClear = smoothstep(BH_CRIT * 0.99, BH_CRIT * 1.18, b);

    normal /= sine;
    vec3 et = cross(normal, er);
    float column = rayColumn(b);
    float rows = rayRows(b);
    float phi = phaseAtCamera(asin(min(sine, 1.0)), b) + atan(er.y, -et.y);
    float diskClear = 1.0;
    for (int i = 0; i < 2; i++) {
      float r = 1.0 / max(orbit(column, (phi + float(i) * 3.14159265) * rows).x, 0.0001);
      float x = (r - DISK_INNER) / (diskOuter - DISK_INNER);
      diskClear *= 1.0 - 0.985 * smoothstep(-0.02, 0.03, x) * (1.0 - smoothstep(0.62, 1.0, x));
    }
    float fullClear = shadowClear * diskClear;
    return GargantuaMask(b, shadowClear, diskClear, fullClear);
  }
`;

const HASH_GLSL = /* glsl */ `
  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }
`;

/**
 * Direction-only part of the deep-space backdrop: 26 octaves of 3D noise. Baked once into
 * a cube map at start-up, so the animated frame needs a single texture lookup.
 */
const COSMOS_FIELD_GLSL = /* glsl */ `
  float vnoise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    vec3 u = f * f * (3.0 - 2.0 * f);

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

  float fbm5(vec3 p) {
    float v = 0.0;
    float a = 0.50;
    for (int i = 0; i < 5; i++) {
      v += a * vnoise3(p);
      p = p * 2.06 + vec3(13.1, -7.4, 5.9);
      a *= 0.49;
    }
    return v;
  }

  // rgb = diffuse light, a = starlight glow after dust absorption
  vec4 cosmosField(vec3 dir) {
    // Galactic coordinates on the unit celestial sphere
    float galLat = dot(dir, uGalacticNormal);
    float galCoreAlign = clamp(dot(dir, uGalacticCore) * 0.5 + 0.5, 0.0, 1.0);

    // Multi-scale domain-warped astronomical structure
    vec3 warp1 = vec3(
      vnoise3(dir * 2.3 + vec3(1.7, 4.2, -2.1)),
      vnoise3(dir * 2.3 + vec3(-3.5, 1.1, 6.4)),
      vnoise3(dir * 2.3 + vec3(5.2, -2.9, 1.8))
    ) - 0.5;
    vec3 warp2 = vec3(
      vnoise3(dir * 5.4 + warp1 * 1.2 + vec3(8.1, -2.3, 4.5)),
      vnoise3(dir * 5.4 + warp1 * 1.2 + vec3(-4.2, 6.7, -1.9)),
      vnoise3(dir * 5.4 + warp1 * 1.2 + vec3(2.9, -5.8, 7.2))
    ) - 0.5;

    float broadCloud = fbm5(dir * 2.8 + warp1 * 0.62);
    float fineCloud = fbm5(dir * 7.6 + warp1 * 0.85 + warp2 * 0.35 + vec3(9.4, -3.2, 4.1));

    // Milky Way star-cloud profile + multi-layered dark Barnard interstellar dust rifts
    float bandWide = exp(-sqrDS(galLat / 0.27));
    float bandCore = exp(-sqrDS(galLat / 0.115));

    float riftPrimary = fbm5(dir * 5.8 + warp1 * 1.25 + warp2 * 0.38 + vec3(-4.1, 8.3, 2.7));
    float riftFine = fbm5(dir * 14.5 + warp2 * 0.65 + vec3(3.4, -9.1, 1.5));
    float darkVein = smoothstep(0.36, 0.68, riftPrimary * 0.72 + riftFine * 0.28)
                   * exp(-sqrDS((galLat + (riftPrimary - 0.5) * 0.105) / 0.052));
    // Secondary dark Bok dust knots embedded along the band edges
    float dustKnots = smoothstep(0.62, 0.84, fineCloud) * bandWide * 0.52;

    float dustAbsorption = clamp(darkVein * 0.86 + dustKnots * 0.42, 0.0, 0.90);

    float starlightGlow = (bandWide * (0.42 + 0.58 * broadCloud) + bandCore * 0.78 * fineCloud)
                        * (0.58 + 0.68 * pow(max(0.0001, galCoreAlign), 1.5))
                        * (1.0 - dustAbsorption);

    // Whisper-faint interstellar cirrus & dark reflection-nebula knots (low saturation, scientific)
    float cirrus = smoothstep(0.46, 0.84, broadCloud * 0.60 + fineCloud * 0.40) * (1.0 - bandCore * 0.42);
    float reflKnot = smoothstep(0.66, 0.88, fineCloud) * smoothstep(0.50, 0.78, broadCloud) * (1.0 - darkVein);

    // Calibrated dark IMAX astronomical palette (no cartoon magentas/cyans)
    vec3 deepVoid      = vec3(0.0022, 0.0032, 0.0068);
    vec3 outerSilver   = vec3(0.022,  0.030,  0.054);
    vec3 warmCoreDust  = vec3(0.044,  0.033,  0.024);
    vec3 faintCirrus   = vec3(0.014,  0.018,  0.032);
    vec3 subtleBlueNeb = vec3(0.024,  0.036,  0.062);

    vec3 galacticTint = mix(outerSilver, warmCoreDust, sqrDS(galCoreAlign) * 0.62);
    vec3 color = deepVoid
               + galacticTint * starlightGlow * 1.28
               + faintCirrus * cirrus * 0.68
               + subtleBlueNeb * reflKnot * 0.42;

    // Subtle large-scale cosmological luminosity gradient
    float voidVariation = 0.76 + 0.46 * vnoise3(dir * 1.55 + vec3(2.3, -1.7, 4.1));
    return vec4(color * voidVariation, starlightGlow);
  }
`;

export const cosmosBakeVertexShader = /* glsl */ `
  varying vec2 vFace;
  void main() { vFace = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

// One cube face per draw, using the face orientation defined by OpenGL ES.
export const cosmosBakeFragmentShader = /* glsl */ `
  precision highp float;
  uniform int uFace;
  uniform vec3 uGalacticNormal;
  uniform vec3 uGalacticCore;
  varying vec2 vFace;
  ${DISPLAY_GLSL}
  ${HASH_GLSL}
  ${COSMOS_FIELD_GLSL}
  void main() {
    float s = vFace.x, t = vFace.y;
    vec3 d = uFace == 0 ? vec3(1.0, -t, -s) : uFace == 1 ? vec3(-1.0, -t, s)
           : uFace == 2 ? vec3(s, 1.0, t)   : uFace == 3 ? vec3(s, -1.0, -t)
           : uFace == 4 ? vec3(s, -t, 1.0)  : vec3(-s, -t, -1.0);
    gl_FragColor = cosmosField(normalize(d));
  }
`;

/**
 * Layer A: Cinema-Grade Deep-Space Backdrop Sphere (1 draw call, renderOrder = 1)
 *
 * Renders an authentic, restrained astronomical deep-space dome:
 *  - 5-octave domain-warped Milky Way unresolved star-cloud band
 *  - Crisp Barnard-style dark interstellar dust rifts & Bok globule absorption veins
 *  - Sub-pixel micro-starlight dust shimmer embedded inside the galactic band
 *  - Whisper-faint diffuse interstellar cirrus & dark reflection-nebula knots
 *  - Seamless below-horizon cosmic transition strictly active in Solo Gargantua mode
 */
export const deepSpaceBackdropVertexShader = /* glsl */ `
  varying vec3 vWorldDir;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = wp.xyz - cameraPosition;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const deepSpaceBackdropFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uZoomOut;
  uniform float uSoloMode;
  uniform float uBlackHoleScale;
  uniform float uDiskOuter;
  uniform mat4 uBlackHoleInvMatrix;
  uniform vec3 uGalacticNormal;
  uniform vec3 uGalacticCore;

  varying vec3 vWorldDir;

  ${DISPLAY_GLSL}
  ${SHARED_COSMOS_GLSL}

  ${HASH_GLSL}
  #ifdef BAKED_COSMOS
    uniform samplerCube uCosmos;
  #else
    ${COSMOS_FIELD_GLSL}
  #endif

  // Ultra-fine unresolved background star-cloud grain (gives authentic photographic depth)
  float microStarDust(vec3 dir, float spread) {
    vec3 p = dir * 275.0;
    vec3 id = floor(p);
    float h = hash31(id);
    if (h < 0.86) return 0.0;
    vec3 off = vec3(hash31(id + 2.3), hash31(id + 7.1), hash31(id + 13.7)) - 0.5;
    vec3 d = fract(p) - 0.5 - 0.52 * off;
    float s2 = 0.012 + 0.42 * sqrDS(275.0 * spread);
    return exp(-dot(d, d) / s2) * (0.012 / s2) * smoothstep(0.86, 1.0, h);
  }

  float ign(vec2 p) {
    return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    GargantuaMask mask = evalGargantuaMask(
      dir,
      cameraPosition,
      uBlackHoleInvMatrix,
      uBlackHoleScale,
      uDiskOuter
    );

    // Protect Gargantua's shadow, photon ring, accretion disk, plume, and inner halo completely
    float bhProtect = smoothstep(BH_CRIT * 1.15, BH_CRIT * 2.35, mask.b) * mask.diskClear;
    if (bhProtect < 0.002) discard;

    float spread = max(length(dFdx(dir)), length(dFdy(dir)));

    // Slow-varying cosmos, baked once per direction. a = starlight, minus dust absorption.
    #ifdef BAKED_COSMOS
      vec4 field = textureLod(uCosmos, dir, 0.0);
    #else
      vec4 field = cosmosField(dir);
    #endif
    float starlightGlow = field.a;
    float galCoreAlign = clamp(dot(dir, uGalacticCore) * 0.5 + 0.5, 0.0, 1.0);

    // Unresolved sub-pixel stellar dust concentrated in the Milky Way clouds
    float unresolvedDust = microStarDust(dir, spread) * (0.14 + 1.05 * starlightGlow);
    vec3 microTint = mix(vec3(0.76, 0.84, 1.0), vec3(1.0, 0.88, 0.74), pow(max(0.0001, galCoreAlign), 1.3));
    vec3 cosmosColor = field.rgb + microTint * unresolvedDust * 0.46;

    // 1. Visibility across zoom levels:
    //    - At zoom=0: restrained presence in upper dark twilight sky.
    //    - In Unified Zoom-Out (zoom -> 1, solo = 0): full crisp deep-space sky above the horizon.
    //    - In Solo Gargantua ("Ver Gargantua completo"): full 360° cosmos everywhere.
    float upperSkyMask = smoothstep(-0.02, 0.34, dir.y);
    float horizonClearSky = smoothstep(0.01, 0.20, dir.y);
    float spaceReveal = smoothstep(0.04, 0.52, uZoomOut);
    float skyDomain = mix(horizonClearSky, 1.0, smoothstep(0.08, 0.65, uSoloMode));
    float structureWeight = mix(upperSkyMask * 0.30, 1.0, spaceReveal) * skyDomain;

    // 2. Below-horizon twilight transition veil (ONLY active in Solo Gargantua mode)
    float twilightZone = smoothstep(0.26, -0.09, dir.y);
    float soloVeil = smoothstep(0.05, 0.62, uSoloMode) * smoothstep(0.05, 0.50, uZoomOut);
    float horizonVeilAlpha = soloVeil * twilightZone * bhProtect;

    float cosmicAlpha = clamp(
      max(
        horizonVeilAlpha * 0.97,
        structureWeight * bhProtect * (0.42 * spaceReveal + 0.24 * starlightGlow + 0.14 * unresolvedDust)
      ),
      0.0,
      0.97
    );

    if (cosmicAlpha < 0.002) discard;

    #ifdef HDR_PASS
      gl_FragColor = vec4(cosmosColor, cosmicAlpha);
    #else
      vec3 sdr = filmicSDR(cosmosColor * 1.18) + ign(gl_FragCoord.xy) / 255.0;
      gl_FragColor = vec4(max(vec3(0.0), sdr), cosmicAlpha);
    #endif
  }
`;

/**
 * Layer B: GPU-Instanced Multi-Layer Parallax Starfield (1 draw call per layer)
 *
 * Upgraded astrograph-quality optical rendering:
 *  - Early frustum & sub-pixel culling in the vertex shader
 *  - 6-band realistic blackbody spectral tints (sapphire O/B, white A/F, ivory G, pale gold K, amber M)
 *  - Razor-crisp diffraction-limited Airy core + silky optical halo
 *  - Subtle 18°-rotated 4-point telescope diffraction spikes on top ~3% beacon stars
 *  - Extremely subtle atmospheric-free micro-variation
 *  - Exact analytic Gargantua shadow & accretion-disk occlusion
 */
export const starfieldVertexShader = /* glsl */ `
  attribute vec2 aCorner;
  attribute vec3 aWorldPos;
  attribute vec4 aMeta; // x = magnitude [0..1], y = spectralTemp [0..1], z = sizeScale, w = seed

  uniform float uTime;
  uniform float uZoomOut;
  uniform float uSoloMode;
  uniform float uPixelRatio;
  uniform vec2 uResolution;
  uniform float uSizeMultiplier;
  uniform float uLayerRevealMin;
  uniform float uLayerRevealMax;
  uniform float uBaseVisibility;
  uniform float uParallaxStrength;
  uniform float uReducedMotion;
  uniform float uBlackHoleScale;
  uniform float uDiskOuter;
  uniform vec3 uBlackHolePos;
  uniform mat4 uBlackHoleInvMatrix;

  varying vec2 vUv;
  varying vec3 vColor;
  varying float vBrightness;
  varying float vMagnitude;

  ${DISPLAY_GLSL}
  ${SHARED_COSMOS_GLSL}

  // Physically calibrated 6-band stellar blackbody color temperature mapping
  vec3 stellarBlackbody(float temp) {
    vec3 deepAmber  = vec3(1.00, 0.72, 0.48);
    vec3 paleGold   = vec3(1.00, 0.86, 0.68);
    vec3 warmIvory  = vec3(1.00, 0.95, 0.88);
    vec3 pureWhite  = vec3(0.96, 0.98, 1.00);
    vec3 coolSilver = vec3(0.80, 0.90, 1.00);
    vec3 sapphire   = vec3(0.64, 0.81, 1.00);

    vec3 c = mix(deepAmber, paleGold, smoothstep(0.00, 0.18, temp));
    c = mix(c, warmIvory, smoothstep(0.18, 0.42, temp));
    c = mix(c, pureWhite, smoothstep(0.42, 0.66, temp));
    c = mix(c, coolSilver, smoothstep(0.66, 0.86, temp));
    c = mix(c, sapphire, smoothstep(0.86, 1.00, temp));
    return c;
  }

  void main() {
    vec3 toStar = aWorldPos - cameraPosition;
    float starDist = length(toStar);
    vec3 eyeRay = toStar / max(starDist, 0.001);

    vec4 clipCenter = projectionMatrix * viewMatrix * vec4(aWorldPos, 1.0);
    if (clipCenter.w <= 0.05) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    vec2 ndc = clipCenter.xy / clipCenter.w;
    if (abs(ndc.x) > 1.12 || abs(ndc.y) > 1.12) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }

    float bhDist = length(uBlackHolePos - cameraPosition);
    float occlusion = 1.0;
    if (starDist > bhDist - uBlackHoleScale * 2.5) {
      GargantuaMask mask = evalGargantuaMask(
        eyeRay,
        cameraPosition,
        uBlackHoleInvMatrix,
        uBlackHoleScale,
        uDiskOuter
      );
      occlusion = mask.fullClear;
    }

    float skyFade = smoothstep(-0.04, 0.30, eyeRay.y);
    float unifiedHorizonMask = smoothstep(-0.01, 0.12, eyeRay.y);
    float zoomReveal = smoothstep(uLayerRevealMin, uLayerRevealMax, uZoomOut);
    float fullSkyFactor = mix(unifiedHorizonMask, 1.0, smoothstep(0.10, 0.72, uSoloMode));
    float envVisibility = mix(uBaseVisibility * skyFade, fullSkyFactor, zoomReveal);

    float nearFade = smoothstep(55.0, 130.0, starDist);

    float mag = aMeta.x;
    float temp = aMeta.y;
    float sizeAttr = aMeta.z;
    float seed = aMeta.w;

    // Subtle atmospheric-free optical sensor micro-variation (±3%)
    float shimmer = uReducedMotion > 0.5
      ? 1.0
      : 0.97 + 0.03 * sin(uTime * (0.42 + fract(seed * 7.13) * 0.90) + seed * 19.3);

    // High-dynamic-range astronomical luminosity: crisp dim pinpricks + radiant HDR beacons
    float lum = (0.075 + pow(max(0.0001, mag), 2.15) * 2.05) * shimmer * occlusion * envVisibility * nearFade;

    if (lum < 0.0035) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }

    float distFactor = mix(1.0, clamp(420.0 / max(starDist, 90.0), 0.72, 1.55), uParallaxStrength);
    float pixelRadius = clamp(sizeAttr * uSizeMultiplier * distFactor * (0.84 + 0.28 * uZoomOut), 0.92, 6.8);
    float halfExtentPx = pixelRadius * (1.85 + mag * 1.65) * uPixelRatio;

    vec2 offsetNdc = (aCorner * halfExtentPx * 2.0) / max(uResolution, vec2(1.0));
    gl_Position = vec4(clipCenter.xy + offsetNdc * clipCenter.w, clipCenter.z, clipCenter.w);

    vUv = aCorner;
    vColor = stellarBlackbody(temp);
    vBrightness = lum;
    vMagnitude = mag;
  }
`;

export const starfieldFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uEnableDiffraction;

  varying vec2 vUv;
  varying vec3 vColor;
  varying float vBrightness;
  varying float vMagnitude;

  ${DISPLAY_GLSL}

  void main() {
    float r2 = dot(vUv, vUv);
    if (r2 > 1.0) discard;

    // Razor-crisp diffraction-limited pinpoint core + soft optical scatter aura
    float core = exp(-r2 * mix(34.0, 19.0, vMagnitude));
    float midGlow = exp(-r2 * 6.8) * (0.10 + 0.24 * vMagnitude);
    float outerAura = exp(-r2 * 2.9) * 0.06 * sqrDS(vMagnitude);

    // Delicate 18°-rotated 4-point space-telescope diffraction cross ONLY on rarest beacons
    float glintMask = smoothstep(0.76, 1.0, vMagnitude) * uEnableDiffraction;
    vec2 sp = vec2(0.9511 * vUv.x - 0.3090 * vUv.y, 0.3090 * vUv.x + 0.9511 * vUv.y);
    float spikeA = exp(-abs(sp.y) * 32.0) * exp(-abs(sp.x) * 3.4);
    float spikeB = exp(-abs(sp.x) * 32.0) * exp(-abs(sp.y) * 3.4);
    float spikes = (spikeA + spikeB) * 0.34 * glintMask;

    float profile = core + midGlow + outerAura + spikes;
    // White-hot saturated core transitioning smoothly to true blackbody halo color
    vec3 starTint = mix(vColor, vec3(1.0), core * (0.35 + 0.45 * vMagnitude));
    vec3 col = starTint * vBrightness * profile;

    #ifdef HDR_PASS
      gl_FragColor = vec4(col, 1.0);
    #else
      gl_FragColor = vec4(filmicSDR(col * 1.16), 1.0);
    #endif
  }
`;

/**
 * Layer C: Ultra-Distant Faint Astronomical Galaxies (1 draw call, renderOrder = 2)
 *
 * Three subtle, scientifically inspired deep-field morphologies:
 *  - Soft elliptical galaxies (de Vaucouleurs bulge + halo)
 *  - Inclined edge-on disk galaxies with subtle dark equatorial dust lane
 *  - Grand-design inclined spirals with warm golden core & cool silver outer arms
 */
export const distantGalaxiesVertexShader = /* glsl */ `
  attribute vec2 aCorner;
  attribute vec3 aWorldPos;
  attribute vec4 aGalaxyMeta; // x = worldSize, y = axisRatio, z = angle, w = morphSeed
  attribute vec4 aGalaxyTint; // rgb = tint, a = luminosity

  uniform float uZoomOut;
  uniform float uSoloMode;
  uniform float uBlackHoleScale;
  uniform float uDiskOuter;
  uniform mat4 uBlackHoleInvMatrix;

  varying vec2 vUv;
  varying vec4 vMeta;
  varying vec3 vColor;
  varying float vLum;

  ${DISPLAY_GLSL}
  ${SHARED_COSMOS_GLSL}

  void main() {
    float reveal = smoothstep(0.10, 0.62, uZoomOut);
    if (reveal < 0.005) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }

    vec3 eyeRay = normalize(aWorldPos - cameraPosition);
    float skyMask = mix(smoothstep(0.02, 0.16, eyeRay.y), 1.0, smoothstep(0.10, 0.70, uSoloMode));
    if (skyMask < 0.01) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }

    GargantuaMask mask = evalGargantuaMask(
      eyeRay,
      cameraPosition,
      uBlackHoleInvMatrix,
      uBlackHoleScale,
      uDiskOuter
    );
    float occ = smoothstep(BH_CRIT * 1.20, BH_CRIT * 2.25, mask.b) * mask.diskClear;
    if (occ < 0.02) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }

    vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    float size = aGalaxyMeta.x;
    vec3 worldVertex = aWorldPos + (camRight * aCorner.x + camUp * aCorner.y) * size;

    gl_Position = projectionMatrix * viewMatrix * vec4(worldVertex, 1.0);
    vUv = aCorner;
    vMeta = aGalaxyMeta;
    vColor = aGalaxyTint.rgb;
    vLum = aGalaxyTint.a * reveal * occ * skyMask;
  }
`;

export const distantGalaxiesFragmentShader = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  varying vec4 vMeta;
  varying vec3 vColor;
  varying float vLum;

  ${DISPLAY_GLSL}

  void main() {
    float ca = cos(vMeta.z);
    float sa = sin(vMeta.z);
    vec2 rot = vec2(ca * vUv.x - sa * vUv.y, sa * vUv.x + ca * vUv.y);
    vec2 disk = vec2(rot.x, rot.y / max(0.16, vMeta.y));
    float r = length(disk);
    if (r > 1.0) discard;

    float bulge = exp(-r * r * 18.0) * 0.95;
    float halo = exp(-r * 3.6) * (1.0 - smoothstep(0.62, 1.0, r)) * 0.56;

    // Morphological variety: elliptical (w < 0.34), edge-on dust lane (0.34..0.68), spiral (> 0.68)
    float isDustDisk = smoothstep(0.30, 0.42, vMeta.w) * (1.0 - smoothstep(0.62, 0.72, vMeta.w));
    float isSpiral = smoothstep(0.64, 0.76, vMeta.w);

    // Subtle dark equatorial dust lane across edge-on disk galaxies
    float dustLane = exp(-sqrDS((rot.y + 0.015) / max(0.032, vMeta.y * 0.18)))
                   * smoothstep(0.08, 0.28, abs(rot.x))
                   * (1.0 - smoothstep(0.70, 0.96, abs(rot.x)));
    float dustCut = 1.0 - isDustDisk * dustLane * 0.65;

    // Delicate logarithmic 2-arm spiral modulation
    float angle = atan(disk.y, disk.x);
    float logR = log(max(0.04, r));
    float arms = 0.68 + 0.32 * cos(2.0 * angle - logR * 5.2 + vMeta.w * 6.2831);
    float spiralDisk = halo * mix(1.0, arms, isSpiral);

    float profile = (bulge + spiralDisk) * dustCut;

    // Subtle astrophysical color gradient: warm golden-ivory core, cooler silver-blue outer disk
    vec3 warmCore = vec3(1.0, 0.92, 0.80);
    vec3 coolOuter = mix(vColor, vec3(0.76, 0.85, 0.98), 0.38);
    vec3 tint = mix(coolOuter, warmCore, smoothstep(0.45, 0.0, r) * 0.72);
    vec3 col = tint * vLum * profile;

    #ifdef HDR_PASS
      gl_FragColor = vec4(col, 1.0);
    #else
      gl_FragColor = vec4(filmicSDR(col * 1.18), 1.0);
    #endif
  }
`;
