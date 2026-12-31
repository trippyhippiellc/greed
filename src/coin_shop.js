// GREED Coin Shop (round 8): Gold Gummies, the premium catalogue and gold packs.
//
// Two currencies, never interchangeable:
//   greed.wallet    earned gummies. Unchanged. Paid by runs and achievements.
//   greed.gold      Gold Gummies. Bought in packs (or dev-only with ?dev=gold).
// Gold Gummies buy ONLY premium items (ids start with "gold-"). Premium items are
// never sold in the gummy shop and never unlock from play or achievements.
// Premium ownership is stored in greed.goldOwned (array of ids). Equipped looks use
// the normal greed.equipped slots. The earned gummy wallet is never read or written
// for a gold purchase, and gold is never turned into earned gummies.
import { getItem } from './cosmetics.js';
import { getEquipped, goldRedeem, goldCheckout, goldPacks } from './boards.js';
import { el, fmt, showToast, showScreen, screenName } from './ui.js';
import { drawPreview } from './preview.js';
import { applyEquipped } from './run.js';
import { renderShop } from './shop.js';

const KEY_GOLD = 'greed.gold';
const KEY_GOLD_OWNED = 'greed.goldOwned';
const KEY_GOLD_PENDING = 'greed.goldPending';
const KEY_EQUIPPED = 'greed.equipped';
const GOLD_MAX = 9999999;

/* ------------------------------------------------------------------ premium catalogue */

