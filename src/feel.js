/*R14F00*/

/*R14F01*/

/*R14F02*/

/*R14F03*/

/*R14F04*/

/*R14F05*/

    const px = cx + Math.cos(a) * (hw + wob), py = top + Math.sin(a) * (1.7 + wob * 0.32);
    if (k) c.lineTo(px, py); else c.moveTo(px, py);
  }
  c.closePath(); c.fill();
  c.fillStyle = wax ? toHex(mixc(wax[1], wax[2], 0.3)) : 'rgba(214,172,120,0.75)';
  c.save(); c.translate(cx + 0.15, top + 0.1); c.scale(1, 0.32); c.beginPath(); c.arc(0, 0, hw * 0.68, 0, TAU); c.fill(); c.restore();
  c.fillStyle = 'rgba(255,252,236,0.8)'; c.beginPath(); c.arc(cx - 2.2, top - 0.25, 0.75, 0, TAU); c.fill();
  c.fillStyle = 'rgba(86,52,22,0.55)'; c.beginPath(); c.arc(cx, top + 0.1, 0.65, 0, TAU); c.fill();
  // wick: tip where the flame sits
  const wx = CANDLE.x + 0.3, wy = CANDLE.y - CANDLE.h - 3.1;
  c.strokeStyle = '#2a1810'; c.lineWidth = 1.05; c.lineCap = 'round';
  c.beginPath(); c.moveTo(cx, top + 0.2); c.quadraticCurveTo(cx + 0.1, top - 1.6, wx, wy); c.stroke();
  c.strokeStyle = 'rgba(120,84,54,0.7)'; c.lineWidth = 0.45;
  c.beginPath(); c.moveTo(cx - 0.2, top - 0.4); c.lineTo(wx - 0.25, wy + 0.7); c.stroke();
  c.fillStyle = 'rgba(255,150,60,0.55)'; c.beginPath(); c.arc(wx, wy, 0.45, 0, TAU); c.fill();
}

// ---------------------------------------------------------------- gummy body sprite (box +-9.6)

function paintGummy(main, light, dark, gloss) {
  const s = makeCanvas(256, 256);
  if (!s) return null;
  const c = s.cx, k = 256 / 19.2;
  c.translate(128, 128); c.scale(k, k);
  const edge = mixc(main, [28, 14, 8], 0.26);
  let g = c.createRadialGradient(0, 0, 5.4, 0, 0, 7.6);
  g.addColorStop(0, rgba(edge, 0.96)); g.addColorStop(0.68, rgba(edge, 0.9)); g.addColorStop(0.86, rgba(edge, 0.42)); g.addColorStop(1, rgba(edge, 0));
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, 7.6, 0, TAU); c.fill();
  c.fillStyle = rgba(mixc(main, [28, 14, 8], 0.12), 0.96); c.beginPath(); c.arc(0, 0, 7.25, 0, TAU); c.fill();
  c.lineWidth = 0.5; c.strokeStyle = 'rgba(18,9,4,0.6)'; c.beginPath(); c.arc(0, 0, 7.5, 0, TAU); c.stroke();
  // body: lit top-left, deeper side, translucent warm belly
  g = c.createRadialGradient(-2.2, -2.5, 0.4, 0, 0, 6.15);
  g.addColorStop(0, rgba(whitec(light, 0.88), 1));
  g.addColorStop(0.17, rgba(mixc(light, main, 0.16), 1));
  g.addColorStop(0.4, rgba(main, 1));
  g.addColorStop(0.7, rgba(main, 1));
  g.addColorStop(0.87, rgba(mixc(main, dark, 0.52), 1));
  g.addColorStop(0.97, rgba(mulc(dark, 0.82), 1));
  g.addColorStop(1, rgba(dark, 0.92));
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, 6, 0, TAU); c.fill();
  // translucent inner glow (light passing through the gummy)
  c.save(); c.beginPath(); c.arc(0, 0, 5.9, 0, TAU); c.clip();
  g = c.createRadialGradient(1.7, 2.5, 0.2, 1.2, 2.1, 4.5);
  g.addColorStop(0, rgba(whitec(main, 0.35), 0.6)); g.addColorStop(0.5, rgba(whitec(main, 0.2), 0.24)); g.addColorStop(1, rgba(whitec(main, 0.2), 0));
  c.fillStyle = g; c.fillRect(-6, -6, 12, 12);
  g = c.createRadialGradient(-2.6, 2.9, 0.1, -2.4, 2.8, 2.6);
  g.addColorStop(0, rgba(whitec(light, 0.5), 0.28)); g.addColorStop(1, rgba(light, 0));
  c.fillStyle = g; c.fillRect(-6, -1, 7, 7);
  c.restore();
  // inner rim shadow for thickness
  g = c.createRadialGradient(-1.4, -1.6, 4.3, 0, 0, 6.05);
  g.addColorStop(0, rgba(dark, 0)); g.addColorStop(0.7, rgba(dark, 0.05)); g.addColorStop(1, rgba(dark, 0.48));
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, 6, 0, TAU); c.fill();
  c.strokeStyle = rgba(whitec(light, 0.55), 0.55); c.lineWidth = 0.5; c.beginPath(); c.arc(0, 0, 5.5, 0, TAU); c.stroke();
  c.save(); c.beginPath(); c.arc(0, 0, 5.9, 0, TAU); c.clip();
  g = c.createLinearGradient(-3, -4, 2.4, 5.2);
  g.addColorStop(0, rgba(dark, 0)); g.addColorStop(0.6, rgba(dark, 0)); g.addColorStop(1, rgba(dark, 0.3));
  c.fillStyle = g; c.fillRect(-6, -6, 12, 12);
  c.restore();
  // glossy highlight (top-left) + glints
  c.fillStyle = 'rgba(255,255,255,' + (0.58 + 0.3 * clamp(gloss, 0, 1)).toFixed(3) + ')';
  c.save(); c.translate(-2.74, -2.28); c.rotate(-0.9); c.scale(1, 0.4); c.beginPath(); c.arc(0, 0, 2.9, 0, TAU); c.fill(); c.restore();
  c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.arc(-3.84, 0.12, 0.72, 0, TAU); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.arc(2.5, -3.5, 0.45, 0, TAU); c.fill();
  c.strokeStyle = rgba(whitec(main, 0.8), 0.55); c.lineWidth = 0.55; c.lineCap = 'round';
  c.beginPath(); c.arc(0, 0, 4.66, 0.5, 1.25); c.stroke();
  return s;
}

