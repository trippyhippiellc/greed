/* GREED app shell (agent 4): screens, input, game loop, PWA, share.
 * Wires src/core.js, src/arena.js, src/feel.js and src/boards.js exactly as SPEC.md defines them.
 * Markup class names match styles.css (agent 3).
 */
import { createRun, summarize, ARENA_R } from './src/core.js';
import { dayString, makeArena } from './src/arena.js';
import { createRenderer, createAudio } from './src/feel.js';
import {
  getName, setName, getBest, setBest, ACHIEVEMENTS,
  unlocked, checkAchievements, buildShareText, submitScore, top,
} from './src/boards.js';

const $ = (id) => document.getElementById(id);

const el = {
  stage: $('stage'),
  screens: { menu: $('screen-menu'), end: $('screen-end') },
  canvas: $('game-canvas'),
  nameInput: $('name-input'),
  bestToday: $('best-today'),
  menuDay: $('menu-day'),
  boardList: $('board-list'),
  boardNote: $('board-note'),
  playBtn: $('play-btn'),
  achList: $('achievements-list'),
  hudScore: $('hud-score'),
  hudPot: $('hud-pot'),
  hudTier: $('hud-tier'),
  bankPot: $('bank-pot'),
  bankBtn: $('bank-btn'),
  quitBtn: $('quit-btn'),
  endDay: $('end-day'),
  endTitle: $('end-title'),
  endReason: $('end-reason'),
  endScore: $('end-score'),
  endTier: $('end-tier'),
  endBanks: $('end-banks'),
  endCoins: $('end-coins'),
  endTime: $('end-time'),
  newBest: $('new-best'),
  endAchWrap: $('end-achievements-wrap'),
  endAchList: $('end-achievements-list'),
  offer: $('end-offer'),
  shareText: $('share-text'),
  shareBtn: $('share-btn'),
  againBtn: $('again-btn'),
  menuBtn: $('menu-btn'),
  toast: $('toast'),
};

/* Money hooks: reserved spots, not built yet.
 * - Rewarded "save my pot" (once per run): call moneyHooks.saveMyPot(summary) in endRun()
 *   before the end screen shows. If it resolves true, the pot is saved. The offer card
 *   goes in #end-offer.
 * - Paid skins: renderer reads the selected skin from moneyHooks.skins in startRun().
 */
const moneyHooks = {
  saveMyPot: null, // async (summary) => boolean
  skins: [],       // [{ id, name, price, colors }]
};

let renderer = null;
let audio = null;
try {
  renderer = createRenderer(el.canvas);
  audio = createAudio();
} catch (err) {
  console.error('GREED: renderer/audio failed to start', err);
}

let mode = 'menu';        // 'menu' | 'play' | 'end'
let day = dayString(new Date());
let run = null;
let target = null;        // pointer target in world units {x, y} or null
let activePointerId = null;
let ending = false;
let lastShareText = '';
let profileName = '';
let lastFrame = 0;
let hudCache = { score: null, pot: null, tier: null };
let boardSeq = 0;
let toastTimer = 0;

/* ------------------------------------------------------------------ helpers */

const fmt = (n) => Number.isFinite(Number(n)) ? Math.round(Number(n)).toLocaleString('en-US') : '0';

function safeBest(d) {
  try { return Number(getBest(d)) || 0; } catch (err) { return 0; }
}

function achInfo(a) {
  if (typeof a === 'string') {
    return ACHIEVEMENTS.find((x) => x && x.id === a) || { id: a, name: a, desc: '' };
  }
  return a || { id: '', name: 'Achievement', desc: '' };
}

function unlockedIdSet() {
  const ids = new Set();
  try {
    const list = unlocked() || [];
    for (const u of list) {
      const id = typeof u === 'string' ? u : (u && u.id);
      if (id) ids.add(id);
    }
  } catch (err) { /* boards not ready */ }
  return ids;
}

function showToast(message, ms) {
  if (!el.toast) return;
  el.toast.textContent = message;
  el.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.toast.hidden = true; }, ms || 2200);
}

function showScreen(name) {
  mode = name;
  if (el.stage) el.stage.hidden = name !== 'play';
  for (const key of Object.keys(el.screens)) {
    const s = el.screens[key];
    const on = key === name;
    s.classList.toggle('is-active', on);
    s.hidden = !on;
  }
}

function reasonHeadline(reason) {
  if (reason === 'hit') return 'Hit a sweeper';
  if (reason === 'fuse') return 'Fuse ran out';
  if (reason === 'bankquit') return 'Cashed out';
  return 'Run over';
}

function reasonText(reason) {
  if (reason === 'hit') return 'You hit a bar. Pot lost.';
  if (reason === 'fuse') return 'The fuse ran out. Pot lost.';
  if (reason === 'bankquit') return 'You banked the pot and quit.';
  return 'Run over.';
}

