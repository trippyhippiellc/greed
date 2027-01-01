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

  writeRaw(KEY_EQUIPPED, JSON.stringify(eq));
  return { ok: true, equipped: eq };
}

// ---------------------------------------------------------------------------
// Achievements
// Every test reads only the run summary and history. No timers, no hidden state.
// Each achievement pays its `reward` in gummies once, stored in greed.paid.
// ---------------------------------------------------------------------------

// Summary fields for the two round 2 achievements (Agent 1 / Agent 4):
// - bounces: rim bounces in one run (core key: bounces; aliases read: rimBounces,
//   bounceCount, wallBounces).
// - maxCoinStreak: most coins collected between two banks (core key: maxCoinStreak;
//   aliases read: maxCoinsWithoutBank, coinsWithoutBank, bestCoinStreak, coinStreak,
//   coinsSinceBank).
// If no streak field is present, 5 coins with banks = 0 counts.
function summaryBounces(summary) {
  if (!summary) return 0;
  for (const key of ['bounces', 'rimBounces', 'bounceCount', 'wallBounces']) {
    if (summary[key] != null) return Math.max(0, Math.floor(num(summary[key])));
  }
  return 0;
}

function summaryCoinsWithoutBank(summary) {
  if (!summary) return 0;
  for (const key of ['maxCoinStreak', 'maxCoinsWithoutBank', 'coinsWithoutBank', 'bestCoinStreak', 'coinStreak', 'coinsSinceBank']) {
    if (summary[key] != null) return Math.max(0, Math.floor(num(summary[key])));
  }
  if (Math.floor(num(summary.banks)) === 0) return Math.max(0, Math.floor(num(summary.coins)));
  return 0;
}

export const ACHIEVEMENTS = [
  {
    id: 'first-bank',
    name: 'First Bank',
    desc: 'Bank your first pot.',
    reward: 15,
    test(summary) {
      return !!summary && num(summary.banks) >= 1 && num(summary.score) > 0;
    },
  },
  {
    id: 'clutch-bank',
    name: 'Clutch Bank',
    desc: 'Bank with under 1 second left on the fuse.',
    reward: 40,
    test(summary) {
      if (!summary || summary.reason !== 'bankquit') return false;
      const banks = Math.floor(num(summary.banks));
      if (banks < 1) return false;
      // A run that ends right after a bank: fuse just before the last bank is
      // 10 * banks + coins - secondsPlayed - L, where L >= 0 is fuse left over
      // at earlier banks. If the upper bound is under 1, the last bank was clutch.
      const seconds = Math.max(0, num(summary.durationMs) / 1000);
      return 10 * banks + Math.max(0, num(summary.coins)) - seconds < 1;
    },
  },
  {
    id: 'big-pot',
    name: 'Big Pot',
    desc: 'Bank 500 or more in a single pot.',
    reward: 25,
    test(summary) {
      if (!summary) return false;
      const banks = Math.floor(num(summary.banks));
      const score = num(summary.score);
      // If the average pot is 500 or more, at least one pot was 500 or more.
      return banks >= 1 && score >= 500 * banks;
    },
  },
  {
    id: 'five-banks',
    name: 'Five Banks',
    desc: 'Make 5 banks in one run.',
    reward: 30,
    test(summary) {
      return !!summary && num(summary.banks) >= 5;
    },
  },
  {
    id: 'tier-five',
    name: 'Tier Five',
    desc: 'Reach tier 5 in a run.',
    reward: 50,
    test(summary) {
      return !!summary && num(summary.tier) >= 5;
    },
  },
  {
    id: 'week-streak',
    name: 'Week Streak',
    desc: 'Play 7 days in a row.',
    reward: 60,
    test(summary, history) {
      if (summary && cleanDay(summary.day)) return streak(summary.day, history) >= 7;
      return longestStreak(history) >= 7;
    },
  },
  {
    id: 'top-100',
    name: 'Top 100',
    desc: 'Reach the top 100 on a daily board.',
    reward: 40,
    test(summary, history) {
      const ranks = history && history.ranks && typeof history.ranks === 'object' ? history.ranks : {};
      for (const rank of Object.values(ranks)) {
        const n = Number(rank);
        if (Number.isFinite(n) && n >= 1 && n <= 100) return true;
      }
      if (summary && summary.rank != null) {
        const n = Number(summary.rank);
        if (Number.isFinite(n) && n >= 1 && n <= 100) return true;
      }
      return false;
    },
  },
  {
    id: 'coin-rush',
    name: 'Coin Rush',
    desc: 'Collect 25 coins in one run.',
    reward: 25,
    test(summary) {
      return !!summary && num(summary.coins) >= 25;
    },
  },
  {
    id: 'marathon',
    name: 'Marathon',
    desc: 'Keep a run alive for 60 seconds.',
    reward: 60,
    test(summary) {
      return !!summary && num(summary.durationMs) >= 60000;
    },
  },
  {
    id: 'daily-devotee',
    name: 'Daily Devotee',
    desc: 'Play on 10 different days.',
    reward: 60,
    test(summary, history) {
      const days = history && history.days && typeof history.days === 'object' ? history.days : {};
      return Object.keys(days).length >= 10;
    },
  },
  {
    id: 'rim-bounce',
    name: 'Rim Bounce',
    desc: 'Bounce off the rim 10 times in one run.',
    reward: 20,
    test(summary) {
      return !!summary && summaryBounces(summary) >= 10;
    },
  },
  {
    id: 'coin-streak',
    name: 'Coin Streak',
    desc: 'Collect 5 coins without banking.',
    reward: 20,
    test(summary) {
      return !!summary && summaryCoinsWithoutBank(summary) >= 5;
    },
  },
];