// ---------------------------------------------------------------- coins

// Default coin: glossy amber gummy-gold with translucency, inner glow, an embossed crown and a
// specular glint. Drawn in a 128 unit space (x2 = 256 px), coin radius 50 around (64, 64).
function paintCrownCoin(look) {
  const s = makeCanvas(256, 256);
  if (!s) return null;
  const c = s.cx;
  c.scale(2, 2);
  const m = look.m, l = look.l, d = look.d;
  const core = [255, 251, 220], hot = mixc(l, [255, 255, 255], 0.3), amber = m, deep = mixc(m, d, 0.5), edge = mulc(d, 0.72);
  const cx = 64, cy = 64, R = 50;
  // gummy disc thickness: darker amber edge offset down-right
  c.fillStyle = rgba(mulc(d, 0.56), 0.96); c.beginPath(); c.arc(cx + 2.6, cy + 3.1, R, 0, TAU); c.fill();
  c.fillStyle = rgba(deep, 0.98); c.beginPath(); c.arc(cx + 1.6, cy + 2.0, R, 0, TAU); c.fill();
  // translucent gummy body lit from the top-left
  let g = c.createRadialGradient(cx - 17, cy - 19, 3, cx, cy, R * 1.02);
  g.addColorStop(0, rgba(core, 1)); g.addColorStop(0.2, rgba(hot, 1)); g.addColorStop(0.46, rgba(amber, 1));
  g.addColorStop(0.76, rgba(deep, 1)); g.addColorStop(0.93, rgba(edge, 1)); g.addColorStop(1, rgba(mulc(d, 0.56), 1));
  c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fill();
  // inner glow pooling in the belly of the gummy + thick darker edge
  c.save(); c.beginPath(); c.arc(cx, cy, R - 0.6, 0, TAU); c.clip();
  g = c.createRadialGradient(cx + 10, cy + 14, 2, cx + 8, cy + 12, R * 0.78);
  g.addColorStop(0, 'rgba(255,246,198,0.64)'); g.addColorStop(0.45, 'rgba(255,206,90,0.28)'); g.addColorStop(1, 'rgba(255,180,60,0)');
  c.fillStyle = g; c.fillRect(cx - R, cy - R, R * 2, R * 2);
  g = c.createRadialGradient(cx - 6, cy - 7, R * 0.7, cx, cy, R);
  g.addColorStop(0, rgba(edge, 0)); g.addColorStop(0.72, rgba(edge, 0.18)); g.addColorStop(1, rgba(mulc(edge, 0.78), 0.64));
  c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fill();
  c.restore();
  // milled rim beads
  for (let k = 0; k < 28; k++) {

    const a = k * TAU / 28 + 0.08, lx = cx + Math.cos(a) * R * 0.87, ly = cy + Math.sin(a) * R * 0.87;
    c.fillStyle = k % 2 ? rgba(mulc(d, 0.8), 0.3) : 'rgba(255,246,204,0.36)';
    c.beginPath(); c.arc(lx, ly, 1.05, 0, TAU); c.fill();
  }
  // raised rim ring with a lit upper-left and shaded lower-right
  c.lineWidth = 2.6; c.strokeStyle = rgba(deep, 0.55); c.beginPath(); c.arc(cx, cy, R * 0.93, 0, TAU); c.stroke();
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,244,192,0.64)'; c.beginPath(); c.arc(cx, cy, R * 0.92, -2.72, -0.6); c.stroke();
  // sunken face field
  g = c.createRadialGradient(cx - 13, cy - 15, 2, cx, cy, R * 0.8);
  g.addColorStop(0, 'rgba(255,240,176,0.97)'); g.addColorStop(0.36, 'rgba(255,200,74,0.95)'); g.addColorStop(0.72, rgba(mixc(amber, d, 0.28), 0.95)); g.addColorStop(1, rgba(deep, 0.97));
  c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R * 0.8, 0, TAU); c.fill();
  c.lineWidth = 2.0; c.strokeStyle = rgba(mulc(d, 0.7), 0.7); c.beginPath(); c.arc(cx, cy, R * 0.8, 0, TAU); c.stroke();
  c.lineWidth = 1.2; c.strokeStyle = 'rgba(255,248,206,0.5)'; c.beginPath(); c.arc(cx, cy, R * 0.74, 0, TAU); c.stroke();
  // embossed crown: dark shadow copy down-right, raised gold face, light top-left edges
  const crownPath = (ox, oy) => {
    c.beginPath();
    c.moveTo(cx - 19 + ox, cy + 10 + oy);
    c.lineTo(cx - 21 + ox, cy - 9 + oy);
    c.lineTo(cx - 10 + ox, cy - 1 + oy);
    c.lineTo(cx + ox, cy - 19 + oy);
    c.lineTo(cx + 10 + ox, cy - 1 + oy);
    c.lineTo(cx + 21 + ox, cy - 9 + oy);
    c.lineTo(cx + 19 + ox, cy + 10 + oy);
    c.closePath();
    c.moveTo(cx - 18 + ox, cy + 12 + oy);
    c.lineTo(cx + 18 + ox, cy + 12 + oy);
    c.lineTo(cx + 16 + ox, cy + 21 + oy);
    c.lineTo(cx - 16 + ox, cy + 21 + oy);
    c.closePath();
    for (let k = -1; k <= 1; k++) {
      const bx = cx + k * 21 + ox, by = cy + (k === 0 ? -21 : -11) + oy;
      c.moveTo(bx + 3.4, by); c.arc(bx, by, 3.4, 0, TAU);
    }
  };
  c.save(); c.translate(cx, cy + 3); c.scale(1.16, 1.16); c.translate(-cx, -(cy + 3));
  crownPath(1.8, 2.2); c.fillStyle = rgba(mulc(d, 0.5), 0.88); c.fill();
  crownPath(0, 0);
  g = c.createLinearGradient(cx - 20, cy - 22, cx + 20, cy + 22);
  g.addColorStop(0, '#fffef4'); g.addColorStop(0.34, '#fff0a2'); g.addColorStop(0.68, '#ffd052'); g.addColorStop(1, '#f09820');
  c.fillStyle = g; c.fill();
  c.strokeStyle = 'rgba(122,60,8,0.72)'; c.lineWidth = 1.5; c.lineJoin = 'round'; c.stroke();
  c.restore();
  c.lineCap = 'round';
  c.strokeStyle = 'rgba(255,253,236,0.84)'; c.lineWidth = 1.5;
  c.beginPath();
  c.moveTo(cx - 19.4, cy + 8); c.lineTo(cx - 20.6, cy - 6.6);
  c.moveTo(cx - 17.5, cy - 2.6); c.lineTo(cx - 9.6, cy - 5.6);
  c.moveTo(cx - 3.4, cy - 14); c.lineTo(cx, cy - 18.2);
  c.stroke();
  c.strokeStyle = rgba(mulc(d, 0.6), 0.7); c.lineWidth = 1.4;
  c.beginPath(); c.moveTo(cx + 20.2, cy - 6.6); c.lineTo(cx + 18.8, cy + 10.2); c.lineTo(cx + 15.8, cy + 20.4); c.stroke();
  for (const j of [[-10, 4.4], [0, 1.4], [10, 4.4]]) {
    c.fillStyle = rgba(mulc(d, 0.56), 0.78); c.beginPath(); c.arc(cx + j[0], cy + j[1], 2.1, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,251,220,0.94)'; c.beginPath(); c.arc(cx + j[0] - 0.6, cy + j[1] - 0.7, 0.95, 0, TAU); c.fill();
  }
  // glossy sheen, crisp specular glint and a small lower-right reflection
  c.fillStyle = 'rgba(255,255,255,0.86)';
  c.save(); c.translate(cx - 24, cy - 27); c.rotate(-0.62); c.scale(1, 0.42); c.beginPath(); c.arc(0, 0, 17, 0, TAU); c.fill(); c.restore();
  c.fillStyle = 'rgba(255,255,255,0.97)';
  c.beginPath(); c.ellipse(cx - 25, cy - 26, 5.2, 2.5, -0.62, 0, TAU); c.fill();
  c.lineCap = 'round'; c.lineWidth = 2.6; c.strokeStyle = 'rgba(255,255,255,0.58)';
  c.beginPath(); c.arc(cx, cy, R * 0.87, -2.68, -2.02); c.stroke();
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,246,200,0.5)';
  c.beginPath(); c.arc(cx, cy, R * 0.86, -1.9, -1.6); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.74)'; c.beginPath(); c.arc(cx - 17, cy - 33, 2.3, 0, TAU); c.fill();
  c.fillStyle = 'rgba(255,230,150,0.5)'; c.beginPath(); c.arc(cx + 30, cy + 26, 2.6, 0, TAU); c.fill();
  grainOverlay(c, 0, 0, 128, 128, 0.32);
  return s;
}

