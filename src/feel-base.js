// GREED feel-base.js (round 15): shared helpers, themes and the cosmetic candy coin painter.
// Split out of feel.js so the renderer and the menu art can import them.
import { PLAYER_R, COIN_R, HAZARD_HIT_R, COIN_PICKUP_R } from './core.js';
import { createAudio as createAudioEngine } from './audio.js';

// GREED feel.js (round 14): painted play field, juice and HUD for the arena.
// Plain ES module. All positions and sizes are in world units (arena radius 100).
// Art: dark walnut table, round wooden coin tray with a brushed brass inlay and a velvet lining,
// a real candle in a brass holder, glossy amber gummy-gold crown coins, hot ember-iron sweeper
// bars, a burning ember fuse in the HUD. Every theme changes wood, lining, rim metal, brass tone,
// candle wax and flame.
//
// Rules and numbers are NOT changed here: the arena is 100 units, the bar is exactly
// 2 * HAZARD_HIT_R thick and its hit radius comes from core.js. Only looks, particles, screen
// shake, slow-motion beats and sound cues live in this file.
//
// Sound: createAudio() from ./audio.js (re-exported so src/run.js keeps working).


export function createAudio() {
  audioBridge = createAudioEngine();
  return audioBridge;
}
export let audioBridge = null;
export function fireSound(name, data) {
  if (!audioBridge || typeof audioBridge.play !== 'function') return;
  try { audioBridge.play(name, data); } catch (err) { /* sound must never stop play */ }
}

export const TAU = Math.PI * 2;
export const ARENA = 100;
export const PLAYER = Math.max(4, Number(PLAYER_R) || 4);
export const COIN = Math.max(4, Number(COIN_R) || 4);
export const HIT_R = Math.max(1e-3, Number(HAZARD_HIT_R));      // bar half thickness (hit test radius)
export const PICK_R = Math.max(4, Number(COIN_PICKUP_R) || 7.5);
export const BAR_H = 2 * HIT_R;                                  // bar thickness = exactly 2 * HAZARD_HIT_R
export const DOT_R = 1.5 * PLAYER;                               // gummy body radius in world units (x dotScale)
export const COIN_SZ = Math.max(11, Math.min((PICK_R - 0.3) / 0.4625, 3.9 * COIN)); // coin sprite box, world units
export const COIN_VIS = COIN_SZ * 0.40625;                       // visible coin face radius (world units)
export const SLAB_FONT = '"Alfa Slab One", Rockwell, "Roboto Slab", "Bookman Old Style", "American Typewriter", Georgia, serif';
export const LABEL_FONT = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
export const FONT = SLAB_FONT;
export const CANDLE = { x: 66, y: -110, hw: 4.7, h: 19.5 };
export const SPILL_SRC = { x: 62, y: 92 };
export const PILE_ROWS = [7, 9, 11, 12, 12, 9, 4];
export const PILE_START = [];
(function () { let s = 0; for (let i = 0; i < PILE_ROWS.length; i++) { PILE_START.push(s); s += PILE_ROWS[i]; } })();
export const PILE_MAX = 64;
export const MAX_PARTS = 280;
export const BANK_BEAT = 0.46;

// ---------------------------------------------------------------- small helpers

