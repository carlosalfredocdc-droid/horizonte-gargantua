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

  const mat2 OCTAVE_M = mat2(1.62, 1.24, -1.24, 1.62);
  const float CAM_HEIGHT = 2.10;
  const float MAX_WAVE_AMP = 0.24;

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

  // Organic 2D intersecting wave cell: forms irregular 3D crests, ridges & troughs
  // that naturally break apart laterally (never rigid parallel horizontal lines).
  float seaOctave(vec2 uv, float choppy) {
    uv += (vnoise(uv) * 2.0 - 1.0) * 0.78;
    vec2 wv = 1.0 - abs(sin(uv));
    vec2 swv = abs(cos(uv));
    wv = mix(wv, swv, wv);
    float cell = 1.0 - pow(max(wv.x * wv.y, 0.0001), 0.65);
    return pow(max(cell, 0.0001), choppy);
  }

  // Macro 3D wave geometry used during heightfield raymarching (4 cross-directional octaves)
  float waterHeightGeo(vec2 p, float dist, float t) {
    float freq = 0.24;
    float amp = 0.135;
    float choppy = 2.05;
    vec2 uv = p;

    // Smooth gentle distance attenuation so far horizon stays serene
    float distCalm = 1.0 - 0.32 * smoothstep(32.0, 125.0, dist);
    float h = 0.0;

    // Independent propagation velocity & phase per octave (real wave dispersion!)
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      float spd = (0.42 + fi * 0.23) * t;
      vec2 driftA = vec2(cos(fi * 1.9 + 0.4), sin(fi * 1.9 + 0.4)) * spd;
      vec2 driftB = vec2(cos(fi * 2.4 + 2.3), sin(fi * 2.4 + 2.3)) * (spd * 0.82);

      float d = seaOctave((uv + driftA) * freq, choppy);
      d += seaOctave((uv - driftB) * freq * 1.12, choppy * 0.92);
      h += (d - 0.92) * amp;

      uv = OCTAVE_M * uv;
      freq *= 1.88;
      amp *= 0.38;
      choppy = mix(choppy, 1.15, 0.24);
    }

    return h * distCalm;
  }

  // Full-spectrum high-detail surface height for 3D normals (macro swells + medium chop + capillary micro-ripples)
  float waterHeightDetail(vec2 p, float dist, float t, float windGust) {
    float freq = 0.24;
    float amp = 0.135;
    float choppy = 2.05;
    vec2 uv = p;

    float distCalm = 1.0 - 0.32 * smoothstep(32.0, 125.0, dist);
    float h = 0.0;

    for (int i = 0; i < 7; i++) {
      float fi = float(i);
      // Distance band-limiting prevents far-horizon shimmer/aliasing while keeping foreground ultra-rich
      float octaveMask = 1.0;
      if (i >= 4) {
        octaveMask = exp(-dist * (0.018 + (fi - 3.0) * 0.022));
        octaveMask *= mix(0.42, 1.25, windGust);
        if (i == 6) {
          octaveMask *= uDetailTier;
        }
      }

      if (octaveMask > 0.012) {
        float spd = (0.42 + fi * 0.25) * t;
        vec2 driftA = vec2(cos(fi * 1.9 + 0.4), sin(fi * 1.9 + 0.4)) * spd;
        vec2 driftB = vec2(cos(fi * 2.4 + 2.3), sin(fi * 2.4 + 2.3)) * (spd * 0.82);

        float d = seaOctave((uv + driftA) * freq, choppy);
        d += seaOctave((uv - driftB) * freq * 1.12, choppy * 0.92);
        h += (d - 0.92) * amp * octaveMask;
      }

      uv = OCTAVE_M * uv;
      freq *= 1.88;
      amp *= 0.38;
      choppy = mix(choppy, 1.15, 0.24);
    }

    // Fine wind-driven capillary micro-dimples on closer water for crisp liquid sparkle
    float microFade = exp(-dist * 0.052) * (0.45 + 0.55 * uDetailTier) * mix(0.35, 1.15, windGust);
    if (microFade > 0.015) {
      float cap1 = vnoise(p * 3.8 + vec2(t * 0.62, t * 0.88)) - 0.5;
      float cap2 = vnoise(p * 8.4 + vec2(-t * 0.95, t * 0.74)) - 0.5;
      h += (cap1 * 0.0085 + cap2 * 0.0038) * microFade;
    }

    return h * distCalm;
  }

  // True 3D slab-bounded raymarching against the dynamic heightfield (crests physically rise & occlude troughs!)
  float traceWaterSurface(vec3 ro, vec3 rd, float t) {
    float negRdY = max(-rd.y, 0.0005);
    float tFlat = CAM_HEIGHT / negRdY;

    // Far near-horizon rays have sub-pixel vertical displacement -> resolve smoothly without stepping artifacts
    if (tFlat > 115.0) {
      return min(tFlat, 165.0);
    }

    float tTop = max(0.5, (CAM_HEIGHT - MAX_WAVE_AMP) / negRdY);
    float tBot = min(145.0, (CAM_HEIGHT + MAX_WAVE_AMP) / negRdY);

    float tPrev = tTop;
    vec3 pPrev = ro + rd * tPrev;
    float dPrev = pPrev.y - waterHeightGeo(pPrev.xz, tPrev, t);
    if (dPrev <= 0.0) {
      return tPrev;
    }

    const int STEPS = 11;
    float dt = (tBot - tTop) / float(STEPS);
    float tCurr = tTop;

    for (int i = 1; i <= STEPS; i++) {
      tCurr = tTop + dt * float(i);
      vec3 p = ro + rd * tCurr;
      float dCurr = p.y - waterHeightGeo(p.xz, tCurr, t);

      if (dCurr <= 0.0) {
        // 5-step binary refinement -> centimeter-accurate 3D crest/trough intersection
        float a = tPrev;
        float b = tCurr;
        for (int j = 0; j < 5; j++) {
          float m = 0.5 * (a + b);
          vec3 pm = ro + rd * m;
          float dm = pm.y - waterHeightGeo(pm.xz, m, t);
          if (dm > 0.0) {
            a = m;
          } else {
            b = m;
          }
        }
        return 0.5 * (a + b);
      }

      tPrev = tCurr;
      dPrev = dCurr;
    }

    return tFlat;
  }

  // Distance-adaptive 3D surface normal from the full multi-directional wave spectrum
  vec3 getWaterNormal(vec2 p, float dist, float t, float windGust, out float hCenter) {
    float eps = 0.014 + dist * 0.0022;
    hCenter = waterHeightDetail(p, dist, t, windGust);
    float hx = waterHeightDetail(p + vec2(eps, 0.0), dist, t, windGust);
    float hz = waterHeightDetail(p + vec2(0.0, eps), dist, t, windGust);
    return normalize(vec3(hCenter - hx, eps, hCenter - hz));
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
    float dBeam = (rx - beamCenter) / 0.18;
    float beamCore = exp(-dBeam * dBeam);

    float dBeamWide = (rx - (beamCenter + 0.06)) / 0.34;
    float beamWide = exp(-dBeamWide * dBeamWide);

    // Lower golden accretion arch sweeping across center-left to center-right
    float archCenter = mix(0.45, 0.46, uIsPortrait) - uParallax.x * 0.012;
    float dArch = (rx - archCenter) / 0.28;
    float archWash = exp(-dArch * dArch);

    // Gargantua's dark circular event-horizon shadow floating above the lower golden rim!
    // Reflected rays tilting slightly upward hit this dark pocket -> creating authentic dark liquid bands!
    vec2 bhCenter = vec2(mix(0.61, 0.63, uIsPortrait), 0.26);
    vec2 dBH = (vec2(rx, el) - bhCenter) / vec2(0.18, 0.19);
    float bhDist = length(dBH);
    float bhShadow = 1.0 - smoothstep(0.55, 1.05, bhDist);
    // Crisp glowing golden photon-ring rim hugging the bottom edge of the reflected shadow
    float dRim = (bhDist - 1.02) / 0.16;
    float bhRim = exp(-dRim * dRim) * smoothstep(0.32, 0.04, el);

    // Warm copper-bronze right-side lensed arch glow
    float dRight = (rx - 0.74) / 0.16;
    float rightArch = exp(-dRight * dRight);

    // Vertical radiance profile (intense near the horizon kiss, fading smoothly up into twilight sky)
    float horizonTight = exp(-el * 6.2);
    float horizonBroad = exp(-el * 2.4);
    float upperFade    = exp(-el * 1.15);

    vec3 nightSky    = vec3(0.010, 0.005, 0.004);
    vec3 darkBronze  = vec3(0.56, 0.20, 0.045);
    vec3 warmAmber   = vec3(1.68, 0.78, 0.20);
    vec3 moltenGold  = vec3(2.85, 1.82, 0.74);
    vec3 ivoryPeak   = vec3(4.10, 3.05, 1.65);

    vec3 col = nightSky;
    col += darkBronze * (0.18 + 0.68 * beamWide + 0.42 * rightArch) * upperFade;
    col += warmAmber  * (0.62 * archWash + 0.50 * beamWide + 0.30 * rightArch) * (0.22 + 0.78 * horizonBroad);
    col += moltenGold * (0.78 * beamCore + 0.42 * archWash + 0.55 * bhRim) * (0.18 + 0.82 * horizonTight);
    col += ivoryPeak  * (0.72 * beamCore + 0.26 * bhRim) * pow(max(horizonTight, 0.0001), 1.35);

    // Carve out the dark obsidian shadow of the black hole in steeper upward reflections
    col *= 1.0 - 0.74 * bhShadow * smoothstep(0.03, 0.18, el);

    return col;
  }

  void main() {
    float yTop = 1.0 - vUv.y;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // --- 1. ABOVE THE HORIZON: Seamless warm atmospheric mist bridging into 3D Gargantua ---
    if (yTop < uHorizonY) {
      float above = uHorizonY - yTop;
      if (above > 0.19) {
        discard;
      }

      float lightCenter = mix(0.34, 0.37, uIsPortrait) - uParallax.x * 0.015;
      float hDist = (vUv.x - lightCenter) / 0.50;
      float hGlow = exp(-hDist * hDist * 1.38);

      float vFade = exp(-pow(max(above / 0.060, 0.0001), 1.34));
      float thinRim = exp(-above / 0.010);

      vec3 hazeCol = mix(vec3(0.58, 0.21, 0.05), vec3(1.52, 0.90, 0.36), hGlow);
      hazeCol += vec3(0.92, 0.58, 0.22) * thinRim * (0.36 + 0.64 * hGlow);

      float alpha = clamp((vFade * (0.15 + 0.36 * hGlow) + thinRim * (0.18 + 0.26 * hGlow)), 0.0, 0.84);
      gl_FragColor = vec4(acesFilmic(hazeCol), alpha);
      return;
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

    // Drifting wind "cat's-paw" gust patches across the water:
    // creates natural alternation between glassy golden mirror slicks and lively dark ruffled water!
    float windGust = smoothstep(0.20, 0.82, windPatchNoise(hitP.xz * 0.075 + vec2(uTime * 0.065, -uTime * 0.038)));

    // Compute full-spectrum 3D wave normal & local elevation at hit point
    float hC = 0.0;
    vec3 N = getWaterNormal(hitP.xz, dist, uTime, windGust, hC);

    // Viewing vector pointing from surface toward camera
    vec3 V = -rd;
    float NdotV = clamp(dot(N, V), 0.0, 1.0);

    // Physically calibrated Schlick Fresnel (glassier in slicks, deeper absorption on front-facing wave slopes)
    float fresnel = 0.028 + 0.972 * pow(max(1.0 - NdotV, 0.0001), 4.6);

    // True 3D reflected ray (prevent negative downward grazing reflection leaks smoothly)
    vec3 R = reflect(rd, N);
    R.y = max(R.y, 0.002 + abs(R.y) * 0.15);

    // --- 3. DYNAMIC FRAGMENTED SKY REFLECTION + DEPTH VARIATION ---
    vec3 skyRefl = sampleGargantuaSky3D(R, aspect);

    // Wave-cavity ambient occlusion & self-shadowing:
    // Deep troughs drop into rich dark espresso/obsidian while wave peaks open to warm gold!
    float heightNorm = clamp((hC + 0.16) / 0.34, 0.0, 1.0);
    float troughAO = mix(0.26, 1.08, smoothstep(0.0, 0.85, heightNorm));

    // Directional slope shading: wave faces angled away from Gargantua's glow stay deep dark brown/black
    float sunX = mix(0.31, 0.35, uIsPortrait) - uParallax.x * 0.015;
    vec3 Lmain = normalize(vec3((sunX - vUv.x) * aspect * 1.45, 0.135, 1.0));
    float slopeLit = smoothstep(-0.35, 0.55, dot(N, Lmain));

    // Horizontal light envelope under Gargantua's brightest arch
    float dPath = (vUv.x - sunX) / 0.46;
    float pathMask = exp(-dPath * dPath);

    // Deep water volume color (rich obsidian-black -> dark umber -> warm translucent amber in backlit crests!)
    vec3 abyssBlack  = vec3(0.006, 0.003, 0.002);
    vec3 deepUmber   = vec3(0.048, 0.019, 0.006);
    vec3 amberSub    = vec3(0.42, 0.145, 0.024);

    vec3 waterBody = mix(abyssBlack, deepUmber, pathMask * (0.28 + 0.72 * heightNorm));

    // Subsurface scattering (SSS): thin upper wave crests glow translucent burnt-amber when backlit!
    float crestMask = smoothstep(0.48, 0.96, heightNorm) * smoothstep(0.08, 0.65, max(0.0, N.z + 0.25));
    waterBody += amberSub * crestMask * (0.25 + 0.75 * pathMask) * (1.0 - vFrac * 0.22);

    // Combine deep shadowed water volume with Fresnel-weighted fragmented Gargantua sky reflection
    // (Slicks reflect crisper sky; ruffled gust patches break light into higher-contrast sparkling facets!)
    float reflWeight = clamp(fresnel * mix(1.06, 0.88, windGust) * mix(0.52, 1.08, troughAO), 0.0, 0.97);
    vec3 waterCol = mix(waterBody * troughAO, skyRefl * mix(0.62, 1.05, troughAO), reflWeight);

    // --- 4. MULTI-SCALE IRREGULAR SPECULAR GLINTS ON 3D WAVE FACETS ---
    vec3 H1 = normalize(Lmain + V);
    float ndh1 = max(dot(N, H1), 0.0001);

    float archX = mix(0.46, 0.47, uIsPortrait) - uParallax.x * 0.012;
    vec3 Larch = normalize(vec3((archX - vUv.x) * aspect * 1.25, 0.18, 1.0));
    vec3 H2 = normalize(Larch + V);
    float ndh2 = max(dot(N, H2), 0.0001);

    // Broad warm amber sheen + silky golden crest reflection + razor-crisp dancing micro-sparkles
    float specBroad   = pow(ndh2, 12.0) * 0.46 * troughAO;
    float specGolden  = pow(ndh1, 48.0) * 1.35 * smoothstep(0.22, 0.82, heightNorm);
    float specSparkle = pow(ndh1, 220.0) * 4.40 * smoothstep(0.04, 0.28, vFrac) * mix(0.55, 1.35, windGust);

    vec3 specular =
      vec3(1.65, 0.78, 0.22) * specBroad * (0.28 + 0.72 * pathMask) +
      vec3(2.85, 1.72, 0.62) * specGolden * (0.24 + 0.76 * pathMask) +
      vec3(4.30, 3.25, 1.70) * specSparkle * (0.22 + 0.78 * pathMask);

    waterCol += specular * (0.35 + 0.65 * slopeLit);

    // --- 5. ORGANIC WAVE-DISTORTED STRUCTURE & WINDOW REFLECTIONS ---
    float shoreProx = smoothstep(0.26, 1.0, vFrac);
    // True 3D wave normal warps reflection columns organically across facets!
    float rxObj = vUv.x + N.x * (0.042 + 0.068 * (1.0 - shoreProx));
    float facetBreak = smoothstep(-0.14, 0.24, N.z + 0.04) * smoothstep(0.18, 0.88, heightNorm);

    // 5a. Farmhouse dark shadow silhouette reflection fractured across the waves
    float houseMask = smoothstep(uHouseX.x - 0.014, uHouseX.x + 0.010, rxObj)
                    * (1.0 - smoothstep(uHouseX.y - 0.010, uHouseX.y + 0.014, rxObj));
    float houseReflFade = smoothstep(0.20, 0.96, vFrac);
    waterCol *= 1.0 - houseMask * houseReflFade * (0.66 + 0.16 * (1.0 - heightNorm));

    // 5b. Shimmering golden porch windows & crimson-amber doorway broken into dancing wave ribbons
    float winFade = smoothstep(0.32, 0.98, vFrac) * (0.28 + 0.72 * facetBreak);

    float porchWinMask = smoothstep(uHouseLights.x - 0.008, uHouseLights.x + 0.006, rxObj)
                       * (1.0 - smoothstep(uHouseLights.y - 0.006, uHouseLights.y + 0.008, rxObj));
    float winCols = 0.45 + 0.55 * sin((rxObj - uHouseLights.x) / max(0.001, uHouseLights.y - uHouseLights.x) * 31.4 + N.x * 4.0);
    waterCol += vec3(1.52, 0.78, 0.20) * porchWinMask * winCols * winFade * 0.56;

    float dRed = (rxObj - uHouseLights.z) / 0.018;
    waterCol += vec3(1.70, 0.30, 0.05) * exp(-dRed * dRed) * winFade * 0.72;

    float dRWin = (rxObj - uHouseLights.w) / 0.013;
    waterCol += vec3(1.58, 0.86, 0.24) * exp(-dRWin * dRWin) * winFade * 0.58;

    // 5c. Pickup truck irregular reflection on the near shore water
    float truckMask = smoothstep(uTruckX.x - 0.006, uTruckX.x + 0.008, rxObj)
                    * (1.0 - smoothstep(uTruckX.y - 0.008, uTruckX.y + 0.006, rxObj));
    waterCol *= 1.0 - truckMask * smoothstep(0.62, 0.99, vFrac) * 0.62;

    // 5d. Windmill slender broken reflection
    float dMill = (rxObj - uWindmillX) / 0.009;
    waterCol *= 1.0 - exp(-dMill * dMill) * smoothstep(0.40, 0.98, vFrac) * 0.36;

    // --- 6. HORIZON ATMOSPHERIC DEPTH & ORGANIC WET SHORELINE EDGE ---
    // Far distance atmospheric veil dissolves distant waves smoothly into the golden horizon
    float horizonFog = smoothstep(42.0, 142.0, dist);
    vec3 fogColor = mix(vec3(0.42, 0.16, 0.038), vec3(2.05, 1.32, 0.56), pathMask);
    waterCol = mix(waterCol, fogColor, horizonFog * 0.66);

    // Subtle organic wave-lapped golden sheen right along the wet shoreline edge
    float shoreJitter = hC * 0.010;
    float shoreNorm = (yTop - (uShoreY - 0.002 + shoreJitter)) / 0.009;
    float wetRim = exp(-shoreNorm * shoreNorm);
    float dShoreL = (vUv.x - 0.43) / 0.40;
    float shoreLight = (0.26 + 0.74 * exp(-dShoreL * dShoreL)) * (1.0 - houseMask * 0.65);
    waterCol += vec3(1.85, 1.12, 0.38) * wetRim * shoreLight * (0.35 + 0.65 * smoothstep(0.2, 0.85, heightNorm));

    // Smooth dark earth transition directly beneath the shoreline (behind grass roots)
    float belowShore = smoothstep(uShoreY - 0.001 + shoreJitter, uShoreY + 0.012, yTop);
    waterCol = mix(waterCol, vec3(0.014, 0.007, 0.004), belowShore);

    // Natural cinema edge darkening toward far left/right periphery
    float edgeDist = max(abs(vUv.x - 0.45) * 1.48, 0.0001);
    float edgeVignette = 1.0 - 0.34 * pow(edgeDist, 2.2);
    waterCol *= clamp(edgeVignette, 0.50, 1.0);

    // ACES filmic tone mapping + warm highlight curve + blue-noise film dither
    vec3 mapped = acesFilmic(max(waterCol, vec3(0.0)));
    mapped = pow(max(mapped, vec3(0.0001)), vec3(0.96));
    mapped += (ign(gl_FragCoord.xy) - 0.5) / 255.0;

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
 * Cinema-grade 3D raymarched WebGL GLSL water surface.
 * Uses a multi-directional non-periodic wave spectrum (cross-sea swells, irregular crests,
 * troughs, drifting wind gusts & capillary micro-ripples), slab-bounded 3D heightfield tracing,
 * Fresnel + subsurface amber crest glow, and fragmented dynamic reflections of Gargantua and
 * the shoreline homestead.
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
