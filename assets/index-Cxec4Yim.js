import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as l,i as s,l as t,n as i,o as a,r as o,s as n,t as c}from"./r3f-BijgWi4r.js";import{t as r}from"./react-vendor-CZVlx2Ea.js";import{C as u,E as d,G as f,I as p,J as m,L as h,M as g,N as _,O as v,S as y,T as b,V as x,W as S,Y as C,b as w,d as T,g as E,h as D,i as O,j as k,k as A,m as j,q as M,w as N,x as P,z as F}from"./postprocessing-DCiJ1IRI.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var I=e(t(),1),L=e(r(),1),R={position:[24,5,-74],rotation:[.135,.03,.16],scale:10.5,diskInnerRs:3,diskOuterRs:12,timeScale:1.12},z={desktop:{fov:46,basePosition:[0,.4,24.5],lookAt:[0,3.8,-50],parallaxX:1.45,parallaxY:.72},mobile:{fov:62,basePosition:[0,.8,36.5],lookAt:[10,2,-50],parallaxX:1.1,parallaxY:.6}},B={bloomThreshold:.73,bloomSmoothing:.24,bloomIntensity:.195,bloomRadius:.68,vignetteOffset:.3,vignetteDarkness:.3},V={high:{tier:`high`,minDpr:.72,maxDpr:1.5,maxPixels:315e4,dustCount:260,enablePostProcessing:!0},mobile:{tier:`mobile`,minDpr:.82,maxDpr:1.85,maxPixels:12e5,dustCount:120,enablePostProcessing:!1}};function H(){if(typeof window>`u`)return{...V.high,isPortrait:!1,isMobileViewport:!1,prefersReducedMotion:!1};let e=window.innerWidth,t=window.innerHeight>e,n=e<768||t&&e<900,r=typeof window.matchMedia==`function`&&window.matchMedia(`(pointer: coarse)`).matches,i=typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=typeof navigator<`u`&&(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4||navigator.deviceMemory&&navigator.deviceMemory<=4);return{...n||r&&a?V.mobile:V.high,isPortrait:t,isMobileViewport:n,prefersReducedMotion:i}}var U=n();function W({quality:e}){let t=I.useRef(null),{dustGeometry:n,dustUniforms:r}=I.useMemo(()=>{let t=e.dustCount,n=function(e){let t=e%0x7fffffff;return t<=0&&(t+=0x7ffffffe),()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}(77319),r=new Float32Array(t*3),i=new Float32Array(t),a=new Float32Array(t),o=new Float32Array(t);for(let e=0;e<t;e++)r[e*3]=(n()-.5)*36,r[e*3+1]=-5.5+n()*12.5,r[e*3+2]=4+n()*14,i[e]=.25+n()*.65,a[e]=.55+n()**2.6*1.9,o[e]=n();let s=new D;return s.setAttribute(`position`,new j(r,3)),s.setAttribute(`aSpeed`,new j(i,1)),s.setAttribute(`aSize`,new j(a,1)),s.setAttribute(`aPhase`,new j(o,1)),{dustGeometry:s,dustUniforms:{uTime:{value:0},uPixelRatio:{value:1}}}},[e.dustCount]);return l(({gl:n},r)=>{if(!t.current)return;let i=t.current.uniforms;e.prefersReducedMotion||(i.uTime.value+=Math.min(r,.08)),i.uPixelRatio.value=n.getPixelRatio()}),U.jsx(`group`,{name:`twilight-sky`,children:U.jsx(`points`,{geometry:n,renderOrder:8,frustumCulled:!1,children:U.jsx(`shaderMaterial`,{ref:t,vertexShader:`
  attribute float aSpeed;
  attribute float aSize;
  attribute float aPhase;

  uniform float uTime;
  uniform float uPixelRatio;

  varying float vAlpha;

  void main() {
    vec3 pos = position;
    // Gentle prairie breeze carrying backlit dust motes slowly rightward
    pos.x = mod(pos.x + uTime * aSpeed + 18.0, 36.0) - 18.0;
    pos.y += sin(uTime * (0.45 + aSpeed * 0.4) + aPhase * 6.2831) * 0.45;

    float shimmer = 0.50 + 0.50 * sin(uTime * 1.6 + aPhase * 22.0);
    float edgeFade = 1.0 - smoothstep(11.0, 18.0, abs(pos.x));
    vAlpha = shimmer * edgeFade * 0.11;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp(aSize * uPixelRatio * (95.0 / max(-mvPosition.z, 1.0)), 1.0, 5.5);
  }
`,fragmentShader:`
  precision mediump float;

  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float glow = exp(-d * d * 12.0);
    gl_FragColor = vec4(vec3(1.0, 0.80, 0.56), clamp(glow * vAlpha, 0.0, 0.42));
  }
`,uniforms:r,transparent:!0,depthWrite:!1,blending:2})})})}var G={high:{cosmosCubeSize:768,distantStarCount:8200,intermediateStarCount:3200,nearbyStarCount:1100,distantGalaxyCount:42,starSizeScale:1.04,enableDiffractionGlint:1},mobile:{cosmosCubeSize:512,distantStarCount:3600,intermediateStarCount:1450,nearbyStarCount:480,distantGalaxyCount:20,starSizeScale:1.16,enableDiffractionGlint:.72}},K={normal:[.34,.78,.525],coreDir:[-.62,.54,-.568]},q={farPlane:5e3,damping:3.2,soloDamping:2.7,panDamping:3.4,wheelSensitivity:.00105,pinchSensitivity:.0052,keyStep:.25,desktop:{maxPositionHorizon:[-26,6.8,26.8],maxLookAtHorizon:[14,17.5,-62],maxFovHorizon:70,maxPosition:[-60,15.5,29.4],maxLookAt:[22,8.5,-74],maxFov:105,maxParallaxX:3.2,maxParallaxY:1.8,maxLookParallaxX:3.6,maxLookParallaxY:2.2,maxPanX:14,maxPanY:8.5},mobile:{maxPositionHorizon:[-10,5.4,46],maxLookAtHorizon:[16,20,-62],maxFovHorizon:80,maxPosition:[-22,11.5,58],maxLookAt:[22,8.5,-74],maxFov:108,maxParallaxX:2.4,maxParallaxY:1.4,maxLookParallaxX:3,maxLookParallaxY:1.9,maxPanX:11,maxPanY:6.8}},ee=1.5*Math.sqrt(3),te=Math.PI*5;function ne(e){return ee+(e<384?(384-e-.5)/384:(e-384+.5)/384)**3*(e<384?-ee:14-ee)}var re=`
  uniform highp sampler2D uRays;
  const float CRIT = ${ee};
  const float BMAX = 14.0;
  const float ROWS = 962.0;
  const float STEPS_PER_RAD = ${960/te};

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
`,J=`
  float sqrDS(float x) { return x * x; }

  vec3 filmicSDR(vec3 c) {
    c = max(vec3(0.0), c);
    return clamp((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0);
  }
`,Y=`
  const float BH_CRIT = ${ee};

  ${re}
  const float DISK_INNER = ${R.diskInnerRs.toFixed(2)};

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
`,X=`
  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }
`,ie=`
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
`,ae=`
  precision highp float;
  uniform int uFace;
  uniform vec3 uGalacticNormal;
  uniform vec3 uGalacticCore;
  varying vec2 vFace;
  ${J}
  ${X}
  ${ie}
  void main() {
    float s = vFace.x, t = vFace.y;
    vec3 d = uFace == 0 ? vec3(1.0, -t, -s) : uFace == 1 ? vec3(-1.0, -t, s)
           : uFace == 2 ? vec3(s, 1.0, t)   : uFace == 3 ? vec3(s, -1.0, -t)
           : uFace == 4 ? vec3(s, -t, 1.0)  : vec3(-s, -t, -1.0);
    gl_FragColor = cosmosField(normalize(d));
  }
