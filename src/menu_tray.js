/* GREED menu tray artist. Loaded as a classic script from index.html so the menu tray
   and Coin Shop tray pictures share one painted tray. It draws the same round coin tray
   as src/feel.js: wooden rim with a brass inlay, dark lined floor, cast shadow, gold
   coins and the gummy dot. src/coin_shop.js calls GREED_PAINT_MENU_JAR() when the theme
   or tray finish changes, and uses GREED_DRAW_TRAY() for the Coin Shop tray pictures.
   Theme, floor and metal colours below are copied from src/feel.js so the menu and the
   game show the same tray. */
(function () {
  var TAU = Math.PI * 2;
  var THEMES = {
    'theme-candy': { woodTop: '#6b3f1d', woodMid: '#55301a', woodBot: '#2f180b', grainDark: '#1f0d05', grainLight: '#b98046', lamp: '#ffd28a', lampA: 0.42, innerTop: '#4e2c15', innerBot: '#28140a', glow: '#ffd08c', rim: 'brass', surface: 'wood' },
    'theme-bubblegum': { woodTop: '#66321f', woodMid: '#512619', woodBot: '#2c130c', grainDark: '#1d0a07', grainLight: '#c28070', lamp: '#ffb3c2', lampA: 0.36, innerTop: '#4a2418', innerBot: '#27100c', glow: '#ffa6c2', rim: 'roseBrass', surface: 'wood' },
    'theme-mint': { woodTop: '#5c4326', woodMid: '#49341d', woodBot: '#281a0c', grainDark: '#1a1107', grainLight: '#c2a878', lamp: '#b8f0dc', lampA: 0.34, innerTop: '#3d3320', innerBot: '#1f170c', glow: '#a8f2d6', rim: 'gold', surface: 'wood' },
    'theme-sunset': { woodTop: '#70401c', woodMid: '#5c2f14', woodBot: '#331608', grainDark: '#200c04', grainLight: '#d99a58', lamp: '#ffa860', lampA: 0.44, innerTop: '#52301a', innerBot: '#2a1408', glow: '#ffb26c', rim: 'copper', surface: 'wood' },
    'theme-midnight': { woodTop: '#3a2a2a', woodMid: '#2c1e20', woodBot: '#150e10', grainDark: '#0c0708', grainLight: '#8c7c8c', lamp: '#a8b2ff', lampA: 0.34, innerTop: '#2c2026', innerBot: '#150e13', glow: '#b4b8ff', rim: 'darkBronze', surface: 'wood' },
    'gold-theme-royal': { woodTop: '#7d5018', woodMid: '#5c3810', woodBot: '#2a1806', grainDark: '#190c03', grainLight: '#ffd98a', lamp: '#ffe08a', lampA: 0.44, innerTop: '#6e4514', innerBot: '#2c1806', glow: '#ffe3a0', rim: 'royalGold', surface: 'gilded' },
    'gold-theme-ruby': { woodTop: '#6e1422', woodMid: '#490c17', woodBot: '#1e0509', grainDark: '#100204', grainLight: '#e0707e', lamp: '#ff7a86', lampA: 0.4, innerTop: '#5c1424', innerBot: '#22060b', glow: '#ff8f9c', rim: 'roseBrass', surface: 'ruby' },
    'gold-theme-emerald': { woodTop: '#156048', woodMid: '#0d4233', woodBot: '#051e17', grainDark: '#020f0b', grainLight: '#84e6c0', lamp: '#92f2c8', lampA: 0.4, innerTop: '#13523f', innerBot: '#06201a', glow: '#92f6cc', rim: 'darkBronze', surface: 'jade' }
  };
  var METALS = {
    brass: { hi: '#fff4c4', l: '#f0c862', m: '#bb8434', d: '#6b4316', e: '#382006' },
    copper: { hi: '#ffe0c2', l: '#ee9a5e', m: '#bc6129', d: '#74300f', e: '#371606' },
    gold: { hi: '#fff8cf', l: '#ffdc6a', m: '#e8a622', d: '#8f530b', e: '#4c2a04' },
    licorice: { hi: '#9674aa', l: '#5c3c6c', m: '#33203c', d: '#1b0f22', e: '#0c0611' },
    royalGold: { hi: '#fffbe2', l: '#ffe27a', m: '#eeb32a', d: '#9a5d0a', e: '#4f2c03' },
    roseBrass: { hi: '#ffe6d8', l: '#f2ab90', m: '#c06f58', d: '#74382a', e: '#3a1912' },
    darkBronze: { hi: '#f8d69c', l: '#c08b4c', m: '#7a5128', d: '#3d2610', e: '#1a0e05' }
  };

  function rgb(value) {
    if (Object.prototype.toString.call(value) === '[object Array]') return value.slice();
    var m = /^#([0-9a-f]{6})$/i.exec(String(value || '').trim());
    if (!m) return [128, 128, 128];
    var n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mix(a, b, t) {
    return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t), Math.round(a[2] + (b[2] - a[2]) * t)];
  }
  function mul(a, k) {
    return [Math.min(255, Math.round(a[0] * k)), Math.min(255, Math.round(a[1] * k)), Math.min(255, Math.round(a[2] * k))];
  }
  function rgba(a, al) {
    return 'rgba(' + a[0] + ',' + a[1] + ',' + a[2] + ',' + Math.max(0, Math.min(1, al)).toFixed(3) + ')';
  }
  function desat(c, amt, k) {
    var l = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2];
    return mul(mix(c, [l, l, l], amt), k);
  }
  /* Same deterministic random stream as src/feel.js so surface marks match. */
  function rng(text) {
    var h = 2166136261;
    for (var i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
    var state = ((h >>> 0) % 2147483646) + 1;
    return function () { state = (16807 * state) % 2147483647; return (state - 1) / 2147483646; };
  }

  /* Theme palette from src/feel.js, with the two tray finishes on top. */
  function palette(themeKey, finish) {
    var t = THEMES[themeKey] || THEMES['theme-candy'];
    var p = {
      woodTop: rgb(t.woodTop), woodMid: rgb(t.woodMid), woodBot: rgb(t.woodBot),
      grainDark: rgb(t.grainDark), grainLight: rgb(t.grainLight),
      lamp: rgb(t.lamp), lampA: t.lampA, glow: rgb(t.glow),
      innerTop: rgb(t.innerTop), innerBot: rgb(t.innerBot),
      surface: t.surface || 'wood', metal: null
    };
    var metal = t.rim || 'brass';
    if (finish === 'gilded') {
      p.surface = 'gilded';
      metal = 'royalGold';
      p.innerTop = mix(p.innerTop, rgb('#6e4514'), 0.62);
      p.innerBot = mix(p.innerBot, rgb('#2c1806'), 0.68);
      p.lamp = mix(p.lamp, rgb('#ffe08a'), 0.55);
      p.lampA = Math.max(p.lampA, 0.44);
      p.glow = mix(p.glow, rgb('#ffe3a0'), 0.5);
    } else if (finish === 'obsidian') {
      p.surface = 'obsidian';
      metal = 'licorice';
      p.innerTop = mix(p.innerTop, rgb('#241c2e'), 0.74);
      p.innerBot = mix(p.innerBot, rgb('#0a0710'), 0.8);
      p.woodTop = mul(p.woodTop, 0.55);
      p.woodMid = mul(p.woodMid, 0.5);
      p.woodBot = mul(p.woodBot, 0.45);
      p.grainLight = mix(p.grainLight, rgb('#9d8bb8'), 0.45);
      p.grainDark = mul(p.grainDark, 0.6);
      p.lamp = mix(p.lamp, rgb('#b9a6e0'), 0.5);
      p.glow = mix(p.glow, rgb('#cdb8ff'), 0.45);
    }
    var src = METALS[metal] || METALS.brass;
    p.metal = { hi: rgb(src.hi), l: rgb(src.l), m: rgb(src.m), d: rgb(src.d), e: rgb(src.e) };
    return p;
  }

  function drawCoin(ctx, x, y, r) {
    ctx.save();
    var sh = ctx.createRadialGradient(x + r * 0.18, y + r * 0.24, r * 0.2, x + r * 0.2, y + r * 0.26, r * 1.15);
    sh.addColorStop(0, 'rgba(10,5,2,0.42)'); sh.addColorStop(0.6, 'rgba(10,5,2,0.2)'); sh.addColorStop(1, 'rgba(10,5,2,0)');
    ctx.fillStyle = sh; ctx.beginPath(); ctx.arc(x + r * 0.2, y + r * 0.26, r * 1.15, 0, TAU); ctx.fill();
    var g = ctx.createRadialGradient(x - r * 0.36, y - r * 0.4, r * 0.12, x, y, r * 1.02);
    g.addColorStop(0, '#fff8cf'); g.addColorStop(0.42, '#ffd257'); g.addColorStop(0.84, '#e09a1e'); g.addColorStop(1, '#9a6414');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(120,72,10,0.82)'; ctx.lineWidth = Math.max(0.8, r * 0.1);
    ctx.beginPath(); ctx.arc(x, y, r * 0.94, 0, TAU); ctx.stroke();
    var i, a;
    for (i = 0; i < 12; i++) {
      a = (i / 12) * TAU + 0.13;
      ctx.strokeStyle = i % 2 ? 'rgba(255,244,190,0.5)' : 'rgba(150,88,18,0.45)';
      ctx.lineWidth = Math.max(0.6, r * 0.07);
      ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * 0.74, y + Math.sin(a) * r * 0.74); ctx.lineTo(x + Math.cos(a) * r * 0.86, y + Math.sin(a) * r * 0.86); ctx.stroke();
    }
    var ig = ctx.createRadialGradient(x - r * 0.26, y - r * 0.28, r * 0.06, x, y, r * 0.64);
    ig.addColorStop(0, '#fffbe2'); ig.addColorStop(0.4, '#ffdf78'); ig.addColorStop(0.82, '#e8a62a'); ig.addColorStop(1, '#b37114');
    ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(x, y, r * 0.62, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(140,84,14,0.8)'; ctx.lineWidth = Math.max(0.7, r * 0.08);
    ctx.beginPath(); ctx.arc(x, y, r * 0.62, 0, TAU); ctx.stroke();
    /* Ten point star, like the drop coin in the game. */
    ctx.beginPath();
    for (i = 0; i < 10; i++) {
      a = -Math.PI / 2 + (i * Math.PI) / 5;
      var rr = i % 2 ? r * 0.15 : r * 0.34;
      var px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
      if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(176,104,16,0.62)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,246,190,0.72)'; ctx.lineWidth = Math.max(0.6, r * 0.06); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.62)'; ctx.lineWidth = Math.max(0.8, r * 0.12); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x, y, r * 0.86, -2.62, -1.95); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.beginPath(); ctx.ellipse(x - r * 0.34, y - r * 0.4, r * 0.24, r * 0.12, -0.6, 0, TAU); ctx.fill();
    ctx.restore();
  }

  function drawDot(ctx, x, y, r) {
    ctx.save();
    var sh = ctx.createRadialGradient(x + r * 0.3, y + r * 0.36, r * 0.2, x + r * 0.32, y + r * 0.38, r * 1.25);
    sh.addColorStop(0, 'rgba(8,4,2,0.46)'); sh.addColorStop(0.6, 'rgba(8,4,2,0.22)'); sh.addColorStop(1, 'rgba(8,4,2,0)');
    ctx.fillStyle = sh; ctx.beginPath(); ctx.arc(x + r * 0.32, y + r * 0.38, r * 1.25, 0, TAU); ctx.fill();
    var g = ctx.createRadialGradient(x - r * 0.34, y - r * 0.4, r * 0.12, x, y, r * 1.02);
    g.addColorStop(0, '#e8ffc4'); g.addColorStop(0.36, '#a6ff4c'); g.addColorStop(0.78, '#64c822'); g.addColorStop(1, '#2d7a0c');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(28,82,8,0.6)'; ctx.lineWidth = Math.max(0.8, r * 0.09);
    ctx.beginPath(); ctx.arc(x, y, r * 0.96, 0, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(214,255,140,0.42)'; ctx.lineWidth = Math.max(0.7, r * 0.1); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x, y, r * 0.72, 0.35, 1.25); ctx.stroke();
    /* Gummy face, like the rolling dot in the game. */
    ctx.fillStyle = 'rgba(34,16,10,0.96)';
    ctx.beginPath(); ctx.ellipse(x - r * 0.34, y - r * 0.04, r * 0.2, r * 0.28, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + r * 0.34, y - r * 0.04, r * 0.2, r * 0.28, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.beginPath(); ctx.arc(x - r * 0.4, y - r * 0.14, r * 0.09, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(x + r * 0.28, y - r * 0.14, r * 0.09, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(34,16,10,0.9)'; ctx.lineWidth = Math.max(0.7, r * 0.1); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x, y + r * 0.14, r * 0.28, 0.3, Math.PI - 0.3); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    ctx.beginPath(); ctx.ellipse(x - r * 0.32, y - r * 0.36, r * 0.3, r * 0.16, -0.6, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath(); ctx.arc(x + r * 0.28, y - r * 0.34, r * 0.12, 0, TAU); ctx.fill();
    ctx.restore();
  }

  /* Round coin tray seen from above, in the same units as src/feel.js (tray edge 106.6,
     floor 100.2). r is the on-screen radius of the wooden rim. */
  function drawTray(ctx, opts) {
    var o = opts || {};
    var cx = Number(o.cx) || 0, cy = Number(o.cy) || 0, R = Math.max(8, Number(o.r) || 60);
    var sc = R / 109.5;
    var p = palette(o.theme || 'theme-candy', o.finish || '');
    var woodTop = p.woodTop, woodMid = p.woodMid, woodBot = p.woodBot;
    var grainLight = p.grainLight, grainDark = p.grainDark, lamp = p.lamp, lampA = p.lampA, glow = p.glow, metal = p.metal;

    // Cast shadow to the lower right.
    if (o.shadow !== false) {
      ctx.save();
      ctx.translate(cx + R * 0.085, cy + R * 0.105);
      ctx.scale(1, 0.98);
      var sg = ctx.createRadialGradient(0, 0, R * 0.55, 0, 0, R * 1.09);
      sg.addColorStop(0, 'rgba(10,5,2,0.52)');
      sg.addColorStop(0.62, 'rgba(10,5,2,0.4)');
      sg.addColorStop(0.84, 'rgba(10,5,2,0.2)');
      sg.addColorStop(1, 'rgba(10,5,2,0)');
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(0, 0, R * 1.07, 0, TAU); ctx.fill();
      ctx.restore();
    }

    // Lined tray floor.
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, 100.2 * sc, 0, TAU); ctx.clip();
    var f = desat(p.innerTop, 0.56, 0.7), s = desat(p.innerBot, 0.56, 0.62);
    var fl = ctx.createLinearGradient(cx - 64 * sc, cy - 76 * sc, cx + 60 * sc, cy + 94 * sc);
    fl.addColorStop(0, rgba(mix(f, lamp, 0.1 + 0.08 * lampA / 0.42), 1));
    fl.addColorStop(0.36, rgba(f, 1));
    fl.addColorStop(0.74, rgba(s, 1));
    fl.addColorStop(1, rgba(mul(s, 0.7), 1));
    ctx.fillStyle = fl;
    ctx.fillRect(cx - 102 * sc, cy - 102 * sc, 204 * sc, 204 * sc);

    var seed = (o.theme || 'theme-candy') + '|' + (o.finish || '') + '|tray-v1';
    var rnd = rng(seed);
    var detail = Math.max(0.45, sc / 0.62);
    var i, x, y, len, ang;
    for (i = 0; i < Math.round(90 * detail); i++) {
      x = cx + (190 * rnd() - 95) * sc; y = cy + (190 * rnd() - 95) * sc;
      ang = rnd() * TAU; len = (1.4 + 4 * rnd()) * sc;
      ctx.strokeStyle = rnd() < 0.46 ? rgba(mix(f, grainLight, 0.5), 0.035 + 0.05 * rnd()) : 'rgba(0,0,0,' + (0.045 + 0.075 * rnd()).toFixed(3) + ')';
      ctx.lineWidth = Math.max(0.35, (0.35 + 0.3 * rnd()) * sc);
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len); ctx.stroke();
    }
    for (i = 0; i < Math.round(130 * detail); i++) {
      x = cx + (190 * rnd() - 95) * sc; y = cy + (190 * rnd() - 95) * sc;
      ctx.fillStyle = rnd() < 0.5 ? rgba(mix(f, grainLight, 0.6), 0.035 + 0.04 * rnd()) : 'rgba(0,0,0,' + (0.05 + 0.065 * rnd()).toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(x, y, Math.max(0.3, (0.35 + 0.55 * rnd()) * sc), 0, TAU); ctx.fill();
    }

    if (p.surface === 'gilded') {
      for (i = 0; i < Math.round(46 * detail); i++) {
        x = cx + (188 * rnd() - 94) * sc; y = cy + (188 * rnd() - 94) * sc;
        ctx.fillStyle = 'rgba(255,226,140,' + (0.2 + 0.42 * rnd()).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(x, y, Math.max(0.4, (0.35 + 0.5 * rnd()) * sc), 0, TAU); ctx.fill();
      }
      var gs = ctx.createLinearGradient(cx - 74 * sc, cy - 84 * sc, cx + 48 * sc, cy + 78 * sc);
      gs.addColorStop(0, rgba(grainLight, 0.14)); gs.addColorStop(0.42, rgba(grainLight, 0.04)); gs.addColorStop(1, rgba(grainLight, 0));
      ctx.fillStyle = gs; ctx.fillRect(cx - 102 * sc, cy - 102 * sc, 204 * sc, 204 * sc);
    } else if (p.surface === 'ruby') {
      for (i = 0; i < Math.round(90 * detail); i++) {
        x = cx + (190 * rnd() - 95) * sc; y = cy + (186 * rnd() - 93) * sc; len = (3.4 + 8 * rnd()) * sc;
        ctx.strokeStyle = rnd() < 0.5 ? 'rgba(255,150,164,' + (0.04 + 0.06 * rnd()).toFixed(3) + ')' : rgba(grainDark, 0.08 + 0.1 * rnd());
        ctx.lineWidth = Math.max(0.45, (0.45 + 0.5 * rnd()) * sc);
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 1.4 * (rnd() - 0.5) * sc, y + len); ctx.stroke();
      }
      var rs = ctx.createLinearGradient(cx - 76 * sc, cy - 84 * sc, cx + 48 * sc, cy + 78 * sc);
      rs.addColorStop(0, rgba(lamp, 0.16)); rs.addColorStop(0.4, rgba(lamp, 0.05)); rs.addColorStop(0.74, rgba(lamp, 0.01)); rs.addColorStop(1, rgba(grainDark, 0.24));
      ctx.fillStyle = rs; ctx.fillRect(cx - 102 * sc, cy - 102 * sc, 204 * sc, 204 * sc);
    } else if (p.surface === 'jade') {
      var js = ctx.createLinearGradient(cx - 90 * sc, cy - 74 * sc, cx + 72 * sc, cy + 68 * sc);
      js.addColorStop(0, 'rgba(214,255,236,0.13)'); js.addColorStop(0.28, 'rgba(214,255,236,0.02)'); js.addColorStop(0.5, 'rgba(214,255,236,0.09)'); js.addColorStop(0.66, 'rgba(214,255,236,0)'); js.addColorStop(1, 'rgba(2,20,14,0.34)');
      ctx.fillStyle = js; ctx.fillRect(cx - 102 * sc, cy - 102 * sc, 204 * sc, 204 * sc);
      ctx.lineCap = 'round';
      for (i = 0; i < 6; i++) {
        var vy = 25 * i - 82 + 9 * rnd();
        ctx.strokeStyle = 'rgba(200,255,230,' + (0.05 + 0.07 * rnd()).toFixed(3) + ')';
        ctx.lineWidth = Math.max(0.7, (1.6 + 2.8 * rnd()) * sc);
        ctx.beginPath(); ctx.moveTo(cx - 88 * sc, cy + (vy + 10) * sc);
        ctx.bezierCurveTo(cx - 40 * sc, cy + (vy - 6) * sc, cx + 30 * sc, cy + (vy + 8) * sc, cx + 88 * sc, cy + (vy - 8) * sc);
        ctx.stroke();
      }
    } else if (p.surface === 'obsidian') {
      var os = ctx.createLinearGradient(cx - 90 * sc, cy - 74 * sc, cx + 72 * sc, cy + 68 * sc);
      os.addColorStop(0, 'rgba(190,160,235,0.16)'); os.addColorStop(0.28, 'rgba(190,160,235,0.03)'); os.addColorStop(0.52, 'rgba(214,200,255,0.07)'); os.addColorStop(0.7, 'rgba(190,160,235,0)'); os.addColorStop(1, 'rgba(2,2,4,0.4)');
      ctx.fillStyle = os; ctx.fillRect(cx - 102 * sc, cy - 102 * sc, 204 * sc, 204 * sc);
      for (i = 0; i < Math.round(34 * detail); i++) {
        x = cx + (186 * rnd() - 93) * sc; y = cy + (186 * rnd() - 93) * sc;
        ctx.fillStyle = 'rgba(196,174,236,' + (0.06 + 0.14 * rnd()).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(x, y, Math.max(0.35, (0.35 + 0.5 * rnd()) * sc), 0, TAU); ctx.fill();
      }
      for (i = 0; i < 5; i++) {
        var oy = 24 * i - 78 + 8 * rnd();
        ctx.strokeStyle = 'rgba(10,6,16,' + (0.12 + 0.1 * rnd()).toFixed(3) + ')';
        ctx.lineWidth = Math.max(0.7, (1.4 + 2.2 * rnd()) * sc); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cx - 86 * sc, cy + oy * sc); ctx.quadraticCurveTo(cx, cy + (oy - 8 + 16 * rnd()) * sc, cx + 86 * sc, cy + (oy + 4) * sc); ctx.stroke();
      }
    }

    // Warm lamp sheen, lamp bloom, accent glow and dark edge vignette.
    var sh = ctx.createLinearGradient(cx - 86 * sc, cy - 90 * sc, cx + 74 * sc, cy + 84 * sc);
    sh.addColorStop(0, rgba(mix(lamp, [255, 255, 255], 0.45), 0.09 * (0.6 + lampA)));
    sh.addColorStop(0.4, rgba(lamp, 0.025)); sh.addColorStop(0.66, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.22)');
    ctx.fillStyle = sh; ctx.fillRect(cx - 102 * sc, cy - 102 * sc, 204 * sc, 204 * sc);
    var lg = ctx.createRadialGradient(cx - 42 * sc, cy - 54 * sc, 2 * sc, cx - 38 * sc, cy - 48 * sc, 128 * sc);
    lg.addColorStop(0, rgba(lamp, 0.56 * lampA)); lg.addColorStop(0.42, rgba(lamp, 0.13 * lampA)); lg.addColorStop(1, rgba(lamp, 0));
    ctx.fillStyle = lg; ctx.fillRect(cx - 102 * sc, cy - 102 * sc, 204 * sc, 204 * sc);
    var ag = ctx.createRadialGradient(cx + 56 * sc, cy - 82 * sc, 0, cx + 50 * sc, cy - 74 * sc, 46 * sc);
    ag.addColorStop(0, rgba(glow, 0.16 * (0.55 + lampA))); ag.addColorStop(0.5, rgba(glow, 0.06 * (0.55 + lampA))); ag.addColorStop(1, rgba(glow, 0));
    ctx.fillStyle = ag; ctx.fillRect(cx - 102 * sc, cy - 102 * sc, 204 * sc, 204 * sc);
    var vg = ctx.createRadialGradient(cx - 10 * sc, cy - 12 * sc, 60 * sc, cx, cy, 100.4 * sc);
    vg.addColorStop(0, 'rgba(6,3,2,0)'); vg.addColorStop(0.64, 'rgba(6,3,2,0.10)'); vg.addColorStop(0.84, 'rgba(5,3,1,0.26)'); vg.addColorStop(0.95, 'rgba(4,2,1,0.44)'); vg.addColorStop(1, 'rgba(3,2,1,0.62)');
    ctx.fillStyle = vg; ctx.beginPath(); ctx.arc(cx, cy, 100.4 * sc, 0, TAU); ctx.fill();
    ctx.restore();

    // Shadow where the rim meets the floor.
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, 98.2 * sc, 0, TAU); ctx.clip();
    var is = ctx.createRadialGradient(cx - 10 * sc, cy - 12 * sc, 62 * sc, cx, cy, 98.6 * sc);
    is.addColorStop(0, 'rgba(5,3,1,0)'); is.addColorStop(0.66, 'rgba(5,3,1,0.08)'); is.addColorStop(0.86, 'rgba(4,2,1,0.28)'); is.addColorStop(1, 'rgba(3,2,1,0.5)');
    ctx.fillStyle = is; ctx.fillRect(cx - 100 * sc, cy - 100 * sc, 200 * sc, 200 * sc);
    ctx.restore();

    // Wood rim tones, same mix as src/feel.js. At menu and shop sizes (R < 92) the
    // rim is drawn wider and lighter so the wood and the metal inlay both read
    // the same way the big game tray does.
    var w1 = mix(woodTop, grainLight, 0.55), w2 = mix(woodMid, woodTop, 0.62), w3 = mix(woodMid, woodBot, 0.16);
    var w4 = mix(woodBot, grainDark, 0.25), w5 = mul(mix(woodBot, grainDark, 0.5), 0.58), warm = mix([255, 248, 236], lamp, 0.32);
    var small = !!o.menu;
    // Shop tray thumbnails are small: widen the wood rim and metal inlay
    // further so the rim reads thick and bright at card size too.
    var preview = small && R < 75;
    var rimR = small ? (preview ? 104.2 : 104.6) : 103.8;
    var woodW = (small ? (preview ? 15 : 9.6) : 5.6) * sc;
    var inlayW = small ? (preview ? Math.max(2.1, 4.0 * sc) : Math.max(1.5, 2.9 * sc)) : Math.max(0.85, 1.5 * sc);
    var edgeR = small ? (preview ? 112 : 109.35) : 107.06;

    // Shadow where the rim meets the floor (kept thin so the wood stays bright).
    var bevel = ctx.createLinearGradient(cx - 64 * sc, cy - 68 * sc, cx + 64 * sc, cy + 68 * sc);
    bevel.addColorStop(0, rgba(mul(w4, 0.58), 1)); bevel.addColorStop(0.3, rgba(mul(w4, 0.74), 1)); bevel.addColorStop(0.56, rgba(mul(w4, 0.9), 1));
    bevel.addColorStop(0.82, rgba(mix(w4, woodTop, 0.22), 1)); bevel.addColorStop(1, rgba(mix(w4, woodTop, 0.34), 1));
    ctx.strokeStyle = bevel; ctx.lineWidth = (small ? 1.9 : 3.1) * sc; ctx.beginPath(); ctx.arc(cx, cy, (small ? 99.35 : 99.6) * sc, 0, TAU); ctx.stroke();

    var rimRnd = rng((o.theme || 'theme-candy') + '|trayrim-v1');
    ctx.lineCap = 'round';
    var rimLines = small ? 30 : 14;
    for (i = 0; i < rimLines; i++) {
      var rad = small ? 100.7 + 7.9 * rimRnd() : 101.6 + 4.4 * rimRnd();
      var a0 = rimRnd() * TAU, alen = 0.35 + 1.3 * rimRnd();
      var lightGrain = rimRnd() < 0.48;
      ctx.strokeStyle = lightGrain
        ? rgba(small ? mix(grainLight, warm, 0.15) : grainLight, small ? 0.18 + 0.2 * rimRnd() : 0.08 + 0.12 * rimRnd())
        : rgba(grainDark, small ? 0.18 + 0.2 * rimRnd() : 0.14 + 0.18 * rimRnd());
      ctx.lineWidth = small ? Math.max(0.55, (0.6 + 0.75 * rimRnd()) * sc) : Math.max(0.45, (0.35 + 0.45 * rimRnd()) * sc);
      ctx.beginPath(); ctx.arc(cx, cy, rad * sc, a0, a0 + alen); ctx.stroke();
    }

    var wg = ctx.createLinearGradient(cx - 66 * sc, cy - 70 * sc, cx + 70 * sc, cy + 72 * sc);
    if (small) {
      wg.addColorStop(0, rgba(mix(w1, warm, 0.3), 1)); wg.addColorStop(0.18, rgba(mix(w1, warm, 0.1), 1)); wg.addColorStop(0.38, rgba(w1, 1));
      wg.addColorStop(0.58, rgba(mix(w1, w2, 0.6), 1)); wg.addColorStop(0.76, rgba(w2, 1)); wg.addColorStop(0.9, rgba(w3, 1)); wg.addColorStop(1, rgba(mix(w3, w4, 0.45), 1));
    } else {
      wg.addColorStop(0, rgba(mix(w1, warm, 0.18), 1)); wg.addColorStop(0.2, rgba(w1, 1)); wg.addColorStop(0.44, rgba(w2, 1));
      wg.addColorStop(0.66, rgba(w3, 1)); wg.addColorStop(0.86, rgba(mix(w3, w4, 0.62), 1)); wg.addColorStop(1, rgba(mix(w3, w4, 0.32), 1));
    }
    ctx.strokeStyle = wg; ctx.lineWidth = woodW; ctx.beginPath(); ctx.arc(cx, cy, rimR * sc, 0, TAU); ctx.stroke();

    // Metal inlay ring. At small sizes it is the brightest and boldest line:
    // a dark carved groove under a wide polished metal band.
    if (small) {
      ctx.strokeStyle = 'rgba(6,3,2,0.62)';
      ctx.lineWidth = inlayW + 1.6 * sc;
      ctx.beginPath(); ctx.arc(cx, cy, rimR * sc, 0, TAU); ctx.stroke();
    }
    var mg = ctx.createLinearGradient(cx - 60 * sc, cy - 64 * sc, cx + 62 * sc, cy + 66 * sc);
    if (small) {
      mg.addColorStop(0, rgba(metal.hi, 1)); mg.addColorStop(0.16, rgba(mix(metal.hi, metal.l, 0.5), 1)); mg.addColorStop(0.32, rgba(metal.l, 1));
      mg.addColorStop(0.5, rgba(metal.m, 1)); mg.addColorStop(0.7, rgba(mix(metal.m, metal.d, 0.45), 1)); mg.addColorStop(0.88, rgba(metal.d, 1)); mg.addColorStop(1, rgba(mix(metal.d, metal.m, 0.35), 1));
    } else {
      mg.addColorStop(0, rgba(metal.hi, 1)); mg.addColorStop(0.2, rgba(metal.l, 1)); mg.addColorStop(0.46, rgba(metal.m, 1));
      mg.addColorStop(0.74, rgba(metal.d, 1)); mg.addColorStop(1, rgba(mix(metal.d, metal.m, 0.35), 1));
    }
    ctx.strokeStyle = mg; ctx.lineWidth = inlayW; ctx.beginPath(); ctx.arc(cx, cy, rimR * sc, 0, TAU); ctx.stroke();

    var gap = rimR + (inlayW / sc) / 2 + 0.12;
    ctx.strokeStyle = small ? 'rgba(6,3,2,0.5)' : 'rgba(6,3,2,0.58)'; ctx.lineWidth = small ? Math.max(0.4, 0.42 * sc) : Math.max(0.4, 0.34 * sc);
    ctx.beginPath(); ctx.arc(cx, cy, (rimR - (inlayW / sc) / 2 - 0.12) * sc, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, gap * sc, 0, TAU); ctx.stroke();

    ctx.lineCap = 'round';
    var arc = function (rad, a1, a2, w, col) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(0.45, w); ctx.beginPath(); ctx.arc(cx, cy, rad * sc, a1, a2); ctx.stroke(); };
    if (small) {
      // Bright specular on the metal, warm light on the wood, carved outer bevel.
      arc(rimR + 0.15, -2.76, -1.34, 1.35 * sc, rgba(metal.hi, 1));
      arc(rimR - 0.55, -2.5, -1.62, 0.7 * sc, rgba(metal.hi, 0.65));
      arc(rimR - 1.05, 0.28, 1.42, 1.15 * sc, rgba(metal.d, 0.7));
      arc(edgeR - 1.05, -2.95, -1.25, 1.35 * sc, rgba(warm, 0.85));
      arc(edgeR - 4.1, -2.86, -1.5, 0.9 * sc, rgba(warm, 0.55));
      arc(edgeR - 0.2, 0.2, 1.46, 1.4 * sc, rgba(mix(w4, w3, 0.55), 0.9));
      arc(edgeR - 2.2, 0.35, 1.4, 1.0 * sc, 'rgba(6,3,2,0.34)');
      arc(100.25, 0.16, 1.5, 0.9 * sc, 'rgba(6,3,2,0.45)');
      arc(100.0, 0, TAU, 0.7 * sc, 'rgba(6,3,2,0.5)');
      arc(edgeR, 0, TAU, 0.85 * sc, rgba(mix(woodBot, grainDark, 0.35), 0.72));
    } else {
      arc(103.92, -2.72, -1.38, 0.72 * sc, rgba(metal.hi, 0.9));
      arc(103.46, -2.5, -1.62, 0.42 * sc, rgba(metal.hi, 0.5));
      arc(106.05, -2.96, -1.28, 0.7 * sc, rgba(warm, 0.6));
      arc(101.52, -2.86, -1.5, 0.62 * sc, rgba(warm, 0.5));
      arc(106.1, 0.2, 1.46, 1.35 * sc, 'rgba(6,3,2,0.42)');
      arc(101.46, 0.16, 1.5, 0.95 * sc, 'rgba(6,3,2,0.5)');
      arc(101.05, 0, TAU, 0.6 * sc, 'rgba(6,3,2,0.5)');
      arc(106.48, 0, TAU, 1.15 * sc, rgba(w5, 0.94));
      arc(107.06, 0.16, 1.5, 1.35 * sc, rgba(mix(w4, w3, 0.5), 0.96));
    }

    // Gold coins near the middle and the gummy dot in the centre.
    if (o.coins !== false) {
      var cr = Math.max(4, 12.5 * sc) * (small ? (preview ? 1.42 : 1.28) : 1);
      drawCoin(ctx, cx - 30 * sc, cy + 16 * sc, cr * 0.94);
      drawCoin(ctx, cx + 22 * sc, cy + 24 * sc, cr * 1.02);
      drawCoin(ctx, cx + 27 * sc, cy - 13 * sc, cr * 0.9);
      drawCoin(ctx, cx - 6 * sc, cy - 33 * sc, cr * 0.84);
      if (small) {
        drawCoin(ctx, cx - 42 * sc, cy + 44 * sc, cr * 0.8);
        drawCoin(ctx, cx + 44 * sc, cy + 2 * sc, cr * 0.74);
        drawCoin(ctx, cx - 46 * sc, cy - 12 * sc, cr * 0.7);
      }
    }
    if (o.dot !== false) drawDot(ctx, cx, cy, Math.max(5, 15 * sc) * (small ? (preview ? 1.38 : 1.32) : 1));
  }

  function localReadEquipped() {
    try {
      var raw = localStorage.getItem('greed.equipped');
      var data = raw ? JSON.parse(raw) : null;
      return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
    } catch (err) { return {}; }
  }
  function lookFromDom() {
    var root = document.documentElement;
    var eq = localReadEquipped();
    var theme = '';
    var rawTheme = typeof eq.theme === 'string' ? eq.theme : '';
    if (THEMES[rawTheme]) theme = rawTheme;
    if (!theme) {
      var gold = (root && root.getAttribute('data-gold-theme')) || '';
      if (gold) {
        gold = gold.indexOf('gold-theme-') === 0 ? gold.slice(10) : gold;
        if (THEMES['gold-theme-' + gold]) theme = 'gold-theme-' + gold;
      }
    }
    if (!theme) theme = 'theme-candy';
    var finish = '';
    var rawJar = (root && root.getAttribute('data-gold-jar')) || eq.jar || '';
    if (rawJar === 'gilded' || rawJar === 'gold-jar-gilded') finish = 'gilded';
    else if (rawJar === 'obsidian' || rawJar === 'gold-jar-obsidian') finish = 'obsidian';
    return { theme: theme, finish: finish };
  }

  function paint() {
    var canvas = document.getElementById('menu-jar-canvas');
    if (!canvas || typeof canvas.getContext !== 'function') return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var W = 236, H = 210;
    var dpr = Math.max(1, Math.min(3, Math.round((window.devicePixelRatio || 1) * 2) / 2));
    var cw = Math.round(W * dpr), ch = Math.round(H * dpr);
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    // Pin the on-screen size here, so a phone with an old cached shell.css
    // can never show the tray at full backing-store pixels.
    var small = (window.innerHeight || 0) <= 700;
    canvas.style.width = (small ? 178 : 236) + 'px';
    canvas.style.height = (small ? 158 : 210) + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var look = lookFromDom();
    // Hero tray: bigger and richer, with the same thick bright rim as the old
    // 176x156 box. The rim edge lands just inside the top and bottom so the
    // full ring stays visible.
    // The soft shadow comes from CSS drop-shadow on the canvas so it is never clipped.
    drawTray(ctx, { cx: 118, cy: 105, r: 104.5, theme: look.theme, finish: look.finish, shadow: false, coins: true, dot: true, menu: true });
  }

  window.GREED_DRAW_TRAY = drawTray;
  window.GREED_MENU_LOOK = lookFromDom;
  window.GREED_MENU_ART = 'tray-v1';
  window.GREED_PAINT_MENU_JAR = paint;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paint);
  else paint();
})();
