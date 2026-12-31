// GREED run flow: ready, tap-to-roll, HUD, bank, end of run.
import { createRun, summarize, ARENA_R } from './core.js';
import { makeArena } from './arena.js';
import { createRenderer, createAudio } from './feel.js';
import {
  getName, getBest, setBest, buildShareText, submitScore, getWallet, settleRun,
} from './boards.js';
import {
  el, showToast, screenName, showScreen, showWallet, fillEndScreen, showEndWallet, flushPendingRewards,
} from './ui.js';

let renderer = null;
let audio = null;
try {
  renderer = createRenderer(el.canvas);
  audio = createAudio();
} catch (err) {
  console.error('GREED: renderer/audio failed to start', err);
}

let run = null;
let day = '';
let ending = false;
let lastFrame = 0;
let hudCache = { score: null, pot: null, tier: null };
let audioReady = false;
let lastShareText = '';
let lastBankAt = -1e9;
let endSeq = 0;
const END_PAUSE_MS = 250;
let endTimer = 0;

export function refreshWallet() {
  let n = 0;
  try { n = Math.max(0, Number(getWallet()) || 0); } catch (err) { n = 0; }
  showWallet(n);
  return n;
}

export function shareText() { return lastShareText; }

export function resizeRenderer() {
  if (!renderer) return;
  try { renderer.resize(); } catch (err) { console.error('GREED: resize failed', err); }
}

export function applyEquipped(eq) {
  if (!renderer) return;
  const fn = renderer.setCosmetics || renderer.skins || null;
  if (typeof fn === 'function') {
    try { fn.call(renderer, eq); } catch (err) { console.warn('GREED: cosmetics call failed', err); }
  }
}

export function stopRun() { cancelEndHold(); run = null; }

/* Leave a ready run back to the menu. */
export const runHooks = { onLeave: null };

function setReadyOverlay(on) {
  if (!el.readyOverlay) return;
  const hide = !on;
  if (el.readyOverlay.hidden !== hide) el.readyOverlay.hidden = hide;
}

export function startRun(runDay) {
  day = runDay;
  let arenaObj;
  try {
    arenaObj = makeArena(day);
    run = createRun({ arena: arenaObj, seed: day });
  } catch (err) {
    console.error('GREED: could not start run', err);
    run = null;
    return;
  }
  ending = false;
  cancelEndHold();
  lastFrame = 0;
  lastBankAt = -1e9;
  hudCache = { score: null, pot: null, tier: null };
  showScreen('play');
  resizeRenderer();
  const st = run.state;
  setReadyOverlay(st.status === 'ready');
  updateHud(st);
  if (renderer) {
    try { renderer.draw(st, 0, []); } catch (err) { console.error(err); }
  }
}

