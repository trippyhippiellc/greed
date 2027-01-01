// GREED core: rules, run state and events.
// Plain ES module. No DOM and no dependencies. All positions and distances use world units.
//
// Round 9 (sweeper thickness):
//   - HAZARD_HIT_R is 2.0 (was 3.2). A bar is now 4.0 units thick (2 * HAZARD_HIT_R), so it
//     is clearly thinner than the 8-unit coaster dot. The bar hit test, bank grace, the
//     exported constant and every consumer use the one constant. A rim bounce still reflects
//     at ARENA_R - PLAYER_R; fuse 8.0, bank grace 0.8 s and bounce cost 1.0 s are unchanged.
//
// Round 6 (difficulty):
//   - Fuse: FUSE_START is 8.0 s (was 10.0) and FUSE_PER_COIN is 0.5 s (was 1.0). A coin gain
//     stops at the full bar, so fuse never goes above FUSE_START. Bank still resets the fuse
//     to FUSE_START.
//   - Rim bounce penalty: each bounce off the outer rim takes BOUNCE_FUSE_COST (1.0 s) off
//     the fuse at once and resets coinStreak to 0. The run continues and the dot reflects as
//     before. The 'bounce' event is { x, y, fuse, cost: 1.0, penalty: true }: fuse is the
//     new fuse value, penalty is the flag for look and audio. If the fuse reaches 0 from
//     the bounce, the run ends at once as a fuse-out ('fuseout' event, pot lost).
//
// Round 3 (tuning):
//   - Sizes for small phone screens: PLAYER_R 4.0, COIN_R 4.0, COIN_PICKUP_R 7.5,
//     HAZARD_HIT_R 3.2 (now 2.0 since round 9). ARENA_R stays 100, so the rim for the player centre is
//     ARENA_R - PLAYER_R = 96.
//   - Bank grace: a successful bank() sets state.graceUntil = timeSec + BANK_GRACE (0.8 s)
//     and emits a 'grace' event { x, y, ms: 800 }. The hazard hit check is skipped while
//     timeSec < graceUntil. The fuse still runs and a fuse-out still ends the run. There is
//     no grace at run start: graceUntil starts at 0.
//   - Turn smoothing: while 'playing', a tap sets a target direction and player.dir turns
//     toward it at TURN_RATE = PI / TURN_MAX_TIME (0.10 s for a full 180 degree turn). The
//     launch steer from 'ready' still aims the launch at once. The dot keeps the tier speed
//     and rolls straight once the turn is done. A rim bounce cancels a pending turn: the dot
//     reflects and rolls straight until the next tap.
//
// Round 2 (SPEC2 section 1): tap-to-roll control and a 'ready' state.
//   - A new run waits in status 'ready': the clock is stopped, hazards are still, the fuse is
//     full and no coins spawn. state.player.dir is the unit travel vector ({x:1,y:0} at start).
//   - run.steer(x, y) turns the dot toward the tapped point (x, y) in world units. From 'ready'
//     it also starts the run. A tap outside the rim (hypot(x, y) > ARENA_R) does not count and
//     steer returns false.
//   - In 'playing' the dot rolls straight along player.dir at the tier speed. It never stops on
//     its own, collects coins on touch (it keeps rolling through them) and bounces off the rim
//     at ARENA_R - PLAYER_R: player.dir is reflected about the radial normal and the speed is
//     kept. Each bounce emits a 'bounce' event {x, y, fuse, cost, penalty} at the rim point.
//   - run.update(dt, input) still works. input is { px, py } or { steer: { x, y } } on a tap
//     frame (both carry the tapped point in world units), or null on other frames. On a tap
//     frame update acts like run.steer(px, py) and then advances the step.
//
// Imports from ./arena.js (owned by agent 2):
//   makeArena(seed)          deterministic arena factory
//   dayString(date)          local YYYY-MM-DD
//   speedForTier(tier)       hazard time multiplier for a tier (1 at tier 0); fallback for arena.speedForTier
//   hazardAngle(hazard, t)   bar angle at hazard time t (seconds already scaled by speedForTier)
//
// Hazard bars: hazards[i] = { angle, speed, gapStart, gapEnd }. At hazard time t the bar is the
// segment from radius gapStart to radius gapEnd along hazardAngle(h, t). The inner gap is the
// safe eye of radius gapStart around the centre. Touching the segment (distance under 2.0) ends
// the run unless bank grace protects the dot. Bank grace does not stop the bounce fuse cost.
// Coins: arena.coinAt(index, bars) is called with the live active bars (same shape as
// state.hazards) so a coin does not spawn inside a bar.
import { makeArena, dayString, speedForTier, hazardAngle } from './arena.js';

