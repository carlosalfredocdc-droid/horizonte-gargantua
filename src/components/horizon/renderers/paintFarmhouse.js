/**
 * Procedural cinematic 3/4 farmhouse renderer for high-DPI offscreen baking.
 * Local coordinate space matches SVG farmhouse bounds: width ~320, height ~220
 * with origin (0, 0) at top-left of sprite and shoreline baseline at y = 202.
 */

function makeRng(seedStart = 48271) {
  let s = seedStart;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Draws a deep 3D recessed window with exterior frame, sill shadow, warm interior depth,
 * subtle curtain/rafter hints, wooden mullions, and diagonal twilight glass reflection.
 */
function drawRecessedWindow(ctx, x, y, w, h, opts = {}) {
  const {
    warmth = 1.0,
    isCrimson = false,
    hasCurtains = true,
    mullionCols = 2,
    mullionRows = 2,
    glowScale = 1.0,
  } = opts;

  // 1. Soft exterior warm light dispersion aura around the window opening
  ctx.save();
  const cx = x + w * 0.5;
  const cy = y + h * 0.5;
  const auraR = Math.max(w, h) * 1.45 * glowScale;
  const aura = ctx.createRadialGradient(cx, cy, Math.min(w, h) * 0.15, cx, cy, auraR);
  if (isCrimson) {
    aura.addColorStop(0, 'rgba(255, 118, 44, 0.52)');
    aura.addColorStop(0.45, 'rgba(208, 52, 16, 0.24)');
    aura.addColorStop(1, 'rgba(120, 20, 6, 0)');
  } else {
    aura.addColorStop(0, `rgba(255, 206, 118, ${(0.44 * warmth).toFixed(3)})`);
    aura.addColorStop(0.45, `rgba(235, 138, 44, ${(0.18 * warmth).toFixed(3)})`);
    aura.addColorStop(1, 'rgba(180, 82, 18, 0)');
  }
  ctx.fillStyle = aura;
  ctx.fillRect(cx - auraR, cy - auraR, auraR * 2, auraR * 2);
  ctx.restore();

  // 2. Exterior dark wood trim casing & subtle recessed drop shadow
  ctx.fillStyle = '#070302';
  ctx.fillRect(x - 1.6, y - 1.6, w + 3.2, h + 3.6);

  // Exterior frame face catching faint warm bounce
  ctx.fillStyle = '#1b0d07';
  ctx.fillRect(x - 1.1, y - 1.1, w + 2.2, h + 2.2);

  // 3. Recessed interior room gradient (warm glowing back wall, darker ceiling soffit)
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  if (isCrimson) {
    const roomGrad = ctx.createRadialGradient(
      cx,
      y + h * 0.44,
      w * 0.08,
      cx,
      y + h * 0.48,
      Math.max(w, h) * 0.82
    );
    roomGrad.addColorStop(0, '#ffb65c');
    roomGrad.addColorStop(0.32, '#e6541c');
    roomGrad.addColorStop(0.68, '#96220a');
    roomGrad.addColorStop(1, '#3b0c05');
    ctx.fillStyle = roomGrad;
    ctx.fillRect(x, y, w, h);

    // Subtle interior door panels / warm lamp shelf hint
    ctx.fillStyle = 'rgba(42, 10, 4, 0.36)';
    ctx.fillRect(x, y + h * 0.62, w, h * 0.38);
    ctx.fillStyle = 'rgba(255, 168, 86, 0.22)';
    ctx.fillRect(x + w * 0.18, y + h * 0.66, w * 0.64, h * 0.26);
  } else {
    const roomGrad = ctx.createRadialGradient(
      cx,
      y + h * 0.36,
      w * 0.05,
      cx,
      y + h * 0.45,
      Math.max(w, h) * 0.85
    );
    roomGrad.addColorStop(0, '#fff7db');
    roomGrad.addColorStop(0.38, '#ffd480');
    roomGrad.addColorStop(0.75, '#e89232');
    roomGrad.addColorStop(1, '#9c4814');
    ctx.fillStyle = roomGrad;
    ctx.fillRect(x, y, w, h);

    // Subtle darker room ceiling strip at top of window opening (gives true interior depth)
    const ceilGrad = ctx.createLinearGradient(x, y, x, y + h * 0.35);
    ceilGrad.addColorStop(0, 'rgba(34, 14, 5, 0.46)');
    ceilGrad.addColorStop(1, 'rgba(34, 14, 5, 0)');
    ctx.fillStyle = ceilGrad;
    ctx.fillRect(x, y, w, h * 0.35);

    // Soft translucent side curtain silhouettes inside the room
    if (hasCurtains && w >= 8.5) {
      ctx.fillStyle = 'rgba(72, 28, 10, 0.34)';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * 0.28, y);
      ctx.quadraticCurveTo(x + w * 0.22, y + h * 0.55, x + w * 0.12, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(x + w, y);
      ctx.lineTo(x + w * 0.74, y);
      ctx.quadraticCurveTo(x + w * 0.80, y + h * 0.55, x + w * 0.88, y + h);
      ctx.lineTo(x + w, y + h);
      ctx.closePath();
      ctx.fill();
    }
  }

  // 4. Exterior glass diagonal golden sky reflection sheen
  const glassRefl = ctx.createLinearGradient(x, y, x + w, y + h * 0.7);
  glassRefl.addColorStop(0, 'rgba(255, 246, 218, 0.22)');
  glassRefl.addColorStop(0.32, 'rgba(255, 232, 180, 0.04)');
  glassRefl.addColorStop(0.55, 'rgba(255, 244, 210, 0.14)');
  glassRefl.addColorStop(1, 'rgba(255, 220, 150, 0)');
  ctx.fillStyle = glassRefl;
  ctx.fillRect(x, y, w, h);

  // 5. Recessed wooden muntins / window sash bars
  ctx.strokeStyle = '#140804';
  ctx.lineWidth = Math.max(0.75, w * 0.075);
  ctx.beginPath();
  for (let c = 1; c < mullionCols; c++) {
    const mx = x + (w * c) / mullionCols;
    ctx.moveTo(mx, y);
    ctx.lineTo(mx, y + h);
  }
  for (let r = 1; r < mullionRows; r++) {
    const my = y + (h * r) / mullionRows;
    ctx.moveTo(x, my);
    ctx.lineTo(x + w, my);
  }
  ctx.stroke();

  // Inner top shadow lip from recessed frame depth
  ctx.fillStyle = 'rgba(8, 3, 1, 0.55)';
  ctx.fillRect(x, y, w, 1.2);
  ctx.restore();

  // 6. Protruding window sill catching warm light on top + dark cast shadow beneath
  ctx.fillStyle = '#261208';
  ctx.fillRect(x - 1.8, y + h + 0.2, w + 3.6, 1.6);
  ctx.fillStyle = isCrimson ? 'rgba(255, 130, 62, 0.55)' : 'rgba(255, 214, 136, 0.65)';
  ctx.fillRect(x - 1.4, y + h + 0.1, w + 2.8, 0.6);
  ctx.fillStyle = 'rgba(4, 2, 1, 0.78)';
  ctx.fillRect(x - 1.4, y + h + 1.8, w + 3.0, 1.6);
}

/**
 * Paints weathered horizontal wooden clapboard planks inside a clipped wall polygon.
 */
function paintWeatheredClapboard(ctx, x0, y0, x1, y1, plankH, baseDark, rand, lightDirX = -1) {
  const rows = Math.ceil((y1 - y0) / plankH);
  for (let r = 0; r < rows; r++) {
    const py = y0 + r * plankH;
    const toneShift = (rand() - 0.5) * 14;
    const rCol = Math.max(6, Math.min(82, baseDark[0] + toneShift));
    const gCol = Math.max(3, Math.min(44, baseDark[1] + toneShift * 0.52));
    const bCol = Math.max(2, Math.min(24, baseDark[2] + toneShift * 0.28));

    // Individual plank body
    ctx.fillStyle = `rgb(${Math.round(rCol)},${Math.round(gCol)},${Math.round(bCol)})`;
    ctx.fillRect(x0, py, x1 - x0, plankH);

    // Subtle wood-grain horizontal fiber variation along the plank
    ctx.fillStyle = `rgba(255, 182, 102, ${(0.018 + rand() * 0.025).toFixed(3)})`;
    ctx.fillRect(x0 + rand() * 14, py + plankH * 0.25, (x1 - x0) * (0.4 + rand() * 0.45), 0.65);

    // Plank-to-plank lap overlap shadow along bottom edge
    ctx.fillStyle = 'rgba(4, 2, 1, 0.68)';
    ctx.fillRect(x0, py + plankH - 0.85, x1 - x0, 0.9);

    // Delicate warm light catch on upper plank lip
    ctx.fillStyle =
      lightDirX < 0
        ? 'rgba(248, 174, 88, 0.075)'
        : 'rgba(180, 108, 52, 0.035)';
    ctx.fillRect(x0, py, x1 - x0, 0.45);

    // Occasional vertical plank butt-joint seam
    if (rand() < 0.65) {
      const jointX = x0 + 16 + rand() * (x1 - x0 - 32);
      ctx.fillStyle = 'rgba(3, 1, 1, 0.55)';
      ctx.fillRect(jointX, py, 0.75, plankH);
    }
  }
}

/**
 * Paints hundreds of individual weathered wood/slate shingles across the pitched main roof,
 * each catching directional Gargantua golden light along its upper-left weathered edge.
 */
function paintIndividualShingles(ctx, rand) {
  // Roof polygon: top ridge (72, 44) -> (232, 37), bottom eave (1, 129) -> (169, 129)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(72, 44);
  ctx.lineTo(232, 37);
  ctx.lineTo(169, 129);
  ctx.lineTo(1, 129);
  ctx.closePath();
  ctx.clip();

  // Base warm-lit roof undercoat
  const baseGrad = ctx.createLinearGradient(0, 44, 225, 130);
  baseGrad.addColorStop(0, '#5a2a0f');
  baseGrad.addColorStop(0.28, '#381808');
  baseGrad.addColorStop(0.68, '#1a0b05');
  baseGrad.addColorStop(1, '#0e0603');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 35, 240, 100);

  const courseCount = 19;
  const shingleW = 7.4;

  for (let row = 0; row < courseCount; row++) {
    const t0 = row / courseCount;
    const t1 = (row + 1) / courseCount;

    // Interpolate left & right slope endpoints for this course
    const lx0 = 72 + (1 - 72) * t0;
    const ly0 = 44 + (129 - 44) * t0;
    const rx0 = 232 + (169 - 232) * t0;
    const ry0 = 37 + (129 - 37) * t0;

    const lx1 = 72 + (1 - 72) * t1;
    const ly1 = 44 + (129 - 44) * t1;
    const rx1 = 232 + (169 - 232) * t1;
    const ry1 = 37 + (129 - 37) * t1;

    const courseLen = Math.hypot(rx0 - lx0, ry0 - ly0);
    const cols = Math.ceil(courseLen / shingleW) + 1;
    const stagger = (row % 2) * 0.5;

    for (let c = -1; c < cols; c++) {
      const u0 = Math.max(-0.02, (c + stagger) / cols);
      const u1 = Math.min(1.02, (c + stagger + 0.94) / cols);
      if (u1 <= u0) continue;

      const jitterY = (rand() - 0.5) * 0.55;
      const xTL = lx0 + (rx0 - lx0) * u0;
      const yTL = ly0 + (ry0 - ly0) * u0 + jitterY;
      const xTR = lx0 + (rx0 - lx0) * u1;
      const yTR = ly0 + (ry0 - ly0) * u1 + jitterY;
      const xBR = lx1 + (rx1 - lx1) * u1;
      const yBR = ly1 + (ry1 - ly1) * u1 + jitterY;
      const xBL = lx1 + (rx1 - lx1) * u0;
      const yBL = ly1 + (ry1 - ly1) * u0 + jitterY;

      // Directional Gargantua illumination (strongest toward upper-left ridge, darker lower-right)
      const lightWeight = Math.max(0, 1.0 - u0 * 0.85 - t0 * 0.35);
      const wear = (rand() - 0.5) * 18;
      const isDarkMoss = rand() < 0.14 ? -10 : 0;

      const cr = Math.max(9, Math.min(115, 22 + lightWeight * 66 + wear + isDarkMoss));
      const cg = Math.max(5, Math.min(62, 10 + lightWeight * 32 + wear * 0.5 + isDarkMoss * 0.5));
      const cb = Math.max(3, Math.min(28, 6 + lightWeight * 12 + wear * 0.2));

      ctx.fillStyle = `rgb(${Math.round(cr)},${Math.round(cg)},${Math.round(cb)})`;
      ctx.beginPath();
      ctx.moveTo(xTL, yTL);
      ctx.lineTo(xTR, yTR);
      ctx.lineTo(xBR, yBR);
      ctx.lineTo(xBL, yBL);
      ctx.closePath();
      ctx.fill();

      // Individual shingle bottom overlap shadow lip
      ctx.strokeStyle = 'rgba(4, 2, 1, 0.72)';
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(xBL, yBL);
      ctx.lineTo(xBR, yBR);
      ctx.stroke();

      // Subtle vertical shingle gap
      ctx.strokeStyle = 'rgba(6, 2, 1, 0.58)';
      ctx.lineWidth = 0.55;
      ctx.beginPath();
      ctx.moveTo(xTR, yTR);
      ctx.lineTo(xBR, yBR);
      ctx.stroke();

      // Crisp warm golden rim grazing individual weathered shingle tops on sunlit side
      if (lightWeight > 0.22 && rand() > 0.32) {
        ctx.strokeStyle = `rgba(255, 198, 112, ${(0.08 + lightWeight * 0.22).toFixed(3)})`;
        ctx.lineWidth = 0.55;
        ctx.beginPath();
        ctx.moveTo(xTL, yTL);
        ctx.lineTo(xTR, yTR);
        ctx.stroke();
      }
    }
  }

  // Subtle roof weathering gradient + deep shadow beneath ridge cap
  const ridgeShadow = ctx.createLinearGradient(72, 44, 65, 58);
  ridgeShadow.addColorStop(0, 'rgba(255, 206, 126, 0.16)');
  ridgeShadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = ridgeShadow;
  ctx.fillRect(0, 35, 240, 28);

  // Cast shadows thrown down-right onto the shingles by chimney & both dormers
  ctx.fillStyle = 'rgba(4, 2, 1, 0.64)';
  ctx.beginPath();
  ctx.moveTo(168, 39);
  ctx.lineTo(185, 45);
  ctx.lineTo(176, 58);
  ctx.lineTo(154, 44);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(91, 74);
  ctx.lineTo(118, 97);
  ctx.lineTo(104, 105);
  ctx.lineTo(64, 94);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(142, 72);
  ctx.lineTo(170, 95);
  ctx.lineTo(156, 103);
  ctx.lineTo(115, 92);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

/**
 * Paints an individual 3/4 architectural roof dormer with weathered siding, roof trim,
 * deep recessed glowing window, and crisp backlit golden roof ridge.
 */
function drawArchitecturalDormer(ctx, x, y, rand, rimAlpha = 0.88) {
  ctx.save();
  ctx.translate(x, y);

  // Dormer recessed shadow under roof & cheek wall
  ctx.fillStyle = '#0a0402';
  ctx.beginPath();
  ctx.moveTo(28, 16);
  ctx.lineTo(41, 27);
  ctx.lineTo(41, 36);
  ctx.lineTo(28, 36);
  ctx.closePath();
  ctx.fill();

  // Front dormer wall with fine horizontal clapboard lines
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 16);
  ctx.lineTo(14, 5);
  ctx.lineTo(28, 16);
  ctx.lineTo(28, 36);
  ctx.lineTo(0, 36);
  ctx.closePath();
  ctx.clip();
  paintWeatheredClapboard(ctx, 0, 4, 28, 36, 3.2, [34, 17, 9], rand, -1);
  ctx.restore();

  // Eave overhang shadow onto dormer front face
  ctx.fillStyle = 'rgba(4, 2, 1, 0.72)';
  ctx.beginPath();
  ctx.moveTo(0, 16);
  ctx.lineTo(14, 5);
  ctx.lineTo(28, 16);
  ctx.lineTo(28, 20);
  ctx.lineTo(14, 10);
  ctx.lineTo(0, 20);
  ctx.closePath();
  ctx.fill();

  // Deep recessed glowing dormer window
  drawRecessedWindow(ctx, 8.5, 16.5, 11, 14.5, {
    warmth: 1.0,
    hasCurtains: true,
    mullionCols: 2,
    mullionRows: 2,
    glowScale: 1.15,
  });

  // Dormer pitched roof slope + bargeboard
  ctx.fillStyle = '#241108';
  ctx.beginPath();
  ctx.moveTo(-5, 17.5);
  ctx.lineTo(14, 2);
  ctx.lineTo(33, 17.5);
  ctx.lineTo(29, 19.5);
  ctx.lineTo(14, 7.5);
  ctx.lineTo(-1, 19.5);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#120804';
  ctx.beginPath();
  ctx.moveTo(14, 2);
  ctx.lineTo(33, 17.5);
  ctx.lineTo(44, 26.5);
  ctx.lineTo(26, 12.5);
  ctx.closePath();
  ctx.fill();

  // Soft golden optical backlight glow wrapping the dormer roof ridge
  ctx.save();
  ctx.shadowColor = 'rgba(255, 194, 96, 0.85)';
  ctx.shadowBlur = 4.5;
  ctx.strokeStyle = `rgba(255, 214, 134, ${rimAlpha})`;
  ctx.lineWidth = 1.4;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-4, 17.2);
  ctx.lineTo(14, 2.2);
  ctx.lineTo(31, 15.5);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