`,oe=`
  precision highp float;

  uniform float uZoomOut;
  uniform float uSoloMode;
  uniform float uBlackHoleScale;
  uniform float uDiskOuter;
  uniform mat4 uBlackHoleInvMatrix;
  uniform vec3 uGalacticNormal;
  uniform vec3 uGalacticCore;

  varying vec3 vWorldDir;

  ${J}
  ${Y}

  ${X}
  #ifdef BAKED_COSMOS
    uniform samplerCube uCosmos;
  #else
    ${ie}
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
`,Z=`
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

  ${J}
  ${Y}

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
`,Q=`
  precision highp float;

  uniform float uEnableDiffraction;

  varying vec2 vUv;
  varying vec3 vColor;
  varying float vBrightness;
  varying float vMagnitude;

  ${J}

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
`,se=`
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

  ${J}
  ${Y}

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
`,ce=`
  precision highp float;

  varying vec2 vUv;
  varying vec4 vMeta;
  varying vec3 vColor;
  varying float vLum;

  ${J}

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
`;function le(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function $(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x7fffffff);return(((r=(r^r>>>13)*0x4bf19f61)^r>>>16)>>>0)/4294967296}function ue(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=o*o*(3-2*o),u=s*s*(3-2*s),d=c*c*(3-2*c),f=$(r,i,a),p=$(r+1,i,a),m=$(r,i+1,a),h=$(r+1,i+1,a),g=$(r,i,a+1),_=$(r+1,i,a+1),v=$(r,i+1,a+1),y=$(r+1,i+1,a+1),b=f+(p-f)*l,x=m+(h-m)*l,S=g+(_-g)*l,C=v+(y-v)*l,w=b+(x-b)*u;return w+(S+(C-S)*u-w)*d}function de(e,t,n){return ue(e,t,n)*.56+ue(e*2.13+11.7,t*2.13-4.3,n*2.13+7.1)*.3+ue(e*4.41-6.2,t*4.41+19.4,n*4.41-13.8)*.14}function et(){let e=new m(...K.normal).normalize(),t=new m(...K.coreDir).normalize(),n=new m().crossVectors(e,t).normalize();return{u:n,v:new m().crossVectors(n,e).normalize(),n:e}}function tt(e,t,n=!1){let r=e();return r<.12+(t*.1+(n?.34:0))?.76+e()*.24:r<.54?.44+e()*.32:r<.84?.18+e()*.26:e()*.18}function nt(e,t=0){let n=e();return Math.min(1,.05+n**3.25*.95+t*e()**3.8)}function rt(){let e=new d,t=new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),n=new Float32Array([-1,-1,1,-1,1,1,-1,1]);return e.setAttribute(`position`,new j(t,3)),e.setAttribute(`aCorner`,new j(n,2)),e.setIndex([0,1,2,0,2,3]),e}function it({count:e,minRadius:t,maxRadius:n,galacticFraction:r,galacticSpread:i,clusterCount:a,avoidCorridor:o=!1,seed:s,baseSize:c}){let l=le(s),{u,v:d,n:p}=et(),h=[];for(let e=0;e<a;e++){let e=l()*Math.PI*2,t=(l()+l()-1)*.48,n=new m().addScaledVector(u,Math.cos(e)*Math.cos(t)).addScaledVector(d,Math.sin(e)*Math.cos(t)).addScaledVector(p,Math.sin(t)).normalize();h.push({dir:n,spread:.028+l()*.085,young:l()<.55})}let g=new Float32Array(e*3),_=new Float32Array(e*4),v=new m(...R.position),y=new m(-25,6,26),x=new m,S=new m,C=0,w=0,T=e*9,E=(t,n,r,i)=>{if(C>=e)return;let a=C*3;g[a]=t.x,g[a+1]=t.y,g[a+2]=t.z;let o=C*4;_[o]=n,_[o+1]=r,_[o+2]=i,_[o+3]=l()*6.2831853,C++};for(;C<e&&w<T;){w++;let a=l(),s=0,f=!1;if(a<r){let e=l()*Math.PI*2,t=(l()+l()+l()-1.5)*i,n=Math.cos(t);x.set(0,0,0).addScaledVector(u,Math.cos(e)*n).addScaledVector(d,Math.sin(e)*n).addScaledVector(p,Math.sin(t)).normalize();let r=de(x.x*3.6,x.y*3.6,x.z*3.6),a=Math.abs(t)<.08?ue(x.x*7.8+3.1,x.y*7.8,x.z*7.8-2.4):1;if(l()>.24+r*.88*(.4+.6*a))continue;s=Math.max(0,1-Math.abs(t)/(i*1.4))}else if(h.length>0&&a<r+.17){let e=h[Math.floor(l()*h.length)],t=e.spread*(l()<.55?.45:1);x.copy(e.dir).add(new m((l()+l()-1)*t,(l()+l()-1)*t,(l()+l()-1)*t)).normalize(),s=.52,f=e.young}else{let e=l()*2-1,t=l()*Math.PI*2,n=Math.sqrt(Math.max(0,1-e*e));x.set(n*Math.cos(t),e,n*Math.sin(t));let r=ue(x.x*2.2+5.2,x.y*2.2-3.7,x.z*2.2+1.9);if(l()>.4+r*.68)continue}let g=t+Math.cbrt(l())*(n-t);if(S.copy(v).addScaledVector(x,g),o&&(S.distanceTo(y)<115||S.distanceTo(v)<175))continue;let _=nt(l,s*.09+(f?.1:0)),b=tt(l,s,f);if(E(S,_,b,c*(.44+_**.78*1.72)*(.8+l()*.38)),_>.62&&C<e&&l()<.09){let e=g*(.0022+l()*.0045),t=S.clone().add(new m((l()-.5)*e,(l()-.5)*e,(l()-.5)*e)),n=Math.max(.14,_*(.38+l()*.36));E(t,n,Math.max(0,Math.min(1,b+(l()-.5)*.35)),c*(.42+n**.78*1.45))}}let D=rt();return D.instanceCount=C,D.setAttribute(`aWorldPos`,new b(g.subarray(0,C*3),3)),D.setAttribute(`aMeta`,new b(_.subarray(0,C*4),4)),D.boundingSphere=new f(v.clone(),n+200),D}function at({count:e,minRadius:t,maxRadius:n,seed:r}){let i=le(r),{n:a}=et(),o=new m(...R.position),s=new Float32Array(e*3),c=new Float32Array(e*4),l=new Float32Array(e*4),u=new m,d=new m,p=0,h=0;for(;p<e&&h<e*14;){h++;let e=i()*2-1,r=i()*Math.PI*2,f=Math.sqrt(Math.max(0,1-e*e));if(u.set(f*Math.cos(r),e,f*Math.sin(r)),Math.abs(u.dot(a))<.12)continue;let m=t+i()*(n-t);d.copy(o).addScaledVector(u,m);let g=p*3;s[g]=d.x,s[g+1]=d.y,s[g+2]=d.z;let _=p*4;c[_]=36+i()**1.65*86,c[_+1]=.18+i()*.6,c[_+2]=i()*Math.PI,c[_+3]=i();let v=i(),y=.74+v*.24,b=.76+v*.14,x=.92-v*.2,S=.065+i()**2*.135;l[_]=y,l[_+1]=b,l[_+2]=x,l[_+3]=S,p++}let g=rt();return g.instanceCount=p,g.setAttribute(`aWorldPos`,new b(s.subarray(0,p*3),3)),g.setAttribute(`aGalaxyMeta`,new b(c.subarray(0,p*4),4)),g.setAttribute(`aGalaxyTint`,new b(l.subarray(0,p*4),4)),g.boundingSphere=new f(o.clone(),n+200),g}function ot({quality:e,hdr:t,deepSpaceRef:n}){let r=I.useRef(null),i=I.useRef(null),o=I.useRef(null),s=I.useRef(null),c=I.useRef(null),u=I.useRef(null),d=I.useMemo(()=>new g,[]),f=I.useMemo(()=>new m(...R.position),[]),b=I.useMemo(()=>new m(...K.normal).normalize(),[]),x=I.useMemo(()=>new m(...K.coreDir).normalize(),[]),C=I.useMemo(()=>new M(1,1),[]),w=I.useMemo(()=>new h().setFromEuler(new y(...R.rotation,`XYZ`)),[]),D=I.useMemo(()=>new m(1,1,1),[]),O=I.useMemo(()=>new g,[]),k=e.tier===`mobile`?G.mobile:G.high,A=a(e=>e.gl),j=a(e=>e.invalidate),P=A.extensions.has(`EXT_color_buffer_float`)||A.extensions.has(`EXT_color_buffer_half_float`),F=I.useMemo(()=>P?function(e){return new T(e,{type:N,depthBuffer:!1,generateMipmaps:!1,minFilter:v,magFilter:v})}(k.cosmosCubeSize):null,[P,k.cosmosCubeSize]);I.useLayoutEffect(()=>{if(!F)return;let e=()=>{(function(e,t,n,r){let i=new S({vertexShader:`
  varying vec2 vFace;
  void main() { vFace = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,fragmentShader:ae,uniforms:{uFace:{value:0},uGalacticNormal:{value:n},uGalacticCore:{value:r}},depthTest:!1,depthWrite:!1,toneMapped:!1}),a=new _(new p(2,2),i);a.frustumCulled=!1;let o=new E,s=e.getRenderTarget();for(let n=0;n<6;n++)i.uniforms.uFace.value=n,e.setRenderTarget(t,n),e.render(a,o);e.setRenderTarget(s),a.geometry.dispose(),i.dispose()})(A,F,b,x),j()};e();let t=A.domElement;return t.addEventListener(`webglcontextrestored`,e),()=>{t.removeEventListener(`webglcontextrestored`,e),F.dispose()}},[F,x,b,A,j]);let L=I.useMemo(()=>({distantStars:it({count:k.distantStarCount,minRadius:1450,maxRadius:3150,galacticFraction:.56,galacticSpread:.24,clusterCount:16,avoidCorridor:!1,seed:104729,baseSize:1.05}),intermediateStars:it({count:k.intermediateStarCount,minRadius:390,maxRadius:1280,galacticFraction:.34,galacticSpread:.36,clusterCount:12,avoidCorridor:!1,seed:224737,baseSize:1.28}),nearbyStars:it({count:k.nearbyStarCount,minRadius:185,maxRadius:375,galacticFraction:.14,galacticSpread:.55,clusterCount:6,avoidCorridor:!0,seed:350377,baseSize:1.48}),distantGalaxies:at({count:k.distantGalaxyCount,minRadius:2350,maxRadius:3250,seed:479909})}),[k.distantStarCount,k.intermediateStarCount,k.nearbyStarCount,k.distantGalaxyCount]);I.useEffect(()=>()=>{L.distantStars.dispose(),L.intermediateStars.dispose(),L.nearbyStars.dispose(),L.distantGalaxies.dispose()},[L]);let z=I.useMemo(()=>({uZoomOut:{value:0},uSoloMode:{value:0},uTime:{value:0},uPixelRatio:{value:1},uResolution:{value:C},uReducedMotion:{value:+!!e.prefersReducedMotion},uBlackHoleScale:{value:R.scale},uDiskOuter:{value:R.diskOuterRs},uRays:{value:null},uBlackHolePos:{value:f},uBlackHoleInvMatrix:{value:d},uGalacticNormal:{value:b},uGalacticCore:{value:x},uSizeMultiplier:{value:k.starSizeScale},uEnableDiffraction:{value:k.enableDiffractionGlint}}),[f,x,b,d,k.enableDiffractionGlint,k.starSizeScale,e.prefersReducedMotion,C]),B=I.useMemo(()=>({backdrop:{uZoomOut:z.uZoomOut,uSoloMode:z.uSoloMode,uBlackHoleScale:z.uBlackHoleScale,uDiskOuter:z.uDiskOuter,uBlackHoleInvMatrix:z.uBlackHoleInvMatrix,uRays:z.uRays,uGalacticNormal:z.uGalacticNormal,uGalacticCore:z.uGalacticCore,uCosmos:{value:F?.texture??null}},galaxies:{uZoomOut:z.uZoomOut,uSoloMode:z.uSoloMode,uBlackHoleScale:z.uBlackHoleScale,uDiskOuter:z.uDiskOuter,uBlackHoleInvMatrix:z.uBlackHoleInvMatrix,uRays:z.uRays},distant:{...z,uLayerRevealMin:{value:.02},uLayerRevealMax:{value:.42},uBaseVisibility:{value:.48},uParallaxStrength:{value:.15}},intermediate:{...z,uLayerRevealMin:{value:.06},uLayerRevealMax:{value:.56},uBaseVisibility:{value:.3},uParallaxStrength:{value:.6}},nearby:{...z,uLayerRevealMin:{value:.12},uLayerRevealMax:{value:.7},uBaseVisibility:{value:.14},uParallaxStrength:{value:1}}}),[F,z]),V=I.useMemo(()=>t?{HDR_PASS:1}:{},[t]),H=I.useMemo(()=>P?{...V,BAKED_COSMOS:1}:V,[P,V]);l(({scene:t,camera:a},l)=>{let p=Math.min(l,.08);e.prefersReducedMotion||(z.uTime.value+=p);let m=n?.current?.zoom??0,h=n?.current?.solo??0;z.uZoomOut.value=m,z.uSoloMode.value=h,z.uReducedMotion.value=+!!e.prefersReducedMotion;let g=A.getPixelRatio();z.uPixelRatio.value=g,A.getDrawingBufferSize(C),u.current&&u.current.position.copy(a.position);let _=t.getObjectByName(`gargantua-black-hole`);if(_){d.copy(_.matrixWorld).invert();let e=_.material.uniforms.uRays.value;for(let t of[r,i,o,s,c])t.current&&(t.current.uniforms.uRays.value=e)}else O.compose(f,w,D),d.copy(O).invert()});let W=String(t);return U.jsxs(`group`,{name:`deep-space-expansion`,children:[U.jsxs(`mesh`,{ref:u,name:`deep-space-backdrop`,renderOrder:1,frustumCulled:!1,children:[U.jsx(`sphereGeometry`,{args:[3600,32,24]}),U.jsx(`shaderMaterial`,{ref:r,defines:H,vertexShader:`
  varying vec3 vWorldDir;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = wp.xyz - cameraPosition;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,fragmentShader:oe,uniforms:B.backdrop,side:1,transparent:!0,depthWrite:!1,depthTest:!1},`backdrop-${W}`)]}),U.jsx(`mesh`,{name:`deep-space-galaxies`,geometry:L.distantGalaxies,renderOrder:2,children:U.jsx(`shaderMaterial`,{ref:i,defines:V,vertexShader:se,fragmentShader:ce,uniforms:B.galaxies,transparent:!0,depthWrite:!1,depthTest:!1,blending:2},`galaxies-${W}`)}),U.jsx(`mesh`,{name:`deep-space-stars-distant`,geometry:L.distantStars,renderOrder:3,children:U.jsx(`shaderMaterial`,{ref:o,defines:V,vertexShader:Z,fragmentShader:Q,uniforms:B.distant,transparent:!0,depthWrite:!1,depthTest:!1,blending:2},`stars-distant-${W}`)}),U.jsx(`mesh`,{name:`deep-space-stars-mid`,geometry:L.intermediateStars,renderOrder:4,children:U.jsx(`shaderMaterial`,{ref:s,defines:V,vertexShader:Z,fragmentShader:Q,uniforms:B.intermediate,transparent:!0,depthWrite:!1,depthTest:!1,blending:2},`stars-mid-${W}`)}),U.jsx(`mesh`,{name:`deep-space-stars-near`,geometry:L.nearbyStars,renderOrder:5,children:U.jsx(`shaderMaterial`,{ref:c,defines:V,vertexShader:Z,fragmentShader:Q,uniforms:B.nearby,transparent:!0,depthWrite:!1,depthTest:!1,blending:2},`stars-near-${W}`)})]})}var st=`
  precision highp float;
  uniform sampler2D uNoise, uGas;
  uniform float uTime, uScale, uDiskInner, uDiskOuter, uCoordinateTime, uSpace;
  uniform mat4 uInvModelMatrix;
  varying vec3 vWorldPos;
  const float PI = 3.14159265359;
  ${re}
  const vec3 ivory = vec3(1., .79, .50);

  float sqrBH(float x) { return x*x; }
  float hash31(vec3 p) {
    p = fract(p * .1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x+p.y)*p.z);
  }
  float grain(vec2 p) {
    return fract(52.9829189 * fract(dot(p, vec2(.06711056,.00583715)))) - .5;
  }

  float tortoise(float r) { return r + log(max(.001,r-1.)); }

  // The apparent star positions come from the asymptotic direction of the
  // escaping ray. Filter compressed stellar images to avoid single-frame flashes.
  vec3 stars(vec3 p, float footprint) {
    vec3 id = floor(p);
    float l = hash31(id);
    vec3 offset = vec3(hash31(id+1.73),hash31(id+5.61),hash31(id+11.27))-.5;
    vec3 d = fract(p)-.5-.54*offset;
    float s2 = .0065 + .38*footprint*footprint;
    float spot = exp(-dot(d,d)/s2) * .0065/s2;
    vec3 tint = mix(vec3(.61,.78,1.),vec3(1.,.78,.54),hash31(id+2.44));
    return tint * spot * smoothstep(.946,1.,l);
  }

  vec3 night(vec3 dir, vec3 skyRay, float spread) {
    vec3 st = stars(skyRay*106.,106.*spread)*1.6
            + stars(skyRay*182.+31.7,182.*spread)*.72;
    vec2 uv = vec2(atan(skyRay.x,-skyRay.z)/(2.*PI),skyRay.y*.31);
    vec4 nebula = textureLod(uNoise,uv,0.);
    float band = exp(-sqrBH(dot(skyRay,vec3(.36,.80,.48))*4.1));
    float cloud = dot(nebula,vec4(.38,.32,.22,.08));
    vec3 col = vec3(.020,.025,.050) + vec3(.045,.057,.098) * band * cloud;
    col += st * (.41+1.15*smoothstep(-.08,.4,dir.y));
    return col;
  }

  // Local atmospheric scattering is on the observer's side of the lens.
  vec3 twilight(vec3 dir) {
    vec2 p = dir.xy * vec2(.52,1.66) + vec2(uTime*.00053, .65);
    vec4 v = textureLod(uNoise,p,0.);
    vec4 w = textureLod(uNoise,p*vec2(.58,1.26)+.045*v.rg,0.);
    float haze = dot(v+w-1.,vec4(.49,.31,.14,.06));
    float band = exp(-pow(max(0.,dir.y+.115)/.237,1.68));
    float glow = exp(-sqrBH((dir.x-.04)/.72));
    return vec3(.46,.172,.050)*band*(.29+.31*glow+.26*haze)
         + vec3(.32,.15,.065)*glow*exp(-sqrBH(max(0.,dir.y+.16)/.105));
  }

  // Approximate blackbody chromaticity. t = 1 is the hottest unshifted gas.
  vec3 incandescence(float t) {
    vec3 c = mix(vec3(1.,.155,.022),vec3(1.,.36,.095),smoothstep(.34,.62,t));
    c = mix(c,vec3(1.,.60,.27),smoothstep(.58,.86,t));
    c = mix(c,vec3(1.,.76,.47),smoothstep(.82,1.12,t));
    return mix(c,vec3(1.,.86,.68),smoothstep(1.10,1.50,t));
  }

  // The baked gas, sampled with exact screen derivatives. Explicit gradients keep
  // the mip level free of seams at the angular wrap and safe inside branches.
  vec4 gasTile(vec2 turnsLr, vec4 d, float omega, float phase, vec2 offset, float zoom) {
    const float WIND = .15;
    float twist = omega*phase*${(32/(2*Math.PI)).toFixed(6)};
    float shear = WIND + 1.5*twist;
    vec2 uv = vec2(2.*(turnsLr.x-twist+WIND*turnsLr.y), 1.4*turnsLr.y);
    vec2 dx = vec2(2.*(d.x+shear*d.y),1.4*d.y);
    vec2 dy = vec2(2.*(d.z+shear*d.w),1.4*d.w);
    // Streams are far longer than wide, so a slightly sharp mip level does not shimmer.
    float sharp = zoom*.72;
    return textureGrad(uGas,uv*zoom+offset,dx*sharp,dy*sharp)-vec4(.5,.36,.5,.5);
  }

  // One thin surface crossing. All images share the same emissivity,
  // orbital motion and emission time, with no image-order brightness multiplier.
  // d holds the screen derivatives (dTurns/dx, du/dx, dTurns/dy, du/dy).
  vec4 disk(vec2 ray, vec4 d, float turns, float L, float lapse, float clockTime, bool primary) {
    float u = ray.x;
    if (u <= 1./uDiskOuter || u >= 1./uDiskInner) return vec4(0.);
    float r = 1./u;
    float x = (r-uDiskInner)/(uDiskOuter-uDiskInner);
    float omega = sqrt(.5*u*u*u);
    float g = sqrt(1.-1.5*u)/(lapse*(1.-omega*L));
    float emission = clockTime - (ray.y - tortoise(r));
    // Two staggered flow patches prevent an infinitely wound-up texture.
    float cycle = emission/32.;
    vec2 phase = fract(vec2(cycle,cycle+.5))-.5;
    float w = smoothstep(0.,.5,abs(phase.x));
    float lr = log(r/uDiskInner);
    d.yw *= -r;
    vec2 at = vec2(turns,lr);
    vec2 jump = vec2(0.,.37)+floor(vec2(cycle,cycle+.5))*.381966;
    // Positive angular momentum around +Y. atan(x,z) increases along the flow.
    vec4 gas = mix(gasTile(at,d,omega,phase.x,vec2(0.,jump.x),1.),
                   gasTile(at,d,omega,phase.y,vec2(.47,jump.y),1.),w)
             * inversesqrt(w*w+(1.-w)*(1.-w));
    // Close-up strands, only where the screen can resolve them.
    float resolved = primary ? 1.-smoothstep(.0012,.0045,min(length(d.xy),length(d.zw))) : 0.;
    if (resolved > .01) {
      float p = w < .5 ? phase.x : phase.y;
      vec4 fine = gasTile(at,d,omega,p,vec2(.21,.63)+(w<.5?jump.x:jump.y),4.);
      float settle = smoothstep(.02,.16,abs(w-.5));
      gas += fine*vec4(.42,.50,.10,.55)*resolved*settle;
    }

    float structure = 1.05*gas.r + .78*gas.g + .40*gas.b;
    float taper = 1.-smoothstep(.30,1.,x+.20*gas.b);
    float lip = smoothstep(0.,.05,x);
    float depth = 4.6*exp(2.7*structure+.5*gas.b)*taper*lip;
    float alpha = 1.-exp(-depth);

    // Zero-torque thin disk profile, normalized at r = (49/36) r_in.
    // I_obs = g^4 I_em in bolometric light, T_obs = g T_em.
    float h = uDiskInner*u;
    float flux = 17.6514*h*h*h*(1.-sqrt(h));
    float bolometric = flux * sqrBH(g*g);
    float temp = pow(max(.00001,bolometric),.25);
    // Expose the smooth brightness first and apply the gas detail afterwards. The
    // approaching side stays radiant without bleaching its own texture.
    float exposed = 1.24*bolometric/(1.+1.15*bolometric);
    float detail = exp(clamp(2.15*structure,-2.5,1.05));
    // Light from the hot inner rim rakes across the relief of the gas.
    float relief = clamp(1.+1.9*gas.a,.35,1.9);
    vec3 color = incandescence(temp*(1.+.30*structure));
    return vec4(color*exposed*detail*relief*alpha,alpha);
  }

  // Translucent raised stream retained from the original composition. It is
  // art-directed, separate from the physical equatorial disk intersections.
  vec3 plume(vec2 screen, bool wideLens, float approach) {
    float x = screen.x;
    float h = wideLens ? screen.y+1.38-.013*x : screen.y-.51-.083*x;
    float fall = exp(-sqrBH(h/.62)-sqrBH((x+.35)/mix(6.9,3.6,uSpace)));
    if (fall < .003) return vec3(0.);
    // Streams fan out with distance from the bright contact point.
    float fan = 1.+.05*abs(x+3.);
    vec2 p = vec2(x*.050-uTime*.012,h/fan*.34);
    vec4 a = textureLod(uGas,p+vec2(0.,.41),1.)-vec4(.5,.36,.5,.5);
    vec4 b = textureLod(uGas,p*vec2(3.,2.3)+vec2(-.014*uTime,.17)+a.br*.03,1.)-vec4(.5,.36,.5,.5);
    float gas = exp(clamp(2.5*(a.r+.8*a.g)+1.7*(b.r+.7*b.g),-2.6,1.25));
    float contact = exp(-sqrBH((x+3.05)/1.62));
    float tail = smoothstep(-7.4,-2.3,x);
    float core = exp(-sqrBH((h+.16*a.b+.05*a.r)/(.095+.021*abs(x))));
    vec3 tint = mix(vec3(.96,.36,.11),vec3(1.,.74,.42),tail);
    float light = (.035+.74*core+.15*exp(-sqrBH(h/.3)))*(.10+.92*gas);
    return tint * light * fall * (.22+.78*tail+1.5*contact) * (wideLens?.46:1.) * (.76+.42*approach);
  }

  vec3 film(vec3 c) {
    c = max(vec3(0.),c);
    return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
  }

  void main() {
    vec3 eyeRay = normalize(vWorldPos-cameraPosition);
    vec3 rd = mat3(uInvModelMatrix)*eyeRay;
    vec3 ro = (uInvModelMatrix*vec4(cameraPosition,1.)).xyz/uScale;
    float R = length(ro);
    float lapse = sqrt(1.-1./R);
    vec3 er = ro/R;
    vec3 normal = cross(er,rd);
    float sine = max(.00001,length(normal));
    normal /= sine;
    vec3 et = cross(normal,er);
    float b = R*sine/lapse;
    float diff = b-CRIT;
    float aa = max(.0001,length(vec2(dFdx(b),dFdy(b))));
    float outside = smoothstep(-.67*aa,.67*aa,diff);
    float column = rayColumn(b);
    float cameraPhase = phaseAtCamera(asin(min(sine,1.)),b);
    float rows = rayRows(b);
    float cameraT = orbit(column,cameraPhase*rows).y - tortoise(R);
    float clockTime = uCoordinateTime + cameraT;
    float escape = textureLod(uRays,vec2(column,.5/ROWS),0.).x - cameraPhase;
    vec3 skyRay = transpose(mat3(uInvModelMatrix))*(cos(escape)*er+sin(escape)*et);
    float spread = max(length(dFdx(skyRay)),length(dFdy(skyRay)));
    float L = -b*normal.y;
    float approach = clamp(.5-.5*normal.y,0.,1.);
    // Observer is above the disk. Every half orbit is another plane crossing.
    float phi = atan(er.y,-et.y);
    vec3 node = er*cos(phi)+et*sin(phi);
    float az = atan(node.x,node.z);
    float turns = az/(2.*PI);
    vec2 dTurns = vec2(dFdx(turns),dFdy(turns));
    dTurns -= floor(dTurns+.5);
    vec3 accumColor = vec3(0.);
    float transmission = 1., nearSide = 1.;
    for(int i=0; i<3; i++) {
      float angle = cameraPhase+phi+float(i)*PI;
      vec2 ray = orbit(column,angle*rows);
      vec4 d = vec4(dTurns.x,dFdx(ray.x),dTurns.y,dFdy(ray.x));
      // Derivatives are taken above, so hidden images can be skipped safely.
      if (transmission < .012) continue;
      vec4 layer = disk(ray,d,turns+.5*float(i),L,lapse,clockTime,i==0);
      accumColor += transmission*layer.rgb;
      transmission *= 1.-layer.a;
      if (i == 0) nearSide = transmission;
    }
    // Everything beyond the gas: skip it when no light gets through.
    if (transmission*outside > .004) {
      // Less twilight haze between the shadow and the arch gives the lens its depth.
      float haze = (1.-uSpace)*mix(.22,1.,smoothstep(.5,2.3,diff));
      vec3 sky = night(eyeRay,skyRay,spread);
      if (haze > .004) sky += twilight(eyeRay)*haze;
      accumColor += transmission*outside*sky;
    }

    // Finite pixel footprint for unresolved higher-order images and lens glare.
    // Glare falls off quickly inwards, so the shadow itself stays black.
    float sigma = sqrt(aa*aa*.55+.006*.006);
    float rim = exp(-sqrBH(diff/sigma)) * .019/sigma;
    float halo = diff < 0. ? .13*exp(diff*9.) : .13*exp(-diff*4.5)+.016*exp(-sqrBH(diff/.9));
    float ambient = .016*exp(-sqrBH((diff-1.)/2.3))*outside;
    vec3 hot = mix(vec3(1.,.50,.21),vec3(1.,.90,.72),approach);
    // The ring lies behind the near side of the disk and must not shine through it.
    accumColor += (hot*(rim+halo)+ambient*vec3(1.,.49,.19))*nearSide*nearSide*(.42+1.36*approach);
    vec3 tangent = normalize(cross(-er,vec3(0.,1.,0.)));
    vec3 pole = cross(tangent,-er);
    vec2 screen = vec2(dot(rd,tangent),dot(rd,pole))*R/max(.15,dot(-er,rd));
    bool wideLens = cameraPosition.z>30.;
    accumColor += plume(screen,wideLens,approach) * (.22+.78*transmission);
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
    }
    #ifdef HDR_PASS
      gl_FragColor = vec4(accumColor,1.);
    #else
      gl_FragColor = vec4(film(accumColor*1.11)+grain(gl_FragCoord.xy)/255.,1.);
    #endif
  }
`;function ct({quality:e,hdr:t,deepSpaceRef:n}){let r=I.useRef(null),i=I.useRef(null),o=a(e=>e.gl),s=a(e=>e.invalidate),c=I.useMemo(()=>new C(2048,1024,{depthBuffer:!1,generateMipmaps:!0,wrapS:x,wrapT:x,minFilter:A,magFilter:v}),[]),d=I.useMemo(()=>({uTime:{value:0},uScale:{value:R.scale},uDiskInner:{value:R.diskInnerRs},uDiskOuter:{value:R.diskOuterRs},uCoordinateTime:{value:0},uInvModelMatrix:{value:new g},uRays:{value:function(e){let t=function(){let e=new Float32Array(1477632);for(let t=0;t<768;t++){let n=ne(t),r=te/960*Math.min(1,n/3),i=r/n,a=r*n,o=0,s=1,c=0,l=!1,u=r*960;for(let n=1;n<=960;n++){if(!l){let e=o+.5*i*s,t=s+.5*a*o*(1.5*o-1),d=o+.5*i*t,f=s+.5*a*e*(1.5*e-1),p=o+i*f,m=s+a*d*(1.5*d-1),h=o;(s>0||o>1/16)&&(c+=a/6*(1/(1+s)+2/(1+t)+2/(1+f)+1/(1+m))),o+=i/6*(s+2*t+2*f+m),s+=a/6*(p*(1.5*p-1)+2*d*(1.5*d-1)+2*e*(1.5*e-1)+h*(1.5*h-1)),o<=0?(u=r*(n-1+h/(h-o)),o=0,l=!0):o>=1&&(o=1,l=!0)}let d=((n+1)*768+t)*2;e[d]=o,e[d+1]=c}e[2*t]=u}return e}(),n=e?t:Uint16Array.from(t,P.toHalfFloat),r=new w(n,768,962,F,e?u:N);return r.minFilter=r.magFilter=v,r.needsUpdate=!0,r}(o.extensions.has(`OES_texture_float_linear`))},uNoise:{value:function(){let e=new Uint8Array(1048576),t=251,n=Float32Array.from({length:262144},()=>(t=t*16807%0x7fffffff)/0x7fffffff);for(let t=0;t<4;t++){let r=[8,24,72,210][t],i=t*17363;for(let a=0;a<512;a++){let o=a*r/512,s=Math.floor(o),c=o-s,l=c*c*(3-2*c),u=i+s*r,d=i+(s+1)%r*r;for(let i=0;i<512;i++){let o=i*r/512,s=Math.floor(o),c=(s+1)%r,f=o-s,p=f*f*(3-2*f),m=n[u+s]*(1-p)+n[u+c]*p,h=n[d+s]*(1-p)+n[d+c]*p;e[4*(a*512+i)+t]=Math.round(255*(m*(1-l)+h*l))}}}let r=new w(e,512,512);return r.wrapS=r.wrapT=x,r.generateMipmaps=!0,r.minFilter=A,r.magFilter=v,r.needsUpdate=!0,r}()},uGas:{value:c.texture},uSpace:{value:0}}),[o,c]);return I.useEffect(()=>()=>{d.uRays.value.dispose(),d.uNoise.value.dispose()},[d]),I.useLayoutEffect(()=>{let e=()=>{(function(e,t){let n=new S({vertexShader:`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }
`,fragmentShader:`
  precision highp float;
  precision highp int;
  varying vec2 vUv;

  uint pcg(uint v) {
    uint s = v*747796405u + 2891336453u;
    uint w = ((s >> ((s >> 28u) + 4u)) ^ s)*277803737u;
    return (w >> 22u) ^ w;
  }
  vec2 gradient(ivec2 cell, ivec2 period, uint seed) {
    uvec2 c = uvec2((cell % period + period) % period);
    float a = float(pcg(c.x + pcg(c.y + pcg(seed))) >> 8u) * (6.28318531/16777216.);
    return vec2(cos(a), sin(a));
  }
  // Periodic gradient noise with a C2 fade, so the relief has no creases.
  float gn(vec2 p, ivec2 f, uint seed) {
    vec2 q = p*vec2(f);
    ivec2 i = ivec2(floor(q));
    vec2 t = fract(q);
    vec2 s = t*t*t*(t*(t*6.-15.)+10.);
    float a = dot(gradient(i,f,seed),t);
    float b = dot(gradient(i+ivec2(1,0),f,seed),t-vec2(1.,0.));
    float c = dot(gradient(i+ivec2(0,1),f,seed),t-vec2(0.,1.));
    float d = dot(gradient(i+ivec2(1,1),f,seed),t-vec2(1.,1.));
    return 1.41*mix(mix(a,b,s.x),mix(c,d,s.x),s.y);
  }
  float fbm(vec2 p, ivec2 f, int octaves, float gain, uint seed) {
    float sum = 0., a = 1., norm = 0.;
    for(int i=0; i<octaves; i++) {
      sum += a*gn(p,f,seed+uint(i)*31u);
      norm += a*a;
      a *= gain;
      f *= 2;
    }
    return sum/sqrt(norm);
  }
  // Each octave is strongest where the previous one peaked. This clusters the
  // threads into bundles separated by calm gas, as in real turbulence.
  float ridged(vec2 p, ivec2 f, int octaves, uint seed) {
    float sum = 0., a = .5, w = 1.;
    for(int i=0; i<octaves; i++) {
      float n = 1.-abs(gn(p,f,seed+uint(i)*47u))*1.75;
      n = max(n,0.); n *= n;
      sum += n*a*w;
      w = clamp(n*1.9,0.,1.);
      a *= .62;
      f *= 2;
    }
    return sum;
  }

  vec3 gas(vec2 p) {
    vec2 drift = vec2(fbm(p,ivec2(4,2),3,.5,11u), fbm(p,ivec2(5,2),3,.5,23u));
    vec2 q = p + drift*vec2(.050,.034);
    // Roll-ups along shear layers.
    vec2 curl = vec2(fbm(q,ivec2(13,4),4,.55,37u), fbm(q,ivec2(13,4),4,.55,41u));
    vec2 e = q + curl*vec2(.018,.030);
    float eddy = fbm(e,ivec2(11,3),7,.60,53u);
    float stream = fbm(q+curl*vec2(.012,.007),ivec2(2,7),7,.68,71u);
    float thread = ridged(q+curl*vec2(.016,.011),ivec2(3,11),6,97u);
    float broad = fbm(q,ivec2(3,2),4,.55,131u);
    return vec3(.62*stream+.40*eddy+.22*broad, thread, .72*broad+.35*eddy);
  }
  float height(vec3 g) { return g.r + .9*g.g; }

  void main() {
    vec3 g = gas(vUv);
    const float e = .0016;
    float slope = height(gas(vUv+vec2(0.,e)))-height(gas(vUv-vec2(0.,e)));
    gl_FragColor = vec4(.5+.58*g.r, g.g*1.02, .5+.62*g.b, .5+.9*slope);
  }
`,depthTest:!1,depthWrite:!1,toneMapped:!1}),r=new _(new p(2,2),n);r.frustumCulled=!1;let i=e.getRenderTarget();e.setRenderTarget(t),e.render(r,new E),e.setRenderTarget(i),r.geometry.dispose(),n.dispose()})(o,c),s()};e();let t=o.domElement;return t.addEventListener(`webglcontextrestored`,e),()=>{t.removeEventListener(`webglcontextrestored`,e),c.dispose()}},[o,c,s]),l(({camera:t},a)=>{let o=r.current,s=i.current;if(!o||!s)return;if(!e.prefersReducedMotion){let e=Math.min(a,.08),n=t.position.distanceTo(o.position)/R.scale;s.uniforms.uTime.value+=e,s.uniforms.uCoordinateTime.value+=e*R.timeScale/Math.sqrt(1-1/n)}let c=n?.current;s.uniforms.uSpace.value=c?k.smoothstep(c.solo,.05,.8)*k.smoothstep(c.zoom,.05,.5):0;let l=s.uniforms.uTime.value;o.rotation.x=R.rotation[0]+Math.sin(l*.09)*.012,o.rotation.z=R.rotation[2]+Math.cos(l*.07)*.01,o.updateMatrixWorld(),s.uniforms.uInvModelMatrix.value.copy(o.matrixWorld).invert()}),U.jsxs(`mesh`,{ref:r,name:`gargantua-black-hole`,position:R.position,rotation:R.rotation,frustumCulled:!1,children:[U.jsx(`sphereGeometry`,{args:[R.diskOuterRs*R.scale*1.22,40,32]}),U.jsx(`shaderMaterial`,{defines:t?{HDR_PASS:1}:{},ref:i,vertexShader:`
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,fragmentShader:st,uniforms:d,side:1,depthWrite:!1,depthTest:!1},String(t))]})}function lt(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function ut({quality:e,pointerRef:t,deepSpaceRef:n}){let{camera:r,invalidate:i}=a(),o=I.useMemo(()=>new m,[]),s=I.useMemo(()=>new m(...R.position),[]),c=e.isPortrait||e.isMobileViewport,u=c?z.mobile:z.desktop,d=c?q.mobile:q.desktop;return I.useLayoutEffect(()=>{r.far=q.farPlane,r.fov=u.fov,r.position.set(...u.basePosition),r.lookAt(...u.lookAt),r.updateProjectionMatrix(),n?.current&&(n.current.fov=u.fov,n.current.distanceRs=r.position.distanceTo(s)/R.scale)},[s,r,n,u]),I.useEffect(()=>{if(!e.prefersReducedMotion||!n)return;let t=()=>i();return window.addEventListener(`wheel`,t,{passive:!0}),window.addEventListener(`keydown`,t),window.addEventListener(`pointerup`,t),window.addEventListener(`touchend`,t,{passive:!0}),()=>{window.removeEventListener(`wheel`,t),window.removeEventListener(`keydown`,t),window.removeEventListener(`pointerup`,t),window.removeEventListener(`touchend`,t)}},[n,i,e.prefersReducedMotion]),l((i,a)=>{let c=Math.min(a,.05),l=i.clock.elapsedTime,f=t.current.x,p=t.current.y,m=n?.current,h=0,g=0,_=0,v=0;if(m){if(e.prefersReducedMotion)m.zoom=m.targetZoom,m.solo=m.targetSolo,m.panX=m.targetPanX,m.panY=m.targetPanY;else{let e=1-Math.exp(-c*q.damping),t=1-Math.exp(-c*q.soloDamping),n=1-Math.exp(-c*q.panDamping);m.zoom+=(m.targetZoom-m.zoom)*e,m.solo+=(m.targetSolo-m.solo)*t,m.panX+=(m.targetPanX-m.panX)*n,m.panY+=(m.targetPanY-m.panY)*n,Math.abs(m.targetZoom-m.zoom)<2e-4&&(m.zoom=m.targetZoom),Math.abs(m.targetSolo-m.solo)<2e-4&&(m.solo=m.targetSolo)}h=m.zoom,g=m.solo,_=m.panX,v=m.panY}let y=lt(h),b=lt(g),x=lt((h-.08)/.45),S=e.prefersReducedMotion?0:Math.sin(l*.34)*.14,C=e.prefersReducedMotion?0:Math.cos(l*.22)*.18,w=k.lerp(d.maxPositionHorizon[0],d.maxPosition[0],b),T=k.lerp(d.maxPositionHorizon[1],d.maxPosition[1],b),E=k.lerp(d.maxPositionHorizon[2],d.maxPosition[2],b),D=k.lerp(u.basePosition[0],w,y),O=k.lerp(u.basePosition[1],T,y),A=k.lerp(u.basePosition[2],E,y),j=k.lerp(u.parallaxX,d.maxParallaxX,y),M=k.lerp(u.parallaxY,d.maxParallaxY,y),N=D+f*j+C,P=O-p*M+S,F=e.prefersReducedMotion?1:1-Math.exp(-c*2.8);r.position.x+=(N-r.position.x)*F,r.position.y+=(P-r.position.y)*F,r.position.z+=(A-r.position.z)*F;let I=k.lerp(d.maxFovHorizon,d.maxFov,b),L=k.lerp(u.fov,I,y);Math.abs(r.fov-L)>.005&&(r.fov+=(L-r.fov)*(e.prefersReducedMotion?1:1-Math.exp(-c*4.5)),r.updateProjectionMatrix());let z=k.lerp(d.maxLookAtHorizon[0],d.maxLookAt[0],b),B=k.lerp(d.maxLookAtHorizon[1],d.maxLookAt[1],b),V=k.lerp(d.maxLookAtHorizon[2],d.maxLookAt[2],b),H=k.lerp(u.lookAt[0],z,y),U=k.lerp(u.lookAt[1],B,y),W=k.lerp(u.lookAt[2],V,y),G=k.lerp(.65,d.maxLookParallaxX,y),K=k.lerp(.45,d.maxLookParallaxY,y);o.set(H+f*G+_*d.maxPanX*x,U-p*K+v*d.maxPanY*x,W),r.lookAt(o),m&&(m.fov=r.fov,m.distanceRs=r.position.distanceTo(s)/R.scale)}),null}var dt=`
  vec3 acesSoft(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }

  void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
    vec3 mapped = acesSoft(max(inputColor.rgb, vec3(0.0)) * 1.12);
    // Cancel EffectPass's automatic linear->sRGB lift so shadows stay velvety obsidian
    // and desktop HDR Bloom matches mobile's calibrated color palette.
    float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
    mapped = max(vec3(0.),mapped + noise / 255.);
    vec3 gammaMatched = mix(mapped/12.92,pow((mapped+.055)/1.055,vec3(2.4)),step(.04045,mapped));
    outputColor = vec4(gammaMatched, inputColor.a);
  }
`,en=class extends O{constructor(){super(`CinemaOutputEffect`,dt,{})}};function tn({enabled:e}){let t=I.useMemo(()=>new en,[]);return I.useEffect(()=>()=>{t.dispose()},[t]),e?U.jsxs(i,{depthBuffer:!1,multisampling:0,frameBufferType:N,children:[U.jsx(c,{levels:6,mipmapBlur:!0,luminanceThreshold:B.bloomThreshold,luminanceSmoothing:B.bloomSmoothing,intensity:B.bloomIntensity,radius:B.bloomRadius}),U.jsx(o,{eskil:!1,offset:B.vignetteOffset,darkness:B.vignetteDarkness}),U.jsx(`primitive`,{object:t})]}):null}function nn({quality:e,setDpr:t,ceiling:n}){let r=I.useRef({}),i=Math.min(e.minDpr,n);return I.useLayoutEffect(()=>{r.current={seconds:0,frames:0,stable:0,warmup:.65,cap:n},t(n)},[n,t,e.tier]),l(({gl:n},a)=>{if(e.prefersReducedMotion||a>.3||a<=0)return;let o=r.current;if(o.warmup>0){o.warmup-=a;return}if(o.seconds+=a,o.frames++,o.seconds<.82)return;let s=o.frames/o.seconds,c=n.getPixelRatio(),l=c;o.stable=s>58?o.stable+1:0,s<51&&c>i?(o.cap=Math.max(i,c-.06),l=Math.max(i,c*Math.max(.74,Math.sqrt(s/58)))):o.stable>=6&&c<o.cap&&(l=Math.min(o.cap,c+.07),o.stable=0),l!==c&&(t(l),o.warmup=.25),o.seconds=o.frames=0}),null}function rn({quality:e,pointerRef:t,deepSpaceRef:n}){let r=a(e=>e.gl),i=e.enablePostProcessing&&r.extensions.has(`EXT_color_buffer_float`);return U.jsxs(U.Fragment,{children:[U.jsx(ut,{quality:e,pointerRef:t,deepSpaceRef:n}),U.jsx(ct,{quality:e,hdr:i,deepSpaceRef:n}),U.jsx(ot,{quality:e,hdr:i,deepSpaceRef:n}),U.jsx(W,{quality:e}),U.jsx(tn,{enabled:i})]})}function an({pointerRef:e,quality:t,deepSpaceRef:n}){let r=Math.max(1,window.innerWidth*window.innerHeight),i=Math.min(t.maxDpr,Math.sqrt(t.maxPixels/r)),[a,o]=I.useState(i),c=t.isPortrait||t.isMobileViewport?z.mobile:z.desktop;return U.jsx(`div`,{className:`sky-canvas-wrapper`,children:U.jsxs(s,{dpr:Math.min(a,i),frameloop:t.prefersReducedMotion?`demand`:`always`,camera:{position:c.basePosition,fov:c.fov,near:.1,far:5e3},gl:{antialias:!1,alpha:!1,depth:!1,powerPreference:`high-performance`,toneMapping:0},children:[U.jsx(nn,{quality:t,setDpr:o,ceiling:i}),U.jsx(rn,{quality:t,pointerRef:e,deepSpaceRef:n})]})})}var on=.132;function sn(e,t,n=0){let r=t*.8049999999999999+n*-4,i=Math.max(t*on,66);return{shoreY:r,horizonY:r-i,waterH:i}}function cn(e,t,n,r=0){let i=n?590:0,a=n?820:1600,o=e*1.08,s=-e*.04,c=t*(e<=768?.3:.38),l=Math.min(o/a,c/340),u=s+(o-a*l)*.5,d=(e,t)=>u+(e-i)*l+r*t;return{scale:l,truck:{left:d(686,-16),right:d(838,-16),center:d(762,-16),frontWheel:d(714,-16),rearWheel:d(807,-16)},windmill:{left:d(977,-9),right:d(1007,-9),center:d(992,-9)},house:{left:d(1050,-13),right:d(1346,-13),center:d(1198,-13),porchLeft:d(1062,-13),porchRight:d(1212,-13),redDoorCenter:d(1250,-13),rightWinCenter:d(1294,-13)}}}function ln(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.warn(`Water shader compile error:`,e.getShaderInfoLog(r)),e.deleteShader(r),null)):null}function un({pointerRef:e,quality:t}){let n=I.useRef(null);return I.useEffect(()=>{let r=n.current;if(!r)return;let i=r.getContext(`webgl`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:`high-performance`});if(!i)return;let a=function(e,t,n){let r=ln(e,e.VERTEX_SHADER,t),i=ln(e,e.FRAGMENT_SHADER,n);if(!r||!i)return null;let a=e.createProgram();return a?(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),e.deleteShader(r),e.deleteShader(i),e.getProgramParameter(a,e.LINK_STATUS)?a:(console.warn(`Water program link error:`,e.getProgramInfoLog(a)),e.deleteProgram(a),null)):null}(i,`
  attribute vec2 aPos;
  uniform vec2 uBand;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    vUv.y = uBand.x + vUv.y*uBand.y;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`,`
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
`);if(!a)return;let o=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,o),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),i.STATIC_DRAW);let s=i.getAttribLocation(a,`aPos`);i.useProgram(a),i.enableVertexAttribArray(s),i.vertexAttribPointer(s,2,i.FLOAT,!1,0,0);let c={uBand:i.getUniformLocation(a,`uBand`),uResolution:i.getUniformLocation(a,`uResolution`),uTime:i.getUniformLocation(a,`uTime`),uHorizonY:i.getUniformLocation(a,`uHorizonY`),uShoreY:i.getUniformLocation(a,`uShoreY`),uParallax:i.getUniformLocation(a,`uParallax`),uIsPortrait:i.getUniformLocation(a,`uIsPortrait`),uTruckX:i.getUniformLocation(a,`uTruckX`),uHouseX:i.getUniformLocation(a,`uHouseX`),uHouseLights:i.getUniformLocation(a,`uHouseLights`),uWindmillX:i.getUniformLocation(a,`uWindmillX`)},l=t.tier===`mobile`,u=t.prefersReducedMotion,d=0,f=0,p=1,m=()=>{d=window.innerWidth,f=window.innerHeight;let{horizonY:e,shoreY:t}=sn(d,f),n=Math.max(0,Math.floor(e-6)),a=Math.min(f,Math.ceil(t+.06*f+6)),o=a-n;p=Math.min(window.devicePixelRatio||1,l?1.5:1.6),r.style.top=n+`px`,i.uniform2f(c.uBand,1-a/f,o/f),r.width=Math.max(1,Math.floor(d*p)),r.height=Math.max(1,Math.round(o*p)),r.style.width=`${d}px`,r.style.height=`${o}px`,i.viewport(0,0,r.width,r.height)},h=()=>{m(),u&&(cancelAnimationFrame(g),g=requestAnimationFrame(v))};m(),window.addEventListener(`resize`,h);let g=0,_=performance.now(),v=n=>{let r=u?0:(n-_)*.001,o=e?.current?.x||0,s=e?.current?.y||0,{shoreY:l,horizonY:m}=sn(d,f,s),h=cn(d,f,t.isPortrait,o),y=1/Math.max(1,d),b=1/Math.max(1,f);i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.useProgram(a),i.uniform2f(c.uResolution,d*p,f*p),i.uniform1f(c.uTime,r),i.uniform1f(c.uHorizonY,m*b),i.uniform1f(c.uShoreY,l*b),i.uniform2f(c.uParallax,o,s),i.uniform1f(c.uIsPortrait,+!!t.isPortrait),i.uniform2f(c.uTruckX,h.truck.left*y,h.truck.right*y),i.uniform2f(c.uHouseX,h.house.left*y,h.house.right*y),i.uniform4f(c.uHouseLights,h.house.porchLeft*y,h.house.porchRight*y,h.house.redDoorCenter*y,h.house.rightWinCenter*y),i.uniform1f(c.uWindmillX,h.windmill.center*y),i.drawArrays(i.TRIANGLES,0,6),u||(g=requestAnimationFrame(v))};return g=requestAnimationFrame(v),()=>{cancelAnimationFrame(g),window.removeEventListener(`resize`,h),i.deleteBuffer(o),i.deleteProgram(a)}},[e,t.isPortrait,t.prefersReducedMotion,t.tier]),U.jsx(`canvas`,{ref:n,className:`horizon-water-canvas`,"aria-hidden":`true`})}function dn(e=48271){let t=e;return()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}function er(e,t,n,r,i,a={}){let{warmth:o=1,isCrimson:s=!1,hasCurtains:c=!0,mullionCols:l=2,mullionRows:u=2,glowScale:d=1}=a;e.save();let f=t+r*.5,p=n+i*.5,m=Math.max(r,i)*1.45*d,h=e.createRadialGradient(f,p,Math.min(r,i)*.15,f,p,m);if(s?(h.addColorStop(0,`rgba(255, 118, 44, 0.52)`),h.addColorStop(.45,`rgba(208, 52, 16, 0.24)`),h.addColorStop(1,`rgba(120, 20, 6, 0)`)):(h.addColorStop(0,`rgba(255, 206, 118, ${(.44*o).toFixed(3)})`),h.addColorStop(.45,`rgba(235, 138, 44, ${(.18*o).toFixed(3)})`),h.addColorStop(1,`rgba(180, 82, 18, 0)`)),e.fillStyle=h,e.fillRect(f-m,p-m,m*2,m*2),e.restore(),e.fillStyle=`#070302`,e.fillRect(t-1.6,n-1.6,r+3.2,i+3.6),e.fillStyle=`#1b0d07`,e.fillRect(t-1.1,n-1.1,r+2.2,i+2.2),e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),s){let a=e.createRadialGradient(f,n+i*.44,r*.08,f,n+i*.48,Math.max(r,i)*.82);a.addColorStop(0,`#ffb65c`),a.addColorStop(.32,`#e6541c`),a.addColorStop(.68,`#96220a`),a.addColorStop(1,`#3b0c05`),e.fillStyle=a,e.fillRect(t,n,r,i),e.fillStyle=`rgba(42, 10, 4, 0.36)`,e.fillRect(t,n+i*.62,r,i*.38),e.fillStyle=`rgba(255, 168, 86, 0.22)`,e.fillRect(t+r*.18,n+i*.66,r*.64,i*.26)}else{let a=e.createRadialGradient(f,n+i*.36,r*.05,f,n+i*.45,Math.max(r,i)*.85);a.addColorStop(0,`#fff7db`),a.addColorStop(.38,`#ffd480`),a.addColorStop(.75,`#e89232`),a.addColorStop(1,`#9c4814`),e.fillStyle=a,e.fillRect(t,n,r,i);let o=e.createLinearGradient(t,n,t,n+i*.35);o.addColorStop(0,`rgba(34, 14, 5, 0.46)`),o.addColorStop(1,`rgba(34, 14, 5, 0)`),e.fillStyle=o,e.fillRect(t,n,r,i*.35),c&&r>=8.5&&(e.fillStyle=`rgba(72, 28, 10, 0.34)`,e.beginPath(),e.moveTo(t,n),e.lineTo(t+r*.28,n),e.quadraticCurveTo(t+r*.22,n+i*.55,t+r*.12,n+i),e.lineTo(t,n+i),e.closePath(),e.fill(),e.beginPath(),e.moveTo(t+r,n),e.lineTo(t+r*.74,n),e.quadraticCurveTo(t+r*.8,n+i*.55,t+r*.88,n+i),e.lineTo(t+r,n+i),e.closePath(),e.fill())}let g=e.createLinearGradient(t,n,t+r,n+i*.7);g.addColorStop(0,`rgba(255, 246, 218, 0.22)`),g.addColorStop(.32,`rgba(255, 232, 180, 0.04)`),g.addColorStop(.55,`rgba(255, 244, 210, 0.14)`),g.addColorStop(1,`rgba(255, 220, 150, 0)`),e.fillStyle=g,e.fillRect(t,n,r,i),e.strokeStyle=`#140804`,e.lineWidth=Math.max(.75,r*.075),e.beginPath();for(let a=1;a<l;a++){let o=t+r*a/l;e.moveTo(o,n),e.lineTo(o,n+i)}for(let a=1;a<u;a++){let o=n+i*a/u;e.moveTo(t,o),e.lineTo(t+r,o)}e.stroke(),e.fillStyle=`rgba(8, 3, 1, 0.55)`,e.fillRect(t,n,r,1.2),e.restore(),e.fillStyle=`#261208`,e.fillRect(t-1.8,n+i+.2,r+3.6,1.6),e.fillStyle=s?`rgba(255, 130, 62, 0.55)`:`rgba(255, 214, 136, 0.65)`,e.fillRect(t-1.4,n+i+.1,r+2.8,.6),e.fillStyle=`rgba(4, 2, 1, 0.78)`,e.fillRect(t-1.4,n+i+1.8,r+3,1.6)}function tr(e,t,n,r,i,a,o,s,c=-1){let l=Math.ceil((i-n)/a);for(let i=0;i<l;i++){let l=n+i*a,u=(s()-.5)*14,d=Math.max(6,Math.min(82,o[0]+u)),f=Math.max(3,Math.min(44,o[1]+u*.52)),p=Math.max(2,Math.min(24,o[2]+u*.28));if(e.fillStyle=`rgb(${Math.round(d)},${Math.round(f)},${Math.round(p)})`,e.fillRect(t,l,r-t,a),e.fillStyle=`rgba(255, 182, 102, ${(.018+s()*.025).toFixed(3)})`,e.fillRect(t+s()*14,l+a*.25,(r-t)*(.4+s()*.45),.65),e.fillStyle=`rgba(4, 2, 1, 0.68)`,e.fillRect(t,l+a-.85,r-t,.9),e.fillStyle=c<0?`rgba(248, 174, 88, 0.075)`:`rgba(180, 108, 52, 0.035)`,e.fillRect(t,l,r-t,.45),s()<.65){let n=t+16+s()*(r-t-32);e.fillStyle=`rgba(3, 1, 1, 0.55)`,e.fillRect(n,l,.75,a)}}}function nr(e,t,n,r,i=.88){e.save(),e.translate(t,n),e.fillStyle=`#0a0402`,e.beginPath(),e.moveTo(28,16),e.lineTo(41,27),e.lineTo(41,36),e.lineTo(28,36),e.closePath(),e.fill(),e.save(),e.beginPath(),e.moveTo(0,16),e.lineTo(14,5),e.lineTo(28,16),e.lineTo(28,36),e.lineTo(0,36),e.closePath(),e.clip(),tr(e,0,4,28,36,3.2,[34,17,9],r,-1),e.restore(),e.fillStyle=`rgba(4, 2, 1, 0.72)`,e.beginPath(),e.moveTo(0,16),e.lineTo(14,5),e.lineTo(28,16),e.lineTo(28,20),e.lineTo(14,10),e.lineTo(0,20),e.closePath(),e.fill(),er(e,8.5,16.5,11,14.5,{warmth:1,hasCurtains:!0,mullionCols:2,mullionRows:2,glowScale:1.15}),e.fillStyle=`#241108`,e.beginPath(),e.moveTo(-5,17.5),e.lineTo(14,2),e.lineTo(33,17.5),e.lineTo(29,19.5),e.lineTo(14,7.5),e.lineTo(-1,19.5),e.closePath(),e.fill(),e.fillStyle=`#120804`,e.beginPath(),e.moveTo(14,2),e.lineTo(33,17.5),e.lineTo(44,26.5),e.lineTo(26,12.5),e.closePath(),e.fill(),e.save(),e.shadowColor=`rgba(255, 194, 96, 0.78)`,e.shadowBlur=1.8,e.strokeStyle=`rgba(255, 224, 146, ${i})`,e.lineWidth=1.15,e.lineJoin=`round`,e.beginPath(),e.moveTo(-4,17.2),e.lineTo(14,2.2),e.lineTo(31,15.5),e.stroke(),e.restore(),e.restore()}function rr(e){let t=dn(73219),n=e.createRadialGradient(154,202,22,154,202,166);n.addColorStop(0,`rgba(1, 0, 0, 0.99)`),n.addColorStop(.72,`rgba(2, 1, 1, 0.78)`),n.addColorStop(1,`rgba(2, 1, 1, 0)`),e.fillStyle=n,e.beginPath(),e.ellipse(154,202,166,7,0,0,Math.PI*2),e.fill(),e.save(),e.fillStyle=`#0e0603`,e.fillRect(150,14,18,34);for(let n=16;n<46;n+=3.2){let r=Math.floor(n)%2*3.5;for(let i=150;i<168;i+=6){let a=8+Math.floor(t()*10);e.fillStyle=`rgb(${a+8},${Math.round(a*.45)},${Math.round(a*.25)})`,e.fillRect(i+ +(r>0),n,5.2,2.5)}e.fillStyle=`rgba(2, 1, 1, 0.78)`,e.fillRect(150,n+2.5,18,.7)}e.fillStyle=`#120804`,e.fillRect(146.5,11.5,25,4.5),e.fillStyle=`#060302`,e.fillRect(148.5,16,21,2.2),e.save(),e.shadowColor=`rgba(255, 192, 88, 0.75)`,e.shadowBlur=1.6,e.strokeStyle=`rgba(255, 228, 158, 0.92)`,e.lineWidth=1.1,e.beginPath(),e.moveTo(150,44),e.lineTo(150,15.5),e.lineTo(146.5,15.5),e.lineTo(146.5,11.8),e.lineTo(171.5,11.8),e.stroke(),e.restore(),e.restore(),e.save(),e.beginPath(),e.rect(22,126,150,75),e.clip(),tr(e,22,126,172,201,4.2,[14,7,3],t,-1);let r=e.createRadialGradient(96,160,8,96,162,68);r.addColorStop(0,`rgba(255, 160, 62, 0.16)`),r.addColorStop(.55,`rgba(140, 56, 14, 0.05)`),r.addColorStop(1,`rgba(0, 0, 0, 0)`),e.fillStyle=r,e.fillRect(22,126,150,75);let i=e.createLinearGradient(0,126,0,162);i.addColorStop(0,`rgba(1, 0, 0, 0.98)`),i.addColorStop(.5,`rgba(3, 1, 1, 0.68)`),i.addColorStop(1,`rgba(3, 1, 1, 0)`),e.fillStyle=i,e.fillRect(22,126,150,38),e.restore(),e.save(),e.beginPath(),e.moveTo(172,126),e.lineTo(232,40),e.lineTo(294,126),e.lineTo(294,201),e.lineTo(172,201),e.closePath(),e.clip(),tr(e,172,40,294,201,4.2,[10,5,3],t,1),e.fillStyle=`rgba(2, 1, 1, 0.85)`,e.beginPath(),e.moveTo(172,126),e.lineTo(232,40),e.lineTo(294,126),e.lineTo(283,126),e.lineTo(232,54),e.lineTo(182,126),e.closePath(),e.fill();let a=e.createLinearGradient(0,134,0,162);a.addColorStop(0,`rgba(3, 1, 1, 0.92)`),a.addColorStop(.5,`rgba(5, 2, 1, 0.45)`),a.addColorStop(1,`rgba(5, 2, 1, 0)`),e.fillStyle=a,e.fillRect(172,134,124,28);let o=e.createRadialGradient(208,168,6,208,168,42);o.addColorStop(0,`rgba(235, 68, 22, 0.34)`),o.addColorStop(1,`rgba(120, 20, 6, 0)`),e.fillStyle=o,e.fillRect(172,134,122,68),e.restore(),e.fillStyle=`#130804`,e.fillRect(169.5,126,4.2,75),e.fillStyle=`rgba(248, 178, 86, 0.24)`,e.fillRect(169.5,128,.9,70),e.fillStyle=`#0c0503`,e.fillRect(291,128,2.4,72),e.fillStyle=`#110804`,e.fillRect(12,194,284,7.5);for(let n=14;n<292;n+=9.5){let r=7.5+t()*2,i=14+Math.floor(t()*14);e.fillStyle=`rgb(${i+8},${Math.round(i*.58)},${Math.round(i*.35)})`,e.fillRect(n,195.2,r,4.8),e.fillStyle=`rgba(3, 1, 1, 0.72)`,e.fillRect(n+r,195,1.2,5.5)}let s=e.createRadialGradient(94,196,8,94,196,78);s.addColorStop(0,`rgba(255, 186, 86, 0.50)`),s.addColorStop(.55,`rgba(216, 108, 30, 0.20)`),s.addColorStop(1,`rgba(0, 0, 0, 0)`),e.fillStyle=s,e.fillRect(12,182,162,22),er(e,38,144,9.8,25,{warmth:1,mullionCols:2,mullionRows:2}),er(e,54,144,9.8,25,{warmth:.92,mullionCols:2,mullionRows:2}),er(e,75,143,16.5,37,{warmth:1.05,hasCurtains:!1,mullionCols:2,mullionRows:3,glowScale:1.22}),er(e,104,144,9.8,26,{warmth:.95,mullionCols:2,mullionRows:2}),er(e,122,144,9.8,26,{warmth:.98,mullionCols:2,mullionRows:2}),er(e,145,143,11,28,{warmth:1.04,mullionCols:2,mullionRows:2}),er(e,225,78,12.8,22.5,{warmth:1.05,hasCurtains:!0,mullionCols:2,mullionRows:2,glowScale:1.25}),er(e,197,147,22,44,{isCrimson:!0,mullionCols:2,mullionRows:3,glowScale:1.32}),er(e,245,145.5,13.5,29.5,{warmth:1.02,hasCurtains:!0,mullionCols:2,mullionRows:2,glowScale:1.18}),e.fillStyle=`#070302`,e.fillRect(10,126,162,8.2),e.fillStyle=`#180c06`,e.fillRect(10,193.5,164,3.2),e.fillStyle=`rgba(255, 196, 112, 0.28)`,e.fillRect(12,193.5,158,.8),e.fillStyle=`#060302`,e.beginPath(),e.moveTo(21,194),e.lineTo(22,186.5),e.quadraticCurveTo(22.5,184,25.5,183.5),e.lineTo(26.5,181),e.lineTo(28.5,182.8),e.quadraticCurveTo(31,184.8,31.4,190.5),e.lineTo(34,192),e.lineTo(33.4,194),e.closePath(),e.fill(),e.strokeStyle=`#0d0603`,e.lineWidth=1.5,e.beginPath(),e.moveTo(14,183.5),e.lineTo(48,183.5),e.moveTo(14,192),e.lineTo(48,192),e.stroke(),e.lineWidth=.85;for(let t=18;t<46;t+=4.2)e.beginPath(),e.moveTo(t,184),e.lineTo(t,193),e.stroke();let c=[14,48,94,138,168];for(let t=0;t<c.length;t++){let n=c[t],r=t===0||t===c.length-1?3.4:2.8;e.fillStyle=`rgba(3, 1, 1, 0.56)`,e.fillRect(n+2.2,131,r,67),e.fillStyle=`#0d0603`,e.fillRect(n-r*.5,128,r,72),e.fillStyle=`#140905`,e.fillRect(n-r*.72,128.5,r*1.44,3.2),e.fillRect(n-r*.72,190.5,r*1.44,3.5),e.fillStyle=t===0?`rgba(255, 206, 124, 0.52)`:`rgba(255, 184, 92, 0.34)`,e.fillRect(n-r*.5,132,.85,60)}e.fillStyle=`#1e0e07`,e.beginPath(),e.moveTo(170,130),e.lineTo(282,114.5),e.lineTo(311,132),e.lineTo(176,136),e.closePath(),e.fill(),e.strokeStyle=`rgba(8, 3, 1, 0.55)`,e.lineWidth=.7;for(let t=1;t<=3;t++){let n=t/4;e.beginPath(),e.moveTo(171+4*n,130+3*n),e.lineTo(282+28*n,115+17*n),e.stroke()}e.fillStyle=`#090402`,e.fillRect(174,132,137,4.8),e.strokeStyle=`rgba(242, 166, 78, 0.42)`,e.lineWidth=1.05,e.beginPath(),e.moveTo(172,130),e.lineTo(282,115),e.stroke();let l=[176,274,302];for(let t=0;t<l.length;t++){let n=l[t];e.fillStyle=`#090402`,e.fillRect(n-1.5,134,3.1,66),e.fillStyle=`rgba(235, 134, 58, 0.24)`,e.fillRect(n-1.5,136,.75,58)}{e.save(),e.beginPath(),e.moveTo(72,44),e.lineTo(232,37),e.lineTo(169,129),e.lineTo(1,129),e.closePath(),e.clip();let n=e.createLinearGradient(0,44,225,130);n.addColorStop(0,`#2a1307`),n.addColorStop(.28,`#190b04`),n.addColorStop(.66,`#0b0503`),n.addColorStop(1,`#060302`),e.fillStyle=n,e.fillRect(0,35,240,100);for(let n=0;n<19;n++){let r=n/19,i=(n+1)/19,a=72+-71*r,o=44+85*r,s=232+-63*r,c=37+92*r,l=72+-71*i,u=44+85*i,d=232+-63*i,f=37+92*i,p=Math.hypot(s-a,c-o),m=Math.ceil(p/7.4)+1,h=n%2*.5;for(let n=-1;n<m;n++){let i=Math.max(-.02,(n+h)/m),p=Math.min(1.02,(n+h+.94)/m);if(p<=i)continue;let g=(t()-.5)*.55,_=a+(s-a)*i,v=o+(c-o)*i+g,y=a+(s-a)*p,b=o+(c-o)*p+g,x=l+(d-l)*p,S=u+(f-u)*p+g,C=l+(d-l)*i,w=u+(f-u)*i+g,T=Math.max(0,1-i*1.15-r*.3)**1.55,E=(t()-.5)*10,D=t()<.16?-6:0,O=Math.max(5,Math.min(82,10+T*48+E+D)),k=Math.max(3,Math.min(44,5+T*24+E*.5+D*.5)),A=Math.max(2,Math.min(18,3+T*8+E*.2));e.fillStyle=`rgb(${Math.round(O)},${Math.round(k)},${Math.round(A)})`,e.beginPath(),e.moveTo(_,v),e.lineTo(y,b),e.lineTo(x,S),e.lineTo(C,w),e.closePath(),e.fill(),e.strokeStyle=`rgba(2, 1, 1, 0.85)`,e.lineWidth=.75,e.beginPath(),e.moveTo(C,w),e.lineTo(x,S),e.stroke(),e.strokeStyle=`rgba(3, 1, 1, 0.68)`,e.lineWidth=.55,e.beginPath(),e.moveTo(y,b),e.lineTo(x,S),e.stroke(),T>.28&&t()>.35&&(e.strokeStyle=`rgba(255, 206, 118, ${(.08+T*.32).toFixed(3)})`,e.lineWidth=.5,e.beginPath(),e.moveTo(_,v),e.lineTo(y,b),e.stroke())}}let r=e.createLinearGradient(72,44,65,58);r.addColorStop(0,`rgba(255, 206, 126, 0.16)`),r.addColorStop(1,`rgba(0, 0, 0, 0)`),e.fillStyle=r,e.fillRect(0,35,240,28),e.fillStyle=`rgba(4, 2, 1, 0.64)`,e.beginPath(),e.moveTo(168,39),e.lineTo(185,45),e.lineTo(176,58),e.lineTo(154,44),e.closePath(),e.fill(),e.beginPath(),e.moveTo(91,74),e.lineTo(118,97),e.lineTo(104,105),e.lineTo(64,94),e.closePath(),e.fill(),e.beginPath(),e.moveTo(142,72),e.lineTo(170,95),e.lineTo(156,103),e.lineTo(115,92),e.closePath(),e.fill(),e.restore()}let u=e.createLinearGradient(232,37,306,129);u.addColorStop(0,`#2c1308`),u.addColorStop(1,`#0b0503`),e.fillStyle=u,e.beginPath(),e.moveTo(232,37),e.lineTo(239,37),e.lineTo(309,129),e.lineTo(294,129),e.lineTo(232,46),e.closePath(),e.fill(),e.fillStyle=`#080302`,e.fillRect(1,128.5,168.5,5.2),e.fillStyle=`rgba(248, 178, 86, 0.28)`,e.fillRect(1,128.2,168,.9),e.save(),e.shadowColor=`rgba(255, 192, 86, 0.85)`,e.shadowBlur=2;let d=e.createLinearGradient(1,129,232,37);d.addColorStop(0,`rgba(255, 240, 188, 0.98)`),d.addColorStop(.42,`rgba(255, 186, 78, 0.88)`),d.addColorStop(1,`rgba(196, 98, 26, 0.42)`),e.strokeStyle=d,e.lineWidth=1.45,e.lineJoin=`round`,e.beginPath(),e.moveTo(1,129),e.lineTo(72,44),e.lineTo(232,37),e.stroke(),e.restore(),e.strokeStyle=`rgba(255, 246, 212, 0.86)`,e.lineWidth=.72,e.beginPath(),e.moveTo(2,128.5),e.lineTo(72,44),e.lineTo(228,37.2),e.stroke(),e.strokeStyle=`rgba(196, 102, 32, 0.34)`,e.lineWidth=.85,e.beginPath(),e.moveTo(232,37),e.lineTo(307,128.5),e.stroke(),nr(e,64,58,t,.9),nr(e,115,56,t,.84)}function ir(e,t,n,r){e.fillStyle=`#040201`,e.beginPath(),e.arc(t,n,r+1.1,0,Math.PI*2),e.fill();let i=e.createRadialGradient(t-2.5,n-3,r*.45,t,n,r);i.addColorStop(0,`#1c100a`),i.addColorStop(.68,`#0c0705`),i.addColorStop(.92,`#160c07`),i.addColorStop(1,`#050302`),e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(235, 162, 84, 0.20)`,e.lineWidth=1.1,e.beginPath(),e.arc(t,n,r*.8,-Math.PI*.85,-Math.PI*.15),e.stroke();let a=r*.58,o=e.createLinearGradient(t-a,n-a,t+a,n+a);o.addColorStop(0,`#3a2011`),o.addColorStop(.35,`#190d07`),o.addColorStop(.75,`#0b0503`),o.addColorStop(1,`#26140a`),e.fillStyle=o,e.beginPath(),e.arc(t,n,a,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(255, 206, 128, 0.62)`,e.lineWidth=1.15,e.beginPath(),e.arc(t,n,a,-Math.PI*.92,Math.PI*.18),e.stroke(),e.strokeStyle=`rgba(130, 68, 28, 0.42)`,e.lineWidth=.85,e.beginPath(),e.arc(t,n,a,Math.PI*.18,Math.PI*1.08),e.stroke(),e.fillStyle=`#070302`;for(let r=0;r<5;r++){let i=r/5*Math.PI*2-.3,o=t+a*.62*Math.cos(i),s=n+a*.62*Math.sin(i);e.beginPath(),e.arc(o,s,1.05,0,Math.PI*2),e.fill()}let s=e.createRadialGradient(t-.8,n-.9,.2,t,n,3);s.addColorStop(0,`#ffd89a`),s.addColorStop(.45,`#8c4c1e`),s.addColorStop(1,`#180c06`),e.fillStyle=s,e.beginPath(),e.arc(t,n,2.7,0,Math.PI*2),e.fill()}function ar(e){let t=(t,n,r,i,a)=>{let o=e.createRadialGradient(t,n,1,t,n,r);o.addColorStop(0,`rgba(2, 1, 1, ${a})`),o.addColorStop(.65,`rgba(4, 2, 1, ${(a*.55).toFixed(3)})`),o.addColorStop(1,`rgba(4, 2, 1, 0)`),e.fillStyle=o,e.beginPath(),e.ellipse(t,n,r,i,0,0,Math.PI*2),e.fill()};t(30,54,18,3.4,.96),t(123,54,18,3.4,.96),t(77,54.4,78,3,.72),e.fillStyle=`#090503`,e.fillRect(46,39.2,60,2.6),e.beginPath(),e.arc(109,41.8,2.4,0,Math.PI*2),e.fill(),e.strokeStyle=`#180d07`,e.lineWidth=1.4,e.beginPath(),e.moveTo(64,41.6),e.lineTo(148,41),e.stroke(),e.strokeStyle=`rgba(245, 178, 92, 0.34)`,e.lineWidth=.55,e.beginPath(),e.moveTo(140,40.5),e.lineTo(150,40.4),e.stroke(),e.save(),function(e){e.beginPath(),e.moveTo(4,38),e.lineTo(4,32),e.lineTo(7,30),e.lineTo(7,24),e.bezierCurveTo(7,21,10,19.5,16,19.2),e.lineTo(53,18.2),e.lineTo(67,4.2),e.bezierCurveTo(69.2,2.2,72.2,1.8,76.5,1.8),e.lineTo(96.5,1.8),e.bezierCurveTo(99.5,1.8,101.4,3.4,101.8,6.4),e.lineTo(102.5,19.2),e.lineTo(148,19.4),e.bezierCurveTo(150.8,19.5,152.2,21,152.2,23.8),e.lineTo(152.2,34.8),e.lineTo(155,35.8),e.lineTo(155,39.5),e.lineTo(141,39.8),e.bezierCurveTo(139.2,29.8,132,25.5,123,25.5),e.bezierCurveTo(114,25.5,106.8,29.8,105,39.8),e.lineTo(48,39.8),e.bezierCurveTo(46.2,29.8,39,25.5,30,25.5),e.bezierCurveTo(21,25.5,13.8,29.8,12,39.8),e.lineTo(4,39.2),e.closePath()}(e),e.clip();let n=e.createLinearGradient(0,2,0,41);n.addColorStop(0,`#1e0f07`),n.addColorStop(.24,`#0c0603`),n.addColorStop(.44,`#241108`),n.addColorStop(.54,`#080402`),n.addColorStop(.86,`#040201`),n.addColorStop(1,`#0e0603`),e.fillStyle=n,e.fillRect(0,0,160,45);let r=e.createLinearGradient(4,18,92,24);r.addColorStop(0,`rgba(255, 186, 94, 0.14)`),r.addColorStop(.38,`rgba(218, 124, 42, 0.04)`),r.addColorStop(1,`rgba(0, 0, 0, 0)`),e.fillStyle=r,e.fillRect(4,18,152,24);let i=e.createLinearGradient(8,25.5,151,25.5);i.addColorStop(0,`rgba(255, 224, 156, 0.62)`),i.addColorStop(.38,`rgba(220, 140, 56, 0.28)`),i.addColorStop(1,`rgba(110, 54, 18, 0.12)`),e.fillStyle=i,e.fillRect(8,24.6,143,.95),e.fillStyle=`rgba(2, 1, 1, 0.85)`,e.fillRect(8,25.55,143,1),e.fillStyle=`rgba(180, 108, 42, 0.14)`,e.fillRect(48,37.7,56,.7),e.strokeStyle=`rgba(2, 1, 1, 0.92)`,e.lineWidth=.95,e.beginPath(),e.moveTo(52,18.5),e.lineTo(52,39.5),e.moveTo(96,19.2),e.lineTo(96,39.2),e.moveTo(101.8,19.2),e.lineTo(101.8,39.8),e.stroke(),e.strokeStyle=`rgba(245, 174, 86, 0.24)`,e.lineWidth=.55,e.beginPath(),e.moveTo(102.7,19.6),e.lineTo(102.7,36.5),e.stroke(),e.fillStyle=`#040201`,e.fillRect(85.5,22.8,6.2,1.8),e.fillStyle=`rgba(255, 228, 166, 0.80)`,e.fillRect(86,22.8,5.2,.65),e.fillStyle=`#120804`,e.fillRect(6.5,23.2,2.4,5.6),e.fillStyle=`rgba(255, 224, 154, 0.68)`,e.fillRect(6.5,23.6,1.1,4.4),e.fillStyle=`#240804`,e.fillRect(149.8,22.5,2.4,7.2),e.fillStyle=`rgba(220, 74, 30, 0.26)`,e.fillRect(150.2,23.2,1.3,2.4),e.restore(),e.save(),e.beginPath(),e.moveTo(57.2,17.8),e.lineTo(68.2,5.6),e.lineTo(95.5,5.6),e.lineTo(97.2,17.8),e.closePath(),e.clip();let a=e.createLinearGradient(58,5,96,18);a.addColorStop(0,`rgba(255, 206, 118, 0.48)`),a.addColorStop(.55,`rgba(196, 108, 36, 0.20)`),a.addColorStop(1,`rgba(42, 18, 6, 0.14)`),e.fillStyle=a,e.fillRect(56,4,44,15),e.strokeStyle=`#060201`,e.lineWidth=1.15,e.beginPath(),e.moveTo(64.5,17.8),e.lineTo(69.5,13.4),e.stroke(),e.beginPath(),e.ellipse(70.5,13.2,1.2,3,-.45,0,Math.PI*2),e.stroke(),e.fillStyle=`#060201`,e.beginPath(),e.moveTo(83.5,18),e.lineTo(86.2,10.6),e.quadraticCurveTo(88.2,9.6,91.5,10.2),e.lineTo(93.8,18),e.closePath(),e.fill(),e.fillRect(68.2,6.2,2.8,1.4),e.strokeStyle=`#080302`,e.lineWidth=1,e.beginPath(),e.moveTo(68.8,5.6),e.lineTo(66.2,17.8),e.stroke(),e.fillStyle=`rgba(255, 240, 198, 0.22)`,e.beginPath(),e.moveTo(73,5.6),e.lineTo(81,5.6),e.lineTo(75,17.8),e.lineTo(68,17.8),e.closePath(),e.fill(),e.restore(),e.strokeStyle=`#050201`,e.lineWidth=1.1,e.beginPath(),e.moveTo(57.2,17.8),e.lineTo(68.2,5.6),e.lineTo(95.5,5.6),e.lineTo(97.2,17.8),e.closePath(),e.stroke(),e.strokeStyle=`#120804`,e.lineWidth=.9,e.beginPath(),e.moveTo(61.5,18.2),e.lineTo(59.2,15.2),e.stroke(),e.fillStyle=`#070302`,e.fillRect(56.8,13.4,3.2,4.2),e.fillStyle=`rgba(255, 224, 150, 0.78)`,e.fillRect(56.8,13.4,.8,3.8),e.fillStyle=`#100804`,e.fillRect(2.6,33.2,4.8,5.2),e.fillStyle=`rgba(255, 236, 184, 0.92)`,e.fillRect(2.6,33.2,4.4,1.05),e.fillStyle=`#0d0603`,e.fillRect(150.5,34.8,5.2,4.8),e.fillStyle=`rgba(255, 206, 126, 0.56)`,e.fillRect(150.8,34.8,4.6,.9),ir(e,30,41.5,12.5),ir(e,123,41.5,12.5),e.save(),e.shadowColor=`rgba(255, 194, 86, 0.85)`,e.shadowBlur=1.6,e.strokeStyle=`rgba(255, 222, 138, 0.94)`,e.lineWidth=1.2,e.lineCap=`round`,e.lineJoin=`round`,e.beginPath(),e.moveTo(9,19.6),e.lineTo(53,18.2),e.lineTo(67,4.2),e.bezierCurveTo(69.2,2.2,72.2,1.8,76.5,1.8),e.lineTo(96.5,1.8),e.bezierCurveTo(99.5,1.8,101.4,3.4,101.8,6.4),e.lineTo(102.5,19.2),e.lineTo(149,19.4),e.stroke(),e.restore(),e.strokeStyle=`rgba(255, 248, 218, 0.88)`,e.lineWidth=.65,e.beginPath(),e.moveTo(10,19.6),e.lineTo(53,18.2),e.lineTo(67,4.2),e.bezierCurveTo(69.2,2.2,72.2,1.8,76.5,1.8),e.lineTo(96.5,1.8),e.stroke(),e.strokeStyle=`rgba(255, 206, 118, 0.76)`,e.lineWidth=1.25,e.beginPath(),e.moveTo(14.5,34.5),e.bezierCurveTo(17,28,23,25.6,30,25.6),e.bezierCurveTo(37,25.6,43,28,45.5,34.5),e.moveTo(107.5,34.5),e.bezierCurveTo(110,28,116,25.6,123,25.6),e.bezierCurveTo(130,25.6,136,28,138.5,34.5),e.stroke()}function or(e,t,n,r,i,a){let o=document.createElement(`canvas`),s=e+n*2,c=t+r*2;o.width=Math.max(1,Math.ceil(s*i)),o.height=Math.max(1,Math.ceil(c*i));let l=o.getContext(`2d`);return l&&(l.setTransform(i,0,0,i,n*i,r*i),a(l)),{canvas:o,totalW:s,totalH:c,padX:n,padY:r}}function sr({pointerRef:e,quality:t}){let n=I.useRef(null);return I.useEffect(()=>{let r=n.current;if(!r)return;let i=r.getContext(`2d`,{alpha:!0});if(!i)return;let a=t.tier===`mobile`,o=t.isPortrait,s=t.prefersReducedMotion,c=0,l=0,u=1,d={scale:1,offsetX:0,vbX:0},f=null,p=null,m=null,h=()=>{c=window.innerWidth,l=window.innerHeight,u=Math.min(window.devicePixelRatio||1,a?1.8:2),r.width=Math.max(1,Math.floor(c*u));let e=Math.floor(l*.42),t=l-e;r.style.top=e+`px`,r.height=Math.max(1,Math.ceil(t*u)),r.style.width=`${c}px`,r.style.height=`${t}px`,i.setTransform(u,0,0,u,0,-e*u);let n=o?590:0,s=o?820:1600,h=c*1.08,g=-c*.04,_=l*(c<=768?.3:.38),v=Math.min(h/s,_/340);d={scale:v,offsetX:g+(h-s*v)*.5,vbX:n};let y=Math.max(1.2,Math.min(4.2,v*u*1.15));f=or(80,170,38,26,y,e=>{e.translate(22,16),function(e){let t=e.createRadialGradient(0,144,3,0,144,24);t.addColorStop(0,`rgba(2, 1, 1, 0.90)`),t.addColorStop(.65,`rgba(4, 2, 1, 0.48)`),t.addColorStop(1,`rgba(4, 2, 1, 0)`),e.fillStyle=t,e.beginPath(),e.ellipse(0,144,24,3.6,0,0,Math.PI*2),e.fill();let n=[{y:144,halfW:15.2},{y:121,halfW:13},{y:95,halfW:10.8},{y:69,halfW:8.6},{y:45,halfW:6.5},{y:24,halfW:4.7},{y:7,halfW:3.3}];e.strokeStyle=`#120905`,e.lineCap=`round`,e.lineWidth=1.15,e.beginPath(),e.moveTo(-7.2,144),e.lineTo(-1.6,7),e.moveTo(7.2,144),e.lineTo(1.6,7),e.stroke(),e.strokeStyle=`rgba(18, 9, 5, 0.72)`,e.lineWidth=.7;for(let t=0;t<n.length-1;t++){let r=n[t],i=n[t+1];e.beginPath(),e.moveTo(-r.halfW*.47,r.y),e.lineTo(i.halfW*.47,i.y),e.moveTo(r.halfW*.47,r.y),e.lineTo(-i.halfW*.47,i.y),e.stroke()}e.strokeStyle=`#170b06`,e.lineWidth=1.3,e.beginPath(),e.moveTo(0,144),e.lineTo(0,4),e.stroke(),e.strokeStyle=`rgba(245, 176, 86, 0.25)`,e.lineWidth=.5,e.beginPath(),e.moveTo(-.5,140),e.lineTo(-.5,8),e.stroke();for(let t=0;t<n.length-1;t++){let r=n[t],i=n[t+1];e.strokeStyle=`#1a0d07`,e.lineWidth=1.15,e.beginPath(),e.moveTo(-r.halfW,r.y),e.lineTo(r.halfW,r.y),e.stroke(),e.strokeStyle=`rgba(245, 174, 82, 0.24)`,e.lineWidth=.5,e.beginPath(),e.moveTo(-r.halfW+.5,r.y-.5),e.lineTo(r.halfW-.5,r.y-.5),e.stroke(),e.strokeStyle=`#160b06`,e.lineWidth=.92,e.beginPath(),e.moveTo(-r.halfW,r.y),e.lineTo(i.halfW,i.y),e.moveTo(r.halfW,r.y),e.lineTo(-i.halfW,i.y),e.stroke(),e.fillStyle=`#201008`,e.fillRect(-r.halfW-1.2,r.y-1.3,2.4,2.6),e.fillRect(r.halfW-1.2,r.y-1.3,2.4,2.6)}e.strokeStyle=`#1b0d07`,e.lineWidth=.7;for(let t=136;t>=16;t-=6.5){let n=(144-t)/137,r=-(15.2*(1-n)+3.3*n);e.beginPath(),e.moveTo(r+1,t),e.lineTo(r+4.8,t),e.stroke()}e.strokeStyle=`#140a06`,e.lineWidth=2.2,e.beginPath(),e.moveTo(-15.2,144),e.lineTo(-3.3,6.5),e.moveTo(15.2,144),e.lineTo(3.3,6.5),e.stroke(),e.save(),e.shadowColor=`rgba(255, 198, 96, 0.72)`,e.shadowBlur=1.2,e.strokeStyle=`rgba(255, 228, 154, 0.88)`,e.lineWidth=.8,e.beginPath(),e.moveTo(-15.8,142),e.lineTo(-3.8,6.5),e.stroke(),e.restore(),e.strokeStyle=`rgba(232, 152, 68, 0.16)`,e.lineWidth=.55,e.beginPath(),e.moveTo(14.5,142),e.lineTo(2.8,7.5),e.stroke(),e.fillStyle=`#1b0d07`,e.fillRect(-7.5,10.5,15,2.4),e.fillStyle=`rgba(255, 202, 118, 0.44)`,e.fillRect(-7.5,10.2,15,.7),e.fillStyle=`#150a05`,e.fillRect(-3.6,-2.5,8.8,7.5),e.fillStyle=`rgba(255, 206, 122, 0.45)`,e.fillRect(-3.6,-2.5,8.2,1),e.strokeStyle=`#190c06`,e.lineWidth=1.6,e.beginPath(),e.moveTo(4,-.5),e.lineTo(28,-2.4),e.stroke(),e.strokeStyle=`#140a05`,e.lineWidth=.9,e.beginPath(),e.moveTo(4,2.8),e.lineTo(22,-.2),e.stroke();let r=e.createLinearGradient(20,-8,34,4);r.addColorStop(0,`#361b0c`),r.addColorStop(.55,`#1b0d07`),r.addColorStop(1,`#0e0604`),e.fillStyle=r,e.beginPath(),e.moveTo(19.5,-5.8),e.lineTo(34.5,-8.5),e.lineTo(33.2,4.4),e.lineTo(19.5,2),e.closePath(),e.fill(),e.strokeStyle=`rgba(7, 3, 2, 0.7)`,e.lineWidth=.7,e.beginPath(),e.moveTo(20,-2.2),e.lineTo(33.8,-3.5),e.moveTo(20,.4),e.lineTo(33.4,.8),e.stroke(),e.strokeStyle=`rgba(255, 212, 134, 0.64)`,e.lineWidth=.95,e.beginPath(),e.moveTo(19.5,-5.8),e.lineTo(34.5,-8.5),e.stroke()}(e)}),p=or(320,212,34,24,y,rr),m=or(162,60,22,18,y,ar)},g=()=>{h(),s&&(cancelAnimationFrame(_),_=requestAnimationFrame(y))};h(),window.addEventListener(`resize`,g);let _=0,v=performance.now(),y=t=>{let n=s?0:(t-v)*.001,r=e?.current?.x||0,a=e?.current?.y||0;i.clearRect(0,0,c,l);let{shoreY:o,horizonY:u}=sn(c,l,a),{scale:h,offsetX:g,vbX:b}=d,x=(e,t)=>g+(e-b)*h+r*t,S=e=>o-(340-e)*h,C=x(762,-16)-c*.05,w=o-(o-u)*.22,T=Math.max(c*.28,200),E=i.createRadialGradient(C,w,12,C,w,T);if(E.addColorStop(0,`rgba(255, 198, 108, 0.06)`),E.addColorStop(.45,`rgba(210, 118, 36, 0.02)`),E.addColorStop(1,`rgba(160, 74, 14, 0)`),i.fillStyle=E,i.fillRect(C-T,w-T,T*2,T*2),f){let e=x(992,-9),t=S(194),r=e-(f.padX+22)*h,a=t-(f.padY+16)*h;i.drawImage(f.canvas,r,a,f.totalW*h,f.totalH*h),i.save(),i.translate(e,t),i.scale(h,h);let o=s?.35:n*.28+Math.sin(n*.45)*.08;(function(e,t){e.save(),e.rotate(t),e.strokeStyle=`#180c06`,e.lineWidth=1.05;for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.beginPath(),e.moveTo(0,0),e.lineTo(Math.cos(n)*23.2,Math.sin(n)*23.2),e.stroke()}for(let n=0;n<16;n++){let r=n/16*Math.PI*2,i=r+t,a=Math.max(0,Math.cos(i+2.35)),o=a**6.2,s=Math.round(9+a*18+o*155),c=Math.round(5+a*9+o*98),l=Math.round(3+a*3+o*40);e.save(),e.rotate(r),e.fillStyle=`rgb(${s},${c},${l})`,e.beginPath(),e.moveTo(-.9,-6.2),e.lineTo(1.5,-6.2),e.lineTo(2.7,-23.2+.6),e.lineTo(-1.5,-23.2+.6),e.closePath(),e.fill(),o>.04&&(e.strokeStyle=`rgba(255, 224, 146, ${(.14+o*.8).toFixed(3)})`,e.lineWidth=.55,e.beginPath(),e.moveTo(-.9,-6.2),e.lineTo(-1.5,-23.2+.6),e.stroke()),e.restore()}e.strokeStyle=`#0e0704`,e.lineWidth=1.45,e.beginPath(),e.arc(0,0,23.2,0,Math.PI*2),e.stroke(),e.strokeStyle=`#110804`,e.lineWidth=.95,e.beginPath(),e.arc(0,0,12.2,0,Math.PI*2),e.stroke(),e.save(),e.rotate(-t),e.strokeStyle=`rgba(255, 222, 138, 0.72)`,e.lineWidth=.75,e.beginPath(),e.arc(0,0,23.5,Math.PI*.74,Math.PI*1.38),e.stroke(),e.restore(),e.fillStyle=`#130905`,e.beginPath(),e.arc(0,0,3.6,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(255, 216, 138, 0.78)`,e.beginPath(),e.arc(-.9,-.9,1.35,0,Math.PI*2),e.fill(),e.restore()})(i,o),i.restore()}let D=x(1042,-13),O=S(138);if(!s){let e=D+159*h,t=O+10*h;i.save();for(let r=0;r<7;r++){let a=(n*.12+r/7)%1,o=a*54*h,s=(a**1.35*46+Math.sin(n*.8+r*1.4)*5)*h,c=(3.5+a*15.5)*h,l=Math.sin(a*Math.PI)*.075;if(l<.005)continue;let u=i.createRadialGradient(e+s,t-o,c*.1,e+s,t-o,c);u.addColorStop(0,`rgba(255, 206, 134, ${l.toFixed(3)})`),u.addColorStop(.55,`rgba(120, 68, 28, ${(l*.42).toFixed(3)})`),u.addColorStop(1,`rgba(60, 28, 12, 0)`),i.fillStyle=u,i.beginPath(),i.arc(e+s,t-o,c,0,Math.PI*2),i.fill()}i.restore()}if(p){let e=D-p.padX*h,t=O-p.padY*h;i.drawImage(p.canvas,e,t,p.totalW*h,p.totalH*h);let r=s?1:.9+.07*Math.sin(n*1.65)+.03*Math.sin(n*4.3+1.1);i.save(),i.globalCompositeOperation=`screen`;let a=D+94*h,o=O+160*h,c=52*h,l=i.createRadialGradient(a,o,4*h,a,o,c);l.addColorStop(0,`rgba(255, 194, 92, ${(.14*r).toFixed(3)})`),l.addColorStop(.55,`rgba(218, 108, 28, ${(.045*r).toFixed(3)})`),l.addColorStop(1,`rgba(0, 0, 0, 0)`),i.fillStyle=l,i.fillRect(a-c,o-c,c*2,c*2);let u=D+208*h,d=O+168*h,f=34*h,m=i.createRadialGradient(u,d,3*h,u,d,f);m.addColorStop(0,`rgba(255, 88, 28, ${(.18*r).toFixed(3)})`),m.addColorStop(.55,`rgba(175, 36, 10, ${(.06*r).toFixed(3)})`),m.addColorStop(1,`rgba(0, 0, 0, 0)`),i.fillStyle=m,i.fillRect(u-f,d-f,f*2,f*2),i.restore()}if(m){let e=x(684,-16),t=S(286),n=e-m.padX*h,r=t-m.padY*h;i.drawImage(m.canvas,n,r,m.totalW*h,m.totalH*h)}s||(_=requestAnimationFrame(y))};return _=requestAnimationFrame(y),()=>{cancelAnimationFrame(_),window.removeEventListener(`resize`,g)}},[e,t.isPortrait,t.prefersReducedMotion,t.tier]),U.jsx(`canvas`,{ref:n,className:`horizon-midground-canvas`,"aria-hidden":`true`})}function cr(e=51923){let t=e;return()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}function lr(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296}function ur(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=lr(n,r),l=lr(n+1,r),u=lr(n,r+1),d=lr(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}function dr(e,t){let n=0,r=.5,i=e,a=t;for(let e=0;e<4;e++){n+=r*ur(i,a);let e=i*1.62+a*1.24+11.7,t=-i*1.24+a*1.62+7.3;i=e,a=t,r*=.5}return n}function ei(e,t){let n=ur(e*1.9,t*1.9),r=ur(e*4.3+5.1,t*4.3+2.7),i=1-Math.abs(n*2-1);return i*i*.68+r*.32}function ti(e,t,n,r,i,a,o,s){let c=6+Math.floor(s()*4),l=[];for(let e=0;e<c;e++){let t=e/c*Math.PI*2+(s()-.5)*.25,n=.76+s()*.34;l.push({x:Math.cos(t)*r*n,y:Math.sin(t)*i*n})}e.save(),e.translate(t,n),e.rotate(a),e.fillStyle=`rgba(2, 1, 1, 0.74)`,e.beginPath(),e.ellipse(r*.35,i*.52,r*1.25,i*.85,.08,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(3, 1, 1, 0.88)`,e.beginPath(),e.ellipse(0,i*.22,r*1.08,i*.92,0,0,Math.PI*2),e.fill();let u=s(),d,f;u<.4?(d=`rgb(${Math.round(52+o*52)},${Math.round(31+o*30)},${Math.round(17+o*14)})`,f=`#0d0604`):u<.75?(d=`rgb(${Math.round(38+o*36)},${Math.round(24+o*22)},${Math.round(15+o*12)})`,f=`#080403`):(d=`rgb(${Math.round(28+o*28)},${Math.round(20+o*18)},${Math.round(16+o*11)})`,f=`#060302`);let p=e.createLinearGradient(-r*.5,-i,r*.4,i);p.addColorStop(0,d),p.addColorStop(.55,`#170b06`),p.addColorStop(1,f),e.fillStyle=p,e.beginPath();for(let t=0;t<l.length;t++){let n=l[t];t===0?e.moveTo(n.x,n.y):e.lineTo(n.x,n.y)}if(e.closePath(),e.fill(),o>.14){e.strokeStyle=`rgba(255, 206, 126, ${(.22+o*.5).toFixed(3)})`,e.lineWidth=Math.max(.55,Math.min(1.3,i*.34)),e.beginPath();let t=Math.floor(c*.52),n=Math.floor(c*.96);for(let r=t;r<=n;r++){let n=l[r%c];r===t?e.moveTo(n.x,n.y):e.lineTo(n.x,n.y)}e.stroke()}e.fillStyle=`rgba(14, 7, 4, 0.55)`,e.beginPath(),e.ellipse(0,i*.72,r*.85,i*.34,0,0,Math.PI*2),e.fill(),e.restore()}function ni(e,t,n,r,i,a,o,s){let c=[{x:t,y:n}],l=t,u=n;for(let e=1;e<=5;e++){let e=r/5;l+=a*e*(.75+s()*.5),u+=(s()-.35)*e*.42,c.push({x:l,y:u})}e.save(),e.lineCap=`round`,e.lineJoin=`round`,e.strokeStyle=`rgba(2, 1, 1, 0.82)`,e.lineWidth=i*1.45,e.beginPath(),e.moveTo(c[0].x+.8,c[0].y+i*.65);for(let t=1;t<c.length;t++)e.lineTo(c[t].x+.8,c[t].y+i*.65);e.stroke();for(let t=0;t<c.length-1;t++){let n=i*(1-t/(c.length-1)*.62),l=c[t],u=c[t+1];if(e.strokeStyle=`rgb(${Math.round(32+o*26)},${Math.round(17+o*14)},${Math.round(9+o*6)})`,e.lineWidth=n,e.beginPath(),e.moveTo(l.x,l.y),e.lineTo(u.x,u.y),e.stroke(),o>.12&&(e.strokeStyle=`rgba(248, 178, 88, ${(.18+o*.38).toFixed(3)})`,e.lineWidth=Math.max(.45,n*.34),e.beginPath(),e.moveTo(l.x,l.y-n*.32),e.lineTo(u.x,u.y-n*.32),e.stroke()),t===2&&s()<.72){let t=l.x+r*.24*a,i=l.y+(s()<.5?1:-1)*(4+s()*5);e.strokeStyle=`#180c06`,e.lineWidth=Math.max(.7,n*.48),e.beginPath(),e.moveTo(l.x,l.y),e.quadraticCurveTo((l.x+t)*.5,l.y+1.5,t,i),e.stroke()}}e.restore()}function ri(e,t,n,r,i,a){let o=a();if(e.save(),e.translate(t,n),e.rotate((a()-.5)*Math.PI*.85),o<.62){let t=(5+a()*9)*r,n=(a()-.5)*2.4*r;e.strokeStyle=`rgba(2, 1, 1, 0.62)`,e.lineWidth=Math.max(.7,1.05*r),e.beginPath(),e.moveTo(-t*.5,.9),e.quadraticCurveTo(0,n+.9,t*.5,.9),e.stroke(),e.strokeStyle=`rgba(${Math.round(78+i*115)},${Math.round(44+i*66)},${Math.round(16+i*26)},${(.55+i*.35).toFixed(3)})`,e.lineWidth=Math.max(.55,.78*r),e.beginPath(),e.moveTo(-t*.5,0),e.quadraticCurveTo(0,n,t*.5,0),e.stroke()}else if(o<.86){let t=(2.2+a()*3)*r,n=(1+a()*1.4)*r;e.fillStyle=`rgba(2, 1, 1, 0.68)`,e.beginPath(),e.ellipse(.5,.8,t*1.05,n*.9,0,0,Math.PI*2),e.fill(),e.fillStyle=`rgb(${Math.round(44+i*42)},${Math.round(22+i*22)},${Math.round(10+i*9)})`,e.beginPath(),e.ellipse(0,0,t,n,0,0,Math.PI*2),e.fill(),i>.2&&(e.strokeStyle=`rgba(248, 178, 86, ${(i*.38).toFixed(3)})`,e.lineWidth=.5,e.beginPath(),e.arc(0,0,t*.7,-Math.PI*.85,-Math.PI*.15),e.stroke())}else{let t=(6+a()*8)*r;e.strokeStyle=`rgba(2, 1, 1, 0.72)`,e.lineWidth=Math.max(.9,1.3*r),e.beginPath(),e.moveTo(-t*.5,.9),e.lineTo(t*.5,.9),e.stroke(),e.strokeStyle=`rgb(${Math.round(36+i*28)},${Math.round(19+i*14)},${Math.round(10+i*7)})`,e.lineWidth=Math.max(.75,1.05*r),e.beginPath(),e.moveTo(-t*.5,0),e.lineTo(t*.5,0),e.moveTo(t*.1,0),e.lineTo(t*.35,-2.5*r),e.stroke()}e.restore()}function ii({width:e,fieldH:t,padX:n,padTop:r,terrainRidge:i,isPortrait:a,isLowTier:o}){let s=Math.ceil(e+n*2),c=Math.ceil(t+r+8),l=o?.85:1,u=Math.max(2,Math.floor(s*l)),d=Math.max(2,Math.floor(c*l)),f=document.createElement(`canvas`);f.width=u,f.height=d;let p=f.getContext(`2d`);if(!p)return{canvas:f,totalW:s,totalH:c,padX:n,padTop:r};let m=t=>{let a=Math.max(0,Math.min(1,(t-n+16)/(e+32)))*(i.length-1),o=Math.floor(a),s=Math.min(i.length-1,o+1),c=a-o,l=i[o].dy*(1-c)+i[s].dy*c;return r+1.5+l},h=p.createImageData(u,d),g=h.data,_=n+e*(a?.36:.35),v=new Float32Array(u);for(let e=0;e<u;e++)v[e]=m(e/l)*l;let y=1/Math.max(1,t),b=1/Math.max(1,e);for(let t=0;t<d;t++){let i=(t/l-r)*y,a=Math.max(0,Math.min(1.15,i)),o=1/(.14+a*.86),s=o*5.2,c=1-a*.56,d=.45+a*.95;for(let r=0;r<u;r++){let i=v[r],f=t-i;if(f<-1)continue;let p=f<1?Math.max(0,Math.min(1,(f+1)*.5)):1,m=r/l,h=(m-n-e*.5)*b*o*10.5,y=dr(h*.42+3.1,s*.55+1.4),x=ei(h*1.45,s*1.65),S=lr(r+Math.imul(t,17),t-Math.imul(r,13)),C=y*.56+x*.34+S*.1,w=.085,T=dr((h+w)*.42+3.1,s*.55+1.4)*.56+ei((h+w)*1.45,s*1.65)*.34,E=dr(h*.42+3.1,(s+w)*.55+1.4)*.56+ei(h*1.45,(s+w)*1.65)*.34,D=2.65*d,O=(C-T)*D,k=(C-E)*D*1.35,A=1/Math.sqrt(O*O+1+k*k);O*=A;let j=+A;k*=A;let M=ur(h*.32+19.4,s*.38+8.2),N=Math.max(0,1-a*5.2)*.42,P=Math.max(0,Math.min(1,(M-.38)*1.55+(.52-y)*.7+N)),F=(m-_)/(e*.52),I=Math.max(.035,Math.exp(-F*F*1.65)),L=-F*.68,R=1/Math.sqrt(L*L+.0576+.94*.94),z=Math.max(0,O*L*R+j*.24*R+k*.94*R),B=.1+.9*Math.max(0,Math.min(1,(C-.2)/.68))**1.65,V=Math.max(0,k)**1.85*(.28+.72*I),H=f<4*l?Math.exp(-Math.max(0,f)/(1.5*l)):0,U=46+y*24+x*16,W=23+y*12+x*8,G=10+y*5+x*3,K=13+y*7,q=6+y*4,ee=3+y*2,te=U*(1-P)+K*P,ne=W*(1-P)+q*P,re=G*(1-P)+ee*P,J=.72+S*.56,Y=(.075+z**1.35*1.05*I+V*.62)*B*c*J,X=te*Y,ie=ne*Y,ae=re*Y,oe=(V*.68+H*.85)*I*c*B;if(X+=oe*142,ie+=oe*76,ae+=oe*22,P>.48&&z>.42){let e=(P-.48)*z**6.5*I*c*.72;X+=e*168,ie+=e*98,ae+=e*34}if(S>.978&&z>.36&&B>.48){let e=(S-.978)/.022*I*c*.95;X+=e*215,ie+=e*148,ae+=e*62}let Z=1-Math.max(0,(a-.44)/.56)*.72,Q=(t*u+r)*4;g[Q]=Math.max(0,Math.min(255,Math.round(X*Z))),g[Q+1]=Math.max(0,Math.min(255,Math.round(ie*Z))),g[Q+2]=Math.max(0,Math.min(255,Math.round(ae*Z))),g[Q+3]=Math.round(p*255)}}p.putImageData(h,0,0),p.save(),p.scale(l,l),p.beginPath(),p.moveTo(0,c);for(let t=0;t<i.length;t++){let a=i[t],o=n-16+a.u*(e+32),s=r+1.5+a.dy;p.lineTo(o,s)}p.lineTo(s,c),p.closePath(),p.clip();let x=cr(84217),S=Math.max(.75,Math.min(1.35,e/1440)),C=(t,n)=>{let r=(t-_)/(e*.64);return Math.max(.14,Math.exp(-r*r*1.28))*(1-n*.52)},w=Math.round((o?24:52)*S);for(let e=0;e<w;e++){let e=x()**1.15*.88,r=n*.3+x()*(s-n*.6),i=m(r)+4+e*t,a=.55+e*1.25,o=(12+x()*28)*a,c=(2.5+x()*6.5)*a,l=p.createRadialGradient(r,i,1,r,i,o);l.addColorStop(0,`rgba(3, 1, 1, 0.42)`),l.addColorStop(1,`rgba(3, 1, 1, 0)`),p.fillStyle=l,p.beginPath(),p.ellipse(r,i,o,c,(x()-.5)*.2,0,Math.PI*2),p.fill()}let T=Math.round((o?9:18)*S);for(let e=0;e<T;e++){let e=.03+x()**1.4*.52,r=n*.4+x()*(s-n*.8),i=m(r)+4+e*t,a=.6+e*1.15;ni(p,r,i,(20+x()*34)*a,(1.5+x()*2.1)*a,x()<.5?1:-1,C(r,e),x)}let E=Math.round((o?70:145)*S),D=[];for(let e=0;e<E;e++){let e=x()**1.18*.86,t=x()<.16,r=.48+e*1.25,i=(t?3.2+x()*4.4:1.1+x()*2.4)*r,a=i*(.42+x()*.26);D.push({row:e,x:n*.25+x()*(s-n*.5),rx:i,ry:a,rot:(x()-.5)*.45})}D.sort((e,t)=>e.row-t.row);for(let e=0;e<D.length;e++){let n=D[e],r=m(n.x)+3+n.row*t,i=C(n.x,n.row);ti(p,n.x,r,n.rx,n.ry,n.rot,i,x)}let O=Math.round((o?65:135)*S);for(let e=0;e<O;e++){let e=x()**1.1*.88,r=n*.25+x()*(s-n*.5);ri(p,r,m(r)+3+e*t,.55+e*1.1,C(r,e),x)}return p.restore(),{canvas:f,totalW:s,totalH:c,padX:n,padTop:r}}var ai=[`#030201`,`#060302`,`#0a0503`,`#100804`,`#160b05`,`#1e0f07`,`#281409`,`#331a0b`,`#40210e`,`#4f2a12`],oi=[`#040302`,`#080603`,`#0f0a05`,`#171007`,`#22170a`,`#2f200e`],si=[`rgba(182, 86, 20, 0.36)`,`rgba(218, 114, 30, 0.50)`,`rgba(244, 148, 42, 0.66)`,`rgba(255, 184, 64, 0.78)`,`rgba(255, 214, 108, 0.88)`,`rgba(255, 240, 174, 0.96)`];function ci(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function li({pointerRef:e,quality:t}){let n=I.useRef(null);return I.useEffect(()=>{let r=n.current;if(!r)return;let i=r.getContext(`2d`,{alpha:!0});if(!i)return;let a=t.tier===`mobile`,o=t.prefersReducedMotion,s=0,c=0,l=1,u=[],d=[],f=[],p=null,m=[],h=[],g=ai.map(()=>[]),_=oi.map(()=>[]),v=si.map(()=>[]),y=[],b=[],x=()=>{let e=918273,n=()=>((e=e*16807%0x7fffffff)-1)/0x7ffffffe,r=Math.max(.72,Math.min(1.38,s/1440));h=[];for(let e=0;e<=64;e++){let t=e/64,r=Math.sin(t*19+.6)*1.4+Math.sin(t*43+2.1)*.75+(n()-.5)*1.1;h.push({u:t,dy:r})}let{shoreY:i}=sn(s,c,0),o=Math.max(80,c-i+24);p=ii({width:s,fieldH:o,padX:36,padTop:10,terrainRidge:h,isPortrait:t.isPortrait,isLowTier:a});let l=a?[540,560,500,240]:[1080,1140,1020,480];u=[{count:Math.round(l[0]*r),yMin:-.015,yMax:.16,hMin:.075,hMax:.16,lineWidth:1,tipWidth:.68,parallax:11,flexMin:.45,flexMax:.85,rimBoost:1.24},{count:Math.round(l[1]*r),yMin:.1,yMax:.48,hMin:.1,hMax:.23,lineWidth:1.32,tipWidth:.84,parallax:18,flexMin:.6,flexMax:1.08,rimBoost:1.08},{count:Math.round(l[2]*r),yMin:.38,yMax:.86,hMin:.13,hMax:.28,lineWidth:1.78,tipWidth:1.02,parallax:28,flexMin:.74,flexMax:1.26,rimBoost:.88},{count:Math.round(l[3]*r),yMin:.74,yMax:1.12,hMin:.18,hMax:.36,lineWidth:2.55,tipWidth:1.25,parallax:42,flexMin:.88,flexMax:1.42,rimBoost:.66}].map(e=>{let t=[];for(let r=0;r<e.count;r++){let i=(r+n()*.92)/e.count,a=-.05+(i+(Math.sin(i*48)*.0045+(n()-.5)*.008))*1.1,o=e.yMin+n()*(e.yMax-e.yMin),s=n()<.15?1.26:n()<.22?.76:1,c=(e.hMin+n()*(e.hMax-e.hMin))*s,l=(n()-.4)*.62,u=(n()-.5)*.42,d=n()*Math.PI*2,f=1.35+n()*2.1,p=e.flexMin+n()*(e.flexMax-e.flexMin),m=n(),h=n()<.26;t.push({baseXNorm:a,depthRow:o,heightFrac:c,lean:l,curve:u,phase:d,freq:f,flex:p,warmTint:m,isOlive:h})}return t.sort((e,t)=>e.depthRow-t.depthRow),{...e,blades:t}}),d=[];let g=Math.round((a?48:96)*r);for(let e=0;e<g;e++){let e=.06+n()**.85*.82;d.push({baseXNorm:-.03+n()*1.06,depthRow:e,heightFrac:(.16+e*.16)*(.85+n()*.4),lean:(n()-.38)*.55,phase:n()*Math.PI*2,freq:1.05+n()*.9,flex:.95+n()*.55,plumeLen:7+e*10+n()*6,plumeW:1.4+e*1.4+n()*.9,parallax:14+e*24})}d.sort((e,t)=>e.depthRow-t.depthRow),f=[];let _=Math.round((a?28:58)*r);for(let e=0;e<_;e++){let e=.08+n()*.86,t=3+Math.floor(n()*4),r=[];for(let e=0;e<t;e++)r.push({angle:-1.1+e/Math.max(1,t-1)*2.2+(n()-.5)*.35,len:.65+n()*.55,width:1.4+n()*1.8});f.push({baseXNorm:-.02+n()*1.04,depthRow:e,size:(7+e*12)*(.8+n()*.5),kind:n()<.52?`rosette`:`branched`,phase:n()*Math.PI*2,freq:1.2+n()*1.1,parallax:13+e*26,leaves:r})}f.sort((e,t)=>e.depthRow-t.depthRow),m=[];let v=a?18:36;for(let e=0;e<v;e++)m.push({xNorm:n(),yFrac:-.35+n()*1.15,radius:.85+n()*1.75,driftX:.008+n()*.018,bobAmp:4+n()*10,phase:n()*Math.PI*2,twinkleFreq:.8+n()*1.8,parallax:20+n()*28})},S=()=>{s=window.innerWidth,c=window.innerHeight,l=Math.min(window.devicePixelRatio||1,a?1.6:1.65),r.width=Math.max(1,Math.floor(s*l));let e=Math.floor(c*.6),t=c-e;r.style.top=e+`px`,r.height=Math.max(1,Math.ceil(t*l)),r.style.width=`${s}px`,r.style.height=`${t}px`,i.setTransform(l,0,0,l,0,-e*l),x(),o&&(T=requestAnimationFrame(D))},C,w=()=>{clearTimeout(C),C=setTimeout(S,110)};window.addEventListener(`resize`,w);let T=0,E=performance.now(),D=n=>{let r=o?0:(n-E)*.001,a=e?.current?.x||0,l=e?.current?.y||0;i.clearRect(0,0,s,c);let{shoreY:x}=sn(s,c,l),S=cn(s,c,t.isPortrait,a),C=c-x+12,w=s*(t.isPortrait?.36:.35)-a*10,O=Math.max(18,(S.truck.center-w)*.32),k=Math.max(26,(S.windmill.center-w)*.38),A=Math.max(42,(S.house.center-w)*.42),j=Math.max(26,S.scale*42),M=(e,t)=>{let n=0;if(t<.62){let r=O*.72*(t/.56),i=O*1.18*(t/.56),a=S.truck.left-3+r,o=S.truck.right+3+i,s=10+t*24,c=ci(a-s,a+s*.4,e)*(1-ci(o-s*.4,o+s,e))*(1-ci(.18,.6,t));n=Math.max(n,c*.85)}if(t<.96){let r=A*.72*(t/.92),i=A*1.18*(t/.92),a=S.house.left-6+r,o=S.house.right+12+i,s=14+t*34,c=ci(a-s,a+s*.4,e)*(1-ci(o-s*.4,o+s,e))*(1-ci(.42,.95,t));n=Math.max(n,c*.9)}if(t<.58){let r=S.windmill.center+k*.9*(t/.62),i=Math.abs(e-r);if(i<22){let e=(1-ci(4,22,i))*(1-ci(.2,.58,t));n=Math.max(n,e*.5)}}return n};p&&i.drawImage(p.canvas,-p.padX-a*11,x-p.padTop,p.totalW,p.totalH);let N=i.createLinearGradient(0,x,s,x);N.addColorStop(0,`rgba(160, 80, 22, 0.08)`),N.addColorStop(.36,`rgba(255, 212, 122, 0.58)`),N.addColorStop(.56,`rgba(225, 134, 44, 0.26)`),N.addColorStop(.8,`rgba(80, 34, 10, 0.05)`),N.addColorStop(1,`rgba(16, 6, 2, 0)`),i.strokeStyle=N,i.lineWidth=1.15,i.beginPath();for(let e=0;e<h.length;e++){let t=h[e],n=-16+t.u*(s+32)-a*11,r=x+1.5+t.dy;e===0?i.moveTo(n,r):i.lineTo(n,r)}i.stroke();let P=i.createRadialGradient(w+s*.03,x+C*.05,8,w+s*.03,x+C*.08,s*.38);P.addColorStop(0,`rgba(232, 146, 52, 0.13)`),P.addColorStop(.45,`rgba(128, 62, 16, 0.045)`),P.addColorStop(1,`rgba(8, 3, 2, 0)`),i.fillStyle=P,i.fillRect(0,x+1,s,C);let F=(e,t,n,r,a)=>{let o=x+1,s=x+C*n,c=i.createLinearGradient(0,o,0,s);c.addColorStop(0,`rgba(1, 0, 0, ${a})`),c.addColorStop(.62,`rgba(2, 1, 1, ${(a*.72).toFixed(3)})`),c.addColorStop(1,`rgba(2, 1, 1, 0)`),i.fillStyle=c,i.beginPath(),i.moveTo(e,o),i.lineTo(t,o),i.lineTo(t+r*1.18,s),i.lineTo(e+r*.72,s),i.closePath(),i.fill()};F(S.truck.left-4,S.truck.right+4,.64,O,.92),F(S.windmill.left-2,S.windmill.right+2,.68,k,.72),F(S.house.left-8,S.house.right+12,.96,A,.95);let I=(S.house.porchLeft+S.house.porchRight)*.5,L=Math.max(36,(S.house.porchRight-S.house.porchLeft)*.66),R=i.createRadialGradient(I,x+6,4,I,x+11,L);R.addColorStop(0,`rgba(255, 192, 88, 0.34)`),R.addColorStop(.45,`rgba(210, 108, 28, 0.12)`),R.addColorStop(1,`rgba(180, 82, 16, 0)`),i.fillStyle=R,i.fillRect(I-L,x,L*2,C*.38);let z=i.createRadialGradient(S.house.redDoorCenter,x+6,3,S.house.redDoorCenter,x+10,j*.85);z.addColorStop(0,`rgba(242, 74, 24, 0.32)`),z.addColorStop(.55,`rgba(168, 38, 10, 0.09)`),z.addColorStop(1,`rgba(120, 20, 6, 0)`),i.fillStyle=z,i.fillRect(S.house.redDoorCenter-j*.9,x,j*1.8,C*.34);let B=(e,t)=>{for(let n=0;n<f.length;n++){let o=f[n];if(o.depthRow<e||o.depthRow>=t)continue;let c=o.baseXNorm*s-a*o.parallax;if(c<-30||c>s+30)continue;let u=x+4+o.depthRow*C-l*(o.parallax*.15),d=M(c,o.depthRow),p=Math.abs(c-w)/(s*.56),m=.62+.38*Math.sin(o.baseXNorm*19+o.depthRow*8),h=Math.max(.03,Math.exp(-p*p*1.65))*(1-o.depthRow*.58)*(1-d)*m,g=Math.sin(o.baseXNorm*6.8-r*1.5+o.depthRow*2.2)*.24+Math.sin(r*o.freq+o.phase)*.08,_=Math.round(6+h*26),v=Math.round(4+h*14),y=Math.round(2+h*5);if(o.kind===`rosette`)for(let e=0;e<o.leaves.length;e++){let t=o.leaves[e],n=-Math.PI*.5+t.angle*.65+g,r=o.size*t.len,a=c+Math.cos(n)*r,s=u+Math.sin(n)*r,l=c+Math.cos(n-.22)*r*.55,d=u+Math.sin(n-.22)*r*.55;i.strokeStyle=`rgb(${_},${v},${y})`,i.lineWidth=t.width,i.beginPath(),i.moveTo(c,u),i.quadraticCurveTo(l,d,a,s),i.stroke(),h>.32&&(i.strokeStyle=`rgba(255, 198, 92, ${Math.min(.85,(h-.22)*1.15).toFixed(3)})`,i.lineWidth=Math.max(.45,t.width*.28),i.beginPath(),i.moveTo(l,d),i.lineTo(a,s),i.stroke())}else{let e=c+(g*14+2),t=u-o.size*1.15;i.strokeStyle=`rgb(${_+3},${v+1},${y})`,i.lineWidth=1,i.beginPath(),i.moveTo(c,u),i.quadraticCurveTo(c+g*5,u-o.size*.55,e,t);let n=c*.48+e*.52,r=u*.48+t*.52;i.moveTo(n,r),i.lineTo(n-o.size*.35+g*5,r-o.size*.32),i.moveTo(n,r+1.5),i.lineTo(n+o.size*.36+g*5,r-o.size*.26),i.stroke(),h>.3&&(i.fillStyle=`rgba(255, 214, 118, ${Math.min(.82,h*.95).toFixed(3)})`,i.beginPath(),i.arc(e,t,1.15,0,Math.PI*2),i.fill(),i.beginPath(),i.arc(n-o.size*.35+g*5,r-o.size*.32,.95,0,Math.PI*2),i.fill(),i.beginPath(),i.arc(n+o.size*.36+g*5,r-o.size*.26,.95,0,Math.PI*2),i.fill())}}},V=(e,t)=>{for(let n=0;n<d.length;n++){let o=d[n];if(o.depthRow<e||o.depthRow>=t)continue;let c=o.baseXNorm*s-a*o.parallax;if(c<-25||c>s+25)continue;let u=x+4+o.depthRow*C-l*(o.parallax*.15),f=Math.max(18,o.heightFrac*C),p=Math.sin(o.baseXNorm*7.4-r*1.55+o.depthRow*2.4)*.65,m=Math.sin(o.baseXNorm*14.8-r*2.45+1.2)*.24,h=Math.sin(r*o.freq+o.phase)*.16,g=(.16+(p+m)*.78+h)*o.flex,_=(o.lean+g*.64)*f,v=c+_,y=u-f+Math.min(f*.3,Math.abs(_)*.28),b=c+_*.38,S=u-f*.58,T=M(c,o.depthRow),E=Math.abs(c-w)/(s*.56),D=.68+.32*Math.sin(o.baseXNorm*16+o.depthRow*6),O=Math.max(.04,Math.exp(-E*E*1.6))*(1-o.depthRow*.44)*(1-T*.92)*D;i.strokeStyle=O>.42?`rgba(54, 26, 9, 0.92)`:`rgba(10, 5, 2, 0.96)`,i.lineWidth=.85+o.depthRow*.55,i.beginPath(),i.moveTo(c,u),i.quadraticCurveTo(b,S,v,y),i.stroke();let k=Math.atan2(y-S,v-b)+Math.PI*.5;i.save(),i.translate(v,y),i.rotate(k),i.fillStyle=O>.4?`rgba(38, 17, 6, 0.96)`:`rgba(9, 4, 2, 0.98)`,i.beginPath(),i.ellipse(0,0,o.plumeW,o.plumeLen*.5,0,0,Math.PI*2),i.fill(),O>.26&&(i.strokeStyle=`rgba(255, 214, 114, ${Math.min(.92,(O-.16)*1.18).toFixed(3)})`,i.lineWidth=Math.max(.6,o.plumeW*.46),i.beginPath(),i.ellipse(-o.plumeW*.18,-o.plumeLen*.05,o.plumeW*.98,o.plumeLen*.48,0,-Math.PI*.9,Math.PI*.15),i.stroke()),i.restore()}};i.lineCap=`round`;let H=ai.length-1,U=oi.length-1,W=si.length-1,G=[[-.1,.2],[.2,.5],[.5,.82],[.82,1.25]];for(let e=0;e<u.length;e++){let t=u[e],n=-a*t.parallax,o=-l*(t.parallax*.15),c=t.blades;for(let e=0;e<g.length;e++)g[e].length=0;for(let e=0;e<_.length;e++)_[e].length=0;for(let e=0;e<v.length;e++)v[e].length=0;y.length=0,b.length=0;for(let e=0;e<c.length;e++){let i=c[e],a=i.baseXNorm*s+n;if(a<-28||a>s+28)continue;let l=x+3+i.depthRow*C+o,u=Math.max(9,i.heightFrac*C),d=Math.sin(i.baseXNorm*7.8-r*1.65+i.depthRow*2.5)*.62,f=Math.sin(i.baseXNorm*16.5-r*2.75+1.4-i.depthRow*3.4)*.28,p=Math.sin(r*i.freq+i.phase)*.2,m=.62+.38*Math.sin(i.baseXNorm*3.2-r*.72),h=(.14+(d+f)*m+p)*i.flex,T=(i.lean+h*.56)*u,E=Math.min(u*.28,Math.abs(T)*.25),D=a+T,O=l-u+E,k=a+T*(.36+i.curve*.3),A=l-u*.55,N=Math.max(0,Math.min(1,i.depthRow)),P=M(a,N),F=Math.abs(a-w)/(s*.55),I=Math.max(.03,Math.exp(-F*F*1.72)),L=.64+.36*Math.sin(i.baseXNorm*22+N*9.5),R=.8+.2*Math.max(0,d),z=1-N*.62,B=Math.min(1,I*z*t.rimBoost*R*L*(1-P)),V=B*.72;if(i.isOlive){let e=Math.max(0,Math.min(U,Math.floor(V*U+.15)));_[e].push(a,l,k,A,D,O)}else{let e=Math.max(0,Math.min(H,Math.floor(V*H+.18)));g[e].push(a,l,k,A,D,O)}if(B>.28){let e=.43999999999999995,t=e*e*a+2*e*.56*k+.56*.56*D,n=e*e*l+2*e*.56*A+.56*.56*O,r=e*k+.56*D,o=e*A+.56*O,s=Math.min(1,(B-.24)*(1.12+i.warmTint*.26)),c=Math.max(0,Math.min(W,Math.floor(s*W)));v[c].push(t,n,r,o,D,O)}else if(N<.3){if(a>S.house.porchLeft-10&&a<S.house.porchRight+10){if(i.warmTint>.48){let e=.45999999999999996,t=e*e*a+2*e*.54*k+.2916*D,n=e*e*l+2*e*.54*A+.2916*O;y.push(t,n,e*k+.54*D,e*A+.54*O,D,O)}}else if(Math.abs(a-S.house.redDoorCenter)<j*.62&&i.warmTint>.52){let e=.45999999999999996,t=e*e*a+2*e*.54*k+.2916*D,n=e*e*l+2*e*.54*A+.2916*O;b.push(t,n,e*k+.54*D,e*A+.54*O,D,O)}}}i.lineWidth=t.lineWidth;for(let e=0;e<g.length;e++){let t=g[e];if(t.length!==0){i.strokeStyle=ai[e],i.beginPath();for(let e=0;e<t.length;e+=6)i.moveTo(t[e],t[e+1]),i.quadraticCurveTo(t[e+2],t[e+3],t[e+4],t[e+5]);i.stroke()}}for(let e=0;e<_.length;e++){let t=_[e];if(t.length!==0){i.strokeStyle=oi[e],i.beginPath();for(let e=0;e<t.length;e+=6)i.moveTo(t[e],t[e+1]),i.quadraticCurveTo(t[e+2],t[e+3],t[e+4],t[e+5]);i.stroke()}}i.lineWidth=t.tipWidth;for(let e=0;e<v.length;e++){let t=v[e];if(t.length!==0){i.strokeStyle=si[e],i.beginPath();for(let e=0;e<t.length;e+=6)i.moveTo(t[e],t[e+1]),i.quadraticCurveTo(t[e+2],t[e+3],t[e+4],t[e+5]);i.stroke()}}if(y.length>0){i.strokeStyle=`rgba(255, 186, 86, 0.42)`,i.beginPath();for(let e=0;e<y.length;e+=6)i.moveTo(y[e],y[e+1]),i.quadraticCurveTo(y[e+2],y[e+3],y[e+4],y[e+5]);i.stroke()}if(b.length>0){i.strokeStyle=`rgba(235, 74, 24, 0.38)`,i.beginPath();for(let e=0;e<b.length;e+=6)i.moveTo(b[e],b[e+1]),i.quadraticCurveTo(b[e+2],b[e+3],b[e+4],b[e+5]);i.stroke()}let[d,f]=G[e];B(d,f),V(d,f)}if(!o)for(let e=0;e<m.length;e++){let t=m[e],n=((t.xNorm+r*t.driftX)%1.08-.04)*s-a*t.parallax,o=x+t.yFrac*C+Math.sin(r*.7+t.phase)*t.bobAmp-l*6;if(o<x-C*.65||o>c-6)continue;let u=Math.abs(n-w)/(s*.62),d=Math.max(.18,Math.exp(-u*u*1.1))*(.35+.65*(.5+.5*Math.sin(r*t.twinkleFreq+t.phase)))*.42;if(d<.03)continue;let f=i.createRadialGradient(n,o,0,n,o,t.radius*2.6);f.addColorStop(0,`rgba(255, 232, 168, ${d.toFixed(3)})`),f.addColorStop(.45,`rgba(248, 168, 66, ${(d*.45).toFixed(3)})`),f.addColorStop(1,`rgba(220, 120, 32, 0)`),i.fillStyle=f,i.beginPath(),i.arc(n,o,t.radius*2.6,0,Math.PI*2),i.fill()}let K=i.createLinearGradient(0,c-C*.44,0,c);K.addColorStop(0,`rgba(3, 2, 2, 0)`),K.addColorStop(.62,`rgba(4, 2, 2, 0.50)`),K.addColorStop(1,`rgba(2, 1, 2, 0.88)`),i.fillStyle=K,i.fillRect(0,c-C*.44,s,C*.44),o||(T=requestAnimationFrame(D))};return S(),o||(T=requestAnimationFrame(D)),()=>{cancelAnimationFrame(T),clearTimeout(C),window.removeEventListener(`resize`,w)}},[e,t.isPortrait,t.prefersReducedMotion,t.tier]),U.jsx(`canvas`,{ref:n,className:`horizon-grass-canvas`,"aria-hidden":`true`})}function ui(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.warn(`Expanded water shader compile error:`,e.getShaderInfoLog(r)),e.deleteShader(r),null)):null}function di({pointerRef:e,quality:t,deepSpaceRef:n}){let r=I.useRef(null);return I.useEffect(()=>{let i=r.current;if(!i)return;let a=i.getContext(`webgl`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:`high-performance`});if(!a)return;let o=function(e,t,n){let r=ui(e,e.VERTEX_SHADER,t),i=ui(e,e.FRAGMENT_SHADER,n);if(!r||!i)return null;let a=e.createProgram();return a?(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),e.deleteShader(r),e.deleteShader(i),e.getProgramParameter(a,e.LINK_STATUS)?a:(console.warn(`Expanded water link error:`,e.getProgramInfoLog(a)),e.deleteProgram(a),null)):null}(a,`
  attribute vec2 aPos;
  uniform vec2 uBand;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    vUv.y = uBand.x + vUv.y * uBand.y;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`,`
  precision highp float;

  varying vec2 vUv;

  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uHorizonY;      // Top-down [0..1]
  uniform float uShoreY;        // Top-down [0..1]
  uniform vec2 uParallax;       // Smoothed pointer [-1..1]
  uniform float uIsPortrait;    // 1.0 on portrait, 0.0 on landscape
  uniform float uPanX;          // Horizontal pan offset in normalized screen space

  // Synchronized normalized [0..1] X bounds of scaled midground structures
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

  float windPatchNoise(vec2 p) {
    float n = vnoise(p) * 0.65;
    n += vnoise(p * 2.17 + vec2(7.3, 4.1)) * 0.35;
    return n;
  }

  vec3 wavePair(vec2 p, float k, float amp, vec2 d, vec2 e, float t,
                float phase, float footprint) {
    vec2 freq = k * vec2(1., 1.267);
    vec2 angle = vec2(dot(d, p), dot(e, p)) * freq
               - sqrt(9.81 * freq) * t + vec2(phase, phase * 5.3);
    vec2 sn = sin(angle);
    vec2 cs = cos(angle);
    vec2 visibility = 1. - smoothstep(vec2(.65), vec2(3.4), freq * footprint * abs(vec2(d.y, e.y)));
    vec2 weight = visibility * amp * vec2(1., .67);
    vec2 heights = weight * (sn + .16 * (sn * sn - .5));
    vec2 slope = weight * freq * cs * (1. + .32 * sn);
    return vec3(heights.x + heights.y, d * slope.x + e * slope.y);
  }

  vec3 swells(vec2 p, float t, float footprint) {
    return wavePair(p, .60, .056, vec2(.439, .898), vec2(-.831, .556), t, 1.73, footprint)
         + wavePair(p, 1.24, .027, vec2(-.3, -.954), vec2(.739, .674), t, 4.76, footprint)
         + wavePair(p, 2.40, .014, vec2(-.66, .751), vec2(.564, -.826), t, 2.95, footprint);
  }

  float traceWaterSurface(vec3 ro, vec3 rd, float t) {
    float y = max(-rd.y, .001);
    float dist = min(175., ro.y / y);
    float footprint = dist * dist / (uResolution.y * CAM_HEIGHT);
    float weight = (1. - smoothstep(32., 94., dist)) / y;
    if (weight > 0.) {
      float base = dist;
      for (int i = 0; i < 3; ++i) {
        float h = swells(ro.xz + dist * rd.xz, t, footprint).x;
        dist = mix(dist, base - h * weight, .72);
      }
    }
    return dist;
  }

  vec3 getWaterNormal(vec2 p, float dist, float t, float windGust, out float hCenter) {
    float footprint = dist * dist / (uResolution.y * CAM_HEIGHT);
    vec3 wave = swells(p, t, footprint);
    vec3 ripple = wavePair(p, 4.85, .0076, vec2(.83, -.558), vec2(-.413, .911), t, 5.4, footprint)
                + wavePair(p, 8.97, .0037, vec2(-.944, .33), vec2(.68, .733), t, 1.81, footprint)
                + wavePair(p, 16.7, .0017, vec2(.923, .384), vec2(-.802, .598), t, 3.4, footprint);
    wave += (.43 + .88 * windGust) * ripple;
    vec2 cap = vec2(p.x / pow(max(p.y, 1.), .36) * 4.9, log(max(p.y, 1.)) * 43.);
    cap += vec2(.37, .60) * sin(cap.y * .63 + cap.x * .8 + t * .82);
    vec2 a = cap * vec2(1.7, 1.) + vec2(-t * .8, t * 1.1);
    vec2 f = cap * vec2(4.2, 2.4) + vec2(t * 1.72, -t * 1.1);
    vec2 r1 = vec2(vnoise(a), vnoise(a + 31.32)) - .5;
    vec2 r2 = vec2(vnoise(f), vnoise(f + 65.12)) - .5;
    vec2 glint = vec2(gl_FragCoord.x * .264, gl_FragCoord.y * .78) + vec2(-t * .85, t * .98);
    vec2 micro = vec2(vnoise(glint), vnoise(glint + 71.6)) - .5;
    wave.yz += (r1 * .15 + r2 * .16 + micro * .14) * (.64 + .56 * windGust);
    hCenter = wave.x * 1.45 + r1.x * .044;
    vec2 grad = wave.yz * (1. - .48 * smoothstep(45., 165., dist));
    return normalize(vec3(-grad.x, 1., -grad.y));
  }

  vec3 acesFilmic(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }

  vec3 sampleGargantuaSky3D(vec3 R, float aspect) {
    float rz = max(R.z, 0.12);
    float az = R.x / rz;
    float el = max(R.y / rz, 0.0);

    float rx = 0.5 + (az / max(aspect, 0.5)) * 0.68;

    float beamCenter = mix(0.29, 0.34, uIsPortrait) - uParallax.x * 0.015 - uPanX * 0.04;
    float dBeam = (rx - beamCenter) / 0.16;
    float beamCore = exp(-dBeam * dBeam);

    float dBeamWide = (rx - (beamCenter + 0.06)) / 0.34;
    float beamWide = exp(-dBeamWide * dBeamWide);

    float archCenter = mix(0.45, 0.46, uIsPortrait) - uParallax.x * 0.012 - uPanX * 0.03;
    float dArch = (rx - archCenter) / 0.28;
    float archWash = exp(-dArch * dArch);

    vec2 bhCenter = vec2(mix(0.61, 0.63, uIsPortrait) - uPanX * 0.03, 0.28);
    vec2 dBH = (vec2(rx, el) - bhCenter) / vec2(0.24, 0.25);
    float bhDist = length(dBH);
    float bhShadow = 1.0 - smoothstep(0.45, 1.18, bhDist);
    float dRim = (bhDist - 1.04) / 0.22;
    float bhRim = exp(-dRim * dRim) * (1.0 - smoothstep(0.04, 0.30, el));

    float dRight = (rx - (0.74 - uPanX * 0.03)) / 0.18;
    float rightArch = exp(-dRight * dRight);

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

    col *= 1.0 - 0.42 * bhShadow * smoothstep(0.06, 0.26, el);
    return col;
  }

  void main() {
    float yTop = 1.0 - vUv.y;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    if (yTop < uHorizonY) {
      discard;
    }

    float waterBand = max(uShoreY - uHorizonY, 0.04);
    float dy = max(0.0008, yTop - uHorizonY);
    float vFrac = clamp((yTop - uHorizonY) / waterBand, 0.0, 1.25);

    vec3 ro = vec3(uParallax.x * 0.72 + uPanX * 6.5, CAM_HEIGHT, 0.0);
    vec3 rd = normalize(vec3((vUv.x - 0.5) * aspect * 1.05, -dy * 1.18, 1.32));

    float hitT = traceWaterSurface(ro, rd, uTime);
    vec3 hitP = ro + rd * hitT;
    float dist = hitT;

    float windGust = smoothstep(0.20, 0.82, windPatchNoise(hitP.xz * 0.075 + vec2(uTime * 0.082, -uTime * 0.038)));

    float hC = 0.0;
    vec3 N = getWaterNormal(hitP.xz, dist, uTime, windGust, hC);

    vec3 V = -rd;
    float NdotV = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = 0.028 + 0.972 * pow(max(1.0 - NdotV, 0.0001), 4.6);

    vec3 R = reflect(rd, N);
    R.y = max(R.y, 0.002 + abs(R.y) * 0.15);

    vec3 skyRefl = sampleGargantuaSky3D(R, aspect);

    float heightNorm = clamp((hC + 0.16) / 0.34, 0.0, 1.0);
    float troughAO = mix(0.26, 1.08, smoothstep(0.0, 0.85, heightNorm));

    float sunX = mix(0.31, 0.35, uIsPortrait) - uParallax.x * 0.015 - uPanX * 0.04;
    vec3 Lmain = normalize(vec3((sunX - vUv.x) * aspect * 1.45, 0.135, 1.0));
    float slopeLit = smoothstep(-0.35, 0.55, dot(N, Lmain));

    float dPath = (vUv.x - sunX) / 0.48;
    float pathMask = exp(-dPath * dPath);

    vec3 abyssBlack  = vec3(0.006, 0.003, 0.002);
    vec3 deepUmber   = vec3(0.048, 0.019, 0.006);
    vec3 amberSub    = vec3(0.42, 0.145, 0.024);

    vec3 waterBody = mix(abyssBlack, deepUmber, pathMask * (0.28 + 0.72 * heightNorm));

    float crestMask = smoothstep(0.48, 0.96, heightNorm) * smoothstep(0.08, 0.65, max(0.0, N.z + 0.25));
    waterBody += amberSub * crestMask * (0.25 + 0.75 * pathMask) * (1.0 - vFrac * 0.22);

    float reflWeight = clamp(fresnel * mix(.92, .78, windGust) * mix(0.52, 1.08, troughAO), 0.0, 0.97);
    vec3 waterCol = mix(waterBody * troughAO, skyRefl * mix(0.62, 1.05, troughAO), reflWeight);

    vec3 H1 = normalize(Lmain + V);
    float ndh1 = max(dot(N, H1), 0.0001) * (1.0 - .065 * smoothstep(38., 105., dist));

    float archX = mix(0.46, 0.47, uIsPortrait) - uParallax.x * 0.012 - uPanX * 0.03;
    vec3 Larch = normalize(vec3((archX - vUv.x) * aspect * 1.25, 0.18, 1.0));
    vec3 H2 = normalize(Larch + V);
    float ndh2 = max(dot(N, H2), 0.0001) * (1.0 - .052 * smoothstep(38., 105., dist));

    float specBroad   = pow(ndh2, 12.0) * 0.46 * troughAO;
    float specGolden  = pow(ndh1, 48.0) * 1.35 * smoothstep(0.22, 0.82, heightNorm);
    float specSparkle = pow(ndh1, 220.0) * 4.40 * smoothstep(0.04, 0.28, vFrac) * mix(0.55, 1.35, windGust);

    vec3 specular =
      vec3(1.65, 0.78, 0.22) * specBroad * (0.28 + 0.72 * pathMask) +
      vec3(2.85, 1.72, 0.62) * specGolden * (0.24 + 0.76 * pathMask) +
      vec3(4.30, 3.25, 1.70) * specSparkle * (0.22 + 0.78 * pathMask);

    waterCol += specular * (0.35 + 0.65 * slopeLit);

    // Synchronized wave-broken reflections of the scaled farmhouse, pickup & windmill
    float shoreProx = smoothstep(0.35, 1.0, vFrac);
    float rxObj = vUv.x + N.x * (0.055 + 0.085 * (1.0 - shoreProx));
    float facetBreak = smoothstep(-0.12, 0.28, N.z + 0.05) * smoothstep(0.20, 0.90, heightNorm);

    float houseMask = smoothstep(uHouseX.x - 0.022, uHouseX.x + 0.018, rxObj)
                    * (1.0 - smoothstep(uHouseX.y - 0.018, uHouseX.y + 0.022, rxObj));
    float houseReflFade = pow(smoothstep(0.50, 1.0, vFrac), 1.6);
    float waveBreak = 0.55 + 0.45 * smoothstep(-0.15, 0.55, N.z);
    waterCol *= 1.0 - houseMask * houseReflFade * waveBreak * 0.38;

    float winFade = pow(smoothstep(0.52, 1.0, vFrac), 1.25) * (0.22 + 0.78 * facetBreak);

    float porchWinMask = smoothstep(uHouseLights.x - 0.012, uHouseLights.x + 0.008, rxObj)
                       * (1.0 - smoothstep(uHouseLights.y - 0.008, uHouseLights.y + 0.012, rxObj));
    float winOrganic = 0.48 + 0.52 * vnoise(vec2((rxObj - uHouseLights.x) * 42.0 + N.x * 6.0, hitP.z * 0.9 + uTime * 0.4));
    waterCol += vec3(1.28, 0.66, 0.18) * porchWinMask * winOrganic * winFade * 0.46;

    float dRed = (rxObj - uHouseLights.z) / 0.018;
    waterCol += vec3(1.45, 0.28, 0.05) * exp(-dRed * dRed) * winFade * 0.58;

    float dRWin = (rxObj - uHouseLights.w) / 0.013;
    waterCol += vec3(1.32, 0.72, 0.22) * exp(-dRWin * dRWin) * winFade * 0.46;

    float truckMask = smoothstep(uTruckX.x - 0.012, uTruckX.x + 0.012, rxObj)
                    * (1.0 - smoothstep(uTruckX.y - 0.012, uTruckX.y + 0.012, rxObj));
    waterCol *= 1.0 - truckMask * pow(smoothstep(0.76, 1.0, vFrac), 1.6) * waveBreak * 0.34;

    float dMill = (rxObj - uWindmillX) / 0.009;
    waterCol *= 1.0 - exp(-dMill * dMill) * pow(smoothstep(0.62, 1.0, vFrac), 1.5) * 0.18;

    float horizonFog = smoothstep(48.0, 158.0, dist);
    vec3 fogColor = mix(vec3(0.08, 0.036, 0.018), vec3(0.72, 0.38, 0.15), pathMask * 0.85);
    waterCol = mix(waterCol, fogColor, horizonFog * 0.42);

    float shoreJitter = hC * 0.010;
    float shoreNorm = (yTop - (uShoreY - 0.002 + shoreJitter)) / 0.009;
    float wetRim = exp(-shoreNorm * shoreNorm);
    float dShoreL = (vUv.x - 0.43) / 0.44;
    float shoreLight = (0.26 + 0.74 * exp(-dShoreL * dShoreL)) * (1.0 - houseMask * 0.48);
    waterCol += vec3(1.85, 1.12, 0.38) * wetRim * shoreLight * (0.35 + 0.65 * smoothstep(0.2, 0.85, heightNorm));

    // Solid opaque soil handoff below shoreY
    float belowShore = smoothstep(uShoreY - 0.001 + shoreJitter, uShoreY + 0.010, yTop);
    waterCol = mix(waterCol, vec3(0.014, 0.007, 0.004), belowShore);

    float edgeDist = max(abs(vUv.x - 0.46) * 1.45, 0.0001);
    float edgeVignette = 1.0 - 0.30 * pow(edgeDist, 2.2);
    waterCol *= clamp(edgeVignette, 0.54, 1.0);

    vec3 mapped = acesFilmic(max(waterCol * vec3(.74, .64, .58), vec3(0.0)));
    mapped = pow(max(mapped, vec3(0.0001)), vec3(0.96));
    mapped += (ign(gl_FragCoord.xy) - 0.5) / 255.0;

    // Gentle top horizon mist feather; 100% solid opaque down past the shoreline
    float topFade = smoothstep(0.0, 0.11, vFrac);
    gl_FragColor = vec4(mapped, topFade);
  }
`);if(!o)return;let s=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,s),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),a.STATIC_DRAW);let c=a.getAttribLocation(o,`aPos`);a.useProgram(o),a.enableVertexAttribArray(c),a.vertexAttribPointer(c,2,a.FLOAT,!1,0,0);let l={uBand:a.getUniformLocation(o,`uBand`),uResolution:a.getUniformLocation(o,`uResolution`),uTime:a.getUniformLocation(o,`uTime`),uHorizonY:a.getUniformLocation(o,`uHorizonY`),uShoreY:a.getUniformLocation(o,`uShoreY`),uParallax:a.getUniformLocation(o,`uParallax`),uIsPortrait:a.getUniformLocation(o,`uIsPortrait`),uPanX:a.getUniformLocation(o,`uPanX`),uTruckX:a.getUniformLocation(o,`uTruckX`),uHouseX:a.getUniformLocation(o,`uHouseX`),uHouseLights:a.getUniformLocation(o,`uHouseLights`),uWindmillX:a.getUniformLocation(o,`uWindmillX`)},u=t.tier===`mobile`,d=t.isPortrait||t.isMobileViewport,f=t.prefersReducedMotion,p=0,m=0,h=1,g=!1,_=()=>{p=window.innerWidth,m=window.innerHeight;let e=Math.floor(m*.5),t=Math.min(m,Math.ceil(m*.9)),n=Math.max(1,t-e);h=Math.min(window.devicePixelRatio||1,u?1.45:1.6),i.style.top=`${e}px`,i.style.width=`${p}px`,i.style.height=`${n}px`,i.width=Math.max(1,Math.floor(p*h)),i.height=Math.max(1,Math.round(n*h)),a.useProgram(o),a.uniform2f(l.uBand,1-t/m,n/m),a.viewport(0,0,i.width,i.height)};_(),window.addEventListener(`resize`,_);let v=0,y=performance.now(),b=r=>{let s=n?.current,c=s?.zoom??0,u=s?.solo??0;if(c<=5e-4||u>=.996){g&&=(a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),i.style.opacity=`0`,!1),v=requestAnimationFrame(b);return}g&&i.style.opacity===`1`||(i.style.opacity=`1`,g=!0);let _=function(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}(c),x=f?0:(r-y)*.001,S=e?.current?.x||0,C=e?.current?.y||0,w=s?.panX||0,T=s?.panY||0,E=1-(1-(d?.7:.66))*_,D=(d?1.8:2.2)*_-T*3.8*_,O=(d?-.8:-2.2)*_-w*5*_,k=p*.6,A=O*.01*p,j=e=>(k+(e-k)*E+A)/Math.max(1,p),M=cn(p,m,t.isPortrait,S),N=1-.195-on,P=Math.max(m*on,66),F=m*(N+D*.01)+C*-4*E,I=F+P*E,L=P*(d?.44:.56)*_,R=Math.max(m*.5+2,F-L),z=1/Math.max(1,m);a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.useProgram(o),a.uniform2f(l.uResolution,p*h,m*h),a.uniform1f(l.uTime,x),a.uniform1f(l.uHorizonY,R*z),a.uniform1f(l.uShoreY,I*z),a.uniform2f(l.uParallax,S,C),a.uniform1f(l.uIsPortrait,+!!t.isPortrait),a.uniform1f(l.uPanX,w*_),a.uniform2f(l.uTruckX,j(M.truck.left),j(M.truck.right)),a.uniform2f(l.uHouseX,j(M.house.left),j(M.house.right)),a.uniform4f(l.uHouseLights,j(M.house.porchLeft),j(M.house.porchRight),j(M.house.redDoorCenter),j(M.house.rightWinCenter)),a.uniform1f(l.uWindmillX,j(M.windmill.center)),a.drawArrays(a.TRIANGLES,0,6),v=requestAnimationFrame(b)};return v=requestAnimationFrame(b),()=>{cancelAnimationFrame(v),window.removeEventListener(`resize`,_),a.deleteBuffer(s),a.deleteProgram(o)}},[n,e,t.isMobileViewport,t.isPortrait,t.prefersReducedMotion,t.tier]),U.jsx(`canvas`,{ref:r,className:`horizon-expanded-water`,"aria-hidden":`true`})}var ea=[`#030201`,`#060302`,`#0a0503`,`#100804`,`#160b05`,`#1e0f07`,`#281409`,`#331a0b`,`#40210e`,`#4f2a12`],ta=[`#040302`,`#080603`,`#0f0a05`,`#171007`,`#22170a`,`#2f200e`],na=[`rgba(182, 86, 20, 0.36)`,`rgba(218, 114, 30, 0.50)`,`rgba(244, 148, 42, 0.66)`,`rgba(255, 184, 64, 0.78)`,`rgba(255, 214, 108, 0.88)`,`rgba(255, 240, 174, 0.96)`];function ra(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function ia({pointerRef:e,quality:t,deepSpaceRef:n}){let r=I.useRef(null);return I.useEffect(()=>{let i=r.current;if(!i)return;let a=i.getContext(`2d`,{alpha:!0});if(!a)return;let o=t.tier===`mobile`,s=t.isPortrait||t.isMobileViewport,c=t.prefersReducedMotion,l=0,u=0,d=1,f=0,p=[],m=[],h=[],g=null,_=[],v=[],y=!1,b=ea.map(()=>[]),x=ta.map(()=>[]),S=na.map(()=>[]),C=[],w=[],T=()=>{let e=918273,n=()=>((e=e*16807%0x7fffffff)-1)/0x7ffffffe,r=Math.max(.75,Math.min(1.42,l/1440));v=[];for(let e=0;e<=64;e++){let t=e/64,r=Math.sin(t*19+.6)*1.4+Math.sin(t*43+2.1)*.75+(n()-.5)*1.1;v.push({u:t,dy:r})}let i=Math.max(120,u*.34);g=ii({width:l,fieldH:i,padX:48,padTop:10,terrainRidge:v,isPortrait:t.isPortrait,isLowTier:o});let a=o?[600,620,560,320]:[1220,1280,1140,620];p=[{count:Math.round(a[0]*r),yMin:-.015,yMax:.16,hMin:.065,hMax:.145,lineWidth:1,tipWidth:.68,parallax:11,flexMin:.45,flexMax:.85,rimBoost:1.24},{count:Math.round(a[1]*r),yMin:.1,yMax:.48,hMin:.095,hMax:.215,lineWidth:1.32,tipWidth:.84,parallax:18,flexMin:.6,flexMax:1.08,rimBoost:1.08},{count:Math.round(a[2]*r),yMin:.38,yMax:.86,hMin:.125,hMax:.27,lineWidth:1.78,tipWidth:1.02,parallax:28,flexMin:.74,flexMax:1.26,rimBoost:.88},{count:Math.round(a[3]*r),yMin:.74,yMax:1.12,hMin:.17,hMax:.35,lineWidth:2.52,tipWidth:1.25,parallax:42,flexMin:.88,flexMax:1.42,rimBoost:.7}].map(e=>{let t=[];for(let r=0;r<e.count;r++){let i=(r+n()*.92)/e.count,a=-.06+(i+(Math.sin(i*48)*.0045+(n()-.5)*.008))*1.12,o=e.yMin+n()*(e.yMax-e.yMin),s=n()<.15?1.26:n()<.22?.76:1;t.push({baseXNorm:a,depthRow:o,heightFrac:(e.hMin+n()*(e.hMax-e.hMin))*s,lean:(n()-.4)*.62,curve:(n()-.5)*.42,phase:n()*Math.PI*2,freq:1.35+n()*2.1,flex:e.flexMin+n()*(e.flexMax-e.flexMin),warmTint:n(),isOlive:n()<.26})}return t.sort((e,t)=>e.depthRow-t.depthRow),{...e,blades:t}}),m=[];let s=Math.round((o?52:104)*r);for(let e=0;e<s;e++){let e=.06+n()**.85*.86;m.push({baseXNorm:-.04+n()*1.08,depthRow:e,heightFrac:(.15+e*.16)*(.85+n()*.4),lean:(n()-.38)*.55,phase:n()*Math.PI*2,freq:1.05+n()*.9,flex:.95+n()*.55,plumeLen:7+e*10+n()*6,plumeW:1.4+e*1.4+n()*.9,parallax:14+e*24})}m.sort((e,t)=>e.depthRow-t.depthRow),h=[];let c=Math.round((o?30:62)*r);for(let e=0;e<c;e++){let e=.08+n()*.86,t=3+Math.floor(n()*4),r=[];for(let e=0;e<t;e++)r.push({angle:-1.1+e/Math.max(1,t-1)*2.2+(n()-.5)*.35,len:.65+n()*.55,width:1.4+n()*1.8});h.push({baseXNorm:-.03+n()*1.06,depthRow:e,size:(7+e*12)*(.8+n()*.5),kind:n()<.52?`rosette`:`branched`,phase:n()*Math.PI*2,freq:1.2+n()*1.1,parallax:13+e*26,leaves:r})}h.sort((e,t)=>e.depthRow-t.depthRow),_=[];let d=o?18:36;for(let e=0;e<d;e++)_.push({xNorm:n(),yFrac:-.35+n()*1.15,radius:.85+n()*1.75,driftX:.008+n()*.018,bobAmp:4+n()*10,phase:n()*Math.PI*2,twinkleFreq:.8+n()*1.8,parallax:20+n()*28})},E=()=>{l=window.innerWidth,u=window.innerHeight,d=Math.min(window.devicePixelRatio||1,o?1.55:1.65),f=Math.floor(u*.56);let e=u-f;i.style.top=`${f}px`,i.style.width=`${l}px`,i.style.height=`${e}px`,i.width=Math.max(1,Math.floor(l*d)),i.height=Math.max(1,Math.ceil(e*d)),a.setTransform(d,0,0,d,0,-f*d),T()},D,O=()=>{clearTimeout(D),D=setTimeout(E,110)};E(),window.addEventListener(`resize`,O);let k=0,A=performance.now(),j=r=>{let o=n?.current,d=o?.zoom??0,T=o?.solo??0;if(d<=5e-4||T>=.996){y&&=(a.clearRect(0,f,l,u-f),i.style.opacity=`0`,!1),k=requestAnimationFrame(j);return}y&&i.style.opacity===`1`||(i.style.opacity=`1`,y=!0);let E=function(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}(d),D=c?0:(r-A)*.001,O=e?.current?.x||0,M=e?.current?.y||0,N=o?.panX||0,P=o?.panY||0,F=1-(1-(s?.7:.66))*E,I=(s?1.8:2.2)*E-P*3.8*E,L=(s?-.8:-2.2)*E-N*5*E,R=l*.6,z=L*.01*l,B=e=>R+(e-R)*F+z,V=cn(l,u,t.isPortrait,O),H={scale:V.scale*F,truck:{left:B(V.truck.left),right:B(V.truck.right),center:B(V.truck.center)},windmill:{left:B(V.windmill.left),right:B(V.windmill.right),center:B(V.windmill.center)},house:{left:B(V.house.left),right:B(V.house.right),center:B(V.house.center),porchLeft:B(V.house.porchLeft),porchRight:B(V.house.porchRight),redDoorCenter:B(V.house.redDoorCenter)}},U=1-.195-on,W=Math.max(u*on,66),G=u*(U+I*.01)+M*-4*F+W*F,K=Math.max(80,u-G+18);a.clearRect(0,f,l,u-f);let q=l*(s?.38:.36)-(O*10+N*32*E),ee=Math.max(14,(H.truck.center-q)*.32),te=Math.max(20,(H.windmill.center-q)*.38),ne=Math.max(32,(H.house.center-q)*.42),re=Math.max(20,H.scale*42),J=(e,t)=>{let n=0;if(t<.62){let r=ee*.72*(t/.56),i=ee*1.18*(t/.56),a=H.truck.left-3+r,o=H.truck.right+3+i,s=10+t*24,c=ra(a-s,a+s*.4,e)*(1-ra(o-s*.4,o+s,e))*(1-ra(.18,.6,t));n=Math.max(n,c*.85)}if(t<.96){let r=ne*.72*(t/.92),i=ne*1.18*(t/.92),a=H.house.left-6+r,o=H.house.right+12+i,s=14+t*34,c=ra(a-s,a+s*.4,e)*(1-ra(o-s*.4,o+s,e))*(1-ra(.42,.95,t));n=Math.max(n,c*.9)}if(t<.58){let r=H.windmill.center+te*.9*(t/.62),i=Math.abs(e-r);if(i<22){let e=(1-ra(4,22,i))*(1-ra(.2,.58,t));n=Math.max(n,e*.5)}}return n};a.fillStyle=`#040201`,a.fillRect(0,G+1,l,K+12),g&&a.drawImage(g.canvas,-g.padX-O*11,G-g.padTop,g.totalW,Math.max(g.totalH,K+g.padTop+12));let Y=a.createLinearGradient(0,G,l,G);Y.addColorStop(0,`rgba(160, 80, 22, 0.10)`),Y.addColorStop(.36,`rgba(255, 212, 122, 0.58)`),Y.addColorStop(.56,`rgba(225, 134, 44, 0.28)`),Y.addColorStop(.8,`rgba(80, 34, 10, 0.08)`),Y.addColorStop(1,`rgba(24, 10, 4, 0.04)`),a.strokeStyle=Y,a.lineWidth=1.15,a.beginPath();for(let e=0;e<v.length;e++){let t=v[e],n=-16+t.u*(l+32)-O*11,r=G+1.5+t.dy;e===0?a.moveTo(n,r):a.lineTo(n,r)}a.stroke();let X=a.createRadialGradient(q+l*.03,G+K*.05,8,q+l*.03,G+K*.08,l*.44);X.addColorStop(0,`rgba(232, 146, 52, 0.14)`),X.addColorStop(.45,`rgba(128, 62, 16, 0.05)`),X.addColorStop(1,`rgba(8, 3, 2, 0)`),a.fillStyle=X,a.fillRect(0,G+1,l,K);let ie=(e,t,n,r,i)=>{let o=G+1,s=G+K*n,c=a.createLinearGradient(0,o,0,s);c.addColorStop(0,`rgba(1, 0, 0, ${i})`),c.addColorStop(.62,`rgba(2, 1, 1, ${(i*.72).toFixed(3)})`),c.addColorStop(1,`rgba(2, 1, 1, 0)`),a.fillStyle=c,a.beginPath(),a.moveTo(e,o),a.lineTo(t,o),a.lineTo(t+r*1.18,s),a.lineTo(e+r*.72,s),a.closePath(),a.fill()};ie(H.truck.left-3,H.truck.right+3,.64,ee,.92),ie(H.windmill.left-2,H.windmill.right+2,.68,te,.72),ie(H.house.left-6,H.house.right+10,.96,ne,.95);let ae=(H.house.porchLeft+H.house.porchRight)*.5,oe=Math.max(26,(H.house.porchRight-H.house.porchLeft)*.66),Z=a.createRadialGradient(ae,G+6,4,ae,G+11,oe);Z.addColorStop(0,`rgba(255, 192, 88, 0.34)`),Z.addColorStop(.45,`rgba(210, 108, 28, 0.12)`),Z.addColorStop(1,`rgba(180, 82, 16, 0)`),a.fillStyle=Z,a.fillRect(ae-oe,G,oe*2,K*.38);let Q=a.createRadialGradient(H.house.redDoorCenter,G+6,3,H.house.redDoorCenter,G+10,re*.85);Q.addColorStop(0,`rgba(242, 74, 24, 0.32)`),Q.addColorStop(.55,`rgba(168, 38, 10, 0.09)`),Q.addColorStop(1,`rgba(120, 20, 6, 0)`),a.fillStyle=Q,a.fillRect(H.house.redDoorCenter-re*.9,G,re*1.8,K*.34);let se=(e,t)=>{for(let n=0;n<h.length;n++){let r=h[n];if(r.depthRow<e||r.depthRow>=t)continue;let i=r.baseXNorm*l-O*r.parallax;if(i<-30||i>l+30)continue;let o=G+4+r.depthRow*K-M*(r.parallax*.15),s=J(i,r.depthRow),c=Math.abs(i-q)/(l*.62),u=.62+.38*Math.sin(r.baseXNorm*19+r.depthRow*8),d=Math.max(.05,Math.exp(-c*c*1.55))*(1-r.depthRow*.56)*(1-s)*u,f=Math.sin(r.baseXNorm*6.8-D*1.5+r.depthRow*2.2)*.24+Math.sin(D*r.freq+r.phase)*.08,p=Math.round(6+d*26),m=Math.round(4+d*14),g=Math.round(2+d*5);if(r.kind===`rosette`)for(let e=0;e<r.leaves.length;e++){let t=r.leaves[e],n=-Math.PI*.5+t.angle*.65+f,s=r.size*t.len,c=i+Math.cos(n)*s,l=o+Math.sin(n)*s,u=i+Math.cos(n-.22)*s*.55,h=o+Math.sin(n-.22)*s*.55;a.strokeStyle=`rgb(${p},${m},${g})`,a.lineWidth=t.width,a.beginPath(),a.moveTo(i,o),a.quadraticCurveTo(u,h,c,l),a.stroke(),d>.3&&(a.strokeStyle=`rgba(255, 198, 92, ${Math.min(.85,(d-.2)*1.15).toFixed(3)})`,a.lineWidth=Math.max(.45,t.width*.28),a.beginPath(),a.moveTo(u,h),a.lineTo(c,l),a.stroke())}else{let e=i+(f*14+2),t=o-r.size*1.15;a.strokeStyle=`rgb(${p+3},${m+1},${g})`,a.lineWidth=1,a.beginPath(),a.moveTo(i,o),a.quadraticCurveTo(i+f*5,o-r.size*.55,e,t);let n=i*.48+e*.52,s=o*.48+t*.52;a.moveTo(n,s),a.lineTo(n-r.size*.35+f*5,s-r.size*.32),a.moveTo(n,s+1.5),a.lineTo(n+r.size*.36+f*5,s-r.size*.26),a.stroke(),d>.28&&(a.fillStyle=`rgba(255, 214, 118, ${Math.min(.82,d*.95).toFixed(3)})`,a.beginPath(),a.arc(e,t,1.15,0,Math.PI*2),a.fill())}}},ce=(e,t)=>{for(let n=0;n<m.length;n++){let r=m[n];if(r.depthRow<e||r.depthRow>=t)continue;let i=r.baseXNorm*l-O*r.parallax;if(i<-25||i>l+25)continue;let o=G+4+r.depthRow*K-M*(r.parallax*.15),s=Math.max(18,r.heightFrac*K),c=Math.sin(r.baseXNorm*7.4-D*1.55+r.depthRow*2.4)*.65,u=Math.sin(r.baseXNorm*14.8-D*2.45+1.2)*.24,d=Math.sin(D*r.freq+r.phase)*.16,f=(.16+(c+u)*.78+d)*r.flex,p=(r.lean+f*.64)*s,h=i+p,g=o-s+Math.min(s*.3,Math.abs(p)*.28),_=i+p*.38,v=o-s*.58,y=J(i,r.depthRow),b=Math.abs(i-q)/(l*.62),x=.68+.32*Math.sin(r.baseXNorm*16+r.depthRow*6),S=Math.max(.06,Math.exp(-b*b*1.48))*(1-r.depthRow*.44)*(1-y*.92)*x;a.strokeStyle=S>.4?`rgba(54, 26, 9, 0.92)`:`rgba(10, 5, 2, 0.96)`,a.lineWidth=.85+r.depthRow*.55,a.beginPath(),a.moveTo(i,o),a.quadraticCurveTo(_,v,h,g),a.stroke();let C=Math.atan2(g-v,h-_)+Math.PI*.5;a.save(),a.translate(h,g),a.rotate(C),a.fillStyle=S>.38?`rgba(38, 17, 6, 0.96)`:`rgba(9, 4, 2, 0.98)`,a.beginPath(),a.ellipse(0,0,r.plumeW,r.plumeLen*.5,0,0,Math.PI*2),a.fill(),S>.24&&(a.strokeStyle=`rgba(255, 214, 114, ${Math.min(.92,(S-.14)*1.18).toFixed(3)})`,a.lineWidth=Math.max(.6,r.plumeW*.46),a.beginPath(),a.ellipse(-r.plumeW*.18,-r.plumeLen*.05,r.plumeW*.98,r.plumeLen*.48,0,-Math.PI*.9,Math.PI*.15),a.stroke()),a.restore()}};a.lineCap=`round`;let le=ea.length-1,$=ta.length-1,ue=na.length-1,de=[[-.1,.2],[.2,.5],[.5,.82],[.82,1.25]];for(let e=0;e<p.length;e++){let t=p[e],n=-O*t.parallax,r=-M*(t.parallax*.15),i=t.blades;for(let e=0;e<b.length;e++)b[e].length=0;for(let e=0;e<x.length;e++)x[e].length=0;for(let e=0;e<S.length;e++)S[e].length=0;C.length=0,w.length=0;for(let e=0;e<i.length;e++){let a=i[e],o=a.baseXNorm*l+n;if(o<-28||o>l+28)continue;let s=G+3+a.depthRow*K+r,c=Math.max(9,a.heightFrac*K),u=Math.sin(a.baseXNorm*7.8-D*1.65+a.depthRow*2.5)*.62,d=Math.sin(a.baseXNorm*16.5-D*2.75+1.4-a.depthRow*3.4)*.28,f=Math.sin(D*a.freq+a.phase)*.2,p=.62+.38*Math.sin(a.baseXNorm*3.2-D*.72),m=(.14+(u+d)*p+f)*a.flex,h=(a.lean+m*.56)*c,g=Math.min(c*.28,Math.abs(h)*.25),_=o+h,v=s-c+g,y=o+h*(.36+a.curve*.3),T=s-c*.55,E=Math.max(0,Math.min(1,a.depthRow)),O=J(o,E),k=Math.abs(o-q)/(l*.62),A=Math.max(.06,Math.exp(-k*k*1.52)),j=.64+.36*Math.sin(a.baseXNorm*22+E*9.5),M=.8+.2*Math.max(0,u),N=1-E*.58,P=Math.min(1,A*N*t.rimBoost*M*j*(1-O)),F=P*.72;if(a.isOlive){let e=Math.max(0,Math.min($,Math.floor(F*$+.15)));x[e].push(o,s,y,T,_,v)}else{let e=Math.max(0,Math.min(le,Math.floor(F*le+.18)));b[e].push(o,s,y,T,_,v)}if(P>.26){let e=.43999999999999995,t=e*e*o+2*e*.56*y+.56*.56*_,n=e*e*s+2*e*.56*T+.56*.56*v,r=e*y+.56*_,i=e*T+.56*v,c=Math.min(1,(P-.22)*(1.12+a.warmTint*.26)),l=Math.max(0,Math.min(ue,Math.floor(c*ue)));S[l].push(t,n,r,i,_,v)}else if(E<.3){if(o>H.house.porchLeft-10&&o<H.house.porchRight+10&&a.warmTint>.48){let e=.45999999999999996,t=e*e*o+2*e*.54*y+.2916*_,n=e*e*s+2*e*.54*T+.2916*v;C.push(t,n,e*y+.54*_,e*T+.54*v,_,v)}else if(Math.abs(o-H.house.redDoorCenter)<re*.62&&a.warmTint>.52){let e=.45999999999999996,t=e*e*o+2*e*.54*y+.2916*_,n=e*e*s+2*e*.54*T+.2916*v;w.push(t,n,e*y+.54*_,e*T+.54*v,_,v)}}}a.lineWidth=t.lineWidth;for(let e=0;e<b.length;e++){let t=b[e];if(t.length!==0){a.strokeStyle=ea[e],a.beginPath();for(let e=0;e<t.length;e+=6)a.moveTo(t[e],t[e+1]),a.quadraticCurveTo(t[e+2],t[e+3],t[e+4],t[e+5]);a.stroke()}}for(let e=0;e<x.length;e++){let t=x[e];if(t.length!==0){a.strokeStyle=ta[e],a.beginPath();for(let e=0;e<t.length;e+=6)a.moveTo(t[e],t[e+1]),a.quadraticCurveTo(t[e+2],t[e+3],t[e+4],t[e+5]);a.stroke()}}a.lineWidth=t.tipWidth;for(let e=0;e<S.length;e++){let t=S[e];if(t.length!==0){a.strokeStyle=na[e],a.beginPath();for(let e=0;e<t.length;e+=6)a.moveTo(t[e],t[e+1]),a.quadraticCurveTo(t[e+2],t[e+3],t[e+4],t[e+5]);a.stroke()}}if(C.length>0){a.strokeStyle=`rgba(255, 186, 86, 0.42)`,a.beginPath();for(let e=0;e<C.length;e+=6)a.moveTo(C[e],C[e+1]),a.quadraticCurveTo(C[e+2],C[e+3],C[e+4],C[e+5]);a.stroke()}if(w.length>0){a.strokeStyle=`rgba(235, 74, 24, 0.38)`,a.beginPath();for(let e=0;e<w.length;e+=6)a.moveTo(w[e],w[e+1]),a.quadraticCurveTo(w[e+2],w[e+3],w[e+4],w[e+5]);a.stroke()}let[o,s]=de[e];se(o,s),ce(o,s)}if(!c)for(let e=0;e<_.length;e++){let t=_[e],n=((t.xNorm+D*t.driftX)%1.08-.04)*l-O*t.parallax,r=G+t.yFrac*K+Math.sin(D*.7+t.phase)*t.bobAmp-M*6;if(r<G-K*.65||r>u-6)continue;let i=Math.abs(n-q)/(l*.65),o=Math.max(.18,Math.exp(-i*i*1.08))*(.35+.65*(.5+.5*Math.sin(D*t.twinkleFreq+t.phase)))*.4;if(o<.03)continue;let s=a.createRadialGradient(n,r,0,n,r,t.radius*2.6);s.addColorStop(0,`rgba(255, 232, 168, ${o.toFixed(3)})`),s.addColorStop(.45,`rgba(248, 168, 66, ${(o*.45).toFixed(3)})`),s.addColorStop(1,`rgba(220, 120, 32, 0)`),a.fillStyle=s,a.beginPath(),a.arc(n,r,t.radius*2.6,0,Math.PI*2),a.fill()}k=requestAnimationFrame(j)};return k=requestAnimationFrame(j),()=>{cancelAnimationFrame(k),clearTimeout(D),window.removeEventListener(`resize`,O)}},[n,e,t.isMobileViewport,t.isPortrait,t.prefersReducedMotion,t.tier]),U.jsx(`canvas`,{ref:r,className:`horizon-expanded-prairie`,"aria-hidden":`true`})}function aa(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function oa({pointerRef:e,quality:t,deepSpaceRef:n}){let[r,i]=I.useState({elapsed:`00:00:00`,fps:60,alt:`2.09 M`,horizon:`17.8 Rₛ`}),a=I.useRef(null),o=I.useRef(null);return I.useEffect(()=>{let e=0,r=performance.now(),s=0,c=r,l=60,u=!1,d=t.isPortrait||t.isMobileViewport,f=t=>{let p=a.current,m=o.current,h=n?.current;if(p&&m&&h){let e=h.zoom,t=h.solo,n=h.panX||0,r=h.panY||0;if(e<=.001&&t<=.001)(p.style.opacity!==`1`||m.style.transform!==``)&&(p.style.opacity=`1`,p.style.transform=``,p.style.visibility=`visible`,m.style.transform=``,u&&=(m.classList.remove(`is-zoomed`),!1));else{let i=aa(e),a=aa(t),o=1-(1-(d?.7:.66))*i,s=(d?1.8:2.2)*i-r*3.8*i,c=(d?-.8:-2.2)*i-n*5*i;m.style.transform=`translate3d(${c.toFixed(2)}vw, ${s.toFixed(2)}vh, 0) scale(${o.toFixed(4)})`;let l=e>.001;l!==u&&(m.classList.toggle(`is-zoomed`,l),u=l);let f=Math.max(0,1-aa(a)),h=a*24;p.style.opacity=f.toFixed(4),p.style.transform=h>.01?`translate3d(0, ${h.toFixed(2)}vh, 0)`:``,p.style.visibility=f<.002?`hidden`:`visible`}}s+=1;let g=t-c;if(g>=500){l=Math.max(1,Math.min(240,Math.round(s*1e3/g))),s=0,c=t;let e=Math.floor((t-r)/1e3),n=String(Math.floor(e/3600)).padStart(2,`0`),a=String(Math.floor(e%3600/60)).padStart(2,`0`),o=String(e%60).padStart(2,`0`),u=h?.zoom??0,d=h?.solo??0,f=d>.55?`ORBIT`:u<.02?`2.09 M`:`${(2.09+u**1.35*14.5).toFixed(1)} M`,p=u<.02?`17.8 Rₛ`:`${(17.8-u*(d>.5?5:2.6)).toFixed(1)} Rₛ`;i({elapsed:`${n}:${a}:${o}`,fps:l,alt:f,horizon:p})}e=requestAnimationFrame(f)};return e=requestAnimationFrame(f),()=>cancelAnimationFrame(e)},[n,t.isMobileViewport,t.isPortrait]),U.jsxs(`div`,{className:`horizon-stage`,"aria-hidden":`true`,children:[U.jsxs(`div`,{ref:a,className:`horizon-earth-layers`,children:[U.jsx(di,{pointerRef:e,quality:t,deepSpaceRef:n}),U.jsx(ia,{pointerRef:e,quality:t,deepSpaceRef:n}),U.jsxs(`div`,{ref:o,className:`horizon-earth-inner`,children:[U.jsx(un,{pointerRef:e,quality:t}),U.jsx(sr,{pointerRef:e,quality:t}),U.jsx(li,{pointerRef:e,quality:t})]})]}),U.jsx(`div`,{className:`cinema-vignette`}),U.jsxs(`div`,{className:`horizon-hud`,children:[U.jsxs(`div`,{className:`hud-telemetry`,children:[U.jsxs(`div`,{className:`hud-row`,children:[U.jsx(`span`,{className:`hud-label`,children:`ALT`}),U.jsx(`span`,{className:`hud-val`,children:r.alt}),U.jsx(`span`,{className:`hud-gap`}),U.jsx(`span`,{className:`hud-label`,children:`HORIZON`}),U.jsx(`span`,{className:`hud-val`,children:r.horizon})]}),U.jsxs(`div`,{className:`hud-row`,children:[U.jsx(`span`,{className:`hud-label`,children:`T`}),U.jsx(`span`,{className:`hud-val`,children:r.elapsed}),U.jsx(`span`,{className:`hud-gap`}),U.jsxs(`span`,{className:`hud-val`,children:[r.fps,` FPS`]}),U.jsx(`span`,{className:`hud-sep`,children:`·`}),U.jsx(`span`,{className:`hud-val`,children:`100%`})]})]}),U.jsxs(`div`,{className:`hud-center-title`,children:[U.jsx(`span`,{className:`hud-dots`}),U.jsx(`span`,{className:`hud-title-active`,children:`Aurum`}),U.jsx(`span`,{className:`hud-rule`}),U.jsx(`span`,{className:`hud-title-muted`,children:`Horizonte`})]}),U.jsxs(`div`,{className:`hud-right-scale`,children:[U.jsxs(`div`,{className:`hud-tick-row`,children:[U.jsx(`span`,{children:`70`}),U.jsx(`i`,{})]}),U.jsx(`div`,{className:`hud-tick-minor`}),U.jsx(`div`,{className:`hud-tick-minor`}),U.jsxs(`div`,{className:`hud-tick-row`,children:[U.jsx(`span`,{children:`105`}),U.jsx(`i`,{})]})]})]})]})}function sa(e,t,n){return Math.max(t,Math.min(n,e))}function ca({deepSpaceRef:e}){let[t,n]=I.useState({zoomPct:0,fov:46,distRs:`9.7`,soloActive:!1,showHint:!0}),r=I.useRef(null),i=I.useRef(null),a=I.useRef({active:!1,lastX:0,lastY:0}),o=I.useRef({active:!1,lastDist:0});I.useEffect(()=>{let t=e?.current;if(!t)return;let s=()=>{t.hasInteracted||=!0},c=e=>{s(),t.targetZoom=sa(t.targetZoom+e,0,1),e<0&&t.targetZoom<.35&&(t.targetSolo=0),t.targetZoom<.02&&(t.targetSolo=0,t.targetPanX=0,t.targetPanY=0)},l=e=>{e.preventDefault();let t=sa(e.deltaY,-160,160)*q.wheelSensitivity;c(t)},u=e=>{e.metaKey||e.ctrlKey||e.altKey||(e.key===`-`||e.key===`_`?c(q.keyStep):e.key===`=`||e.key===`+`?c(-q.keyStep):(e.key===`0`||e.key===`r`||e.key===`R`)&&(s(),t.targetZoom=0,t.targetSolo=0,t.targetPanX=0,t.targetPanY=0))},d=e=>{e.target&&e.target.closest&&e.target.closest(`.ds-controls-hud, .ds-solo-bar`)||e.button!==0&&e.pointerType===`mouse`||t.zoom<.08||(a.current={active:!0,lastX:e.clientX,lastY:e.clientY})},f=e=>{if(!a.current.active)return;let n=(e.clientX-a.current.lastX)/Math.max(1,window.innerWidth),r=(e.clientY-a.current.lastY)/Math.max(1,window.innerHeight);a.current.lastX=e.clientX,a.current.lastY=e.clientY,t.targetPanX=sa(t.targetPanX-n*2,-1,1),t.targetPanY=sa(t.targetPanY+r*2,-1,1)},p=()=>{a.current.active=!1},m=(e,t)=>Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY),h=e=>{e.touches.length===2&&(o.current={active:!0,lastDist:m(e.touches[0],e.touches[1])})},g=e=>{if(!o.current.active||e.touches.length!==2)return;let t=m(e.touches[0],e.touches[1]),n=o.current.lastDist-t;o.current.lastDist=t,c(n*q.pinchSensitivity)},_=e=>{e.touches.length<2&&(o.current.active=!1)};window.addEventListener(`wheel`,l,{passive:!1}),window.addEventListener(`keydown`,u),window.addEventListener(`pointerdown`,d),window.addEventListener(`pointermove`,f,{passive:!0}),window.addEventListener(`pointerup`,p),window.addEventListener(`pointercancel`,p),window.addEventListener(`touchstart`,h,{passive:!0}),window.addEventListener(`touchmove`,g,{passive:!0}),window.addEventListener(`touchend`,_,{passive:!0});let v=0,y=0,b=e=>{let a=t.zoom;if(r.current&&(r.current.style.transform=`scaleX(${a.toFixed(4)})`),i.current&&(i.current.style.left=`${(a*100).toFixed(2)}%`),e-y>120){y=e;let r=Math.round(a*100),i=Math.round(t.fov),o=t.distanceRs.toFixed(1),s=t.targetSolo>.5;n(e=>{let n=!t.hasInteracted&&r===0;return e.zoomPct===r&&e.fov===i&&e.distRs===o&&e.soloActive===s&&e.showHint===n?e:{zoomPct:r,fov:i,distRs:o,soloActive:s,showHint:n}})}v=requestAnimationFrame(b)};return v=requestAnimationFrame(b),()=>{cancelAnimationFrame(v),window.removeEventListener(`wheel`,l),window.removeEventListener(`keydown`,u),window.removeEventListener(`pointerdown`,d),window.removeEventListener(`pointermove`,f),window.removeEventListener(`pointerup`,p),window.removeEventListener(`pointercancel`,p),window.removeEventListener(`touchstart`,h),window.removeEventListener(`touchmove`,g),window.removeEventListener(`touchend`,_)}},[e]);let s=t=>{let n=e?.current;n&&(n.hasInteracted=!0,n.targetZoom=sa(t,0,1),n.targetZoom<.35&&(n.targetSolo=0),n.targetZoom<.02&&(n.targetSolo=0,n.targetPanX=0,n.targetPanY=0))},c=e=>{s(Number(e.target.value))},l=t=>{let n=e?.current;n&&s(n.targetZoom+t)};return U.jsxs(U.Fragment,{children:[U.jsx(`div`,{className:`ds-solo-bar`,children:U.jsxs(`button`,{type:`button`,className:`ds-solo-btn${t.soloActive?` is-active`:``}`,onClick:()=>{let t=e?.current;t&&(t.hasInteracted=!0,t.targetSolo>.5?t.targetSolo=0:(t.targetZoom=1,t.targetSolo=1),t.targetPanX=0,t.targetPanY=0)},"aria-pressed":t.soloActive,children:[U.jsx(`span`,{className:`ds-solo-dot`}),U.jsx(`span`,{children:t.soloActive?`Volver al horizonte`:`Ver Gargantua completo`})]})}),U.jsxs(`div`,{className:`ds-controls-hud`,role:`region`,"aria-label":`Control de zoom cósmico`,children:[t.showHint&&U.jsx(`div`,{className:`ds-hint`,children:`SCROLL / PELLIZCO · ZOOM OUT`}),U.jsxs(`div`,{className:`ds-readout`,children:[U.jsx(`span`,{className:`ds-tag`,children:t.soloActive?`GARGANTUA`:t.zoomPct>8?`DEEP SPACE`:`HORIZON`}),U.jsx(`span`,{className:`ds-sep`,children:`·`}),U.jsxs(`span`,{className:`ds-metric`,children:[t.fov,`°`]}),U.jsx(`span`,{className:`ds-sep`,children:`·`}),U.jsxs(`span`,{className:`ds-metric`,children:[t.distRs,` Rₛ`]})]}),U.jsxs(`div`,{className:`ds-rail-row`,children:[U.jsx(`button`,{type:`button`,className:`ds-btn`,title:`Acercar (+)`,"aria-label":`Acercar`,onClick:()=>l(-.5),children:`+`}),U.jsxs(`div`,{className:`ds-slider-wrap`,children:[U.jsxs(`div`,{className:`ds-track`,children:[U.jsx(`div`,{ref:r,className:`ds-track-fill`}),U.jsx(`div`,{ref:i,className:`ds-track-thumb`})]}),U.jsx(`input`,{type:`range`,min:`0`,max:`1`,step:`0.005`,value:t.zoomPct/100,onChange:c,className:`ds-range-input`,"aria-label":`Zoom out`})]}),U.jsx(`button`,{type:`button`,className:`ds-btn`,title:`Alejar (-)`,"aria-label":`Alejar`,onClick:()=>l(.5),children:`−`})]})]})]})}function la(){let e=I.useRef(null),[t,n]=I.useState(!1);return I.useEffect(()=>{let t=e.current;if(!t)return;t.loop=!0,t.volume=.72;let r=!1,i=()=>{window.removeEventListener(`pointerdown`,a),window.removeEventListener(`touchstart`,a),window.removeEventListener(`keydown`,a),window.removeEventListener(`wheel`,a)},a=()=>{if(!t||r)return;let e=t.play();e&&typeof e.then==`function`&&e.then(()=>{r=!0,n(!0),i()}).catch(()=>{n(!1)})};a(),window.addEventListener(`pointerdown`,a,{passive:!0}),window.addEventListener(`touchstart`,a,{passive:!0}),window.addEventListener(`keydown`,a),window.addEventListener(`wheel`,a,{passive:!0});let o=()=>n(!0),s=()=>n(!1);return t.addEventListener(`play`,o),t.addEventListener(`pause`,s),()=>{i(),t.removeEventListener(`play`,o),t.removeEventListener(`pause`,s)}},[]),U.jsxs(U.Fragment,{children:[U.jsx(`audio`,{ref:e,src:`./audio/theme.mp3`,preload:`auto`,autoPlay:!0,loop:!0}),U.jsxs(`button`,{type:`button`,className:`audio-toggle-btn${t?` is-playing`:``}`,onClick:()=>{let t=e.current;t&&(t.paused?t.play().catch(()=>{}):t.pause())},"aria-label":t?`Silenciar música`:`Reproducir música`,title:t?`Silenciar música`:`Reproducir música`,children:[U.jsx(`span`,{className:`audio-dot`}),U.jsx(`span`,{children:t?`SONIDO`:`REPRODUCIR`})]})]})}L.createRoot(document.getElementById(`root`)).render(U.jsx(I.StrictMode,{children:U.jsx(function(){let e=function(){let[e,t]=I.useState(H);return I.useEffect(()=>{let e=null,n=()=>{e&&cancelAnimationFrame(e),e=requestAnimationFrame(()=>{t(H())})},r=typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(`(prefers-reduced-motion: reduce)`):null;return window.addEventListener(`resize`,n),window.addEventListener(`orientationchange`,n),r&&r.addEventListener&&r.addEventListener(`change`,n),()=>{e&&cancelAnimationFrame(e),window.removeEventListener(`resize`,n),window.removeEventListener(`orientationchange`,n),r&&r.removeEventListener&&r.removeEventListener(`change`,n)}},[]),e}(),t=I.useRef({x:0,y:0}),n=I.useRef({x:0,y:0}),r=I.useRef(null);return r.current||={zoom:0,targetZoom:0,solo:0,targetSolo:0,panX:0,panY:0,targetPanX:0,targetPanY:0,fov:46,distanceRs:9.67,hasInteracted:!1},I.useEffect(()=>{if(e.prefersReducedMotion){t.current.x=t.current.y=0;return}let r=e=>{let t=e.clientX/window.innerWidth*2-1,r=e.clientY/window.innerHeight*2-1;n.current.x=Math.max(-1,Math.min(1,t)),n.current.y=Math.max(-1,Math.min(1,r))},i=()=>{n.current.x=0,n.current.y=0};window.addEventListener(`pointermove`,r,{passive:!0}),window.addEventListener(`pointerleave`,i);let a=0,o=performance.now(),s=e=>{let r=1-Math.exp(-.0034*Math.max(0,Math.min(50,e-o)));o=e;let i=t.current,c=n.current;i.x+=(c.x-i.x)*r,i.y+=(c.y-i.y)*r,a=requestAnimationFrame(s)};return a=requestAnimationFrame(s),()=>{cancelAnimationFrame(a),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerleave`,i)}},[e.prefersReducedMotion]),U.jsxs(`main`,{className:`horizon-shell`,children:[U.jsx(an,{quality:e,pointerRef:t,deepSpaceRef:r}),U.jsx(oa,{pointerRef:t,quality:e,deepSpaceRef:r}),U.jsx(ca,{deepSpaceRef:r}),U.jsx(la,{})]})},{})}));