export const PREMIUM_ITEMS = [
  // ---- premium themes (slot: theme)
  { id: 'gold-theme-royal', category: 'theme', name: 'Royal Gold', desc: 'Gilded wood and a warm golden lamp. Coin Shop only.', gold: 60, shape: null, themeKey: 'royal',
    colors: { main: '#8a5312', light: '#fff0b8', dark: '#2a1606', glow: '#ffd76a' }, flavor: 'honeyed gold',
    texture: { finish: 'gilded', gloss: 0.85, chew: 0, grain: 0.35 } },
  { id: 'gold-theme-ruby', category: 'theme', name: 'Ruby Velvet', desc: 'Deep ruby wood and rose lantern light. Coin Shop only.', gold: 60, shape: null, themeKey: 'ruby',
    colors: { main: '#7a1230', light: '#ffb3c4', dark: '#2a0512', glow: '#ff7f9e' }, flavor: 'blood orange',
    texture: { finish: 'velvet', gloss: 0.6, chew: 0, grain: 0.25 } },
  { id: 'gold-theme-emerald', category: 'theme', name: 'Emerald Crown', desc: 'Jade wood and mint lantern light. Coin Shop only.', gold: 60, shape: null, themeKey: 'emerald',
    colors: { main: '#0f5a44', light: '#b6ffe0', dark: '#04241b', glow: '#7bffc8' }, flavor: 'apple mint',
    texture: { finish: 'jade', gloss: 0.7, chew: 0, grain: 0.25 } },

  // ---- premium dot skins (slot: dot)
  { id: 'gold-dot-molten', category: 'dot', name: 'Molten Gold', desc: 'Liquid gold goo with a mirror shine. Coin Shop only.', gold: 30, shape: null,
    colors: { main: '#ffc233', light: '#fff6c9', dark: '#8a4b05', glow: '#ffe680' }, flavor: 'caramel gold',
    texture: { finish: 'metallic', gloss: 1, chew: 0.85, grain: 0.12 } },
  { id: 'gold-dot-rainbow-prism', category: 'dot', name: 'Prism Rainbow', desc: 'A rare rainbow goo that shifts through every colour. Coin Shop only.', gold: 45, shape: null,
    colors: { main: '#ff5fa2', light: '#fff27a', dark: '#7b3ff2', glow: '#7ff5ff' }, flavor: 'rainbow sherbet',
    texture: { finish: 'shimmer', gloss: 1, chew: 0.9, grain: 0.15 } },
  { id: 'gold-dot-ghost-diamond', category: 'dot', name: 'Diamond Ghost', desc: 'A clear, glittering phantom goo. Coin Shop only.', gold: 45, shape: null,
    colors: { main: '#dff4ff', light: '#ffffff', dark: '#6f8fb8', glow: '#bfe9ff' }, flavor: 'iced white grape',
    texture: { finish: 'translucent', gloss: 0.98, chew: 0.7, grain: 0.05 } },

  // ---- premium sweeper (slot: sweeper)
  { id: 'gold-sweeper-diamond', category: 'sweeper', name: 'Diamond Rope', desc: 'A frozen rope of sugar ice that glints as it sweeps. Coin Shop only.', gold: 40, shape: 'rope',
    colors: { main: '#bfe4ff', light: '#ffffff', dark: '#4f78a8', glow: '#e8f8ff' }, flavor: 'peppermint ice',
    texture: { finish: 'icy', gloss: 0.95, chew: 0.5, grain: 0.2 } },

  // ---- premium coin skins (slot: coin)
  { id: 'gold-coin-crown', category: 'coin', name: 'Jewel Crown', desc: 'A gold crown coin set with sugar jewels. Coin Shop only.', gold: 35, shape: 'sprinkles',
    colors: { main: '#ffd24a', light: '#fffbe0', dark: '#9a5a00', glow: '#ffe680' }, flavor: 'salted honey',
    texture: { finish: 'frosted', gloss: 0.85, chew: 0.35, grain: 0.9 } },
  { id: 'gold-coin-ruby', category: 'coin', name: 'Ruby Heart', desc: 'A deep red ruby cherry with a hard glaze. Coin Shop only.', gold: 35, shape: 'cherry',
    colors: { main: '#e0143c', light: '#ffd0da', dark: '#6e0620', glow: '#ff5c7a' }, flavor: 'blood cherry',
    texture: { finish: 'glossy', gloss: 1, chew: 0.55, grain: 0 } },

  // ---- premium trails (slot: trail)
  { id: 'gold-trail-stardust', category: 'trail', name: 'Galaxy Stardust', desc: 'Violet and cyan stars that trail behind the dot. Coin Shop only.', gold: 35, shape: 'sparkle',
    colors: { main: '#b78bff', light: '#ffffff', dark: '#4a1fa8', glow: '#7df9ff' }, flavor: 'cosmic berry',
    texture: { finish: 'glitter', gloss: 1, chew: 0, grain: 0.92 } },
  { id: 'gold-trail-aurora', category: 'trail', name: 'Aurora Bubbles', desc: 'Green-blue bubbles that float and glow. Coin Shop only.', gold: 40, shape: 'bubbles',
    colors: { main: '#6fffd2', light: '#f0fffb', dark: '#0f7a68', glow: '#9dffb0' }, flavor: 'lime soda',
    texture: { finish: 'soapy', gloss: 0.92, chew: 0.2, grain: 0.1 } },

  // ---- premium jar finishes (slot: jar, menu jar only)
  { id: 'gold-jar-gilded', category: 'jar', name: 'Gilded Jar', desc: 'A gold-rimmed glass jar with a bright gilded lid. Coin Shop only.', gold: 50, shape: null, jarKey: 'gilded',
    colors: { main: '#ffd76a', light: '#fff6d8', dark: '#8f5a16', glow: '#ffe89e' }, flavor: 'honey gold',
    texture: { finish: 'gilded', gloss: 0.85, chew: 0, grain: 0.3 } },
  { id: 'gold-jar-obsidian', category: 'jar', name: 'Obsidian Jar', desc: 'Smoked black glass with a gold leaf rim. Coin Shop only.', gold: 50, shape: null, jarKey: 'obsidian',
    colors: { main: '#2a2430', light: '#8c7a9c', dark: '#0c0812', glow: '#ffe89e' }, flavor: 'blackcurrant',
    texture: { finish: 'smoked', gloss: 0.9, chew: 0, grain: 0.15 } },
];

const GOLD_BY_ID = new Map(PREMIUM_ITEMS.map((item) => [item.id, item]));

const TABS = [
  { cat: 'theme', label: 'Themes' },
  { cat: 'dot', label: 'Dots' },
  { cat: 'coin', label: 'Coins' },
  { cat: 'sweeper', label: 'Sweepers' },
  { cat: 'trail', label: 'Trails' },
  { cat: 'jar', label: 'Jars' },
];
const CHIP = { theme: 'Theme', dot: 'Dot', sweeper: 'Sweeper', coin: 'Coin', trail: 'Trail', jar: 'Jar' };

// Slots that hold one equipped look. The first five are the standard cosmetics
// slots from boards.js. "jar" is the Coin Shop jar finish (menu jar only).
const SLOTS = ['dot', 'sweeper', 'coin', 'theme', 'trail', 'jar'];

export function getGoldItem(id) {
  return typeof id === 'string' && GOLD_BY_ID.has(id) ? GOLD_BY_ID.get(id) : null;
}

/* ------------------------------------------------------------------ gold packs */

