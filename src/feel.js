/*R14F00*/

/*R14F01*/

    innerTop: col(e.innerTop, [78, 44, 21]), innerBot: col(e.innerBot, [40, 20, 10]),
    accent: col(e.accent, [255, 209, 102]), accentStrong: col(e.accentStrong, [168, 98, 0]),
    glow: col(e.glow, [255, 190, 112]),
    surface: e.surface || 'wood', premium: !!e.surface,
    metal: METALS_RGB[e.rim] || METALS_RGB.brass,
    wax: wx, flame: fl && fl.length === 8 ? { top: fl[0], topD: fl[1], mid: fl[2], midD: fl[3], deep: fl[4], deepD: fl[5], inn: fl[6], innD: fl[7] } : null
  };
}

// ---------------------------------------------------------------- grain tile (kills flat fills)

let GRAIN_CV = null;
function grainTile() {
  if (GRAIN_CV) return GRAIN_CV;
  try {
    if (typeof document === 'undefined' || !document.createElement) return null;
    const cv = document.createElement('canvas');
    cv.width = 128; cv.height = 128;
    const cx = cv.getContext('2d');
    if (!cx || typeof cx.createImageData !== 'function') return null;
    const img = cx.createImageData(128, 128);
    const d = img.data, rnd = rngNum(99173);
    for (let i = 0; i < 128 * 128; i++) {
      const v = rnd() * 2 - 1;              // -1..1
      const a = Math.abs(v);
      const light = v > 0;
      d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = light ? 255 : 0;
      d[i * 4 + 3] = Math.round(a * a * 46);
    }
    cx.putImageData(img, 0, 0);
    GRAIN_CV = cv;
    return cv;
  } catch (err) { return null; }
}
function grainOverlay(c, x, y, w, h, alpha) {
  const tile = grainTile();
  if (!tile || typeof c.createPattern !== 'function') return;
  try {
    c.save();
    c.globalAlpha = alpha;
    c.globalCompositeOperation = 'source-atop';
    c.fillStyle = c.createPattern(tile, 'repeat');
    c.fillRect(x, y, w, h);
    c.restore();
  } catch (err) { try { c.restore(); } catch (e2) { /* ignore */ } }
}
// ---------------------------------------------------------------- offscreen sprite helpers

function makeCanvas(w, h) {
  if (typeof document === 'undefined' || !document.createElement) return null;
  const cv = document.createElement('canvas');
  cv.width = Math.max(1, Math.round(w));
  cv.height = Math.max(1, Math.round(h));
  const cx = cv.getContext('2d');
  if (!cx) return null;
  cx.lineJoin = 'round';
  cx.lineCap = 'butt';
  return { cv: cv, cx: cx };
}

function makeGlow(rgb) {
  const s = makeCanvas(128, 128);
  if (!s) return null;
  const c = s.cx;
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, rgba(rgb, 0.95));
  g.addColorStop(0.25, rgba(rgb, 0.5));
  g.addColorStop(0.55, rgba(rgb, 0.16));
  g.addColorStop(1, rgba(rgb, 0));
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
  return s.cv;
}

// ---------------------------------------------------------------- velvet tray lining

