// GREED shop and menu previews (round 2): small canvas drawings for every cosmetic item.
// Uses only the item's category, shape key and colours from src/cosmetics.js.

const TAU = Math.PI * 2;

export function drawPreview(canvas, item) {
  const ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  if (!ctx || !item || !item.colors) return;
  const c = item.colors;
  ctx.clearRect(0, 0, 128, 128);
  if (item.category === 'dot') drawDot(ctx, c);
  else if (item.category === 'sweeper') drawSweeper(ctx, c, item.shape);
  else if (item.category === 'coin') drawCoin(ctx, c, item.shape);
  else if (item.category === 'theme') drawTheme(ctx, c);
  else if (item.category === 'trail') drawTrail(ctx, c, item.shape);
}

function rgba(hex, a) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '#ffffff'));
  const n = m ? parseInt(m[1], 16) : 0xffffff;
  return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
}

function ball(ctx, x, y, r, c) {
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.12, x, y, r);
  g.addColorStop(0, c.light);
  g.addColorStop(0.5, c.main);
  g.addColorStop(1, c.dark);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.62)';
  ctx.beginPath();
  ctx.ellipse(x - r * 0.34, y - r * 0.4, r * 0.26, r * 0.15, -0.6, 0, TAU);
  ctx.fill();
}

function band(ctx, c, width, dash, color) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.moveTo(22, 106);
  ctx.lineTo(106, 26);
  ctx.stroke();
  ctx.restore();
}

function drawDot(ctx, c) {
  ctx.fillStyle = rgba(c.glow, 0.25);
  ctx.beginPath();
  ctx.arc(64, 64, 54, 0, TAU);
  ctx.fill();
  ball(ctx, 64, 64, 40, c);
}

function drawSweeper(ctx, c, shape) {
  if (shape === 'swirl') {
    ctx.strokeStyle = c.dark;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(64, 72);
    ctx.lineTo(64, 118);
    ctx.stroke();
    ball(ctx, 64, 56, 40, c);
    ctx.strokeStyle = c.light;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < 42; i++) {
      const a = i * 0.34;
      const rr = 3 + i * 0.62;
      const x = 64 + Math.cos(a) * rr;
      const y = 56 + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    return;
  }
  if (shape === 'gold') {
    ctx.save();
    ctx.translate(64, 64);
    ctx.rotate(-0.78);
    ctx.fillStyle = rgba(c.glow, 0.3);
    ctx.fillRect(-56, -22, 112, 44);
    const g = ctx.createLinearGradient(0, -20, 0, 20);
    g.addColorStop(0, c.light);
    g.addColorStop(0.5, c.main);
    g.addColorStop(1, c.dark);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(-52, -20, 104, 40, 9);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath();
    ctx.roundRect(-44, -14, 76, 6, 3);
    ctx.fill();
    ctx.restore();
    return;
  }
  band(ctx, c, 30, null, c.dark);
  band(ctx, c, 22, null, c.main);
  if (shape === 'rope') {
    band(ctx, c, 5, [3, 11], c.light);
  } else if (shape === 'worm') {
    band(ctx, c, 16, [14, 12], c.light);
    band(ctx, c, 6, [3, 23], c.dark);
  } else if (shape === 'mint') {
    band(ctx, c, 18, null, c.light);
    band(ctx, c, 9, [8, 12], c.main);
    band(ctx, c, 3, [2, 18], c.dark);
  } else {
    /* cane and taffy: bold candy stripes */
    band(ctx, c, 22, null, c.light);
    band(ctx, c, 20, [7, 13], c.main);
    if (shape === 'taffy') band(ctx, c, 5, [7, 13], rgba(c.light, 0.9));
  }
}

