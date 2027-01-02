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
      dpr = Math.min(window.devicePixelRatio || 1, isLowTier ? 1.35 : 2.0);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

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

    computeLayoutAndBake();
    window.addEventListener('resize', computeLayoutAndBake);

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

      // --- 1. SUBTLE AERIAL PERSPECTIVE GOLDEN HAZE BETWEEN BACKGROUND & MIDGROUND ---
      const truckCenterX = toScreenX(762, -16);
      const atmoR = Math.max(width * 0.36, 260);
      const atmoGlow = ctx.createRadialGradient(
        truckCenterX - width * 0.05,
        shoreY - (shoreY - horizonY) * 0.35,
        12,
        truckCenterX - width * 0.05,
        shoreY - (shoreY - horizonY) * 0.25,
        atmoR
      );
      atmoGlow.addColorStop(0, 'rgba(255, 198, 108, 0.14)');
      atmoGlow.addColorStop(0.45, 'rgba(222, 128, 44, 0.06)');
      atmoGlow.addColorStop(1, 'rgba(180, 86, 20, 0)');
      ctx.fillStyle = atmoGlow;
      ctx.fillRect(0, horizonY - 80, width, shoreY - horizonY + 95);

      // --- 2. FARM WINDMILL (Further depth plane, parallax -9) ---
      if (windmillSprite) {
        const hubX = toScreenX(992, -9);
        const hubY = toScreenY(194);

        // Tower origin was shifted by (+22, +16) inside sprite
        const drawX = hubX - (windmillSprite.padX + 22) * scale;
        const drawY = hubY - (windmillSprite.padY + 16) * scale;
        ctx.drawImage(
          windmillSprite.canvas,
          drawX,
          drawY,
          windmillSprite.totalW * scale,
          windmillSprite.totalH * scale
        );

        // Live 16-blade galvanized steel wheel with dynamic angle-dependent golden speculars!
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
          const alpha = Math.sin(phase * Math.PI) * 0.11;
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
          sg.addColorStop(0.55, `rgba(176, 108, 52, ${(alpha * 0.48).toFixed(3)})`);
          sg.addColorStop(1, 'rgba(90, 48, 22, 0)');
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

        // Subtle organic warm indoor lamp breath & optical golden light-wrap
        const flicker = reducedMotion
          ? 1.0
          : 0.90 + 0.07 * Math.sin(t * 1.65) + 0.03 * Math.sin(t * 4.3 + 1.1);

        ctx.save();
        ctx.globalCompositeOperation = 'screen';

        // Warm living porch-window dispersion glow
        const porchGlowX = houseX + 96 * scale;
        const porchGlowY = houseY + 162 * scale;
        const porchR = 76 * scale;
        const pg = ctx.createRadialGradient(porchGlowX, porchGlowY, 6 * scale, porchGlowX, porchGlowY, porchR);
        pg.addColorStop(0, `rgba(255, 192, 92, ${(0.16 * flicker).toFixed(3)})`);
        pg.addColorStop(0.55, `rgba(224, 118, 34, ${(0.065 * flicker).toFixed(3)})`);
        pg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = pg;
        ctx.fillRect(porchGlowX - porchR, porchGlowY - porchR, porchR * 2, porchR * 2);

        // Warm crimson-amber hearth breath from right doorway
        const redX = houseX + 208 * scale;
        const redY = houseY + 168 * scale;
        const redR = 46 * scale;
        const rg = ctx.createRadialGradient(redX, redY, 4 * scale, redX, redY, redR);
        rg.addColorStop(0, `rgba(255, 92, 32, ${(0.20 * flicker).toFixed(3)})`);
        rg.addColorStop(0.55, `rgba(190, 42, 12, ${(0.08 * flicker).toFixed(3)})`);
        rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = rg;
        ctx.fillRect(redX - redR, redY - redR, redR * 2, redR * 2);

        // Subtle golden atmospheric light-wrap hugging the backlit left roof slope
        const wrapX = houseX + 44 * scale;
        const wrapY = houseY + 92 * scale;
        const wrapR = 72 * scale;
        const wg = ctx.createRadialGradient(wrapX, wrapY, 4 * scale, wrapX, wrapY, wrapR);
        wg.addColorStop(0, 'rgba(255, 196, 98, 0.13)');
        wg.addColorStop(0.6, 'rgba(220, 124, 38, 0.04)');
        wg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = wg;
        ctx.fillRect(wrapX - wrapR, wrapY - wrapR, wrapR * 2, wrapR * 2);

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

        // Delicate golden horizon light-wrap grazing the left nose & cab roofline of the truck
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const tx = truckX + 64 * scale;
        const ty = truckY + 18 * scale;
        const tr = 62 * scale;
        const tg = ctx.createRadialGradient(tx, ty, 3 * scale, tx, ty, tr);
        tg.addColorStop(0, 'rgba(255, 206, 114, 0.15)');
        tg.addColorStop(0.55, 'rgba(232, 138, 44, 0.05)');
        tg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = tg;
        ctx.fillRect(tx - tr, ty - tr, tr * 2, tr * 2);
        ctx.restore();
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', computeLayoutAndBake);
    };
  }, [pointerRef, quality.isPortrait, quality.prefersReducedMotion, quality.tier]);

  return <canvas ref={canvasRef} className="horizon-midground-canvas" aria-hidden="true" />;
}