function paintFloor(c, P) {
  const rnd = rngText(P.key + '|lining14');
  const surf = P.surface || 'wood';
  const dark = P.grainDark, light = P.grainLight;
  const fTop = greyc(P.innerTop, 0.56, 0.72), fBot = greyc(P.innerBot, 0.56, 0.6);
  c.save();
  c.beginPath(); c.arc(0, 0, 100.2, 0, TAU); c.clip();
  // deep velvet base, lit from the top-left
  let g = c.createLinearGradient(-64, -76, 60, 94);
  g.addColorStop(0, rgba(mixc(fTop, P.lamp, 0.15 + 0.1 * P.lampA / 0.42), 1));
  g.addColorStop(0.34, rgba(fTop, 1));
  g.addColorStop(0.72, rgba(fBot, 1));
  g.addColorStop(1, rgba(mulc(fBot, 0.6), 1));
  c.fillStyle = g; c.fillRect(-102, -102, 204, 204);
  // painted mottling: velvet crush marks, light and dark pools
  for (let k = 0; k < 30; k++) {
    const x = -88 + rnd() * 176, y = -88 + rnd() * 176, rd = 7 + rnd() * 17, lit = rnd() < 0.45;
    const gg = c.createRadialGradient(x, y, 0, x, y, rd);
    gg.addColorStop(0, lit ? rgba(mixc(fTop, light, 0.5), 0.05 + 0.05 * rnd()) : rgba([0, 0, 0], 0.06 + 0.08 * rnd()));
    gg.addColorStop(1, lit ? rgba(fTop, 0) : rgba([0, 0, 0], 0));
    c.fillStyle = gg; c.fillRect(x - rd, y - rd, rd * 2, rd * 2);
  }
  // velvet nap: fine short fibres
  for (let k = 0; k < 210; k++) {
    const x = -95 + rnd() * 190, y = -95 + rnd() * 190, a = rnd() * TAU, len = 1.4 + rnd() * 4.2, lit = rnd() < 0.46;
    c.strokeStyle = lit ? rgba(mixc(fTop, light, 0.5), 0.035 + 0.055 * rnd()) : rgba([0, 0, 0], 0.045 + 0.08 * rnd());
    c.lineWidth = 0.32 + 0.3 * rnd(); c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); c.stroke();
  }
  for (let k = 0; k < 260; k++) {
    const x = -95 + rnd() * 190, y = -95 + rnd() * 190;
    c.fillStyle = rnd() < 0.5 ? rgba(mixc(fTop, light, 0.6), 0.035 + 0.045 * rnd()) : rgba([0, 0, 0], 0.05 + 0.07 * rnd());
    c.beginPath(); c.arc(x, y, 0.3 + 0.5 * rnd(), 0, TAU); c.fill();
  }
  // premium linings keep their material
  if (surf === 'gilded') {
    for (let k = 0; k < 100; k++) {
      const gx = -94 + rnd() * 188, gy = -94 + rnd() * 188;
      c.fillStyle = rgba([255, 226, 140], 0.2 + 0.42 * rnd()); c.beginPath(); c.arc(gx, gy, 0.32 + 0.5 * rnd(), 0, TAU); c.fill();
    }
    g = c.createLinearGradient(-74, -84, 48, 78);
    g.addColorStop(0, rgba(light, 0.16)); g.addColorStop(0.42, rgba(light, 0.04)); g.addColorStop(1, rgba(light, 0));
    c.fillStyle = g; c.fillRect(-102, -102, 204, 204);
  } else if (surf === 'ruby') {
    for (let k = 0; k < 200; k++) {
      const gx = -95 + rnd() * 190, gy = -93 + rnd() * 186, gl = 3.4 + rnd() * 8;
      c.strokeStyle = rnd() < 0.5 ? rgba([255, 150, 164], 0.04 + 0.06 * rnd()) : rgba(dark, 0.08 + 0.1 * rnd());
      c.lineWidth = 0.45 + 0.5 * rnd(); c.lineCap = 'round';
      c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + (rnd() - 0.5) * 1.4, gy + gl); c.stroke();
    }
    g = c.createLinearGradient(-76, -84, 48, 78);
    g.addColorStop(0, rgba(P.lamp, 0.17)); g.addColorStop(0.4, rgba(P.lamp, 0.05)); g.addColorStop(0.74, rgba(P.lamp, 0.01)); g.addColorStop(1, rgba(dark, 0.24));
    c.fillStyle = g; c.fillRect(-102, -102, 204, 204);
  } else if (surf === 'jade') {
    g = c.createLinearGradient(-90, -74, 72, 68);
    g.addColorStop(0, 'rgba(214,255,236,0.14)'); g.addColorStop(0.28, 'rgba(214,255,236,0.02)');
    g.addColorStop(0.5, 'rgba(214,255,236,0.09)'); g.addColorStop(0.66, 'rgba(214,255,236,0)');
    g.addColorStop(1, 'rgba(2,20,14,0.34)');
    c.fillStyle = g; c.fillRect(-102, -102, 204, 204);
    for (let k = 0; k < 7; k++) {
      const oy = -82 + k * 25 + rnd() * 9;

      c.strokeStyle = rgba([200, 255, 230], 0.05 + 0.07 * rnd()); c.lineWidth = 1.6 + rnd() * 2.8; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-88, oy + 10); c.bezierCurveTo(-40, oy - 6, 30, oy + 8, 88, oy - 8); c.stroke();
    }
  }
  // soft cloth sheen: light top-left, shade bottom-right
  g = c.createLinearGradient(-86, -90, 74, 84);
  g.addColorStop(0, rgba(whitec(P.lamp, 0.45), 0.09 * (0.6 + P.lampA)));
  g.addColorStop(0.4, rgba(P.lamp, 0.025)); g.addColorStop(0.66, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.24)');
  c.fillStyle = g; c.fillRect(-102, -102, 204, 204);
  // lamp pool from the top-left, kept low so the lining stays dark
  g = c.createRadialGradient(-42, -54, 2, -38, -48, 128);
  g.addColorStop(0, rgba(P.lamp, 0.56 * P.lampA)); g.addColorStop(0.42, rgba(P.lamp, 0.13 * P.lampA)); g.addColorStop(1, rgba(P.lamp, 0));
  c.fillStyle = g; c.fillRect(-102, -102, 204, 204);
  // candle spill from the top-right
  g = c.createRadialGradient(60, -84, 0, 54, -76, 54);
  g.addColorStop(0, rgba(P.glow, 0.22 * (0.55 + P.lampA))); g.addColorStop(0.5, rgba(P.glow, 0.08 * (0.55 + P.lampA))); g.addColorStop(1, rgba(P.glow, 0));
  c.fillStyle = g; c.fillRect(-102, -102, 204, 204);
  // ambient shade where the lining meets the wall
  g = c.createRadialGradient(-10, -12, 60, 0, 0, 100.4);
  g.addColorStop(0, 'rgba(6,3,2,0)'); g.addColorStop(0.64, 'rgba(6,3,2,0.10)'); g.addColorStop(0.84, 'rgba(5,3,1,0.28)');
  g.addColorStop(0.95, 'rgba(4,2,1,0.46)'); g.addColorStop(1, 'rgba(3,2,1,0.64)');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, 100.4, 0, TAU); c.fill();
  c.restore();
  grainOverlay(c, -100, -100, 200, 200, 0.48);
}

