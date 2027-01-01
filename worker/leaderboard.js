// GREED daily leaderboard — Cloudflare Worker + D1.
// Runs on the Cloudflare Workers Free plan: no card, no paid account.
// Routes:
//   GET  /top?day=YYYY-MM-DD&limit=100  -> { ok, day, rows: [{ name, score }] }
//   POST /score  { day, seed, name, score, tier, banks, coins, reason, durationMs, ... }
//                -> { ok, day, name, score, rank, top100 }
//   GET  /                              -> { ok: true, service: 'greed-leaderboard' }
//
// Round 6: POST /score needs a run summary proof. The worker rechecks the summary
// against the day seed and the game rules, rejects impossible scores, and rate
// limits each name. See README.md for the rules, the limits and how to tune them.
//
// Round 8: gold gummy packs (real money through Stripe Checkout).
//   GET  /gold/packs                     -> { ok, packs: [{ packId, gold, bonus, priceCents, currency, label }] }
//   POST /gold/checkout { packId, playerId } -> { ok, url, sessionId, ... }
//   POST /gold/redeem { packId, receipt, playerId } -> { ok, gold, totalGold, duplicate, ... }
//   GET  /gold/balance?playerId=...      -> { ok, playerId, gold, purchases, record }
//   POST /gold/restore { playerId | record } -> same shape as /gold/balance
// Gold is granted only after Stripe confirms the Checkout Session is paid.
// Each session id is stored once: a replay returns the same result and never
// doubles gold. See README.md for Austin's setup steps and the limits.

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const BOARD_SIZE = 100;
const MAX_NAME = 16;
const MAX_BODY = 2048;
const DAY_MS = 86400000;

// Proof limits. All are generous for real runs. Tune them here.
const MAX_SCORE = 5000000; // highest accepted score
const MAX_RUN_MS = 15 * 60 * 1000; // longest accepted run: 15 minutes
const MAX_BANKS = 1000; // tier must equal banks, so this caps both
const MAX_COINS = 20000; // hard cap; the time check below is much tighter
const FUSE_MS = 8000; // fuse at run start and after every bank (round 6)
const COIN_FUSE_MS = 500; // each coin adds 0.5 s, capped at FUSE_MS (round 6)
const BOUNCE_FUSE_MS = 1000; // each rim bounce takes 1 s off the fuse (round 6)
const POT_UNIT = 10; // a coin is worth 10 * (tier + 1)
const MIN_SPAWN_MS = 280; // fastest coin spawn interval (tier 6 and up)
const TIME_SLACK_MS = 2000; // rounding and frame jitter allowance
const REASONS = new Set(['fuse', 'hit', 'bankquit']);

// Rate limit: at most RATE_MAX POST /score calls per name in one window.
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX = 10;

// ---------------------------------------------------------------------------
// Round 14: gold gummy packs. One source of truth for the shop.
// gold is the base amount; bonus is extra gold granted with the same pack.
// Credited gold = gold + bonus. priceCents is USD cents.
// priceEnv names the worker secret that holds the Stripe Price id for the pack.
// If you change a price here, change the Stripe Price to match (same cents).
// ---------------------------------------------------------------------------

const GOLD_PACKS = [
  { packId: 'gold-pack-pouch', gold: 80, bonus: 0, priceCents: 199, currency: 'USD', label: '80 gold gummies', priceEnv: 'STRIPE_PRICE_GOLD_POUCH' },
  { packId: 'gold-pack-bucket', gold: 300, bonus: 40, priceCents: 499, currency: 'USD', label: '300 gold gummies + 40 bonus', priceEnv: 'STRIPE_PRICE_GOLD_BUCKET' },
  { packId: 'gold-pack-chest', gold: 800, bonus: 160, priceCents: 999, currency: 'USD', label: '800 gold gummies + 160 bonus', priceEnv: 'STRIPE_PRICE_GOLD_CHEST' },
  { packId: 'gold-pack-trunk', gold: 2000, bonus: 500, priceCents: 2499, currency: 'USD', label: '2000 gold gummies + 500 bonus', priceEnv: 'STRIPE_PRICE_GOLD_TRUNK' },
  { packId: 'gold-pack-vault', gold: 6000, bonus: 1800, priceCents: 4999, currency: 'USD', label: '6000 gold gummies + 1800 bonus', priceEnv: 'STRIPE_PRICE_GOLD_VAULT' },
];

