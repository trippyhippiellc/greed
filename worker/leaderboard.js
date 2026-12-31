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
      return json({ ok: false, error: 'not_found' }, 404);
    } catch (_) {
      return json({ ok: false, error: 'server_error' }, 500);
    }
  },
};
