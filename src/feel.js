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

