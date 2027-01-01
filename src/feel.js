/*R14F00*/

/*R14F01*/

/*R14F02*/

/*R14F03*/

/*R14F04*/

/*R14F05*/

/*R14F06*/

/*R14F07*/

/*R14F08*/

/*R14F09*/

    c.lineWidth = 0.5 + 2.4 * rnd(); c.lineCap = 'round';
    c.beginPath(); c.moveTo(x0, y0);
    c.bezierCurveTo(x0 + len * 0.3, y0 + (rnd() * 2 - 1) * amp, x0 + len * 0.64, y0 + (rnd() * 2 - 1) * amp, x0 + len, y0 + (rnd() * 2 - 1) * amp * 0.4);
    c.stroke();
  }
  // cathedral grain arcs (painted swirls in the wood)
  for (let k = 0; k < 8; k++) {
    const ax = rnd() * W, ay = rnd() * H, ar = (16 + 34 * rnd()) * UI, st = rnd() * Math.PI, en = st + 1.1 + rnd() * 1.6;
    for (let q = 0; q < 3; q++) {
      c.strokeStyle = q % 2 ? rgba(P.grainLight, 0.06 + 0.05 * rnd()) : rgba(P.grainDark, 0.12 + 0.1 * rnd());
      c.lineWidth = 0.7 + 1.1 * rnd();
      c.beginPath(); c.ellipse(ax, ay, ar + q * 5 * UI, (ar + q * 5 * UI) * 0.42, -0.12, st, en); c.stroke();
    }
  }
  // knots with rings and grain flowing around them
  for (let k = 0; k < 5; k++) {
    const kx = W * (0.07 + 0.86 * rnd()), ky = H * (0.08 + 0.84 * rnd()), kr = (8 + 12 * rnd()) * UI;
    c.save(); c.translate(kx, ky); c.scale(1, 0.58);
    const kg = c.createRadialGradient(0, 0, 0, 0, 0, kr * 1.15);
    kg.addColorStop(0, rgba(P.grainDark, 0.8)); kg.addColorStop(0.42, rgba(P.grainDark, 0.5)); kg.addColorStop(0.7, rgba(P.grainDark, 0.16)); kg.addColorStop(1, rgba(P.grainDark, 0));
    c.fillStyle = kg; c.beginPath(); c.arc(0, 0, kr * 1.15, 0, TAU); c.fill();
    for (let q = 1; q <= 5; q++) {
      c.strokeStyle = q % 2 ? rgba(P.grainDark, 0.34) : rgba(P.grainLight, 0.16);
      c.lineWidth = 0.9 + 1.1 * rnd(); c.beginPath(); c.arc(0, 0, kr * (0.34 + q * 0.3), 0, TAU); c.stroke();
    }
    c.restore();
    for (let q = 0; q < 4; q++) {
      const yy = ky + (q - 1.5) * kr * 0.55 + (rnd() * 2 - 1) * kr * 0.2;
      const span = kr * (3.4 + rnd() * 2.4);
      c.strokeStyle = q % 2 ? rgba(P.grainDark, 0.15 + 0.1 * rnd()) : rgba(P.grainLight, 0.07 + 0.05 * rnd());
      c.lineWidth = 0.8 + 1.4 * rnd();
      c.beginPath(); c.moveTo(kx - span, yy + (rnd() - 0.5) * kr * 0.4);
      c.bezierCurveTo(kx - span * 0.35, yy - kr * (0.8 + 0.5 * rnd()), kx + span * 0.35, yy - kr * (0.8 + 0.5 * rnd()), kx + span, yy + (rnd() - 0.5) * kr * 0.4);
      c.stroke();
    }
  }
  // pores: tiny dark dashes along the grain
  for (let k = 0; k < Math.round(120 + 40 * UI); k++) {
    const px = rnd() * W, py = rnd() * H, pl = (2 + 7 * rnd()) * UI;
    c.strokeStyle = rgba(P.grainDark, 0.14 + 0.2 * rnd()); c.lineWidth = 0.6 + 0.5 * rnd(); c.lineCap = 'round';
    c.beginPath(); c.moveTo(px, py); c.lineTo(px + pl, py + (rnd() - 0.5) * 1.4); c.stroke();
  }
  // premium table finishes
  if (P.surface === 'gilded') {
    for (let k = 0; k < 28; k++) {
      const y0 = rnd() * H, x0 = -W * 0.05 + rnd() * W * 0.8, len = W * (0.12 + 0.34 * rnd()), amp = (4 + 10 * rnd()) * UI;
      c.strokeStyle = rgba(P.grainLight, 0.2 + 0.26 * rnd()); c.lineWidth = (1 + 1.6 * rnd()) * UI; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x0, y0); c.bezierCurveTo(x0 + len * 0.3, y0 + (rnd() * 2 - 1) * amp, x0 + len * 0.66, y0 + (rnd() * 2 - 1) * amp, x0 + len, y0 + (rnd() - 0.5) * amp * 0.5); c.stroke();
    }
    for (let k = 0; k < 110; k++) {
      const gx = rnd() * W, gy = rnd() * H;
      c.fillStyle = rgba([255, 236, 168], 0.18 + 0.4 * rnd()); c.beginPath(); c.arc(gx, gy, (0.5 + 0.9 * rnd()) * UI, 0, TAU); c.fill();
    }
    g = c.createRadialGradient(W * 0.5, H * 0.42, Math.min(W, H) * 0.1, W * 0.5, H * 0.5, Math.max(W, H) * 0.7);
    g.addColorStop(0, rgba(P.lamp, 0.14)); g.addColorStop(0.6, rgba(P.lamp, 0.04)); g.addColorStop(1, rgba(P.lamp, 0));
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  } else if (P.surface === 'ruby') {
    for (let k = 0; k < 260; k++) {
      const gx = rnd() * W, gy = rnd() * H, gl = (8 + 26 * rnd()) * UI;
      c.strokeStyle = rnd() < 0.5 ? rgba([255, 168, 178], 0.05 + 0.07 * rnd()) : rgba(P.grainDark, 0.1 + 0.12 * rnd());
      c.lineWidth = (0.6 + 0.8 * rnd()) * UI; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + (rnd() - 0.5) * 3 * UI, gy + gl); c.stroke();
    }
    c.save(); c.translate(W * 0.18, H * 0.06); c.rotate(-0.32); c.scale(1, 0.3);
    g = c.createRadialGradient(0, 0, 0, 0, 0, Math.min(W, H) * 0.52);
    g.addColorStop(0, rgba(P.lamp, 0.3)); g.addColorStop(0.5, rgba(P.lamp, 0.1)); g.addColorStop(1, rgba(P.lamp, 0));
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, Math.min(W, H) * 0.52, 0, TAU); c.fill(); c.restore();
  } else if (P.surface === 'jade') {
    for (let k = 0; k < 14; k++) {
      const y0 = H * (0.04 + 0.9 * rnd()), x0 = -W * 0.08, len = W * (0.7 + 0.4 * rnd()), th = (6 + 24 * rnd()) * UI;
      const lg = c.createLinearGradient(x0, y0, x0 + len, y0 - len * 0.12);
      lg.addColorStop(0, rgba([214, 255, 236], 0)); lg.addColorStop(0.35, rgba([214, 255, 236], 0.07 + 0.1 * rnd())); lg.addColorStop(0.7, rgba([214, 255, 236], 0.02)); lg.addColorStop(1, rgba([214, 255, 236], 0));
      c.fillStyle = lg; c.save(); c.translate(x0, y0); c.rotate(-0.07); c.fillRect(0, 0, len, th); c.restore();
    }
  }
  // warm lamp glow from the top-left + soft sheen
  g = c.createRadialGradient(W * 0.16, H * 0.05, 0, W * 0.18, H * 0.08, Math.max(W, H) * 1.0);
  g.addColorStop(0, rgba(P.lamp, P.lampA * 0.40)); g.addColorStop(0.34, rgba(P.lamp, 0.2 * P.lampA)); g.addColorStop(0.68, rgba(P.lamp, 0.06 * P.lampA)); g.addColorStop(1, rgba(P.lamp, 0));
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.translate(W * 0.2, H * 0.1); c.rotate(-0.35); c.scale(1, 0.26);
  g = c.createRadialGradient(0, 0, 0, 0, 0, Math.min(W, H) * 0.42);
  g.addColorStop(0, rgba(whitec(P.lamp, 0.35), 0.11)); g.addColorStop(0.55, rgba(P.lamp, 0.035)); g.addColorStop(1, rgba(P.lamp, 0));
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, Math.min(W, H) * 0.42, 0, TAU); c.fill(); c.restore();
  // warm vignette and darker edges
  g = c.createRadialGradient(W * 0.5, H * 0.44, Math.min(W, H) * 0.28, W * 0.5, H * 0.5, Math.max(W, H) * 0.82);
  g.addColorStop(0, 'rgba(6,3,1,0)'); g.addColorStop(0.62, 'rgba(6,3,1,0.13)'); g.addColorStop(0.86, 'rgba(6,3,1,0.42)'); g.addColorStop(1, 'rgba(4,2,1,0.76)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  g = c.createLinearGradient(0, H * 0.72, 0, H);
  g.addColorStop(0, 'rgba(6,3,1,0)'); g.addColorStop(1, 'rgba(4,2,1,0.46)');
  c.fillStyle = g; c.fillRect(0, H * 0.72, W, H * 0.28);
  g = c.createLinearGradient(0, 0, W * 0.12, 0);
  g.addColorStop(0, 'rgba(6,3,1,0.32)'); g.addColorStop(1, 'rgba(6,3,1,0)');

  c.fillStyle = g; c.fillRect(0, 0, W * 0.12, H);
  g = c.createLinearGradient(W, 0, W * 0.88, 0);
  g.addColorStop(0, 'rgba(6,3,1,0.32)'); g.addColorStop(1, 'rgba(6,3,1,0)');
  c.fillStyle = g; c.fillRect(W * 0.88, 0, W * 0.12, H);
  // warm pool of candle light on the planks around the holder + wide soft falloff
  const cwx = CX + CANDLE.x * SC, cwy = CY + (CANDLE.y - 1.5) * SC, cr = Math.max(64, RR * 0.46);
  g = c.createRadialGradient(cwx, cwy, 0, cwx, cwy, cr * 2.1);
  g.addColorStop(0, rgba(P.glow, 0.24 * (0.55 + P.lampA))); g.addColorStop(0.4, rgba(P.glow, 0.085 * (0.55 + P.lampA))); g.addColorStop(1, rgba(P.glow, 0));
  c.fillStyle = g; c.beginPath(); c.arc(cwx, cwy, cr * 2.1, 0, TAU); c.fill();
  g = c.createRadialGradient(cwx, cwy, 0, cwx, cwy, cr);
  g.addColorStop(0, rgba(mixc(P.glow, [255, 226, 170], 0.35), 0.5 * (0.55 + P.lampA)));
  g.addColorStop(0.3, rgba(P.glow, 0.38 * (0.55 + P.lampA)));
  g.addColorStop(0.62, rgba(P.glow, 0.15 * (0.55 + P.lampA)));
  g.addColorStop(1, rgba(P.glow, 0));
  c.fillStyle = g; c.beginPath(); c.arc(cwx, cwy, cr, 0, TAU); c.fill();
  g = c.createRadialGradient(cwx, cwy - 6 * SC, 0, cwx, cwy - 6 * SC, cr * 0.46);
  g.addColorStop(0, rgba(mixc(P.glow, [255, 240, 200], 0.5), 0.5 * (0.55 + P.lampA)));
  g.addColorStop(1, rgba(P.glow, 0));
  c.fillStyle = g; c.beginPath(); c.arc(cwx, cwy - 6 * SC, cr * 0.46, 0, TAU); c.fill();
  // coin tray shadows on the planks: soft cast shadow lower-right + tight contact shade
  const TR = 106.6 * SC;
  c.save(); c.translate(CX + 8.5 * SC, CY + 11.0 * SC);
  g = c.createRadialGradient(0, 0, TR - 2.0 * SC, 0, 0, TR + 6.5 * SC);
  g.addColorStop(0, 'rgba(5,3,1,0.68)'); g.addColorStop(0.5, 'rgba(5,3,1,0.6)'); g.addColorStop(0.74, 'rgba(5,3,1,0.42)'); g.addColorStop(0.9, 'rgba(5,3,1,0.16)'); g.addColorStop(1, 'rgba(5,3,1,0)');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, TR + 6.5 * SC, 0, TAU); c.fill(); c.restore();
  c.save(); c.translate(CX + 0.7 * SC, CY + 1.0 * SC);
  g = c.createRadialGradient(0, 0, TR - 0.8 * SC, 0, 0, TR + 3.2 * SC);
  g.addColorStop(0, 'rgba(5,3,1,0.66)'); g.addColorStop(0.5, 'rgba(5,3,1,0.52)'); g.addColorStop(0.82, 'rgba(5,3,1,0.2)'); g.addColorStop(1, 'rgba(5,3,1,0)');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, TR + 3.2 * SC, 0, TAU); c.fill(); c.restore();
  // fine grain over the whole table
  grainOverlay(c, 0, 0, W, H, 0.75);
}
// ---------------------------------------------------------------- renderer (round 14)