/**
 * Main high-DPI procedural farmhouse painter.
 * Renders directly in the 320x220 local coordinate frame (baseline y = 202).
 */
export function paintCinematicFarmhouse(ctx) {
  const rand = makeRng(73219);

  // 1. Grounded contact ambient occlusion & stone/brick foundation base
  const contactAO = ctx.createRadialGradient(154, 202, 18, 154, 202, 162);
  contactAO.addColorStop(0, 'rgba(2, 1, 1, 0.96)');
  contactAO.addColorStop(0.7, 'rgba(4, 2, 1, 0.65)');
  contactAO.addColorStop(1, 'rgba(4, 2, 1, 0)');
  ctx.fillStyle = contactAO;
  ctx.beginPath();
  ctx.ellipse(154, 202, 162, 6.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2. Brick chimney with individual weathered brick courses & stone cap
  ctx.save();
  ctx.fillStyle = '#1b0d07';
  ctx.fillRect(150, 14, 18, 34);
  for (let by = 16; by < 46; by += 3.2) {
    const off = (Math.floor(by) % 2) * 3.5;
    for (let bx = 150; bx < 168; bx += 6) {
      const shade = 16 + Math.floor(rand() * 16);
      ctx.fillStyle = `rgb(${shade + 14},${Math.round(shade * 0.55)},${Math.round(shade * 0.3)})`;
      ctx.fillRect(bx + (off > 0 ? 1 : 0), by, 5.2, 2.5);
    }
    ctx.fillStyle = 'rgba(4, 2, 1, 0.62)';
    ctx.fillRect(150, by + 2.5, 18, 0.7);
  }
  // Chimney stone crown & soot darkening near flue
  ctx.fillStyle = '#241108';
  ctx.fillRect(146.5, 11.5, 25, 4.5);
  ctx.fillStyle = '#0d0603';
  ctx.fillRect(148.5, 16, 21, 2.2);
  // Crisp golden backlight rim along left chimney edge
  ctx.save();
  ctx.shadowColor = 'rgba(255, 186, 84, 0.8)';
  ctx.shadowBlur = 4;
  ctx.strokeStyle = 'rgba(255, 224, 152, 0.86)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(150, 44);
  ctx.lineTo(150, 15.5);
  ctx.lineTo(146.5, 15.5);
  ctx.lineTo(146.5, 11.8);
  ctx.lineTo(171.5, 11.8);
  ctx.stroke();
  ctx.restore();
  ctx.restore();

  // 3. Left long clapboard facade under the covered porch
  ctx.save();
  ctx.beginPath();
  ctx.rect(22, 126, 150, 75);
  ctx.clip();
  paintWeatheredClapboard(ctx, 22, 126, 172, 201, 4.2, [34, 16, 8], rand, -1);

  // Subtle warm interior light reflection bathing the clapboard around the windows
  const wallWarmth = ctx.createRadialGradient(96, 160, 12, 96, 164, 86);
  wallWarmth.addColorStop(0, 'rgba(255, 164, 68, 0.24)');
  wallWarmth.addColorStop(0.6, 'rgba(180, 78, 22, 0.08)');
  wallWarmth.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = wallWarmth;
  ctx.fillRect(22, 126, 150, 75);

  // Recessed dark ceiling ambient occlusion under the porch overhang
  const porchAO = ctx.createLinearGradient(0, 126, 0, 154);
  porchAO.addColorStop(0, 'rgba(3, 1, 1, 0.94)');
  porchAO.addColorStop(0.45, 'rgba(6, 2, 1, 0.55)');
  porchAO.addColorStop(1, 'rgba(6, 2, 1, 0)');
  ctx.fillStyle = porchAO;
  ctx.fillRect(22, 126, 150, 30);
  ctx.restore();

  // 4. Right front 3/4 gable facade with weathered horizontal wood siding & corner trim
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(172, 126);
  ctx.lineTo(232, 40);
  ctx.lineTo(294, 126);
  ctx.lineTo(294, 201);
  ctx.lineTo(172, 201);
  ctx.closePath();
  ctx.clip();
  paintWeatheredClapboard(ctx, 172, 40, 294, 201, 4.2, [24, 11, 6], rand, 1);

  // Subtle horizontal gable shadow band under the steep bargeboard overhang
  ctx.fillStyle = 'rgba(4, 2, 1, 0.72)';
  ctx.beginPath();
  ctx.moveTo(172, 126);
  ctx.lineTo(232, 40);
  ctx.lineTo(294, 126);
  ctx.lineTo(283, 126);
  ctx.lineTo(232, 54);
  ctx.lineTo(182, 126);
  ctx.closePath();
  ctx.fill();

  // Deep shadow beneath right entry porch awning
  const entryAO = ctx.createLinearGradient(0, 134, 0, 162);
  entryAO.addColorStop(0, 'rgba(3, 1, 1, 0.92)');
  entryAO.addColorStop(0.5, 'rgba(5, 2, 1, 0.45)');
  entryAO.addColorStop(1, 'rgba(5, 2, 1, 0)');
  ctx.fillStyle = entryAO;
  ctx.fillRect(172, 134, 124, 28);

  // Warm crimson hearth spill illuminating the right entry wall
  const redWallSpill = ctx.createRadialGradient(208, 168, 6, 208, 168, 42);
  redWallSpill.addColorStop(0, 'rgba(235, 68, 22, 0.34)');
  redWallSpill.addColorStop(1, 'rgba(120, 20, 6, 0)');
  ctx.fillStyle = redWallSpill;
  ctx.fillRect(172, 134, 122, 68);
  ctx.restore();

  // Vertical corner trim boards & downspout pipe on the 3/4 building corner
  ctx.fillStyle = '#130804';
  ctx.fillRect(169.5, 126, 4.2, 75);
  ctx.fillStyle = 'rgba(248, 178, 86, 0.24)';
  ctx.fillRect(169.5, 128, 0.9, 70);
  // Subtle metal gutter downspout at right corner
  ctx.fillStyle = '#0c0503';
  ctx.fillRect(291, 128, 2.4, 72);

  // 5. Stone / brick masonry foundation strip along ground contact (y = 194..201)
  ctx.fillStyle = '#110804';
  ctx.fillRect(12, 194, 284, 7.5);
  for (let fx = 14; fx < 292; fx += 9.5) {
    const bw = 7.5 + rand() * 2;
    const shade = 14 + Math.floor(rand() * 14);
    ctx.fillStyle = `rgb(${shade + 8},${Math.round(shade * 0.58)},${Math.round(shade * 0.35)})`;
    ctx.fillRect(fx, 195.2, bw, 4.8);
    ctx.fillStyle = 'rgba(3, 1, 1, 0.72)';
    ctx.fillRect(fx + bw, 195, 1.2, 5.5);
  }

  // 6. Warm volumetric light pools spilling onto the wooden porch deck
  const porchSpill = ctx.createRadialGradient(94, 196, 8, 94, 196, 78);
  porchSpill.addColorStop(0, 'rgba(255, 186, 86, 0.50)');
  porchSpill.addColorStop(0.55, 'rgba(216, 108, 30, 0.20)');
  porchSpill.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = porchSpill;
  ctx.fillRect(12, 182, 162, 22);

  // 7. Ground-floor deep recessed windows under the left covered porch
  drawRecessedWindow(ctx, 38, 144, 9.8, 25, { warmth: 1.0, mullionCols: 2, mullionRows: 2 });
  drawRecessedWindow(ctx, 54, 144, 9.8, 25, { warmth: 0.92, mullionCols: 2, mullionRows: 2 });
  // Center-left warm porch doorway / wide parlor window
  drawRecessedWindow(ctx, 75, 143, 16.5, 37, {
    warmth: 1.05,
    hasCurtains: false,
    mullionCols: 2,
    mullionRows: 3,
    glowScale: 1.22,
  });
  drawRecessedWindow(ctx, 104, 144, 9.8, 26, { warmth: 0.95, mullionCols: 2, mullionRows: 2 });
  drawRecessedWindow(ctx, 122, 144, 9.8, 26, { warmth: 0.98, mullionCols: 2, mullionRows: 2 });
  drawRecessedWindow(ctx, 145, 143, 11, 28, { warmth: 1.04, mullionCols: 2, mullionRows: 2 });

  // 8. Upper gable attic window (centered in right front triangle)
  drawRecessedWindow(ctx, 225, 78, 12.8, 22.5, {
    warmth: 1.05,
    hasCurtains: true,
    mullionCols: 2,
    mullionRows: 2,
    glowScale: 1.25,
  });

  // 9. Right entry porch signature crimson-amber doorway + golden window
  drawRecessedWindow(ctx, 197, 147, 22, 44, {
    isCrimson: true,
    mullionCols: 2,
    mullionRows: 3,
    glowScale: 1.32,
  });
  drawRecessedWindow(ctx, 245, 145.5, 13.5, 29.5, {
    warmth: 1.02,
    hasCurtains: true,
    mullionCols: 2,
    mullionRows: 2,
    glowScale: 1.18,
  });

  // 10. Wooden porch deck, subtle porch steps, seated dog silhouette & architectural columns/balusters
  ctx.fillStyle = '#070302';
  ctx.fillRect(10, 126, 162, 8.2);
  ctx.fillStyle = '#180c06';
  ctx.fillRect(10, 193.5, 164, 3.2);
  ctx.fillStyle = 'rgba(255, 196, 112, 0.28)';
  ctx.fillRect(12, 193.5, 158, 0.8);

  // Seated farm dog silhouette on the far-left porch corner (matching original charm)
  ctx.fillStyle = '#060302';
  ctx.beginPath();
  ctx.moveTo(21, 194);
  ctx.lineTo(22, 186.5);
  ctx.quadraticCurveTo(22.5, 184, 25.5, 183.5);
  ctx.lineTo(26.5, 181);
  ctx.lineTo(28.5, 182.8);
  ctx.quadraticCurveTo(31, 184.8, 31.4, 190.5);
  ctx.lineTo(34, 192);
  ctx.lineTo(33.4, 194);
  ctx.closePath();
  ctx.fill();

  // Porch railing & fine vertical balusters on left bay
  ctx.strokeStyle = '#0d0603';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(14, 183.5);
  ctx.lineTo(48, 183.5);
  ctx.moveTo(14, 192);
  ctx.lineTo(48, 192);
  ctx.stroke();
  ctx.lineWidth = 0.85;
  for (let bx = 18; bx < 46; bx += 4.2) {
    ctx.beginPath();
    ctx.moveTo(bx, 184);
    ctx.lineTo(bx, 193);
    ctx.stroke();
  }

  // Porch columns with capital/base trim, cast shadow offset & warm golden light-wrap
  const porchPosts = [14, 48, 94, 138, 168];
  for (let i = 0; i < porchPosts.length; i++) {
    const px = porchPosts[i];
    const pw = i === 0 || i === porchPosts.length - 1 ? 3.4 : 2.8;

    // Cast shadow slightly right behind column
    ctx.fillStyle = 'rgba(3, 1, 1, 0.56)';
    ctx.fillRect(px + 2.2, 131, pw, 67);

    // Column wooden shaft
    ctx.fillStyle = '#0d0603';
    ctx.fillRect(px - pw * 0.5, 128, pw, 72);

    // Top capital & bottom plinth block
    ctx.fillStyle = '#140905';
    ctx.fillRect(px - pw * 0.72, 128.5, pw * 1.44, 3.2);
    ctx.fillRect(px - pw * 0.72, 190.5, pw * 1.44, 3.5);

    // Golden edge highlight facing Gargantua / warm interior windows
    ctx.fillStyle = i === 0 ? 'rgba(255, 206, 124, 0.52)' : 'rgba(255, 184, 92, 0.34)';
    ctx.fillRect(px - pw * 0.5, 132, 0.85, 60);
  }

  // 11. Right-front lower entry porch awning roof, rafters & corner columns
  ctx.fillStyle = '#1e0e07';
  ctx.beginPath();
  ctx.moveTo(170, 130);
  ctx.lineTo(282, 114.5);
  ctx.lineTo(311, 132);
  ctx.lineTo(176, 136);
  ctx.closePath();
  ctx.fill();

  // Subtle shingled awning lines
  ctx.strokeStyle = 'rgba(8, 3, 1, 0.55)';
  ctx.lineWidth = 0.7;
  for (let a = 1; a <= 3; a++) {
    const f = a / 4;
    ctx.beginPath();
    ctx.moveTo(171 + 4 * f, 130 + 3 * f);
    ctx.lineTo(282 + 28 * f, 115 + 17 * f);
    ctx.stroke();
  }

  // Awning dark fascia & warm top catchlight
  ctx.fillStyle = '#090402';
  ctx.fillRect(174, 132, 137, 4.8);
  ctx.strokeStyle = 'rgba(242, 166, 78, 0.42)';
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.moveTo(172, 130);
  ctx.lineTo(282, 115);
  ctx.stroke();

  // Right entry columns
  const rightPosts = [176, 274, 302];
  for (let i = 0; i < rightPosts.length; i++) {
    const rx = rightPosts[i];
    ctx.fillStyle = '#090402';
    ctx.fillRect(rx - 1.5, 134, 3.1, 66);
    ctx.fillStyle = 'rgba(235, 134, 58, 0.24)';
    ctx.fillRect(rx - 1.5, 136, 0.75, 58);
  }

  // 12. Main steep pitched roof with hundreds of individual weathered shingles
  paintIndividualShingles(ctx, rand);

  // Right gable roof overhang bargeboard & fascia
  const bargeGrad = ctx.createLinearGradient(232, 37, 306, 129);
  bargeGrad.addColorStop(0, '#2c1308');
  bargeGrad.addColorStop(1, '#0b0503');
  ctx.fillStyle = bargeGrad;
  ctx.beginPath();
  ctx.moveTo(232, 37);
  ctx.lineTo(239, 37);
  ctx.lineTo(309, 129);
  ctx.lineTo(294, 129);
  ctx.lineTo(232, 46);
  ctx.closePath();
  ctx.fill();

  // Rain gutter & dark eave shadow fascia along left roofline
  ctx.fillStyle = '#080302';
  ctx.fillRect(1, 128.5, 168.5, 5.2);
  ctx.fillStyle = 'rgba(248, 178, 86, 0.28)';
  ctx.fillRect(1, 128.2, 168, 0.9);

  // Optical golden Gargantua backlight rim hugging the roof ridge & left rake edge
  ctx.save();
  ctx.shadowColor = 'rgba(255, 186, 82, 0.92)';
  ctx.shadowBlur = 5.5;
  const rimGrad = ctx.createLinearGradient(1, 129, 232, 37);
  rimGrad.addColorStop(0, 'rgba(255, 236, 184, 0.95)');
  rimGrad.addColorStop(0.45, 'rgba(255, 178, 76, 0.85)');
  rimGrad.addColorStop(1, 'rgba(218, 114, 34, 0.45)');
  ctx.strokeStyle = rimGrad;
  ctx.lineWidth = 2.1;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(1, 129);
  ctx.lineTo(72, 44);
  ctx.lineTo(232, 37);
  ctx.stroke();
  ctx.restore();

  // Crisp hot inner golden hairline on top ridge
  ctx.strokeStyle = 'rgba(255, 244, 206, 0.68)';
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.moveTo(2, 128.5);
  ctx.lineTo(72, 44);
  ctx.lineTo(228, 37.2);
  ctx.stroke();

  // Subtle right gable rim catchlight
  ctx.strokeStyle = 'rgba(216, 122, 44, 0.48)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(232, 37);
  ctx.lineTo(307, 128.5);
  ctx.stroke();

  // 13. Two architectural roof dormers (buhardillas)
  drawArchitecturalDormer(ctx, 64, 58, rand, 0.90);
  drawArchitecturalDormer(ctx, 115, 56, rand, 0.84);
}
