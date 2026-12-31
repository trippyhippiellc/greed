# GREED score server (optional)

A small daily leaderboard on Cloudflare Workers + D1. It costs $0 and needs no credit card.
Workers Free gives 100,000 requests per day. D1 Free gives 5 million rows read and 100,000 rows written per day, with 5 GB storage.
When a daily limit is hit, requests fail until 00:00 UTC. The client then falls back to offline boards.

If the worker is not deployed, the game still works: `submitScore` and `top` resolve `{ offline: true }` when `window.GREED_BOARD_URL` is unset.

## Run steps for Austin (one time, about 5 minutes)

1. Make a free Cloudflare account at https://dash.cloudflare.com/sign-up (email only, no card). Workers Free is the default plan.
2. Open a terminal in this `worker/` folder.
3. Run `npx wrangler login`. A browser opens; approve the login.
4. Run `npx wrangler d1 create greed-board`. Copy the printed `database_id` into `wrangler.toml`.
5. Run `npx wrangler d1 execute greed-board --remote --file=schema.sql`. This creates the `scores` table and the `name_rate` table. Run this again after any schema change; every statement uses `IF NOT EXISTS`, so it is safe to repeat.
6. Run `npx wrangler deploy`. The output shows the URL, for example `https://greed-leaderboard.your-name.workers.dev`.
7. Give that URL to Agent 4 (owner of `index.html` and `app.js`). Agent 4 must set it before any board call:
   `window.GREED_BOARD_URL = 'https://greed-leaderboard.your-name.workers.dev';`
8. Check it: open `https://<your-worker-url>/top?day=2026-12-31&limit=10` in a browser. It must return `{"ok":true,...,"rows":[]}`.

No secret or API key is needed. Nothing is billed. To stop the server, run `npx wrangler delete` or delete the worker in the Cloudflare dashboard.

## API

- `GET /top?day=YYYY-MM-DD&limit=100` (limit 1 to 100)
  Returns `{ "ok": true, "day": "YYYY-MM-DD", "rows": [{ "name": "Austin", "score": 1240 }] }`, highest score first.
- `POST /score` with a run summary proof (all fields are required except `bounces` and `maxCoinStreak`):

  ```json
  {
    "day": "2026-12-31",
    "seed": "2026-12-31",
    "name": "Austin",
    "score": 1240,
    "tier": 3,
    "banks": 3,
    "coins": 18,
    "reason": "fuse",
    "durationMs": 23400,
    "bounces": 2,
    "maxCoinStreak": 4
  }
  ```

  Returns `{ "ok": true, "day": "2026-12-31", "name": "Austin", "score": 1240, "rank": 7, "top100": true }`.
- A rejected score returns `{ "ok": false, "error": "<code>" }` with HTTP 400, or HTTP 429 for the rate limit.
- Error codes: `bad_json`, `bad_body`, `too_large`, `bad_day`, `day_out_of_range`, `bad_seed`, `bad_score`, `bad_tier`, `bad_banks`, `bad_coins`, `bad_reason`, `bad_duration`, `run_too_long`, `too_many_coins`, `score_too_high`, `fuse_mismatch`, `bad_proof`, `rate_limited`, `not_found`, `server_error`.
- CORS is open (`*`) so GitHub Pages can call it from the browser.

## Proof rules (round 6)

A score is stored only when its run summary passes every check. The worker rechecks the summary against the day seed with the same rules as `src/core.js`:

- `day` is a real date within one day of the current UTC date. `seed` must equal `day` (the daily arena seed).
- `tier` must equal `banks` (tier rises by one on every bank). `banks` is 0 to 1000, `coins` is 0 to 20000.
- `score` is a whole number from 0 to 5,000,000 and a multiple of 10 (all coin values are `10 * (tier + 1)`). It cannot be more than `10 * (banks + 1) * coins`.
- `coins` cannot be more than the fastest possible spawn rate allows. Coins spawn at most once every 0.28 s, so `coins <= floor(durationMs / 280) + 2`, and a run with N coins lasts at least `(N - 1) * 280` ms.
- Fuse check (round 6 rules): the fuse starts at 8 s and resets to 8 s on every bank. Each coin adds 0.5 s, but the fuse never goes above 8 s. Each rim bounce takes 1 s off the fuse. A run with B banks has at most B + 1 fuse segments, so `durationMs <= (banks + 1) * 8000 + coins * 500 - bounces * 1000 + 2000`. When `bounces` is not sent, 0 is used: that is the looser but safe bound. The last 2 s cover rounding and frame jitter.
- `durationMs` is a whole number from 0 to 900,000 (15 minutes). Runs longer than 15 minutes are rejected.
- `reason` is `fuse`, `hit` or `bankquit`.
- If sent, `maxCoinStreak` must be 0 to `coins`, and `bounces` must be 0 or more.
- `name` is cut to 16 characters and defaults to `Player`.

The limits are constants at the top of `leaderboard.js`: `MAX_SCORE`, `MAX_RUN_MS`, `MAX_BANKS`, `MAX_COINS`, `FUSE_MS`, `COIN_FUSE_MS`, `BOUNCE_FUSE_MS`, `POT_UNIT`, `MIN_SPAWN_MS`, `TIME_SLACK_MS`, `RATE_WINDOW_MS`, `RATE_MAX`. If Austin changes the game rules in `src/core.js` (fuse, coin fuse gain, bounce cost, coin spawn rate, coin value), change these constants to match and run `npx wrangler deploy` again.

## Rate limit

Each name can call `POST /score` at most 10 times per 60 seconds. Every call counts, accepted or rejected, and the count is stored in D1 (`name_rate` table). Over the limit the worker returns HTTP 429 with `{ "ok": false, "error": "rate_limited", "retryAfter": <seconds> }` and a `Retry-After` header.
A rejected call is not stored on the board. Each name keeps one row per day; a new score replaces the old one only if it is higher.

Names are not accounts. Anyone can type any name, so the limit applies per typed name. The name `Player` is shared by everyone who leaves the name field empty.

## What the worker stops and what it does not stop

The proof stops impossible summaries: a huge score with few coins or banks, more coins than the spawn rate allows, a run longer than the fuse rule allows, a run longer than 15 minutes, a wrong day seed, or a mismatch between tier and banks. It also slows one name that floods the board. The fuse check gets tighter when the client sends `bounces` (round 6); a cheater can leave it out, so the worker never depends on it.

The proof does not stop a modified client that computes a plausible summary without playing, a bot that plays well, made-up names, or a copy of the game. The worker has no login and no secret. It cannot prove that a run happened. Do not treat the board as cheat-proof.

## Client match (`src/boards.js`)

- `submitScore(entry)` sends `{ day, seed, name, score, tier, banks, coins, reason, durationMs }` (and `bounces`, `maxCoinStreak` when known) to `/score`. The response `rank` is saved in history and unlocks the `top-100` achievement when the rank is 100 or better.
- `top(day, limit)` reads `/top` and returns `{ rows: [{ name, score }] }`.
- Both resolve `{ offline: true }` on a network error, timeout, unset URL or rejected proof. They never throw.
