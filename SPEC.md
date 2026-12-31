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

## Game rules (fixed, do not change)

Top-down circular arena, radius 100 units. Arena is rendered to fit the screen; core and arena use world units.

A run starts at tier 0 with fuse = 10.0 s, pot = 0, score = 0.
- Player: a glowing dot with radius 2.5. It moves toward the pointer (touch or mouse) at a capped speed. Base speed 55 units/s, plus 6 per tier, cap 95.
- Coins: gathered automatically by touching them (distance under 6). A coin adds `10 * (tier + 1)` to the pot and adds `+1.0` s to the fuse. Coins expire after 4 s. Spawn rate: one every 0.55 s at tier 0, faster as tier rises, cap one every 0.28 s.
- Hazards: rotating sweeper bars from the arena edge to the centre, each with its own angle, angular speed and a gap near the centre or a sector cut out. Touching a bar (distance from player to the bar segment under 3.0) ends the run.
- BANK: any time while playing. Pot moves to score, tier +1, fuse resets to 10.0, hazards speed up by `speedForTier(tier)`, coins on the field stay or respawn by arena rule.
- Fuse reaches 0: run ends, current pot is lost, banked score stays.
- Hit a bar: run ends, current pot is lost, banked score stays.
- End of run summary: `{ day, seed, score, tier, banks, coins, reason: 'fuse'|'hit'|'bankquit', durationMs }`.

Daily seed: seed string is the local date `YYYY-MM-DD`. Same seed gives the same arena for everyone: same hazard set, same coin spawn order and positions.

## Interfaces

`src/arena.js` exports:
- `dayString(date)` -> `YYYY-MM-DD` in local time.
- `makeArena(seedString)` -> `{ seed, hazards: [{ angle, speed, gapStart, gapEnd }], coinAt(index) -> {x, y}, speedForTier(tier) -> number, hazardCountForTier(tier) }`. Deterministic PRNG from the seed string. Hazards always leave at least one safe route.
- `hazardAngle(hazard, timeSec) -> radians`.

`src/core.js` exports:
- `createRun({ arena, seed })` -> run object.
- `run.update(dt, input)` where `input = { px, py }` pointer position in world units (or null). dt in seconds, clamped to 0.05.
- `run.bank()` -> true if accepted.
- `run.state` -> `{ status: 'playing'|'over', timeSec, score, pot, tier, fuse, fuseMax, player: {x,y,angle}, coins: [{id,x,y,born,value}], hazards: [{index, angle, gapStart, gapEnd}], coinsCollected, banks, endReason }`.
- `run.takeEvents()` -> array of `{ type: 'coin'|'bank'|'hit'|'fuseout'|'tierup', x?, y?, value? }` since last call. Feel and audio read this and nothing else.
- `summarize(run, day)` -> the end summary object above.
- Exported constants: `FUSE_START`, `FUSE_PER_COIN`, `ARENA_R`, `PLAYER_R`, `COIN_R`, `COIN_LIFETIME`.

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

## Money hooks (do not build now)
Rewarded "save my pot" once per run, and paid skins. Leave a clean spot in `app.js` for them.

## Acceptance
- `index.html` opens from the Pages URL.
- A full run can be played: grab coins, bank, hit a bar, run out of fuse.
- Same seed gives the same arena on two reloads.
- End screen shows score, tier, reason, achievements, share text.
- Works on a 390x844 viewport and at 1280x720.
