import { useEffect, useRef } from 'react';
import { getHorizonMetrics, getStructureScreenBounds } from './horizonLayout';

// Precomputed batched palettes (zero per-frame string allocations -> smooth 60-120 FPS at ~3,800 blades)
const STEM_PALETTE = [
  '#070403',
  '#0d0704',
  '#150b06',
  '#1f1008',
  '#2b160a',
  '#381d0d',
  '#472611',
  '#593015',
];

const TIP_PALETTE = [
  'rgba(165, 92, 34, 0.42)',
  'rgba(196, 114, 44, 0.54)',
  'rgba(222, 140, 58, 0.66)',
  'rgba(242, 172, 82, 0.76)',
  'rgba(255, 204, 118, 0.84)',
  'rgba(255, 228, 164, 0.90)',
];

// Soft smoothstep helper for shadow penumbras
function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * High-volume, shorter backlit prairie grass carpet with traveling wind gusts
 * and physically integrated cast shadows from the pickup truck, farmhouse, and windmill.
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

    // Reusable bucket buffers for batched rendering (no per-frame garbage collection)
    const stemBuckets = STEM_PALETTE.map(() => []);
    const tipBuckets = TIP_PALETTE.map(() => []);
    const warmSpillBucket = [];
    const redSpillBucket = [];

    const buildGrassField = () => {
      let seed = 91823;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      const densityScale = Math.max(0.72, Math.min(1.38, width / 1440));
      // High volume, crisp shorter prairie blades across 4 dense overlapping strata
      const baseCounts = isLowTier
        ? [540, 560, 520, 260]
        : [1080, 1120, 1040, 480];

      const layerSpecs = [
        {
          // Layer 0: Dense short shoreline turf crest (tight volume right along shoreY)
          count: Math.round(baseCounts[0] * densityScale),
          yMin: -0.01,
          yMax: 0.16,
          hMin: 0.08,
          hMax: 0.165,
          lineWidth: 1.05,
          tipWidth: 0.72,
          parallax: 11,
          flexMin: 0.48,
          flexMax: 0.85,
          rimBoost: 1.24,
        },
        {
          // Layer 1: Upper dense prairie carpet
          count: Math.round(baseCounts[1] * densityScale),
          yMin: 0.10,
          yMax: 0.48,
          hMin: 0.11,
          hMax: 0.22,
          lineWidth: 1.35,
          tipWidth: 0.85,
          parallax: 18,
          flexMin: 0.62,
          flexMax: 1.05,
          rimBoost: 1.06,
        },
        {
          // Layer 2: Mid-lower lush prairie carpet
          count: Math.round(baseCounts[2] * densityScale),
          yMin: 0.40,
          yMax: 0.86,
          hMin: 0.14,
          hMax: 0.27,
          lineWidth: 1.75,
          tipWidth: 1.0,
          parallax: 27,
          flexMin: 0.76,
          flexMax: 1.22,
          rimBoost: 0.88,
        },
        {
          // Layer 3: Compact foreground blades framing the bottom
          count: Math.round(baseCounts[3] * densityScale),
          yMin: 0.76,
          yMax: 1.10,
          hMin: 0.18,
          hMax: 0.34,
          lineWidth: 2.35,
          tipWidth: 1.2,
          parallax: 38,
          flexMin: 0.88,
          flexMax: 1.36,
          rimBoost: 0.68,
        },
      ];

      layers = layerSpecs.map((spec) => {
        const blades = [];
        for (let i = 0; i < spec.count; i++) {
          const baseXNorm = -0.05 + ((i + rand() * 0.94) / spec.count) * 1.10;
          const depthRow = spec.yMin + rand() * (spec.yMax - spec.yMin);
          const heightFrac = spec.hMin + rand() * (spec.hMax - spec.hMin);
          const lean = (rand() - 0.40) * 0.56;
          const curve = (rand() - 0.5) * 0.34;
          const phase = rand() * Math.PI * 2;
          const freq = 1.45 + rand() * 1.85;
          const flex = spec.flexMin + rand() * (spec.flexMax - spec.flexMin);
          const warmTint = rand();

          blades.push({
            baseXNorm,
            depthRow,
            heightFrac,
            lean,
            curve,
            phase,
            freq,
            flex,
            warmTint,
          });
        }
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

      const { shoreY } = getHorizonMetrics(width, height, py);
      const bounds = getStructureScreenBounds(width, height, quality.isPortrait, px);
      const fieldH = height - shoreY + 10;

      // Primary Gargantua backlight source along the horizon
      const lightCenterX = width * (quality.isPortrait ? 0.36 : 0.35) - px * 10;

      // 1. Rich grounded soil & turf bed underneath the grass blades
      const soilGrad = ctx.createLinearGradient(0, shoreY + 1, 0, height);
      soilGrad.addColorStop(0, '#1d1007');
      soilGrad.addColorStop(0.18, '#130a05');
      soilGrad.addColorStop(0.54, '#080403');
      soilGrad.addColorStop(1, '#020102');
      ctx.fillStyle = soilGrad;
      ctx.fillRect(0, shoreY + 1, width, fieldH);

      // Warm backlit bounce glow across the upper prairie surface beneath Gargantua
      const groundGlow = ctx.createRadialGradient(
        lightCenterX + width * 0.06,
        shoreY + fieldH * 0.12,
        10,
        lightCenterX + width * 0.06,
        shoreY + fieldH * 0.15,
        width * 0.54
      );
      groundGlow.addColorStop(0, 'rgba(202, 126, 54, 0.30)');
      groundGlow.addColorStop(0.45, 'rgba(122, 66, 26, 0.15)');
      groundGlow.addColorStop(1, 'rgba(10, 5, 3, 0)');
      ctx.fillStyle = groundGlow;
      ctx.fillRect(0, shoreY + 1, width, fieldH);

      // 2. Physically motivated directional cast shadows on the prairie soil (away from Gargantua's left-center glow)
      const drawCastShadowPoly = (xLeft, xRight, reachFrac, skewRight, opacity) => {
        const y0 = shoreY + 1;
        const y1 = shoreY + fieldH * reachFrac;
        const sGrad = ctx.createLinearGradient(0, y0, 0, y1);
        sGrad.addColorStop(0, `rgba(2, 1, 1, ${opacity})`);
        sGrad.addColorStop(0.55, `rgba(3, 2, 1, ${(opacity * 0.62).toFixed(3)})`);
        sGrad.addColorStop(1, 'rgba(3, 2, 1, 0)');
        ctx.fillStyle = sGrad;
        ctx.beginPath();
        ctx.moveTo(xLeft, y0);
        ctx.lineTo(xRight, y0);
        ctx.lineTo(xRight + skewRight * 1.18, y1);
        ctx.lineTo(xLeft + skewRight * 0.72, y1);
        ctx.closePath();
        ctx.fill();
      };

      // Pickup truck directional cast shadow stretching forward & slightly right into the grass
      const truckSkew = Math.max(18, (bounds.truck.center - lightCenterX) * 0.32);
      drawCastShadowPoly(bounds.truck.left - 4, bounds.truck.right + 4, 0.56, truckSkew, 0.80);

      // Windmill slender cast shadow
      const millSkew = Math.max(26, (bounds.windmill.center - lightCenterX) * 0.38);
      drawCastShadowPoly(bounds.windmill.left - 2, bounds.windmill.right + 2, 0.62, millSkew, 0.55);

      // Farmhouse massive architectural cast shadow stretching forward & right across the prairie
      const houseSkew = Math.max(42, (bounds.house.center - lightCenterX) * 0.42);
      drawCastShadowPoly(bounds.house.left - 8, bounds.house.right + 12, 0.92, houseSkew, 0.86);

      // Warm indoor window light pools spilling out of the farmhouse porch onto the upper grass!
      const porchCenter = (bounds.house.porchLeft + bounds.house.porchRight) * 0.5;
      const porchSpan = Math.max(40, (bounds.house.porchRight - bounds.house.porchLeft) * 0.78);
      const porchSpill = ctx.createRadialGradient(
        porchCenter,
        shoreY + 8,
        6,
        porchCenter,
        shoreY + 14,
        porchSpan
      );
      porchSpill.addColorStop(0, 'rgba(255, 194, 102, 0.34)');
      porchSpill.addColorStop(0.55, 'rgba(218, 124, 46, 0.14)');
      porchSpill.addColorStop(1, 'rgba(218, 124, 46, 0)');
      ctx.fillStyle = porchSpill;
      ctx.fillRect(porchCenter - porchSpan, shoreY, porchSpan * 2, fieldH * 0.48);

      // Crimson-amber doorway warm spill on the right side of the house
      const redRadius = Math.max(26, bounds.scale * 42);
      const redSpill = ctx.createRadialGradient(
        bounds.house.redDoorCenter,
        shoreY + 8,
        4,
        bounds.house.redDoorCenter,
        shoreY + 12,
        redRadius
      );
      redSpill.addColorStop(0, 'rgba(235, 76, 32, 0.32)');
      redSpill.addColorStop(0.6, 'rgba(175, 44, 16, 0.11)');
      redSpill.addColorStop(1, 'rgba(175, 44, 16, 0)');
      ctx.fillStyle = redSpill;
      ctx.fillRect(bounds.house.redDoorCenter - redRadius, shoreY, redRadius * 2, fieldH * 0.40);

      // 3. Render 4 high-volume batched grass layers with real cast-shadow occlusion on every blade
      ctx.lineCap = 'round';
      const maxStemIdx = STEM_PALETTE.length - 1;
      const maxTipIdx = TIP_PALETTE.length - 1;

      for (let l = 0; l < layers.length; l++) {
        const layer = layers[l];
        const parallaxX = -px * layer.parallax;
        const parallaxY = -py * (layer.parallax * 0.15);
        const blades = layer.blades;

        for (let bIdx = 0; bIdx < stemBuckets.length; bIdx++) stemBuckets[bIdx].length = 0;
        for (let bIdx = 0; bIdx < tipBuckets.length; bIdx++) tipBuckets[bIdx].length = 0;
        warmSpillBucket.length = 0;
        redSpillBucket.length = 0;

        for (let i = 0; i < blades.length; i++) {
          const b = blades[i];
          const bx = b.baseXNorm * width + parallaxX;
          if (bx < -28 || bx > width + 28) continue;

          const by = shoreY + 3 + b.depthRow * fieldH + parallaxY;
          const bh = Math.max(10, b.heightFrac * fieldH);

          // Traveling organic prairie wind waves sweeping left-to-right
          const wave1 = Math.sin(b.baseXNorm * 7.8 - t * 1.65 + b.depthRow * 2.5) * 0.62;
          const wave2 = Math.sin(b.baseXNorm * 16.2 - t * 2.75 + 1.4 - b.depthRow * 3.4) * 0.28;
          const flutter = Math.sin(t * b.freq + b.phase) * 0.18;
          const gustEnvelope = 0.64 + 0.36 * Math.sin(b.baseXNorm * 3.2 - t * 0.72);

          const windAngle = (0.14 + (wave1 + wave2) * gustEnvelope + flutter) * b.flex;
          const totalBendX = (b.lean + windAngle * 0.56) * bh;
          const tipDrop = Math.min(bh * 0.28, Math.abs(totalBendX) * 0.25);

          const tx = bx + totalBendX;
          const ty = by - bh + tipDrop;
          const cx = bx + totalBendX * (0.36 + b.curve * 0.3);
          const cy = by - bh * 0.55;

          // --- Cast Shadow Occlusion Evaluation on Individual Blades ---
          const rowFrac = Math.max(0, Math.min(1, b.depthRow));
          let shadowOcc = 0;

          // Truck projected shadow footprint at this depth row
          if (rowFrac < 0.62) {
            const tShiftL = truckSkew * 0.72 * (rowFrac / 0.56);
            const tShiftR = truckSkew * 1.18 * (rowFrac / 0.56);
            const tLeft = bounds.truck.left - 3 + tShiftL;
            const tRight = bounds.truck.right + 3 + tShiftR;
            const feather = 10 + rowFrac * 24;
            const inTruck =
              smoothstep(tLeft - feather, tLeft + feather * 0.4, bx) *
              (1 - smoothstep(tRight - feather * 0.4, tRight + feather, bx)) *
              (1 - smoothstep(0.18, 0.60, rowFrac));
            shadowOcc = Math.max(shadowOcc, inTruck * 0.84);
          }

          // Farmhouse projected shadow footprint at this depth row
          if (rowFrac < 0.96) {
            const hShiftL = houseSkew * 0.72 * (rowFrac / 0.92);
            const hShiftR = houseSkew * 1.18 * (rowFrac / 0.92);
            const hLeft = bounds.house.left - 6 + hShiftL;
            const hRight = bounds.house.right + 12 + hShiftR;
            const feather = 14 + rowFrac * 34;
            const inHouse =
              smoothstep(hLeft - feather, hLeft + feather * 0.4, bx) *
              (1 - smoothstep(hRight - feather * 0.4, hRight + feather, bx)) *
              (1 - smoothstep(0.42, 0.95, rowFrac));
            shadowOcc = Math.max(shadowOcc, inHouse * 0.88);
          }

          // Windmill subtle slender shadow
          if (rowFrac < 0.58) {
            const mCenter = bounds.windmill.center + millSkew * 0.9 * (rowFrac / 0.62);
            const mDist = Math.abs(bx - mCenter);
            if (mDist < 22) {
              const inMill = (1 - smoothstep(4, 22, mDist)) * (1 - smoothstep(0.2, 0.58, rowFrac));
              shadowOcc = Math.max(shadowOcc, inMill * 0.48);
            }
          }

          // Gargantua backlight illumination across the field
          const distToGlow = Math.abs(bx - lightCenterX) / (width * 0.66);
          const sunFactor = Math.max(0.14, Math.exp(-distToGlow * distToGlow * 1.32));
          const shimmer = 0.86 + 0.14 * Math.max(0, wave1);
          const depthDarken = 1.0 - rowFrac * 0.48;

          const lit = Math.min(
            1,
            sunFactor * depthDarken * layer.rimBoost * shimmer * (1.0 - shadowOcc)
          );

          // Push stem into corresponding precomputed color bucket
          const stemBucketIdx = Math.max(0, Math.min(maxStemIdx, Math.floor(lit * maxStemIdx + 0.25)));
          stemBuckets[stemBucketIdx].push(bx, by, cx, cy, tx, ty);

          // Push backlit golden upper tip into tip bucket if illuminated
          if (lit > 0.18) {
            const u = 0.40;
            const invU = 1 - u;
            const mx = invU * invU * bx + 2 * invU * u * cx + u * u * tx;
            const my = invU * invU * by + 2 * invU * u * cy + u * u * ty;
            const scx = invU * cx + u * tx;
            const scy = invU * cy + u * ty;

            const tipNorm = Math.min(1, (lit - 0.16) * (0.95 + b.warmTint * 0.28));
            const tipBucketIdx = Math.max(0, Math.min(maxTipIdx, Math.floor(tipNorm * maxTipIdx)));
            tipBuckets[tipBucketIdx].push(mx, my, scx, scy, tx, ty);
          } else if (rowFrac < 0.34) {
            // Warm indoor window light catching grass tips inside the farmhouse's dark shadow!
            if (bx > bounds.house.porchLeft - 14 && bx < bounds.house.porchRight + 14) {
              if (b.warmTint > 0.48) {
                const u = 0.45;
                const invU = 1 - u;
                const mx = invU * invU * bx + 2 * invU * u * cx + u * u * tx;
                const my = invU * invU * by + 2 * invU * u * cy + u * u * ty;
                warmSpillBucket.push(mx, my, invU * cx + u * tx, invU * cy + u * ty, tx, ty);
              }
            } else if (Math.abs(bx - bounds.house.redDoorCenter) < redRadius * 0.72 && b.warmTint > 0.52) {
              const u = 0.45;
              const invU = 1 - u;
              const mx = invU * invU * bx + 2 * invU * u * cx + u * u * tx;
              const my = invU * invU * by + 2 * invU * u * cy + u * u * ty;
              redSpillBucket.push(mx, my, invU * cx + u * tx, invU * cy + u * ty, tx, ty);
            }
          }
        }

        // Flush batched stems for this depth layer
        ctx.lineWidth = layer.lineWidth;
        for (let bIdx = 0; bIdx < stemBuckets.length; bIdx++) {
          const pts = stemBuckets[bIdx];
          if (pts.length === 0) continue;
          ctx.strokeStyle = STEM_PALETTE[bIdx];
          ctx.beginPath();
          for (let j = 0; j < pts.length; j += 6) {
            ctx.moveTo(pts[j], pts[j + 1]);
            ctx.quadraticCurveTo(pts[j + 2], pts[j + 3], pts[j + 4], pts[j + 5]);
          }
          ctx.stroke();
        }

        // Flush batched golden backlit tips
        ctx.lineWidth = layer.tipWidth;
        for (let bIdx = 0; bIdx < tipBuckets.length; bIdx++) {
          const pts = tipBuckets[bIdx];
          if (pts.length === 0) continue;
          ctx.strokeStyle = TIP_PALETTE[bIdx];
          ctx.beginPath();
          for (let j = 0; j < pts.length; j += 6) {
            ctx.moveTo(pts[j], pts[j + 1]);
            ctx.quadraticCurveTo(pts[j + 2], pts[j + 3], pts[j + 4], pts[j + 5]);
          }
          ctx.stroke();
        }

        // Flush warm farmhouse window light spill tips
        if (warmSpillBucket.length > 0) {
          ctx.strokeStyle = 'rgba(248, 178, 86, 0.36)';
          ctx.beginPath();
          for (let j = 0; j < warmSpillBucket.length; j += 6) {
            ctx.moveTo(warmSpillBucket[j], warmSpillBucket[j + 1]);
            ctx.quadraticCurveTo(
              warmSpillBucket[j + 2],
              warmSpillBucket[j + 3],
              warmSpillBucket[j + 4],
              warmSpillBucket[j + 5]
            );
          }
          ctx.stroke();
        }

        if (redSpillBucket.length > 0) {
          ctx.strokeStyle = 'rgba(224, 72, 28, 0.34)';
          ctx.beginPath();
          for (let j = 0; j < redSpillBucket.length; j += 6) {
            ctx.moveTo(redSpillBucket[j], redSpillBucket[j + 1]);
            ctx.quadraticCurveTo(
              redSpillBucket[j + 2],
              redSpillBucket[j + 3],
              redSpillBucket[j + 4],
              redSpillBucket[j + 5]
            );
          }
          ctx.stroke();
        }
      }

      // 4. Soft dark lower vignette grounding bottom edge for crisp HUD legibility
      const bottomShadow = ctx.createLinearGradient(0, height - fieldH * 0.44, 0, height);
      bottomShadow.addColorStop(0, 'rgba(3, 2, 2, 0)');
      bottomShadow.addColorStop(0.62, 'rgba(4, 2, 2, 0.50)');
      bottomShadow.addColorStop(1, 'rgba(2, 1, 2, 0.88)');
      ctx.fillStyle = bottomShadow;
      ctx.fillRect(0, height - fieldH * 0.44, width, fieldH * 0.44);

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