function packTotalGold(pack) {
  return Math.max(0, Math.floor(Number(pack && pack.gold) || 0)) + Math.max(0, Math.floor(Number(pack && pack.bonus) || 0));
}

const PACKS_BY_ID = new Map(GOLD_PACKS.map((p) => [p.packId, p]));
const GOLD_PAGE_URL = 'https://trippyhippiellc.github.io/greed/';
const SESSION_RE = /^cs_[A-Za-z0-9_]{8,255}$/;
const PLAYER_ID_RE = /^[A-Za-z0-9_-]{16,64}$/;
const MAX_GOLD_BODY = 2048;
const MAX_RESTORE_BODY = 8192;
const GOLD_RATE_WINDOW_MS = 60 * 1000;
// Calls per minute per identity (IP address when present, else player id).
const GOLD_RATE = { packs: 120, checkout: 10, redeem: 30, balance: 60, restore: 30 };

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};

function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...CORS,
      ...extra,
    },
  });
}

function cleanName(value) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_NAME)
    .trim();
}

function dayToMs(day) {
  if (typeof day !== 'string' || !DAY_RE.test(day)) return NaN;
  const [y, m, d] = day.split('-').map(Number);
  const ms = Date.UTC(y, m - 1, d);
  const dt = new Date(ms);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return NaN;
  return ms;
}

function clampInt(value, min, max, fallback = 0) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.floor(n)));
}

// Whole number from a JSON value, or NaN when it is not a whole number.
function toInt(value) {
  if (typeof value === 'number') return Number.isFinite(value) && Number.isInteger(value) ? value : NaN;
  if (typeof value === 'string' && value.trim() !== '') {
    const n = Number(value);
    return Number.isFinite(n) && Number.isInteger(n) ? n : NaN;
  }
  return NaN;
}

// Check one run summary against the day seed and the game rules.
// Returns { ok: true } or { ok: false, error } with a short error code.
// These checks reject summaries that cannot come from a real run. They cannot
// prove that a run happened: a modified client can compute a plausible summary.
function checkProof(body, day) {
  const seed = typeof body.seed === 'string' ? body.seed.trim() : '';
  if (seed !== day) return { ok: false, error: 'bad_seed' };

  const score = toInt(body.score);
  if (!Number.isFinite(score) || score < 0 || score > MAX_SCORE) return { ok: false, error: 'bad_score' };
  // Every coin is worth 10 * (tier + 1), so banked score is always a multiple of 10.
  if (score % POT_UNIT !== 0) return { ok: false, error: 'bad_score' };

  const banks = toInt(body.banks);
  if (!Number.isFinite(banks) || banks < 0 || banks > MAX_BANKS) return { ok: false, error: 'bad_banks' };
  const tier = toInt(body.tier);
  // Core rule: tier starts at 0 and rises by one on every bank. So tier === banks.
  if (!Number.isFinite(tier) || tier !== banks) return { ok: false, error: 'bad_tier' };

  const coins = toInt(body.coins);
  if (!Number.isFinite(coins) || coins < 0 || coins > MAX_COINS) return { ok: false, error: 'bad_coins' };

  if (typeof body.reason !== 'string' || !REASONS.has(body.reason)) return { ok: false, error: 'bad_reason' };

  const durationMs = toInt(body.durationMs);
  if (!Number.isFinite(durationMs) || durationMs < 0) return { ok: false, error: 'bad_duration' };
  if (durationMs > MAX_RUN_MS) return { ok: false, error: 'run_too_long' };

  // Optional round 2 summary fields: if sent, they must make sense.
  let bounces = 0;
  if (body.bounces != null) {
    bounces = toInt(body.bounces);
    if (!Number.isFinite(bounces) || bounces < 0) return { ok: false, error: 'bad_proof' };
  }
  if (body.maxCoinStreak != null) {
    const streak = toInt(body.maxCoinStreak);
    if (!Number.isFinite(streak) || streak < 0 || streak > coins) return { ok: false, error: 'bad_proof' };
  }

  // Coins: the spawn interval is at least MIN_SPAWN_MS at every tier. The Nth coin
  // cannot spawn before (N - 1) * MIN_SPAWN_MS, so a run has at most
  // floor(durationMs / MIN_SPAWN_MS) + 1 coins collected (plus 1 for rounding).
  const maxCoins = Math.floor(durationMs / MIN_SPAWN_MS) + 2;
  if (coins > maxCoins) return { ok: false, error: 'too_many_coins' };
  if (coins > 1 && durationMs + 100 < (coins - 1) * MIN_SPAWN_MS) {
    return { ok: false, error: 'too_many_coins' };
  }

  // Score: tier never passes the final bank count, so each collected coin is worth
  // at most 10 * (banks + 1). Banked score cannot pass the value of all coins.
  const maxScore = POT_UNIT * (banks + 1) * coins;
  if (score > maxScore) return { ok: false, error: 'score_too_high' };

  // Fuse (round 6): each segment starts at 8 s, a coin adds 0.5 s (never above
  // 8 s) and a rim bounce takes 1 s. A run with B banks has at most B + 1
  // segments, so it lasts under 8 * (B + 1) + 0.5 * coins - bounces seconds.
  // If bounces is not sent, 0 is used: the looser but safe bound.
  const maxFuseMs = (banks + 1) * FUSE_MS + coins * COIN_FUSE_MS - bounces * BOUNCE_FUSE_MS + TIME_SLACK_MS;
  if (durationMs > maxFuseMs) return { ok: false, error: 'fuse_mismatch' };

  return { ok: true };
}

