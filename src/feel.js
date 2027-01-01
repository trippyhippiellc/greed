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

import { getItem as getCosmetic } from './cosmetics.js';
import { PLAYER_R, COIN_R, HAZARD_HIT_R, COIN_PICKUP_R } from './core.js';
import { createAudio as createAudioEngine, audioLink, fuseTickInterval } from './audio.js';

export function createAudio() {
  audioBridge = createAudioEngine();
  return audioBridge;
}
let audioBridge = null;
function fireSound(name, data) {
  if (!audioBridge || typeof audioBridge.play !== 'function') return;
  try { audioBridge.play(name, data); } catch (err) { /* sound must never stop play */ }
}

const TAU = Math.PI * 2;
const ARENA = 100;
const PLAYER = Math.max(4, Number(PLAYER_R) || 4);
const COIN = Math.max(4, Number(COIN_R) || 4);
const HIT_R = Math.max(1e-3, Number(HAZARD_HIT_R));      // bar half thickness (hit test radius)
const PICK_R = Math.max(4, Number(COIN_PICKUP_R) || 7.5);
const BAR_H = 2 * HIT_R;                                  // bar thickness = exactly 2 * HAZARD_HIT_R
const DOT_R = 1.5 * PLAYER;                               // gummy body radius in world units (x dotScale)
const COIN_SZ = Math.max(11, Math.min((PICK_R - 0.3) / 0.4625, 3.9 * COIN)); // coin sprite box, world units
const COIN_VIS = COIN_SZ * 0.40625;                       // visible coin face radius (world units)
const FONT = '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif';
const CANDLE = { x: 66, y: -110, hw: 4.7, h: 19.5 };
const SPILL_SRC = { x: 62, y: 92 };
const PILE_ROWS = [7, 9, 11, 12, 12, 9, 4];
const PILE_START = [];
(function () { let s = 0; for (let i = 0; i < PILE_ROWS.length; i++) { PILE_START.push(s); s += PILE_ROWS[i]; } })();
const PILE_MAX = 64;
const MAX_PARTS = 280;
const BANK_BEAT = 0.46;

// ---------------------------------------------------------------- small helpers