const ACHIEVEMENT_IDS = new Set(ACHIEVEMENTS.map((a) => a.id));

// Gummies paid by one achievement, or 0 for an unknown id.
export function achievementReward(id) {
  const a = ACHIEVEMENTS.find((x) => x.id === id);
  return a ? a.reward : 0;
}

function getUnlockedIds() {
  return readIdList(KEY_UNLOCKED, ACHIEVEMENT_IDS);
}

function getPaidIds() {
  return readIdList(KEY_PAID, ACHIEVEMENT_IDS);
}

function getPendingIds() {
  return readIdList(KEY_PENDING, ACHIEVEMENT_IDS);
}

// List of unlocked achievement objects ({ id, name, desc, reward, test }), in ACHIEVEMENTS order.
export function unlocked() {
  const ids = new Set(getUnlockedIds());
  return ACHIEVEMENTS.filter((a) => ids.has(a.id));
}

// Call once after each finished run. Records the run in history, unlocks new achievements,
// pays each unlocked reward once (stored in greed.paid) and returns newly unlocked
// achievement objects (each has `reward`). With no summary (or null), only
// history-based checks run.
export function checkAchievements(summary) {
  let history = getHistory();
  if (summary && typeof summary === 'object') history = recordRun(summary, history);
  const have = new Set(getUnlockedIds());
  const fresh = [];
  for (const achievement of ACHIEVEMENTS) {
    if (have.has(achievement.id)) continue;
    let pass = false;
    try {
      pass = !!achievement.test(summary || null, history);
    } catch (_) {
      pass = false;
    }
    if (pass) {
      have.add(achievement.id);
      fresh.push(achievement);
    }
  }
  if (fresh.length) {
    writeIdList(KEY_UNLOCKED, ACHIEVEMENTS.filter((a) => have.has(a.id)).map((a) => a.id));
  }

  // Pay every unlocked achievement that has not been paid yet. This pays each reward
  // exactly once and also pays round 1 unlocks that predate the wallet.
  const paid = new Set(getPaidIds());
  const pending = new Set(getPendingIds());
  const paidNow = [];
  for (const achievement of ACHIEVEMENTS) {
    if (!have.has(achievement.id) || paid.has(achievement.id)) continue;
    paid.add(achievement.id);
    paidNow.push(achievement);
    if (achievement.reward > 0) pending.add(achievement.id);
  }
  if (paidNow.length) {
    writeIdList(KEY_PAID, ACHIEVEMENTS.filter((a) => paid.has(a.id)).map((a) => a.id));
    writeIdList(KEY_PENDING, ACHIEVEMENTS.filter((a) => pending.has(a.id)).map((a) => a.id));
    const credit = paidNow.reduce((sum, a) => sum + a.reward, 0);
    if (credit > 0) addGummies(credit);
  }
  return fresh;
}

