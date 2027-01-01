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