export function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
export function lerp(a, b, k) { return a + (b - a) * k; }
export function rand(a, b) { return a + Math.random() * (b - a); }
export function rgba(c, a) {
  const al = Math.max(0, Math.min(1, a));
  return 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + (Math.round(al * 1000) / 1000) + ')';
}
export function mixc(a, b, k) {
  return [Math.round(a[0] + (b[0] - a[0]) * k), Math.round(a[1] + (b[1] - a[1]) * k), Math.round(a[2] + (b[2] - a[2]) * k)];
}
export function mulc(a, k) {
  return [Math.min(255, Math.round(a[0] * k)), Math.min(255, Math.round(a[1] * k)), Math.min(255, Math.round(a[2] * k))];
}
export function whitec(a, k) { return mixc(a, [255, 255, 255], k); }
export function greyc(a, k, m) {
  const lum = 0.3 * a[0] + 0.59 * a[1] + 0.11 * a[2];
  return mulc(mixc(a, [lum, lum, lum], k), m);
}
export function hex(s) {
  if (typeof s !== 'string') return null;
  const m = /^#([0-9a-f]{6})$/i.exec(s.trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export function toHex(c) {
  let s = '#';
  for (let i = 0; i < 3; i++) s += clamp(Math.round(c[i]), 0, 255).toString(16).padStart(2, '0');
  return s;
}
export function rgb2hsl(c) {
  const r = c[0] / 255, g = c[1] / 255, b = c[2] / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  let h = 0, s = 0;
  if (d) {
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h /= 6;
  }
  return [h, s, l];
}
export function hsl2rgb(h, s, l) {
  h = ((h % 1) + 1) % 1;
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = (t) => {
    t = ((t % 1) + 1) % 1;
    return t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
  };
  return [Math.round(255 * f(h + 1 / 3)), Math.round(255 * f(h)), Math.round(255 * f(h - 1 / 3))];
}
export function easeOutBack(t) {
  const s = 1.70158;
  return 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);
}
export function roundRectPath(c, x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  c.beginPath();
  c.moveTo(x + rr, y);
  c.lineTo(x + w - rr, y);
  c.arcTo(x + w, y, x + w, y + rr, rr);
  c.lineTo(x + w, y + h - rr);
  c.arcTo(x + w, y + h, x + w - rr, y + h, rr);
  c.lineTo(x + rr, y + h);
  c.arcTo(x, y + h, x, y + h - rr, rr);
  c.lineTo(x, y + rr);
  c.arcTo(x, y, x + rr, y, rr);
  c.closePath();
}
export function rngText(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  let s = ((h >>> 0) % 2147483646) + 1;
  return function () { s = (16807 * s) % 2147483647; return (s - 1) / 2147483646; };
}
export function rngNum(n) {
  let s = Math.abs(Math.floor(n)) % 2147483646 + 1;
  return function () { s = (16807 * s) % 2147483647; return (s - 1) / 2147483646; };
}
export function distToSeg(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const l2 = dx * dx + dy * dy;
  let t = l2 > 0 ? ((px - ax) * dx + (py - ay) * dy) / l2 : 0;
  if (t < 0) t = 0; else if (t > 1) t = 1;
  const cx = ax + dx * t, cy = ay + dy * t;
  return { d: Math.hypot(px - cx, py - cy), x: cx, y: cy, t };
}
export function unitDir(pl) {
  let x = Number(pl && pl.dir && pl.dir.x), y = Number(pl && pl.dir && pl.dir.y);
  if (!Number.isFinite(x) || !Number.isFinite(y) || (x === 0 && y === 0)) {
    const a = Number(pl && pl.angle);
    if (Number.isFinite(a) && a !== 0) { x = Math.cos(a); y = Math.sin(a); } else { x = 1; y = 0; }
  }
  const l = Math.hypot(x, y) || 1;
  return { x: x / l, y: y / l };
}

// ---------------------------------------------------------------- themes (same palettes as round 13)