// ---------------------------------------------------------------- round wooden tray (rim, wall, brass inlay)

function paintTray(c, P) {
  const metal = P.metal || METALS_RGB.brass;
  const wTop = P.woodTop, wMid = P.woodMid, wBot = P.woodBot, gL = P.grainLight, gD = P.grainDark;
  const rimHi = mixc(wTop, gL, 0.55), rimLit = mixc(wMid, wTop, 0.62), rimMid = mixc(wMid, wBot, 0.16);
  const rimDark = mixc(wBot, gD, 0.25), rimEdge = mulc(mixc(wBot, gD, 0.5), 0.58);
  const hi = mixc([255, 248, 236], P.lamp, 0.32);
  const RO = 106.6, RT = 101.0, RW = 98.2;
  const RI = 104.72, IW = 1.05;
  const rnd = rngText(P.key + '|rim14');
  c.save();
  // ---- velvet shadow inside the bowl: the rim casts a deep soft shade on the lining ----
  c.save(); c.beginPath(); c.arc(0, 0, RW + 0.2, 0, TAU); c.clip();
  let g = c.createRadialGradient(-10, -12, 62, 0, 0, RW + 0.4);
  g.addColorStop(0, 'rgba(5,3,1,0)'); g.addColorStop(0.66, 'rgba(5,3,1,0.08)'); g.addColorStop(0.86, 'rgba(4,2,1,0.28)'); g.addColorStop(1, 'rgba(3,2,1,0.52)');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, RW + 0.4, 0, TAU); c.fill();
  // wide soft cast shadow from the upper-left wall, falling inwards across the velvet
  c.lineCap = 'round';
  for (let k = 0; k < 3; k++) {
    c.strokeStyle = 'rgba(4,2,1,' + (0.16 - k * 0.04).toFixed(3) + ')';
    c.lineWidth = 9 - k * 2.4;
    c.beginPath(); c.arc(0, 0, 92.5 + k * 1.8, 2.35, 5.35); c.stroke();
  }
  // faint warm bounce from the candle on the top-right lining edge
  c.strokeStyle = rgba(P.glow, 0.16 * (0.55 + P.lampA)); c.lineWidth = 5.5;
  c.beginPath(); c.arc(0, 0, 94.2, -1.62, -0.5); c.stroke();
  c.lineCap = 'butt';
  c.restore();
  // ---- inner wall (r 98.2 .. 101.0): a dark band that gives the tray depth ----
  g = c.createLinearGradient(-64, -68, 64, 68);
  g.addColorStop(0, rgba(mulc(rimDark, 0.56), 1)); g.addColorStop(0.3, rgba(mulc(rimDark, 0.74), 1));
  g.addColorStop(0.56, rgba(mulc(rimDark, 0.9), 1)); g.addColorStop(0.82, rgba(mixc(rimDark, wTop, 0.22), 1));
  g.addColorStop(1, rgba(mixc(rimDark, wTop, 0.34), 1));
  c.strokeStyle = g; c.lineWidth = RT - RW + 0.3;
  c.beginPath(); c.arc(0, 0, (RT + RW) / 2, 0, TAU); c.stroke();
  c.lineCap = 'round';
  c.strokeStyle = rgba(mixc(rimMid, wTop, 0.3), 0.46); c.lineWidth = 1.5;
  c.beginPath(); c.arc(0, 0, RW + 1.0, 0.34, 1.5); c.stroke();
  c.strokeStyle = 'rgba(4,2,1,0.44)'; c.lineWidth = 1.6;
  c.beginPath(); c.arc(0, 0, RW + 1.0, -2.9, -1.45); c.stroke();
  c.lineCap = 'butt';
  c.strokeStyle = 'rgba(4,2,1,0.74)'; c.lineWidth = 1.1;
  c.beginPath(); c.arc(0, 0, RW + 0.05, 0, TAU); c.stroke();
  // ---- rim top (r 101.0 .. 106.6): turned wood, lit from the top-left ----
  g = c.createLinearGradient(-66, -70, 70, 72);
  g.addColorStop(0, rgba(mixc(rimHi, hi, 0.22), 1));
  g.addColorStop(0.18, rgba(rimHi, 1));
  g.addColorStop(0.42, rgba(rimLit, 1));
  g.addColorStop(0.64, rgba(rimMid, 1));
  g.addColorStop(0.84, rgba(mixc(rimMid, rimDark, 0.62), 1));
  g.addColorStop(1, rgba(mixc(rimMid, rimDark, 0.3), 1));
  c.strokeStyle = g; c.lineWidth = RO - RT;
  c.beginPath(); c.arc(0, 0, (RO + RT) / 2, 0, TAU); c.stroke();
  // painted wood grain around the rim: long curved streaks, some dark, some warm light.
  // The inner wood band (101.0 .. 104.2) is wide so the rim clearly reads as turned wood,
  // while the brushed brass inlay sits as a narrow bright band closer to the outer lip.
  c.lineCap = 'round';
  for (let k = 0; k < 70; k++) {
    const inner = k % 2 === 0;
    const rr = inner ? 101.65 + rnd() * 2.3 : 105.42 + rnd() * 0.72;
    const a0 = rnd() * TAU, len = 0.22 + rnd() * 1.75, lit = rnd() < 0.42;
    c.strokeStyle = lit ? rgba(mixc(gL, hi, 0.18), 0.13 + 0.17 * rnd()) : rgba(gD, 0.17 + 0.25 * rnd());
    c.lineWidth = 0.3 + 0.5 * rnd();
    c.beginPath(); c.arc(0, 0, rr, a0, a0 + len); c.stroke();
  }
  // broad tone wisps in the wood so the bands are not one flat colour
  for (let k = 0; k < 12; k++) {
    const rr = 101.5 + rnd() * 2.5, a0 = rnd() * TAU, len = 0.4 + rnd() * 1.1;
    c.strokeStyle = rnd() < 0.5 ? rgba(mixc(wTop, gL, 0.7), 0.12) : rgba(mulc(wBot, 0.7), 0.14);
    c.lineWidth = 0.55 + 0.45 * rnd();
    c.beginPath(); c.arc(0, 0, rr, a0, a0 + len); c.stroke();
  }
  // cathedral swirls: pairs of close arcs
  for (let k = 0; k < 8; k++) {
    const rr = 101.9 + rnd() * 2.0, a0 = rnd() * TAU, len = 0.3 + rnd() * 0.55;
    c.strokeStyle = rgba(gD, 0.3); c.lineWidth = 0.32;
    c.beginPath(); c.arc(0, 0, rr, a0, a0 + len); c.stroke();
    c.strokeStyle = rgba(mixc(gL, hi, 0.25), 0.26); c.lineWidth = 0.28;
    c.beginPath(); c.arc(0, 0, rr + 0.34, a0 + 0.05, a0 + len + 0.04); c.stroke();
  }
  // turned profile grooves (lathe rings): dark line with a light lip

  for (const gr of [102.0, 105.95]) {
    c.strokeStyle = 'rgba(8,4,2,0.36)'; c.lineWidth = 0.32;
    c.beginPath(); c.arc(0, 0, gr, 0, TAU); c.stroke();
    c.strokeStyle = rgba(hi, 0.2); c.lineWidth = 0.26;
    c.beginPath(); c.arc(0, 0, gr - 0.32, -2.95, -1.25); c.stroke();
    c.strokeStyle = 'rgba(8,4,2,0.28)'; c.lineWidth = 0.28;
    c.beginPath(); c.arc(0, 0, gr - 0.32, 0.2, 1.4); c.stroke();
  }
  // ---- brass inlay on the rim top (r 104.2 .. 105.25), in the theme's metal ----
  g = c.createLinearGradient(-60, -64, 62, 66);
  g.addColorStop(0, rgba(metal.hi, 1)); g.addColorStop(0.2, rgba(metal.l, 1)); g.addColorStop(0.46, rgba(metal.m, 1));
  g.addColorStop(0.74, rgba(metal.d, 1)); g.addColorStop(1, rgba(mixc(metal.d, metal.m, 0.35), 1));
  c.strokeStyle = g; c.lineWidth = IW;
  c.beginPath(); c.arc(0, 0, RI, 0, TAU); c.stroke();
  // brushed metal: many fine concentric streaks inside the band
  for (let k = 0; k < 54; k++) {
    const rr = RI - IW / 2 + 0.14 + rnd() * (IW - 0.28), a0 = rnd() * TAU, len = 0.3 + rnd() * 1.3, lit = rnd() < 0.52;
    c.strokeStyle = lit ? rgba(whitec(metal.hi, 0.25), 0.1 + 0.26 * rnd()) : rgba(metal.e, 0.1 + 0.24 * rnd());
    c.lineWidth = 0.09 + 0.11 * rnd();
    c.beginPath(); c.arc(0, 0, rr, a0, a0 + len); c.stroke();
  }
  // hot specular reflection on the upper-left of the inlay, soft bounce on the lower-right
  c.strokeStyle = rgba(whitec(metal.hi, 0.6), 0.95); c.lineWidth = 0.62;
  c.beginPath(); c.arc(0, 0, RI + 0.08, -2.76, -1.34); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.92)'; c.lineWidth = 0.28;
  c.beginPath(); c.arc(0, 0, RI + 0.12, -2.56, -1.74); c.stroke();
  c.strokeStyle = rgba(metal.hi, 0.5); c.lineWidth = 0.34;
  c.beginPath(); c.arc(0, 0, RI - 0.36, -2.5, -1.62); c.stroke();
  c.strokeStyle = rgba(metal.l, 0.4); c.lineWidth = 0.36;
  c.beginPath(); c.arc(0, 0, RI - 0.05, 0.34, 1.28); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.95)';
  c.beginPath(); c.arc(Math.cos(-2.3) * RI, Math.sin(-2.3) * RI, 0.34, 0, TAU); c.fill();
  c.fillStyle = rgba(whitec(metal.hi, 0.5), 0.8);
  c.beginPath(); c.arc(Math.cos(0.78) * RI, Math.sin(0.78) * RI, 0.2, 0, TAU); c.fill();
  // dark seat grooves either side of the inlay + a thin light lip
  c.strokeStyle = 'rgba(6,3,2,0.62)'; c.lineWidth = 0.34;
  c.beginPath(); c.arc(0, 0, RI - IW / 2 - 0.12, 0, TAU); c.stroke();
  c.beginPath(); c.arc(0, 0, RI + IW / 2 + 0.12, 0, TAU); c.stroke();
  c.strokeStyle = rgba(hi, 0.32); c.lineWidth = 0.22;
  c.beginPath(); c.arc(0, 0, RI + IW / 2 + 0.36, -2.8, -1.4); c.stroke();
  // ---- rim top bevels: light upper-left, shade lower-right ----
  c.lineCap = 'round';
  c.strokeStyle = rgba(mixc(hi, wTop, 0.35), 0.5); c.lineWidth = 0.6;
  c.beginPath(); c.arc(0, 0, RO - 0.55, -2.96, -1.28); c.stroke();
  c.strokeStyle = rgba(mixc(hi, wTop, 0.3), 0.48); c.lineWidth = 0.55;
  c.beginPath(); c.arc(0, 0, RT + 0.52, -2.86, -1.5); c.stroke();
  c.strokeStyle = 'rgba(6,3,2,0.44)'; c.lineWidth = 1.35;
  c.beginPath(); c.arc(0, 0, RO - 0.5, 0.2, 1.46); c.stroke();
  c.strokeStyle = 'rgba(6,3,2,0.52)'; c.lineWidth = 0.95;
  c.beginPath(); c.arc(0, 0, RT + 0.46, 0.16, 1.5); c.stroke();
  // one soft highlight on the upper-left of the wooden rim top (on the wood, not the metal)
  c.strokeStyle = rgba(hi, 0.15); c.lineWidth = 1.9;
  c.beginPath(); c.arc(0, 0, 103.05, -2.86, -1.5); c.stroke();
  c.strokeStyle = rgba(hi, 0.38); c.lineWidth = 0.62;
  c.beginPath(); c.arc(0, 0, 103.1, -2.72, -1.66); c.stroke();
  // one soft shadow on the lower-right of the rim top
  c.strokeStyle = 'rgba(6,3,2,0.22)'; c.lineWidth = 2.0;
  c.beginPath(); c.arc(0, 0, 102.35, 0.3, 1.44); c.stroke();
  c.strokeStyle = 'rgba(6,3,2,0.32)'; c.lineWidth = 1.1;
  c.beginPath(); c.arc(0, 0, 102.3, 0.42, 1.34); c.stroke();
  c.strokeStyle = 'rgba(6,3,2,0.26)'; c.lineWidth = 1.5;
  c.beginPath(); c.arc(0, 0, 105.75, 0.34, 1.42); c.stroke();
  c.lineCap = 'butt';
  // dark inner edge line where the rim top meets the inner wall
  c.strokeStyle = 'rgba(6,3,2,0.5)'; c.lineWidth = 0.6;
  c.beginPath(); c.arc(0, 0, RT + 0.05, 0, TAU); c.stroke();
  // ---- outer contour: crisp dark edge so the tray reads as solid wood on the planks ----
  c.strokeStyle = rgba(rimEdge, 0.94); c.lineWidth = 1.15;
  c.beginPath(); c.arc(0, 0, RO - 0.12, 0, TAU); c.stroke();
  c.lineCap = 'round';
  c.strokeStyle = rgba(mixc(rimDark, rimMid, 0.5), 0.96); c.lineWidth = 1.35;
  c.beginPath(); c.arc(0, 0, RO + 0.46, 0.16, 1.5); c.stroke();
  c.strokeStyle = rgba(rimMid, 0.68); c.lineWidth = 0.55;
  c.beginPath(); c.arc(0, 0, RO + 0.96, 0.34, 1.36); c.stroke();
  c.lineCap = 'butt';
  c.restore();
  grainOverlay(c, -110, -110, 220, 220, 0.55);
}

