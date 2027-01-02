import { CRITICAL } from '../../physics/optics.js';

/**
 * Shared read-only analytic Schwarzschild occlusion & display transform helpers.
 * Matches Gargantua's exact shadow radius (CRITICAL = 3*sqrt(3)/2 Rs) and disk
 * geometry using read-only uniforms so background stars and deep-space structures
 * NEVER bleed onto the event horizon shadow or interfere with the accretion disk.
 */
const SHARED_COSMOS_GLSL = /* glsl */ `
  const float BH_CRIT = ${CRITICAL};

  float sqrDS(float x) { return x * x; }

  struct GargantuaMask {
    float b;
    float shadowClear;  // 0 inside event horizon shadow, 1 outside
    float diskClear;    // 0 through dense inner disk/arch, 1 in clear space
    float fullClear;    // Combined background clearness outside Gargantua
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

    // Only rays pointing generally toward the black hole hemisphere can be occluded
    float facing = dot(-er, rd);
    if (facing <= 0.0) {
      return GargantuaMask(99.0, 1.0, 1.0, 1.0);
    }

    // Razor-clean shadow occlusion matching Schwarzschild critical curve
    float shadowClear = smoothstep(BH_CRIT * 0.99, BH_CRIT * 1.18, b);

    // Softly attenuate background stars & nebulae behind the luminous equatorial disk,
    // raised plume, and lensed photon arch so Gargantua keeps 100% of its visual identity.
    vec3 tangent = normalize(cross(-er, vec3(0.0, 1.0, 0.0)));
    vec3 pole = cross(tangent, -er);
    vec2 bhScreen = vec2(dot(rd, tangent), dot(rd, pole)) * R / max(0.18, facing);

    // Thin equatorial accretion disk band (extends to ~diskOuter horizontally)
    float eqBand = exp(-sqrDS(bhScreen.y / 1.55))
                 * (1.0 - smoothstep(diskOuter * 0.68, diskOuter * 1.12, abs(bhScreen.x)));
    // Raised translucent diagonal plume envelope
    float plumeH = bhScreen.y - 0.51 - 0.083 * bhScreen.x;
    float plumeEnv = exp(-sqrDS(plumeH / 1.15) - sqrDS((bhScreen.x + 0.35) / 7.6));
    // Inner lensed arches + photon ring glare envelope (fades cleanly by b ~ 5.8)
    float archGlow = exp(-sqrDS(max(0.0, b - BH_CRIT) / 1.85));

    float diskOcc = clamp(max(max(eqBand * 0.92, plumeEnv * 0.72), archGlow * 0.78), 0.0, 0.96);
    float diskClear = 1.0 - diskOcc;
    float fullClear = shadowClear * diskClear;
    return GargantuaMask(b, shadowClear, diskClear, fullClear);
  }

  vec3 filmicSDR(vec3 c) {
    c = max(vec3(0.0), c);
    return clamp((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0);
  }
`;