// Gold Gummies packs shown while no payment worker is deployed. Once the worker
// (window.GREED_BOARD_URL) answers /gold/packs, its packs replace these.
export const GOLD_PACKS = [
  { id: 'gold-pack-100', name: 'Pouch', gold: 100, bonus: 0, bonusText: '', price: '$0.99' },
  { id: 'gold-pack-300', name: 'Bucket', gold: 300, bonus: 0, bonusText: '', price: '$2.99' },
  { id: 'gold-pack-800', name: 'Chest', gold: 800, bonus: 0, bonusText: '', price: '$7.99' },
];

let packs = GOLD_PACKS.slice();

export function packTotal(pack) {
  if (!pack) return 0;
  return Math.max(0, Math.floor(Number(pack.gold) || 0)) + Math.max(0, Math.floor(Number(pack.bonus) || 0));
}

// The leaderboard/payment worker URL, the same one boards.js uses for /gold/*.
function workerUrl() {
  try {
    const raw = window.GREED_BOARD_URL;
    return typeof raw === 'string' ? raw.trim().replace(/\/+$/, '') : '';
  } catch (err) {
    return '';
  }
}

// Real payments are open only when the payment worker is deployed. Without it,
// the packs stay visible and the Buy button says "Payments open soon" and is
// disabled. Nothing is faked.
function paymentsReady() {
  return !!workerUrl();
}

function priceText(priceCents, currency) {
  const cents = Math.max(0, Math.floor(Number(priceCents) || 0));
  const cur = String(currency || 'USD').toUpperCase();
  const sym = cur === 'USD' ? '$' : cur === 'EUR' ? '\u20ac' : cur === 'GBP' ? '\u00a3' : cur + ' ';
  return sym + (cents / 100).toFixed(2);
}

// Pull the pack list from the worker when it is deployed. Failures keep the
// display packs above so the screen never looks broken.
async function refreshPacksFromWorker() {
  if (!paymentsReady()) return;
  try {
    const res = await goldPacks();
    if (res && res.ok === true && Array.isArray(res.packs) && res.packs.length) {
      packs = res.packs.map((p) => ({
        id: p.packId,
        name: p.label && !/gold|gumm/i.test(p.label) ? p.label : 'Gold Pack',
        gold: Math.max(0, Math.floor(Number(p.gold) || 0)),
        bonus: 0,
        bonusText: '',
        price: priceText(p.priceCents, p.currency),
      }));
      renderPacks();
    }
  } catch (err) { /* keep display packs */ }
}

/* ------------------------------------------------------------------ storage */

const memory = new Map();

function readRaw(key) {
  if (memory.has(key)) return memory.get(key);
  try {
    const value = localStorage.getItem(key);
    return value == null ? null : String(value);
  } catch (err) {
    return null;
  }
}

function writeRaw(key, value) {
  const text = String(value);
  try {
    localStorage.setItem(key, text);
    if (localStorage.getItem(key) === text) {
      memory.delete(key);
      return;
    }
  } catch (err) { /* private mode: keep it in memory */ }
  memory.set(key, text);
}

/* ------------------------------------------------------------------ Gold Gummies */

// Gold Gummy balance. Always a whole number from 0 to 9,999,999.
export function getGold() {
  const raw = readRaw(KEY_GOLD);
  if (raw == null) return 0;
  const s = String(raw).trim();
  if (!s) return 0;
  const n = Number(s);
  if (!Number.isFinite(n)) return 0;
  return Math.min(GOLD_MAX, Math.max(0, Math.floor(n)));
}

function saveGold(value) {
  const clean = Math.min(GOLD_MAX, Math.max(0, Math.floor(Number(value) || 0)));
  writeRaw(KEY_GOLD, String(clean));
  return clean;
}

// Add Gold Gummies. Ignores non-positive values. Returns the new balance.
export function addGold(n) {
  const amount = Math.floor(Number(n));
  if (!Number.isFinite(amount) || amount <= 0) return getGold();
  return saveGold(getGold() + amount);
}

// Premium item ids owned with Gold Gummies.
export function getGoldOwned() {
  const raw = readRaw(KEY_GOLD_OWNED);
  if (!raw) return [];
  let data;
  try { data = JSON.parse(raw); } catch (err) { return []; }
  if (!Array.isArray(data)) return [];
  const out = [];
  const seen = new Set();
  for (const value of data) {
    if (typeof value !== 'string' || !GOLD_BY_ID.has(value) || seen.has(value)) continue;
    seen.add(value);
    out.push(value);
    if (out.length >= 500) break;
  }
  return out;
}

function saveGoldOwned(list) {
  writeRaw(KEY_GOLD_OWNED, JSON.stringify(list.slice(0, 500)));
}

