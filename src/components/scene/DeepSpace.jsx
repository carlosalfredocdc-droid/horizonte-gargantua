import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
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

    float shimmer = 0.50 + 0.50 * sin(uTime * 1.6 + aPhase * 22.0);
    float edgeFade = 1.0 - smoothstep(11.0, 18.0, abs(pos.x));
    vAlpha = shimmer * edgeFade * 0.11;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp(aSize * uPixelRatio * (95.0 / max(-mvPosition.z, 1.0)), 1.0, 5.5);
  }
`;

const dustFragmentShader = /* glsl */ `
  precision mediump float;

  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float glow = exp(-d * d * 12.0);
    gl_FragColor = vec4(vec3(1.0, 0.80, 0.56), clamp(glow * vAlpha, 0.0, 0.42));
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
  const dustMatRef = useRef(null);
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
        uPixelRatio: { value: 1 },
      },
    };
  }, [quality.dustCount]);

  useFrame(({ gl }, delta) => {
    if (!dustMatRef.current) return;
    const uniforms = dustMatRef.current.uniforms;
    if (!quality.prefersReducedMotion) uniforms.uTime.value += Math.min(delta, 0.08);
    uniforms.uPixelRatio.value = gl.getPixelRatio();
  });

  return (
    <group name="twilight-sky">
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