/**
 * Layer A: Deep-Space Backdrop Sphere (1 draw call, renderOrder = 1)
 *
 * Introduces restrained, scientifically inspired cosmic structures:
 *  - Tilted distant galactic plane with dark interstellar dust rifts
 *  - Ultra-faint diffuse interstellar dust and minimal nebular filaments
 *  - Subtle large-scale background luminosity gradients
 *  - Seamless zoom-out veil over the frozen below-horizon twilight band
 *    strictly outside Gargantua's silhouette (zero effect at zoomOut == 0)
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

  ${SHARED_COSMOS_GLSL}

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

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

  float fbm3(vec3 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 4; i++) {
      v += a * vnoise3(p);
      p = p * 2.07 + vec3(13.1, -7.4, 5.9);
      a *= 0.49;
    }
    return v;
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

    // Galactic coordinates on the unit celestial sphere
    float galLat = dot(dir, uGalacticNormal);
    float galCoreAlign = clamp(dot(dir, uGalacticCore) * 0.5 + 0.5, 0.0, 1.0);

    // Domain-warped subtle astronomical structures (no cartoon swirls or neon colors)
    vec3 warp = vec3(
      vnoise3(dir * 2.4 + vec3(1.7, 4.2, -2.1)),
      vnoise3(dir * 2.4 + vec3(-3.5, 1.1, 6.4)),
      vnoise3(dir * 2.4 + vec3(5.2, -2.9, 1.8))
    ) - 0.5;

    float broadCloud = fbm3(dir * 2.9 + warp * 0.55);
    float fineDust = fbm3(dir * 7.2 + warp * 0.9 + vec3(9.4, -3.2, 4.1));

    // Distant Milky-Way-like unresolved starlight band with organic dark absorption rift
    float bandWide = exp(-sqrDS(galLat / 0.25));
    float bandCore = exp(-sqrDS(galLat / 0.11));
    float riftNoise = fbm3(dir * 5.6 + warp * 1.15 + vec3(-4.1, 8.3, 2.7));
    float darkRift = smoothstep(0.38, 0.72, riftNoise) * exp(-sqrDS((galLat + (riftNoise - 0.5) * 0.09) / 0.048));

    float starlightGlow = (bandWide * (0.45 + 0.55 * broadCloud) + bandCore * 0.55 * fineDust)
                        * (0.62 + 0.58 * pow(max(0.0001, galCoreAlign), 1.6))
                        * (1.0 - darkRift * 0.78);

    // Extremely faint interstellar cirrus / diffuse dust wisps across the deep void
    float cirrus = smoothstep(0.50, 0.84, broadCloud * 0.65 + fineDust * 0.35) * (1.0 - bandCore * 0.5);

    // Subtle dark, scientific color palette: obsidian void, cool slate starlight, whisper-warm core dust
    vec3 deepVoid = vec3(0.0028, 0.0038, 0.0078);
    vec3 coolGalactic = vec3(0.018, 0.024, 0.042);
    vec3 warmCoreDust = vec3(0.030, 0.024, 0.020);
    vec3 faintCirrus = vec3(0.010, 0.013, 0.022);

    vec3 galacticTint = mix(coolGalactic, warmCoreDust, sqrDS(galCoreAlign) * 0.58);
    vec3 cosmosColor = deepVoid
                     + galacticTint * starlightGlow * 1.05
                     + faintCirrus * cirrus * 0.55;

    // Subtle background luminosity gradient (never uniform flat black)
    float voidVariation = 0.78 + 0.44 * vnoise3(dir * 1.55 + vec3(2.3, -1.7, 4.1));
    cosmosColor *= voidVariation;

    // 1. Subtle deep-space structure visibility:
    //    In unified horizon mode, keeps the warm backlit glow right along the horizon clean
    //    while opening rich dark deep-space structure across the upper cosmos.
    //    In solo mode ("Ver Gargantua completo"), reveals full 360° cosmos everywhere.
    float upperSkyMask = smoothstep(-0.02, 0.36, dir.y);
    float horizonClearSky = smoothstep(0.03, 0.24, dir.y);
    float spaceReveal = smoothstep(0.06, 0.65, uZoomOut);
    float skyDomain = mix(horizonClearSky, 1.0, smoothstep(0.08, 0.65, uSoloMode));
    float structureWeight = mix(upperSkyMask * 0.24, 1.0, spaceReveal) * skyDomain;

    // 2. Below-horizon twilight transition veil (STRICTLY active in Solo Gargantua mode!):
    //    In Unified Horizon mode, the continuous terrestrial plain sits below the horizon
    //    and the warm twilight glow naturally lights the horizon ridge.
    //    In Solo Gargantua mode, smoothly veils the frozen twilight band outside Gargantua
    //    so deep space spans 360 degrees seamlessly.
    float twilightZone = smoothstep(0.26, -0.09, dir.y);
    float soloVeil = smoothstep(0.05, 0.62, uSoloMode) * smoothstep(0.05, 0.50, uZoomOut);
    float horizonVeilAlpha = soloVeil * twilightZone * bhProtect;

    // Also blend subtle deep-space structures smoothly into the dark sky via alpha
    float cosmicAlpha = clamp(
      max(horizonVeilAlpha * 0.96, structureWeight * bhProtect * (0.28 * spaceReveal + 0.14 * starlightGlow)),
      0.0,
      0.96
    );

    if (cosmicAlpha < 0.002) discard;

    #ifdef HDR_PASS
      gl_FragColor = vec4(cosmosColor, cosmicAlpha);
    #else
      vec3 sdr = filmicSDR(cosmosColor * 1.15) + ign(gl_FragCoord.xy) / 255.0;
      gl_FragColor = vec4(max(vec3(0.0), sdr), cosmicAlpha);
    #endif
  }
`;

/**
 * Layer B: GPU-Instanced Multi-Layer Parallax Starfield (1 draw call per layer)
 *
 * Uses screen-aligned instanced billboard quads with:
 *  - Early frustum & sub-pixel culling in the vertex shader
 *  - Physically plausible blackbody spectral tints (blue-white, white, warm-white, faint amber)
 *  - Sub-pixel smooth optical PSF (Airy core + subtle halo + delicate diffraction on top beacons)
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

  ${SHARED_COSMOS_GLSL}

  // Restrained astronomical blackbody color temperature mapping
  vec3 stellarBlackbody(float temp) {
    vec3 faintAmber = vec3(1.00, 0.80, 0.62);
    vec3 warmWhite  = vec3(1.00, 0.94, 0.86);
    vec3 pureWhite  = vec3(0.95, 0.97, 1.00);
    vec3 iceBlue    = vec3(0.74, 0.86, 1.00);

    vec3 c = mix(faintAmber, warmWhite, smoothstep(0.0, 0.32, temp));
    c = mix(c, pureWhite, smoothstep(0.32, 0.68, temp));
    c = mix(c, iceBlue, smoothstep(0.68, 1.0, temp));
    return c;
  }

  void main() {
    vec3 toStar = aWorldPos - cameraPosition;
    float starDist = length(toStar);
    vec3 eyeRay = toStar / max(starDist, 0.001);

    // Project star center first for fast early frustum culling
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

    // Check analytic Gargantua occlusion ONLY for stars behind the black hole distance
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

    // Smooth visibility progression:
    //  - At zoom=0: restrained in upper dark twilight sky.
    //  - In Unified Horizon zoom-out: brilliant deep-space field across the sky above the horizon.
    //  - In Solo Gargantua mode: full 360-degree astronomical depth above and below Gargantua.
    float skyFade = smoothstep(-0.04, 0.34, eyeRay.y);
    float unifiedHorizonMask = smoothstep(-0.01, 0.14, eyeRay.y);
    float zoomReveal = smoothstep(uLayerRevealMin, uLayerRevealMax, uZoomOut);
    float fullSkyFactor = mix(unifiedHorizonMask, 1.0, smoothstep(0.10, 0.72, uSoloMode));
    float envVisibility = mix(uBaseVisibility * skyFade, fullSkyFactor, zoomReveal);

    // Soft near-field fade so nearby stars never clip abruptly
    float nearFade = smoothstep(55.0, 130.0, starDist);

    float mag = aMeta.x;
    float temp = aMeta.y;
    float sizeAttr = aMeta.z;
    float seed = aMeta.w;

    // Atmospheric-free micro-variation (ultra-subtle ±3.5% optical sensor shimmer)
    float shimmer = uReducedMotion > 0.5
      ? 1.0
      : 0.965 + 0.035 * sin(uTime * (0.45 + fract(seed * 7.13) * 0.95) + seed * 19.3);

    // Physically plausible luminosity curve: many dim stars, few crisp bright stars
    float lum = (0.055 + pow(max(0.0001, mag), 2.35) * 1.45) * shimmer * occlusion * envVisibility * nearFade;

    if (lum < 0.0035) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }

    // Apparent pixel radius: subtle distance perspective on closer layers + magnitude scaling
    float distFactor = mix(1.0, clamp(420.0 / max(starDist, 90.0), 0.72, 1.55), uParallaxStrength);
    float pixelRadius = clamp(sizeAttr * uSizeMultiplier * distFactor * (0.78 + 0.34 * uZoomOut), 0.95, 6.2);
    // Billboard half-extent in pixels (extra margin for smooth optical PSF tail)
    float halfExtentPx = pixelRadius * (1.85 + mag * 1.25) * uPixelRatio;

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

  ${SHARED_COSMOS_GLSL}

  void main() {
    float r2 = dot(vUv, vUv);
    if (r2 > 1.0) discard;

    // Diffraction-limited pinpoint core + soft optical scatter halo
    float core = exp(-r2 * mix(26.0, 16.0, vMagnitude));
    float halo = exp(-r2 * 4.4) * (0.08 + 0.20 * vMagnitude);

    // Extremely delicate space-telescope optical cross glint ONLY on rarest top stars
    float glintMask = smoothstep(0.84, 1.0, vMagnitude) * uEnableDiffraction;
    float spikeX = exp(-abs(vUv.y) * 26.0) * exp(-abs(vUv.x) * 3.8);
    float spikeY = exp(-abs(vUv.x) * 26.0) * exp(-abs(vUv.y) * 3.8);
    float spikes = (spikeX + spikeY) * 0.26 * glintMask;

    float profile = core + halo + spikes;
    // Slight hot-core desaturation toward crisp white at peak intensity
    vec3 starTint = mix(vColor, vec3(1.0), core * 0.42 * vMagnitude);
    vec3 col = starTint * vBrightness * profile;

    #ifdef HDR_PASS
      gl_FragColor = vec4(col, 1.0);
    #else
      // Additive SDR matched softly to the ACES curve
      gl_FragColor = vec4(filmicSDR(col * 1.12), 1.0);
    #endif
  }
`;

/**
 * Layer C: Ultra-Distant Faint Astronomical Galaxies (1 draw call, renderOrder = 2)
 *
 * Subtle tilted elliptical & spiral silhouettes at extreme depth, visible as
 * quiet cosmological discoveries as the camera pulls back into deep space.
 */