// Gummies earned by one finished run: max(1, floor(score / 10) + floor(coins * 0.5)).
// Returns 0 when there is no summary object.
export function gummiesForRun(summary) {
  if (!summary || typeof summary !== 'object') return 0;
  const score = Math.max(0, Math.floor(num(summary.score)));
  const coins = Math.max(0, Math.floor(num(summary.coins)));
  return Math.max(1, Math.floor(score / 10) + Math.floor(coins * 0.5));
}

// Rewards that were paid but not yet shown to the player. settleRun() removes the
// achievements it returns; a background unlock (Top 100 from submitScore / noteRank)
// stays here until the app shows it and calls clearPendingRewards().
export function pendingRewards() {
  const pending = new Set(getPendingIds());
  return ACHIEVEMENTS.filter((a) => pending.has(a.id));
}

export function clearPendingRewards() {
  writeRaw(KEY_PENDING, '[]');
}

// Call ONCE per finished run. Records the run, pays run gummies and unlocks/pays
// achievements (rewards are paid once). Returns:
//   { earnedGummies, rewardGummies, newAchievements: [{ id, name, desc, reward }], totalWallet }
// `earnedGummies` is from score and coins only (min 1); `rewardGummies` is the sum of
// rewards for the achievements in `newAchievements`. A null/invalid summary pays no
// run gummies (earnedGummies 0) and only runs history-based checks.
export function settleRun(summary) {
  const valid = !!summary && typeof summary === 'object';
  const earned = valid ? gummiesForRun(summary) : 0;
  const fresh = checkAchievements(valid ? summary : null);
  if (fresh.length) {
    const delivered = new Set(fresh.map((a) => a.id));
    const pending = getPendingIds().filter((id) => !delivered.has(id));
    writeIdList(KEY_PENDING, pending);
  }
  if (earned > 0) addGummies(earned);
  const newAchievements = fresh.map((a) => ({
    id: a.id,
    name: a.name,
    desc: a.desc,
    reward: a.reward,
  }));
  const rewardGummies = newAchievements.reduce((sum, a) => sum + a.reward, 0);
  return {
    earnedGummies: earned,
    rewardGummies,
    newAchievements,
    totalWallet: getWallet(),
  };
}

// Record a daily-board rank for a day (from submitScore, or from the app after reading top()).
// Unlocks Top 100 when the rank is 100 or better and pays its reward once.
// Returns newly unlocked achievements.
export function noteRank(day, rank) {
  const d = cleanDay(day);
  const r = Math.floor(Number(rank));
  if (!d || !Number.isFinite(r) || r < 1) return [];
  const h = getHistory();
  const prev = h.ranks[d];
  if (prev == null || r < prev) {
    h.ranks[d] = r;
    saveHistory(h);
  }
  return checkAchievements();
}

// ---------------------------------------------------------------------------
// Share text and copy
// ---------------------------------------------------------------------------

// Challenge links (round 6): SITE_URL?beat=<score>&d=<YYYY-MM-DD>&n=<name>
// beat = the score to beat, d = the daily arena seed day, n = the player name
// (the saved name from greed.name, no login). With no valid day the plain
// SITE_URL is returned, so the normal link keeps working.
export function challengeUrl(day, score, name) {
  const d = cleanDay(day);
  if (!d) return SITE_URL;
  const who = cleanName(name != null && name !== '' ? name : getName()) || DEFAULT_NAME;
  const points = Math.min(MAX_BEAT, Math.max(0, Math.floor(num(score))));
  return `${SITE_URL}?beat=${points}&d=${d}&n=${encodeURIComponent(who)}`;
}

// Parse a query string (or a full link) for a challenge. Returns
// { name, score, day } or null when beat or d is missing or not valid.
// A missing name falls back to 'Someone'.
export function parseChallenge(search) {
  let raw = search;
  if (raw == null) {
    if (typeof location === 'undefined' || !location || typeof location.search !== 'string') return null;
    raw = location.search;
  }
  if (typeof raw !== 'string') return null;
  let text = raw.trim();
  if (!text) return null;
  const hashAt = text.indexOf('#');
  if (hashAt >= 0) text = text.slice(0, hashAt);
  const queryAt = text.indexOf('?');
  if (queryAt >= 0) text = text.slice(queryAt + 1);
  let params;
  try {
    params = new URLSearchParams(text);
  } catch (_) {
    return null;
  }
  const beatRaw = params.get('beat');
  if (beatRaw == null || !/^\d+$/.test(beatRaw.trim())) return null;
  const score = Number(beatRaw.trim());
  if (!Number.isFinite(score) || score < 0 || score > MAX_BEAT) return null;
  const day = cleanDay(params.get('d') || params.get('day') || '');
  if (!day) return null;
  const name = cleanName(params.get('n') || params.get('name') || '') || 'Someone';
  return { name, score, day };
}

