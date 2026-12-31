// GREED shell UI helpers (round 2): element refs, screens, wallet display, list items, end screen.
import { ACHIEVEMENTS, unlocked, achievementReward, pendingRewards, clearPendingRewards } from './boards.js';

const ID = {
  app: 'app', stage: 'stage', canvas: 'game-canvas', readyOverlay: 'ready-overlay',
  hudScore: 'hud-score', hudPot: 'hud-pot', hudTier: 'hud-tier',
  bankBtn: 'bank-btn', bankPot: 'bank-pot', quitBtn: 'quit-btn',
  screenMenu: 'screen-menu', screenShop: 'screen-shop', screenAchievements: 'screen-achievements', screenEnd: 'screen-end',
  walletAmount: 'wallet-amount', shopWalletAmount: 'shop-wallet-amount', achWalletAmount: 'ach-wallet-amount',
  nameInput: 'name-input', bestToday: 'best-today', menuDay: 'menu-day', boardList: 'board-list', boardNote: 'board-note',
  playBtn: 'play-btn', shopBtn: 'shop-btn', achievementsBtn: 'achievements-btn', soundBtn: 'sound-btn',
  shopBack: 'shop-back', shopTabs: 'shop-tabs', shopGrid: 'shop-grid', shopTitle: 'shop-title', shopSub: 'shop-sub',
  achBack: 'achievements-back', achList: 'achievements-list', achCount: 'achievements-count',
  endDay: 'end-day', endTitle: 'end-title', endReason: 'end-reason', endScore: 'end-score', newBest: 'new-best',
  endTier: 'end-tier', endBanks: 'end-banks', endCoins: 'end-coins', endTime: 'end-time',
  endGummies: 'end-gummies', endGummiesN: 'end-gummies-n', endGummiesWord: 'end-gummies-word',
  endWallet: 'end-wallet', endWalletN: 'end-wallet-n', endWalletWord: 'end-wallet-word',
  endAchWrap: 'end-achievements-wrap', endAchList: 'end-achievements-list', endOffer: 'end-offer',
  endShopBtn: 'end-shop-btn', shareText: 'share-text', shareBtn: 'share-btn', againBtn: 'again-btn', menuBtn: 'menu-btn',
  toast: 'toast',
};

export const el = {};
for (const key of Object.keys(ID)) el[key] = document.getElementById(ID[key]);

export const fmt = (n) => Number.isFinite(Number(n)) ? Math.round(Number(n)).toLocaleString('en-US') : '0';

export function formatDuration(ms) {
  const total = Math.max(0, Math.round((Number(ms) || 0) / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return m + ':' + String(s).padStart(2, '0');
}

let toastTimer = 0;
export function showToast(message, ms) {
  if (!el.toast) return;
  el.toast.textContent = message;
  el.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.toast.hidden = true; }, ms || 2200);
}

/* Screens: menu, shop, achievements, end. The play stage is not a .screen. */
const SCREENS = { menu: 'screenMenu', shop: 'screenShop', achievements: 'screenAchievements', end: 'screenEnd' };
let current = 'menu';

export function showScreen(name) {
  current = name;
  if (el.stage) el.stage.hidden = name !== 'play';
  for (const key of Object.keys(SCREENS)) {
    const node = el[SCREENS[key]];
    if (!node) continue;
    const on = key === name;
    node.classList.toggle('is-active', on);
    node.hidden = !on;
    if (on) node.scrollTop = 0;
  }
}

export function screenName() { return current; }

/* Wallet pill text on every screen that shows it. */
export function showWallet(amount) {
  const text = fmt(amount);
  for (const node of [el.walletAmount, el.shopWalletAmount, el.achWalletAmount]) {
    if (node) node.textContent = text;
  }
}

function achievementRow(a, isUnlocked) {
  const li = document.createElement('li');
  li.className = 'achievement ' + (isUnlocked ? 'achievement--unlocked' : 'achievement--locked');
  const icon = document.createElement('span');
  icon.className = 'achievement-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = isUnlocked ? '\u{1F36C}' : '\u{1F512}';
  const body = document.createElement('span');
  body.className = 'achievement-body';
  const name = document.createElement('span');
  name.className = 'achievement-name';
  name.textContent = a.name || '';
  const desc = document.createElement('span');
  desc.className = 'achievement-desc';
  desc.textContent = a.desc || '';
  const reward = document.createElement('span');
  reward.className = 'achievement-reward';
  reward.textContent = fmt(rewardOf(a.id)) + ' gummies';
  body.append(name, desc, reward);
  const tag = document.createElement('span');
  tag.className = 'achievement-tag';
  tag.textContent = isUnlocked ? 'Unlocked' : 'Locked';
  li.append(icon, body, tag);
  return li;
}

/* One reward line on the end screen: achievement name + "+N gummies" pill. */
function endRewardRow(a, reward) {
  const li = document.createElement('li');
  li.className = 'end-reward achievement--new';
  const name = document.createElement('span');
  name.className = 'end-reward-name';
  name.textContent = a.name || '';
  const value = document.createElement('span');
  value.className = 'end-reward-value achievement-reward';
  value.textContent = fmt(reward) + ' gummies';
  li.append(name, value);
  return li;
}

