import { useEffect, useRef } from 'react';
import { getHorizonMetrics, getStructureScreenBounds } from './horizonLayout';

const WATER_VERTEX_SHADER = /* glsl */ `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const WATER_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uHorizonY;      // Top-down [0..1]
  uniform float uShoreY;        // Top-down [0..1]
  uniform vec2 uParallax;       // Smoothed pointer [-1..1]
  uniform float uIsPortrait;    // 1.0 on portrait, 0.0 on landscape
  uniform float uDetailTier;    // 1.0 high, 0.0 mobile

  // Normalized [0..1] horizontal screen bounds of midground structures for real water reflections
  uniform vec2 uTruckX;         // (left, right)
  uniform vec2 uHouseX;         // (left, right)
  uniform vec4 uHouseLights;    // (porchLeft, porchRight, redDoorCenter, rightWinCenter)
  uniform float uWindmillX;     // center X

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float ign(vec2 p) {
    return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  // Smooth directional wave octave (trochoidal-like sharpened crests, silky troughs)
  float waveOctave(vec2 p, vec2 dir, float freq, float speed, float t, float sharp) {
    float ph = dot(p, dir) * freq + t * speed;
    float s = max(sin(ph) * 0.5 + 0.5, 0.0001);
    return pow(s, sharp) * 2.0 - 1.0;
  }

  // Multi-scale anisotropic lake/ocean heightfield with analytical distance band-limiting
  float waterHeight(vec2 wp, float dist, float t) {
    // Attenuate fine octaves with distance so the far horizon stays silky & alias-free
    float nearMask = exp(-dist * 0.055);
    float midMask  = exp(-dist * 0.022);
    float microMask = exp(-dist * 0.115) * (0.45 + 0.55 * uDetailTier);

    // Anisotropic stretch: calm lake swells are wider across X and tighter along Z
    vec2 p = vec2(wp.x * 0.62, wp.y * 1.95);

    // Gentle organic domain warp so waves never look like rigid parallel sine lines
    float warp = vnoise(p * 0.28 + vec2(t * 0.08, -t * 0.11)) * 1.65;
    vec2 pw = p + vec2(warp * 0.55, warp * 0.32);

    float h = 0.0;

    // 1. Long calm rolling twilight swells (gliding gently toward the shoreline)
    h += waveOctave(pw, normalize(vec2(0.14, 0.99)), 1.35, 0.68, t, 1.35) * 0.44;
    h += waveOctave(pw, normalize(vec2(-0.22, 0.97)), 2.25, 0.95, t, 1.45) * 0.27;
    h += waveOctave(pw, normalize(vec2(0.35, 0.94)), 3.60, 1.22, t, 1.50) * 0.15 * midMask;

    // 2. Medium wind-driven ripple trains
    float nMid = vnoise(pw * vec2(1.45, 3.4) + vec2(-t * 0.24, t * 0.48));
    h += (nMid - 0.5) * 0.34 * midMask;
    h += waveOctave(pw, normalize(vec2(-0.42, 0.91)), 6.40, 1.65, t, 1.60) * 0.085 * nearMask;
    h += waveOctave(pw, normalize(vec2(0.48, 0.88)), 9.80, 2.05, t, 1.55) * 0.052 * nearMask;

    // 3. Fine capillary wind-sparkle wavelets (high tier + closer water)
    if (microMask > 0.02) {
      float nFine1 = vnoise(pw * vec2(3.6, 8.8) + vec2(t * 0.52, t * 1.08));
      float nFine2 = vnoise(pw * vec2(7.5, 16.5) + vec2(-t * 0.80, t * 1.52));
      h += ((nFine1 - 0.5) * 0.12 + (nFine2 - 0.5) * 0.055) * microMask;
    }

    return h;
  }

  // Soft ACES filmic roll-off matching the 70mm IMAX look of Gargantua
  vec3 acesFilmic(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }

  // Models Gargantua's blazing golden-amber sky radiance along the horizon for physical reflection
  vec3 sampleGargantuaSky(vec2 screenRefl, vec3 reflDir) {
    float rx = screenRefl.x;
    float elev = clamp(reflDir.y, 0.0, 1.0);

    // Primary relativistic beaming column (left-center under Gargantua's incandescent wing)
    float beamCenter = mix(0.30, 0.35, uIsPortrait) - uParallax.x * 0.015;
    float dBeam = rx - beamCenter;
    float beamCore = exp(-dBeam * dBeam * 14.0);
    float beamWide = exp(-dBeam * dBeam * 3.6);

    // Broad golden lower-arch wash spanning center-left through center
    float archCenter = mix(0.42, 0.44, uIsPortrait) - uParallax.x * 0.012;
    float dArch = rx - archCenter;
    float archWash = exp(-dArch * dArch * 4.2);

    // Subtle darker shadow pocket under Gargantua's obsidian core (right-of-center)
    float shadowCenter = mix(0.62, 0.64, uIsPortrait);
    float dShadow = rx - shadowCenter;
    float coreShadow = exp(-dShadow * dShadow * 28.0);

    // Warm bronze-amber right-side lensed arch glow
    float dRight = (rx - 0.72) / 0.15;
    float rightArch = exp(-dRight * dRight);

    // Horizon vertical concentration: brightest right along the horizon kiss
    float horizonBoost = exp(-elev * 4.4);
    float midSkyBoost  = exp(-elev * 1.9);

    vec3 deepTwilight = vec3(0.018, 0.012, 0.014);
    vec3 bronzeHaze   = vec3(0.54, 0.24, 0.085);
    vec3 honeyGold    = vec3(1.52, 0.88, 0.36);
    vec3 ivoryCore    = vec3(2.95, 2.30, 1.48);

    vec3 sky = deepTwilight;
    sky += bronzeHaze * (0.28 + 0.72 * beamWide + 0.45 * rightArch) * (0.35 + 0.65 * midSkyBoost);
    sky += honeyGold * (0.72 * archWash + 0.42 * beamWide + 0.26 * rightArch) * (0.28 + 0.72 * horizonBoost);
    sky += ivoryCore * (0.95 * beamCore + 0.32 * archWash) * (0.22 + 0.78 * pow(max(horizonBoost, 0.0001), 1.25));

    // Modulate gently by event horizon shadow dip above the lower bright rim
    sky *= 1.0 - 0.34 * coreShadow * smoothstep(0.04, 0.24, elev);

    return sky;
  }

  void main() {
    float yTop = 1.0 - vUv.y;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // --- 1. ABOVE THE HORIZON: Seamless atmospheric twilight haze bridging into 3D Gargantua ---
    if (yTop < uHorizonY) {
      float above = uHorizonY - yTop;
      if (above > 0.19) {
        discard;
      }

      float lightCenter = mix(0.35, 0.38, uIsPortrait) - uParallax.x * 0.015;
      float hDist = (vUv.x - lightCenter) / 0.52;
      float hGlow = exp(-hDist * hDist * 1.35);

      float vFade = exp(-pow(max(above / 0.055, 0.0001), 1.38));
      float thinRim = exp(-above / 0.010);

      vec3 hazeCol = mix(vec3(0.45, 0.21, 0.075), vec3(1.18, 0.84, 0.46), hGlow);
      hazeCol += vec3(0.65, 0.48, 0.24) * thinRim * (0.35 + 0.65 * hGlow);

      float alpha = clamp((vFade * (0.14 + 0.34 * hGlow) + thinRim * (0.18 + 0.26 * hGlow)), 0.0, 0.82);
      gl_FragColor = vec4(acesFilmic(hazeCol), alpha);
      return;
    }

    // --- 2. BELOW THE HORIZON: Real-Time 3D Perspective Water Plane ---
    float waterBand = max(uShoreY - uHorizonY, 0.04);
    float dy = max(0.00075, yTop - uHorizonY);
    float vFrac = clamp((yTop - uHorizonY) / waterBand, 0.0, 1.25);

    // True pinhole perspective projection onto a flat water plane
    float dist = 0.072 / dy;
    float worldX = (vUv.x - 0.5) * aspect * dist * 1.50 + uParallax.x * 0.52;
    float worldZ = dist;

    // Distance-adaptive finite difference for smooth, alias-free surface normals
    float eps = 0.0045 + dist * 0.0019;
    float hC = waterHeight(vec2(worldX, worldZ), dist, uTime);
    float hX = waterHeight(vec2(worldX + eps, worldZ), dist, uTime);
    float hZ = waterHeight(vec2(worldX, worldZ + eps), dist, uTime);

    // Wave slope strength increases gently toward viewer while staying calm & cinematic near horizon
    float slopeGain = mix(0.24, 0.42, smoothstep(0.0, 1.0, vFrac));
    float dhdx = ((hX - hC) / eps) * slopeGain * 0.085;
    float dhdz = ((hZ - hC) / eps) * slopeGain * 0.145;
    vec3 N = normalize(vec3(-dhdx, 1.0, -dhdz));

    // Viewing vector from water point toward camera
    vec3 V = normalize(vec3(-(vUv.x - 0.5) * aspect * 0.78, dy * 2.55 + 0.032, 1.0));
    vec3 R = reflect(-V, N);
    R.y = abs(R.y); // Prevent below-horizon reflection leaks at extreme grazing wave slopes

    // Physically-based Schlick Fresnel (grazing horizon = mirror gold, near shore = deeper bronze water)
    float NdotV = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = 0.055 + 0.945 * pow(max(1.0 - NdotV, 0.0001), 4.2);

    // Distorted reflected screen X coordinate for Gargantua sky & structure reflections
    float reflScreenX = vUv.x + N.x * (0.045 + 0.085 * vFrac);
    vec3 skyRefl = sampleGargantuaSky(vec2(reflScreenX, vUv.y), R);

    // --- 3. GGX-Style Multi-Lobe Anisotropic Glitter Path from Gargantua's Bright Arch ---
    float sunX = mix(0.32, 0.36, uIsPortrait) - uParallax.x * 0.015;
    vec3 L1 = normalize(vec3((sunX - vUv.x) * aspect * 1.45, 0.115, -1.0));
    vec3 H1 = normalize(L1 + V);
    float ndh1 = max(dot(N, H1), 0.0001);

    // Secondary broader glow lobe aligned with the wide golden lower accretion arch
    float archX = mix(0.45, 0.46, uIsPortrait) - uParallax.x * 0.012;
    vec3 L2 = normalize(vec3((archX - vUv.x) * aspect * 1.25, 0.16, -1.0));
    vec3 H2 = normalize(L2 + V);
    float ndh2 = max(dot(N, H2), 0.0001);

    float specBroad   = pow(ndh2, 10.0) * 0.55;
    float specSilky   = pow(ndh1, 34.0) * 1.15;
    float specGlitter = pow(ndh1, 135.0) * 2.85 * smoothstep(0.03, 0.32, vFrac);

    // Horizontal attenuation so glitter concentrates under Gargantua's bright luminous path
    float dPath = (vUv.x - sunX) / 0.44;
    float pathMask = exp(-dPath * dPath);
    vec3 specular =
      vec3(1.55, 0.94, 0.42) * specBroad * (0.35 + 0.65 * pathMask) +
      vec3(2.40, 1.72, 0.92) * specSilky * (0.28 + 0.72 * pathMask) +
      vec3(3.60, 3.05, 2.15) * specGlitter * (0.25 + 0.75 * pathMask);

    // Deep water body absorption (warm obsidian-espresso with subtle scattered amber under the bright arch)
    vec3 deepBody = mix(
      vec3(0.012, 0.007, 0.005),
      vec3(0.095, 0.044, 0.016),
      pathMask * (0.45 + 0.55 * (1.0 - vFrac))
    );

    // Slight crest subsurface amber translucency where thin wave ridges face the backlight
    float crestSSS = smoothstep(0.18, 0.85, hC) * pathMask * (1.0 - vFrac * 0.35);
    deepBody += vec3(0.18, 0.075, 0.022) * crestSSS;

    vec3 waterCol = mix(deepBody, skyRefl, clamp(fresnel * 1.04, 0.0, 0.98)) + specular;

    // --- 4. REAL WAVE-DISTORTED STRUCTURE & WINDOW REFLECTIONS IN THE WATER ---
    // Structures sit on the shoreline (vFrac ~ 1.0) and cast reflections upward/outward on the near water
    float shoreProx = smoothstep(0.28, 1.0, vFrac);
    float rxObj = vUv.x + N.x * (0.022 + 0.045 * (1.0 - shoreProx));

    // 4a. Farmhouse dark mass shadow reflection stretching into the water near shore
    float houseMask = smoothstep(uHouseX.x - 0.012, uHouseX.x + 0.012, rxObj)
                    * (1.0 - smoothstep(uHouseX.y - 0.012, uHouseX.y + 0.012, rxObj));
    float houseReflFade = smoothstep(0.22, 0.96, vFrac);
    waterCol *= 1.0 - houseMask * houseReflFade * 0.72;

    // 4b. Shimmering warm golden porch window & crimson doorway reflections dancing on wave slopes!
    float waveShimmer = smoothstep(-0.08, 0.14, N.z + 0.05) * (0.55 + 0.45 * smoothstep(-0.2, 0.6, hC));
    float winFade = smoothstep(0.36, 0.98, vFrac) * waveShimmer;

    // Porch warm golden windows reflection band
    float porchWinMask = smoothstep(uHouseLights.x - 0.008, uHouseLights.x + 0.006, rxObj)
                       * (1.0 - smoothstep(uHouseLights.y - 0.006, uHouseLights.y + 0.008, rxObj));
    // Break porch reflection into subtle vertical window columns
    float winCols = 0.52 + 0.48 * sin((rxObj - uHouseLights.x) / max(0.001, uHouseLights.y - uHouseLights.x) * 31.4);
    waterCol += vec3(1.15, 0.68, 0.24) * porchWinMask * winCols * winFade * 0.42;

    // Signature warm crimson-amber right doorway reflection shimmering in the dark right water
    float dRed = (rxObj - uHouseLights.z) / 0.016;
    float redMask = exp(-dRed * dRed);
    waterCol += vec3(1.35, 0.28, 0.07) * redMask * winFade * 0.56;

    // Right bright window reflection
    float dRWin = (rxObj - uHouseLights.w) / 0.012;
    float rWinMask = exp(-dRWin * dRWin);
    waterCol += vec3(1.25, 0.78, 0.30) * rWinMask * winFade * 0.44;

    // 4c. Pickup truck subtle silhouette reflection on the wet shoreline strip
    float truckMask = smoothstep(uTruckX.x - 0.006, uTruckX.x + 0.008, rxObj)
                    * (1.0 - smoothstep(uTruckX.y - 0.008, uTruckX.y + 0.006, rxObj));
    float truckReflFade = smoothstep(0.66, 0.99, vFrac);
    waterCol *= 1.0 - truckMask * truckReflFade * 0.58;

    // 4d. Windmill slender faint reflection
    float dMill = (rxObj - uWindmillX) / 0.008;
    waterCol *= 1.0 - exp(-dMill * dMill) * smoothstep(0.42, 0.98, vFrac) * 0.32;

    // --- 5. HORIZON ATMOSPHERIC PERSPECTIVE & SHORELINE WET-EDGE SPECULAR ---
    // Silky golden atmospheric scattering right at the far waterline
    float horizonMist = exp(-vFrac * 18.0);
    vec3 mistTint = mix(vec3(0.42, 0.20, 0.075), vec3(1.85, 1.38, 0.82), pathMask);
    waterCol = mix(waterCol, mistTint, horizonMist * 0.58);

    // Subtle thin bright backlit water-rim & wet shore glint right before the grass edge
    float shoreNorm = (yTop - (uShoreY - 0.002)) / 0.0075;
    float wetRim = exp(-shoreNorm * shoreNorm);
    float dShoreL = (vUv.x - 0.44) / 0.40;
    float shoreLight = (0.30 + 0.70 * exp(-dShoreL * dShoreL)) * (1.0 - houseMask * 0.65);
    waterCol += vec3(1.65, 1.12, 0.55) * wetRim * shoreLight * (0.45 + 0.55 * smoothstep(-0.15, 0.45, hC));

    // Smooth dark earth transition directly beneath the shoreline (behind grass roots)
    float belowShore = smoothstep(uShoreY - 0.001, uShoreY + 0.012, yTop);
    waterCol = mix(waterCol, vec3(0.016, 0.009, 0.005), belowShore);

    // Edge cinematic falloff on far left & far right
    float edgeDist = max(abs(vUv.x - 0.46) * 1.45, 0.0001);
    float edgeVignette = 1.0 - 0.30 * pow(edgeDist, 2.2);
    waterCol *= clamp(edgeVignette, 0.55, 1.0);

    // ACES filmic tone mapping + subtle gamma calibration + film dither
    vec3 mapped = acesFilmic(max(waterCol, vec3(0.0)));
    mapped = pow(max(mapped, vec3(0.0001)), vec3(0.95));
    mapped += (ign(gl_FragCoord.xy) - 0.5) / 255.0;

    // Fade out cleanly below the grass roots so we don't waste fill below bottom bank
    float alpha = 1.0 - smoothstep(uShoreY + 0.025, uShoreY + 0.06, yTop);
    gl_FragColor = vec4(mapped, alpha);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn('Water shader compile error:', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl, vsSrc, fsSrc) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn('Water program link error:', gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

/**
 * Real-time WebGL GLSL cinematic reflective water plane.
 * Features true 3D perspective projection, multi-octave anisotropic lake swells & capillary
 * ripples, Schlick Fresnel, 3-lobe GGX Gargantua specular glints, ACES filmic tone mapping,
 * and live wave-distorted reflections of the farmhouse, lit windows, windmill, and pickup truck.
 */
export default function HorizonWaterCanvas({ pointerRef, quality }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      powerPreference: 'high-performance',
    });

    if (!gl) return;

    const program = createProgram(gl, WATER_VERTEX_SHADER, WATER_FRAGMENT_SHADER);
    if (!program) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.useProgram(program);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const loc = {
      uResolution: gl.getUniformLocation(program, 'uResolution'),
      uTime: gl.getUniformLocation(program, 'uTime'),
      uHorizonY: gl.getUniformLocation(program, 'uHorizonY'),
      uShoreY: gl.getUniformLocation(program, 'uShoreY'),
      uParallax: gl.getUniformLocation(program, 'uParallax'),
      uIsPortrait: gl.getUniformLocation(program, 'uIsPortrait'),
      uDetailTier: gl.getUniformLocation(program, 'uDetailTier'),
      uTruckX: gl.getUniformLocation(program, 'uTruckX'),
      uHouseX: gl.getUniformLocation(program, 'uHouseX'),
      uHouseLights: gl.getUniformLocation(program, 'uHouseLights'),
      uWindmillX: gl.getUniformLocation(program, 'uWindmillX'),
    };

    const isLowTier = quality.tier === 'mobile';
    const reducedMotion = quality.prefersReducedMotion;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, isLowTier ? 1.25 : 1.75);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    const startTime = performance.now();

    const render = (now) => {
      const t = reducedMotion ? 0 : (now - startTime) * 0.001;
      const px = pointerRef?.current?.x || 0;
      const py = pointerRef?.current?.y || 0;

      const { shoreY, horizonY } = getHorizonMetrics(width, height, py);
      const bounds = getStructureScreenBounds(width, height, quality.isPortrait, px);

      const invW = 1 / Math.max(1, width);
      const invH = 1 / Math.max(1, height);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(program);
      gl.uniform2f(loc.uResolution, canvas.width, canvas.height);
      gl.uniform1f(loc.uTime, t);
      gl.uniform1f(loc.uHorizonY, horizonY * invH);
      gl.uniform1f(loc.uShoreY, shoreY * invH);
      gl.uniform2f(loc.uParallax, px, py);
      gl.uniform1f(loc.uIsPortrait, quality.isPortrait ? 1.0 : 0.0);
      gl.uniform1f(loc.uDetailTier, isLowTier ? 0.0 : 1.0);

      gl.uniform2f(loc.uTruckX, bounds.truck.left * invW, bounds.truck.right * invW);
      gl.uniform2f(loc.uHouseX, bounds.house.left * invW, bounds.house.right * invW);
      gl.uniform4f(
        loc.uHouseLights,
        bounds.house.porchLeft * invW,
        bounds.house.porchRight * invW,
        bounds.house.redDoorCenter * invW,
        bounds.house.rightWinCenter * invW
      );
      gl.uniform1f(loc.uWindmillX, bounds.windmill.center * invW);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [pointerRef, quality.isPortrait, quality.prefersReducedMotion, quality.tier]);

  return <canvas ref={canvasRef} className="horizon-water-canvas" aria-hidden="true" />;
}
