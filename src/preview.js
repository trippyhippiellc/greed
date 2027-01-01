// GREED shop and menu previews (round 13): painted candlelit gummies, gold coins,
// candy ropes and mini theme scenes. Every picture uses only the item's category,
// shape key, colours and texture from src/cosmetics.js, and draws in a 160x128
// space so it fills the 5:4 preview niche without stretching.

const TAU = Math.PI * 2;
const DW = 160;
const DH = 128;

function toRgb(value, fallback) {
  if (Array.isArray(value)) return value.slice(0, 3);
  const m = /^#?([0-9a-f]{6})$/i.exec(String(value || '').trim());
  if (!m) return (fallback || [255, 255, 255]).slice();
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgba(value, a) {
  const c = Array.isArray(value) ? value : toRgb(value);
  return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + Math.max(0, Math.min(1, a)).toFixed(3) + ')';
}

function mix(a, b, t) {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}

function palette(c) {
  const col = c || {};
  const light = toRgb(col.light, [255, 255, 255]);
  return {
    main: toRgb(col.main, [200, 150, 70]),
    light: light,
    dark: toRgb(col.dark, [70, 40, 20]),
    glow: toRgb(col.glow || col.light, light),
  };
}

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.arcTo(x + w, y, x + w, y + rr, rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.arcTo(x + w, y + h, x + w - rr, y + h, rr);
  ctx.lineTo(x + rr, y + h);
  ctx.arcTo(x, y + h, x, y + h - rr, rr);
  ctx.lineTo(x, y + rr);
  ctx.arcTo(x, y, x + rr, y, rr);
  ctx.closePath();
}

function glowSpot(ctx, x, y, radius, color, alpha) {
  if (radius <= 0 || alpha <= 0) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, rgba(color, alpha));
  g.addColorStop(0.52, rgba(color, alpha * 0.36));
  g.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, TAU);
  ctx.fill();
}

function softShadow(ctx, x, y, rx, ry, alpha) {
  if (rx <= 0 || ry <= 0) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, Math.max(0.1, ry / rx));
  const g = ctx.createRadialGradient(0, 0, rx * 0.12, 0, 0, rx);
  g.addColorStop(0, 'rgba(4,2,1,' + alpha.toFixed(3) + ')');
  g.addColorStop(0.58, 'rgba(4,2,1,' + (alpha * 0.56).toFixed(3) + ')');
  g.addColorStop(1, 'rgba(4,2,1,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function star4(ctx, x, y, r, color, alpha) {
  ctx.save();
  ctx.fillStyle = rgba(color, alpha == null ? 1 : alpha);
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x + r * 0.2, y - r * 0.2, x + r, y);
  ctx.quadraticCurveTo(x + r * 0.2, y + r * 0.2, x, y + r);
  ctx.quadraticCurveTo(x - r * 0.2, y + r * 0.2, x - r, y);
  ctx.quadraticCurveTo(x - r * 0.2, y - r * 0.2, x, y - r);
  ctx.fill();
  ctx.restore();
}

function sparkle(ctx, x, y, r, color, alpha) {
  glowSpot(ctx, x, y, r * 2.1, color, 0.28 * (alpha == null ? 1 : alpha));
  star4(ctx, x, y, r, color, alpha == null ? 0.95 : alpha);
  star4(ctx, x, y, r * 0.48, [255, 255, 255], (alpha == null ? 0.95 : alpha) * 0.9);
}

