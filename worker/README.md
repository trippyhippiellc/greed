# GREED score server and gold shop (optional)

A small daily leaderboard and gold gummy shop on Cloudflare Workers + D1, with card payments through Stripe Checkout.
It uses free plans only. Workers Free gives 100,000 requests per day. D1 Free gives 5 million rows read and 100,000 rows written per day, with 5 GB storage.
When a daily limit is hit, requests fail until 00:00 UTC. The client then falls back to offline boards and the game still works.

If the worker is not deployed, the game still works: `submitScore`, `top` and the gold shop calls resolve `{ offline: true }` when `window.GREED_BOARD_URL` is unset.

## Run steps for Austin (one time, about 15 minutes)

Do these in order. Steps 1 to 5 set up the leaderboard and the gold storage. Steps 6 to 9 add the Stripe keys. Step 10 sets the success URL.

1. **Make a free Cloudflare account** at https://dash.cloudflare.com/sign-up (email only, no card). Workers Free is the default plan. No paid plan is needed for any step here.
2. **Open a terminal in this `worker/` folder** and run `npx wrangler login`. A browser opens; approve the login.
3. **Create the database:** run `npx wrangler d1 create greed-board`. Copy the printed `database_id` into `wrangler.toml`.
4. **Create the tables:** run `npx wrangler d1 execute greed-board --remote --file=schema.sql`.
   This creates `scores`, `name_rate`, `gold_receipts` and `gold_rate`. Run this again after any schema change; every statement uses `IF NOT EXISTS`, so it is safe to repeat.
5. **Deploy the worker:** run `npx wrangler deploy`. The output shows the URL, for example `https://greed-leaderboard.your-name.workers.dev`.
6. **Make your own Stripe account** at https://stripe.com (free to create). Start in **test mode**: the dashboard has a "Test mode" switch, and test payments use card `4242 4242 4242 4242` with any future date and any CVC. No real money moves in test mode. Stripe has no monthly fee, but it takes a small fee from each real card payment (see Stripe's current pricing for your country). To receive real payouts you must finish Stripe's account activation with your own details.
7. **Create five one-time prices in Stripe** (Dashboard → Product catalog → Add product). Each one is a one-time payment in USD. The amount in cents must match the pack in `leaderboard.js` (`priceCents`), or redeem rejects the payment with `amount_mismatch`:

   | Pack | Gold | Bonus | Price | Stripe Price id goes into secret |
   |---|---|---|---|---|
   | `gold-pack-pouch` | 80 | 0 | $1.99 | `STRIPE_PRICE_GOLD_POUCH` |
   | `gold-pack-bucket` | 300 | +40 | $4.99 | `STRIPE_PRICE_GOLD_BUCKET` |
   | `gold-pack-chest` | 800 | +160 | $9.99 | `STRIPE_PRICE_GOLD_CHEST` |
   | `gold-pack-trunk` | 2,000 | +500 | $24.99 | `STRIPE_PRICE_GOLD_TRUNK` |
   | `gold-pack-vault` | 6,000 | +1,800 | $49.99 | `STRIPE_PRICE_GOLD_VAULT` |

   Copy each Price id (starts with `price_`). To change a price or add a pack later, edit `GOLD_PACKS` at the top of `leaderboard.js` and the matching Stripe Price together. The same pack ids and gold amounts are mapped to store product ids in `src/products.js` for the App Store and Google Play.
8. **Put the 6 Stripe values and 1 signing key into worker secrets.** Run each command and paste the value when wrangler asks. Never put a key in a file or commit it.
   - `npx wrangler secret put STRIPE_SECRET_KEY` → your Stripe **Secret key** (Dashboard → Developers → API keys). It starts with `sk_test_` in test mode or `sk_live_` in live mode.
   - `npx wrangler secret put STRIPE_PRICE_GOLD_POUCH` → the `price_...` id for the Pouch pack.
   - `npx wrangler secret put STRIPE_PRICE_GOLD_BUCKET` → the `price_...` id for the Bucket pack.
   - `npx wrangler secret put STRIPE_PRICE_GOLD_CHEST` → the `price_...` id for the Chest pack.
   - `npx wrangler secret put STRIPE_PRICE_GOLD_TRUNK` → the `price_...` id for the Trunk pack.
   - `npx wrangler secret put STRIPE_PRICE_GOLD_VAULT` → the `price_...` id for the Vault pack.
   - `npx wrangler secret put GOLD_SIGN_KEY` → any long random text (for example the output of `openssl rand -hex 32`). This signs the gold restore record. If you skip this secret, the worker signs with `STRIPE_SECRET_KEY` instead.
   Secrets apply to the deployed worker at once. If you are not sure, run `npx wrangler deploy` again.
