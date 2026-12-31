// GREED — arena.js (owner: Agent 2). Plain ES module, no dependencies.
//
// GEOMETRY: arena is a circle of radius 100 around (0, 0). A hazard is a
// sweeping radial bar: the segment from polar point (gapStart, angle) to
// (gapEnd, angle). gapEnd is the outer end (100 = arena edge); gapStart is the
// inner end. The near-centre gap is the circle of radius gapStart. No active
// bar reaches inside min(gapStart) of the centre, so the centre is always safe
// and every wedge between two bars is open to it.
//
// BAR LENGTH: the outer end shrinks as the active bar count grows, so a higher
// tier is harder through speed, timing and pattern, not through crowding the
// floor. All active bars of a tier share one nominal length barLengthForTier:
// 100 at tier 0 (1 bar, capped at the rim), 72 at tiers 1-2 (3 bars), 54 at
// tiers 3-4 (4 bars), 43.2 at tier 5 (5 bars), 36 at tier 6 (6 bars),
// 30.8571 at tier 7 (7 bars) and 27 at tier 8 (8 bars). Total bar length stays
// at BAR_LENGTH_BUDGET (216 = 3 bars x 72), so bar area times thickness is a
// roughly constant share of the arena floor.
// hazard.gapEnd is a getter that returns the outer end for the tier last asked
// of this arena object through arena.hazardCountForTier(tier) or
// arena.barLengthForTier(tier) (default tier 0). core.js calls
// arena.hazardCountForTier(tier) before it reads hazards[].gapEnd, so the live
// bars get the right length with no core change.
//
// hazardAngle(h, t) = wrap(h.angle + h.speed * t). h.angle is the bar angle at
// t = 0. h.speed is the SIGNED EFFECTIVE angular speed in rad/s: at tier T use
// h.speed * speedForTier(T).
//
// COINS: coinAt(index) gives the canonical ring position { x, y } (depends on
// seed + index only; clear of the tier-0 bar at t = 0). coinAt(index, bars)
// also moves the coin along its ring (or into the safe eye as a last resort)
// to stay COIN_CLEAR (14) units from every bar, never closer than
// COIN_CLEAR_MIN (11). Core's hazard hit radius is 3.2 and coin pickup radius
// is 7.5, so a spawn needs at least 10.7 units of clearance for the dot to
// reach it without touching the bar. Pass the live bars at spawn time
// (run.state.hazards works as-is) so a coin never appears inside a bar.

const TAU = Math.PI * 2;
const ARENA_R = 100;
const MAX_HAZARDS = 8;
// Active hazard count per tier (index = tier). Tier 8 and up use MAX_HAZARDS.
const TIER_HAZARDS = [1, 3, 3, 4, 4, 5, 6, 7, 8];
const SPEED_TIER_STEP = 0.10;
const SPEED_TIER_CAP = 1.8;
// Total bar length shared by the active bars of any tier, in world units.
// 216 = 3 bars x 72 at tier 3. With a bar thickness of 6.4 (2 * HAZARD_HIT_R)
// the bars cover 216 * 6.4 / (PI * 100^2) = 4.4% of the arena floor at every
// tier 1 to 8 (tier 0 is 1 rim-capped bar, about 70 units).
const BAR_LENGTH_BUDGET = 216; // bar thickness 6.4 (2 * HAZARD_HIT_R) gives 4.4% coverage

const COIN_CLEAR = 14; // preferred distance from every bar at spawn
// Hard floor: hazard hit radius 3.2 + coin pickup radius 7.5 = 10.7 in core.js,
// plus a small margin. A coin closer to a bar than this cannot be reached safely.
const COIN_CLEAR_MIN = 11;
const COIN_MIN_SEP = 4; // minimum distance between two coins on one ring
const COIN_RING_COUNT = 7;
const COIN_RING_BASE = [22, 34, 46, 58, 69, 80, 90]; // radii, +-1.5 jitter
const GOLDEN_ANGLE = 2.399963229728653;

// Per hazard slot: [min, max] inner gap radius and [min, max] |angular speed|.
// Slot i is active when hazardCountForTier(tier) > i. Later slots are faster
// and reach closer to the centre.
const HAZARD_GAP_RANGES = [
  [28, 33], [24, 30], [22, 28], [20, 26], [19, 25], [18, 24], [17, 23], [16, 22],
];
const HAZARD_SPEED_RANGES = [
  [0.3, 0.36], [0.26, 0.33], [0.34, 0.41], [0.3, 0.37],
  [0.39, 0.46], [0.35, 0.42], [0.42, 0.48], [0.44, 0.52],
];