// Cosmetic coin shapes (lemon, wrapped, sprinkles, cherry). Painted gummy candy in the item colours.
function paintCandyCoin(kind, look) {
  const s = makeCanvas(256, 256);
  if (!s) return null;
  const o = s.cx;
  o.scale(2, 2);
  o.save();
  o.translate(64, 64); o.scale(50 / 44, 50 / 44); o.translate(-64, -64);
  const m = look.m, l = look.l, d = look.d;
  const white = (x, y, r, al) => { o.fillStyle = 'rgba(255,255,255,' + al + ')'; o.beginPath(); o.arc(x, y, r, 0, TAU); o.fill(); };
  const ell = (x, y, r, al, rot) => { o.save(); o.translate(x, y); if (rot) o.rotate(rot); o.scale(1, al / r); o.beginPath(); o.arc(0, 0, r, 0, TAU); o.fill(); o.restore(); };
  const rad = (x, y, a) => {
    const g = o.createRadialGradient(x, y, 3, 64, 68, a);
    g.addColorStop(0, rgba(whitec(l, 0.8), 1)); g.addColorStop(0.17, rgba(l, 1)); g.addColorStop(0.46, rgba(m, 1)); g.addColorStop(0.84, rgba(mulc(m, 0.9), 1)); g.addColorStop(1, rgba(d, 1));
    return g;
  };
  const edge = () => rgba(mixc(d, m, 0.18), 0.95);
  const cast = (cx, cy, rd) => {
    const g = o.createRadialGradient(cx + 2, cy + 2.4, rd * 0.2, cx + 3.2, cy + 3.8, rd * 1.12);
    g.addColorStop(0, 'rgba(10,5,2,0.44)'); g.addColorStop(0.62, 'rgba(10,5,2,0.2)'); g.addColorStop(1, 'rgba(10,5,2,0)');
    o.fillStyle = g; o.beginPath(); o.arc(cx + 3.2, cy + 3.8, rd * 1.12, 0, TAU); o.fill();
  };
  if (kind === 1) {
    // candied lemon slice
    cast(64, 64, 46);
    o.fillStyle = rad(50, 48, 56); o.beginPath(); o.arc(64, 64, 42, 0, TAU); o.fill();
    o.lineWidth = 4.2; o.strokeStyle = edge(); o.beginPath(); o.arc(64, 64, 42, 0, TAU); o.stroke();
    o.lineWidth = 2.0; o.strokeStyle = rgba(whitec(l, 0.5), 0.6); o.beginPath(); o.arc(64, 64, 39.4, -2.5, -1.6); o.stroke();
    o.lineWidth = 4.6; o.strokeStyle = rgba(whitec(l, 0.6), 1); o.beginPath(); o.arc(64, 64, 32, 0, TAU); o.stroke();
    o.strokeStyle = rgba(whitec(l, 0.15), 1); o.lineWidth = 3;
    for (let t = 0; t < 8; t++) {
      const e = t * Math.PI / 4 + 0.2;
      o.beginPath(); o.moveTo(64 + 8 * Math.cos(e), 64 + 8 * Math.sin(e)); o.lineTo(64 + 28 * Math.cos(e), 64 + 28 * Math.sin(e)); o.stroke();
    }

    o.fillStyle = 'rgba(255,255,255,0.93)'; ell(46, 38, 13.5, 6.6, -0.6);
    white(64, 64, 5.8, 0.85); white(82, 82, 3.6, 0.5);
  } else if (kind === 2) {
    // wrapped sweet
    cast(64, 64, 48);
    const fin = (k) => {
      o.fillStyle = rgba(whitec(l, 0.12), 1); o.beginPath(); o.moveTo(64 + 25 * k, 64); o.lineTo(64 + 46 * k, 44); o.lineTo(64 + 43 * k, 64); o.lineTo(64 + 46 * k, 84); o.closePath(); o.fill();
      o.lineWidth = 3.2; o.strokeStyle = edge(); o.stroke();
    };
    fin(-1); fin(1);
    const body = () => { o.save(); o.translate(64, 64); o.scale(1, 0.84); o.beginPath(); o.arc(0, 0, 30.5, 0, TAU); o.restore(); };
    o.fillStyle = rad(52, 48, 42); body(); o.fill();
    o.lineWidth = 4.2; o.strokeStyle = edge(); body(); o.stroke();
    o.lineWidth = 1.8; o.strokeStyle = rgba(whitec(l, 0.5), 0.55); o.beginPath(); o.arc(64, 64, 26, -2.5, -1.7); o.stroke();
    o.fillStyle = 'rgba(255,255,255,0.5)';
    o.beginPath(); o.moveTo(50, 44); o.lineTo(58, 40); o.lineTo(75, 84); o.lineTo(67, 88); o.closePath(); o.fill();
    o.beginPath(); o.moveTo(66, 40); o.lineTo(72, 40); o.lineTo(88, 78); o.lineTo(82, 82); o.closePath(); o.fill();
    o.fillStyle = 'rgba(255,255,255,0.92)'; ell(50, 50, 14.5, 7.4, -0.6); white(79, 79, 4.2, 0.55);
  } else if (kind === 3) {
    // frosted star with sprinkles
    cast(64, 64, 48);
    o.save(); o.translate(64, 65); o.rotate(-Math.PI / 2); o.beginPath();
    for (let t = 0; t < 10; t++) {
      const e = t * Math.PI / 5, a = t % 2 ? 23 : 44;
      if (t) o.lineTo(Math.cos(e) * a, Math.sin(e) * a); else o.moveTo(Math.cos(e) * a, Math.sin(e) * a);
    }
    o.closePath(); o.restore();
    o.fillStyle = rad(52, 50, 52); o.fill();
    o.lineWidth = 4.2; o.strokeStyle = edge(); o.stroke();
    o.lineWidth = 1.8; o.strokeStyle = rgba(whitec(l, 0.55), 0.5); o.beginPath(); o.arc(64, 64, 38, -2.45, -1.75); o.stroke();
    o.fillStyle = 'rgba(255,255,255,0.85)'; ell(51, 46, 12.5, 6.4, -0.6);
    const spr = [[58, 52, 4.6, '#ff5c8a'], [76, 58, 4.2, '#6ee7ff'], [66, 70, 4.6, '#8dff6a'], [50, 70, 3.8, '#ff9a3c'], [74, 82, 4.2, '#c08bff'], [58, 88, 4, '#ff5c8a'], [82, 74, 3.2, '#6ee7ff']];
    for (let e = 0; e < spr.length; e++) {
      o.fillStyle = 'rgba(40,20,6,0.32)'; o.beginPath(); o.arc(spr[e][0] + 0.8, spr[e][1] + 1, spr[e][2], 0, TAU); o.fill();
      o.fillStyle = spr[e][3]; o.beginPath(); o.arc(spr[e][0], spr[e][1], spr[e][2], 0, TAU); o.fill();
      white(spr[e][0] - 1.2, spr[e][1] - 1.4, 1.3, 0.65);
    }
  } else {
    // glossy cherry
    cast(64, 68, 42);
    o.strokeStyle = '#3fbf5e'; o.lineWidth = 5; o.beginPath(); o.moveTo(51, 62); o.quadraticCurveTo(57, 32, 69, 24); o.stroke();
    o.beginPath(); o.moveTo(85, 60); o.quadraticCurveTo(77, 34, 69, 24); o.stroke();
    const leaf = (x, y, a) => { o.save(); o.translate(x, y); o.rotate(a); o.scale(1, 0.55); o.beginPath(); o.arc(0, 0, 15, 0, TAU); o.restore(); };
    o.fillStyle = '#63e07c'; leaf(82, 33, 0.45); o.fill();
    o.lineWidth = 3; o.strokeStyle = 'rgba(30,120,60,0.7)'; leaf(82, 33, 0.45); o.stroke();
    const berry = (x, y, a) => {
      const g = o.createRadialGradient(x - 0.36 * a, y - 0.4 * a, 0.1 * a, x, y, a);
      g.addColorStop(0, rgba(whitec(l, 0.6), 1)); g.addColorStop(0.26, rgba(l, 1)); g.addColorStop(0.5, rgba(m, 1)); g.addColorStop(0.82, rgba(mulc(m, 0.86), 1)); g.addColorStop(1, rgba(d, 1));
      o.fillStyle = g; o.beginPath(); o.arc(x, y, a, 0, TAU); o.fill();
      o.lineWidth = 4.2; o.strokeStyle = edge(); o.beginPath(); o.arc(x, y, a, 0, TAU); o.stroke();
      white(x - 0.34 * a, y - 0.4 * a, 0.32 * a, 0.92); white(x + 0.32 * a, y + 0.3 * a, 0.13 * a, 0.5);
      o.fillStyle = 'rgba(255,255,255,0.85)'; ell(x - 0.36 * a, y - 0.06 * a, 0.36 * a, 0.17 * a, -0.6);
    };
    berry(49, 85, 23.5); berry(85, 80, 19);
  }
  o.restore();
  grainOverlay(o, 0, 0, 128, 128, 0.6);
  return s;
}