export const THEMES = {
  'theme-candy': {

    woodTop: '#4b2a16', woodMid: '#341a0c', woodBot: '#1e0d07', grainDark: '#0d0603', grainLight: '#8a5a2c',
    lamp: '#ffc884', lampA: 0.5, innerTop: '#5d1b1b', innerBot: '#2c0b0e', accent: '#d99a3a', accentStrong: '#7a4a12',
    glow: '#ffbe6c', rim: 'brass', wax: ['#f6e8cc', '#dcbc8e', '#8f6040'],
    flame: ['#ffe2a6', '#d97c2e', '#ffb660', '#c45c1e', '#f08a3a', '#a84014', '#fff5d2', '#ffc274']
  },
  'theme-bubblegum': {
    woodTop: '#66321f', woodMid: '#512619', woodBot: '#2c130c', grainDark: '#1d0a07', grainLight: '#c28070',
    lamp: '#ffb3c2', lampA: 0.36, innerTop: '#4a2418', innerBot: '#27100c', accent: '#ff8fbf', accentStrong: '#b51f68',
    glow: '#ffa6c2', rim: 'roseBrass', wax: ['#ffe6f2', '#ee9cc8', '#a04078'],
    flame: ['#ffd6e2', '#d8607e', '#ffa2be', '#c44668', '#f07c9e', '#a62e52', '#fff0f6', '#ffb8cc']
  },
  'theme-mint': {
    woodTop: '#5c4326', woodMid: '#49341d', woodBot: '#281a0c', grainDark: '#1a1107', grainLight: '#c2a878',
    lamp: '#b8f0dc', lampA: 0.34, innerTop: '#3d3320', innerBot: '#1f170c', accent: '#52d6b4', accentStrong: '#0b7a63',
    glow: '#a8f2d6', rim: 'gold', wax: ['#e6fff4', '#98dcc4', '#3f8672'],
    flame: ['#dcfff2', '#4fcaa8', '#a8f2d8', '#2fa888', '#6ee0be', '#187a62', '#f2fff8', '#c2ffe8']
  },
  'theme-sunset': {
    woodTop: '#70401c', woodMid: '#5c2f14', woodBot: '#331608', grainDark: '#200c04', grainLight: '#d99a58',
    lamp: '#ffa860', lampA: 0.44, innerTop: '#52301a', innerBot: '#2a1408', accent: '#ff9d5c', accentStrong: '#b8430c',
    glow: '#ffb26c', rim: 'copper', wax: ['#fff0d6', '#f2b47e', '#a85e30'],
    flame: ['#ffd896', '#d97a30', '#ffac64', '#c45a20', '#f48c42', '#a84416', '#fff4d4', '#ffc27c']
  },
  'theme-midnight': {
    woodTop: '#3a2a2a', woodMid: '#2c1e20', woodBot: '#150e10', grainDark: '#0c0708', grainLight: '#8c7c8c',
    lamp: '#a8b2ff', lampA: 0.34, innerTop: '#2c2026', innerBot: '#150e13', accent: '#a58bff', accentStrong: '#5536c9',
    glow: '#b4b8ff', rim: 'darkBronze', wax: ['#eae8ff', '#a29adc', '#514c8c'],
    flame: ['#dde2ff', '#7076da', '#aeb6ff', '#545abf', '#868eee', '#3c4094', '#f1f3ff', '#c4caff']
  },
  'gold-theme-royal': {
    woodTop: '#7d5018', woodMid: '#5c3810', woodBot: '#2a1806', grainDark: '#190c03', grainLight: '#ffd98a',
    lamp: '#ffe08a', lampA: 0.44, innerTop: '#6e4514', innerBot: '#2c1806', accent: '#ffd45c', accentStrong: '#a86a00',
    glow: '#ffe3a0', surface: 'gilded', rim: 'royalGold', wax: ['#ffeeb0', '#e7b64a', '#9a6516'],
    flame: ['#ffd066', '#d6802a', '#ffaa3c', '#c45a1c', '#f67a22', '#a63a12', '#fff4b6', '#ffba5a']
  },
  'gold-theme-ruby': {
    woodTop: '#6e1422', woodMid: '#490c17', woodBot: '#1e0509', grainDark: '#100204', grainLight: '#e0707e',
    lamp: '#ff7a86', lampA: 0.4, innerTop: '#5c1424', innerBot: '#22060b', accent: '#ff4d6a', accentStrong: '#a31030',
    glow: '#ff8f9c', surface: 'ruby', rim: 'roseBrass', wax: ['#ffdde4', '#e87a8c', '#972a3e'],
    flame: ['#ff9a92', '#d23a48', '#ff6676', '#b62438', '#e83c58', '#96102a', '#ffe6de', '#ff9a9a']
  },
  'gold-theme-emerald': {
    woodTop: '#156048', woodMid: '#0d4233', woodBot: '#051e17', grainDark: '#020f0b', grainLight: '#84e6c0',
    lamp: '#92f2c8', lampA: 0.4, innerTop: '#13523f', innerBot: '#06201a', accent: '#52e0aa', accentStrong: '#0b7a55',
    glow: '#92f6cc', surface: 'jade', rim: 'darkBronze', wax: ['#e2ffec', '#8ee2b4', '#2f7d5c'],
    flame: ['#a8ffd0', '#26b882', '#66f0b4', '#149468', '#3cd69a', '#0a7052', '#e6fff0', '#9cffc4']
  }
};

