import { useEffect, useRef } from 'react';

/**
 * Dense, multi-layered backlit prairie grass field with organic traveling wind gusts.
 * Sits in front of the shoreline, pickup tires, and farmhouse foundation so swaying golden
 * tips integrate the midground into the foreground seamlessly at 60+ FPS.
 */
export default function HorizonGrassCanvas({ pointerRef, quality }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const isLowTier = quality.tier === 'mobile';
    const reducedMotion = quality.prefersReducedMotion;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let layers = [];

    const buildGrassField = () => {
      let seed = 42071;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      const densityScale = Math.max(0.7, Math.min(1.35, width / 1440));
      const baseCounts = isLowTier
        ? [320, 420, 140]
        : [580, 760, 220];

      // 3 depth layers:
      // 0 = back shoreline crest (dense fine backlit tips right along the shore edge)
      // 1 = mid prairie field (rows from shore down to bottom catching traveling wind gusts)
      // 2 = foreground tall blades (deeper shadow with sunlit golden rim tips & stronger parallax)
      const layerSpecs = [
        {
          count: Math.round(baseCounts[0] * densityScale),
          yMin: 0.0,
          yMax: 0.24,
          hMin: 0.14,
          hMax: 0.30,
          wMin: 0.85,
          wMax: 1.55,
          parallax: 14,
          flexMin: 0.55,
          flexMax: 0.95,
          rimBoost: 1.15,
        },
        {
          count: Math.round(baseCounts[1] * densityScale),
          yMin: 0.16,
          yMax: 0.92,
          hMin: 0.22,
          hMax: 0.44,
          wMin: 1.15,
          wMax: 2.2,
          parallax: 26,
          flexMin: 0.75,
          flexMax: 1.25,
          rimBoost: 0.95,
        },
        {
          count: Math.round(baseCounts[2] * densityScale),
          yMin: 0.68,
          yMax: 1.14,
          hMin: 0.34,
          hMax: 0.64,
          wMin: 1.85,
          wMax: 3.3,
          parallax: 44,
          flexMin: 0.95,
          flexMax: 1.55,
          rimBoost: 0.72,
        },
      ];

      layers = layerSpecs.map((spec, layerIdx) => {
        const blades = [];
        for (let i = 0; i < spec.count; i++) {
          // Evenly jittered horizontal distribution extending past viewport edges for parallax
          const baseXNorm = -0.06 + ((i + rand() * 0.92) / spec.count) * 1.12;
          const depthRow = spec.yMin + Math.pow(rand(), layerIdx === 1 ? 0.9 : 1.0) * (spec.yMax - spec.yMin);
          const heightFrac = spec.hMin + rand() * (spec.hMax - spec.hMin);
          const lean = (rand() - 0.42) * 0.55; // Slight natural prairie wind drift toward right
          const curve = (rand() - 0.5) * 0.35;
          const thickness = spec.wMin + rand() * (spec.wMax - spec.wMin);
          const phase = rand() * Math.PI * 2;
          const freq = 1.4 + rand() * 1.7;
          const flex = spec.flexMin + rand() * (spec.flexMax - spec.flexMin);
          const hasSeedHead = layerIdx <= 1 && rand() < 0.14;
          const warmTint = rand();

          blades.push({
            baseXNorm,
            depthRow,
            heightFrac,
            lean,
            curve,
            thickness,
            phase,
            freq,
            flex,
            hasSeedHead,
            warmTint,
          });
        }
        // Sort back-to-front within each layer so nearer blades draw cleanly over farther ones
        blades.sort((a, b) => a.depthRow - b.depthRow);
        return { ...spec, blades };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, isLowTier ? 1.25 : 1.65);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrassField();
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

      const shoreY = height * 0.795 + py * -4;
      const fieldH = height - shoreY + 12;
      const lightCenterX = width * (quality.isPortrait ? 0.44 : 0.44) - px * 10;

      // 1. Ground bed underneath the prairie blades (deep warm earth catching golden scatter near top)
      const soilGrad = ctx.createLinearGradient(0, shoreY + 2, 0, height);
      soilGrad.addColorStop(0, '#1e1108');
      soilGrad.addColorStop(0.22, '#130b06');
      soilGrad.addColorStop(0.55, '#090503');
      soilGrad.addColorStop(1, '#030202');
      ctx.fillStyle = soilGrad;
      ctx.fillRect(0, shoreY + 3, width, fieldH);

      // Subtle warm bounce glow across the upper prairie surface beneath Gargantua
      const groundGlow = ctx.createRadialGradient(
        lightCenterX,
        shoreY + fieldH * 0.14,
        12,
        lightCenterX,
        shoreY + fieldH * 0.18,
        width * 0.56
      );
      groundGlow.addColorStop(0, 'rgba(186, 114, 48, 0.28)');
      groundGlow.addColorStop(0.45, 'rgba(116, 62, 24, 0.14)');
      groundGlow.addColorStop(1, 'rgba(12, 6, 3, 0)');
      ctx.fillStyle = groundGlow;
      ctx.fillRect(0, shoreY + 2, width, fieldH);

      // 2. Render each grass depth layer with traveling wind waves
      ctx.lineCap = 'round';

      for (let l = 0; l < layers.length; l++) {
        const layer = layers[l];
        const parallaxX = -px * layer.parallax;
        const parallaxY = -py * (layer.parallax * 0.18);
        const blades = layer.blades;

        for (let i = 0; i < blades.length; i++) {
          const b = blades[i];
          const bx = b.baseXNorm * width + parallaxX;
          if (bx < -40 || bx > width + 40) continue;

          const by = shoreY + 5 + b.depthRow * fieldH + parallaxY;
          const bh = Math.max(16, b.heightFrac * fieldH);

          // Traveling multi-octave prairie wind waves (sweeping gently left-to-right)
          const wave1 = Math.sin(b.baseXNorm * 7.2 - t * 1.55 + b.depthRow * 2.2) * 0.62;
          const wave2 = Math.sin(b.baseXNorm * 15.5 - t * 2.55 + 1.4 - b.depthRow * 3.1) * 0.28;
          const flutter = Math.sin(t * b.freq + b.phase) * 0.18;
          const gustEnvelope = 0.65 + 0.35 * Math.sin(b.baseXNorm * 3.1 - t * 0.65);

          const windAngle = (0.14 + (wave1 + wave2) * gustEnvelope + flutter) * b.flex;
          const totalBendX = (b.lean + windAngle * 0.52) * bh;
          const tipDrop = Math.min(bh * 0.28, Math.abs(totalBendX) * 0.26);

          const tx = bx + totalBendX;
          const ty = by - bh + tipDrop;
          const cx = bx + totalBendX * (0.36 + b.curve * 0.3);
          const cy = by - bh * 0.56;

          // Backlight illumination falloff based on horizontal alignment with Gargantua's glow
          const distToGlow = Math.abs(bx - lightCenterX) / (width * 0.68);
          const sunFactor = Math.max(0.16, Math.exp(-distToGlow * distToGlow * 1.35));
          // Gust shimmer: bent blades catch extra grazing gold on their upper curve
          const shimmer = 0.85 + 0.15 * Math.max(0, wave1);

          // Depth shading: roots stay deep umber/obsidian, upper blades glow warm amber-gold
          const depthDarken = 1.0 - b.depthRow * 0.48;
          const lit = Math.min(1, sunFactor * depthDarken * layer.rimBoost * shimmer);

          // Base dark silhouette stem
          const stemR = Math.round(14 + lit * 44);
          const stemG = Math.round(8 + lit * 25);
          const stemB = Math.round(5 + lit * 11);

          ctx.strokeStyle = `rgb(${stemR},${stemG},${stemB})`;
          ctx.lineWidth = b.thickness;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.quadraticCurveTo(cx, cy, tx, ty);
          ctx.stroke();

          // Warm golden-amber backlit rim along upper ~55% of sunlit blades
          if (lit > 0.20) {
            const tipAlpha = Math.min(0.86, (lit - 0.14) * (0.72 + b.warmTint * 0.34));
            const tipR = Math.round(196 + lit * 59);
            const tipG = Math.round(118 + lit * 88);
            const tipB = Math.round(44 + lit * 68);

            // Upper segment from t=0.42 to t=1.0 on the quadratic Bezier
            const u = 0.42;
            const invU = 1 - u;
            const mx = invU * invU * bx + 2 * invU * u * cx + u * u * tx;
            const my = invU * invU * by + 2 * invU * u * cy + u * u * ty;
            // Sub-control point for [u, 1] portion of quadratic Bezier
            const scx = invU * cx + u * tx;
            const scy = invU * cy + u * ty;

            ctx.strokeStyle = `rgba(${tipR},${tipG},${tipB},${tipAlpha.toFixed(3)})`;
            ctx.lineWidth = Math.max(0.65, b.thickness * 0.56);
            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.quadraticCurveTo(scx, scy, tx, ty);
            ctx.stroke();

            // Delicate sunlit grass seed head / wheat tip glinting on select tall blades
            if (b.hasSeedHead && lit > 0.34) {
              ctx.fillStyle = `rgba(255, 224, 166, ${(tipAlpha * 0.72).toFixed(3)})`;
              ctx.beginPath();
              ctx.ellipse(tx, ty, b.thickness * 0.75, b.thickness * 1.9, windAngle * 0.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // 3. Soft dark lower vignette grounding the bottom edge so subtle HUD remains legible
      const bottomShadow = ctx.createLinearGradient(0, height - fieldH * 0.42, 0, height);
      bottomShadow.addColorStop(0, 'rgba(3, 2, 2, 0)');
      bottomShadow.addColorStop(0.65, 'rgba(4, 2, 2, 0.46)');
      bottomShadow.addColorStop(1, 'rgba(2, 1, 2, 0.84)');
      ctx.fillStyle = bottomShadow;
      ctx.fillRect(0, height - fieldH * 0.42, width, fieldH * 0.42);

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

  return <canvas ref={canvasRef} className="horizon-grass-canvas" aria-hidden="true" />;
}
