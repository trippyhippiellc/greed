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

