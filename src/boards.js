R11BD01

  writeRaw(KEY_EQUIPPED, JSON.stringify(eq));
  return { ok: true, equipped: eq };
}

// ---------------------------------------------------------------------------
// Achievements
// Every test reads only the run summary and history. No timers, no hidden state.
// Each achievement pays its `reward` in gummies once, stored in greed.paid.
// ---------------------------------------------------------------------------

// Summary fields for the two round 2 achievements (Agent 1 / Agent 4):
// - bounces: rim bounces in one run (core key: bounces; aliases read: rimBounces,
//   bounceCount, wallBounces).
// - maxCoinStreak: most coins collected between two banks (core key: maxCoinStreak;
//   aliases read: maxCoinsWithoutBank, coinsWithoutBank, bestCoinStreak, coinStreak,
//   coinsSinceBank).
// If no streak field is present, 5 coins with banks = 0 counts.
function summaryBounces(summary) {
  if (!summary) return 0;
  for (const key of ['bounces', 'rimBounces', 'bounceCount', 'wallBounces']) {
    if (summary[key] != null) return Math.max(0, Math.floor(num(summary[key])));
  }
  return 0;
}

function summaryCoinsWithoutBank(summary) {
  if (!summary) return 0;
  for (const key of ['maxCoinStreak', 'maxCoinsWithoutBank', 'coinsWithoutBank', 'bestCoinStreak', 'coinStreak', 'coinsSinceBank']) {
    if (summary[key] != null) return Math.max(0, Math.floor(num(summary[key])));
  }
  if (Math.floor(num(summary.banks)) === 0) return Math.max(0, Math.floor(num(summary.coins)));
  return 0;
}

export const ACHIEVEMENTS = [
  {
    id: 'first-bank',
    name: 'First Bank',
    desc: 'Bank your first pot.',
    reward: 15,
    test(summary) {
      return !!summary && num(summary.banks) >= 1 && num(summary.score) > 0;
    },
  },
  {
    id: 'clutch-bank',
    name: 'Clutch Bank',
    desc: 'Bank with under 1 second left on the fuse.',
    reward: 40,
    test(summary) {
      if (!summary || summary.reason !== 'bankquit') return false;
      const banks = Math.floor(num(summary.banks));
      if (banks < 1) return false;
      // A run that ends right after a bank: fuse just before the last bank is
      // 10 * banks + coins - secondsPlayed - L, where L >= 0 is fuse left over
      // at earlier banks. If the upper bound is under 1, the last bank was clutch.
      const seconds = Math.max(0, num(summary.durationMs) / 1000);
      return 10 * banks + Math.max(0, num(summary.coins)) - seconds < 1;
    },
  },
  {
    id: 'big-pot',
    name: 'Big Pot',
    desc: 'Bank 500 or more in a single pot.',
    reward: 25,
    test(summary) {
      if (!summary) return false;
      const banks = Math.floor(num(summary.banks));
      const score = num(summary.score);
      // If the average pot is 500 or more, at least one pot was 500 or more.
      return banks >= 1 && score >= 500 * banks;
    },
  },
  {
    id: 'five-banks',
    name: 'Five Banks',
    desc: 'Make 5 banks in one run.',
    reward: 30,
    test(summary) {
      return !!summary && num(summary.banks) >= 5;
    },
  },
  {
    id: 'tier-five',
    name: 'Tier Five',
    desc: 'Reach tier 5 in a run.',
    reward: 50,
    test(summary) {
      return !!summary && num(summary.tier) >= 5;
    },
  },
  {
    id: 'week-streak',
    name: 'Week Streak',
    desc: 'Play 7 days in a row.',
    reward: 60,
    test(summary, history) {
      if (summary && cleanDay(summary.day)) return streak(summary.day, history) >= 7;
      return longestStreak(history) >= 7;
    },
  },
  {
    id: 'top-100',
    name: 'Top 100',
    desc: 'Reach the top 100 on a daily board.',
    reward: 40,
    test(summary, history) {
      const ranks = history && history.ranks && typeof history.ranks === 'object' ? history.ranks : {};
      for (const rank of Object.values(ranks)) {
        const n = Number(rank);
        if (Number.isFinite(n) && n >= 1 && n <= 100) return true;
      }
      if (summary && summary.rank != null) {
        const n = Number(summary.rank);
        if (Number.isFinite(n) && n >= 1 && n <= 100) return true;
      }
      return false;
    },
  },
  {
    id: 'coin-rush',
    name: 'Coin Rush',
    desc: 'Collect 25 coins in one run.',
    reward: 25,
    test(summary) {
      return !!summary && num(summary.coins) >= 25;
    },
  },
  {
    id: 'marathon',
    name: 'Marathon',
    desc: 'Keep a run alive for 60 seconds.',
    reward: 60,
    test(summary) {
      return !!summary && num(summary.durationMs) >= 60000;
    },
  },
  {
    id: 'daily-devotee',
    name: 'Daily Devotee',
    desc: 'Play on 10 different days.',
    reward: 60,
    test(summary, history) {
      const days = history && history.days && typeof history.days === 'object' ? history.days : {};
      return Object.keys(days).length >= 10;
    },
  },
  {
    id: 'rim-bounce',
    name: 'Rim Bounce',
    desc: 'Bounce off the rim 10 times in one run.',
    reward: 20,
    test(summary) {
      return !!summary && summaryBounces(summary) >= 10;
    },
  },
  {
    id: 'coin-streak',
    name: 'Coin Streak',
    desc: 'Collect 5 coins without banking.',
    reward: 20,
    test(summary) {
      return !!summary && summaryCoinsWithoutBank(summary) >= 5;
    },
  },
];