/* One painted gummy ball: cast shadow, glow, baked body, lip light, specular and grain. */
function paintedBall(ctx, x, y, r, p, tex) {
  const t = tex || {};
  const finish = String(t.finish || '');
  const grain = Number(t.grain);
  const gloss = Number.isFinite(Number(t.gloss)) ? Number(t.gloss) : 0.8;
  const white = [255, 255, 255];
  const black = [12, 6, 4];

  softShadow(ctx, x + r * 0.16, y + r * 0.58, r * 1.14, r * 0.55, 0.44);
  glowSpot(ctx, x, y, r * 1.7, p.glow, 0.24 + gloss * 0.08);

  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.clip();

  const base = ctx.createRadialGradient(x - r * 0.36, y - r * 0.42, r * 0.06, x - r * 0.04, y + r * 0.06, r * 1.12);
  base.addColorStop(0, rgba(mix(p.light, white, 0.36), 1));
  base.addColorStop(0.2, rgba(p.light, 1));
  base.addColorStop(0.48, rgba(p.main, 1));
  base.addColorStop(0.82, rgba(p.dark, 1));
  base.addColorStop(1, rgba(mix(p.dark, black, 0.32), 1));
  ctx.fillStyle = base;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);

  // Reflected light from the table along the lower right.
  const rim = ctx.createRadialGradient(x + r * 0.34, y + r * 0.44, r * 0.08, x + r * 0.24, y + r * 0.3, r * 1.18);
  rim.addColorStop(0, rgba(p.light, 0.42));
  rim.addColorStop(0.44, rgba(p.glow, 0.13));
  rim.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rim;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);

  // Inner edge darkening gives the gummy a soft chewy depth.
  const edge = ctx.createRadialGradient(x - r * 0.12, y - r * 0.16, r * 0.55, x, y, r * 1.03);
  edge.addColorStop(0, 'rgba(0,0,0,0)');
  edge.addColorStop(0.8, 'rgba(0,0,0,0.08)');
  edge.addColorStop(1, rgba(mix(p.dark, black, 0.4), 0.62));
  ctx.fillStyle = edge;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();

  if (finish === 'translucent' || finish === 'icy' || finish === 'soapy') {
    const inner = ctx.createRadialGradient(x - r * 0.12, y - r * 0.16, r * 0.05, x, y, r * 0.82);
    inner.addColorStop(0, rgba(p.light, 0.46));
    inner.addColorStop(0.5, rgba(p.light, 0.12));
    inner.addColorStop(1, rgba(p.light, 0));
    ctx.fillStyle = inner;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Sugar grains / frost / glitter are baked inside the ball.
  if (finish === 'frosted' || finish === 'glitter' || finish === 'shimmer' || grain > 0.55) {
    const dots = finish === 'glitter' || finish === 'shimmer' ? 22 : 16;
    for (let i = 0; i < dots; i++) {
      const a = i * 2.39996 + r * 0.07;
      const rr = Math.sqrt((i + 0.5) / dots) * r * 0.82;
      const px = x + Math.cos(a) * rr;
      const py = y + Math.sin(a) * rr;
      ctx.fillStyle = i % 3 ? rgba(mix(p.light, white, 0.6), 0.32 + 0.22 * ((i % 5) / 4)) : rgba(p.dark, 0.2);
      ctx.beginPath();
      ctx.arc(px, py, Math.max(0.5, r * (0.025 + 0.018 * (i % 4))), 0, TAU);
      ctx.fill();
    }
    if (finish === 'glitter' || finish === 'shimmer') {
      star4(ctx, x - r * 0.18, y + r * 0.14, r * 0.16, white, 0.62);
      star4(ctx, x + r * 0.36, y - r * 0.12, r * 0.11, white, 0.52);
    }
  }

  // Baked top-left window shine and a crisp second glint.
  ctx.save();
  ctx.translate(x - r * 0.34, y - r * 0.4);
  ctx.rotate(-0.62);
  const spec = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.36);
  spec.addColorStop(0, 'rgba(255,255,255,0.92)');
  spec.addColorStop(0.45, 'rgba(255,255,255,0.5)');
  spec.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = spec;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.32, r * 0.17, 0, 0, TAU);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = 'rgba(255,255,255,' + (0.34 + gloss * 0.28).toFixed(3) + ')';
  ctx.lineWidth = Math.max(1.2, r * 0.075);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y, r * 0.8, -2.78, -1.98);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.beginPath();
  ctx.arc(x - r * 0.48, y - r * 0.2, Math.max(0.7, r * 0.07), 0, TAU);
  ctx.fill();

  ctx.restore();

  ctx.strokeStyle = rgba(mix(p.dark, black, 0.3), 0.72);
  ctx.lineWidth = Math.max(1.2, r * 0.055);
  ctx.beginPath();
  ctx.arc(x, y, r * 0.975, 0, TAU);
  ctx.stroke();
}

function drawDot(ctx, item) {
  const p = palette(item.colors);
  const tex = item.texture || {};
  glowSpot(ctx, 80, 64, 66, p.glow, 0.34);
  // Two small candy satellites make the single dot feel like a gummy cluster.
  paintedBall(ctx, 39, 95, 10, p, { finish: 'glossy', gloss: 0.9, grain: 0.1 });
  paintedBall(ctx, 123, 35, 8.5, p, { finish: 'glossy', gloss: 0.9, grain: 0.1 });
  paintedBall(ctx, 80, 64, 41, p, tex);
  sparkle(ctx, 120, 92, 7, p.light, 0.9);
  sparkle(ctx, 40, 34, 5, p.glow, 0.8);
}