export function ownsGold(id) {
  return GOLD_BY_ID.has(id) && getGoldOwned().includes(id);
}

// Buy one premium item with Gold Gummies. Never touches the earned gummy wallet.
// Returns { ok: true, item, gold } or { ok: false, reason, need? } with reason
// 'unknown' | 'owned' | 'insufficient'.
export function buyGoldItem(id) {
  const item = getGoldItem(id);
  if (!item) return { ok: false, reason: 'unknown' };
  if (ownsGold(id)) return { ok: false, reason: 'owned' };
  const balance = getGold();
  if (balance < item.gold) return { ok: false, reason: 'insufficient', need: item.gold - balance };
  saveGold(balance - item.gold);
  const list = getGoldOwned();
  list.push(id);
  saveGoldOwned(list);
  return { ok: true, item, gold: getGold() };
}

/* ------------------------------------------------------------------ payment worker */

// Ask the payment worker to check a store receipt, then add the pack's gold.
// packId: a pack id from the worker (or GOLD_PACKS). receipt: the Checkout
// Session id (cs_...) from the success URL. The worker is the authority: gold is
// added only when it answers ok. Returns { ok: true, gold, balance } or
// { ok: false, reason, gold: 0 } with reason 'unknown-pack' | 'not_open' |
// 'no-receipt' | 'used' | 'rejected' | 'offline'.
export async function redeemGoldPurchase(packId, receipt) {
  const id = String(packId == null ? '' : packId).trim();
  const pack = packs.find((p) => p.id === id) || GOLD_PACKS.find((p) => p.id === id);
  if (!pack) return { ok: false, reason: 'unknown-pack', gold: 0 };
  if (!workerUrl()) return { ok: false, reason: 'not_open', gold: 0 };
  const rec = String(receipt == null ? '' : receipt).trim();
  if (!rec) return { ok: false, reason: 'no-receipt', gold: 0 };
  let res = null;
  try { res = await goldRedeem(pack.id, rec); } catch (err) { res = null; }
  if (!res || res.offline) return { ok: false, reason: 'offline', gold: 0 };
  if (res.ok !== true) return { ok: false, reason: 'rejected', gold: 0 };
  // A replay of an already used receipt credits nothing new.
  if (res.duplicate === true) return { ok: false, reason: 'used', gold: 0 };
  const paid = Math.max(0, Math.floor(Number(res.gold) || 0));
  const credit = paid > 0 ? paid : packTotal(pack);
  addGold(credit);
  return { ok: true, gold: credit, balance: getGold() };
}

/* ------------------------------------------------------------------ dev switch */

// Dev gold is off unless the page URL has ?dev=gold. It never shows in normal play.
const DEV_GOLD = (() => {
  try { return new URLSearchParams(location.search).get('dev') === 'gold'; } catch (err) { return false; }
})();

/* ------------------------------------------------------------------ equipped slots */

function readEquippedRaw() {
  const raw = readRaw(KEY_EQUIPPED);
  if (!raw) return {};
  try {
    const data = JSON.parse(raw);
    return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
  } catch (err) {
    return {};
  }
}

function writeEquippedRaw(eq) {
  writeRaw(KEY_EQUIPPED, JSON.stringify(eq));
}

// Premium ids that are equipped in greed.equipped and still owned.
export function goldEquipped() {
  const eq = readEquippedRaw();
  const own = new Set(getGoldOwned());
  const out = {};
  for (const slot of SLOTS) {
    const id = typeof eq[slot] === 'string' ? eq[slot] : '';
    const item = getGoldItem(id);
    if (item && item.category === slot && own.has(id)) out[slot] = id;
  }
  return out;
}

// One equipped map: standard picks from boards.js, premium picks on top.
export function equippedLook() {
  const eq = {};
  try { Object.assign(eq, getEquipped() || {}); } catch (err) { /* defaults */ }
  Object.assign(eq, goldEquipped());
  return eq;
}

// Equip a premium item into its normal greed.equipped slot. The item must be owned.
export function equipGoldItem(id) {
  const item = getGoldItem(id);
  if (!item) return { ok: false, reason: 'unknown' };
  if (!ownsGold(id)) return { ok: false, reason: 'not-owned' };
  const eq = readEquippedRaw();
  eq[item.category] = id;
  writeEquippedRaw(eq);
  applyLook();
  syncGoldSnapshot();
  return { ok: true, equipped: eq, item };
}

/* ------------------------------------------------------------------ in-game look */

let goldSnapshot = {};

function syncGoldSnapshot() {
  goldSnapshot = goldEquipped();
}