// ---------------------------------------------------------------- hot ember-iron sweeper bar

// World sprite box: x -50..50, y -(BAR_H/2 + 1) .. (BAR_H/2 + 1). Painted charred iron with a
// molten orange-red core, cold dark steel end caps, rivets and pitted texture. The visual bar
// thickness stays 2 * HAZARD_HIT_R (minus the same tiny inset as before) so the hit radius and
// the look agree.
function paintEmberBar(c, P) {
  const hh = BAR_H / 2, pad = 0.55, rr = BAR_H * 0.42;
  const x0 = -50 + pad, x1 = 50 - pad, y0 = -hh + pad * 0.5, y1 = hh - pad * 0.5;
  const rnd = rngNum(66114);
  const rrect = () => roundRectPath(c, x0, y0, x1 - x0, y1 - y0, rr);
  c.save(); rrect(); c.clip();
  // charred iron body
  let g = c.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, '#0b0706'); g.addColorStop(0.1, '#1d1210'); g.addColorStop(0.22, '#331b16');
  g.addColorStop(0.36, '#4a1e10'); g.addColorStop(0.5, '#6e260a'); g.addColorStop(0.64, '#451a0d');
  g.addColorStop(0.8, '#28130f'); g.addColorStop(0.92, '#170b09'); g.addColorStop(1, '#060404');
  c.fillStyle = g; c.fillRect(x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2);
  // pitted metal texture on the cooler edges
  for (let k = 0; k < 150; k++) {
    const px = x0 + rnd() * (x1 - x0), py = rnd() < 0.5 ? y0 + rnd() * (y1 - y0) * 0.3 : y1 - rnd() * (y1 - y0) * 0.3;
    c.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,' + (0.12 + 0.2 * rnd()).toFixed(3) + ')' : 'rgba(255,170,110,' + (0.05 + 0.1 * rnd()).toFixed(3) + ')';
    c.beginPath(); c.arc(px, py, 0.08 + 0.2 * rnd(), 0, TAU); c.fill();
  }
  // molten core band along the centre
  g = c.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0.18, 'rgba(255,80,10,0)');
  g.addColorStop(0.3, 'rgba(170,44,8,0.42)');
  g.addColorStop(0.4, 'rgba(240,88,16,0.86)');
  g.addColorStop(0.47, 'rgba(255,156,40,1)');
  g.addColorStop(0.5, 'rgba(255,236,170,1)');
  g.addColorStop(0.53, 'rgba(255,156,40,1)');
  g.addColorStop(0.6, 'rgba(240,88,16,0.86)');
  g.addColorStop(0.7, 'rgba(170,44,8,0.42)');
  g.addColorStop(0.82, 'rgba(255,80,10,0)');
  c.fillStyle = g; c.fillRect(x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2);
  // molten mottling: bright hot pools
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 30; k++) {
    const px = x0 + 8 + rnd() * (x1 - x0 - 16), py = (rnd() - 0.5) * BAR_H * 0.28, rd = 0.5 + rnd() * 1.4;
    const hg = c.createRadialGradient(px, py, 0, px, py, rd);
    hg.addColorStop(0, 'rgba(255,246,196,' + (0.3 + 0.45 * rnd()).toFixed(3) + ')');

    hg.addColorStop(0.55, 'rgba(255,140,36,' + (0.16 + 0.2 * rnd()).toFixed(3) + ')');
    hg.addColorStop(1, 'rgba(255,90,20,0)');
    c.fillStyle = hg; c.beginPath(); c.arc(px, py, rd, 0, TAU); c.fill();
  }
  c.restore();
  // scale cracks across the glow
  c.lineCap = 'round';
  for (let k = 0; k < 26; k++) {
    const px = x0 + 9 + rnd() * (x1 - x0 - 18), w = 0.5 + rnd() * 1.4, sl = (rnd() - 0.5) * 1.2;
    c.strokeStyle = 'rgba(22,8,6,' + (0.28 + 0.34 * rnd()).toFixed(3) + ')'; c.lineWidth = 0.12 + 0.16 * rnd();
    c.beginPath(); c.moveTo(px, -w); c.lineTo(px + sl, w); c.stroke();
  }
  // cold dark steel end caps
  const capW = 7.4;
  for (const side of [-1, 1]) {
    const ex = side < 0 ? x0 : x1 - capW;
    g = c.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, '#20262c'); g.addColorStop(0.12, '#6b7782'); g.addColorStop(0.24, '#a8b4be');
    g.addColorStop(0.4, '#59636d'); g.addColorStop(0.58, '#333b43'); g.addColorStop(0.8, '#1b2026'); g.addColorStop(1, '#07090b');
    c.fillStyle = g; c.fillRect(ex, y0 - 1, capW, y1 - y0 + 2);
    // hot bleed from the core into the cap
    const bx = side < 0 ? ex + capW : ex, bw = side < 0 ? -capW : capW;
    const bg = c.createLinearGradient(bx, 0, bx + bw, 0);
    bg.addColorStop(0, 'rgba(255,120,30,0.62)'); bg.addColorStop(0.4, 'rgba(255,90,20,0.22)'); bg.addColorStop(1, 'rgba(255,80,20,0)');
    c.fillStyle = bg; c.fillRect(Math.min(bx, bx + bw), y0 - 1, capW, y1 - y0 + 2);
    // cool sheen line along the top of the cap
    c.strokeStyle = 'rgba(214,228,240,0.5)'; c.lineWidth = 0.16;
    c.beginPath(); c.moveTo(ex + 1.2, y0 + 0.42); c.lineTo(ex + capW - 1.2, y0 + 0.42); c.stroke();
    // rivet
    const rx = side < 0 ? x0 + capW * 0.48 : x1 - capW * 0.48;
    const rg = c.createRadialGradient(rx - 0.16, -0.28, 0.04, rx, 0, 0.62);
    rg.addColorStop(0, '#e4ecf2'); rg.addColorStop(0.5, '#7c8894'); rg.addColorStop(1, '#1c2228');
    c.fillStyle = rg; c.beginPath(); c.arc(rx, 0, 0.56, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(4,6,8,0.8)'; c.lineWidth = 0.14; c.beginPath(); c.arc(rx, 0, 0.58, 0, TAU); c.stroke();
    // dark seam between cap and molten body
    const sx = side < 0 ? x0 + capW : x1 - capW;
    c.strokeStyle = 'rgba(8,4,3,0.7)'; c.lineWidth = 0.34; c.beginPath(); c.moveTo(sx, y0); c.lineTo(sx, y1); c.stroke();
  }
  // darker foot and top edge for roundness
  g = c.createLinearGradient(0, y0, 0, y0 + BAR_H * 0.16);
  g.addColorStop(0, 'rgba(4,3,3,0.9)'); g.addColorStop(1, 'rgba(4,3,3,0)');
  c.fillStyle = g; c.fillRect(x0 - 1, y0 - 1, x1 - x0 + 2, BAR_H * 0.16 + 1);
  g = c.createLinearGradient(0, y1 - BAR_H * 0.2, 0, y1);
  g.addColorStop(0, 'rgba(3,2,2,0)'); g.addColorStop(1, 'rgba(3,2,2,0.92)');
  c.fillStyle = g; c.fillRect(x0 - 1, y1 - BAR_H * 0.2, x1 - x0 + 2, BAR_H * 0.2 + 1);
  c.restore();
  rrect(); c.lineWidth = 0.3; c.strokeStyle = 'rgba(5,3,3,0.92)'; c.stroke();
  grainOverlay(c, -50, y0, 100, y1 - y0, 0.75);
}