// Count one POST /score call for this name in the current fixed window.
// Every call counts, accepted or rejected. Returns { ok, retryAfter? }.
async function takeRateSlot(env, name, now) {
  const windowStart = Math.floor(now / RATE_WINDOW_MS) * RATE_WINDOW_MS;
  await env.DB.prepare(
    `INSERT INTO name_rate (name, window_start, count) VALUES (?1, ?2, 1)
     ON CONFLICT(name) DO UPDATE SET
       count = CASE WHEN name_rate.window_start = excluded.window_start THEN name_rate.count + 1 ELSE 1 END,
       window_start = excluded.window_start`
  ).bind(name, windowStart).run();
  const row = await env.DB.prepare(
    'SELECT window_start, count FROM name_rate WHERE name = ?1'
  ).bind(name).first();
  const count = Number(row && row.count);
  if (Number.isFinite(count) && count > RATE_MAX) {
    const start = Number(row && row.window_start) || windowStart;
    const retryAfter = Math.max(1, Math.ceil((start + RATE_WINDOW_MS - now) / 1000));
    return { ok: false, retryAfter };
  }
  return { ok: true };
}

async function getTop(url, env) {
  const day = url.searchParams.get('day') || new Date().toISOString().slice(0, 10);
  if (!Number.isFinite(dayToMs(day))) return json({ ok: false, error: 'bad_day' }, 400);
  const limit = clampInt(url.searchParams.get('limit'), 1, BOARD_SIZE, BOARD_SIZE);
  const { results } = await env.DB.prepare(
    'SELECT name, score FROM scores WHERE day = ?1 ORDER BY score DESC, name ASC LIMIT ?2'
  ).bind(day, limit).all();
  const rows = (results || []).map((r) => ({ name: r.name, score: r.score }));
  return json({ ok: true, day, rows }, 200, { 'Cache-Control': 'public, max-age=15' });
}