// Deterministic PRNG: cyrb128 string hash + sfc32. 32-bit integer math only,
// so it gives the same output on every device.
function hashSeed(str) {
  let h1 = 1779033703, h2 = 3144134277, h3 = 1013904242, h4 = 2773480762;
  for (let i = 0; i < str.length; i++) {
    const k = str.charCodeAt(i);
    h1 = h2 ^ Math.imul(h1 ^ k, 597399067);
    h2 = h3 ^ Math.imul(h2 ^ k, 2869860233);
    h3 = h4 ^ Math.imul(h3 ^ k, 951274213);
    h4 = h1 ^ Math.imul(h4 ^ k, 2716044179);
  }
  h1 = Math.imul(h3 ^ (h1 >>> 18), 597399067);
  h2 = Math.imul(h4 ^ (h2 >>> 22), 2869860233);
  h3 = Math.imul(h1 ^ (h3 >>> 17), 951274213);
  h4 = Math.imul(h2 ^ (h4 >>> 19), 2716044179);
  h1 ^= h2 ^ h3 ^ h4;
  h2 ^= h1;
  h3 ^= h1;
  h4 ^= h1;
  return [h1 >>> 0, h2 >>> 0, h3 >>> 0, h4 >>> 0];
}

function sfc32(a, b, c, d) {
  a |= 0; b |= 0; c |= 0; d |= 0;
  const next = () => {
    let t = (a + b) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (c << 21) | (c >>> 11);
    d = (d + 1) | 0;
    t = (t + d) | 0;
    c = (c + t) | 0;
    return (t >>> 0) / 4294967296;
  };
  for (let i = 0; i < 12; i++) next(); // warm up
  return next;
}

function norm(angle) {
  const r = angle % TAU;
  return r < 0 ? r + TAU : r;
}

function round4(x) {
  return Math.round(x * 1e4) / 1e4;
}

// Squared distance from point P to segment AB.
function segDistSq(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const len2 = dx * dx + dy * dy;
  let t = len2 > 0 ? ((px - ax) * dx + (py - ay) * dy) / len2 : 0;
  if (t < 0) t = 0;
  else if (t > 1) t = 1;
  const ex = px - (ax + t * dx), ey = py - (ay + t * dy);
  return ex * ex + ey * ey;
}

// Distance from the polar point (r, a) to the nearest bar segment.
function clearanceAt(r, a, bars) {
  const px = r * Math.cos(a), py = r * Math.sin(a);
  let best = Infinity;
  for (let i = 0; i < bars.length; i++) {
    const b = bars[i];
    const ang = Number(b.angle) || 0;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const g0 = Number.isFinite(b.gapStart) ? b.gapStart : 0;
    const g1 = Number.isFinite(b.gapEnd) ? b.gapEnd : ARENA_R;
    const d2 = segDistSq(px, py, g0 * ca, g0 * sa, g1 * ca, g1 * sa);
    if (d2 < best) best = d2;
  }
  return Math.sqrt(best);
}

// Safe { r, a } near the ring point (r, a): the point itself if it is at least
// `clear` from every bar, else the nearest ring angle that is (relaxing down to
// COIN_CLEAR_MIN), else inside the safe eye (inside every bar's inner gap and
// at least COIN_CLEAR_MIN from every bar end).
function placeSafe(r, a, bars, clear) {
  if (!bars || bars.length === 0) return { r, a };
  if (clearanceAt(r, a, bars) >= clear) return { r, a };
  const STEP = 0.05; // radians
  const maxK = Math.ceil(Math.PI / STEP);
  const relax = [clear, Math.max(COIN_CLEAR_MIN, clear * 0.8), COIN_CLEAR_MIN];
  for (let ci = 0; ci < relax.length; ci++) {
    const c = relax[ci];
    if (ci > 0 && c >= relax[ci - 1]) continue;
    for (let k = 1; k <= maxK; k++) {
      const plus = a + k * STEP;
      if (clearanceAt(r, plus, bars) >= c) return { r, a: plus };
      const minus = a - k * STEP;
      if (clearanceAt(r, minus, bars) >= c) return { r, a: minus };
    }
  }
  let minGap = ARENA_R;
  for (let i = 0; i < bars.length; i++) {
    const g = Number(bars[i].gapStart);
    if (Number.isFinite(g) && g < minGap) minGap = g;
  }
  // Stay well inside the eye so the nearest bar end is COIN_CLEAR_MIN + margin away.
  return { r: Math.min(r, Math.max(0, minGap - COIN_CLEAR_MIN - 0.1)), a };
}

