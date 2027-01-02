import { useEffect, useRef } from 'react';
import { useDeviceQuality } from './hooks/useDeviceQuality';
import HorizonScene from './components/scene/HorizonScene';
import HorizonForeground from './components/horizon/HorizonForeground';

/**
 * Standalone cinematic scene: "Horizonte · Gargantua"
 * Real-time 3D Schwarzschild Gargantua 2.0 rising above a backlit Earth silhouette
 * with synchronized multi-plane depth parallax.
 */
export default function App() {
  const quality = useDeviceQuality();
  const shellRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const targetPointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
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
    const tick = () => {
      const p = pointerRef.current;
      const t = targetPointerRef.current;
      p.x += (t.x - p.x) * 0.055;
      p.y += (t.y - p.y) * 0.055;

      if (shellRef.current) {
        shellRef.current.style.setProperty('--px', p.x.toFixed(4));
        shellRef.current.style.setProperty('--py', p.y.toFixed(4));
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <main ref={shellRef} className="horizon-shell">
      <HorizonScene pointerRef={pointerRef} />
      <HorizonForeground pointerRef={pointerRef} quality={quality} />
    </main>
  );
}
