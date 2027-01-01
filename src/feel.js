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

/*R14F10*/

/*R14F11*/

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

