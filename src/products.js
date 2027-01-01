// GREED gold product catalogue (round 14).
//
// One place that maps each pack uid to its store product id and gold amount.
// The payment layer (src/payments.js) turns these rows into provider products.
// The screen (src/coin_shop.js) and index.html never hardcode a pack price or
// gold amount: they show what the active provider returns.
//
// Replace the Apple App Store and Google Play product ids with the real ids
// from App Store Connect and Play Console before release. Both stores can use
// the same id. priceCents is the USD price for the web provider when the
// payment worker is not reachable; the worker and the stores stay the price
// authority for real purchases.
export const PACK_PRODUCTS = [
  { uid: 'gold-pack-pouch', name: 'Pouch', gold: 80, bonus: 0, priceCents: 199, currency: 'USD',
    appleProductId: 'com.trippyhippie.greed.gold_pouch', googleProductId: 'com.trippyhippie.greed.gold_pouch' },
  { uid: 'gold-pack-bucket', name: 'Bucket', gold: 300, bonus: 40, priceCents: 499, currency: 'USD',
    appleProductId: 'com.trippyhippie.greed.gold_bucket', googleProductId: 'com.trippyhippie.greed.gold_bucket' },
  { uid: 'gold-pack-chest', name: 'Chest', gold: 800, bonus: 160, priceCents: 999, currency: 'USD',
    appleProductId: 'com.trippyhippie.greed.gold_chest', googleProductId: 'com.trippyhippie.greed.gold_chest' },
  { uid: 'gold-pack-trunk', name: 'Trunk', gold: 2000, bonus: 500, priceCents: 2499, currency: 'USD',
    appleProductId: 'com.trippyhippie.greed.gold_trunk', googleProductId: 'com.trippyhippie.greed.gold_trunk' },
  { uid: 'gold-pack-vault', name: 'Vault', gold: 6000, bonus: 1800, priceCents: 4999, currency: 'USD',
    appleProductId: 'com.trippyhippie.greed.gold_vault', googleProductId: 'com.trippyhippie.greed.gold_vault' },
];

export function findProduct(uid) {
  const id = typeof uid === 'string' ? uid.trim() : '';
  return PACK_PRODUCTS.find((p) => p.uid === id) || null;
}

export function packTotal(product) {
  if (!product) return 0;
  return Math.max(0, Math.floor(Number(product.gold) || 0)) + Math.max(0, Math.floor(Number(product.bonus) || 0));
}
