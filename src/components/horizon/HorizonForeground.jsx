import { useEffect, useRef, useState } from 'react';
import HorizonWaterCanvas from './HorizonWaterCanvas';
import HorizonMidgroundCanvas from './HorizonMidgroundCanvas';
import HorizonGrassCanvas from './HorizonGrassCanvas';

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
  const plainExtRef = useRef(null);

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();
    let frameCount = 0;
    let lastSample = start;
    let measuredFps = 60;
    let wasMasked = false;
    const isCompact = quality.isPortrait || quality.isMobileViewport;

    const tick = (now) => {
      // Synchronize the terrestrial foreground with the 3D camera zoom-out:
      //  - At zoom === 0: 100% untouched (scale 1, no mask, plain extension hidden).
      //  - Unified Zoom-Out (solo === 0): shrinks the farmhouse, pickup, windmill, water,
      //    and prairie smoothly around the horizon pivot while blending seamlessly into
      //    a continuous full-width backlit plain using our scene's exact palette.
      //  - Solo Gargantua ("Ver Gargantua completo", solo -> 1): smoothly recedes and
      //    fades out the entire terrestrial layer to reveal Gargantua alone in deep space.
      const outer = earthLayersRef.current;
      const inner = earthInnerRef.current;
      const plain = plainExtRef.current;
      const ds = deepSpaceRef?.current;

      if (outer && inner && plain && ds) {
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
            plain.style.opacity = '0';
            plain.style.visibility = 'hidden';
            if (wasMasked) {
              inner.classList.remove('is-zoomed');
              wasMasked = false;
            }
          }
        } else {
          const zEase = smoothstep01(z);
          const sEase = smoothstep01(solo);

          // Perspective scale keeping farmhouse, pickup & windmill crisp and proportional to Gargantua
          const minScale = isCompact ? 0.34 : 0.27;
          const earthScale = 1.0 - (1.0 - minScale) * zEase;

          // Align scaled horizon line (~67.3% at zoom=0) smoothly to ~72.1% (kissing Gargantua's lower arch)
          const horizonShiftVh = (isCompact ? 4.4 : 4.9) * zEase - panY * 5.2 * zEase;
          const shiftVw = (isCompact ? -1.2 : -3.8) * zEase - panX * 6.5 * zEase;

          inner.style.transform =
            `translate3d(${shiftVw.toFixed(2)}vw, ${horizonShiftVh.toFixed(2)}vh, 0) scale(${earthScale.toFixed(4)})`;

          // Soft edge feather activates only while scaled down so borders melt invisibly into the plain
          const shouldMask = zEase > 0.025;
          if (shouldMask !== wasMasked) {
            inner.classList.toggle('is-zoomed', shouldMask);
            wasMasked = shouldMask;
          }

          // Continuous wide backlit horizon plain filling left/right/bottom behind the scaled prairie
          const plainOpacity = smoothstep01((zEase - 0.03) / 0.32);
          const plainTopPct = 67.1 + horizonShiftVh;
          plain.style.top = `${plainTopPct.toFixed(2)}%`;
          plain.style.opacity = plainOpacity.toFixed(4);
          plain.style.visibility = plainOpacity < 0.002 ? 'hidden' : 'visible';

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
              : `${(2.09 + Math.pow(zNow, 1.5) * 32.7).toFixed(1)} M`;
        const horizonLabel =
          zNow < 0.02 ? '17.8 Rₛ' : `${(17.8 - zNow * 5.0).toFixed(1)} Rₛ`;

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
        {/* Continuous full-width backlit plain extension (opacity 0 at zoom = 0) */}
        <div ref={plainExtRef} className="horizon-plain-ext" />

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
