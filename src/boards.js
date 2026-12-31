// GREED — boards, achievements, share text and optional global leaderboard client.
// Owner: Agent 5. Plain ES module, no dependencies.
// Safe in private mode and in Node: if localStorage throws or is missing, state stays in memory.

const KEY_NAME = 'greed.name';
const KEY_HISTORY = 'greed.history';
const KEY_UNLOCKED = 'greed.unlocked';

export const SITE_URL = 'https://trippyhippiellc.github.io/greed/';
export const DEFAULT_NAME = 'Player';

const NAME_MAX = 16;
const DAY_MS = 86400000;
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

// ---------------------------------------------------------------------------
// Storage (localStorage with an in-memory fallback when storage is blocked)
// ---------------------------------------------------------------------------

const memory = new Map();

function readRaw(key) {
  try {
    if (typeof localStorage !== 'undefined' && localStorage) {
      const value = localStorage.getItem(key);
      return value == null ? null : value;
    }
  } catch (_) {
    // Private mode or blocked storage: use memory.
  }
  return memory.has(key) ? memory.get(key) : null;
}

function writeRaw(key, value) {
  let saved = false;
  try {
    if (typeof localStorage !== 'undefined' && localStorage) {
      localStorage.setItem(key, value);
      saved = true;
    }
  } catch (_) {
    saved = false;
  }
  if (saved) memory.delete(key);
  else memory.set(key, value);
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
// Achievements
// Every test reads only the run summary and history. No timers, no hidden state.
// ---------------------------------------------------------------------------

export const ACHIEVEMENTS = [
  {
    id: 'first-bank',
    name: 'First Bank',
    desc: 'Bank your first pot.',
    test(summary) {
      return !!summary && num(summary.banks) >= 1 && num(summary.score) > 0;
    },
  },
  {
    id: 'clutch-bank',
    name: 'Clutch Bank',
    desc: 'Bank with under 1 second left on the fuse.',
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
    test(summary) {
      return !!summary && num(summary.banks) >= 5;
    },
  },
  {
    id: 'tier-five',
    name: 'Tier Five',
    desc: 'Reach tier 5 in a run.',
    test(summary) {
      return !!summary && num(summary.tier) >= 5;
    },
  },
  {
    id: 'week-streak',
    name: 'Week Streak',
    desc: 'Play 7 days in a row.',
    test(summary, history) {
      if (summary && cleanDay(summary.day)) return streak(summary.day, history) >= 7;
      return longestStreak(history) >= 7;
    },
  },
  {
    id: 'top-100',
    name: 'Top 100',
    desc: 'Reach the top 100 on a daily board.',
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
    test(summary) {
      return !!summary && num(summary.coins) >= 25;
    },
  },
  {
    id: 'marathon',
    name: 'Marathon',
    desc: 'Keep a run alive for 60 seconds.',
    test(summary) {
      return !!summary && num(summary.durationMs) >= 60000;
    },
  },
  {
    id: 'daily-devotee',
    name: 'Daily Devotee',
    desc: 'Play on 10 different days.',
    test(summary, history) {
      const days = history && history.days && typeof history.days === 'object' ? history.days : {};
      return Object.keys(days).length >= 10;
    },
  },
];

function getUnlockedIds() {
  const raw = readRaw(KEY_UNLOCKED);
  if (!raw) return [];
  try {
    const list = JSON.parse(raw);
    if (Array.isArray(list)) return list.filter((id) => typeof id === 'string');
  } catch (_) {
    // Corrupt data: treat as empty.
  }
  return [];
}

// List of unlocked achievement objects ({ id, name, desc, test }), in ACHIEVEMENTS order.
export function unlocked() {
  const ids = new Set(getUnlockedIds());
  return ACHIEVEMENTS.filter((a) => ids.has(a.id));
}

// Call once after each finished run. Records the run in history, then returns newly unlocked
// achievement objects. With no summary (or null), only history-based checks run.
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
  if (fresh.length) writeRaw(KEY_UNLOCKED, JSON.stringify([...have]));
  return fresh;
}

// Record a daily-board rank for a day (from submitScore, or from the app after reading top()).
// Unlocks Top 100 when the rank is 100 or better. Returns newly unlocked achievements.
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

const END_LINES = {
  fuse: 'The fuse ran out. Pot lost.',
  hit: 'Hit a sweeper. Pot lost.',
  bankquit: 'Cashed out before the fuse ran out.',
};

export function buildShareText(summary, name) {
  const s = summary && typeof summary === 'object' ? summary : {};
  const who = cleanName(name != null && name !== '' ? name : getName()) || DEFAULT_NAME;
  const score = Math.max(0, Math.floor(num(s.score)));
  const tier = Math.max(0, Math.floor(num(s.tier)));
  const banks = Math.max(0, Math.floor(num(s.banks)));
  const day = cleanDay(s.day);
  const end = END_LINES[s.reason] || 'Run over.';
  return [
    day ? `GREED ${day}` : 'GREED',
    `${who} scored ${score.toLocaleString('en-US')} - tier ${tier} - ${banks} ${banks === 1 ? 'bank' : 'banks'}`,
    end,
    SITE_URL,
  ].join('\n');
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
  const body = {
    day,
    name: cleanName(e.name != null && e.name !== '' ? e.name : getName()) || DEFAULT_NAME,
    score: Math.max(0, Math.floor(num(e.score))),
    tier: Math.max(0, Math.floor(num(e.tier))),
    banks: Math.max(0, Math.floor(num(e.banks))),
  };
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