function unlockedIdSet() {
  const ids = new Set();
  try {
    for (const u of unlocked() || []) {
      const id = typeof u === 'string' ? u : (u && u.id);
      if (id) ids.add(id);
    }
  } catch (err) { /* boards not ready */ }
  return ids;
}

function rewardOf(id) {
  try { return Math.max(0, Number(achievementReward(id)) || 0); } catch (err) { return 0; }
}

/* Achievements screen: every achievement with status and gummy reward. */
export function renderAchievementsScreen() {
  if (!el.achList) return;
  const ids = unlockedIdSet();
  el.achList.textContent = '';
  const list = Array.isArray(ACHIEVEMENTS) ? ACHIEVEMENTS : [];
  let done = 0;
  for (const a of list) {
    const on = ids.has(a.id);
    if (on) done += 1;
    el.achList.append(achievementRow(a, on));
  }
  if (el.achCount) el.achCount.textContent = done + ' of ' + list.length + ' unlocked';
}

/* ------------------------------------------------------------------ end screen */

const HEADLINE = { hit: 'Hit a sweeper', fuse: 'Fuse ran out', bankquit: 'Cashed out' };
const REASON_LINE = {
  hit: 'You hit a bar. Pot lost.',
  fuse: 'The fuse ran out. Pot lost.',
  bankquit: 'You cashed out and quit the run.',
};

export function reasonHeadline(reason) { return HEADLINE[reason] || 'Run over'; }
export function reasonText(reason) { return REASON_LINE[reason] || 'Run over.'; }

/* Fill every field of the end screen from one plain view object. */
export function fillEndScreen(v) {
  const reason = v.reason || 'fuse';
  if (el.endDay) el.endDay.textContent = 'Daily arena ' + (v.day || '');
  el.endTitle.textContent = reasonHeadline(reason);
  el.endReason.textContent = reasonText(reason);
  el.endReason.className = 'end-reason' + (HEADLINE[reason] ? ' end-reason--' + reason : '');
  el.endScore.textContent = fmt(v.score);
  el.endTier.textContent = String(v.tier ?? 0);
  el.endBanks.textContent = String(v.banks ?? 0);
  el.endCoins.textContent = String(v.coins ?? 0);
  el.endTime.textContent = formatDuration(v.durationMs);
  if (el.newBest) el.newBest.hidden = !v.isNewBest;
  if (el.endGummiesN) el.endGummiesN.textContent = fmt(v.earned);
  if (el.endGummiesWord) el.endGummiesWord.textContent = Math.round(Number(v.earned) || 0) === 1 ? 'gummy' : 'gummies';
  if (el.endGummies) el.endGummies.hidden = false;
  showEndWallet(v.wallet);
  if (el.endAchList) el.endAchList.textContent = '';
  const fresh = Array.isArray(v.fresh) ? v.fresh : [];
  if (el.endAchWrap) el.endAchWrap.hidden = fresh.length === 0;
  for (const row of fresh) {
    if (!row || !row.achievement) continue;
    el.endAchList.append(endRewardRow(row.achievement, Math.max(0, Number(row.reward) || 0)));
  }
  if (el.shareText) el.shareText.textContent = v.shareText || '';
  if (el.shareBtn) {
    el.shareBtn.hidden = !v.shareText;
    el.shareBtn.textContent = 'Share run';
    el.shareBtn.dataset.share = v.shareText || '';
  }
}

/* Wallet line on the end screen. Called again if a board reward lands late. */
export function showEndWallet(wallet) {
  if (el.endWalletN) el.endWalletN.textContent = fmt(wallet);
  if (el.endWalletWord) el.endWalletWord.textContent = Math.round(Number(wallet) || 0) === 1 ? 'gummy' : 'gummies';
  if (el.endWallet) el.endWallet.hidden = false;
}

/* Show rewards paid in the background (Top 100 from the board) in a toast once, then clear them. */
export function flushPendingRewards() {
  let list = [];
  try { list = (pendingRewards() || []).filter(Boolean); } catch (err) { list = []; }
  if (!list.length) return 0;
  let total = 0;
  const names = [];
  for (const a of list) {
    total += Math.max(0, Number(a.reward) || 0);
    if (a.name) names.push(a.name);
  }
  try { clearPendingRewards(); } catch (err) { /* ignore */ }
  const label = (names.length === 1 ? 'New achievement: ' : 'New achievements: ') + names.join(', ');
  showToast(total > 0 ? label + ' · +' + fmt(total) + ' gummies' : label, 4500);
  return list.length;
}

/* ------------------------------------------------------------------ share */

export async function shareTextNow(text, btn) {
  if (!text) return;
  if (navigator.share) {
    try {
      await navigator.share({ title: 'GREED', text });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  let copied = false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      copied = true;
    }
  } catch (err) { /* fall back below */ }
  if (!copied) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;left:-1000px;width:1px;height:1px;opacity:0;';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      copied = document.execCommand('copy');
      ta.remove();
    } catch (err) { copied = false; }
  }
  if (copied) {
    showToast('Copied. Paste it anywhere.');
    if (btn) {
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = 'Share run'; }, 1600);
    }
  } else {
    showToast('Could not copy. Press and hold the text to copy it.', 3200);
  }
}