export const distantGalaxiesVertexShader = /* glsl */ `
  attribute vec2 aCorner;
  attribute vec3 aWorldPos;
  attribute vec4 aGalaxyMeta; // x = worldSize, y = axisRatio, z = angle, w = morphSeed
  attribute vec4 aGalaxyTint; // rgb = tint, a = luminosity

  uniform float uZoomOut;
  uniform float uBlackHoleScale;
  uniform float uDiskOuter;
  uniform mat4 uBlackHoleInvMatrix;

  varying vec2 vUv;
  varying vec4 vMeta;
  varying vec3 vColor;
  varying float vLum;

  ${SHARED_COSMOS_GLSL}

  void main() {
    float reveal = smoothstep(0.18, 0.78, uZoomOut);
    if (reveal < 0.005) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }

    vec3 eyeRay = normalize(aWorldPos - cameraPosition);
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

    // Camera-aligned billboard in world space so distant galaxies scale naturally with FOV
    vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    float size = aGalaxyMeta.x;
    vec3 worldVertex = aWorldPos + (camRight * aCorner.x + camUp * aCorner.y) * size;

    gl_Position = projectionMatrix * viewMatrix * vec4(worldVertex, 1.0);
    vUv = aCorner;
    vMeta = aGalaxyMeta;
    vColor = aGalaxyTint.rgb;
    vLum = aGalaxyTint.a * reveal * occ;
  }
`;

