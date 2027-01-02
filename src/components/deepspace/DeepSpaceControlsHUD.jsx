import { useEffect, useRef, useState } from 'react';
import { ZOOM_CAMERA_EXTENSION } from './deepSpaceConfig';

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

/**
 * Non-invasive input controller & minimal cinematic zoom rail for the
 * Deep Space expansion.
 *
 * Supports:
 *  - Mouse wheel / trackpad zoom
 *  - Two-finger pinch-to-zoom on touch devices
 *  - Gentle drag-to-pan when zoomed out into deep space
 *  - Keyboard shortcuts (- / + / 0 / R)
 *  - Subtle interactive rail matching the existing telemetry HUD aesthetic
 */
export default function DeepSpaceControlsHUD({ deepSpaceRef }) {
  const [uiState, setUiState] = useState({
    zoomPct: 0,
    fov: 46,
    distRs: '9.7',
    showHint: true,
  });

  const fillRef = useRef(null);
  const thumbRef = useRef(null);
  const draggingRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const pinchRef = useRef({ active: false, lastDist: 0 });

  useEffect(() => {
    const state = deepSpaceRef?.current;
    if (!state) return undefined;

    const markInteracted = () => {
      if (!state.hasInteracted) {
        state.hasInteracted = true;
      }
    };

    const handleWheel = (e) => {
      if (e.target && e.target.closest && e.target.closest('.ds-controls-hud')) {
        e.preventDefault();
      } else {
        e.preventDefault();
      }
      markInteracted();
      // Scroll down (deltaY > 0) zooms OUT into deep space; scroll up zooms IN toward Horizon
      const delta = clamp(e.deltaY, -160, 160) * ZOOM_CAMERA_EXTENSION.wheelSensitivity;
      state.targetZoom = clamp(state.targetZoom + delta, 0, 1);
      if (state.targetZoom < 0.02) {
        state.targetPanX = 0;
        state.targetPanY = 0;
      }
    };

    const handleKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === '-' || e.key === '_') {
        markInteracted();
        state.targetZoom = clamp(state.targetZoom + ZOOM_CAMERA_EXTENSION.keyStep, 0, 1);
      } else if (e.key === '=' || e.key === '+') {
        markInteracted();
        state.targetZoom = clamp(state.targetZoom - ZOOM_CAMERA_EXTENSION.keyStep, 0, 1);
        if (state.targetZoom < 0.02) {
          state.targetPanX = 0;
          state.targetPanY = 0;
        }
      } else if (e.key === '0' || e.key === 'r' || e.key === 'R') {
        markInteracted();
        state.targetZoom = 0;
        state.targetPanX = 0;
        state.targetPanY = 0;
      }
    };

    const handlePointerDown = (e) => {
      if (e.target && e.target.closest && e.target.closest('.ds-controls-hud')) return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (state.zoom < 0.06) return;
      draggingRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    };

    const handlePointerMove = (e) => {
      if (!draggingRef.current.active) return;
      const dx = (e.clientX - draggingRef.current.lastX) / Math.max(1, window.innerWidth);
      const dy = (e.clientY - draggingRef.current.lastY) / Math.max(1, window.innerHeight);
      draggingRef.current.lastX = e.clientX;
      draggingRef.current.lastY = e.clientY;

      state.targetPanX = clamp(state.targetPanX - dx * 2.2, -1, 1);
      state.targetPanY = clamp(state.targetPanY + dy * 2.2, -1, 1);
    };

    const handlePointerUp = () => {
      draggingRef.current.active = false;
    };

    const touchDist = (t1, t2) => Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);

    const handleTouchStart = (e) => {
      if (e.touches.length === 2) {
        pinchRef.current = {
          active: true,
          lastDist: touchDist(e.touches[0], e.touches[1]),
        };
      }
    };

    const handleTouchMove = (e) => {
      if (!pinchRef.current.active || e.touches.length !== 2) return;
      const dist = touchDist(e.touches[0], e.touches[1]);
      const diff = pinchRef.current.lastDist - dist; // Pinch together => zoom out
      pinchRef.current.lastDist = dist;
      markInteracted();
      state.targetZoom = clamp(
        state.targetZoom + diff * ZOOM_CAMERA_EXTENSION.pinchSensitivity,
        0,
        1
      );
      if (state.targetZoom < 0.02) {
        state.targetPanX = 0;
        state.targetPanY = 0;
      }
    };

    const handleTouchEnd = (e) => {
      if (e.touches.length < 2) {
        pinchRef.current.active = false;
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    let rafId = 0;
    let lastUiSync = 0;
    const syncVisuals = (now) => {
      const z = state.zoom;
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${z.toFixed(4)})`;
      }
      if (thumbRef.current) {
        thumbRef.current.style.left = `${(z * 100).toFixed(2)}%`;
      }
      if (now - lastUiSync > 120) {
        lastUiSync = now;
        const pct = Math.round(z * 100);
        const fovRounded = Math.round(state.fov);
        const distFormatted = state.distanceRs.toFixed(1);
        setUiState((prev) => {
          const showHint = !state.hasInteracted && pct === 0;
          if (
            prev.zoomPct === pct &&
            prev.fov === fovRounded &&
            prev.distRs === distFormatted &&
            prev.showHint === showHint
          ) {
            return prev;
          }
          return {
            zoomPct: pct,
            fov: fovRounded,
            distRs: distFormatted,
            showHint,
          };
        });
      }
      rafId = requestAnimationFrame(syncVisuals);
    };
    rafId = requestAnimationFrame(syncVisuals);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [deepSpaceRef]);

  const setTarget = (val) => {
    const state = deepSpaceRef?.current;
    if (!state) return;
    state.hasInteracted = true;
    state.targetZoom = clamp(val, 0, 1);
    if (state.targetZoom < 0.02) {
      state.targetPanX = 0;
      state.targetPanY = 0;
    }
  };

  const handleSliderInput = (e) => {
    setTarget(Number(e.target.value));
  };

  const stepZoom = (delta) => {
    const state = deepSpaceRef?.current;
    if (!state) return;
    setTarget(state.targetZoom + delta);
  };

  return (
    <div className="ds-controls-hud" role="region" aria-label="Deep space camera zoom">
      {uiState.showHint && (
        <div className="ds-hint">SCROLL / PINCH · DEEP SPACE</div>
      )}

      <div className="ds-readout">
        <span className="ds-tag">{uiState.zoomPct > 8 ? 'DEEP SPACE' : 'HORIZON'}</span>
        <span className="ds-sep">·</span>
        <span className="ds-metric">{uiState.fov}°</span>
        <span className="ds-sep">·</span>
        <span className="ds-metric">{uiState.distRs} Rₛ</span>
      </div>

      <div className="ds-rail-row">
        <button
          type="button"
          className="ds-btn"
          title="Zoom in toward Horizon (+)"
          aria-label="Zoom in"
          onClick={() => stepZoom(-0.22)}
        >
          +
        </button>

        <div className="ds-slider-wrap">
          <div className="ds-track">
            <div ref={fillRef} className="ds-track-fill" />
            <div ref={thumbRef} className="ds-track-thumb" />
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.005"
            value={uiState.zoomPct / 100}
            onChange={handleSliderInput}
            className="ds-range-input"
            aria-label="Cosmic zoom out"
          />
        </div>

        <button
          type="button"
          className="ds-btn"
          title="Zoom out into Deep Space (-)"
          aria-label="Zoom out"
          onClick={() => stepZoom(0.22)}
        >
          −
        </button>
      </div>
    </div>
  );
}