function drawCoin(ctx, c, shape) {
  ctx.fillStyle = rgba(c.glow, 0.25);
  ctx.beginPath();
  ctx.arc(64, 64, 54, 0, TAU);
  ctx.fill();
  if (shape === 'drop') {
    ctx.beginPath();
    ctx.moveTo(64, 16);
    ctx.bezierCurveTo(96, 52, 102, 78, 64, 104);
    ctx.bezierCurveTo(26, 78, 32, 52, 64, 16);
    ctx.closePath();
    const g = ctx.createRadialGradient(52, 52, 6, 64, 64, 52);
    g.addColorStop(0, c.light);
    g.addColorStop(0.5, c.main);
    g.addColorStop(1, c.dark);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.beginPath();
    ctx.ellipse(50, 54, 11, 7, -0.7, 0, TAU);
    ctx.fill();
    return;
  }
  if (shape === 'wrapped') {
    ctx.fillStyle = c.light;
    ctx.beginPath();
    ctx.moveTo(38, 46); ctx.lineTo(12, 30); ctx.lineTo(12, 98); ctx.lineTo(38, 82); ctx.closePath();
    ctx.moveTo(90, 46); ctx.lineTo(116, 30); ctx.lineTo(116, 98); ctx.lineTo(90, 82); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = rgba(c.dark, 0.55);
    ctx.beginPath();
    ctx.moveTo(30, 52); ctx.lineTo(12, 40); ctx.lineTo(12, 62); ctx.closePath();
    ctx.moveTo(98, 52); ctx.lineTo(116, 40); ctx.lineTo(116, 62); ctx.closePath();
    ctx.fill();
    ball(ctx, 64, 64, 34, c);
    return;
  }
  if (shape === 'cherry') {
    ctx.strokeStyle = c.dark;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(62, 44); ctx.quadraticCurveTo(74, 18, 96, 14);
    ctx.moveTo(62, 44); ctx.quadraticCurveTo(52, 24, 36, 22);
    ctx.stroke();
    ball(ctx, 46, 78, 27, c);
    ball(ctx, 84, 72, 27, c);
    return;
  }
  ball(ctx, 64, 64, 40, c);
  if (shape === 'lemon') {
    ctx.strokeStyle = rgba(c.dark, 0.75);
    ctx.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU + 0.2;
      ctx.beginPath();
      ctx.moveTo(64 + Math.cos(a) * 9, 64 + Math.sin(a) * 9);
      ctx.lineTo(64 + Math.cos(a) * 36, 64 + Math.sin(a) * 36);
      ctx.stroke();
    }
    ctx.fillStyle = c.light;
    ctx.beginPath();
    ctx.arc(64, 64, 9, 0, TAU);
    ctx.fill();
    return;
  }
  if (shape === 'sprinkles') {
    const dots = [[46, 44, '#fff27a'], [80, 46, '#7fe9ff'], [58, 78, '#9cff4f'], [84, 76, '#ffffff'], [44, 70, '#ff5fa2'], [70, 60, '#ffb347']];
    for (const [x, y, col] of dots) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, TAU);
      ctx.fill();
    }
  }
}

function drawTheme(ctx, c) {
  const g = ctx.createLinearGradient(0, 14, 0, 114);
  g.addColorStop(0, c.main);
  g.addColorStop(0.65, c.dark);
  g.addColorStop(1, '#0a0508');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(12, 14, 104, 100, 24);
  ctx.fill();
  const gl = ctx.createRadialGradient(64, 92, 4, 64, 92, 56);
  gl.addColorStop(0, rgba(c.glow, 0.6));
  gl.addColorStop(1, rgba(c.glow, 0));
  ctx.fillStyle = gl;
  ctx.fill();
  ctx.strokeStyle = c.light;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(64, 66, 34, Math.PI * 0.15, Math.PI * 0.95);
  ctx.stroke();
  ctx.strokeStyle = rgba(c.light, 0.45);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(64, 66, 24, Math.PI * 0.15, Math.PI * 0.95);
  ctx.stroke();
  ball(ctx, 64, 66, 12, { main: c.glow, light: c.light, dark: c.dark });
}

function star(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x + r * 0.22, y - r * 0.22, x + r, y);
  ctx.quadraticCurveTo(x + r * 0.22, y + r * 0.22, x, y + r);
  ctx.quadraticCurveTo(x - r * 0.22, y + r * 0.22, x - r, y);
  ctx.quadraticCurveTo(x - r * 0.22, y - r * 0.22, x, y - r);
  ctx.fill();
}

function drawTrail(ctx, c, shape) {
  if (shape === 'none') {
    ctx.fillStyle = rgba(c.light, 0.35);
    ctx.beginPath();
    ctx.arc(64, 64, 10, 0, TAU);
    ctx.fill();
    return;
  }
  if (shape === 'sparkle') {
    star(ctx, 42, 46, 15, c.light); star(ctx, 84, 58, 20, c.main); star(ctx, 54, 86, 13, c.glow); star(ctx, 92, 92, 10, c.light); star(ctx, 28, 76, 8, c.main);
    return;
  }
  if (shape === 'goo') {
    for (const [x, y, r] of [[50, 38, 13], [78, 62, 16], [54, 88, 12]]) {
      ctx.fillStyle = rgba(c.glow, 0.3);
      ctx.beginPath(); ctx.arc(x, y, r + 6, 0, TAU); ctx.fill();
      ball(ctx, x, y, r, c);
    }
    return;
  }
  if (shape === 'bubbles') {
    for (const [x, y, r] of [[44, 46, 16], [82, 58, 22], [56, 88, 12], [94, 94, 9]]) {
      ctx.fillStyle = rgba(c.main, 0.22);
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      ctx.strokeStyle = c.light;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = c.light;
      ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.4, r * 0.2, 0, TAU); ctx.fill();
    }
    return;
  }
  /* fizz: scattered little bubbles popping upward */
  const pts = [[40, 86, 5, c.main], [56, 66, 7, c.glow], [74, 82, 4, c.light], [88, 52, 6, c.main], [52, 40, 4, c.light], [76, 28, 4, c.glow], [98, 76, 3, c.light], [32, 58, 4, c.main]];
  for (const [x, y, r, col] of pts) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }
}