9. **Set the success URL (you normally do nothing here).** The worker builds `success_url` for each Checkout Session itself: `https://trippyhippiellc.github.io/greed/?gold=success&session_id={CHECKOUT_SESSION_ID}`. You do not need to set a success URL in the Stripe dashboard. Only if the game URL changes, run `npx wrangler secret put GOLD_SUCCESS_URL` and paste the full URL with `{CHECKOUT_SESSION_ID}` in it, for example `https://your-domain.example/?gold=success&session_id={CHECKOUT_SESSION_ID}`. Also set the cancel URL if needed in `GOLD_PAGE_URL` in `leaderboard.js`.
10. **Give the worker URL to Agent 4** (owner of `index.html`, `src/coin_shop.js` and the shell). Agent 4 must set it before any board or gold call:
    `window.GREED_BOARD_URL = 'https://greed-leaderboard.your-name.workers.dev';`
11. **Check it:**
    - Open `https://<your-worker-url>/gold/packs` in a browser. It must return `{"ok":true,"packs":[...]}` with the five packs, their bonuses and USD cents prices.
    - Open `https://<your-worker-url>/top?day=2026-12-31&limit=10`. It must return `{"ok":true,...,"rows":[]}`.
    - In test mode, start a checkout from the game, pay with `4242 4242 4242 4242`, return to the game with `?gold=success&session_id=cs_test_...`, and confirm the gold appears. Reload the success URL (a replay) and confirm the gold does not double.

Nothing is billed for Cloudflare. To stop the worker, run `npx wrangler delete` or delete it in the Cloudflare dashboard. To stop taking real payments, remove the `STRIPE_SECRET_KEY` secret or replace it with a test key.

## API

### Leaderboard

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

### Gold gummies (round 14)

All gold responses are JSON. Error shape is `{ "ok": false, "error": "<code>" }`.

- `GET /gold/packs` — the shop catalogue, one source of truth. Returns `{ "ok": true, "packs": [{ "packId": "gold-pack-bucket", "gold": 300, "bonus": 40, "priceCents": 499, "currency": "USD", "label": "300 gold gummies + 40 bonus" }, ...] }`. `gold` is the base amount, `bonus` is extra gold granted with the same pack (credited gold = gold + bonus). Price is in USD cents. Packs live in `GOLD_PACKS` at the top of `leaderboard.js`:
  - `gold-pack-pouch`: 80 gold, 199 cents ($1.99)
  - `gold-pack-bucket`: 300 gold + 40 bonus (340 total), 499 cents ($4.99)
  - `gold-pack-chest`: 800 gold + 160 bonus (960 total), 999 cents ($9.99)
  - `gold-pack-trunk`: 2,000 gold + 500 bonus (2,500 total), 2,499 cents ($24.99)
  - `gold-pack-vault`: 6,000 gold + 1,800 bonus (7,800 total), 4,999 cents ($49.99)
- `POST /gold/checkout` with `{ "packId": "gold-pack-bucket", "playerId": "<16 to 64 letters, digits, - or _>" }`.
  The worker creates one Stripe Checkout Session for the pack's Price id and returns `{ "ok": true, "packId": "gold-pack-bucket", "gold": 300, "bonus": 40, "totalGold": 340, "priceCents": 499, "currency": "USD", "url": "https://checkout.stripe.com/...", "sessionId": "cs_..." }`.
  Open `url` to pay on Stripe. The success URL returns to the game as `https://trippyhippiellc.github.io/greed/?gold=success&session_id=cs_...`, and a cancelled checkout returns with `?gold=cancel`. Any `gold`, `amount` or `priceCents` field sent by the client is ignored.
