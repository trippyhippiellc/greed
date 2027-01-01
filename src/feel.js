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

/*R14F08*/

/*R14F09*/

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