export const METALS = {
  brass: { hi: '#fff4c4', l: '#f0c862', m: '#bb8434', d: '#6b4316', e: '#382006' },
  copper: { hi: '#ffe0c2', l: '#ee9a5e', m: '#bc6129', d: '#74300f', e: '#371606' },
  iron: { hi: '#c8cdd2', l: '#8b949c', m: '#565e66', d: '#2a3036', e: '#111417' },
  steel: { hi: '#ffffff', l: '#cfdbe2', m: '#8a9da9', d: '#46545f', e: '#1f2930' },
  gold: { hi: '#fff8cf', l: '#ffdc6a', m: '#e8a622', d: '#8f530b', e: '#4c2a04' },
  licorice: { hi: '#9674aa', l: '#5c3c6c', m: '#33203c', d: '#1b0f22', e: '#0c0611' },
  royalGold: { hi: '#fffbe2', l: '#ffe27a', m: '#eeb32a', d: '#9a5d0a', e: '#4f2c03' },
  roseBrass: { hi: '#ffe6d8', l: '#f2ab90', m: '#c06f58', d: '#74382a', e: '#3a1912' },
  darkBronze: { hi: '#f8d69c', l: '#c08b4c', m: '#7a5128', d: '#3d2610', e: '#1a0e05' }
};

export const METALS_RGB = {};
(function () {
  for (const name in METALS) {
    const m = METALS[name], out = {};
    for (const k in m) out[k] = hex(m[k]) || [128, 128, 128];
    METALS_RGB[name] = out;
  }
})();

export const DEFAULTS = { dot: 'dot-lime', sweeper: 'sweeper-licorice', coin: 'coin-drop', theme: 'theme-candy', trail: 'trail-none' };
export const SWEEPER_KIND = { rope: 0, cane: 1, worm: 2, mint: 3, swirl: 4, taffy: 5, gold: 6 };
export const COIN_KIND = { drop: 0, lemon: 1, wrapped: 2, sprinkles: 3, cherry: 4 };
export const TRAIL_MODE = { none: 0, sparkle: 1, goo: 2, bubbles: 3, fizz: 4 };
export const DOT_DEFAULT = { m: [141, 255, 58], l: [230, 255, 194], d: [60, 154, 18], g: [196, 255, 107], chew: 1, gloss: 0.95, grain: 0.08 };
export const COIN_DEFAULT = { m: [255, 224, 102], l: [255, 255, 255], d: [255, 159, 28], g: [255, 246, 176] };
export const TRAIL_DEFAULT = { m: [255, 224, 102], l: [255, 255, 255], d: [255, 159, 28], g: [255, 246, 176] };
export const COIN_FALLBACK = [
  ['#ff9f1c', '#fff0a8', '#c25e00'], ['#ffe14a', '#fffbd1', '#c79a00'], ['#b06bff', '#f1dcff', '#5f2bb8'],
  ['#ff6fb5', '#fff6fb', '#a82a6b'], ['#e01b3f', '#ff9bb0', '#7d0a24']
];
export const TRAIL_FALLBACK = [
  ['#e8d9b0', '#ffffff', '#7a6a4a'], ['#ffe066', '#ffffff', '#ff9f1c'], ['#9cff4f', '#e9ffc4', '#3d8a1e'],
  ['#7fe9ff', '#e8fbff', '#2a8fc0'], ['#ff7ad9', '#fff0fa', '#a02b8a']
];

