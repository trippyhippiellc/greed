// GREED — boards, achievements, share text and optional global leaderboard client.
// Owner: Agent 5. Plain ES module, no dependencies.
// Round 2 adds: Gummies wallet, cosmetics ownership, equipped items, achievement rewards
// and settleRun(). Every round 1 export still works the same way.
// Round 6 adds: challenge links (?beat=<score>&d=<YYYY-MM-DD>&n=<name>), the one-line
// challenge text and a short human share text with the link.
// Safe in private mode and in Node: if localStorage throws or is missing, state stays in memory.

const KEY_NAME = 'greed.name';
const KEY_HISTORY = 'greed.history';
const KEY_UNLOCKED = 'greed.unlocked';
const KEY_WALLET = 'greed.wallet';
const KEY_OWNED = 'greed.owned';
const KEY_EQUIPPED = 'greed.equipped';
const KEY_PAID = 'greed.paid';
const KEY_PENDING = 'greed.pending';
const KEY_PLAYER = 'greed.pid';

export const SITE_URL = 'https://trippyhippiellc.github.io/greed/';
export const DEFAULT_NAME = 'Player';

const NAME_MAX = 16;
const DAY_MS = 86400000;
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const WALLET_MAX = 9999999;
const MAX_BEAT = 5000000; // same cap as the worker score check

// ---------------------------------------------------------------------------
// Storage (localStorage with an in-memory overlay when storage is blocked)
// If a write fails (private mode, quota), the value stays in memory and is
// read from there first. A new localStorage object (for example in tests or a
// fresh page) drops the old overlay.
// ---------------------------------------------------------------------------

const memory = new Map();
let memoryOwner = null;

function currentStorage() {
  try {
    if (typeof localStorage !== 'undefined' && localStorage) return localStorage;
  } catch (_) {
    // Accessing localStorage itself can throw in private mode.
  }
  return null;
}

function syncMemory() {
  const storage = currentStorage();
  if (storage !== memoryOwner) {
    memory.clear();
    memoryOwner = storage;
  }
  return storage;
}

function readRaw(key) {
  const storage = syncMemory();
  if (memory.has(key)) return memory.get(key);
  if (!storage) return null;
  try {
    const value = storage.getItem(key);
    return value == null ? null : String(value);
  } catch (_) {
    return null;
  }
}

function writeRaw(key, value) {
  const storage = syncMemory();
  const text = String(value);
  if (!storage) {
    memory.set(key, text);
    return;
  }
  try {
    storage.setItem(key, text);
    // Read back: if storage silently drops the write, keep the value in memory.
    if (storage.getItem(key) === text) memory.delete(key);
    else memory.set(key, text);
  } catch (_) {
    memory.set(key, text);
  }
}

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function cleanName(value) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, NAME_MAX)
    .trim();
}

function cleanDay(day) {
  if (typeof day !== 'string') return '';
  const s = day.trim();
  return DAY_RE.test(s) && Number.isFinite(dayToUtcMs(s)) ? s : '';
}

function dayToUtcMs(day) {
  if (typeof day !== 'string' || !DAY_RE.test(day)) return NaN;
  const [y, m, d] = day.split('-').map(Number);
  const ms = Date.UTC(y, m - 1, d);
  const dt = new Date(ms);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return NaN;
  return ms;
}

function msToDay(ms) {
  const dt = new Date(ms);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Generic id reader for storage: lowercase/uppercase letters, digits, dash, underscore.
const ID_RE = /^[A-Za-z0-9][A-Za-z0-9_-]{0,47}$/;

function cleanId(value) {
  if (typeof value !== 'string') return '';
  const s = value.trim();
  return ID_RE.test(s) ? s : '';
}

function readIdList(key, allowed) {
  const raw = readRaw(key);
  if (!raw) return [];
  let data;
  try {
    data = JSON.parse(raw);
  } catch (_) {
    return [];
  }
  if (!Array.isArray(data)) return [];
  const out = [];
  const seen = new Set();
  for (const value of data) {
    const id = cleanId(value);
    if (!id || seen.has(id)) continue;
    if (allowed && !allowed.has(id)) continue;
    seen.add(id);
    out.push(id);
    if (out.length >= 500) break;
  }
  return out;
}

function writeIdList(key, list) {
  writeRaw(key, JSON.stringify(list.slice(0, 500)));
}

// ---------------------------------------------------------------------------
// Name
// ---------------------------------------------------------------------------

export { cleanName };

export function getName() {
  return cleanName(readRaw(KEY_NAME) || '');
}

export function setName(name) {
  const clean = cleanName(name);
  writeRaw(KEY_NAME, clean);
  return clean;
}

// ---------------------------------------------------------------------------
// History and local bests
// History shape: { days: { 'YYYY-MM-DD': best }, totalRuns, ranks: { 'YYYY-MM-DD': rank } }
// ---------------------------------------------------------------------------

function emptyHistory() {
  return { days: {}, totalRuns: 0, ranks: {} };
}

export function getHistory() {
  const h = emptyHistory();
  const raw = readRaw(KEY_HISTORY);
  if (!raw) return h;
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return h;
    if (data.days && typeof data.days === 'object') {
      for (const [key, value] of Object.entries(data.days)) {
        const day = cleanDay(key);
        const best = Math.floor(Number(value));
        if (day && Number.isFinite(best) && best >= 0) {
          h.days[day] = Math.max(h.days[day] == null ? 0 : h.days[day], best);
        }
      }
    }
    const runs = Math.floor(Number(data.totalRuns));
    if (Number.isFinite(runs) && runs > 0) h.totalRuns = runs;
    if (data.ranks && typeof data.ranks === 'object') {
      for (const [key, value] of Object.entries(data.ranks)) {
        const day = cleanDay(key);
        const rank = Math.floor(Number(value));
        if (day && Number.isFinite(rank) && rank >= 1) h.ranks[day] = rank;
      }
    }
  } catch (_) {
    return emptyHistory();
  }
  return h;
}

