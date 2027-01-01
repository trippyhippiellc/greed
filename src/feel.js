// GREED feel.js (round 15): entry. Art lives in feel-base.js, feel-art.js and feel-render.js.
// This file re-exports the audio bridge and the renderer, then installs the round 15 menu art.
export { createAudio } from './feel-base.js';
export { createRenderer } from './feel-render.js';
import { TAU, CANDLE, clamp, rgba, mixc, METALS_RGB, DOT_DEFAULT, themePalette, makeCanvas } from './feel-base.js';
import { paintTable15, paintFloor15, paintTray15, paintCandle15, paintCrownCoin15, paintGummy15 } from './feel-art.js';

// ---------------------------------------------------------------- menu art: same table, tray and gummies

const R15_COIN_FALLBACK = { m: [255, 178, 45], l: [255, 244, 190], d: [182, 93, 9], glow: [255, 218, 124] };
const R15_GM = { m: DOT_DEFAULT.m, l: DOT_DEFAULT.l, d: DOT_DEFAULT.d, g: DOT_DEFAULT.g, gloss: DOT_DEFAULT.gloss };
let r15Sprites = null;
let r15MenuCache = new Map();

function r15MenuSprites() {
  if (r15Sprites) return r15Sprites;
  let coin = null, gummy = null;
  try { coin = paintCrownCoin15(R15_COIN_FALLBACK); } catch (err) { coin = null; }
  try { gummy = paintGummy15(R15_GM.m, R15_GM.l, R15_GM.d, R15_GM.gloss); } catch (err) { gummy = null; }
  r15Sprites = { coin: coin, gummy: gummy };
  return r15Sprites;
}

function r15Palette(theme, finish) {
  const P = themePalette(theme || 'theme-candy');
  if (finish === 'gilded') {
    P.surface = 'gilded'; P.premium = true;
    P.metal = METALS_RGB.royalGold || METALS_RGB.gold || METALS_RGB.brass;
    P.lamp = mixc(P.lamp, [255, 208, 140], 0.4);
  } else if (finish === 'obsidian') {
    P.surface = 'obsidian'; P.premium = true;
    P.metal = METALS_RGB.licorice || METALS_RGB.brass;
    P.lamp = mixc(P.lamp, [190, 176, 226], 0.35);
  }
  return P;
}

function r15DrawMenuFace(c, r) {
  // gummy face on the menu dot: same eyes and grin as the play-field dot
  c.save();
  c.fillStyle = 'rgba(30, 14, 8, 0.96)';
  for (let e = -1; e <= 1; e += 2) {
    c.save(); c.translate(-0.05 * r, e * 0.34 * r); c.scale(1, 1.25); c.beginPath(); c.arc(0, 0, 0.25 * r, 0, TAU); c.fill(); c.restore();
    c.fillStyle = 'rgba(255, 255, 255, 0.96)';
    c.beginPath(); c.arc(-0.07 * r, e * 0.34 * r - 0.1 * r, 0.115 * r, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255, 255, 255, 0.72)';
    c.beginPath(); c.arc(0.06 * r, e * 0.34 * r + 0.09 * r, 0.05 * r, 0, TAU); c.fill();
    c.fillStyle = 'rgba(30, 14, 8, 0.96)';
  }
  c.strokeStyle = 'rgba(30, 14, 8, 0.92)'; c.lineWidth = 0.11 * r; c.lineCap = 'round';
  c.beginPath(); c.arc(0.06 * r, 0.1 * r, 0.26 * r, 0.35, Math.PI - 0.35); c.stroke();
  c.restore();
}

function r15MenuCoin(c, coin, x, y, faceR, rot) {
  if (!coin) return;
  c.save();
  c.fillStyle = 'rgba(8,4,2,0.52)';
  c.save(); c.translate(x - faceR * 0.3, y + faceR * 0.44); c.scale(1, 0.55); c.beginPath(); c.arc(0, 0, faceR * 1.02, 0, TAU); c.fill(); c.restore();
  c.translate(x, y); c.rotate(rot || 0);
  const half = faceR * 1.28;
  c.drawImage(coin.cv, -half, -half, half * 2, half * 2);
  c.restore();
}

const R15_MENU_COINS = [
  [-31, 23, 12.6, -0.22], [21, 31, 13.4, 0.16], [32, -12, 12.0, -0.3], [-8, -35, 11.6, 0.22],
  [-43, 40, 10.4, 0.1], [47, 12, 10.2, -0.12], [-46, -13, 9.8, 0.3]
];