function formatDuration(ms) {
  const total = Math.max(0, Math.round((Number(ms) || 0) / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return m + ':' + String(s).padStart(2, '0');
}

function achievementItem(a, tagText, extraClass) {
  const li = document.createElement('li');
  li.className = 'achievement' + (extraClass ? ' ' + extraClass : '');
  const text = document.createElement('span');
  text.className = 'ach-text';
  const name = document.createElement('span');
  name.className = 'achievement-name';
  name.textContent = a.name || '';
  text.append(name);
  if (a.desc) {
    const desc = document.createElement('span');
    desc.className = 'achievement-desc';
    desc.textContent = a.desc;
    text.append(desc);
  }
  const tag = document.createElement('span');
  tag.className = 'achievement-tag';
  tag.textContent = tagText;
  li.append(text, tag);
  return li;
}

/* ------------------------------------------------------------------ menu */

function renderAchievements(freshList) {
  const ids = unlockedIdSet();
  if (Array.isArray(freshList)) {
    for (const a of freshList) { const id = achInfo(a).id; if (id) ids.add(id); }
  }
  el.achList.textContent = '';
  const list = Array.isArray(ACHIEVEMENTS) ? ACHIEVEMENTS : [];
  if (!list.length) {
    const li = document.createElement('li');
    li.className = 'achievement is-locked';
    const text = document.createElement('span');
    text.className = 'ach-text';
    const name = document.createElement('span');
    name.className = 'achievement-name';
    name.textContent = 'No achievements loaded';
    text.append(name);
    li.append(text);
    el.achList.append(li);
    return;
  }
  for (const a of list) {
    const on = ids.has(a.id);
    el.achList.append(achievementItem(a, on ? 'Unlocked' : 'Locked', on ? 'is-unlocked' : 'is-locked'));
  }
}

function boardEmpty(text) {
  const li = document.createElement('li');
  li.className = 'board-empty';
  li.textContent = text;
  el.boardList.append(li);
}

async function loadBoard(whichDay) {
  const seq = ++boardSeq;
  el.boardList.textContent = '';
  boardEmpty('Loading...');
  el.boardNote.textContent = '';

  let res = null;
  try { res = await top(whichDay, 5); } catch (err) { res = null; }
  if (seq !== boardSeq || whichDay !== day || mode !== 'menu') return;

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

function refreshMenu() {
  day = dayString(new Date());
  try { profileName = (getName() || '').trim().slice(0, 16); } catch (err) { profileName = ''; }
  if (document.activeElement !== el.nameInput) el.nameInput.value = profileName;
  el.bestToday.textContent = fmt(safeBest(day));
  if (el.menuDay) el.menuDay.textContent = 'Daily arena ' + day;
  renderAchievements();
  loadBoard(day);
}

function persistName() {
  try { setName(profileName); } catch (err) { /* ignore */ }
}

/* ------------------------------------------------------------------ run flow */

function resizeRenderer() {
  if (!renderer) return;
  try { renderer.resize(); } catch (err) { console.error('GREED: resize failed', err); }
}

function startRun() {
  day = dayString(new Date());
  persistName();
  let arenaObj;
  try {
    arenaObj = makeArena(day);
    run = createRun({ arena: arenaObj, seed: day });
  } catch (err) {
    console.error('GREED: could not start run', err);
    run = null;
    return;
  }
  target = null;
  activePointerId = null;
  ending = false;
  lastFrame = 0;
  hudCache = { score: null, pot: null, tier: null };

  showScreen('play');
  resizeRenderer();
  updateHud(run.state);
  if (renderer) {
    try { renderer.draw(run.state, 0, []); } catch (err) { console.error(err); }
  }
}

function updateHud(state) {
  if (!state) return;
  if (hudCache.score !== state.score) {
    hudCache.score = state.score;
    el.hudScore.textContent = fmt(state.score);
  }
  if (hudCache.pot !== state.pot) {
    hudCache.pot = state.pot;
    const potText = fmt(state.pot);
    el.hudPot.textContent = potText;
    if (el.bankPot) el.bankPot.textContent = potText;
  }
  if (hudCache.tier !== state.tier) {
    hudCache.tier = state.tier;
    el.hudTier.textContent = String(state.tier);
  }
}

function playEvents(events) {
  if (!audio) return;
  for (const ev of events) {
    if (!ev || !ev.type) continue;
    try { audio.play(ev.type, ev); } catch (err) { /* audio must never stop play */ }
  }
}

function doBank() {
  if (mode !== 'play' || !run || run.state.status !== 'playing') return;
  let accepted = false;
  try { accepted = run.bank(); } catch (err) { console.error(err); return; }
  if (!accepted) return;
  let events = [];
  try { events = run.takeEvents() || []; } catch (err) { events = []; }
  playEvents(events);
  if (renderer) {
    try { renderer.draw(run.state, 0, events); } catch (err) { /* ignore */ }
  }
  updateHud(run.state);
  if (run.state.status === 'over') endRun();
}

/* Bank the pot, then end the run. summarize() reports a live run as reason 'bankquit'. */
function quitRun() {
  if (mode !== 'play' || !run || run.state.status !== 'playing') return;
  let events = [];
  try {
    if (run.bank()) events = run.takeEvents() || [];
  } catch (err) { console.error(err); }
  playEvents(events);
  if (renderer) {
    try { renderer.draw(run.state, 0, events); } catch (err) { /* ignore */ }
  }
  updateHud(run.state);
  endRun();
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = lastFrame ? Math.min(Math.max((now - lastFrame) / 1000, 0), 0.05) : 0;
  lastFrame = now;
  if (mode !== 'play' || !run) return;

  if (run.state.status === 'playing') {
    try {
      run.update(dt, target ? { px: target.x, py: target.y } : null);
    } catch (err) { console.error('GREED: update failed', err); }
  }
  let events = [];
  try { events = run.takeEvents() || []; } catch (err) { events = []; }
  if (events.length) playEvents(events);
  if (renderer) {
    try { renderer.draw(run.state, dt, events); } catch (err) { console.error('GREED: draw failed', err); }
  }
  updateHud(run.state);
  if (run.state.status === 'over') endRun();
}

async function endRun() {
  if (ending || !run) return;
  ending = true;
  const finishedRun = run;
  const runDay = day;

  let summary;
  try {
    summary = summarize(finishedRun, runDay);
  } catch (err) {
    console.error('GREED: summarize failed', err);
    const st = finishedRun.state || {};
    summary = {
      day: runDay, seed: runDay, score: st.score || 0, tier: st.tier || 0,
      banks: st.banks || 0, coins: st.coinsCollected || 0,
      reason: st.endReason || 'bankquit', durationMs: Math.round((st.timeSec || 0) * 1000),
    };
  }
  const sumDay = summary.day || runDay;
  const score = Number(summary.score) || 0;
  const reason = summary.reason || 'fuse';

  const prevBest = safeBest(sumDay);
  const isNewBest = score > prevBest;
  if (isNewBest) { try { setBest(sumDay, score); } catch (err) { /* ignore */ } }

  let fresh = [];
  try { fresh = checkAchievements(summary) || []; } catch (err) { console.error(err); }

  /* Money hook spot: if (moneyHooks.saveMyPot) { const saved = await moneyHooks.saveMyPot(summary); ... } */

  // Fill the end screen.
  el.endDay.textContent = 'Daily arena ' + sumDay;
  el.endTitle.textContent = reasonHeadline(reason);
  el.endReason.textContent = reasonText(reason);
  el.endReason.className = 'end-reason' + (reason === 'hit' || reason === 'fuse' || reason === 'bankquit' ? ' end-reason--' + reason : '');
  el.endScore.textContent = fmt(score);
  el.endTier.textContent = String(summary.tier ?? 0);
  el.endBanks.textContent = String(summary.banks ?? 0);
  el.endCoins.textContent = String(summary.coins ?? 0);
  el.endTime.textContent = formatDuration(summary.durationMs);
  el.newBest.hidden = !isNewBest;

  el.endAchList.textContent = '';
  const freshAch = (Array.isArray(fresh) ? fresh : []).map(achInfo).filter((a) => a && a.name);
  el.endAchWrap.hidden = freshAch.length === 0;
  for (const a of freshAch) {
    el.endAchList.append(achievementItem(a, 'New', 'achievement--new'));
  }

  const shareName = profileName || (() => { try { return (getName() || '').trim(); } catch (err) { return ''; } })() || 'Player';
  try { lastShareText = buildShareText(summary, shareName) || ''; } catch (err) { lastShareText = ''; }
  el.shareText.textContent = lastShareText;
  el.shareBtn.hidden = !lastShareText;
  el.shareBtn.textContent = 'Share run';

  // The menu list should show the fresh unlocks too.
  renderAchievements(freshAch);

  // Post the score. Never blocks play.
  try {
    const p = submitScore({
      day: sumDay, seed: summary.seed || sumDay, name: shareName, score,
      tier: summary.tier || 0, banks: summary.banks || 0, coins: summary.coins || 0,
      reason, durationMs: summary.durationMs || 0,
    });
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch (err) { /* offline is fine */ }

  run = null;
  target = null;
  activePointerId = null;
  ending = false;
  showScreen('end');
}

function showMenu() {
  run = null;
  target = null;
  activePointerId = null;
  refreshMenu();
  showScreen('menu');
}

/* ------------------------------------------------------------------ input */

/* Map a screen point to world units, with the same transform the renderer uses. */
function toWorld(clientX, clientY) {
  // Use the renderer's helper when Agent 3 exposes one.
  if (renderer && typeof renderer.screenToWorld === 'function') {
    try {
      const p = renderer.screenToWorld(clientX, clientY);
      if (p && Number.isFinite(p.x) && Number.isFinite(p.y)) return { x: p.x, y: p.y };
    } catch (err) { /* fall through */ }
  }
  const rect = el.canvas.getBoundingClientRect();
  const w = rect.width || window.innerWidth || 1;
  const h = rect.height || window.innerHeight || 1;
  const cx = rect.left + w / 2;
  const cy = rect.top + h / 2;
  // Fallback transform per spec: arena radius ARENA_R fits the smaller screen side.
  const scale = Math.min(w, h) / (2 * ARENA_R);
  return { x: (clientX - cx) / scale, y: (clientY - cy) / scale };
}

function setTargetFromEvent(e) {
  const p = toWorld(e.clientX, e.clientY);
  if (p) target = p;
}

el.canvas.addEventListener('pointerdown', (e) => {
  if (mode !== 'play') return;
  if (e.pointerType === 'mouse') {
    if (e.button !== 0) return;
    setTargetFromEvent(e);
  } else {
    // Touch/pen: the first finger down steers. Other fingers are ignored.
    if (activePointerId !== null && activePointerId !== e.pointerId) return;
    activePointerId = e.pointerId;
    try { el.canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    setTargetFromEvent(e);
  }
  e.preventDefault();
}, { passive: false });

el.canvas.addEventListener('pointermove', (e) => {
  if (mode !== 'play') return;
  if (e.pointerType === 'mouse') {
    setTargetFromEvent(e);
  } else if (e.pointerId === activePointerId) {
    setTargetFromEvent(e);
  }
}, { passive: true });

function releasePointer(e) {
  if (activePointerId !== null && e.pointerId === activePointerId) activePointerId = null;
}
el.canvas.addEventListener('pointerup', releasePointer);
el.canvas.addEventListener('pointercancel', releasePointer);
el.canvas.addEventListener('lostpointercapture', releasePointer);
window.addEventListener('pointerup', releasePointer);
window.addEventListener('pointercancel', releasePointer);
el.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

/* Keyboard: Space banks, Enter in the name field starts a run. */
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' || e.key === ' ') {
    if (mode === 'play') {
      e.preventDefault();
      if (!e.repeat) doBank();
    }
    return;
  }
  if (e.key === 'Enter' && e.target === el.nameInput && mode === 'menu') {
    e.preventDefault();
    el.nameInput.blur();
    startRun();
  }
}, { passive: false });

/* Audio unlock on the first touch, click or key press. */
let audioUnlocked = false;
function unlockAudio() {
  if (audioUnlocked || !audio) return;
  audioUnlocked = true;
  try { audio.unlock(); } catch (err) { /* ignore */ }
}
window.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });
window.addEventListener('keydown', unlockAudio, { capture: true });