/* Painted candy sweeper shapes. */
function lineStroke(ctx, x1, y1, x2, y2, color, width, dash, offX, offY) {
  ctx.save();
  ctx.translate(offX || 0, offY || 0);
  ctx.lineCap = 'round';
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

function drawSweeper(ctx, item) {
  const p = palette(item.colors);
  const tex = item.texture || {};
  const shape = item.shape || 'cane';
  const ax = 30, ay = 106, bx = 130, by = 28;
  glowSpot(ctx, 80, 64, 74, p.glow, 0.22);

  if (shape === 'swirl') {
    // Shadow of the stick and lollipop.
    softShadow(ctx, 86, 104, 38, 13, 0.38);
    lineStroke(ctx, 80, 68, 80, 115, 'rgba(5,2,1,0.45)', 12, null, 4, 5);
    lineStroke(ctx, 80, 68, 80, 115, rgba(p.dark, 0.9), 11, null, 0, 0);
    const stick = ctx.createLinearGradient(74, 0, 86, 0);
    stick.addColorStop(0, '#fff3d2');
    stick.addColorStop(0.45, '#f6dcae');
    stick.addColorStop(1, '#b37942');
    lineStroke(ctx, 80, 68, 80, 115, stick, 7.5, null, 0, 0);
    lineStroke(ctx, 79, 72, 79, 108, 'rgba(255,255,255,0.55)', 2.4, null, 0, 0);
    paintedBall(ctx, 80, 52, 35, p, tex);
    // Painted swirl on the candy face.
    ctx.save();
    ctx.beginPath();
    ctx.arc(80, 52, 30, 0, TAU);
    ctx.clip();
    ctx.lineCap = 'round';
    ctx.strokeStyle = rgba(mix(p.dark, [0, 0, 0], 0.18), 0.62);
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    for (let i = 0; i < 44; i++) {
      const a = i * 0.36;
      const rr = 2 + i * 0.6;
      const sx = 80 + Math.cos(a) * rr;
      const sy = 52 + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.strokeStyle = rgba(mix(p.light, [255, 255, 255], 0.45), 0.75);
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i < 44; i++) {
      const a = i * 0.36 + 0.16;
      const rr = 2 + i * 0.6;
      const sx = 80 + Math.cos(a) * rr - 1.4;
      const sy = 52 + Math.sin(a) * rr - 1.6;
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.restore();
    sparkle(ctx, 112, 28, 7, p.light, 0.9);
    sparkle(ctx, 46, 76, 5, p.glow, 0.8);
    return;
  }

  if (shape === 'gold') {
    ctx.save();
    ctx.translate(80, 64);
    ctx.rotate(-0.68);
    softShadow(ctx, 5, 9, 60, 30, 0.4);
    glowSpot(ctx, 0, 0, 62, p.glow, 0.32);
    roundRect(ctx, -53, -21, 106, 42, 12);
    const bar = ctx.createLinearGradient(0, -21, 0, 21);
    bar.addColorStop(0, rgba(mix(p.light, [255, 255, 255], 0.45), 1));
    bar.addColorStop(0.18, rgba(p.light, 1));
    bar.addColorStop(0.5, rgba(p.main, 1));
    bar.addColorStop(0.84, rgba(p.dark, 1));
    bar.addColorStop(1, rgba(mix(p.dark, [15, 8, 4], 0.3), 1));
    ctx.fillStyle = bar;
    ctx.fill();
    ctx.strokeStyle = rgba(mix(p.dark, [10, 5, 2], 0.35), 0.86);
    ctx.lineWidth = 2.2;
    ctx.stroke();
    roundRect(ctx, -46, -14.5, 92, 29, 8);
    ctx.strokeStyle = rgba(mix(p.light, [255, 255, 255], 0.5), 0.56);
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // Top gloss band and embossed centre mark.
    const gloss = ctx.createLinearGradient(0, -18, 0, 2);
    gloss.addColorStop(0, 'rgba(255,255,255,0.62)');
    gloss.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gloss;
    roundRect(ctx, -46, -16, 92, 14, 6);
    ctx.fill();
    ctx.strokeStyle = rgba(mix(p.dark, [60, 30, 10], 0.25), 0.55);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-30, 0);
    ctx.lineTo(30, 0);
    ctx.stroke();
    ctx.fillStyle = rgba(p.light, 0.9);
    ctx.beginPath();
    ctx.arc(-34, 0, 3, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(34, 0, 3, 0, TAU);
    ctx.fill();
    ctx.restore();
    sparkle(ctx, 121, 28, 7, p.light, 0.95);
    sparkle(ctx, 39, 98, 5, p.glow, 0.8);
    return;
  }

  // Soft drop shadows, outline, painted gradient body and glossy top line.
  lineStroke(ctx, ax, ay, bx, by, 'rgba(5,2,1,0.34)', 36, null, 5, 7);
  lineStroke(ctx, ax, ay, bx, by, 'rgba(5,2,1,0.28)', 28, null, 3, 4);
  lineStroke(ctx, ax, ay, bx, by, rgba(mix(p.dark, [10, 5, 2], 0.28), 0.9), 29, null, 0, 0);
  const body = ctx.createLinearGradient(54, 38, 106, 90);
  body.addColorStop(0, rgba(mix(p.light, [255, 255, 255], 0.3), 1));
  body.addColorStop(0.3, rgba(p.light, 1));
  body.addColorStop(0.56, rgba(p.main, 1));
  body.addColorStop(0.86, rgba(p.dark, 1));
  body.addColorStop(1, rgba(mix(p.dark, [10, 5, 2], 0.28), 1));
  lineStroke(ctx, ax, ay, bx, by, body, 23, null, 0, 0);

  if (shape === 'rope') {
    lineStroke(ctx, ax, ay, bx, by, rgba(p.light, 0.85), 5, [4, 13], 0, 0);
    lineStroke(ctx, ax, ay, bx, by, rgba(mix(p.dark, [0, 0, 0], 0.2), 0.42), 2, [4, 13], 0, 3);
    lineStroke(ctx, ax, ay, bx, by, 'rgba(255,255,255,0.42)', 2, [2, 26], -2, -3);
  } else if (shape === 'worm') {
    lineStroke(ctx, ax, ay, bx, by, rgba(mix(p.light, [255, 255, 255], 0.25), 0.88), 14, [15, 13], 0, 0);
    lineStroke(ctx, ax, ay, bx, by, rgba(p.dark, 0.5), 4, [3, 25], 0, 0);
    lineStroke(ctx, ax, ay, bx, by, 'rgba(255,255,255,0.5)', 3, [11, 17], -3, -4);
  } else if (shape === 'mint') {
    lineStroke(ctx, ax, ay, bx, by, rgba(mix(p.light, [255, 255, 255], 0.2), 0.86), 14, null, 0, 0);
    lineStroke(ctx, ax, ay, bx, by, rgba(p.main, 0.95), 9, [8, 12], 0, 0);
    lineStroke(ctx, ax, ay, bx, by, rgba(p.dark, 0.7), 3, [2, 18], 0, 0);
    lineStroke(ctx, ax, ay, bx, by, 'rgba(255,255,255,0.55)', 2.5, [5, 15], -3, -4);
  } else {
    // Cane and taffy: bold candy stripes over a glossy body.
    lineStroke(ctx, ax, ay, bx, by, rgba(mix(p.light, [255, 255, 255], 0.22), 0.94), 20, null, 0, 0);
    lineStroke(ctx, ax, ay, bx, by, rgba(mix(p.main, p.dark, 0.18), 0.96), 18, [8, 14], 0, 0);
    if (shape === 'taffy') {
      lineStroke(ctx, ax, ay, bx, by, rgba(p.light, 0.9), 4, [8, 14], 0, 0);
    }
    lineStroke(ctx, ax, ay, bx, by, 'rgba(255,255,255,0.55)', 3, [5, 17], -3, -4);
  }

  // Sugar speckles and glints.
  if (String(tex.finish || '') === 'glitter' || Number(tex.grain) > 0.55) {
    for (let i = 0; i < 8; i++) {
      const t = (i + 0.5) / 8;
      const px = ax + (bx - ax) * t + ((i % 3) - 1) * 7;
      const py = ay + (by - ay) * t + ((i % 2) ? -6 : 6);
      star4(ctx, px, py, 3.4 + (i % 3), 'rgba(255,255,255,0.85)', 0.85);
    }
  }
  sparkle(ctx, 126, 24, 7, p.light, 0.9);
  sparkle(ctx, 35, 110, 5, p.glow, 0.8);
}

function drawCoin(ctx, item) {
  const p = palette(item.colors);
  const tex = item.texture || {};
  const shape = item.shape || 'drop';
  glowSpot(ctx, 80, 64, 64, p.glow, 0.36);

  if (shape === 'drop') {
    softShadow(ctx, 86, 100, 46, 20, 0.42);
    const drop = function () {
      ctx.beginPath();
      ctx.moveTo(80, 13);
      ctx.bezierCurveTo(110, 48, 124, 76, 98, 100);
      ctx.bezierCurveTo(88, 109, 72, 109, 62, 100);
      ctx.bezierCurveTo(36, 76, 50, 48, 80, 13);
      ctx.closePath();
    };
    drop();
    const g = ctx.createRadialGradient(66, 48, 5, 80, 66, 58);
    g.addColorStop(0, rgba(mix(p.light, [255, 255, 255], 0.5), 1));
    g.addColorStop(0.26, rgba(p.light, 1));
    g.addColorStop(0.56, rgba(p.main, 1));
    g.addColorStop(0.86, rgba(p.dark, 1));
    g.addColorStop(1, rgba(mix(p.dark, [15, 8, 4], 0.32), 1));
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = rgba(mix(p.dark, [10, 5, 2], 0.35), 0.8);
    ctx.lineWidth = 2;
    ctx.stroke();
    // Embossed inner rim, star and shine.
    ctx.save();
    drop();
    ctx.clip();
    ctx.strokeStyle = rgba(p.light, 0.42);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(80, 70, 27, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = rgba(p.dark, 0.3);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? 6 : 15;
      const sx = 80 + Math.cos(a) * rr;
      const sy = 70 + Math.sin(a) * rr;
      if (i) ctx.lineTo(sx, sy); else ctx.moveTo(sx, sy);
    }
    ctx.closePath();
    ctx.fill();
    const gloss = ctx.createRadialGradient(64, 50, 0, 64, 50, 22);
    gloss.addColorStop(0, 'rgba(255,255,255,0.8)');
    gloss.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gloss;
    ctx.beginPath();
    ctx.ellipse(64, 50, 15, 23, -0.35, 0, TAU);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,0.58)';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(64, 37);
    ctx.quadraticCurveTo(55, 48, 53, 60);
    ctx.stroke();
    sparkle(ctx, 116, 28, 7, p.light, 0.95);
    sparkle(ctx, 44, 94, 5, p.glow, 0.8);
    return;
  }

  if (shape === 'wrapped') {
    softShadow(ctx, 84, 100, 54, 18, 0.4);
    // Two wrapper tails with painted folds.
    const tail = function (flip) {
      ctx.save();
      ctx.translate(80, 64);
      ctx.scale(flip ? -1 : 1, 1);
      const g = ctx.createLinearGradient(32, 0, 68, 0);
      g.addColorStop(0, rgba(mix(p.light, [255, 255, 255], 0.35), 1));
      g.addColorStop(0.5, rgba(p.light, 1));
      g.addColorStop(1, rgba(mix(p.main, p.dark, 0.28), 1));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(34, -22);
      ctx.lineTo(66, -12);
      ctx.lineTo(66, 12);
      ctx.lineTo(34, 22);
      ctx.lineTo(44, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = rgba(p.dark, 0.72);
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.strokeStyle = rgba(p.dark, 0.34);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(48, -15);
      ctx.lineTo(58, -8);
      ctx.moveTo(48, 15);
      ctx.lineTo(58, 8);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(42, -17);
      ctx.lineTo(58, -10);
      ctx.stroke();
      ctx.restore();
    };
    tail(false);
    tail(true);
    paintedBall(ctx, 80, 64, 36, p, tex);
    ctx.strokeStyle = rgba(p.dark, 0.28);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(80, 31);
    ctx.quadraticCurveTo(88, 64, 80, 97);
    ctx.stroke();
  } else if (shape === 'cherry') {
    softShadow(ctx, 84, 104, 48, 16, 0.4);
    ctx.lineCap = 'round';
    ctx.strokeStyle = rgba(mix(p.dark, [30, 60, 20], 0.25), 0.95);
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(74, 48);
    ctx.quadraticCurveTo(86, 18, 114, 12);
    ctx.moveTo(74, 48);
    ctx.quadraticCurveTo(66, 24, 46, 18);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(210,255,180,0.36)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(76, 43);
    ctx.quadraticCurveTo(88, 21, 110, 15);
    ctx.stroke();
    // A little leaf.
    ctx.save();
    ctx.translate(92, 25);
    ctx.rotate(-0.55);
    const leaf = ctx.createLinearGradient(0, -7, 0, 7);
    leaf.addColorStop(0, '#b6e86a');
    leaf.addColorStop(1, '#4d9a2a');
    ctx.fillStyle = leaf;
    ctx.beginPath();
    ctx.ellipse(0, 0, 13, 6.2, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(30,70,18,0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.lineTo(8, 0);
    ctx.stroke();
    ctx.restore();
    paintedBall(ctx, 58, 80, 28, p, tex);
    paintedBall(ctx, 100, 74, 29, p, tex);
    sparkle(ctx, 122, 42, 6, p.light, 0.85);
  } else {
    paintedBall(ctx, 80, 64, 41, p, tex);
    // Coin-like inner rim and face.
    ctx.strokeStyle = rgba(mix(p.dark, [0, 0, 0], 0.2), 0.62);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(80, 64, 32, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = rgba(p.light, 0.58);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(80, 64, 29.5, -2.72, -1.36);
    ctx.stroke();
    if (shape === 'lemon') {
      ctx.strokeStyle = rgba(mix(p.dark, [120, 70, 20], 0.3), 0.72);
      ctx.lineWidth = 2.2;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU + 0.2;
        ctx.beginPath();
        ctx.moveTo(80 + Math.cos(a) * 9, 64 + Math.sin(a) * 9);
        ctx.lineTo(80 + Math.cos(a) * 27, 64 + Math.sin(a) * 27);
        ctx.stroke();
      }
      ctx.fillStyle = rgba(p.light, 0.95);
      ctx.beginPath();
      ctx.arc(80, 64, 8, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = rgba(p.dark, 0.5);
      ctx.lineWidth = 1.2;
      ctx.stroke();
    } else if (shape === 'sprinkles') {
      const dots = [
        [62, 47, 4.6, '#fff27a'], [94, 49, 4.2, '#7fe9ff'], [68, 82, 4.7, '#9cff4f'],
        [96, 80, 4.4, '#ffffff'], [51, 72, 4.2, '#ff5fa2'], [86, 66, 4.5, '#ffb347'],
        [108, 62, 3.6, '#ff7ad9'], [58, 58, 3.4, '#fff7d2'], [76, 96, 3.8, '#7fe9ff'],
      ];
      for (const d of dots) {
        ctx.fillStyle = 'rgba(40,20,6,0.32)';
        ctx.beginPath();
        ctx.arc(d[0] + 1, d[1] + 1.6, d[2], 0, TAU);
        ctx.fill();
        ctx.fillStyle = d[3];
        ctx.beginPath();
        ctx.arc(d[0], d[1], d[2], 0, TAU);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.beginPath();
        ctx.arc(d[0] - d[2] * 0.3, d[1] - d[2] * 0.34, d[2] * 0.32, 0, TAU);
        ctx.fill();
      }
      // Sugar crown hint in the middle.
      ctx.strokeStyle = rgba(p.light, 0.8);
      ctx.lineWidth = 1.8;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(66, 72);
      ctx.lineTo(72, 58);
      ctx.lineTo(80, 68);
      ctx.lineTo(88, 58);
      ctx.lineTo(94, 72);
      ctx.closePath();
      ctx.stroke();
    } else {
      // Embossed star seal, like a fresh gold coin.
      ctx.fillStyle = rgba(p.dark, 0.3);
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const rr = i % 2 ? 6 : 17;
        const sx = 80 + Math.cos(a) * rr;
        const sy = 64 + Math.sin(a) * rr;
        if (i) ctx.lineTo(sx, sy); else ctx.moveTo(sx, sy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = rgba(p.light, 0.5);
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }
  sparkle(ctx, 116, 27, 7, p.light, 0.9);
  sparkle(ctx, 42, 98, 5, p.glow, 0.8);
}

/* Theme cards show the actual new in-game look in miniature: a candlelit walnut
   table with a round coin tray in that theme's wood, brass and lamp colours. */
function drawTheme(ctx, item) {
  const p = palette(item.colors);
  const x = 7, y = 7, w = 146, h = 114, r = 20;
  softShadow(ctx, 83, 120, 72, 12, 0.34);

  ctx.save();
  roundRect(ctx, x, y, w, h, r);
  ctx.clip();

  // Table: dark walnut with a warm lamp glow from the upper right.
  const table = ctx.createLinearGradient(x, y, x + w * 0.7, y + h);
  table.addColorStop(0, rgba(mix(p.dark, p.light, 0.12), 1));
  table.addColorStop(0.42, rgba(mix(p.dark, p.main, 0.45), 1));
  table.addColorStop(1, rgba(mix(p.dark, [8, 4, 2], 0.55), 1));
  ctx.fillStyle = table;
  ctx.fillRect(x, y, w, h);

  glowSpot(ctx, 124, 22, 72, p.glow, 0.5);
  glowSpot(ctx, 26, 12, 54, p.light, 0.16);

  // Plank seams and grain.
  ctx.lineCap = 'round';
  for (const py of [y + 39, y + 79]) {
    ctx.fillStyle = 'rgba(10,5,2,0.42)';
    ctx.fillRect(x, py, w, 2.2);
    ctx.fillStyle = rgba(p.light, 0.12);
    ctx.fillRect(x, py + 2.2, w, 1);
  }
  ctx.strokeStyle = rgba(p.dark, 0.34);
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(x + 108, y);
  ctx.lineTo(x + 104, y + h);
  ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const gy = y + 14 + i * 15 + (i % 3) * 2;
    ctx.strokeStyle = i % 2 ? rgba(p.light, 0.10) : 'rgba(12,6,2,0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + 6 + (i % 3) * 9, gy);
    ctx.bezierCurveTo(x + 44, gy - 5, x + 92, gy + 6, x + w - 8, gy - 2);
    ctx.stroke();
  }
  // Two grain knots.
  for (const k of [[32, 30], [128, 96]]) {
    ctx.strokeStyle = 'rgba(12,6,2,0.24)';
    ctx.lineWidth = 1.2;
    for (let j = 0; j < 3; j++) {
      ctx.beginPath();
      ctx.ellipse(k[0], k[1], 6 + j * 4.2, 2.6 + j * 1.8, -0.14, 0, TAU);
      ctx.stroke();
    }
  }

  // Little candle at the top right.
  glowSpot(ctx, 126, 30, 22, p.glow, 0.55);
  const wax = ctx.createLinearGradient(123, 0, 130, 0);
  wax.addColorStop(0, '#fff8e4');
  wax.addColorStop(0.55, '#f6dcae');
  wax.addColorStop(1, '#c8986a');
  ctx.fillStyle = 'rgba(8,4,2,0.35)';
  ctx.beginPath();
  ctx.ellipse(128, 46, 8, 3, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = wax;
  roundRect(ctx, 122.5, 27, 8, 18, 3);
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,52,22,0.55)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(124, 30, 1.6, 12);
  const flame = ctx.createRadialGradient(126.5, 23, 0, 126.5, 23, 9);
  flame.addColorStop(0, 'rgba(255,246,190,0.95)');
  flame.addColorStop(0.35, 'rgba(255,196,96,0.72)');
  flame.addColorStop(0.7, rgba(p.glow, 0.36));
  flame.addColorStop(1, rgba(p.glow, 0));
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.arc(126.5, 23, 9, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#ffb24a';
  ctx.beginPath();
  ctx.moveTo(126.5, 17);
  ctx.bezierCurveTo(131, 22, 129.5, 26.5, 126.5, 26.5);
  ctx.bezierCurveTo(123.5, 26.5, 122, 22, 126.5, 17);
  ctx.fill();
  ctx.fillStyle = '#fff3b4';
  ctx.beginPath();
  ctx.ellipse(126.5, 24, 2, 3, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(40,20,8,0.8)';
  ctx.fillRect(126.2, 25.5, 1.2, 4);

  // Round coin tray in theme colours.
  const tx = 68, ty = 82, tr = 32;
  softShadow(ctx, tx + 5, ty + 8, 40, 15, 0.46);
  const rim = ctx.createLinearGradient(tx - tr, ty - tr, tx + tr, ty + tr);
  rim.addColorStop(0, rgba(mix(p.light, [255, 255, 255], 0.34), 1));
  rim.addColorStop(0.32, rgba(p.light, 1));
  rim.addColorStop(0.62, rgba(p.main, 1));
  rim.addColorStop(0.86, rgba(p.dark, 1));
  rim.addColorStop(1, rgba(mix(p.dark, [8, 4, 2], 0.4), 1));
  ctx.fillStyle = rim;
  ctx.beginPath();
  ctx.arc(tx, ty, tr, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = rgba(mix(p.dark, [8, 4, 2], 0.45), 0.8);
  ctx.lineWidth = 1.8;
  ctx.stroke();
  // Polished metal inlay.
  ctx.strokeStyle = rgba(p.glow, 0.95);
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(tx, ty, tr - 2.2, 0, TAU);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 1.3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(tx, ty, tr - 2.2, -2.7, -1.4);
  ctx.stroke();
  // Dark lined floor.
  const floor = ctx.createRadialGradient(tx - 7, ty - 9, 2, tx, ty, tr - 4.5);
  floor.addColorStop(0, rgba(mix(p.dark, p.main, 0.34), 1));
  floor.addColorStop(0.6, rgba(mix(p.dark, [8, 4, 2], 0.35), 1));
  floor.addColorStop(1, 'rgba(8,4,2,0.92)');
  ctx.fillStyle = floor;
  ctx.beginPath();
  ctx.arc(tx, ty, tr - 4.5, 0, TAU);
  ctx.fill();
  // Warm lamp sheen inside the tray.
  const sheen = ctx.createLinearGradient(tx - 22, ty - 24, tx + 18, ty + 20);
  sheen.addColorStop(0, rgba(p.light, 0.24));
  sheen.addColorStop(0.45, rgba(p.light, 0.02));
  sheen.addColorStop(1, 'rgba(0,0,0,0.22)');
  ctx.fillStyle = sheen;
  ctx.beginPath();
  ctx.arc(tx, ty, tr - 5, 0, TAU);
  ctx.fill();
  // Two tiny coins and the gummy dot.
  for (const c of [[tx - 9, ty + 7, 4.6], [tx + 8, ty + 9, 4.8], [tx + 10, ty - 7, 4.2]]) {
    softShadow(ctx, c[0] + 1, c[1] + 2, c[2] * 1.3, c[2] * 0.6, 0.42);
    const cg = ctx.createRadialGradient(c[0] - c[2] * 0.4, c[1] - c[2] * 0.45, 0.4, c[0], c[1], c[2] * 1.05);
    cg.addColorStop(0, '#fff8cf');
    cg.addColorStop(0.42, '#ffd257');
    cg.addColorStop(0.86, '#dd951c');
    cg.addColorStop(1, '#8f5a12');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(c[0], c[1], c[2], 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,72,10,0.8)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    ctx.beginPath();
    ctx.arc(c[0] - c[2] * 0.32, c[1] - c[2] * 0.36, c[2] * 0.24, 0, TAU);
    ctx.fill();
  }
  softShadow(ctx, tx + 1, ty + 2, 7, 3.4, 0.42);
  const dot = ctx.createRadialGradient(tx - 2, ty - 2.4, 0.5, tx, ty, 6.4);
  dot.addColorStop(0, '#e8ffc4');
  dot.addColorStop(0.36, '#a6ff4c');
  dot.addColorStop(0.8, '#64c822');
  dot.addColorStop(1, '#2d7a0c');
  ctx.fillStyle = dot;
  ctx.beginPath();
  ctx.arc(tx, ty, 6, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(34,16,10,0.92)';
  ctx.beginPath();
  ctx.ellipse(tx - 2.2, ty - 0.2, 1.2, 1.7, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(tx + 2.2, ty - 0.2, 1.2, 1.7, 0, 0, TAU);
  ctx.fill();

  // Warm vignette and top gloss.
  const vig = ctx.createRadialGradient(80, 62, 30, 80, 64, 92);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(0.68, 'rgba(0,0,0,0.08)');
  vig.addColorStop(1, 'rgba(6,3,1,0.56)');
  ctx.fillStyle = vig;
  ctx.fillRect(x, y, w, h);
  const top = ctx.createLinearGradient(0, y, 0, y + 32);
  top.addColorStop(0, 'rgba(255,255,255,0.20)');
  top.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = top;
  ctx.fillRect(x, y, w, 32);

  ctx.restore();

  // Brass frame line around the mini scene.
  roundRect(ctx, x + 1.5, y + 1.5, w - 3, h - 3, r - 1);
  ctx.strokeStyle = rgba(mix(p.light, [255, 255, 255], 0.25), 0.5);
  ctx.lineWidth = 1.6;
  ctx.stroke();
  roundRect(ctx, x, y, w, h, r);
  ctx.strokeStyle = 'rgba(20,10,4,0.62)';
  ctx.lineWidth = 2.2;
  ctx.stroke();
}

function paintedStar(ctx, x, y, r, color, alpha) {
  glowSpot(ctx, x, y, r * 2, color, 0.28);
  softShadow(ctx, x + r * 0.18, y + r * 0.28, r * 1.05, r * 0.6, 0.28);
  const g = ctx.createRadialGradient(x - r * 0.2, y - r * 0.24, r * 0.05, x, y, r);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.4, rgba(mix(color, [255, 255, 255], 0.35), 0.95));
  g.addColorStop(1, rgba(color, 0.95));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x + r * 0.22, y - r * 0.22, x + r, y);
  ctx.quadraticCurveTo(x + r * 0.22, y + r * 0.22, x, y + r);
  ctx.quadraticCurveTo(x - r * 0.22, y + r * 0.22, x - r, y);
  ctx.quadraticCurveTo(x - r * 0.22, y - r * 0.22, x, y - r);
  ctx.fill();
  ctx.strokeStyle = rgba(color, 0.5);
  ctx.lineWidth = 1;
  ctx.stroke();
}

function drawTrail(ctx, item) {
  const p = palette(item.colors);
  const tex = item.texture || {};
  const shape = item.shape || 'none';
  glowSpot(ctx, 80, 64, 64, p.glow, 0.25);

  if (shape === 'none') {
    softShadow(ctx, 81, 78, 34, 13, 0.34);
    glowSpot(ctx, 80, 64, 38, p.glow, 0.3);
    const g = ctx.createRadialGradient(72, 55, 2, 80, 64, 24);
    g.addColorStop(0, rgba(p.light, 0.8));
    g.addColorStop(0.6, rgba(p.main, 0.32));
    g.addColorStop(1, rgba(p.glow, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(80, 64, 24, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = rgba(p.light, 0.6);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(80, 64, 13, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = rgba(p.light, 0.85);
    ctx.beginPath();
    ctx.arc(80, 64, 5.5, 0, TAU);
    ctx.fill();
    sparkle(ctx, 110, 40, 5, p.light, 0.75);
    sparkle(ctx, 50, 90, 4, p.glow, 0.65);
    return;
  }

  if (shape === 'sparkle') {
    paintedStar(ctx, 49, 42, 17, p.light, 1);
    paintedStar(ctx, 102, 37, 13, p.main, 1);
    paintedStar(ctx, 121, 73, 16, p.glow, 1);
    paintedStar(ctx, 65, 96, 13, p.light, 1);
    paintedStar(ctx, 34, 84, 9, p.main, 1);
    paintedStar(ctx, 96, 102, 10, p.glow, 1);
    sparkle(ctx, 82, 24, 4, p.light, 0.8);
    sparkle(ctx, 46, 64, 3.6, p.glow, 0.8);
    return;
  }

  if (shape === 'goo') {
    softShadow(ctx, 84, 104, 48, 14, 0.36);
    paintedBall(ctx, 58, 40, 16, p, { finish: 'glossy', gloss: 0.95, grain: 0.12 });
    paintedBall(ctx, 101, 66, 20, p, tex);
    paintedBall(ctx, 63, 96, 13, p, { finish: 'glossy', gloss: 0.95, grain: 0.12 });
    paintedBall(ctx, 119, 96, 7, p, { finish: 'glossy', gloss: 0.9, grain: 0.1 });
    paintedBall(ctx, 37, 72, 6, p, { finish: 'glossy', gloss: 0.9, grain: 0.1 });
    sparkle(ctx, 124, 34, 6, p.light, 0.85);
    return;
  }

  if (shape === 'bubbles') {
    const list = [[55, 42, 17], [99, 57, 23], [67, 92, 13], [117, 96, 10], [37, 76, 8]];
    for (const b of list) {
      const bx = b[0], by = b[1], br = b[2];
      softShadow(ctx, bx + 2, by + br * 0.94, br * 0.95, br * 0.4, 0.26);
      glowSpot(ctx, bx, by, br * 1.75, p.glow, 0.24);
      ctx.save();
      const g = ctx.createRadialGradient(bx - br * 0.3, by - br * 0.34, br * 0.08, bx, by, br);
      g.addColorStop(0, 'rgba(255,255,255,0.72)');
      g.addColorStop(0.24, rgba(p.light, 0.5));
      g.addColorStop(0.62, rgba(p.main, 0.28));
      g.addColorStop(0.88, rgba(p.dark, 0.3));
      g.addColorStop(1, rgba(p.light, 0.72));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = rgba(p.light, 0.9);
      ctx.lineWidth = Math.max(1.4, br * 0.095);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.82)';
      ctx.lineWidth = Math.max(1.6, br * 0.13);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(bx, by, br * 0.68, -2.65, -1.82);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.beginPath();
      ctx.arc(bx - br * 0.34, by - br * 0.36, Math.max(1.5, br * 0.15), 0, TAU);
      ctx.fill();
      ctx.fillStyle = rgba(p.glow, 0.55);
      ctx.beginPath();
      ctx.arc(bx + br * 0.28, by + br * 0.34, br * 0.12, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    sparkle(ctx, 122, 34, 6, p.light, 0.85);
    return;
  }

  // fizz: scattered painted droplets and sparkles rising upward.
  const pts = [[47, 92, 8, p.main], [70, 72, 10, p.glow], [91, 89, 6.5, p.light], [112, 54, 8.5, p.main],
    [60, 40, 6, p.light], [96, 24, 6, p.glow], [127, 84, 5, p.light], [34, 58, 6, p.main]];
  for (const d of pts) {
    softShadow(ctx, d[0] + 1, d[1] + d[2] * 1.1, d[2] * 1.2, d[2] * 0.55, 0.26);
    glowSpot(ctx, d[0], d[1], d[2] * 2, d[3], 0.26);
    const g = ctx.createRadialGradient(d[0] - d[2] * 0.34, d[1] - d[2] * 0.36, d[2] * 0.08, d[0], d[1], d[2]);
    g.addColorStop(0, 'rgba(255,255,255,0.95)');
    g.addColorStop(0.38, rgba(mix(d[3], [255, 255, 255], 0.32), 0.95));
    g.addColorStop(0.82, rgba(d[3], 0.95));
    g.addColorStop(1, rgba(mix(toRgb(d[3]), p.dark, 0.32), 0.95));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(d[0], d[1], d[2], 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(d[0], d[1], d[2] * 0.7, -2.7, -1.9);
    ctx.stroke();
  }
  sparkle(ctx, 124, 28, 5, p.light, 0.9);
  sparkle(ctx, 42, 28, 4, p.glow, 0.8);
}

export function drawPreview(canvas, item) {
  const ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  if (!ctx || !item || !item.colors) return;
  // A 160x128 backing store matches the card's 5:4 preview niche: no squeezed circles.
  if (canvas.width !== DW || canvas.height !== DH) {
    canvas.width = DW;
    canvas.height = DH;
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, DW, DH);
  if (item.category === 'dot') drawDot(ctx, item);
  else if (item.category === 'sweeper') drawSweeper(ctx, item);
  else if (item.category === 'coin') drawCoin(ctx, item);
  else if (item.category === 'theme') drawTheme(ctx, item);
  else if (item.category === 'trail') drawTrail(ctx, item);
}
