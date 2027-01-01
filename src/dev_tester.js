// GREED dev purchase tester (round 14).
//
// Shown only when the page URL has ?dev=1. It never calls the worker or Stripe:
// Approve runs the same redeem + credit path with a local test receipt, and
// Cancel / Decline only show the real purchase messages.
import { fmt } from './ui.js';

const NOTE = 'Test mode. No money moves.';

export function createDevTester(hooks) {
  const api = hooks || {};
  let hostEl = null;
  let sheet = null;
  let openPack = null;
  let lastFocus = null;
  let nameEl = null;
  let goldEl = null;
  let priceEl = null;

  function packGold(pack) {
    return Math.max(0, Math.floor(Number(pack && pack.gold) || 0)) + Math.max(0, Math.floor(Number(pack && pack.bonus) || 0));
  }

  function buildSheet() {
    if (sheet) return sheet;
    const wrap = document.createElement('div');
    wrap.id = 'test-checkout';
    wrap.className = 'test-sheet';
    wrap.hidden = true;

    const backdrop = document.createElement('div');
    backdrop.className = 'test-sheet-backdrop';
    backdrop.setAttribute('data-test-close', '');

    const card = document.createElement('div');
    card.className = 'test-sheet-card';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-labelledby', 'test-sheet-title');
    card.setAttribute('aria-describedby', 'test-sheet-note');

    const kicker = document.createElement('p');
    kicker.className = 'test-sheet-kicker';
    kicker.textContent = 'Dev test checkout';

    const title = document.createElement('h2');
    title.id = 'test-sheet-title';
    title.className = 'test-sheet-title';
    title.textContent = 'Test purchase';

    const packBox = document.createElement('div');
    packBox.className = 'test-sheet-pack';
    nameEl = document.createElement('span');
    nameEl.className = 'test-sheet-name';
    goldEl = document.createElement('span');
    goldEl.className = 'test-sheet-gold';
    priceEl = document.createElement('span');
    priceEl.className = 'test-sheet-price';
    packBox.append(nameEl, goldEl, priceEl);

    const note = document.createElement('p');
    note.id = 'test-sheet-note';
    note.className = 'test-sheet-note';
    note.textContent = NOTE;

    const actions = document.createElement('div');
    actions.className = 'test-sheet-actions';
    for (const row of [
      ['approve', 'Approve', 'test-sheet-approve'],
      ['cancel', 'Cancel', 'test-sheet-cancel'],
      ['decline', 'Decline', 'test-sheet-decline'],
    ]) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'test-sheet-btn ' + row[2];
      btn.setAttribute('data-test-action', row[0]);
      btn.textContent = row[1];
      actions.append(btn);
    }

    card.append(kicker, title, packBox, note, actions);
    wrap.append(backdrop, card);
    wrap.addEventListener('click', (e) => {
      const target = e.target && typeof e.target.closest === 'function' ? e.target : null;
      if (!target) return;
      const action = target.closest('[data-test-action]');
      if (action) {
        const kind = action.getAttribute('data-test-action');
        if (kind === 'approve') approve();
        else if (kind === 'cancel') cancel();
        else if (kind === 'decline') decline();
        return;
      }
      if (target.closest('[data-test-close]')) cancel();
    });
    document.addEventListener('keydown', (e) => {
      if (!sheet || sheet.hidden) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        cancel();
      }
    });
    document.body.append(wrap);
    sheet = wrap;
    return sheet;
  }

  function openSheet(pack) {
    if (!pack) return;
    buildSheet();
    openPack = pack;
    lastFocus = document.activeElement || null;
    nameEl.textContent = pack.name;
    goldEl.textContent = fmt(packGold(pack)) + ' Gold Gummies';
    priceEl.textContent = pack.price;
    sheet.hidden = false;
    const first = sheet.querySelector('[data-test-action="approve"]');
    if (first && typeof first.focus === 'function') {
      try { first.focus(); } catch (err) { /* ignore */ }
    }
  }

  function finish(run) {
    if (!sheet || sheet.hidden) return;
    const pack = openPack;
    openPack = null;
    sheet.hidden = true;
    if (lastFocus && typeof lastFocus.focus === 'function' && document.body.contains(lastFocus)) {
      try { lastFocus.focus(); } catch (err) { /* ignore */ }
    }
    lastFocus = null;
    if (pack && typeof run === 'function') {
      try { run(pack); } catch (err) { /* ignore */ }
    }
  }

  function cancel() {
    finish((pack) => { if (api.onCancel) api.onCancel(pack); });
  }

  function decline() {
    finish((pack) => { if (api.onDecline) api.onDecline(pack); });
  }

  function approve() {
    const pack = openPack;
    if (!pack || !sheet || sheet.hidden) return;
    // Close first so the coin shop message and toast are visible right away.
    finish(null);
    if (!api.onApprove) return;
    Promise.resolve(api.onApprove(pack)).catch(() => {
      if (api.onDecline) api.onDecline(pack);
    });
  }

  function mount(host) {
    if (!host) return;
    if (hostEl === host) return;
    hostEl = host;
    host.textContent = '';
    host.hidden = false;
    const label = document.createElement('span');
    label.className = 'coin-dev-label';
    label.textContent = 'Dev only (?dev=1). Not shown in normal play.';
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'coin-dev-btn coin-reset-test';
    reset.setAttribute('data-test-reset', '');
    reset.textContent = 'Reset test data';
    reset.addEventListener('click', () => {
      if (api.onReset) api.onReset();
    });
    host.append(label, reset);
  }

  function attach(side, pack) {
    if (!side || !pack) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'coin-test-buy';
    btn.setAttribute('data-test-buy', pack.id);
    btn.textContent = 'Test purchase';
    btn.setAttribute('aria-label', 'Test purchase ' + pack.name);
    btn.addEventListener('click', () => openSheet(pack));
    side.append(btn);
  }

  function closeSheet() {
    if (!sheet || sheet.hidden) return;
    openPack = null;
    sheet.hidden = true;
  }

  return { mount, attach, openSheet, closeSheet };
}
