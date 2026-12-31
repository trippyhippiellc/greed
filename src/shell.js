// GREED shell entry: menu, daily board, name, buttons, shop wiring, service worker.
import { dayString } from './arena.js';
import {
  getName, setName, getBest, buildShareText, submitScore, top,
} from './boards.js';
import {
  el, fmt, showToast, showScreen, screenName, renderAchievementsScreen, shareTextNow, flushPendingRewards,
} from './ui.js';
import {
  startRun, stopRun, doBank, quitRun, refreshWallet, applyEquipped, shareText, startLoop, unlockAudio, resizeRenderer, runHooks,
  hasSoundMute, isSoundMuted, setSoundMuted,
} from './run.js';
import { initShop, openShop, pushEquipped } from './shop.js';

let day = dayString(new Date());
let profileName = '';
let boardSeq = 0;

function persistName() {
  try { setName(profileName); } catch (err) { /* ignore */ }
}

/* ------------------------------------------------------------------ daily board */

function boardEmpty(text) {
  const li = document.createElement('li');
  li.className = 'board-empty';
  li.textContent = text;
  el.boardList.append(li);
}

async function loadBoard(whichDay) {
  if (!el.boardList) return;
  const seq = ++boardSeq;
  el.boardList.textContent = '';
  boardEmpty('Loading...');
  if (el.boardNote) el.boardNote.textContent = '';
  let res = null;
  try { res = await top(whichDay, 5); } catch (err) { res = null; }
  if (seq !== boardSeq || whichDay !== day || screenName() !== 'menu') return;
  el.boardList.textContent = '';
  const rows = res && Array.isArray(res.rows) ? res.rows.slice(0, 5) : null;
  if (!res || res.offline || !rows) {
    boardEmpty('Daily board is offline. Your best today is saved on this device.');
    return;
  }
  if (!rows.length) {
    boardEmpty('No scores yet today. Be the first.');
    return;
  }
  rows.forEach((r, i) => {
    const li = document.createElement('li');
    const rowName = String((r && r.name) || 'Player').slice(0, 16);
    li.className = 'board-row' + (profileName && rowName === profileName ? ' is-you' : '');
    const rank = document.createElement('span');
    rank.className = 'board-rank';
    rank.textContent = String(i + 1);
    const nm = document.createElement('span');
    nm.className = 'board-name';
    nm.textContent = rowName;
    const sc = document.createElement('span');
    sc.className = 'board-score';
    sc.textContent = fmt(r && r.score);
    li.append(rank, nm, sc);
    el.boardList.append(li);
  });
}

/* ------------------------------------------------------------------ menu */

function refreshMenu() {
  day = dayString(new Date());
  try { profileName = (getName() || '').trim().slice(0, 16); } catch (err) { profileName = ''; }
  if (el.nameInput && document.activeElement !== el.nameInput) el.nameInput.value = profileName;
  let best = 0;
  try { best = Number(getBest(day)) || 0; } catch (err) { best = 0; }
  if (el.bestToday) el.bestToday.textContent = fmt(best);
  if (el.menuDay) el.menuDay.textContent = 'Daily arena ' + day;
  refreshWallet();
  loadBoard(day);
}

function showMenu() {
  stopRun();
  refreshMenu();
  if (flushPendingRewards() > 0) refreshWallet();
  showScreen('menu');
}

/* ------------------------------------------------------------------ buttons */

if (el.nameInput) {
  el.nameInput.addEventListener('input', () => {
    if (el.nameInput.value.length > 16) el.nameInput.value = el.nameInput.value.slice(0, 16);
    profileName = el.nameInput.value.trim().slice(0, 16);
    persistName();
  });
  el.nameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      el.nameInput.blur();
      unlockAudio();
      startRun(dayString(new Date()));
    }
  });
  el.nameInput.addEventListener('blur', () => {
    el.nameInput.value = profileName;
    persistName();
  });
}

/* Sound switch: hidden until agent 3's audio module has a mute function. */
function refreshSoundBtn() {
  const btn = el.soundBtn;
  if (!btn) return;
  const ok = hasSoundMute();
  btn.hidden = !ok;
  if (!ok) return;
  const off = isSoundMuted();
  btn.textContent = off ? 'Sound: off' : 'Sound: on';
  btn.setAttribute('aria-pressed', String(off));
  btn.setAttribute('aria-label', off ? 'Turn sound on' : 'Turn sound off');
}

if (el.soundBtn) {
  el.soundBtn.addEventListener('click', () => {
    setSoundMuted(!isSoundMuted());
    refreshSoundBtn();
  });
}

el.playBtn.addEventListener('click', () => { unlockAudio(); startRun(dayString(new Date())); });
el.againBtn.addEventListener('click', () => { unlockAudio(); startRun(dayString(new Date())); });
el.menuBtn.addEventListener('click', () => { showMenu(); });
el.bankBtn.addEventListener('click', (e) => { e.preventDefault(); doBank(); });
el.quitBtn.addEventListener('click', (e) => { e.preventDefault(); quitRun(); });
if (el.shopBtn) el.shopBtn.addEventListener('click', () => { openShop('menu'); });
if (el.endShopBtn) el.endShopBtn.addEventListener('click', () => { openShop('end'); });
if (el.achievementsBtn) el.achievementsBtn.addEventListener('click', () => {
  renderAchievementsScreen();
  showScreen('achievements');
});
if (el.achBack) el.achBack.addEventListener('click', () => { showMenu(); });
if (el.shareBtn) el.shareBtn.addEventListener('click', () => { shareTextNow(shareText() || el.shareBtn.dataset.share || '', el.shareBtn); });

runHooks.onLeave = showMenu;

/* After a purchase the shop asks the shell to update the game at once. */
initShop({
  onEquipped: applyEquipped,
  onBack: (from) => {
    if (from === 'end') { showScreen('end'); return; }
    showMenu();
  },
});

/* ------------------------------------------------------------------ service worker */

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  const reg = () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.warn('GREED: service worker did not register', err);
    });
  };
  if (document.readyState === 'complete') reg();
  else window.addEventListener('load', reg, { once: true });
}

/* ------------------------------------------------------------------ boot */

refreshMenu();
showScreen('menu');
if (hasSoundMute()) { setSoundMuted(isSoundMuted()); refreshSoundBtn(); }
try { if (flushPendingRewards() > 0) refreshWallet(); } catch (err) { /* ignore */ }
try { pushEquipped(); } catch (err) { /* no cosmetics yet is fine */ }
startLoop();
registerServiceWorker();

/* Keep the wallet pill in sync when the tab wakes up. */
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && screenName() === 'menu') refreshWallet();
});