// Exported constants (spec interface).
export const FUSE_START = 8.0;
export const FUSE_PER_COIN = 0.5;
export const ARENA_R = 100;
export const PLAYER_R = 4.0;
export const COIN_R = 4.0;
export const COIN_LIFETIME = 4.0;

// Rule constants. Coin, hazard, bank and tier rules are unchanged from round 1 except where
// noted above. Round 2 speed: 62 units/s at tier 0, +6 per tier, cap 100.
export const COIN_PICKUP_R = 7.5; // a coin is gathered when the distance from the player centre is under 7.5
export const HAZARD_HIT_R = 2.0; // a bar is touched when the distance from the player centre to the bar segment is under 2.0 (bar thickness 2 * 2.0 = 4.0)
export const BOUNCE_FUSE_COST = 1.0; // seconds taken off the fuse by each rim bounce
export const BANK_GRACE = 0.8; // seconds without hazard hits after a successful bank
export const BANK_GRACE_MS = 800; // BANK_GRACE in milliseconds, for the 'grace' event
export const TURN_MAX_TIME = 0.1; // seconds for a full 180 degree turn while rolling (at most 0.12)
export const PLAYER_SPEED_BASE = 62;
export const PLAYER_SPEED_PER_TIER = 6;
export const PLAYER_SPEED_CAP = 100;
export const COIN_SPAWN_BASE = 0.55; // seconds per coin at tier 0
export const COIN_SPAWN_MIN = 0.28; // fastest spawn interval (cap)
export const COIN_SPAWN_TIER_STEP = 0.045; // seconds removed from the interval per tier
export const POT_PER_COIN = 10;
export const MAX_DT = 0.05;

const TAU = Math.PI * 2;
const EDGE_R = ARENA_R - PLAYER_R; // rim for the player centre: the dot stays fully inside the arena
const TURN_RATE = Math.PI / TURN_MAX_TIME; // rad/s: a full 180 degree turn takes TURN_MAX_TIME

function mod(a, n) {
  const r = a % n;
  return r < 0 ? r + n : r;
}

function normalizeAngle(a) {
  return mod(a, TAU);
}

/** Player roll speed in units/s for a tier: 62 + 6 * tier, capped at 100. */
export function playerSpeedForTier(tier) {
  return Math.min(PLAYER_SPEED_CAP, PLAYER_SPEED_BASE + PLAYER_SPEED_PER_TIER * tier);
}

/** Coin spawn interval in seconds for a tier: 0.55 at tier 0, down to the 0.28 cap. */
export function coinSpawnInterval(tier) {
  return Math.max(COIN_SPAWN_MIN, COIN_SPAWN_BASE - COIN_SPAWN_TIER_STEP * tier);
}

/** Pot value of one coin at a tier: 10 * (tier + 1). */
export function coinValueForTier(tier) {
  return POT_PER_COIN * (tier + 1);
}

// Distance from point (px, py) to the segment (ax, ay) -> (bx, by).
function distPointToSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy;
  let t = len2 > 0 ? ((px - ax) * dx + (py - ay) * dy) / len2 : 0;
  if (t < 0) t = 0;
  else if (t > 1) t = 1;
  return Math.hypot(px - (ax + dx * t), py - (ay + dy * t));
}

/**
 * Create a run. It starts in status 'ready' and waits for the first steer.
 * @param {{ arena?: object, seed?: string }} options arena from makeArena (or a seed string),
 *   seed string (the local day YYYY-MM-DD for daily play).
 */