// Read a challenge from the page address (or a given query string).
// Safe when there is no location (Node, tests). Returns null when absent.
export function getChallenge(search) {
  return parseChallenge(search);
}

// One line for the menu or end screen when a challenge link is open.
// Example: "Austin scored 120 in this arena. Beat it." Empty when invalid.
export function challengeLine(challenge) {
  if (!challenge || typeof challenge !== 'object') return '';
  const who = cleanName(challenge.name) || 'Someone';
  const score = Math.max(0, Math.floor(num(challenge.score)));
  return `${who} scored ${score.toLocaleString('en-US')} in this arena. Beat it.`;
}

// Short human share text: one line plus the challenge link (the plain SITE_URL
// when the summary has no valid day). Uses the saved player name when `name`
// is not given.
export function buildShareText(summary, name) {
  const s = summary && typeof summary === 'object' ? summary : {};
  const who = cleanName(name != null && name !== '' ? name : getName()) || DEFAULT_NAME;
  const score = Math.max(0, Math.floor(num(s.score)));
  const link = challengeUrl(s.day, score, who);
  return `${who} scored ${score.toLocaleString('en-US')} in GREED. Beat it?\n${link}`;
}

// One-tap copy: Clipboard API first, hidden textarea fallback. Resolves true on success.
export async function copyText(text) {
  const value = String(text == null ? '' : text);
  try {
    if (typeof navigator !== 'undefined' && navigator && navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch (_) {
    // Fall through to the textarea fallback.
  }
  try {
    if (typeof document === 'undefined' || !document || !document.body) return false;
    const area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.left = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    try {
      area.focus();
      area.select();

      area.setSelectionRange(0, value.length);
    } catch (_) {
      // Selection helpers are best effort.
    }
    let ok = false;
    try {
      ok = typeof document.execCommand === 'function' && document.execCommand('copy');
    } catch (_) {
      ok = false;
    }
    if (area.parentNode) area.parentNode.removeChild(area);
    return !!ok;
  } catch (_) {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Optional global board client.
// Reads window.GREED_BOARD_URL (for example https://greed-leaderboard.you.workers.dev).
// When it is unset, empty or unreachable, calls resolve { offline: true } and never throw.
// ---------------------------------------------------------------------------

function boardUrl() {
  try {
    if (typeof window === 'undefined' || !window) return '';
    const raw = window.GREED_BOARD_URL;
    if (typeof raw !== 'string') return '';
    return raw.trim().replace(/\/+$/, '');
  } catch (_) {
    return '';
  }
}

async function fetchWithTimeout(url, options, ms) {
  if (typeof fetch !== 'function') throw new Error('fetch unavailable');
  let timer = null;
  let opts = options || {};
  if (typeof AbortController === 'function') {
    const controller = new AbortController();
    opts = { ...opts, signal: controller.signal };
    timer = setTimeout(() => {
      try { controller.abort(); } catch (_) { /* ignore */ }
    }, ms);
  }
  try {
    return await fetch(url, opts);
  } finally {
    if (timer !== null) clearTimeout(timer);
  }
}

export async function submitScore(entry) {
  const base = boardUrl();
  if (!base) return { offline: true };
  const e = entry && typeof entry === 'object' ? entry : {};
  const day = cleanDay(e.day);
  if (!day) return { offline: true };
  // Round 6 proof: send the run summary fields the worker rechecks against the
  // day seed (coins, banks, score, fuse time). `seed` must match the day.
  const reason = e.reason === 'fuse' || e.reason === 'hit' || e.reason === 'bankquit' ? e.reason : 'bankquit';
  const body = {
    day,
    seed: cleanDay(e.seed) || day,
    name: cleanName(e.name != null && e.name !== '' ? e.name : getName()) || DEFAULT_NAME,
    score: Math.max(0, Math.floor(num(e.score))),
    tier: Math.max(0, Math.floor(num(e.tier))),
    banks: Math.max(0, Math.floor(num(e.banks))),
    coins: Math.max(0, Math.floor(num(e.coins))),
    reason,
    durationMs: Math.max(0, Math.round(num(e.durationMs))),
  };
  if (e.bounces != null) body.bounces = Math.max(0, Math.floor(num(e.bounces)));
  if (e.maxCoinStreak != null) body.maxCoinStreak = Math.max(0, Math.floor(num(e.maxCoinStreak)));
  try {
    const res = await fetchWithTimeout(base + '/score', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }, 6000);
    if (!res || !res.ok) return { offline: true };
    const data = await res.json();
    if (!data || data.ok !== true) return { offline: true };
    const rank = Math.floor(Number(data.rank));
    if (Number.isFinite(rank) && rank >= 1) {
      data.rank = rank;
      data.top100 = rank <= 100;
      noteRank(day, rank);
    } else if (data.top100 === true) {
      data.top100 = true;
      noteRank(day, 100);
    }
    return data;
  } catch (_) {
    return { offline: true };
  }
}

export async function top(day, limit = 100) {
  const base = boardUrl();
  if (!base) return { offline: true };
  const d = cleanDay(day);
  if (!d) return { offline: true };
  const wanted = Math.floor(Number(limit));
  const n = Number.isFinite(wanted) && wanted > 0 ? Math.min(100, wanted) : 100;
  try {
    const res = await fetchWithTimeout(
      `${base}/top?day=${encodeURIComponent(d)}&limit=${n}`,
      { method: 'GET', headers: { Accept: 'application/json' } },
      5000
    );
    if (!res || !res.ok) return { offline: true };
    const data = await res.json();
    if (!data || !Array.isArray(data.rows)) return { offline: true };
    const rows = data.rows.slice(0, n).map((row) => ({
      name: cleanName(row && row.name) || DEFAULT_NAME,
      score: Math.max(0, Math.floor(num(row && row.score))),
    }));
    return { rows };
  } catch (_) {
    return { offline: true };
  }
}

// ---------------------------------------------------------------------------
// Round 8: gold gummy shop client (real money through the worker + Stripe Checkout).
// The worker is the authority on what was paid for. The client only asks for a
// Checkout link and redeems the returned session id. It never sends an amount
// or a gold value. The client keeps the gold balance in greed.gold (Agent 4).
// Every call resolves { offline: true } when window.GREED_BOARD_URL is unset,
// the network fails or the reply is not JSON. Calls never throw.
// ---------------------------------------------------------------------------

const PLAYER_ID_RE = /^[A-Za-z0-9_-]{16,64}$/;
const PLAYER_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

function cleanPlayerId(value) {
  if (typeof value !== 'string') return '';
  const s = value.trim();
  return PLAYER_ID_RE.test(s) ? s : '';
}

function randomPlayerId() {
  try {
    if (typeof crypto !== 'undefined' && crypto && typeof crypto.getRandomValues === 'function') {
      const bytes = new Uint8Array(24);
      crypto.getRandomValues(bytes);
      let out = '';
      for (let i = 0; i < bytes.length; i += 1) out += PLAYER_ALPHABET[bytes[i] % PLAYER_ALPHABET.length];
      return out;
    }
  } catch (_) {
    // Fall through to Math.random.
  }
  let out = '';
  for (let i = 0; i < 24; i += 1) out += PLAYER_ALPHABET[Math.floor(Math.random() * PLAYER_ALPHABET.length)];
  return out;
}

// Anonymous player id for gold purchases and restore, saved in greed.pid.
// Treat it like a password: anyone who knows it can restore that player's gold.
// No login, no personal data.
export function getPlayerId() {
  const saved = cleanPlayerId(readRaw(KEY_PLAYER));
  if (saved) return saved;
  const id = randomPlayerId();
  writeRaw(KEY_PLAYER, id);
  return id;
}

async function goldFetch(path, options, ms) {
  const base = boardUrl();
  if (!base) return { offline: true };
  try {
    const res = await fetchWithTimeout(base + path, options, ms);
    let data = null;
    try {
      data = await res.json();
    } catch (_) {
      data = null;
    }
    if (!data || typeof data !== 'object') return { offline: true };
    if (!res.ok && data.ok !== false) data.ok = false;
    if (!res.ok && typeof data.error !== 'string') return { offline: true };
    return data;
  } catch (_) {
    return { offline: true };
  }
}

// GET /gold/packs -> { offline: true } or { ok: true, packs: [{ packId, gold, priceCents, currency, label }] }
export async function goldPacks() {
  const data = await goldFetch('/gold/packs', { method: 'GET', headers: { Accept: 'application/json' } }, 5000);
  if (!data || data.offline) return data || { offline: true };
  if (data.ok !== true || !Array.isArray(data.packs)) return { offline: true };
  const packs = data.packs.map((p) => ({
    packId: cleanId(p && p.packId),
    gold: Math.max(0, Math.floor(num(p && p.gold))),
    priceCents: Math.max(0, Math.floor(num(p && p.priceCents))),
    currency: String((p && p.currency) || 'USD').toUpperCase().slice(0, 8),
    label: String((p && p.label) || '').slice(0, 80),
  })).filter((p) => p.packId && p.gold > 0 && p.priceCents > 0);
  return { ok: true, packs };
}

// POST /gold/checkout -> { offline: true } or { ok: true, url, packId, gold, sessionId }
// or { ok: false, error, retryAfter? }. Open `url` to pay on Stripe Checkout.
export async function goldCheckout(packId) {
  const id = cleanId(packId);
  if (!id) return { ok: false, error: 'unknown_pack' };
  return goldFetch('/gold/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ packId: id, playerId: getPlayerId() }),
  }, 8000);
}

// POST /gold/redeem { packId, receipt, playerId }. `receipt` is the Checkout
// Session id (cs_...) from the success URL. Returns the worker result:
// { ok: true, packId, gold, playerId, totalGold, duplicate, record } or
// { ok: false, error, retryAfter? }. A replay returns the same result with
// duplicate: true and never doubles gold.
export async function goldRedeem(packId, receipt) {
  const id = cleanId(packId);
  const r = typeof receipt === 'string' ? receipt.trim() : '';
  if (!id) return { ok: false, error: 'unknown_pack' };
  if (!/^cs_[A-Za-z0-9_]{8,255}$/.test(r)) return { ok: false, error: 'bad_receipt' };
  return goldFetch('/gold/redeem', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ packId: id, receipt: r, playerId: getPlayerId() }),
  }, 10000);
}