/* Stop pinch zoom and double-tap zoom; keep menu scrolling when needed. */
document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });
document.addEventListener('touchmove', (e) => {
  if (e.touches && e.touches.length > 1) { e.preventDefault(); return; }
  if (mode === 'play') e.preventDefault();
}, { passive: false });

/* ------------------------------------------------------------------ buttons */

el.nameInput.addEventListener('input', () => {
  if (el.nameInput.value.length > 16) el.nameInput.value = el.nameInput.value.slice(0, 16);
  profileName = el.nameInput.value.trim().slice(0, 16);
  persistName();
});
el.nameInput.addEventListener('blur', () => {
  el.nameInput.value = profileName;
  persistName();
});

el.playBtn.addEventListener('click', () => { unlockAudio(); startRun(); });
el.againBtn.addEventListener('click', () => { unlockAudio(); startRun(); });
el.menuBtn.addEventListener('click', () => { showMenu(); });
el.bankBtn.addEventListener('click', (e) => { e.preventDefault(); doBank(); });
el.quitBtn.addEventListener('click', (e) => { e.preventDefault(); quitRun(); });

async function shareRun() {
  const text = lastShareText;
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
    el.shareBtn.textContent = 'Copied!';
    setTimeout(() => { el.shareBtn.textContent = 'Share run'; }, 1600);
  } else {
    showToast('Could not copy. Press and hold the text to copy it.', 3200);
  }
}
el.shareBtn.addEventListener('click', shareRun);

/* ------------------------------------------------------------------ resize + boot */

function onResize() {
  if (mode === 'play') resizeRenderer();
}
window.addEventListener('resize', onResize);
window.addEventListener('orientationchange', () => setTimeout(onResize, 150));
if (window.visualViewport) window.visualViewport.addEventListener('resize', onResize);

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

refreshMenu();
showScreen('menu');
registerServiceWorker();
requestAnimationFrame(frame);