function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerp(a, b, k) { return a + (b - a) * k; }
function rand(a, b) { return a + Math.random() * (b - a); }
function rgba(c, a) {
  const al = Math.max(0, Math.min(1, a));
  return 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + (Math.round(al * 1000) / 1000) + ')';
}
function mixc(a, b, k) {
  return [Math.round(a[0] + (b[0] - a[0]) * k), Math.round(a[1] + (b[1] - a[1]) * k), Math.round(a[2] + (b[2] - a[2]) * k)];
}
function mulc(a, k) {
  return [Math.min(255, Math.round(a[0] * k)), Math.min(255, Math.round(a[1] * k)), Math.min(255, Math.round(a[2] * k))];
}
function whitec(a, k) { return mixc(a, [255, 255, 255], k); }
function greyc(a, k, m) {
  const lum = 0.3 * a[0] + 0.59 * a[1] + 0.11 * a[2];
  return mulc(mixc(a, [lum, lum, lum], k), m);
}
function hex(s) {
  if (typeof s !== 'string') return null;
  const m = /^#([0-9a-f]{6})$/i.exec(s.trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function toHex(c) {
  let s = '#';
  for (let i = 0; i < 3; i++) s += clamp(Math.round(c[i]), 0, 255).toString(16).padStart(2, '0');
  return s;
}
function rgb2hsl(c) {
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
function hsl2rgb(h, s, l) {
  h = ((h % 1) + 1) % 1;
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = (t) => {
    t = ((t % 1) + 1) % 1;
    return t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
  };
  return [Math.round(255 * f(h + 1 / 3)), Math.round(255 * f(h)), Math.round(255 * f(h - 1 / 3))];
}
function easeOutBack(t) {
  const s = 1.70158;
  return 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);
}
function roundRectPath(c, x, y, w, h, r) {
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
function rngText(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  let s = ((h >>> 0) % 2147483646) + 1;
  return function () { s = (16807 * s) % 2147483647; return (s - 1) / 2147483646; };
}
function rngNum(n) {
  let s = Math.abs(Math.floor(n)) % 2147483646 + 1;
  return function () { s = (16807 * s) % 2147483647; return (s - 1) / 2147483646; };
}
function distToSeg(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const l2 = dx * dx + dy * dy;
  let t = l2 > 0 ? ((px - ax) * dx + (py - ay) * dy) / l2 : 0;
  if (t < 0) t = 0; else if (t > 1) t = 1;
  const cx = ax + dx * t, cy = ay + dy * t;
  return { d: Math.hypot(px - cx, py - cy), x: cx, y: cy, t };
}
function unitDir(pl) {
  let x = Number(pl && pl.dir && pl.dir.x), y = Number(pl && pl.dir && pl.dir.y);
  if (!Number.isFinite(x) || !Number.isFinite(y) || (x === 0 && y === 0)) {
    const a = Number(pl && pl.angle);
    if (Number.isFinite(a) && a !== 0) { x = Math.cos(a); y = Math.sin(a); } else { x = 1; y = 0; }
  }
  const l = Math.hypot(x, y) || 1;
  return { x: x / l, y: y / l };
}

// ---------------------------------------------------------------- themes (same palettes as round 13)

const THEMES = {
  'theme-candy': {

    woodTop: '#6b3f1d', woodMid: '#55301a', woodBot: '#2f180b', grainDark: '#1f0d05', grainLight: '#b98046',
    lamp: '#ffd28a', lampA: 0.42, innerTop: '#4e2c15', innerBot: '#28140a', accent: '#ffd166', accentStrong: '#a86200',
    glow: '#ffd08c', rim: 'brass', wax: ['#fff0e2', '#f0b8b4', '#a85e6a'],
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
    flame: ['#ffd896', '#d97a30', '#ffac64', '#c45a20', '#f48c42', '#a84416', '#fff4d4', '#ffc274']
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

const METALS = {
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

const METALS_RGB = {};
(function () {
  for (const name in METALS) {
    const m = METALS[name], out = {};
    for (const k in m) out[k] = hex(m[k]) || [128, 128, 128];
    METALS_RGB[name] = out;
  }
})();

const DEFAULTS = { dot: 'dot-lime', sweeper: 'sweeper-licorice', coin: 'coin-drop', theme: 'theme-candy', trail: 'trail-none' };
const SWEEPER_KIND = { rope: 0, cane: 1, worm: 2, mint: 3, swirl: 4, taffy: 5, gold: 6 };
const COIN_KIND = { drop: 0, lemon: 1, wrapped: 2, sprinkles: 3, cherry: 4 };
const TRAIL_MODE = { none: 0, sparkle: 1, goo: 2, bubbles: 3, fizz: 4 };
const DOT_DEFAULT = { m: [141, 255, 58], l: [230, 255, 194], d: [60, 154, 18], g: [196, 255, 107], chew: 1, gloss: 0.95, grain: 0.08 };
const COIN_DEFAULT = { m: [255, 224, 102], l: [255, 255, 255], d: [255, 159, 28], g: [255, 246, 176] };
const TRAIL_DEFAULT = { m: [255, 224, 102], l: [255, 255, 255], d: [255, 159, 28], g: [255, 246, 176] };
const COIN_FALLBACK = [
  ['#ff9f1c', '#fff0a8', '#c25e00'], ['#ffe14a', '#fffbd1', '#c79a00'], ['#b06bff', '#f1dcff', '#5f2bb8'],
  ['#ff6fb5', '#fff6fb', '#a82a6b'], ['#e01b3f', '#ff9bb0', '#7d0a24']
];
const TRAIL_FALLBACK = [
  ['#e8d9b0', '#ffffff', '#7a6a4a'], ['#ffe066', '#ffffff', '#ff9f1c'], ['#9cff4f', '#e9ffc4', '#3d8a1e'],
  ['#7fe9ff', '#e8fbff', '#2a8fc0'], ['#ff7ad9', '#fff0fa', '#a02b8a']
];

function themeKnown(id) { return typeof id === 'string' && !!THEMES[id]; }

function themePalette(id) {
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

let GRAIN_CV = null;
function grainTile() {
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
function grainOverlay(c, x, y, w, h, alpha) {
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

function makeCanvas(w, h) {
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

function makeGlow(rgb) {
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

function paintFloor(c, P) {
  const rnd = rngText(P.key + '|lining14');
  const surf = P.surface || 'wood';
  const dark = P.grainDark, light = P.grainLight;
  const fTop = greyc(P.innerTop, 0.56, 0.72), fBot = greyc(P.innerBot, 0.56, 0.6);
  c.save();
  c.beginPath(); c.arc(0, 0, 100.2, 0, TAU); c.clip();
  // deep velvet base, lit from the top-left
  let g = c.createLinearGradient(-64, -76, 60, 94);
  g.addColorStop(0, rgba(mixc(fTop, P.lamp, 0.15 + 0.1 * P.lampA / 0.42), 1));
  g.addColorStop(0.34, rgba(fTop, 1));
  g.addColorStop(0.72, rgba(fBot, 1));
  g.addColorStop(1, rgba(mulc(fBot, 0.6), 1));
  c.fillStyle = g; c.fillRect(-102, -102, 204, 204);
  // painted mottling: velvet crush marks, light and dark pools
  for (let k = 0; k < 30; k++) {
    const x = -88 + rnd() * 176, y = -88 + rnd() * 176, rd = 7 + rnd() * 17, lit = rnd() < 0.45;
    const gg = c.createRadialGradient(x, y, 0, x, y, rd);
    gg.addColorStop(0, lit ? rgba(mixc(fTop, light, 0.5), 0.05 + 0.05 * rnd()) : rgba([0, 0, 0], 0.06 + 0.08 * rnd()));
    gg.addColorStop(1, lit ? rgba(fTop, 0) : rgba([0, 0, 0], 0));
    c.fillStyle = gg; c.fillRect(x - rd, y - rd, rd * 2, rd * 2);
  }
  // velvet nap: fine short fibres
  for (let k = 0; k < 210; k++) {
    const x = -95 + rnd() * 190, y = -95 + rnd() * 190, a = rnd() * TAU, len = 1.4 + rnd() * 4.2, lit = rnd() < 0.46;
    c.strokeStyle = lit ? rgba(mixc(fTop, light, 0.5), 0.035 + 0.055 * rnd()) : rgba([0, 0, 0], 0.045 + 0.08 * rnd());
    c.lineWidth = 0.32 + 0.3 * rnd(); c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); c.stroke();
  }
  for (let k = 0; k < 260; k++) {
    const x = -95 + rnd() * 190, y = -95 + rnd() * 190;
    c.fillStyle = rnd() < 0.5 ? rgba(mixc(fTop, light, 0.6), 0.035 + 0.045 * rnd()) : rgba([0, 0, 0], 0.05 + 0.07 * rnd());
    c.beginPath(); c.arc(x, y, 0.3 + 0.5 * rnd(), 0, TAU); c.fill();
  }
  // premium linings keep their material
  if (surf === 'gilded') {
    for (let k = 0; k < 100; k++) {
      const gx = -94 + rnd() * 188, gy = -94 + rnd() * 188;
      c.fillStyle = rgba([255, 226, 140], 0.2 + 0.42 * rnd()); c.beginPath(); c.arc(gx, gy, 0.32 + 0.5 * rnd(), 0, TAU); c.fill();
    }
    g = c.createLinearGradient(-74, -84, 48, 78);
    g.addColorStop(0, rgba(light, 0.16)); g.addColorStop(0.42, rgba(light, 0.04)); g.addColorStop(1, rgba(light, 0));
    c.fillStyle = g; c.fillRect(-102, -102, 204, 204);
  } else if (surf === 'ruby') {
    for (let k = 0; k < 200; k++) {
      const gx = -95 + rnd() * 190, gy = -93 + rnd() * 186, gl = 3.4 + rnd() * 8;
      c.strokeStyle = rnd() < 0.5 ? rgba([255, 150, 164], 0.04 + 0.06 * rnd()) : rgba(dark, 0.08 + 0.1 * rnd());
      c.lineWidth = 0.45 + 0.5 * rnd(); c.lineCap = 'round';
      c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + (rnd() - 0.5) * 1.4, gy + gl); c.stroke();
    }
    g = c.createLinearGradient(-76, -84, 48, 78);
    g.addColorStop(0, rgba(P.lamp, 0.17)); g.addColorStop(0.4, rgba(P.lamp, 0.05)); g.addColorStop(0.74, rgba(P.lamp, 0.01)); g.addColorStop(1, rgba(dark, 0.24));
    c.fillStyle = g; c.fillRect(-102, -102, 204, 204);
  } else if (surf === 'jade') {
    g = c.createLinearGradient(-90, -74, 72, 68);
    g.addColorStop(0, 'rgba(214,255,236,0.14)'); g.addColorStop(0.28, 'rgba(214,255,236,0.02)');
    g.addColorStop(0.5, 'rgba(214,255,236,0.09)'); g.addColorStop(0.66, 'rgba(214,255,236,0)');
    g.addColorStop(1, 'rgba(2,20,14,0.34)');
    c.fillStyle = g; c.fillRect(-102, -102, 204, 204);
    for (let k = 0; k < 7; k++) {
      const oy = -82 + k * 25 + rnd() * 9;

      c.strokeStyle = rgba([200, 255, 230], 0.05 + 0.07 * rnd()); c.lineWidth = 1.6 + rnd() * 2.8; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-88, oy + 10); c.bezierCurveTo(-40, oy - 6, 30, oy + 8, 88, oy - 8); c.stroke();
    }
  }
  // soft cloth sheen: light top-left, shade bottom-right
  g = c.createLinearGradient(-86, -90, 74, 84);
  g.addColorStop(0, rgba(whitec(P.lamp, 0.45), 0.09 * (0.6 + P.lampA)));
  g.addColorStop(0.4, rgba(P.lamp, 0.025)); g.addColorStop(0.66, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.24)');
  c.fillStyle = g; c.fillRect(-102, -102, 204, 204);
  // lamp pool from the top-left, kept low so the lining stays dark
  g = c.createRadialGradient(-42, -54, 2, -38, -48, 128);
  g.addColorStop(0, rgba(P.lamp, 0.56 * P.lampA)); g.addColorStop(0.42, rgba(P.lamp, 0.13 * P.lampA)); g.addColorStop(1, rgba(P.lamp, 0));
  c.fillStyle = g; c.fillRect(-102, -102, 204, 204);
  // candle spill from the top-right
  g = c.createRadialGradient(60, -84, 0, 54, -76, 54);
  g.addColorStop(0, rgba(P.glow, 0.22 * (0.55 + P.lampA))); g.addColorStop(0.5, rgba(P.glow, 0.08 * (0.55 + P.lampA))); g.addColorStop(1, rgba(P.glow, 0));
  c.fillStyle = g; c.fillRect(-102, -102, 204, 204);
  // ambient shade where the lining meets the wall
  g = c.createRadialGradient(-10, -12, 60, 0, 0, 100.4);
  g.addColorStop(0, 'rgba(6,3,2,0)'); g.addColorStop(0.64, 'rgba(6,3,2,0.10)'); g.addColorStop(0.84, 'rgba(5,3,1,0.28)');
  g.addColorStop(0.95, 'rgba(4,2,1,0.46)'); g.addColorStop(1, 'rgba(3,2,1,0.64)');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, 100.4, 0, TAU); c.fill();
  c.restore();
  grainOverlay(c, -100, -100, 200, 200, 0.48);
}

// ---------------------------------------------------------------- round wooden tray (rim, wall, brass inlay)

function paintTray(c, P) {
  const metal = P.metal || METALS_RGB.brass;
  const wTop = P.woodTop, wMid = P.woodMid, wBot = P.woodBot, gL = P.grainLight, gD = P.grainDark;
  const rimHi = mixc(wTop, gL, 0.55), rimLit = mixc(wMid, wTop, 0.62), rimMid = mixc(wMid, wBot, 0.16);
  const rimDark = mixc(wBot, gD, 0.25), rimEdge = mulc(mixc(wBot, gD, 0.5), 0.58);
  const hi = mixc([255, 248, 236], P.lamp, 0.32);
  const RO = 106.6, RT = 101.0, RW = 98.2;
  const RI = 104.72, IW = 1.05;
  const rnd = rngText(P.key + '|rim14');
  c.save();
  // ---- velvet shadow inside the bowl: the rim casts a deep soft shade on the lining ----
  c.save(); c.beginPath(); c.arc(0, 0, RW + 0.2, 0, TAU); c.clip();
  let g = c.createRadialGradient(-10, -12, 62, 0, 0, RW + 0.4);
  g.addColorStop(0, 'rgba(5,3,1,0)'); g.addColorStop(0.66, 'rgba(5,3,1,0.08)'); g.addColorStop(0.86, 'rgba(4,2,1,0.28)'); g.addColorStop(1, 'rgba(3,2,1,0.52)');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, RW + 0.4, 0, TAU); c.fill();
  // wide soft cast shadow from the upper-left wall, falling inwards across the velvet
  c.lineCap = 'round';
  for (let k = 0; k < 3; k++) {
    c.strokeStyle = 'rgba(4,2,1,' + (0.16 - k * 0.04).toFixed(3) + ')';
    c.lineWidth = 9 - k * 2.4;
    c.beginPath(); c.arc(0, 0, 92.5 + k * 1.8, 2.35, 5.35); c.stroke();
  }
  // faint warm bounce from the candle on the top-right lining edge
  c.strokeStyle = rgba(P.glow, 0.16 * (0.55 + P.lampA)); c.lineWidth = 5.5;
  c.beginPath(); c.arc(0, 0, 94.2, -1.62, -0.5); c.stroke();
  c.lineCap = 'butt';
  c.restore();
  // ---- inner wall (r 98.2 .. 101.0): a dark band that gives the tray depth ----
  g = c.createLinearGradient(-64, -68, 64, 68);
  g.addColorStop(0, rgba(mulc(rimDark, 0.56), 1)); g.addColorStop(0.3, rgba(mulc(rimDark, 0.74), 1));
  g.addColorStop(0.56, rgba(mulc(rimDark, 0.9), 1)); g.addColorStop(0.82, rgba(mixc(rimDark, wTop, 0.22), 1));
  g.addColorStop(1, rgba(mixc(rimDark, wTop, 0.34), 1));
  c.strokeStyle = g; c.lineWidth = RT - RW + 0.3;
  c.beginPath(); c.arc(0, 0, (RT + RW) / 2, 0, TAU); c.stroke();
  c.lineCap = 'round';
  c.strokeStyle = rgba(mixc(rimMid, wTop, 0.3), 0.46); c.lineWidth = 1.5;
  c.beginPath(); c.arc(0, 0, RW + 1.0, 0.34, 1.5); c.stroke();
  c.strokeStyle = 'rgba(4,2,1,0.44)'; c.lineWidth = 1.6;
  c.beginPath(); c.arc(0, 0, RW + 1.0, -2.9, -1.45); c.stroke();
  c.lineCap = 'butt';
  c.strokeStyle = 'rgba(4,2,1,0.74)'; c.lineWidth = 1.1;
  c.beginPath(); c.arc(0, 0, RW + 0.05, 0, TAU); c.stroke();
  // ---- rim top (r 101.0 .. 106.6): turned wood, lit from the top-left ----
  g = c.createLinearGradient(-66, -70, 70, 72);
  g.addColorStop(0, rgba(mixc(rimHi, hi, 0.22), 1));
  g.addColorStop(0.18, rgba(rimHi, 1));
  g.addColorStop(0.42, rgba(rimLit, 1));
  g.addColorStop(0.64, rgba(rimMid, 1));
  g.addColorStop(0.84, rgba(mixc(rimMid, rimDark, 0.62), 1));
  g.addColorStop(1, rgba(mixc(rimMid, rimDark, 0.3), 1));
  c.strokeStyle = g; c.lineWidth = RO - RT;
  c.beginPath(); c.arc(0, 0, (RO + RT) / 2, 0, TAU); c.stroke();
  // painted wood grain around the rim: long curved streaks, some dark, some warm light.
  // The inner wood band (101.0 .. 104.2) is wide so the rim clearly reads as turned wood,
  // while the brushed brass inlay sits as a narrow bright band closer to the outer lip.
  c.lineCap = 'round';
  for (let k = 0; k < 70; k++) {
    const inner = k % 2 === 0;
    const rr = inner ? 101.65 + rnd() * 2.3 : 105.42 + rnd() * 0.72;
    const a0 = rnd() * TAU, len = 0.22 + rnd() * 1.75, lit = rnd() < 0.42;
    c.strokeStyle = lit ? rgba(mixc(gL, hi, 0.18), 0.13 + 0.17 * rnd()) : rgba(gD, 0.17 + 0.25 * rnd());
    c.lineWidth = 0.3 + 0.5 * rnd();
    c.beginPath(); c.arc(0, 0, rr, a0, a0 + len); c.stroke();
  }
  // broad tone wisps in the wood so the bands are not one flat colour
  for (let k = 0; k < 12; k++) {
    const rr = 101.5 + rnd() * 2.5, a0 = rnd() * TAU, len = 0.4 + rnd() * 1.1;
    c.strokeStyle = rnd() < 0.5 ? rgba(mixc(wTop, gL, 0.7), 0.12) : rgba(mulc(wBot, 0.7), 0.14);
    c.lineWidth = 0.55 + 0.45 * rnd();
    c.beginPath(); c.arc(0, 0, rr, a0, a0 + len); c.stroke();
  }
  // cathedral swirls: pairs of close arcs
  for (let k = 0; k < 8; k++) {
    const rr = 101.9 + rnd() * 2.0, a0 = rnd() * TAU, len = 0.3 + rnd() * 0.55;
    c.strokeStyle = rgba(gD, 0.3); c.lineWidth = 0.32;
    c.beginPath(); c.arc(0, 0, rr, a0, a0 + len); c.stroke();
    c.strokeStyle = rgba(mixc(gL, hi, 0.25), 0.26); c.lineWidth = 0.28;
    c.beginPath(); c.arc(0, 0, rr + 0.34, a0 + 0.05, a0 + len + 0.04); c.stroke();
  }
  // turned profile grooves (lathe rings): dark line with a light lip

  for (const gr of [102.0, 105.95]) {
    c.strokeStyle = 'rgba(8,4,2,0.36)'; c.lineWidth = 0.32;
    c.beginPath(); c.arc(0, 0, gr, 0, TAU); c.stroke();
    c.strokeStyle = rgba(hi, 0.2); c.lineWidth = 0.26;
    c.beginPath(); c.arc(0, 0, gr - 0.32, -2.95, -1.25); c.stroke();
    c.strokeStyle = 'rgba(8,4,2,0.28)'; c.lineWidth = 0.28;
    c.beginPath(); c.arc(0, 0, gr - 0.32, 0.2, 1.4); c.stroke();
  }
  // ---- brass inlay on the rim top (r 104.2 .. 105.25), in the theme's metal ----
  g = c.createLinearGradient(-60, -64, 62, 66);
  g.addColorStop(0, rgba(metal.hi, 1)); g.addColorStop(0.2, rgba(metal.l, 1)); g.addColorStop(0.46, rgba(metal.m, 1));
  g.addColorStop(0.74, rgba(metal.d, 1)); g.addColorStop(1, rgba(mixc(metal.d, metal.m, 0.35), 1));
  c.strokeStyle = g; c.lineWidth = IW;
  c.beginPath(); c.arc(0, 0, RI, 0, TAU); c.stroke();
  // brushed metal: many fine concentric streaks inside the band
  for (let k = 0; k < 54; k++) {
    const rr = RI - IW / 2 + 0.14 + rnd() * (IW - 0.28), a0 = rnd() * TAU, len = 0.3 + rnd() * 1.3, lit = rnd() < 0.52;
    c.strokeStyle = lit ? rgba(whitec(metal.hi, 0.25), 0.1 + 0.26 * rnd()) : rgba(metal.e, 0.1 + 0.24 * rnd());
    c.lineWidth = 0.09 + 0.11 * rnd();
    c.beginPath(); c.arc(0, 0, rr, a0, a0 + len); c.stroke();
  }
  // hot specular reflection on the upper-left of the inlay, soft bounce on the lower-right
  c.strokeStyle = rgba(whitec(metal.hi, 0.6), 0.95); c.lineWidth = 0.62;
  c.beginPath(); c.arc(0, 0, RI + 0.08, -2.76, -1.34); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.92)'; c.lineWidth = 0.28;
  c.beginPath(); c.arc(0, 0, RI + 0.12, -2.56, -1.74); c.stroke();
  c.strokeStyle = rgba(metal.hi, 0.5); c.lineWidth = 0.34;
  c.beginPath(); c.arc(0, 0, RI - 0.36, -2.5, -1.62); c.stroke();
  c.strokeStyle = rgba(metal.l, 0.4); c.lineWidth = 0.36;
  c.beginPath(); c.arc(0, 0, RI - 0.05, 0.34, 1.28); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.95)';
  c.beginPath(); c.arc(Math.cos(-2.3) * RI, Math.sin(-2.3) * RI, 0.34, 0, TAU); c.fill();
  c.fillStyle = rgba(whitec(metal.hi, 0.5), 0.8);
  c.beginPath(); c.arc(Math.cos(0.78) * RI, Math.sin(0.78) * RI, 0.2, 0, TAU); c.fill();
  // dark seat grooves either side of the inlay + a thin light lip
  c.strokeStyle = 'rgba(6,3,2,0.62)'; c.lineWidth = 0.34;
  c.beginPath(); c.arc(0, 0, RI - IW / 2 - 0.12, 0, TAU); c.stroke();
  c.beginPath(); c.arc(0, 0, RI + IW / 2 + 0.12, 0, TAU); c.stroke();
  c.strokeStyle = rgba(hi, 0.32); c.lineWidth = 0.22;
  c.beginPath(); c.arc(0, 0, RI + IW / 2 + 0.36, -2.8, -1.4); c.stroke();
  // ---- rim top bevels: light upper-left, shade lower-right ----
  c.lineCap = 'round';
  c.strokeStyle = rgba(mixc(hi, wTop, 0.35), 0.5); c.lineWidth = 0.6;
  c.beginPath(); c.arc(0, 0, RO - 0.55, -2.96, -1.28); c.stroke();
  c.strokeStyle = rgba(mixc(hi, wTop, 0.3), 0.48); c.lineWidth = 0.55;
  c.beginPath(); c.arc(0, 0, RT + 0.52, -2.86, -1.5); c.stroke();
  c.strokeStyle = 'rgba(6,3,2,0.44)'; c.lineWidth = 1.35;
  c.beginPath(); c.arc(0, 0, RO - 0.5, 0.2, 1.46); c.stroke();
  c.strokeStyle = 'rgba(6,3,2,0.52)'; c.lineWidth = 0.95;
  c.beginPath(); c.arc(0, 0, RT + 0.46, 0.16, 1.5); c.stroke();
  // one soft highlight on the upper-left of the wooden rim top (on the wood, not the metal)
  c.strokeStyle = rgba(hi, 0.15); c.lineWidth = 1.9;
  c.beginPath(); c.arc(0, 0, 103.05, -2.86, -1.5); c.stroke();
  c.strokeStyle = rgba(hi, 0.38); c.lineWidth = 0.62;
  c.beginPath(); c.arc(0, 0, 103.1, -2.72, -1.66); c.stroke();
  // one soft shadow on the lower-right of the rim top
  c.strokeStyle = 'rgba(6,3,2,0.22)'; c.lineWidth = 2.0;
  c.beginPath(); c.arc(0, 0, 102.35, 0.3, 1.44); c.stroke();
  c.strokeStyle = 'rgba(6,3,2,0.32)'; c.lineWidth = 1.1;
  c.beginPath(); c.arc(0, 0, 102.3, 0.42, 1.34); c.stroke();
  c.strokeStyle = 'rgba(6,3,2,0.26)'; c.lineWidth = 1.5;
  c.beginPath(); c.arc(0, 0, 105.75, 0.34, 1.42); c.stroke();
  c.lineCap = 'butt';
  // dark inner edge line where the rim top meets the inner wall
  c.strokeStyle = 'rgba(6,3,2,0.5)'; c.lineWidth = 0.6;
  c.beginPath(); c.arc(0, 0, RT + 0.05, 0, TAU); c.stroke();
  // ---- outer contour: crisp dark edge so the tray reads as solid wood on the planks ----
  c.strokeStyle = rgba(rimEdge, 0.94); c.lineWidth = 1.15;
  c.beginPath(); c.arc(0, 0, RO - 0.12, 0, TAU); c.stroke();
  c.lineCap = 'round';
  c.strokeStyle = rgba(mixc(rimDark, rimMid, 0.5), 0.96); c.lineWidth = 1.35;
  c.beginPath(); c.arc(0, 0, RO + 0.46, 0.16, 1.5); c.stroke();
  c.strokeStyle = rgba(rimMid, 0.68); c.lineWidth = 0.55;
  c.beginPath(); c.arc(0, 0, RO + 0.96, 0.34, 1.36); c.stroke();
  c.lineCap = 'butt';
  c.restore();
  grainOverlay(c, -110, -110, 220, 220, 0.55);
}

// ---------------------------------------------------------------- candle in its brass holder

function paintCandle(c, P) {
  const wax = P.wax, br = P.metal || METALS_RGB.brass;
  const wc = wax ? [toHex(wax[0]), toHex(mixc(wax[0], wax[1], 0.5)), toHex(wax[1]), toHex(mixc(wax[1], wax[2], 0.5)), toHex(wax[2]), toHex(mulc(wax[2], 0.84))] : null;
  const dc = wax ? [toHex(mixc(wax[0], [255, 255, 255], 0.4)), toHex(mixc(wax[0], wax[1], 0.55)), toHex(mixc(wax[1], wax[2], 0.4))] : null;
  const bc = wax ? [toHex(mixc(wax[0], [255, 255, 255], 0.55)), toHex(mixc(wax[0], wax[1], 0.5)), toHex(wax[2])] : null;
  const tc = wax ? [toHex(wax[0]), toHex(mixc(wax[0], wax[1], 0.45)), toHex(wax[1]), toHex(mixc(wax[1], wax[2], 0.35))] : null;
  const cx = CANDLE.x, hw = CANDLE.hw, base = CANDLE.y, top = base - CANDLE.h, yb = base - 5.1, foot = 6.9;
  // cast shadow down-right and a tight contact shadow under the foot
  let g = c.createRadialGradient(cx + 2.9, base + 1.3, 0.6, cx + 2.9, base + 1.3, 15.5);
  g.addColorStop(0, 'rgba(4,2,1,0.56)'); g.addColorStop(0.5, 'rgba(4,2,1,0.32)'); g.addColorStop(1, 'rgba(4,2,1,0)');
  c.save(); c.translate(cx + 2.9, base + 1.3); c.scale(1, 0.32); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 15.5, 0, TAU); c.fill(); c.restore();
  g = c.createRadialGradient(cx + 0.2, base + 0.5, 0.8, cx + 0.2, base + 0.5, 8.6);
  g.addColorStop(0, 'rgba(3,2,1,0.9)'); g.addColorStop(0.6, 'rgba(3,2,1,0.62)'); g.addColorStop(1, 'rgba(3,2,1,0)');
  c.save(); c.translate(cx + 0.2, base + 0.5); c.scale(1, 0.36); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 8.6, 0, TAU); c.fill(); c.restore();
  // turned foot plate
  g = c.createLinearGradient(cx - foot, 0, cx + foot, 0);

  g.addColorStop(0, rgba(br.e, 1)); g.addColorStop(0.16, rgba(br.d, 1)); g.addColorStop(0.38, rgba(br.m, 1)); g.addColorStop(0.52, rgba(br.l, 1));
  g.addColorStop(0.72, rgba(br.m, 1)); g.addColorStop(0.92, rgba(br.d, 1)); g.addColorStop(1, rgba(br.e, 1));
  c.fillStyle = g;
  c.beginPath(); c.ellipse(cx, base + 0.5, foot, 2.3, 0, 0, TAU); c.fill();
  c.fillRect(cx - foot, base - 1.0, foot * 2, 1.5);
  c.beginPath(); c.ellipse(cx, base - 1.0, foot, 2.3, 0, 0, TAU); c.fill();
  g = c.createLinearGradient(cx - foot, 0, cx + foot, 0);
  g.addColorStop(0, rgba(br.m, 1)); g.addColorStop(0.18, rgba(br.l, 1)); g.addColorStop(0.34, rgba(br.hi, 1)); g.addColorStop(0.58, rgba(br.l, 1));
  g.addColorStop(0.84, rgba(br.d, 1)); g.addColorStop(1, rgba(br.e, 1));
  c.fillStyle = g; c.beginPath(); c.ellipse(cx, base - 1.0, foot - 0.5, 2.2, 0, 0, TAU); c.fill();
  c.lineWidth = 0.55; c.strokeStyle = rgba(br.e, 0.92); c.beginPath(); c.ellipse(cx, base - 1.0, foot, 2.3, 0, 0, TAU); c.stroke();
  c.lineCap = 'round'; c.lineWidth = 0.6; c.strokeStyle = 'rgba(255,248,222,0.72)'; c.beginPath(); c.ellipse(cx, base - 1.0, foot - 1.1, 1.65, 0, 3.4, 5.5); c.stroke(); c.lineCap = 'butt';
  // stem with a turned knop
  g = c.createLinearGradient(cx - 3.1, 0, cx + 3.1, 0);
  g.addColorStop(0, rgba(br.e, 1)); g.addColorStop(0.22, rgba(br.d, 1)); g.addColorStop(0.44, rgba(br.m, 1)); g.addColorStop(0.56, rgba(br.hi, 1));
  g.addColorStop(0.72, rgba(br.l, 1)); g.addColorStop(0.9, rgba(br.d, 1)); g.addColorStop(1, rgba(br.e, 1));
  c.fillStyle = g;
  c.beginPath(); c.moveTo(cx - 3.1, base - 1.4);
  c.bezierCurveTo(cx - 1.5, base - 2.2, cx - 1.3, base - 3.4, cx - 3.0, base - 4.5);
  c.lineTo(cx + 3.0, base - 4.5);
  c.bezierCurveTo(cx + 1.3, base - 3.4, cx + 1.5, base - 2.2, cx + 3.1, base - 1.4);
  c.closePath(); c.fill();
  g = c.createRadialGradient(cx - 0.9, base - 3.0, 0.2, cx, base - 2.9, 3.2);
  g.addColorStop(0, rgba(br.hi, 1)); g.addColorStop(0.5, rgba(br.l, 1)); g.addColorStop(1, rgba(br.d, 1));
  c.fillStyle = g; c.beginPath(); c.ellipse(cx, base - 2.9, 2.9, 1.35, 0, 0, TAU); c.fill();
  // cup that holds the candle
  g = c.createLinearGradient(cx - 6.1, 0, cx + 6.1, 0);
  g.addColorStop(0, rgba(br.e, 1)); g.addColorStop(0.18, rgba(br.d, 1)); g.addColorStop(0.4, rgba(br.m, 1)); g.addColorStop(0.54, rgba(br.l, 1));
  g.addColorStop(0.72, rgba(br.m, 1)); g.addColorStop(0.92, rgba(br.d, 1)); g.addColorStop(1, rgba(br.e, 1));
  c.fillStyle = g;
  c.beginPath(); c.moveTo(cx - 3.0, base - 4.5);
  c.quadraticCurveTo(cx - 5.0, base - 5.2, cx - 6.1, base - 5.9);
  c.lineTo(cx + 6.1, base - 5.9);
  c.quadraticCurveTo(cx + 5.0, base - 5.2, cx + 3.0, base - 4.5);
  c.closePath(); c.fill();
  g = c.createLinearGradient(cx - 6.3, 0, cx + 6.3, 0);
  g.addColorStop(0, rgba(br.m, 1)); g.addColorStop(0.2, rgba(br.l, 1)); g.addColorStop(0.36, rgba(br.hi, 1)); g.addColorStop(0.6, rgba(br.l, 1));
  g.addColorStop(0.84, rgba(br.d, 1)); g.addColorStop(1, rgba(br.e, 1));
  c.fillStyle = g; c.beginPath(); c.ellipse(cx, base - 5.9, 6.3, 2.15, 0, 0, TAU); c.fill();
  c.lineWidth = 0.55; c.strokeStyle = rgba(br.e, 0.9); c.beginPath(); c.ellipse(cx, base - 5.9, 6.3, 2.15, 0, 0, TAU); c.stroke();
  c.lineCap = 'round'; c.lineWidth = 0.55; c.strokeStyle = 'rgba(255,248,222,0.68)'; c.beginPath(); c.ellipse(cx, base - 5.9, 5.4, 1.6, 0, 3.45, 5.5); c.stroke(); c.lineCap = 'butt';
  c.fillStyle = 'rgba(16,9,5,0.78)'; c.beginPath(); c.ellipse(cx, base - 5.7, hw + 1.3, 1.55, 0, 0, TAU); c.fill();
  // wax column
  g = c.createLinearGradient(cx - hw, 0, cx + hw, 0);
  g.addColorStop(0, wc ? wc[0] : '#fff7e0'); g.addColorStop(0.16, wc ? wc[1] : '#fbe8c2'); g.addColorStop(0.42, wc ? wc[2] : '#f0d09c');
  g.addColorStop(0.68, wc ? wc[3] : '#d7a878'); g.addColorStop(0.86, wc ? wc[4] : '#b98a5c'); g.addColorStop(1, wc ? wc[5] : '#96704a');
  c.fillStyle = g; roundRectPath(c, cx - hw, top, hw * 2, yb - top + 0.6, 2.0); c.fill();
  // warm translucent wax near the flame + bounce on the right
  g = c.createRadialGradient(cx, top + 2, 0.4, cx, top + 2, 8.5);
  g.addColorStop(0, 'rgba(255,240,200,0.5)'); g.addColorStop(1, 'rgba(255,224,160,0)');
  c.save(); roundRectPath(c, cx - hw, top, hw * 2, yb - top + 0.6, 2.0); c.clip();
  c.fillStyle = g; c.fillRect(cx - hw - 1, top - 1, hw * 2 + 2, 12);
  g = c.createLinearGradient(cx + 1.8, 0, cx + hw, 0);
  g.addColorStop(0, 'rgba(255,206,140,0)'); g.addColorStop(1, 'rgba(255,206,140,0.3)');
  c.fillStyle = g; c.fillRect(cx + 1.8, top, hw, yb - top + 0.8);
  c.restore();
  // drips
  const drips = [[cx - 3.1, top + 2.0, 2.3, 7.4], [cx - 0.3, top + 1.4, 2.0, 4.8], [cx + 2.6, top + 2.4, 2.1, 6.4], [cx + 4.0, top + 4.0, 1.3, 3.6]];
  for (let d = 0; d < drips.length; d++) {
    const dx = drips[d][0], dy = drips[d][1], dw = drips[d][2], dl = drips[d][3];
    c.fillStyle = 'rgba(46,24,8,0.22)'; roundRectPath(c, dx + 0.45, dy + 0.4, dw, dl, dw / 2); c.fill();
    g = c.createLinearGradient(dx, 0, dx + dw, 0);
    g.addColorStop(0, dc ? dc[0] : '#fff8e4'); g.addColorStop(0.5, dc ? dc[1] : '#f6dcae'); g.addColorStop(1, dc ? dc[2] : '#cf9f70');
    c.fillStyle = g; roundRectPath(c, dx, dy, dw, dl, dw / 2); c.fill();
    const bx = dx + dw / 2, byy = dy + dl - dw / 2;
    g = c.createRadialGradient(bx - dw * 0.2, byy - dw * 0.2, 0.2, bx, byy, dw * 0.68);
    g.addColorStop(0, bc ? bc[0] : '#fff9e8'); g.addColorStop(0.6, bc ? bc[1] : '#f3d6a6'); g.addColorStop(1, bc ? bc[2] : '#c8986a');
    c.fillStyle = g; c.beginPath(); c.arc(bx, byy, dw * 0.56, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.5)'; c.beginPath(); c.arc(bx - dw * 0.18, byy - dw * 0.22, dw * 0.14, 0, TAU); c.fill();
  }
  c.fillStyle = 'rgba(255,255,255,0.5)'; roundRectPath(c, cx - hw + 1.0, top + 2.6, 1.25, yb - top - 5.4, 0.6); c.fill();
  g = c.createLinearGradient(0, yb - 2.2, 0, yb + 0.6);
  g.addColorStop(0, 'rgba(20,10,4,0)'); g.addColorStop(1, 'rgba(16,8,3,0.42)');
  c.fillStyle = g; c.fillRect(cx - hw, yb - 2.2, hw * 2, 2.8);
  // uneven melted top
  g = c.createLinearGradient(cx - hw, 0, cx + hw, 0);
  g.addColorStop(0, tc ? tc[0] : '#fffbea'); g.addColorStop(0.45, tc ? tc[1] : '#fbe8be'); g.addColorStop(0.8, tc ? tc[2] : '#e3bd88'); g.addColorStop(1, tc ? tc[3] : '#c99a6a');
  c.fillStyle = g; c.beginPath();
  for (let k = 0; k < 12; k++) {
    const a = k * TAU / 12, wob = 0.32 * Math.sin(k * 2.3 + 1.1) + 0.22 * Math.sin(k * 3.7);

    const px = cx + Math.cos(a) * (hw + wob), py = top + Math.sin(a) * (1.7 + wob * 0.32);
    if (k) c.lineTo(px, py); else c.moveTo(px, py);
  }
  c.closePath(); c.fill();
  c.fillStyle = wax ? toHex(mixc(wax[1], wax[2], 0.3)) : 'rgba(214,172,120,0.75)';
  c.save(); c.translate(cx + 0.15, top + 0.1); c.scale(1, 0.32); c.beginPath(); c.arc(0, 0, hw * 0.68, 0, TAU); c.fill(); c.restore();
  c.fillStyle = 'rgba(255,252,236,0.8)'; c.beginPath(); c.arc(cx - 2.2, top - 0.25, 0.75, 0, TAU); c.fill();
  c.fillStyle = 'rgba(86,52,22,0.55)'; c.beginPath(); c.arc(cx, top + 0.1, 0.65, 0, TAU); c.fill();
  // wick: tip where the flame sits
  const wx = CANDLE.x + 0.3, wy = CANDLE.y - CANDLE.h - 3.1;
  c.strokeStyle = '#2a1810'; c.lineWidth = 1.05; c.lineCap = 'round';
  c.beginPath(); c.moveTo(cx, top + 0.2); c.quadraticCurveTo(cx + 0.1, top - 1.6, wx, wy); c.stroke();
  c.strokeStyle = 'rgba(120,84,54,0.7)'; c.lineWidth = 0.45;
  c.beginPath(); c.moveTo(cx - 0.2, top - 0.4); c.lineTo(wx - 0.25, wy + 0.7); c.stroke();
  c.fillStyle = 'rgba(255,150,60,0.55)'; c.beginPath(); c.arc(wx, wy, 0.45, 0, TAU); c.fill();
}