function saveHistory(h) {
  writeRaw(KEY_HISTORY, JSON.stringify({ days: h.days, totalRuns: h.totalRuns, ranks: h.ranks }));
}

export function getBest(day) {
  const d = cleanDay(day);
  if (!d) return 0;
  return getHistory().days[d] || 0;
}

export function setBest(day, score) {
  const d = cleanDay(day);
  const s = Math.floor(num(score));
  if (!d) return 0;
  const h = getHistory();
  const prev = h.days[d] || 0;
  if (Number.isFinite(s) && s > prev) {
    h.days[d] = s;
    saveHistory(h);
    return s;
  }
  return prev;
}

// Current streak of days played, counted back from `day` (or from the day before if `day` was not played).
export function streak(day, history) {
  const d = cleanDay(day);
  let ms = dayToUtcMs(d);
  if (!Number.isFinite(ms)) return 0;
  const h = history && typeof history === 'object' ? history : getHistory();
  const days = h.days && typeof h.days === 'object' ? h.days : {};
  const played = (key) => Object.prototype.hasOwnProperty.call(days, key);
  if (!played(msToDay(ms))) ms -= DAY_MS;
  let count = 0;
  while (played(msToDay(ms))) {
    count += 1;
    ms -= DAY_MS;
  }
  return count;
}

function longestStreak(history) {
  const days = history && history.days && typeof history.days === 'object' ? history.days : {};
  const stamps = Object.keys(days)
    .map(dayToUtcMs)
    .filter(Number.isFinite)
    .sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  let prev = NaN;
  for (const ms of stamps) {
    run = ms - prev === DAY_MS ? run + 1 : 1;
    if (run > best) best = run;
    prev = ms;
  }
  return best;
}

// Merge one finished run into history: keep the best score for the day and count the run.
function recordRun(summary, h) {
  const day = cleanDay(summary.day);
  if (!day) return h;
  const score = Math.max(0, Math.floor(num(summary.score)));
  const prev = h.days[day];
  h.days[day] = prev == null ? score : Math.max(prev, score);
  h.totalRuns += 1;
  saveHistory(h);
  return h;
}

// ---------------------------------------------------------------------------
// Gummies wallet
// ---------------------------------------------------------------------------

// Current Gummies balance. Always a whole number from 0 to 9,999,999.
export function getWallet() {
  const raw = readRaw(KEY_WALLET);
  if (raw == null) return 0;
  const s = String(raw).trim();
  if (!s) return 0;
  const n = Number(s);
  if (!Number.isFinite(n)) return 0;
  return Math.min(WALLET_MAX, Math.max(0, Math.floor(n)));
}

function saveWallet(value) {
  const clean = Math.min(WALLET_MAX, Math.max(0, Math.floor(num(value))));
  writeRaw(KEY_WALLET, String(clean));
  return clean;
}

// Add gummies. Ignores values that are not positive numbers. Returns the new balance.
export function addGummies(n) {
  const amount = Math.floor(Number(n));
  if (!Number.isFinite(amount) || amount <= 0) return getWallet();
  return saveWallet(getWallet() + amount);
}

// Remove gummies. Returns true if the full cost was paid, false if the wallet is short
// (or the cost is not a positive whole number). The wallet never goes below 0.
export function spendGummies(n) {
  const cost = Math.floor(Number(n));
  if (!Number.isFinite(cost) || cost <= 0) return false;
  const balance = getWallet();
  if (balance < cost) return false;
  saveWallet(balance - cost);
  return true;
}

// ---------------------------------------------------------------------------
// Cosmetics ownership and equipped items
// Fixed defaults (also the free items): one per category.
// ---------------------------------------------------------------------------

const CATEGORIES = ['dot', 'sweeper', 'coin', 'theme', 'trail'];

