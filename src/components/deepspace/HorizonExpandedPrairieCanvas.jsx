import { useEffect, useRef } from 'react';
import { SHORE_FROM_BOTTOM, WATER_BAND_FRAC, WATER_BAND_MIN_PX, PARALLAX_SHORE_Y } from '../horizon/horizonLayout';

// Exact calibrated prairie palettes matching HorizonGrassCanvas.jsx
const STEM_PALETTE = [
  '#030201',
  '#060302',
  '#0b0503',
  '#120904',
  '#190c05',
  '#221107',
  '#2c1609',
  '#381c0c',
  '#46240f',
  '#562e14',
];

const OLIVE_STEM_PALETTE = [
  '#040302',
  '#090603',
  '#100b05',
  '#191107',
  '#25190b',
  '#32230f',
];

const TIP_PALETTE = [
  'rgba(186, 88, 22, 0.38)',
  'rgba(222, 118, 32, 0.54)',
  'rgba(246, 152, 44, 0.70)',
  'rgba(255, 188, 68, 0.82)',
  'rgba(255, 218, 114, 0.90)',
  'rgba(255, 242, 180, 0.97)',
];

function smoothstep01(t) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

/**
 * Additive full-width expanded prairie & solid soil canvas (paired with
 * HorizonExpandedWaterCanvas which renders the matching WebGL 3D lake).
 *
 * Key anti-ghosting & solidity guarantees:
 *  - ZERO draw cost when zoom === 0 or Solo Gargantua hides the Earth.
 *  - Immediately 100% solid opaque soil across 100vw from shoreY down past 100vh
 *    the instant zoom begins (z > 0.0005), eliminating any ground transparency.
 *  - Suppresses expanded grass blades/plumes inside the scaled central
 *    `.horizon-earth-inner` shoreline footprint so the original grass NEVER shows
 *    doubled or ghosted blades behind it. Only flanks and the lower foreground
 *    extension render expanded blades.
 */