// ---------------------------------------------------------------- dark walnut table (screen space, CSS px)

function paintTable(c, P, L) {
  const W = L.w, H = L.h, UI = L.ui, CX = L.cx, CY = L.cy, SC = L.s, RR = L.R;
  const rnd = rngText(P.key + (P.surface && P.surface !== 'wood' ? '|table14p' : '|table14'));
  // dark walnut base from the theme wood, deepened for the candle-lit table
  const wt = mulc(P.woodTop, 0.56), wm = mulc(P.woodMid, 0.5), wb = mulc(P.woodBot, 0.48);
  let g = c.createLinearGradient(0, 0, W * 0.35, H);
  g.addColorStop(0, rgba(mixc(wt, [255, 214, 160], 0.08), 1));
  g.addColorStop(0.24, rgba(wt, 1));
  g.addColorStop(0.55, rgba(wm, 1));
  g.addColorStop(0.84, rgba(mulc(wb, 1.05), 1));
  g.addColorStop(1, rgba(mulc(wb, 0.68), 1));
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  // broad painted brush strokes following the planks
  for (let k = 0; k < 18; k++) {
    const y0 = rnd() * H, bh = (10 + 40 * rnd()) * UI, lit = rnd() < 0.5;
    const lg = c.createLinearGradient(0, y0, W, y0 + (rnd() - 0.5) * 22);
    lg.addColorStop(0, lit ? rgba(mixc(wt, P.grainLight, 0.35), 0) : rgba(mulc(wb, 0.5), 0));
    lg.addColorStop(0.3 + rnd() * 0.3, lit ? rgba(mixc(wt, P.grainLight, 0.35), 0.05 + 0.06 * rnd()) : rgba(mulc(wb, 0.5), 0.07 + 0.09 * rnd()));
    lg.addColorStop(1, lit ? rgba(wt, 0) : rgba(wb, 0));
    c.fillStyle = lg; c.fillRect(0, y0, W, bh);
  }
  // planks: tone shift, dark seam, light lip, occasional butt joint
  const planks = Math.max(4, Math.round(H / (150 * UI)));
  const ph = H / planks;
  for (let k = 0; k < planks; k++) {
    const y = k * ph;
    c.fillStyle = k % 2 ? 'rgba(0,0,0,0.06)' : 'rgba(255,214,160,0.032)';
    c.fillRect(0, y, W, ph);
    const tint = rnd();
    c.fillStyle = tint < 0.5 ? 'rgba(255,210,150,' + (0.02 + 0.04 * tint).toFixed(3) + ')' : 'rgba(12,6,2,' + (0.03 + 0.055 * (tint - 0.5)).toFixed(3) + ')';
    c.fillRect(0, y, W, ph);
    const sw = Math.max(1.4, 2.4 * UI);
    c.fillStyle = 'rgba(10,5,2,0.28)'; c.fillRect(0, y, W, sw * 2.2);
    c.fillStyle = 'rgba(8,4,2,0.66)'; c.fillRect(0, y + sw * 0.45, W, sw);
    c.fillStyle = 'rgba(255,214,160,0.12)'; c.fillRect(0, y + sw * 1.75, W, Math.max(1, sw * 0.5));
    if (rnd() < 0.6) {
      const jx = W * (0.1 + 0.8 * rnd());
      c.fillStyle = 'rgba(8,4,2,0.46)'; c.fillRect(jx, y, Math.max(1, 1.5 * UI), ph);
      c.fillStyle = 'rgba(255,214,160,0.09)'; c.fillRect(jx + Math.max(1, 1.5 * UI), y, Math.max(1, UI), ph);
    }
  }
  // long flowing grain lines across the table
  for (let k = 0; k < 16; k++) {
    const y0 = rnd() * H, amp = (3 + 8 * rnd()) * UI, light = rnd() < 0.3;
    c.strokeStyle = light ? rgba(P.grainLight, 0.04 + 0.06 * rnd()) : rgba(P.grainDark, 0.09 + 0.13 * rnd());
    c.lineWidth = 0.5 + 1.3 * rnd(); c.lineCap = 'round';
    c.beginPath(); c.moveTo(-W * 0.05, y0);
    c.bezierCurveTo(W * 0.28, y0 + (rnd() * 2 - 1) * amp, W * 0.64, y0 + (rnd() * 2 - 1) * amp, W * 1.05, y0 + (rnd() * 2 - 1) * amp * 0.5);
    c.stroke();
  }
  // shorter grain strokes with varied width and darkness
  const grainN = Math.round(90 + 56 * UI);
  for (let k = 0; k < grainN; k++) {
    const y0 = rnd() * H, x0 = -W * 0.1 + rnd() * W * 0.9, len = W * (0.16 + 0.62 * rnd());
    const amp = (2.5 + 10 * rnd()) * UI, light = rnd() < 0.3;
    c.strokeStyle = light ? rgba(P.grainLight, 0.045 + 0.075 * rnd()) : rgba(P.grainDark, 0.08 + 0.2 * rnd());

/*R14F10*/

/*R14F11*/

/*R14F12*/

/*R14F13*/

/*R14F14*/

/*R14F15*/

/*R14F16*/

/*R14F17*/

/*R14F18*/

/*R14F19*/

/*R14F20*/

/*R14F21*/

/*R14F22*/

/*R14F23*/

/*R14F24*/