export const DEFAULTS = Object.freeze({
  dot: 'dot-lime',
  sweeper: 'sweeper-licorice',
  coin: 'coin-drop',
  theme: 'theme-candy',
  trail: 'trail-none',
});

// Achievement-locked cosmetics. They can never be bought; they become usable when
// the achievement is unlocked. Keep in sync with src/cosmetics.js unlockAchievement.
export const ITEM_UNLOCKS = Object.freeze({
  'dot-ghost': 'marathon',
  'sweeper-gold': 'tier-five',
});

const FREE_ITEMS = new Set(Object.values(DEFAULTS));

function categoryOf(id) {
  // Premium themes use their own ids (gold-theme-royal, gold-theme-ruby, gold-theme-emerald).
  if (id === 'gold-theme-royal' || id === 'gold-theme-ruby' || id === 'gold-theme-emerald') return 'theme';
  for (const cat of CATEGORIES) {
    if (id.length > cat.length + 1 && id.startsWith(cat + '-')) return cat;
  }
  return '';
}

function savedOwnedIds() {
  return readIdList(KEY_OWNED);
}

function saveOwnedIds(list) {
  const clean = [];
  const seen = new Set();
  for (const value of list) {
    const id = cleanId(value);
    if (!id || seen.has(id)) continue;
    seen.add(id);
    clean.push(id);
    if (clean.length >= 500) break;
  }
  writeIdList(KEY_OWNED, clean);
}

// True if the item can be used right now: free item, bought item, or an item unlocked
// by an earned achievement.
export function isOwned(id) {
  const itemId = cleanId(id);
  if (!itemId) return false;
  if (FREE_ITEMS.has(itemId)) return true;
  if (savedOwnedIds().includes(itemId)) return true;
  const need = ITEM_UNLOCKS[itemId];
  return !!need && getUnlockedIds().includes(need);
}

// All item ids the player can use: the 5 free items, bought items, and achievement unlocks.
export function getOwned() {
  const out = [];
  const seen = new Set();
  const add = (value) => {
    const id = cleanId(value);
    if (!id || seen.has(id)) return;
    seen.add(id);
    out.push(id);
  };
  for (const cat of CATEGORIES) add(DEFAULTS[cat]);
  for (const id of savedOwnedIds()) add(id);
  const have = new Set(getUnlockedIds());
  for (const [itemId, achievementId] of Object.entries(ITEM_UNLOCKS)) {
    if (have.has(achievementId)) add(itemId);
  }
  return out;
}

// Buy an item with gummies. Returns { ok: true, price, wallet } or
// { ok: false, reason } with reason one of: 'invalid', 'locked', 'owned',
// 'invalid-price', 'insufficient'.
export function buy(id, price) {
  const itemId = cleanId(id);
  if (!itemId) return { ok: false, reason: 'invalid' };
  const need = ITEM_UNLOCKS[itemId];
  if (need && !getUnlockedIds().includes(need)) return { ok: false, reason: 'locked' };
  if (isOwned(itemId)) return { ok: false, reason: 'owned' };
  const raw = Number(price);
  const cost = Math.floor(raw);
  if (!Number.isFinite(raw) || cost < 0) return { ok: false, reason: 'invalid-price' };
  if (getWallet() < cost) return { ok: false, reason: 'insufficient' };
  if (cost > 0) spendGummies(cost);
  const list = savedOwnedIds();
  list.push(itemId);
  saveOwnedIds(list);
  return { ok: true, price: cost, wallet: getWallet() };
}

// Equipped item ids per category. Corrupt, unknown or unusable values fall back to DEFAULTS.
export function getEquipped() {
  const out = { ...DEFAULTS };
  const raw = readRaw(KEY_EQUIPPED);
  if (!raw) return out;
  let data;
  try {
    data = JSON.parse(raw);
  } catch (_) {
    return out;
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return out;
  for (const cat of CATEGORIES) {
    const id = cleanId(data[cat]);
    if (!id) continue;
    if (categoryOf(id) !== cat) continue;
    if (!isOwned(id)) continue;
    out[cat] = id;
  }
  return out;
}

// Equip an item. Checks, in order: valid id, known category, achievement lock, usable
// (free, bought or unlocked). Returns { ok: true, equipped } or
// { ok: false, reason } with reason one of: 'invalid', 'unknown-item', 'locked', 'not-owned'.
export function equip(id) {
  const itemId = cleanId(id);
  if (!itemId) return { ok: false, reason: 'invalid' };
  const cat = categoryOf(itemId);
  if (!cat) return { ok: false, reason: 'unknown-item' };
  const need = ITEM_UNLOCKS[itemId];
  if (need && !getUnlockedIds().includes(need)) return { ok: false, reason: 'locked' };
  if (!isOwned(itemId)) return { ok: false, reason: 'not-owned' };
  const eq = getEquipped();
  eq[cat] = itemId;


R11BD02

R11BD03