export function createRun({ arena, seed } = {}) {
  if (typeof arena === 'string') {
    if (seed == null) seed = arena;
    arena = null;
  }
  if (!arena) arena = makeArena(seed ?? dayString(new Date()));
  if (seed == null) seed = arena.seed;

  const hazards = Array.isArray(arena.hazards) ? arena.hazards : [];

  let status = 'ready';
  let timeSec = 0;
  let score = 0;
  let pot = 0;
  let tier = 0;
  let fuse = FUSE_START;
  let coinsCollected = 0;
  let banks = 0;
  let endReason = null;
  let bounces = 0; // rim bounces this run
  let coinStreak = 0; // coins collected since the last bank
  let maxCoinStreak = 0; // longest coin streak reached this run
  let graceUntil = 0; // no hazard hit while timeSec < graceUntil (0 at run start)

  let hazardTime = 0; // seconds of hazard motion, scaled by speedForTier(tier)
  const player = { x: 0, y: 0, angle: 0 };
  const dir = { x: 1, y: 0 }; // unit travel vector
  let turnTarget = null; // pending unit direction while a smooth roll turn is in progress
  let coins = []; // { id, x, y, born }
  let nextCoinIndex = 0;
  let spawnTimer = 0; // the first coin spawns on the first playing step
  let events = [];

  function activeHazardCount() {
    const n = Math.floor(Number(arena.hazardCountForTier(tier)) || 0);
    return Math.max(0, Math.min(hazards.length, n));
  }

  // Hazard time multiplier for the current tier. The arena object owns speedForTier(tier);
  // the top-level import is the fallback when an arena object does not carry it.
  function tierSpeed() {
    if (typeof arena.speedForTier === 'function') {
      const m = Number(arena.speedForTier(tier));
      if (Number.isFinite(m)) return m;
    }
    return speedForTier(tier);
  }

  // The live bars at the current hazard time, in the state.hazards shape.
  function activeHazards() {
    const count = activeHazardCount();
    const list = new Array(count);
    for (let i = 0; i < count; i++) {
      const h = hazards[i];
      list[i] = {
        index: i,
        angle: normalizeAngle(hazardAngle(h, hazardTime)),
        gapStart: h.gapStart,
        gapEnd: h.gapEnd,
      };
    }
    return list;
  }

  function emit(type, extra) {
    events.push({ type, ...extra });
  }

  function endRun(reason) {
    const lost = pot;
    pot = 0;
    status = 'over';
    endReason = reason;
    if (reason === 'fuse') {
      fuse = 0;
      emit('fuseout', { x: player.x, y: player.y, value: lost });
    } else {
      emit('hit', { x: player.x, y: player.y, value: lost });
    }
  }

  function snapshot() {
    const value = coinValueForTier(tier);

    const coinList = new Array(coins.length);
    for (let i = 0; i < coins.length; i++) {
      const c = coins[i];
      coinList[i] = { id: c.id, x: c.x, y: c.y, born: c.born, value };
    }

    return {
      status,
      timeSec,
      score,
      pot,
      tier,
      fuse,
      fuseMax: FUSE_START,
      graceUntil,
      player: { x: player.x, y: player.y, angle: player.angle, dir: { x: dir.x, y: dir.y } },
      coins: coinList,
      hazards: activeHazards(),
      coinsCollected,
      banks,
      bounces,
      coinStreak,
      maxCoinStreak,
      endReason,
    };
  }

  // Turn the dot toward the tapped point (x, y) in world units. Starts a ready run.
  // From 'ready' the launch direction is set at once. While 'playing' the tap sets a target
  // direction and the dot turns toward it at TURN_RATE during update. A tap on the dot
  // itself keeps the current direction (and cancels a pending turn).
  function steer(x, y) {
    if (status === 'over') return false;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return false;
    if (Math.hypot(x, y) > ARENA_R + 1e-9) return false; // taps outside the rim do not count
    const dx = x - player.x;
    const dy = y - player.y;
    const d = Math.hypot(dx, dy);
    if (d > 1e-9) {
      const ux = dx / d;
      const uy = dy / d;
      if (status === 'ready') {
        // The dot has not started rolling yet: aim the launch at once.
        dir.x = ux;
        dir.y = uy;
        player.angle = Math.atan2(uy, ux);
        turnTarget = null;
      } else {
        turnTarget = { x: ux, y: uy };
      }
    } else if (status === 'playing') {
      turnTarget = null; // tap on the dot: keep the current direction
    }
    if (status === 'ready') status = 'playing';
    return true;
  }

  // Tap point carried by update(dt, input): { px, py } or { steer: { x, y } }.
  function readSteerInput(input) {
    if (!input || typeof input !== 'object') return null;
    const s = input.steer;
    if (s && typeof s === 'object' && Number.isFinite(s.x) && Number.isFinite(s.y)) {
      return { x: s.x, y: s.y };
    }
    if (Number.isFinite(input.px) && Number.isFinite(input.py)) {
      return { x: input.px, y: input.py };
    }
    return null;
  }

  // Turn the dot toward the pending steer target. A full 180 degree turn takes TURN_MAX_TIME
  // seconds and smaller turns take less, so every turn finishes in at most 0.10 s. dir stays a
  // unit vector; the tier speed is not changed here.
  function turnTowardTarget(step) {
    if (!turnTarget) return;
    const cur = Math.atan2(dir.y, dir.x);
    const want = Math.atan2(turnTarget.y, turnTarget.x);
    let diff = want - cur;
    while (diff > Math.PI) diff -= TAU;
    while (diff < -Math.PI) diff += TAU;
    const maxStep = TURN_RATE * step;
    if (Math.abs(diff) <= maxStep) {
      dir.x = turnTarget.x;
      dir.y = turnTarget.y;
      turnTarget = null;
    } else {
      const a = cur + (diff > 0 ? 1 : -1) * maxStep;
      dir.x = Math.cos(a);
      dir.y = Math.sin(a);
    }
    player.angle = Math.atan2(dir.y, dir.x);
  }

  // Roll the dot straight along dir for `dist` units. On the rim (centre radius ARENA_R - PLAYER_R)
  // reflect dir about the radial normal, keep the remaining distance and emit 'bounce'.
  function moveWithBounce(dist) {
    let remaining = dist;
    let guard = 0;
    while (remaining > 1e-12 && guard < 4) {
      const nx = player.x + dir.x * remaining;
      const ny = player.y + dir.y * remaining;
      if (nx * nx + ny * ny <= EDGE_R * EDGE_R) {
        player.x = nx;
        player.y = ny;
        remaining = 0;
        break;
      }

      // Distance along dir to the rim: forward root of |p + dir * s| = EDGE_R (|dir| = 1).
      const b = player.x * dir.x + player.y * dir.y;
      const c = player.x * player.x + player.y * player.y - EDGE_R * EDGE_R;
      let s = Math.sqrt(Math.max(0, b * b - c)) - b;
      if (!(s >= 0)) s = 0;
      if (s > remaining) s = remaining;
      player.x += dir.x * s;
      player.y += dir.y * s;

      // Put the centre exactly on the rim and reflect about the radial normal.
      const r = Math.hypot(player.x, player.y) || 1;
      const ux = player.x / r;
      const uy = player.y / r;
      player.x = ux * EDGE_R;
      player.y = uy * EDGE_R;
      const dot = dir.x * ux + dir.y * uy;
      if (dot > 0) {
        dir.x -= 2 * dot * ux;
        dir.y -= 2 * dot * uy;
        const dl = Math.hypot(dir.x, dir.y) || 1;
        dir.x /= dl;
        dir.y /= dl;
        player.angle = Math.atan2(dir.y, dir.x);
        turnTarget = null; // the bounce owns the new direction: roll straight until the next tap
      }

      remaining -= s;
      bounces += 1;
      coinStreak = 0;
      fuse = Math.max(0, fuse - BOUNCE_FUSE_COST);
      emit('bounce', { x: player.x, y: player.y, fuse, cost: BOUNCE_FUSE_COST, penalty: true });
      guard += 1;
      // The bounce cost can empty the fuse: the run ends at once as a fuse-out.
      if (fuse <= 0) {
        endRun('fuse');
        return;
      }
    }
  }

  function update(dt, input) {
    if (status === 'over') return snapshot();

    // A tap frame starts a ready run, or turns a rolling dot. Other frames pass null.
    const tap = readSteerInput(input);
    if (tap) steer(tap.x, tap.y);
    if (status !== 'playing') return snapshot();

    let step = Number(dt);
    if (!Number.isFinite(step) || step <= 0) return snapshot();
    if (step > MAX_DT) step = MAX_DT;

    timeSec += step;
    fuse -= step;
    hazardTime += step * tierSpeed();

    // 1. Smooth the roll turn toward a pending steer target, then roll along dir at the tier
    //    speed and bounce off the rim.
    turnTowardTarget(step);
    moveWithBounce(playerSpeedForTier(tier) * step);
    if (status === 'over') return snapshot(); // bounce fuse-out or hit

    // 2. Spawn coins from the arena's deterministic sequence. The live bars are passed so
    //    the arena can keep a new coin clear of every bar.
    spawnTimer -= step;
    let spawned = 0;
    while (spawnTimer <= 0 && spawned < 8) {
      const pos = arena.coinAt(nextCoinIndex, activeHazards());
      coins.push({ id: nextCoinIndex, x: pos.x, y: pos.y, born: timeSec });
      nextCoinIndex += 1;
      spawnTimer += coinSpawnInterval(tier);
      spawned += 1;
    }

    // 3. Expire old coins (age reaches COIN_LIFETIME).
    if (coins.length) {
      coins = coins.filter((c) => timeSec - c.born < COIN_LIFETIME);
    }

    // 4. Gather coins the player touches. The dot keeps rolling through them. Coins can save a
    //    run on the last step.
    const value = coinValueForTier(tier);
    if (coins.length) {
      const kept = [];
      for (const c of coins) {
        if (Math.hypot(c.x - player.x, c.y - player.y) < COIN_PICKUP_R) {
          pot += value;
          fuse = Math.min(FUSE_START, fuse + FUSE_PER_COIN); // gain stops at the full bar
          coinsCollected += 1;
          coinStreak += 1;
          if (coinStreak > maxCoinStreak) maxCoinStreak = coinStreak;
          emit('coin', { x: c.x, y: c.y, value });
        } else {
          kept.push(c);
        }
      }
      coins = kept;
    }

    // 5. Hazards: touching an active bar segment ends the run. A successful bank grants
    //    BANK_GRACE seconds of protection: the hit check is skipped while timeSec < graceUntil.
    //    The fuse still runs and a fuse-out below still ends the run during grace.
    if (timeSec >= graceUntil) {
      const bars = activeHazards();
      for (let i = 0; i < bars.length; i++) {
        const b = bars[i];
        const ca = Math.cos(b.angle);
        const sa = Math.sin(b.angle);
        const g0 = Number.isFinite(b.gapStart) ? b.gapStart : 0;
        const g1 = Number.isFinite(b.gapEnd) ? b.gapEnd : ARENA_R;
        if (distPointToSegment(player.x, player.y, g0 * ca, g0 * sa, g1 * ca, g1 * sa) < HAZARD_HIT_R) { // bar thickness 2 * HAZARD_HIT_R = 4.0
          endRun('hit');
          return snapshot();
        }
      }
    }

    // 6. Fuse out.
    if (fuse <= 0) endRun('fuse');

    return snapshot();
  }

  function bank() {
    if (status !== 'playing') return false;
    const amount = pot;
    score += amount;
    pot = 0;
    banks += 1;
    tier += 1;
    fuse = FUSE_START;
    coinStreak = 0;
    graceUntil = timeSec + BANK_GRACE;
    emit('bank', { x: player.x, y: player.y, value: amount });
    emit('tierup', { value: tier });
    emit('grace', { x: player.x, y: player.y, ms: BANK_GRACE_MS });
    return true;
  }

  function takeEvents() {
    const out = events;
    events = [];
    return out;
  }

  return {
    seed,
    day: dayString(new Date()),
    get state() {
      return snapshot();
    },
    update,
    steer,
    bank,
    takeEvents,
  };
}

/**
 * End-of-run summary.
 * Events carry: coin {x, y, value}; bank {x, y, value = amount banked}; tierup {value = new tier};
 * grace {x, y, ms} (after a bank, dot position at bank time, ms = 800); bounce {x, y, fuse,
 * cost, penalty} (rim point, new fuse value, fuse cost 1.0, penalty flag true); hit {x, y,
 * value = lost pot}; fuseout {x, y, value = lost pot}.
 * The summary keeps every round 1 field and adds `bounces` (rim bounces in the run) and
 * `maxCoinStreak` (most coins collected without a bank in the run) for round 2 achievements.
 * A run that is still ready or playing summarizes as reason 'bankquit' (it has no endReason).
 */
export function summarize(run, day) {
  const s = run.state;
  return {
    day: day || run.day || dayString(new Date()),
    seed: run.seed,
    score: s.score,
    tier: s.tier,
    banks: s.banks,
    coins: s.coinsCollected,
    bounces: s.bounces ?? 0,
    maxCoinStreak: s.maxCoinStreak ?? 0,
    reason: s.endReason || 'bankquit',
    durationMs: Math.round(s.timeSec * 1000),
  };
}
