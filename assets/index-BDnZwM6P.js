import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as t,c as n,i as r,n as i,o as a,r as o,s,t as c,u as l}from"./r3f-drei-CRPvaJcc.js";import{t as u}from"./react-vendor-CMUB9Wwm.js";import{g as d,i as f,j as p,m,p as h,v as g,x}from"./postprocessing-0l84R52e.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var v=e(l(),1),y=e(u(),1),b={spaceVoid:`#02040d`,spaceDeepBlue:`#0b142c`,spaceGalacticBand:`#1a274d`,spaceVioletTint:`#2f1e54`,horizonGlowWarm:`#9e5c32`,horizonGlowGold:`#f2ba7e`,nebulaVioletDeep:`#472580`,nebulaVioletSoft:`#7e52c2`,nebulaIndigo:`#1f3272`,nebulaCyanWhisper:`#275c88`,blackHoleCore:`#fffdf7`,blackHoleGold:`#f6d2a4`,blackHoleAmber:`#d9843e`,blackHoleBronze:`#6e3216`,blackHoleVioletEdge:`#26110b`},_={position:[24,5,-74],rotation:[.135,.03,.16],scale:10.5,diskInnerRs:2.72,diskOuterRs:12,diskHeightRs:.34,spinSpeed:.4},S={desktop:{fov:46,basePosition:[0,.4,24.5],lookAt:[0,3.8,-50],parallaxX:1.45,parallaxY:.72},mobile:{fov:62,basePosition:[0,.8,36.5],lookAt:[10,2,-50],parallaxX:1.1,parallaxY:.6}},C={bloomThreshold:1.04,bloomSmoothing:.24,bloomIntensity:.42,bloomRadius:.68,vignetteOffset:.3,vignetteDarkness:.4},w={high:{tier:`high`,dpr:[1,1.5],minDpr:.9,maxDpr:1.5,starCount:2200,dustCount:260,nebulaCount:5,nebulaOctaves:4,blackHoleSteps:50,enablePostProcessing:!0},mobile:{tier:`mobile`,dpr:[.85,1.2],minDpr:.75,maxDpr:1.2,starCount:1100,dustCount:120,nebulaCount:3,nebulaOctaves:3,blackHoleSteps:36,enablePostProcessing:!1}};function T(){if(typeof window>`u`)return{...w.high,isPortrait:!1,isMobileViewport:!1,prefersReducedMotion:!1};let e=window.innerWidth,t=window.innerHeight>e,n=e<768||t&&e<900,r=typeof window.matchMedia==`function`&&window.matchMedia(`(pointer: coarse)`).matches,i=typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=typeof navigator<`u`&&(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4||navigator.deviceMemory&&navigator.deviceMemory<=4);return{...n||r&&a?w.mobile:w.high,isPortrait:t,isMobileViewport:n,prefersReducedMotion:i}}function E(){let[e,t]=v.useState(T);return v.useEffect(()=>{let e=null,n=()=>{e&&cancelAnimationFrame(e),e=requestAnimationFrame(()=>{t(T())})},r=typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(`(prefers-reduced-motion: reduce)`):null;return window.addEventListener(`resize`,n),window.addEventListener(`orientationchange`,n),r&&r.addEventListener&&r.addEventListener(`change`,n),()=>{e&&cancelAnimationFrame(e),window.removeEventListener(`resize`,n),window.removeEventListener(`orientationchange`,n),r&&r.removeEventListener&&r.removeEventListener(`change`,n)}},[]),e}var D=n();function O(e){let t=e%0x7fffffff;return t<=0&&(t+=0x7ffffffe),()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}function k({quality:e}){let t=v.useRef(null),n=v.useRef(null),r=v.useRef(null),i=v.useMemo(()=>({uColorVoid:{value:new d(b.spaceVoid)},uColorDeepBlue:{value:new d(b.spaceDeepBlue)},uColorGalactic:{value:new d(b.spaceGalacticBand)},uColorViolet:{value:new d(b.spaceVioletTint)},uHorizonWarm:{value:new d(b.horizonGlowWarm)},uHorizonGold:{value:new d(b.horizonGlowGold)},uTime:{value:0}}),[]),o=v.useMemo(()=>typeof window<`u`?Math.min(window.devicePixelRatio||1,1.8):1,[]),{starGeometry:s,starUniforms:c}=v.useMemo(()=>{let t=e.starCount,n=O(42071),r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t),s=new Float32Array(t),c=[new d(`#cadcff`),new d(`#e8f0ff`),new d(`#f7f8fc`),new d(`#fff2dc`),new d(`#ffdcb0`)];for(let e=0;e<t;e++){let t=n(),o=n(),l=2*Math.PI*t,u=Math.acos(2*o-1),d=110+n()*130;r[e*3]=d*Math.sin(u)*Math.cos(l),r[e*3+1]=d*Math.cos(u),r[e*3+2]=d*Math.sin(u)*Math.sin(l);let f=c[Math.floor(n()*c.length)],p=.45+n()**2.2*.65;i[e*3]=f.r*p,i[e*3+1]=f.g*p,i[e*3+2]=f.b*p,a[e]=.8+n()**3.6*2.8,s[e]=n()}let l=new m;return l.setAttribute(`position`,new h(r,3)),l.setAttribute(`aColor`,new h(i,3)),l.setAttribute(`aSize`,new h(a,1)),l.setAttribute(`aPhase`,new h(s,1)),{starGeometry:l,starUniforms:{uTime:{value:0},uPixelRatio:{value:o}}}},[e.starCount,o]),{dustGeometry:l,dustUniforms:u}=v.useMemo(()=>{let t=e.dustCount,n=O(77319),r=new Float32Array(t*3),i=new Float32Array(t),a=new Float32Array(t),s=new Float32Array(t);for(let e=0;e<t;e++)r[e*3]=(n()-.5)*36,r[e*3+1]=-5.5+n()*12.5,r[e*3+2]=4+n()*14,i[e]=.25+n()*.65,a[e]=.55+n()**2.6*1.9,s[e]=n();let c=new m;return c.setAttribute(`position`,new h(r,3)),c.setAttribute(`aSpeed`,new h(i,1)),c.setAttribute(`aSize`,new h(a,1)),c.setAttribute(`aPhase`,new h(s,1)),{dustGeometry:c,dustUniforms:{uTime:{value:0},uPixelRatio:{value:o}}}},[e.dustCount,o]);return a((e,i)=>{let a=Math.min(i,.05);t.current&&(t.current.uniforms.uTime.value+=a),n.current&&(n.current.uniforms.uTime.value+=a),r.current&&(r.current.uniforms.uTime.value+=a)}),D.jsxs(`group`,{name:`twilight-sky`,children:[D.jsxs(`mesh`,{renderOrder:-20,frustumCulled:!1,children:[D.jsx(`sphereGeometry`,{args:[260,48,32]}),D.jsx(`shaderMaterial`,{ref:t,vertexShader:`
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
`,uniforms:c,transparent:!0,depthWrite:!1,blending:2})}),D.jsx(`points`,{geometry:l,renderOrder:8,frustumCulled:!1,children:D.jsx(`shaderMaterial`,{ref:r,vertexShader:`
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
`,uniforms:u,transparent:!0,depthWrite:!1,blending:2})})]})}function A({quality:e}){let t=v.useRef(null),n=v.useRef(null),r=v.useMemo(()=>new x,[]),i=v.useMemo(()=>({uTime:{value:0},uScale:{value:_.scale},uDiskInner:{value:_.diskInnerRs},uDiskOuter:{value:_.diskOuterRs},uDiskHeight:{value:_.diskHeightRs},uSpinSpeed:{value:_.spinSpeed},uMaxSteps:{value:e.blackHoleSteps},uDetailTier:{value:+(e.tier===`high`)},uModelMatrix:{value:new x},uInvModelMatrix:{value:new x},uColorCore:{value:new d(b.blackHoleCore)},uColorGold:{value:new d(b.blackHoleGold)},uColorAmber:{value:new d(b.blackHoleAmber)},uColorBronze:{value:new d(b.blackHoleBronze)},uColorViolet:{value:new d(b.blackHoleVioletEdge)},uSpaceVoid:{value:new d(b.spaceVoid)},uSpaceGalactic:{value:new d(b.spaceGalacticBand)},uSpaceViolet:{value:new d(b.spaceVioletTint)}}),[]);a((i,a)=>{let o=Math.min(a,.05),s=t.current,c=n.current;if(!s||!c)return;c.uniforms.uTime.value+=o,c.uniforms.uMaxSteps.value=e.blackHoleSteps,c.uniforms.uDetailTier.value=+(e.tier===`high`);let l=i.clock.elapsedTime;s.rotation.x=_.rotation[0]+Math.sin(l*.09)*.012,s.rotation.z=_.rotation[2]+Math.cos(l*.07)*.01,s.updateMatrixWorld(),c.uniforms.uModelMatrix.value.copy(s.matrixWorld),r.copy(s.matrixWorld).invert(),c.uniforms.uInvModelMatrix.value.copy(r)});let o=_.diskOuterRs*_.scale*1.22;return D.jsxs(`mesh`,{ref:t,name:`gargantua-black-hole`,position:_.position,rotation:_.rotation,renderOrder:0,frustumCulled:!1,children:[D.jsx(`sphereGeometry`,{args:[o,40,32]}),D.jsx(`shaderMaterial`,{ref:n,vertexShader:`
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
`,uniforms:i,side:1,transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205})]})}function j({quality:e,pointerRef:t}){let{camera:n}=s(),r=v.useMemo(()=>new p,[]),i=e.isPortrait||e.isMobileViewport?S.mobile:S.desktop;return v.useEffect(()=>{n.fov=i.fov,n.position.set(...i.basePosition),n.lookAt(...i.lookAt),n.updateProjectionMatrix()},[n,i]),a((a,o)=>{let s=Math.min(o,.05),c=a.clock.elapsedTime,l=t.current.x,u=t.current.y,d=e.prefersReducedMotion?0:Math.sin(c*.34)*.14,f=e.prefersReducedMotion?0:Math.cos(c*.22)*.18,p=i.basePosition[0]+l*i.parallaxX+f,m=i.basePosition[1]-u*i.parallaxY+d,h=i.basePosition[2],g=Math.min(1,s*2.8);n.position.x+=(p-n.position.x)*g,n.position.y+=(m-n.position.y)*g,n.position.z+=(h-n.position.z)*g,r.set(i.lookAt[0]+l*.65,i.lookAt[1]-u*.45,i.lookAt[2]),n.lookAt(r)}),null}var M=`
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
`,N=class extends f{constructor(){super(`CinemaOutputEffect`,M,{})}};function P({enabled:e}){let t=v.useMemo(()=>new N,[]);return v.useEffect(()=>()=>{t.dispose()},[t]),e?D.jsxs(i,{multisampling:0,frameBufferType:g,children:[D.jsx(c,{mipmapBlur:!0,luminanceThreshold:C.bloomThreshold,luminanceSmoothing:C.bloomSmoothing,intensity:C.bloomIntensity,radius:C.bloomRadius}),D.jsx(o,{eskil:!1,offset:C.vignetteOffset,darkness:C.vignetteDarkness}),D.jsx(`primitive`,{object:t})]}):null}function F({pointerRef:e}){let n=E(),[i,a]=v.useState(n.maxDpr);v.useEffect(()=>{a(n.maxDpr)},[n.maxDpr]);let o=v.useCallback(()=>{a(e=>Math.min(n.maxDpr,+(e+.15).toFixed(2)))},[n.maxDpr]),s=v.useCallback(()=>{a(e=>Math.max(n.minDpr,+(e-.15).toFixed(2)))},[n.minDpr]),c=n.isPortrait||n.isMobileViewport?S.mobile:S.desktop;return D.jsx(`div`,{className:`sky-canvas-wrapper`,children:D.jsxs(t,{dpr:i,camera:{position:c.basePosition,fov:c.fov,near:.1,far:600},gl:{antialias:!n.enablePostProcessing&&n.tier===`high`,powerPreference:`high-performance`,toneMapping:4,toneMappingExposure:1.04},children:[D.jsx(`color`,{attach:`background`,args:[`#02040d`]}),D.jsx(r,{ms:350,iterations:8,threshold:.75,onIncline:o,onDecline:s}),D.jsxs(v.Suspense,{fallback:null,children:[D.jsx(k,{quality:n}),D.jsx(A,{quality:n}),D.jsx(j,{quality:n,pointerRef:e}),D.jsx(P,{enabled:n.enablePostProcessing})]})]})})}function I({pointerRef:e,quality:t}){let n=v.useRef(null);return v.useEffect(()=>{let r=n.current;if(!r)return;let i=r.getContext(`2d`,{alpha:!0});if(!i)return;let a=t.tier===`mobile`,o=t.prefersReducedMotion,s=a?54:96,c=[],l=1337,u=()=>((l=l*16807%0x7fffffff)-1)/0x7ffffffe;for(let e=0;e<s;e++){let t=(e/s)**1.55;c.push({depth:t,xCenter:.04+u()*.92,widthFrac:.07+u()*.24*(.45+t*.9),thickness:.7+t*2.3+u()*.8,phase:u()*Math.PI*2,speed:.55+u()*.95,alpha:.16+u()*.34,isDark:u()<.34})}let d=0,f=0,p=1,m=()=>{d=window.innerWidth,f=window.innerHeight,p=Math.min(window.devicePixelRatio||1,a?1.25:1.75),r.width=Math.max(1,Math.floor(d*p)),r.height=Math.max(1,Math.floor(f*p)),r.style.width=`${d}px`,r.style.height=`${f}px`,i.setTransform(p,0,0,p,0,0)};m(),window.addEventListener(`resize`,m);let h=0,g=performance.now(),x=n=>{let r=o?0:(n-g)*.001,a=e?.current?.x||0,s=e?.current?.y||0;i.clearRect(0,0,d,f);let l=f*.795+s*-4,u=Math.max(f*.105,56),p=l-u,m=d*(t.isPortrait?.38:.36)-a*10,v=p-f*.18,y=i.createLinearGradient(0,v,0,p+u*.25);y.addColorStop(0,`rgba(255, 206, 138, 0)`),y.addColorStop(.55,`rgba(230, 152, 74, 0.09)`),y.addColorStop(.86,`rgba(255, 214, 150, 0.30)`),y.addColorStop(1,`rgba(255, 224, 168, 0.0)`),i.fillStyle=y,i.fillRect(0,v,d,p+u*.25-v);let b=Math.max(d*.52,f*.48),_=i.createRadialGradient(m,p+4,b*.03,m,p+4,b);_.addColorStop(0,`rgba(255, 236, 194, 0.42)`),_.addColorStop(.32,`rgba(242, 174, 92, 0.22)`),_.addColorStop(.68,`rgba(148, 76, 30, 0.08)`),_.addColorStop(1,`rgba(20, 10, 5, 0)`),i.fillStyle=_,i.fillRect(0,v,d,l-v+20);let S=i.createLinearGradient(0,p,0,l+14);S.addColorStop(0,`#5a3418`),S.addColorStop(.16,`#482812`),S.addColorStop(.45,`#2b170b`),S.addColorStop(.78,`#1a0e07`),S.addColorStop(1,`#100805`),i.fillStyle=S,i.fillRect(0,p,d,l-p+16);let C=i.createLinearGradient(0,p,d,p);C.addColorStop(0,`rgba(222, 152, 82, 0.58)`),C.addColorStop(.24,`rgba(255, 224, 166, 0.86)`),C.addColorStop(.46,`rgba(255, 226, 170, 0.78)`),C.addColorStop(.64,`rgba(182, 110, 52, 0.42)`),C.addColorStop(.82,`rgba(72, 38, 18, 0.16)`),C.addColorStop(1,`rgba(18, 10, 6, 0.06)`),i.save(),i.beginPath(),i.rect(0,p,d,l-p+6),i.clip(),i.fillStyle=C,i.fillRect(0,p,d,l-p+6);let w=i.createLinearGradient(0,p,0,l+4);w.addColorStop(0,`rgba(255, 238, 198, 0.48)`),w.addColorStop(.22,`rgba(255, 214, 148, 0.14)`),w.addColorStop(.66,`rgba(18, 9, 4, 0.52)`),w.addColorStop(.92,`rgba(24, 12, 6, 0.42)`),w.addColorStop(1,`rgba(255, 214, 148, 0.25)`),i.fillStyle=w,i.fillRect(0,p,d,l-p+6);let T=-a*8;for(let e=0;e<c.length;e++){let t=c[e],n=p+1+t.depth*(u-3),a=Math.sin(r*t.speed+t.phase)*(6+t.depth*14),o=.62+.38*Math.sin(r*(t.speed*1.45)+t.phase*1.7),s=t.xCenter*d+a+T*(.4+t.depth*.6),l=t.widthFrac*d,f=Math.abs(s-m)/(d*.62),h=Math.max(.14,Math.exp(-f*f*1.55));if(t.isDark)i.fillStyle=`rgba(18, 9, 4, ${(t.alpha*.72*(.65+t.depth*.5)).toFixed(3)})`,i.fillRect(s-l*.5,n,l,t.thickness*1.15);else{let e=t.alpha*o*h*(1-t.depth*.28);if(e<.015)continue;let r=i.createLinearGradient(s-l*.5,n,s+l*.5,n);r.addColorStop(0,`rgba(255, 224, 162, 0)`),r.addColorStop(.28,`rgba(255, 226, 172, ${(e*.85).toFixed(3)})`),r.addColorStop(.5,`rgba(255, 244, 214, ${Math.min(.95,e*1.25).toFixed(3)})`),r.addColorStop(.72,`rgba(255, 220, 158, ${(e*.85).toFixed(3)})`),r.addColorStop(1,`rgba(255, 224, 162, 0)`),i.fillStyle=r,i.fillRect(s-l*.5,n,l,t.thickness)}}for(let e=0;e<5;e++){let t=p+2+u*.055*e,n=(.28-e*.045)*(.85+.15*Math.sin(r*.9+e*1.4)),a=i.createLinearGradient(0,t,d,t);a.addColorStop(0,`rgba(245, 192, 118, ${(n*.45).toFixed(3)})`),a.addColorStop(.34,`rgba(255, 242, 208, ${n.toFixed(3)})`),a.addColorStop(.55,`rgba(255, 224, 166, ${(n*.82).toFixed(3)})`),a.addColorStop(.78,`rgba(165, 96, 44, ${(n*.28).toFixed(3)})`),a.addColorStop(1,`rgba(30, 16, 8, 0)`),i.fillStyle=a,i.fillRect(0,t,d,1.4)}let E=i.createLinearGradient(0,p,d,p);E.addColorStop(0,`rgba(235, 174, 102, 0.35)`),E.addColorStop(.36,`rgba(255, 244, 214, 0.82)`),E.addColorStop(.56,`rgba(255, 226, 172, 0.62)`),E.addColorStop(.82,`rgba(130, 74, 34, 0.25)`),E.addColorStop(1,`rgba(32, 16, 8, 0.08)`),i.fillStyle=E,i.fillRect(0,p,d,1.8),i.restore();let D=i.createLinearGradient(0,l-7,0,l+14);D.addColorStop(0,`rgba(255, 224, 168, 0)`),D.addColorStop(.38,`rgba(255, 224, 166, 0.56)`),D.addColorStop(.55,`rgba(218, 146, 76, 0.34)`),D.addColorStop(.75,`rgba(22, 12, 7, 0.92)`),D.addColorStop(1,`#090504`),i.fillStyle=D,i.fillRect(0,l-7,d,22);let O=i.createRadialGradient(d*(t.isPortrait?.45:.48)-a*12,l-2,10,d*(t.isPortrait?.45:.48)-a*12,l-2,d*.32);O.addColorStop(0,`rgba(255, 240, 204, 0.62)`),O.addColorStop(.45,`rgba(246, 186, 108, 0.28)`),O.addColorStop(1,`rgba(246, 186, 108, 0)`),i.fillStyle=O,i.fillRect(0,l-10,d,18),o||(h=requestAnimationFrame(x))};return h=requestAnimationFrame(x),()=>{cancelAnimationFrame(h),window.removeEventListener(`resize`,m)}},[e,t.isPortrait,t.prefersReducedMotion,t.tier]),D.jsx(`canvas`,{ref:n,className:`horizon-water-canvas`,"aria-hidden":`true`})}function L({pointerRef:e,quality:t}){let n=v.useRef(null);return v.useEffect(()=>{let r=n.current;if(!r)return;let i=r.getContext(`2d`,{alpha:!0});if(!i)return;let a=t.tier===`mobile`,o=t.prefersReducedMotion,s=0,c=0,l=1,u=[],d=()=>{let e=42071,t=()=>((e=e*16807%0x7fffffff)-1)/0x7ffffffe,n=Math.max(.7,Math.min(1.35,s/1440)),r=a?[320,420,140]:[580,760,220];u=[{count:Math.round(r[0]*n),yMin:0,yMax:.24,hMin:.14,hMax:.3,wMin:.85,wMax:1.55,parallax:14,flexMin:.55,flexMax:.95,rimBoost:1.15},{count:Math.round(r[1]*n),yMin:.16,yMax:.92,hMin:.22,hMax:.44,wMin:1.15,wMax:2.2,parallax:26,flexMin:.75,flexMax:1.25,rimBoost:.95},{count:Math.round(r[2]*n),yMin:.68,yMax:1.14,hMin:.34,hMax:.64,wMin:1.85,wMax:3.3,parallax:44,flexMin:.95,flexMax:1.55,rimBoost:.72}].map((e,n)=>{let r=[];for(let i=0;i<e.count;i++){let a=-.06+(i+t()*.92)/e.count*1.12,o=e.yMin+t()**(n===1?.9:1)*(e.yMax-e.yMin),s=e.hMin+t()*(e.hMax-e.hMin),c=(t()-.42)*.55,l=(t()-.5)*.35,u=e.wMin+t()*(e.wMax-e.wMin),d=t()*Math.PI*2,f=1.4+t()*1.7,p=e.flexMin+t()*(e.flexMax-e.flexMin),m=n<=1&&t()<.14,h=t();r.push({baseXNorm:a,depthRow:o,heightFrac:s,lean:c,curve:l,thickness:u,phase:d,freq:f,flex:p,hasSeedHead:m,warmTint:h})}return r.sort((e,t)=>e.depthRow-t.depthRow),{...e,blades:r}})},f=()=>{s=window.innerWidth,c=window.innerHeight,l=Math.min(window.devicePixelRatio||1,a?1.25:1.65),r.width=Math.max(1,Math.floor(s*l)),r.height=Math.max(1,Math.floor(c*l)),r.style.width=`${s}px`,r.style.height=`${c}px`,i.setTransform(l,0,0,l,0,0),d()};f(),window.addEventListener(`resize`,f);let p=0,m=performance.now(),h=n=>{let r=o?0:(n-m)*.001,a=e?.current?.x||0,l=e?.current?.y||0;i.clearRect(0,0,s,c);let d=c*.795+l*-4,f=c-d+12,g=s*(t.isPortrait,.44)-a*10,x=i.createLinearGradient(0,d+2,0,c);x.addColorStop(0,`#1e1108`),x.addColorStop(.22,`#130b06`),x.addColorStop(.55,`#090503`),x.addColorStop(1,`#030202`),i.fillStyle=x,i.fillRect(0,d+3,s,f);let v=i.createRadialGradient(g,d+f*.14,12,g,d+f*.18,s*.56);v.addColorStop(0,`rgba(186, 114, 48, 0.28)`),v.addColorStop(.45,`rgba(116, 62, 24, 0.14)`),v.addColorStop(1,`rgba(12, 6, 3, 0)`),i.fillStyle=v,i.fillRect(0,d+2,s,f),i.lineCap=`round`;for(let e=0;e<u.length;e++){let t=u[e],n=-a*t.parallax,o=-l*(t.parallax*.18),c=t.blades;for(let e=0;e<c.length;e++){let a=c[e],l=a.baseXNorm*s+n;if(l<-40||l>s+40)continue;let u=d+5+a.depthRow*f+o,p=Math.max(16,a.heightFrac*f),m=Math.sin(a.baseXNorm*7.2-r*1.55+a.depthRow*2.2)*.62,h=Math.sin(a.baseXNorm*15.5-r*2.55+1.4-a.depthRow*3.1)*.28,x=Math.sin(r*a.freq+a.phase)*.18,v=.65+.35*Math.sin(a.baseXNorm*3.1-r*.65),y=(.14+(m+h)*v+x)*a.flex,b=(a.lean+y*.52)*p,_=Math.min(p*.28,Math.abs(b)*.26),S=l+b,C=u-p+_,w=l+b*(.36+a.curve*.3),T=u-p*.56,E=Math.abs(l-g)/(s*.68),D=Math.max(.16,Math.exp(-E*E*1.35)),O=.85+.15*Math.max(0,m),k=1-a.depthRow*.48,A=Math.min(1,D*k*t.rimBoost*O),j=Math.round(14+A*44),M=Math.round(8+A*25),N=Math.round(5+A*11);if(i.strokeStyle=`rgb(${j},${M},${N})`,i.lineWidth=a.thickness,i.beginPath(),i.moveTo(l,u),i.quadraticCurveTo(w,T,S,C),i.stroke(),A>.2){let e=Math.min(.86,(A-.14)*(.72+a.warmTint*.34)),t=Math.round(196+A*59),n=Math.round(118+A*88),r=Math.round(44+A*68),o=.5800000000000001,s=o*o*l+2*o*.42*w+.42*.42*S,c=o*o*u+2*o*.42*T+.42*.42*C,d=o*w+.42*S,f=o*T+.42*C;i.strokeStyle=`rgba(${t},${n},${r},${e.toFixed(3)})`,i.lineWidth=Math.max(.65,a.thickness*.56),i.beginPath(),i.moveTo(s,c),i.quadraticCurveTo(d,f,S,C),i.stroke(),a.hasSeedHead&&A>.34&&(i.fillStyle=`rgba(255, 224, 166, ${(e*.72).toFixed(3)})`,i.beginPath(),i.ellipse(S,C,a.thickness*.75,a.thickness*1.9,y*.5,0,Math.PI*2),i.fill())}}}let y=i.createLinearGradient(0,c-f*.42,0,c);y.addColorStop(0,`rgba(3, 2, 2, 0)`),y.addColorStop(.65,`rgba(4, 2, 2, 0.46)`),y.addColorStop(1,`rgba(2, 1, 2, 0.84)`),i.fillStyle=y,i.fillRect(0,c-f*.42,s,f*.42),o||(p=requestAnimationFrame(h))};return p=requestAnimationFrame(h),()=>{cancelAnimationFrame(p),window.removeEventListener(`resize`,f)}},[e,t.isPortrait,t.prefersReducedMotion,t.tier]),D.jsx(`canvas`,{ref:n,className:`horizon-grass-canvas`,"aria-hidden":`true`})}function R({pointerRef:e,quality:t}){let n=t?.isPortrait??!1,[r,i]=v.useState({elapsed:`00:00:00`,fps:60});return v.useEffect(()=>{let e=0,t=performance.now(),n=0,r=t,a=60,o=s=>{n+=1;let c=s-r;if(c>=500){a=Math.max(1,Math.min(240,Math.round(n*1e3/c))),n=0,r=s;let e=Math.floor((s-t)/1e3),o=String(Math.floor(e/3600)).padStart(2,`0`),l=String(Math.floor(e%3600/60)).padStart(2,`0`),u=String(e%60).padStart(2,`0`);i({elapsed:`${o}:${l}:${u}`,fps:a})}e=requestAnimationFrame(o)};return e=requestAnimationFrame(o),()=>cancelAnimationFrame(e)},[]),D.jsxs(`div`,{className:`horizon-stage`,"aria-hidden":`true`,children:[D.jsx(I,{pointerRef:e,quality:t}),D.jsx(`div`,{className:`horizon-midground-wrap`,children:D.jsxs(`svg`,{className:`horizon-midground-svg`,viewBox:n?`590 0 820 340`:`0 0 1600 340`,preserveAspectRatio:`xMidYMax meet`,xmlns:`http://www.w3.org/2000/svg`,children:[D.jsxs(`defs`,{children:[D.jsxs(`linearGradient`,{id:`rimGold`,x1:`0`,y1:`0`,x2:`1`,y2:`0.4`,children:[D.jsx(`stop`,{offset:`0%`,stopColor:`#fff0cf`,stopOpacity:`0.95`}),D.jsx(`stop`,{offset:`48%`,stopColor:`#f0b66e`,stopOpacity:`0.68`}),D.jsx(`stop`,{offset:`100%`,stopColor:`#945024`,stopOpacity:`0.18`})]}),D.jsxs(`linearGradient`,{id:`houseRoofLeft`,x1:`0`,y1:`0.15`,x2:`1`,y2:`0.88`,children:[D.jsx(`stop`,{offset:`0%`,stopColor:`#422411`}),D.jsx(`stop`,{offset:`32%`,stopColor:`#2a150a`}),D.jsx(`stop`,{offset:`72%`,stopColor:`#170b06`}),D.jsx(`stop`,{offset:`100%`,stopColor:`#0f0704`})]}),D.jsxs(`linearGradient`,{id:`houseRoofRight`,x1:`0`,y1:`0`,x2:`1`,y2:`1`,children:[D.jsx(`stop`,{offset:`0%`,stopColor:`#1f0f08`}),D.jsx(`stop`,{offset:`100%`,stopColor:`#0a0503`})]}),D.jsxs(`linearGradient`,{id:`houseSideWall`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[D.jsx(`stop`,{offset:`0%`,stopColor:`#160a05`}),D.jsx(`stop`,{offset:`52%`,stopColor:`#261309`}),D.jsx(`stop`,{offset:`100%`,stopColor:`#1a0c06`})]}),D.jsxs(`linearGradient`,{id:`houseFrontWall`,x1:`0`,y1:`0`,x2:`1`,y2:`1`,children:[D.jsx(`stop`,{offset:`0%`,stopColor:`#190c06`}),D.jsx(`stop`,{offset:`60%`,stopColor:`#110804`}),D.jsx(`stop`,{offset:`100%`,stopColor:`#090403`})]}),D.jsxs(`linearGradient`,{id:`windowCream`,x1:`0.5`,y1:`0`,x2:`0.5`,y2:`1`,children:[D.jsx(`stop`,{offset:`0%`,stopColor:`#fff7e2`}),D.jsx(`stop`,{offset:`55%`,stopColor:`#ffdfa4`}),D.jsx(`stop`,{offset:`100%`,stopColor:`#f2a858`})]}),D.jsxs(`radialGradient`,{id:`hearthRedGlow`,cx:`50%`,cy:`46%`,r:`62%`,children:[D.jsx(`stop`,{offset:`0%`,stopColor:`#ff8842`}),D.jsx(`stop`,{offset:`48%`,stopColor:`#c43b16`}),D.jsx(`stop`,{offset:`100%`,stopColor:`#561408`})]}),D.jsxs(`radialGradient`,{id:`porchSpill`,cx:`50%`,cy:`30%`,r:`55%`,children:[D.jsx(`stop`,{offset:`0%`,stopColor:`#ffca7a`,stopOpacity:`0.46`}),D.jsx(`stop`,{offset:`55%`,stopColor:`#d47a32`,stopOpacity:`0.18`}),D.jsx(`stop`,{offset:`100%`,stopColor:`#000000`,stopOpacity:`0`})]}),D.jsxs(`filter`,{id:`windowWarmGlow`,x:`-65%`,y:`-65%`,width:`230%`,height:`230%`,children:[D.jsx(`feGaussianBlur`,{stdDeviation:`4.2`,result:`blur`}),D.jsxs(`feMerge`,{children:[D.jsx(`feMergeNode`,{in:`blur`}),D.jsx(`feMergeNode`,{in:`SourceGraphic`})]})]}),D.jsx(`filter`,{id:`softHalo`,x:`-80%`,y:`-80%`,width:`260%`,height:`260%`,children:D.jsx(`feGaussianBlur`,{stdDeviation:`6.5`})})]}),D.jsx(`g`,{className:`layer-windmill`,children:D.jsxs(`g`,{transform:`translate(992, 194)`,children:[D.jsx(`ellipse`,{cx:`0`,cy:`144`,rx:`22`,ry:`3.2`,fill:`#060302`,opacity:`0.82`}),D.jsxs(`g`,{stroke:`#140b07`,strokeLinecap:`round`,fill:`none`,children:[D.jsx(`line`,{x1:`-15`,y1:`144`,x2:`-3.4`,y2:`6`,strokeWidth:`2.1`}),D.jsx(`line`,{x1:`15`,y1:`144`,x2:`3.4`,y2:`6`,strokeWidth:`2.1`}),D.jsx(`line`,{x1:`-7`,y1:`144`,x2:`-1.6`,y2:`6`,strokeWidth:`1.2`,opacity:`0.8`}),D.jsx(`line`,{x1:`7`,y1:`144`,x2:`1.6`,y2:`6`,strokeWidth:`1.2`,opacity:`0.8`}),D.jsx(`line`,{x1:`-13.2`,y1:`122`,x2:`13.2`,y2:`122`,strokeWidth:`1.15`}),D.jsx(`line`,{x1:`-11.0`,y1:`96`,x2:`11.0`,y2:`96`,strokeWidth:`1.15`}),D.jsx(`line`,{x1:`-8.8`,y1:`70`,x2:`8.8`,y2:`70`,strokeWidth:`1.1`}),D.jsx(`line`,{x1:`-6.6`,y1:`45`,x2:`6.6`,y2:`45`,strokeWidth:`1.05`}),D.jsx(`line`,{x1:`-4.8`,y1:`24`,x2:`4.8`,y2:`24`,strokeWidth:`1.0`}),D.jsx(`line`,{x1:`-13`,y1:`122`,x2:`11`,y2:`96`,strokeWidth:`0.9`,opacity:`0.85`}),D.jsx(`line`,{x1:`13`,y1:`122`,x2:`-11`,y2:`96`,strokeWidth:`0.9`,opacity:`0.85`}),D.jsx(`line`,{x1:`-11`,y1:`96`,x2:`8.8`,y2:`70`,strokeWidth:`0.9`,opacity:`0.85`}),D.jsx(`line`,{x1:`11`,y1:`96`,x2:`-8.8`,y2:`70`,strokeWidth:`0.9`,opacity:`0.85`}),D.jsx(`line`,{x1:`-8.8`,y1:`70`,x2:`6.6`,y2:`45`,strokeWidth:`0.85`,opacity:`0.85`}),D.jsx(`line`,{x1:`8.8`,y1:`70`,x2:`-6.6`,y2:`45`,strokeWidth:`0.85`,opacity:`0.85`}),D.jsx(`line`,{x1:`-6.6`,y1:`45`,x2:`4.8`,y2:`24`,strokeWidth:`0.8`,opacity:`0.85`}),D.jsx(`line`,{x1:`6.6`,y1:`45`,x2:`-4.8`,y2:`24`,strokeWidth:`0.8`,opacity:`0.85`})]}),D.jsx(`line`,{x1:`-15.3`,y1:`142`,x2:`-3.6`,y2:`6`,stroke:`#f8cc8e`,strokeOpacity:`0.52`,strokeWidth:`0.95`}),D.jsx(`line`,{x1:`-6.5`,y1:`10`,x2:`6.5`,y2:`10`,stroke:`#180d08`,strokeWidth:`2.0`}),D.jsx(`line`,{x1:`2`,y1:`0`,x2:`26`,y2:`-2`,stroke:`#160c07`,strokeWidth:`1.5`}),D.jsx(`polygon`,{points:`20,-6 32,-8 31,4 20,2`,fill:`#130a06`}),D.jsx(`line`,{x1:`20`,y1:`-6`,x2:`32`,y2:`-8`,stroke:`#f0be7c`,strokeOpacity:`0.48`,strokeWidth:`0.9`}),D.jsxs(`g`,{className:`windmill-wheel`,children:[D.jsx(`circle`,{r:`22`,fill:`none`,stroke:`#180d08`,strokeWidth:`1.4`}),D.jsx(`circle`,{r:`11`,fill:`none`,stroke:`#1a0e09`,strokeWidth:`0.9`}),D.jsx(`circle`,{r:`22.4`,fill:`none`,stroke:`#f5c686`,strokeOpacity:`0.28`,strokeWidth:`0.8`}),[0,30,60,90,120,150,180,210,240,270,300,330].map(e=>D.jsxs(`g`,{transform:`rotate(${e})`,children:[D.jsx(`polygon`,{points:`-1.2,-6 1.8,-6 2.9,-21.5 -1.9,-21.5`,fill:`#150b07`}),D.jsx(`line`,{x1:`-1.2`,y1:`-7`,x2:`-1.8`,y2:`-21`,stroke:`#e8b06c`,strokeOpacity:`0.28`,strokeWidth:`0.55`})]},e)),D.jsx(`circle`,{r:`3.2`,fill:`#120906`}),D.jsx(`circle`,{r:`1.4`,fill:`#f2c484`,opacity:`0.65`})]})]})}),D.jsx(`g`,{className:`layer-house`,children:D.jsxs(`g`,{transform:`translate(1042, 138)`,children:[D.jsx(`ellipse`,{cx:`154`,cy:`202`,rx:`156`,ry:`5.2`,fill:`#050302`,opacity:`0.94`}),D.jsx(`ellipse`,{cx:`94`,cy:`196`,rx:`74`,ry:`12`,fill:`url(#porchSpill)`}),D.jsx(`ellipse`,{cx:`226`,cy:`196`,rx:`54`,ry:`10`,fill:`url(#porchSpill)`,opacity:`0.65`}),D.jsxs(`g`,{children:[D.jsx(`rect`,{x:`150`,y:`14`,width:`18`,height:`34`,fill:`#150a05`}),D.jsx(`rect`,{x:`147`,y:`12`,width:`24`,height:`5.5`,fill:`#1a0d07`}),D.jsx(`line`,{x1:`150.2`,y1:`14`,x2:`150.2`,y2:`43`,stroke:`#f5c686`,strokeOpacity:`0.62`,strokeWidth:`1.2`}),D.jsx(`line`,{x1:`147`,y1:`12.4`,x2:`171`,y2:`12.4`,stroke:`#ffd8a0`,strokeOpacity:`0.45`,strokeWidth:`0.9`})]}),D.jsx(`polygon`,{points:`22,126 172,126 172,201 22,201`,fill:`url(#houseSideWall)`}),D.jsxs(`g`,{stroke:`#0b0503`,strokeWidth:`0.8`,opacity:`0.45`,children:[D.jsx(`line`,{x1:`22`,y1:`138`,x2:`172`,y2:`138`}),D.jsx(`line`,{x1:`22`,y1:`148`,x2:`172`,y2:`148`}),D.jsx(`line`,{x1:`22`,y1:`158`,x2:`172`,y2:`158`}),D.jsx(`line`,{x1:`22`,y1:`168`,x2:`172`,y2:`168`}),D.jsx(`line`,{x1:`22`,y1:`178`,x2:`172`,y2:`178`}),D.jsx(`line`,{x1:`22`,y1:`188`,x2:`172`,y2:`188`})]}),D.jsx(`polygon`,{points:`172,126 232,40 294,126 294,201 172,201`,fill:`url(#houseFrontWall)`}),D.jsxs(`g`,{className:`house-window-glow`,filter:`url(#softHalo)`,opacity:`0.58`,children:[D.jsx(`rect`,{x:`34`,y:`140`,width:`128`,height:`36`,rx:`4`,fill:`#ffad54`,opacity:`0.42`}),D.jsx(`rect`,{x:`74`,y:`142`,width:`22`,height:`38`,rx:`4`,fill:`#ff6a2c`,opacity:`0.48`}),D.jsx(`rect`,{x:`192`,y:`144`,width:`32`,height:`44`,rx:`5`,fill:`#d93b14`,opacity:`0.72`}),D.jsx(`rect`,{x:`241`,y:`142`,width:`20`,height:`34`,rx:`4`,fill:`#ffbe68`,opacity:`0.55`})]}),D.jsxs(`g`,{className:`house-window-glow`,filter:`url(#windowWarmGlow)`,children:[D.jsx(`rect`,{x:`38`,y:`144`,width:`9.5`,height:`25`,rx:`0.8`,fill:`url(#windowCream)`}),D.jsx(`rect`,{x:`54`,y:`144`,width:`9.5`,height:`25`,rx:`0.8`,fill:`url(#windowCream)`,opacity:`0.92`}),D.jsx(`rect`,{x:`75`,y:`144`,width:`16.5`,height:`36`,rx:`0.8`,fill:`#ffae5c`,opacity:`0.88`}),D.jsx(`rect`,{x:`77.5`,y:`146.5`,width:`11.5`,height:`19`,rx:`0.6`,fill:`#fff0cc`,opacity:`0.95`}),D.jsx(`rect`,{x:`104`,y:`144`,width:`9.5`,height:`26`,rx:`0.8`,fill:`url(#windowCream)`,opacity:`0.94`}),D.jsx(`rect`,{x:`122`,y:`144`,width:`9.5`,height:`26`,rx:`0.8`,fill:`url(#windowCream)`,opacity:`0.96`}),D.jsx(`rect`,{x:`145`,y:`143`,width:`11`,height:`28`,rx:`0.8`,fill:`url(#windowCream)`})]}),D.jsxs(`g`,{stroke:`#140905`,strokeWidth:`1.05`,fill:`none`,children:[D.jsx(`rect`,{x:`38`,y:`144`,width:`9.5`,height:`25`}),D.jsx(`line`,{x1:`38`,y1:`156`,x2:`47.5`,y2:`156`}),D.jsx(`rect`,{x:`54`,y:`144`,width:`9.5`,height:`25`}),D.jsx(`line`,{x1:`54`,y1:`156`,x2:`63.5`,y2:`156`}),D.jsx(`rect`,{x:`75`,y:`144`,width:`16.5`,height:`36`}),D.jsx(`line`,{x1:`83.2`,y1:`144`,x2:`83.2`,y2:`180`}),D.jsx(`rect`,{x:`104`,y:`144`,width:`9.5`,height:`26`}),D.jsx(`line`,{x1:`104`,y1:`157`,x2:`113.5`,y2:`157`}),D.jsx(`rect`,{x:`122`,y:`144`,width:`9.5`,height:`26`}),D.jsx(`line`,{x1:`122`,y1:`157`,x2:`131.5`,y2:`157`}),D.jsx(`rect`,{x:`145`,y:`143`,width:`11`,height:`28`}),D.jsx(`line`,{x1:`145`,y1:`157`,x2:`156`,y2:`157`})]}),D.jsx(`g`,{className:`house-window-glow`,filter:`url(#windowWarmGlow)`,children:D.jsx(`rect`,{x:`225`,y:`79`,width:`12.5`,height:`22`,rx:`0.8`,fill:`url(#windowCream)`})}),D.jsxs(`g`,{stroke:`#120804`,strokeWidth:`1.1`,fill:`none`,children:[D.jsx(`rect`,{x:`225`,y:`79`,width:`12.5`,height:`22`}),D.jsx(`line`,{x1:`225`,y1:`90`,x2:`237.5`,y2:`90`})]}),D.jsxs(`g`,{className:`house-window-glow`,filter:`url(#windowWarmGlow)`,children:[D.jsx(`rect`,{x:`197`,y:`148`,width:`22`,height:`42`,rx:`1.2`,fill:`url(#hearthRedGlow)`,opacity:`0.95`}),D.jsx(`rect`,{x:`245`,y:`146`,width:`13.5`,height:`29`,rx:`0.8`,fill:`url(#windowCream)`})]}),D.jsxs(`g`,{stroke:`#110704`,strokeWidth:`1.2`,fill:`none`,children:[D.jsx(`rect`,{x:`197`,y:`148`,width:`22`,height:`42`}),D.jsx(`rect`,{x:`245`,y:`146`,width:`13.5`,height:`29`}),D.jsx(`line`,{x1:`245`,y1:`160`,x2:`258.5`,y2:`160`})]}),D.jsx(`rect`,{x:`10`,y:`126`,width:`162`,height:`9`,fill:`#080402`}),D.jsx(`rect`,{x:`10`,y:`195`,width:`164`,height:`6`,fill:`#0c0604`}),D.jsx(`path`,{d:`M 21 195 L 22 187 C 22 185 24 184 25.5 184 L 26.5 181.5 L 28.5 183 C 30.5 184.5 31.5 188 31.5 191 L 34 192.5 L 33.5 195 Z`,fill:`#070403`}),D.jsxs(`g`,{stroke:`#0a0503`,strokeLinecap:`square`,children:[D.jsx(`line`,{x1:`14`,y1:`128`,x2:`14`,y2:`200`,strokeWidth:`3.2`}),D.jsx(`line`,{x1:`48`,y1:`128`,x2:`48`,y2:`200`,strokeWidth:`2.8`}),D.jsx(`line`,{x1:`94`,y1:`128`,x2:`94`,y2:`200`,strokeWidth:`2.8`}),D.jsx(`line`,{x1:`138`,y1:`128`,x2:`138`,y2:`200`,strokeWidth:`2.8`}),D.jsx(`line`,{x1:`168`,y1:`128`,x2:`168`,y2:`200`,strokeWidth:`3.4`}),D.jsx(`line`,{x1:`14`,y1:`185`,x2:`36`,y2:`185`,strokeWidth:`1.6`})]}),D.jsxs(`g`,{stroke:`#f0b66e`,strokeOpacity:`0.34`,strokeWidth:`0.8`,children:[D.jsx(`line`,{x1:`12.6`,y1:`130`,x2:`12.6`,y2:`195`}),D.jsx(`line`,{x1:`46.8`,y1:`142`,x2:`46.8`,y2:`194`}),D.jsx(`line`,{x1:`92.8`,y1:`142`,x2:`92.8`,y2:`194`}),D.jsx(`line`,{x1:`136.8`,y1:`142`,x2:`136.8`,y2:`194`})]}),D.jsx(`polygon`,{points:`170,130 282,115 310,132 178,136`,fill:`#170b06`}),D.jsx(`polygon`,{points:`174,132 310,132 310,137 174,137`,fill:`#090402`}),D.jsx(`line`,{x1:`176`,y1:`134`,x2:`176`,y2:`200`,stroke:`#090402`,strokeWidth:`3.0`}),D.jsx(`line`,{x1:`274`,y1:`135`,x2:`274`,y2:`200`,stroke:`#090402`,strokeWidth:`2.8`}),D.jsx(`line`,{x1:`302`,y1:`135`,x2:`302`,y2:`200`,stroke:`#080402`,strokeWidth:`3.2`}),D.jsx(`line`,{x1:`172`,y1:`130`,x2:`282`,y2:`115.5`,stroke:`#c88246`,strokeOpacity:`0.32`,strokeWidth:`1.0`}),D.jsx(`polygon`,{points:`72,44 232,37 169,129 1,129`,fill:`url(#houseRoofLeft)`}),D.jsxs(`g`,{stroke:`#0e0603`,strokeWidth:`0.9`,opacity:`0.36`,children:[D.jsx(`line`,{x1:`59`,y1:`60`,x2:`219`,y2:`54`}),D.jsx(`line`,{x1:`46`,y1:`76`,x2:`207`,y2:`71`}),D.jsx(`line`,{x1:`33`,y1:`92`,x2:`195`,y2:`88`}),D.jsx(`line`,{x1:`20`,y1:`108`,x2:`183`,y2:`105`}),D.jsx(`line`,{x1:`9`,y1:`121`,x2:`173`,y2:`120`})]}),D.jsx(`polygon`,{points:`232,37 238,37 308,129 294,129 232,46`,fill:`url(#houseRoofRight)`}),D.jsx(`polygon`,{points:`1,129 169,129 169,134 3,134`,fill:`#090402`}),D.jsx(`polyline`,{points:`1,129 72,44 232,37`,fill:`none`,stroke:`url(#rimGold)`,strokeWidth:`1.65`,strokeLinejoin:`round`}),D.jsx(`line`,{x1:`232`,y1:`37`,x2:`306`,y2:`128`,stroke:`#b8723a`,strokeOpacity:`0.34`,strokeWidth:`1.1`}),D.jsxs(`g`,{transform:`translate(64, 58)`,children:[D.jsx(`polygon`,{points:`0,16 14,5 28,16 28,36 0,36`,fill:`#180c06`}),D.jsx(`polygon`,{points:`28,16 40,26 40,36 28,36`,fill:`#0f0704`}),D.jsx(`polygon`,{points:`-5,17 14,2 33,17 29,19 14,7 -1,19`,fill:`#1c0e07`}),D.jsx(`polygon`,{points:`14,2 33,17 44,26 26,12`,fill:`#120804`}),D.jsx(`polyline`,{points:`-4,17 14,2 31,15`,fill:`none`,stroke:`#f5c484`,strokeOpacity:`0.68`,strokeWidth:`1.15`}),D.jsx(`g`,{className:`house-window-glow`,filter:`url(#windowWarmGlow)`,children:D.jsx(`rect`,{x:`9`,y:`16`,width:`10`,height:`14.5`,rx:`0.7`,fill:`url(#windowCream)`})}),D.jsx(`rect`,{x:`9`,y:`16`,width:`10`,height:`14.5`,fill:`none`,stroke:`#140905`,strokeWidth:`0.9`})]}),D.jsxs(`g`,{transform:`translate(115, 56)`,children:[D.jsx(`polygon`,{points:`0,16 14,5 28,16 28,36 0,36`,fill:`#180c06`}),D.jsx(`polygon`,{points:`28,16 40,26 40,36 28,36`,fill:`#0f0704`}),D.jsx(`polygon`,{points:`-5,17 14,2 33,17 29,19 14,7 -1,19`,fill:`#1c0e07`}),D.jsx(`polygon`,{points:`14,2 33,17 44,26 26,12`,fill:`#120804`}),D.jsx(`polyline`,{points:`-4,17 14,2 31,15`,fill:`none`,stroke:`#f0be7c`,strokeOpacity:`0.62`,strokeWidth:`1.15`}),D.jsx(`g`,{className:`house-window-glow`,filter:`url(#windowWarmGlow)`,children:D.jsx(`rect`,{x:`9`,y:`16`,width:`10`,height:`14.5`,rx:`0.7`,fill:`url(#windowCream)`})}),D.jsx(`rect`,{x:`9`,y:`16`,width:`10`,height:`14.5`,fill:`none`,stroke:`#140905`,strokeWidth:`0.9`})]})]})}),D.jsx(`g`,{className:`layer-pickup`,children:D.jsxs(`g`,{transform:`translate(684, 286)`,children:[D.jsx(`ellipse`,{cx:`30`,cy:`54`,rx:`14`,ry:`2.6`,fill:`#040202`,opacity:`0.92`}),D.jsx(`ellipse`,{cx:`123`,cy:`54`,rx:`14`,ry:`2.6`,fill:`#040202`,opacity:`0.92`}),D.jsx(`ellipse`,{cx:`76`,cy:`54.2`,rx:`68`,ry:`2.2`,fill:`#080402`,opacity:`0.48`}),D.jsx(`path`,{d:`
                  M 4 38
                  L 4 32
                  L 7 30
                  L 7 24
                  C 7 21 10 19.5 16 19.2
                  L 53 18.2
                  L 67 4.2
                  C 69.2 2.2 72.2 1.8 76.5 1.8
                  L 96.5 1.8
                  C 99.5 1.8 101.4 3.4 101.8 6.4
                  L 102.5 19.2
                  L 148 19.4
                  C 150.8 19.5 152.2 21 152.2 23.8
                  L 152.2 34.8
                  L 155 35.8
                  L 155 39.5
                  L 141 39.8
                  C 139.2 29.8 132 25.5 123 25.5
                  C 114 25.5 106.8 29.8 105 39.8
                  L 48 39.8
                  C 46.2 29.8 39 25.5 30 25.5
                  C 21 25.5 13.8 29.8 12 39.8
                  L 4 39.2
                  Z
                `,fill:`#0b0604`}),D.jsx(`rect`,{x:`46`,y:`39`,width:`60`,height:`2.2`,fill:`#0c0705`}),D.jsxs(`g`,{children:[D.jsx(`circle`,{cx:`30`,cy:`41.5`,r:`12.5`,fill:`#070403`}),D.jsx(`circle`,{cx:`30`,cy:`41.5`,r:`7.2`,fill:`#130a06`,stroke:`#f0be7a`,strokeOpacity:`0.46`,strokeWidth:`1.2`}),D.jsx(`circle`,{cx:`30`,cy:`41.5`,r:`2.3`,fill:`#d99d5e`,opacity:`0.42`}),D.jsx(`circle`,{cx:`123`,cy:`41.5`,r:`12.5`,fill:`#070403`}),D.jsx(`circle`,{cx:`123`,cy:`41.5`,r:`7.2`,fill:`#130a06`,stroke:`#f0be7a`,strokeOpacity:`0.46`,strokeWidth:`1.2`}),D.jsx(`circle`,{cx:`123`,cy:`41.5`,r:`2.3`,fill:`#d99d5e`,opacity:`0.42`})]}),D.jsx(`path`,{d:`M 10 19.6 L 53 18.2 L 67 4.2 C 69.2 2.2 72.2 1.8 76.5 1.8 L 96.5 1.8 C 99.5 1.8 101.4 3.4 101.8 6.4 L 102.5 19.2 L 149 19.4`,fill:`none`,stroke:`#ffe0b2`,strokeOpacity:`0.62`,strokeWidth:`1.25`,strokeLinecap:`round`,strokeLinejoin:`round`}),D.jsx(`path`,{d:`M 14.5 34.5 C 17 28 23 25.6 30 25.6 C 37 25.6 43 28 45.5 34.5`,fill:`none`,stroke:`#f5c686`,strokeOpacity:`0.48`,strokeWidth:`1.0`}),D.jsx(`path`,{d:`M 107.5 34.5 C 110 28 116 25.6 123 25.6 C 130 25.6 136 28 138.5 34.5`,fill:`none`,stroke:`#f5c686`,strokeOpacity:`0.48`,strokeWidth:`1.0`})]})})]})}),D.jsx(L,{pointerRef:e,quality:t}),D.jsx(`div`,{className:`cinema-vignette`}),D.jsxs(`div`,{className:`horizon-hud`,children:[D.jsxs(`div`,{className:`hud-telemetry`,children:[D.jsxs(`div`,{className:`hud-row`,children:[D.jsx(`span`,{className:`hud-label`,children:`ALT`}),D.jsx(`span`,{className:`hud-val`,children:`2.09 M`}),D.jsx(`span`,{className:`hud-gap`}),D.jsx(`span`,{className:`hud-label`,children:`HORIZON`}),D.jsx(`span`,{className:`hud-val`,children:`17.8 Rₛ`})]}),D.jsxs(`div`,{className:`hud-row`,children:[D.jsx(`span`,{className:`hud-label`,children:`T`}),D.jsx(`span`,{className:`hud-val`,children:r.elapsed}),D.jsx(`span`,{className:`hud-gap`}),D.jsxs(`span`,{className:`hud-val`,children:[r.fps,` FPS`]}),D.jsx(`span`,{className:`hud-sep`,children:`·`}),D.jsx(`span`,{className:`hud-val`,children:`100%`})]})]}),D.jsxs(`div`,{className:`hud-center-title`,children:[D.jsx(`span`,{className:`hud-dots`}),D.jsx(`span`,{className:`hud-title-active`,children:`Aurum`}),D.jsx(`span`,{className:`hud-rule`}),D.jsx(`span`,{className:`hud-title-muted`,children:`Horizonte`})]}),D.jsxs(`div`,{className:`hud-right-scale`,children:[D.jsxs(`div`,{className:`hud-tick-row`,children:[D.jsx(`span`,{children:`70`}),D.jsx(`i`,{})]}),D.jsx(`div`,{className:`hud-tick-minor`}),D.jsx(`div`,{className:`hud-tick-minor`}),D.jsxs(`div`,{className:`hud-tick-row`,children:[D.jsx(`span`,{children:`105`}),D.jsx(`i`,{})]})]})]})]})}y.createRoot(document.getElementById(`root`)).render(D.jsx(v.StrictMode,{children:D.jsx(function(){let e=E(),t=v.useRef(null),n=v.useRef({x:0,y:0}),r=v.useRef({x:0,y:0});return v.useEffect(()=>{let e=e=>{let t=e.clientX/window.innerWidth*2-1,n=e.clientY/window.innerHeight*2-1;r.current.x=Math.max(-1,Math.min(1,t)),r.current.y=Math.max(-1,Math.min(1,n))},i=()=>{r.current.x=0,r.current.y=0};window.addEventListener(`pointermove`,e,{passive:!0}),window.addEventListener(`pointerleave`,i);let a=0,o=()=>{let e=n.current,i=r.current;e.x+=(i.x-e.x)*.055,e.y+=(i.y-e.y)*.055,t.current&&(t.current.style.setProperty(`--px`,e.x.toFixed(4)),t.current.style.setProperty(`--py`,e.y.toFixed(4))),a=requestAnimationFrame(o)};return a=requestAnimationFrame(o),()=>{cancelAnimationFrame(a),window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerleave`,i)}},[]),D.jsxs(`main`,{ref:t,className:`horizon-shell`,children:[D.jsx(F,{pointerRef:n}),D.jsx(R,{pointerRef:n,quality:e})]})},{})}));