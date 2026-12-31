// GREED daily leaderboard — Cloudflare Worker + D1.
// Runs on the Cloudflare Workers Free plan: no card, no paid account.
// Routes:
//   GET  /top?day=YYYY-MM-DD&limit=100  -> { ok, day, rows: [{ name, score }] }
//   POST /score  { day, name, score, tier, banks } -> { ok, day, name, score, rank, top100 }
//   GET  /                              -> { ok: true, service: 'greed-leaderboard' }

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const BOARD_SIZE = 100;
const MAX_NAME = 16;
const MAX_BODY = 2048;
const MAX_SCORE = 5000000; // sanity cap; real runs stay far below this
const DAY_MS = 86400000;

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
  if (!body || typeof body !== 'object') return json({ ok: false, error: 'bad_body' }, 400);

  const dayMs = dayToMs(body.day);
  if (!Number.isFinite(dayMs)) return json({ ok: false, error: 'bad_day' }, 400);
  const todayMs = Math.floor(Date.now() / DAY_MS) * DAY_MS;
  // Local dates can be up to one day away from UTC; reject anything further out.
  if (Math.abs(dayMs - todayMs) > DAY_MS) return json({ ok: false, error: 'day_out_of_range' }, 400);

  const name = cleanName(body.name) || 'Player';
  const score = Math.floor(Number(body.score));
  if (!Number.isFinite(score) || score < 0 || score > MAX_SCORE) {
    return json({ ok: false, error: 'bad_score' }, 400);
  }
  const tier = clampInt(body.tier, 0, 500);
  const banks = clampInt(body.banks, 0, 1000);
  const now = Date.now();

  // Keep each player's best score per day (keyed by day + name).
  await env.DB.prepare(
    `INSERT INTO scores (day, name, score, tier, banks, created_at)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6)
     ON CONFLICT(day, name) DO UPDATE SET
       score = excluded.score, tier = excluded.tier, banks = excluded.banks, created_at = excluded.created_at
     WHERE excluded.score > scores.score`
  ).bind(body.day, name, score, tier, banks, now).run();

  const mine = await env.DB.prepare(
    'SELECT score FROM scores WHERE day = ?1 AND name = ?2'
  ).bind(body.day, name).first();
  const best = mine ? mine.score : score;

  // Rank = 1 + number of players strictly ahead (ties broken by name, A first).
  const ahead = await env.DB.prepare(
    'SELECT COUNT(*) AS n FROM scores WHERE day = ?1 AND (score > ?2 OR (score = ?2 AND name < ?3))'
  ).bind(body.day, best, name).first();
  const rank = Number(ahead && ahead.n ? ahead.n : 0) + 1;

  return json({
    ok: true,
    day: body.day,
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