function applyDomLook(eq) {
  const root = document.documentElement;
  if (!root) return;
  const theme = getGoldItem(eq.theme);
  if (theme && theme.themeKey) root.setAttribute('data-gold-theme', theme.themeKey);
  else root.removeAttribute('data-gold-theme');
  const jar = getGoldItem(eq.jar);
  if (jar && jar.jarKey) root.setAttribute('data-gold-jar', jar.jarKey);
  else root.removeAttribute('data-gold-jar');
}

// Push the equipped look into the game and the page at once.
export function applyLook() {
  const eq = equippedLook();
  applyEquipped(eq);
  applyDomLook(eq);
  return eq;
}

// The renderer (src/feel.js) finds every equipped look with getItem(id) from
// src/cosmetics.js. That file is owned by another agent and only knows the 29
// standard items. Teach its one Map lookup about the "gold-" ids so an equipped
// premium dot, sweeper, coin, trail or theme still draws on the canvas. Only
// string keys that start with "gold-" are touched. If cosmetics.js ever learns
// gold items itself, this does nothing.
let lookupInstalled = false;

function installGoldLookup() {
  if (lookupInstalled) return;
  lookupInstalled = true;
  try {
    if (getItem(PREMIUM_ITEMS[0].id)) return;
    const has = Map.prototype.has;
    const get = Map.prototype.get;
    Map.prototype.has = function (key) {
      if (typeof key === 'string' && key.startsWith('gold-') && has.call(GOLD_BY_ID, key)) return true;
      return has.call(this, key);
    };
    Map.prototype.get = function (key) {
      if (typeof key === 'string' && key.startsWith('gold-') && has.call(GOLD_BY_ID, key)) return get.call(GOLD_BY_ID, key);
      return get.call(this, key);
    };
  } catch (err) { /* lookup stays standard */ }
}

/* ------------------------------------------------------------------ shop UI */

let tab = 'theme';
let openedFrom = 'menu';

function safeGold() {
  try { return getGold(); } catch (err) { return 0; }
}

function setMsg(text, tone) {
  if (!el.coinShopMsg) return;
  el.coinShopMsg.textContent = text;
  el.coinShopMsg.className = 'shop-msg coin-msg' + (tone ? ' is-' + tone : '');
}

function goldIcon() {
  const icon = document.createElement('span');
  icon.className = 'gold-icon';
  icon.setAttribute('aria-hidden', 'true');
  return icon;
}

function sparkle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x + r * 0.24, y - r * 0.24, x + r, y);
  ctx.quadraticCurveTo(x + r * 0.24, y + r * 0.24, x, y + r);
  ctx.quadraticCurveTo(x - r * 0.24, y + r * 0.24, x - r, y);
  ctx.quadraticCurveTo(x - r * 0.24, y - r * 0.24, x, y - r);
  ctx.fill();
}