export function createRenderer(canvas) {
  if (!canvas || typeof canvas.getContext !== 'function') throw new Error('createRenderer(canvas): canvas required');
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('createRenderer(canvas): no 2d context');
  try { canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none'; } catch (err) { /* ignore */ }

  // ------------------------------------------------------------ live state
  const eq = { dot: DEFAULTS.dot, sweeper: DEFAULTS.sweeper, coin: DEFAULTS.coin, theme: DEFAULTS.theme, trail: DEFAULTS.trail };
  let themeP = themePalette(eq.theme);
  let dotLook = { kind: 0, m: DOT_DEFAULT.m, l: DOT_DEFAULT.l, d: DOT_DEFAULT.d, g: DOT_DEFAULT.g, chew: DOT_DEFAULT.chew, gloss: DOT_DEFAULT.gloss, grain: DOT_DEFAULT.grain, flag: 0 };
  let sweeperLook = { kind: 0, mat: 0, m: [110, 110, 110], l: [210, 210, 210], d: [40, 40, 40], gloss: 0.8 };
  let coinLook = { kind: 0, m: COIN_DEFAULT.m, l: COIN_DEFAULT.l, d: COIN_DEFAULT.d, glow: COIN_DEFAULT.g };
  let trailLook = { mode: 0, m: TRAIL_DEFAULT.m, l: TRAIL_DEFAULT.l, g: TRAIL_DEFAULT.g };
  let accent = themeP.accent, accentStrong = themeP.accentStrong, accentGlow = null, dotGlow = null, coinGlow = null;
  const spr = { floor: null, tray: null, candle: null, halo: null, coin: null, gummy: null, rainbows: null, ember: null, dotSc: 1, ppu: 2 };

  let B = null, tableCv = null, lastTier = -1, clock = 0, lastTime = 0, lastStatus = '', begun = false;
  // timers
  let shakeMag = 0, shakeT = 0, shakeDur = 0;
  let hitFlash = 0, fuseOut = 0, tierFlash = 0, tierPulse = 0, potPulse = 0, scorePulse = 0, coinPulse = 0, munch = 0;
  let graceT = 0, graceMax = 0, gracePop = 0, graceX = 0, graceY = 0;
  let rimBump = 0, turnP = 0, smAngle = null, hasPrev = false, prevDx = 1, prevDy = 0;
  let bankBeat = 0, bankFlash = 0, trayFlash = 0, lowFuse = 0, lowBeat = 0, fuseGlow = 0;
  let hudScore = 0, hudPot = 0, pileAmt = 0;
  let trailClock = 0, nearCool = 0, nearGlow = 0;
  // particle + pile state
  const parts = [], rings = [], lifts = [], pile = [], trailPts = [];
  // spill overlay (game over)
  let spill = null, spillT = 0, spillTimer = 0, spillOverlay = null, spillCtx = null, spillRaf = 0, spillTries = 0, spillShown = false, spillLast = 0, endHold = false;
  let resizeQueued = false;

  // ------------------------------------------------------------ DOM probes
  let hudDom = null, hudCacheAt = -1;
  function hasHudDom() {
    const now = clock;
    if (hudDom !== null && now - hudCacheAt > 0 && now - hudCacheAt < 2.5) return hudDom;
    hudCacheAt = now;
    try { hudDom = !!(typeof document !== 'undefined' && document.getElementById && document.getElementById('hud-pot')); }
    catch (err) { hudDom = false; }
    return hudDom;
  }
  function readSafeArea() {
    const out = { top: 0, right: 0, bottom: 0, left: 0 };
    if (typeof document === 'undefined' || !document.body) return out;
    try {
      const probe = document.createElement('div');
      probe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);';
      document.body.appendChild(probe);
      const cs = typeof getComputedStyle === 'function' ? getComputedStyle(probe) : null;
      const res = {
        top: parseFloat(cs && cs.paddingTop) || 0, right: parseFloat(cs && cs.paddingRight) || 0,
        bottom: parseFloat(cs && cs.paddingBottom) || 0, left: parseFloat(cs && cs.paddingLeft) || 0
      };
      if (probe.parentNode) probe.parentNode.removeChild(probe);
      return res;
    } catch (err) { return out; }
  }
  function hudBottom() {
    try {
      if (typeof document === 'undefined') return 0;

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