function r15RenderTray(c, ox, oy, R, P, shadow, coins, dot) {
  const sc = R / 109.5;
  c.save();
  c.translate(ox, oy);
  // local cast shadow toward the lower left, drawn inside the padded box
  if (shadow) {
    c.fillStyle = 'rgba(8,4,2,0.5)';
    c.beginPath(); c.ellipse(-R * 0.3, R * 0.34, R * 1.01, R * 1.0, 0, 0, TAU); c.fill();
  }
  c.scale(sc, sc);
  try { paintFloor15(c, P); } catch (err) { /* keep the rim */ }
  try { paintTray15(c, P); } catch (err) { /* keep the floor */ }
  if (coins) {
    const sp = r15MenuSprites();
    for (let i = 0; i < R15_MENU_COINS.length; i++) {
      const k = R15_MENU_COINS[i];
      r15MenuCoin(c, sp.coin, k[0], k[1], k[2], k[3]);
    }
  }
  if (dot) {
    const sp = r15MenuSprites();
    const pr = 12.6; // body radius in tray units
    c.fillStyle = 'rgba(8,4,2,0.55)';
    c.save(); c.translate(-pr * 0.26, pr * 0.34); c.scale(1, 0.5); c.beginPath(); c.arc(0, 0, pr, 0, TAU); c.fill(); c.restore();
    if (sp.gummy) {
      const bx = pr / 0.625;
      c.drawImage(sp.gummy.cv, -bx, -bx, bx * 2, bx * 2);
    } else {
      c.fillStyle = rgba(R15_GM.m, 1); c.beginPath(); c.arc(0, 0, pr, 0, TAU); c.fill();
    }
    r15DrawMenuFace(c, pr);
  }
  c.restore();
}

function drawMenuTray15(ctx, o) {
  if (!ctx) return;
  const opts = o || {};
  const theme = opts.theme || 'theme-candy', finish = opts.finish || '';
  const R = Math.max(8, Number(opts.r) || 60);
  const cx = Number(opts.cx) || 0, cy = Number(opts.cy) || 0;
  const shadow = opts.shadow !== false, coins = opts.coins !== false, dot = opts.dot !== false;
  const pad = Math.ceil(R * 0.36) + 3;
  const size = Math.ceil(R * 2 + pad * 2);
  const key = [theme, finish, R.toFixed(1), shadow ? 1 : 0, coins ? 1 : 0, dot ? 1 : 0].join('|');
  let cv = r15MenuCache.get(key);
  if (!cv) {
    const s = makeCanvas(size, size);
    if (!s) return;
    try { r15RenderTray(s.cx, size / 2, size / 2, R, r15Palette(theme, finish), shadow, coins, dot); } catch (err) { return; }
    cv = s.cv;
    if (r15MenuCache.size > 28) r15MenuCache.clear();
    r15MenuCache.set(key, cv);
  }
  ctx.drawImage(cv, Math.round(cx - size / 2), Math.round(cy - size / 2));
}

function r15MenuLook() {
  try {
    if (typeof window.GREED_MENU_LOOK === 'function') {
      const l = window.GREED_MENU_LOOK();
      if (l && l.theme) return l;
    }
  } catch (err) { /* ignore */ }
  return { theme: 'theme-candy', finish: '' };
}

function paintMenuJar15() {
  const canvas = document.getElementById('menu-jar-canvas');
  if (!canvas || typeof canvas.getContext !== 'function') return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const W = 236, H = 210;
  const dpr = Math.max(1, Math.min(3, Math.round((window.devicePixelRatio || 1) * 2) / 2));
  const cw = Math.round(W * dpr), ch = Math.round(H * dpr);
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const look = r15MenuLook();
  drawMenuTray15(ctx, { cx: 118, cy: 103, r: 100, theme: look.theme, finish: look.finish, coins: true, dot: true, menu: true, shadow: true });
}

