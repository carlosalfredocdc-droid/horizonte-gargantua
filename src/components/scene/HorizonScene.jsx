import { useLayoutEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { CAMERA_CONFIG } from '../../config/universeConfig';
import DeepSpace from './DeepSpace';
import DeepSpaceEnvironment from '../deepspace/DeepSpaceEnvironment';
import BlackHole from './BlackHole';
import HorizonCamera from './HorizonCamera';
import PostProcessing from './PostProcessing';

// Limit total fill on large displays. Reduce resolution quickly when missing
// frames, but require sustained headroom before stepping up again.
function Resolution({ quality, setDpr, ceiling }) {
  const meter = useRef({});
  const floor = Math.min(quality.minDpr, ceiling);
  useLayoutEffect(() => {
    meter.current = { seconds: 0, frames: 0, stable: 0, warmup: .65, cap: ceiling };
    setDpr(ceiling);
  }, [ceiling, setDpr, quality.tier]);
  useFrame(({gl}, dt) => {
    if (quality.prefersReducedMotion || dt > .3 || dt <= 0) return;
    const m = meter.current;
    if (m.warmup > 0) { m.warmup -= dt; return; }
    m.seconds += dt;
    m.frames++;
    if (m.seconds < .82) return;
    const fps = m.frames/m.seconds;
    const current = gl.getPixelRatio();
    let next = current;
    m.stable = fps > 58 ? m.stable + 1 : 0;
    if (fps < 51 && current > floor) {
      m.cap = Math.max(floor,current-.06);
      next = Math.max(floor, current * Math.max(.74, Math.sqrt(fps/58)));
    } else if (m.stable >= 6 && current < m.cap) {
      next = Math.min(m.cap,current+.07);
      m.stable = 0;
    }
    if (next !== current) {
      setDpr(next);
      m.warmup = .25;
    }
    m.seconds = m.frames = 0;
  });
  return null;
}

function Sky({quality, pointerRef, deepSpaceRef}) {
  const gl = useThree(s => s.gl);
  const hdr = quality.enablePostProcessing && gl.extensions.has('EXT_color_buffer_float');
  return (
    <>
      <HorizonCamera quality={quality} pointerRef={pointerRef} deepSpaceRef={deepSpaceRef} />
      <BlackHole quality={quality} hdr={hdr} deepSpaceRef={deepSpaceRef} />
      <DeepSpaceEnvironment quality={quality} hdr={hdr} deepSpaceRef={deepSpaceRef} />
      <DeepSpace quality={quality} />
      <PostProcessing enabled={hdr} />
    </>
  );
}

export default function HorizonScene({ pointerRef, quality, deepSpaceRef }) {
  const pixels = Math.max(1, window.innerWidth * window.innerHeight);
  const ceiling = Math.min(quality.maxDpr, Math.sqrt(quality.maxPixels / pixels));
  const [dpr, setDpr] = useState(ceiling);
  const initialCam = quality.isPortrait || quality.isMobileViewport
    ? CAMERA_CONFIG.mobile : CAMERA_CONFIG.desktop;
  return (
    <div className="sky-canvas-wrapper">
      <Canvas
        dpr={Math.min(dpr, ceiling)}
        frameloop={quality.prefersReducedMotion ? 'demand' : 'always'}
        camera={{ position: initialCam.basePosition, fov: initialCam.fov, near: .1, far: 5000 }}
        gl={{ antialias: false, alpha: false, depth: false,
          powerPreference: 'high-performance', toneMapping: THREE.NoToneMapping }}
      >
        <Resolution quality={quality} setDpr={setDpr} ceiling={ceiling} />
        <Sky quality={quality} pointerRef={pointerRef} deepSpaceRef={deepSpaceRef} />
      </Canvas>
    </div>
  );
}