// ---------------------------------------------------------------- gummy body sprite (box +-9.6)

function paintGummy(main, light, dark, gloss) {
  const s = makeCanvas(256, 256);
  if (!s) return null;
  const c = s.cx, k = 256 / 19.2;
  c.translate(128, 128); c.scale(k, k);
  const edge = mixc(main, [28, 14, 8], 0.26);
  let g = c.createRadialGradient(0, 0, 5.4, 0, 0, 7.6);
  g.addColorStop(0, rgba(edge, 0.96)); g.addColorStop(0.68, rgba(edge, 0.9)); g.addColorStop(0.86, rgba(edge, 0.42)); g.addColorStop(1, rgba(edge, 0));
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, 7.6, 0, TAU); c.fill();
  c.fillStyle = rgba(mixc(main, [28, 14, 8], 0.12), 0.96); c.beginPath(); c.arc(0, 0, 7.25, 0, TAU); c.fill();
  c.lineWidth = 0.5; c.strokeStyle = 'rgba(18,9,4,0.6)'; c.beginPath(); c.arc(0, 0, 7.5, 0, TAU); c.stroke();
  // body: lit top-left, deeper side, translucent warm belly
  g = c.createRadialGradient(-2.2, -2.5, 0.4, 0, 0, 6.15);
  g.addColorStop(0, rgba(whitec(light, 0.88), 1));
  g.addColorStop(0.17, rgba(mixc(light, main, 0.16), 1));
  g.addColorStop(0.4, rgba(main, 1));
  g.addColorStop(0.7, rgba(main, 1));
  g.addColorStop(0.87, rgba(mixc(main, dark, 0.52), 1));
  g.addColorStop(0.97, rgba(mulc(dark, 0.82), 1));
  g.addColorStop(1, rgba(dark, 0.92));
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, 6, 0, TAU); c.fill();
  // translucent inner glow (light passing through the gummy)
  c.save(); c.beginPath(); c.arc(0, 0, 5.9, 0, TAU); c.clip();
  g = c.createRadialGradient(1.7, 2.5, 0.2, 1.2, 2.1, 4.5);
  g.addColorStop(0, rgba(whitec(main, 0.35), 0.6)); g.addColorStop(0.5, rgba(whitec(main, 0.2), 0.24)); g.addColorStop(1, rgba(whitec(main, 0.2), 0));
  c.fillStyle = g; c.fillRect(-6, -6, 12, 12);
  g = c.createRadialGradient(-2.6, 2.9, 0.1, -2.4, 2.8, 2.6);
  g.addColorStop(0, rgba(whitec(light, 0.5), 0.28)); g.addColorStop(1, rgba(light, 0));
  c.fillStyle = g; c.fillRect(-6, -1, 7, 7);
  c.restore();
  // inner rim shadow for thickness
  g = c.createRadialGradient(-1.4, -1.6, 4.3, 0, 0, 6.05);
  g.addColorStop(0, rgba(dark, 0)); g.addColorStop(0.7, rgba(dark, 0.05)); g.addColorStop(1, rgba(dark, 0.48));
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, 6, 0, TAU); c.fill();
  c.strokeStyle = rgba(whitec(light, 0.55), 0.55); c.lineWidth = 0.5; c.beginPath(); c.arc(0, 0, 5.5, 0, TAU); c.stroke();
  c.save(); c.beginPath(); c.arc(0, 0, 5.9, 0, TAU); c.clip();
  g = c.createLinearGradient(-3, -4, 2.4, 5.2);
  g.addColorStop(0, rgba(dark, 0)); g.addColorStop(0.6, rgba(dark, 0)); g.addColorStop(1, rgba(dark, 0.3));
  c.fillStyle = g; c.fillRect(-6, -6, 12, 12);
  c.restore();
  // glossy highlight (top-left) + glints
  c.fillStyle = 'rgba(255,255,255,' + (0.58 + 0.3 * clamp(gloss, 0, 1)).toFixed(3) + ')';
  c.save(); c.translate(-2.74, -2.28); c.rotate(-0.9); c.scale(1, 0.4); c.beginPath(); c.arc(0, 0, 2.9, 0, TAU); c.fill(); c.restore();
  c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.arc(-3.84, 0.12, 0.72, 0, TAU); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.arc(2.5, -3.5, 0.45, 0, TAU); c.fill();
  c.strokeStyle = rgba(whitec(main, 0.8), 0.55); c.lineWidth = 0.55; c.lineCap = 'round';
  c.beginPath(); c.arc(0, 0, 4.66, 0.5, 1.25); c.stroke();
  return s;
}