function angularGap(a, b) {
  let d = Math.abs(norm(a) - norm(b));
  if (d > Math.PI) d = TAU - d;
  return d;
}

// Coin angle on the ring of radius r: scans angles by distance from a0 and
// takes the first that is >= minSep from every angle in `used` AND >= clear
// from every bar. If none meets both, returns the best compromise found.
function placeOnRing(r, a0, used, bars, minSep, clear) {
  const hasBars = !!(bars && bars.length);
  const step = Math.max(minSep, 0.02) * 0.5;
  const maxK = Math.ceil(Math.PI / step);
  let bestA = norm(a0);
  let bestScore = -Infinity;
  for (let k = 0; k <= maxK; k++) {
    for (let s = 0; s < (k === 0 ? 1 : 2); s++) {
      const cand = norm(k === 0 ? a0 : a0 + (s === 0 ? 1 : -1) * k * step);
      let gap = Infinity;
      for (let j = 0; j < used.length; j++) gap = Math.min(gap, angularGap(cand, used[j]));
      const clr = hasBars ? clearanceAt(r, cand, bars) : Infinity;
      if (gap >= minSep && clr >= clear) return cand;
      const score = Math.min(gap / minSep, clr / clear);
      if (score > bestScore) {
        bestScore = score;
        bestA = cand;
      }
    }
  }
  return bestA;
}