async function postScore(request, env) {
  const raw = await request.text();
  if (raw.length > MAX_BODY) return json({ ok: false, error: 'too_large' }, 413);
  let body;
  try {
    body = JSON.parse(raw);
  } catch (_) {
    return json({ ok: false, error: 'bad_json' }, 400);
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return json({ ok: false, error: 'bad_body' }, 400);
  }

  const day = typeof body.day === 'string' ? body.day.trim() : '';
  const dayMs = dayToMs(day);
  if (!Number.isFinite(dayMs)) return json({ ok: false, error: 'bad_day' }, 400);
  const todayMs = Math.floor(Date.now() / DAY_MS) * DAY_MS;
  // Local dates can be up to one day away from UTC; reject anything further out.
  if (Math.abs(dayMs - todayMs) > DAY_MS) return json({ ok: false, error: 'day_out_of_range' }, 400);

  const name = cleanName(body.name) || 'Player';
  const now = Date.now();

  // Rate limit every submission for one name, accepted or not.
  const slot = await takeRateSlot(env, name, now);
  if (!slot.ok) {
    return json({ ok: false, error: 'rate_limited', retryAfter: slot.retryAfter }, 429, {
      'Retry-After': String(slot.retryAfter),
    });
  }

  // Simple proof: the run summary must fit the day seed and the game rules.
  const proof = checkProof(body, day);
  if (!proof.ok) return json({ ok: false, error: proof.error }, 400);

  const score = Number(body.score);
  const tier = Number(body.tier);
  const banks = Number(body.banks);

  // Keep each player's best score per day (keyed by day + name).
  await env.DB.prepare(
    `INSERT INTO scores (day, name, score, tier, banks, created_at)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6)
     ON CONFLICT(day, name) DO UPDATE SET
       score = excluded.score, tier = excluded.tier, banks = excluded.banks, created_at = excluded.created_at
     WHERE excluded.score > scores.score`
  ).bind(day, name, score, tier, banks, now).run();

  const mine = await env.DB.prepare(
    'SELECT score FROM scores WHERE day = ?1 AND name = ?2'
  ).bind(day, name).first();
  const best = mine ? mine.score : score;

  // Rank = 1 + number of players strictly ahead (ties broken by name, A first).
  const ahead = await env.DB.prepare(
    'SELECT COUNT(*) AS n FROM scores WHERE day = ?1 AND (score > ?2 OR (score = ?2 AND name < ?3))'
  ).bind(day, best, name).first();
  const rank = Number(ahead && ahead.n ? ahead.n : 0) + 1;

  return json({
    ok: true,
    day,
    name,
    score: best,
    rank,
    top100: rank <= BOARD_SIZE,
  });
}

// ---------------------------------------------------------------------------
// Round 8: gold helpers (packs, Stripe Checkout, receipts, signed record)
// ---------------------------------------------------------------------------

function publicPack(p) {
  return { packId: p.packId, gold: p.gold, bonus: p.bonus, priceCents: p.priceCents, currency: p.currency, label: p.label };
}

function goldError(error, status, extra = {}) {
  return json({ ok: false, error, ...extra }, status);
}

function cleanPlayerId(value) {
  if (typeof value !== 'string') return '';
  const s = value.trim();
  return PLAYER_ID_RE.test(s) ? s : '';
}

function cleanReceipt(value) {
  if (typeof value !== 'string') return '';
  const s = value.trim();
  return SESSION_RE.test(s) ? s : '';
}

async function readJsonBody(request, maxBytes) {
  const raw = await request.text();
  if (raw.length > maxBytes) return { error: json({ ok: false, error: 'too_large' }, 413) };
  let body;
  try {
    body = JSON.parse(raw);
  } catch (_) {
    return { error: json({ ok: false, error: 'bad_json' }, 400) };
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: json({ ok: false, error: 'bad_body' }, 400) };
  }
  return { body };
}

function stripeKey(env) {
  return typeof env.STRIPE_SECRET_KEY === 'string' ? env.STRIPE_SECRET_KEY.trim() : '';
}

// One rate window per route + identity, stored in D1 (gold_rate table).
// Every call counts, accepted or rejected. Returns { ok, retryAfter? }.
async function takeGoldSlot(env, route, identity, now) {
  const max = GOLD_RATE[route];
  const windowStart = Math.floor(now / GOLD_RATE_WINDOW_MS) * GOLD_RATE_WINDOW_MS;
  await env.DB.prepare(
    `INSERT INTO gold_rate (key, window_start, count) VALUES (?1, ?2, 1)
     ON CONFLICT(key) DO UPDATE SET
       count = CASE WHEN gold_rate.window_start = excluded.window_start THEN gold_rate.count + 1 ELSE 1 END,
       window_start = excluded.window_start`
  ).bind(identity, windowStart).run();
  const row = await env.DB.prepare(
    'SELECT window_start, count FROM gold_rate WHERE key = ?1'
  ).bind(identity).first();
  const count = Number(row && row.count);
  if (Number.isFinite(count) && count > max) {
    const start = Number(row && row.window_start) || windowStart;
    const retryAfter = Math.max(1, Math.ceil((start + GOLD_RATE_WINDOW_MS - now) / 1000));
    return { ok: false, retryAfter };
  }
  return { ok: true };
}

