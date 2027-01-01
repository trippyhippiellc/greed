# GREED, build spec v1 (vertical slice)

Web game, no build step. Plain HTML, CSS and ES modules so GitHub Pages serves it directly.
Repo: GitHub `trippyhippiellc/greed`, public, branch `main`. Pages URL: https://trippyhippiellc.github.io/greed/
Target: iPhone Safari and Android Chrome (touch, one thumb), and desktop browser (mouse, or WASD/arrows plus Space to bank).
Folder layout:

- `index.html` (owner: agent 4)
- `app.js` (owner: agent 4)
- `styles.css` (owner: agent 3)
- `src/core.js` (owner: agent 1)
- `src/arena.js` (owner: agent 2)
- `src/feel.js` (owner: agent 3)
- `src/boards.js` (owner: agent 5)
- `manifest.webmanifest`, `sw.js`, `icons/` (owner: agent 4)
- `worker/` optional score service (owner: agent 5)
- `SPEC.md` (copy of this file, owner: agent 1)

One owner per file. Do not edit files owned by another agent. Put requests in your reply.
Every agent works in the same project folder. Commit and push only your own files to `main` in `trippyhippiellc/greed` (agent 1 creates the repo first; if it is missing, wait and retry). Small commits. Pull before push.

## Game rules (current numbers, round 9)

Top-down circular arena, radius 100 units. Arena is rendered to fit the screen; core and arena use world units.

A run starts in status `ready` at tier 0 with fuse = 8.0 s, pot = 0, score = 0.
- Player: a glowing dot with radius 4.0. Tap or click inside the arena to roll toward the tapped point. From `ready`, the first tap aims the launch at once and starts the run. While rolling, the dot turns to the tapped direction in at most 0.10 s (0.10 s for a full 180 degree turn) and then rolls straight. Speed: 62 units/s at tier 0, +6 per tier, cap 100. A tap outside the arena (distance over 100 from the centre) does not count.
- Rim: the rim for the dot centre is radius 96 (`ARENA_R - PLAYER_R`). The dot reflects off the rim and keeps its speed. Each bounce takes 1.0 s off the fuse at once and resets the coin streak to 0. The run continues. If the fuse reaches 0 from the bounce, the run ends as a fuse-out. The `bounce` event carries the new fuse value and `penalty: true`.
- Coins: gathered automatically by touching them (distance under 7.5). A coin adds `10 * (tier + 1)` to the pot and adds `+0.5` s to the fuse. A coin gain stops at the full fuse bar (8.0 s); the fuse never goes above `fuseMax`. Coins expire after 4 s. Spawn rate: one every 0.55 s at tier 0, faster as tier rises, cap one every 0.28 s. A new coin stays clear of the live bars (arena rule, distance only).
- Hazards: rotating sweeper bars from the arena edge to the centre, each with its own angle, angular speed and a gap near the centre or a sector cut out. Touching a bar (distance from player to the bar segment under 2.0; bar thickness 2 * 2.0 = 4.0) ends the run, except during bank grace.
- BANK: any time while playing. Pot moves to score, tier +1, coin streak resets to 0, fuse resets to 8.0, hazards speed up by `speedForTier(tier)`, coins on the field stay. A successful bank grants 0.8 s of grace (no hazard hits; the fuse still runs and a fuse-out still ends the run). With `ready` there is no grace.
- Fuse reaches 0: run ends, current pot is lost, banked score stays.
- Hit a bar: run ends, current pot is lost, banked score stays.
- End of run summary: `{ day, seed, score, tier, banks, coins, bounces, maxCoinStreak, reason: 'fuse'|'hit'|'bankquit', durationMs }`.

Daily seed: seed string is the local date `YYYY-MM-DD`. Same seed gives the same arena for everyone: same hazard set, same coin spawn order and positions.

## Interfaces

`src/arena.js` exports:
- `dayString(date)` -> `YYYY-MM-DD` in local time.
- `makeArena(seedString)` -> `{ seed, hazards: [{ angle, speed, gapStart, gapEnd }], coinAt(index, bars?) -> {x, y}, speedForTier(tier) -> number, hazardCountForTier(tier) }`. Deterministic PRNG from the seed string. Hazards always leave at least one safe route.
- `hazardAngle(hazard, timeSec) -> radians`.