const ACHIEVEMENT_IDS = new Set(ACHIEVEMENTS.map((a) => a.id));

// Gummies paid by one achievement, or 0 for an unknown id.
export function achievementReward(id) {
  const a = ACHIEVEMENTS.find((x) => x.id === id);
  return a ? a.reward : 0;
}

function getUnlockedIds() {
  return readIdList(KEY_UNLOCKED, ACHIEVEMENT_IDS);
}

function getPaidIds() {
  return readIdList(KEY_PAID, ACHIEVEMENT_IDS);
}

function getPendingIds() {
  return readIdList(KEY_PENDING, ACHIEVEMENT_IDS);
}

// List of unlocked achievement objects ({ id, name, desc, reward, test }), in ACHIEVEMENTS order.
export function unlocked() {
  const ids = new Set(getUnlockedIds());
  return ACHIEVEMENTS.filter((a) => ids.has(a.id));
}

// Call once after each finished run. Records the run in history, unlocks new achievements,
// pays each unlocked reward once (stored in greed.paid) and returns newly unlocked
// achievement objects (each has `reward`). With no summary (or null), only
// history-based checks run.
export function checkAchievements(summary) {
  let history = getHistory();
  if (summary && typeof summary === 'object') history = recordRun(summary, history);
  const have = new Set(getUnlockedIds());
  const fresh = [];
  for (const achievement of ACHIEVEMENTS) {
    if (have.has(achievement.id)) continue;
    let pass = false;
    try {
      pass = !!achievement.test(summary || null, history);
    } catch (_) {
      pass = false;
    }
    if (pass) {
      have.add(achievement.id);
      fresh.push(achievement);
    }
  }
  if (fresh.length) {
    writeIdList(KEY_UNLOCKED, ACHIEVEMENTS.filter((a) => have.has(a.id)).map((a) => a.id));
  }

  // Pay every unlocked achievement that has not been paid yet. This pays each reward
  // exactly once and also pays round 1 unlocks that predate the wallet.
  const paid = new Set(getPaidIds());
  const pending = new Set(getPendingIds());
  const paidNow = [];
  for (const achievement of ACHIEVEMENTS) {
    if (!have.has(achievement.id) || paid.has(achievement.id)) continue;
    paid.add(achievement.id);
    paidNow.push(achievement);
    if (achievement.reward > 0) pending.add(achievement.id);
  }
  if (paidNow.length) {
    writeIdList(KEY_PAID, ACHIEVEMENTS.filter((a) => paid.has(a.id)).map((a) => a.id));
    writeIdList(KEY_PENDING, ACHIEVEMENTS.filter((a) => pending.has(a.id)).map((a) => a.id));
    const credit = paidNow.reduce((sum, a) => sum + a.reward, 0);
    if (credit > 0) addGummies(credit);
  }
  return fresh;
}

// Gummies earned by one finished run: max(1, floor(score / 10) + floor(coins * 0.5)).
// Returns 0 when there is no summary object.
export function gummiesForRun(summary) {
  if (!summary || typeof summary !== 'object') return 0;
  const score = Math.max(0, Math.floor(num(summary.score)));
  const coins = Math.max(0, Math.floor(num(summary.coins)));
  return Math.max(1, Math.floor(score / 10) + Math.floor(coins * 0.5));
}

// Rewards that were paid but not yet shown to the player. settleRun() removes the
// achievements it returns; a background unlock (Top 100 from submitScore / noteRank)
// stays here until the app shows it and calls clearPendingRewards().
export function pendingRewards() {
  const pending = new Set(getPendingIds());
  return ACHIEVEMENTS.filter((a) => pending.has(a.id));
}

export function clearPendingRewards() {
  writeRaw(KEY_PENDING, '[]');
}