export function themeKnown(id) { return typeof id === 'string' && !!THEMES[id]; }

export function themePalette(id) {
  const e = THEMES[id] || THEMES['theme-candy'];
  const col = (v, fb) => hex(v) || fb;
  const fl = Array.isArray(e.flame) ? e.flame.map((c) => hex(c) || [255, 255, 255]) : null;
  const wx = Array.isArray(e.wax) ? e.wax.map((c) => hex(c) || [255, 255, 255]) : null;
  return {
    key: THEMES[id] ? id : 'theme-candy',
    woodTop: col(e.woodTop, [107, 63, 29]), woodMid: col(e.woodMid, [85, 48, 26]), woodBot: col(e.woodBot, [47, 24, 11]),
    grainDark: col(e.grainDark, [31, 13, 5]), grainLight: col(e.grainLight, [185, 128, 70]),
    lamp: col(e.lamp, [255, 210, 138]), lampA: Number(e.lampA) || 0.4,

    innerTop: col(e.innerTop, [78, 44, 21]), innerBot: col(e.innerBot, [40, 20, 10]),
    accent: col(e.accent, [255, 209, 102]), accentStrong: col(e.accentStrong, [168, 98, 0]),
    glow: col(e.glow, [255, 190, 112]),
    surface: e.surface || 'wood', premium: !!e.surface,
    metal: METALS_RGB[e.rim] || METALS_RGB.brass,
    wax: wx, flame: fl && fl.length === 8 ? { top: fl[0], topD: fl[1], mid: fl[2], midD: fl[3], deep: fl[4], deepD: fl[5], inn: fl[6], innD: fl[7] } : null
  };
}

// ---------------------------------------------------------------- grain tile (kills flat fills)

export let GRAIN_CV = null;
export function grainTile() {
  if (GRAIN_CV) return GRAIN_CV;
  try {
    if (typeof document === 'undefined' || !document.createElement) return null;
    const cv = document.createElement('canvas');
    cv.width = 128; cv.height = 128;
    const cx = cv.getContext('2d');
    if (!cx || typeof cx.createImageData !== 'function') return null;
    const img = cx.createImageData(128, 128);
    const d = img.data, rnd = rngNum(99173);
    for (let i = 0; i < 128 * 128; i++) {
      const v = rnd() * 2 - 1;              // -1..1
      const a = Math.abs(v);
      const light = v > 0;
      d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = light ? 255 : 0;
      d[i * 4 + 3] = Math.round(a * a * 46);
    }
    cx.putImageData(img, 0, 0);
    GRAIN_CV = cv;
    return cv;
  } catch (err) { return null; }
}
export function grainOverlay(c, x, y, w, h, alpha) {
  const tile = grainTile();
  if (!tile || typeof c.createPattern !== 'function') return;
  try {
    c.save();
    c.globalAlpha = alpha;
    c.globalCompositeOperation = 'source-atop';
    c.fillStyle = c.createPattern(tile, 'repeat');
    c.fillRect(x, y, w, h);
    c.restore();
  } catch (err) { try { c.restore(); } catch (e2) { /* ignore */ } }
}
// ---------------------------------------------------------------- offscreen sprite helpers

export function makeCanvas(w, h) {
  if (typeof document === 'undefined' || !document.createElement) return null;
  const cv = document.createElement('canvas');
  cv.width = Math.max(1, Math.round(w));
  cv.height = Math.max(1, Math.round(h));
  const cx = cv.getContext('2d');
  if (!cx) return null;
  cx.lineJoin = 'round';
  cx.lineCap = 'butt';
  return { cv: cv, cx: cx };
}

export function makeGlow(rgb) {
  const s = makeCanvas(128, 128);
  if (!s) return null;
  const c = s.cx;
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, rgba(rgb, 0.95));
  g.addColorStop(0.25, rgba(rgb, 0.5));
  g.addColorStop(0.55, rgba(rgb, 0.16));
  g.addColorStop(1, rgba(rgb, 0));
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
  return s.cv;
}

