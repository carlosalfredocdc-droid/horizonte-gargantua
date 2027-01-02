import { useEffect, useRef } from 'react';
import { getHorizonMetrics } from './horizonLayout';
import { paintCinematicFarmhouse } from './renderers/paintFarmhouse';
import { paintCinematicPickup } from './renderers/paintPickupTruck';
import { paintWindmillTower, drawWindmillWheelLive } from './renderers/paintWindmill';

function createOffscreenSprite(localW, localH, padX, padY, bakeScale, paintFn) {
  const off = document.createElement('canvas');
  const totalW = localW + padX * 2;
  const totalH = localH + padY * 2;
  off.width = Math.max(1, Math.ceil(totalW * bakeScale));
  off.height = Math.max(1, Math.ceil(totalH * bakeScale));
  const octx = off.getContext('2d');
  if (octx) {
    octx.setTransform(bakeScale, 0, 0, bakeScale, padX * bakeScale, padY * bakeScale);
    paintFn(octx);
  }
  return { canvas: off, totalW, totalH, padX, padY };
}

/**
 * High-DPI offscreen-baked midground environment canvas.
 * Renders the 3D-textured farmhouse, galvanized steel windmill (with live angle-lit spinning blades),
 * sculpted metallic pickup truck (with translucent backlit cabin glass), sunlit chimney smoke,
 * warm interior lamp breath, and subtle atmospheric depth separation.
 */