// Gold limits are per caller: the Cloudflare IP header when present, else the
// player id, else a shared bucket. Route name keeps the buckets separate.
function goldRateIdentity(request, playerId) {
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip && ip.trim()) return 'i:' + ip.trim().slice(0, 64);
  const pid = cleanPlayerId(playerId);
  if (pid) return 'p:' + pid;
  return 'unknown';
}

function rate429(slot) {
  return json({ ok: false, error: 'rate_limited', retryAfter: slot.retryAfter }, 429, {
    'Retry-After': String(slot.retryAfter),
  });
}

// Minimal Stripe API call with the secret key (never sent to the client).
async function stripeRequest(env, method, path, form) {
  const key = stripeKey(env);
  if (!key) return { ok: false, error: 'gold_not_configured', status: 503 };
  let res;
  try {
    res = await fetch('https://api.stripe.com/v1' + path, {
      method,
      headers: {
        Authorization: `Bearer ${key}`,
        ...(form ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}),
      },
      ...(form ? { body: form.toString() } : {}),
    });
  } catch (_) {
    return { ok: false, error: 'stripe_unreachable', status: 502 };
  }
  let data = null;
  try {
    data = await res.json();
  } catch (_) {
    data = null;
  }
  if (!res.ok) {
    if (res.status === 404) return { ok: false, error: 'session_not_found', status: 400 };
    return { ok: false, error: 'stripe_error', status: 502 };
  }
  return { ok: true, data: data && typeof data === 'object' ? data : {} };
}

// Signed record of paid gold, kept by the client so a new device can restore
// it by player id. HMAC-SHA256 with GOLD_SIGN_KEY (falls back to the Stripe
// secret when GOLD_SIGN_KEY is not set). Format: v1.<payload>.<signature>.
function signKey(env) {
  const own = typeof env.GOLD_SIGN_KEY === 'string' ? env.GOLD_SIGN_KEY.trim() : '';
  return own || stripeKey(env);
}

function b64url(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64urlToBytes(text) {
  const pad = '='.repeat((4 - (text.length % 4)) % 4);
  const bin = atob(text.replace(/-/g, '+').replace(/_/g, '/') + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
  return out;
}

async function hmacB64(keyText, text) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(keyText), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(text));
  return b64url(new Uint8Array(sig));
}

async function makeGoldRecord(env, playerId, totalGold, purchases) {
  const key = signKey(env);
  if (!key) return null;
  const payload = { v: 1, playerId, gold: totalGold, purchases, iat: Date.now() };
  const body = b64url(new TextEncoder().encode(JSON.stringify(payload)));
  const sig = await hmacB64(key, body);
  return `v1.${body}.${sig}`;
}

async function readGoldRecord(env, record) {
  if (typeof record !== 'string' || record.length > MAX_RESTORE_BODY) return null;
  const key = signKey(env);
  if (!key) return null;
  const parts = record.split('.');
  if (parts.length !== 3 || parts[0] !== 'v1') return null;
  const expected = await hmacB64(key, parts[1]);
  if (expected.length !== parts[2].length) return null;
  let diff = 0;
  for (let i = 0; i < expected.length; i += 1) diff |= expected.charCodeAt(i) ^ parts[2].charCodeAt(i);
  if (diff !== 0) return null;
  try {
    const data = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[1])));
    return data && data.v === 1 && cleanPlayerId(data.playerId) ? data : null;
  } catch (_) {
    return null;
  }
}

// Paid gold total and receipts for one player id. D1 is the authority.
async function goldLedger(env, playerId) {
  const totalRow = await env.DB.prepare(
    'SELECT COALESCE(SUM(gold), 0) AS total FROM gold_receipts WHERE player_id = ?1'
  ).bind(playerId).first();
  const total = Math.max(0, Math.floor(Number(totalRow && totalRow.total) || 0));
  const { results } = await env.DB.prepare(
    'SELECT session_id, pack_id, gold, created_at FROM gold_receipts WHERE player_id = ?1 ORDER BY created_at ASC, session_id ASC LIMIT 500'
  ).bind(playerId).all();
  const purchases = (results || []).map((r) => ({
    sessionId: r.session_id,
    packId: r.pack_id,
    gold: r.gold,
    at: r.created_at,
  }));
  return { total, purchases };
}