// GET /gold/balance?playerId=... -> paid gold so far for a player id (read only).
// Uses the saved player id when none is given.
export async function goldBalance(playerId) {
  const pid = cleanPlayerId(playerId) || getPlayerId();
  const data = await goldFetch(`/gold/balance?playerId=${encodeURIComponent(pid)}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  }, 6000);
  if (!data || data.offline) return data || { offline: true };
  if (data.ok !== true) return data;
  const gold = Math.max(0, Math.floor(num(data.gold)));
  const purchases = Array.isArray(data.purchases) ? data.purchases : [];
  return { ok: true, playerId: pid, gold, purchases, record: typeof data.record === 'string' ? data.record : null };
}

// POST /gold/restore on a new device. Pass the old device's player id as a
// string or { playerId }, or a signed record as { record }. The worker reads
// the paid total from its database and answers with the same shape as
// goldBalance. The player id works like a password; keep it private.
export async function goldRestore(options) {
  let playerId = '';
  let record = '';
  if (typeof options === 'string') playerId = options.trim();
  else if (options && typeof options === 'object') {
    record = typeof options.record === 'string' ? options.record.trim() : '';
    playerId = cleanPlayerId(options.playerId);
  }
  if (!record && !playerId) return { ok: false, error: 'bad_player' };
  const data = await goldFetch('/gold/restore', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record ? { record } : { playerId }),
  }, 8000);
  if (!data || data.offline) return data || { offline: true };
  if (data.ok !== true) return data;
  const gold = Math.max(0, Math.floor(num(data.gold)));
  const purchases = Array.isArray(data.purchases) ? data.purchases : [];
  const pid = cleanPlayerId(data.playerId) || playerId;
  return { ok: true, playerId: pid, gold, purchases, record: typeof data.record === 'string' ? data.record : null };
}

var R10BD03 = 0;
R10BD03
