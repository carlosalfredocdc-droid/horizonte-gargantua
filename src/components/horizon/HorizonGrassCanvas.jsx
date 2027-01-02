import { useEffect, useRef } from 'react';
import { getHorizonMetrics, getStructureScreenBounds } from './horizonLayout';
import { bakePhotorealisticSoil } from './renderers/paintSoilSurface';

// Deep dramatic silhouette prairie stem palettes (obsidian -> dark espresso -> restrained roasted umber)
const STEM_PALETTE = [
  '#030201',
  '#060302',
  '#0a0503',
  '#100804',
  '#160b05',
  '#1e0f07',
  '#281409',
  '#331a0b',
  '#40210e',
  '#4f2a12',
];

// Deep cool-olive dry grass shadow variant
const OLIVE_STEM_PALETTE = [
  '#040302',
  '#080603',
  '#0f0a05',
  '#171007',
  '#22170a',
  '#2f200e',
];

// Crisp selective golden-amber & cream-gold backlit edge tips
const TIP_PALETTE = [
  'rgba(182, 86, 20, 0.36)',
  'rgba(218, 114, 30, 0.50)',
  'rgba(244, 148, 42, 0.66)',
  'rgba(255, 184, 64, 0.78)',
  'rgba(255, 214, 108, 0.88)',
  'rgba(255, 240, 174, 0.96)',
];

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Overhauled cinematic foreground terrain, multi-species procedural prairie vegetation,
 * physically occluded cast shadows, wild seed plumes/weeds, and drifting sunlit dust motes.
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
    let seedPlumes = [];
    let wildWeeds = [];
    let soilLayer = null;
    let dustMotes = [];
    let terrainRidge = [];

    // Preallocated batched stroke buckets (zero per-frame GC churn)
    const stemBuckets = STEM_PALETTE.map(() => []);
    const oliveBuckets = OLIVE_STEM_PALETTE.map(() => []);
    const tipBuckets = TIP_PALETTE.map(() => []);
    const warmSpillBucket = [];
    const redSpillBucket = [];

    const buildEcosystem = () => {
      let seed = 918273;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      const densityScale = Math.max(0.72, Math.min(1.38, width / 1440));

      // 1. Subtle organic micro-terrain contour points along the shoreline bank
      terrainRidge = [];
      const ridgePts = 64;
      for (let i = 0; i <= ridgePts; i++) {
        const u = i / ridgePts;
        const undulation =
          Math.sin(u * 19.0 + 0.6) * 1.4 +
          Math.sin(u * 43.0 + 2.1) * 0.75 +
          (rand() - 0.5) * 1.1;
        terrainRidge.push({ u, dy: undulation });
      }

      // Bake photorealistic 3D normal-mapped rural soil surface offscreen (zero per-frame cost)
      const { shoreY: baseShoreY } = getHorizonMetrics(width, height, 0);
      const baseFieldH = Math.max(80, height - baseShoreY + 24);
      soilLayer = bakePhotorealisticSoil({
        width,
        fieldH: baseFieldH,
        padX: 36,
        padTop: 10,
        terrainRidge,
        isPortrait: quality.isPortrait,
        isLowTier,
      });

      // 2. Four depth-LOD grass strata with organic clumping, varied thicknesses & olive/amber tones
      const baseCounts = isLowTier
        ? [540, 560, 500, 240]
        : [1080, 1140, 1020, 480];

      const layerSpecs = [
        {
          // LOD 0: Distant fine shoreline sedges & dense golden turf crest
          count: Math.round(baseCounts[0] * densityScale),
          yMin: -0.015,
          yMax: 0.16,
          hMin: 0.075,
          hMax: 0.16,
          lineWidth: 1.0,
          tipWidth: 0.68,
          parallax: 11,
          flexMin: 0.45,
          flexMax: 0.85,
          rimBoost: 1.24,
        },
        {
          // LOD 1: Upper-mid meadow grass with organic tuft clusters
          count: Math.round(baseCounts[1] * densityScale),
          yMin: 0.10,
          yMax: 0.48,
          hMin: 0.10,
          hMax: 0.23,
          lineWidth: 1.32,
          tipWidth: 0.84,
          parallax: 18,
          flexMin: 0.60,
          flexMax: 1.08,
          rimBoost: 1.08,
        },
        {
          // LOD 2: Lower-mid varied prairie grass (rich dark & warm umber mix)
          count: Math.round(baseCounts[2] * densityScale),
          yMin: 0.38,
          yMax: 0.86,
          hMin: 0.13,
          hMax: 0.28,
          lineWidth: 1.78,
          tipWidth: 1.02,
          parallax: 28,
          flexMin: 0.74,
          flexMax: 1.26,
          rimBoost: 0.88,
        },
        {
          // LOD 3: Close foreground lush blades framing bottom edge (stronger parallax)
          count: Math.round(baseCounts[3] * densityScale),
          yMin: 0.74,
          yMax: 1.12,
          hMin: 0.18,
          hMax: 0.36,
          lineWidth: 2.55,
          tipWidth: 1.25,
          parallax: 42,
          flexMin: 0.88,
          flexMax: 1.42,
          rimBoost: 0.66,
        },
      ];

      layers = layerSpecs.map((spec) => {
        const blades = [];
        for (let i = 0; i < spec.count; i++) {
          // Slight natural clumping jitter so tufts look wild rather than combed
          const uniformX = (i + rand() * 0.92) / spec.count;
          const clumpOffset = Math.sin(uniformX * 48.0) * 0.0045 + (rand() - 0.5) * 0.008;
          const baseXNorm = -0.05 + (uniformX + clumpOffset) * 1.10;

          const depthRow = spec.yMin + rand() * (spec.yMax - spec.yMin);
          // Occasional taller/shorter outlier blades within each stratum for natural variation
          const heightVar = rand() < 0.15 ? 1.26 : rand() < 0.22 ? 0.76 : 1.0;
          const heightFrac = (spec.hMin + rand() * (spec.hMax - spec.hMin)) * heightVar;
          const lean = (rand() - 0.40) * 0.62;
          const curve = (rand() - 0.5) * 0.42;
          const phase = rand() * Math.PI * 2;
          const freq = 1.35 + rand() * 2.1;
          const flex = spec.flexMin + rand() * (spec.flexMax - spec.flexMin);
          const warmTint = rand();
          const isOlive = rand() < 0.26;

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
            isOlive,
          });
        }
        blades.sort((a, b) => a.depthRow - b.depthRow);
        return { ...spec, blades };
      });

      // 3. Wild prairie wheat / foxtail seed plumes (catch intense golden backlight on fuzzy heads!)
      seedPlumes = [];
      const plumeCount = Math.round((isLowTier ? 48 : 96) * densityScale);
      for (let i = 0; i < plumeCount; i++) {
        const depthRow = 0.06 + Math.pow(rand(), 0.85) * 0.82;
        seedPlumes.push({
          baseXNorm: -0.03 + rand() * 1.06,
          depthRow,
          heightFrac: (0.16 + depthRow * 0.16) * (0.85 + rand() * 0.40),
          lean: (rand() - 0.38) * 0.55,
          phase: rand() * Math.PI * 2,
          freq: 1.05 + rand() * 0.9,
          flex: 0.95 + rand() * 0.55,
          plumeLen: 7 + depthRow * 10 + rand() * 6,
          plumeW: 1.4 + depthRow * 1.4 + rand() * 0.9,
          parallax: 14 + depthRow * 24,
        });
      }
      seedPlumes.sort((a, b) => a.depthRow - b.depthRow);

      // 4. Small wild meadow weeds, broad-leaf rosettes & delicate branched scrub stems
      wildWeeds = [];
      const weedCount = Math.round((isLowTier ? 28 : 58) * densityScale);
      for (let i = 0; i < weedCount; i++) {
        const depthRow = 0.08 + rand() * 0.86;
        const leafCount = 3 + Math.floor(rand() * 4);
        const leaves = [];
        for (let lf = 0; lf < leafCount; lf++) {
          leaves.push({
            angle: -1.1 + (lf / Math.max(1, leafCount - 1)) * 2.2 + (rand() - 0.5) * 0.35,
            len: 0.65 + rand() * 0.55,
            width: 1.4 + rand() * 1.8,
          });
        }
        wildWeeds.push({
          baseXNorm: -0.02 + rand() * 1.04,
          depthRow,
          size: (7 + depthRow * 12) * (0.8 + rand() * 0.5),
          kind: rand() < 0.52 ? 'rosette' : 'branched',
          phase: rand() * Math.PI * 2,
          freq: 1.2 + rand() * 1.1,
          parallax: 13 + depthRow * 26,
          leaves,
        });
      }
      wildWeeds.sort((a, b) => a.depthRow - b.depthRow);

      // 5. Drifting golden backlit prairie dust motes / pollen particles in the atmosphere
      dustMotes = [];
      const moteCount = isLowTier ? 18 : 36;
      for (let i = 0; i < moteCount; i++) {
        dustMotes.push({
          xNorm: rand(),
          yFrac: -0.35 + rand() * 1.15, // Floats from just above shore down across the grass
          radius: 0.85 + rand() * 1.75,
          driftX: 0.008 + rand() * 0.018,
          bobAmp: 4 + rand() * 10,
          phase: rand() * Math.PI * 2,
          twinkleFreq: 0.8 + rand() * 1.8,
          parallax: 20 + rand() * 28,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, isLowTier ? 1.6 : 1.65);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      const top = Math.floor(height * 0.60);
      const slice = height - top;
      canvas.style.top = top + 'px';
      canvas.height = Math.max(1, Math.ceil(slice * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${slice}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, -top * dpr);
      buildEcosystem();
      if (reducedMotion) rafId = requestAnimationFrame(draw);
    };

    // Avoid synchronously rebuilding the soil at every intermediate window size.
    let timer;
    const deferResize = () => {
      clearTimeout(timer);
      timer = setTimeout(resize, 110);
    };
    window.addEventListener('resize', deferResize);

    let rafId = 0;
    const startTime = performance.now();

    const draw = (now) => {
      const t = reducedMotion ? 0 : (now - startTime) * 0.001;
      const px = pointerRef?.current?.x || 0;
      const py = pointerRef?.current?.y || 0;

      ctx.clearRect(0, 0, width, height);

      const { shoreY } = getHorizonMetrics(width, height, py);
      const bounds = getStructureScreenBounds(width, height, quality.isPortrait, px);
      const fieldH = height - shoreY + 12;

      // Primary Gargantua backlight source along the horizon
      const lightCenterX = width * (quality.isPortrait ? 0.36 : 0.35) - px * 10;

      // Helper to evaluate physically cast shadow occlusion for any point (bx, rowFrac) on the prairie
      const truckSkew = Math.max(18, (bounds.truck.center - lightCenterX) * 0.32);
      const millSkew = Math.max(26, (bounds.windmill.center - lightCenterX) * 0.38);
      const houseSkew = Math.max(42, (bounds.house.center - lightCenterX) * 0.42);
      const redRadius = Math.max(26, bounds.scale * 42);

      const evalShadowOcc = (bx, rowFrac) => {
        let shadowOcc = 0;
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
          shadowOcc = Math.max(shadowOcc, inTruck * 0.85);
        }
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
          shadowOcc = Math.max(shadowOcc, inHouse * 0.90);
        }
        if (rowFrac < 0.58) {
          const mCenter = bounds.windmill.center + millSkew * 0.9 * (rowFrac / 0.62);
          const mDist = Math.abs(bx - mCenter);
          if (mDist < 22) {
            const inMill = (1 - smoothstep(4, 22, mDist)) * (1 - smoothstep(0.2, 0.58, rowFrac));
            shadowOcc = Math.max(shadowOcc, inMill * 0.50);
          }
        }
        return shadowOcc;
      };

      // --- 1. PHOTOREALISTIC 3D NORMAL-MAPPED RURAL SOIL SURFACE ---
      if (soilLayer) {
        ctx.drawImage(
          soilLayer.canvas,
          -soilLayer.padX - px * 11,
          shoreY - soilLayer.padTop,
          soilLayer.totalW,
          soilLayer.totalH
        );
      }

      // Thin crisp golden rim catching only the top crest of the organic shoreline dirt contour
      const bankRimGrad = ctx.createLinearGradient(0, shoreY, width, shoreY);
      bankRimGrad.addColorStop(0, 'rgba(160, 80, 22, 0.08)');
      bankRimGrad.addColorStop(0.36, 'rgba(255, 212, 122, 0.58)');
      bankRimGrad.addColorStop(0.56, 'rgba(225, 134, 44, 0.26)');
      bankRimGrad.addColorStop(0.80, 'rgba(80, 34, 10, 0.05)');
      bankRimGrad.addColorStop(1, 'rgba(16, 6, 2, 0)');
      ctx.strokeStyle = bankRimGrad;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      for (let i = 0; i < terrainRidge.length; i++) {
        const pt = terrainRidge[i];
        const rx = -16 + pt.u * (width + 32) - px * 11;
        const ry = shoreY + 1.5 + pt.dy;
        if (i === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.stroke();

      // Focused low-horizon grazing bounce (no uniform flood across the whole soil field)
      const groundGlow = ctx.createRadialGradient(
        lightCenterX + width * 0.03,
        shoreY + fieldH * 0.05,
        8,
        lightCenterX + width * 0.03,
        shoreY + fieldH * 0.08,
        width * 0.38
      );
      groundGlow.addColorStop(0, 'rgba(232, 146, 52, 0.13)');
      groundGlow.addColorStop(0.45, 'rgba(128, 62, 16, 0.045)');
      groundGlow.addColorStop(1, 'rgba(8, 3, 2, 0)');
      ctx.fillStyle = groundGlow;
      ctx.fillRect(0, shoreY + 1, width, fieldH);

      // --- 2. DEEP DIRECTIONAL CAST SHADOWS & INTIMATE WINDOW LIGHT POOLS ON SOIL ---
      const drawCastShadowPoly = (xLeft, xRight, reachFrac, skewRight, opacity) => {
        const y0 = shoreY + 1;
        const y1 = shoreY + fieldH * reachFrac;
        const sGrad = ctx.createLinearGradient(0, y0, 0, y1);
        sGrad.addColorStop(0, `rgba(1, 0, 0, ${opacity})`);
        sGrad.addColorStop(0.62, `rgba(2, 1, 1, ${(opacity * 0.72).toFixed(3)})`);
        sGrad.addColorStop(1, 'rgba(2, 1, 1, 0)');
        ctx.fillStyle = sGrad;
        ctx.beginPath();
        ctx.moveTo(xLeft, y0);
        ctx.lineTo(xRight, y0);
        ctx.lineTo(xRight + skewRight * 1.18, y1);
        ctx.lineTo(xLeft + skewRight * 0.72, y1);
        ctx.closePath();
        ctx.fill();
      };

      drawCastShadowPoly(bounds.truck.left - 4, bounds.truck.right + 4, 0.64, truckSkew, 0.92);
      drawCastShadowPoly(bounds.windmill.left - 2, bounds.windmill.right + 2, 0.68, millSkew, 0.72);
      drawCastShadowPoly(bounds.house.left - 8, bounds.house.right + 12, 0.96, houseSkew, 0.95);

      // Focused warm golden window light pools right in front of the farmhouse porch
      const porchCenter = (bounds.house.porchLeft + bounds.house.porchRight) * 0.5;
      const porchSpan = Math.max(36, (bounds.house.porchRight - bounds.house.porchLeft) * 0.66);
      const porchSpill = ctx.createRadialGradient(
        porchCenter,
        shoreY + 6,
        4,
        porchCenter,
        shoreY + 11,
        porchSpan
      );
      porchSpill.addColorStop(0, 'rgba(255, 192, 88, 0.34)');
      porchSpill.addColorStop(0.45, 'rgba(210, 108, 28, 0.12)');
      porchSpill.addColorStop(1, 'rgba(180, 82, 16, 0)');
      ctx.fillStyle = porchSpill;
      ctx.fillRect(porchCenter - porchSpan, shoreY, porchSpan * 2, fieldH * 0.38);

      // Focused crimson-amber hearth spill beneath right doorway
      const redSpill = ctx.createRadialGradient(
        bounds.house.redDoorCenter,
        shoreY + 6,
        3,
        bounds.house.redDoorCenter,
        shoreY + 10,
        redRadius * 0.85
      );
      redSpill.addColorStop(0, 'rgba(242, 74, 24, 0.32)');
      redSpill.addColorStop(0.55, 'rgba(168, 38, 10, 0.09)');
      redSpill.addColorStop(1, 'rgba(120, 20, 6, 0)');
      ctx.fillStyle = redSpill;
      ctx.fillRect(bounds.house.redDoorCenter - redRadius * 0.9, shoreY, redRadius * 1.8, fieldH * 0.34);

      // Helper to render wild meadow weeds / rosettes belonging to a given depth slice
      const drawWeedsInSlice = (minRow, maxRow) => {
        for (let i = 0; i < wildWeeds.length; i++) {
          const w = wildWeeds[i];
          if (w.depthRow < minRow || w.depthRow >= maxRow) continue;
          const wx = w.baseXNorm * width - px * w.parallax;
          if (wx < -30 || wx > width + 30) continue;
          const wy = shoreY + 4 + w.depthRow * fieldH - py * (w.parallax * 0.15);

          const occ = evalShadowOcc(wx, w.depthRow);
          const distToGlow = Math.abs(wx - lightCenterX) / (width * 0.56);
          const dapple = 0.62 + 0.38 * Math.sin(w.baseXNorm * 19.0 + w.depthRow * 8.0);
          const lit = Math.max(0.03, Math.exp(-distToGlow * distToGlow * 1.65)) * (1 - w.depthRow * 0.58) * (1 - occ) * dapple;

          const gust = Math.sin(w.baseXNorm * 6.8 - t * 1.5 + w.depthRow * 2.2) * 0.24;
          const sway = gust + Math.sin(t * w.freq + w.phase) * 0.08;

          const baseR = Math.round(6 + lit * 26);
          const baseG = Math.round(4 + lit * 14);
          const baseB = Math.round(2 + lit * 5);

          if (w.kind === 'rosette') {
            for (let lf = 0; lf < w.leaves.length; lf++) {
              const leaf = w.leaves[lf];
              const a = -Math.PI * 0.5 + leaf.angle * 0.65 + sway;
              const len = w.size * leaf.len;
              const ex = wx + Math.cos(a) * len;
              const ey = wy + Math.sin(a) * len;
              const cpx = wx + Math.cos(a - 0.22) * len * 0.55;
              const cpy = wy + Math.sin(a - 0.22) * len * 0.55;

              ctx.strokeStyle = `rgb(${baseR},${baseG},${baseB})`;
              ctx.lineWidth = leaf.width;
              ctx.beginPath();
              ctx.moveTo(wx, wy);
              ctx.quadraticCurveTo(cpx, cpy, ex, ey);
              ctx.stroke();

              // Crisp thin golden edge rim strictly on exposed upper leaf tips
              if (lit > 0.32) {
                ctx.strokeStyle = `rgba(255, 198, 92, ${(Math.min(0.85, (lit - 0.22) * 1.15)).toFixed(3)})`;
                ctx.lineWidth = Math.max(0.45, leaf.width * 0.28);
                ctx.beginPath();
                ctx.moveTo(cpx, cpy);
                ctx.lineTo(ex, ey);
                ctx.stroke();
              }
            }
          } else {
            const topX = wx + (sway * 14 + 2);
            const topY = wy - w.size * 1.15;
            ctx.strokeStyle = `rgb(${baseR + 3},${baseG + 1},${baseB})`;
            ctx.lineWidth = 1.0;
            ctx.beginPath();
            ctx.moveTo(wx, wy);
            ctx.quadraticCurveTo(wx + sway * 5, wy - w.size * 0.55, topX, topY);
            const midX = wx * .48 + topX * .52;
            const midY = wy * .48 + topY * .52;
            ctx.moveTo(midX, midY);
            ctx.lineTo(midX - w.size * 0.35 + sway * 5, midY - w.size * 0.32);
            ctx.moveTo(midX, midY + 1.5);
            ctx.lineTo(midX + w.size * 0.36 + sway * 5, midY - w.size * 0.26);
            ctx.stroke();

            if (lit > 0.30) {
              ctx.fillStyle = `rgba(255, 214, 118, ${(Math.min(0.82, lit * 0.95)).toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(topX, topY, 1.15, 0, Math.PI * 2);
              ctx.fill();
              ctx.beginPath();
              ctx.arc(midX - w.size * 0.35 + sway * 5, midY - w.size * 0.32, 0.95, 0, Math.PI * 2);
              ctx.fill();
              ctx.beginPath();
              ctx.arc(midX + w.size * 0.36 + sway * 5, midY - w.size * 0.26, 0.95, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      };

      // Helper to render swaying golden backlit foxtail/wheat seed plumes in a depth slice
      const drawPlumesInSlice = (minRow, maxRow) => {
        for (let i = 0; i < seedPlumes.length; i++) {
          const sp = seedPlumes[i];
          if (sp.depthRow < minRow || sp.depthRow >= maxRow) continue;
          const bx = sp.baseXNorm * width - px * sp.parallax;
          if (bx < -25 || bx > width + 25) continue;
          const by = shoreY + 4 + sp.depthRow * fieldH - py * (sp.parallax * 0.15);
          const bh = Math.max(18, sp.heightFrac * fieldH);

          const wave1 = Math.sin(sp.baseXNorm * 7.4 - t * 1.55 + sp.depthRow * 2.4) * 0.65;
          const wave2 = Math.sin(sp.baseXNorm * 14.8 - t * 2.45 + 1.2) * 0.24;
          const flutter = Math.sin(t * sp.freq + sp.phase) * 0.16;
          const wind = (0.16 + (wave1 + wave2) * 0.78 + flutter) * sp.flex;

          const bendX = (sp.lean + wind * 0.64) * bh;
          const tx = bx + bendX;
          const ty = by - bh + Math.min(bh * 0.30, Math.abs(bendX) * 0.28);
          const cx = bx + bendX * 0.38;
          const cy = by - bh * 0.58;

          const occ = evalShadowOcc(bx, sp.depthRow);
          const distToGlow = Math.abs(bx - lightCenterX) / (width * 0.56);
          const dapple = 0.68 + 0.32 * Math.sin(sp.baseXNorm * 16.0 + sp.depthRow * 6.0);
          const lit = Math.max(0.04, Math.exp(-distToGlow * distToGlow * 1.60)) * (1 - sp.depthRow * 0.44) * (1 - occ * 0.92) * dapple;

          // Dark silhouette stalk
          ctx.strokeStyle = lit > 0.42 ? 'rgba(54, 26, 9, 0.92)' : 'rgba(10, 5, 2, 0.96)';
          ctx.lineWidth = 0.85 + sp.depthRow * 0.55;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.quadraticCurveTo(cx, cy, tx, ty);
          ctx.stroke();

          // Feathery foxtail / wheat seed-head: dark core surrounded by razor-thin backlit golden fringe
          const angle = Math.atan2(ty - cy, tx - cx) + Math.PI * 0.5;
          ctx.save();
          ctx.translate(tx, ty);
          ctx.rotate(angle);

          // Dark opaque core of the seed head
          ctx.fillStyle = lit > 0.40 ? 'rgba(38, 17, 6, 0.96)' : 'rgba(9, 4, 2, 0.98)';
          ctx.beginPath();
          ctx.ellipse(0, 0, sp.plumeW, sp.plumeLen * 0.5, 0, 0, Math.PI * 2);
          ctx.fill();

          // Crisp sunlit edge only (no bloated yellow blob!)
          if (lit > 0.26) {
            ctx.strokeStyle = `rgba(255, 214, 114, ${Math.min(0.92, (lit - 0.16) * 1.18).toFixed(3)})`;
            ctx.lineWidth = Math.max(0.6, sp.plumeW * 0.46);
            ctx.beginPath();
            ctx.ellipse(-sp.plumeW * 0.18, -sp.plumeLen * 0.05, sp.plumeW * 0.98, sp.plumeLen * 0.48, 0, -Math.PI * 0.9, Math.PI * 0.15);
            ctx.stroke();
          }
          ctx.restore();
        }
      };

      // --- 3. RENDER 4 DEPTH-LOD GRASS STRATA INTERLEAVED WITH WILD WEEDS & SEED PLUMES ---
      ctx.lineCap = 'round';
      const maxStemIdx = STEM_PALETTE.length - 1;
      const maxOliveIdx = OLIVE_STEM_PALETTE.length - 1;
      const maxTipIdx = TIP_PALETTE.length - 1;
      const sliceBounds = [
        [-0.1, 0.20],
        [0.20, 0.50],
        [0.50, 0.82],
        [0.82, 1.25],
      ];

      for (let l = 0; l < layers.length; l++) {
        const layer = layers[l];
        const parallaxX = -px * layer.parallax;
        const parallaxY = -py * (layer.parallax * 0.15);
        const blades = layer.blades;

        for (let bIdx = 0; bIdx < stemBuckets.length; bIdx++) stemBuckets[bIdx].length = 0;
        for (let bIdx = 0; bIdx < oliveBuckets.length; bIdx++) oliveBuckets[bIdx].length = 0;
        for (let bIdx = 0; bIdx < tipBuckets.length; bIdx++) tipBuckets[bIdx].length = 0;
        warmSpillBucket.length = 0;
        redSpillBucket.length = 0;

        for (let i = 0; i < blades.length; i++) {
          const b = blades[i];
          const bx = b.baseXNorm * width + parallaxX;
          if (bx < -28 || bx > width + 28) continue;

          const by = shoreY + 3 + b.depthRow * fieldH + parallaxY;
          const bh = Math.max(9, b.heightFrac * fieldH);

          // Organic multi-octave wind gusts + individual per-blade flutter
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
          const shadowOcc = evalShadowOcc(bx, rowFrac);

          // Sharp horizon falloff + irregular dappled shadow variation across the meadow
          const distToGlow = Math.abs(bx - lightCenterX) / (width * 0.55);
          const sunFactor = Math.max(0.03, Math.exp(-distToGlow * distToGlow * 1.72));
          const shadowPatch = 0.64 + 0.36 * Math.sin(b.baseXNorm * 22.0 + rowFrac * 9.5);
          const shimmer = 0.80 + 0.20 * Math.max(0, wave1);
          const depthDarken = 1.0 - rowFrac * 0.62;

          const lit = Math.min(
            1,
            sunFactor * depthDarken * layer.rimBoost * shimmer * shadowPatch * (1.0 - shadowOcc)
          );

          // Stems stay much darker so golden backlit tips read as razor-crisp edge light
          const stemLit = lit * 0.72;
          if (b.isOlive) {
            const oIdx = Math.max(0, Math.min(maxOliveIdx, Math.floor(stemLit * maxOliveIdx + 0.15)));
            oliveBuckets[oIdx].push(bx, by, cx, cy, tx, ty);
          } else {
            const sIdx = Math.max(0, Math.min(maxStemIdx, Math.floor(stemLit * maxStemIdx + 0.18)));
            stemBuckets[sIdx].push(bx, by, cx, cy, tx, ty);
          }

          // Selective backlit golden rim strictly on upper ~44% of exposed sunlit blades
          if (lit > 0.28) {
            const u = 0.56;
            const invU = 1 - u;
            const mx = invU * invU * bx + 2 * invU * u * cx + u * u * tx;
            const my = invU * invU * by + 2 * invU * u * cy + u * u * ty;
            const scx = invU * cx + u * tx;
            const scy = invU * cy + u * ty;

            const tipNorm = Math.min(1, (lit - 0.24) * (1.12 + b.warmTint * 0.26));
            const tipBucketIdx = Math.max(0, Math.min(maxTipIdx, Math.floor(tipNorm * maxTipIdx)));
            tipBuckets[tipBucketIdx].push(mx, my, scx, scy, tx, ty);
          } else if (rowFrac < 0.30) {
            // Localized warm light catching tips strictly beneath farmhouse windows
            if (bx > bounds.house.porchLeft - 10 && bx < bounds.house.porchRight + 10) {
              if (b.warmTint > 0.48) {
                const u = 0.54;
                const invU = 1 - u;
                const mx = invU * invU * bx + 2 * invU * u * cx + u * u * tx;
                const my = invU * invU * by + 2 * invU * u * cy + u * u * ty;
                warmSpillBucket.push(mx, my, invU * cx + u * tx, invU * cy + u * ty, tx, ty);
              }
            } else if (Math.abs(bx - bounds.house.redDoorCenter) < redRadius * 0.62 && b.warmTint > 0.52) {
              const u = 0.54;
              const invU = 1 - u;
              const mx = invU * invU * bx + 2 * invU * u * cx + u * u * tx;
              const my = invU * invU * by + 2 * invU * u * cy + u * u * ty;
              redSpillBucket.push(mx, my, invU * cx + u * tx, invU * cy + u * ty, tx, ty);
            }
          }
        }

        // Flush batched warm-earth & olive stems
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
        for (let bIdx = 0; bIdx < oliveBuckets.length; bIdx++) {
          const pts = oliveBuckets[bIdx];
          if (pts.length === 0) continue;
          ctx.strokeStyle = OLIVE_STEM_PALETTE[bIdx];
          ctx.beginPath();
          for (let j = 0; j < pts.length; j += 6) {
            ctx.moveTo(pts[j], pts[j + 1]);
            ctx.quadraticCurveTo(pts[j + 2], pts[j + 3], pts[j + 4], pts[j + 5]);
          }
          ctx.stroke();
        }

        // Flush batched backlit golden tips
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

        if (warmSpillBucket.length > 0) {
          ctx.strokeStyle = 'rgba(255, 186, 86, 0.42)';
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
          ctx.strokeStyle = 'rgba(235, 74, 24, 0.38)';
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

        // Interleave wild weeds & glowing golden seed plumes at matching depth!
        const [minR, maxR] = sliceBounds[l];
        drawWeedsInSlice(minR, maxR);
        drawPlumesInSlice(minR, maxR);
      }

      // --- 4. FLOATING SUNLIT PRAIRIE DUST MOTES & GOLDEN POLLEN IN THE TWILIGHT BREEZE ---
      if (!reducedMotion) {
        for (let i = 0; i < dustMotes.length; i++) {
          const m = dustMotes[i];
          const mx = (((m.xNorm + t * m.driftX) % 1.08) - 0.04) * width - px * m.parallax;
          const my = shoreY + m.yFrac * fieldH + Math.sin(t * 0.7 + m.phase) * m.bobAmp - py * 6;
          if (my < shoreY - fieldH * 0.65 || my > height - 6) continue;

          const distGlow = Math.abs(mx - lightCenterX) / (width * 0.62);
          const envGlow = Math.max(0.18, Math.exp(-distGlow * distGlow * 1.1));
          const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * m.twinkleFreq + m.phase));
          const alpha = envGlow * twinkle * 0.42;
          if (alpha < 0.03) continue;

          const mg = ctx.createRadialGradient(mx, my, 0, mx, my, m.radius * 2.6);
          mg.addColorStop(0, `rgba(255, 232, 168, ${alpha.toFixed(3)})`);
          mg.addColorStop(0.45, `rgba(248, 168, 66, ${(alpha * 0.45).toFixed(3)})`);
          mg.addColorStop(1, 'rgba(220, 120, 32, 0)');
          ctx.fillStyle = mg;
          ctx.beginPath();
          ctx.arc(mx, my, m.radius * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // --- 5. SOFT CINEMATIC FOREGROUND SHADOW VIGNETTE FOR HUD LEGIBILITY ---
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

    resize();
    if (!reducedMotion) rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
      window.removeEventListener('resize', deferResize);
    };
  }, [pointerRef, quality.isPortrait, quality.prefersReducedMotion, quality.tier]);

  return <canvas ref={canvasRef} className="horizon-grass-canvas" aria-hidden="true" />;
}