function paintMenuFlame15(c, x, y) {
  c.save(); c.translate(x, y);
  c.beginPath(); c.moveTo(0.3, -9.5); c.bezierCurveTo(4.4, -4.4, 3.8, -0.6, 1.4, 1.3); c.quadraticCurveTo(0, 2.4, -1.4, 1.3); c.bezierCurveTo(-3.8, -0.6, -2.8, -4.4, 0.3, -9.5); c.closePath();
  let g = c.createLinearGradient(0, -9.5, 0, 2);
  g.addColorStop(0, '#ffd98e'); g.addColorStop(0.45, '#ffab4a'); g.addColorStop(1, '#d85a1c');
  c.fillStyle = g; c.fill();
  c.strokeStyle = 'rgba(24,11,6,0.55)'; c.lineWidth = 0.6; c.stroke();
  c.beginPath(); c.moveTo(0.2, -5.2); c.bezierCurveTo(2.0, -2.6, 1.8, 0.2, 0.7, 1.0); c.quadraticCurveTo(0, 1.5, -0.7, 1.0); c.bezierCurveTo(-1.8, 0.2, -1.4, -2.4, 0.2, -5.2); c.closePath();
  c.fillStyle = 'rgba(255,238,190,0.95)'; c.fill();
  c.fillStyle = 'rgba(255,250,228,0.95)'; c.beginPath(); c.ellipse(0.2, -0.6, 0.8, 1.6, 0, 0, TAU); c.fill();
  c.restore();
}

let r15BackdropQueued = false;
function paintMenuBackdrop15() {
  if (typeof document === 'undefined' || !document.body) return;
  const host = document.getElementById('app') || document.body;
  let cv = document.getElementById('greed-menu-backdrop');
  if (!cv) {
    cv = document.createElement('canvas');
    cv.id = 'greed-menu-backdrop';
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:block;z-index:0;pointer-events:none';
    host.insertBefore(cv, host.firstChild);
  }
  const W = Math.max(200, window.innerWidth || 390), H = Math.max(200, window.innerHeight || 844);
  const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
  const pw = Math.round(W * dpr), ph = Math.round(H * dpr);
  if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const P = themePalette('theme-candy');
  const ui = clamp(Math.min(W, H) / 390, 0.8, 1.25);
  const sc = ui * 1.32;
  const cwx = W - 36 * ui, cwy = 82 * ui;
  // where the menu tray sits: its real box, so its hard shadow lands under it
  let shadow = null;
  try {
    const jc = document.getElementById('menu-jar-canvas');
    if (jc && jc.getBoundingClientRect) {
      const r = jc.getBoundingClientRect();
      if (r.width > 10) shadow = { x: r.left + r.width / 2, y: r.top + r.height / 2 + 3, r: Math.min(r.width, r.height) * 0.43 };
    }
  } catch (err) { shadow = null; }
  const L = {
    w: W, h: H, ui: ui, cx: W / 2, cy: H * 0.36, s: sc, R: 150 * ui, trayShadow: shadow, noTrayShadow: !shadow,
    candleAt: { x: cwx + 0.3 * sc, y: cwy - 22.6 * sc }
  };
  try { paintTable15(ctx, P, L); } catch (err) { /* keep the flat base */ }
  // Candle on the table: same painter as the play field.
  ctx.save();
  ctx.translate(cwx, cwy);
  ctx.scale(sc, sc);
  ctx.translate(-CANDLE.x, -CANDLE.y);
  try { paintCandle15(ctx, P); } catch (err) { /* ignore */ }
  try { paintMenuFlame15(ctx, CANDLE.x + 0.3, CANDLE.y - CANDLE.h - 3.1); } catch (err) { /* ignore */ }
  ctx.restore();
}

function installR15Look() {
  try {
    window.GREED_DRAW_TRAY = drawMenuTray15;
    window.GREED_PAINT_MENU_JAR = paintMenuJar15;
  } catch (err) { /* ignore */ }
  const jar = function () { try { paintMenuJar15(); } catch (err) { /* ignore */ } };
  const back = function () { try { paintMenuBackdrop15(); } catch (err) { /* ignore */ } };
  const all = function () { jar(); back(); };
  let t = 0;
  const later = function () { try { clearTimeout(t); } catch (err) { /* ignore */ } t = setTimeout(all, 100); };
  const boot = function () { all(); setTimeout(all, 240); setTimeout(back, 700); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', boot);
  window.addEventListener('resize', later, { passive: true });
  window.addEventListener('orientationchange', later, { passive: true });
  window.addEventListener('greed-screen', later);
  window.addEventListener('greed-equip', later);
  try {
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) document.fonts.ready.then(function () { back(); });
  } catch (err) { /* ignore */ }
  try {
    if (typeof MutationObserver === 'function' && document.documentElement) {
      let mo = 0;
      new MutationObserver(function () { clearTimeout(mo); mo = setTimeout(jar, 60); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ['data-gold-theme', 'data-gold-jar'] });
    }
  } catch (err) { /* ignore */ }
}

// Round 15: the menu tray, gummy coins, gummy dot and candle-lit backdrop reuse the painters above.
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  try { installR15Look(); } catch (err) { /* ignore */ }
}
