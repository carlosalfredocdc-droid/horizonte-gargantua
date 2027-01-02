import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as l,c as t,i as u,n as i,o as a,r as o,s,t as c,u as n}from"./r3f-drei-CRPvaJcc.js";import{t as r}from"./react-vendor-CMUB9Wwm.js";import{g as d,i as f,j as p,m,p as h,v as g,x as _}from"./postprocessing-0l84R52e.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var v=e(n(),1),y=e(r(),1),b={spaceVoid:`#02040d`,spaceDeepBlue:`#0b142c`,spaceGalacticBand:`#1a274d`,spaceVioletTint:`#2f1e54`,horizonGlowWarm:`#bf6120`,horizonGlowGold:`#ffbe66`,nebulaVioletDeep:`#472580`,nebulaVioletSoft:`#7e52c2`,nebulaIndigo:`#1f3272`,nebulaCyanWhisper:`#275c88`,blackHoleCore:`#fff3d4`,blackHoleGold:`#ffbc63`,blackHoleAmber:`#e67822`,blackHoleBronze:`#8a350c`,blackHoleVioletEdge:`#331407`},x={position:[24,5,-74],rotation:[.135,.03,.16],scale:10.5,kerrSpin:.82,diskInnerRs:2.22,diskOuterRs:12,diskHeightRs:.34,spinSpeed:.4},S={desktop:{fov:46,basePosition:[0,.4,24.5],lookAt:[0,3.8,-50],parallaxX:1.45,parallaxY:.72},mobile:{fov:62,basePosition:[0,.8,36.5],lookAt:[10,2,-50],parallaxX:1.1,parallaxY:.6}},C={bloomThreshold:1.04,bloomSmoothing:.24,bloomIntensity:.42,bloomRadius:.68,vignetteOffset:.3,vignetteDarkness:.4},w={high:{tier:`high`,dpr:[1,1.5],minDpr:.9,maxDpr:1.5,starCount:2200,dustCount:260,nebulaCount:5,nebulaOctaves:4,blackHoleSteps:56,enablePostProcessing:!0},mobile:{tier:`mobile`,dpr:[.85,1.2],minDpr:.75,maxDpr:1.2,starCount:1100,dustCount:120,nebulaCount:3,nebulaOctaves:3,blackHoleSteps:38,enablePostProcessing:!1}};function T(){if(typeof window>`u`)return{...w.high,isPortrait:!1,isMobileViewport:!1,prefersReducedMotion:!1};let e=window.innerWidth,t=window.innerHeight>e,n=e<768||t&&e<900,r=typeof window.matchMedia==`function`&&window.matchMedia(`(pointer: coarse)`).matches,i=typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=typeof navigator<`u`&&(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4||navigator.deviceMemory&&navigator.deviceMemory<=4);return{...n||r&&a?w.mobile:w.high,isPortrait:t,isMobileViewport:n,prefersReducedMotion:i}}function E(){let[e,t]=v.useState(T);return v.useEffect(()=>{let e=null,n=()=>{e&&cancelAnimationFrame(e),e=requestAnimationFrame(()=>{t(T())})},r=typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(`(prefers-reduced-motion: reduce)`):null;return window.addEventListener(`resize`,n),window.addEventListener(`orientationchange`,n),r&&r.addEventListener&&r.addEventListener(`change`,n),()=>{e&&cancelAnimationFrame(e),window.removeEventListener(`resize`,n),window.removeEventListener(`orientationchange`,n),r&&r.removeEventListener&&r.removeEventListener(`change`,n)}},[]),e}var D=t();function O({quality:e}){let t=v.useRef(null),n=v.useMemo(()=>typeof window<`u`?Math.min(window.devicePixelRatio||1,1.8):1,[]),{dustGeometry:r,dustUniforms:i}=v.useMemo(()=>{let t=e.dustCount,r=function(e){let t=e%0x7fffffff;return t<=0&&(t+=0x7ffffffe),()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}(77319),i=new Float32Array(t*3),a=new Float32Array(t),o=new Float32Array(t),s=new Float32Array(t);for(let e=0;e<t;e++)i[e*3]=(r()-.5)*36,i[e*3+1]=-5.5+r()*12.5,i[e*3+2]=4+r()*14,a[e]=.25+r()*.65,o[e]=.55+r()**2.6*1.9,s[e]=r();let c=new m;return c.setAttribute(`position`,new h(i,3)),c.setAttribute(`aSpeed`,new h(a,1)),c.setAttribute(`aSize`,new h(o,1)),c.setAttribute(`aPhase`,new h(s,1)),{dustGeometry:c,dustUniforms:{uTime:{value:0},uPixelRatio:{value:n}}}},[e.dustCount,n]);return a((e,n)=>{let r=Math.min(n,.05);t.current&&(t.current.uniforms.uTime.value+=r)}),D.jsx(`group`,{name:`twilight-atmosphere-dust`,children:D.jsx(`points`,{geometry:r,renderOrder:8,frustumCulled:!1,children:D.jsx(`shaderMaterial`,{ref:t,vertexShader:`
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
    float edgeFade = smoothstep(18.0, 11.0, abs(pos.x));
    vAlpha = shimmer * edgeFade * 0.20;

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
    gl_FragColor = vec4(vec3(1.0, 0.80, 0.52), clamp(glow * vAlpha, 0.0, 0.42));
  }
