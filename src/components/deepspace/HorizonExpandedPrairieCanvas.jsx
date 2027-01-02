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
 * Additive full-width expanded prairie & backlit horizon canvas.
 *
 * Activates seamlessly as the camera zooms out (0% overhead when zoom === 0 or
 * when Solo Gargantua mode hides the Earth), rendering thousands of real swaying
 * backlit grass blades, wild seed plumes, warm shoreline water reflections, and
 * textured soil across 100% of the viewport width and down to the bottom edge.
 * Eliminates dark empty margins around the scaled central farmhouse/prairie.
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
        ? [520, 560, 520, 320]
        : [1060, 1120, 1040, 620];

      const specs = [
        {
          count: Math.round(baseCounts[0] * densityScale),
          yMin: -0.01,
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
      topOffset = Math.floor(height * 0.58);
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

      // Zero per-frame draw cost when at original default view or hidden in solo mode
      if (z <= 0.004 || solo >= 0.996) {
        if (wasVisible) {
          ctx.clearRect(0, topOffset, width, height - topOffset);
          canvas.style.opacity = '0';
          wasVisible = false;
        }
        rafId = requestAnimationFrame(draw);
        return;
      }

      const zEase = smoothstep01(z);
      const revealAlpha = smoothstep01((zEase - 0.015) / 0.24);
      canvas.style.opacity = revealAlpha.toFixed(4);
      wasVisible = true;

      const t = reducedMotion ? 0 : (now - startTime) * 0.001;
      const px = pointerRef?.current?.x || 0;
      const py = pointerRef?.current?.y || 0;
      const panX = ds?.panX || 0;
      const panY = ds?.panY || 0;

      // Match the exact dynamic horizonY and shoreY of the scaled central Earth stage
      const minScale = isCompact ? 0.70 : 0.66;
      const earthScale = 1.0 - (1.0 - minScale) * zEase;
      const horizonShiftVh = (isCompact ? 1.8 : 2.2) * zEase - panY * 3.8 * zEase;

      const baseHorizonFrac = 1 - SHORE_FROM_BOTTOM - WATER_BAND_FRAC;
      const horizonY =
        height * (baseHorizonFrac + horizonShiftVh * 0.01) + py * PARALLAX_SHORE_Y * earthScale;
      const waterH = Math.max(height * WATER_BAND_FRAC, WATER_BAND_MIN_PX) * earthScale;
      const shoreY = horizonY + waterH;
      const fieldH = Math.max(60, height - shoreY + 14);

      ctx.clearRect(0, topOffset, width, height - topOffset);

      // Backlight horizontal anchor synchronized with Gargantua's bright left-center beaming wing
      const lightCenterX = width * (isCompact ? 0.44 : 0.43) - (px * 12 + panX * 38 * zEase);

      // --- 1. CONTINUOUS SHIMMERING BACKLIT LAKE WATER STRIP ACROSS FULL 100VW ---
      const waterGrad = ctx.createLinearGradient(0, horizonY - 2, 0, shoreY + 4);
      waterGrad.addColorStop(0, 'rgba(32, 14, 5, 0)');
      waterGrad.addColorStop(0.14, 'rgba(72, 31, 10, 0.86)');
      waterGrad.addColorStop(0.42, 'rgba(42, 18, 6, 0.96)');
      waterGrad.addColorStop(0.84, 'rgba(18, 8, 3, 0.99)');
      waterGrad.addColorStop(1, 'rgba(10, 4, 2, 1)');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, horizonY - 2, width, waterH + 6);

      // Warm golden Gargantua reflection sheen spanning smoothly across the horizon water
      const waterGlow = ctx.createRadialGradient(
        lightCenterX,
        horizonY + waterH * 0.12,
        10,
        lightCenterX,
        horizonY + waterH * 0.35,
        width * 0.56
      );
      waterGlow.addColorStop(0, 'rgba(255, 204, 112, 0.58)');
      waterGlow.addColorStop(0.28, 'rgba(224, 124, 34, 0.34)');
      waterGlow.addColorStop(0.62, 'rgba(108, 44, 12, 0.14)');
      waterGlow.addColorStop(1, 'rgba(10, 4, 2, 0)');
      ctx.fillStyle = waterGlow;
      ctx.fillRect(0, horizonY, width, waterH + 2);

      // Delicate animated horizontal specular water ripples along left/right flanks
      ctx.lineWidth = 1.0;
      const rippleRows = isLowTier ? 10 : 18;
      for (let r = 0; r < rippleRows; r++) {
        const v = (r + 0.5) / rippleRows;
        const ry = horizonY + v * waterH;
        const alpha = (0.06 + 0.14 * (1 - v)) * (0.65 + 0.35 * Math.sin(t * 1.4 + r * 2.1));
        const spanW = width * (0.28 + 0.36 * (1 - v * 0.5));
        const drift = Math.sin(t * (0.8 + v * 0.9) + r * 1.7) * 18;
        const rg = ctx.createLinearGradient(
          lightCenterX - spanW + drift,
          ry,
          lightCenterX + spanW + drift,
          ry
        );
        rg.addColorStop(0, 'rgba(220, 124, 38, 0)');
        rg.addColorStop(0.42, `rgba(255, 198, 102, ${(alpha * 0.85).toFixed(3)})`);
        rg.addColorStop(0.58, `rgba(255, 218, 136, ${alpha.toFixed(3)})`);
        rg.addColorStop(1, 'rgba(180, 88, 24, 0)');
        ctx.strokeStyle = rg;
        ctx.beginPath();
        ctx.moveTo(lightCenterX - spanW + drift, ry);
        ctx.lineTo(lightCenterX + spanW + drift, ry);
        ctx.stroke();
      }

      // --- 2. RICH DARK RURAL SOIL BASE & GOLDEN SHORELINE BANK RIM ---
      const soilGrad = ctx.createLinearGradient(0, shoreY, 0, height);
      soilGrad.addColorStop(0, '#140904');
      soilGrad.addColorStop(0.18, '#0c0502');
      soilGrad.addColorStop(0.55, '#070301');
      soilGrad.addColorStop(1, '#030101');
      ctx.fillStyle = soilGrad;
      ctx.fillRect(0, shoreY - 1, width, fieldH + 4);

      // Warm grazing horizon bounce across the upper meadow soil
      const soilBounce = ctx.createRadialGradient(
        lightCenterX,
        shoreY + fieldH * 0.04,
        12,
        lightCenterX,
        shoreY + fieldH * 0.14,
        width * 0.58
      );
      soilBounce.addColorStop(0, 'rgba(236, 148, 54, 0.20)');
      soilBounce.addColorStop(0.45, 'rgba(146, 70, 18, 0.08)');
      soilBounce.addColorStop(1, 'rgba(8, 3, 2, 0)');
      ctx.fillStyle = soilBounce;
      ctx.fillRect(0, shoreY, width, fieldH);

      // Crisp golden shoreline rim line
      const rimGrad = ctx.createLinearGradient(0, shoreY, width, shoreY);
      rimGrad.addColorStop(0, 'rgba(140, 68, 18, 0.10)');
      rimGrad.addColorStop(0.28, 'rgba(240, 162, 62, 0.42)');
      rimGrad.addColorStop(0.45, 'rgba(255, 218, 128, 0.62)');
      rimGrad.addColorStop(0.72, 'rgba(196, 108, 34, 0.28)');
      rimGrad.addColorStop(1, 'rgba(90, 40, 12, 0.08)');
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, shoreY + 1);
      ctx.lineTo(width, shoreY + 1);
      ctx.stroke();

      // --- 3. 4-LOD SWAYING BACKLIT PRAIRIE GRASS ACROSS ENTIRE 100VW x FIELDH ---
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
          // Broad golden Gargantua backlight illuminating the entire wide meadow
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

      // --- 4. WILD GOLDEN-RIMMED SEED PLUMES ACROSS THE EXPANDED MEADOW ---
      for (let i = 0; i < plumes.length; i++) {
        const sp = plumes[i];
        const bx = sp.baseXNorm * width - (px * sp.parallax + panX * sp.parallax * 1.3 * zEase);
        if (bx < -25 || bx > width + 25) continue;
        const by = shoreY + 3 + sp.depthRow * fieldH - py * (sp.parallax * 0.14);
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

      // --- 5. DRIFTING GOLDEN BACKLIT POLLEN / DUST MOTES ---
      if (!reducedMotion) {
        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          const mx = (((m.xNorm + t * m.driftX) % 1.08) - 0.04) * width - px * m.parallax;
          const my = shoreY + m.yFrac * fieldH + Math.sin(t * 0.7 + m.phase) * m.bobAmp - py * 5;
          if (my < horizonY || my > height - 4) continue;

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