export default function HorizonExpandedPrairieCanvas({ pointerRef, quality, deepSpaceRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const isLowTier = quality.tier === 'mobile';
    const isCompact = quality.isPortrait || quality.isMobileViewport;
    const reducedMotion = quality.prefersReducedMotion;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let topOffset = 0;
    let layers = [];
    let plumes = [];
    let motes = [];
    let wasVisible = false;

    const stemBuckets = STEM_PALETTE.map(() => []);
    const oliveBuckets = OLIVE_STEM_PALETTE.map(() => []);
    const tipBuckets = TIP_PALETTE.map(() => []);

    const buildExpandedField = () => {
      let seed = 481927;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      const densityScale = Math.max(0.75, Math.min(1.42, width / 1440));
      const baseCounts = isLowTier
        ? [540, 580, 540, 340]
        : [1080, 1140, 1060, 660];

      const specs = [
        {
          count: Math.round(baseCounts[0] * densityScale),
          yMin: -0.005,
          yMax: 0.19,
          hMin: 0.055,
          hMax: 0.125,
          lineWidth: 0.95,
          tipWidth: 0.68,
          parallax: 10,
          flexMin: 0.45,
          flexMax: 0.85,
          rimBoost: 1.30,
        },
        {
          count: Math.round(baseCounts[1] * densityScale),
          yMin: 0.14,
          yMax: 0.50,
          hMin: 0.085,
          hMax: 0.195,
          lineWidth: 1.28,
          tipWidth: 0.86,
          parallax: 17,
          flexMin: 0.58,
          flexMax: 1.06,
          rimBoost: 1.12,
        },
        {
          count: Math.round(baseCounts[2] * densityScale),
          yMin: 0.42,
          yMax: 0.84,
          hMin: 0.12,
          hMax: 0.25,
          lineWidth: 1.72,
          tipWidth: 1.04,
          parallax: 26,
          flexMin: 0.72,
          flexMax: 1.24,
          rimBoost: 0.94,
        },
        {
          count: Math.round(baseCounts[3] * densityScale),
          yMin: 0.72,
          yMax: 1.12,
          hMin: 0.16,
          hMax: 0.34,
          lineWidth: 2.38,
          tipWidth: 1.22,
          parallax: 38,
          flexMin: 0.85,
          flexMax: 1.38,
          rimBoost: 0.78,
        },
      ];

      layers = specs.map((spec) => {
        const blades = [];
        for (let i = 0; i < spec.count; i++) {
          const uniformX = (i + rand() * 0.94) / spec.count;
          const clump = Math.sin(uniformX * 54.0) * 0.0042 + (rand() - 0.5) * 0.0075;
          const baseXNorm = -0.06 + (uniformX + clump) * 1.12;
          const depthRow = spec.yMin + rand() * (spec.yMax - spec.yMin);
          const hVar = rand() < 0.16 ? 1.28 : rand() < 0.20 ? 0.74 : 1.0;

          blades.push({
            baseXNorm,
            depthRow,
            heightFrac: (spec.hMin + rand() * (spec.hMax - spec.hMin)) * hVar,
            lean: (rand() - 0.40) * 0.62,
            curve: (rand() - 0.5) * 0.42,
            phase: rand() * Math.PI * 2,
            freq: 1.35 + rand() * 2.1,
            flex: spec.flexMin + rand() * (spec.flexMax - spec.flexMin),
            warmTint: rand(),
            isOlive: rand() < 0.26,
          });
        }
        blades.sort((a, b) => a.depthRow - b.depthRow);
        return { ...spec, blades };
      });

      plumes = [];
      const plumeCount = Math.round((isLowTier ? 42 : 88) * densityScale);
      for (let i = 0; i < plumeCount; i++) {
        const depthRow = 0.08 + Math.pow(rand(), 0.85) * 0.88;
        plumes.push({
          baseXNorm: -0.04 + rand() * 1.08,
          depthRow,
          heightFrac: (0.14 + depthRow * 0.16) * (0.85 + rand() * 0.40),
          lean: (rand() - 0.38) * 0.54,
          phase: rand() * Math.PI * 2,
          freq: 1.05 + rand() * 0.9,
          flex: 0.92 + rand() * 0.52,
          plumeLen: 6.5 + depthRow * 9.5 + rand() * 5,
          plumeW: 1.3 + depthRow * 1.3 + rand() * 0.8,
          parallax: 14 + depthRow * 24,
        });
      }
      plumes.sort((a, b) => a.depthRow - b.depthRow);

      motes = [];
      const moteCount = isLowTier ? 16 : 32;
      for (let i = 0; i < moteCount; i++) {
        motes.push({
          xNorm: rand(),
          yFrac: -0.25 + rand() * 1.15,
          radius: 0.85 + rand() * 1.65,
          driftX: 0.008 + rand() * 0.017,
          bobAmp: 4 + rand() * 9,
          phase: rand() * Math.PI * 2,
          twinkleFreq: 0.8 + rand() * 1.7,
          parallax: 18 + rand() * 26,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, isLowTier ? 1.4 : 1.55);
      topOffset = Math.floor(height * 0.55);
      const slice = height - topOffset;
      canvas.style.top = `${topOffset}px`;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${slice}px`;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.ceil(slice * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, -topOffset * dpr);
      buildExpandedField();
    };

    let resizeTimer;
    const deferResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 110);
    };
    resize();
    window.addEventListener('resize', deferResize);

    let rafId = 0;
    const startTime = performance.now();

    const draw = (now) => {
      const ds = deepSpaceRef?.current;
      const z = ds?.zoom ?? 0;
      const solo = ds?.solo ?? 0;

      if (z <= 0.0005 || solo >= 0.996) {
        if (wasVisible) {
          ctx.clearRect(0, topOffset, width, height - topOffset);
          canvas.style.opacity = '0';
          wasVisible = false;
        }
        rafId = requestAnimationFrame(draw);
        return;
      }

      if (!wasVisible || canvas.style.opacity !== '1') {
        canvas.style.opacity = '1';
        wasVisible = true;
      }

      const zEase = smoothstep01(z);
      const t = reducedMotion ? 0 : (now - startTime) * 0.001;
      const px = pointerRef?.current?.x || 0;
      const py = pointerRef?.current?.y || 0;
      const panX = ds?.panX || 0;
      const panY = ds?.panY || 0;

      // Exact transform math matching .horizon-earth-inner (transform-origin: 60% 67.3%)
      const minScale = isCompact ? 0.70 : 0.66;
      const earthScale = 1.0 - (1.0 - minScale) * zEase;
      const horizonShiftVh = (isCompact ? 1.8 : 2.2) * zEase - panY * 3.8 * zEase;
      const shiftVw = (isCompact ? -0.8 : -2.2) * zEase - panX * 5.0 * zEase;

      const originX = width * 0.60;
      const originY = height * 0.673;
      const txPx = width * (shiftVw * 0.01);
      const tyPx = height * (horizonShiftVh * 0.01);

      // Exact screen-space bounds of the scaled central .horizon-earth-inner layer
      const innerLeft = originX + (0 - originX) * earthScale + txPx;
      const innerRight = originX + (width - originX) * earthScale + txPx;
      const innerBottom = originY + (height - originY) * earthScale + tyPx;

      // Tight inner occlusion zone matching the opaque portion of .horizon-earth-inner
      // (with a tiny inset so flanks blend cleanly with zero gap AND zero doubled grass!)
      const sidePad = width * 0.055 * earthScale;
      const occLeft = innerLeft + sidePad;
      const occRight = innerRight - sidePad;
      const occBottom = innerBottom - 18;

      const baseHorizonFrac = 1 - SHORE_FROM_BOTTOM - WATER_BAND_FRAC;
      const baseWaterH = Math.max(height * WATER_BAND_FRAC, WATER_BAND_MIN_PX);
      const scaledHorizonY =
        height * (baseHorizonFrac + horizonShiftVh * 0.01) + py * PARALLAX_SHORE_Y * earthScale;
      const shoreY = scaledHorizonY + baseWaterH * earthScale;
      const fieldH = Math.max(60, height - shoreY + 18);

      ctx.clearRect(0, topOffset, width, height - topOffset);

      const lightCenterX = width * (isCompact ? 0.44 : 0.43) - (px * 12 + panX * 38 * zEase);

      // --- 1. 100% SOLID OPAQUE DARK RURAL SOIL BASE ACROSS ENTIRE 100VW ---
      // (Water above shoreY is rendered by the real WebGL HorizonExpandedWaterCanvas!)
      const soilGrad = ctx.createLinearGradient(0, shoreY, 0, height);
      soilGrad.addColorStop(0, '#140904');
      soilGrad.addColorStop(0.16, '#0c0502');
      soilGrad.addColorStop(0.54, '#070301');
      soilGrad.addColorStop(1, '#030101');
      ctx.fillStyle = soilGrad;
      ctx.fillRect(0, shoreY, width, fieldH + 12);

      // Warm grazing horizon bounce across the upper meadow soil
      const soilBounce = ctx.createRadialGradient(
        lightCenterX,
        shoreY + fieldH * 0.04,
        12,
        lightCenterX,
        shoreY + fieldH * 0.14,
        width * 0.58
      );
      soilBounce.addColorStop(0, 'rgba(236, 148, 54, 0.22)');
      soilBounce.addColorStop(0.45, 'rgba(146, 70, 18, 0.085)');
      soilBounce.addColorStop(1, 'rgba(8, 3, 2, 0)');
      ctx.fillStyle = soilBounce;
      ctx.fillRect(0, shoreY, width, fieldH);

      // Subtle golden wet shoreline rim on the left/right flanks only (center is drawn by inner canvas)
      const rimGrad = ctx.createLinearGradient(0, shoreY, width, shoreY);
      rimGrad.addColorStop(0, 'rgba(150, 72, 20, 0.14)');
      rimGrad.addColorStop(0.28, 'rgba(244, 168, 66, 0.44)');
      rimGrad.addColorStop(0.44, 'rgba(255, 222, 134, 0.64)');
      rimGrad.addColorStop(0.72, 'rgba(204, 112, 36, 0.30)');
      rimGrad.addColorStop(1, 'rgba(98, 42, 12, 0.10)');
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, shoreY + 1);
      ctx.lineTo(width, shoreY + 1);
      ctx.stroke();

      // --- 2. 4-LOD SWAYING BACKLIT PRAIRIE GRASS (STRICTLY OUTSIDE INNER OCCLUSION ZONE) ---
      // Prevents any doubled/ghosted grass blades from showing behind the original central grass!
      ctx.lineCap = 'round';
      const maxStemIdx = STEM_PALETTE.length - 1;
      const maxOliveIdx = OLIVE_STEM_PALETTE.length - 1;
      const maxTipIdx = TIP_PALETTE.length - 1;

      for (let l = 0; l < layers.length; l++) {
        const layer = layers[l];
        const parallaxX = -(px * layer.parallax + panX * layer.parallax * 1.45 * zEase);
        const parallaxY = -py * (layer.parallax * 0.14);
        const blades = layer.blades;

        for (let k = 0; k < stemBuckets.length; k++) stemBuckets[k].length = 0;
        for (let k = 0; k < oliveBuckets.length; k++) oliveBuckets[k].length = 0;
        for (let k = 0; k < tipBuckets.length; k++) tipBuckets[k].length = 0;

        for (let i = 0; i < blades.length; i++) {
          const b = blades[i];
          const bx = b.baseXNorm * width + parallaxX;
          if (bx < -32 || bx > width + 32) continue;

          const by = shoreY + 2 + b.depthRow * fieldH + parallaxY;

          // Skip blades covered by the original central HorizonGrassCanvas so there is zero ghosting!
          if (bx > occLeft && bx < occRight && by < occBottom) continue;

          const bh = Math.max(8, b.heightFrac * fieldH);

          const wave1 = Math.sin(b.baseXNorm * 7.8 - t * 1.65 + b.depthRow * 2.5) * 0.62;
          const wave2 = Math.sin(b.baseXNorm * 16.5 - t * 2.75 + 1.4 - b.depthRow * 3.4) * 0.28;
          const flutter = Math.sin(t * b.freq + b.phase) * 0.20;
          const gustEnvelope = 0.62 + 0.38 * Math.sin(b.baseXNorm * 3.2 - t * 0.72);

          const windAngle = (0.14 + (wave1 + wave2) * gustEnvelope + flutter) * b.flex;
          const totalBendX = (b.lean + windAngle * 0.56) * bh;
          const tipDrop = Math.min(bh * 0.28, Math.abs(totalBendX) * 0.25);

          const tx = bx + totalBendX;
          const ty = by - bh + tipDrop;
          const cx = bx + totalBendX * (0.36 + b.curve * 0.3);
          const cy = by - bh * 0.55;

          const rowFrac = Math.max(0, Math.min(1, b.depthRow));
          const distToGlow = Math.abs(bx - lightCenterX) / (width * 0.72);
          const sunFactor = Math.max(0.14, Math.exp(-distToGlow * distToGlow * 1.25));
          const shadowPatch = 0.66 + 0.34 * Math.sin(b.baseXNorm * 20.0 + rowFrac * 9.0);
          const shimmer = 0.80 + 0.20 * Math.max(0, wave1);
          const depthDarken = 1.0 - rowFrac * 0.52;

          const lit = Math.min(1, sunFactor * depthDarken * layer.rimBoost * shimmer * shadowPatch);

          const stemLit = lit * 0.74;
          if (b.isOlive) {
            const oIdx = Math.max(0, Math.min(maxOliveIdx, Math.floor(stemLit * maxOliveIdx + 0.16)));
            oliveBuckets[oIdx].push(bx, by, cx, cy, tx, ty);
          } else {
            const sIdx = Math.max(0, Math.min(maxStemIdx, Math.floor(stemLit * maxStemIdx + 0.20)));
            stemBuckets[sIdx].push(bx, by, cx, cy, tx, ty);
          }

          if (lit > 0.22) {
            const u = 0.52;
            const invU = 1 - u;
            const mx = invU * invU * bx + 2 * invU * u * cx + u * u * tx;
            const my = invU * invU * by + 2 * invU * u * cy + u * u * ty;
            const scx = invU * cx + u * tx;
            const scy = invU * cy + u * ty;

            const tipNorm = Math.min(1, (lit - 0.18) * (1.16 + b.warmTint * 0.28));
            const tipIdx = Math.max(0, Math.min(maxTipIdx, Math.floor(tipNorm * maxTipIdx)));
            tipBuckets[tipIdx].push(mx, my, scx, scy, tx, ty);
          }
        }

        ctx.lineWidth = layer.lineWidth;
        for (let k = 0; k < stemBuckets.length; k++) {
          const pts = stemBuckets[k];
          if (pts.length === 0) continue;
          ctx.strokeStyle = STEM_PALETTE[k];
          ctx.beginPath();
          for (let j = 0; j < pts.length; j += 6) {
            ctx.moveTo(pts[j], pts[j + 1]);
            ctx.quadraticCurveTo(pts[j + 2], pts[j + 3], pts[j + 4], pts[j + 5]);
          }
          ctx.stroke();
        }
        for (let k = 0; k < oliveBuckets.length; k++) {
          const pts = oliveBuckets[k];
          if (pts.length === 0) continue;
          ctx.strokeStyle = OLIVE_STEM_PALETTE[k];
          ctx.beginPath();
          for (let j = 0; j < pts.length; j += 6) {
            ctx.moveTo(pts[j], pts[j + 1]);
            ctx.quadraticCurveTo(pts[j + 2], pts[j + 3], pts[j + 4], pts[j + 5]);
          }
          ctx.stroke();
        }

        ctx.lineWidth = layer.tipWidth;
        for (let k = 0; k < tipBuckets.length; k++) {
          const pts = tipBuckets[k];
          if (pts.length === 0) continue;
          ctx.strokeStyle = TIP_PALETTE[k];
          ctx.beginPath();
          for (let j = 0; j < pts.length; j += 6) {
            ctx.moveTo(pts[j], pts[j + 1]);
            ctx.quadraticCurveTo(pts[j + 2], pts[j + 3], pts[j + 4], pts[j + 5]);
          }
          ctx.stroke();
        }
      }

      // --- 3. WILD GOLDEN-RIMMED SEED PLUMES (FLANKS & LOWER FOREGROUND ONLY) ---
      for (let i = 0; i < plumes.length; i++) {
        const sp = plumes[i];
        const bx = sp.baseXNorm * width - (px * sp.parallax + panX * sp.parallax * 1.3 * zEase);
        if (bx < -25 || bx > width + 25) continue;
        const by = shoreY + 3 + sp.depthRow * fieldH - py * (sp.parallax * 0.14);
        if (bx > occLeft && bx < occRight && by < occBottom) continue;

        const bh = Math.max(16, sp.heightFrac * fieldH);

        const wave1 = Math.sin(sp.baseXNorm * 7.4 - t * 1.55 + sp.depthRow * 2.4) * 0.65;
        const wave2 = Math.sin(sp.baseXNorm * 14.8 - t * 2.45 + 1.2) * 0.24;
        const flutter = Math.sin(t * sp.freq + sp.phase) * 0.16;
        const wind = (0.16 + (wave1 + wave2) * 0.78 + flutter) * sp.flex;

        const bendX = (sp.lean + wind * 0.64) * bh;
        const tx = bx + bendX;
        const ty = by - bh + Math.min(bh * 0.30, Math.abs(bendX) * 0.28);
        const cx = bx + bendX * 0.38;
        const cy = by - bh * 0.58;

        const distToGlow = Math.abs(bx - lightCenterX) / (width * 0.72);
        const lit = Math.max(0.14, Math.exp(-distToGlow * distToGlow * 1.25)) * (1 - sp.depthRow * 0.38);

        ctx.strokeStyle = lit > 0.38 ? 'rgba(56, 27, 10, 0.92)' : 'rgba(11, 5, 2, 0.96)';
        ctx.lineWidth = 0.85 + sp.depthRow * 0.5;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(cx, cy, tx, ty);
        ctx.stroke();

        const angle = Math.atan2(ty - cy, tx - cx) + Math.PI * 0.5;
        ctx.save();
        ctx.translate(tx, ty);
        ctx.rotate(angle);
        ctx.fillStyle = lit > 0.36 ? 'rgba(40, 18, 6, 0.96)' : 'rgba(10, 4, 2, 0.98)';
        ctx.beginPath();
        ctx.ellipse(0, 0, sp.plumeW, sp.plumeLen * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();

        if (lit > 0.22) {
          ctx.strokeStyle = `rgba(255, 216, 118, ${Math.min(0.94, (lit - 0.12) * 1.22).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.6, sp.plumeW * 0.46);
          ctx.beginPath();
          ctx.ellipse(
            -sp.plumeW * 0.18,
            -sp.plumeLen * 0.05,
            sp.plumeW * 0.98,
            sp.plumeLen * 0.48,
            0,
            -Math.PI * 0.9,
            Math.PI * 0.15
          );
          ctx.stroke();
        }
        ctx.restore();
      }

      // --- 4. DRIFTING GOLDEN BACKLIT POLLEN / DUST MOTES (FLANKS & FOREGROUND) ---
      if (!reducedMotion) {
        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          const mx = (((m.xNorm + t * m.driftX) % 1.08) - 0.04) * width - px * m.parallax;
          const my = shoreY + m.yFrac * fieldH + Math.sin(t * 0.7 + m.phase) * m.bobAmp - py * 5;
          if (my < scaledHorizonY - 20 || my > height - 4) continue;
          if (mx > occLeft && mx < occRight && my < occBottom) continue;

          const distGlow = Math.abs(mx - lightCenterX) / (width * 0.68);
          const envGlow = Math.max(0.18, Math.exp(-distGlow * distGlow * 1.05));
          const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * m.twinkleFreq + m.phase));
          const alpha = envGlow * twinkle * 0.38;
          if (alpha < 0.03) continue;

          const mg = ctx.createRadialGradient(mx, my, 0, mx, my, m.radius * 2.5);
          mg.addColorStop(0, `rgba(255, 232, 168, ${alpha.toFixed(3)})`);
          mg.addColorStop(0.45, `rgba(248, 168, 66, ${(alpha * 0.45).toFixed(3)})`);
          mg.addColorStop(1, 'rgba(220, 120, 32, 0)');
          ctx.fillStyle = mg;
          ctx.beginPath();
          ctx.arc(mx, my, m.radius * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', deferResize);
    };
  }, [deepSpaceRef, pointerRef, quality.isMobileViewport, quality.isPortrait, quality.prefersReducedMotion, quality.tier]);

  return <canvas ref={canvasRef} className="horizon-expanded-prairie" aria-hidden="true" />;
}