function updateHud(state) {
  if (!state) return;
  if (hudCache.score !== state.score && el.hudScore) {
    hudCache.score = state.score;
    el.hudScore.textContent = String(Math.round(Number(state.score) || 0));
  }
  if (hudCache.pot !== state.pot && el.hudPot) {
    hudCache.pot = state.pot;
    const potText = String(Math.round(Number(state.pot) || 0));
    el.hudPot.textContent = potText;
    if (el.bankPot) el.bankPot.textContent = potText;
  }
  if (hudCache.tier !== state.tier && el.hudTier) {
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

export function doBank() {
  if (screenName() !== 'play' || !run) return;
  if (run.state.status !== 'playing') return;
  // Fast double tap on BANK counts once.
  if (performance.now() - lastBankAt < 400) return;
  let accepted = false;
  try { accepted = run.bank(); } catch (err) { console.error(err); return; }
  if (!accepted) return;
  lastBankAt = performance.now();
  let events = [];
  try { events = run.takeEvents() || []; } catch (err) { events = []; }
  playEvents(events);
  if (renderer) {
    try { renderer.draw(run.state, 0, events); } catch (err) { /* ignore */ }
  }
  updateHud(run.state);
  if (run.state.status === 'over') endRun();
}

/* Bank & quit: ready leaves; playing banks and ends. */
export function quitRun() {
  if (screenName() !== 'play' || !run) return;
  const st = run.state;
  if (st.status === 'ready') {
    stopRunForLeave();
    return;
  }
  if (st.status !== 'playing') return;
  let events = [];
  try {
    if (st.pot > 0) run.bank();
    events = run.takeEvents() || [];
  } catch (err) { console.error(err); }
  playEvents(events);
  if (renderer) {
    try { renderer.draw(run.state, 0, events); } catch (err) { /* ignore */ }
  }
  updateHud(run.state);
  endRun();
}

function stopRunForLeave() {
  run = null;
  if (runHooks.onLeave) runHooks.onLeave(); else showScreen('menu');
}

function cancelEndHold() {
  if (endTimer) { clearTimeout(endTimer); endTimer = 0; }
}

/* Hit/fuse-out: hold the arena 250 ms so shake and flash land. */
function holdEnd() {
  if (ending || endTimer) return;
  const finished = run;
  endTimer = setTimeout(() => {
    endTimer = 0;
    if (run === finished && screenName() === 'play') endRun();
  }, END_PAUSE_MS);
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = lastFrame ? Math.min(Math.max((now - lastFrame) / 1000, 0), 0.05) : 0;
  lastFrame = now;
  if (screenName() !== 'play' || !run) return;
  const st = run.state;
  if (st.status !== 'over') {
    try {
      run.update(dt, null);
    } catch (err) { console.error('GREED: update failed', err); }
  }
  let events = [];
  try { events = run.takeEvents() || []; } catch (err) { events = []; }
  if (events.length) playEvents(events);
  if (renderer) {
    try { renderer.draw(run.state, dt, events); } catch (err) { console.error('GREED: draw failed', err); }
  }
  const after = run.state;
  updateHud(after);
  setReadyOverlay(after.status === 'ready');
  if (after.status === 'over') holdEnd();
}

async function endRun() {
  if (ending || !run) return;
  ending = true;
  const finished = run;
  const runDay = day;

  let summary;
  try {
    summary = summarize(finished, runDay);
  } catch (err) {
    console.error('GREED: summarize failed', err);
    const st = finished.state || {};
    summary = { day: runDay, seed: runDay, score: st.score || 0, tier: st.tier || 0, banks: st.banks || 0,
      coins: st.coinsCollected || 0, bounces: st.bounces || 0, maxCoinStreak: st.maxCoinStreak || 0,
      reason: st.endReason || 'bankquit', durationMs: Math.round((st.timeSec || 0) * 1000) };
  }
  const sumDay = summary.day || runDay;
  const score = Number(summary.score) || 0;
  const reason = summary.reason || 'fuse';

  let prevBest = 0;
  try { prevBest = Number(getBest(sumDay)) || 0; } catch (err) { prevBest = 0; }
  if (score > prevBest) { try { setBest(sumDay, score); } catch (err) { /* ignore */ } }
  const isNewBest = score > prevBest;

  /* One settle call: gummies, new achievements, rewards. */
  let settled = null;
  try {
    settled = settleRun(summary);
  } catch (err) { console.error('GREED: settle failed', err); }
  const earned = Math.max(0, Number(settled && settled.earnedGummies) || 0);
  const rawFresh = settled && Array.isArray(settled.newAchievements) ? settled.newAchievements : [];
  const fresh = [];
  for (const a of rawFresh) {
    if (a) fresh.push({ achievement: a, reward: Math.max(0, Number(a.reward) || 0) });
  }

  const wallet = refreshWallet();
  let shareName = 'Player';
  try { shareName = (getName() || '').trim().slice(0, 16) || 'Player'; } catch (err) { shareName = 'Player'; }
  let share = '';
  try { share = buildShareText(summary, shareName) || ''; } catch (err) { share = ''; }
  lastShareText = share;

  fillEndScreen({
    day: sumDay, reason, score, tier: summary.tier ?? 0, banks: summary.banks ?? 0,
    coins: summary.coins ?? 0, durationMs: summary.durationMs || 0,
    isNewBest, earned, wallet, fresh, shareText: share,
  });

  let submitted = null;
  try {
    submitted = submitScore({
      day: sumDay, seed: summary.seed || sumDay, name: shareName, score,
      tier: summary.tier || 0, banks: summary.banks || 0, coins: summary.coins || 0,
      reason, durationMs: summary.durationMs || 0,
    });
  } catch (err) { submitted = null; }

  run = null;
  ending = false;
  const mySeq = ++endSeq;
  showScreen('end');
  if (runHooks.onEnd) { try { runHooks.onEnd({ day: sumDay }); } catch (err) { /* ignore */ } }

  /* Board reply can unlock Top 100 later: toast it, then clear it. */
  if (submitted && submitted.then) {
    submitted.then(() => {
      if (screenName() !== 'end' || endSeq !== mySeq) return;
      if (flushPendingRewards()) showEndWallet(refreshWallet());
    }, () => {});
  }
}

function toWorld(clientX, clientY) {
  if (renderer && typeof renderer.screenToWorld === 'function') {
    try {
      const p = renderer.screenToWorld(clientX, clientY);
      if (p && Number.isFinite(p.x) && Number.isFinite(p.y)) return { x: p.x, y: p.y };
    } catch (err) { /* fall through */ }
  }
  const r = el.canvas.getBoundingClientRect();
  const s = Math.min(r.width || innerWidth || 1, r.height || innerHeight || 1) / (2 * ARENA_R);
  return { x: (clientX - r.left - r.width / 2) / s, y: (clientY - r.top - r.height / 2) / s };
}

function steer(x, y) {
  if (!run) return;
  try {
    if (typeof run.steer === 'function') run.steer(x, y);
    else if (typeof run.setPointer === 'function') run.setPointer(x, y);
  } catch (err) { console.error('GREED: steer failed', err); }
}

/* Tap sets the roll direction. First tap starts the run. */
function onTap(e) {
  if (screenName() !== 'play' || !run) return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  const st = run.state;
  if (st.status === 'over') return;
  const p = toWorld(e.clientX, e.clientY);
  if (!p) return;
  if (st.status === 'ready') {
    if (Math.hypot(p.x, p.y) > ARENA_R) { showToast('Tap inside the circle to roll.'); return; }
    steer(p.x, p.y);
    setReadyOverlay(false);
  } else {
    steer(p.x, p.y);
  }
  unlockAudio();
  e.preventDefault();
}

el.canvas.addEventListener('pointerdown', onTap, { passive: false });
el.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' || e.key === ' ') {
    if (screenName() === 'play') {
      e.preventDefault();
      if (!e.repeat) doBank();
    }
  }
}, { passive: false });

