// GREED core: rules, run state and events.
// Plain ES module. No DOM and no dependencies. All positions and distances use world units.
//
// Imports from ./arena.js (owned by agent 2):
//   makeArena(seed)          deterministic arena factory
//   dayString(date)          local YYYY-MM-DD
//   speedForTier(tier)       hazard time multiplier for a tier (1 at tier 0); fallback for arena.speedForTier
//   hazardAngle(hazard, t)   bar angle at hazard time t (seconds already scaled by speedForTier)
//
// Hazard bars: hazards[i] = { angle, speed, gapStart, gapEnd }. At hazard time t the bar is the
// segment from radius gapStart to radius gapEnd along hazardAngle(h, t). The inner gap is the
// safe eye of radius gapStart around the centre. Touching the segment (distance under 3.0) ends
// the run.
// Coins: arena.coinAt(index, bars) is called with the live active bars (same shape as
// state.hazards) so a coin does not spawn inside a bar.
import { makeArena, dayString, speedForTier, hazardAngle } from './arena.js';

// Exported constants (spec interface).
export const FUSE_START = 10.0;
export const FUSE_PER_COIN = 1.0;
export const ARENA_R = 100;
export const PLAYER_R = 2.5;
export const COIN_R = 3.0;
export const COIN_LIFETIME = 4.0;

// Rule constants (fixed by SPEC.md).
export const COIN_PICKUP_R = 6.0; // a coin is gathered when the distance from the player centre is under 6.0
export const HAZARD_HIT_R = 3.0; // a bar is touched when the distance from the player centre to the bar segment is under 3.0
export const PLAYER_SPEED_BASE = 55;
export const PLAYER_SPEED_PER_TIER = 6;
export const PLAYER_SPEED_CAP = 95;
export const COIN_SPAWN_BASE = 0.55; // seconds per coin at tier 0
export const COIN_SPAWN_MIN = 0.28; // fastest spawn interval (cap)
export const COIN_SPAWN_TIER_STEP = 0.045; // seconds removed from the interval per tier
export const POT_PER_COIN = 10;
export const MAX_DT = 0.05;

const TAU = Math.PI * 2;
const EDGE_R = ARENA_R - PLAYER_R; // the player dot stays fully inside the arena

function mod(a, n) {
  const r = a % n;
  return r < 0 ? r + n : r;
}

function normalizeAngle(a) {
  return mod(a, TAU);
}

/** Player speed in units/s for a tier: 55 + 6 * tier, capped at 95. */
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
 * Create a run.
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

  let status = 'playing';
  let timeSec = 0;
  let score = 0;
  let pot = 0;
  let tier = 0;
  let fuse = FUSE_START;
  let coinsCollected = 0;
  let banks = 0;
  let endReason = null;

  let hazardTime = 0; // seconds of hazard motion, scaled by speedForTier(tier)
  const player = { x: 0, y: 0, angle: 0 };
  let coins = []; // { id, x, y, born }
  let nextCoinIndex = 0;
  let spawnTimer = 0; // the first coin spawns on the first update step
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
      player: { x: player.x, y: player.y, angle: player.angle },
      coins: coinList,
      hazards: activeHazards(),
      coinsCollected,
      banks,
      endReason,
    };
  }

  function update(dt, input) {
    if (status !== 'playing') return snapshot();

    let step = Number(dt);
    if (!Number.isFinite(step) || step <= 0) return snapshot();
    if (step > MAX_DT) step = MAX_DT;

    timeSec += step;
    fuse -= step;
    hazardTime += step * tierSpeed();

    // 1. Move the player toward the pointer at the tier speed, inside the arena.
    if (input && Number.isFinite(input.px) && Number.isFinite(input.py)) {
      const dx = input.px - player.x;
      const dy = input.py - player.y;
      const d = Math.hypot(dx, dy);
      if (d > 1e-9) {
        const travel = Math.min(d, playerSpeedForTier(tier) * step);
        player.x += (dx / d) * travel;
        player.y += (dy / d) * travel;
        player.angle = Math.atan2(dy, dx);
        const r = Math.hypot(player.x, player.y);
        if (r > EDGE_R) {
          player.x *= EDGE_R / r;
          player.y *= EDGE_R / r;
        }
      }
    }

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

    // 4. Gather coins the player touches. Coins can save a run on the last step.
    const value = coinValueForTier(tier);
    if (coins.length) {
      const kept = [];
      for (const c of coins) {
        if (Math.hypot(c.x - player.x, c.y - player.y) < COIN_PICKUP_R) {
          pot += value;
          fuse += FUSE_PER_COIN;
          coinsCollected += 1;
          emit('coin', { x: c.x, y: c.y, value });
        } else {
          kept.push(c);
        }
      }
      coins = kept;
    }

    // 5. Hazards: touching an active bar segment ends the run.
    const bars = activeHazards();
    for (let i = 0; i < bars.length; i++) {
      const b = bars[i];
      const ca = Math.cos(b.angle);
      const sa = Math.sin(b.angle);
      const g0 = Number.isFinite(b.gapStart) ? b.gapStart : 0;
      const g1 = Number.isFinite(b.gapEnd) ? b.gapEnd : ARENA_R;
      if (distPointToSegment(player.x, player.y, g0 * ca, g0 * sa, g1 * ca, g1 * sa) < HAZARD_HIT_R) {
        endRun('hit');
        return snapshot();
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
    emit('bank', { x: player.x, y: player.y, value: amount });
    emit('tierup', { value: tier });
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
    bank,
    takeEvents,
  };
}

/**
 * End-of-run summary.
 * Events carry: coin {x, y, value}; bank {x, y, value = amount banked}; tierup {value = new tier};
 * hit {x, y, value = lost pot}; fuseout {x, y, value = lost pot}.
 * A run that is still playing summarizes as reason 'bankquit' (it has no endReason).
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
    reason: s.endReason || 'bankquit',
    durationMs: Math.round(s.timeSec * 1000),
  };
}