// ---------------------------------------------------------------- coins

// Default coin: glossy amber gummy-gold with translucency, inner glow, an embossed crown and a
// specular glint. Drawn in a 128 unit space (x2 = 256 px), coin radius 50 around (64, 64).
function paintCrownCoin(look) {
  const s = makeCanvas(256, 256);
  if (!s) return null;
  const c = s.cx;
  c.scale(2, 2);
  const m = look.m, l = look.l, d = look.d;
  const core = [255, 251, 220], hot = mixc(l, [255, 255, 255], 0.3), amber = m, deep = mixc(m, d, 0.5), edge = mulc(d, 0.72);
  const cx = 64, cy = 64, R = 50;
  // gummy disc thickness: darker amber edge offset down-right
  c.fillStyle = rgba(mulc(d, 0.56), 0.96); c.beginPath(); c.arc(cx + 2.6, cy + 3.1, R, 0, TAU); c.fill();
  c.fillStyle = rgba(deep, 0.98); c.beginPath(); c.arc(cx + 1.6, cy + 2.0, R, 0, TAU); c.fill();
  // translucent gummy body lit from the top-left
  let g = c.createRadialGradient(cx - 17, cy - 19, 3, cx, cy, R * 1.02);
  g.addColorStop(0, rgba(core, 1)); g.addColorStop(0.2, rgba(hot, 1)); g.addColorStop(0.46, rgba(amber, 1));
  g.addColorStop(0.76, rgba(deep, 1)); g.addColorStop(0.93, rgba(edge, 1)); g.addColorStop(1, rgba(mulc(d, 0.56), 1));
  c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fill();
  // inner glow pooling in the belly of the gummy + thick darker edge
  c.save(); c.beginPath(); c.arc(cx, cy, R - 0.6, 0, TAU); c.clip();
  g = c.createRadialGradient(cx + 10, cy + 14, 2, cx + 8, cy + 12, R * 0.78);
  g.addColorStop(0, 'rgba(255,246,198,0.64)'); g.addColorStop(0.45, 'rgba(255,206,90,0.28)'); g.addColorStop(1, 'rgba(255,180,60,0)');
  c.fillStyle = g; c.fillRect(cx - R, cy - R, R * 2, R * 2);
  g = c.createRadialGradient(cx - 6, cy - 7, R * 0.7, cx, cy, R);
  g.addColorStop(0, rgba(edge, 0)); g.addColorStop(0.72, rgba(edge, 0.18)); g.addColorStop(1, rgba(mulc(edge, 0.78), 0.64));
  c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fill();
  c.restore();
  // milled rim beads
  for (let k = 0; k < 28; k++) {

    const a = k * TAU / 28 + 0.08, lx = cx + Math.cos(a) * R * 0.87, ly = cy + Math.sin(a) * R * 0.87;
    c.fillStyle = k % 2 ? rgba(mulc(d, 0.8), 0.3) : 'rgba(255,246,204,0.36)';
    c.beginPath(); c.arc(lx, ly, 1.05, 0, TAU); c.fill();
  }
  // raised rim ring with a lit upper-left and shaded lower-right
  c.lineWidth = 2.6; c.strokeStyle = rgba(deep, 0.55); c.beginPath(); c.arc(cx, cy, R * 0.93, 0, TAU); c.stroke();
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,244,192,0.64)'; c.beginPath(); c.arc(cx, cy, R * 0.92, -2.72, -0.6); c.stroke();
  // sunken face field
  g = c.createRadialGradient(cx - 13, cy - 15, 2, cx, cy, R * 0.8);
  g.addColorStop(0, 'rgba(255,240,176,0.97)'); g.addColorStop(0.36, 'rgba(255,200,74,0.95)'); g.addColorStop(0.72, rgba(mixc(amber, d, 0.28), 0.95)); g.addColorStop(1, rgba(deep, 0.97));
  c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R * 0.8, 0, TAU); c.fill();
  c.lineWidth = 2.0; c.strokeStyle = rgba(mulc(d, 0.7), 0.7); c.beginPath(); c.arc(cx, cy, R * 0.8, 0, TAU); c.stroke();
  c.lineWidth = 1.2; c.strokeStyle = 'rgba(255,248,206,0.5)'; c.beginPath(); c.arc(cx, cy, R * 0.74, 0, TAU); c.stroke();
  // embossed crown: dark shadow copy down-right, raised gold face, light top-left edges
  const crownPath = (ox, oy) => {
    c.beginPath();
    c.moveTo(cx - 19 + ox, cy + 10 + oy);
    c.lineTo(cx - 21 + ox, cy - 9 + oy);
    c.lineTo(cx - 10 + ox, cy - 1 + oy);
    c.lineTo(cx + ox, cy - 19 + oy);
    c.lineTo(cx + 10 + ox, cy - 1 + oy);
    c.lineTo(cx + 21 + ox, cy - 9 + oy);
    c.lineTo(cx + 19 + ox, cy + 10 + oy);
    c.closePath();
    c.moveTo(cx - 18 + ox, cy + 12 + oy);
    c.lineTo(cx + 18 + ox, cy + 12 + oy);
    c.lineTo(cx + 16 + ox, cy + 21 + oy);
    c.lineTo(cx - 16 + ox, cy + 21 + oy);
    c.closePath();
    for (let k = -1; k <= 1; k++) {
      const bx = cx + k * 21 + ox, by = cy + (k === 0 ? -21 : -11) + oy;
      c.moveTo(bx + 3.4, by); c.arc(bx, by, 3.4, 0, TAU);
    }
  };
  c.save(); c.translate(cx, cy + 3); c.scale(1.16, 1.16); c.translate(-cx, -(cy + 3));
  crownPath(1.8, 2.2); c.fillStyle = rgba(mulc(d, 0.5), 0.88); c.fill();
  crownPath(0, 0);
  g = c.createLinearGradient(cx - 20, cy - 22, cx + 20, cy + 22);
  g.addColorStop(0, '#fffef4'); g.addColorStop(0.34, '#fff0a2'); g.addColorStop(0.68, '#ffd052'); g.addColorStop(1, '#f09820');
  c.fillStyle = g; c.fill();
  c.strokeStyle = 'rgba(122,60,8,0.72)'; c.lineWidth = 1.5; c.lineJoin = 'round'; c.stroke();
  c.restore();
  c.lineCap = 'round';
  c.strokeStyle = 'rgba(255,253,236,0.84)'; c.lineWidth = 1.5;
  c.beginPath();
  c.moveTo(cx - 19.4, cy + 8); c.lineTo(cx - 20.6, cy - 6.6);
  c.moveTo(cx - 17.5, cy - 2.6); c.lineTo(cx - 9.6, cy - 5.6);
  c.moveTo(cx - 3.4, cy - 14); c.lineTo(cx, cy - 18.2);
  c.stroke();
  c.strokeStyle = rgba(mulc(d, 0.6), 0.7); c.lineWidth = 1.4;
  c.beginPath(); c.moveTo(cx + 20.2, cy - 6.6); c.lineTo(cx + 18.8, cy + 10.2); c.lineTo(cx + 15.8, cy + 20.4); c.stroke();
  for (const j of [[-10, 4.4], [0, 1.4], [10, 4.4]]) {
    c.fillStyle = rgba(mulc(d, 0.56), 0.78); c.beginPath(); c.arc(cx + j[0], cy + j[1], 2.1, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,251,220,0.94)'; c.beginPath(); c.arc(cx + j[0] - 0.6, cy + j[1] - 0.7, 0.95, 0, TAU); c.fill();
  }
  // glossy sheen, crisp specular glint and a small lower-right reflection
  c.fillStyle = 'rgba(255,255,255,0.86)';
  c.save(); c.translate(cx - 24, cy - 27); c.rotate(-0.62); c.scale(1, 0.42); c.beginPath(); c.arc(0, 0, 17, 0, TAU); c.fill(); c.restore();
  c.fillStyle = 'rgba(255,255,255,0.97)';
  c.beginPath(); c.ellipse(cx - 25, cy - 26, 5.2, 2.5, -0.62, 0, TAU); c.fill();
  c.lineCap = 'round'; c.lineWidth = 2.6; c.strokeStyle = 'rgba(255,255,255,0.58)';
  c.beginPath(); c.arc(cx, cy, R * 0.87, -2.68, -2.02); c.stroke();
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,246,200,0.5)';
  c.beginPath(); c.arc(cx, cy, R * 0.86, -1.9, -1.6); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.74)'; c.beginPath(); c.arc(cx - 17, cy - 33, 2.3, 0, TAU); c.fill();
  c.fillStyle = 'rgba(255,230,150,0.5)'; c.beginPath(); c.arc(cx + 30, cy + 26, 2.6, 0, TAU); c.fill();
  grainOverlay(c, 0, 0, 128, 128, 0.32);
  return s;
}