export const distantGalaxiesFragmentShader = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  varying vec4 vMeta;
  varying vec3 vColor;
  varying float vLum;

  ${SHARED_COSMOS_GLSL}

  void main() {
    float ca = cos(vMeta.z);
    float sa = sin(vMeta.z);
    vec2 rot = vec2(ca * vUv.x - sa * vUv.y, sa * vUv.x + ca * vUv.y);
    // Squash minor axis for natural cosmological inclination
    vec2 disk = vec2(rot.x, rot.y / max(0.18, vMeta.y));
    float r = length(disk);
    if (r > 1.0) discard;

    // Soft de Vaucouleurs-like bulge + exponential disk falloff
    float bulge = exp(-r * r * 14.0) * 0.85;
    float halo = exp(-r * 3.8) * (1.0 - smoothstep(0.65, 1.0, r)) * 0.48;

    // Delicate spiral-arm density hint on ~50% of galaxies (never cartoonish)
    float isSpiral = smoothstep(0.45, 0.65, vMeta.w);
    float angle = atan(disk.y, disk.x);
    float spiral = 0.72 + 0.28 * cos(2.0 * angle - r * 7.5 + vMeta.w * 6.2831);
    float profile = bulge + halo * mix(1.0, spiral, isSpiral);

    vec3 coreTint = mix(vColor, vec3(1.0, 0.96, 0.90), bulge * 0.55);
    vec3 col = coreTint * vLum * profile;

    #ifdef HDR_PASS
      gl_FragColor = vec4(col, 1.0);
    #else
      gl_FragColor = vec4(filmicSDR(col * 1.15), 1.0);
    #endif
  }
`;
