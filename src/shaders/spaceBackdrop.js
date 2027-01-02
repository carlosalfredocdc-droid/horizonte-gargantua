/**
 * Procedural 3D twilight-to-deep-space dome shader for "Horizonte · Gargantua".
 * Blends a starry blue-black zenith into a warm amber-gold atmospheric scattering band
 * along the Earth's horizon illuminated by Gargantua's accretion disk.
 */

export const spaceBackdropVertexShader = /* glsl */ `
  varying vec3 vWorldDir;

  void main() {
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const spaceBackdropFragmentShader = /* glsl */ `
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
`;
