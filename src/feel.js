// GREED feel.js (round 17): entry. Art lives in feel-base.js, feel-paint.js and feel-render.js.
// The scene is painted: img/table.avif is the table, img/tray.avif the tray, img/coin.avif the
// coin, img/dot.avif the gummy dot and img/sweeper.avif the sweeper bar. No canvas code draws
// any of them. This file re-exports the audio bridge and the renderer, then installs the
// painted-tray menu art (tray image + painted coins and gummy on top).
export { createAudio } from './feel-base.js';
export { createRenderer } from './feel-render.js';
import { TAU, makeCanvas } from './feel-base.js';
import { r17MenuArt, r17OnArt } from './feel-paint.js';

// ---------------------------------------------------------------- painted tray geometry (img/tray.avif, 1024x1024)
// Measured on the painted image: tray centre (508, 510) px, outer rim radius 428 px.
// A 431 px square around that centre maps onto the old tray sprite: centre (0, 0), outer radius 109.5.
const R16_TRAY_SRC = { cx: 508, cy: 510, r: 431 };
const R16_TRAY_R = 109.5, R16_TRAY_CLIP = 108.8;
let r16TrayImg = null, r16TrayReady = false;
let r15Sprites = null;
let r15MenuCache = new Map();

function r16LoadTray() {
  if (r16TrayImg || typeof Image === 'undefined') return;
  r16TrayImg = new Image();
  r16TrayImg.onload = function () {
    r16TrayReady = true;
    r15MenuCache.clear();
    try { paintMenuJar15(); } catch (err) { /* ignore */ }
  };
  r16TrayImg.src = 'img/tray.avif';
  if (r16TrayImg.complete && r16TrayImg.naturalWidth) r16TrayReady = true;
}

function r16DrawPaintedTray(c) {
  if (!r16TrayReady || !r16TrayImg) return false;
  const s = R16_TRAY_SRC;
  c.save();
  // mask the black corners: only the round tray shows
  c.beginPath(); c.arc(0, 0, R16_TRAY_CLIP, 0, TAU); c.clip();
  c.drawImage(r16TrayImg, s.cx - s.r, s.cy - s.r, s.r * 2, s.r * 2, -R16_TRAY_R, -R16_TRAY_R, R16_TRAY_R * 2, R16_TRAY_R * 2);
  c.restore();
  return true;
}

function r15MenuSprites() {
  if (r15Sprites) return r15Sprites;
  let coin = null, gummy = null;
  try { const a = r17MenuArt(); coin = a.coin; gummy = a.dot; } catch (err) { coin = null; gummy = null; }
  r15Sprites = { coin: coin, gummy: gummy };
  return r15Sprites;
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
  // painted coin (img/coin.avif): the coin is inscribed in the square sprite
  c.drawImage(coin, -faceR, -faceR, faceR * 2, faceR * 2);
  c.restore();
}

const R15_MENU_COINS = [
  [-31, 23, 12.6, -0.22], [21, 31, 13.4, 0.16], [32, -12, 12.0, -0.3], [-8, -35, 11.6, 0.22],
  [-43, 40, 10.4, 0.1], [47, 12, 10.2, -0.12], [-46, -13, 9.8, 0.3]
];

function r15RenderTray(c, ox, oy, R, shadow, coins, dot) {
  const sc = R / 109.5;
  c.save();
  c.translate(ox, oy);
  // local cast shadow toward the lower left, away from the candle in the upper right
  if (shadow) {
    c.fillStyle = 'rgba(4,2,1,0.55)';
    c.beginPath(); c.ellipse(-R * 0.04, R * 0.06, R * 1.0, R * 0.99, 0, 0, TAU); c.fill();
  }
  c.scale(sc, sc);
  if (!r16DrawPaintedTray(c)) {
    c.fillStyle = '#1c0d06';
    c.beginPath(); c.arc(0, 0, R16_TRAY_CLIP, 0, TAU); c.fill();
  }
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
      // painted gummy (img/dot.avif): the ball is inscribed in the square sprite
      c.drawImage(sp.gummy, -pr, -pr, pr * 2, pr * 2);
    } else {
      c.fillStyle = 'rgba(166, 255, 76, 1)'; c.beginPath(); c.arc(0, 0, pr, 0, TAU); c.fill();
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
  const key = [R.toFixed(1), shadow ? 1 : 0, coins ? 1 : 0, dot ? 1 : 0, r16TrayReady ? 1 : 0].join('|');
  let cv = r15MenuCache.get(key);
  if (!cv) {
    const s = makeCanvas(size, size);
    if (!s) return;
    try { r15RenderTray(s.cx, size / 2, size / 2, R, shadow, coins, dot); } catch (err) { return; }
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
  // round 18: painted tray centred in the 236x210 jar box and fully inside it (rim 104.4 px < 105)
  drawMenuTray15(ctx, { cx: 118, cy: 105, r: 96, theme: look.theme, finish: look.finish, coins: true, dot: true, menu: true, shadow: true });
}

function installR15Look() {
  r16LoadTray();
  // repaint menu coins and gummy when the painted sprites arrive
  try { r17OnArt(function () { r15Sprites = null; r15MenuCache.clear(); try { paintMenuJar15(); } catch (err) { /* ignore */ } }); } catch (err) { /* ignore */ }
  try {
    window.GREED_DRAW_TRAY = drawMenuTray15;
    window.GREED_PAINT_MENU_JAR = paintMenuJar15;
  } catch (err) { /* ignore */ }
  const jar = function () { try { paintMenuJar15(); } catch (err) { /* ignore */ } };
  let t = 0;
  const later = function () { try { clearTimeout(t); } catch (err) { /* ignore */ } t = setTimeout(jar, 100); };
  const boot = function () { jar(); setTimeout(jar, 250); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', boot);
  window.addEventListener('resize', later, { passive: true });
  window.addEventListener('orientationchange', later, { passive: true });
  window.addEventListener('greed-screen', later);
  window.addEventListener('greed-equip', later);
  try {
    if (typeof MutationObserver === 'function' && document.documentElement) {
      let mo = 0;
      new MutationObserver(function () { clearTimeout(mo); mo = setTimeout(jar, 60); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ['data-gold-theme', 'data-gold-jar'] });
    }
  } catch (err) { /* ignore */ }
}

// Round 16: painted table (CSS background) and painted tray (img/tray.avif) with the gummy coins and dot on top.
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  try { installR15Look(); } catch (err) { /* ignore */ }
}
