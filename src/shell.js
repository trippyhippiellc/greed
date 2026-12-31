// GREED shell entry: menu, daily board, name, buttons, shop wiring, service worker.
import { dayString } from './arena.js';
import {
  getName, setName, getBest, getChallenge, challengeLine, top,
} from './boards.js';
import {
  el, fmt, showScreen, screenName, renderAchievementsScreen, shareTextNow, flushPendingRewards,
} from './ui.js';
import {
  startRun, stopRun, doBank, quitRun, refreshWallet, applyEquipped, shareText, startLoop, unlockAudio, resizeRenderer, runHooks,
  hasSoundMute, isSoundMuted, setSoundMuted,
} from './run.js';
import { initShop, openShop, pushEquipped } from './shop.js';

let day = dayString(new Date());
let profileName = '';
let boardSeq = 0;

/* Challenge link (?beat=&d=&n=): Play starts that day until one run ends. */
let challenge = null;
try { challenge = getChallenge(); } catch (err) { challenge = null; }
let challengeLive = !!challenge;

function persistName() {
  try { setName(profileName); } catch (err) { /* ignore */ }
}

/* ------------------------------------------------------------------ daily board */

const BOARD_OFF = 'Daily board: off. Your best stays on this phone.';

/* The board is one small line under the controls, never a box. */
async function loadBoard(whichDay) {
  if (!el.boardNote) return;
  const seq = ++boardSeq;
  el.boardNote.textContent = 'Daily board: checking...';
  let res = null;
  try { res = await top(whichDay, 5); } catch (err) { res = null; }
  if (seq !== boardSeq || whichDay !== day || screenName() !== 'menu') return;
  const rows = res && Array.isArray(res.rows) ? res.rows.slice(0, 3) : null;
  if (!res || res.offline || !rows) {
    el.boardNote.textContent = BOARD_OFF;
    return;
  }
  if (!rows.length) {
    el.boardNote.textContent = 'Daily board: no scores yet today.';
    return;
  }
  const parts = rows.map((r) => {
    const rowName = String((r && r.name) || 'Player').slice(0, 16);
    return rowName + ' ' + fmt(r && r.score);
  });
  el.boardNote.textContent = 'Daily board: ' + parts.join(' · ');
}

/* ------------------------------------------------------------------ menu */

function refreshMenu() {
  day = dayString(new Date());
  try { profileName = (getName() || '').trim().slice(0, 16); } catch (err) { profileName = ''; }
  if (el.nameInput && document.activeElement !== el.nameInput) el.nameInput.value = profileName;
  let best = 0;
  try { best = Number(getBest(day)) || 0; } catch (err) { best = 0; }
  if (el.bestToday) el.bestToday.textContent = fmt(best);
  if (el.challengeLine) {
    const line = challenge && challengeLive ? challengeLine(challenge) : '';
    el.challengeLine.textContent = line;
    el.challengeLine.hidden = !line;
  }
  refreshSoundBtn();
  refreshWallet();
  loadBoard(day);
}

/* Seed day for Play: the challenge day when a challenge link is open, else today. */
function playDay() {
  if (challenge && challengeLive && challenge.day) return challenge.day;
  return dayString(new Date());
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
      startRun(playDay());
    }
  });
  el.nameInput.addEventListener('blur', () => {
    el.nameInput.value = profileName;
    persistName();
  });
}

/* Sound switch: shown when the audio module has a mute function, hidden when not. */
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

el.playBtn.addEventListener('click', () => { unlockAudio(); startRun(playDay()); });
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
/* One challenge run is enough: back to the normal arena and the normal share link. */
runHooks.onEnd = () => { challengeLive = false; };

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
if (hasSoundMute()) { setSoundMuted(isSoundMuted()); }
refreshSoundBtn();
try { if (flushPendingRewards() > 0) refreshWallet(); } catch (err) { /* ignore */ }
try { pushEquipped(); } catch (err) { /* no cosmetics yet is fine */ }
startLoop();
registerServiceWorker();

/* Keep the wallet pill in sync when the tab wakes up. */
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && screenName() === 'menu') refreshWallet();
});
