# GREED score server (optional)

A small daily leaderboard on Cloudflare Workers + D1. It costs $0 and needs no credit card.
Workers Free gives 100,000 requests per day. D1 Free gives 5 million rows read and 100,000 rows written per day, with 5 GB storage.
When a daily limit is hit, requests fail until 00:00 UTC. The client then falls back to offline boards.

If the worker is not deployed, the game still works: `submitScore` and `top` resolve `{ offline: true }` when `window.GREED_BOARD_URL` is unset.

## Run steps (one time, about 5 minutes)

1. Make a free Cloudflare account at https://dash.cloudflare.com/sign-up (email only, no card). Workers Free is the default plan.
2. Open a terminal in this `worker/` folder.
3. Run `npx wrangler login`. A browser opens; approve the login.
4. Run `npx wrangler d1 create greed-board`. Copy the printed `database_id` into `wrangler.toml`.
5. Run `npx wrangler d1 execute greed-board --remote --file=schema.sql`. This creates the `scores` table.
6. Run `npx wrangler deploy`. The output shows the URL, for example `https://greed-leaderboard.your-name.workers.dev`.
7. Give that URL to Agent 4 (owner of `index.html` and `app.js`). Agent 4 must set it before any board call:
   `window.GREED_BOARD_URL = 'https://greed-leaderboard.your-name.workers.dev';`
8. Check it: open `https://<your-worker-url>/top?day=2026-12-31&limit=10` in a browser. It must return `{"ok":true,...,"rows":[]}`.

No secret or API key is needed. Nothing is billed. To stop the server, run `npx wrangler delete` or delete the worker in the Cloudflare dashboard.

## API

- `GET /top?day=YYYY-MM-DD&limit=100` (limit 1 to 100)
  Returns `{ "ok": true, "day": "YYYY-MM-DD", "rows": [{ "name": "Austin", "score": 1240 }] }`, highest score first.
- `POST /score` with JSON `{ "day": "YYYY-MM-DD", "name": "Austin", "score": 1240, "tier": 6, "banks": 4 }`
  Returns `{ "ok": true, "day": "...", "name": "Austin", "score": 1240, "rank": 7, "top100": true }`.
- CORS is open (`*`) so GitHub Pages can call it from the browser.

## Rules in the worker

- One row per player name per day. A new score replaces the old one only if it is higher.
- `name` is cut to 16 characters and defaults to `Player`.
- `score` must be an integer from 0 to 5,000,000. `tier` is clamped to 0 to 500, `banks` to 0 to 1000.
- `day` must be a real date within one day of the current UTC date.
- The board keeps every name for a day. `top` returns at most the best 100 rows.

## Client match (`src/boards.js`)

- `submitScore(entry)` sends `{ day, name, score, tier, banks }` to `/score`. The response `rank` is saved in history and unlocks the `top-100` achievement when the rank is 100 or better.
- `top(day, limit)` reads `/top` and returns `{ rows: [{ name, score }] }`.
- Both resolve `{ offline: true }` on any network error, timeout or unset URL. They never throw.
