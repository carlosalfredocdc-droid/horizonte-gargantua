import { useEffect, useRef } from 'react';
import { useDeviceQuality } from './hooks/useDeviceQuality';
import HorizonScene from './components/scene/HorizonScene';
import HorizonForeground from './components/horizon/HorizonForeground';
import DeepSpaceControlsHUD from './components/deepspace/DeepSpaceControlsHUD';
import BackgroundAudio from './components/audio/BackgroundAudio';
import { createDeepSpaceState } from './components/deepspace/deepSpaceConfig';

/**
 * Standalone cinematic scene: "Horizonte · Gargantua"
 * Real-time 3D Schwarzschild Gargantua 2.0 rising above a backlit Earth silhouette
 * with synchronized multi-plane depth parallax and additive Deep Space expansion.
 */
export default function App() {
  const quality = useDeviceQuality();

  const pointerRef = useRef({ x: 0, y: 0 });
  const targetPointerRef = useRef({ x: 0, y: 0 });
  const deepSpaceRef = useRef(null);
  if (!deepSpaceRef.current) {
    deepSpaceRef.current = createDeepSpaceState();
  }

  useEffect(() => {
    if (quality.prefersReducedMotion) {
      pointerRef.current.x = pointerRef.current.y = 0;
      return;
    }
    const handlePointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetPointerRef.current.x = Math.max(-1, Math.min(1, nx));
      targetPointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      targetPointerRef.current.x = 0;
      targetPointerRef.current.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    let rafId = 0;
    let last = performance.now();
    const tick = (now) => {
      const amount = 1 - Math.exp(-.0034 * Math.max(0, Math.min(50, now-last)));
      last = now;
      const p = pointerRef.current;
      const t = targetPointerRef.current;
      p.x += (t.x - p.x) * amount;
      p.y += (t.y - p.y) * amount;

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [quality.prefersReducedMotion]);

  return (
    <main className="horizon-shell">
      <HorizonScene quality={quality} pointerRef={pointerRef} deepSpaceRef={deepSpaceRef} />
      <HorizonForeground pointerRef={pointerRef} quality={quality} deepSpaceRef={deepSpaceRef} />
      <DeepSpaceControlsHUD deepSpaceRef={deepSpaceRef} />
      <BackgroundAudio />
    </main>
  );
}