`src/core.js` exports:
- `createRun({ arena, seed })` -> run object.
- `run.update(dt, input)` where `input = { px, py }` or `{ steer: { x, y } }` pointer/tap position in world units (or null). dt in seconds, clamped to 0.05.
- `run.steer(x, y)` -> true if accepted (tap-to-roll; starts a `ready` run).
- `run.bank()` -> true if accepted.
- `run.state` -> `{ status: 'ready'|'playing'|'over', timeSec, score, pot, tier, fuse, fuseMax, graceUntil, player: {x,y,angle,dir}, coins: [{id,x,y,born,value}], hazards: [{index, angle, gapStart, gapEnd}], coinsCollected, banks, bounces, coinStreak, maxCoinStreak, endReason }`.
- `run.takeEvents()` -> array of `{ type: 'coin'|'bank'|'hit'|'fuseout'|'tierup'|'grace'|'bounce', x?, y?, value?, fuse?, cost?, penalty?, ms? }` since last call. Feel and audio read this and nothing else.
- `summarize(run, day)` -> the end summary object above.
- Exported constants: `FUSE_START` (8.0), `FUSE_PER_COIN` (0.5), `ARENA_R`, `PLAYER_R`, `COIN_R`, `COIN_LIFETIME`, `COIN_PICKUP_R`, `HAZARD_HIT_R` (2.0), `BOUNCE_FUSE_COST`, `BANK_GRACE`, `BANK_GRACE_MS`, `TURN_MAX_TIME`.

`src/feel.js` exports:
- `createRenderer(canvas)` -> `{ resize(), draw(state, dt, events) }`. Draws arena, hazards with their gaps, coins, player, pot and fuse bar. Handles glow, particles, screen shake on hit and bank, and tier colour shift. Must run at 60 FPS on a mid phone. Cap devicePixelRatio at 2.
- `createAudio()` -> `{ unlock(), play(eventType, data) }`. WebAudio only, no audio files needed. Unlock on first touch or click.

`src/boards.js` exports:
- `getName()`, `setName(name)`. Stored in localStorage.
- `getBest(day)`, `setBest(day, score)`. Local best per day.
- `ACHIEVEMENTS`: array of `{ id, name, desc, test(summary, history) }`, tested after each run. History is `{ days: { 'YYYY-MM-DD': best }, totalRuns }`.
- `unlocked()`, `checkAchievements(summary)` -> newly unlocked list.
- `buildShareText(summary, name)` -> short text for the share card.
- `submitScore(entry)` -> Promise. Reads `window.GREED_BOARD_URL`; if unset, resolves `{ offline: true }`. Never blocks play.
- `top(day, limit)` -> Promise of `{ offline: true }` or `{ rows: [{ name, score }] }`.
- Any score server is optional and must be free to run. If no free host without a paid account can be used, leave the client ready and say so in the reply.

`index.html` + `app.js` (agent 4) own the shell: menu, play screen, bank control, end screen with share and achievements, and the wiring of all modules. PWA: manifest, icons, service worker for offline after first load, `apple-mobile-web-app-capable`, no pinch zoom, no scrolling, safe areas for notch phones.

## Feel targets
- Instant start, no loading screen after first visit.
- No white flash, dark background with one strong accent colour.
- On iPhone, the full screen is the arena. Touch anywhere to steer; a BANK button sits bottom right, big enough for a thumb.
- Desktop: mouse to steer, Space to bank.
- Sharp text, no placeholder art. Icon: a glowing dot with a coin.

## Core round notes (all owned by agent 1)
- Round 2: `ready` state and tap-to-roll control. `run.steer(x, y)`; speed 62 + 6 per tier, cap 100; summary adds `bounces` and `maxCoinStreak`.
- Round 3: sizes PLAYER_R 4.0, COIN_R 4.0, COIN_PICKUP_R 7.5, HAZARD_HIT_R 3.2; rim for the dot centre is 96. Bank grace 0.8 s (`graceUntil`, `'grace'` event `{ x, y, ms: 800 }`). Roll turn smooths over at most 0.10 s; the launch from `ready` aims at once; a bounce cancels a pending turn.
- Round 9: HAZARD_HIT_R 2.0 (was 3.2 in round 3). Sweeper bar thickness is 2 * HAZARD_HIT_R = 4.0 units, thinner than the 8-unit dot. One constant drives the bar hit test, bank grace and consumers (arena.js and feel.js import it); coin clearance for a spawn is now HAZARD_HIT_R 2.0 + COIN_PICKUP_R 7.5 = 9.5 (arena's COIN_CLEAR_MIN 11 still satisfies it).
- Round 6: FUSE_START 8.0 s, FUSE_PER_COIN 0.5 s, coin gain stops at the full bar. A rim bounce takes 1.0 s off the fuse at once, resets the coin streak to 0 and emits `'bounce'` `{ x, y, fuse, cost: 1.0, penalty: true }`; a bounce that empties the fuse ends the run as a fuse-out. Bank resets fuse to 8.0 s. Coin value, bank scoring, pickup radius, dot radius and hit radius are unchanged. A bounce still costs fuse during bank grace; grace only skips the hazard hit check.

## Money hooks (do not build now)
Rewarded "save my pot" once per run, and paid skins. Leave a clean spot in `app.js` for them.

## Acceptance
- `index.html` opens from the Pages URL.
- A full run can be played: grab coins, bank, hit a bar, run out of fuse.
- Same seed gives the same arena on two reloads.
- End screen shows score, tier, reason, achievements, share text.
- Works on a 390x844 viewport and at 1280x720.
