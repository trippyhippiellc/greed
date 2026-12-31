// GREED shop screen: category tabs, item cards with live previews, buy and equip.
import { CATEGORIES, byCategory, DEFAULTS } from './cosmetics.js';
import { ACHIEVEMENTS, getWallet, isOwned, buy, equip, getEquipped } from './boards.js';
import { el, fmt, showWallet, showToast, showScreen } from './ui.js';
import { drawPreview } from './preview.js';

const TAB_LABEL = { dot: 'Dots', sweeper: 'Sweepers', coin: 'Coins', theme: 'Themes', trail: 'Trails' };

let tab = CATEGORIES[0] || 'dot';
let openedFrom = 'menu';
let hooks = { onEquipped: null, onBack: null };

function safe(fn, fallback) {
  try { return fn(); } catch (err) { return fallback; }
}

function wallet() { return Math.max(0, Number(safe(getWallet, 0)) || 0); }
function ownedNow(id) { return !!safe(() => isOwned(id), false); }

function equippedMap() {
  const eq = safe(getEquipped, null);
  const out = {};
  for (const c of CATEGORIES) out[c] = (eq && eq[c]) || DEFAULTS[c];
  return out;
}

export function initShop(options) {
  hooks = Object.assign({ onEquipped: null, onBack: null }, options || {});
  if (el.shopBack) el.shopBack.addEventListener('click', () => { if (hooks.onBack) hooks.onBack(openedFrom); });
  if (el.shopTabs) {
    el.shopTabs.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('[data-cat]') : null;
      if (!btn) return;
      const cat = btn.getAttribute('data-cat');
      if (cat && cat !== tab) { tab = cat; renderShop(); }
    });
  }
  if (el.shopGrid) {
    el.shopGrid.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
      if (!btn || btn.disabled) return;
      const card = btn.closest('[data-id]');
      const id = card && card.getAttribute('data-id');
      if (!id) return;
      const item = byCategory(tab).find((x) => x.id === id);
      if (!item) return;
      if (btn.getAttribute('data-action') === 'buy') doBuy(item);
      else if (btn.getAttribute('data-action') === 'equip') doEquip(item);
    });
  }
}

export function openShop(from) {
  openedFrom = from || 'menu';
  if (!CATEGORIES.includes(tab)) tab = CATEGORIES[0];
  renderShop();
  showScreen('shop');
}

export function closeShop() { showScreen(openedFrom); }

/* Re-read the equipped set from boards and tell the shell so the game updates at once. */
export function pushEquipped() {
  const eq = equippedMap();
  if (hooks.onEquipped) hooks.onEquipped(eq);
  return eq;
}

function doBuy(item) {
  if (item.price > wallet()) { showToast('Not enough gummies yet.'); return; }
  const res = safe(() => buy(item.id, item.price), null);
  if (res && res.ok) {
    showToast('Bought ' + item.name + '!');
    renderShop();
  } else {
    showToast(res && res.reason === 'insufficient' ? 'Not enough gummies yet.' : 'Could not buy that.');
    renderShop();
  }
}

function doEquip(item) {
  safe(() => equip(item.id), null);
  const eq = pushEquipped();
  showToast(eq[item.category] === item.id ? item.name + ' equipped!' : 'Could not equip that.');
  renderShop();
}

function achievementName(id) {
  const list = Array.isArray(ACHIEVEMENTS) ? ACHIEVEMENTS : [];
  const hit = list.find((a) => a && a.id === id);
  return hit && hit.name ? hit.name : id;
}

function renderTabs() {
  if (!el.shopTabs) return;
  el.shopTabs.textContent = '';
  for (const cat of CATEGORIES) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'shop-tab' + (cat === tab ? ' is-active' : '');
    b.setAttribute('data-cat', cat);
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', cat === tab ? 'true' : 'false');
    b.textContent = TAB_LABEL[cat] || cat;
    el.shopTabs.append(b);
  }
}

/* One shop card: preview with category chip, name, desc, price or lock line, action (Buy / Equip / badge). */
function buildCard(item, eq, have) {
  const owned = ownedNow(item.id);
  const current = eq[item.category] === item.id;
  const locked = !!item.unlockAchievement && !owned && !current;

  const card = document.createElement('article');
  card.className = 'shop-card' + (current ? ' is-equipped' : owned ? ' is-owned' : locked ? ' is-locked' : ' is-sale');
  card.setAttribute('data-id', item.id);
  card.setAttribute('data-category', item.category);

  const preview = document.createElement('div');
  preview.className = 'shop-preview';
  const canvas = document.createElement('canvas');
  canvas.className = 'preview-canvas';
  canvas.width = 128;
  canvas.height = 128;
  canvas.setAttribute('aria-hidden', 'true');
  const cat = document.createElement('span');
  cat.className = 'shop-cat';
  cat.textContent = TAB_LABEL[item.category] || item.category;
  preview.append(canvas, cat);

  const info = document.createElement('div');
  info.className = 'shop-item';
  const name = document.createElement('h3');
  name.className = 'shop-name';
  name.textContent = item.name;
  const desc = document.createElement('p');
  desc.className = 'shop-desc';
  desc.textContent = item.desc || '';
  info.append(name, desc);
  card.append(preview, info);

  const line = document.createElement('p');
  if (locked) {
    line.className = 'shop-price shop-price--locked';
    line.textContent = 'Needs: ' + achievementName(item.unlockAchievement);
  } else if (owned) {
    line.className = 'shop-price' + (item.price > 0 ? '' : ' shop-price--free');
    line.textContent = item.price > 0 ? 'Owned' : 'Free';
  } else {
    line.className = 'shop-price';
    line.textContent = fmt(item.price) + ' gummies';
  }
  card.append(line);

  const actions = document.createElement('div');
  actions.className = 'shop-actions';
  if (current) {
    const badge = document.createElement('span');
    badge.className = 'shop-state shop-equipped-badge';
    badge.textContent = 'Equipped';
    actions.append(badge);
  } else if (locked) {
    const badge = document.createElement('span');
    badge.className = 'shop-badge shop-badge--locked';
    badge.textContent = 'Locked';
    actions.append(badge);
  } else if (owned) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn shop-equip shop-equip-btn';
    btn.setAttribute('data-action', 'equip');
    btn.textContent = 'Equip';
    actions.append(btn);
  } else {
    const short = Math.max(0, Math.ceil(Number(item.price) || 0) - have);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn shop-buy shop-buy-btn';
    btn.setAttribute('data-action', 'buy');
    if (short > 0) {
      btn.disabled = true;
      btn.classList.add('shop-buy--short');
      btn.textContent = 'Need ' + fmt(short) + ' more';
      btn.setAttribute('aria-label', 'Need ' + fmt(short) + ' more gummies');
    } else {
      btn.textContent = 'Buy · ' + fmt(item.price);
    }
    actions.append(btn);
  }
  card.append(actions);
  drawPreview(canvas, item);
  return card;
}

export function renderShop() {
  if (!el.shopGrid) return;
  const eq = equippedMap();
  const have = wallet();
  showWallet(have);
  renderTabs();
  el.shopGrid.textContent = '';
  const items = byCategory(tab).slice();
  const at = items.findIndex((x) => x.id === eq[tab]);
  if (at > 0) items.unshift(items.splice(at, 1)[0]);
  for (const item of items) el.shopGrid.append(buildCard(item, eq, have));
}
