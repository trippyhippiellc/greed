// GREED payment layer (round 14).
//
// One small adapter for buying Gold Gummies. The provider setting picks the
// payment backend:
//   web    - the existing Cloudflare worker + Stripe Checkout (default)
//   apple  - StoreKit stub
//   google - Google Play Billing stub
//
// Set window.GREED_PAYMENT_PROVIDER = 'apple' | 'google' before the modules
// load, or open the game with ?provider=apple / ?provider=google to try a stub.
//
// Every provider has the same three calls:
//   listProducts() -> Promise<[{ id, name, price, gold, bonus }]>
//   buy(packId) -> Promise<{ ok, status, url?, receipt?, reason? }>
//   verifyReceipt(packId, receipt) -> Promise<{ ok, status, gold?, duplicate?, reason? }>
//
// The UI (src/coin_shop.js) never formats a price and never stores a pack's
// gold amount. It shows whatever the active provider returns.
import { goldPacks, goldCheckout, goldRedeem } from './boards.js';
import { PACK_PRODUCTS, findProduct, packTotal } from './products.js';

const PROVIDERS = ['web', 'apple', 'google'];
let providerOverride = '';

function workerUrl() {
  try {
    const raw = window.GREED_BOARD_URL;
    return typeof raw === 'string' ? raw.trim().replace(/\/+$/, '') : '';
  } catch (err) {
    return '';
  }
}

function readProviderName() {
  if (providerOverride) return providerOverride;
  let fromQuery = '';
  try { fromQuery = new URLSearchParams(location.search).get('provider') || ''; } catch (err) { fromQuery = ''; }
  let fromWindow = '';
  try {
    fromWindow = typeof window !== 'undefined' && window.GREED_PAYMENT_PROVIDER ? String(window.GREED_PAYMENT_PROVIDER) : '';
  } catch (err) { fromWindow = ''; }
  const raw = String(fromQuery || fromWindow || '').trim().toLowerCase();
  return PROVIDERS.indexOf(raw) >= 0 ? raw : 'web';
}

export function getProvider() {
  return readProviderName();
}

export function setProvider(name) {
  const raw = String(name || '').trim().toLowerCase();
  providerOverride = PROVIDERS.indexOf(raw) >= 0 ? raw : '';
  return readProviderName();
}

export function formatPrice(priceCents, currency) {
  const cents = Math.max(0, Math.floor(Number(priceCents) || 0));
  const cur = String(currency || 'USD').toUpperCase();
  const sym = cur === 'USD' ? '$' : cur === 'EUR' ? '\u20ac' : cur === 'GBP' ? '\u00a3' : cur + ' ';
  return sym + (cents / 100).toFixed(2);
}

function localWebProducts() {
  return PACK_PRODUCTS.map((p) => ({
    id: p.uid,
    name: p.name,
    price: formatPrice(p.priceCents, p.currency),
    gold: p.gold,
    bonus: p.bonus,
  }));
}

// Web: the existing worker + Stripe Checkout flow. When the worker is not set
// up, the packs still show with the catalogue USD prices and Buy stays off.
const webProvider = {
  name: 'web',
  canBuy() {
    return !!workerUrl();
  },
  async listProducts() {
    const local = localWebProducts();
    if (!workerUrl()) return local;
    let res = null;
    try { res = await goldPacks(); } catch (err) { res = null; }
    if (!res || res.ok !== true || !Array.isArray(res.packs) || !res.packs.length) return local;
    const byId = new Map(res.packs.map((p) => [p.packId, p]));
    const out = [];
    for (const p of PACK_PRODUCTS) {
      const row = byId.get(p.uid);
      if (!row) continue;
      out.push({
        id: p.uid,
        name: p.name,
        price: formatPrice(row.priceCents, row.currency),
        gold: p.gold,
        bonus: p.bonus,
      });
    }
    return out.length ? out : local;
  },
  async buy(packId) {
    const product = findProduct(packId);
    if (!product) return { ok: false, status: 'declined', reason: 'unknown_pack' };
    if (!workerUrl()) return { ok: false, status: 'unavailable', reason: 'not_open' };
    let res = null;
    try { res = await goldCheckout(product.uid); } catch (err) { res = null; }
    if (res && res.ok === true && typeof res.url === 'string' && res.url) {
      return { ok: true, status: 'redirect', url: res.url, packId: product.uid };
    }
    return { ok: false, status: 'error', reason: res && typeof res.error === 'string' ? res.error : 'offline' };
  },
  async verifyReceipt(packId, receipt) {
    const product = findProduct(packId);
    if (!product) return { ok: false, status: 'declined', reason: 'unknown_pack' };
    let res = null;
    try { res = await goldRedeem(product.uid, receipt); } catch (err) { res = null; }
    if (!res || res.offline) return { ok: false, status: 'offline', reason: 'offline' };
    if (res.ok !== true) {
      return { ok: false, status: 'declined', reason: typeof res.error === 'string' ? res.error : 'rejected' };
    }
    const gold = Math.max(0, Math.floor(Number(res.gold) || 0));
    const totalGold = Math.max(0, Math.floor(Number(res.totalGold) || 0));
    return { ok: true, status: 'approved', gold, totalGold, duplicate: res.duplicate === true };
  },
};

