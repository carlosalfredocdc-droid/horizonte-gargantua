import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as t,c as n,i as r,n as i,o as a,r as o,s,t as c,u}from"./r3f-drei-CRPvaJcc.js";import{t as l}from"./react-vendor-CMUB9Wwm.js";import{g as d,i as f,j,m,p,v as g,x}from"./postprocessing-0l84R52e.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var v=e(u(),1),y=e(l(),1),b={spaceVoid:`#02040d`,spaceDeepBlue:`#0b142c`,spaceGalacticBand:`#1a274d`,spaceVioletTint:`#2f1e54`,horizonGlowWarm:`#9e5c32`,horizonGlowGold:`#f2ba7e`,nebulaVioletDeep:`#472580`,nebulaVioletSoft:`#7e52c2`,nebulaIndigo:`#1f3272`,nebulaCyanWhisper:`#275c88`,blackHoleCore:`#fffdf7`,blackHoleGold:`#f6d2a4`,blackHoleAmber:`#d9843e`,blackHoleBronze:`#6e3216`,blackHoleVioletEdge:`#26110b`},_={position:[24,-9,-74],rotation:[.135,.03,.16],scale:10.5,diskInnerRs:2.72,diskOuterRs:12,diskHeightRs:.34,spinSpeed:.4},S={desktop:{fov:46,basePosition:[0,.4,24.5],lookAt:[0,3.8,-50],parallaxX:1.45,parallaxY:.72},mobile:{fov:62,basePosition:[0,.8,36.5],lookAt:[10,2,-50],parallaxX:1.1,parallaxY:.6}},C={bloomThreshold:1.04,bloomSmoothing:.24,bloomIntensity:.42,bloomRadius:.68,vignetteOffset:.3,vignetteDarkness:.4},w={high:{tier:`high`,dpr:[1,1.5],minDpr:.9,maxDpr:1.5,starCount:2200,dustCount:260,nebulaCount:5,nebulaOctaves:4,blackHoleSteps:50,enablePostProcessing:!0},mobile:{tier:`mobile`,dpr:[.85,1.2],minDpr:.75,maxDpr:1.2,starCount:1100,dustCount:120,nebulaCount:3,nebulaOctaves:3,blackHoleSteps:36,enablePostProcessing:!1}};function T(){if(typeof window>`u`)return{...w.high,isPortrait:!1,isMobileViewport:!1,prefersReducedMotion:!1};let e=window.innerWidth,t=window.innerHeight>e,n=e<768||t&&e<900,r=typeof window.matchMedia==`function`&&window.matchMedia(`(pointer: coarse)`).matches,i=typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=typeof navigator<`u`&&(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4||navigator.deviceMemory&&navigator.deviceMemory<=4);return{...n||r&&a?w.mobile:w.high,isPortrait:t,isMobileViewport:n,prefersReducedMotion:i}}function E(){let[e,t]=v.useState(T);return v.useEffect(()=>{let e=null,n=()=>{e&&cancelAnimationFrame(e),e=requestAnimationFrame(()=>{t(T())})},r=typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(`(prefers-reduced-motion: reduce)`):null;return window.addEventListener(`resize`,n),window.addEventListener(`orientationchange`,n),r&&r.addEventListener&&r.addEventListener(`change`,n),()=>{e&&cancelAnimationFrame(e),window.removeEventListener(`resize`,n),window.removeEventListener(`orientationchange`,n),r&&r.removeEventListener&&r.removeEventListener(`change`,n)}},[]),e}var D=n();function O(e){let t=e%0x7fffffff;return t<=0&&(t+=0x7ffffffe),()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}function k({quality:e}){let t=v.useRef(null),n=v.useRef(null),r=v.useRef(null),i=v.useMemo(()=>({uColorVoid:{value:new d(b.spaceVoid)},uColorDeepBlue:{value:new d(b.spaceDeepBlue)},uColorGalactic:{value:new d(b.spaceGalacticBand)},uColorViolet:{value:new d(b.spaceVioletTint)},uHorizonWarm:{value:new d(b.horizonGlowWarm)},uHorizonGold:{value:new d(b.horizonGlowGold)},uTime:{value:0}}),[]),o=v.useMemo(()=>typeof window<`u`?Math.min(window.devicePixelRatio||1,1.8):1,[]),{starGeometry:s,starUniforms:c}=v.useMemo(()=>{let t=e.starCount,n=O(42071),r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t),s=new Float32Array(t),c=[new d(`#cadcff`),new d(`#e8f0ff`),new d(`#f7f8fc`),new d(`#fff2dc`),new d(`#ffdcb0`)];for(let e=0;e<t;e++){let t=n(),o=n(),u=2*Math.PI*t,l=Math.acos(2*o-1),d=110+n()*130;r[e*3]=d*Math.sin(l)*Math.cos(u),r[e*3+1]=d*Math.cos(l),r[e*3+2]=d*Math.sin(l)*Math.sin(u);let f=c[Math.floor(n()*c.length)],j=.45+n()**2.2*.65;i[e*3]=f.r*j,i[e*3+1]=f.g*j,i[e*3+2]=f.b*j,a[e]=.8+n()**3.6*2.8,s[e]=n()}let u=new m;return u.setAttribute(`position`,new p(r,3)),u.setAttribute(`aColor`,new p(i,3)),u.setAttribute(`aSize`,new p(a,1)),u.setAttribute(`aPhase`,new p(s,1)),{starGeometry:u,starUniforms:{uTime:{value:0},uPixelRatio:{value:o}}}},[e.starCount,o]),{dustGeometry:u,dustUniforms:l}=v.useMemo(()=>{let t=e.dustCount,n=O(77319),r=new Float32Array(t*3),i=new Float32Array(t),a=new Float32Array(t),s=new Float32Array(t);for(let e=0;e<t;e++)r[e*3]=(n()-.5)*36,r[e*3+1]=-5.5+n()*12.5,r[e*3+2]=4+n()*14,i[e]=.25+n()*.65,a[e]=.55+n()**2.6*1.9,s[e]=n();let c=new m;return c.setAttribute(`position`,new p(r,3)),c.setAttribute(`aSpeed`,new p(i,1)),c.setAttribute(`aSize`,new p(a,1)),c.setAttribute(`aPhase`,new p(s,1)),{dustGeometry:c,dustUniforms:{uTime:{value:0},uPixelRatio:{value:o}}}},[e.dustCount,o]);return a((e,i)=>{let a=Math.min(i,.05);t.current&&(t.current.uniforms.uTime.value+=a),n.current&&(n.current.uniforms.uTime.value+=a),r.current&&(r.current.uniforms.uTime.value+=a)}),D.jsxs(`group`,{name:`twilight-sky`,children:[D.jsxs(`mesh`,{renderOrder:-20,frustumCulled:!1,children:[D.jsx(`sphereGeometry`,{args:[260,48,32]}),D.jsx(`shaderMaterial`,{ref:t,vertexShader:`
  varying vec3 vWorldDir;

  void main() {
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,fragmentShader:`
  precision highp float;

  uniform vec3 uColorVoid;
  uniform vec3 uColorDeepBlue;
  uniform vec3 uColorGalactic;
  uniform vec3 uColorViolet;
  uniform vec3 uHorizonWarm;
  uniform vec3 uHorizonGold;
  uniform float uTime;

  varying vec3 vWorldDir;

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

  float fbm(vec3 p) {
    float value = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amp * noise3D(p);
      p = p * 2.03 + vec3(13.1, 7.7, 5.3);
      amp *= 0.5;
    }
    return value;
  }

  float ditherHash(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    vec3 dir = normalize(vWorldDir);

    // Elevation relative to Earth horizon plane
    float elev = clamp(dir.y + 0.14, 0.0, 1.0);
    vec3 col = mix(uColorDeepBlue, uColorVoid, pow(elev, 0.72));

    // Subtle tilted galactic band high in the night sky
    vec3 galacticNormal = normalize(vec3(0.36, 0.80, 0.48));
    float bandDist = abs(dot(dir, galacticNormal));
    float bandMask = exp(-bandDist * bandDist * 7.4) * smoothstep(0.06, 0.45, elev);
    float cloudA = fbm(dir * 3.1 + vec3(0.0, uTime * 0.002, 0.0));
    col += uColorGalactic * bandMask * smoothstep(0.28, 0.84, cloudA) * 0.85;

    // Subtle deep violet night-sky pockets
    float violetPatch = smoothstep(0.42, 0.84, fbm(dir * 2.4 + vec3(3.4, -1.8, 2.2)));
    col += uColorViolet * violetPatch * smoothstep(0.05, 0.50, elev) * 0.28;

    // Atmospheric twilight scattering along the horizon driven by Gargantua's golden-amber backlight
    float horizonBand = exp(-pow(max(0.0, dir.y + 0.12) / 0.26, 1.55));
    float centerGlow = exp(-pow(abs(dir.x - 0.05) / 0.72, 2.0));
    float lowHaze = exp(-pow(max(0.0, dir.y + 0.16) / 0.11, 1.6));

    // Subtle drifting high-altitude wispy twilight clouds catching warm backlight
    float cloudWisp = fbm(vec3(dir.x * 5.2 + uTime * 0.006, dir.y * 14.0, dir.z * 3.0));
    float wisps = smoothstep(0.38, 0.82, cloudWisp) * horizonBand * 0.35;

    col += vec3(.019,.024,.018) + vec3(.018,.013,.011)*cloudA;
    col += mix(uHorizonWarm, vec3(.26,.154,.109), .68) * horizonBand * (0.18 + 0.20 * centerGlow + wisps*.62);
    col += uHorizonGold * lowHaze * (.056 + .152 * centerGlow);

    float dither = (ditherHash(gl_FragCoord.xy) - 0.5) / 255.0;
    col += vec3(dither);

    gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
  }
`,uniforms:i,side:1,depthWrite:!1})]}),D.jsx(`points`,{geometry:s,renderOrder:-10,frustumCulled:!1,children:D.jsx(`shaderMaterial`,{ref:n,vertexShader:`
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vTwinkle;
  varying float vElevFade;

  void main() {
    vColor = aColor;
    vTwinkle = 0.74 + 0.26 * sin(uTime * (0.7 + fract(aPhase) * 1.4) + aPhase * 6.2831);
    // Stars fade naturally into the bright atmospheric twilight haze near the ground horizon
    vec3 dir = normalize(position);
    vElevFade = smoothstep(-0.08, 0.26, dir.y);

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aSize * uPixelRatio * (210.0 / max(-mvPosition.z, 1.0));
  }
`,fragmentShader:`
  precision mediump float;

  varying vec3 vColor;
  varying float vTwinkle;
  varying float vElevFade;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float core = exp(-d * d * 28.0);
    float halo = exp(-d * d * 7.5) * 0.42;
    float alpha = clamp((core + halo) * vTwinkle * vElevFade, 0.0, 1.0);
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(vColor, alpha);
  }
`,uniforms:c,transparent:!0,depthWrite:!1,blending:2})}),D.jsx(`points`,{geometry:u,renderOrder:8,frustumCulled:!1,children:D.jsx(`shaderMaterial`,{ref:r,vertexShader:`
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
    gl_FragColor = vec4(vec3(1.0, 0.80, 0.56), clamp(glow * vAlpha, 0.0, 0.42));
  }
`,uniforms:l,transparent:!0,depthWrite:!1,blending:2})})]})}function A({quality:e}){let t=v.useRef(null),n=v.useRef(null),r=v.useMemo(()=>new x,[]),i=v.useMemo(()=>({uTime:{value:0},uScale:{value:_.scale},uDiskInner:{value:_.diskInnerRs},uDiskOuter:{value:_.diskOuterRs},uDiskHeight:{value:_.diskHeightRs},uSpinSpeed:{value:_.spinSpeed},uMaxSteps:{value:e.blackHoleSteps},uDetailTier:{value:+(e.tier===`high`)},uModelMatrix:{value:new x},uInvModelMatrix:{value:new x},uColorCore:{value:new d(b.blackHoleCore)},uColorGold:{value:new d(b.blackHoleGold)},uColorAmber:{value:new d(b.blackHoleAmber)},uColorBronze:{value:new d(b.blackHoleBronze)},uColorViolet:{value:new d(b.blackHoleVioletEdge)},uSpaceVoid:{value:new d(b.spaceVoid)},uSpaceGalactic:{value:new d(b.spaceGalacticBand)},uSpaceViolet:{value:new d(b.spaceVioletTint)}}),[]);a((i,a)=>{let o=Math.min(a,.05),s=t.current,c=n.current;if(!s||!c)return;c.uniforms.uTime.value+=o,c.uniforms.uMaxSteps.value=e.blackHoleSteps,c.uniforms.uDetailTier.value=+(e.tier===`high`);let u=i.clock.elapsedTime;s.rotation.x=_.rotation[0]+Math.sin(u*.09)*.012,s.rotation.z=_.rotation[2]+Math.cos(u*.07)*.01,s.updateMatrixWorld(),c.uniforms.uModelMatrix.value.copy(s.matrixWorld),r.copy(s.matrixWorld).invert(),c.uniforms.uInvModelMatrix.value.copy(r)});let o=_.diskOuterRs*_.scale*1.22;return D.jsxs(`mesh`,{ref:t,name:`gargantua-black-hole`,position:_.position,rotation:_.rotation,renderOrder:0,frustumCulled:!1,children:[D.jsx(`sphereGeometry`,{args:[o,40,32]}),D.jsx(`shaderMaterial`,{ref:n,vertexShader:`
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
`,uniforms:i,side:1,transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205})]})}function h({quality:e,pointerRef:t}){let{camera:n}=s(),r=v.useMemo(()=>new j,[]),i=e.isPortrait||e.isMobileViewport?S.mobile:S.desktop;return v.useEffect(()=>{n.fov=i.fov,n.position.set(...i.basePosition),n.lookAt(...i.lookAt),n.updateProjectionMatrix()},[n,i]),a((a,o)=>{let s=Math.min(o,.05),c=a.clock.elapsedTime,u=t.current.x,l=t.current.y,d=e.prefersReducedMotion?0:Math.sin(c*.34)*.14,f=e.prefersReducedMotion?0:Math.cos(c*.22)*.18,j=i.basePosition[0]+u*i.parallaxX+f,m=i.basePosition[1]-l*i.parallaxY+d,p=i.basePosition[2],g=Math.min(1,s*2.8);n.position.x+=(j-n.position.x)*g,n.position.y+=(m-n.position.y)*g,n.position.z+=(p-n.position.z)*g,r.set(i.lookAt[0]+u*.65,i.lookAt[1]-l*.45,i.lookAt[2]),n.lookAt(r)}),null}var M=`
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
`,N=class extends f{constructor(){super(`CinemaOutputEffect`,M,{})}};function P({enabled:e}){let t=v.useMemo(()=>new N,[]);return v.useEffect(()=>()=>{t.dispose()},[t]),e?D.jsxs(i,{multisampling:0,frameBufferType:g,children:[D.jsx(c,{mipmapBlur:!0,luminanceThreshold:C.bloomThreshold,luminanceSmoothing:C.bloomSmoothing,intensity:C.bloomIntensity,radius:C.bloomRadius}),D.jsx(o,{eskil:!1,offset:C.vignetteOffset,darkness:C.vignetteDarkness}),D.jsx(`primitive`,{object:t})]}):null}function F({pointerRef:e}){let n=E(),[i,a]=v.useState(n.maxDpr);v.useEffect(()=>{a(n.maxDpr)},[n.maxDpr]);let o=v.useCallback(()=>{a(e=>Math.min(n.maxDpr,+(e+.15).toFixed(2)))},[n.maxDpr]),s=v.useCallback(()=>{a(e=>Math.max(n.minDpr,+(e-.15).toFixed(2)))},[n.minDpr]),c=n.isPortrait||n.isMobileViewport?S.mobile:S.desktop;return D.jsx(`div`,{className:`sky-canvas-wrapper`,children:D.jsxs(t,{dpr:i,camera:{position:c.basePosition,fov:c.fov,near:.1,far:600},gl:{antialias:!n.enablePostProcessing&&n.tier===`high`,powerPreference:`high-performance`,toneMapping:4,toneMappingExposure:1.04},children:[D.jsx(`color`,{attach:`background`,args:[`#02040d`]}),D.jsx(r,{ms:350,iterations:8,threshold:.75,onIncline:o,onDecline:s}),D.jsxs(v.Suspense,{fallback:null,children:[D.jsx(k,{quality:n}),D.jsx(A,{quality:n}),D.jsx(h,{quality:n,pointerRef:e}),D.jsx(P,{enabled:n.enablePostProcessing})]})]})})}function I({isPortrait:e=!1}){return D.jsxs(`div`,{className:`horizon-stage`,"aria-hidden":`true`,children:[D.jsx(`div`,{className:`horizon-atmo-glow`}),D.jsxs(`svg`,{className:`horizon-svg`,viewBox:e?`430 -620 745 1520`:`0 0 1600 900`,preserveAspectRatio:e?`xMidYMax meet`:`xMidYMax slice`,xmlns:`http://www.w3.org/2000/svg`,children:[D.jsxs(`defs`,{children:[D.jsxs(`linearGradient`,{id:`farHillGrad`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[D.jsx(`stop`,{offset:`0%`,stopColor:`#1b1214`}),D.jsx(`stop`,{offset:`22%`,stopColor:`#0d0a0f`}),D.jsx(`stop`,{offset:`100%`,stopColor:`#050508`})]}),D.jsxs(`linearGradient`,{id:`groundGrad`,x1:`0.52`,y1:`0`,x2:`0.48`,y2:`1`,children:[D.jsx(`stop`,{offset:`0%`,stopColor:`#261914`}),D.jsx(`stop`,{offset:`14%`,stopColor:`#120d10`}),D.jsx(`stop`,{offset:`48%`,stopColor:`#08070b`}),D.jsx(`stop`,{offset:`100%`,stopColor:`#030306`})]}),D.jsxs(`linearGradient`,{id:`castShadowGrad`,x1:`0.5`,y1:`0`,x2:`0.2`,y2:`1`,children:[D.jsx(`stop`,{offset:`0%`,stopColor:`#010103`,stopOpacity:`0.82`}),D.jsx(`stop`,{offset:`65%`,stopColor:`#010103`,stopOpacity:`0.45`}),D.jsx(`stop`,{offset:`100%`,stopColor:`#010103`,stopOpacity:`0`})]}),D.jsxs(`linearGradient`,{id:`rimLightGold`,x1:`0.5`,y1:`0`,x2:`0.5`,y2:`1`,children:[D.jsx(`stop`,{offset:`0%`,stopColor:`#ffdfba`,stopOpacity:`0.92`}),D.jsx(`stop`,{offset:`45%`,stopColor:`#e8a464`,stopOpacity:`0.55`}),D.jsx(`stop`,{offset:`100%`,stopColor:`#a05a32`,stopOpacity:`0`})]}),D.jsxs(`radialGradient`,{id:`horizonSunMist`,cx:`54%`,cy:`62%`,r:`48%`,children:[D.jsx(`stop`,{offset:`0%`,stopColor:`#ffd8a8`,stopOpacity:`0.24`}),D.jsx(`stop`,{offset:`40%`,stopColor:`#d98c4a`,stopOpacity:`0.11`}),D.jsx(`stop`,{offset:`100%`,stopColor:`#000000`,stopOpacity:`0`})]}),D.jsxs(`filter`,{id:`softWarmGlow`,x:`-60%`,y:`-60%`,width:`220%`,height:`220%`,children:[D.jsx(`feGaussianBlur`,{stdDeviation:`4.5`,result:`blur`}),D.jsxs(`feMerge`,{children:[D.jsx(`feMergeNode`,{in:`blur`}),D.jsx(`feMergeNode`,{in:`SourceGraphic`})]})]}),D.jsx(`filter`,{id:`smokeBlur`,x:`-50%`,y:`-50%`,width:`200%`,height:`200%`,children:D.jsx(`feGaussianBlur`,{stdDeviation:`5`})}),D.jsx(`filter`,{id:`shadowBlur`,x:`-20%`,y:`-20%`,width:`140%`,height:`140%`,children:D.jsx(`feGaussianBlur`,{stdDeviation:`4.5`})})]}),D.jsx(`rect`,{x:`0`,y:`340`,width:`1600`,height:`560`,fill:`url(#horizonSunMist)`}),D.jsxs(`g`,{className:`layer-far`,children:[D.jsx(`path`,{d:`M -60 636 Q 180 618 420 627 T 920 623 T 1360 629 T 1660 622 L 1660 940 L -60 940 Z`,fill:`url(#farHillGrad)`}),D.jsx(`path`,{d:`M -60 636 Q 180 618 420 627 T 920 623 T 1360 629 T 1660 622`,fill:`none`,stroke:`#f2c088`,strokeOpacity:`0.28`,strokeWidth:`1.6`}),D.jsx(`path`,{d:`M 118 628 C 122 608 134 606 138 627 M 142 627 C 148 602 166 600 172 626 M 1390 627 C 1396 608 1412 606 1418 627 M 1426 626 C 1434 611 1446 610 1451 626`,fill:`#0d0a10`})]}),D.jsxs(`g`,{className:`layer-house`,children:[D.jsx(`path`,{d:`M -60 644 Q 320 635 760 640 T 1660 645 L 1660 940 L -60 940 Z`,fill:`url(#groundGrad)`}),D.jsx(`ellipse`,{cx:`835`,cy:`656`,rx:`460`,ry:`18`,fill:`#e6a364`,opacity:`0.09`}),D.jsxs(`g`,{stroke:`#140f12`,strokeWidth:`1.5`,opacity:`0.82`,children:[D.jsx(`line`,{x1:`360`,y1:`646`,x2:`650`,y2:`646`}),D.jsx(`line`,{x1:`360`,y1:`651`,x2:`650`,y2:`651`}),D.jsx(`line`,{x1:`395`,y1:`641`,x2:`395`,y2:`656`}),D.jsx(`line`,{x1:`440`,y1:`641`,x2:`440`,y2:`656`}),D.jsx(`line`,{x1:`485`,y1:`641`,x2:`485`,y2:`656`}),D.jsx(`line`,{x1:`605`,y1:`641`,x2:`605`,y2:`656`}),D.jsx(`line`,{x1:`644`,y1:`642`,x2:`644`,y2:`656`})]}),D.jsxs(`g`,{transform:`translate(502, 588) scale(0.78)`,children:[D.jsx(`polygon`,{points:`18,74 134,74 -72,126 -142,112`,fill:`url(#castShadowGrad)`,filter:`url(#shadowBlur)`}),D.jsx(`g`,{className:`house-smoke`,filter:`url(#smokeBlur)`,children:D.jsx(`path`,{d:`M 102 8 C 106 -8 124 -16 142 -24 C 158 -31 178 -34 196 -42`,fill:`none`,stroke:`#d6b292`,strokeOpacity:`0.16`,strokeWidth:`7`,strokeLinecap:`round`})}),D.jsx(`rect`,{x:`97`,y:`10`,width:`9`,height:`22`,fill:`#0b080d`}),D.jsx(`rect`,{x:`24`,y:`34`,width:`92`,height:`40`,fill:`#09070c`}),D.jsx(`polygon`,{points:`14,36 70,4 126,36`,fill:`#08060b`}),D.jsx(`polygon`,{points:`116,44 146,52 146,74 116,74`,fill:`#0a080d`}),D.jsx(`polygon`,{points:`6,52 24,44 24,52`,fill:`#09070c`}),D.jsx(`line`,{x1:`10`,y1:`52`,x2:`10`,y2:`74`,stroke:`#0c090e`,strokeWidth:`2.2`}),D.jsx(`line`,{x1:`20`,y1:`52`,x2:`20`,y2:`74`,stroke:`#0c090e`,strokeWidth:`2.2`}),D.jsx(`line`,{x1:`136`,y1:`53`,x2:`136`,y2:`74`,stroke:`#0c090e`,strokeWidth:`2.2`}),D.jsx(`polyline`,{points:`70,4 126,36`,fill:`none`,stroke:`#ffd4a3`,strokeOpacity:`0.72`,strokeWidth:`1.6`}),D.jsx(`line`,{x1:`116`,y1:`44`,x2:`146`,y2:`52`,stroke:`#f0b072`,strokeOpacity:`0.52`,strokeWidth:`1.3`}),D.jsx(`line`,{x1:`106`,y1:`10`,x2:`106`,y2:`24`,stroke:`#f2ba82`,strokeOpacity:`0.45`,strokeWidth:`1.1`}),D.jsxs(`g`,{className:`house-window-glow`,filter:`url(#softWarmGlow)`,children:[D.jsx(`rect`,{x:`44`,y:`47`,width:`11`,height:`13`,rx:`0.8`,fill:`#ffb86c`,opacity:`0.82`}),D.jsx(`rect`,{x:`82`,y:`47`,width:`11`,height:`13`,rx:`0.8`,fill:`#ffad5c`,opacity:`0.68`}),D.jsx(`rect`,{x:`64`,y:`21`,width:`9`,height:`8`,rx:`0.6`,fill:`#ffbe78`,opacity:`0.52`})]}),D.jsxs(`g`,{stroke:`#140c0a`,strokeWidth:`0.9`,children:[D.jsx(`line`,{x1:`49.5`,y1:`47`,x2:`49.5`,y2:`60`}),D.jsx(`line`,{x1:`44`,y1:`53.5`,x2:`55`,y2:`53.5`}),D.jsx(`line`,{x1:`87.5`,y1:`47`,x2:`87.5`,y2:`60`}),D.jsx(`line`,{x1:`82`,y1:`53.5`,x2:`93`,y2:`53.5`})]}),D.jsxs(`g`,{transform:`translate(-26, -12)`,opacity:`0.78`,children:[D.jsx(`polygon`,{points:`10,86 15,24 18,24 23,86`,fill:`none`,stroke:`#0d0a10`,strokeWidth:`1.6`}),D.jsx(`line`,{x1:`12`,y1:`60`,x2:`21`,y2:`60`,stroke:`#0d0a10`,strokeWidth:`1.2`}),D.jsx(`line`,{x1:`13`,y1:`42`,x2:`20`,y2:`42`,stroke:`#0d0a10`,strokeWidth:`1.2`}),D.jsxs(`g`,{className:`windmill-blades`,transform:`translate(16.5, 24)`,children:[D.jsx(`line`,{x1:`-13`,y1:`0`,x2:`13`,y2:`0`,stroke:`#181218`,strokeWidth:`1.8`}),D.jsx(`line`,{x1:`0`,y1:`-13`,x2:`0`,y2:`13`,stroke:`#181218`,strokeWidth:`1.8`}),D.jsx(`line`,{x1:`-9`,y1:`-9`,x2:`9`,y2:`9`,stroke:`#181218`,strokeWidth:`1.4`}),D.jsx(`line`,{x1:`-9`,y1:`9`,x2:`9`,y2:`-9`,stroke:`#181218`,strokeWidth:`1.4`}),D.jsx(`circle`,{r:`2.2`,fill:`#e6b07a`,opacity:`0.45`})]})]})]})]}),D.jsx(`g`,{className:`layer-pickup`,children:D.jsxs(`g`,{transform:`translate(918, 646) scale(0.92)`,children:[D.jsx(`polygon`,{points:`18,86 244,86 122,158 -135,146`,fill:`url(#castShadowGrad)`,filter:`url(#shadowBlur)`}),D.jsx(`ellipse`,{cx:`132`,cy:`88`,rx:`116`,ry:`7.5`,fill:`#010103`,opacity:`0.92`}),D.jsx(`path`,{d:`
                M 16 74
                L 16 54
                C 16 49 20 45 27 44
                L 84 41
                L 106 16
                C 110 12 115 10 122 10
                L 166 10
                C 171 10 175 13 176 18
                L 180 42
                L 246 42
                C 251 42 254 45 254 50
                L 254 71
                L 258 73
                L 258 79
                L 240 80
                C 238 66 226 57 212 57
                C 198 57 186 66 184 80
                L 86 80
                C 84 66 72 57 58 57
                C 44 57 32 66 30 80
                L 12 79
                L 12 74
                Z
              `,fill:`#060509`}),D.jsx(`path`,{d:`M 92 41 L 111 18 L 142 18 L 142 41 Z`,fill:`#c9854c`,opacity:`0.28`}),D.jsx(`path`,{d:`M 148 18 L 170 18 L 173 41 L 148 41 Z`,fill:`#a8683c`,opacity:`0.20`}),D.jsx(`path`,{d:`M 98 37 L 91 34 L 91 41 L 97 41 Z`,fill:`#07060a`}),D.jsx(`circle`,{cx:`58`,cy:`79`,r:`19`,fill:`#040407`}),D.jsx(`circle`,{cx:`58`,cy:`79`,r:`10.5`,fill:`#100d12`}),D.jsx(`circle`,{cx:`58`,cy:`79`,r:`4`,fill:`#2b201c`}),D.jsx(`circle`,{cx:`212`,cy:`79`,r:`19`,fill:`#040407`}),D.jsx(`circle`,{cx:`212`,cy:`79`,r:`10.5`,fill:`#100d12`}),D.jsx(`circle`,{cx:`212`,cy:`79`,r:`4`,fill:`#2b201c`}),D.jsx(`path`,{d:`M 22 44 L 84 41 L 106 16 C 110 12 115 10 122 10 L 166 10 C 171 10 175 13 176 18 L 180 42 L 248 42`,fill:`none`,stroke:`url(#rimLightGold)`,strokeWidth:`2.1`,strokeLinecap:`round`}),D.jsx(`path`,{d:`M 17 52 L 23 45`,fill:`none`,stroke:`#ffd4a3`,strokeOpacity:`0.65`,strokeWidth:`1.4`}),D.jsx(`rect`,{className:`pickup-taillight`,x:`249`,y:`48`,width:`5`,height:`10`,rx:`1.5`,fill:`#ff5c38`,filter:`url(#softWarmGlow)`})]})}),D.jsx(`g`,{className:`layer-person`,children:D.jsxs(`g`,{transform:`translate(800, 668)`,children:[D.jsx(`polygon`,{points:`-16,170 20,170 -92,292 -184,276`,fill:`url(#castShadowGrad)`,filter:`url(#shadowBlur)`}),D.jsx(`ellipse`,{cx:`-10`,cy:`171`,rx:`14`,ry:`3.6`,fill:`#010103`,opacity:`0.94`}),D.jsx(`ellipse`,{cx:`13`,cy:`171`,rx:`15`,ry:`3.8`,fill:`#010103`,opacity:`0.94`}),D.jsxs(`g`,{className:`person-breathe`,children:[D.jsx(`path`,{d:`
                  M -19 162 L -20 168 C -20 170 -18 171 -14 171 L -6 171 C -4 171 -3 169 -4 167 L -7 162 Z
                  M 7 162 L 6 168 C 6 170 8 171 12 171 L 21 171 C 23 171 23 169 21 167 L 17 162 Z
                `,fill:`#030306`}),D.jsx(`path`,{d:`
                  M -19.5 104
                  L -20.5 129
                  C -20.8 140 -19.5 151 -18.5 163
                  L -7.2 163
                  C -5.8 151 -4.6 138 -3.2 124
                  L -1.2 114
                  C -0.4 111 0.6 111 1.4 114
                  L 3.2 124
                  C 4.6 138 6.2 151 7.6 163
                  L 18.0 163
                  C 19.2 151 20.5 140 20.2 129
                  L 19.5 104
                  Z
                `,fill:`#040407`}),D.jsx(`path`,{className:`person-coat`,d:`
                  M -6.2 29.5
                  C -10.5 31.5 -16.5 33.2 -21.5 35.8
                  C -25.2 37.8 -27.2 41.2 -27.8 46.5
                  C -28.6 54.0 -29.8 64.5 -30.5 72.5
                  C -31.0 78.2 -28.8 84.5 -24.5 91.5
                  L -21.2 96.2
                  C -21.6 100.5 -21.8 103.5 -21.2 106.5
                  C -10.0 109.2 9.5 109.2 21.0 106.4
                  C 21.8 103.2 21.6 99.8 21.2 95.8
                  L 24.8 91.0
                  C 29.2 84.2 31.2 78.0 30.8 72.2
                  C 30.0 64.2 28.8 53.8 27.9 46.2
                  C 27.2 41.0 25.0 37.6 21.2 35.6
                  C 16.2 33.0 10.5 31.5 6.2 29.5
                  Z
                `,fill:`#050408`}),D.jsx(`path`,{d:`M -21.2 54 C -22.2 65 -21.4 76 -18.8 85 M 21.2 54 C 22.0 65 21.2 76 18.6 85`,fill:`none`,stroke:`#0f0c14`,strokeWidth:`1.2`,strokeLinecap:`round`}),D.jsx(`path`,{d:`M -7.6 27.2 C -3.8 25.4 3.8 25.4 7.6 27.2 L 7.2 31.8 C 2.5 33.2 -2.5 33.2 -7.2 31.8 Z`,fill:`#06050a`}),D.jsx(`path`,{d:`M -4.8 19.5 L -5.2 28.5 L 5.2 28.5 L 4.8 19.5 Z`,fill:`#050408`}),D.jsx(`path`,{d:`
                  M -9.2 11.2
                  C -10.5 11.4 -10.8 13.8 -9.5 15.2
                  C -8.8 18.2 -6.2 21.6 -3.8 22.4
                  L 3.8 22.4
                  C 6.2 21.6 8.8 18.2 9.5 15.2
                  C 10.8 13.8 10.5 11.4 9.2 11.2
                  C 9.6 6.2 6.8 2.2 0.2 2.0
                  C -6.6 1.9 -9.6 6.0 -9.2 11.2
                  Z
                `,fill:`#050408`}),D.jsx(`path`,{d:`M -8.6 8.4 C -9.2 3.8 -5.4 0.8 0.4 0.8 C 5.8 0.8 9.2 3.6 8.8 8.0 C 6.2 6.4 -5.8 6.4 -8.6 8.4 Z`,fill:`#06050a`}),D.jsx(`path`,{d:`M -8.2 6.8 C -6.4 1.6 5.8 1.2 8.2 6.6`,fill:`none`,stroke:`#ffe6c8`,strokeOpacity:`0.90`,strokeWidth:`1.6`,strokeLinecap:`round`}),D.jsx(`path`,{d:`M -10.1 12.2 C -10.4 13.4 -9.8 14.6 -9.0 15.2 M 10.1 12.2 C 10.4 13.4 9.8 14.6 9.0 15.2`,fill:`none`,stroke:`#f0bc84`,strokeOpacity:`0.62`,strokeWidth:`0.95`,strokeLinecap:`round`}),D.jsx(`path`,{d:`M -27.2 44.5 C -26.5 39.2 -23.8 36.4 -19.5 34.4 C -14.2 32.0 -9.6 30.6 -6.8 28.0`,fill:`none`,stroke:`url(#rimLightGold)`,strokeWidth:`1.75`,strokeLinecap:`round`}),D.jsx(`path`,{d:`M 27.2 44.5 C 26.5 39.2 23.8 36.4 19.5 34.4 C 14.2 32.0 9.6 30.6 6.8 28.0`,fill:`none`,stroke:`url(#rimLightGold)`,strokeWidth:`1.75`,strokeLinecap:`round`}),D.jsx(`path`,{d:`M -28.2 48.0 L -30.5 72.5 C -30.8 77.5 -28.6 83.2 -24.5 90.2 M 28.2 48.0 L 30.6 72.2 C 31.0 77.5 28.8 83.0 24.8 90.0`,fill:`none`,stroke:`#e8a464`,strokeOpacity:`0.32`,strokeWidth:`1.05`,strokeLinecap:`round`})]})]})}),D.jsxs(`g`,{className:`layer-grass`,fill:`none`,stroke:`#030306`,strokeLinecap:`round`,children:[D.jsxs(`g`,{className:`grass-sway-a`,children:[D.jsx(`path`,{d:`M 30 905 Q 42 848 64 812`,strokeWidth:`3.2`}),D.jsx(`path`,{d:`M 55 905 Q 62 856 80 826`,strokeWidth:`2.4`}),D.jsx(`path`,{d:`M 110 905 Q 116 842 138 802`,strokeWidth:`3.0`}),D.jsx(`path`,{d:`M 145 905 Q 158 860 176 832`,strokeWidth:`2.2`}),D.jsx(`path`,{d:`M 220 905 Q 232 852 252 820`,strokeWidth:`2.6`}),D.jsx(`path`,{d:`M 340 905 Q 350 864 366 842`,strokeWidth:`2.0`}),D.jsx(`path`,{d:`M 1220 905 Q 1232 862 1252 835`,strokeWidth:`2.2`}),D.jsx(`path`,{d:`M 1340 905 Q 1352 848 1378 810`,strokeWidth:`2.8`}),D.jsx(`path`,{d:`M 1430 905 Q 1445 845 1472 802`,strokeWidth:`3.2`}),D.jsx(`path`,{d:`M 1510 905 Q 1522 854 1546 818`,strokeWidth:`2.6`})]}),D.jsxs(`g`,{className:`grass-sway-b`,children:[D.jsx(`path`,{d:`M 80 905 Q 92 858 112 824`,strokeWidth:`2.2`}),D.jsx(`path`,{d:`M 185 905 Q 194 862 210 834`,strokeWidth:`2.0`}),D.jsx(`path`,{d:`M 280 905 Q 292 868 308 846`,strokeWidth:`1.9`}),D.jsx(`path`,{d:`M 480 905 Q 488 874 502 856`,strokeWidth:`1.7`}),D.jsx(`path`,{d:`M 1110 905 Q 1120 872 1136 852`,strokeWidth:`1.8`}),D.jsx(`path`,{d:`M 1285 905 Q 1298 858 1320 826`,strokeWidth:`2.3`}),D.jsx(`path`,{d:`M 1390 905 Q 1406 854 1430 816`,strokeWidth:`2.5`}),D.jsx(`path`,{d:`M 1475 905 Q 1488 858 1512 824`,strokeWidth:`2.4`}),D.jsx(`path`,{d:`M 1560 905 Q 1570 850 1592 812`,strokeWidth:`3.0`})]}),D.jsxs(`g`,{className:`grass-sway-a`,stroke:`#d99a5e`,strokeOpacity:`0.22`,strokeWidth:`1.1`,children:[D.jsx(`path`,{d:`M 128 820 Q 134 810 138 802`}),D.jsx(`path`,{d:`M 244 834 Q 248 826 252 820`}),D.jsx(`path`,{d:`M 1368 824 Q 1373 816 1378 810`}),D.jsx(`path`,{d:`M 1460 818 Q 1466 809 1472 802`})]})]})]}),D.jsx(`div`,{className:`cinema-vignette`})]})}y.createRoot(document.getElementById(`root`)).render(D.jsx(v.StrictMode,{children:D.jsx(function(){let e=E(),t=v.useRef(null),n=v.useRef({x:0,y:0}),r=v.useRef({x:0,y:0});return v.useEffect(()=>{let e=e=>{let t=e.clientX/window.innerWidth*2-1,n=e.clientY/window.innerHeight*2-1;r.current.x=Math.max(-1,Math.min(1,t)),r.current.y=Math.max(-1,Math.min(1,n))},i=()=>{r.current.x=0,r.current.y=0};window.addEventListener(`pointermove`,e,{passive:!0}),window.addEventListener(`pointerleave`,i);let a=0,o=()=>{let e=n.current,i=r.current;e.x+=(i.x-e.x)*.055,e.y+=(i.y-e.y)*.055,t.current&&(t.current.style.setProperty(`--px`,e.x.toFixed(4)),t.current.style.setProperty(`--py`,e.y.toFixed(4))),a=requestAnimationFrame(o)};return a=requestAnimationFrame(o),()=>{cancelAnimationFrame(a),window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerleave`,i)}},[]),D.jsxs(`main`,{ref:t,className:`horizon-shell`,children:[D.jsx(F,{pointerRef:n}),D.jsx(I,{isPortrait:e.isPortrait})]})},{})}));