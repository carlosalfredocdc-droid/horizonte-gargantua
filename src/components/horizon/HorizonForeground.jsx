import { useEffect, useRef, useState } from 'react';
import HorizonWaterCanvas from './HorizonWaterCanvas';
import HorizonMidgroundCanvas from './HorizonMidgroundCanvas';
import HorizonGrassCanvas from './HorizonGrassCanvas';
import HorizonExpandedWaterCanvas from '../deepspace/HorizonExpandedWaterCanvas';
import HorizonExpandedPrairieCanvas from '../deepspace/HorizonExpandedPrairieCanvas';

/**
 * Multi-plane cinematic lakeside prairie environment ("a contraluz de Gargantua").
 *
 * Three distinct depth planes:
 *  1. Background: Untouched Gargantua sky + wave reflections (HorizonWaterCanvas)
 *  2. Midground: High-DPI offscreen-baked 3/4 farmhouse (individual shingles, weathered clapboard,
 *     deep recessed lit windows), galvanized steel windmill (live angle-lit spinning blades),
 *     sculpted metallic pickup truck (translucent backlit cab glass), sunlit smoke & aerial haze
 *  3. Foreground: Sculpted shoreline terrain, 4-LOD multi-species swaying prairie vegetation
 *     (grasses, wild foxtail seed plumes, meadow weeds), physical cast shadows & sunlit dust motes
 */
function smoothstep01(t) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