// Call ONCE per finished run. Records the run, pays run gummies and unlocks/pays
// achievements (rewards are paid once). Returns:
//   { earnedGummies, rewardGummies, newAchievements: [{ id, name, desc, reward }], totalWallet }
// `earnedGummies` is from score and coins only (min 1); `rewardGummies` is the sum of
// rewards for the achievements in `newAchievements`. A null/invalid summary pays no
// run gummies (earnedGummies 0) and only runs history-based checks.
export function settleRun(summary) {
  const valid = !!summary && typeof summary === 'object';
  const earned = valid ? gummiesForRun(summary) : 0;
  const fresh = checkAchievements(valid ? summary : null);
  if (fresh.length) {
    const delivered = new Set(fresh.map((a) => a.id));
    const pending = getPendingIds().filter((id) => !delivered.has(id));
    writeIdList(KEY_PENDING, pending);
  }
  if (earned > 0) addGummies(earned);
  const newAchievements = fresh.map((a) => ({
    id: a.id,
    name: a.name,
    desc: a.desc,
    reward: a.reward,
  }));
  const rewardGummies = newAchievements.reduce((sum, a) => sum + a.reward, 0);
  return {
    earnedGummies: earned,
    rewardGummies,
    newAchievements,
    totalWallet: getWallet(),
  };
}

// Record a daily-board rank for a day (from submitScore, or from the app after reading top()).
// Unlocks Top 100 when the rank is 100 or better and pays its reward once.
// Returns newly unlocked achievements.
export function noteRank(day, rank) {
  const d = cleanDay(day);
  const r = Math.floor(Number(rank));
  if (!d || !Number.isFinite(r) || r < 1) return [];
  const h = getHistory();
  const prev = h.ranks[d];
  if (prev == null || r < prev) {
    h.ranks[d] = r;
    saveHistory(h);
  }
  return checkAchievements();
}

// ---------------------------------------------------------------------------
// Share text and copy
// ---------------------------------------------------------------------------

// Challenge links (round 6): SITE_URL?beat=<score>&d=<YYYY-MM-DD>&n=<name>
// beat = the score to beat, d = the daily arena seed day, n = the player name
// (the saved name from greed.name, no login). With no valid day the plain
// SITE_URL is returned, so the normal link keeps working.
export function challengeUrl(day, score, name) {
  const d = cleanDay(day);
  if (!d) return SITE_URL;
  const who = cleanName(name != null && name !== '' ? name : getName()) || DEFAULT_NAME;
  const points = Math.min(MAX_BEAT, Math.max(0, Math.floor(num(score))));
  return `${SITE_URL}?beat=${points}&d=${d}&n=${encodeURIComponent(who)}`;
}

// Parse a query string (or a full link) for a challenge. Returns
// { name, score, day } or null when beat or d is missing or not valid.
// A missing name falls back to 'Someone'.
export function parseChallenge(search) {
  let raw = search;
  if (raw == null) {
    if (typeof location === 'undefined' || !location || typeof location.search !== 'string') return null;
    raw = location.search;
  }
  if (typeof raw !== 'string') return null;
  let text = raw.trim();
  if (!text) return null;
  const hashAt = text.indexOf('#');
  if (hashAt >= 0) text = text.slice(0, hashAt);
  const queryAt = text.indexOf('?');
  if (queryAt >= 0) text = text.slice(queryAt + 1);
  let params;
  try {
    params = new URLSearchParams(text);
  } catch (_) {
    return null;
  }
  const beatRaw = params.get('beat');
  if (beatRaw == null || !/^\d+$/.test(beatRaw.trim())) return null;
  const score = Number(beatRaw.trim());
  if (!Number.isFinite(score) || score < 0 || score > MAX_BEAT) return null;
  const day = cleanDay(params.get('d') || params.get('day') || '');
  if (!day) return null;
  const name = cleanName(params.get('n') || params.get('name') || '') || 'Someone';
  return { name, score, day };
}

// Read a challenge from the page address (or a given query string).
// Safe when there is no location (Node, tests). Returns null when absent.
export function getChallenge(search) {
  return parseChallenge(search);
}

// One line for the menu or end screen when a challenge link is open.
// Example: "Austin scored 120 in this arena. Beat it." Empty when invalid.
export function challengeLine(challenge) {
  if (!challenge || typeof challenge !== 'object') return '';
  const who = cleanName(challenge.name) || 'Someone';
  const score = Math.max(0, Math.floor(num(challenge.score)));
  return `${who} scored ${score.toLocaleString('en-US')} in this arena. Beat it.`;
}

// Short human share text: one line plus the challenge link (the plain SITE_URL
// when the summary has no valid day). Uses the saved player name when `name`
// is not given.
export function buildShareText(summary, name) {
  const s = summary && typeof summary === 'object' ? summary : {};
  const who = cleanName(name != null && name !== '' ? name : getName()) || DEFAULT_NAME;
  const score = Math.max(0, Math.floor(num(s.score)));
  const link = challengeUrl(s.day, score, who);
  return `${who} scored ${score.toLocaleString('en-US')} in GREED. Beat it?\n${link}`;
}

// One-tap copy: Clipboard API first, hidden textarea fallback. Resolves true on success.
export async function copyText(text) {
  const value = String(text == null ? '' : text);
  try {
    if (typeof navigator !== 'undefined' && navigator && navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch (_) {
    // Fall through to the textarea fallback.
  }
  try {
    if (typeof document === 'undefined' || !document || !document.body) return false;
    const area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.left = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    try {
      area.focus();
      area.select();


R11BD03
