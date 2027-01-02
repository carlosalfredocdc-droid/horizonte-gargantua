import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as l,c as t,i as u,n as i,o as a,r as o,s,t as c,u as n}from"./r3f-drei-CRPvaJcc.js";import{t as r}from"./react-vendor-CMUB9Wwm.js";import{g as d,i as f,j as p,m,p as h,v as g,x as _}from"./postprocessing-0l84R52e.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var v=e(n(),1),y=e(r(),1),b={spaceVoid:`#02040d`,spaceDeepBlue:`#0b142c`,spaceGalacticBand:`#1a274d`,spaceVioletTint:`#2f1e54`,horizonGlowWarm:`#bf6120`,horizonGlowGold:`#ffbe66`,nebulaVioletDeep:`#472580`,nebulaVioletSoft:`#7e52c2`,nebulaIndigo:`#1f3272`,nebulaCyanWhisper:`#275c88`,blackHoleCore:`#fff3d4`,blackHoleGold:`#ffbc63`,blackHoleAmber:`#e67822`,blackHoleBronze:`#8a350c`,blackHoleVioletEdge:`#331407`},x={position:[24,5,-74],rotation:[.135,.03,.16],scale:10.5,diskInnerRs:2.72,diskOuterRs:12,diskHeightRs:.34,spinSpeed:.4},S={desktop:{fov:46,basePosition:[0,.4,24.5],lookAt:[0,3.8,-50],parallaxX:1.45,parallaxY:.72},mobile:{fov:62,basePosition:[0,.8,36.5],lookAt:[10,2,-50],parallaxX:1.1,parallaxY:.6}},C={bloomThreshold:1.04,bloomSmoothing:.24,bloomIntensity:.42,bloomRadius:.68,vignetteOffset:.3,vignetteDarkness:.4},w={high:{tier:`high`,dpr:[1,1.5],minDpr:.9,maxDpr:1.5,starCount:2200,dustCount:260,nebulaCount:5,nebulaOctaves:4,blackHoleSteps:50,enablePostProcessing:!0},mobile:{tier:`mobile`,dpr:[.85,1.2],minDpr:.75,maxDpr:1.2,starCount:1100,dustCount:120,nebulaCount:3,nebulaOctaves:3,blackHoleSteps:36,enablePostProcessing:!1}};function T(){if(typeof window>`u`)return{...w.high,isPortrait:!1,isMobileViewport:!1,prefersReducedMotion:!1};let e=window.innerWidth,t=window.innerHeight>e,n=e<768||t&&e<900,r=typeof window.matchMedia==`function`&&window.matchMedia(`(pointer: coarse)`).matches,i=typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=typeof navigator<`u`&&(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4||navigator.deviceMemory&&navigator.deviceMemory<=4);return{...n||r&&a?w.mobile:w.high,isPortrait:t,isMobileViewport:n,prefersReducedMotion:i}}function E(){let[e,t]=v.useState(T);return v.useEffect(()=>{let e=null,n=()=>{e&&cancelAnimationFrame(e),e=requestAnimationFrame(()=>{t(T())})},r=typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(`(prefers-reduced-motion: reduce)`):null;return window.addEventListener(`resize`,n),window.addEventListener(`orientationchange`,n),r&&r.addEventListener&&r.addEventListener(`change`,n),()=>{e&&cancelAnimationFrame(e),window.removeEventListener(`resize`,n),window.removeEventListener(`orientationchange`,n),r&&r.removeEventListener&&r.removeEventListener(`change`,n)}},[]),e}var D=t();function O(e){let t=e%0x7fffffff;return t<=0&&(t+=0x7ffffffe),()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}function k({quality:e}){let t=v.useRef(null),n=v.useRef(null),r=v.useRef(null),i=v.useMemo(()=>({uColorVoid:{value:new d(b.spaceVoid)},uColorDeepBlue:{value:new d(b.spaceDeepBlue)},uColorGalactic:{value:new d(b.spaceGalacticBand)},uColorViolet:{value:new d(b.spaceVioletTint)},uHorizonWarm:{value:new d(b.horizonGlowWarm)},uHorizonGold:{value:new d(b.horizonGlowGold)},uTime:{value:0}}),[]),o=v.useMemo(()=>typeof window<`u`?Math.min(window.devicePixelRatio||1,1.8):1,[]),{starGeometry:s,starUniforms:c}=v.useMemo(()=>{let t=e.starCount,n=O(42071),r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t),s=new Float32Array(t),c=[new d(`#cadcff`),new d(`#e8f0ff`),new d(`#f7f8fc`),new d(`#fff2dc`),new d(`#ffdcb0`)];for(let e=0;e<t;e++){let t=n(),o=n(),l=2*Math.PI*t,u=Math.acos(2*o-1),d=110+n()*130;r[e*3]=d*Math.sin(u)*Math.cos(l),r[e*3+1]=d*Math.cos(u),r[e*3+2]=d*Math.sin(u)*Math.sin(l);let f=c[Math.floor(n()*c.length)],p=.45+n()**2.2*.65;i[e*3]=f.r*p,i[e*3+1]=f.g*p,i[e*3+2]=f.b*p,a[e]=.8+n()**3.6*2.8,s[e]=n()}let l=new m;return l.setAttribute(`position`,new h(r,3)),l.setAttribute(`aColor`,new h(i,3)),l.setAttribute(`aSize`,new h(a,1)),l.setAttribute(`aPhase`,new h(s,1)),{starGeometry:l,starUniforms:{uTime:{value:0},uPixelRatio:{value:o}}}},[e.starCount,o]),{dustGeometry:l,dustUniforms:u}=v.useMemo(()=>{let t=e.dustCount,n=O(77319),r=new Float32Array(t*3),i=new Float32Array(t),a=new Float32Array(t),s=new Float32Array(t);for(let e=0;e<t;e++)r[e*3]=(n()-.5)*36,r[e*3+1]=-5.5+n()*12.5,r[e*3+2]=4+n()*14,i[e]=.25+n()*.65,a[e]=.55+n()**2.6*1.9,s[e]=n();let c=new m;return c.setAttribute(`position`,new h(r,3)),c.setAttribute(`aSpeed`,new h(i,1)),c.setAttribute(`aSize`,new h(a,1)),c.setAttribute(`aPhase`,new h(s,1)),{dustGeometry:c,dustUniforms:{uTime:{value:0},uPixelRatio:{value:o}}}},[e.dustCount,o]);return a((e,i)=>{let a=Math.min(i,.05);t.current&&(t.current.uniforms.uTime.value+=a),n.current&&(n.current.uniforms.uTime.value+=a),r.current&&(r.current.uniforms.uTime.value+=a)}),D.jsxs(`group`,{name:`twilight-sky`,children:[D.jsxs(`mesh`,{renderOrder:-20,frustumCulled:!1,children:[D.jsx(`sphereGeometry`,{args:[260,48,32]}),D.jsx(`shaderMaterial`,{ref:t,vertexShader:`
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

    col += vec3(.024,.018,.012) + vec3(.026,.015,.009)*cloudA;
    col += mix(uHorizonWarm, vec3(.42,.19,.065), .52) * horizonBand * (0.22 + 0.28 * centerGlow + wisps*.68);
    col += uHorizonGold * lowHaze * (.088 + .198 * centerGlow);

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
`,uniforms:u,transparent:!0,depthWrite:!1,blending:2})})]})}function A({quality:e}){let t=v.useRef(null),n=v.useRef(null),r=v.useMemo(()=>new _,[]),i=v.useMemo(()=>({uTime:{value:0},uScale:{value:x.scale},uDiskInner:{value:x.diskInnerRs},uDiskOuter:{value:x.diskOuterRs},uDiskHeight:{value:x.diskHeightRs},uSpinSpeed:{value:x.spinSpeed},uMaxSteps:{value:e.blackHoleSteps},uDetailTier:{value:+(e.tier===`high`)},uModelMatrix:{value:new _},uInvModelMatrix:{value:new _},uColorCore:{value:new d(b.blackHoleCore)},uColorGold:{value:new d(b.blackHoleGold)},uColorAmber:{value:new d(b.blackHoleAmber)},uColorBronze:{value:new d(b.blackHoleBronze)},uColorViolet:{value:new d(b.blackHoleVioletEdge)},uSpaceVoid:{value:new d(b.spaceVoid)},uSpaceGalactic:{value:new d(b.spaceGalacticBand)},uSpaceViolet:{value:new d(b.spaceVioletTint)}}),[]);a((i,a)=>{let o=Math.min(a,.05),s=t.current,c=n.current;if(!s||!c)return;c.uniforms.uTime.value+=o,c.uniforms.uMaxSteps.value=e.blackHoleSteps,c.uniforms.uDetailTier.value=+(e.tier===`high`);let l=i.clock.elapsedTime;s.rotation.x=x.rotation[0]+Math.sin(l*.09)*.012,s.rotation.z=x.rotation[2]+Math.cos(l*.07)*.01,s.updateMatrixWorld(),c.uniforms.uModelMatrix.value.copy(s.matrixWorld),r.copy(s.matrixWorld).invert(),c.uniforms.uInvModelMatrix.value.copy(r)});let o=x.diskOuterRs*x.scale*1.22;return D.jsxs(`mesh`,{ref:t,name:`gargantua-black-hole`,position:x.position,rotation:x.rotation,renderOrder:0,frustumCulled:!1,children:[D.jsx(`sphereGeometry`,{args:[o,40,32]}),D.jsx(`shaderMaterial`,{ref:n,vertexShader:`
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
    vec3 veilTint = mix(vec3(0.09, 0.05, 0.025), uColorGold, 0.42);
    accumColor += veilTint * shadowVeil * (0.40 + 0.60 * transmittance);

    // Keep warm equatorial glare strictly outside the pitch-black event horizon shadow
    float equatorHaze = exp(-closestAnyY * 0.85) * coreProximity * 0.092 * (0.04 + 0.96 * outsideShadow);
    accumColor += mix(uColorAmber, uColorGold, 0.58) * equatorHaze * (0.32 + 0.68 * transmittance);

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
    vec3 ivory = vec3(1.0,.74,.44);
    vec3 dusk = vec3(.84,.48,.24);
    accumColor += ivory*arch*(.096+.21*approach) + vec3(1.0,.81,.52)*penumbra*.155;
    accumColor += dusk*.092*exp(-sqrBH((delta-.78)/2.25))*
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
      vec3 tone = mix(vec3(.84,.34,.09),ivory,tail);
      float scatter = (.22+contact*1.45)*(.31+smoke*.69);
      float core = .19*exp(-sqrBH(h/.38)) + .62*streak;
      float edgeScale = smoothstep(-5.6,-1.45,x);
      accumColor += tone*envelope*(scatter*(.21+streak*1.85)+.06*smoke);
      accumColor += ivory*core*edgeScale*envelope*(.68+.6*smoke);
      accumColor += ivory*.16*edgeScale*envelope;
      accumColor += vec3(.72,.28,.08)*tail*contact*smoke*.44*exp(-sqrBH((h+.38)/.47));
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
`,N=class extends f{constructor(){super(`CinemaOutputEffect`,M,{})}};function P({enabled:e}){let t=v.useMemo(()=>new N,[]);return v.useEffect(()=>()=>{t.dispose()},[t]),e?D.jsxs(i,{multisampling:0,frameBufferType:g,children:[D.jsx(c,{mipmapBlur:!0,luminanceThreshold:C.bloomThreshold,luminanceSmoothing:C.bloomSmoothing,intensity:C.bloomIntensity,radius:C.bloomRadius}),D.jsx(o,{eskil:!1,offset:C.vignetteOffset,darkness:C.vignetteDarkness}),D.jsx(`primitive`,{object:t})]}):null}function F({pointerRef:e}){let t=E(),[n,r]=v.useState(t.maxDpr);v.useEffect(()=>{r(t.maxDpr)},[t.maxDpr]);let i=v.useCallback(()=>{r(e=>Math.min(t.maxDpr,+(e+.15).toFixed(2)))},[t.maxDpr]),a=v.useCallback(()=>{r(e=>Math.max(t.minDpr,+(e-.15).toFixed(2)))},[t.minDpr]),o=t.isPortrait||t.isMobileViewport?S.mobile:S.desktop;return D.jsx(`div`,{className:`sky-canvas-wrapper`,children:D.jsxs(l,{dpr:n,camera:{position:o.basePosition,fov:o.fov,near:.1,far:600},gl:{antialias:!t.enablePostProcessing&&t.tier===`high`,powerPreference:`high-performance`,toneMapping:4,toneMappingExposure:1.04},children:[D.jsx(`color`,{attach:`background`,args:[`#02040d`]}),D.jsx(u,{ms:350,iterations:8,threshold:.75,onIncline:i,onDecline:a}),D.jsxs(v.Suspense,{fallback:null,children:[D.jsx(k,{quality:t}),D.jsx(A,{quality:t}),D.jsx(j,{quality:t,pointerRef:e}),D.jsx(P,{enabled:t.enablePostProcessing})]})]})})}function I(e,t,n=0){let r=t*.8049999999999999+n*-4,i=Math.max(t*.132,66);return{shoreY:r,horizonY:r-i,waterH:i}}function L(e,t,n,r=0){let i=n?590:0,a=n?820:1600,o=e*1.08,s=-e*.04,c=t*(e<=768?.3:.38),l=Math.min(o/a,c/340),u=s+(o-a*l)*.5,d=(e,t)=>u+(e-i)*l+r*t;return{scale:l,truck:{left:d(686,-16),right:d(838,-16),center:d(762,-16),frontWheel:d(714,-16),rearWheel:d(807,-16)},windmill:{left:d(977,-9),right:d(1007,-9),center:d(992,-9)},house:{left:d(1050,-13),right:d(1346,-13),center:d(1198,-13),porchLeft:d(1062,-13),porchRight:d(1212,-13),redDoorCenter:d(1250,-13),rightWinCenter:d(1294,-13)}}}function R(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.warn(`Water shader compile error:`,e.getShaderInfoLog(r)),e.deleteShader(r),null)):null}function z({pointerRef:e,quality:t}){let n=v.useRef(null);return v.useEffect(()=>{let r=n.current;if(!r)return;let i=r.getContext(`webgl`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:`high-performance`});if(!i)return;let a=function(e,t,n){let r=R(e,e.VERTEX_SHADER,t),i=R(e,e.FRAGMENT_SHADER,n);if(!r||!i)return null;let a=e.createProgram();return a?(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),e.deleteShader(r),e.deleteShader(i),e.getProgramParameter(a,e.LINK_STATUS)?a:(console.warn(`Water program link error:`,e.getProgramInfoLog(a)),e.deleteProgram(a),null)):null}(i,`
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
`);if(!a)return;let o=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,o),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),i.STATIC_DRAW);let s=i.getAttribLocation(a,`aPos`);i.useProgram(a),i.enableVertexAttribArray(s),i.vertexAttribPointer(s,2,i.FLOAT,!1,0,0);let c={uResolution:i.getUniformLocation(a,`uResolution`),uTime:i.getUniformLocation(a,`uTime`),uHorizonY:i.getUniformLocation(a,`uHorizonY`),uShoreY:i.getUniformLocation(a,`uShoreY`),uParallax:i.getUniformLocation(a,`uParallax`),uIsPortrait:i.getUniformLocation(a,`uIsPortrait`),uDetailTier:i.getUniformLocation(a,`uDetailTier`),uTruckX:i.getUniformLocation(a,`uTruckX`),uHouseX:i.getUniformLocation(a,`uHouseX`),uHouseLights:i.getUniformLocation(a,`uHouseLights`),uWindmillX:i.getUniformLocation(a,`uWindmillX`)},l=t.tier===`mobile`,u=t.prefersReducedMotion,d=0,f=0,p=1,m=()=>{d=window.innerWidth,f=window.innerHeight,p=Math.min(window.devicePixelRatio||1,l?1.25:1.75),r.width=Math.max(1,Math.floor(d*p)),r.height=Math.max(1,Math.floor(f*p)),r.style.width=`${d}px`,r.style.height=`${f}px`,i.viewport(0,0,r.width,r.height)};m(),window.addEventListener(`resize`,m);let h=0,g=performance.now(),_=n=>{let o=u?0:(n-g)*.001,s=e?.current?.x||0,p=e?.current?.y||0,{shoreY:m,horizonY:v}=I(d,f,p),y=L(d,f,t.isPortrait,s),b=1/Math.max(1,d),x=1/Math.max(1,f);i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.useProgram(a),i.uniform2f(c.uResolution,r.width,r.height),i.uniform1f(c.uTime,o),i.uniform1f(c.uHorizonY,v*x),i.uniform1f(c.uShoreY,m*x),i.uniform2f(c.uParallax,s,p),i.uniform1f(c.uIsPortrait,+!!t.isPortrait),i.uniform1f(c.uDetailTier,+!l),i.uniform2f(c.uTruckX,y.truck.left*b,y.truck.right*b),i.uniform2f(c.uHouseX,y.house.left*b,y.house.right*b),i.uniform4f(c.uHouseLights,y.house.porchLeft*b,y.house.porchRight*b,y.house.redDoorCenter*b,y.house.rightWinCenter*b),i.uniform1f(c.uWindmillX,y.windmill.center*b),i.drawArrays(i.TRIANGLES,0,6),u||(h=requestAnimationFrame(_))};return h=requestAnimationFrame(_),()=>{cancelAnimationFrame(h),window.removeEventListener(`resize`,m),i.deleteBuffer(o),i.deleteProgram(a)}},[e,t.isPortrait,t.prefersReducedMotion,t.tier]),D.jsx(`canvas`,{ref:n,className:`horizon-water-canvas`,"aria-hidden":`true`})}function B(e=48271){let t=e;return()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}function V(e,t,n,r,i,a={}){let{warmth:o=1,isCrimson:s=!1,hasCurtains:c=!0,mullionCols:l=2,mullionRows:u=2,glowScale:d=1}=a;e.save();let f=t+r*.5,p=n+i*.5,m=Math.max(r,i)*1.45*d,h=e.createRadialGradient(f,p,Math.min(r,i)*.15,f,p,m);if(s?(h.addColorStop(0,`rgba(255, 118, 44, 0.52)`),h.addColorStop(.45,`rgba(208, 52, 16, 0.24)`),h.addColorStop(1,`rgba(120, 20, 6, 0)`)):(h.addColorStop(0,`rgba(255, 206, 118, ${(.44*o).toFixed(3)})`),h.addColorStop(.45,`rgba(235, 138, 44, ${(.18*o).toFixed(3)})`),h.addColorStop(1,`rgba(180, 82, 18, 0)`)),e.fillStyle=h,e.fillRect(f-m,p-m,m*2,m*2),e.restore(),e.fillStyle=`#070302`,e.fillRect(t-1.6,n-1.6,r+3.2,i+3.6),e.fillStyle=`#1b0d07`,e.fillRect(t-1.1,n-1.1,r+2.2,i+2.2),e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),s){let a=e.createRadialGradient(f,n+i*.44,r*.08,f,n+i*.48,Math.max(r,i)*.82);a.addColorStop(0,`#ffb65c`),a.addColorStop(.32,`#e6541c`),a.addColorStop(.68,`#96220a`),a.addColorStop(1,`#3b0c05`),e.fillStyle=a,e.fillRect(t,n,r,i),e.fillStyle=`rgba(42, 10, 4, 0.36)`,e.fillRect(t,n+i*.62,r,i*.38),e.fillStyle=`rgba(255, 168, 86, 0.22)`,e.fillRect(t+r*.18,n+i*.66,r*.64,i*.26)}else{let a=e.createRadialGradient(f,n+i*.36,r*.05,f,n+i*.45,Math.max(r,i)*.85);a.addColorStop(0,`#fff7db`),a.addColorStop(.38,`#ffd480`),a.addColorStop(.75,`#e89232`),a.addColorStop(1,`#9c4814`),e.fillStyle=a,e.fillRect(t,n,r,i);let o=e.createLinearGradient(t,n,t,n+i*.35);o.addColorStop(0,`rgba(34, 14, 5, 0.46)`),o.addColorStop(1,`rgba(34, 14, 5, 0)`),e.fillStyle=o,e.fillRect(t,n,r,i*.35),c&&r>=8.5&&(e.fillStyle=`rgba(72, 28, 10, 0.34)`,e.beginPath(),e.moveTo(t,n),e.lineTo(t+r*.28,n),e.quadraticCurveTo(t+r*.22,n+i*.55,t+r*.12,n+i),e.lineTo(t,n+i),e.closePath(),e.fill(),e.beginPath(),e.moveTo(t+r,n),e.lineTo(t+r*.74,n),e.quadraticCurveTo(t+r*.8,n+i*.55,t+r*.88,n+i),e.lineTo(t+r,n+i),e.closePath(),e.fill())}let g=e.createLinearGradient(t,n,t+r,n+i*.7);g.addColorStop(0,`rgba(255, 246, 218, 0.22)`),g.addColorStop(.32,`rgba(255, 232, 180, 0.04)`),g.addColorStop(.55,`rgba(255, 244, 210, 0.14)`),g.addColorStop(1,`rgba(255, 220, 150, 0)`),e.fillStyle=g,e.fillRect(t,n,r,i),e.strokeStyle=`#140804`,e.lineWidth=Math.max(.75,r*.075),e.beginPath();for(let a=1;a<l;a++){let o=t+r*a/l;e.moveTo(o,n),e.lineTo(o,n+i)}for(let a=1;a<u;a++){let o=n+i*a/u;e.moveTo(t,o),e.lineTo(t+r,o)}e.stroke(),e.fillStyle=`rgba(8, 3, 1, 0.55)`,e.fillRect(t,n,r,1.2),e.restore(),e.fillStyle=`#261208`,e.fillRect(t-1.8,n+i+.2,r+3.6,1.6),e.fillStyle=s?`rgba(255, 130, 62, 0.55)`:`rgba(255, 214, 136, 0.65)`,e.fillRect(t-1.4,n+i+.1,r+2.8,.6),e.fillStyle=`rgba(4, 2, 1, 0.78)`,e.fillRect(t-1.4,n+i+1.8,r+3,1.6)}function H(e,t,n,r,i,a,o,s,c=-1){let l=Math.ceil((i-n)/a);for(let i=0;i<l;i++){let l=n+i*a,u=(s()-.5)*14,d=Math.max(6,Math.min(82,o[0]+u)),f=Math.max(3,Math.min(44,o[1]+u*.52)),p=Math.max(2,Math.min(24,o[2]+u*.28));if(e.fillStyle=`rgb(${Math.round(d)},${Math.round(f)},${Math.round(p)})`,e.fillRect(t,l,r-t,a),e.fillStyle=`rgba(255, 182, 102, ${(.018+s()*.025).toFixed(3)})`,e.fillRect(t+s()*14,l+a*.25,(r-t)*(.4+s()*.45),.65),e.fillStyle=`rgba(4, 2, 1, 0.68)`,e.fillRect(t,l+a-.85,r-t,.9),e.fillStyle=c<0?`rgba(248, 174, 88, 0.075)`:`rgba(180, 108, 52, 0.035)`,e.fillRect(t,l,r-t,.45),s()<.65){let n=t+16+s()*(r-t-32);e.fillStyle=`rgba(3, 1, 1, 0.55)`,e.fillRect(n,l,.75,a)}}}function U(e,t,n,r,i=.88){e.save(),e.translate(t,n),e.fillStyle=`#0a0402`,e.beginPath(),e.moveTo(28,16),e.lineTo(41,27),e.lineTo(41,36),e.lineTo(28,36),e.closePath(),e.fill(),e.save(),e.beginPath(),e.moveTo(0,16),e.lineTo(14,5),e.lineTo(28,16),e.lineTo(28,36),e.lineTo(0,36),e.closePath(),e.clip(),H(e,0,4,28,36,3.2,[34,17,9],r,-1),e.restore(),e.fillStyle=`rgba(4, 2, 1, 0.72)`,e.beginPath(),e.moveTo(0,16),e.lineTo(14,5),e.lineTo(28,16),e.lineTo(28,20),e.lineTo(14,10),e.lineTo(0,20),e.closePath(),e.fill(),V(e,8.5,16.5,11,14.5,{warmth:1,hasCurtains:!0,mullionCols:2,mullionRows:2,glowScale:1.15}),e.fillStyle=`#241108`,e.beginPath(),e.moveTo(-5,17.5),e.lineTo(14,2),e.lineTo(33,17.5),e.lineTo(29,19.5),e.lineTo(14,7.5),e.lineTo(-1,19.5),e.closePath(),e.fill(),e.fillStyle=`#120804`,e.beginPath(),e.moveTo(14,2),e.lineTo(33,17.5),e.lineTo(44,26.5),e.lineTo(26,12.5),e.closePath(),e.fill(),e.save(),e.shadowColor=`rgba(255, 194, 96, 0.85)`,e.shadowBlur=4.5,e.strokeStyle=`rgba(255, 214, 134, ${i})`,e.lineWidth=1.4,e.lineJoin=`round`,e.beginPath(),e.moveTo(-4,17.2),e.lineTo(14,2.2),e.lineTo(31,15.5),e.stroke(),e.restore(),e.restore()}function W(e){let t=B(73219),n=e.createRadialGradient(154,202,18,154,202,162);n.addColorStop(0,`rgba(2, 1, 1, 0.96)`),n.addColorStop(.7,`rgba(4, 2, 1, 0.65)`),n.addColorStop(1,`rgba(4, 2, 1, 0)`),e.fillStyle=n,e.beginPath(),e.ellipse(154,202,162,6.2,0,0,Math.PI*2),e.fill(),e.save(),e.fillStyle=`#1b0d07`,e.fillRect(150,14,18,34);for(let n=16;n<46;n+=3.2){let r=Math.floor(n)%2*3.5;for(let i=150;i<168;i+=6){let a=16+Math.floor(t()*16);e.fillStyle=`rgb(${a+14},${Math.round(a*.55)},${Math.round(a*.3)})`,e.fillRect(i+ +(r>0),n,5.2,2.5)}e.fillStyle=`rgba(4, 2, 1, 0.62)`,e.fillRect(150,n+2.5,18,.7)}e.fillStyle=`#241108`,e.fillRect(146.5,11.5,25,4.5),e.fillStyle=`#0d0603`,e.fillRect(148.5,16,21,2.2),e.save(),e.shadowColor=`rgba(255, 186, 84, 0.8)`,e.shadowBlur=4,e.strokeStyle=`rgba(255, 224, 152, 0.86)`,e.lineWidth=1.3,e.beginPath(),e.moveTo(150,44),e.lineTo(150,15.5),e.lineTo(146.5,15.5),e.lineTo(146.5,11.8),e.lineTo(171.5,11.8),e.stroke(),e.restore(),e.restore(),e.save(),e.beginPath(),e.rect(22,126,150,75),e.clip(),H(e,22,126,172,201,4.2,[34,16,8],t,-1);let r=e.createRadialGradient(96,160,12,96,164,86);r.addColorStop(0,`rgba(255, 164, 68, 0.24)`),r.addColorStop(.6,`rgba(180, 78, 22, 0.08)`),r.addColorStop(1,`rgba(0, 0, 0, 0)`),e.fillStyle=r,e.fillRect(22,126,150,75);let i=e.createLinearGradient(0,126,0,154);i.addColorStop(0,`rgba(3, 1, 1, 0.94)`),i.addColorStop(.45,`rgba(6, 2, 1, 0.55)`),i.addColorStop(1,`rgba(6, 2, 1, 0)`),e.fillStyle=i,e.fillRect(22,126,150,30),e.restore(),e.save(),e.beginPath(),e.moveTo(172,126),e.lineTo(232,40),e.lineTo(294,126),e.lineTo(294,201),e.lineTo(172,201),e.closePath(),e.clip(),H(e,172,40,294,201,4.2,[24,11,6],t,1),e.fillStyle=`rgba(4, 2, 1, 0.72)`,e.beginPath(),e.moveTo(172,126),e.lineTo(232,40),e.lineTo(294,126),e.lineTo(283,126),e.lineTo(232,54),e.lineTo(182,126),e.closePath(),e.fill();let a=e.createLinearGradient(0,134,0,162);a.addColorStop(0,`rgba(3, 1, 1, 0.92)`),a.addColorStop(.5,`rgba(5, 2, 1, 0.45)`),a.addColorStop(1,`rgba(5, 2, 1, 0)`),e.fillStyle=a,e.fillRect(172,134,124,28);let o=e.createRadialGradient(208,168,6,208,168,42);o.addColorStop(0,`rgba(235, 68, 22, 0.34)`),o.addColorStop(1,`rgba(120, 20, 6, 0)`),e.fillStyle=o,e.fillRect(172,134,122,68),e.restore(),e.fillStyle=`#130804`,e.fillRect(169.5,126,4.2,75),e.fillStyle=`rgba(248, 178, 86, 0.24)`,e.fillRect(169.5,128,.9,70),e.fillStyle=`#0c0503`,e.fillRect(291,128,2.4,72),e.fillStyle=`#110804`,e.fillRect(12,194,284,7.5);for(let n=14;n<292;n+=9.5){let r=7.5+t()*2,i=14+Math.floor(t()*14);e.fillStyle=`rgb(${i+8},${Math.round(i*.58)},${Math.round(i*.35)})`,e.fillRect(n,195.2,r,4.8),e.fillStyle=`rgba(3, 1, 1, 0.72)`,e.fillRect(n+r,195,1.2,5.5)}let s=e.createRadialGradient(94,196,8,94,196,78);s.addColorStop(0,`rgba(255, 186, 86, 0.50)`),s.addColorStop(.55,`rgba(216, 108, 30, 0.20)`),s.addColorStop(1,`rgba(0, 0, 0, 0)`),e.fillStyle=s,e.fillRect(12,182,162,22),V(e,38,144,9.8,25,{warmth:1,mullionCols:2,mullionRows:2}),V(e,54,144,9.8,25,{warmth:.92,mullionCols:2,mullionRows:2}),V(e,75,143,16.5,37,{warmth:1.05,hasCurtains:!1,mullionCols:2,mullionRows:3,glowScale:1.22}),V(e,104,144,9.8,26,{warmth:.95,mullionCols:2,mullionRows:2}),V(e,122,144,9.8,26,{warmth:.98,mullionCols:2,mullionRows:2}),V(e,145,143,11,28,{warmth:1.04,mullionCols:2,mullionRows:2}),V(e,225,78,12.8,22.5,{warmth:1.05,hasCurtains:!0,mullionCols:2,mullionRows:2,glowScale:1.25}),V(e,197,147,22,44,{isCrimson:!0,mullionCols:2,mullionRows:3,glowScale:1.32}),V(e,245,145.5,13.5,29.5,{warmth:1.02,hasCurtains:!0,mullionCols:2,mullionRows:2,glowScale:1.18}),e.fillStyle=`#070302`,e.fillRect(10,126,162,8.2),e.fillStyle=`#180c06`,e.fillRect(10,193.5,164,3.2),e.fillStyle=`rgba(255, 196, 112, 0.28)`,e.fillRect(12,193.5,158,.8),e.fillStyle=`#060302`,e.beginPath(),e.moveTo(21,194),e.lineTo(22,186.5),e.quadraticCurveTo(22.5,184,25.5,183.5),e.lineTo(26.5,181),e.lineTo(28.5,182.8),e.quadraticCurveTo(31,184.8,31.4,190.5),e.lineTo(34,192),e.lineTo(33.4,194),e.closePath(),e.fill(),e.strokeStyle=`#0d0603`,e.lineWidth=1.5,e.beginPath(),e.moveTo(14,183.5),e.lineTo(48,183.5),e.moveTo(14,192),e.lineTo(48,192),e.stroke(),e.lineWidth=.85;for(let t=18;t<46;t+=4.2)e.beginPath(),e.moveTo(t,184),e.lineTo(t,193),e.stroke();let c=[14,48,94,138,168];for(let t=0;t<c.length;t++){let n=c[t],r=t===0||t===c.length-1?3.4:2.8;e.fillStyle=`rgba(3, 1, 1, 0.56)`,e.fillRect(n+2.2,131,r,67),e.fillStyle=`#0d0603`,e.fillRect(n-r*.5,128,r,72),e.fillStyle=`#140905`,e.fillRect(n-r*.72,128.5,r*1.44,3.2),e.fillRect(n-r*.72,190.5,r*1.44,3.5),e.fillStyle=t===0?`rgba(255, 206, 124, 0.52)`:`rgba(255, 184, 92, 0.34)`,e.fillRect(n-r*.5,132,.85,60)}e.fillStyle=`#1e0e07`,e.beginPath(),e.moveTo(170,130),e.lineTo(282,114.5),e.lineTo(311,132),e.lineTo(176,136),e.closePath(),e.fill(),e.strokeStyle=`rgba(8, 3, 1, 0.55)`,e.lineWidth=.7;for(let t=1;t<=3;t++){let n=t/4;e.beginPath(),e.moveTo(171+4*n,130+3*n),e.lineTo(282+28*n,115+17*n),e.stroke()}e.fillStyle=`#090402`,e.fillRect(174,132,137,4.8),e.strokeStyle=`rgba(242, 166, 78, 0.42)`,e.lineWidth=1.05,e.beginPath(),e.moveTo(172,130),e.lineTo(282,115),e.stroke();let l=[176,274,302];for(let t=0;t<l.length;t++){let n=l[t];e.fillStyle=`#090402`,e.fillRect(n-1.5,134,3.1,66),e.fillStyle=`rgba(235, 134, 58, 0.24)`,e.fillRect(n-1.5,136,.75,58)}{e.save(),e.beginPath(),e.moveTo(72,44),e.lineTo(232,37),e.lineTo(169,129),e.lineTo(1,129),e.closePath(),e.clip();let n=e.createLinearGradient(0,44,225,130);n.addColorStop(0,`#5a2a0f`),n.addColorStop(.28,`#381808`),n.addColorStop(.68,`#1a0b05`),n.addColorStop(1,`#0e0603`),e.fillStyle=n,e.fillRect(0,35,240,100);for(let n=0;n<19;n++){let r=n/19,i=(n+1)/19,a=72+-71*r,o=44+85*r,s=232+-63*r,c=37+92*r,l=72+-71*i,u=44+85*i,d=232+-63*i,f=37+92*i,p=Math.hypot(s-a,c-o),m=Math.ceil(p/7.4)+1,h=n%2*.5;for(let n=-1;n<m;n++){let i=Math.max(-.02,(n+h)/m),p=Math.min(1.02,(n+h+.94)/m);if(p<=i)continue;let g=(t()-.5)*.55,_=a+(s-a)*i,v=o+(c-o)*i+g,y=a+(s-a)*p,b=o+(c-o)*p+g,x=l+(d-l)*p,S=u+(f-u)*p+g,C=l+(d-l)*i,w=u+(f-u)*i+g,T=Math.max(0,1-i*.85-r*.35),E=(t()-.5)*18,D=t()<.14?-10:0,O=Math.max(9,Math.min(115,22+T*66+E+D)),k=Math.max(5,Math.min(62,10+T*32+E*.5+D*.5)),A=Math.max(3,Math.min(28,6+T*12+E*.2));e.fillStyle=`rgb(${Math.round(O)},${Math.round(k)},${Math.round(A)})`,e.beginPath(),e.moveTo(_,v),e.lineTo(y,b),e.lineTo(x,S),e.lineTo(C,w),e.closePath(),e.fill(),e.strokeStyle=`rgba(4, 2, 1, 0.72)`,e.lineWidth=.75,e.beginPath(),e.moveTo(C,w),e.lineTo(x,S),e.stroke(),e.strokeStyle=`rgba(6, 2, 1, 0.58)`,e.lineWidth=.55,e.beginPath(),e.moveTo(y,b),e.lineTo(x,S),e.stroke(),T>.22&&t()>.32&&(e.strokeStyle=`rgba(255, 198, 112, ${(.08+T*.22).toFixed(3)})`,e.lineWidth=.55,e.beginPath(),e.moveTo(_,v),e.lineTo(y,b),e.stroke())}}let r=e.createLinearGradient(72,44,65,58);r.addColorStop(0,`rgba(255, 206, 126, 0.16)`),r.addColorStop(1,`rgba(0, 0, 0, 0)`),e.fillStyle=r,e.fillRect(0,35,240,28),e.fillStyle=`rgba(4, 2, 1, 0.64)`,e.beginPath(),e.moveTo(168,39),e.lineTo(185,45),e.lineTo(176,58),e.lineTo(154,44),e.closePath(),e.fill(),e.beginPath(),e.moveTo(91,74),e.lineTo(118,97),e.lineTo(104,105),e.lineTo(64,94),e.closePath(),e.fill(),e.beginPath(),e.moveTo(142,72),e.lineTo(170,95),e.lineTo(156,103),e.lineTo(115,92),e.closePath(),e.fill(),e.restore()}let u=e.createLinearGradient(232,37,306,129);u.addColorStop(0,`#2c1308`),u.addColorStop(1,`#0b0503`),e.fillStyle=u,e.beginPath(),e.moveTo(232,37),e.lineTo(239,37),e.lineTo(309,129),e.lineTo(294,129),e.lineTo(232,46),e.closePath(),e.fill(),e.fillStyle=`#080302`,e.fillRect(1,128.5,168.5,5.2),e.fillStyle=`rgba(248, 178, 86, 0.28)`,e.fillRect(1,128.2,168,.9),e.save(),e.shadowColor=`rgba(255, 186, 82, 0.92)`,e.shadowBlur=5.5;let d=e.createLinearGradient(1,129,232,37);d.addColorStop(0,`rgba(255, 236, 184, 0.95)`),d.addColorStop(.45,`rgba(255, 178, 76, 0.85)`),d.addColorStop(1,`rgba(218, 114, 34, 0.45)`),e.strokeStyle=d,e.lineWidth=2.1,e.lineJoin=`round`,e.beginPath(),e.moveTo(1,129),e.lineTo(72,44),e.lineTo(232,37),e.stroke(),e.restore(),e.strokeStyle=`rgba(255, 244, 206, 0.68)`,e.lineWidth=.85,e.beginPath(),e.moveTo(2,128.5),e.lineTo(72,44),e.lineTo(228,37.2),e.stroke(),e.strokeStyle=`rgba(216, 122, 44, 0.48)`,e.lineWidth=1.1,e.beginPath(),e.moveTo(232,37),e.lineTo(307,128.5),e.stroke(),U(e,64,58,t,.9),U(e,115,56,t,.84)}function G(e,t,n,r){e.fillStyle=`#040201`,e.beginPath(),e.arc(t,n,r+1.1,0,Math.PI*2),e.fill();let i=e.createRadialGradient(t-2.5,n-3,r*.45,t,n,r);i.addColorStop(0,`#1c100a`),i.addColorStop(.68,`#0c0705`),i.addColorStop(.92,`#160c07`),i.addColorStop(1,`#050302`),e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(235, 162, 84, 0.20)`,e.lineWidth=1.1,e.beginPath(),e.arc(t,n,r*.8,-Math.PI*.85,-Math.PI*.15),e.stroke();let a=r*.58,o=e.createLinearGradient(t-a,n-a,t+a,n+a);o.addColorStop(0,`#3a2011`),o.addColorStop(.35,`#190d07`),o.addColorStop(.75,`#0b0503`),o.addColorStop(1,`#26140a`),e.fillStyle=o,e.beginPath(),e.arc(t,n,a,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(255, 206, 128, 0.62)`,e.lineWidth=1.15,e.beginPath(),e.arc(t,n,a,-Math.PI*.92,Math.PI*.18),e.stroke(),e.strokeStyle=`rgba(130, 68, 28, 0.42)`,e.lineWidth=.85,e.beginPath(),e.arc(t,n,a,Math.PI*.18,Math.PI*1.08),e.stroke(),e.fillStyle=`#070302`;for(let r=0;r<5;r++){let i=r/5*Math.PI*2-.3,o=t+a*.62*Math.cos(i),s=n+a*.62*Math.sin(i);e.beginPath(),e.arc(o,s,1.05,0,Math.PI*2),e.fill()}let s=e.createRadialGradient(t-.8,n-.9,.2,t,n,3);s.addColorStop(0,`#ffd89a`),s.addColorStop(.45,`#8c4c1e`),s.addColorStop(1,`#180c06`),e.fillStyle=s,e.beginPath(),e.arc(t,n,2.7,0,Math.PI*2),e.fill()}function ee(e){let t=(t,n,r,i,a)=>{let o=e.createRadialGradient(t,n,1,t,n,r);o.addColorStop(0,`rgba(2, 1, 1, ${a})`),o.addColorStop(.65,`rgba(4, 2, 1, ${(a*.55).toFixed(3)})`),o.addColorStop(1,`rgba(4, 2, 1, 0)`),e.fillStyle=o,e.beginPath(),e.ellipse(t,n,r,i,0,0,Math.PI*2),e.fill()};t(30,54,18,3.4,.96),t(123,54,18,3.4,.96),t(77,54.4,78,3,.72),e.fillStyle=`#090503`,e.fillRect(46,39.2,60,2.6),e.beginPath(),e.arc(109,41.8,2.4,0,Math.PI*2),e.fill(),e.strokeStyle=`#180d07`,e.lineWidth=1.4,e.beginPath(),e.moveTo(64,41.6),e.lineTo(148,41),e.stroke(),e.strokeStyle=`rgba(245, 178, 92, 0.34)`,e.lineWidth=.55,e.beginPath(),e.moveTo(140,40.5),e.lineTo(150,40.4),e.stroke(),e.save(),function(e){e.beginPath(),e.moveTo(4,38),e.lineTo(4,32),e.lineTo(7,30),e.lineTo(7,24),e.bezierCurveTo(7,21,10,19.5,16,19.2),e.lineTo(53,18.2),e.lineTo(67,4.2),e.bezierCurveTo(69.2,2.2,72.2,1.8,76.5,1.8),e.lineTo(96.5,1.8),e.bezierCurveTo(99.5,1.8,101.4,3.4,101.8,6.4),e.lineTo(102.5,19.2),e.lineTo(148,19.4),e.bezierCurveTo(150.8,19.5,152.2,21,152.2,23.8),e.lineTo(152.2,34.8),e.lineTo(155,35.8),e.lineTo(155,39.5),e.lineTo(141,39.8),e.bezierCurveTo(139.2,29.8,132,25.5,123,25.5),e.bezierCurveTo(114,25.5,106.8,29.8,105,39.8),e.lineTo(48,39.8),e.bezierCurveTo(46.2,29.8,39,25.5,30,25.5),e.bezierCurveTo(21,25.5,13.8,29.8,12,39.8),e.lineTo(4,39.2),e.closePath()}(e),e.clip();let n=e.createLinearGradient(0,2,0,41);n.addColorStop(0,`#3a1e0e`),n.addColorStop(.24,`#1b0d07`),n.addColorStop(.44,`#442310`),n.addColorStop(.56,`#140a05`),n.addColorStop(.84,`#090403`),n.addColorStop(1,`#1c0e07`),e.fillStyle=n,e.fillRect(0,0,160,45);let r=e.createLinearGradient(4,18,152,24);r.addColorStop(0,`rgba(255, 186, 94, 0.28)`),r.addColorStop(.32,`rgba(235, 144, 58, 0.14)`),r.addColorStop(.7,`rgba(120, 56, 18, 0.04)`),r.addColorStop(1,`rgba(0, 0, 0, 0.32)`),e.fillStyle=r,e.fillRect(4,18,152,24);let i=e.createLinearGradient(8,25.5,151,25.5);i.addColorStop(0,`rgba(255, 224, 156, 0.56)`),i.addColorStop(.45,`rgba(240, 164, 76, 0.34)`),i.addColorStop(1,`rgba(165, 86, 32, 0.22)`),e.fillStyle=i,e.fillRect(8,24.4,143,1.3),e.fillStyle=`rgba(4, 2, 1, 0.72)`,e.fillRect(8,25.7,143,1),e.fillStyle=`rgba(210, 134, 62, 0.24)`,e.fillRect(48,37.6,56,.9),e.strokeStyle=`rgba(3, 1, 1, 0.85)`,e.lineWidth=.95,e.beginPath(),e.moveTo(52,18.5),e.lineTo(52,39.5),e.moveTo(96,19.2),e.lineTo(96,39.2),e.moveTo(101.8,19.2),e.lineTo(101.8,39.8),e.stroke(),e.strokeStyle=`rgba(245, 174, 86, 0.32)`,e.lineWidth=.65,e.beginPath(),e.moveTo(102.7,19.6),e.lineTo(102.7,36.5),e.stroke(),e.fillStyle=`#060302`,e.fillRect(85.5,22.8,6.2,1.8),e.fillStyle=`rgba(255, 224, 162, 0.72)`,e.fillRect(86,22.8,5.2,.75),e.fillStyle=`#180c06`,e.fillRect(6.5,23.2,2.4,5.6),e.fillStyle=`rgba(255, 218, 148, 0.56)`,e.fillRect(6.5,23.6,1.2,4.4),e.fillStyle=`#380e06`,e.fillRect(149.8,22.5,2.4,7.2),e.fillStyle=`rgba(232, 86, 40, 0.38)`,e.fillRect(150.2,23.2,1.4,2.8),e.restore(),e.save(),e.beginPath(),e.moveTo(57.2,17.8),e.lineTo(68.2,5.6),e.lineTo(95.5,5.6),e.lineTo(97.2,17.8),e.closePath(),e.clip();let a=e.createLinearGradient(58,5,96,18);a.addColorStop(0,`rgba(255, 204, 118, 0.42)`),a.addColorStop(.55,`rgba(218, 126, 46, 0.26)`),a.addColorStop(1,`rgba(92, 42, 14, 0.20)`),e.fillStyle=a,e.fillRect(56,4,44,15),e.strokeStyle=`#090402`,e.lineWidth=1.15,e.beginPath(),e.moveTo(64.5,17.8),e.lineTo(69.5,13.4),e.stroke(),e.beginPath(),e.ellipse(70.5,13.2,1.2,3,-.45,0,Math.PI*2),e.stroke(),e.fillStyle=`#090402`,e.beginPath(),e.moveTo(83.5,18),e.lineTo(86.2,10.6),e.quadraticCurveTo(88.2,9.6,91.5,10.2),e.lineTo(93.8,18),e.closePath(),e.fill(),e.fillRect(68.2,6.2,2.8,1.4),e.strokeStyle=`#0b0503`,e.lineWidth=1,e.beginPath(),e.moveTo(68.8,5.6),e.lineTo(66.2,17.8),e.stroke(),e.fillStyle=`rgba(255, 240, 198, 0.18)`,e.beginPath(),e.moveTo(73,5.6),e.lineTo(81,5.6),e.lineTo(75,17.8),e.lineTo(68,17.8),e.closePath(),e.fill(),e.restore(),e.strokeStyle=`#080402`,e.lineWidth=1.1,e.beginPath(),e.moveTo(57.2,17.8),e.lineTo(68.2,5.6),e.lineTo(95.5,5.6),e.lineTo(97.2,17.8),e.closePath(),e.stroke(),e.strokeStyle=`#180c07`,e.lineWidth=.9,e.beginPath(),e.moveTo(61.5,18.2),e.lineTo(59.2,15.2),e.stroke(),e.fillStyle=`#0b0503`,e.fillRect(56.8,13.4,3.2,4.2),e.fillStyle=`rgba(255, 218, 146, 0.65)`,e.fillRect(56.8,13.4,.9,3.8),e.fillStyle=`#1d0f08`,e.fillRect(2.6,33.2,4.8,5.2),e.fillStyle=`rgba(255, 232, 178, 0.85)`,e.fillRect(2.6,33.2,4.4,1.3),e.fillStyle=`#180c07`,e.fillRect(150.5,34.8,5.2,4.8),e.fillStyle=`rgba(255, 210, 134, 0.62)`,e.fillRect(150.8,34.8,4.6,1.1),G(e,30,41.5,12.5),G(e,123,41.5,12.5),e.save(),e.shadowColor=`rgba(255, 192, 86, 0.92)`,e.shadowBlur=4.5,e.strokeStyle=`rgba(255, 212, 128, 0.88)`,e.lineWidth=1.75,e.lineCap=`round`,e.lineJoin=`round`,e.beginPath(),e.moveTo(9,19.6),e.lineTo(53,18.2),e.lineTo(67,4.2),e.bezierCurveTo(69.2,2.2,72.2,1.8,76.5,1.8),e.lineTo(96.5,1.8),e.bezierCurveTo(99.5,1.8,101.4,3.4,101.8,6.4),e.lineTo(102.5,19.2),e.lineTo(149,19.4),e.stroke(),e.restore(),e.strokeStyle=`rgba(255, 245, 212, 0.78)`,e.lineWidth=.75,e.beginPath(),e.moveTo(10,19.6),e.lineTo(53,18.2),e.lineTo(67,4.2),e.bezierCurveTo(69.2,2.2,72.2,1.8,76.5,1.8),e.lineTo(96.5,1.8),e.stroke(),e.strokeStyle=`rgba(255, 206, 118, 0.76)`,e.lineWidth=1.25,e.beginPath(),e.moveTo(14.5,34.5),e.bezierCurveTo(17,28,23,25.6,30,25.6),e.bezierCurveTo(37,25.6,43,28,45.5,34.5),e.moveTo(107.5,34.5),e.bezierCurveTo(110,28,116,25.6,123,25.6),e.bezierCurveTo(130,25.6,136,28,138.5,34.5),e.stroke()}function K(e,t,n,r,i,a){let o=document.createElement(`canvas`),s=e+n*2,c=t+r*2;o.width=Math.max(1,Math.ceil(s*i)),o.height=Math.max(1,Math.ceil(c*i));let l=o.getContext(`2d`);return l&&(l.setTransform(i,0,0,i,n*i,r*i),a(l)),{canvas:o,totalW:s,totalH:c,padX:n,padY:r}}function q({pointerRef:e,quality:t}){let n=v.useRef(null);return v.useEffect(()=>{let r=n.current;if(!r)return;let i=r.getContext(`2d`,{alpha:!0});if(!i)return;let a=t.tier===`mobile`,o=t.isPortrait,s=t.prefersReducedMotion,c=0,l=0,u=1,d={scale:1,offsetX:0,vbX:0},f=null,p=null,m=null,h=()=>{c=window.innerWidth,l=window.innerHeight,u=Math.min(window.devicePixelRatio||1,a?1.35:2),r.width=Math.max(1,Math.floor(c*u)),r.height=Math.max(1,Math.floor(l*u)),r.style.width=`${c}px`,r.style.height=`${l}px`,i.setTransform(u,0,0,u,0,0);let e=o?590:0,t=o?820:1600,n=c*1.08,s=-c*.04,h=l*(c<=768?.3:.38),g=Math.min(n/t,h/340);d={scale:g,offsetX:s+(n-t*g)*.5,vbX:e};let _=Math.max(1.2,Math.min(4.2,g*u*1.15));f=K(80,170,38,26,_,e=>{e.translate(22,16),function(e){let t=e.createRadialGradient(0,144,3,0,144,24);t.addColorStop(0,`rgba(2, 1, 1, 0.90)`),t.addColorStop(.65,`rgba(4, 2, 1, 0.48)`),t.addColorStop(1,`rgba(4, 2, 1, 0)`),e.fillStyle=t,e.beginPath(),e.ellipse(0,144,24,3.6,0,0,Math.PI*2),e.fill();let n=[{y:144,halfW:15.2},{y:121,halfW:13},{y:95,halfW:10.8},{y:69,halfW:8.6},{y:45,halfW:6.5},{y:24,halfW:4.7},{y:7,halfW:3.3}];e.strokeStyle=`#120905`,e.lineCap=`round`,e.lineWidth=1.15,e.beginPath(),e.moveTo(-7.2,144),e.lineTo(-1.6,7),e.moveTo(7.2,144),e.lineTo(1.6,7),e.stroke(),e.strokeStyle=`rgba(18, 9, 5, 0.72)`,e.lineWidth=.7;for(let t=0;t<n.length-1;t++){let r=n[t],i=n[t+1];e.beginPath(),e.moveTo(-r.halfW*.47,r.y),e.lineTo(i.halfW*.47,i.y),e.moveTo(r.halfW*.47,r.y),e.lineTo(-i.halfW*.47,i.y),e.stroke()}e.strokeStyle=`#170b06`,e.lineWidth=1.3,e.beginPath(),e.moveTo(0,144),e.lineTo(0,4),e.stroke(),e.strokeStyle=`rgba(245, 176, 86, 0.25)`,e.lineWidth=.5,e.beginPath(),e.moveTo(-.5,140),e.lineTo(-.5,8),e.stroke();for(let t=0;t<n.length-1;t++){let r=n[t],i=n[t+1];e.strokeStyle=`#1a0d07`,e.lineWidth=1.15,e.beginPath(),e.moveTo(-r.halfW,r.y),e.lineTo(r.halfW,r.y),e.stroke(),e.strokeStyle=`rgba(245, 174, 82, 0.24)`,e.lineWidth=.5,e.beginPath(),e.moveTo(-r.halfW+.5,r.y-.5),e.lineTo(r.halfW-.5,r.y-.5),e.stroke(),e.strokeStyle=`#160b06`,e.lineWidth=.92,e.beginPath(),e.moveTo(-r.halfW,r.y),e.lineTo(i.halfW,i.y),e.moveTo(r.halfW,r.y),e.lineTo(-i.halfW,i.y),e.stroke(),e.fillStyle=`#201008`,e.fillRect(-r.halfW-1.2,r.y-1.3,2.4,2.6),e.fillRect(r.halfW-1.2,r.y-1.3,2.4,2.6)}e.strokeStyle=`#1b0d07`,e.lineWidth=.7;for(let t=136;t>=16;t-=6.5){let n=(144-t)/137,r=-(15.2*(1-n)+3.3*n);e.beginPath(),e.moveTo(r+1,t),e.lineTo(r+4.8,t),e.stroke()}e.strokeStyle=`#140a06`,e.lineWidth=2.2,e.beginPath(),e.moveTo(-15.2,144),e.lineTo(-3.3,6.5),e.moveTo(15.2,144),e.lineTo(3.3,6.5),e.stroke(),e.save(),e.shadowColor=`rgba(255, 194, 92, 0.75)`,e.shadowBlur=3,e.strokeStyle=`rgba(255, 222, 148, 0.76)`,e.lineWidth=.95,e.beginPath(),e.moveTo(-15.8,142),e.lineTo(-3.8,6.5),e.stroke(),e.restore(),e.strokeStyle=`rgba(232, 152, 68, 0.28)`,e.lineWidth=.65,e.beginPath(),e.moveTo(14.5,142),e.lineTo(2.8,7.5),e.stroke(),e.fillStyle=`#1b0d07`,e.fillRect(-7.5,10.5,15,2.4),e.fillStyle=`rgba(255, 202, 118, 0.44)`,e.fillRect(-7.5,10.2,15,.7),e.fillStyle=`#150a05`,e.fillRect(-3.6,-2.5,8.8,7.5),e.fillStyle=`rgba(255, 206, 122, 0.45)`,e.fillRect(-3.6,-2.5,8.2,1),e.strokeStyle=`#190c06`,e.lineWidth=1.6,e.beginPath(),e.moveTo(4,-.5),e.lineTo(28,-2.4),e.stroke(),e.strokeStyle=`#140a05`,e.lineWidth=.9,e.beginPath(),e.moveTo(4,2.8),e.lineTo(22,-.2),e.stroke();let r=e.createLinearGradient(20,-8,34,4);r.addColorStop(0,`#361b0c`),r.addColorStop(.55,`#1b0d07`),r.addColorStop(1,`#0e0604`),e.fillStyle=r,e.beginPath(),e.moveTo(19.5,-5.8),e.lineTo(34.5,-8.5),e.lineTo(33.2,4.4),e.lineTo(19.5,2),e.closePath(),e.fill(),e.strokeStyle=`rgba(7, 3, 2, 0.7)`,e.lineWidth=.7,e.beginPath(),e.moveTo(20,-2.2),e.lineTo(33.8,-3.5),e.moveTo(20,.4),e.lineTo(33.4,.8),e.stroke(),e.strokeStyle=`rgba(255, 212, 134, 0.64)`,e.lineWidth=.95,e.beginPath(),e.moveTo(19.5,-5.8),e.lineTo(34.5,-8.5),e.stroke()}(e)}),p=K(320,212,34,24,_,W),m=K(162,60,22,18,_,ee)};h(),window.addEventListener(`resize`,h);let g=0,_=performance.now(),v=t=>{let n=s?0:(t-_)*.001,r=e?.current?.x||0,a=e?.current?.y||0;i.clearRect(0,0,c,l);let{shoreY:o,horizonY:u}=I(c,l,a),{scale:h,offsetX:y,vbX:b}=d,x=(e,t)=>y+(e-b)*h+r*t,S=e=>o-(340-e)*h,C=x(762,-16)-c*.05,w=o-(o-u)*.25,T=Math.max(c*.34,240),E=i.createRadialGradient(C,w,12,C,w,T);if(E.addColorStop(0,`rgba(255, 198, 108, 0.12)`),E.addColorStop(.45,`rgba(222, 128, 44, 0.045)`),E.addColorStop(1,`rgba(180, 86, 20, 0)`),i.fillStyle=E,i.fillRect(C-T,w-T,T*2,T*2),f){let e=x(992,-9),t=S(194),r=e-(f.padX+22)*h,a=t-(f.padY+16)*h;i.drawImage(f.canvas,r,a,f.totalW*h,f.totalH*h),i.save(),i.translate(e,t),i.scale(h,h);let o=s?.35:n*.28+Math.sin(n*.45)*.08;(function(e,t){e.save(),e.rotate(t),e.strokeStyle=`#180c06`,e.lineWidth=1.05;for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.beginPath(),e.moveTo(0,0),e.lineTo(Math.cos(n)*23.2,Math.sin(n)*23.2),e.stroke()}for(let n=0;n<16;n++){let r=n/16*Math.PI*2,i=r+t,a=Math.max(0,Math.cos(i+2.35)),o=a**3.2,s=Math.round(24+a*52+o*140),c=Math.round(12+a*26+o*92),l=Math.round(6+a*10+o*42);e.save(),e.rotate(r),e.fillStyle=`rgb(${s},${c},${l})`,e.beginPath(),e.moveTo(-.9,-6.2),e.lineTo(1.5,-6.2),e.lineTo(2.7,-23.2+.6),e.lineTo(-1.5,-23.2+.6),e.closePath(),e.fill(),e.strokeStyle=`rgba(255, 220, 146, ${(.16+o*.68).toFixed(3)})`,e.lineWidth=.6,e.beginPath(),e.moveTo(-.9,-6.2),e.lineTo(-1.5,-23.2+.6),e.stroke(),e.restore()}e.strokeStyle=`#190d07`,e.lineWidth=1.45,e.beginPath(),e.arc(0,0,23.2,0,Math.PI*2),e.stroke(),e.strokeStyle=`#1b0e08`,e.lineWidth=.95,e.beginPath(),e.arc(0,0,12.2,0,Math.PI*2),e.stroke(),e.save(),e.rotate(-t),e.strokeStyle=`rgba(255, 214, 134, 0.56)`,e.lineWidth=.95,e.beginPath(),e.arc(0,0,23.5,Math.PI*.68,Math.PI*1.42),e.stroke(),e.restore(),e.fillStyle=`#130905`,e.beginPath(),e.arc(0,0,3.6,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(255, 216, 138, 0.78)`,e.beginPath(),e.arc(-.9,-.9,1.35,0,Math.PI*2),e.fill(),e.restore()})(i,o),i.restore()}let D=x(1042,-13),O=S(138);if(!s){let e=D+159*h,t=O+10*h;i.save();for(let r=0;r<7;r++){let a=(n*.12+r/7)%1,o=a*54*h,s=(a**1.35*46+Math.sin(n*.8+r*1.4)*5)*h,c=(3.5+a*15.5)*h,l=Math.sin(a*Math.PI)*.11;if(l<.005)continue;let u=i.createRadialGradient(e+s,t-o,c*.1,e+s,t-o,c);u.addColorStop(0,`rgba(255, 206, 134, ${l.toFixed(3)})`),u.addColorStop(.55,`rgba(176, 108, 52, ${(l*.48).toFixed(3)})`),u.addColorStop(1,`rgba(90, 48, 22, 0)`),i.fillStyle=u,i.beginPath(),i.arc(e+s,t-o,c,0,Math.PI*2),i.fill()}i.restore()}if(p){let e=D-p.padX*h,t=O-p.padY*h;i.drawImage(p.canvas,e,t,p.totalW*h,p.totalH*h);let r=s?1:.9+.07*Math.sin(n*1.65)+.03*Math.sin(n*4.3+1.1);i.save(),i.globalCompositeOperation=`screen`;let a=D+96*h,o=O+162*h,c=76*h,l=i.createRadialGradient(a,o,6*h,a,o,c);l.addColorStop(0,`rgba(255, 192, 92, ${(.16*r).toFixed(3)})`),l.addColorStop(.55,`rgba(224, 118, 34, ${(.065*r).toFixed(3)})`),l.addColorStop(1,`rgba(0, 0, 0, 0)`),i.fillStyle=l,i.fillRect(a-c,o-c,c*2,c*2);let u=D+208*h,d=O+168*h,f=46*h,m=i.createRadialGradient(u,d,4*h,u,d,f);m.addColorStop(0,`rgba(255, 92, 32, ${(.2*r).toFixed(3)})`),m.addColorStop(.55,`rgba(190, 42, 12, ${(.08*r).toFixed(3)})`),m.addColorStop(1,`rgba(0, 0, 0, 0)`),i.fillStyle=m,i.fillRect(u-f,d-f,f*2,f*2);let g=D+44*h,_=O+92*h,v=72*h,y=i.createRadialGradient(g,_,4*h,g,_,v);y.addColorStop(0,`rgba(255, 196, 98, 0.13)`),y.addColorStop(.6,`rgba(220, 124, 38, 0.04)`),y.addColorStop(1,`rgba(0, 0, 0, 0)`),i.fillStyle=y,i.fillRect(g-v,_-v,v*2,v*2),i.restore()}if(m){let e=x(684,-16),t=S(286),n=e-m.padX*h,r=t-m.padY*h;i.drawImage(m.canvas,n,r,m.totalW*h,m.totalH*h),i.save(),i.globalCompositeOperation=`screen`;let a=e+64*h,o=t+18*h,s=62*h,c=i.createRadialGradient(a,o,3*h,a,o,s);c.addColorStop(0,`rgba(255, 206, 114, 0.15)`),c.addColorStop(.55,`rgba(232, 138, 44, 0.05)`),c.addColorStop(1,`rgba(0, 0, 0, 0)`),i.fillStyle=c,i.fillRect(a-s,o-s,s*2,s*2),i.restore()}s||(g=requestAnimationFrame(v))};return g=requestAnimationFrame(v),()=>{cancelAnimationFrame(g),window.removeEventListener(`resize`,h)}},[e,t.isPortrait,t.prefersReducedMotion,t.tier]),D.jsx(`canvas`,{ref:n,className:`horizon-midground-canvas`,"aria-hidden":`true`})}function te(e=51923){let t=e;return()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}function J(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296}function ne(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=J(n,r),l=J(n+1,r),u=J(n,r+1),d=J(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}function re(e,t){let n=0,r=.5,i=e,a=t;for(let e=0;e<4;e++){n+=r*ne(i,a);let e=i*1.62+a*1.24+11.7,t=-i*1.24+a*1.62+7.3;i=e,a=t,r*=.5}return n}function ie(e,t){let n=ne(e*1.9,t*1.9),r=ne(e*4.3+5.1,t*4.3+2.7),i=1-Math.abs(n*2-1);return i*i*.68+r*.32}function ae(e,t,n,r,i,a,o,s){let c=6+Math.floor(s()*4),l=[];for(let e=0;e<c;e++){let t=e/c*Math.PI*2+(s()-.5)*.25,n=.76+s()*.34;l.push({x:Math.cos(t)*r*n,y:Math.sin(t)*i*n})}e.save(),e.translate(t,n),e.rotate(a),e.fillStyle=`rgba(2, 1, 1, 0.74)`,e.beginPath(),e.ellipse(r*.35,i*.52,r*1.25,i*.85,.08,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(3, 1, 1, 0.88)`,e.beginPath(),e.ellipse(0,i*.22,r*1.08,i*.92,0,0,Math.PI*2),e.fill();let u=s(),d,f;u<.4?(d=`rgb(${Math.round(52+o*52)},${Math.round(31+o*30)},${Math.round(17+o*14)})`,f=`#0d0604`):u<.75?(d=`rgb(${Math.round(38+o*36)},${Math.round(24+o*22)},${Math.round(15+o*12)})`,f=`#080403`):(d=`rgb(${Math.round(28+o*28)},${Math.round(20+o*18)},${Math.round(16+o*11)})`,f=`#060302`);let p=e.createLinearGradient(-r*.5,-i,r*.4,i);p.addColorStop(0,d),p.addColorStop(.55,`#170b06`),p.addColorStop(1,f),e.fillStyle=p,e.beginPath();for(let t=0;t<l.length;t++){let n=l[t];t===0?e.moveTo(n.x,n.y):e.lineTo(n.x,n.y)}if(e.closePath(),e.fill(),o>.14){e.strokeStyle=`rgba(255, 206, 126, ${(.22+o*.5).toFixed(3)})`,e.lineWidth=Math.max(.55,Math.min(1.3,i*.34)),e.beginPath();let t=Math.floor(c*.52),n=Math.floor(c*.96);for(let r=t;r<=n;r++){let n=l[r%c];r===t?e.moveTo(n.x,n.y):e.lineTo(n.x,n.y)}e.stroke()}e.fillStyle=`rgba(14, 7, 4, 0.55)`,e.beginPath(),e.ellipse(0,i*.72,r*.85,i*.34,0,0,Math.PI*2),e.fill(),e.restore()}function oe(e,t,n,r,i,a,o,s){let c=[{x:t,y:n}],l=t,u=n;for(let e=1;e<=5;e++){let e=r/5;l+=a*e*(.75+s()*.5),u+=(s()-.35)*e*.42,c.push({x:l,y:u})}e.save(),e.lineCap=`round`,e.lineJoin=`round`,e.strokeStyle=`rgba(2, 1, 1, 0.82)`,e.lineWidth=i*1.45,e.beginPath(),e.moveTo(c[0].x+.8,c[0].y+i*.65);for(let t=1;t<c.length;t++)e.lineTo(c[t].x+.8,c[t].y+i*.65);e.stroke();for(let t=0;t<c.length-1;t++){let n=i*(1-t/(c.length-1)*.62),l=c[t],u=c[t+1];if(e.strokeStyle=`rgb(${Math.round(32+o*26)},${Math.round(17+o*14)},${Math.round(9+o*6)})`,e.lineWidth=n,e.beginPath(),e.moveTo(l.x,l.y),e.lineTo(u.x,u.y),e.stroke(),o>.12&&(e.strokeStyle=`rgba(248, 178, 88, ${(.18+o*.38).toFixed(3)})`,e.lineWidth=Math.max(.45,n*.34),e.beginPath(),e.moveTo(l.x,l.y-n*.32),e.lineTo(u.x,u.y-n*.32),e.stroke()),t===2&&s()<.72){let t=l.x+r*.24*a,i=l.y+(s()<.5?1:-1)*(4+s()*5);e.strokeStyle=`#180c06`,e.lineWidth=Math.max(.7,n*.48),e.beginPath(),e.moveTo(l.x,l.y),e.quadraticCurveTo((l.x+t)*.5,l.y+1.5,t,i),e.stroke()}}e.restore()}function se(e,t,n,r,i,a){let o=a();if(e.save(),e.translate(t,n),e.rotate((a()-.5)*Math.PI*.85),o<.62){let t=(5+a()*9)*r,n=(a()-.5)*2.4*r;e.strokeStyle=`rgba(2, 1, 1, 0.62)`,e.lineWidth=Math.max(.7,1.05*r),e.beginPath(),e.moveTo(-t*.5,.9),e.quadraticCurveTo(0,n+.9,t*.5,.9),e.stroke(),e.strokeStyle=`rgba(${Math.round(78+i*115)},${Math.round(44+i*66)},${Math.round(16+i*26)},${(.55+i*.35).toFixed(3)})`,e.lineWidth=Math.max(.55,.78*r),e.beginPath(),e.moveTo(-t*.5,0),e.quadraticCurveTo(0,n,t*.5,0),e.stroke()}else if(o<.86){let t=(2.2+a()*3)*r,n=(1+a()*1.4)*r;e.fillStyle=`rgba(2, 1, 1, 0.68)`,e.beginPath(),e.ellipse(.5,.8,t*1.05,n*.9,0,0,Math.PI*2),e.fill(),e.fillStyle=`rgb(${Math.round(44+i*42)},${Math.round(22+i*22)},${Math.round(10+i*9)})`,e.beginPath(),e.ellipse(0,0,t,n,0,0,Math.PI*2),e.fill(),i>.2&&(e.strokeStyle=`rgba(248, 178, 86, ${(i*.38).toFixed(3)})`,e.lineWidth=.5,e.beginPath(),e.arc(0,0,t*.7,-Math.PI*.85,-Math.PI*.15),e.stroke())}else{let t=(6+a()*8)*r;e.strokeStyle=`rgba(2, 1, 1, 0.72)`,e.lineWidth=Math.max(.9,1.3*r),e.beginPath(),e.moveTo(-t*.5,.9),e.lineTo(t*.5,.9),e.stroke(),e.strokeStyle=`rgb(${Math.round(36+i*28)},${Math.round(19+i*14)},${Math.round(10+i*7)})`,e.lineWidth=Math.max(.75,1.05*r),e.beginPath(),e.moveTo(-t*.5,0),e.lineTo(t*.5,0),e.moveTo(t*.1,0),e.lineTo(t*.35,-2.5*r),e.stroke()}e.restore()}function ce({width:e,fieldH:t,padX:n,padTop:r,terrainRidge:i,isPortrait:a,isLowTier:o}){let s=Math.ceil(e+n*2),c=Math.ceil(t+r+8),l=o?.85:1,u=Math.max(2,Math.floor(s*l)),d=Math.max(2,Math.floor(c*l)),f=document.createElement(`canvas`);f.width=u,f.height=d;let p=f.getContext(`2d`);if(!p)return{canvas:f,totalW:s,totalH:c,padX:n,padTop:r};let m=t=>{let a=Math.max(0,Math.min(1,(t-n+16)/(e+32)))*(i.length-1),o=Math.floor(a),s=Math.min(i.length-1,o+1),c=a-o,l=i[o].dy*(1-c)+i[s].dy*c;return r+1.5+l},h=p.createImageData(u,d),g=h.data,_=n+e*(a?.36:.35),v=new Float32Array(u);for(let e=0;e<u;e++)v[e]=m(e/l)*l;let y=1/Math.max(1,t),b=1/Math.max(1,e);for(let t=0;t<d;t++){let i=(t/l-r)*y,a=Math.max(0,Math.min(1.15,i)),o=1/(.14+a*.86),s=o*5.2,c=1-a*.56,d=.45+a*.95;for(let r=0;r<u;r++){let i=v[r],f=t-i;if(f<-1)continue;let p=f<1?Math.max(0,Math.min(1,(f+1)*.5)):1,m=r/l,h=(m-n-e*.5)*b*o*10.5,y=re(h*.42+3.1,s*.55+1.4),x=ie(h*1.45,s*1.65),S=J(r+Math.imul(t,17),t-Math.imul(r,13)),C=y*.56+x*.34+S*.1,w=.085,T=re((h+w)*.42+3.1,s*.55+1.4)*.56+ie((h+w)*1.45,s*1.65)*.34,E=re(h*.42+3.1,(s+w)*.55+1.4)*.56+ie(h*1.45,(s+w)*1.65)*.34,D=2.65*d,O=(C-T)*D,k=(C-E)*D*1.35,A=1/Math.sqrt(O*O+1+k*k);O*=A;let j=+A;k*=A;let M=ne(h*.32+19.4,s*.38+8.2),N=Math.max(0,1-a*5.2)*.42,P=Math.max(0,Math.min(1,(M-.38)*1.55+(.52-y)*.7+N)),F=(m-_)/(e*.64),I=Math.max(.14,Math.exp(-F*F*1.28)),L=-F*.65,R=1/Math.sqrt(L*L+.34*.34+.7744),z=Math.max(0,O*L*R+j*.34*R+k*.88*R),B=.24+.76*Math.max(0,Math.min(1,(C-.16)/.72))**1.25,V=Math.max(0,k)*(.45+.55*I),H=f<5*l?Math.exp(-Math.max(0,f)/(2.2*l)):0,U=54+y*28+x*18,W=28+y*14+x*9,G=13+y*6+x*4,ee=20+y*10,K=10+y*5,q=5+y*3,te=U*(1-P)+ee*P,ae=W*(1-P)+K*P,oe=G*(1-P)+q*P,se=.78+S*.44,ce=(.26+z*.92*I+V*.52)*B*c*se,Y=te*ce,X=ae*ce,Z=oe*ce,Q=(V*.58+H*.72)*I*c*B;if(Y+=Q*118,X+=Q*62,Z+=Q*20,P>.45&&z>.35){let e=(P-.45)*z**4*I*c*.55;Y+=e*135,X+=e*78,Z+=e*28}if(S>.972&&z>.28&&B>.42){let e=(S-.972)/.028*I*c*.85;Y+=e*195,X+=e*132,Z+=e*54}let le=1-Math.max(0,(a-.55)/.45)*.55,$=(t*u+r)*4;g[$]=Math.max(0,Math.min(255,Math.round(Y*le))),g[$+1]=Math.max(0,Math.min(255,Math.round(X*le))),g[$+2]=Math.max(0,Math.min(255,Math.round(Z*le))),g[$+3]=Math.round(p*255)}}p.putImageData(h,0,0),p.save(),p.scale(l,l),p.beginPath(),p.moveTo(0,c);for(let t=0;t<i.length;t++){let a=i[t],o=n-16+a.u*(e+32),s=r+1.5+a.dy;p.lineTo(o,s)}p.lineTo(s,c),p.closePath(),p.clip();let x=te(84217),S=Math.max(.75,Math.min(1.35,e/1440)),C=(t,n)=>{let r=(t-_)/(e*.64);return Math.max(.14,Math.exp(-r*r*1.28))*(1-n*.52)},w=Math.round((o?24:52)*S);for(let e=0;e<w;e++){let e=x()**1.15*.88,r=n*.3+x()*(s-n*.6),i=m(r)+4+e*t,a=.55+e*1.25,o=(12+x()*28)*a,c=(2.5+x()*6.5)*a,l=p.createRadialGradient(r,i,1,r,i,o);l.addColorStop(0,`rgba(3, 1, 1, 0.42)`),l.addColorStop(1,`rgba(3, 1, 1, 0)`),p.fillStyle=l,p.beginPath(),p.ellipse(r,i,o,c,(x()-.5)*.2,0,Math.PI*2),p.fill()}let T=Math.round((o?9:18)*S);for(let e=0;e<T;e++){let e=.03+x()**1.4*.52,r=n*.4+x()*(s-n*.8),i=m(r)+4+e*t,a=.6+e*1.15;oe(p,r,i,(20+x()*34)*a,(1.5+x()*2.1)*a,x()<.5?1:-1,C(r,e),x)}let E=Math.round((o?70:145)*S),D=[];for(let e=0;e<E;e++){let e=x()**1.18*.86,t=x()<.16,r=.48+e*1.25,i=(t?3.2+x()*4.4:1.1+x()*2.4)*r,a=i*(.42+x()*.26);D.push({row:e,x:n*.25+x()*(s-n*.5),rx:i,ry:a,rot:(x()-.5)*.45})}D.sort((e,t)=>e.row-t.row);for(let e=0;e<D.length;e++){let n=D[e],r=m(n.x)+3+n.row*t,i=C(n.x,n.row);ae(p,n.x,r,n.rx,n.ry,n.rot,i,x)}let O=Math.round((o?65:135)*S);for(let e=0;e<O;e++){let e=x()**1.1*.88,r=n*.25+x()*(s-n*.5);se(p,r,m(r)+3+e*t,.55+e*1.1,C(r,e),x)}return p.restore(),{canvas:f,totalW:s,totalH:c,padX:n,padTop:r}}var Y=[`#060302`,`#0d0603`,`#160b05`,`#1e1107`,`#291608`,`#351c0a`,`#45250d`,`#562e10`,`#683814`,`#7b451a`],X=[`#080503`,`#110c06`,`#1c1409`,`#291d0c`,`#382811`,`#4a3416`],Z=[`rgba(192, 96, 26, 0.46)`,`rgba(222, 122, 36, 0.58)`,`rgba(244, 152, 48, 0.72)`,`rgba(255, 182, 68, 0.82)`,`rgba(255, 212, 108, 0.88)`,`rgba(255, 236, 158, 0.94)`];function Q(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function le({pointerRef:e,quality:t}){let n=v.useRef(null);return v.useEffect(()=>{let r=n.current;if(!r)return;let i=r.getContext(`2d`,{alpha:!0});if(!i)return;let a=t.tier===`mobile`,o=t.prefersReducedMotion,s=0,c=0,l=1,u=[],d=[],f=[],p=null,m=[],h=[],g=Y.map(()=>[]),_=X.map(()=>[]),v=Z.map(()=>[]),y=[],b=[],x=()=>{let e=918273,n=()=>((e=e*16807%0x7fffffff)-1)/0x7ffffffe,r=Math.max(.72,Math.min(1.38,s/1440));h=[];for(let e=0;e<=64;e++){let t=e/64,r=Math.sin(t*19+.6)*1.4+Math.sin(t*43+2.1)*.75+(n()-.5)*1.1;h.push({u:t,dy:r})}let{shoreY:i}=I(s,c,0),o=Math.max(80,c-i+24);p=ce({width:s,fieldH:o,padX:36,padTop:10,terrainRidge:h,isPortrait:t.isPortrait,isLowTier:a});let l=a?[540,560,500,240]:[1080,1140,1020,480];u=[{count:Math.round(l[0]*r),yMin:-.015,yMax:.16,hMin:.075,hMax:.16,lineWidth:1,tipWidth:.68,parallax:11,flexMin:.45,flexMax:.85,rimBoost:1.24},{count:Math.round(l[1]*r),yMin:.1,yMax:.48,hMin:.1,hMax:.23,lineWidth:1.32,tipWidth:.84,parallax:18,flexMin:.6,flexMax:1.08,rimBoost:1.08},{count:Math.round(l[2]*r),yMin:.38,yMax:.86,hMin:.13,hMax:.28,lineWidth:1.78,tipWidth:1.02,parallax:28,flexMin:.74,flexMax:1.26,rimBoost:.88},{count:Math.round(l[3]*r),yMin:.74,yMax:1.12,hMin:.18,hMax:.36,lineWidth:2.55,tipWidth:1.25,parallax:42,flexMin:.88,flexMax:1.42,rimBoost:.66}].map(e=>{let t=[];for(let r=0;r<e.count;r++){let i=(r+n()*.92)/e.count,a=-.05+(i+(Math.sin(i*48)*.0045+(n()-.5)*.008))*1.1,o=e.yMin+n()*(e.yMax-e.yMin),s=n()<.15?1.26:n()<.22?.76:1,c=(e.hMin+n()*(e.hMax-e.hMin))*s,l=(n()-.4)*.62,u=(n()-.5)*.42,d=n()*Math.PI*2,f=1.35+n()*2.1,p=e.flexMin+n()*(e.flexMax-e.flexMin),m=n(),h=n()<.26;t.push({baseXNorm:a,depthRow:o,heightFrac:c,lean:l,curve:u,phase:d,freq:f,flex:p,warmTint:m,isOlive:h})}return t.sort((e,t)=>e.depthRow-t.depthRow),{...e,blades:t}}),d=[];let g=Math.round((a?48:96)*r);for(let e=0;e<g;e++){let e=.06+n()**.85*.82;d.push({baseXNorm:-.03+n()*1.06,depthRow:e,heightFrac:(.16+e*.16)*(.85+n()*.4),lean:(n()-.38)*.55,phase:n()*Math.PI*2,freq:1.05+n()*.9,flex:.95+n()*.55,plumeLen:7+e*10+n()*6,plumeW:1.4+e*1.4+n()*.9,parallax:14+e*24})}d.sort((e,t)=>e.depthRow-t.depthRow),f=[];let _=Math.round((a?28:58)*r);for(let e=0;e<_;e++){let e=.08+n()*.86,t=3+Math.floor(n()*4),r=[];for(let e=0;e<t;e++)r.push({angle:-1.1+e/Math.max(1,t-1)*2.2+(n()-.5)*.35,len:.65+n()*.55,width:1.4+n()*1.8});f.push({baseXNorm:-.02+n()*1.04,depthRow:e,size:(7+e*12)*(.8+n()*.5),kind:n()<.52?`rosette`:`branched`,phase:n()*Math.PI*2,freq:1.2+n()*1.1,parallax:13+e*26,leaves:r})}f.sort((e,t)=>e.depthRow-t.depthRow),m=[];let v=a?18:36;for(let e=0;e<v;e++)m.push({xNorm:n(),yFrac:-.35+n()*1.15,radius:.85+n()*1.75,driftX:.008+n()*.018,bobAmp:4+n()*10,phase:n()*Math.PI*2,twinkleFreq:.8+n()*1.8,parallax:20+n()*28})},S=()=>{s=window.innerWidth,c=window.innerHeight,l=Math.min(window.devicePixelRatio||1,a?1.25:1.65),r.width=Math.max(1,Math.floor(s*l)),r.height=Math.max(1,Math.floor(c*l)),r.style.width=`${s}px`,r.style.height=`${c}px`,i.setTransform(l,0,0,l,0,0),x()};S(),window.addEventListener(`resize`,S);let C=0,w=performance.now(),T=n=>{let r=o?0:(n-w)*.001,a=e?.current?.x||0,l=e?.current?.y||0;i.clearRect(0,0,s,c);let{shoreY:x}=I(s,c,l),S=L(s,c,t.isPortrait,a),E=c-x+12,D=s*(t.isPortrait?.36:.35)-a*10,O=Math.max(18,(S.truck.center-D)*.32),k=Math.max(26,(S.windmill.center-D)*.38),A=Math.max(42,(S.house.center-D)*.42),j=Math.max(26,S.scale*42),M=(e,t)=>{let n=0;if(t<.62){let r=O*.72*(t/.56),i=O*1.18*(t/.56),a=S.truck.left-3+r,o=S.truck.right+3+i,s=10+t*24,c=Q(a-s,a+s*.4,e)*(1-Q(o-s*.4,o+s,e))*(1-Q(.18,.6,t));n=Math.max(n,c*.85)}if(t<.96){let r=A*.72*(t/.92),i=A*1.18*(t/.92),a=S.house.left-6+r,o=S.house.right+12+i,s=14+t*34,c=Q(a-s,a+s*.4,e)*(1-Q(o-s*.4,o+s,e))*(1-Q(.42,.95,t));n=Math.max(n,c*.9)}if(t<.58){let r=S.windmill.center+k*.9*(t/.62),i=Math.abs(e-r);if(i<22){let e=(1-Q(4,22,i))*(1-Q(.2,.58,t));n=Math.max(n,e*.5)}}return n};p&&i.drawImage(p.canvas,-p.padX-a*11,x-p.padTop,p.totalW,p.totalH);let N=i.createLinearGradient(0,x,s,x);N.addColorStop(0,`rgba(180, 96, 34, 0.16)`),N.addColorStop(.38,`rgba(255, 206, 118, 0.48)`),N.addColorStop(.6,`rgba(225, 138, 52, 0.28)`),N.addColorStop(.85,`rgba(102, 46, 14, 0.08)`),N.addColorStop(1,`rgba(24, 10, 4, 0.03)`),i.strokeStyle=N,i.lineWidth=1.4,i.beginPath();for(let e=0;e<h.length;e++){let t=h[e],n=-16+t.u*(s+32)-a*11,r=x+1.5+t.dy;e===0?i.moveTo(n,r):i.lineTo(n,r)}i.stroke();let P=i.createRadialGradient(D+s*.06,x+E*.11,10,D+s*.06,x+E*.15,s*.54);P.addColorStop(0,`rgba(224, 138, 52, 0.20)`),P.addColorStop(.45,`rgba(132, 68, 22, 0.09)`),P.addColorStop(1,`rgba(10, 5, 3, 0)`),i.fillStyle=P,i.fillRect(0,x+1,s,E);let F=(e,t,n,r,a)=>{let o=x+1,s=x+E*n,c=i.createLinearGradient(0,o,0,s);c.addColorStop(0,`rgba(2, 1, 1, ${a})`),c.addColorStop(.55,`rgba(3, 2, 1, ${(a*.64).toFixed(3)})`),c.addColorStop(1,`rgba(3, 2, 1, 0)`),i.fillStyle=c,i.beginPath(),i.moveTo(e,o),i.lineTo(t,o),i.lineTo(t+r*1.18,s),i.lineTo(e+r*.72,s),i.closePath(),i.fill()};F(S.truck.left-4,S.truck.right+4,.58,O,.84),F(S.windmill.left-2,S.windmill.right+2,.64,k,.58),F(S.house.left-8,S.house.right+12,.94,A,.88);let R=(S.house.porchLeft+S.house.porchRight)*.5,z=Math.max(44,(S.house.porchRight-S.house.porchLeft)*.82),B=i.createRadialGradient(R,x+8,6,R,x+15,z);B.addColorStop(0,`rgba(255, 192, 92, 0.40)`),B.addColorStop(.55,`rgba(222, 118, 36, 0.16)`),B.addColorStop(1,`rgba(222, 118, 36, 0)`),i.fillStyle=B,i.fillRect(R-z,x,z*2,E*.52);let V=i.createRadialGradient(S.house.redDoorCenter,x+8,4,S.house.redDoorCenter,x+13,j*1.1);V.addColorStop(0,`rgba(242, 78, 28, 0.36)`),V.addColorStop(.6,`rgba(182, 44, 14, 0.12)`),V.addColorStop(1,`rgba(182, 44, 14, 0)`),i.fillStyle=V,i.fillRect(S.house.redDoorCenter-j*1.1,x,j*2.2,E*.44);let H=(e,t)=>{for(let n=0;n<f.length;n++){let o=f[n];if(o.depthRow<e||o.depthRow>=t)continue;let c=o.baseXNorm*s-a*o.parallax;if(c<-30||c>s+30)continue;let u=x+4+o.depthRow*E-l*(o.parallax*.15),d=M(c,o.depthRow),p=Math.abs(c-D)/(s*.66),m=Math.max(.12,Math.exp(-p*p*1.35))*(1-o.depthRow*.45)*(1-d),h=Math.sin(o.baseXNorm*6.8-r*1.5+o.depthRow*2.2)*.24+Math.sin(r*o.freq+o.phase)*.08,g=Math.round(12+m*44),_=Math.round(8+m*26),v=Math.round(4+m*10);if(o.kind===`rosette`)for(let e=0;e<o.leaves.length;e++){let t=o.leaves[e],n=-Math.PI*.5+t.angle*.65+h,r=o.size*t.len,a=c+Math.cos(n)*r,s=u+Math.sin(n)*r,l=c+Math.cos(n-.22)*r*.55,d=u+Math.sin(n-.22)*r*.55;i.strokeStyle=`rgb(${g},${_},${v})`,i.lineWidth=t.width,i.beginPath(),i.moveTo(c,u),i.quadraticCurveTo(l,d,a,s),i.stroke(),m>.24&&(i.strokeStyle=`rgba(248, 174, 72, ${(m*.48).toFixed(3)})`,i.lineWidth=Math.max(.6,t.width*.38),i.beginPath(),i.moveTo(l,d),i.lineTo(a,s),i.stroke())}else{let e=c+(h*14+2),t=u-o.size*1.15;i.strokeStyle=`rgb(${g+6},${_+2},${v})`,i.lineWidth=1.05,i.beginPath(),i.moveTo(c,u),i.quadraticCurveTo(c+h*5,u-o.size*.55,e,t);let n=(c+e)*.52,r=(u+t)*.52;i.moveTo(n,r),i.lineTo(n-o.size*.35+h*5,r-o.size*.32),i.moveTo(n,r+1.5),i.lineTo(n+o.size*.36+h*5,r-o.size*.26),i.stroke(),m>.22&&(i.fillStyle=`rgba(255, 204, 112, ${(m*.65).toFixed(3)})`,i.beginPath(),i.arc(e,t,1.35,0,Math.PI*2),i.arc(n-o.size*.35+h*5,r-o.size*.32,1.1,0,Math.PI*2),i.arc(n+o.size*.36+h*5,r-o.size*.26,1.1,0,Math.PI*2),i.fill())}}},U=(e,t)=>{for(let n=0;n<d.length;n++){let o=d[n];if(o.depthRow<e||o.depthRow>=t)continue;let c=o.baseXNorm*s-a*o.parallax;if(c<-25||c>s+25)continue;let u=x+4+o.depthRow*E-l*(o.parallax*.15),f=Math.max(18,o.heightFrac*E),p=Math.sin(o.baseXNorm*7.4-r*1.55+o.depthRow*2.4)*.65,m=Math.sin(o.baseXNorm*14.8-r*2.45+1.2)*.24,h=Math.sin(r*o.freq+o.phase)*.16,g=(.16+(p+m)*.78+h)*o.flex,_=(o.lean+g*.64)*f,v=c+_,y=u-f+Math.min(f*.3,Math.abs(_)*.28),b=c+_*.38,S=u-f*.58,C=M(c,o.depthRow),w=Math.abs(c-D)/(s*.66),T=Math.max(.14,Math.exp(-w*w*1.3))*(1-o.depthRow*.36)*(1-C*.88);i.strokeStyle=T>.35?`rgba(92, 48, 18, 0.88)`:`rgba(22, 11, 5, 0.92)`,i.lineWidth=.85+o.depthRow*.55,i.beginPath(),i.moveTo(c,u),i.quadraticCurveTo(b,S,v,y),i.stroke();let O=Math.atan2(y-S,v-b)+Math.PI*.5;i.save(),i.translate(v,y),i.rotate(O),i.fillStyle=T>.32?`rgba(74, 34, 12, 0.92)`:`rgba(18, 9, 4, 0.94)`,i.beginPath(),i.ellipse(0,0,o.plumeW,o.plumeLen*.5,0,0,Math.PI*2),i.fill(),T>.18&&(i.fillStyle=`rgba(255, 206, 110, ${Math.min(.88,T*.92).toFixed(3)})`,i.beginPath(),i.ellipse(-o.plumeW*.25,-o.plumeLen*.08,o.plumeW*1.35,o.plumeLen*.58,0,0,Math.PI*2),i.fill(),i.fillStyle=`rgba(255, 242, 186, ${Math.min(.75,T*.72).toFixed(3)})`,i.beginPath(),i.ellipse(-o.plumeW*.45,-o.plumeLen*.12,o.plumeW*.65,o.plumeLen*.42,0,0,Math.PI*2),i.fill()),i.restore()}};i.lineCap=`round`;let W=Y.length-1,G=X.length-1,ee=Z.length-1,K=[[-.1,.2],[.2,.5],[.5,.82],[.82,1.25]];for(let e=0;e<u.length;e++){let t=u[e],n=-a*t.parallax,o=-l*(t.parallax*.15),c=t.blades;for(let e=0;e<g.length;e++)g[e].length=0;for(let e=0;e<_.length;e++)_[e].length=0;for(let e=0;e<v.length;e++)v[e].length=0;y.length=0,b.length=0;for(let e=0;e<c.length;e++){let i=c[e],a=i.baseXNorm*s+n;if(a<-28||a>s+28)continue;let l=x+3+i.depthRow*E+o,u=Math.max(9,i.heightFrac*E),d=Math.sin(i.baseXNorm*7.8-r*1.65+i.depthRow*2.5)*.62,f=Math.sin(i.baseXNorm*16.5-r*2.75+1.4-i.depthRow*3.4)*.28,p=Math.sin(r*i.freq+i.phase)*.2,m=.62+.38*Math.sin(i.baseXNorm*3.2-r*.72),h=(.14+(d+f)*m+p)*i.flex,C=(i.lean+h*.56)*u,w=Math.min(u*.28,Math.abs(C)*.25),T=a+C,O=l-u+w,k=a+C*(.36+i.curve*.3),A=l-u*.55,N=Math.max(0,Math.min(1,i.depthRow)),P=M(a,N),F=Math.abs(a-D)/(s*.66),I=Math.max(.14,Math.exp(-F*F*1.32)),L=.85+.15*Math.max(0,d),R=1-N*.48,z=Math.min(1,I*R*t.rimBoost*L*(1-P));if(i.isOlive){let e=Math.max(0,Math.min(G,Math.floor(z*G+.2)));_[e].push(a,l,k,A,T,O)}else{let e=Math.max(0,Math.min(W,Math.floor(z*W+.25)));g[e].push(a,l,k,A,T,O)}if(z>.18){let e=.36*a+.48*k+.4*.4*T,t=.36*l+.48*A+.4*.4*O,n=.6*k+.4*T,r=.6*A+.4*O,o=Math.min(1,(z-.16)*(.95+i.warmTint*.28)),s=Math.max(0,Math.min(ee,Math.floor(o*ee)));v[s].push(e,t,n,r,T,O)}else if(N<.36){if(a>S.house.porchLeft-14&&a<S.house.porchRight+14){if(i.warmTint>.44){let e=.56*.56*a+1.12*.44*k+.1936*T,t=.56*.56*l+1.12*.44*A+.1936*O;y.push(e,t,.56*k+.44*T,.56*A+.44*O,T,O)}}else if(Math.abs(a-S.house.redDoorCenter)<j*.78&&i.warmTint>.48){let e=.56*.56*a+1.12*.44*k+.1936*T,t=.56*.56*l+1.12*.44*A+.1936*O;b.push(e,t,.56*k+.44*T,.56*A+.44*O,T,O)}}}i.lineWidth=t.lineWidth;for(let e=0;e<g.length;e++){let t=g[e];if(t.length!==0){i.strokeStyle=Y[e],i.beginPath();for(let e=0;e<t.length;e+=6)i.moveTo(t[e],t[e+1]),i.quadraticCurveTo(t[e+2],t[e+3],t[e+4],t[e+5]);i.stroke()}}for(let e=0;e<_.length;e++){let t=_[e];if(t.length!==0){i.strokeStyle=X[e],i.beginPath();for(let e=0;e<t.length;e+=6)i.moveTo(t[e],t[e+1]),i.quadraticCurveTo(t[e+2],t[e+3],t[e+4],t[e+5]);i.stroke()}}i.lineWidth=t.tipWidth;for(let e=0;e<v.length;e++){let t=v[e];if(t.length!==0){i.strokeStyle=Z[e],i.beginPath();for(let e=0;e<t.length;e+=6)i.moveTo(t[e],t[e+1]),i.quadraticCurveTo(t[e+2],t[e+3],t[e+4],t[e+5]);i.stroke()}}if(y.length>0){i.strokeStyle=`rgba(255, 186, 86, 0.42)`,i.beginPath();for(let e=0;e<y.length;e+=6)i.moveTo(y[e],y[e+1]),i.quadraticCurveTo(y[e+2],y[e+3],y[e+4],y[e+5]);i.stroke()}if(b.length>0){i.strokeStyle=`rgba(235, 74, 24, 0.38)`,i.beginPath();for(let e=0;e<b.length;e+=6)i.moveTo(b[e],b[e+1]),i.quadraticCurveTo(b[e+2],b[e+3],b[e+4],b[e+5]);i.stroke()}let[d,f]=K[e];H(d,f),U(d,f)}if(!o)for(let e=0;e<m.length;e++){let t=m[e],n=((t.xNorm+r*t.driftX)%1.08-.04)*s-a*t.parallax,o=x+t.yFrac*E+Math.sin(r*.7+t.phase)*t.bobAmp-l*6;if(o<x-E*.65||o>c-6)continue;let u=Math.abs(n-D)/(s*.62),d=Math.max(.18,Math.exp(-u*u*1.1))*(.35+.65*(.5+.5*Math.sin(r*t.twinkleFreq+t.phase)))*.42;if(d<.03)continue;let f=i.createRadialGradient(n,o,0,n,o,t.radius*2.6);f.addColorStop(0,`rgba(255, 232, 168, ${d.toFixed(3)})`),f.addColorStop(.45,`rgba(248, 168, 66, ${(d*.45).toFixed(3)})`),f.addColorStop(1,`rgba(220, 120, 32, 0)`),i.fillStyle=f,i.beginPath(),i.arc(n,o,t.radius*2.6,0,Math.PI*2),i.fill()}let q=i.createLinearGradient(0,c-E*.44,0,c);q.addColorStop(0,`rgba(3, 2, 2, 0)`),q.addColorStop(.62,`rgba(4, 2, 2, 0.50)`),q.addColorStop(1,`rgba(2, 1, 2, 0.88)`),i.fillStyle=q,i.fillRect(0,c-E*.44,s,E*.44),o||(C=requestAnimationFrame(T))};return C=requestAnimationFrame(T),()=>{cancelAnimationFrame(C),window.removeEventListener(`resize`,S)}},[e,t.isPortrait,t.prefersReducedMotion,t.tier]),D.jsx(`canvas`,{ref:n,className:`horizon-grass-canvas`,"aria-hidden":`true`})}function $({pointerRef:e,quality:t}){let[n,r]=v.useState({elapsed:`00:00:00`,fps:60});return v.useEffect(()=>{let e=0,t=performance.now(),n=0,i=t,a=60,o=s=>{n+=1;let c=s-i;if(c>=500){a=Math.max(1,Math.min(240,Math.round(n*1e3/c))),n=0,i=s;let e=Math.floor((s-t)/1e3),o=String(Math.floor(e/3600)).padStart(2,`0`),l=String(Math.floor(e%3600/60)).padStart(2,`0`),u=String(e%60).padStart(2,`0`);r({elapsed:`${o}:${l}:${u}`,fps:a})}e=requestAnimationFrame(o)};return e=requestAnimationFrame(o),()=>cancelAnimationFrame(e)},[]),D.jsxs(`div`,{className:`horizon-stage`,"aria-hidden":`true`,children:[D.jsx(z,{pointerRef:e,quality:t}),D.jsx(q,{pointerRef:e,quality:t}),D.jsx(le,{pointerRef:e,quality:t}),D.jsx(`div`,{className:`cinema-vignette`}),D.jsxs(`div`,{className:`horizon-hud`,children:[D.jsxs(`div`,{className:`hud-telemetry`,children:[D.jsxs(`div`,{className:`hud-row`,children:[D.jsx(`span`,{className:`hud-label`,children:`ALT`}),D.jsx(`span`,{className:`hud-val`,children:`2.09 M`}),D.jsx(`span`,{className:`hud-gap`}),D.jsx(`span`,{className:`hud-label`,children:`HORIZON`}),D.jsx(`span`,{className:`hud-val`,children:`17.8 Rₛ`})]}),D.jsxs(`div`,{className:`hud-row`,children:[D.jsx(`span`,{className:`hud-label`,children:`T`}),D.jsx(`span`,{className:`hud-val`,children:n.elapsed}),D.jsx(`span`,{className:`hud-gap`}),D.jsxs(`span`,{className:`hud-val`,children:[n.fps,` FPS`]}),D.jsx(`span`,{className:`hud-sep`,children:`·`}),D.jsx(`span`,{className:`hud-val`,children:`100%`})]})]}),D.jsxs(`div`,{className:`hud-center-title`,children:[D.jsx(`span`,{className:`hud-dots`}),D.jsx(`span`,{className:`hud-title-active`,children:`Aurum`}),D.jsx(`span`,{className:`hud-rule`}),D.jsx(`span`,{className:`hud-title-muted`,children:`Horizonte`})]}),D.jsxs(`div`,{className:`hud-right-scale`,children:[D.jsxs(`div`,{className:`hud-tick-row`,children:[D.jsx(`span`,{children:`70`}),D.jsx(`i`,{})]}),D.jsx(`div`,{className:`hud-tick-minor`}),D.jsx(`div`,{className:`hud-tick-minor`}),D.jsxs(`div`,{className:`hud-tick-row`,children:[D.jsx(`span`,{children:`105`}),D.jsx(`i`,{})]})]})]})]})}y.createRoot(document.getElementById(`root`)).render(D.jsx(v.StrictMode,{children:D.jsx(function(){let e=E(),t=v.useRef(null),n=v.useRef({x:0,y:0}),r=v.useRef({x:0,y:0});return v.useEffect(()=>{let e=e=>{let t=e.clientX/window.innerWidth*2-1,n=e.clientY/window.innerHeight*2-1;r.current.x=Math.max(-1,Math.min(1,t)),r.current.y=Math.max(-1,Math.min(1,n))},i=()=>{r.current.x=0,r.current.y=0};window.addEventListener(`pointermove`,e,{passive:!0}),window.addEventListener(`pointerleave`,i);let a=0,o=()=>{let e=n.current,i=r.current;e.x+=(i.x-e.x)*.055,e.y+=(i.y-e.y)*.055,t.current&&(t.current.style.setProperty(`--px`,e.x.toFixed(4)),t.current.style.setProperty(`--py`,e.y.toFixed(4))),a=requestAnimationFrame(o)};return a=requestAnimationFrame(o),()=>{cancelAnimationFrame(a),window.removeEventListener(`pointermove`,e),window.removeEventListener(`pointerleave`,i)}},[]),D.jsxs(`main`,{ref:t,className:`horizon-shell`,children:[D.jsx(F,{pointerRef:n}),D.jsx($,{pointerRef:n,quality:e})]})},{})}));