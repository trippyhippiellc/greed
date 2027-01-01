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

      const t = (document.querySelector && document.querySelector('.hud-top')) || (document.getElementById && document.getElementById('hud-pot'));
      if (t && t.getBoundingClientRect) {
        const r = t.getBoundingClientRect();
        if (r && r.height > 4) return r.bottom;
      }
    } catch (err) { /* ignore */ }
    return 0;
  }

  // ------------------------------------------------------------ sprites
  function ppuNow() {
    const px = Math.max(0.5, (B && B.s ? B.s : 1) * Math.max(1, B && B.dpr ? B.dpr : 1));
    return Math.min(8.5, Math.max(2, px * 2));
  }
  function worldSprite(x0, y0, x1, y1, draw) {
    let ppu = ppuNow();
    let w = Math.max(1, Math.round((x1 - x0) * ppu));
    let h = Math.max(1, Math.round((y1 - y0) * ppu));
    const big = Math.max(w, h);
    if (big > 1600) {
      const k = 1600 / big;
      w = Math.max(1, Math.round(w * k)); h = Math.max(1, Math.round(h * k)); ppu *= k;
    }
    const s = makeCanvas(w, h);
    if (!s) return null;
    const sx = w / (x1 - x0), sy = h / (y1 - y0);
    s.cx.setTransform(sx, 0, 0, sy, -x0 * sx, -y0 * sy);
    draw(s.cx, ppu);
    s.x = x0; s.y = y0; s.w = x1 - x0; s.h = y1 - y0; s.ppu = ppu;
    return s;
  }
  function blit(c, s) { if (s) c.drawImage(s.cv, s.x, s.y, s.w, s.h); }
  function glowOf(rgb) { try { return makeGlow(rgb || [255, 190, 112]); } catch (err) { return null; } }

  function buildTable() {
    if (!B) return null;
    const s = makeCanvas(Math.round(B.w * B.dpr), Math.round(B.h * B.dpr));
    if (!s) return null;
    s.cx.setTransform(B.dpr, 0, 0, B.dpr, 0, 0);
    try { paintTable(s.cx, themeP, B); } catch (err) { /* keep a blank top */ }
    return s.cv;
  }

  function buildSprites() {
    if (!B) return;
    spr.ppu = ppuNow();
    spr.dotSc = clamp(46 / (6 * spr.ppu), 1.05, 1.5);
    spr.halo = glowOf(themeP.glow);
    spr.floor = worldSprite(-100, -100, 100, 100, function (c) { paintFloor(c, themeP); });
    spr.tray = worldSprite(-109.5, -109.5, 109.5, 109.5, function (c) { paintTray(c, themeP); });
    spr.candle = worldSprite(46, -142, 86, -102, function (c) { paintCandle(c, themeP); });
    spr.ember = worldSprite(-50, -(BAR_H / 2 + 1), 50, BAR_H / 2 + 1, function (c) { paintEmberBar(c, themeP); });
    try {
      spr.coin = coinLook.kind === 0 ? paintCrownCoin(coinLook) : paintCandyCoin(coinLook.kind, coinLook);
    } catch (err) { spr.coin = null; }
    try {
      const gm = paintGummy(dotLook.m, dotLook.l, dotLook.d, dotLook.gloss);
      spr.gummy = gm ? { cv: gm.cv, box: 9.6 } : null;
    } catch (err) { spr.gummy = null; }
    spr.rainbows = null;
    if (dotLook.flag === 1) {
      const list = [];
      for (let k = 0; k < 12; k++) {
        try {
          const mm = hsl2rgb(k / 12, 0.95, 0.62);
          const gs = paintGummy(mm, mixc(mm, dotLook.g, 0.72), mulc(mm, 0.62), dotLook.gloss);
          if (gs) list.push({ cv: gs.cv, box: 9.6 });
        } catch (err) { /* skip one hue */ }
      }
      spr.rainbows = list.length ? list : null;
    }
    accentGlow = glowOf(accent); dotGlow = glowOf(dotLook.g); coinGlow = glowOf(coinLook.glow);
  }

  function buildScene() {
    if (!B) return;
    themeP = themePalette(eq.theme);
    tableCv = buildTable();
    buildSprites();
  }

  // ------------------------------------------------------------ cosmetics
  function parseLooks() {
    themeP = themePalette(eq.theme);
    let it = getCosmetic(eq.dot), cols = (it && it.colors) || {}, tex = (it && it.texture) || {};
    const flag = /rainbow/.test(eq.dot) ? 1 : /ghost/.test(eq.dot) ? 2 : 0;
    dotLook = {
      m: hex(cols.main) || DOT_DEFAULT.m, l: hex(cols.light) || DOT_DEFAULT.l, d: hex(cols.dark) || DOT_DEFAULT.d,
      g: hex(cols.glow) || DOT_DEFAULT.g, chew: tex.chew == null ? DOT_DEFAULT.chew : tex.chew,
      gloss: tex.gloss == null ? DOT_DEFAULT.gloss : tex.gloss, grain: tex.grain == null ? DOT_DEFAULT.grain : tex.grain, flag: flag
    };
    it = getCosmetic(eq.coin); cols = (it && it.colors) || {};
    let kind = it && COIN_KIND[it.shape] != null ? COIN_KIND[it.shape] : 0;
    const fb = COIN_FALLBACK[kind] || COIN_FALLBACK[0];
    coinLook = {
      kind: kind, m: hex(cols.main) || (hex(fb[0]) || COIN_DEFAULT.m), l: hex(cols.light) || (hex(fb[1]) || COIN_DEFAULT.l),
      d: hex(cols.dark) || (hex(fb[2]) || COIN_DEFAULT.d), glow: hex(cols.glow) || hex(fb[1]) || COIN_DEFAULT.g
    };
    if (kind === 0) {
      // the crown coin is glossy amber gummy-gold whatever the drop's sherbet tint is
      coinLook.m = mixc(coinLook.m, [255, 190, 56], .6); coinLook.l = mixc(coinLook.l, [255, 247, 208], .55);
      coinLook.d = mixc(coinLook.d, [172, 92, 16], .55); coinLook.glow = mixc(coinLook.glow, [255, 218, 124], .6);
    }
    it = getCosmetic(eq.sweeper); cols = (it && it.colors) || {}; tex = (it && it.texture) || {};
    kind = it && SWEEPER_KIND[it.shape] != null ? SWEEPER_KIND[it.shape] : 0;
    sweeperLook = {
      kind: kind, mat: kind, m: hex(cols.main) || [110, 110, 110], l: hex(cols.light) || [210, 210, 210],
      d: hex(cols.dark) || [40, 40, 40], gloss: tex.gloss == null ? 0.8 : tex.gloss
    };
    it = getCosmetic(eq.trail); cols = (it && it.colors) || {};
    const mode = it && TRAIL_MODE[it.shape] != null ? TRAIL_MODE[it.shape] : 0;
    const tf = TRAIL_FALLBACK[mode] || TRAIL_FALLBACK[0];
    trailLook = {
      mode: mode, m: hex(cols.main) || (hex(tf[0]) || TRAIL_DEFAULT.m), l: hex(cols.light) || (hex(tf[1]) || TRAIL_DEFAULT.l),
      g: hex(cols.glow) || (hex(tf[1]) || TRAIL_DEFAULT.g)
    };
  }

  function applyCosmetics() {
    parseLooks();
    refreshAccent(lastTier < 0 ? 0 : lastTier);
    if (B) buildScene();
    else { accentGlow = glowOf(accent); dotGlow = glowOf(dotLook.g); coinGlow = glowOf(coinLook.glow); }
    lastTier = -1;
  }

  function refreshAccent(tier) {
    const t = Math.max(0, Math.floor(Number(tier) || 0));
    const e = rgb2hsl(themeP.accent);
    accent = hsl2rgb(e[0] + 0.072 * t, clamp(e[1] + 0.03 * t, 0, 1), clamp(e[2] + 0.02 * t, 0, 0.72));
    const es = rgb2hsl(accent);
    accentStrong = hsl2rgb(es[0], clamp(es[1] + 0.08, 0.55, 1), 0.34);
    accentGlow = glowOf(accent);
    try {
      const st = document.documentElement.style;
      if (st && st.setProperty) {
        st.setProperty('--accent', toHex(accent));
        st.setProperty('--accent-rgb', accent[0] + ',' + accent[1] + ',' + accent[2]);

        st.setProperty('--accent-strong', toHex(accentStrong));
      }
    } catch (err) { /* ignore */ }
  }

  // ------------------------------------------------------------ layout
  function layout() {
    let w = (typeof window !== 'undefined' && window.innerWidth) || 360;
    let h = (typeof window !== 'undefined' && window.innerHeight) || 640;
    let ox = 0, oy = 0;
    try {
      const r = canvas.getBoundingClientRect();
      if (r && r.width > 0 && r.height > 0) { w = r.width; h = r.height; ox = r.left || 0; oy = r.top || 0; }
    } catch (err) { /* ignore */ }
    w = Math.max(200, Math.round(w)); h = Math.max(200, Math.round(h));
    const dpr = Math.min(2, Math.max(1, (typeof window !== 'undefined' && window.devicePixelRatio) || 1));
    const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
    if (canvas.width !== pw) canvas.width = pw;
    if (canvas.height !== ph) canvas.height = ph;
    const ss = readSafeArea();
    const ui = clamp(Math.min(w, h) / 390, 0.8, 1.3);
    const wide = h >= 0.95 * w;
    const margin = Math.max(12, 16 * ui);
    const hb = hudBottom();
    const topY = hb > 0 ? hb - oy + 112 * ui : ss.top + 138 * ui;
    const fuseY = hb > 0 ? hb - oy + 9 * ui : ss.top + 12 * ui + 11 + 3 + clamp(0.076 * w, 27, 38) + 10;
    const botY = wide ? ss.bottom + 136 * ui + 24 : Math.max(ss.bottom, 12) + 18;
    const availW = Math.max(80, w - ss.left - ss.right - 2 * margin);
    const availH = Math.max(80, h - topY - botY);
    const R = Math.max(40, Math.min(availW, availH) / 2);
    B = {
      w: w, h: h, dpr: dpr, ox: ox, oy: oy, cx: ss.left + margin + availW / 2, cy: topY + availH / 2,
      R: R, s: R / ARENA, ui: ui, ss: ss, hudY: fuseY
    };
    buildScene();
    try { hideSpillOverlay(); } catch (err) { /* ignore */ }
  }

  function queueLayout() {
    if (resizeQueued) return;
    resizeQueued = true;
    const run = function () { resizeQueued = false; try { layout(); } catch (err) { /* ignore */ } };
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run);
    else if (typeof setTimeout === 'function') setTimeout(run, 50);
  }
  try {
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('resize', queueLayout, { passive: true });
      window.addEventListener('orientationchange', queueLayout, { passive: true });
    }
  } catch (err) { /* ignore */ }
  // ------------------------------------------------------------ particles, rings, shake
  function shake(mag, dur) {
    const cur = shakeDur > 0 ? shakeMag * Math.pow(Math.max(0, 1 - shakeT / shakeDur), 2) : 0;
    if (mag >= cur) { shakeMag = mag; shakeT = 0; shakeDur = dur; }
  }
  function addRing(x, y, r0, r1, life, rgb, w, delay) {
    if (rings.length > 40) rings.shift();
    rings.push({ x: x, y: y, r0: r0, r1: r1, l: life, m: life, rgb: rgb, w: w, d: delay || 0 });
  }
  function addPart(p) {
    if (parts.length >= MAX_PARTS) parts.shift();
    p.m = p.l;
    if (p.age == null) p.age = 0;
    parts.push(p);
  }
  function addParts(x, y, n, vLo, vHi, lLo, lHi, zLo, zHi, rgb, d, k, extra) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU, v = rand(vLo, vHi);
      const p = {
        x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: rand(lLo, lHi), m: 0, z: rand(zLo, zHi),
        rgb: rgb, d: d, k: k || 0, g: 0, rot: 0, vr: 0, age: 0
      };
      if (extra) {
        for (const key in extra) if (key !== 'spin') p[key] = extra[key];
        if (extra.spin) { p.rot = rand(0, TAU); p.vr = rand(-9, 9) * extra.spin; }
      }
      addPart(p);
    }
  }

  function stepParticles(dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const a = parts[i];
      if (a.k === 5) {
        a.age += dt;
        if (a.age <= a.dl) { a.x = a.sx; a.y = a.sy; a.l = 1; continue; }
        const o = clamp((a.age - a.dl) / a.dur, 0, 1), s = o * o * (3 - 2 * o), n = 1 - s;
        a.x = n * n * a.sx + 2 * n * s * a.bx + s * s * a.tx;
        a.y = n * n * a.sy + 2 * n * s * a.by + s * s * a.ty;
        a.l = 1 - o;
        a.rot += (a.vr || 0) * dt;
        if (o >= 1) {
          addParts(a.tx, a.ty, 3, 6, 24, .14, .3, .9, 1.7, [255, 236, 170], .9, 11);
          addRing(a.tx, a.ty, 1, 7, .22, accent, 1.2);
          scorePulse = Math.max(scorePulse, .8);
          parts.splice(i, 1);
        }
        continue;
      }
      a.l -= dt;
      if (a.l <= 0) { parts.splice(i, 1); continue; }
      a.age += dt;
      a.x += a.vx * dt; a.y += a.vy * dt;
      if (a.g) a.vy += a.g * dt;
      const damp = Math.pow(a.d, 60 * dt);
      a.vx *= damp; a.vy *= damp;
      if (a.vr) a.rot += a.vr * dt;
      if (a.k !== 7 && a.k !== 13) {
        const r2 = a.x * a.x + a.y * a.y;
        if (r2 > 9604) {
          const k = 98 / Math.sqrt(r2);
          a.x *= k; a.y *= k;
          if (a.k === 12) { a.vx = -a.vx * .45; a.vy = -a.vy * .45; }
          else { a.vx *= .5; a.vy *= .5; }
        }
      }
    }
  }

  function stepRings(dt) {
    for (let i = rings.length - 1; i >= 0; i--) {
      const a = rings[i];
      if (a.d > 0) a.d -= dt;
      else { a.l -= dt; if (a.l <= 0) rings.splice(i, 1); }
    }
  }

  function stepTimers(dt) {
    if (shakeDur > 0) { shakeT += dt; if (shakeT >= shakeDur) { shakeDur = 0; shakeMag = 0; shakeT = 0; } }
    if (hitFlash > 0) hitFlash = Math.max(0, hitFlash - 3.4 * dt);
    if (bankFlash > 0) bankFlash = Math.max(0, bankFlash - 2.6 * dt);
    if (trayFlash > 0) trayFlash = Math.max(0, trayFlash - 2.2 * dt);
    if (bankBeat > 0) bankBeat = Math.max(0, bankBeat - dt);
    if (scorePulse > 0) scorePulse = Math.max(0, scorePulse - 4.5 * dt);
    if (potPulse > 0) potPulse = Math.max(0, potPulse - 4.5 * dt);
    if (coinPulse > 0) coinPulse = Math.max(0, coinPulse - 5 * dt);
    if (munch > 0) munch = Math.max(0, munch - 3.2 * dt);
    if (gracePop > 0) gracePop = Math.max(0, gracePop - dt);
    if (tierPulse > 0) tierPulse = Math.max(0, tierPulse - 3.5 * dt);
    if (tierFlash > 0) tierFlash = Math.max(0, tierFlash - 2.4 * dt);
    if (fuseOut > 0) fuseOut = Math.max(0, fuseOut - .55 * dt);
    if (nearGlow > 0) nearGlow = Math.max(0, nearGlow - 2.4 * dt);
    if (nearCool > 0) nearCool = Math.max(0, nearCool - dt);
  }

  // ------------------------------------------------------------ pile
  function pileSlot(t) {

    t = Math.max(0, Math.min(PILE_MAX - 1, Math.floor(t)));
    let row = 0;
    while (row < PILE_ROWS.length - 1 && t >= PILE_START[row + 1]) row++;
    const a = t - PILE_START[row], C = PILE_ROWS[row], rnd = rngNum(7919 * t + 101), y = 86 - 6.35 * row;
    let r = 0;
    if (C % 2 === 0) r = 9.8 * ((a % 2) ? -(.5 + Math.floor(a / 2)) : .5 + Math.floor(a / 2));
    else r = a === 0 ? 0 : 9.8 * ((a % 2) ? -1 : 1) * Math.ceil(a / 2);
    return { x: r + (rnd() - .5), y: y + .8 * (rnd() - .5) };
  }
  function scoreTarget() {
    if (B && typeof document !== 'undefined') {
      try {
        const t = (document.getElementById && document.getElementById('hud-score')) || (document.querySelector && document.querySelector('.hud-cell--left'));
        if (t && t.getBoundingClientRect) {
          const r = t.getBoundingClientRect();
          if (r && r.width > 0 && r.height > 4) {
            return { x: (r.left + .5 * r.width - B.ox - B.cx) / B.s, y: (r.top + .5 * r.height - B.oy - B.cy) / B.s };
          }
        }
      } catch (err) { /* ignore */ }
    }
    return B ? { x: .7 * -B.R / B.s, y: -(B.R + 26 * B.ui) / B.s } : { x: -60, y: -110 };
  }

  // ------------------------------------------------------------ events
  function playerXY(st, ev) {
    const pl = (st && st.player) || {};
    return {
      x: Number.isFinite(ev.x) ? ev.x : (Number(pl.x) || 0),
      y: Number.isFinite(ev.y) ? ev.y : (Number(pl.y) || 0)
    };
  }

  function onEvent(ev, st, t) {
    if (!ev || !ev.type) return;
    const pos = playerXY(st, ev), px = pos.x, py = pos.y, type = ev.type;
    if (type === 'coin') {
      addRing(px, py, 2.4, COIN_VIS * 2.7, .38, coinLook.glow, 1.9);
      addRing(px, py, 1.4, COIN_VIS * 1.5, .27, accent, 1.1, .03);
      addParts(px, py, 9, 20, 86, .3, .62, 1.2, 2.6, mixc(coinLook.m, [255, 240, 180], .35), .9, 10, { g: 150, spin: 1 });
      addParts(px, py, 5, 8, 36, .22, .42, 1.0, 2.0, [255, 246, 204], .92, 11);
      const potV = Math.max(Number(st && st.pot) || 0, 0);
      const target = potV > 0 ? Math.min(PILE_MAX, Math.ceil(PILE_MAX * Math.pow(Math.min(1, potV / 200), .9))) : Math.min(PILE_MAX, pile.length + 1);
      const add = Math.min(8, Math.max(0, target - pile.length));
      for (let f = 0; f < add; f++) {
        const s = pile.length, a = pileSlot(s);
        pile.push({ set: false, rot: .6 * rand(-1, 1) });
        lifts.push({ sx: px, sy: py, tx: a.x, ty: a.y, age: 0, dl: .03 + .05 * Math.min(f, 6), dur: rand(.26, .36), slot: s });
      }
      coinPulse = 1; munch = 1; potPulse = Math.max(potPulse, .35);
    } else if (type === 'bank') {
      shake(15, .46);
      bankBeat = BANK_BEAT; bankFlash = 1; trayFlash = 1; scorePulse = 1; potPulse = 1;
      addParts(px, py, 22, 26, 128, .34, .86, 1.2, 2.8, accent, .9, 11);
      addParts(px, py, 14, 30, 120, .3, .62, 1.4, 2.8, [255, 214, 96], .9, 10, { g: 140, spin: 1 });
      addParts(px, py, 10, 16, 70, .26, .55, 1.0, 2.2, whitec(accent, .55), .9, 9, { g: 40 });
      addRing(px, py, 4, 46, .46, accent, 2.6);
      addRing(px, py, 3, 28, .34, whitec(accent, .5), 1.3, .03);
      addRing(0, 0, 14, 114, .52, accent, 3.4);
      addRing(0, 0, 8, 88, .4, [255, 238, 176], 1.8, .05);
      const tgt = scoreTarget(), e = pile.length, n = Math.min(e, 12);
      for (let o = 0; o < n; o++) {
        const slot = Math.floor(o * (e - 1) / Math.max(1, n - 1)), s = pileSlot(slot);
        const tx = tgt.x + rand(-3, 3), ty = tgt.y + rand(-2.6, 2.6), dx = tx - s.x, dy = ty - s.y, dd = Math.hypot(dx, dy) || 1;
        let nx = -dy / dd, ny = dx / dd;
        if (ny > 0) { nx = -nx; ny = -ny; }
        const bend = .16 * dd;
        addPart({
          x: s.x, y: s.y, vx: 0, vy: 0, l: 1, m: 1, z: COIN_VIS * rand(.82, 1.0), rgb: [255, 214, 94], d: .95, k: 5,
          rot: rand(-1, 1), vr: rand(-9, 9), sx: s.x, sy: s.y, tx: tx, ty: ty,
          bx: (s.x + tx) / 2 + nx * bend, by: (s.y + ty) / 2 + ny * bend, dl: .03 * o, dur: rand(.42, .58), age: 0
        });
      }
      pile.length = 0; lifts.length = 0; munch = 0;
    } else if (type === 'tierup') {
      tierFlash = 1; tierPulse = 1; scorePulse = 1; trayFlash = Math.max(trayFlash, .85); potPulse = Math.max(potPulse, .8);
      addRing(0, 0, 8, 104, .66, accent, 2.8);
      addRing(0, 0, 4, 76, .52, whitec(accent, .45), 1.4, .07);
      addRing(0, 0, 30, 116, .58, [255, 240, 180], 2.2, .12);
      for (let k = 0; k < 18; k++) {
        const a = k * TAU / 18 + rand(-.12, .12), rr = rand(52, 96);
        addPart({ x: Math.cos(a) * rr, y: Math.sin(a) * rr, vx: Math.cos(a) * rand(4, 16), vy: Math.sin(a) * rand(4, 16) - 6, l: rand(.5, .95), m: 0, z: rand(1.2, 2.6), rgb: k % 3 ? accent : [255, 244, 196], d: .92, k: 11, g: 0, rot: rand(0, TAU), vr: rand(-4, 4), age: 0 });
      }
      addParts(0, -98, 16, 12, 58, .32, .68, 1.0, 2.2, accent, .9, 11);
    } else if (type === 'bounce') {
      shake(11, .26); rimBump = 1;
      let tx = px, ty = py;
      const rr = Math.hypot(px, py);
      if (rr > 1) { tx = 98 * px / rr; ty = 98 * py / rr; }
      const out = Math.atan2(ty, tx);
      for (let k = 0; k < 6; k++) {
        const a = out + Math.PI + rand(-.75, .75), v = rand(7, 24);
        addPart({ x: tx, y: ty, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, l: rand(.3, .55), m: 0, z: rand(1.2, 2.4), rgb: [200, 182, 162], d: .9, k: 7, g: -6, rot: 0, vr: 0, age: 0 });
      }
      for (let k = 0; k < 5; k++) {
        const a = out + Math.PI + rand(-.7, .7), v = rand(8, 26);
        addPart({ x: tx, y: ty, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 8, l: rand(.5, .8), m: 0, z: rand(1.8, 3.0), rgb: k % 2 ? [214, 202, 190] : [164, 148, 134], d: .93, k: 12, g: 150, rot: rand(0, TAU), vr: rand(-8, 8), age: 0 });
      }
      addRing(tx, ty, 3, 14, .24, [236, 226, 210], 1.1);
    } else if (type === 'grace') {
      let ms = Number(ev.ms);
      if (!Number.isFinite(ms) || ms <= 0) ms = 1400;
      graceT = clamp(ms > 25 ? ms / 1e3 : ms, .2, 12);
      graceMax = graceT; gracePop = Math.min(.24, .45 * graceT); graceX = px; graceY = py;
    } else if (type === 'hit') {
      shake(22, .4); hitFlash = .95; rimBump = 0;
      addParts(px, py, 26, 24, 140, .16, .34, 1.2, 3.2, [255, 150, 60], .9, 9, { g: -18 });
      addParts(px, py, 10, 12, 76, .12, .3, 1.0, 2.4, [255, 236, 190], .9, 9, { g: -18 });

      addParts(px, py, 8, 16, 64, .3, .52, 2.0, 3.8, dotLook.m, .92, 2, { g: 140 });
      addParts(px, py, 7, 10, 42, .42, .8, 2.2, 3.8, [92, 74, 64], .92, 7, { g: -10 });
      addRing(px, py, 5, 48, .28, [255, 170, 90], 2.0);
      startSpill(false);
    } else if (type === 'fuseout') {
      shake(16, .34); fuseOut = 1; hitFlash = Math.max(hitFlash, .6); trayFlash = Math.max(trayFlash, .55);
      const wx = CANDLE.x + .3, wy = CANDLE.y - CANDLE.h - 3.1;
      for (let k = 0; k < 12; k++) {
        addPart({ x: wx + rand(-1, 1), y: wy + rand(-1.5, 1.5), vx: rand(-6, 9), vy: rand(-24, -8), l: rand(.7, 1.4), m: 0, z: rand(2.8, 5.2), rgb: k % 2 ? [232, 222, 210] : [186, 174, 162], d: .96, k: 7, g: -8, rot: 0, vr: 0, age: 0 });
      }
      addParts(wx, wy, 8, 10, 44, .2, .4, 1.0, 2.2, [255, 150, 60], .9, 9, { g: -20 });
      startSpill(true);
    }
  }

  // ------------------------------------------------------------ run reset
  function resetRun(st, status) {
    begun = true;
    parts.length = 0; rings.length = 0;
    hitFlash = 0; potPulse = 0; scorePulse = 0; coinPulse = 0; munch = 0;
    shakeMag = 0; shakeT = 0; shakeDur = 0;
    trailClock = 0; turnP = 0; rimBump = 0; smAngle = null; hasPrev = false; trailPts.length = 0;
    graceT = 0; graceMax = 0; gracePop = 0; tierFlash = 0; tierPulse = 0; nearGlow = 0; nearCool = 0;
    bankBeat = 0; bankFlash = 0; trayFlash = 0; fuseGlow = 0;
    hudScore = Number(st.score) || 0; hudPot = Number(st.pot) || 0;
    if (status !== 'over') {
      pile.length = 0; lifts.length = 0; fuseOut = 0; spill = null; endHold = false; pileAmt = 0;
      hideSpillOverlay(); stopSpillLoop();
      if (spillTimer) { try { clearTimeout(spillTimer); } catch (err) { /* ignore */ } spillTimer = 0; }
    }
  }

  // ------------------------------------------------------------ ambient sparks and trails
  let ambClock = 0;
  function emitAmbient(dt, st, status) {
    const hz = st.hazards;
    if (!Array.isArray(hz) || !hz.length) return;
    ambClock += dt * (status === 'playing' ? 2.4 : 3.0);
    while (ambClock > 1) {
      ambClock -= 1;
      const h = hz[Math.floor(Math.random() * hz.length)];
      if (!h) continue;
      let gs = clamp(Number.isFinite(h.gapStart) ? h.gapStart : 0, 0, ARENA), ge = clamp(Number.isFinite(h.gapEnd) ? h.gapEnd : ARENA, 0, ARENA);
      if (ge < gs) { const tmp = gs; gs = ge; ge = tmp; }
      if (ge - gs < 1) continue;
      const ang = Number(h.angle) || 0, ca = Math.cos(ang), sa = Math.sin(ang), along = rand(gs + 3, ge - 3);
      addPart({
        x: ca * along + rand(-.4, .4), y: sa * along + rand(-.5, .5), vx: ca * rand(-6, 6) + rand(-3, 3), vy: sa * rand(-6, 6) - rand(4, 16),
        l: rand(.45, .95), m: 0, z: rand(.8, 1.8), rgb: Math.random() < .5 ? [255, 170, 70] : [255, 110, 40], d: .95, k: 9, g: -14, rot: 0, vr: 0, age: 0
      });
    }
  }

  function emitTrail(dt, st) {
    const mode = trailLook.mode;
    if (!mode || st.status !== 'playing') return;
    const pl = st.player || {};
    if (!Number.isFinite(pl.x) || !Number.isFinite(pl.y)) return;
    const x = pl.x, y = pl.y, d = unitDir(pl);
    trailClock += dt;
    if (mode === 1) {
      while (trailClock >= .05) {
        trailClock -= .05;
        const r = Math.random();
        addPart({ x: x - 1.6 * d.x + rand(-.9, .9), y: y - 1.6 * d.y + rand(-.9, .9), vx: -6 * d.x + rand(-9, 9), vy: -6 * d.y + rand(-9, 9), l: rand(.45, .8), m: 0, z: rand(1.6, 3.1), rgb: r < .45 ? trailLook.l : r < .75 ? trailLook.g : trailLook.m, d: .92, k: 1, g: 0, rot: 0, vr: 0, age: 0 });
      }
    } else if (mode === 2) {
      while (trailClock >= .085) {
        trailClock -= .085;
        addParts(x - 1.4 * d.x + rand(-.6, .6), y - 1.4 * d.y + rand(-.6, .6), 1, 1, 4, .8, 1.3, 1.7, 2.7, Math.random() < .3 ? trailLook.l : trailLook.m, .9, 2);
      }
    } else if (mode === 3) {
      while (trailClock >= .075) {
        trailClock -= .075;
        addPart({ x: x + rand(-1.2, 1.2), y: y + rand(-1.2, 1.2), vx: rand(-5, 5), vy: rand(-13, -7), l: rand(.55, .9), m: 0, z: rand(1.4, 2.8), rgb: Math.random() < .5 ? trailLook.l : trailLook.m, d: .95, k: 3, g: -14, rot: 0, vr: 0, age: 0 });
      }
    } else if (mode === 4) {
      while (trailClock >= .028) {
        trailClock -= .028;
        for (let i = 0; i < 2; i++) {
          const a = Math.random() * TAU, v = rand(18, 48);
          addPart({ x: x - 1.2 * d.x, y: y - 1.2 * d.y, vx: Math.cos(a) * v - 14 * d.x, vy: Math.sin(a) * v - 14 * d.y, l: rand(.16, .32), m: 0, z: rand(.7, 1.5), rgb: Math.random() < .5 ? trailLook.l : trailLook.m, d: .86, k: 4, g: 0, rot: 0, vr: 0, age: 0 });
        }
      }
    }
    if (trailClock > .3) trailClock = 0;
  }

  // ------------------------------------------------------------ player motion state
  function updatePlayer(dt, st, t) {
    const pl = st.player;
    if (!pl || !Number.isFinite(pl.x) || !Number.isFinite(pl.y)) return;
    const d = unitDir(pl), ang = Math.atan2(d.y, d.x);
    if (smAngle === null) { smAngle = ang; hasPrev = false; }
    let da = ang - smAngle;
    while (da > Math.PI) da -= TAU;
    while (da < -Math.PI) da += TAU;
    smAngle += da * Math.min(1, 20 * dt);
    let turn = 0;
    if (hasPrev && st.status === 'playing') {
      const dot = clamp(d.x * prevDx + d.y * prevDy, -1, 1);
      turn = Math.abs(Math.atan2(prevDx * d.y - prevDy * d.x, dot));
      const rad = Math.hypot(Number(pl.x) || 0, Number(pl.y) || 0);
      if (dot < .25 && rad > 93 && rimBump < .2) rimBump = 1;
    }
    prevDx = d.x; prevDy = d.y; hasPrev = true;
    turn /= Math.max(.02, 9 * dt);
    turnP = Math.max(clamp(turn, 0, 1), Math.max(0, turnP - 5 * dt));
    rimBump = Math.max(0, rimBump - 4.4 * dt);
    if (st.status !== 'playing') trailPts.length = 0;
  }

  // ------------------------------------------------------------ near-miss whoosh
  function checkNearMiss(dt, st) {
    if (st.status !== 'playing' || nearCool > 0) return;
    const pl = st.player;
    if (!pl || !Number.isFinite(pl.x) || !Number.isFinite(pl.y)) return;
    const hz = st.hazards;
    if (!Array.isArray(hz) || !hz.length) return;
    for (let i = 0; i < hz.length; i++) {
      const h = hz[i];
      if (!h) continue;
      let gs = clamp(Number.isFinite(h.gapStart) ? h.gapStart : 0, 0, ARENA), ge = clamp(Number.isFinite(h.gapEnd) ? h.gapEnd : ARENA, 0, ARENA);

      if (ge < gs) { const tmp = gs; gs = ge; ge = tmp; }
      if (ge - gs < 1) continue;
      const ang = Number(h.angle) || 0, ca = Math.cos(ang), sa = Math.sin(ang);
      const seg = distToSeg(pl.x, pl.y, ca * gs, sa * gs, ca * ge, sa * ge);
      if (seg.d < HIT_R + 6.4) {
        const near = clamp(1 - (seg.d - HIT_R) / 6.4, 0, 1);
        nearCool = .55; nearGlow = 1;
        fireSound('whoosh', { near: near });
        for (let k = 0; k < 8; k++) {
          const u = Math.random(), along = gs + (ge - gs) * u, side = Math.random() < .5 ? 1 : -1, sp = rand(26, 58) * side;
          addPart({
            x: ca * along - sa * side * rand(0, 3), y: sa * along + ca * side * rand(0, 3),
            vx: -sa * sp + rand(-4, 4), vy: ca * sp + rand(-4, 4),
            l: rand(.16, .3), m: 0, z: rand(.8, 1.6), rgb: whitec(accent, .55), d: .88, k: 13, g: 0, rot: 0, vr: 0, age: 0
          });
        }
        addParts(seg.x, seg.y, 5, 14, 46, .18, .34, .8, 1.7, whitec(accent, .45), .9, 13, {});
        return;
      }
    }
  }
  // ------------------------------------------------------------ world drawing
  function drawFloor(c) {
    if (spr.floor) blit(c, spr.floor);
    else { c.fillStyle = rgba(themeP.innerTop, 1); c.beginPath(); c.arc(0, 0, 99.3, 0, TAU); c.fill(); }
  }
  function drawTraySprite(c) {
    if (spr.tray) blit(c, spr.tray);
  }
  function drawCandleSprite(c) {
    if (spr.candle) blit(c, spr.candle);
  }
  function drawCandleLight(c, tAnim) {
    const wx = CANDLE.x + .3, wy = CANDLE.y - CANDLE.h - 3.1;
    const f = .5 + .5 * Math.sin(12.7 * tAnim + 1.4 * Math.sin(5.3 * tAnim));
    const g2 = .5 + .5 * Math.sin(23.1 * tAnim + .7);
    const k = (0.86 + .1 * f + .04 * g2) * (fuseOut > 0 ? Math.max(0, 1 - (1 - fuseOut) * .55) : 1);
    c.save();
    c.globalCompositeOperation = 'lighter';
    let g = c.createRadialGradient(wx, wy, 0, wx, wy, 230);
    const a1 = .13 * k * (.6 + themeP.lampA);
    g.addColorStop(0, rgba(mixc(themeP.glow, [255, 244, 214], .35), a1 * 1.7));
    g.addColorStop(.3, rgba(themeP.glow, a1));
    g.addColorStop(.66, rgba(themeP.glow, a1 * .32));
    g.addColorStop(1, rgba(themeP.glow, 0));
    c.fillStyle = g; c.beginPath(); c.arc(wx, wy, 230, 0, TAU); c.fill();
    g = c.createRadialGradient(wx, wy, 0, wx, wy, 84);
    g.addColorStop(0, rgba(mixc(themeP.glow, [255, 250, 232], .5), .22 * k));
    g.addColorStop(.45, rgba(themeP.glow, .08 * k));
    g.addColorStop(1, rgba(themeP.glow, 0));
    c.fillStyle = g; c.beginPath(); c.arc(wx, wy, 84, 0, TAU); c.fill();
    c.restore();
  }

  function drawTrayFlash(c) {
    const fl = Math.max(trayFlash, bankFlash * .7);
    if (fl <= .01) return;
    c.save();
    c.beginPath(); c.arc(0, 0, 98.6, 0, TAU); c.clip();
    c.globalCompositeOperation = 'lighter';
    let g = c.createRadialGradient(0, 0, 12, 0, 0, 102);
    g.addColorStop(0, rgba([255, 222, 140], .16 * fl));
    g.addColorStop(.55, rgba([255, 208, 100], .12 * fl));
    g.addColorStop(.86, rgba([255, 226, 150], .36 * fl));
    g.addColorStop(.97, rgba([255, 244, 200], .62 * fl));
    g.addColorStop(1, rgba([255, 216, 120], .1 * fl));
    c.fillStyle = g; c.fillRect(-100, -100, 200, 200);
    // turning golden rays fanning out from the centre
    c.save(); c.translate(0, 0); c.rotate(clock * 1.1);
    for (let k = 0; k < 10; k++) {
      c.rotate(TAU / 10);
      const a0 = -.11, a1 = .11;
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 99, a0, a1); c.closePath();
      const rg = c.createRadialGradient(0, 0, 10, 0, 0, 99);
      rg.addColorStop(0, rgba([255, 240, 190], .05 * fl)); rg.addColorStop(.55, rgba([255, 224, 140], .17 * fl)); rg.addColorStop(1, rgba([255, 236, 170], 0));
      c.fillStyle = rg; c.fill();
    }
    c.restore();
    c.restore();
    // hot rim ring
    c.save();
    c.globalCompositeOperation = 'lighter';
    c.strokeStyle = rgba([255, 216, 120], .7 * fl); c.lineWidth = 4.2;
    c.beginPath(); c.arc(0, 0, 100.8, 0, TAU); c.stroke();
    c.strokeStyle = rgba([255, 246, 214], .9 * fl); c.lineWidth = 1.4;
    c.beginPath(); c.arc(0, 0, 100.8, 0, TAU); c.stroke();
    c.strokeStyle = rgba([255, 232, 160], .5 * fl); c.lineWidth = 1.6;
    c.beginPath(); c.arc(0, 0, 96.4, 0, TAU); c.stroke();
    c.restore();
  }

  function drawRings(c) {
    for (let i = 0; i < rings.length; i++) {
      const a = rings[i];
      if (a.d > 0) continue;
      const o = 1 - a.l / a.m, k = 1 - Math.pow(1 - o, 3);
      c.strokeStyle = rgba(a.rgb, .8 * (1 - o));
      c.lineWidth = a.w * (1 - .55 * o);
      c.beginPath(); c.arc(a.x, a.y, a.r0 + (a.r1 - a.r0) * k, 0, TAU); c.stroke();
    }
  }

  function drawTierFlash(c) {
    const e = tierFlash * tierFlash, tp = tierPulse;
    if (e <= .005 && tp <= .005) return;
    c.save();
    c.globalCompositeOperation = 'lighter';
    if (e > .005) {
      c.strokeStyle = rgba(accent, .8 * e); c.lineWidth = 8;
      c.beginPath(); c.arc(0, 0, 101.8, 0, TAU); c.stroke();
      c.strokeStyle = rgba(whitec(accent, .55), .9 * e); c.lineWidth = 2.4;
      c.beginPath(); c.arc(0, 0, 101.8, 0, TAU); c.stroke();
      const g = c.createRadialGradient(0, 0, 24, 0, 0, 102);
      g.addColorStop(0, rgba(accent, .05 * e)); g.addColorStop(.7, rgba(accent, .12 * e)); g.addColorStop(1, rgba(whitec(accent, .4), .38 * e));
      c.save(); c.beginPath(); c.arc(0, 0, 98.4, 0, TAU); c.clip(); c.fillStyle = g; c.fillRect(-100, -100, 200, 200); c.restore();
    }
    if (tp > .005) {
      c.strokeStyle = rgba(whitec(accent, .3), .5 * tp); c.lineWidth = 1.6 + 3.2 * tp;
      c.beginPath(); c.arc(0, 0, 103 + 10 * (1 - tp), 0, TAU); c.stroke();
    }
    c.restore();
  }

  // Coin: visible face radius `radius` (world units). Sprite is 2.56 x the face radius.
  function drawCoin(c, x, y, rot, radius, alpha, glint, squashX, shadow) {
    if (!(radius > .2)) return;
    const o = alpha == null ? 1 : clamp(alpha, 0, 1);
    if (o <= .01) return;
    const sq = squashX == null ? 1 : squashX;
    c.save();
    c.globalAlpha = o;
    if (shadow !== false) {
      c.fillStyle = 'rgba(6,3,1,' + (0.44 * o).toFixed(3) + ')';
      c.save(); c.translate(x + radius * .12, y + radius * .33); c.scale(1, .4);
      c.beginPath(); c.arc(0, 0, radius * .98, 0, TAU); c.fill(); c.restore();
    }
    c.translate(x, y); c.rotate(rot || 0); c.scale(sq, 1);
    const sprite = spr.coin;
    if (sprite) {
      const half = radius * 1.28;

      c.drawImage(sprite.cv, -half, -half, half * 2, half * 2);
    } else {
      const g = c.createRadialGradient(-.3 * radius, -.34 * radius, radius * .05, 0, 0, radius * 1.05);
      g.addColorStop(0, '#fffbe0'); g.addColorStop(.35, rgba(coinLook.m, 1)); g.addColorStop(.85, rgba(coinLook.d, 1)); g.addColorStop(1, rgba(mulc(coinLook.d, .7), 1));
      c.fillStyle = g; c.beginPath(); c.arc(0, 0, radius, 0, TAU); c.fill();
      c.lineWidth = Math.max(.3, radius * .08); c.strokeStyle = 'rgba(80,40,6,0.85)'; c.beginPath(); c.arc(0, 0, radius - .1, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.arc(-.32 * radius, -.36 * radius, .22 * radius, 0, TAU); c.fill();
    }
    if (glint && glint > .03) {
      const gx = -radius * .36, gy = -radius * .4, gr = radius * (.35 + .55 * glint);
      c.globalCompositeOperation = 'lighter';
      const g = c.createRadialGradient(gx, gy, 0, gx, gy, gr);
      g.addColorStop(0, 'rgba(255,255,246,' + (.95 * glint).toFixed(3) + ')');
      g.addColorStop(.35, 'rgba(255,238,170,' + (.5 * glint).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(255,220,120,0)');
      c.fillStyle = g; c.beginPath(); c.arc(gx, gy, gr, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(255,255,250,' + (.9 * glint).toFixed(3) + ')'; c.lineCap = 'round';
      c.lineWidth = Math.max(.14, radius * .07);
      c.beginPath(); c.moveTo(gx - gr * 1.25, gy); c.lineTo(gx + gr * 1.25, gy); c.moveTo(gx, gy - gr * 1.25); c.lineTo(gx, gy + gr * 1.25); c.stroke();
    }
    c.restore();
  }

  function drawPile(c, dt) {
    if (pile.length) {
      c.save();
      c.beginPath(); c.arc(0, 0, 98.6, 0, TAU); c.clip();
      for (let i = pile.length - 1; i >= 0; i--) {
        const a = pile[i];
        if (!a.set) continue;
        const o = pileSlot(i), rad = COIN_VIS * (.95 + .1 * (((i * 7) % 5) / 4));
        drawCoin(c, o.x, o.y, a.rot, rad, 1, 0, 1, true);
      }
      c.restore();
    }
    for (let i = lifts.length - 1; i >= 0; i--) {
      const o = lifts[i];
      o.age += dt;
      if (o.age < o.dl) continue;
      const l = clamp((o.age - o.dl) / o.dur, 0, 1), n = l * l * (3 - 2 * l), s = 1 - n;
      const mx = (o.sx + o.tx) / 2, my = Math.min(o.sy, o.ty) - 16;
      const x = s * s * o.sx + 2 * s * n * mx + n * n * o.tx, y = s * s * o.sy + 2 * s * n * my + n * n * o.ty;
      if (l >= 1) {
        if (pile[o.slot]) pile[o.slot].set = true;
        addParts(o.tx, o.ty, 2, 4, 16, .12, .24, .8, 1.4, [255, 236, 170], .9, 11);
        scorePulse = Math.max(scorePulse, .5);
        lifts.splice(i, 1);
      } else {
        const rad = COIN_VIS * (1 + .25 * Math.sin(Math.PI * l));
        drawCoin(c, x, y, 9 * o.age, rad, .96, 0, 1, true);
      }
    }
  }

  // ------------------------------------------------------------ ember-iron sweeper bars
  function blitRod(c, x0, x1) {
    const L = x1 - x0;
    if (!(L > .2)) return;
    const s = spr.ember;
    if (!s) {
      const g = c.createLinearGradient(0, -BAR_H / 2, 0, BAR_H / 2);
      g.addColorStop(0, '#1a0c08'); g.addColorStop(.35, '#8a2c0c'); g.addColorStop(.5, '#ff8a2a'); g.addColorStop(.65, '#8a2c0c'); g.addColorStop(1, '#140a08');
      c.fillStyle = g; roundRectPath(c, x0, -BAR_H / 2, L, BAR_H, BAR_H * .42); c.fill();
      return;
    }
    const sw = s.cv.width, sh = s.cv.height, dh = s.h, ppu = s.ppu || spr.ppu;
    const cap = Math.min(L / 2, 5.8);
    if (L <= cap * 2 + .2) { c.drawImage(s.cv, 0, 0, sw, sh, x0, -dh / 2, L, dh); return; }
    const srcCap = Math.max(1, Math.round(cap * ppu));
    c.drawImage(s.cv, 0, 0, srcCap, sh, x0, -dh / 2, cap, dh);
    c.drawImage(s.cv, srcCap, 0, Math.max(1, sw - srcCap * 2), sh, x0 + cap, -dh / 2, L - cap * 2, dh);
    c.drawImage(s.cv, sw - srcCap, 0, srcCap, sh, x1 - cap, -dh / 2, cap, dh);
  }
  function barShadow(c, angle, r0, r1) {
    const ca = Math.cos(angle), sa = Math.sin(angle), N = 6;
    for (let k = 0; k < N; k++) {
      const u = k / (N - 1), dx = 2.0 - 1.2 * u, dy = 3.2 - 1.3 * u, w = BAR_H + 3.4 - 3.0 * u, al = .10 + .12 * u + .28 * u * u;
      c.strokeStyle = 'rgba(3,4,6,' + al.toFixed(3) + ')';
      c.lineWidth = Math.max(.8, w); c.lineCap = 'round';
      c.beginPath(); c.moveTo(ca * r0 + dx, sa * r0 + dy); c.lineTo(ca * r1 + dx, sa * r1 + dy); c.stroke();
    }
  }
  const hzAngles = [];
  function drawHazards(c, hazards, dt, tAnim, status) {
    if (!Array.isArray(hazards) || !hazards.length) return;
    for (let idx = 0; idx < hazards.length; idx++) {
      const h = hazards[idx];
      if (!h) continue;
      let gs = clamp(Number.isFinite(h.gapStart) ? h.gapStart : 0, 0, ARENA), ge = clamp(Number.isFinite(h.gapEnd) ? h.gapEnd : ARENA, 0, ARENA);
      if (ge < gs) { const tmp = gs; gs = ge; ge = tmp; }
      const ang = Number(h.angle) || 0;
      if (ge - gs < 1.2) { hzAngles[idx] = ang; continue; }
      const r0 = gs - HIT_R, r1 = ge + HIT_R, len = r1 - r0;
      // angular speed from the last frame, for the motion trail
      let omega = 0;
      if (Number.isFinite(hzAngles[idx]) && dt > 0) {
        let da = ang - hzAngles[idx];
        while (da > Math.PI) da -= TAU;
        while (da < -Math.PI) da += TAU;
        omega = clamp(da / Math.max(dt, .004), -14, 14);
      }
      hzAngles[idx] = ang;
      const pulse = .5 + .5 * Math.sin(9 * tAnim + idx * 1.7);
      // fading fire trail behind the moving bar
      if (Math.abs(omega) > .25) {
        c.save();
        c.globalCompositeOperation = 'lighter';
        for (let g = 1; g <= 5; g++) {
          const ghost = ang - omega * g * .042, al = .40 * (1 - g / 6.5) * Math.min(1, Math.abs(omega) / 1.1);
          c.save(); c.rotate(ghost);
          c.fillStyle = 'rgba(255,' + Math.round(104 + 16 * g) + ',36,' + al.toFixed(3) + ')';
          roundRectPath(c, r0 + 9, -BAR_H * .34, Math.max(2, len - 18), BAR_H * .68, BAR_H * .34); c.fill();
          c.restore();
        }
        c.restore();
      }
      barShadow(c, ang, r0, r1);
      c.save();
      c.rotate(ang);
      blitRod(c, r0, r1);
      // heat: additive bloom, molten core line and hot end radiance
      c.globalCompositeOperation = 'lighter';
      const bx0 = r0 + 9.5, bx1 = r1 - 9.5, bl = bx1 - bx0;
      if (bl > 1.5) {
        const bloom = c.createLinearGradient(0, -BAR_H * 1.1, 0, BAR_H * 1.1);
        bloom.addColorStop(0, 'rgba(255,90,20,0)');

/*R14F18*/

/*R14F19*/

/*R14F20*/

/*R14F21*/

/*R14F22*/

/*R14F23*/

/*R14F24*/