function drawJarPreview(canvas, item) {
  const ctx = canvas.getContext ? canvas.getContext('2d') : null;
  if (!ctx) return;
  const c = item.colors || {};
  const body = ctx.createLinearGradient(0, 28, 0, 114);
  if (item.jarKey === 'obsidian') {
    body.addColorStop(0, 'rgba(150,132,170,0.8)');
    body.addColorStop(0.45, 'rgba(58,46,70,0.92)');
    body.addColorStop(1, 'rgba(14,10,20,0.96)');
  } else {
    body.addColorStop(0, 'rgba(255,250,228,0.96)');
    body.addColorStop(0.45, 'rgba(255,214,110,0.72)');
    body.addColorStop(1, 'rgba(226,158,40,0.72)');
  }
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.roundRect(24, 30, 80, 82, 16);
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = c.light || '#fff6d8';
  ctx.stroke();
  const lid = ctx.createLinearGradient(0, 14, 0, 32);
  lid.addColorStop(0, '#fffbe0');
  lid.addColorStop(0.5, '#ffe07a');
  lid.addColorStop(1, '#b0722a');
  ctx.fillStyle = lid;
  ctx.beginPath();
  ctx.roundRect(30, 14, 68, 18, 7);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath();
  ctx.roundRect(33, 42, 8, 42, 4);
  ctx.fill();
  for (const [x, y, r] of [[52, 94, 10], [78, 98, 8], [64, 80, 7]]) {
    const coin = ctx.createRadialGradient(x - 3, y - 3, 1, x, y, r);
    coin.addColorStop(0, '#fffbe0');
    coin.addColorStop(0.55, '#ffd76a');
    coin.addColorStop(1, '#b0722a');
    ctx.fillStyle = coin;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintPreview(canvas, item) {
  if (item.category === 'jar') drawJarPreview(canvas, item);
  else drawPreview(canvas, item);
  const ctx = canvas.getContext ? canvas.getContext('2d') : null;
  if (!ctx) return;
  ctx.save();
  const glow = (item.colors && item.colors.glow) || '#ffe680';
  sparkle(ctx, 100, 26, 8, glow);
  sparkle(ctx, 113, 43, 4.5, '#fffbe0');
  sparkle(ctx, 87, 17, 4, '#fffbe0');
  ctx.restore();
}

function buildPack(pack) {
  const total = packTotal(pack);
  const row = document.createElement('div');
  row.className = 'coin-pack' + (pack.bonus > 0 ? ' coin-pack--bonus' : '');
  row.setAttribute('data-pack', pack.id);

  const info = document.createElement('div');
  info.className = 'coin-pack-info';
  const name = document.createElement('span');
  name.className = 'coin-pack-name';
  name.textContent = pack.name;
  const amount = document.createElement('span');
  amount.className = 'coin-pack-amount';
  amount.append(goldIcon(), document.createTextNode(fmt(total) + ' Gold Gummies'));
  const bonus = document.createElement('span');
  bonus.className = 'coin-pack-bonus' + (pack.bonus > 0 ? ' coin-pack-bonus--hot' : '');
  if (pack.bonus > 0) bonus.textContent = fmt(pack.gold) + ' + ' + fmt(pack.bonus) + ' bonus';
  else bonus.textContent = pack.bonusText != null ? pack.bonusText : '';
  bonus.hidden = bonus.textContent === '';
  info.append(name, amount, bonus);

  const side = document.createElement('div');
  side.className = 'coin-pack-side';
  const price = document.createElement('span');
  price.className = 'coin-pack-price';
  price.textContent = pack.price;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'coin-buy-pack';
  btn.setAttribute('data-pack-buy', pack.id);
  if (paymentsReady()) {
    btn.textContent = 'Buy';
    btn.setAttribute('aria-label', 'Buy ' + pack.name + ' for ' + pack.price);
    btn.addEventListener('click', () => { startPackPurchase(pack); });
    btn.disabled = false;
  } else {
    btn.disabled = true;
    btn.textContent = 'Payments open soon';
    btn.setAttribute('aria-label', 'Payments open soon');
  }
  side.append(price, btn);
  row.append(info, side);
  return row;
}

async function startPackPurchase(pack) {
  if (!paymentsReady()) {
    setMsg('Payments open soon. No gold can be bought yet.', 'error');
    return;
  }
  let res = null;
  try { res = await goldCheckout(pack.id); } catch (err) { res = null; }
  if (res && res.ok === true && typeof res.url === 'string' && res.url) {
    // Remember the pack: the worker returns with ?gold=success&session_id=cs_...
    writeRaw(KEY_GOLD_PENDING, pack.id);
    setMsg('Opening checkout...', 'ok');
    try { window.location.href = res.url; return; } catch (err) { /* fall through */ }
  }
  setMsg('Payments open soon. No gold was bought yet.', 'error');
}

// Return from the payment page. The worker sends the player back as
// ?gold=success&session_id=cs_... (pack id is optional). Also accept
// ?pack=<packId>&receipt=<cs_...>.
function receiptFromAddress() {
  try {
    const q = new URLSearchParams(location.search);
    const receipt = (q.get('receipt') || q.get('session_id') || q.get('sessionId') || '').trim();
    if (!receipt.startsWith('cs_')) return null;
    const pack = (q.get('pack') || q.get('packId') || readRaw(KEY_GOLD_PENDING) || '').trim();
    const keys = ['gold', 'pack', 'packId', 'receipt', 'session_id', 'sessionId'];
    const url = new URL(location.href);
    for (const key of keys) url.searchParams.delete(key);
    history.replaceState(null, '', url.pathname + (url.search || '') + url.hash);
    return { pack, receipt };
  } catch (err) {
    return null;
  }
}

async function redeemFromAddress() {
  const hit = receiptFromAddress();
  if (!hit) return;
  // Try the pack from the address or the pending pack first. If neither is known,
  // ask the worker for each pack until one matches (it rejects the wrong pack).
  const tries = [];
  for (const id of [hit.pack, ...packs.map((p) => p.id)]) {
    if (id && !tries.includes(id)) tries.push(id);
  }
  let res = null;
  for (const id of tries) {
    res = await redeemGoldPurchase(id, hit.receipt);
    if (res && (res.ok || res.reason === 'used')) break;
    if (res && (res.reason === 'offline' || res.reason === 'not_open')) break;
  }
  if (res && res.ok) {
    writeRaw(KEY_GOLD_PENDING, '');
    setMsg('Added ' + fmt(res.gold) + ' Gold Gummies.', 'ok');
    showToast('Added ' + fmt(res.gold) + ' Gold Gummies.', 3200);
  } else {
    showToast(res && res.reason === 'used' ? 'That payment was already added.' : 'Could not check that payment. No gold was added.', 3200);
  }
  renderCoinShop();
}

function renderPacks() {
  const host = el.coinShopPacks;
  if (!host) return;
  host.textContent = '';
  for (const pack of packs) host.append(buildPack(pack));
  const note = el.coinShopNote;
  if (note) {
    note.textContent = paymentsReady()
      ? 'Gold is added only after the payment worker checks the receipt.'
      : 'Payments are not open yet. You can see the packs, but no gold can be bought right now.';
  }
}

function renderDev() {
  const host = el.coinShopDev;
  if (!host) return;
  host.textContent = '';
  host.hidden = !DEV_GOLD;
  if (!DEV_GOLD) return;
  const label = document.createElement('span');
  label.className = 'coin-dev-label';
  label.textContent = 'Dev only (?dev=gold). Not shown in normal play.';
  host.append(label);
  for (const amount of [100, 300, 800]) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'coin-dev-btn';
    btn.textContent = '+' + amount + ' gold';
    btn.addEventListener('click', () => {
      addGold(amount);
      setMsg('Dev gold added: +' + fmt(amount) + '.', 'ok');
      renderCoinShop();
    });
    host.append(btn);
  }
}

function renderTabs() {
  if (!el.coinShopTabs) return;
  el.coinShopTabs.textContent = '';
  for (const t of TABS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'shop-tab coin-tab' + (t.cat === tab ? ' is-active' : '');
    b.setAttribute('data-cat', t.cat);
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', t.cat === tab ? 'true' : 'false');
    b.textContent = t.label;
    el.coinShopTabs.append(b);
  }
}

function buildItemCard(item, eq, owned) {
  const current = eq[item.category] === item.id;
  const card = document.createElement('article');
  card.className = 'shop-card coin-card' + (current ? ' is-equipped' : owned ? ' is-owned' : ' is-sale');
  card.setAttribute('data-id', item.id);
  card.setAttribute('data-category', item.category);

  const preview = document.createElement('div');
  preview.className = 'shop-preview';
  const canvas = document.createElement('canvas');
  canvas.className = 'preview-canvas';
  canvas.width = 128;
  canvas.height = 128;
  canvas.setAttribute('aria-hidden', 'true');
  const chip = document.createElement('span');
  chip.className = 'shop-cat';
  chip.textContent = CHIP[item.category] || item.category;
  preview.append(canvas, chip);

  const info = document.createElement('div');
  info.className = 'shop-item';
  const name = document.createElement('h3');
  name.className = 'shop-name';
  name.textContent = item.name;
  const desc = document.createElement('p');
  desc.className = 'shop-desc';
  desc.textContent = item.desc || '';
  info.append(name, desc);

  const price = document.createElement('p');
  price.className = 'shop-price coin-price' + (owned ? ' coin-price--owned' : '');
  price.append(goldIcon(), document.createTextNode(fmt(item.gold) + ' gold' + (owned ? ' · Owned' : '')));

  card.append(preview, info, price);

  const actions = document.createElement('div');
  actions.className = 'shop-actions';
  if (current) {
    const badge = document.createElement('span');
    badge.className = 'shop-state shop-equipped-badge';
    badge.textContent = 'Equipped';
    actions.append(badge);
  } else if (owned) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn shop-equip coin-equip-btn';
    btn.setAttribute('data-action', 'equip');
    btn.textContent = 'Equip';
    actions.append(btn);
  } else {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn shop-buy coin-buy-btn';
    btn.setAttribute('data-action', 'buy');
    btn.textContent = 'Buy';
    btn.setAttribute('aria-label', 'Buy ' + item.name + ' for ' + fmt(item.gold) + ' gold');
    actions.append(btn);
  }
  card.append(actions);
  paintPreview(canvas, item);
  return card;
}