- `POST /gold/redeem` with `{ "packId": "gold-pack-bucket", "receipt": "cs_...", "playerId": "<optional>" }`.
  `receipt` is the Checkout Session id from the success URL. The worker asks Stripe directly for that session with the secret key and checks: `status` is `complete`, `payment_status` is `paid`, the session metadata `packId` matches the pack, and `amount_total` and `currency` match the pack in `GOLD_PACKS`. Gold is always the pack's gold plus bonus; a client-sent gold value or amount is ignored. The payer's player id comes from the session metadata (set at checkout), then `client_reference_id`.
  Success: `{ "ok": true, "packId": "gold-pack-bucket", "gold": 340, "playerId": "...", "totalGold": 340, "duplicate": false, "record": "v1.<payload>.<signature>" }`.
  Replay: the same session id returns the same result with `"duplicate": true` and the current `totalGold`; it never adds gold twice. The worker does not call Stripe again on a replay.
- `GET /gold/balance?playerId=...` — paid gold total and purchases for that player id, read from D1: `{ "ok": true, "playerId": "...", "gold": 340, "purchases": [{ "sessionId": "cs_...", "packId": "gold-pack-bucket", "gold": 340, "at": 1767225600000 }], "record": "v1...." }`.
- `POST /gold/restore` with `{ "playerId": "..." }` or `{ "record": "v1...." }` — restore on a new device. The signed record is checked with `GOLD_SIGN_KEY`; a bad record returns HTTP 400 `bad_record`. The answer is read fresh from D1 with the same shape as `/gold/balance`.
- Gold error codes: `bad_json`, `bad_body`, `too_large`, `unknown_pack`, `bad_player`, `bad_receipt`, `not_paid` (HTTP 402), `pack_mismatch`, `amount_mismatch`, `bad_record`, `gold_not_configured` (HTTP 503, no `STRIPE_SECRET_KEY`), `price_not_set` (HTTP 503, pack's Price secret is empty), `stripe_unreachable`, `stripe_error`, `session_not_found`, `rate_limited`, `no_database`, `server_error`.

## Gold storage and idempotency

Everything uses the same D1 database (`greed-board`). No KV namespace is needed.

- `gold_receipts` has one row per paid Stripe Checkout Session (`session_id` is the primary key). The row keeps the player id, pack id, credited gold (base gold plus bonus), amount in cents and currency. Paid gold for a player is `SUM(gold)` for that `player_id`.
- Redeem writes with `INSERT OR IGNORE`. If two requests arrive at the same time, only one row is written and both return the same result. A replay finds the stored row first and returns it with `duplicate: true`.
- `gold_rate` is the rate limit table for gold endpoints.

## Gold rate limit and validation

- Limits per caller per 60 seconds: packs 120, checkout 10, redeem 30, balance 60, restore 30. Every call counts, accepted or rejected. The caller is the Cloudflare IP header (`CF-Connecting-IP`) when present, else the player id, else a shared bucket. Over the limit: HTTP 429, `{ "ok": false, "error": "rate_limited", "retryAfter": <seconds> }`, with a `Retry-After` header. Rows are stored in `gold_rate`.
- `playerId` must be 16 to 64 characters: letters, digits, `-` or `_`. The client makes a random 24-character id in `greed.pid`.
- `receipt` must look like a Checkout Session id (`cs_` plus letters, digits or `_`, 8 to 255 characters).
- Body size: 2048 bytes for packs, checkout and redeem; 8192 bytes for restore.
- Tune the packs in `GOLD_PACKS` and the limits in `GOLD_RATE` at the top of `leaderboard.js`, then run `npx wrangler deploy` again.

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

## Score rate limit

Each name can call `POST /score` at most 10 times per 60 seconds. Every call counts, accepted or rejected, and the count is stored in D1 (`name_rate` table). Over the limit the worker returns HTTP 429 with `{ "ok": false, "error": "rate_limited", "retryAfter": <seconds> }` and a `Retry-After` header.
A rejected call is not stored on the board. Each name keeps one row per day; a new score replaces the old one only if it is higher.

Names are not accounts. Anyone can type any name, so the limit applies per typed name. The name `Player` is shared by everyone who leaves the name field empty.

## What the worker stops and what it does not stop

**Scores:** The proof stops impossible summaries: a huge score with few coins or banks, more coins than the spawn rate allows, a run longer than the fuse rule allows, a run longer than 15 minutes, a wrong day seed, or a mismatch between tier and banks. It also slows one name that floods the board. The fuse check gets tighter when the client sends `bounces`; a cheater can leave it out, so the worker never depends on it. The proof does not stop a modified client that computes a plausible summary without playing, a bot that plays well, made-up names, or a copy of the game.

**Gold:** The worker is the only authority on what was paid for. It creates the Checkout Session with the pack's own Price id, never trusts a client-sent amount or gold value, verifies the paid session directly with Stripe using a secret key that never reaches the browser, and stores each session once so a replay cannot double gold. Rate limits slow flooding.

What it does not stop:
- A player can edit `greed.gold` and `greed.goldOwned` in their own browser and unlock premium items locally. The game has no login, so the client decides what it shows. The worker knows what was paid, not what is displayed on that device.
- The anonymous player id works like a password. Anyone who knows a player id can restore that player's paid gold on another device. There is no email or login to prove ownership.
- Refunds, chargebacks, coupon codes, sales tax and receipts by email are not handled. Stripe's dashboard shows every payment; a refund does not remove gold from the D1 ledger.
- The worker records paid gold, not spent gold. Spending gold on premium items happens on the client and is not checked by the worker.

Optional next steps if the shop grows: add a login (for example email magic link or a passkey) so gold is tied to an account; record spent gold and item ownership on the worker; add a Stripe webhook instead of redeem-time checks; hide the player id behind the login.

## Client match (`src/boards.js`)

- `submitScore(entry)` sends `{ day, seed, name, score, tier, banks, coins, reason, durationMs }` (and `bounces`, `maxCoinStreak` when known) to `/score`. The response `rank` is saved in history and unlocks the `top-100` achievement when the rank is 100 or better.
- `top(day, limit)` reads `/top` and returns `{ rows: [{ name, score }] }`.
- `buildShareText(summary, name)` returns one line plus a challenge link. `challengeUrl`, `parseChallenge`, `getChallenge` and `challengeLine` handle round 6 challenge links.
- Round 8 gold helpers: `getPlayerId()` (anonymous id in `greed.pid`), `goldPacks()`, `goldCheckout(packId)`, `goldRedeem(packId, receipt)`, `goldBalance(playerId?)`, `goldRestore(playerId | { playerId } | { record })`. They call the worker routes above and return the worker JSON; on a network error, timeout or unset URL they resolve `{ offline: true }`. They never throw.
- Agent 4's `src/coin_shop.js` owns `greed.gold`, `greed.goldOwned` and the premium `gold-` items. After `goldRedeem` or `goldRestore` returns `gold` / `totalGold`, Agent 4 writes the balance to `greed.gold`. The pack ids are `gold-pack-pouch`, `gold-pack-bucket`, `gold-pack-chest`, `gold-pack-trunk` and `gold-pack-vault` (same ids as the Coin Shop UI and `src/products.js`). The payment layer is `src/payments.js`: the web provider uses the worker + Stripe Checkout and shows prices from `GET /gold/packs` when the worker is online (and the catalogue USD prices in `src/products.js` when it is not). The apple and google providers are stubs for StoreKit and Play Billing. The Coin Shop never formats a price itself; it shows the price string the active provider returns.
- Both board calls and gold calls resolve `{ offline: true }` on a network error, timeout or unset URL, and never throw.

## Tests

Run the worker tests from this folder:

```
node gold_test.mjs
```

They use Node's built-in SQLite (Node 22.5 or newer) for D1 and a fake Stripe fetch. No network and no Cloudflare account are needed. They cover the pack list shape and bonuses, checkout fields, unknown pack (including a legacy pack id), unpaid session, amount and pack mismatch, idempotent replay, base gold plus bonus credit, signed record and restore, validation and the rate limit.