// ---------------------------------------------------------------- velvet tray lining


// ---------------------------------------------------------------- round wooden tray (rim, wall, brass inlay)


// ---------------------------------------------------------------- candle in its brass holder


// ---------------------------------------------------------------- gummy body sprite (box +-9.6)


// ---------------------------------------------------------------- coins

// Default coin: glossy amber gummy-gold with translucency, inner glow, an embossed crown and a
// specular glint. Drawn in a 128 unit space (x2 = 256 px), coin radius 50 around (64, 64).

// Cosmetic coin shapes (lemon, wrapped, sprinkles, cherry). Painted gummy candy in the item colours.
export function paintCandyCoin(kind, look) {
  const s = makeCanvas(256, 256);
  if (!s) return null;
  const o = s.cx;
  o.scale(2, 2);
  o.save();
  o.translate(64, 64); o.scale(50 / 44, 50 / 44); o.translate(-64, -64);
  const m = look.m, l = look.l, d = look.d;
  const white = (x, y, r, al) => { o.fillStyle = 'rgba(255,255,255,' + al + ')'; o.beginPath(); o.arc(x, y, r, 0, TAU); o.fill(); };
  const ell = (x, y, r, al, rot) => { o.save(); o.translate(x, y); if (rot) o.rotate(rot); o.scale(1, al / r); o.beginPath(); o.arc(0, 0, r, 0, TAU); o.fill(); o.restore(); };
  const rad = (x, y, a) => {
    const g = o.createRadialGradient(x, y, 3, 64, 68, a);
    g.addColorStop(0, rgba(whitec(l, 0.8), 1)); g.addColorStop(0.17, rgba(l, 1)); g.addColorStop(0.46, rgba(m, 1)); g.addColorStop(0.84, rgba(mulc(m, 0.9), 1)); g.addColorStop(1, rgba(d, 1));
    return g;
  };
  const edge = () => rgba(mixc(d, m, 0.18), 0.95);
  const cast = (cx, cy, rd) => {
    const g = o.createRadialGradient(cx + 2, cy + 2.4, rd * 0.2, cx + 3.2, cy + 3.8, rd * 1.12);
    g.addColorStop(0, 'rgba(10,5,2,0.44)'); g.addColorStop(0.62, 'rgba(10,5,2,0.2)'); g.addColorStop(1, 'rgba(10,5,2,0)');
    o.fillStyle = g; o.beginPath(); o.arc(cx + 3.2, cy + 3.8, rd * 1.12, 0, TAU); o.fill();
  };
  if (kind === 1) {
    // candied lemon slice
    cast(64, 64, 46);
    o.fillStyle = rad(50, 48, 56); o.beginPath(); o.arc(64, 64, 42, 0, TAU); o.fill();
    o.lineWidth = 4.2; o.strokeStyle = edge(); o.beginPath(); o.arc(64, 64, 42, 0, TAU); o.stroke();
    o.lineWidth = 2.0; o.strokeStyle = rgba(whitec(l, 0.5), 0.6); o.beginPath(); o.arc(64, 64, 39.4, -2.5, -1.6); o.stroke();
    o.lineWidth = 4.6; o.strokeStyle = rgba(whitec(l, 0.6), 1); o.beginPath(); o.arc(64, 64, 32, 0, TAU); o.stroke();
    o.strokeStyle = rgba(whitec(l, 0.15), 1); o.lineWidth = 3;
    for (let t = 0; t < 8; t++) {
      const e = t * Math.PI / 4 + 0.2;
      o.beginPath(); o.moveTo(64 + 8 * Math.cos(e), 64 + 8 * Math.sin(e)); o.lineTo(64 + 28 * Math.cos(e), 64 + 28 * Math.sin(e)); o.stroke();
    }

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

// ---------------------------------------------------------------- dark walnut table (screen space, CSS px)