// ---------------------------------------------------------------- candle in its brass holder

function paintCandle(c, P) {
  const wax = P.wax, br = P.metal || METALS_RGB.brass;
  const wc = wax ? [toHex(wax[0]), toHex(mixc(wax[0], wax[1], 0.5)), toHex(wax[1]), toHex(mixc(wax[1], wax[2], 0.5)), toHex(wax[2]), toHex(mulc(wax[2], 0.84))] : null;
  const dc = wax ? [toHex(mixc(wax[0], [255, 255, 255], 0.4)), toHex(mixc(wax[0], wax[1], 0.55)), toHex(mixc(wax[1], wax[2], 0.4))] : null;
  const bc = wax ? [toHex(mixc(wax[0], [255, 255, 255], 0.55)), toHex(mixc(wax[0], wax[1], 0.5)), toHex(wax[2])] : null;
  const tc = wax ? [toHex(wax[0]), toHex(mixc(wax[0], wax[1], 0.45)), toHex(wax[1]), toHex(mixc(wax[1], wax[2], 0.35))] : null;
  const cx = CANDLE.x, hw = CANDLE.hw, base = CANDLE.y, top = base - CANDLE.h, yb = base - 5.1, foot = 6.9;
  // cast shadow down-right and a tight contact shadow under the foot
  let g = c.createRadialGradient(cx + 2.9, base + 1.3, 0.6, cx + 2.9, base + 1.3, 15.5);
  g.addColorStop(0, 'rgba(4,2,1,0.56)'); g.addColorStop(0.5, 'rgba(4,2,1,0.32)'); g.addColorStop(1, 'rgba(4,2,1,0)');
  c.save(); c.translate(cx + 2.9, base + 1.3); c.scale(1, 0.32); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 15.5, 0, TAU); c.fill(); c.restore();
  g = c.createRadialGradient(cx + 0.2, base + 0.5, 0.8, cx + 0.2, base + 0.5, 8.6);
  g.addColorStop(0, 'rgba(3,2,1,0.9)'); g.addColorStop(0.6, 'rgba(3,2,1,0.62)'); g.addColorStop(1, 'rgba(3,2,1,0)');
  c.save(); c.translate(cx + 0.2, base + 0.5); c.scale(1, 0.36); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 8.6, 0, TAU); c.fill(); c.restore();
  // turned foot plate
  g = c.createLinearGradient(cx - foot, 0, cx + foot, 0);

  g.addColorStop(0, rgba(br.e, 1)); g.addColorStop(0.16, rgba(br.d, 1)); g.addColorStop(0.38, rgba(br.m, 1)); g.addColorStop(0.52, rgba(br.l, 1));
  g.addColorStop(0.72, rgba(br.m, 1)); g.addColorStop(0.92, rgba(br.d, 1)); g.addColorStop(1, rgba(br.e, 1));
  c.fillStyle = g;
  c.beginPath(); c.ellipse(cx, base + 0.5, foot, 2.3, 0, 0, TAU); c.fill();
  c.fillRect(cx - foot, base - 1.0, foot * 2, 1.5);
  c.beginPath(); c.ellipse(cx, base - 1.0, foot, 2.3, 0, 0, TAU); c.fill();
  g = c.createLinearGradient(cx - foot, 0, cx + foot, 0);
  g.addColorStop(0, rgba(br.m, 1)); g.addColorStop(0.18, rgba(br.l, 1)); g.addColorStop(0.34, rgba(br.hi, 1)); g.addColorStop(0.58, rgba(br.l, 1));
  g.addColorStop(0.84, rgba(br.d, 1)); g.addColorStop(1, rgba(br.e, 1));
  c.fillStyle = g; c.beginPath(); c.ellipse(cx, base - 1.0, foot - 0.5, 2.2, 0, 0, TAU); c.fill();
  c.lineWidth = 0.55; c.strokeStyle = rgba(br.e, 0.92); c.beginPath(); c.ellipse(cx, base - 1.0, foot, 2.3, 0, 0, TAU); c.stroke();
  c.lineCap = 'round'; c.lineWidth = 0.6; c.strokeStyle = 'rgba(255,248,222,0.72)'; c.beginPath(); c.ellipse(cx, base - 1.0, foot - 1.1, 1.65, 0, 3.4, 5.5); c.stroke(); c.lineCap = 'butt';
  // stem with a turned knop
  g = c.createLinearGradient(cx - 3.1, 0, cx + 3.1, 0);
  g.addColorStop(0, rgba(br.e, 1)); g.addColorStop(0.22, rgba(br.d, 1)); g.addColorStop(0.44, rgba(br.m, 1)); g.addColorStop(0.56, rgba(br.hi, 1));
  g.addColorStop(0.72, rgba(br.l, 1)); g.addColorStop(0.9, rgba(br.d, 1)); g.addColorStop(1, rgba(br.e, 1));
  c.fillStyle = g;
  c.beginPath(); c.moveTo(cx - 3.1, base - 1.4);
  c.bezierCurveTo(cx - 1.5, base - 2.2, cx - 1.3, base - 3.4, cx - 3.0, base - 4.5);
  c.lineTo(cx + 3.0, base - 4.5);
  c.bezierCurveTo(cx + 1.3, base - 3.4, cx + 1.5, base - 2.2, cx + 3.1, base - 1.4);
  c.closePath(); c.fill();
  g = c.createRadialGradient(cx - 0.9, base - 3.0, 0.2, cx, base - 2.9, 3.2);
  g.addColorStop(0, rgba(br.hi, 1)); g.addColorStop(0.5, rgba(br.l, 1)); g.addColorStop(1, rgba(br.d, 1));
  c.fillStyle = g; c.beginPath(); c.ellipse(cx, base - 2.9, 2.9, 1.35, 0, 0, TAU); c.fill();
  // cup that holds the candle
  g = c.createLinearGradient(cx - 6.1, 0, cx + 6.1, 0);
  g.addColorStop(0, rgba(br.e, 1)); g.addColorStop(0.18, rgba(br.d, 1)); g.addColorStop(0.4, rgba(br.m, 1)); g.addColorStop(0.54, rgba(br.l, 1));
  g.addColorStop(0.72, rgba(br.m, 1)); g.addColorStop(0.92, rgba(br.d, 1)); g.addColorStop(1, rgba(br.e, 1));
  c.fillStyle = g;
  c.beginPath(); c.moveTo(cx - 3.0, base - 4.5);
  c.quadraticCurveTo(cx - 5.0, base - 5.2, cx - 6.1, base - 5.9);
  c.lineTo(cx + 6.1, base - 5.9);
  c.quadraticCurveTo(cx + 5.0, base - 5.2, cx + 3.0, base - 4.5);
  c.closePath(); c.fill();
  g = c.createLinearGradient(cx - 6.3, 0, cx + 6.3, 0);
  g.addColorStop(0, rgba(br.m, 1)); g.addColorStop(0.2, rgba(br.l, 1)); g.addColorStop(0.36, rgba(br.hi, 1)); g.addColorStop(0.6, rgba(br.l, 1));
  g.addColorStop(0.84, rgba(br.d, 1)); g.addColorStop(1, rgba(br.e, 1));
  c.fillStyle = g; c.beginPath(); c.ellipse(cx, base - 5.9, 6.3, 2.15, 0, 0, TAU); c.fill();
  c.lineWidth = 0.55; c.strokeStyle = rgba(br.e, 0.9); c.beginPath(); c.ellipse(cx, base - 5.9, 6.3, 2.15, 0, 0, TAU); c.stroke();
  c.lineCap = 'round'; c.lineWidth = 0.55; c.strokeStyle = 'rgba(255,248,222,0.68)'; c.beginPath(); c.ellipse(cx, base - 5.9, 5.4, 1.6, 0, 3.45, 5.5); c.stroke(); c.lineCap = 'butt';
  c.fillStyle = 'rgba(16,9,5,0.78)'; c.beginPath(); c.ellipse(cx, base - 5.7, hw + 1.3, 1.55, 0, 0, TAU); c.fill();
  // wax column
  g = c.createLinearGradient(cx - hw, 0, cx + hw, 0);
  g.addColorStop(0, wc ? wc[0] : '#fff7e0'); g.addColorStop(0.16, wc ? wc[1] : '#fbe8c2'); g.addColorStop(0.42, wc ? wc[2] : '#f0d09c');
  g.addColorStop(0.68, wc ? wc[3] : '#d7a878'); g.addColorStop(0.86, wc ? wc[4] : '#b98a5c'); g.addColorStop(1, wc ? wc[5] : '#96704a');
  c.fillStyle = g; roundRectPath(c, cx - hw, top, hw * 2, yb - top + 0.6, 2.0); c.fill();
  // warm translucent wax near the flame + bounce on the right
  g = c.createRadialGradient(cx, top + 2, 0.4, cx, top + 2, 8.5);
  g.addColorStop(0, 'rgba(255,240,200,0.5)'); g.addColorStop(1, 'rgba(255,224,160,0)');
  c.save(); roundRectPath(c, cx - hw, top, hw * 2, yb - top + 0.6, 2.0); c.clip();
  c.fillStyle = g; c.fillRect(cx - hw - 1, top - 1, hw * 2 + 2, 12);
  g = c.createLinearGradient(cx + 1.8, 0, cx + hw, 0);
  g.addColorStop(0, 'rgba(255,206,140,0)'); g.addColorStop(1, 'rgba(255,206,140,0.3)');
  c.fillStyle = g; c.fillRect(cx + 1.8, top, hw, yb - top + 0.8);
  c.restore();
  // drips
  const drips = [[cx - 3.1, top + 2.0, 2.3, 7.4], [cx - 0.3, top + 1.4, 2.0, 4.8], [cx + 2.6, top + 2.4, 2.1, 6.4], [cx + 4.0, top + 4.0, 1.3, 3.6]];
  for (let d = 0; d < drips.length; d++) {
    const dx = drips[d][0], dy = drips[d][1], dw = drips[d][2], dl = drips[d][3];
    c.fillStyle = 'rgba(46,24,8,0.22)'; roundRectPath(c, dx + 0.45, dy + 0.4, dw, dl, dw / 2); c.fill();
    g = c.createLinearGradient(dx, 0, dx + dw, 0);
    g.addColorStop(0, dc ? dc[0] : '#fff8e4'); g.addColorStop(0.5, dc ? dc[1] : '#f6dcae'); g.addColorStop(1, dc ? dc[2] : '#cf9f70');
    c.fillStyle = g; roundRectPath(c, dx, dy, dw, dl, dw / 2); c.fill();
    const bx = dx + dw / 2, byy = dy + dl - dw / 2;
    g = c.createRadialGradient(bx - dw * 0.2, byy - dw * 0.2, 0.2, bx, byy, dw * 0.68);
    g.addColorStop(0, bc ? bc[0] : '#fff9e8'); g.addColorStop(0.6, bc ? bc[1] : '#f3d6a6'); g.addColorStop(1, bc ? bc[2] : '#c8986a');
    c.fillStyle = g; c.beginPath(); c.arc(bx, byy, dw * 0.56, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.5)'; c.beginPath(); c.arc(bx - dw * 0.18, byy - dw * 0.22, dw * 0.14, 0, TAU); c.fill();
  }
  c.fillStyle = 'rgba(255,255,255,0.5)'; roundRectPath(c, cx - hw + 1.0, top + 2.6, 1.25, yb - top - 5.4, 0.6); c.fill();
  g = c.createLinearGradient(0, yb - 2.2, 0, yb + 0.6);
  g.addColorStop(0, 'rgba(20,10,4,0)'); g.addColorStop(1, 'rgba(16,8,3,0.42)');
  c.fillStyle = g; c.fillRect(cx - hw, yb - 2.2, hw * 2, 2.8);
  // uneven melted top
  g = c.createLinearGradient(cx - hw, 0, cx + hw, 0);
  g.addColorStop(0, tc ? tc[0] : '#fffbea'); g.addColorStop(0.45, tc ? tc[1] : '#fbe8be'); g.addColorStop(0.8, tc ? tc[2] : '#e3bd88'); g.addColorStop(1, tc ? tc[3] : '#c99a6a');
  c.fillStyle = g; c.beginPath();
  for (let k = 0; k < 12; k++) {
    const a = k * TAU / 12, wob = 0.32 * Math.sin(k * 2.3 + 1.1) + 0.22 * Math.sin(k * 3.7);

/*R14F06*/

/*R14F07*/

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

