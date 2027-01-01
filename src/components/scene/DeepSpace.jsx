import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { UNIVERSE_COLORS } from '../../config/universeConfig';
import {
  spaceBackdropVertexShader,
  spaceBackdropFragmentShader,
} from '../../shaders/spaceBackdrop';

const starfieldVertexShader = /* glsl */ `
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
`;

const starfieldFragmentShader = /* glsl */ `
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
`;

const dustVertexShader = /* glsl */ `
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

    float shimmer = 0.52 + 0.48 * sin(uTime * 1.8 + aPhase * 22.0);
    float edgeFade = smoothstep(18.0, 11.0, abs(pos.x));
    vAlpha = shimmer * edgeFade * 0.38;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp(aSize * uPixelRatio * (105.0 / max(-mvPosition.z, 1.0)), 1.0, 6.5);
  }
`;

const dustFragmentShader = /* glsl */ `
  precision mediump float;

  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float glow = exp(-d * d * 16.0);
    gl_FragColor = vec4(vec3(1.0, 0.84, 0.64), clamp(glow * vAlpha, 0.0, 0.72));
  }
`;

function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function DeepSpace({ quality }) {
  const backdropMatRef = useRef(null);
  const starsMatRef = useRef(null);
  const dustMatRef = useRef(null);

  const backdropUniforms = useMemo(
    () => ({
      uColorVoid: { value: new THREE.Color(UNIVERSE_COLORS.spaceVoid) },
      uColorDeepBlue: { value: new THREE.Color(UNIVERSE_COLORS.spaceDeepBlue) },
      uColorGalactic: { value: new THREE.Color(UNIVERSE_COLORS.spaceGalacticBand) },
      uColorViolet: { value: new THREE.Color(UNIVERSE_COLORS.spaceVioletTint) },
      uHorizonWarm: { value: new THREE.Color(UNIVERSE_COLORS.horizonGlowWarm) },
      uHorizonGold: { value: new THREE.Color(UNIVERSE_COLORS.horizonGlowGold) },
      uTime: { value: 0 },
    }),
    []
  );

  const pixelRatio = useMemo(
    () => (typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 1.8) : 1),
    []
  );

  const { starGeometry, starUniforms } = useMemo(() => {
    const count = quality.starCount;
    const rand = seededRandom(42071);

    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    const palette = [
      new THREE.Color('#cadcff'),
      new THREE.Color('#e8f0ff'),
      new THREE.Color('#f7f8fc'),
      new THREE.Color('#fff2dc'),
      new THREE.Color('#ffdcb0'),
    ];

    for (let i = 0; i < count; i++) {
      const u = rand();
      const v = rand();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const radius = 110 + rand() * 130;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

      const col = palette[Math.floor(rand() * palette.length)];
      const brightness = 0.45 + Math.pow(rand(), 2.2) * 0.65;
      colors[i * 3] = col.r * brightness;
      colors[i * 3 + 1] = col.g * brightness;
      colors[i * 3 + 2] = col.b * brightness;

      sizes[i] = 0.8 + Math.pow(rand(), 3.6) * 2.8;
      phases[i] = rand();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    return {
      starGeometry: geo,
      starUniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
      },
    };
  }, [quality.starCount, pixelRatio]);

  // Windblown backlit golden dust motes drifting across the twilight prairie air
  const { dustGeometry, dustUniforms } = useMemo(() => {
    const count = quality.dustCount;
    const rand = seededRandom(77319);

    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 36;
      positions[i * 3 + 1] = -5.5 + rand() * 12.5;
      positions[i * 3 + 2] = 4 + rand() * 14;

      speeds[i] = 0.25 + rand() * 0.65;
      sizes[i] = 0.55 + Math.pow(rand(), 2.6) * 1.9;
      phases[i] = rand();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    return {
      dustGeometry: geo,
      dustUniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
      },
    };
  }, [quality.dustCount, pixelRatio]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (backdropMatRef.current) backdropMatRef.current.uniforms.uTime.value += dt;
    if (starsMatRef.current) starsMatRef.current.uniforms.uTime.value += dt;
    if (dustMatRef.current) dustMatRef.current.uniforms.uTime.value += dt;
  });

  return (
    <group name="twilight-sky">
      <mesh renderOrder={-20} frustumCulled={false}>
        <sphereGeometry args={[260, 48, 32]} />
        <shaderMaterial
          ref={backdropMatRef}
          vertexShader={spaceBackdropVertexShader}
          fragmentShader={spaceBackdropFragmentShader}
          uniforms={backdropUniforms}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      <points geometry={starGeometry} renderOrder={-10} frustumCulled={false}>
        <shaderMaterial
          ref={starsMatRef}
          vertexShader={starfieldVertexShader}
          fragmentShader={starfieldFragmentShader}
          uniforms={starUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <points geometry={dustGeometry} renderOrder={8} frustumCulled={false}>
        <shaderMaterial
          ref={dustMatRef}
          vertexShader={dustVertexShader}
          fragmentShader={dustFragmentShader}
          uniforms={dustUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