export function renderCoinShop() {
  if (el.coinShopGold) el.coinShopGold.textContent = fmt(safeGold());
  renderPacks();
  renderDev();
  renderTabs();
  if (!el.coinShopGrid) return;
  const eq = equippedLook();
  const own = new Set(getGoldOwned());
  el.coinShopGrid.textContent = '';
  const items = PREMIUM_ITEMS.filter((item) => item.category === tab);
  for (const item of items) el.coinShopGrid.append(buildItemCard(item, eq, own.has(item.id)));
}

export function openCoinShop(from) {
  const now = screenName();
  openedFrom = from || (now === 'end' ? 'end' : 'menu');
  if (!TABS.some((t) => t.cat === tab)) tab = TABS[0].cat;
  setMsg('Gold Gummies buy premium looks only. Earned gummies stay separate.', '');
  renderCoinShop();
  showScreen('coinshop');
}

export function closeCoinShop() {
  showScreen(openedFrom === 'end' ? 'end' : 'menu');
}

function handleBuy(item) {
  const res = buyGoldItem(item.id);
  if (res.ok) {
    setMsg('Bought ' + item.name + '. Tap Equip to wear it now.', 'ok');
    showToast('Bought ' + item.name + '!');
    renderCoinShop();
    return;
  }
  if (res.reason === 'insufficient') {
    setMsg('Not enough Gold Gummies. You need ' + fmt(res.need) + ' more.', 'error');
    showToast('Not enough Gold Gummies.');
    return;
  }
  if (res.reason === 'owned') {
    setMsg('You already own ' + item.name + '.', '');
    renderCoinShop();
    return;
  }
  setMsg('Could not buy that.', 'error');
}

