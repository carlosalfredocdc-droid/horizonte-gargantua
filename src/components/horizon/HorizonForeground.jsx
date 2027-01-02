import { useEffect, useState } from 'react';
import HorizonWaterCanvas from './HorizonWaterCanvas';
import HorizonMidgroundCanvas from './HorizonMidgroundCanvas';
import HorizonGrassCanvas from './HorizonGrassCanvas';

/**
 * Multi-plane cinematic lakeside prairie environment ("a contraluz de Gargantua").
 *
 * Three distinct depth planes:
 *  1. Background: Untouched Gargantua sky + 3D raymarched water plane (HorizonWaterCanvas)
 *  2. Midground: High-DPI offscreen-baked 3/4 farmhouse (individual shingles, weathered clapboard,
 *     deep recessed lit windows), galvanized steel windmill (live angle-lit spinning blades),
 *     sculpted metallic pickup truck (translucent backlit cab glass), sunlit smoke & aerial haze
 *  3. Foreground: Sculpted shoreline terrain, 4-LOD multi-species swaying prairie vegetation
 *     (grasses, wild foxtail seed plumes, meadow weeds), physical cast shadows & sunlit dust motes
 */
export default function HorizonForeground({ pointerRef, quality }) {
  const [hudStats, setHudStats] = useState({ elapsed: '00:00:00', fps: 60 });

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();
    let frameCount = 0;
    let lastSample = start;
    let measuredFps = 60;

    const tick = (now) => {
      frameCount += 1;
      const dt = now - lastSample;
      if (dt >= 500) {
        measuredFps = Math.max(1, Math.min(240, Math.round((frameCount * 1000) / dt)));
        frameCount = 0;
        lastSample = now;

        const totalSec = Math.floor((now - start) / 1000);
        const hrs = String(Math.floor(totalSec / 3600)).padStart(2, '0');
        const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
        const secs = String(totalSec % 60).padStart(2, '0');
        setHudStats({ elapsed: `${hrs}:${mins}:${secs}`, fps: measuredFps });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="horizon-stage" aria-hidden="true">
      {/* === DEPTH LAYER 1: 3D RAYMARCHED WATER & HORIZON ATMOSPHERE (UNTOUCHED) === */}
      <HorizonWaterCanvas pointerRef={pointerRef} quality={quality} />

      {/* === DEPTH LAYER 2: PROCEDURAL HIGH-DPI MIDGROUND (WINDMILL, FARMHOUSE, PICKUP) === */}
      <HorizonMidgroundCanvas pointerRef={pointerRef} quality={quality} />

      {/* === DEPTH LAYER 3: SCULPTED TERRAIN, MULTI-SPECIES VEGETATION & DUST MOTES === */}
      <HorizonGrassCanvas pointerRef={pointerRef} quality={quality} />

      {/* === CINEMA VIGNETTE & MINIMAL TELEMETRY HUD === */}
      <div className="cinema-vignette" />

      <div className="horizon-hud">
        {/* Bottom-left subtle orbital/horizon telemetry */}
        <div className="hud-telemetry">
          <div className="hud-row">
            <span className="hud-label">ALT</span>
            <span className="hud-val">2.09 M</span>
            <span className="hud-gap" />
            <span className="hud-label">HORIZON</span>
            <span className="hud-val">17.8 Rₛ</span>
          </div>
          <div className="hud-row">
            <span className="hud-label">T</span>
            <span className="hud-val">{hudStats.elapsed}</span>
            <span className="hud-gap" />
            <span className="hud-val">{hudStats.fps} FPS</span>
            <span className="hud-sep">·</span>
            <span className="hud-val">100%</span>
          </div>
        </div>

        {/* Bottom-center refined serif caption */}
        <div className="hud-center-title">
          <span className="hud-dots" />
          <span className="hud-title-active">Aurum</span>
          <span className="hud-rule" />
          <span className="hud-title-muted">Horizonte</span>
        </div>

        {/* Subtle faint right-edge horizon elevation scale (desktop) */}
        <div className="hud-right-scale">
          <div className="hud-tick-row">
            <span>70</span>
            <i />
          </div>
          <div className="hud-tick-minor" />
          <div className="hud-tick-minor" />
          <div className="hud-tick-row">
            <span>105</span>
            <i />
          </div>
        </div>
      </div>
    </div>
  );
}