async function goldBalancePayload(env, playerId) {
  const ledger = await goldLedger(env, playerId);
  const record = await makeGoldRecord(env, playerId, ledger.total, ledger.purchases);
  return { ok: true, playerId, gold: ledger.total, purchases: ledger.purchases, record };
}

async function redeemResult(env, row, duplicate) {
  const ledger = await goldLedger(env, row.player_id);
  const record = await makeGoldRecord(env, row.player_id, ledger.total, ledger.purchases);
  return json({
    ok: true,
    packId: row.pack_id,
    gold: row.gold,
    playerId: row.player_id,
    totalGold: ledger.total,
    duplicate,
    record,
  });
}

async function getGoldPacks(request, env) {
  const slot = await takeGoldSlot(env, 'packs', goldRateIdentity(request, ''), Date.now());
  if (!slot.ok) return rate429(slot);
  return json({ ok: true, packs: GOLD_PACKS.map(publicPack) });
}

async function getGoldBalance(request, url, env) {
  const playerId = cleanPlayerId(url.searchParams.get('playerId') || '');
  const slot = await takeGoldSlot(env, 'balance', goldRateIdentity(request, playerId), Date.now());
  if (!slot.ok) return rate429(slot);
  if (!playerId) return goldError('bad_player', 400);
  return json(await goldBalancePayload(env, playerId));
}