export default function HorizonForeground({ pointerRef, quality, deepSpaceRef }) {
  const [hudStats, setHudStats] = useState({
    elapsed: '00:00:00',
    fps: 60,
    alt: '2.09 M',
    horizon: '17.8 Rₛ',
  });
  const earthLayersRef = useRef(null);
  const earthInnerRef = useRef(null);

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();
    let frameCount = 0;
    let lastSample = start;
    let measuredFps = 60;
    let wasMasked = false;
    const isCompact = quality.isPortrait || quality.isMobileViewport;

    const tick = (now) => {
      // Synchronize the terrestrial foreground with the 2-tap unified zoom-out:
      //  - At zoom === 0: 100% untouched (scale 1, no mask, expanded prairie idle).
      //  - Unified Zoom-Out (solo === 0): shrinks the farmhouse, pickup, windmill, water,
      //    and central grass smoothly to ~0.66x while HorizonExpandedPrairieCanvas fills
      //    100% of the screen width and bottom depth with real swaying golden-backlit grass.
      //  - Solo Gargantua ("Ver Gargantua completo", solo -> 1): smoothly recedes and
      //    fades out the entire terrestrial layer to reveal Gargantua alone in deep space.
      const outer = earthLayersRef.current;
      const inner = earthInnerRef.current;
      const ds = deepSpaceRef?.current;

      if (outer && inner && ds) {
        const z = ds.zoom;
        const solo = ds.solo;
        const panX = ds.panX || 0;
        const panY = ds.panY || 0;

        if (z <= 0.001 && solo <= 0.001) {
          if (outer.style.opacity !== '1' || inner.style.transform !== '') {
            outer.style.opacity = '1';
            outer.style.transform = '';
            outer.style.visibility = 'visible';
            inner.style.transform = '';
            if (wasMasked) {
              inner.classList.remove('is-zoomed');
              wasMasked = false;
            }
          }
        } else {
          const zEase = smoothstep01(z);
          const sEase = smoothstep01(solo);

          // Calibrated to the 2-tap sweet spot: farmhouse, pickup & windmill stay crisp and legible
          const minScale = isCompact ? 0.70 : 0.66;
          const earthScale = 1.0 - (1.0 - minScale) * zEase;

          // Match exact horizon shift of HorizonExpandedPrairieCanvas so grass & water connect seamlessly
          const horizonShiftVh = (isCompact ? 1.8 : 2.2) * zEase - panY * 3.8 * zEase;
          const shiftVw = (isCompact ? -0.8 : -2.2) * zEase - panX * 5.0 * zEase;

          inner.style.transform =
            `translate3d(${shiftVw.toFixed(2)}vw, ${horizonShiftVh.toFixed(2)}vh, 0) scale(${earthScale.toFixed(4)})`;

          const shouldSwapToUnified = z > 0.001;
          if (shouldSwapToUnified !== wasMasked) {
            inner.classList.toggle('is-zoomed', shouldSwapToUnified);
            wasMasked = shouldSwapToUnified;
          }

          // In Solo Gargantua mode, smoothly recede and dissolve the entire terrestrial stage
          const soloOpacity = Math.max(0, 1 - smoothstep01(sEase));
          const soloDropVh = sEase * 24;
          outer.style.opacity = soloOpacity.toFixed(4);
          outer.style.transform = soloDropVh > 0.01 ? `translate3d(0, ${soloDropVh.toFixed(2)}vh, 0)` : '';
          outer.style.visibility = soloOpacity < 0.002 ? 'hidden' : 'visible';
        }
      }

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

        const zNow = ds?.zoom ?? 0;
        const sNow = ds?.solo ?? 0;
        const altLabel =
          sNow > 0.55
            ? 'ORBIT'
            : zNow < 0.02
              ? '2.09 M'
              : `${(2.09 + Math.pow(zNow, 1.35) * 14.5).toFixed(1)} M`;
        const horizonLabel =
          zNow < 0.02 ? '17.8 Rₛ' : `${(17.8 - zNow * (sNow > 0.5 ? 5.0 : 2.6)).toFixed(1)} Rₛ`;

        setHudStats({
          elapsed: `${hrs}:${mins}:${secs}`,
          fps: measuredFps,
          alt: altLabel,
          horizon: horizonLabel,
        });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [deepSpaceRef, quality.isMobileViewport, quality.isPortrait]);

  return (
    <div className="horizon-stage" aria-hidden="true">
      <div ref={earthLayersRef} className="horizon-earth-layers">
        {/* Additive full-width WebGL 3D lake water matching HorizonWaterCanvas verbatim */}
        <HorizonExpandedWaterCanvas
          pointerRef={pointerRef}
          quality={quality}
          deepSpaceRef={deepSpaceRef}
        />

        {/* Additive full-width solid soil & flanking swaying prairie grass (zero ghosting) */}
        <HorizonExpandedPrairieCanvas
          pointerRef={pointerRef}
          quality={quality}
          deepSpaceRef={deepSpaceRef}
        />

        {/* Untouched original terrestrial canvases scaled smoothly around the horizon pivot */}
        <div ref={earthInnerRef} className="horizon-earth-inner">
          {/* === DEPTH LAYER 1: LAKE REFLECTIONS & HORIZON ATMOSPHERE === */}
          <HorizonWaterCanvas pointerRef={pointerRef} quality={quality} />

          {/* === DEPTH LAYER 2: PROCEDURAL HIGH-DPI MIDGROUND (WINDMILL, FARMHOUSE, PICKUP) === */}
          <HorizonMidgroundCanvas pointerRef={pointerRef} quality={quality} />

          {/* === DEPTH LAYER 3: SCULPTED TERRAIN, MULTI-SPECIES VEGETATION & DUST MOTES === */}
          <HorizonGrassCanvas pointerRef={pointerRef} quality={quality} />
        </div>
      </div>

      {/* === CINEMA VIGNETTE & MINIMAL TELEMETRY HUD === */}
      <div className="cinema-vignette" />

      <div className="horizon-hud">
        {/* Bottom-left subtle orbital/horizon telemetry */}
        <div className="hud-telemetry">
          <div className="hud-row">
            <span className="hud-label">ALT</span>
            <span className="hud-val">{hudStats.alt}</span>
            <span className="hud-gap" />
            <span className="hud-label">HORIZON</span>
            <span className="hud-val">{hudStats.horizon}</span>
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
