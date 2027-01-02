import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import {
  EffectComposer,
  Bloom,
  Vignette,
} from '@react-three/postprocessing';
import { Effect } from 'postprocessing';
import { POSTPROCESSING_CONFIG } from '../../config/universeConfig';

const cinemaOutputFragment = /* glsl */ `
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
`;

class CinemaOutputEffectImpl extends Effect {
  constructor() {
    super('CinemaOutputEffect', cinemaOutputFragment, {});
  }
}

/** HDR highlights, mipmap bloom, vignette and a single display transform. */
export default function PostProcessing({ enabled }) {
  const cinemaEffect = useMemo(() => new CinemaOutputEffectImpl(), []);

  useEffect(() => {
    return () => {
      cinemaEffect.dispose();
    };
  }, [cinemaEffect]);

  if (!enabled) return null;

  return (
    <EffectComposer
      depthBuffer={false}
      multisampling={0}
      frameBufferType={THREE.HalfFloatType}
    >
      <Bloom
        levels={6}
        mipmapBlur
        luminanceThreshold={POSTPROCESSING_CONFIG.bloomThreshold}
        luminanceSmoothing={POSTPROCESSING_CONFIG.bloomSmoothing}
        intensity={POSTPROCESSING_CONFIG.bloomIntensity}
        radius={POSTPROCESSING_CONFIG.bloomRadius}
      />
      <Vignette
        eskil={false}
        offset={POSTPROCESSING_CONFIG.vignetteOffset}
        darkness={POSTPROCESSING_CONFIG.vignetteDarkness}
      />
      <primitive object={cinemaEffect} />
    </EffectComposer>
  );
}