// Cosmetic coin shapes (lemon, wrapped, sprinkles, cherry). Painted gummy candy in the item colours.
function paintCandyCoin(kind, look) {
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
function paintEmberBar(c, P) {
  const hh = BAR_H / 2, pad = 0.55, rr = BAR_H * 0.42;
  const x0 = -50 + pad, x1 = 50 - pad, y0 = -hh + pad * 0.5, y1 = hh - pad * 0.5;
  const rnd = rngNum(66114);
  const rrect = () => roundRectPath(c, x0, y0, x1 - x0, y1 - y0, rr);
  c.save(); rrect(); c.clip();
  // charred iron body
  let g = c.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, '#0b0706'); g.addColorStop(0.1, '#1d1210'); g.addColorStop(0.22, '#331b16');
  g.addColorStop(0.36, '#4a1e10'); g.addColorStop(0.5, '#6e260a'); g.addColorStop(0.64, '#451a0d');
  g.addColorStop(0.8, '#28130f'); g.addColorStop(0.92, '#170b09'); g.addColorStop(1, '#060404');
  c.fillStyle = g; c.fillRect(x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2);
  // pitted metal texture on the cooler edges
  for (let k = 0; k < 150; k++) {
    const px = x0 + rnd() * (x1 - x0), py = rnd() < 0.5 ? y0 + rnd() * (y1 - y0) * 0.3 : y1 - rnd() * (y1 - y0) * 0.3;
    c.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,' + (0.12 + 0.2 * rnd()).toFixed(3) + ')' : 'rgba(255,170,110,' + (0.05 + 0.1 * rnd()).toFixed(3) + ')';
    c.beginPath(); c.arc(px, py, 0.08 + 0.2 * rnd(), 0, TAU); c.fill();
  }
  // molten core band along the centre
  g = c.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0.18, 'rgba(255,80,10,0)');
  g.addColorStop(0.3, 'rgba(170,44,8,0.42)');
  g.addColorStop(0.4, 'rgba(240,88,16,0.86)');
  g.addColorStop(0.47, 'rgba(255,156,40,1)');
  g.addColorStop(0.5, 'rgba(255,236,170,1)');
  g.addColorStop(0.53, 'rgba(255,156,40,1)');
  g.addColorStop(0.6, 'rgba(240,88,16,0.86)');
  g.addColorStop(0.7, 'rgba(170,44,8,0.42)');
  g.addColorStop(0.82, 'rgba(255,80,10,0)');
  c.fillStyle = g; c.fillRect(x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2);
  // molten mottling: bright hot pools
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 30; k++) {
    const px = x0 + 8 + rnd() * (x1 - x0 - 16), py = (rnd() - 0.5) * BAR_H * 0.28, rd = 0.5 + rnd() * 1.4;
    const hg = c.createRadialGradient(px, py, 0, px, py, rd);
    hg.addColorStop(0, 'rgba(255,246,196,' + (0.3 + 0.45 * rnd()).toFixed(3) + ')');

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

        bloom.addColorStop(.3, 'rgba(255,96,24,' + (.05 + .03 * pulse).toFixed(3) + ')');
        bloom.addColorStop(.5, 'rgba(255,150,60,' + (.10 + .05 * pulse).toFixed(3) + ')');
        bloom.addColorStop(.7, 'rgba(255,96,24,' + (.05 + .03 * pulse).toFixed(3) + ')');
        bloom.addColorStop(1, 'rgba(255,90,20,0)');
        c.fillStyle = bloom; roundRectPath(c, bx0, -BAR_H * 1.1, bl, BAR_H * 2.2, BAR_H * 1.0); c.fill();
        c.fillStyle = 'rgba(255,206,120,' + (.22 + .14 * pulse).toFixed(3) + ')';
        roundRectPath(c, bx0 + 1, -BAR_H * .15, Math.max(0, bl - 2), BAR_H * .3, BAR_H * .15); c.fill();
        c.fillStyle = 'rgba(255,248,224,' + (.26 + .18 * pulse).toFixed(3) + ')';
        roundRectPath(c, bx0 + 4, -BAR_H * .07, Math.max(0, bl - 8), BAR_H * .14, BAR_H * .07); c.fill();
      }
      for (let e = 0; e < 2; e++) {
        const ex = e ? r1 - 8.5 : r0 + 8.5, er = BAR_H * (1.3 + .22 * pulse);
        const g = c.createRadialGradient(ex, 0, 0, ex, 0, er);
        g.addColorStop(0, 'rgba(255,190,100,' + (.20 + .1 * pulse).toFixed(3) + ')');
        g.addColorStop(.45, 'rgba(255,100,30,' + (.09 + .05 * pulse).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(255,80,20,0)');
        c.fillStyle = g; c.beginPath(); c.arc(ex, 0, er, 0, TAU); c.fill();
      }
      if (nearGlow > 0) {
        c.fillStyle = 'rgba(255,248,224,' + (.34 * nearGlow).toFixed(3) + ')';
        roundRectPath(c, r0 + 5, -BAR_H * .3, len - 10, BAR_H * .6, BAR_H * .3); c.fill();
      }
      c.restore();
    }
  }

  // ------------------------------------------------------------ scatter coins on the field
  function drawScatterCoins(c, st, tAnim) {
    const list = st.coins;
    if (!list || !list.length) return;
    const tState = Number(st.timeSec) || 0;
    for (let i = 0; i < list.length; i++) {
      const s = list[i];
      if (!s || !Number.isFinite(s.x) || !Number.isFinite(s.y)) continue;
      const age = tState - (Number(s.born) || 0), left = 4 - age;
      if (age < -.05 || left <= -.05) continue;
      let pop = 1, alpha = 1;
      if (age < .24) {
        const k = clamp(age / .24, 0, 1);
        pop = .58 + .42 * easeOutBack(k); alpha = Math.min(1, 2.0 * k);
      }
      if (left < .95) { const k = clamp(left / .95, 0, 1); pop *= .55 + .45 * k; alpha *= .3 + .7 * k; }
      const bob = Math.sin(2.3 * tAnim + i * 1.7) * .6;
      const rad = COIN_VIS * pop * (1 + .04 * Math.sin(5 * tAnim + 1.9 * i));
      const y = s.y + bob;
      if (coinGlow) {
        c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .34 * alpha;
        const hr = rad * 2.1;
        c.drawImage(coinGlow, s.x - hr, y - hr, hr * 2, hr * 2);
        c.restore();
      }
      const glint = Math.pow(Math.max(0, Math.sin(2.6 * tAnim + i * 2.3)), 12);
      drawCoin(c, s.x, y, .24 * Math.sin(2.2 * tAnim + 1.7 * i), rad, alpha, glint, 1 - .11 * Math.abs(Math.sin(3 * tAnim + i)), true);
    }
  }

  // ------------------------------------------------------------ particles
  function drawParts(c) {
    for (let i = 0; i < parts.length; i++) {
      const a = parts[i], o = clamp(a.l / a.m, 0, 1), age = 1 - o;
      if (a.k === 5) {
        const alpha = a.age < .05 ? a.age / .05 : 1;
        drawCoin(c, a.x, a.y, a.rot || 0, a.z * (.72 + .28 * Math.min(1, 8 * a.age)), alpha, 0, 1, true);
        continue;
      }
      if (a.k === 7) {
        const e = Math.max(.4, a.z * (.5 + .85 * (1 - o))), al = Math.min(.42, .36 * o * o);
        c.fillStyle = rgba(a.rgb, al); c.beginPath(); c.arc(a.x, a.y, e, 0, TAU); c.fill();
        c.fillStyle = 'rgba(255,255,255,' + (.1 * o).toFixed(3) + ')'; c.beginPath(); c.arc(a.x - .25 * e, a.y - .3 * e, .5 * e, 0, TAU); c.fill();
        continue;
      }
      if (a.k === 9) {
        // hot ember spark: bright head with a short glowing tail, additive
        const r = Math.max(.25, a.z * (.35 + .65 * o));
        c.save(); c.globalCompositeOperation = 'lighter';
        const tx = a.x - a.vx * .03, ty = a.y - a.vy * .03;
        const lg = c.createLinearGradient(a.x, a.y, tx, ty);
        lg.addColorStop(0, rgba(whitec(a.rgb, .45), .95 * o)); lg.addColorStop(.45, rgba(a.rgb, .7 * o)); lg.addColorStop(1, rgba(a.rgb, 0));
        c.strokeStyle = lg; c.lineWidth = r * .9; c.lineCap = 'round';
        c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(tx, ty); c.stroke();
        c.fillStyle = rgba(whitec(a.rgb, .6), o); c.beginPath(); c.arc(a.x, a.y, r * .62, 0, TAU); c.fill();
        c.restore();
        continue;
      }
      if (a.k === 10) {
        // gold shard: spinning diamond with a bright edge
        const l = Math.max(.3, a.z * (.4 + .6 * Math.sqrt(o)));
        c.save(); c.globalAlpha = Math.min(1, o * 1.4); c.translate(a.x, a.y); c.rotate(a.rot || 0); c.scale(1, .62 + .3 * Math.abs(Math.sin((a.rot || 0) * 1.3)));
        const g = c.createLinearGradient(-l, -l, l, l);
        g.addColorStop(0, rgba(whitec(a.rgb, .75), 1)); g.addColorStop(.45, rgba(a.rgb, 1)); g.addColorStop(1, rgba(mulc(a.rgb, .7), 1));
        c.fillStyle = g; c.beginPath(); c.moveTo(0, -l * 1.25); c.lineTo(l * .8, 0); c.lineTo(0, l * 1.25); c.lineTo(-l * .8, 0); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(255,252,230,' + (.7 * o).toFixed(3) + ')'; c.lineWidth = Math.max(.12, l * .12); c.lineCap = 'round';
        c.beginPath(); c.moveTo(-l * .35, -l * .4); c.lineTo(-l * .1, -l * .7); c.stroke();
        c.restore();
        c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rgba(a.rgb, .28 * o);
        c.beginPath(); c.arc(a.x, a.y, l * 1.5, 0, TAU); c.fill(); c.restore();
        continue;
      }
      if (a.k === 11) {
        // twinkle star
        const l = Math.max(.25, a.z * (.35 + .65 * o)), al = Math.min(1, o * 1.25), rot = (a.rot || 0) + age * 1.6;
        c.save(); c.translate(a.x, a.y); c.rotate(rot); c.globalCompositeOperation = 'lighter';
        c.strokeStyle = rgba(whitec(a.rgb, .4), al * .95); c.lineCap = 'round';
        c.lineWidth = Math.max(.16, l * .26);
        c.beginPath(); c.moveTo(-l * 1.3, 0); c.lineTo(l * 1.3, 0); c.moveTo(0, -l * 1.3); c.lineTo(0, l * 1.3); c.stroke();
        c.fillStyle = rgba(whitec(a.rgb, .7), al); c.beginPath(); c.arc(0, 0, l * .36, 0, TAU); c.fill();
        c.restore();
        continue;
      }
      if (a.k === 12) {
        // ember chunk: dark crust with a cooling glow

        const l = Math.max(.5, a.z * (.45 + .55 * o));
        c.save(); c.translate(a.x, a.y); c.rotate(a.rot || 0);
        const heat = Math.pow(o, 2.2);
        c.fillStyle = rgba(mixc([38, 20, 14], [150, 44, 14], heat), .96);
        c.beginPath(); c.moveTo(-l, -.55 * l); c.lineTo(.35 * l, -.95 * l); c.lineTo(l, .2 * l); c.lineTo(.15 * l, l); c.lineTo(-.8 * l, .55 * l); c.closePath(); c.fill();
        if (heat > .08) {
          c.globalCompositeOperation = 'lighter';
          c.fillStyle = rgba([255, 150, 60], .7 * heat);
          c.beginPath(); c.moveTo(-l * .55, -.2 * l); c.lineTo(.3 * l, -.55 * l); c.lineTo(.5 * l, .1 * l); c.lineTo(-.2 * l, .5 * l); c.closePath(); c.fill();
        }
        c.restore();
        continue;
      }
      if (a.k === 13) {
        // air streak for near misses
        const v = Math.hypot(a.vx, a.vy) || 1, len = Math.max(1.5, a.z * (2.2 + .05 * v));
        c.save(); c.globalCompositeOperation = 'lighter';
        c.strokeStyle = rgba(a.rgb, .5 * o * o); c.lineWidth = Math.max(.25, a.z * .3); c.lineCap = 'round';
        c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(a.x - a.vx / v * len, a.y - a.vy / v * len); c.stroke();
        c.restore();
        continue;
      }
      const l = Math.max(.2, a.z * (.35 + .65 * o));
      if (a.k === 1) {
        // sugar crystal star
        c.save(); c.translate(a.x, a.y); c.rotate((a.rot || 0) + age * 2.4 * ((i % 2) ? 1 : -1));
        c.fillStyle = rgba(a.rgb, Math.min(1, o * 1.3)); c.beginPath();
        for (let k = 0; k < 8; k++) {
          const ang = k * Math.PI / 4, rr = k % 2 ? .32 * l : l;
          if (k) c.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr); else c.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
        }
        c.closePath(); c.fill();
        c.restore();
      } else if (a.k === 2) {
        c.fillStyle = rgba(a.rgb, .72 * o); c.beginPath(); c.arc(a.x, a.y, l, 0, TAU); c.fill();
        c.fillStyle = 'rgba(255,255,255,' + (.42 * o).toFixed(3) + ')'; c.beginPath(); c.arc(a.x - .28 * l, a.y - .32 * l, .3 * l, 0, TAU); c.fill();
      } else if (a.k === 3) {
        c.fillStyle = rgba(a.rgb, .14 * o); c.beginPath(); c.arc(a.x, a.y, l, 0, TAU); c.fill();
        c.strokeStyle = rgba(a.rgb, .85 * o); c.lineWidth = .32; c.beginPath(); c.arc(a.x, a.y, l, 0, TAU); c.stroke();
        c.fillStyle = 'rgba(255,255,255,' + (.8 * o).toFixed(3) + ')'; c.beginPath(); c.arc(a.x - .32 * l, a.y - .34 * l, .24 * l, 0, TAU); c.fill();
      } else {
        c.fillStyle = rgba(a.rgb, o * o); c.beginPath(); c.arc(a.x, a.y, l, 0, TAU); c.fill();
      }
    }
  }

  // ------------------------------------------------------------ the gummy
  function drawPlayer(c, st, tAnim) {
    const pl = st.player;
    if (!pl || !Number.isFinite(pl.x) || !Number.isFinite(pl.y)) return;
    const x = DOT_R * (spr.dotSc || 1), chew = clamp(dotLook.chew, 0, 1);
    const g = st.status === 'ready' ? 2.2 : 1;
    const wob = (.045 * Math.sin(5.2 * tAnim) + .025 * Math.sin(3.3 * tAnim + 1)) * g * (.35 + .65 * chew);
    const flag = dotLook.flag, ghost = flag === 2;
    const col = flag === 1 ? hsl2rgb((.14 * tAnim) % 1, .94, .62) : dotLook.m;
    const sx = clamp(1 - .2 * turnP - .36 * rimBump + .5 * wob - .15 * coinPulse, .55, 1.5);
    const sy = clamp(1 + .24 * turnP + .32 * rimBump - .45 * wob + .13 * coinPulse, .55, 1.5);
    const glow = flag === 1 ? accentGlow : dotGlow;
    const P = 2.35 * x * (1 + .06 * Math.sin(6.5 * tAnim)) * (g > 1 ? 1.08 : 1) * (1 + .3 * coinPulse);
    if (glow) {
      c.save(); c.globalAlpha = ghost ? .28 : .5;
      c.drawImage(glow, pl.x - P, pl.y - P, 2 * P, 2 * P);
      c.restore();
    }
    // speed trail beads
    if (st.status === 'playing' && !ghost) {
      const last = trailPts.length ? trailPts[trailPts.length - 1] : null;
      if (!last || Math.hypot(pl.x - last.x, pl.y - last.y) > .55) {
        trailPts.push({ x: pl.x, y: pl.y });
        if (trailPts.length > 12) trailPts.shift();
      }
      while (trailPts.length > 1 && Math.hypot(pl.x - trailPts[0].x, pl.y - trailPts[0].y) > 2.6 * x) trailPts.shift();
      c.save();
      for (let i = 0; i < trailPts.length; i++) {
        const a = trailPts[i], o = (i + 1) / trailPts.length;
        c.globalAlpha = .2 * Math.pow(o, 1.5);
        c.fillStyle = rgba(mixc(col, dotLook.l, .35), 1);
        c.beginPath(); c.arc(a.x, a.y, x * (.4 + .5 * o), 0, TAU); c.fill();
      }
      c.restore();
    }
    // contact shadow
    c.fillStyle = 'rgba(6,3,1,0.46)';
    c.save(); c.translate(pl.x + .1 * x, pl.y + .42 * x); c.scale(1, .5);
    c.beginPath(); c.arc(0, 0, x * 1.04, 0, TAU); c.fill(); c.restore();
    // body
    c.save();
    if (ghost) c.globalAlpha = .84;
    c.translate(pl.x, pl.y); c.rotate(smAngle === null ? 0 : smAngle); c.scale(sx, sy);
    const k = spr.dotSc || 1;
    let sp = spr.gummy;
    if (flag === 1 && spr.rainbows && spr.rainbows.length) sp = spr.rainbows[Math.floor((((.14 * tAnim) % 1 + 1) % 1) * spr.rainbows.length) % spr.rainbows.length];
    if (sp) {
      const bx = sp.box * k;
      c.drawImage(sp.cv, -bx, -bx, 2 * bx, 2 * bx);
    } else {
      c.fillStyle = rgba(mixc(col, [28, 14, 8], .12), .96); c.beginPath(); c.arc(0, 0, x + 1.25, 0, TAU); c.fill();
      c.lineWidth = .5; c.strokeStyle = 'rgba(18,9,4,0.6)'; c.beginPath(); c.arc(0, 0, x + 1.5, 0, TAU); c.stroke();
      const gr = c.createRadialGradient(-.34 * x, -.4 * x, .04 * x, 0, 0, 1.06 * x);
      gr.addColorStop(0, '#ffffff'); gr.addColorStop(.14, rgba(mixc(col, dotLook.l, .8), 1)); gr.addColorStop(.46, rgba(mixc(col, dotLook.l, .18), 1));
      gr.addColorStop(.8, rgba(col, 1)); gr.addColorStop(.93, rgba(mixc(col, [28, 14, 8], .1), 1)); gr.addColorStop(1, rgba(mulc(col, .8), 1));
      c.fillStyle = gr; c.beginPath(); c.arc(0, 0, x, 0, TAU); c.fill();
    }
    // eyes
    const ew = .02 * -x, er = .44 * x, eW = .4 * x, eA = .43 * x;
    for (let e = -1; e <= 1; e += 2) {
      c.fillStyle = 'rgba(34,16,10,0.97)';
      c.save(); c.translate(ew, e * er); c.scale(1, eA / eW); c.beginPath(); c.arc(0, 0, eW, 0, TAU); c.fill(); c.restore();
      c.fillStyle = 'rgba(255,255,255,0.97)'; c.beginPath(); c.arc(ew - .3 * eW, e * er - .34 * eA, .46 * eW, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.74)'; c.beginPath(); c.arc(ew + .36 * eW, e * er + .32 * eA, .2 * eW, 0, TAU); c.fill();
    }

    // mouth: opens while eating, grins wider with the pot
    const open = clamp(.16 + .84 * turnP + .22 * munch + .25 * coinPulse, 0, 1.18);
    const F = .68 * x, Bw = x * (.15 + .09 * open), G = x * (.055 + .33 * open);
    c.save(); c.translate(F, 0);
    c.fillStyle = 'rgba(30,12,8,0.97)';
    c.save(); c.scale(1, G / Bw); c.beginPath(); c.arc(0, 0, Bw, 0, TAU); c.fill(); c.restore();
    if (open > .42) {
      c.fillStyle = 'rgba(224,86,106,0.92)';
      c.save(); c.translate(.1, .42 * G); c.scale(1, .62); c.beginPath(); c.arc(0, 0, .62 * Bw, 0, TAU); c.fill(); c.restore();
      c.strokeStyle = rgba(whitec(dotLook.l, .4), .5); c.lineWidth = .45; c.lineCap = 'round';
      c.beginPath(); c.arc(0, 0, Bw, .5, 1.3); c.stroke();
    }
    c.restore();
    c.restore();
    // bank grace pop + shield
    const o = whitec(accent, .55), r = whitec(accent, .82);
    if (gracePop > 0) {
      const e = clamp(gracePop / .24, 0, 1), a2 = e * e, rad = x + 2.5 + 15 * (1 - e);
      c.save();
      const gr = c.createRadialGradient(graceX, graceY, 0, graceX, graceY, rad);
      gr.addColorStop(0, 'rgba(255,252,244,' + (.8 * a2).toFixed(3) + ')'); gr.addColorStop(.55, rgba(r, .45 * a2)); gr.addColorStop(1, rgba(r, 0));
      c.fillStyle = gr; c.beginPath(); c.arc(graceX, graceY, rad, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(255,252,244,' + (.9 * e).toFixed(3) + ')'; c.lineWidth = 1.2 + 1.4 * e;
      c.beginPath(); c.arc(graceX, graceY, x + 1.6 + 8 * (1 - e), 0, TAU); c.stroke();
      c.restore();
    }
    if (graceT > 0) {
      const i = clamp(graceT / graceMax, 0, 1), s = clamp((1 - i) / .06, 0, 1) * clamp((i - .03) / .24, 0, 1);
      if (s > .01) {
        const d = x, f = d + 4.4 + .35 * Math.sin(7 * tAnim);
        c.save(); c.translate(pl.x, pl.y);
        const h = c.createRadialGradient(0, 0, .55 * d, 0, 0, 1.06 * f);
        h.addColorStop(0, rgba(r, .08 * s)); h.addColorStop(.78, rgba(r, .28 * s)); h.addColorStop(.94, rgba(whitec(accent, .75), .55 * s)); h.addColorStop(1, rgba(r, 0));
        c.fillStyle = h; c.beginPath(); c.arc(0, 0, 1.06 * f, 0, TAU); c.fill();
        c.strokeStyle = rgba(accentStrong, .2 * s); c.lineWidth = 6.4; c.beginPath(); c.arc(0, 0, f, 0, TAU); c.stroke();
        c.strokeStyle = rgba(o, .92 * s + .04); c.lineWidth = 2.6; c.beginPath(); c.arc(0, 0, f, 0, TAU); c.stroke();
        c.strokeStyle = 'rgba(255,252,244,' + (.95 * s + .03).toFixed(3) + ')'; c.lineWidth = 1; c.beginPath(); c.arc(0, 0, f, 0, TAU); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,' + (.9 * s).toFixed(3) + ')'; c.lineWidth = .9; c.lineCap = 'round';
        c.beginPath(); c.arc(0, 0, .74 * f, -2.55, -1.65); c.stroke(); c.beginPath(); c.arc(0, 0, .74 * f, -1.42, -1.22); c.stroke();
        c.fillStyle = 'rgba(255,255,255,' + (.7 * s).toFixed(3) + ')'; c.beginPath(); c.arc(.48 * -f, .56 * -f, .8, 0, TAU); c.fill();
        c.restore();
      }
    }
  }

  // ------------------------------------------------------------ candle flame (and fuse-out smoke)
  function drawFlame(c, tAnim, ratio, out, fuseVal) {
    const P = themeP;
    const wx = CANDLE.x + .3, wy = CANDLE.y - CANDLE.h - 3.1;
    if (out) {
      c.save();
      const g2 = c.createLinearGradient(0, wy, 0, wy - 27);
      g2.addColorStop(0, 'rgba(232,224,214,0.75)'); g2.addColorStop(.55, 'rgba(214,206,196,0.4)'); g2.addColorStop(1, 'rgba(210,202,192,0)');
      c.strokeStyle = g2; c.lineWidth = 1.15; c.lineCap = 'round'; c.beginPath();
      for (let i = 0; i <= 16; i++) {
        const yk = i / 16, py = wy - 27 * yk, px = wx + Math.sin(1.6 * tAnim + yk * 5 - .4) * (.35 + 2.9 * yk) + .7 * yk * Math.sin(2.7 * tAnim - 2.2 * yk);
        if (i) c.lineTo(px, py); else c.moveTo(px, py);
      }
      c.stroke();
      c.fillStyle = 'rgba(255,120,36,' + clamp(.34 + .2 * Math.sin(5 * tAnim), 0, 1).toFixed(3) + ')';
      c.beginPath(); c.arc(wx, wy + .4, .85, 0, TAU); c.fill();
      c.fillStyle = 'rgba(120,104,92,0.5)'; c.beginPath(); c.arc(wx, wy, .55, 0, TAU); c.fill();
      c.restore();
      return;
    }
    const fp = P.flame || { top: [255, 182, 69], topD: [224, 96, 26], mid: [255, 138, 42], midD: [204, 72, 20], deep: [244, 89, 28], deepD: [172, 42, 18], inn: [255, 232, 140], innD: [255, 170, 74] };
    const fg1 = P.flame ? mixc(P.glow, [255, 255, 255], .25) : [255, 176, 86], fg2 = P.flame ? P.glow : [255, 150, 60];
    const f = clamp(ratio, 0, 1), rd = clamp(1 - f, 0, 1);
    const w = fuseVal > 0 ? clamp(1 - fuseVal / 2, 0, 1) : clamp((.25 - f) / .25, 0, 1);
    const h = (.3 + .7 * Math.pow(f, .8)) * (1 - .16 * w), dim = .42 + .58 * f;
    const uu = clamp((.34 - f) / .34, 0, 1);
    const gA = .5 + .5 * Math.sin(12.7 * tAnim + 1.4 * Math.sin(5.3 * tAnim));
    const G2 = .5 + .5 * Math.sin(29 * tAnim + 2.4 * Math.sin(7.1 * tAnim));
    const gb = 1 - .38 * w * G2 * G2;
    const b = 11.2 * h * (.86 + .14 * gA) * gb;
    const y = (.14 * Math.sin(6.4 * tAnim) + .36 * uu * Math.sin(14.7 * tAnim) + w * (.6 * Math.sin(22.3 * tAnim) + .4 * Math.sin(33.1 * tAnim + 1.3))) * h;
    const p = 3.3 * h * (.92 + .08 * gA) * (1 - .22 * w * G2);
    if (spr.halo) {
      const hr = 15 * h + 7;
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.globalAlpha = clamp(.26 + .42 * f + .06 * gA, 0, .9);
      c.drawImage(spr.halo, wx - hr, wy - .42 * b - hr, hr * 2, hr * 2);
      c.restore();
    }
    const m = c.createRadialGradient(wx, wy - .42 * b, 0, wx, wy - .42 * b, 19 * h + 4);
    m.addColorStop(0, rgba(fg1, .08 + .18 * f + .05 * gA * f));
    m.addColorStop(.5, rgba(fg2, .04 + .08 * f));
    m.addColorStop(1, rgba(fg2, 0));
    c.save(); c.globalCompositeOperation = 'lighter';
    c.fillStyle = m; c.beginPath(); c.arc(wx, wy - .42 * b, 19 * h + 4, 0, TAU); c.fill();
    c.restore();
    c.save(); c.translate(wx, wy);
    // blue base of the flame
    c.fillStyle = 'rgba(130,180,255,' + (.2 + .35 * dim).toFixed(3) + ')';
    c.save(); c.scale(1, .6); c.beginPath(); c.arc(0, -.9, .52 * p, 0, TAU); c.fill(); c.restore();
    const S = 5.2 * y, M = -b;
    c.beginPath(); c.moveTo(S, M); c.bezierCurveTo(.95 * p + 2.2 * y, .6 * -b, 1.12 * p, .26 * -b, .52 * p, .07 * -b);
    c.quadraticCurveTo(0, 1.6, .52 * -p, .07 * -b); c.bezierCurveTo(1.12 * -p, .26 * -b, .95 * -p + 2.2 * y, .6 * -b, S, M);
    c.closePath();
    const v = c.createLinearGradient(0, 0, 0, M);

    v.addColorStop(0, rgba(mixc(fp.top, fp.topD, rd), dim));
    v.addColorStop(.55, rgba(mixc(fp.mid, fp.midD, rd), dim));
    v.addColorStop(1, rgba(mixc(fp.deep, fp.deepD, rd), dim));
    c.fillStyle = v; c.fill();
    // inner flame
    c.beginPath(); c.moveTo(.5 * S, .56 * M); c.bezierCurveTo(.55 * p, .34 * -b, .62 * p, .16 * -b, .3 * p, .05 * -b);
    c.quadraticCurveTo(0, 1, .3 * -p, .05 * -b); c.bezierCurveTo(.62 * -p, .16 * -b, .55 * -p, .34 * -b, .5 * S, .56 * M);
    c.closePath(); c.fillStyle = rgba(mixc(fp.inn, fp.innD, rd), (.5 + .5 * f) * .96); c.fill();
    // bright hot core
    c.fillStyle = rgba(P.flame ? mixc([255, 252, 236], fp.top, .35) : [255, 250, 220], .32 + .58 * f);
    c.save(); c.scale(1, .8); c.beginPath(); c.arc(0, .16 * -b, .28 * p, 0, TAU); c.fill(); c.restore();
    c.fillStyle = 'rgba(255,255,246,' + (.3 + .5 * f).toFixed(3) + ')';
    c.save(); c.scale(1, .9); c.beginPath(); c.arc(-.06 * p, .28 * -b, .13 * p, 0, TAU); c.fill(); c.restore();
    // small smoke wisps when the fuse is in its last 2 seconds
    if (w > .01) {
      const ty = -b - 2;
      for (let k = 0; k < 3; k++) {
        const ph = (tAnim * (.62 + .14 * k) + k * .37) % 1, px = y * 1.4 + Math.sin(5 * tAnim + k * 2.1) * 2.6 * ph + ph * ph * 2.6, py = ty - ph * (12 + 4 * k), rr = 1 + 2.5 * ph, al = Math.min(.4, w * ph * (1 - ph) * 1.9);
        if (al <= .008) continue;
        c.fillStyle = 'rgba(216,206,194,' + al.toFixed(3) + ')'; c.beginPath(); c.arc(px, py, rr, 0, TAU); c.fill();
      }
    }
    c.restore();
  }
  // ------------------------------------------------------------ fuse HUD (burning ember fuse)
  let lowPulse = 0, lastState = null;

  function drawFuseHud(c, st, tAnim, ratio, out, dt) {
    const W = B.w, ui = B.ui, ss = B.ss;
    const left = ss.left + 18 * ui, right = W - ss.right - 18 * ui, mid = (left + right) / 2;
    const colText = 'rgba(255,236,208,0.95)', colDim = 'rgba(255,226,192,0.8)';
    const status = String(st.status || '');
    c.save();
    if (status === 'over') c.globalAlpha = .45;
    let y = B.hudY;
    if (!hasHudDom()) {
      const a0 = ss.top + 10 * ui, f1 = Math.round(11 * ui), f2 = Math.round(26 * ui), f3 = Math.round(1.35 * f2);
      c.textBaseline = 'top'; c.font = '800 ' + f1 + 'px ' + FONT; c.fillStyle = colDim;
      c.textAlign = 'left'; c.fillText('SCORE', left, a0);
      c.textAlign = 'center'; c.fillText('POT', mid, a0);
      c.textAlign = 'right'; c.fillText('TIER', right, a0);
      const gy = a0 + f1 + 5 * ui;
      c.save(); c.translate(left, gy + f2 / 2); c.scale(1 + .14 * scorePulse, 1 + .14 * scorePulse);
      c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = '900 ' + f2 + 'px ' + FONT; c.fillStyle = colText;
      c.fillText(String(Math.round(hudScore)), 0, 0); c.restore();
      c.save(); c.translate(mid, gy + f3 / 2); c.scale(1 + .16 * potPulse, 1 + .16 * potPulse);
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 ' + f3 + 'px ' + FONT;
      c.fillStyle = rgba(whitec(accent, .35), pileAmt < .5 ? .6 : 1); c.fillText(String(Math.round(hudPot)), 0, 0); c.restore();
      c.textAlign = 'right'; c.textBaseline = 'middle'; c.font = '900 ' + f2 + 'px ' + FONT; c.fillStyle = rgba(whitec(accent, .35), 1);
      c.fillText(String(Math.max(0, Math.floor(Number(st.tier) || 0))), right, gy + f2 / 2);
      y = gy + f3 + 8 * ui;
    }
    const fv = Math.max(0, Number(st.fuse) || 0);
    const danger = ratio <= .3 && status === 'playing' || (ratio <= .3 && status !== 'over' && ratio > 0);
    const warn = !danger && ratio <= .55;
    const fcol = danger ? [255, 88, 64] : warn ? [255, 164, 60] : accent;
    const wave = Math.sin(TAU * lowBeat);
    const beat = danger ? (.74 + .26 * wave) : 1;
    const xw = Math.min(right - left, 430 * ui), x0 = mid - xw / 2;
    const TH = Math.max(16, Math.round(18 * ui)), top = y, cy = top + TH / 2, cordH = TH * .58;
    const bx0 = x0 + 9 * ui, bx1 = x0 + xw - 9 * ui, bl = Math.max(1, bx1 - bx0);
    const tipX = bx0 + bl * clamp(ratio, 0, 1);
    // danger glow around the trough (pulses with the beat)
    if (danger) {
      c.save(); c.globalCompositeOperation = 'lighter';
      const g = c.createRadialGradient(mid, cy, xw * .16, mid, cy, xw * .66);
      g.addColorStop(0, rgba([255, 70, 46], 0));
      g.addColorStop(.58, rgba([255, 70, 46], (.10 + .22 * lowPulse) * beat));
      g.addColorStop(1, rgba([255, 70, 46], 0));
      c.fillStyle = g; roundRectPath(c, x0 - 34 * ui, top - 30 * ui, xw + 68 * ui, TH + 60 * ui, (TH + 60 * ui) / 2); c.fill();
      c.restore();
    }
    // brass gutter trough
    let g = c.createLinearGradient(0, top, 0, top + TH);
    g.addColorStop(0, 'rgba(10,6,3,0.94)'); g.addColorStop(.32, 'rgba(40,23,12,0.95)'); g.addColorStop(.7, 'rgba(72,46,24,0.95)'); g.addColorStop(1, 'rgba(20,11,6,0.96)');
    c.fillStyle = g; roundRectPath(c, x0, top, xw, TH, TH / 2); c.fill();
    g = c.createLinearGradient(0, top - 1, 0, top + TH + 1);
    g.addColorStop(0, 'rgba(255,228,164,0.8)'); g.addColorStop(.2, 'rgba(198,142,64,0.66)'); g.addColorStop(.55, 'rgba(94,58,24,0.62)'); g.addColorStop(.86, 'rgba(28,15,6,0.78)'); g.addColorStop(1, 'rgba(8,4,2,0.94)');
    c.lineWidth = Math.max(1.2, 1.5 * ui); c.strokeStyle = danger ? rgba(mixc([196, 96, 60], [255, 130, 96], .5 + .5 * wave), .8 + .2 * beat) : g;
    roundRectPath(c, x0, top, xw, TH, TH / 2); c.stroke();
    // inside the trough: ash cord, live braided cord, ember tip, sparks
    c.save();
    roundRectPath(c, x0 + 2.2, top + 2.2, xw - 4.4, TH - 4.4, (TH - 4.4) / 2); c.clip();
    g = c.createLinearGradient(0, top, 0, top + 5 * ui);
    g.addColorStop(0, 'rgba(0,0,0,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.fillRect(x0, top, xw, 5 * ui);
    // spent ash cord (right of the burning tip)
    if (bx1 - tipX > .6) {
      const ay = cy - cordH * .36, ah = cordH * .72;
      g = c.createLinearGradient(0, ay, 0, ay + ah);
      g.addColorStop(0, '#928880'); g.addColorStop(.35, '#655d55'); g.addColorStop(.8, '#3c3630'); g.addColorStop(1, '#221d19');
      c.fillStyle = g; roundRectPath(c, tipX, ay, bx1 - tipX, ah, ah / 2); c.fill();
      c.fillStyle = 'rgba(224,216,206,0.5)';
      const stp = Math.max(7 * ui, 8);
      for (let fx = tipX + stp * .7, n = 0; fx < bx1 - 3 * ui && n < 40; fx += stp, n++) {
        const fy = ay + ah * (.18 + .5 * (((n * 5) % 7) / 7));

        c.fillRect(fx, fy, Math.min(stp * .6, bx1 - fx - 1), Math.max(.8, 1.2 * ui));
      }
    }
    // live cord (left of the tip)
    if (tipX - bx0 > .6) {
      const ly = cy - cordH * .5, lh = cordH;
      g = c.createLinearGradient(0, ly, 0, ly + lh);
      g.addColorStop(0, '#2a1408'); g.addColorStop(.28, '#7e4016'); g.addColorStop(.5, '#b45c1e'); g.addColorStop(.74, '#6a3210'); g.addColorStop(1, '#1c0d06');
      c.fillStyle = g; roundRectPath(c, bx0, ly, tipX - bx0, lh, cordH * .42); c.fill();
      c.lineCap = 'round';
      const stp = Math.max(4.6, 5.4 * ui);
      for (let p = bx0 + stp * .6; p < tipX + stp * .2; p += stp) {
        c.strokeStyle = 'rgba(18,8,4,0.6)'; c.lineWidth = Math.max(.8, 1.05 * ui);
        c.beginPath(); c.moveTo(p - stp * .18, ly + lh * .86); c.lineTo(p + stp * .26, ly + lh * .14); c.stroke();
        c.strokeStyle = 'rgba(255,188,110,0.22)'; c.lineWidth = Math.max(.5, .6 * ui);
        c.beginPath(); c.moveTo(p - stp * .02, ly + lh * .84); c.lineTo(p + stp * .4, ly + lh * .14); c.stroke();
      }
      // scorched zone just behind the ember
      const sc = Math.min(28 * ui, tipX - bx0);
      if (sc > 1.5) {
        g = c.createLinearGradient(tipX - sc, 0, tipX, 0);
        g.addColorStop(0, 'rgba(10,4,2,0)'); g.addColorStop(.55, 'rgba(10,4,2,0.55)'); g.addColorStop(1, 'rgba(8,3,1,0.9)');
        c.fillStyle = g; c.fillRect(tipX - sc, ly - 1, sc, lh + 2);
      }
      // low-fuse heat wave running down the cord
      if (danger) {
        c.save(); c.globalCompositeOperation = 'lighter';
        g = c.createLinearGradient(bx0, 0, tipX, 0);
        const aa = .10 + .18 * lowPulse;
        g.addColorStop(0, rgba([255, 70, 40], 0)); g.addColorStop(.62, rgba([255, 84, 44], aa * .55)); g.addColorStop(1, rgba([255, 130, 66], aa * 1.7));
        c.fillStyle = g; roundRectPath(c, bx0 + 1, ly + lh * .12, Math.max(0, tipX - bx0 - 2), lh * .76, lh * .38); c.fill();
        c.restore();
      }
    }
    // burning tip: ember glow, white-hot core, flying sparks
    if (ratio > 0.001) {
      c.save(); c.globalCompositeOperation = 'lighter';
      const tr = cordH * (1.5 + .25 * Math.sin(17 * tAnim));
      let rg = c.createRadialGradient(tipX, cy, 0, tipX, cy, tr * 2.3);
      rg.addColorStop(0, 'rgba(255,246,214,0.95)'); rg.addColorStop(.2, 'rgba(255,196,96,0.82)'); rg.addColorStop(.5, 'rgba(255,96,32,0.42)'); rg.addColorStop(1, 'rgba(255,60,20,0)');
      c.fillStyle = rg; c.beginPath(); c.arc(tipX, cy, tr * 2.3, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,252,236,' + (.72 + .28 * Math.sin(21 * tAnim)).toFixed(3) + ')';
      c.beginPath(); c.arc(tipX - .6 * ui, cy + .3 * ui, Math.max(1.4, cordH * .24), 0, TAU); c.fill();
      c.restore();
      for (let k = 0; k < 5; k++) {
        const ph = (tAnim * (1.5 + .33 * k) + k * .29) % 1;
        const sx = tipX + ph * (13 + 8 * k) * ui + Math.sin(8 * tAnim + k * 2) * 2 * ui;
        const sy = cy - 2 * ui - ph * (8 + 4 * (k % 3)) * ui + 3 * ui * ph * ph;
        const al = (1 - ph) * (danger ? 1 : .8);
        if (al <= .02) continue;
        c.fillStyle = 'rgba(255,' + Math.round(150 + 44 * (1 - ph)) + ',70,' + al.toFixed(3) + ')';
        c.beginPath(); c.arc(sx, sy, (1.7 - 1.1 * ph) * ui, 0, TAU); c.fill();
      }
    }
    c.restore();
    // brass clamps at both ends
    for (let e = 0; e < 2; e++) {
      const cxp = e ? x0 + xw - 8 * ui : x0 + .8 * ui, cg = c.createLinearGradient(cxp, 0, cxp + 7.2 * ui, 0);
      cg.addColorStop(0, '#3a2008'); cg.addColorStop(.35, '#f0c060'); cg.addColorStop(.6, '#a86e22'); cg.addColorStop(1, '#42240a');
      c.fillStyle = cg; roundRectPath(c, cxp, top - 1.6 * ui, 7.2 * ui, TH + 3.2 * ui, 2.4 * ui); c.fill();
      c.fillStyle = 'rgba(255,246,206,0.9)'; c.beginPath(); c.arc(cxp + 3.6 * ui, cy - TH * .2, Math.max(.8, 1.05 * ui), 0, TAU); c.fill();
      c.fillStyle = 'rgba(38,20,8,0.85)'; c.beginPath(); c.arc(cxp + 3.6 * ui, cy + TH * .2, Math.max(.8, 1.05 * ui), 0, TAU); c.fill();
    }
    // wisps of smoke: light when low, heavy when burnt out
    if (danger || out) {
      for (let k = 0; k < 3; k++) {
        const ph = (tAnim * (.5 + .12 * k) + k * .31) % 1;
        const sx = (out || ratio <= .001 ? bx1 - 6 * ui : tipX) + Math.sin(5 * tAnim + k * 2) * 4 * ui * ph + ph * ph * 10 * ui;
        const sy = top - 2 * ui - ph * 17 * ui;
        const al = Math.min(.34, (out ? .55 : lowFuse * .7) * ph * (1 - ph) * 2.2);
        if (al <= .012) continue;
        c.fillStyle = 'rgba(214,204,192,' + al.toFixed(3) + ')'; c.beginPath(); c.arc(sx, sy, (1.2 + 2.6 * ph) * ui, 0, TAU); c.fill();
      }
    }
    // labels
    const fs = Math.max(11, Math.round(11.5 * ui)), ly2 = top + TH + 7 * ui + fs / 2;
    c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = '900 ' + fs + 'px ' + FONT;
    c.fillStyle = danger ? rgba([255, 132, 110], .78 + .22 * beat) : (warn ? rgba([255, 186, 120], .92) : colDim);
    c.fillText('FUSE', x0, ly2);
    c.textAlign = 'right'; c.font = '900 ' + Math.round(1.1 * fs) + 'px ' + FONT;
    c.fillStyle = danger ? rgba([255, 150, 124], .88 + .12 * beat) : colText;
    c.fillText(fv.toFixed(1) + 's', x0 + xw, ly2);
    c.restore();
  }

  // ------------------------------------------------------------ game-over spill (coins pour out of the tray)
  function spillAnchor(rot) {
    const s = SPILL_SRC, ax = -s.x, ay = -92 - s.y, cs = Math.cos(rot), sn = Math.sin(rot);
    return { x: s.x + ax * cs - ay * sn, y: s.y + ax * sn + ay * cs };
  }
  function spillFloor() {
    if (!B) return 110;
    if (B.h > .95 * B.w) { const t = (.4 * B.h - 12 - B.oy - B.cy) / B.s; if (t > -96 && t < 100) return t; }
    return clamp((B.h - 10 * B.ui - B.oy - B.cy) / B.s - 4, 104, 116);
  }
  function startSpill(wasFuse) {
    if (spill) return;
    const coins = [];
    for (let i = 0; i < pile.length; i++) {
      const s = pileSlot(i);
      coins.push({ x: s.x, y: s.y, vx: 0, vy: 0, rot: rand(-1, 1), vr: 0, rel: .1 + rand(0, .42), on: false, rest: false, z: rand(.84, 1.08) });
    }
    spill = { t: 0, coins: coins, wasFuse: !!wasFuse, tip: 0, done: false };
    pile.length = 0; lifts.length = 0;
    hideSpillOverlay();
    if (!spillTimer && typeof setTimeout === 'function' && typeof document !== 'undefined') {
      try { spillTimer = setTimeout(spillProbe, 230); } catch (err) { spillTimer = 0; }
    }
  }
  function spillStep(dt) {

    if (!spill) return;
    spill.t += dt;
    const a = spill.t, o = clamp(a / .42, 0, 1);
    spill.tip = 1 - Math.pow(1 - o, 3);
    const rot = .24 * spill.tip, floorY = spillFloor();
    const rightX = B ? (.5 * B.w - 10 * B.ui - B.ox) / B.s : 140;
    for (let i = 0; i < spill.coins.length; i++) {
      const c = spill.coins[i];
      if (c.rest) continue;
      if (c.on) {
        c.vy += 460 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.vr * dt;
        if (c.x > rightX - 5) { c.x = rightX - 5; c.vx = -.4 * Math.abs(c.vx); c.vr *= .6; }
        if (c.x < 5 - rightX) { c.x = 5 - rightX; c.vx = .4 * Math.abs(c.vx); c.vr *= .6; }
        if (c.y > floorY) {
          c.y = floorY;
          if (Math.abs(c.vy) > 26) { c.vy = -.42 * c.vy; c.vx *= .72; c.vr = .12 * c.vx + rand(-3, 3); }
          else {
            c.vy = 0; c.vx *= Math.max(0, 1 - 5.5 * dt); c.vr *= Math.max(0, 1 - 6 * dt);
            if (Math.abs(c.vx) < 2.2) { c.vx = 0; c.rest = true; }
          }
        }
      } else if (a >= c.rel) {
        c.on = true;
        const sp = spillAnchor(rot);
        c.x = sp.x + rand(-5, 5); c.y = sp.y + rand(-5, 5); c.vx = rand(-95, 60); c.vy = rand(-150, -30); c.vr = rand(-9, 9);
      }
    }
    if (a > 4.2) spill.done = true;
  }
  function drawSpillScene(c, tAnim, out) {
    const rot = .24 * spill.tip, s = SPILL_SRC;
    c.save(); c.translate(s.x, s.y); c.rotate(rot); c.translate(-s.x, -s.y);
    drawFloor(c); drawTraySprite(c); drawCandleSprite(c);
    drawFlame(c, tAnim, 1, !!out, 0);
    c.restore();
    drawRings(c);
  }
  function drawSpillCoins(c) {
    for (let i = 0; i < spill.coins.length; i++) {
      const a = spill.coins[i];
      if (a.on) drawCoin(c, a.x, a.y, a.rot, COIN_VIS * a.z, 1, 0, 1, true);
    }
  }
  function ensureSpillOverlay() {
    if (spillOverlay) return true;
    if (typeof document === 'undefined' || !document.createElement || !document.body) return false;
    try {
      spillOverlay = document.createElement('canvas');
      spillOverlay.id = 'greed-spill';
      spillOverlay.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:none;pointer-events:none;z-index:25';
      const host = (document.getElementById && document.getElementById('app')) || document.body;
      host.appendChild(spillOverlay);
      spillCtx = spillOverlay.getContext('2d');
      if (!spillCtx) { spillOverlay = null; return false; }
      return true;
    } catch (err) { spillOverlay = null; spillCtx = null; return false; }
  }
  function hideSpillOverlay() {
    spillShown = false;
    if (spillOverlay) { try { spillOverlay.style.display = 'none'; } catch (err) { /* ignore */ } }
  }
  function showSpillOverlay() {
    if (!spillOverlay && !ensureSpillOverlay()) return false;
    if (!spillOverlay || !spillCtx || !B) return false;
    const w = Math.max(1, Math.round(B.w * B.dpr)), h = Math.max(1, Math.round(B.h * B.dpr));
    if (spillOverlay.width !== w) spillOverlay.width = w;
    if (spillOverlay.height !== h) spillOverlay.height = h;
    try { spillOverlay.style.display = 'block'; } catch (err) { /* ignore */ }
    spillShown = true;
    return true;
  }
  function endScreenVisible() {
    try {
      const t = typeof document !== 'undefined' && document.getElementById ? document.getElementById('screen-end') : null;
      return !!(t && t.hidden === false && t.getBoundingClientRect);
    } catch (err) { return false; }
  }
  function spillProbe() {
    spillTimer = 0;
    if (!spill || spill.done || !lastState) { endHold = false; return; }
    if (endScreenVisible()) {
      endHold = true;
      if (!showSpillOverlay()) { endHold = false; return; }
      startSpillLoop();
      return;
    }
    if (++spillTries < 24 && typeof setTimeout === 'function') {
      try { spillTimer = setTimeout(spillProbe, 80); } catch (err) { spillTimer = 0; }
    } else { endHold = false; }
  }
  function startSpillLoop() {
    if (typeof requestAnimationFrame !== 'function' || spillRaf) return;
    spillLast = 0;
    spillRaf = requestAnimationFrame(spillFrame);
  }
  function stopSpillLoop() {
    if (spillRaf && typeof cancelAnimationFrame === 'function') { try { cancelAnimationFrame(spillRaf); } catch (err) { /* ignore */ } }
    spillRaf = 0; endHold = false;
    if (spillTimer) { try { clearTimeout(spillTimer); } catch (err) { /* ignore */ } spillTimer = 0; }
  }
  let spillOverlayStep = 0;
  function spillFrame(ts) {
    spillRaf = 0;
    if (!(spill && lastState && B && endScreenVisible())) { endHold = false; hideSpillOverlay(); return; }
    const now = Number.isFinite(ts) ? ts : 0;
    const dt = spillLast ? clamp((now - spillLast) / 1000, 0, .05) : .016;
    spillLast = now;
    if (!spill.done) {
      spillOverlayStep += dt;
      if (spillCtx && spillShown) {
        const W = B.w, H = B.h;
        try {
          spillCtx.setTransform(B.dpr, 0, 0, B.dpr, 0, 0);
          spillCtx.globalAlpha = 1; spillCtx.globalCompositeOperation = 'source-over'; spillCtx.shadowBlur = 0;
          spillCtx.clearRect(0, 0, W, H);
          if (tableCv) spillCtx.drawImage(tableCv, 0, 0, W, H);
          spillCtx.save(); spillCtx.translate(B.cx, B.cy); spillCtx.scale(B.s, B.s);
          spillStep(dt);
          drawSpillScene(spillCtx, spillOverlayStep, spill.wasFuse);
          drawSpillCoins(spillCtx);
          drawParts(spillCtx);
          spillCtx.restore();
        } catch (err) { /* ignore overlay errors */ }
      }
    }
    spillRaf = requestAnimationFrame(spillFrame);
  }

  // ------------------------------------------------------------ composed frames
  function paintWorld(c, st, dt, tAnim, status, ratio, out, fuseVal) {
    drawFloor(c);
    drawTraySprite(c);
    drawCandleLight(c, tAnim);
    drawTrayFlash(c);
    if (lowFuse > 0) {
      c.save(); c.beginPath(); c.arc(0, 0, 99.3, 0, TAU); c.clip();
      const g = c.createRadialGradient(30, -64, 4, 30, -54, 150);
      const a = lowFuse * (.13 + .10 * lowPulse);
      g.addColorStop(0, rgba([255, 80, 50], a)); g.addColorStop(.5, rgba([255, 70, 44], a * .5)); g.addColorStop(1, rgba([255, 70, 44], 0));
      c.fillStyle = g; c.fillRect(-100, -100, 200, 200);
      c.restore();
    }
    drawPile(c, dt);
    drawRings(c);
    drawHazards(c, st.hazards, dt, tAnim, status);
    drawScatterCoins(c, st, tAnim);
    drawPlayer(c, st, tAnim);
    drawParts(c);
    if (lowFuse > 0) {

      c.save(); c.globalCompositeOperation = 'lighter';
      c.strokeStyle = rgba([255, 84, 56], (.18 + .3 * lowPulse) * lowFuse); c.lineWidth = 2.6;
      c.beginPath(); c.arc(0, 0, 101.2, 0, TAU); c.stroke();
      c.restore();
    }
    drawTierFlash(c);
    drawCandleSprite(c);
    drawFlame(c, tAnim, ratio, out, fuseVal);
  }

  function paintAll(st, dt, tAnim, status, ratio, out, fuseVal) {
    const c = ctx, W = B.w, H = B.h;
    c.setTransform(B.dpr, 0, 0, B.dpr, 0, 0);
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.shadowBlur = 0; c.shadowColor = 'transparent';
    if (tableCv) c.drawImage(tableCv, 0, 0, W, H);
    else { c.fillStyle = '#22130a'; c.fillRect(0, 0, W, H); }
    let shx = 0, shy = 0;
    if (shakeDur > 0) {
      const k = 1 - shakeT / shakeDur, amp = shakeMag * k * k, a = Math.random() * TAU;
      shx = Math.cos(a) * amp; shy = Math.sin(a) * amp;
    }
    let zoom = 1;
    if (bankBeat > 0) { const k = 1 - bankBeat / BANK_BEAT; zoom = 1 + .03 * Math.sin(Math.PI * k); }
    c.save();
    c.translate(B.cx + shx, B.cy + shy);
    c.scale(B.s * zoom, B.s * zoom);
    if (spill && status === 'over') {
      drawSpillScene(c, tAnim, spill.wasFuse);
      drawSpillCoins(c);
      drawParts(c);
    } else {
      paintWorld(c, st, dt, tAnim, status, ratio, out, fuseVal);
    }
    c.restore();
    // golden flash around the edges when a bank lands
    if (bankFlash > 0) {
      c.save(); c.globalCompositeOperation = 'lighter';
      const g = c.createRadialGradient(W / 2, H * .46, Math.min(W, H) * .2, W / 2, H * .5, Math.max(W, H) * .74);
      g.addColorStop(0, 'rgba(255,222,140,' + (.07 * bankFlash).toFixed(3) + ')');
      g.addColorStop(.62, 'rgba(255,214,110,' + (.16 * bankFlash).toFixed(3) + ')');
      g.addColorStop(.86, 'rgba(255,228,160,' + (.42 * bankFlash).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(255,242,204,' + (.72 * bankFlash).toFixed(3) + ')');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.restore();
    }
    // low fuse danger frame: pulsing red edges and a red wash from the top
    if (lowFuse > 0) {
      const t = lowFuse * (.5 + .5 * lowPulse);
      let g = c.createRadialGradient(W / 2, H / 2, .4 * Math.min(W, H), W / 2, H / 2, .78 * Math.max(W, H));
      g.addColorStop(0, 'rgba(236,76,64,0)'); g.addColorStop(1, 'rgba(236,76,64,' + (.2 * t).toFixed(3) + ')');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      g = c.createLinearGradient(0, 0, 0, Math.min(H * .24, 210 * B.ui));
      g.addColorStop(0, 'rgba(255,70,50,' + (.14 * t).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,70,50,0)');
      c.fillStyle = g; c.fillRect(0, 0, W, Math.min(H * .24, 210 * B.ui));
    }
    if (hitFlash > .01) {
      c.fillStyle = 'rgba(232,62,60,' + Math.min(.5, .24 * hitFlash).toFixed(3) + ')';
      c.fillRect(0, 0, W, H);
    }
    drawFuseHud(c, st, tAnim, ratio, out, dt);
  }

  // ------------------------------------------------------------ frame entry
  function draw(st, dt, events) {
    if (!st) return;
    dt = clamp(Number(dt) || 0, 0, .05);
    if (!B) { try { layout(); } catch (err) { /* ignore */ } }
    if (!B) return;
    if (!tableCv) tableCv = buildTable();
    clock += dt;
    const tAnim = clock, tState = Number(st.timeSec) || 0;
    const status = String(st.status || '');
    lastState = st;
    audioLink.status = status;
    audioLink.fuse = Math.max(0, Number(st.fuse) || 0);
    audioLink.fuseMax = Math.max(.001, Number(st.fuseMax) || 8);
    audioLink.t = tState;
    const tier = Math.max(0, Math.floor(Number(st.tier) || 0));
    if (tier !== lastTier) { lastTier = tier; refreshAccent(tier); }
    if (status === 'playing' && lastStatus !== 'playing') fireSound('start', null);
    lastStatus = status;
    if (!begun || tState + .25 < lastTime || (status !== 'over' && spill)) resetRun(st, status);
    lastTime = tState;
    if (Array.isArray(events)) for (let i = 0; i < events.length; i++) { if (events[i] && events[i].type) onEvent(events[i], st, tAnim); }
    stepTimers(dt);
    stepParticles(dt);
    stepRings(dt);
    // bank slow-motion beat: the world zoom breathes in paintAll while bankBeat runs
    const sc = Number(st.score) || 0, po = Number(st.pot) || 0;
    hudScore += (sc - hudScore) * Math.min(1, 12 * dt); if (Math.abs(sc - hudScore) < .4) hudScore = sc;
    hudPot += (po - hudPot) * Math.min(1, 14 * dt); if (Math.abs(po - hudPot) < .4) hudPot = po;
    const pT = clamp(po / 150, 0, 1);
    pileAmt += (pT - pileAmt) * Math.min(1, 6 * dt);
    const fmax = Number(st.fuseMax) > 0 ? Number(st.fuseMax) : 8;
    const fuseVal = Math.max(0, Number(st.fuse) || 0);
    const ratio = clamp(fuseVal / fmax, 0, 1);
    lowFuse = status === 'playing' && ratio < .3 ? clamp((.3 - ratio) / .22, .12, 1) : 0;
    const dangerOn = status === 'playing' && ratio <= .3;
    lowBeat = dangerOn ? (lowBeat + dt * (3.4 + 6.4 * lowFuse)) % 1 : 0;
    lowPulse = dangerOn ? Math.pow(.5 + .5 * Math.sin(TAU * lowBeat), 1.6) : 0;
    updatePlayer(dt, st, tAnim);
    checkNearMiss(dt, st);
    emitAmbient(dt, st, status);
    emitTrail(dt, st);
    if (spill && status === 'over' && !spillRaf) spillStep(dt);
    const out = fuseOut > 0;
    paintAll(st, dt, tAnim, status, ratio, out, fuseVal);
  }

  parseLooks();
  refreshAccent(0);
  return {
    resize: function () { layout(); },
    draw: draw,
    screenToWorld: function (x, y) {
      if (!B) layout();
      return { x: (x - B.ox - B.cx) / B.s, y: (y - B.oy - B.cy) / B.s };
    },
    setCosmetics: function (ids) {
      const a = ids && typeof ids === 'object' ? ids : {};
      for (const cat in eq) {
        const v = a[cat], id = typeof v === 'string' ? v : v && typeof v.id === 'string' ? v.id : null;
        const it = id ? getCosmetic(id) : null;
        if (it && it.category === cat) eq[cat] = it.id;
        else if (cat === 'theme' && themeKnown(id)) eq[cat] = id;
        else eq[cat] = DEFAULTS[cat];
      }
      applyCosmetics();
    }
  };
}

