/*R14F00*/

/*R14F01*/

/*R14F02*/

/*R14F03*/

/*R14F04*/

/*R14F05*/

/*R14F06*/

/*R14F07*/

/*R14F08*/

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