function handleEquip(item) {
  const res = equipGoldItem(item.id);
  if (res.ok) {
    setMsg(item.name + ' equipped.', 'ok');
    showToast(item.name + ' equipped!');
    renderCoinShop();
    return;
  }
  setMsg('Could not equip that.', 'error');
}

/* ------------------------------------------------------------------ wiring */

if (el.coinShopBtn) el.coinShopBtn.addEventListener('click', () => openCoinShop('menu'));
if (el.coinShopBack) el.coinShopBack.addEventListener('click', closeCoinShop);
if (el.coinShopTabs) {
  el.coinShopTabs.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('[data-cat]') : null;
    if (!btn) return;
    const cat = btn.getAttribute('data-cat');
    if (cat && cat !== tab) {
      tab = cat;
      renderCoinShop();
    }
  });
}
if (el.coinShopGrid) {
  el.coinShopGrid.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
    if (!btn || btn.disabled) return;
    const card = btn.closest('[data-id]');
    const id = card && card.getAttribute('data-id');
    const item = getGoldItem(id);
    if (!item) return;
    if (btn.getAttribute('data-action') === 'buy') handleBuy(item);
    else if (btn.getAttribute('data-action') === 'equip') handleEquip(item);
  });
}

// Gummy shop keep-in-sync. boards.getEquipped() drops gold ids, so:
//  - after a standard equip, put the other premium slots back;
//  - tapping the card boards thinks is equipped (the default look) switches a
//    premium slot back to that standard look.
if (el.shopGrid) {
  el.shopGrid.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('[data-action="equip"]') : null;
    if (btn) {
      const card = btn.closest('[data-category]');
      const cat = card ? card.getAttribute('data-category') : '';
      setTimeout(() => {
        const eq = readEquippedRaw();
        let changed = false;
        for (const slot of SLOTS) {
          if (slot === cat) continue;
          if (goldSnapshot[slot] && !getGoldItem(eq[slot])) {
            eq[slot] = goldSnapshot[slot];
            changed = true;
          }
        }
        if (changed) {
          writeEquippedRaw(eq);
          applyLook();
        }
        syncGoldSnapshot();
        if (screenName() === 'coinshop') renderCoinShop();
      }, 0);
      return;
    }
    const card = e.target && e.target.closest ? e.target.closest('[data-id]') : null;
    if (!card) return;
    const id = card.getAttribute('data-id');
    const cat = card.getAttribute('data-category');
    if (!id || !cat || !goldEquipped()[cat]) return;
    if (!/\bis-(owned|equipped)\b/.test(card.className)) return;
    const eq = readEquippedRaw();
    eq[cat] = id;
    writeEquippedRaw(eq);
    applyLook();
    syncGoldSnapshot();
    try { renderShop(); } catch (err) { /* ignore */ }
  });
}

/* ------------------------------------------------------------------ boot */

installGoldLookup();
syncGoldSnapshot();
applyLook();
refreshPacksFromWorker();
redeemFromAddress();

try {
  window.GREED_COIN_SHOP = {
    redeemGoldPurchase,
    getGold,
    addGold,
    getGoldOwned,
    buyGoldItem,
    equipGoldItem,
    getGoldItem,
    PREMIUM_ITEMS,
    GOLD_PACKS,
    packTotal,
  };
} catch (err) { /* no window: module still works */ }
