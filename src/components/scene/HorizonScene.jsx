import { Suspense, useCallback, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';
import { CAMERA_CONFIG } from '../../config/universeConfig';
import { useDeviceQuality } from '../../hooks/useDeviceQuality';
import DeepSpace from './DeepSpace';
import BlackHole from './BlackHole';
import HorizonCamera from './HorizonCamera';
import PostProcessing from './PostProcessing';

export default function HorizonScene({ pointerRef }) {
  const quality = useDeviceQuality();
  const [dpr, setDpr] = useState(quality.maxDpr);

  useEffect(() => {
    setDpr(quality.maxDpr);
  }, [quality.maxDpr]);

  const handleIncline = useCallback(() => {
    setDpr((curr) => Math.min(quality.maxDpr, +(curr + 0.15).toFixed(2)));
  }, [quality.maxDpr]);

  const handleDecline = useCallback(() => {
    setDpr((curr) => Math.max(quality.minDpr, +(curr - 0.15).toFixed(2)));
  }, [quality.minDpr]);

  const initialCam =
    quality.isPortrait || quality.isMobileViewport
      ? CAMERA_CONFIG.mobile
      : CAMERA_CONFIG.desktop;

  return (
    <div className="sky-canvas-wrapper">
      <Canvas
        dpr={dpr}
        camera={{
          position: initialCam.basePosition,
          fov: initialCam.fov,
          near: 0.1,
          far: 600,
        }}
        gl={{
          antialias: !quality.enablePostProcessing && quality.tier === 'high',
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.04,
        }}
      >
        <color attach="background" args={['#02040d']} />

        <PerformanceMonitor
          ms={350}
          iterations={8}
          threshold={0.75}
          onIncline={handleIncline}
          onDecline={handleDecline}
        />

        <Suspense fallback={null}>
          <DeepSpace quality={quality} />
          <BlackHole quality={quality} />
          <HorizonCamera quality={quality} pointerRef={pointerRef} />
          <PostProcessing enabled={quality.enablePostProcessing} />
        </Suspense>
      </Canvas>
    </div>
  );
}