// Apple / Google stubs. A native wrapper can set window.GREED_APPLE_STORE
// (StoreKit) or window.GREED_GOOGLE_PLAY (Play Billing) with:
//   getPrice(storeProductId) -> localized price string (for example "$1.99")
//   buy(storeProductId) -> { ok, receipt } | { cancelled: true } | { ok: false }
//   verifyReceipt(storeProductId, receipt) -> { ok: true } | { ok: false }
// Without a bridge, listProducts shows the store price string placeholder and
// buy / verifyReceipt return unavailable, so normal play is never broken.
function makeStoreProvider(name) {
  const bridge = () => {
    try {
      if (typeof window === 'undefined') return null;
      if (name === 'apple') return window.GREED_APPLE_STORE || window.StoreKit || null;
      return window.GREED_GOOGLE_PLAY || window.PlayBilling || null;
    } catch (err) {
      return null;
    }
  };
  const storeId = (p) => (name === 'apple' ? p.appleProductId : p.googleProductId);
  const storePrice = (p) => {
    const b = bridge();
    if (!b) return '';
    try {
      if (typeof b.getPrice === 'function') return String(b.getPrice(storeId(p)) || '');
      if (typeof b.getProduct === 'function') {
        const item = b.getProduct(storeId(p));
        return item && item.price != null ? String(item.price) : '';
      }
    } catch (err) { /* fall through to the stub price */ }
    return '';
  };
  return {
    name,
    canBuy() {
      const b = bridge();
      return !!(b && typeof b.buy === 'function');
    },
    async listProducts() {
      return PACK_PRODUCTS.map((p) => ({
        id: p.uid,
        name: p.name,
        // Store modes use the store's own price string. The stub uses the
        // catalogue USD string until the native bridge returns a localized price.
        price: storePrice(p) || formatPrice(p.priceCents, p.currency),
        gold: p.gold,
        bonus: p.bonus,
        storeId: storeId(p),
      }));
    },
    async buy(packId) {
      const product = findProduct(packId);
      if (!product) return { ok: false, status: 'declined', reason: 'unknown_pack' };
      const b = bridge();
      if (!b || typeof b.buy !== 'function') {
        return { ok: false, status: 'unavailable', reason: 'store_unavailable', provider: name };
      }
      try {
        const res = await b.buy(storeId(product));
        if (res && res.ok) {
          return { ok: true, status: 'approved', receipt: String(res.receipt || res.transactionId || '') };
        }
        if (res && res.cancelled) return { ok: false, status: 'cancelled', reason: 'cancelled' };
        return { ok: false, status: 'declined', reason: (res && res.reason) || 'declined' };
      } catch (err) {
        return { ok: false, status: 'declined', reason: 'store_error' };
      }
    },
    async verifyReceipt(packId, receipt) {
      const product = findProduct(packId);
      if (!product) return { ok: false, status: 'declined', reason: 'unknown_pack' };
      const b = bridge();
      if (!b || typeof b.verifyReceipt !== 'function') {
        return { ok: false, status: 'unavailable', reason: 'store_unavailable', provider: name };
      }
      try {
        const res = await b.verifyReceipt(storeId(product), receipt);
        if (res && res.ok) return { ok: true, status: 'approved', gold: packTotal(product), duplicate: false };
        return { ok: false, status: 'declined', reason: (res && res.reason) || 'rejected' };
      } catch (err) {
        return { ok: false, status: 'declined', reason: 'store_error' };
      }
    },
  };
}

const providers = {
  web: webProvider,
  apple: makeStoreProvider('apple'),
  google: makeStoreProvider('google'),
};

export const payments = {
  get provider() {
    return readProviderName();
  },
  canBuy() {
    return providers[readProviderName()].canBuy();
  },
  listProducts() {
    return providers[readProviderName()].listProducts();
  },
  buy(packId) {
    return providers[readProviderName()].buy(packId);
  },
  verifyReceipt(packId, receipt) {
    return providers[readProviderName()].verifyReceipt(packId, receipt);
  },
  // Dev purchase tester only (?dev=1). Local approve: never calls the worker,
  // Stripe or a store. The gold amount still comes from the product catalogue.
  verifyTestReceipt(packId) {
    const product = findProduct(packId);
    if (!product) return Promise.resolve({ ok: false, status: 'declined', reason: 'unknown_pack' });
    return Promise.resolve({ ok: true, status: 'approved', gold: packTotal(product), duplicate: false, test: true });
  },
};