// YYYY-MM-DD in local time.
export function dayString(date) {
  const d = date instanceof Date ? date : date == null ? new Date() : new Date(date);
  const y = String(d.getFullYear()).padStart(4, '0');
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function tierIndex(tier) {
  const n = Number(tier);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
}

// Multiplier for hazard angular speed at a tier: 1 at tier 0, +0.10 per tier,
// cap 1.8. Effective speed of hazard h at tier t = h.speed * speedForTier(t).
export function speedForTier(tier) {
  return round4(Math.min(SPEED_TIER_CAP, 1 + SPEED_TIER_STEP * tierIndex(tier)));
}

// Number of active hazards at a tier: 1 at tier 0, up to 8.
export function hazardCountForTier(tier) {
  const t = tierIndex(tier);
  return t < TIER_HAZARDS.length ? TIER_HAZARDS[t] : MAX_HAZARDS;
}

// Nominal bar length at a tier: the total bar-length budget shared by the
// active bars, capped at the arena radius. It shrinks as the bar count grows:
// 100 (1 bar), 72 (3 bars), 54 (4 bars), 43.2 (5), 36 (6), 30.8571 (7), 27 (8).
export function barLengthForTier(tier) {
  const n = hazardCountForTier(tier);
  return round4(Math.min(ARENA_R, BAR_LENGTH_BUDGET / n));
}

// Outer end of a bar whose inner end is gapStart, at a tier. The segment never
// leaves the arena: gapEnd <= 100.
function barGapEnd(gapStart, tier) {
  const len = Math.min(barLengthForTier(tier), ARENA_R - gapStart);
  return round4(gapStart + Math.max(0, len));
}

// Bar angle in radians [0, 2*PI) at timeSec. hazard.speed is the effective
// angular speed; hazard.angle is the angle at t = 0.
export function hazardAngle(hazard, timeSec) {
  if (!hazard) return 0;
  const base = Number(hazard.angle) || 0;
  const speed = Number(hazard.speed) || 0;
  const t = Number(timeSec) || 0;
  return norm(base + speed * t);
}

export function makeArena(seedString) {
  const seed = seedString == null ? '' : String(seedString);
  const hRng = sfc32(...hashSeed(`${seed}\u0001hazards`));
  const cRng = sfc32(...hashSeed(`${seed}\u0001coins`));

  // Hazards: base angles spread evenly (with jitter) so no two bars overlap at
  // time 0. Spin directions alternate.
  const baseOffset = hRng() * TAU;
  const flip = hRng() < 0.5 ? 1 : -1;
  const hazards = [];
  let activeTier = 0; // last tier asked of this arena; sets the bar length (gapEnd)
  for (let i = 0; i < MAX_HAZARDS; i++) {
    const gr = HAZARD_GAP_RANGES[i];
    const sr = HAZARD_SPEED_RANGES[i];
    const dir = (i % 2 === 0 ? 1 : -1) * flip;
    const gapStart = round4(gr[0] + hRng() * (gr[1] - gr[0]));
    const speed = round4((sr[0] + hRng() * (sr[1] - sr[0])) * dir);
    const angle = round4(norm(baseOffset + (i * TAU) / MAX_HAZARDS + (hRng() - 0.5) * 0.3));
    // Same 4 contract fields. gapEnd is a getter so the bar length follows the
    // tier of this arena without a change to core.js or feel.js.
    const h = { angle, speed, gapStart };
    Object.defineProperty(h, 'gapEnd', {
      enumerable: true,
      configurable: true,
      get() {
        return barGapEnd(gapStart, activeTier);
      },
    });
    hazards.push(h);
  }

  // Coins: seeded ring order and ring radii; angles step by the golden angle.
  const ringOrder = [];
  for (let i = 0; i < COIN_RING_COUNT; i++) ringOrder.push(i);
  for (let i = ringOrder.length - 1; i > 0; i--) {
    const j = Math.floor(cRng() * (i + 1));
    const tmp = ringOrder[i];
    ringOrder[i] = ringOrder[j];
    ringOrder[j] = tmp;
  }
  const ringRadius = [];
  for (let i = 0; i < COIN_RING_COUNT; i++) {
    ringRadius.push(round4(COIN_RING_BASE[i] + (cRng() - 0.5) * 3));
  }
  const coinAngle0 = cRng() * TAU;
  // Tier 0 at time 0 has one bar: hazards[0] at its tier-0 (full) length.
  const t0Bars = [{
    angle: hazards[0].angle,
    gapStart: hazards[0].gapStart,
    gapEnd: barGapEnd(hazards[0].gapStart, 0),
  }];

  const coinBase = []; // { r, a } canonical ring spot (seed + index only)
  const ringAngles = []; // angles already used on each ring
  for (let i = 0; i < COIN_RING_COUNT; i++) ringAngles.push([]);

  function ensureCoin(index) {
    while (coinBase.length <= index) {
      const i = coinBase.length;
      const ringIdx = ringOrder[i % COIN_RING_COUNT];
      const r = ringRadius[ringIdx];
      const a0 = norm(coinAngle0 + i * GOLDEN_ANGLE + (cRng() - 0.5) * 0.5);
      // Golden angles nearly repeat every 21 coins on a ring, so nudge each
      // coin: COIN_MIN_SEP from earlier coins on its ring and COIN_CLEAR from
      // the tier-0 bar at t = 0.
      const a = placeOnRing(r, a0, ringAngles[ringIdx], t0Bars, COIN_MIN_SEP / r, COIN_CLEAR);
      ringAngles[ringIdx].push(a);
      coinBase.push({ r, a });
    }
  }

  function coinAt(index, bars) {
    const i = Math.max(0, Math.floor(Number(index) || 0));
    ensureCoin(i);
    const base = coinBase[i];
    let r = base.r;
    let a = base.a;
    if (Array.isArray(bars) && bars.length > 0) {
      const safe = placeSafe(r, a, bars, COIN_CLEAR);
      r = safe.r;
      a = safe.a;
    }
    return { x: r * Math.cos(a), y: r * Math.sin(a) };
  }

  // These two methods record the tier on this arena so hazards[].gapEnd returns
  // the bar outer end for that tier. core.js calls hazardCountForTier(tier) in
  // activeHazards() before it reads gapEnd, so the live bars stay in sync.
  function arenaHazardCountForTier(tier) {
    activeTier = tierIndex(tier);
    return hazardCountForTier(activeTier);
  }

  function arenaBarLengthForTier(tier) {
    activeTier = tierIndex(tier);
    return barLengthForTier(activeTier);
  }

  return {
    seed,
    hazards,
    coinAt,
    speedForTier,
    hazardCountForTier: arenaHazardCountForTier,
    barLengthForTier: arenaBarLengthForTier,
  };
}