`,uniforms:i,transparent:!0,depthWrite:!1,blending:2})})})}function k({quality:e}){let t=v.useRef(null),n=v.useRef(null),r=v.useMemo(()=>new _,[]),i=v.useMemo(()=>({uTime:{value:0},uScale:{value:x.scale},uKerrSpin:{value:x.kerrSpin},uDiskInner:{value:x.diskInnerRs},uDiskOuter:{value:x.diskOuterRs},uDiskHeight:{value:x.diskHeightRs},uSpinSpeed:{value:x.spinSpeed},uMaxSteps:{value:e.blackHoleSteps},uDetailTier:{value:+(e.tier===`high`)},uModelMatrix:{value:new _},uInvModelMatrix:{value:new _},uColorCore:{value:new d(b.blackHoleCore)},uColorGold:{value:new d(b.blackHoleGold)},uColorAmber:{value:new d(b.blackHoleAmber)},uColorBronze:{value:new d(b.blackHoleBronze)},uColorViolet:{value:new d(b.blackHoleVioletEdge)},uSpaceVoid:{value:new d(b.spaceVoid)},uSpaceDeepBlue:{value:new d(b.spaceDeepBlue)},uSpaceGalactic:{value:new d(b.spaceGalacticBand)},uSpaceViolet:{value:new d(b.spaceVioletTint)},uHorizonWarm:{value:new d(b.horizonGlowWarm)},uHorizonGold:{value:new d(b.horizonGlowGold)}}),[]);a((i,a)=>{let o=Math.min(a,.05),s=t.current,c=n.current;if(!s||!c)return;c.uniforms.uTime.value+=o,c.uniforms.uMaxSteps.value=e.blackHoleSteps,c.uniforms.uDetailTier.value=+(e.tier===`high`);let l=i.clock.elapsedTime;s.rotation.x=x.rotation[0]+Math.sin(l*.09)*.012,s.rotation.z=x.rotation[2]+Math.cos(l*.07)*.01,s.updateMatrixWorld(),c.uniforms.uModelMatrix.value.copy(s.matrixWorld),r.copy(s.matrixWorld).invert(),c.uniforms.uInvModelMatrix.value.copy(r)});let o=x.diskOuterRs*x.scale*1.28;return D.jsxs(`mesh`,{ref:t,name:`gargantua-black-hole`,position:x.position,rotation:x.rotation,renderOrder:0,frustumCulled:!1,children:[D.jsx(`sphereGeometry`,{args:[o,40,32]}),D.jsx(`shaderMaterial`,{ref:n,vertexShader:`
  varying vec3 vWorldPos;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,fragmentShader:`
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
`,uniforms:i,side:1,transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205})]})}function A({quality:e,pointerRef:t}){let{camera:n}=s(),r=v.useMemo(()=>new p,[]),i=e.isPortrait||e.isMobileViewport?S.mobile:S.desktop;return v.useEffect(()=>{n.fov=i.fov,n.position.set(...i.basePosition),n.lookAt(...i.lookAt),n.updateProjectionMatrix()},[n,i]),a((a,o)=>{let s=Math.min(o,.05),c=a.clock.elapsedTime,l=t.current.x,u=t.current.y,d=e.prefersReducedMotion?0:Math.sin(c*.34)*.14,f=e.prefersReducedMotion?0:Math.cos(c*.22)*.18,p=i.basePosition[0]+l*i.parallaxX+f,m=i.basePosition[1]-u*i.parallaxY+d,h=i.basePosition[2],g=Math.min(1,s*2.8);n.position.x+=(p-n.position.x)*g,n.position.y+=(m-n.position.y)*g,n.position.z+=(h-n.position.z)*g,r.set(i.lookAt[0]+l*.65,i.lookAt[1]-u*.45,i.lookAt[2]),n.lookAt(r)}),null}var j=`
  // Exact soft ACES-like highlight roll-off + gamma compensation matching Stage 2's
  // calibrated raw shader colors so EffectPass's final colorspace_fragment never lifts
  // obsidian blacks or desaturates Solis/Caelum into pastel tones.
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
    vec3 gammaMatched = pow(mapped, vec3(2.2));
    outputColor = vec4(gammaMatched, inputColor.a);
  }
`,M=class extends f{constructor(){super(`CinemaOutputEffect`,j,{})}};function N({enabled:e}){let t=v.useMemo(()=>new M,[]);return v.useEffect(()=>()=>{t.dispose()},[t]),e?D.jsxs(i,{multisampling:0,frameBufferType:g,children:[D.jsx(c,{mipmapBlur:!0,luminanceThreshold:C.bloomThreshold,luminanceSmoothing:C.bloomSmoothing,intensity:C.bloomIntensity,radius:C.bloomRadius}),D.jsx(o,{eskil:!1,offset:C.vignetteOffset,darkness:C.vignetteDarkness}),D.jsx(`primitive`,{object:t})]}):null}function P({pointerRef:e}){let t=E(),[n,r]=v.useState(t.maxDpr);v.useEffect(()=>{r(t.maxDpr)},[t.maxDpr]);let i=v.useCallback(()=>{r(e=>Math.min(t.maxDpr,+(e+.15).toFixed(2)))},[t.maxDpr]),a=v.useCallback(()=>{r(e=>Math.max(t.minDpr,+(e-.15).toFixed(2)))},[t.minDpr]),o=t.isPortrait||t.isMobileViewport?S.mobile:S.desktop;return D.jsx(`div`,{className:`sky-canvas-wrapper`,children:D.jsxs(l,{dpr:n,camera:{position:o.basePosition,fov:o.fov,near:.1,far:600},gl:{antialias:!t.enablePostProcessing&&t.tier===`high`,powerPreference:`high-performance`,toneMapping:4,toneMappingExposure:1.04},children:[D.jsx(`color`,{attach:`background`,args:[`#02040d`]}),D.jsx(u,{ms:350,iterations:8,threshold:.75,onIncline:i,onDecline:a}),D.jsxs(v.Suspense,{fallback:null,children:[D.jsx(O,{quality:t}),D.jsx(k,{quality:t}),D.jsx(A,{quality:t,pointerRef:e}),D.jsx(N,{enabled:t.enablePostProcessing})]})]})})}function F(e,t,n=0){let r=t*.8049999999999999+n*-4,i=Math.max(t*.132,66);return{shoreY:r,horizonY:r-i,waterH:i}}function I(e,t,n,r=0){let i=n?590:0,a=n?820:1600,o=e*1.08,s=-e*.04,c=t*(e<=768?.3:.38),l=Math.min(o/a,c/340),u=s+(o-a*l)*.5,d=(e,t)=>u+(e-i)*l+r*t;return{scale:l,truck:{left:d(686,-16),right:d(838,-16),center:d(762,-16),frontWheel:d(714,-16),rearWheel:d(807,-16)},windmill:{left:d(977,-9),right:d(1007,-9),center:d(992,-9)},house:{left:d(1050,-13),right:d(1346,-13),center:d(1198,-13),porchLeft:d(1062,-13),porchRight:d(1212,-13),redDoorCenter:d(1250,-13),rightWinCenter:d(1294,-13)}}}function L(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.warn(`Water shader compile error:`,e.getShaderInfoLog(r)),e.deleteShader(r),null)):null}function R({pointerRef:e,quality:t}){let n=v.useRef(null);return v.useEffect(()=>{let r=n.current;if(!r)return;let i=r.getContext(`webgl`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:`high-performance`});if(!i)return;let a=function(e,t,n){let r=L(e,e.VERTEX_SHADER,t),i=L(e,e.FRAGMENT_SHADER,n);if(!r||!i)return null;let a=e.createProgram();return a?(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),e.deleteShader(r),e.deleteShader(i),e.getProgramParameter(a,e.LINK_STATUS)?a:(console.warn(`Water program link error:`,e.getProgramInfoLog(a)),e.deleteProgram(a),null)):null}(i,`
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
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

    // Smoothly calm swells toward the horizon so geometry never cuts off abruptly
    float distCalm = 1.0 - 0.88 * smoothstep(26.0, 128.0, dist);
    if (distCalm <= 0.001) return 0.0;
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

    float distCalm = 1.0 - 0.82 * smoothstep(28.0, 138.0, dist);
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
    float tFlat = min(CAM_HEIGHT / negRdY, 175.0);

    // Taper slab height smoothly with distance instead of snapping at a hard threshold
    float slabFade = 1.0 - smoothstep(45.0, 145.0, tFlat);
    if (slabFade <= 0.001) {
      return tFlat;
    }

    float localAmp = MAX_WAVE_AMP * slabFade;
    float tTop = max(0.5, (CAM_HEIGHT - localAmp) / negRdY);
    float tBot = min(175.0, (CAM_HEIGHT + localAmp) / negRdY);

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

    // Gentle darker depression from the black hole shadow without creating a hard curved wall
    vec2 bhCenter = vec2(mix(0.61, 0.63, uIsPortrait), 0.28);
    vec2 dBH = (vec2(rx, el) - bhCenter) / vec2(0.24, 0.25);
    float bhDist = length(dBH);
    float bhShadow = 1.0 - smoothstep(0.45, 1.18, bhDist);
    float dRim = (bhDist - 1.04) / 0.22;
    float bhRim = exp(-dRim * dRim) * smoothstep(0.30, 0.04, el);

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
    float windGust = smoothstep(0.20, 0.82, windPatchNoise(hitP.xz * 0.075 + vec2(uTime * 0.065, -uTime * 0.038)));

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

    float reflWeight = clamp(fresnel * mix(1.06, 0.88, windGust) * mix(0.52, 1.08, troughAO), 0.0, 0.97);
    vec3 waterCol = mix(waterBody * troughAO, skyRefl * mix(0.62, 1.05, troughAO), reflWeight);

    // --- 4. MULTI-SCALE IRREGULAR SPECULAR GLINTS ON 3D WAVE FACETS ---
    vec3 H1 = normalize(Lmain + V);
    float ndh1 = max(dot(N, H1), 0.0001);

    float archX = mix(0.46, 0.47, uIsPortrait) - uParallax.x * 0.012;
    vec3 Larch = normalize(vec3((archX - vUv.x) * aspect * 1.25, 0.18, 1.0));
    vec3 H2 = normalize(Larch + V);
    float ndh2 = max(dot(N, H2), 0.0001);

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
    vec3 mapped = acesFilmic(max(waterCol, vec3(0.0)));
    mapped = pow(max(mapped, vec3(0.0001)), vec3(0.96));
    mapped += (ign(gl_FragCoord.xy) - 0.5) / 255.0;

    // Feather both top horizon edge AND bottom shoreline roots so the water melts organically into Gargantua
    float topFade = smoothstep(0.0, 0.14, vFrac);
    float bottomFade = 1.0 - smoothstep(uShoreY + 0.025, uShoreY + 0.06, yTop);
    float alpha = topFade * bottomFade;
    gl_FragColor = vec4(mapped, alpha);
  }
`);if(!a)return;let o=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,o),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),i.STATIC_DRAW);let s=i.getAttribLocation(a,`aPos`);i.useProgram(a),i.enableVertexAttribArray(s),i.vertexAttribPointer(s,2,i.FLOAT,!1,0,0);let c={uResolution:i.getUniformLocation(a,`uResolution`),uTime:i.getUniformLocation(a,`uTime`),uHorizonY:i.getUniformLocation(a,`uHorizonY`),uShoreY:i.getUniformLocation(a,`uShoreY`),uParallax:i.getUniformLocation(a,`uParallax`),uIsPortrait:i.getUniformLocation(a,`uIsPortrait`),uDetailTier:i.getUniformLocation(a,`uDetailTier`),uTruckX:i.getUniformLocation(a,`uTruckX`),uHouseX:i.getUniformLocation(a,`uHouseX`),uHouseLights:i.getUniformLocation(a,`uHouseLights`),uWindmillX:i.getUniformLocation(a,`uWindmillX`)},l=t.tier===`mobile`,u=t.prefersReducedMotion,d=0,f=0,p=1,m=()=>{d=window.innerWidth,f=window.innerHeight,p=Math.min(window.devicePixelRatio||1,l?1.25:1.75),r.width=Math.max(1,Math.floor(d*p)),r.height=Math.max(1,Math.floor(f*p)),r.style.width=`${d}px`,r.style.height=`${f}px`,i.viewport(0,0,r.width,r.height)};m(),window.addEventListener(`resize`,m);let h=0,g=performance.now(),_=n=>{let o=u?0:(n-g)*.001,s=e?.current?.x||0,p=e?.current?.y||0,{shoreY:m,horizonY:v}=F(d,f,p),y=I(d,f,t.isPortrait,s),b=1/Math.max(1,d),x=1/Math.max(1,f);i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.useProgram(a),i.uniform2f(c.uResolution,r.width,r.height),i.uniform1f(c.uTime,o),i.uniform1f(c.uHorizonY,v*x),i.uniform1f(c.uShoreY,m*x),i.uniform2f(c.uParallax,s,p),i.uniform1f(c.uIsPortrait,+!!t.isPortrait),i.uniform1f(c.uDetailTier,+!l),i.uniform2f(c.uTruckX,y.truck.left*b,y.truck.right*b),i.uniform2f(c.uHouseX,y.house.left*b,y.house.right*b),i.uniform4f(c.uHouseLights,y.house.porchLeft*b,y.house.porchRight*b,y.house.redDoorCenter*b,y.house.rightWinCenter*b),i.uniform1f(c.uWindmillX,y.windmill.center*b),i.drawArrays(i.TRIANGLES,0,6),u||(h=requestAnimationFrame(_))};return h=requestAnimationFrame(_),()=>{cancelAnimationFrame(h),window.removeEventListener(`resize`,m),i.deleteBuffer(o),i.deleteProgram(a)}},[e,t.isPortrait,t.prefersReducedMotion,t.tier]),D.jsx(`canvas`,{ref:n,className:`horizon-water-canvas`,"aria-hidden":`true`})}function z(e=48271){let t=e;return()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}function B(e,t,n,r,i,a={}){let{warmth:o=1,isCrimson:s=!1,hasCurtains:c=!0,mullionCols:l=2,mullionRows:u=2,glowScale:d=1}=a;e.save();let f=t+r*.5,p=n+i*.5,m=Math.max(r,i)*1.45*d,h=e.createRadialGradient(f,p,Math.min(r,i)*.15,f,p,m);if(s?(h.addColorStop(0,`rgba(255, 118, 44, 0.52)`),h.addColorStop(.45,`rgba(208, 52, 16, 0.24)`),h.addColorStop(1,`rgba(120, 20, 6, 0)`)):(h.addColorStop(0,`rgba(255, 206, 118, ${(.44*o).toFixed(3)})`),h.addColorStop(.45,`rgba(235, 138, 44, ${(.18*o).toFixed(3)})`),h.addColorStop(1,`rgba(180, 82, 18, 0)`)),e.fillStyle=h,e.fillRect(f-m,p-m,m*2,m*2),e.restore(),e.fillStyle=`#070302`,e.fillRect(t-1.6,n-1.6,r+3.2,i+3.6),e.fillStyle=`#1b0d07`,e.fillRect(t-1.1,n-1.1,r+2.2,i+2.2),e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),s){let a=e.createRadialGradient(f,n+i*.44,r*.08,f,n+i*.48,Math.max(r,i)*.82);a.addColorStop(0,`#ffb65c`),a.addColorStop(.32,`#e6541c`),a.addColorStop(.68,`#96220a`),a.addColorStop(1,`#3b0c05`),e.fillStyle=a,e.fillRect(t,n,r,i),e.fillStyle=`rgba(42, 10, 4, 0.36)`,e.fillRect(t,n+i*.62,r,i*.38),e.fillStyle=`rgba(255, 168, 86, 0.22)`,e.fillRect(t+r*.18,n+i*.66,r*.64,i*.26)}else{let a=e.createRadialGradient(f,n+i*.36,r*.05,f,n+i*.45,Math.max(r,i)*.85);a.addColorStop(0,`#fff7db`),a.addColorStop(.38,`#ffd480`),a.addColorStop(.75,`#e89232`),a.addColorStop(1,`#9c4814`),e.fillStyle=a,e.fillRect(t,n,r,i);let o=e.createLinearGradient(t,n,t,n+i*.35);o.addColorStop(0,`rgba(34, 14, 5, 0.46)`),o.addColorStop(1,`rgba(34, 14, 5, 0)`),e.fillStyle=o,e.fillRect(t,n,r,i*.35),c&&r>=8.5&&(e.fillStyle=`rgba(72, 28, 10, 0.34)`,e.beginPath(),e.moveTo(t,n),e.lineTo(t+r*.28,n),e.quadraticCurveTo(t+r*.22,n+i*.55,t+r*.12,n+i),e.lineTo(t,n+i),e.closePath(),e.fill(),e.beginPath(),e.moveTo(t+r,n),e.lineTo(t+r*.74,n),e.quadraticCurveTo(t+r*.8,n+i*.55,t+r*.88,n+i),e.lineTo(t+r,n+i),e.closePath(),e.fill())}let g=e.createLinearGradient(t,n,t+r,n+i*.7);g.addColorStop(0,`rgba(255, 246, 218, 0.22)`),g.addColorStop(.32,`rgba(255, 232, 180, 0.04)`),g.addColorStop(.55,`rgba(255, 244, 210, 0.14)`),g.addColorStop(1,`rgba(255, 220, 150, 0)`),e.fillStyle=g,e.fillRect(t,n,r,i),e.strokeStyle=`#140804`,e.lineWidth=Math.max(.75,r*.075),e.beginPath();for(let a=1;a<l;a++){let o=t+r*a/l;e.moveTo(o,n),e.lineTo(o,n+i)}for(let a=1;a<u;a++){let o=n+i*a/u;e.moveTo(t,o),e.lineTo(t+r,o)}e.stroke(),e.fillStyle=`rgba(8, 3, 1, 0.55)`,e.fillRect(t,n,r,1.2),e.restore(),e.fillStyle=`#261208`,e.fillRect(t-1.8,n+i+.2,r+3.6,1.6),e.fillStyle=s?`rgba(255, 130, 62, 0.55)`:`rgba(255, 214, 136, 0.65)`,e.fillRect(t-1.4,n+i+.1,r+2.8,.6),e.fillStyle=`rgba(4, 2, 1, 0.78)`,e.fillRect(t-1.4,n+i+1.8,r+3,1.6)}function V(e,t,n,r,i,a,o,s,c=-1){let l=Math.ceil((i-n)/a);for(let i=0;i<l;i++){let l=n+i*a,u=(s()-.5)*14,d=Math.max(6,Math.min(82,o[0]+u)),f=Math.max(3,Math.min(44,o[1]+u*.52)),p=Math.max(2,Math.min(24,o[2]+u*.28));if(e.fillStyle=`rgb(${Math.round(d)},${Math.round(f)},${Math.round(p)})`,e.fillRect(t,l,r-t,a),e.fillStyle=`rgba(255, 182, 102, ${(.018+s()*.025).toFixed(3)})`,e.fillRect(t+s()*14,l+a*.25,(r-t)*(.4+s()*.45),.65),e.fillStyle=`rgba(4, 2, 1, 0.68)`,e.fillRect(t,l+a-.85,r-t,.9),e.fillStyle=c<0?`rgba(248, 174, 88, 0.075)`:`rgba(180, 108, 52, 0.035)`,e.fillRect(t,l,r-t,.45),s()<.65){let n=t+16+s()*(r-t-32);e.fillStyle=`rgba(3, 1, 1, 0.55)`,e.fillRect(n,l,.75,a)}}}function H(e,t,n,r,i=.88){e.save(),e.translate(t,n),e.fillStyle=`#0a0402`,e.beginPath(),e.moveTo(28,16),e.lineTo(41,27),e.lineTo(41,36),e.lineTo(28,36),e.closePath(),e.fill(),e.save(),e.beginPath(),e.moveTo(0,16),e.lineTo(14,5),e.lineTo(28,16),e.lineTo(28,36),e.lineTo(0,36),e.closePath(),e.clip(),V(e,0,4,28,36,3.2,[34,17,9],r,-1),e.restore(),e.fillStyle=`rgba(4, 2, 1, 0.72)`,e.beginPath(),e.moveTo(0,16),e.lineTo(14,5),e.lineTo(28,16),e.lineTo(28,20),e.lineTo(14,10),e.lineTo(0,20),e.closePath(),e.fill(),B(e,8.5,16.5,11,14.5,{warmth:1,hasCurtains:!0,mullionCols:2,mullionRows:2,glowScale:1.15}),e.fillStyle=`#241108`,e.beginPath(),e.moveTo(-5,17.5),e.lineTo(14,2),e.lineTo(33,17.5),e.lineTo(29,19.5),e.lineTo(14,7.5),e.lineTo(-1,19.5),e.closePath(),e.fill(),e.fillStyle=`#120804`,e.beginPath(),e.moveTo(14,2),e.lineTo(33,17.5),e.lineTo(44,26.5),e.lineTo(26,12.5),e.closePath(),e.fill(),e.save(),e.shadowColor=`rgba(255, 194, 96, 0.78)`,e.shadowBlur=1.8,e.strokeStyle=`rgba(255, 224, 146, ${i})`,e.lineWidth=1.15,e.lineJoin=`round`,e.beginPath(),e.moveTo(-4,17.2),e.lineTo(14,2.2),e.lineTo(31,15.5),e.stroke(),e.restore(),e.restore()}function ee(e){let t=z(73219),n=e.createRadialGradient(154,202,22,154,202,166);n.addColorStop(0,`rgba(1, 0, 0, 0.99)`),n.addColorStop(.72,`rgba(2, 1, 1, 0.78)`),n.addColorStop(1,`rgba(2, 1, 1, 0)`),e.fillStyle=n,e.beginPath(),e.ellipse(154,202,166,7,0,0,Math.PI*2),e.fill(),e.save(),e.fillStyle=`#0e0603`,e.fillRect(150,14,18,34);for(let n=16;n<46;n+=3.2){let r=Math.floor(n)%2*3.5;for(let i=150;i<168;i+=6){let a=8+Math.floor(t()*10);e.fillStyle=`rgb(${a+8},${Math.round(a*.45)},${Math.round(a*.25)})`,e.fillRect(i+ +(r>0),n,5.2,2.5)}e.fillStyle=`rgba(2, 1, 1, 0.78)`,e.fillRect(150,n+2.5,18,.7)}e.fillStyle=`#120804`,e.fillRect(146.5,11.5,25,4.5),e.fillStyle=`#060302`,e.fillRect(148.5,16,21,2.2),e.save(),e.shadowColor=`rgba(255, 192, 88, 0.75)`,e.shadowBlur=1.6,e.strokeStyle=`rgba(255, 228, 158, 0.92)`,e.lineWidth=1.1,e.beginPath(),e.moveTo(150,44),e.lineTo(150,15.5),e.lineTo(146.5,15.5),e.lineTo(146.5,11.8),e.lineTo(171.5,11.8),e.stroke(),e.restore(),e.restore(),e.save(),e.beginPath(),e.rect(22,126,150,75),e.clip(),V(e,22,126,172,201,4.2,[14,7,3],t,-1);let r=e.createRadialGradient(96,160,8,96,162,68);r.addColorStop(0,`rgba(255, 160, 62, 0.16)`),r.addColorStop(.55,`rgba(140, 56, 14, 0.05)`),r.addColorStop(1,`rgba(0, 0, 0, 0)`),e.fillStyle=r,e.fillRect(22,126,150,75);let i=e.createLinearGradient(0,126,0,162);i.addColorStop(0,`rgba(1, 0, 0, 0.98)`),i.addColorStop(.5,`rgba(3, 1, 1, 0.68)`),i.addColorStop(1,`rgba(3, 1, 1, 0)`),e.fillStyle=i,e.fillRect(22,126,150,38),e.restore(),e.save(),e.beginPath(),e.moveTo(172,126),e.lineTo(232,40),e.lineTo(294,126),e.lineTo(294,201),e.lineTo(172,201),e.closePath(),e.clip(),V(e,172,40,294,201,4.2,[10,5,3],t,1),e.fillStyle=`rgba(2, 1, 1, 0.85)`,e.beginPath(),e.moveTo(172,126),e.lineTo(232,40),e.lineTo(294,126),e.lineTo(283,126),e.lineTo(232,54),e.lineTo(182,126),e.closePath(),e.fill();let a=e.createLinearGradient(0,134,0,162);a.addColorStop(0,`rgba(3, 1, 1, 0.92)`),a.addColorStop(.5,`rgba(5, 2, 1, 0.45)`),a.addColorStop(1,`rgba(5, 2, 1, 0)`),e.fillStyle=a,e.fillRect(172,134,124,28);let o=e.createRadialGradient(208,168,6,208,168,42);o.addColorStop(0,`rgba(235, 68, 22, 0.34)`),o.addColorStop(1,`rgba(120, 20, 6, 0)`),e.fillStyle=o,e.fillRect(172,134,122,68),e.restore(),e.fillStyle=`#130804`,e.fillRect(169.5,126,4.2,75),e.fillStyle=`rgba(248, 178, 86, 0.24)`,e.fillRect(169.5,128,.9,70),e.fillStyle=`#0c0503`,e.fillRect(291,128,2.4,72),e.fillStyle=`#110804`,e.fillRect(12,194,284,7.5);for(let n=14;n<292;n+=9.5){let r=7.5+t()*2,i=14+Math.floor(t()*14);e.fillStyle=`rgb(${i+8},${Math.round(i*.58)},${Math.round(i*.35)})`,e.fillRect(n,195.2,r,4.8),e.fillStyle=`rgba(3, 1, 1, 0.72)`,e.fillRect(n+r,195,1.2,5.5)}let s=e.createRadialGradient(94,196,8,94,196,78);s.addColorStop(0,`rgba(255, 186, 86, 0.50)`),s.addColorStop(.55,`rgba(216, 108, 30, 0.20)`),s.addColorStop(1,`rgba(0, 0, 0, 0)`),e.fillStyle=s,e.fillRect(12,182,162,22),B(e,38,144,9.8,25,{warmth:1,mullionCols:2,mullionRows:2}),B(e,54,144,9.8,25,{warmth:.92,mullionCols:2,mullionRows:2}),B(e,75,143,16.5,37,{warmth:1.05,hasCurtains:!1,mullionCols:2,mullionRows:3,glowScale:1.22}),B(e,104,144,9.8,26,{warmth:.95,mullionCols:2,mullionRows:2}),B(e,122,144,9.8,26,{warmth:.98,mullionCols:2,mullionRows:2}),B(e,145,143,11,28,{warmth:1.04,mullionCols:2,mullionRows:2}),B(e,225,78,12.8,22.5,{warmth:1.05,hasCurtains:!0,mullionCols:2,mullionRows:2,glowScale:1.25}),B(e,197,147,22,44,{isCrimson:!0,mullionCols:2,mullionRows:3,glowScale:1.32}),B(e,245,145.5,13.5,29.5,{warmth:1.02,hasCurtains:!0,mullionCols:2,mullionRows:2,glowScale:1.18}),e.fillStyle=`#070302`,e.fillRect(10,126,162,8.2),e.fillStyle=`#180c06`,e.fillRect(10,193.5,164,3.2),e.fillStyle=`rgba(255, 196, 112, 0.28)`,e.fillRect(12,193.5,158,.8),e.fillStyle=`#060302`,e.beginPath(),e.moveTo(21,194),e.lineTo(22,186.5),e.quadraticCurveTo(22.5,184,25.5,183.5),e.lineTo(26.5,181),e.lineTo(28.5,182.8),e.quadraticCurveTo(31,184.8,31.4,190.5),e.lineTo(34,192),e.lineTo(33.4,194),e.closePath(),e.fill(),e.strokeStyle=`#0d0603`,e.lineWidth=1.5,e.beginPath(),e.moveTo(14,183.5),e.lineTo(48,183.5),e.moveTo(14,192),e.lineTo(48,192),e.stroke(),e.lineWidth=.85;for(let t=18;t<46;t+=4.2)e.beginPath(),e.moveTo(t,184),e.lineTo(t,193),e.stroke();let c=[14,48,94,138,168];for(let t=0;t<c.length;t++){let n=c[t],r=t===0||t===c.length-1?3.4:2.8;e.fillStyle=`rgba(3, 1, 1, 0.56)`,e.fillRect(n+2.2,131,r,67),e.fillStyle=`#0d0603`,e.fillRect(n-r*.5,128,r,72),e.fillStyle=`#140905`,e.fillRect(n-r*.72,128.5,r*1.44,3.2),e.fillRect(n-r*.72,190.5,r*1.44,3.5),e.fillStyle=t===0?`rgba(255, 206, 124, 0.52)`:`rgba(255, 184, 92, 0.34)`,e.fillRect(n-r*.5,132,.85,60)}e.fillStyle=`#1e0e07`,e.beginPath(),e.moveTo(170,130),e.lineTo(282,114.5),e.lineTo(311,132),e.lineTo(176,136),e.closePath(),e.fill(),e.strokeStyle=`rgba(8, 3, 1, 0.55)`,e.lineWidth=.7;for(let t=1;t<=3;t++){let n=t/4;e.beginPath(),e.moveTo(171+4*n,130+3*n),e.lineTo(282+28*n,115+17*n),e.stroke()}e.fillStyle=`#090402`,e.fillRect(174,132,137,4.8),e.strokeStyle=`rgba(242, 166, 78, 0.42)`,e.lineWidth=1.05,e.beginPath(),e.moveTo(172,130),e.lineTo(282,115),e.stroke();let l=[176,274,302];for(let t=0;t<l.length;t++){let n=l[t];e.fillStyle=`#090402`,e.fillRect(n-1.5,134,3.1,66),e.fillStyle=`rgba(235, 134, 58, 0.24)`,e.fillRect(n-1.5,136,.75,58)}{e.save(),e.beginPath(),e.moveTo(72,44),e.lineTo(232,37),e.lineTo(169,129),e.lineTo(1,129),e.closePath(),e.clip();let n=e.createLinearGradient(0,44,225,130);n.addColorStop(0,`#2a1307`),n.addColorStop(.28,`#190b04`),n.addColorStop(.66,`#0b0503`),n.addColorStop(1,`#060302`),e.fillStyle=n,e.fillRect(0,35,240,100);for(let n=0;n<19;n++){let r=n/19,i=(n+1)/19,a=72+-71*r,o=44+85*r,s=232+-63*r,c=37+92*r,l=72+-71*i,u=44+85*i,d=232+-63*i,f=37+92*i,p=Math.hypot(s-a,c-o),m=Math.ceil(p/7.4)+1,h=n%2*.5;for(let n=-1;n<m;n++){let i=Math.max(-.02,(n+h)/m),p=Math.min(1.02,(n+h+.94)/m);if(p<=i)continue;let g=(t()-.5)*.55,_=a+(s-a)*i,v=o+(c-o)*i+g,y=a+(s-a)*p,b=o+(c-o)*p+g,x=l+(d-l)*p,S=u+(f-u)*p+g,C=l+(d-l)*i,w=u+(f-u)*i+g,T=Math.max(0,1-i*1.15-r*.3)**1.55,E=(t()-.5)*10,D=t()<.16?-6:0,O=Math.max(5,Math.min(82,10+T*48+E+D)),k=Math.max(3,Math.min(44,5+T*24+E*.5+D*.5)),A=Math.max(2,Math.min(18,3+T*8+E*.2));e.fillStyle=`rgb(${Math.round(O)},${Math.round(k)},${Math.round(A)})`,e.beginPath(),e.moveTo(_,v),e.lineTo(y,b),e.lineTo(x,S),e.lineTo(C,w),e.closePath(),e.fill(),e.strokeStyle=`rgba(2, 1, 1, 0.85)`,e.lineWidth=.75,e.beginPath(),e.moveTo(C,w),e.lineTo(x,S),e.stroke(),e.strokeStyle=`rgba(3, 1, 1, 0.68)`,e.lineWidth=.55,e.beginPath(),e.moveTo(y,b),e.lineTo(x,S),e.stroke(),T>.28&&t()>.35&&(e.strokeStyle=`rgba(255, 206, 118, ${(.08+T*.32).toFixed(3)})`,e.lineWidth=.5,e.beginPath(),e.moveTo(_,v),e.lineTo(y,b),e.stroke())}}let r=e.createLinearGradient(72,44,65,58);r.addColorStop(0,`rgba(255, 206, 126, 0.16)`),r.addColorStop(1,`rgba(0, 0, 0, 0)`),e.fillStyle=r,e.fillRect(0,35,240,28),e.fillStyle=`rgba(4, 2, 1, 0.64)`,e.beginPath(),e.moveTo(168,39),e.lineTo(185,45),e.lineTo(176,58),e.lineTo(154,44),e.closePath(),e.fill(),e.beginPath(),e.moveTo(91,74),e.lineTo(118,97),e.lineTo(104,105),e.lineTo(64,94),e.closePath(),e.fill(),e.beginPath(),e.moveTo(142,72),e.lineTo(170,95),e.lineTo(156,103),e.lineTo(115,92),e.closePath(),e.fill(),e.restore()}let u=e.createLinearGradient(232,37,306,129);u.addColorStop(0,`#2c1308`),u.addColorStop(1,`#0b0503`),e.fillStyle=u,e.beginPath(),e.moveTo(232,37),e.lineTo(239,37),e.lineTo(309,129),e.lineTo(294,129),e.lineTo(232,46),e.closePath(),e.fill(),e.fillStyle=`#080302`,e.fillRect(1,128.5,168.5,5.2),e.fillStyle=`rgba(248, 178, 86, 0.28)`,e.fillRect(1,128.2,168,.9),e.save(),e.shadowColor=`rgba(255, 192, 86, 0.85)`,e.shadowBlur=2;let d=e.createLinearGradient(1,129,232,37);d.addColorStop(0,`rgba(255, 240, 188, 0.98)`),d.addColorStop(.42,`rgba(255, 186, 78, 0.88)`),d.addColorStop(1,`rgba(196, 98, 26, 0.42)`),e.strokeStyle=d,e.lineWidth=1.45,e.lineJoin=`round`,e.beginPath(),e.moveTo(1,129),e.lineTo(72,44),e.lineTo(232,37),e.stroke(),e.restore(),e.strokeStyle=`rgba(255, 246, 212, 0.86)`,e.lineWidth=.72,e.beginPath(),e.moveTo(2,128.5),e.lineTo(72,44),e.lineTo(228,37.2),e.stroke(),e.strokeStyle=`rgba(196, 102, 32, 0.34)`,e.lineWidth=.85,e.beginPath(),e.moveTo(232,37),e.lineTo(307,128.5),e.stroke(),H(e,64,58,t,.9),H(e,115,56,t,.84)}function U(e,t,n,r){e.fillStyle=`#040201`,e.beginPath(),e.arc(t,n,r+1.1,0,Math.PI*2),e.fill();let i=e.createRadialGradient(t-2.5,n-3,r*.45,t,n,r);i.addColorStop(0,`#1c100a`),i.addColorStop(.68,`#0c0705`),i.addColorStop(.92,`#160c07`),i.addColorStop(1,`#050302`),e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(235, 162, 84, 0.20)`,e.lineWidth=1.1,e.beginPath(),e.arc(t,n,r*.8,-Math.PI*.85,-Math.PI*.15),e.stroke();let a=r*.58,o=e.createLinearGradient(t-a,n-a,t+a,n+a);o.addColorStop(0,`#3a2011`),o.addColorStop(.35,`#190d07`),o.addColorStop(.75,`#0b0503`),o.addColorStop(1,`#26140a`),e.fillStyle=o,e.beginPath(),e.arc(t,n,a,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(255, 206, 128, 0.62)`,e.lineWidth=1.15,e.beginPath(),e.arc(t,n,a,-Math.PI*.92,Math.PI*.18),e.stroke(),e.strokeStyle=`rgba(130, 68, 28, 0.42)`,e.lineWidth=.85,e.beginPath(),e.arc(t,n,a,Math.PI*.18,Math.PI*1.08),e.stroke(),e.fillStyle=`#070302`;for(let r=0;r<5;r++){let i=r/5*Math.PI*2-.3,o=t+a*.62*Math.cos(i),s=n+a*.62*Math.sin(i);e.beginPath(),e.arc(o,s,1.05,0,Math.PI*2),e.fill()}let s=e.createRadialGradient(t-.8,n-.9,.2,t,n,3);s.addColorStop(0,`#ffd89a`),s.addColorStop(.45,`#8c4c1e`),s.addColorStop(1,`#180c06`),e.fillStyle=s,e.beginPath(),e.arc(t,n,2.7,0,Math.PI*2),e.fill()}function W(e){let t=(t,n,r,i,a)=>{let o=e.createRadialGradient(t,n,1,t,n,r);o.addColorStop(0,`rgba(2, 1, 1, ${a})`),o.addColorStop(.65,`rgba(4, 2, 1, ${(a*.55).toFixed(3)})`),o.addColorStop(1,`rgba(4, 2, 1, 0)`),e.fillStyle=o,e.beginPath(),e.ellipse(t,n,r,i,0,0,Math.PI*2),e.fill()};t(30,54,18,3.4,.96),t(123,54,18,3.4,.96),t(77,54.4,78,3,.72),e.fillStyle=`#090503`,e.fillRect(46,39.2,60,2.6),e.beginPath(),e.arc(109,41.8,2.4,0,Math.PI*2),e.fill(),e.strokeStyle=`#180d07`,e.lineWidth=1.4,e.beginPath(),e.moveTo(64,41.6),e.lineTo(148,41),e.stroke(),e.strokeStyle=`rgba(245, 178, 92, 0.34)`,e.lineWidth=.55,e.beginPath(),e.moveTo(140,40.5),e.lineTo(150,40.4),e.stroke(),e.save(),function(e){e.beginPath(),e.moveTo(4,38),e.lineTo(4,32),e.lineTo(7,30),e.lineTo(7,24),e.bezierCurveTo(7,21,10,19.5,16,19.2),e.lineTo(53,18.2),e.lineTo(67,4.2),e.bezierCurveTo(69.2,2.2,72.2,1.8,76.5,1.8),e.lineTo(96.5,1.8),e.bezierCurveTo(99.5,1.8,101.4,3.4,101.8,6.4),e.lineTo(102.5,19.2),e.lineTo(148,19.4),e.bezierCurveTo(150.8,19.5,152.2,21,152.2,23.8),e.lineTo(152.2,34.8),e.lineTo(155,35.8),e.lineTo(155,39.5),e.lineTo(141,39.8),e.bezierCurveTo(139.2,29.8,132,25.5,123,25.5),e.bezierCurveTo(114,25.5,106.8,29.8,105,39.8),e.lineTo(48,39.8),e.bezierCurveTo(46.2,29.8,39,25.5,30,25.5),e.bezierCurveTo(21,25.5,13.8,29.8,12,39.8),e.lineTo(4,39.2),e.closePath()}(e),e.clip();let n=e.createLinearGradient(0,2,0,41);n.addColorStop(0,`#1e0f07`),n.addColorStop(.24,`#0c0603`),n.addColorStop(.44,`#241108`),n.addColorStop(.54,`#080402`),n.addColorStop(.86,`#040201`),n.addColorStop(1,`#0e0603`),e.fillStyle=n,e.fillRect(0,0,160,45);let r=e.createLinearGradient(4,18,92,24);r.addColorStop(0,`rgba(255, 186, 94, 0.14)`),r.addColorStop(.38,`rgba(218, 124, 42, 0.04)`),r.addColorStop(1,`rgba(0, 0, 0, 0)`),e.fillStyle=r,e.fillRect(4,18,152,24);let i=e.createLinearGradient(8,25.5,151,25.5);i.addColorStop(0,`rgba(255, 224, 156, 0.62)`),i.addColorStop(.38,`rgba(220, 140, 56, 0.28)`),i.addColorStop(1,`rgba(110, 54, 18, 0.12)`),e.fillStyle=i,e.fillRect(8,24.6,143,.95),e.fillStyle=`rgba(2, 1, 1, 0.85)`,e.fillRect(8,25.55,143,1),e.fillStyle=`rgba(180, 108, 42, 0.14)`,e.fillRect(48,37.7,56,.7),e.strokeStyle=`rgba(2, 1, 1, 0.92)`,e.lineWidth=.95,e.beginPath(),e.moveTo(52,18.5),e.lineTo(52,39.5),e.moveTo(96,19.2),e.lineTo(96,39.2),e.moveTo(101.8,19.2),e.lineTo(101.8,39.8),e.stroke(),e.strokeStyle=`rgba(245, 174, 86, 0.24)`,e.lineWidth=.55,e.beginPath(),e.moveTo(102.7,19.6),e.lineTo(102.7,36.5),e.stroke(),e.fillStyle=`#040201`,e.fillRect(85.5,22.8,6.2,1.8),e.fillStyle=`rgba(255, 228, 166, 0.80)`,e.fillRect(86,22.8,5.2,.65),e.fillStyle=`#120804`,e.fillRect(6.5,23.2,2.4,5.6),e.fillStyle=`rgba(255, 224, 154, 0.68)`,e.fillRect(6.5,23.6,1.1,4.4),e.fillStyle=`#240804`,e.fillRect(149.8,22.5,2.4,7.2),e.fillStyle=`rgba(220, 74, 30, 0.26)`,e.fillRect(150.2,23.2,1.3,2.4),e.restore(),e.save(),e.beginPath(),e.moveTo(57.2,17.8),e.lineTo(68.2,5.6),e.lineTo(95.5,5.6),e.lineTo(97.2,17.8),e.closePath(),e.clip();let a=e.createLinearGradient(58,5,96,18);a.addColorStop(0,`rgba(255, 206, 118, 0.48)`),a.addColorStop(.55,`rgba(196, 108, 36, 0.20)`),a.addColorStop(1,`rgba(42, 18, 6, 0.14)`),e.fillStyle=a,e.fillRect(56,4,44,15),e.strokeStyle=`#060201`,e.lineWidth=1.15,e.beginPath(),e.moveTo(64.5,17.8),e.lineTo(69.5,13.4),e.stroke(),e.beginPath(),e.ellipse(70.5,13.2,1.2,3,-.45,0,Math.PI*2),e.stroke(),e.fillStyle=`#060201`,e.beginPath(),e.moveTo(83.5,18),e.lineTo(86.2,10.6),e.quadraticCurveTo(88.2,9.6,91.5,10.2),e.lineTo(93.8,18),e.closePath(),e.fill(),e.fillRect(68.2,6.2,2.8,1.4),e.strokeStyle=`#080302`,e.lineWidth=1,e.beginPath(),e.moveTo(68.8,5.6),e.lineTo(66.2,17.8),e.stroke(),e.fillStyle=`rgba(255, 240, 198, 0.22)`,e.beginPath(),e.moveTo(73,5.6),e.lineTo(81,5.6),e.lineTo(75,17.8),e.lineTo(68,17.8),e.closePath(),e.fill(),e.restore(),e.strokeStyle=`#050201`,e.lineWidth=1.1,e.beginPath(),e.moveTo(57.2,17.8),e.lineTo(68.2,5.6),e.lineTo(95.5,5.6),e.lineTo(97.2,17.8),e.closePath(),e.stroke(),e.strokeStyle=`#120804`,e.lineWidth=.9,e.beginPath(),e.moveTo(61.5,18.2),e.lineTo(59.2,15.2),e.stroke(),e.fillStyle=`#070302`,e.fillRect(56.8,13.4,3.2,4.2),e.fillStyle=`rgba(255, 224, 150, 0.78)`,e.fillRect(56.8,13.4,.8,3.8),e.fillStyle=`#100804`,e.fillRect(2.6,33.2,4.8,5.2),e.fillStyle=`rgba(255, 236, 184, 0.92)`,e.fillRect(2.6,33.2,4.4,1.05),e.fillStyle=`#0d0603`,e.fillRect(150.5,34.8,5.2,4.8),e.fillStyle=`rgba(255, 206, 126, 0.56)`,e.fillRect(150.8,34.8,4.6,.9),U(e,30,41.5,12.5),U(e,123,41.5,12.5),e.save(),e.shadowColor=`rgba(255, 194, 86, 0.85)`,e.shadowBlur=1.6,e.strokeStyle=`rgba(255, 222, 138, 0.94)`,e.lineWidth=1.2,e.lineCap=`round`,e.lineJoin=`round`,e.beginPath(),e.moveTo(9,19.6),e.lineTo(53,18.2),e.lineTo(67,4.2),e.bezierCurveTo(69.2,2.2,72.2,1.8,76.5,1.8),e.lineTo(96.5,1.8),e.bezierCurveTo(99.5,1.8,101.4,3.4,101.8,6.4),e.lineTo(102.5,19.2),e.lineTo(149,19.4),e.stroke(),e.restore(),e.strokeStyle=`rgba(255, 248, 218, 0.88)`,e.lineWidth=.65,e.beginPath(),e.moveTo(10,19.6),e.lineTo(53,18.2),e.lineTo(67,4.2),e.bezierCurveTo(69.2,2.2,72.2,1.8,76.5,1.8),e.lineTo(96.5,1.8),e.stroke(),e.strokeStyle=`rgba(255, 206, 118, 0.76)`,e.lineWidth=1.25,e.beginPath(),e.moveTo(14.5,34.5),e.bezierCurveTo(17,28,23,25.6,30,25.6),e.bezierCurveTo(37,25.6,43,28,45.5,34.5),e.moveTo(107.5,34.5),e.bezierCurveTo(110,28,116,25.6,123,25.6),e.bezierCurveTo(130,25.6,136,28,138.5,34.5),e.stroke()}function G(e,t,n,r,i,a){let o=document.createElement(`canvas`),s=e+n*2,c=t+r*2;o.width=Math.max(1,Math.ceil(s*i)),o.height=Math.max(1,Math.ceil(c*i));let l=o.getContext(`2d`);return l&&(l.setTransform(i,0,0,i,n*i,r*i),a(l)),{canvas:o,totalW:s,totalH:c,padX:n,padY:r}}function te({pointerRef:e,quality:t}){let n=v.useRef(null);return v.useEffect(()=>{let r=n.current;if(!r)return;let i=r.getContext(`2d`,{alpha:!0});if(!i)return;let a=t.tier===`mobile`,o=t.isPortrait,s=t.prefersReducedMotion,c=0,l=0,u=1,d={scale:1,offsetX:0,vbX:0},f=null,p=null,m=null,h=()=>{c=window.innerWidth,l=window.innerHeight,u=Math.min(window.devicePixelRatio||1,a?1.35:2),r.width=Math.max(1,Math.floor(c*u)),r.height=Math.max(1,Math.floor(l*u)),r.style.width=`${c}px`,r.style.height=`${l}px`,i.setTransform(u,0,0,u,0,0);let e=o?590:0,t=o?820:1600,n=c*1.08,s=-c*.04,h=l*(c<=768?.3:.38),g=Math.min(n/t,h/340);d={scale:g,offsetX:s+(n-t*g)*.5,vbX:e};let _=Math.max(1.2,Math.min(4.2,g*u*1.15));f=G(80,170,38,26,_,e=>{e.translate(22,16),function(e){let t=e.createRadialGradient(0,144,3,0,144,24);t.addColorStop(0,`rgba(2, 1, 1, 0.90)`),t.addColorStop(.65,`rgba(4, 2, 1, 0.48)`),t.addColorStop(1,`rgba(4, 2, 1, 0)`),e.fillStyle=t,e.beginPath(),e.ellipse(0,144,24,3.6,0,0,Math.PI*2),e.fill();let n=[{y:144,halfW:15.2},{y:121,halfW:13},{y:95,halfW:10.8},{y:69,halfW:8.6},{y:45,halfW:6.5},{y:24,halfW:4.7},{y:7,halfW:3.3}];e.strokeStyle=`#120905`,e.lineCap=`round`,e.lineWidth=1.15,e.beginPath(),e.moveTo(-7.2,144),e.lineTo(-1.6,7),e.moveTo(7.2,144),e.lineTo(1.6,7),e.stroke(),e.strokeStyle=`rgba(18, 9, 5, 0.72)`,e.lineWidth=.7;for(let t=0;t<n.length-1;t++){let r=n[t],i=n[t+1];e.beginPath(),e.moveTo(-r.halfW*.47,r.y),e.lineTo(i.halfW*.47,i.y),e.moveTo(r.halfW*.47,r.y),e.lineTo(-i.halfW*.47,i.y),e.stroke()}e.strokeStyle=`#170b06`,e.lineWidth=1.3,e.beginPath(),e.moveTo(0,144),e.lineTo(0,4),e.stroke(),e.strokeStyle=`rgba(245, 176, 86, 0.25)`,e.lineWidth=.5,e.beginPath(),e.moveTo(-.5,140),e.lineTo(-.5,8),e.stroke();for(let t=0;t<n.length-1;t++){let r=n[t],i=n[t+1];e.strokeStyle=`#1a0d07`,e.lineWidth=1.15,e.beginPath(),e.moveTo(-r.halfW,r.y),e.lineTo(r.halfW,r.y),e.stroke(),e.strokeStyle=`rgba(245, 174, 82, 0.24)`,e.lineWidth=.5,e.beginPath(),e.moveTo(-r.halfW+.5,r.y-.5),e.lineTo(r.halfW-.5,r.y-.5),e.stroke(),e.strokeStyle=`#160b06`,e.lineWidth=.92,e.beginPath(),e.moveTo(-r.halfW,r.y),e.lineTo(i.halfW,i.y),e.moveTo(r.halfW,r.y),e.lineTo(-i.halfW,i.y),e.stroke(),e.fillStyle=`#201008`,e.fillRect(-r.halfW-1.2,r.y-1.3,2.4,2.6),e.fillRect(r.halfW-1.2,r.y-1.3,2.4,2.6)}e.strokeStyle=`#1b0d07`,e.lineWidth=.7;for(let t=136;t>=16;t-=6.5){let n=(144-t)/137,r=-(15.2*(1-n)+3.3*n);e.beginPath(),e.moveTo(r+1,t),e.lineTo(r+4.8,t),e.stroke()}e.strokeStyle=`#140a06`,e.lineWidth=2.2,e.beginPath(),e.moveTo(-15.2,144),e.lineTo(-3.3,6.5),e.moveTo(15.2,144),e.lineTo(3.3,6.5),e.stroke(),e.save(),e.shadowColor=`rgba(255, 198, 96, 0.72)`,e.shadowBlur=1.2,e.strokeStyle=`rgba(255, 228, 154, 0.88)`,e.lineWidth=.8,e.beginPath(),e.moveTo(-15.8,142),e.lineTo(-3.8,6.5),e.stroke(),e.restore(),e.strokeStyle=`rgba(232, 152, 68, 0.16)`,e.lineWidth=.55,e.beginPath(),e.moveTo(14.5,142),e.lineTo(2.8,7.5),e.stroke(),e.fillStyle=`#1b0d07`,e.fillRect(-7.5,10.5,15,2.4),e.fillStyle=`rgba(255, 202, 118, 0.44)`,e.fillRect(-7.5,10.2,15,.7),e.fillStyle=`#150a05`,e.fillRect(-3.6,-2.5,8.8,7.5),e.fillStyle=`rgba(255, 206, 122, 0.45)`,e.fillRect(-3.6,-2.5,8.2,1),e.strokeStyle=`#190c06`,e.lineWidth=1.6,e.beginPath(),e.moveTo(4,-.5),e.lineTo(28,-2.4),e.stroke(),e.strokeStyle=`#140a05`,e.lineWidth=.9,e.beginPath(),e.moveTo(4,2.8),e.lineTo(22,-.2),e.stroke();let r=e.createLinearGradient(20,-8,34,4);r.addColorStop(0,`#361b0c`),r.addColorStop(.55,`#1b0d07`),r.addColorStop(1,`#0e0604`),e.fillStyle=r,e.beginPath(),e.moveTo(19.5,-5.8),e.lineTo(34.5,-8.5),e.lineTo(33.2,4.4),e.lineTo(19.5,2),e.closePath(),e.fill(),e.strokeStyle=`rgba(7, 3, 2, 0.7)`,e.lineWidth=.7,e.beginPath(),e.moveTo(20,-2.2),e.lineTo(33.8,-3.5),e.moveTo(20,.4),e.lineTo(33.4,.8),e.stroke(),e.strokeStyle=`rgba(255, 212, 134, 0.64)`,e.lineWidth=.95,e.beginPath(),e.moveTo(19.5,-5.8),e.lineTo(34.5,-8.5),e.stroke()}(e)}),p=G(320,212,34,24,_,ee),m=G(162,60,22,18,_,W)};h(),window.addEventListener(`resize`,h);let g=0,_=performance.now(),v=t=>{let n=s?0:(t-_)*.001,r=e?.current?.x||0,a=e?.current?.y||0;i.clearRect(0,0,c,l);let{shoreY:o,horizonY:u}=F(c,l,a),{scale:h,offsetX:y,vbX:b}=d,x=(e,t)=>y+(e-b)*h+r*t,S=e=>o-(340-e)*h,C=x(762,-16)-c*.05,w=o-(o-u)*.22,T=Math.max(c*.28,200),E=i.createRadialGradient(C,w,12,C,w,T);if(E.addColorStop(0,`rgba(255, 198, 108, 0.06)`),E.addColorStop(.45,`rgba(210, 118, 36, 0.02)`),E.addColorStop(1,`rgba(160, 74, 14, 0)`),i.fillStyle=E,i.fillRect(C-T,w-T,T*2,T*2),f){let e=x(992,-9),t=S(194),r=e-(f.padX+22)*h,a=t-(f.padY+16)*h;i.drawImage(f.canvas,r,a,f.totalW*h,f.totalH*h),i.save(),i.translate(e,t),i.scale(h,h);let o=s?.35:n*.28+Math.sin(n*.45)*.08;(function(e,t){e.save(),e.rotate(t),e.strokeStyle=`#180c06`,e.lineWidth=1.05;for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.beginPath(),e.moveTo(0,0),e.lineTo(Math.cos(n)*23.2,Math.sin(n)*23.2),e.stroke()}for(let n=0;n<16;n++){let r=n/16*Math.PI*2,i=r+t,a=Math.max(0,Math.cos(i+2.35)),o=a**6.2,s=Math.round(9+a*18+o*155),c=Math.round(5+a*9+o*98),l=Math.round(3+a*3+o*40);e.save(),e.rotate(r),e.fillStyle=`rgb(${s},${c},${l})`,e.beginPath(),e.moveTo(-.9,-6.2),e.lineTo(1.5,-6.2),e.lineTo(2.7,-23.2+.6),e.lineTo(-1.5,-23.2+.6),e.closePath(),e.fill(),o>.04&&(e.strokeStyle=`rgba(255, 224, 146, ${(.14+o*.8).toFixed(3)})`,e.lineWidth=.55,e.beginPath(),e.moveTo(-.9,-6.2),e.lineTo(-1.5,-23.2+.6),e.stroke()),e.restore()}e.strokeStyle=`#0e0704`,e.lineWidth=1.45,e.beginPath(),e.arc(0,0,23.2,0,Math.PI*2),e.stroke(),e.strokeStyle=`#110804`,e.lineWidth=.95,e.beginPath(),e.arc(0,0,12.2,0,Math.PI*2),e.stroke(),e.save(),e.rotate(-t),e.strokeStyle=`rgba(255, 222, 138, 0.72)`,e.lineWidth=.75,e.beginPath(),e.arc(0,0,23.5,Math.PI*.74,Math.PI*1.38),e.stroke(),e.restore(),e.fillStyle=`#130905`,e.beginPath(),e.arc(0,0,3.6,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(255, 216, 138, 0.78)`,e.beginPath(),e.arc(-.9,-.9,1.35,0,Math.PI*2),e.fill(),e.restore()})(i,o),i.restore()}let D=x(1042,-13),O=S(138);if(!s){let e=D+159*h,t=O+10*h;i.save();for(let r=0;r<7;r++){let a=(n*.12+r/7)%1,o=a*54*h,s=(a**1.35*46+Math.sin(n*.8+r*1.4)*5)*h,c=(3.5+a*15.5)*h,l=Math.sin(a*Math.PI)*.075;if(l<.005)continue;let u=i.createRadialGradient(e+s,t-o,c*.1,e+s,t-o,c);u.addColorStop(0,`rgba(255, 206, 134, ${l.toFixed(3)})`),u.addColorStop(.55,`rgba(120, 68, 28, ${(l*.42).toFixed(3)})`),u.addColorStop(1,`rgba(60, 28, 12, 0)`),i.fillStyle=u,i.beginPath(),i.arc(e+s,t-o,c,0,Math.PI*2),i.fill()}i.restore()}if(p){let e=D-p.padX*h,t=O-p.padY*h;i.drawImage(p.canvas,e,t,p.totalW*h,p.totalH*h);let r=s?1:.9+.07*Math.sin(n*1.65)+.03*Math.sin(n*4.3+1.1);i.save(),i.globalCompositeOperation=`screen`;let a=D+94*h,o=O+160*h,c=52*h,l=i.createRadialGradient(a,o,4*h,a,o,c);l.addColorStop(0,`rgba(255, 194, 92, ${(.14*r).toFixed(3)})`),l.addColorStop(.55,`rgba(218, 108, 28, ${(.045*r).toFixed(3)})`),l.addColorStop(1,`rgba(0, 0, 0, 0)`),i.fillStyle=l,i.fillRect(a-c,o-c,c*2,c*2);let u=D+208*h,d=O+168*h,f=34*h,m=i.createRadialGradient(u,d,3*h,u,d,f);m.addColorStop(0,`rgba(255, 88, 28, ${(.18*r).toFixed(3)})`),m.addColorStop(.55,`rgba(175, 36, 10, ${(.06*r).toFixed(3)})`),m.addColorStop(1,`rgba(0, 0, 0, 0)`),i.fillStyle=m,i.fillRect(u-f,d-f,f*2,f*2),i.restore()}if(m){let e=x(684,-16),t=S(286),n=e-m.padX*h,r=t-m.padY*h;i.drawImage(m.canvas,n,r,m.totalW*h,m.totalH*h)}s||(g=requestAnimationFrame(v))};return g=requestAnimationFrame(v),()=>{cancelAnimationFrame(g),window.removeEventListener(`resize`,h)}},[e,t.isPortrait,t.prefersReducedMotion,t.tier]),D.jsx(`canvas`,{ref:n,className:`horizon-midground-canvas`,"aria-hidden":`true`})}function K(e=51923){let t=e;return()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}function q(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296}function J(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=q(n,r),l=q(n+1,r),u=q(n,r+1),d=q(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}function ne(e,t){let n=0,r=.5,i=e,a=t;for(let e=0;e<4;e++){n+=r*J(i,a);let e=i*1.62+a*1.24+11.7,t=-i*1.24+a*1.62+7.3;i=e,a=t,r*=.5}return n}function re(e,t){let n=J(e*1.9,t*1.9),r=J(e*4.3+5.1,t*4.3+2.7),i=1-Math.abs(n*2-1);return i*i*.68+r*.32}function ie(e,t,n,r,i,a,o,s){let c=6+Math.floor(s()*4),l=[];for(let e=0;e<c;e++){let t=e/c*Math.PI*2+(s()-.5)*.25,n=.76+s()*.34;l.push({x:Math.cos(t)*r*n,y:Math.sin(t)*i*n})}e.save(),e.translate(t,n),e.rotate(a),e.fillStyle=`rgba(2, 1, 1, 0.74)`,e.beginPath(),e.ellipse(r*.35,i*.52,r*1.25,i*.85,.08,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(3, 1, 1, 0.88)`,e.beginPath(),e.ellipse(0,i*.22,r*1.08,i*.92,0,0,Math.PI*2),e.fill();let u=s(),d,f;u<.4?(d=`rgb(${Math.round(52+o*52)},${Math.round(31+o*30)},${Math.round(17+o*14)})`,f=`#0d0604`):u<.75?(d=`rgb(${Math.round(38+o*36)},${Math.round(24+o*22)},${Math.round(15+o*12)})`,f=`#080403`):(d=`rgb(${Math.round(28+o*28)},${Math.round(20+o*18)},${Math.round(16+o*11)})`,f=`#060302`);let p=e.createLinearGradient(-r*.5,-i,r*.4,i);p.addColorStop(0,d),p.addColorStop(.55,`#170b06`),p.addColorStop(1,f),e.fillStyle=p,e.beginPath();for(let t=0;t<l.length;t++){let n=l[t];t===0?e.moveTo(n.x,n.y):e.lineTo(n.x,n.y)}if(e.closePath(),e.fill(),o>.14){e.strokeStyle=`rgba(255, 206, 126, ${(.22+o*.5).toFixed(3)})`,e.lineWidth=Math.max(.55,Math.min(1.3,i*.34)),e.beginPath();let t=Math.floor(c*.52),n=Math.floor(c*.96);for(let r=t;r<=n;r++){let n=l[r%c];r===t?e.moveTo(n.x,n.y):e.lineTo(n.x,n.y)}e.stroke()}e.fillStyle=`rgba(14, 7, 4, 0.55)`,e.beginPath(),e.ellipse(0,i*.72,r*.85,i*.34,0,0,Math.PI*2),e.fill(),e.restore()}function ae(e,t,n,r,i,a,o,s){let c=[{x:t,y:n}],l=t,u=n;for(let e=1;e<=5;e++){let e=r/5;l+=a*e*(.75+s()*.5),u+=(s()-.35)*e*.42,c.push({x:l,y:u})}e.save(),e.lineCap=`round`,e.lineJoin=`round`,e.strokeStyle=`rgba(2, 1, 1, 0.82)`,e.lineWidth=i*1.45,e.beginPath(),e.moveTo(c[0].x+.8,c[0].y+i*.65);for(let t=1;t<c.length;t++)e.lineTo(c[t].x+.8,c[t].y+i*.65);e.stroke();for(let t=0;t<c.length-1;t++){let n=i*(1-t/(c.length-1)*.62),l=c[t],u=c[t+1];if(e.strokeStyle=`rgb(${Math.round(32+o*26)},${Math.round(17+o*14)},${Math.round(9+o*6)})`,e.lineWidth=n,e.beginPath(),e.moveTo(l.x,l.y),e.lineTo(u.x,u.y),e.stroke(),o>.12&&(e.strokeStyle=`rgba(248, 178, 88, ${(.18+o*.38).toFixed(3)})`,e.lineWidth=Math.max(.45,n*.34),e.beginPath(),e.moveTo(l.x,l.y-n*.32),e.lineTo(u.x,u.y-n*.32),e.stroke()),t===2&&s()<.72){let t=l.x+r*.24*a,i=l.y+(s()<.5?1:-1)*(4+s()*5);e.strokeStyle=`#180c06`,e.lineWidth=Math.max(.7,n*.48),e.beginPath(),e.moveTo(l.x,l.y),e.quadraticCurveTo((l.x+t)*.5,l.y+1.5,t,i),e.stroke()}}e.restore()}function oe(e,t,n,r,i,a){let o=a();if(e.save(),e.translate(t,n),e.rotate((a()-.5)*Math.PI*.85),o<.62){let t=(5+a()*9)*r,n=(a()-.5)*2.4*r;e.strokeStyle=`rgba(2, 1, 1, 0.62)`,e.lineWidth=Math.max(.7,1.05*r),e.beginPath(),e.moveTo(-t*.5,.9),e.quadraticCurveTo(0,n+.9,t*.5,.9),e.stroke(),e.strokeStyle=`rgba(${Math.round(78+i*115)},${Math.round(44+i*66)},${Math.round(16+i*26)},${(.55+i*.35).toFixed(3)})`,e.lineWidth=Math.max(.55,.78*r),e.beginPath(),e.moveTo(-t*.5,0),e.quadraticCurveTo(0,n,t*.5,0),e.stroke()}else if(o<.86){let t=(2.2+a()*3)*r,n=(1+a()*1.4)*r;e.fillStyle=`rgba(2, 1, 1, 0.68)`,e.beginPath(),e.ellipse(.5,.8,t*1.05,n*.9,0,0,Math.PI*2),e.fill(),e.fillStyle=`rgb(${Math.round(44+i*42)},${Math.round(22+i*22)},${Math.round(10+i*9)})`,e.beginPath(),e.ellipse(0,0,t,n,0,0,Math.PI*2),e.fill(),i>.2&&(e.strokeStyle=`rgba(248, 178, 86, ${(i*.38).toFixed(3)})`,e.lineWidth=.5,e.beginPath(),e.arc(0,0,t*.7,-Math.PI*.85,-Math.PI*.15),e.stroke())}else{let t=(6+a()*8)*r;e.strokeStyle=`rgba(2, 1, 1, 0.72)`,e.lineWidth=Math.max(.9,1.3*r),e.beginPath(),e.moveTo(-t*.5,.9),e.lineTo(t*.5,.9),e.stroke(),e.strokeStyle=`rgb(${Math.round(36+i*28)},${Math.round(19+i*14)},${Math.round(10+i*7)})`,e.lineWidth=Math.max(.75,1.05*r),e.beginPath(),e.moveTo(-t*.5,0),e.lineTo(t*.5,0),e.moveTo(t*.1,0),e.lineTo(t*.35,-2.5*r),e.stroke()}e.restore()}function se({width:e,fieldH:t,padX:n,padTop:r,terrainRidge:i,isPortrait:a,isLowTier:o}){let s=Math.ceil(e+n*2),c=Math.ceil(t+r+8),l=o?.85:1,u=Math.max(2,Math.floor(s*l)),d=Math.max(2,Math.floor(c*l)),f=document.createElement(`canvas`);f.width=u,f.height=d;let p=f.getContext(`2d`);if(!p)return{canvas:f,totalW:s,totalH:c,padX:n,padTop:r};let m=t=>{let a=Math.max(0,Math.min(1,(t-n+16)/(e+32)))*(i.length-1),o=Math.floor(a),s=Math.min(i.length-1,o+1),c=a-o,l=i[o].dy*(1-c)+i[s].dy*c;return r+1.5+l},h=p.createImageData(u,d),g=h.data,_=n+e*(a?.36:.35),v=new Float32Array(u);for(let e=0;e<u;e++)v[e]=m(e/l)*l;let y=1/Math.max(1,t),b=1/Math.max(1,e);for(let t=0;t<d;t++){let i=(t/l-r)*y,a=Math.max(0,Math.min(1.15,i)),o=1/(.14+a*.86),s=o*5.2,c=1-a*.56,d=.45+a*.95;for(let r=0;r<u;r++){let i=v[r],f=t-i;if(f<-1)continue;let p=f<1?Math.max(0,Math.min(1,(f+1)*.5)):1,m=r/l,h=(m-n-e*.5)*b*o*10.5,y=ne(h*.42+3.1,s*.55+1.4),x=re(h*1.45,s*1.65),S=q(r+Math.imul(t,17),t-Math.imul(r,13)),C=y*.56+x*.34+S*.1,w=.085,T=ne((h+w)*.42+3.1,s*.55+1.4)*.56+re((h+w)*1.45,s*1.65)*.34,E=ne(h*.42+3.1,(s+w)*.55+1.4)*.56+re(h*1.45,(s+w)*1.65)*.34,D=2.65*d,O=(C-T)*D,k=(C-E)*D*1.35,A=1/Math.sqrt(O*O+1+k*k);O*=A;let j=+A;k*=A;let M=J(h*.32+19.4,s*.38+8.2),N=Math.max(0,1-a*5.2)*.42,P=Math.max(0,Math.min(1,(M-.38)*1.55+(.52-y)*.7+N)),F=(m-_)/(e*.52),I=Math.max(.035,Math.exp(-F*F*1.65)),L=-F*.68,R=1/Math.sqrt(L*L+.0576+.94*.94),z=Math.max(0,O*L*R+j*.24*R+k*.94*R),B=.1+.9*Math.max(0,Math.min(1,(C-.2)/.68))**1.65,V=Math.max(0,k)**1.85*(.28+.72*I),H=f<4*l?Math.exp(-Math.max(0,f)/(1.5*l)):0,ee=46+y*24+x*16,U=23+y*12+x*8,W=10+y*5+x*3,G=13+y*7,te=6+y*4,K=3+y*2,ie=ee*(1-P)+G*P,ae=U*(1-P)+te*P,oe=W*(1-P)+K*P,se=.72+S*.56,Y=(.075+z**1.35*1.05*I+V*.62)*B*c*se,X=ie*Y,Z=ae*Y,Q=oe*Y,$=(V*.68+H*.85)*I*c*B;if(X+=$*142,Z+=$*76,Q+=$*22,P>.48&&z>.42){let e=(P-.48)*z**6.5*I*c*.72;X+=e*168,Z+=e*98,Q+=e*34}if(S>.978&&z>.36&&B>.48){let e=(S-.978)/.022*I*c*.95;X+=e*215,Z+=e*148,Q+=e*62}let ce=1-Math.max(0,(a-.44)/.56)*.72,le=(t*u+r)*4;g[le]=Math.max(0,Math.min(255,Math.round(X*ce))),g[le+1]=Math.max(0,Math.min(255,Math.round(Z*ce))),g[le+2]=Math.max(0,Math.min(255,Math.round(Q*ce))),g[le+3]=Math.round(p*255)}}p.putImageData(h,0,0),p.save(),p.scale(l,l),p.beginPath(),p.moveTo(0,c);for(let t=0;t<i.length;t++){let a=i[t],o=n-16+a.u*(e+32),s=r+1.5+a.dy;p.lineTo(o,s)}p.lineTo(s,c),p.closePath(),p.clip();let x=K(84217),S=Math.max(.75,Math.min(1.35,e/1440)),C=(t,n)=>{let r=(t-_)/(e*.64);return Math.max(.14,Math.exp(-r*r*1.28))*(1-n*.52)},w=Math.round((o?24:52)*S);for(let e=0;e<w;e++){let e=x()**1.15*.88,r=n*.3+x()*(s-n*.6),i=m(r)+4+e*t,a=.55+e*1.25,o=(12+x()*28)*a,c=(2.5+x()*6.5)*a,l=p.createRadialGradient(r,i,1,r,i,o);l.addColorStop(0,`rgba(3, 1, 1, 0.42)`),l.addColorStop(1,`rgba(3, 1, 1, 0)`),p.fillStyle=l,p.beginPath(),p.ellipse(r,i,o,c,(x()-.5)*.2,0,Math.PI*2),p.fill()}let T=Math.round((o?9:18)*S);for(let e=0;e<T;e++){let e=.03+x()**1.4*.52,r=n*.4+x()*(s-n*.8),i=m(r)+4+e*t,a=.6+e*1.15;ae(p,r,i,(20+x()*34)*a,(1.5+x()*2.1)*a,x()<.5?1:-1,C(r,e),x)}let E=Math.round((o?70:145)*S),D=[];for(let e=0;e<E;e++){let e=x()**1.18*.86,t=x()<.16,r=.48+e*1.25,i=(t?3.2+x()*4.4:1.1+x()*2.4)*r,a=i*(.42+x()*.26);D.push({row:e,x:n*.25+x()*(s-n*.5),rx:i,ry:a,rot:(x()-.5)*.45})}D.sort((e,t)=>e.row-t.row);for(let e=0;e<D.length;e++){let n=D[e],r=m(n.x)+3+n.row*t,i=C(n.x,n.row);ie(p,n.x,r,n.rx,n.ry,n.rot,i,x)}let O=Math.round((o?65:135)*S);for(let e=0;e<O;e++){let e=x()**1.1*.88,r=n*.25+x()*(s-n*.5);oe(p,r,m(r)+3+e*t,.55+e*1.1,C(r,e),x)}return p.restore(),{canvas:f,totalW:s,totalH:c,padX:n,padTop:r}}var Y=[`#030201`,`#060302`,`#0a0503`,`#100804`,`#160b05`,`#1e0f07`,`#281409`,`#331a0b`,`#40210e`,`#4f2a12`],X=[`#040302`,`#080603`,`#0f0a05`,`#171007`,`#22170a`,`#2f200e`],Z=[`rgba(182, 86, 20, 0.36)`,`rgba(218, 114, 30, 0.50)`,`rgba(244, 148, 42, 0.66)`,`rgba(255, 184, 64, 0.78)`,`rgba(255, 214, 108, 0.88)`,`rgba(255, 240, 174, 0.96)`];function Q(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function $({pointerRef:e,quality:t}){let n=v.useRef(null);return v.useEffect(()=>{let r=n.current;if(!r)return;let i=r.getContext(`2d`,{alpha:!0});if(!i)return;let a=t.tier===`mobile`,o=t.prefersReducedMotion,s=0,c=0,l=1,u=[],d=[],f=[],p=null,m=[],h=[],g=Y.map(()=>[]),_=X.map(()=>[]),v=Z.map(()=>[]),y=[],b=[],x=()=>{let e=918273,n=()=>((e=e*16807%0x7fffffff)-1)/0x7ffffffe,r=Math.max(.72,Math.min(1.38,s/1440));h=[];for(let e=0;e<=64;e++){let t=e/64,r=Math.sin(t*19+.6)*1.4+Math.sin(t*43+2.1)*.75+(n()-.5)*1.1;h.push({u:t,dy:r})}let{shoreY:i}=F(s,c,0),o=Math.max(80,c-i+24);p=se({width:s,fieldH:o,padX:36,padTop:10,terrainRidge:h,isPortrait:t.isPortrait,isLowTier:a});let l=a?[540,560,500,240]:[1080,1140,1020,480];u=[{count:Math.round(l[0]*r),yMin:-.015,yMax:.16,hMin:.075,hMax:.16,lineWidth:1,tipWidth:.68,parallax:11,flexMin:.45,flexMax:.85,rimBoost:1.24},{count:Math.round(l[1]*r),yMin:.1,yMax:.48,hMin:.1,hMax:.23,lineWidth:1.32,tipWidth:.84,parallax:18,flexMin:.6,flexMax:1.08,rimBoost:1.08},{count:Math.round(l[2]*r),yMin:.38,yMax:.86,hMin:.13,hMax:.28,lineWidth:1.78,tipWidth:1.02,parallax:28,flexMin:.74,flexMax:1.26,rimBoost:.88},{count:Math.round(l[3]*r),yMin:.74,yMax:1.12,hMin:.18,hMax:.36,lineWidth:2.55,tipWidth:1.25,parallax:42,flexMin:.88,flexMax:1.42,rimBoost:.66}].map(e=>{let t=[];for(let r=0;r<e.count;r++){let i=(r+n()*.92)/e.count,a=-.05+(i+(Math.sin(i*48)*.0045+(n()-.5)*.008))*1.1,o=e.yMin+n()*(e.yMax-e.yMin),s=n()<.15?1.26:n()<.22?.76:1,c=(e.hMin+n()*(e.hMax-e.hMin))*s,l=(n()-.4)*.62,u=(n()-.5)*.42,d=n()*Math.PI*2,f=1.35+n()*2.1,p=e.flexMin+n()*(e.flexMax-e.flexMin),m=n(),h=n()<.26;t.push({baseXNorm:a,depthRow:o,heightFrac:c,lean:l,curve:u,phase:d,freq:f,flex:p,warmTint:m,isOlive:h})}return t.sort((e,t)=>e.depthRow-t.depthRow),{...e,blades:t}}),d=[];let g=Math.round((a?48:96)*r);for(let e=0;e<g;e++){let e=.06+n()**.85*.82;d.push({baseXNorm:-.03+n()*1.06,depthRow:e,heightFrac:(.16+e*.16)*(.85+n()*.4),lean:(n()-.38)*.55,phase:n()*Math.PI*2,freq:1.05+n()*.9,flex:.95+n()*.55,plumeLen:7+e*10+n()*6,plumeW:1.4+e*1.4+n()*.9,parallax:14+e*24})}d.sort((e,t)=>e.depthRow-t.depthRow),f=[];let _=Math.round((a?28:58)*r);for(let e=0;e<_;e++){let e=.08+n()*.86,t=3+Math.floor(n()*4),r=[];for(let e=0;e<t;e++)r.push({angle:-1.1+e/Math.max(1,t-1)*2.2+(n()-.5)*.35,len:.65+n()*.55,width:1.4+n()*1.8});f.push({baseXNorm:-.02+n()*1.04,depthRow:e,size:(7+e*12)*(.8+n()*.5),kind:n()<.52?`rosette`:`branched`,phase:n()*Math.PI*2,freq:1.2+n()*1.1,parallax:13+e*26,leaves:r})}f.sort((e,t)=>e.depthRow-t.depthRow),m=[];let v=a?18:36;for(let e=0;e<v;e++)m.push({xNorm:n(),yFrac:-.35+n()*1.15,radius:.85+n()*1.75,driftX:.008+n()*.018,bobAmp:4+n()*10,phase:n()*Math.PI*2,twinkleFreq:.8+n()*1.8,parallax:20+n()*28})},S=()=>{s=window.innerWidth,c=window.innerHeight,l=Math.min(window.devicePixelRatio||1,a?1.25:1.65),r.width=Math.max(1,Math.floor(s*l)),r.height=Math.max(1,Math.floor(c*l)),r.style.width=`${s}px`,r.style.height=`${c}px`,i.setTransform(l,0,0,l,0,0),x()};S(),window.addEventListener(`resize`,S);let C=0,w=performance.now(),T=n=>{let r=o?0:(n-w)*.001,a=e?.current?.x||0,l=e?.current?.y||0;i.clearRect(0,0,s,c);let{shoreY:x}=F(s,c,l),S=I(s,c,t.isPortrait,a),E=c-x+12,D=s*(t.isPortrait?.36:.35)-a*10,O=Math.max(18,(S.truck.center-D)*.32),k=Math.max(26,(S.windmill.center-D)*.38),A=Math.max(42,(S.house.center-D)*.42),j=Math.max(26,S.scale*42),M=(e,t)=>{let n=0;if(t<.62){let r=O*.72*(t/.56),i=O*1.18*(t/.56),a=S.truck.left-3+r,o=S.truck.right+3+i,s=10+t*24,c=Q(a-s,a+s*.4,e)*(1-Q(o-s*.4,o+s,e))*(1-Q(.18,.6,t));n=Math.max(n,c*.85)}if(t<.96){let r=A*.72*(t/.92),i=A*1.18*(t/.92),a=S.house.left-6+r,o=S.house.right+12+i,s=14+t*34,c=Q(a-s,a+s*.4,e)*(1-Q(o-s*.4,o+s,e))*(1-Q(.42,.95,t));n=Math.max(n,c*.9)}if(t<.58){let r=S.windmill.center+k*.9*(t/.62),i=Math.abs(e-r);if(i<22){let e=(1-Q(4,22,i))*(1-Q(.2,.58,t));n=Math.max(n,e*.5)}}return n};p&&i.drawImage(p.canvas,-p.padX-a*11,x-p.padTop,p.totalW,p.totalH);let N=i.createLinearGradient(0,x,s,x);N.addColorStop(0,`rgba(160, 80, 22, 0.08)`),N.addColorStop(.36,`rgba(255, 212, 122, 0.58)`),N.addColorStop(.56,`rgba(225, 134, 44, 0.26)`),N.addColorStop(.8,`rgba(80, 34, 10, 0.05)`),N.addColorStop(1,`rgba(16, 6, 2, 0)`),i.strokeStyle=N,i.lineWidth=1.15,i.beginPath();for(let e=0;e<h.length;e++){let t=h[e],n=-16+t.u*(s+32)-a*11,r=x+1.5+t.dy;e===0?i.moveTo(n,r):i.lineTo(n,r)}i.stroke();let P=i.createRadialGradient(D+s*.03,x+E*.05,8,D+s*.03,x+E*.08,s*.38);P.addColorStop(0,`rgba(232, 146, 52, 0.13)`),P.addColorStop(.45,`rgba(128, 62, 16, 0.045)`),P.addColorStop(1,`rgba(8, 3, 2, 0)`),i.fillStyle=P,i.fillRect(0,x+1,s,E);let L=(e,t,n,r,a)=>{let o=x+1,s=x+E*n,c=i.createLinearGradient(0,o,0,s);c.addColorStop(0,`rgba(1, 0, 0, ${a})`),c.addColorStop(.62,`rgba(2, 1, 1, ${(a*.72).toFixed(3)})`),c.addColorStop(1,`rgba(2, 1, 1, 0)`),i.fillStyle=c,i.beginPath(),i.moveTo(e,o),i.lineTo(t,o),i.lineTo(t+r*1.18,s),i.lineTo(e+r*.72,s),i.closePath(),i.fill()};L(S.truck.left-4,S.truck.right+4,.64,O,.92),L(S.windmill.left-2,S.windmill.right+2,.68,k,.72),L(S.house.left-8,S.house.right+12,.96,A,.95);let R=(S.house.porchLeft+S.house.porchRight)*.5,z=Math.max(36,(S.house.porchRight-S.house.porchLeft)*.66),B=i.createRadialGradient(R,x+6,4,R,x+11,z);B.addColorStop(0,`rgba(255, 192, 88, 0.34)`),B.addColorStop(.45,`rgba(210, 108, 28, 0.12)`),B.addColorStop(1,`rgba(180, 82, 16, 0)`),i.fillStyle=B,i.fillRect(R-z,x,z*2,E*.38);let V=i.createRadialGradient(S.house.redDoorCenter,x+6,3,S.house.redDoorCenter,x+10,j*.85);V.addColorStop(0,`rgba(242, 74, 24, 0.32)`),V.addColorStop(.55,`rgba(168, 38, 10, 0.09)`),V.addColorStop(1,`rgba(120, 20, 6, 0)`),i.fillStyle=V,i.fillRect(S.house.redDoorCenter-j*.9,x,j*1.8,E*.34);let H=(e,t)=>{for(let n=0;n<f.length;n++){let o=f[n];if(o.depthRow<e||o.depthRow>=t)continue;let c=o.baseXNorm*s-a*o.parallax;if(c<-30||c>s+30)continue;let u=x+4+o.depthRow*E-l*(o.parallax*.15),d=M(c,o.depthRow),p=Math.abs(c-D)/(s*.56),m=.62+.38*Math.sin(o.baseXNorm*19+o.depthRow*8),h=Math.max(.03,Math.exp(-p*p*1.65))*(1-o.depthRow*.58)*(1-d)*m,g=Math.sin(o.baseXNorm*6.8-r*1.5+o.depthRow*2.2)*.24+Math.sin(r*o.freq+o.phase)*.08,_=Math.round(6+h*26),v=Math.round(4+h*14),y=Math.round(2+h*5);if(o.kind===`rosette`)for(let e=0;e<o.leaves.length;e++){let t=o.leaves[e],n=-Math.PI*.5+t.angle*.65+g,r=o.size*t.len,a=c+Math.cos(n)*r,s=u+Math.sin(n)*r,l=c+Math.cos(n-.22)*r*.55,d=u+Math.sin(n-.22)*r*.55;i.strokeStyle=`rgb(${_},${v},${y})`,i.lineWidth=t.width,i.beginPath(),i.moveTo(c,u),i.quadraticCurveTo(l,d,a,s),i.stroke(),h>.32&&(i.strokeStyle=`rgba(255, 198, 92, ${Math.min(.85,(h-.22)*1.15).toFixed(3)})`,i.lineWidth=Math.max(.45,t.width*.28),i.beginPath(),i.moveTo(l,d),i.lineTo(a,s),i.stroke())}else{let e=c+(g*14+2),t=u-o.size*1.15;i.strokeStyle=`rgb(${_+3},${v+1},${y})`,i.lineWidth=1,i.beginPath(),i.moveTo(c,u),i.quadraticCurveTo(c+g*5,u-o.size*.55,e,t);let n=(c+e)*.52,r=(u+t)*.52;i.moveTo(n,r),i.lineTo(n-o.size*.35+g*5,r-o.size*.32),i.moveTo(n,r+1.5),i.lineTo(n+o.size*.36+g*5,r-o.size*.26),i.stroke(),h>.3&&(i.fillStyle=`rgba(255, 214, 118, ${Math.min(.82,h*.95).toFixed(3)})`,i.beginPath(),i.arc(e,t,1.15,0,Math.PI*2),i.arc(n-o.size*.35+g*5,r-o.size*.32,.95,0,Math.PI*2),i.arc(n+o.size*.36+g*5,r-o.size*.26,.95,0,Math.PI*2),i.fill())}}},ee=(e,t)=>{for(let n=0;n<d.length;n++){let o=d[n];if(o.depthRow<e||o.depthRow>=t)continue;let c=o.baseXNorm*s-a*o.parallax;if(c<-25||c>s+25)continue;let u=x+4+o.depthRow*E-l*(o.parallax*.15),f=Math.max(18,o.heightFrac*E),p=Math.sin(o.baseXNorm*7.4-r*1.55+o.depthRow*2.4)*.65,m=Math.sin(o.baseXNorm*14.8-r*2.45+1.2)*.24,h=Math.sin(r*o.freq+o.phase)*.16,g=(.16+(p+m)*.78+h)*o.flex,_=(o.lean+g*.64)*f,v=c+_,y=u-f+Math.min(f*.3,Math.abs(_)*.28),b=c+_*.38,S=u-f*.58,C=M(c,o.depthRow),w=Math.abs(c-D)/(s*.56),T=.68+.32*Math.sin(o.baseXNorm*16+o.depthRow*6),O=Math.max(.04,Math.exp(-w*w*1.6))*(1-o.depthRow*.44)*(1-C*.92)*T;i.strokeStyle=O>.42?`rgba(54, 26, 9, 0.92)`:`rgba(10, 5, 2, 0.96)`,i.lineWidth=.85+o.depthRow*.55,i.beginPath(),i.moveTo(c,u),i.quadraticCurveTo(b,S,v,y),i.stroke();let k=Math.atan2(y-S,v-b)+Math.PI*.5;i.save(),i.translate(v,y),i.rotate(k),i.fillStyle=O>.4?`rgba(38, 17, 6, 0.96)`:`rgba(9, 4, 2, 0.98)`,i.beginPath(),i.ellipse(0,0,o.plumeW,o.plumeLen*.5,0,0,Math.PI*2),i.fill(),O>.26&&(i.strokeStyle=`rgba(255, 214, 114, ${Math.min(.92,(O-.16)*1.18).toFixed(3)})`,i.lineWidth=Math.max(.6,o.plumeW*.46),i.beginPath(),i.ellipse(-o.plumeW*.18,-o.plumeLen*.05,o.plumeW*.98,o.plumeLen*.48,0,-Math.PI*.9,Math.PI*.15),i.stroke()),i.restore()}};i.lineCap=`round`;let U=Y.length-1,W=X.length-1,G=Z.length-1,te=[[-.1,.2],[.2,.5],[.5,.82],[.82,1.25]];for(let e=0;e<u.length;e++){let t=u[e],n=-a*t.parallax,o=-l*(t.parallax*.15),c=t.blades;for(let e=0;e<g.length;e++)g[e].length=0;for(let e=0;e<_.length;e++)_[e].length=0;for(let e=0;e<v.length;e++)v[e].length=0;y.length=0,b.length=0;for(let e=0;e<c.length;e++){let i=c[e],a=i.baseXNorm*s+n;if(a<-28||a>s+28)continue;let l=x+3+i.depthRow*E+o,u=Math.max(9,i.heightFrac*E),d=Math.sin(i.baseXNorm*7.8-r*1.65+i.depthRow*2.5)*.62,f=Math.sin(i.baseXNorm*16.5-r*2.75+1.4-i.depthRow*3.4)*.28,p=Math.sin(r*i.freq+i.phase)*.2,m=.62+.38*Math.sin(i.baseXNorm*3.2-r*.72),h=(.14+(d+f)*m+p)*i.flex,C=(i.lean+h*.56)*u,w=Math.min(u*.28,Math.abs(C)*.25),T=a+C,O=l-u+w,k=a+C*(.36+i.curve*.3),A=l-u*.55,N=Math.max(0,Math.min(1,i.depthRow)),P=M(a,N),F=Math.abs(a-D)/(s*.55),I=Math.max(.03,Math.exp(-F*F*1.72)),L=.64+.36*Math.sin(i.baseXNorm*22+N*9.5),R=.8+.2*Math.max(0,d),z=1-N*.62,B=Math.min(1,I*z*t.rimBoost*R*L*(1-P)),V=B*.72;if(i.isOlive){let e=Math.max(0,Math.min(W,Math.floor(V*W+.15)));_[e].push(a,l,k,A,T,O)}else{let e=Math.max(0,Math.min(U,Math.floor(V*U+.18)));g[e].push(a,l,k,A,T,O)}if(B>.28){let e=.43999999999999995,t=e*e*a+2*e*.56*k+.56*.56*T,n=e*e*l+2*e*.56*A+.56*.56*O,r=e*k+.56*T,o=e*A+.56*O,s=Math.min(1,(B-.24)*(1.12+i.warmTint*.26)),c=Math.max(0,Math.min(G,Math.floor(s*G)));v[c].push(t,n,r,o,T,O)}else if(N<.3){if(a>S.house.porchLeft-10&&a<S.house.porchRight+10){if(i.warmTint>.48){let e=.45999999999999996,t=e*e*a+2*e*.54*k+.2916*T,n=e*e*l+2*e*.54*A+.2916*O;y.push(t,n,e*k+.54*T,e*A+.54*O,T,O)}}else if(Math.abs(a-S.house.redDoorCenter)<j*.62&&i.warmTint>.52){let e=.45999999999999996,t=e*e*a+2*e*.54*k+.2916*T,n=e*e*l+2*e*.54*A+.2916*O;b.push(t,n,e*k+.54*T,e*A+.54*O,T,O)}}}i.lineWidth=t.lineWidth;for(let e=0;e<g.length;e++){let t=g[e];if(t.length!==0){i.strokeStyle=Y[e],i.beginPath();for(let e=0;e<t.length;e+=6)i.moveTo(t[e],t[e+1]),i.quadraticCurveTo(t[e+2],t[e+3],t[e+4],t[e+5]);i.stroke()}}for(let e=0;e<_.length;e++){let t=_[e];if(t.length!==0){i.strokeStyle=X[e],i.beginPath();for(let e=0;e<t.length;e+=6)i.moveTo(t[e],t[e+1]),i.quadraticCurveTo(t[e+2],t[e+3],t[e+4],t[e+5]);i.stroke()}}i.lineWidth=t.tipWidth;for(let e=0;e<v.length;e++){let t=v[e];if(t.length!==0){i.strokeStyle=Z[e],i.beginPath();for(let e=0;e<t.length;e+=6)i.moveTo(t[e],t[e+1]),i.quadraticCurveTo(t[e+2],t[e+3],t[e+4],t[e+5]);i.stroke()}}if(y.length>0){i.strokeStyle=`rgba(255, 186, 86, 0.42)`,i.beginPath();for(let e=0;e<y.length;e+=6)i.moveTo(y[e],y[e+1]),i.quadraticCurveTo(y[e+2],y[e+3],y[e+4],y[e+5]);i.stroke()}if(b.length>0){i.strokeStyle=`rgba(235, 74, 24, 0.38)`,i.beginPath();for(let e=0;e<b.length;e+=6)i.moveTo(b[e],b[e+1]),i.quadraticCurveTo(b[e+2],b[e+3],b[e+4],b[e+5]);i.stroke()}let[d,f]=te[e];H(d,f),ee(d,f)}if(!o)for(let e=0;e<m.length;e++){let t=m[e],n=((t.xNorm+r*t.driftX)%1.08-.04)*s-a*t.parallax,o=x+t.yFrac*E+Math.sin(r*.7+t.phase)*t.bobAmp-l*6;if(o<x-E*.65||o>c-6)continue;let u=Math.abs(n-D)/(s*.62),d=Math.max(.18,Math.exp(-u*u*1.1))*(.35+.65*(.5+.5*Math.sin(r*t.twinkleFreq+t.phase)))*.42;if(d<.03)continue;let f=i.createRadialGradient(n,o,0,n,o,t.radius*2.6);f.addColorStop(0,`rgba(255, 232, 168, ${d.toFixed(3)})`),f.addColorStop(.45,`rgba(248, 168, 66, ${(d*.45).toFixed(3)})`),f.addColorStop(1,`rgba(220, 120, 32, 0)`),i.fillStyle=f,i.beginPath(),i.arc(n,o,t.radius*2.6,0,Math.PI*2),i.fill()}let K=i.createLinearGradient(0,c-E*.44,0,c);K.addColorStop(0,`rgba(3, 2, 2, 0)`),K.addColorStop(.62,`rgba(4, 2, 2, 0.50)`),K.addColorStop(1,`rgba(2, 1, 2, 0.88)`),i.fillStyle=K,i.fillRect(0,c-E*.44,s,E*.44),o||(C=requestAnimationFrame(T))};return C=requestAnimationFrame(T),()=>{cancelAnimationFrame(C),window.removeEventListener(`resize`,S)}},[e,t.isPortrait,t.prefersReducedMotion,t.tier]),D.jsx(`canvas`,{ref:n,className:`horizon-grass-canvas`,"aria-hidden":`true`})}function ce({pointerRef:e,quality:t}){let[n,r]=v.useState({elapsed:`00:00:00`,fps:60});return v.useEffect(()=>{let e=0,t=performance.now(),n=0,i=t,a=60,o=s=>{n+=1;let c=s-i;if(c>=500){a=Math.max(1,Math.min(240,Math.round(n*1e3/c))),n=0,i=s;let e=Math.floor((s-t)/1e3),o=String(Math.floor(e/3600)).padStart(2,`0`),l=String(Math.floor(e%3600/60)).padStart(2,`0`),u=String(e%60).padStart(2,`0`);r({elapsed:`${o}:${l}:${u}`,fps:a})}e=requestAnimationFrame(o)};return e=requestAnimationFrame(o),()=>cancelAnimationFrame(e)},[]),D.jsxs(`div`,{className:`horizon-stage`,"aria-hidden":`true`,children:[D.jsx(R,{pointerRef:e,quality:t}),D.jsx(te,{pointerRef:e,quality:t}),D.jsx($,{pointerRef:e,quality:t}),D.jsx(`div`,{className:`cinema-vignette`}),D.jsxs(`div`,{className:`horizon-hud`,children:[D.jsxs(`div`,{className:`hud-telemetry`,children:[D.jsxs(`div`,{className:`hud-row`,children:[D.jsx(`span`,{className:`hud-label`,children:`ALT`}),D.jsx(`span`,{className:`hud-val`,children:`2.09 M`}),D.jsx(`span`,{className:`hud-gap`}),D.jsx(`span`,{className:`hud-label`,children:`HORIZON`}),D.jsx(`span`,{className:`hud-val`,children:`17.8 Rₛ`})]}),D.jsxs(`div`,{className:`hud-row`,children:[D.jsx(`span`,{className:`hud-label`,children:`T`}),D.jsx(`span`,{className:`hud-val`,children:n.elapsed}),D.jsx(`span`,{className:`hud-gap`}),D.jsxs(`span`,{className:`hud-val`,children:[n.fps,` FPS`]}),D.jsx(`span`,{className:`hud-sep`,children:`·`}),D.jsx(`span`,{className:`hud-val`,children:`100%`})]})]}),D.jsxs(`div`,{className:`hud-center-title`,children:[D.jsx(`span`,{className:`hud-dots`}),D.jsx(`span`,{className:`hud-title-active`,children:`Aurum`}),D.jsx(`span`,{className:`hud-rule`}),D.jsx(`span`,{className:`hud-title-muted`,children:`Horizonte`})]}),D.jsxs(`div`,{className:`hud-right-scale`,children:[D.jsxs(`div`,{className:`hud-tick-row`,children:[D.jsx(`span`,{children:`70`}),D.jsx(`i`,{})]}),D.jsx(`div`,{className:`hud-tick-minor`}),D.jsx(`div`,{className:`hud-tick-minor`}),D.jsxs(`div`,{className:`hud-tick-row`,children:[D.jsx(`span`,{children:`105`}),D.jsx(`i`,{})]})]})]})]})}y.createRoot(document.getElementById(`root`)).render(D.jsx(v.StrictMode,{children:D.jsx(function(){let e=E(),t=v.useRef(null),n=v.useRef({x:0,y:0}),r=v.useRef({x:0,y:0});return v.useEffect(()=>{let e=e=>{let t=e.clientX/window.innerWidth*2-1,n=e.clientY/window.innerHeight*2-1;r.current.x=Math.max(-1,Math.min(1,t)),r.current.y=Math.max(-1,Math.min(1,n))},i=()=>{r.current.x=0,r.current.y=0};window.addEventListener(`pointermove`,e,{passive:!0}),window.addEventListener(`pointerleave`,i);let a=0,o=()=>{let e=n.current,i=r.current;e.x+=(i.x-e.x)*.055,e.y+=(i.y-e.y)*.055,t.current&&(t.current.style.setProperty(`--px`,e.x.toFixed(4)),t.current.style.setProperty(`--py`,e.y.toFixed(4))),a=requestAnimationFrame(o)};return a=requestAnimationFrame(o),()=>{cancelAnimationFrame(a),window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerleave`,i)}},[]),D.jsxs(`main`,{ref:t,className:`horizon-shell`,children:[D.jsx(P,{pointerRef:n}),D.jsx(ce,{pointerRef:n,quality:e})]})},{})}));