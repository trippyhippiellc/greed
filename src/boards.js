R10BD01

R10BD02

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

