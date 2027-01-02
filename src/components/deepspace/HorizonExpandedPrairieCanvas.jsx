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
 * Additive full-width expanded lake & backlit prairie canvas.
 *
 * Key guarantees:
 *  - ZERO cost when zoom === 0 or Solo Gargantua hides the Earth.
 *  - Immediately 100% opaque ground/water backing the instant zoom begins (z > 0.0005),
 *    eliminating any momentary ground transparency during the first tap of zoom out.
 *  - Expands the visible lake water surface dramatically across 100% width with
 *    perspective-foreshortened wave swells, broken golden specular glints, subtle
 *    wet shoreline rim, and warm multi-arch Gargantua reflections.
 *  - Renders thousands of swaying golden-backlit prairie grass blades and seed plumes
 *    all the way to the left, right, and bottom edges of the viewport.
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
    let waveRows = [];
    let wasVisible = false;

    const stemBuckets = STEM_PALETTE.map(() => []);
    const oliveBuckets = OLIVE_STEM_PALETTE.map(() => []);
    const tipBuckets = TIP_PALETTE.map(() => []);

    const buildExpandedWorld = () => {
      let seed = 481927;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      const densityScale = Math.max(0.75, Math.min(1.42, width / 1440));

      // --- Precompute deterministic perspective wavelets & broken glint segments ---
      waveRows = [];
      const rowCount = isLowTier ? 26 : 44;
      for (let r = 0; r < rowCount; r++) {
        // Quadratic perspective spacing: tightly packed near horizon, bolder near shore
        const u = (r + 0.5) / rowCount;
        const v = Math.pow(u, 1.55);
        const segCount = isLowTier ? 4 + Math.floor((1 - v) * 3) : 6 + Math.floor((1 - v) * 5);
        const segments = [];
        for (let s = 0; s < segCount; s++) {
          segments.push({
            xNorm: rand() * 1.18 - 0.09,
            lenFrac: (0.045 + rand() * 0.14) * (0.65 + 0.65 * (1 - v)),
            speed: (0.012 + rand() * 0.022) * (rand() < 0.5 ? 1 : -1) * (0.45 + 0.75 * v),
            phase: rand() * Math.PI * 2,
            freq: 0.9 + rand() * 1.4,
            sparkle: rand() > 0.76 ? 1.45 : 1.0,
          });
        }
        waveRows.push({
          v,
          swellAmp: 0.6 + v * 2.2,
          swellFreq: 1.0 + rand() * 0.8,
          phase: rand() * Math.PI * 2,
          darkAlpha: 0.14 + v * 0.24,
          segments,
        });
      }

      // --- 4-LOD swaying prairie grass strata ---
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
      // Start higher (50%) so expanded lake water never clips even when panning vertically
      topOffset = Math.floor(height * 0.50);
      const slice = height - topOffset;
      canvas.style.top = `${topOffset}px`;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${slice}px`;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.ceil(slice * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, -topOffset * dpr);
      buildExpandedWorld();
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
      if (z <= 0.0005 || solo >= 0.996) {
        if (wasVisible) {
          ctx.clearRect(0, topOffset, width, height - topOffset);
          canvas.style.opacity = '0';
          wasVisible = false;
        }
        rafId = requestAnimationFrame(draw);
        return;
      }

      // Immediately opaque behind .horizon-earth-inner so the ground NEVER turns
      // transparent during the first tap of zoom out!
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

      // Exact horizon/shoreline math matching .horizon-earth-inner (transform-origin: 60% 67.3%)
      const minScale = isCompact ? 0.70 : 0.66;
      const earthScale = 1.0 - (1.0 - minScale) * zEase;
      const horizonShiftVh = (isCompact ? 1.8 : 2.2) * zEase - panY * 3.8 * zEase;

      const baseHorizonFrac = 1 - SHORE_FROM_BOTTOM - WATER_BAND_FRAC;
      const baseWaterH = Math.max(height * WATER_BAND_FRAC, WATER_BAND_MIN_PX);

      // Scaled shoreline stays locked pixel-for-pixel beneath the farmhouse/pickup/windmill
      const scaledHorizonY =
        height * (baseHorizonFrac + horizonShiftVh * 0.01) + py * PARALLAX_SHORE_Y * earthScale;
      const shoreY = scaledHorizonY + baseWaterH * earthScale;

      // Expand the lake band upward as you zoom out so MUCH more water is visibly rendered
      // (instead of shrinking down to 0.66x height, the lake opens up across the entire horizon!)
      const extraWaterLift = baseWaterH * (isCompact ? 0.44 : 0.56) * zEase;
      const horizonY = Math.max(topOffset + 4, scaledHorizonY - extraWaterLift);
      const waterH = Math.max(40, shoreY - horizonY);
      const fieldH = Math.max(60, height - shoreY + 18);

      ctx.clearRect(0, topOffset, width, height - topOffset);

      // Backlight horizontal anchors synchronized with Gargantua's beaming wing & lower arch
      const lightCenterX = width * (isCompact ? 0.44 : 0.43) - (px * 12 + panX * 38 * zEase);
      const archCenterX = width * (isCompact ? 0.52 : 0.54) - (px * 10 + panX * 32 * zEase);
      const rightArchX = width * 0.72 - (px * 8 + panX * 26 * zEase);

      // --- 1. EXPANSIVE, DEEP, PERSPECTIVE-RENDERED LAKE WATER ACROSS 100% WIDTH ---
      // Soft atmospheric horizon mist edge seamlessly meeting the sky
      const waterGrad = ctx.createLinearGradient(0, horizonY - 4, 0, shoreY + 6);
      waterGrad.addColorStop(0, 'rgba(34, 15, 5, 0)');
      waterGrad.addColorStop(0.08, 'rgba(58, 25, 8, 0.88)');
      waterGrad.addColorStop(0.24, 'rgba(46, 19, 6, 0.97)');
      waterGrad.addColorStop(0.56, 'rgba(24, 10, 4, 0.99)');
      waterGrad.addColorStop(0.86, 'rgba(13, 6, 2, 1)');
      waterGrad.addColorStop(1, '#090402');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, horizonY - 4, width, waterH + 10);

      // Primary blazing golden Gargantua light-path cone across the expanded lake
      const mainCone = ctx.createRadialGradient(
        lightCenterX,
        horizonY + waterH * 0.08,
        12,
        lightCenterX,
        horizonY + waterH * 0.42,
        width * 0.58
      );
      mainCone.addColorStop(0, 'rgba(255, 214, 128, 0.64)');
      mainCone.addColorStop(0.20, 'rgba(232, 138, 42, 0.42)');
      mainCone.addColorStop(0.48, 'rgba(148, 66, 18, 0.20)');
      mainCone.addColorStop(0.78, 'rgba(64, 26, 8, 0.08)');
      mainCone.addColorStop(1, 'rgba(10, 4, 2, 0)');
      ctx.fillStyle = mainCone;
      ctx.fillRect(0, horizonY, width, waterH + 4);

      // Broad lower golden arch reflection wash across center water
      const archWash = ctx.createRadialGradient(
        archCenterX,
        horizonY + waterH * 0.14,
        14,
        archCenterX,
        horizonY + waterH * 0.48,
        width * 0.46
      );
      archWash.addColorStop(0, 'rgba(245, 162, 68, 0.28)');
      archWash.addColorStop(0.48, 'rgba(154, 72, 20, 0.12)');
      archWash.addColorStop(1, 'rgba(10, 4, 2, 0)');
      ctx.fillStyle = archWash;
      ctx.fillRect(0, horizonY, width, waterH + 4);

      // Subtle warm copper-bronze reflection flanking the right side
      const rightWash = ctx.createRadialGradient(
        rightArchX,
        horizonY + waterH * 0.16,
        10,
        rightArchX,
        horizonY + waterH * 0.42,
        width * 0.30
      );
      rightWash.addColorStop(0, 'rgba(196, 98, 30, 0.18)');
      rightWash.addColorStop(0.55, 'rgba(92, 36, 10, 0.07)');
      rightWash.addColorStop(1, 'rgba(10, 4, 2, 0)');
      ctx.fillStyle = rightWash;
      ctx.fillRect(0, horizonY, width, waterH + 4);

      // Perspective-foreshortened dark wave troughs + organic broken golden specular glints
      for (let r = 0; r < waveRows.length; r++) {
        const row = waveRows[r];
        const v = row.v;
        const ry = horizonY + 2 + v * (waterH - 3);

        // Subtle dark trough shadow band separating swells for real 3D depth
        const troughH = 1.0 + v * 2.8;
        ctx.fillStyle = `rgba(3, 1, 1, ${(row.darkAlpha * (0.45 + 0.55 * (1 - Math.abs(v - 0.5)))).toFixed(3)})`;
        ctx.fillRect(0, ry - troughH * 0.5, width, troughH);

        // Broken glowing wave-crest highlights driven by Gargantua's horizontal light envelope
        const baseLw = 0.75 + v * 1.95;
        ctx.lineWidth = baseLw;
        const segs = row.segments;
        for (let s = 0; s < segs.length; s++) {
          const seg = segs[s];
          const xNorm = ((seg.xNorm + t * seg.speed + 1.2) % 1.2) - 0.1;
          const cx = xNorm * width;
          const halfLen = seg.lenFrac * width * 0.5;
          const x0 = cx - halfLen;
          const x1 = cx + halfLen;
          if (x1 < -10 || x0 > width + 10) continue;

          // Distance-based illumination from both main beaming wing & secondary arch
          const dMain = (cx - lightCenterX) / (width * 0.34);
          const dArch = (cx - archCenterX) / (width * 0.48);
          const dRight = (cx - rightArchX) / (width * 0.28);
          const env =
            Math.exp(-dMain * dMain) * 0.92 +
            Math.exp(-dArch * dArch) * 0.42 +
            Math.exp(-dRight * dRight) * 0.22;

          const shimmer = 0.55 + 0.45 * Math.sin(t * seg.freq + seg.phase);
          const alpha = Math.min(0.88, (0.045 + env * 0.28) * shimmer * seg.sparkle * (0.42 + 0.58 * (1 - v * 0.45)));
          if (alpha < 0.025) continue;

          const yWobble = Math.sin(t * row.swellFreq + row.phase + s * 1.9) * row.swellAmp * 0.35;
          const g = ctx.createLinearGradient(x0, ry + yWobble, x1, ry + yWobble);
          const rCol = env > 0.75 ? 255 : env > 0.35 ? 242 : 196;
          const gCol = env > 0.75 ? 220 : env > 0.35 ? 168 : 104;
          const bCol = env > 0.75 ? 138 : env > 0.35 ? 74 : 36;
          g.addColorStop(0, `rgba(${rCol}, ${gCol}, ${bCol}, 0)`);
          g.addColorStop(0.5, `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha.toFixed(3)})`);
          g.addColorStop(1, `rgba(${rCol}, ${gCol}, ${bCol}, 0)`);

          ctx.strokeStyle = g;
          ctx.beginPath();
          ctx.moveTo(x0, ry + yWobble);
          ctx.quadraticCurveTo(cx, ry - yWobble * 1.15, x1, ry + yWobble);
          ctx.stroke();
        }
      }

      // Luminous golden horizon waterline skimming right across 100% width
      const hzLineGrad = ctx.createLinearGradient(0, horizonY, width, horizonY);
      hzLineGrad.addColorStop(0, 'rgba(130, 58, 16, 0.08)');
      hzLineGrad.addColorStop(0.22, 'rgba(226, 134, 42, 0.34)');
      hzLineGrad.addColorStop(0.43, 'rgba(255, 214, 128, 0.56)');
      hzLineGrad.addColorStop(0.68, 'rgba(218, 120, 34, 0.30)');
      hzLineGrad.addColorStop(1, 'rgba(110, 48, 14, 0.06)');
      ctx.strokeStyle = hzLineGrad;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(0, horizonY + 1);
      ctx.lineTo(width, horizonY + 1);
      ctx.stroke();

      // Subtle golden wet shoreline lap right along shoreY before the grass roots
      const wetRimGrad = ctx.createLinearGradient(0, shoreY, width, shoreY);
      wetRimGrad.addColorStop(0, 'rgba(150, 72, 20, 0.14)');
      wetRimGrad.addColorStop(0.28, 'rgba(244, 168, 66, 0.48)');
      wetRimGrad.addColorStop(0.44, 'rgba(255, 222, 134, 0.72)');
      wetRimGrad.addColorStop(0.72, 'rgba(204, 112, 36, 0.34)');
      wetRimGrad.addColorStop(1, 'rgba(98, 42, 12, 0.10)');
      ctx.strokeStyle = wetRimGrad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, shoreY);
      ctx.lineTo(width, shoreY);
      ctx.stroke();

      // --- 2. 100% SOLID OPAQUE DARK RURAL SOIL BASE (zero transparency leaks!) ---
      const soilGrad = ctx.createLinearGradient(0, shoreY, 0, height);
      soilGrad.addColorStop(0, '#140904');
      soilGrad.addColorStop(0.16, '#0c0502');
      soilGrad.addColorStop(0.54, '#070301');
      soilGrad.addColorStop(1, '#030101');
      ctx.fillStyle = soilGrad;
      ctx.fillRect(0, shoreY, width, fieldH + 10);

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
