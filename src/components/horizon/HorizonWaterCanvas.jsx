import { useEffect, useRef } from 'react';

/**
 * Animated reflective lake/ocean plane and warm atmospheric horizon glow.
 * Renders directly behind the shoreline structures (farmhouse, windmill, pickup)
 * and reflects Gargantua's warm golden-amber glow across shimmering horizontal ripples.
 */
export default function HorizonWaterCanvas({ pointerRef, quality }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const isLowTier = quality.tier === 'mobile';
    const reducedMotion = quality.prefersReducedMotion;

    // Pre-generate deterministic water ripple strips so ripples stay stable and organic
    const rippleCount = isLowTier ? 54 : 96;
    const ripples = [];
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < rippleCount; i++) {
      // Perspective distribution: denser near the distant horizon (t -> 0), wider near shore (t -> 1)
      const u = i / rippleCount;
      const depth = Math.pow(u, 1.55);
      ripples.push({
        depth,
        xCenter: 0.04 + rand() * 0.92,
        widthFrac: 0.07 + rand() * 0.24 * (0.45 + depth * 0.9),
        thickness: 0.7 + depth * 2.3 + rand() * 0.8,
        phase: rand() * Math.PI * 2,
        speed: 0.55 + rand() * 0.95,
        alpha: 0.16 + rand() * 0.34,
        isDark: rand() < 0.34,
      });
    }

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, isLowTier ? 1.25 : 1.75);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    const startTime = performance.now();

    const draw = (now) => {
      const t = reducedMotion ? 0 : (now - startTime) * 0.001;
      const px = pointerRef?.current?.x || 0;
      const py = pointerRef?.current?.y || 0;

      ctx.clearRect(0, 0, width, height);

      // Exact screen-space anchor matching the midground SVG (bottom: 20.5%) and grass field
      const shoreY = height * 0.795 + py * -4;
      const waterBandH = Math.max(height * 0.105, 56);
      const horizonY = shoreY - waterBandH;

      // Primary Gargantua backlight center along the horizon (brightest on center-left to center)
      const lightCenterX = width * (quality.isPortrait ? 0.38 : 0.36) - px * 10;

      // 1. Soft atmospheric horizon mist bridging Gargantua's glow seamlessly into the water
      const mistTop = horizonY - height * 0.18;
      const mistGrad = ctx.createLinearGradient(0, mistTop, 0, horizonY + waterBandH * 0.25);
      mistGrad.addColorStop(0, 'rgba(255, 206, 138, 0)');
      mistGrad.addColorStop(0.55, 'rgba(230, 152, 74, 0.09)');
      mistGrad.addColorStop(0.86, 'rgba(255, 214, 150, 0.30)');
      mistGrad.addColorStop(1, 'rgba(255, 224, 168, 0.0)');
      ctx.fillStyle = mistGrad;
      ctx.fillRect(0, mistTop, width, horizonY + waterBandH * 0.25 - mistTop);

      // Localized bright golden atmospheric bloom hugging the horizon under the bright arch
      const bloomRadius = Math.max(width * 0.52, height * 0.48);
      const bloomGrad = ctx.createRadialGradient(
        lightCenterX,
        horizonY + 4,
        bloomRadius * 0.03,
        lightCenterX,
        horizonY + 4,
        bloomRadius
      );
      bloomGrad.addColorStop(0, 'rgba(255, 236, 194, 0.42)');
      bloomGrad.addColorStop(0.32, 'rgba(242, 174, 92, 0.22)');
      bloomGrad.addColorStop(0.68, 'rgba(148, 76, 30, 0.08)');
      bloomGrad.addColorStop(1, 'rgba(20, 10, 5, 0)');
      ctx.fillStyle = bloomGrad;
      ctx.fillRect(0, mistTop, width, shoreY - mistTop + 20);

      // 2. Calm reflective water body (from horizonY down to shoreY + small overlap behind grass)
      const waterGrad = ctx.createLinearGradient(0, horizonY, 0, shoreY + 14);
      waterGrad.addColorStop(0, '#5a3418');
      waterGrad.addColorStop(0.16, '#482812');
      waterGrad.addColorStop(0.45, '#2b170b');
      waterGrad.addColorStop(0.78, '#1a0e07');
      waterGrad.addColorStop(1, '#100805');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, horizonY, width, shoreY - horizonY + 16);

      // Horizontal light distribution across the water surface (blazing golden-cream left/center -> deep bronze right)
      const horizWaterLight = ctx.createLinearGradient(0, horizonY, width, horizonY);
      horizWaterLight.addColorStop(0, 'rgba(222, 152, 82, 0.58)');
      horizWaterLight.addColorStop(0.24, 'rgba(255, 224, 166, 0.86)');
      horizWaterLight.addColorStop(0.46, 'rgba(255, 226, 170, 0.78)');
      horizWaterLight.addColorStop(0.64, 'rgba(182, 110, 52, 0.42)');
      horizWaterLight.addColorStop(0.82, 'rgba(72, 38, 18, 0.16)');
      horizWaterLight.addColorStop(1, 'rgba(18, 10, 6, 0.06)');

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, horizonY, width, shoreY - horizonY + 6);
      ctx.clip();

      ctx.fillStyle = horizWaterLight;
      ctx.fillRect(0, horizonY, width, shoreY - horizonY + 6);

      // Vertical attenuation so the water stays brightest near the horizon & slightly richer near shore
      const waterVFade = ctx.createLinearGradient(0, horizonY, 0, shoreY + 4);
      waterVFade.addColorStop(0, 'rgba(255, 238, 198, 0.48)');
      waterVFade.addColorStop(0.22, 'rgba(255, 214, 148, 0.14)');
      waterVFade.addColorStop(0.66, 'rgba(18, 9, 4, 0.52)');
      waterVFade.addColorStop(0.92, 'rgba(24, 12, 6, 0.42)');
      waterVFade.addColorStop(1, 'rgba(255, 214, 148, 0.25)');
      ctx.fillStyle = waterVFade;
      ctx.fillRect(0, horizonY, width, shoreY - horizonY + 6);

      // 3. Animated shimmering water ripples catching Gargantua's backlight
      const parallaxX = -px * 8;
      for (let i = 0; i < ripples.length; i++) {
        const r = ripples[i];
        const y = horizonY + 1 + r.depth * (waterBandH - 3);
        const drift = Math.sin(t * r.speed + r.phase) * (6 + r.depth * 14);
        const shimmer = 0.62 + 0.38 * Math.sin(t * (r.speed * 1.45) + r.phase * 1.7);

        const rxCenter = r.xCenter * width + drift + parallaxX * (0.4 + r.depth * 0.6);
        const rw = r.widthFrac * width;

        // Intensity peaks under Gargantua's golden reflection column and dims gently on far right
        const distFromLight = Math.abs(rxCenter - lightCenterX) / (width * 0.62);
        const lightMask = Math.max(0.14, Math.exp(-distFromLight * distFromLight * 1.55));

        if (r.isDark) {
          ctx.fillStyle = `rgba(18, 9, 4, ${(r.alpha * 0.72 * (0.65 + r.depth * 0.5)).toFixed(3)})`;
          ctx.fillRect(rxCenter - rw * 0.5, y, rw, r.thickness * 1.15);
        } else {
          const a = r.alpha * shimmer * lightMask * (1.0 - r.depth * 0.28);
          if (a < 0.015) continue;
          const grad = ctx.createLinearGradient(rxCenter - rw * 0.5, y, rxCenter + rw * 0.5, y);
          grad.addColorStop(0, 'rgba(255, 224, 162, 0)');
          grad.addColorStop(0.28, `rgba(255, 226, 172, ${(a * 0.85).toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(255, 244, 214, ${Math.min(0.95, a * 1.25).toFixed(3)})`);
          grad.addColorStop(0.72, `rgba(255, 220, 158, ${(a * 0.85).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 224, 162, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(rxCenter - rw * 0.5, y, rw, r.thickness);
        }
      }

      // Subtle continuous horizontal sheen bands near the horizon line for serene lake feel
      for (let b = 0; b < 5; b++) {
        const y = horizonY + 2 + b * (waterBandH * 0.055);
        const waveAlpha = (0.28 - b * 0.045) * (0.85 + 0.15 * Math.sin(t * 0.9 + b * 1.4));
        const bandGrad = ctx.createLinearGradient(0, y, width, y);
        bandGrad.addColorStop(0, `rgba(245, 192, 118, ${(waveAlpha * 0.45).toFixed(3)})`);
        bandGrad.addColorStop(0.34, `rgba(255, 242, 208, ${waveAlpha.toFixed(3)})`);
        bandGrad.addColorStop(0.55, `rgba(255, 224, 166, ${(waveAlpha * 0.82).toFixed(3)})`);
        bandGrad.addColorStop(0.78, `rgba(165, 96, 44, ${(waveAlpha * 0.28).toFixed(3)})`);
        bandGrad.addColorStop(1, 'rgba(30, 16, 8, 0)');
        ctx.fillStyle = bandGrad;
        ctx.fillRect(0, y, width, 1.4);
      }

      // 4. Crisp backlit horizon waterline highlight
      const horizonLineGrad = ctx.createLinearGradient(0, horizonY, width, horizonY);
      horizonLineGrad.addColorStop(0, 'rgba(235, 174, 102, 0.35)');
      horizonLineGrad.addColorStop(0.36, 'rgba(255, 244, 214, 0.82)');
      horizonLineGrad.addColorStop(0.56, 'rgba(255, 226, 172, 0.62)');
      horizonLineGrad.addColorStop(0.82, 'rgba(130, 74, 34, 0.25)');
      horizonLineGrad.addColorStop(1, 'rgba(32, 16, 8, 0.08)');
      ctx.fillStyle = horizonLineGrad;
      ctx.fillRect(0, horizonY, width, 1.8);

      ctx.restore();

      // 5. Luminous golden shoreline/bank strip right behind the truck tires & grass edge
      const bankGrad = ctx.createLinearGradient(0, shoreY - 7, 0, shoreY + 14);
      bankGrad.addColorStop(0, 'rgba(255, 224, 168, 0)');
      bankGrad.addColorStop(0.38, 'rgba(255, 224, 166, 0.56)');
      bankGrad.addColorStop(0.55, 'rgba(218, 146, 76, 0.34)');
      bankGrad.addColorStop(0.75, 'rgba(22, 12, 7, 0.92)');
      bankGrad.addColorStop(1, '#090504');
      ctx.fillStyle = bankGrad;
      ctx.fillRect(0, shoreY - 7, width, 22);

      // Extra bright specular shore reflection right beneath the truck & center-left light path
      const shoreSpot = ctx.createRadialGradient(
        width * (quality.isPortrait ? 0.45 : 0.48) - px * 12,
        shoreY - 2,
        10,
        width * (quality.isPortrait ? 0.45 : 0.48) - px * 12,
        shoreY - 2,
        width * 0.32
      );
      shoreSpot.addColorStop(0, 'rgba(255, 240, 204, 0.62)');
      shoreSpot.addColorStop(0.45, 'rgba(246, 186, 108, 0.28)');
      shoreSpot.addColorStop(1, 'rgba(246, 186, 108, 0)');
      ctx.fillStyle = shoreSpot;
      ctx.fillRect(0, shoreY - 10, width, 18);

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [pointerRef, quality.isPortrait, quality.prefersReducedMotion, quality.tier]);

  return <canvas ref={canvasRef} className="horizon-water-canvas" aria-hidden="true" />;
}