export default function HorizonMidgroundCanvas({ pointerRef, quality }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const isLowTier = quality.tier === 'mobile';
    const isPortrait = quality.isPortrait;
    const reducedMotion = quality.prefersReducedMotion;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let layout = { scale: 1, offsetX: 0, vbX: 0 };

    // Cached procedural offscreen sprites (baked only on mount / resize)
    let windmillSprite = null;
    let houseSprite = null;
    let truckSprite = null;

    const computeLayoutAndBake = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, isLowTier ? 1.8 : 2.0);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      const top = Math.floor(height * 0.42);
      const slice = height - top;
      canvas.style.top = top + 'px';
      canvas.height = Math.max(1, Math.ceil(slice * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${slice}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, -top * dpr);

      const vbX = isPortrait ? 590 : 0;
      const vbW = isPortrait ? 820 : 1600;
      const vbH = 340;
      const wrapW = width * 1.08;
      const wrapLeft = -width * 0.04;
      const wrapH = height * (width <= 768 ? 0.30 : 0.38);

      const scale = Math.min(wrapW / vbW, wrapH / vbH);
      const renderedW = vbW * scale;
      const offsetX = wrapLeft + (wrapW - renderedW) * 0.5;
      layout = { scale, offsetX, vbX };

      // Bake sprites at crisp high resolution matching rendered pixel density
      const bakeScale = Math.max(1.2, Math.min(4.2, scale * dpr * 1.15));

      windmillSprite = createOffscreenSprite(80, 170, 38, 26, bakeScale, (octx) => {
        // Tower local hub is at (0, 0), shift into sprite space
        octx.translate(22, 16);
        paintWindmillTower(octx);
      });

      houseSprite = createOffscreenSprite(320, 212, 34, 24, bakeScale, paintCinematicFarmhouse);
      truckSprite = createOffscreenSprite(162, 60, 22, 18, bakeScale, paintCinematicPickup);
    };

    const handleResize = () => {
      computeLayoutAndBake();
      if (reducedMotion) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(render);
      }
    };
    computeLayoutAndBake();
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const startTime = performance.now();

    const render = (now) => {
      const t = reducedMotion ? 0 : (now - startTime) * 0.001;
      const px = pointerRef?.current?.x || 0;
      const py = pointerRef?.current?.y || 0;

      ctx.clearRect(0, 0, width, height);

      const { shoreY, horizonY } = getHorizonMetrics(width, height, py);
      const { scale, offsetX, vbX } = layout;

      const toScreenX = (svgX, parallaxPx) => offsetX + (svgX - vbX) * scale + px * parallaxPx;
      const toScreenY = (svgY) => shoreY - (340 - svgY) * scale;

      // --- 1. SUBTLE AERIAL PERSPECTIVE WHISPER BETWEEN BACKGROUND & MIDGROUND ---
      const truckCenterX = toScreenX(762, -16);
      const atmoCX = truckCenterX - width * 0.05;
      const atmoCY = shoreY - (shoreY - horizonY) * 0.22;
      const atmoR = Math.max(width * 0.28, 200);
      const atmoGlow = ctx.createRadialGradient(atmoCX, atmoCY, 12, atmoCX, atmoCY, atmoR);
      atmoGlow.addColorStop(0, 'rgba(255, 198, 108, 0.06)');
      atmoGlow.addColorStop(0.45, 'rgba(210, 118, 36, 0.02)');
      atmoGlow.addColorStop(1, 'rgba(160, 74, 14, 0)');
      ctx.fillStyle = atmoGlow;
      ctx.fillRect(atmoCX - atmoR, atmoCY - atmoR, atmoR * 2, atmoR * 2);

      // --- 2. FARM WINDMILL (Further depth plane, parallax -9) ---
      if (windmillSprite) {
        const hubX = toScreenX(992, -9);
        const hubY = toScreenY(194);

        const drawX = hubX - (windmillSprite.padX + 22) * scale;
        const drawY = hubY - (windmillSprite.padY + 16) * scale;
        ctx.drawImage(
          windmillSprite.canvas,
          drawX,
          drawY,
          windmillSprite.totalW * scale,
          windmillSprite.totalH * scale
        );

        ctx.save();
        ctx.translate(hubX, hubY);
        ctx.scale(scale, scale);
        const wheelAngle = reducedMotion ? 0.35 : t * 0.28 + Math.sin(t * 0.45) * 0.08;
        drawWindmillWheelLive(ctx, wheelAngle);
        ctx.restore();
      }

      // --- 3. DELICATE BACKLIT CHIMNEY SMOKE CURLING INTO TWILIGHT ---
      const houseX = toScreenX(1042, -13);
      const houseY = toScreenY(138);
      if (!reducedMotion) {
        const flueX = houseX + 159 * scale;
        const flueY = houseY + 10 * scale;
        ctx.save();
        for (let s = 0; s < 7; s++) {
          const phase = ((t * 0.12 + s / 7) % 1);
          const rise = phase * 54 * scale;
          const drift = (Math.pow(phase, 1.35) * 46 + Math.sin(t * 0.8 + s * 1.4) * 5) * scale;
          const rad = (3.5 + phase * 15.5) * scale;
          const alpha = Math.sin(phase * Math.PI) * 0.075;
          if (alpha < 0.005) continue;

          const sg = ctx.createRadialGradient(
            flueX + drift,
            flueY - rise,
            rad * 0.1,
            flueX + drift,
            flueY - rise,
            rad
          );
          sg.addColorStop(0, `rgba(255, 206, 134, ${alpha.toFixed(3)})`);
          sg.addColorStop(0.55, `rgba(120, 68, 28, ${(alpha * 0.42).toFixed(3)})`);
          sg.addColorStop(1, 'rgba(60, 28, 12, 0)');
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(flueX + drift, flueY - rise, rad, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // --- 4. 3/4 TEXTURED FARMHOUSE (Midground plane, parallax -13) ---
      if (houseSprite) {
        const drawX = houseX - houseSprite.padX * scale;
        const drawY = houseY - houseSprite.padY * scale;
        ctx.drawImage(
          houseSprite.canvas,
          drawX,
          drawY,
          houseSprite.totalW * scale,
          houseSprite.totalH * scale
        );

        // Focused warm interior window breath (no broad yellow filter washing over exterior walls!)
        const flicker = reducedMotion
          ? 1.0
          : 0.90 + 0.07 * Math.sin(t * 1.65) + 0.03 * Math.sin(t * 4.3 + 1.1);

        ctx.save();
        ctx.globalCompositeOperation = 'screen';

        const porchGlowX = houseX + 94 * scale;
        const porchGlowY = houseY + 160 * scale;
        const porchR = 52 * scale;
        const pg = ctx.createRadialGradient(porchGlowX, porchGlowY, 4 * scale, porchGlowX, porchGlowY, porchR);
        pg.addColorStop(0, `rgba(255, 194, 92, ${(0.14 * flicker).toFixed(3)})`);
        pg.addColorStop(0.55, `rgba(218, 108, 28, ${(0.045 * flicker).toFixed(3)})`);
        pg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = pg;
        ctx.fillRect(porchGlowX - porchR, porchGlowY - porchR, porchR * 2, porchR * 2);

        const redX = houseX + 208 * scale;
        const redY = houseY + 168 * scale;
        const redR = 34 * scale;
        const rg = ctx.createRadialGradient(redX, redY, 3 * scale, redX, redY, redR);
        rg.addColorStop(0, `rgba(255, 88, 28, ${(0.18 * flicker).toFixed(3)})`);
        rg.addColorStop(0.55, `rgba(175, 36, 10, ${(0.06 * flicker).toFixed(3)})`);
        rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = rg;
        ctx.fillRect(redX - redR, redY - redR, redR * 2, redR * 2);

        ctx.restore();
      }

      // --- 5. SCULPTED CLASSIC PICKUP TRUCK (Near-midground plane, parallax -16) ---
      if (truckSprite) {
        const truckX = toScreenX(684, -16);
        const truckY = toScreenY(286);
        const drawX = truckX - truckSprite.padX * scale;
        const drawY = truckY - truckSprite.padY * scale;

        ctx.drawImage(
          truckSprite.canvas,
          drawX,
          drawY,
          truckSprite.totalW * scale,
          truckSprite.totalH * scale
        );
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [pointerRef, quality.isPortrait, quality.prefersReducedMotion, quality.tier]);

  return <canvas ref={canvasRef} className="horizon-midground-canvas" aria-hidden="true" />;
}