/* ------------------------------------------------------------------ sound switch */

/* Agent 3's audio module can expose a mute function. The menu button stays
   hidden until one exists. Common names are accepted so the shell does not
   need a change when feel.js adds it. */
const SOUND_KEY = 'greed-sound-muted';
const SOUND_SET = ['setMuted', 'setMute', 'setSoundMuted', 'mute'];
const SOUND_FLIP = ['toggleMute', 'toggleMuted', 'toggleSound'];
let soundMuted = false;
let soundSent = false;
try { soundMuted = window.localStorage.getItem(SOUND_KEY) === '1'; } catch (err) { soundMuted = false; }

function soundApi() {
  if (!audio) return null;
  for (const key of SOUND_SET) {
    const fn = audio[key];
    if (typeof fn === 'function' && fn.length > 0) return { set: true, fn };
  }
  for (const key of SOUND_FLIP) {
    const fn = audio[key];
    if (typeof fn === 'function') return { set: false, fn };
  }
  return null;
}

function sendSound(muted) {
  const api = soundApi();
  if (!api) return false;
  if (!api.set && muted === soundSent) return true;
  try {
    if (api.set) api.fn.call(audio, muted);
    else api.fn.call(audio);
    soundSent = muted;
    return true;
  } catch (err) { return false; }
}

export function hasSoundMute() { return !!soundApi(); }
export function isSoundMuted() { return soundMuted; }

export function setSoundMuted(muted) {
  soundMuted = !!muted;
  try { window.localStorage.setItem(SOUND_KEY, soundMuted ? '1' : '0'); } catch (err) { /* ignore */ }
  return sendSound(soundMuted);
}

export function unlockAudio() {
  if (audioReady || !audio) return;
  audioReady = true;
  try { audio.unlock(); } catch (err) { /* ignore */ }
  if (soundMuted) sendSound(true);
}
window.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });
window.addEventListener('keydown', unlockAudio, { capture: true });

document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });
document.addEventListener('touchmove', (e) => {
  if (e.touches && e.touches.length > 1) { e.preventDefault(); return; }
  if (screenName() === 'play') e.preventDefault();
}, { passive: false });

export function startLoop() { requestAnimationFrame(frame); }

window.addEventListener('resize', () => { if (screenName() === 'play') resizeRenderer(); });
window.addEventListener('orientationchange', () => setTimeout(() => { if (screenName() === 'play') resizeRenderer(); }, 150));
if (window.visualViewport) window.visualViewport.addEventListener('resize', () => { if (screenName() === 'play') resizeRenderer(); });
