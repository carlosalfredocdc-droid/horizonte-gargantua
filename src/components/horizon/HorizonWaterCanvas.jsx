import { useEffect, useRef } from 'react';
import { getHorizonMetrics, getStructureScreenBounds } from './horizonLayout';

const WATER_VERTEX_SHADER = /* glsl */ `
  attribute vec2 aPos;
  uniform vec2 uBand;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    vUv.y = uBand.x + vUv.y*uBand.y;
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

  // Normalized [0..1] horizontal screen bounds of midground structures for real water reflections
  uniform vec2 uTruckX;         // (left, right)
  uniform vec2 uHouseX;         // (left, right)
  uniform vec4 uHouseLights;    // (porchLeft, porchRight, redDoorCenter, rightWinCenter)
  uniform float uWindmillX;     // center X

  const float CAM_HEIGHT = 2.10;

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

  // Soft 2-octave flow noise used for drifting wind "cat's-paw" patches & depth variation
  float windPatchNoise(vec2 p) {
    float n = vnoise(p) * 0.65;
    n += vnoise(p * 2.17 + vec2(7.3, 4.1)) * 0.35;
    return n;
  }

  // Two wind directions per octave, with the deep water dispersion relation
  // ω² = g k. The vertical derivative is accumulated analytically. A second
  // harmonic steepens the crests and keeps the troughs more rounded.
  vec3 wavePair(vec2 p, float k, float amp, vec2 d, vec2 e, float t,
                float phase, float footprint) {
    vec2 freq = k*vec2(1.,1.267);
    vec2 angle = vec2(dot(d,p),dot(e,p))*freq
               - sqrt(9.81*freq)*t + vec2(phase,phase*5.3);
    vec2 sn = sin(angle);
    vec2 cs = cos(angle);
    // Suppress unresolved ripples in the projected far field.
    vec2 visibility = 1.-smoothstep(vec2(.65),vec2(3.4),freq*footprint*abs(vec2(d.y,e.y)));
    vec2 weight = visibility * amp*vec2(1.,.67);
    vec2 heights = weight*(sn + .16*(sn*sn-.5));
    vec2 slope = weight*freq*cs*(1.+.32*sn);
    return vec3(heights.x+heights.y, d*slope.x+e*slope.y);
  }

  vec3 swells(vec2 p, float t, float footprint) {
    return wavePair(p,.60,.056,vec2(.439,.898),vec2(-.831,.556),t,1.73,footprint)
         + wavePair(p,1.24,.027,vec2(-.3,-.954),vec2(.739,.674),t,4.76,footprint)
         + wavePair(p,2.40,.014,vec2(-.66,.751),vec2(.564,-.826),t,2.95,footprint);
  }

  // Iterate on the long wave height only. Small ripples affect the reflecting
  // normal without causing distant sub-pixel geometry to pop in and out.
  float traceWaterSurface(vec3 ro, vec3 rd, float t) {
    float y = max(-rd.y,.001);
    float dist = min(175.,ro.y/y);
    float footprint = dist*dist/(uResolution.y*CAM_HEIGHT);
    float weight = (1.-smoothstep(32.,94.,dist))/y;
    if (weight > 0.) {
      float base = dist;
      for(int i=0; i<3; ++i){
        float h = swells(ro.xz+dist*rd.xz,t,footprint).x;
        dist = mix(dist,base-h*weight,.72);
      }
    }
    return dist;
  }

  vec3 getWaterNormal(vec2 p, float dist, float t, float windGust, out float hCenter) {
    float footprint = dist*dist/(uResolution.y*CAM_HEIGHT);
    vec3 wave = swells(p,t,footprint);
    vec3 ripple = wavePair(p,4.85,.0076,vec2(.83,-.558),vec2(-.413,.911),t,5.4,footprint)
                + wavePair(p,8.97,.0037,vec2(-.944,.33),vec2(.68,.733),t,1.81,footprint)
                + wavePair(p,16.7,.0017,vec2(.923,.384),vec2(-.802,.598),t,3.4,footprint);
    wave += (.43+.88*windGust)*ripple;
    // Unresolved capillaries: anisotropic ripples in projected lake coordinates.
    // Log depth limits their vertical frequency near the horizon.
    vec2 cap = vec2(p.x / pow(max(p.y,1.),.36)*4.9,log(max(p.y,1.))*43.);
    cap += vec2(.37,.60)*sin(cap.y*.63+cap.x*.8+t*.82);
    vec2 a = cap*vec2(1.7,1.) + vec2(-t*.8,t*1.1);
    vec2 f = cap*vec2(4.2,2.4) + vec2(t*1.72,-t*1.1);
    vec2 r1 = vec2(vnoise(a), vnoise(a+31.32))-.5;
    vec2 r2 = vec2(vnoise(f), vnoise(f+65.12))-.5;
    // Limit the loss of contrast at grazing angles without magnifying
    // the same wave across multiple rows at the far clipping plane.
    vec2 glint = vec2(gl_FragCoord.x*.264, gl_FragCoord.y*.78) + vec2(-t*.85,t*.98);
    vec2 micro = vec2(vnoise(glint),vnoise(glint+71.6))-.5;
    wave.yz += (r1*.15+r2*.16+micro*.14)*(.64+.56*windGust);
    hCenter = wave.x*1.45 + r1.x*.044;
    vec2 grad = wave.yz * (1.-.48*smoothstep(45.,165.,dist));
    return normalize(vec3(-grad.x,1.,-grad.y));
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

  // 2D directional Gargantua sky model queried by true 3D reflected ray R.
  // Models the incandescent left relativistic wing, lower golden arch, dark obsidian event horizon
  // shadow disk, warm bronze outer halo, and deep twilight sky so reflections fragment organically!
  vec3 sampleGargantuaSky3D(vec3 R, float aspect) {
    float rz = max(R.z, 0.12);
    float az = R.x / rz;              // Horizontal reflected tangent (~ -0.9..+0.9)
    float el = max(R.y / rz, 0.0);    // Vertical reflected elevation above horizon

    // Convert reflected azimuth into approximate screen X [0..1]
    float rx = 0.5 + (az / max(aspect, 0.5)) * 0.68;

    // Gargantua's blazing left-center relativistic beaming column & lower golden photon arch
    float beamCenter = mix(0.29, 0.34, uIsPortrait) - uParallax.x * 0.015;
    float dBeam = (rx - beamCenter) / 0.16;
    float beamCore = exp(-dBeam * dBeam);

    float dBeamWide = (rx - (beamCenter + 0.06)) / 0.34;
    float beamWide = exp(-dBeamWide * dBeamWide);

    // Lower golden accretion arch sweeping across center-left to center-right
    float archCenter = mix(0.45, 0.46, uIsPortrait) - uParallax.x * 0.012;
    float dArch = (rx - archCenter) / 0.28;
    float archWash = exp(-dArch * dArch);

    // Gentle darker depression from the black hole shadow without creating a hard curved wall
    vec2 bhCenter = vec2(mix(0.61, 0.63, uIsPortrait), 0.28);
    vec2 dBH = (vec2(rx, el) - bhCenter) / vec2(0.24, 0.25);
    float bhDist = length(dBH);
    float bhShadow = 1.0 - smoothstep(0.45, 1.18, bhDist);
    float dRim = (bhDist - 1.04) / 0.22;
    float bhRim = exp(-dRim * dRim) * (1.0 - smoothstep(0.04, 0.30, el));

    // Warm copper-bronze right-side lensed arch glow
    float dRight = (rx - 0.74) / 0.18;
    float rightArch = exp(-dRight * dRight);

    // Vertical radiance profile (warm near horizon, melting smoothly into dark twilight sky)
    float horizonTight = exp(-el * 5.8);
    float horizonBroad = exp(-el * 2.2);
    float upperFade    = exp(-el * 1.25);

    vec3 nightSky    = vec3(0.010, 0.005, 0.004);
    vec3 darkBronze  = vec3(0.48, 0.17, 0.040);
    vec3 warmAmber   = vec3(1.42, 0.68, 0.18);
    vec3 moltenGold  = vec3(2.35, 1.48, 0.60);
    vec3 ivoryPeak   = vec3(3.40, 2.52, 1.38);

    vec3 col = nightSky;
    col += darkBronze * (0.16 + 0.62 * beamWide + 0.38 * rightArch) * upperFade;
    col += warmAmber  * (0.58 * archWash + 0.44 * beamWide + 0.28 * rightArch) * (0.22 + 0.78 * horizonBroad);
    col += moltenGold * (0.72 * beamCore + 0.38 * archWash + 0.42 * bhRim) * (0.18 + 0.82 * horizonTight);
    col += ivoryPeak  * (0.64 * beamCore + 0.20 * bhRim) * pow(max(horizonTight, 0.0001), 1.35);

    // Soft modulation by the event-horizon shadow pocket
    col *= 1.0 - 0.42 * bhShadow * smoothstep(0.06, 0.26, el);

    return col;
  }

  void main() {
    float yTop = 1.0 - vUv.y;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // --- 1. ABOVE THE HORIZON: Leave Gargantua completely clean (zero flat haze wall) ---
    if (yTop < uHorizonY) {
      discard;
    }

    // --- 2. BELOW THE HORIZON: True 3D Raymarched Water Surface ---
    float waterBand = max(uShoreY - uHorizonY, 0.04);
    float dy = max(0.0008, yTop - uHorizonY);
    float vFrac = clamp((yTop - uHorizonY) / waterBand, 0.0, 1.25);

    // 3D camera ray matching ~46° vertical FOV & ALT 2.09M
    vec3 ro = vec3(uParallax.x * 0.72, CAM_HEIGHT, 0.0);
    vec3 rd = normalize(vec3((vUv.x - 0.5) * aspect * 1.05, -dy * 1.18, 1.32));

    // Raymarch actual 3D wave crests & troughs!
    float hitT = traceWaterSurface(ro, rd, uTime);
    vec3 hitP = ro + rd * hitT;
    float dist = hitT;

    // Drifting wind "cat's-paw" gust patches across the water
    float windGust = smoothstep(0.20, 0.82, windPatchNoise(hitP.xz * 0.075 + vec2(uTime * 0.082, -uTime * 0.038)));

    // Compute full-spectrum 3D wave normal & local elevation at hit point
    float hC = 0.0;
    vec3 N = getWaterNormal(hitP.xz, dist, uTime, windGust, hC);

    // Viewing vector pointing from surface toward camera
    vec3 V = -rd;
    float NdotV = clamp(dot(N, V), 0.0, 1.0);

    // Physically calibrated Schlick Fresnel
    float fresnel = 0.028 + 0.972 * pow(max(1.0 - NdotV, 0.0001), 4.6);

    // True 3D reflected ray
    vec3 R = reflect(rd, N);
    R.y = max(R.y, 0.002 + abs(R.y) * 0.15);

    // --- 3. DYNAMIC FRAGMENTED SKY REFLECTION + DEPTH VARIATION ---
    vec3 skyRefl = sampleGargantuaSky3D(R, aspect);

    // Wave-cavity ambient occlusion & self-shadowing
    float heightNorm = clamp((hC + 0.16) / 0.34, 0.0, 1.0);
    float troughAO = mix(0.26, 1.08, smoothstep(0.0, 0.85, heightNorm));

    // Directional slope shading
    float sunX = mix(0.31, 0.35, uIsPortrait) - uParallax.x * 0.015;
    vec3 Lmain = normalize(vec3((sunX - vUv.x) * aspect * 1.45, 0.135, 1.0));
    float slopeLit = smoothstep(-0.35, 0.55, dot(N, Lmain));

    // Horizontal light envelope under Gargantua's brightest arch
    float dPath = (vUv.x - sunX) / 0.46;
    float pathMask = exp(-dPath * dPath);

    // Deep water volume color (obsidian-black -> dark umber -> translucent amber crests)
    vec3 abyssBlack  = vec3(0.006, 0.003, 0.002);
    vec3 deepUmber   = vec3(0.048, 0.019, 0.006);
    vec3 amberSub    = vec3(0.42, 0.145, 0.024);

    vec3 waterBody = mix(abyssBlack, deepUmber, pathMask * (0.28 + 0.72 * heightNorm));

    // Subsurface scattering on thin backlit crests
    float crestMask = smoothstep(0.48, 0.96, heightNorm) * smoothstep(0.08, 0.65, max(0.0, N.z + 0.25));
    waterBody += amberSub * crestMask * (0.25 + 0.75 * pathMask) * (1.0 - vFrac * 0.22);

    float reflWeight = clamp(fresnel * mix(.92, .78, windGust) * mix(0.52, 1.08, troughAO), 0.0, 0.97);
    vec3 waterCol = mix(waterBody * troughAO, skyRefl * mix(0.62, 1.05, troughAO), reflWeight);

    // --- 4. MULTI-SCALE IRREGULAR SPECULAR GLINTS ON 3D WAVE FACETS ---
    vec3 H1 = normalize(Lmain + V);
    float ndh1 = max(dot(N, H1), 0.0001) * (1.0 - .065 * smoothstep(38.,105.,dist));

    float archX = mix(0.46, 0.47, uIsPortrait) - uParallax.x * 0.012;
    vec3 Larch = normalize(vec3((archX - vUv.x) * aspect * 1.25, 0.18, 1.0));
    vec3 H2 = normalize(Larch + V);
    float ndh2 = max(dot(N, H2), 0.0001) * (1.0 - .052 * smoothstep(38.,105.,dist));

    float specBroad   = pow(ndh2, 12.0) * 0.46 * troughAO;
    float specGolden  = pow(ndh1, 48.0) * 1.35 * smoothstep(0.22, 0.82, heightNorm);
    float specSparkle = pow(ndh1, 220.0) * 4.40 * smoothstep(0.04, 0.28, vFrac) * mix(0.55, 1.35, windGust);

    vec3 specular =
      vec3(1.65, 0.78, 0.22) * specBroad * (0.28 + 0.72 * pathMask) +
      vec3(2.85, 1.72, 0.62) * specGolden * (0.24 + 0.76 * pathMask) +
      vec3(4.30, 3.25, 1.70) * specSparkle * (0.22 + 0.78 * pathMask);

    waterCol += specular * (0.35 + 0.65 * slopeLit);

    // --- 5. SOFT, WAVE-BROKEN STRUCTURE & WINDOW REFLECTIONS (no dark rectangular walls) ---
    float shoreProx = smoothstep(0.35, 1.0, vFrac);
    float rxObj = vUv.x + N.x * (0.065 + 0.095 * (1.0 - shoreProx));
    float facetBreak = smoothstep(-0.12, 0.28, N.z + 0.05) * smoothstep(0.20, 0.90, heightNorm);

    // 5a. Gentle feathered farmhouse shadow reflection hugging only the near bank
    float houseMask = smoothstep(uHouseX.x - 0.028, uHouseX.x + 0.024, rxObj)
                    * (1.0 - smoothstep(uHouseX.y - 0.024, uHouseX.y + 0.028, rxObj));
    float houseReflFade = pow(smoothstep(0.50, 1.0, vFrac), 1.6);
    float waveBreak = 0.55 + 0.45 * smoothstep(-0.15, 0.55, N.z);
    waterCol *= 1.0 - houseMask * houseReflFade * waveBreak * 0.38;

    // 5b. Organic dancing golden porch & crimson doorway reflections broken across wave facets
    float winFade = pow(smoothstep(0.52, 1.0, vFrac), 1.25) * (0.22 + 0.78 * facetBreak);

    float porchWinMask = smoothstep(uHouseLights.x - 0.014, uHouseLights.x + 0.010, rxObj)
                       * (1.0 - smoothstep(uHouseLights.y - 0.010, uHouseLights.y + 0.014, rxObj));
    float winOrganic = 0.48 + 0.52 * vnoise(vec2((rxObj - uHouseLights.x) * 42.0 + N.x * 6.0, hitP.z * 0.9 + uTime * 0.4));
    waterCol += vec3(1.28, 0.66, 0.18) * porchWinMask * winOrganic * winFade * 0.46;

    float dRed = (rxObj - uHouseLights.z) / 0.022;
    waterCol += vec3(1.45, 0.28, 0.05) * exp(-dRed * dRed) * winFade * 0.58;

    float dRWin = (rxObj - uHouseLights.w) / 0.016;
    waterCol += vec3(1.32, 0.72, 0.22) * exp(-dRWin * dRWin) * winFade * 0.46;

    // 5c. Subtle feathered pickup truck reflection hugging the wet shoreline
    float truckMask = smoothstep(uTruckX.x - 0.014, uTruckX.x + 0.014, rxObj)
                    * (1.0 - smoothstep(uTruckX.y - 0.014, uTruckX.y + 0.014, rxObj));
    waterCol *= 1.0 - truckMask * pow(smoothstep(0.76, 1.0, vFrac), 1.6) * waveBreak * 0.34;

    // 5d. Faint broken windmill reflection
    float dMill = (rxObj - uWindmillX) / 0.011;
    waterCol *= 1.0 - exp(-dMill * dMill) * pow(smoothstep(0.62, 1.0, vFrac), 1.5) * 0.18;

    // --- 6. SEAMLESS HORIZON DISSOLVE & ORGANIC WET SHORELINE EDGE ---
    // Subtle dark-warm atmospheric depth toward far horizon (blends smoothly into alpha dissolve below)
    float horizonFog = smoothstep(48.0, 158.0, dist);
    vec3 fogColor = mix(vec3(0.08, 0.036, 0.018), vec3(0.72, 0.38, 0.15), pathMask * 0.85);
    waterCol = mix(waterCol, fogColor, horizonFog * 0.42);

    // Subtle organic wave-lapped golden sheen right along the wet shoreline edge
    float shoreJitter = hC * 0.010;
    float shoreNorm = (yTop - (uShoreY - 0.002 + shoreJitter)) / 0.009;
    float wetRim = exp(-shoreNorm * shoreNorm);
    float dShoreL = (vUv.x - 0.43) / 0.40;
    float shoreLight = (0.26 + 0.74 * exp(-dShoreL * dShoreL)) * (1.0 - houseMask * 0.48);
    waterCol += vec3(1.85, 1.12, 0.38) * wetRim * shoreLight * (0.35 + 0.65 * smoothstep(0.2, 0.85, heightNorm));

    // Smooth dark earth transition directly beneath the shoreline (behind grass roots)
    float belowShore = smoothstep(uShoreY - 0.001 + shoreJitter, uShoreY + 0.012, yTop);
    waterCol = mix(waterCol, vec3(0.014, 0.007, 0.004), belowShore);

    // Natural cinema edge darkening toward far left/right periphery
    float edgeDist = max(abs(vUv.x - 0.45) * 1.48, 0.0001);
    float edgeVignette = 1.0 - 0.34 * pow(edgeDist, 2.2);
    waterCol *= clamp(edgeVignette, 0.50, 1.0);

    // ACES filmic tone mapping + warm highlight curve + blue-noise film dither
    vec3 mapped = acesFilmic(max(waterCol * vec3(.74,.64,.58), vec3(0.0)));
    mapped = pow(max(mapped, vec3(0.0001)), vec3(0.96));
    mapped += (ign(gl_FragCoord.xy) - 0.5) / 255.0;

    // Feather both top horizon edge AND bottom shoreline roots so the water melts organically into Gargantua
    float topFade = smoothstep(0.0, 0.14, vFrac);
    float bottomFade = 1.0 - smoothstep(uShoreY + 0.025, uShoreY + 0.06, yTop);
    float alpha = topFade * bottomFade;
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

/** Reflection layer with dispersive waves, analytic slopes and grazing haze. */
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
      uBand: gl.getUniformLocation(program, 'uBand'),
      uResolution: gl.getUniformLocation(program, 'uResolution'),
      uTime: gl.getUniformLocation(program, 'uTime'),
      uHorizonY: gl.getUniformLocation(program, 'uHorizonY'),
      uShoreY: gl.getUniformLocation(program, 'uShoreY'),
      uParallax: gl.getUniformLocation(program, 'uParallax'),
      uIsPortrait: gl.getUniformLocation(program, 'uIsPortrait'),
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
      const { horizonY, shoreY } = getHorizonMetrics(width, height);
      const top = Math.max(0, Math.floor(horizonY - 6));
      const bottom = Math.min(height, Math.ceil(shoreY + .06 * height + 6));
      const bandHeight = bottom - top;
      dpr = Math.min(window.devicePixelRatio || 1, isLowTier ? 1.5 : 1.6);
      canvas.style.top = top + 'px';
      gl.uniform2f(loc.uBand, 1 - bottom / height, bandHeight / height);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.round(bandHeight * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${bandHeight}px`;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const handleResize = () => {
      resize();
      if (reducedMotion) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(render);
      }
    };
    resize();
    window.addEventListener('resize', handleResize);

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
      gl.uniform2f(loc.uResolution, width * dpr, height * dpr);
      gl.uniform1f(loc.uTime, t);
      gl.uniform1f(loc.uHorizonY, horizonY * invH);
      gl.uniform1f(loc.uShoreY, shoreY * invH);
      gl.uniform2f(loc.uParallax, px, py);
      gl.uniform1f(loc.uIsPortrait, quality.isPortrait ? 1.0 : 0.0);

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
      window.removeEventListener('resize', handleResize);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [pointerRef, quality.isPortrait, quality.prefersReducedMotion, quality.tier]);

  return <canvas ref={canvasRef} className="horizon-water-canvas" aria-hidden="true" />;
}