// Create one Stripe Checkout Session for a pack. The price id comes from a
// worker secret; the client cannot choose an amount or a gold value.
async function postGoldCheckout(request, env) {
  const parsed = await readJsonBody(request, MAX_GOLD_BODY);
  if (parsed.error) return parsed.error;
  const body = parsed.body;
  const slot = await takeGoldSlot(env, 'checkout', goldRateIdentity(request, body.playerId), Date.now());
  if (!slot.ok) return rate429(slot);
  const packId = typeof body.packId === 'string' ? body.packId.trim() : '';
  const pack = PACKS_BY_ID.get(packId);
  if (!pack) return goldError('unknown_pack', 400);
  const playerId = cleanPlayerId(body.playerId);
  if (!playerId) return goldError('bad_player', 400);
  if (!stripeKey(env)) return goldError('gold_not_configured', 503);
  const priceId = typeof env[pack.priceEnv] === 'string' ? env[pack.priceEnv].trim() : '';
  if (!priceId) return goldError('price_not_set', 503);
  const successUrl = typeof env.GOLD_SUCCESS_URL === 'string' && env.GOLD_SUCCESS_URL.trim()
    ? env.GOLD_SUCCESS_URL.trim()
    : `${GOLD_PAGE_URL}?gold=success&session_id={CHECKOUT_SESSION_ID}`;
  const form = new URLSearchParams();
  form.set('mode', 'payment');
  form.set('success_url', successUrl);
  form.set('cancel_url', `${GOLD_PAGE_URL}?gold=cancel`);
  form.set('client_reference_id', playerId);
  form.set('line_items[0][price]', priceId);
  form.set('line_items[0][quantity]', '1');
  form.set('metadata[packId]', pack.packId);
  form.set('metadata[playerId]', playerId);
  form.set('metadata[gold]', String(packTotalGold(pack)));
  const result = await stripeRequest(env, 'POST', '/checkout/sessions', form);
  if (!result.ok) return goldError(result.error, result.status || 502);
  const session = result.data;
  if (typeof session.url !== 'string' || !/^https:\/\//.test(session.url)) return goldError('stripe_error', 502);
  return json({
    ok: true,
    packId: pack.packId,
    gold: pack.gold,
    bonus: pack.bonus,
    totalGold: packTotalGold(pack),
    priceCents: pack.priceCents,
    currency: pack.currency,
    url: session.url,
    sessionId: typeof session.id === 'string' ? session.id : '',
  });
}

// Redeem a paid Checkout Session. The worker asks Stripe directly for the
// session status, reads the pack from the session metadata, and grants only
// that pack's gold plus bonus. The session id is stored once, so a replay
// returns the same result and never doubles gold.
async function postGoldRedeem(request, env) {
  const parsed = await readJsonBody(request, MAX_GOLD_BODY);
  if (parsed.error) return parsed.error;
  const body = parsed.body;
  const slot = await takeGoldSlot(env, 'redeem', goldRateIdentity(request, body.playerId), Date.now());
  if (!slot.ok) return rate429(slot);
  const packId = typeof body.packId === 'string' ? body.packId.trim() : '';
  const pack = PACKS_BY_ID.get(packId);
  if (!pack) return goldError('unknown_pack', 400);
  const receipt = cleanReceipt(body.receipt);
  if (!receipt) return goldError('bad_receipt', 400);

  const seen = await env.DB.prepare(
    'SELECT session_id, player_id, pack_id, gold FROM gold_receipts WHERE session_id = ?1'
  ).bind(receipt).first();
  if (seen) return await redeemResult(env, seen, true);

  if (!stripeKey(env)) return goldError('gold_not_configured', 503);
  const result = await stripeRequest(env, 'GET', '/checkout/sessions/' + encodeURIComponent(receipt));
  if (!result.ok) return goldError(result.error, result.status || 502);
  const session = result.data;

  // Never trust an amount or gold value sent by the client. Check Stripe.
  if (session.status !== 'complete' || session.payment_status !== 'paid') {
    return goldError('not_paid', 402);
  }
  const meta = session.metadata && typeof session.metadata === 'object' ? session.metadata : {};
  if (meta.packId !== pack.packId) return goldError('pack_mismatch', 400);
  if (Number(session.amount_total) !== pack.priceCents) return goldError('amount_mismatch', 400);
  if (String(session.currency || '').toLowerCase() !== pack.currency.toLowerCase()) {
    return goldError('amount_mismatch', 400);
  }
  const playerId = cleanPlayerId(meta.playerId) || cleanPlayerId(session.client_reference_id) || cleanPlayerId(body.playerId);
  if (!playerId) return goldError('bad_player', 400);

  const info = await env.DB.prepare(
    `INSERT OR IGNORE INTO gold_receipts (session_id, player_id, pack_id, gold, amount_cents, currency, created_at)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)`
  ).bind(receipt, playerId, pack.packId, packTotalGold(pack), pack.priceCents, pack.currency.toLowerCase(), Date.now()).run();
  const inserted = !!(info && info.meta && Number(info.meta.changes) > 0);
  const row = await env.DB.prepare(
    'SELECT session_id, player_id, pack_id, gold FROM gold_receipts WHERE session_id = ?1'
  ).bind(receipt).first();
  if (!row) return goldError('server_error', 500);
  return await redeemResult(env, row, !inserted);
}

// Restore paid gold on a new device by player id, or by the signed record the
// old device saved. The answer is always read fresh from D1.
async function postGoldRestore(request, env) {
  const parsed = await readJsonBody(request, MAX_RESTORE_BODY);
  if (parsed.error) return parsed.error;
  const body = parsed.body;
  const slot = await takeGoldSlot(env, 'restore', goldRateIdentity(request, body.playerId), Date.now());
  if (!slot.ok) return rate429(slot);
  let playerId = '';
  if (body.record != null && body.record !== '') {
    const data = await readGoldRecord(env, body.record);
    if (!data) return goldError('bad_record', 400);
    playerId = data.playerId;
  } else {
    playerId = cleanPlayerId(body.playerId);
    if (!playerId) return goldError('bad_player', 400);
  }
  return json(await goldBalancePayload(env, playerId));
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    const url = new URL(request.url);
    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/health')) {
      return json({ ok: true, service: 'greed-leaderboard' });
    }
    if (!env || !env.DB) return json({ ok: false, error: 'no_database' }, 500);
    try {
      if (request.method === 'GET' && url.pathname === '/top') return await getTop(url, env);
      if (request.method === 'POST' && url.pathname === '/score') return await postScore(request, env);
      if (request.method === 'GET' && url.pathname === '/gold/packs') return await getGoldPacks(request, env);
      if (request.method === 'POST' && url.pathname === '/gold/checkout') return await postGoldCheckout(request, env);
      if (request.method === 'POST' && url.pathname === '/gold/redeem') return await postGoldRedeem(request, env);
      if (request.method === 'GET' && url.pathname === '/gold/balance') return await getGoldBalance(request, url, env);
      if (request.method === 'POST' && url.pathname === '/gold/restore') return await postGoldRestore(request, env);
      return json({ ok: false, error: 'not_found' }, 404);
    } catch (_) {
      return json({ ok: false, error: 'server_error' }, 500);
    }
  },
};
