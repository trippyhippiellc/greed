/*R14F00*/

/*R14F01*/

/*R14F02*/

/*R14F03*/

/*R14F04*/

/*R14F05*/

/*R14F06*/

/*R14F07*/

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

