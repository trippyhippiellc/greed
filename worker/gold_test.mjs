// Round 14 worker tests for the gold gummy shop.
// Run from the worker folder: node gold_test.mjs
// Uses Node's built-in SQLite for D1 and a fake fetch for Stripe. No network.

import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import worker from './leaderboard.js';

const here = dirname(fileURLToPath(import.meta.url));
const schema = readFileSync(join(here, 'schema.sql'), 'utf8');

let passed = 0;
let failed = 0;

function check(name, cond, detail) {
  if (cond) {
    passed += 1;
    console.log('ok   ' + name);
  } else {
    failed += 1;
    console.log('FAIL ' + name + (detail ? ' -> ' + detail : ''));
  }
}

// Small D1 adapter over node:sqlite for the statements the worker uses.
function makeD1() {
  const db = new DatabaseSync(':memory:');
  db.exec(schema);
  return {
    db,
    prepare(sql) {
      let params = [];
      const stmt = {
        bind(...args) {
          params = args;
          return stmt;
        },
        async first() {
          const row = db.prepare(sql).get(...params);
          return row === undefined ? null : row;
        },
        async run() {
          const info = db.prepare(sql).run(...params);
          return { success: true, meta: { changes: Number(info.changes) } };
        },
        async all() {
          return { results: db.prepare(sql).all(...params) };
        },
      };
      return stmt;
    },
  };
}

// Packs in the test mirror worker/leaderboard.js: base gold, bonus, USD cents.
const PACKS = [
  { packId: 'gold-pack-pouch', gold: 80, bonus: 0, priceCents: 199, priceId: 'price_test_pouch' },
  { packId: 'gold-pack-bucket', gold: 300, bonus: 40, priceCents: 499, priceId: 'price_test_bucket' },
  { packId: 'gold-pack-chest', gold: 800, bonus: 160, priceCents: 999, priceId: 'price_test_chest' },
  { packId: 'gold-pack-trunk', gold: 2000, bonus: 500, priceCents: 2499, priceId: 'price_test_trunk' },
  { packId: 'gold-pack-vault', gold: 6000, bonus: 1800, priceCents: 4999, priceId: 'price_test_vault' },
];

const PRICE_TO_PACK = new Map(PACKS.map((p) => [p.priceId, p]));

const env = {
  DB: makeD1(),
  STRIPE_SECRET_KEY: 'sk_test_fake_secret',
  GOLD_SIGN_KEY: 'test-sign-key-0123456789',
  STRIPE_PRICE_GOLD_POUCH: 'price_test_pouch',
  STRIPE_PRICE_GOLD_BUCKET: 'price_test_bucket',
  STRIPE_PRICE_GOLD_CHEST: 'price_test_chest',
  STRIPE_PRICE_GOLD_TRUNK: 'price_test_trunk',
  STRIPE_PRICE_GOLD_VAULT: 'price_test_vault',
};

const PLAYER = 'TestPlayer0123456789abcd';
const IP = '203.0.113.';

// Fake Stripe: sessions map and call log.
const sessions = new Map();
let stripeCalls = [];
let lastCheckoutForm = null;

function paidSession(id, packId, playerId, overrides = {}) {
  const pack = PACKS.find((p) => p.packId === packId) || PACKS[0];
  const total = pack.gold + pack.bonus;
  const s = {
    id,
    object: 'checkout.session',
    status: 'complete',
    payment_status: 'paid',
    amount_total: pack.priceCents,
    currency: 'usd',
    client_reference_id: playerId,
    metadata: { packId: pack.packId, playerId, gold: String(total) },
    ...overrides,
  };
  sessions.set(id, s);
  return s;
}

globalThis.fetch = async (url, opts = {}) => {
  const u = String(url);
  stripeCalls.push({ method: (opts.method || 'GET').toUpperCase(), url: u });
  if (!u.startsWith('https://api.stripe.com/v1/')) {
    return new Response(JSON.stringify({ error: 'unexpected host' }), { status: 500 });
  }
  const auth = (opts.headers && opts.headers.Authorization) || '';
  if (auth !== 'Bearer sk_test_fake_secret') {
    return new Response(JSON.stringify({ error: { message: 'bad key' } }), { status: 401 });
  }
  const method = (opts.method || 'GET').toUpperCase();
  if (method === 'POST' && u.endsWith('/v1/checkout/sessions')) {
    lastCheckoutForm = new URLSearchParams(String(opts.body || ''));
    const price = lastCheckoutForm.get('line_items[0][price]');
    const pack = PRICE_TO_PACK.get(price);
    if (!pack) return new Response(JSON.stringify({ error: { message: 'bad price' } }), { status: 400 });
    const id = 'cs_test_created_' + pack.packId.replace('-', '_');
    paidSession(id, pack.packId, lastCheckoutForm.get('metadata[playerId]'), {
      status: 'open',
      payment_status: 'unpaid',
      url: 'https://checkout.stripe.com/c/pay/' + id,
    });
    return new Response(JSON.stringify(sessions.get(id)), { status: 200 });
  }
  if (method === 'GET' && u.includes('/v1/checkout/sessions/')) {
    const id = decodeURIComponent(u.split('/v1/checkout/sessions/')[1]);
    const s = sessions.get(id);
    if (!s) return new Response(JSON.stringify({ error: { message: 'not found' } }), { status: 404 });
    return new Response(JSON.stringify(s), { status: 200 });
  }
  return new Response(JSON.stringify({ error: { message: 'not found' } }), { status: 404 });
};

async function call(path, { method = 'GET', body, ip = IP + '1', headers = {} } = {}) {
  const h = { ...headers };
  if (ip) h['CF-Connecting-IP'] = ip;
  if (body !== undefined) h['Content-Type'] = 'application/json';
  const req = new Request('https://worker.test' + path, {
    method,
    headers: h,
    body: body === undefined ? undefined : (typeof body === 'string' ? body : JSON.stringify(body)),
  });
  const res = await worker.fetch(req, env);
  let data = null;
  try {
    data = await res.json();
  } catch (_) {
    data = null;
  }
  return { status: res.status, data, headers: res.headers };
}

// 1. Pack list shape. -------------------------------------------------------
{
  const { status, data } = await call('/gold/packs');
  check('packs: HTTP 200 and ok', status === 200 && data && data.ok === true);
  check('packs: five packs', Array.isArray(data.packs) && data.packs.length === 5);
  const shapeOk = data.packs.every((p) =>
    Object.keys(p).sort().join(',') === 'bonus,currency,gold,label,packId,priceCents' &&
    typeof p.packId === 'string' && typeof p.gold === 'number' && typeof p.bonus === 'number' &&
    typeof p.priceCents === 'number' && typeof p.currency === 'string' && typeof p.label === 'string');
  check('packs: exact fields (packId, gold, bonus, priceCents, currency, label)', shapeOk);
  check('packs: USD prices for pouch / bucket / chest / trunk / vault',
    data.packs.map((p) => [p.packId, p.gold, p.bonus, p.priceCents, p.currency].join(':')).join('|') ===
    'gold-pack-pouch:80:0:199:USD|gold-pack-bucket:300:40:499:USD|gold-pack-chest:800:160:999:USD|gold-pack-trunk:2000:500:2499:USD|gold-pack-vault:6000:1800:4999:USD');
  check('packs: no Stripe price ids leak to the client', !JSON.stringify(data).includes('price_test') && !JSON.stringify(data).includes('priceEnv'));
}

// 2. Checkout creates a Stripe session from the pack. ------------------------
{
  const ip = IP + '2';
  stripeCalls = [];
  const { status, data } = await call('/gold/checkout', {
    method: 'POST',
    ip,
    body: { packId: 'gold-pack-bucket', playerId: PLAYER, gold: 999999, amount: 1, priceCents: 1 },
  });
  check('checkout: HTTP 200 and ok', status === 200 && data && data.ok === true, JSON.stringify(data));
  check('checkout: returns Stripe URL', typeof data.url === 'string' && data.url.startsWith('https://checkout.stripe.com/'));
  check('checkout: gold, bonus and price come from the pack, not the client',
    data.gold === 300 && data.bonus === 40 && data.totalGold === 340 && data.priceCents === 499, JSON.stringify(data));
  check('checkout: called Stripe once', stripeCalls.length === 1 && stripeCalls[0].method === 'POST');
  check('checkout: sends pack price id, pack metadata and player id',
    lastCheckoutForm.get('line_items[0][price]') === 'price_test_bucket' &&
    lastCheckoutForm.get('metadata[packId]') === 'gold-pack-bucket' &&
    lastCheckoutForm.get('metadata[gold]') === '340' &&
    lastCheckoutForm.get('metadata[playerId]') === PLAYER &&
    lastCheckoutForm.get('client_reference_id') === PLAYER);
  check('checkout: success URL returns to the game with the session id placeholder',
    lastCheckoutForm.get('success_url') === 'https://trippyhippiellc.github.io/greed/?gold=success&session_id={CHECKOUT_SESSION_ID}');
  check('checkout: no client amount or gold reaches Stripe', !String(lastCheckoutForm).includes('999999'));
}

// 3. Redeem rejects an unknown pack. -----------------------------------------
{
  const ip = IP + '3';
  stripeCalls = [];
  const { status, data } = await call('/gold/redeem', {
    method: 'POST',
    ip,
    body: { packId: 'gold-999999', receipt: 'cs_test_unknown_pack', playerId: PLAYER },
  });
  check('redeem: unknown pack -> HTTP 400 unknown_pack', status === 400 && data && data.ok === false && data.error === 'unknown_pack', JSON.stringify(data));
  check('redeem: unknown pack does not call Stripe', stripeCalls.length === 0);
  const bal = await env.DB.prepare('SELECT COUNT(*) AS n FROM gold_receipts').first();
  check('redeem: unknown pack stores nothing', Number(bal.n) === 0);
}

// 4. Redeem rejects an unpaid session. ---------------------------------------
{
  const ip = IP + '4';
  const player = 'UnpaidPlayer0123456789ab';
  paidSession('cs_test_unpaid_0001', 'gold-pack-pouch', player, { status: 'open', payment_status: 'unpaid' });
  const { status, data } = await call('/gold/redeem', {
    method: 'POST',
    ip,
    body: { packId: 'gold-pack-pouch', receipt: 'cs_test_unpaid_0001', playerId: player },
  });
  check('redeem: unpaid -> HTTP 402 not_paid', status === 402 && data && data.ok === false && data.error === 'not_paid', JSON.stringify(data));
  const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM gold_receipts WHERE player_id = ?1').bind(player).first();
  check('redeem: unpaid grants no gold', Number(row.n) === 0);
  const bal = await call('/gold/balance?playerId=' + player, { ip: IP + '4b' });
  check('redeem: balance after unpaid is 0', bal.status === 200 && bal.data.gold === 0, JSON.stringify(bal.data));
}

// 5. Redeem rejects amount or pack mismatch from Stripe. ---------------------
{
  const ip = IP + '5';
  const player = 'MismatchPlayer01234567ab';
  paidSession('cs_test_amount_bad_01', 'gold-pack-pouch', player, { amount_total: 1 });
  const r1 = await call('/gold/redeem', { method: 'POST', ip, body: { packId: 'gold-pack-pouch', receipt: 'cs_test_amount_bad_01', playerId: player } });
  check('redeem: Stripe amount mismatch -> amount_mismatch', r1.status === 400 && r1.data.error === 'amount_mismatch', JSON.stringify(r1.data));
  paidSession('cs_test_pack_bad_0001', 'gold-pack-vault', player);
  const r2 = await call('/gold/redeem', { method: 'POST', ip, body: { packId: 'gold-pack-pouch', receipt: 'cs_test_pack_bad_0001', playerId: player } });
  check('redeem: Stripe pack mismatch -> pack_mismatch', r2.status === 400 && r2.data.error === 'pack_mismatch', JSON.stringify(r2.data));
  const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM gold_receipts WHERE player_id = ?1').bind(player).first();
  check('redeem: mismatches grant no gold', Number(row.n) === 0);
}

// 6. Redeem is idempotent on replay and credits base gold plus bonus. --------
{
  const ip = IP + '6';
  const player = 'ReplayPlayer0123456789ab';
  paidSession('cs_test_paid_000001', 'gold-pack-bucket', player);
  const first = await call('/gold/redeem', {
    method: 'POST',
    ip,
    body: { packId: 'gold-pack-bucket', receipt: 'cs_test_paid_000001', playerId: player, gold: 500000, amount: 1 },
  });
  check('redeem: paid bucket -> HTTP 200 ok, 340 gold (300 + 40 bonus), total 340, not duplicate',
    first.status === 200 && first.data.ok === true && first.data.gold === 340 &&
    first.data.totalGold === 340 && first.data.duplicate === false &&
    first.data.playerId === player, JSON.stringify(first.data));
  const callsAfterFirst = stripeCalls.length;

  const second = await call('/gold/redeem', {
    method: 'POST',
    ip: IP + '6b',
    body: { packId: 'gold-pack-bucket', receipt: 'cs_test_paid_000001', playerId: player },
  });
  check('redeem: replay -> same result with duplicate: true, total still 340',
    second.status === 200 && second.data.ok === true && second.data.gold === 340 &&
    second.data.totalGold === 340 && second.data.duplicate === true &&
    second.data.playerId === player, JSON.stringify(second.data));
  check('redeem: replay does not call Stripe again', stripeCalls.length === callsAfterFirst);
  const rows = await env.DB.prepare('SELECT COUNT(*) AS n FROM gold_receipts WHERE session_id = ?1').bind('cs_test_paid_000001').first();
  check('redeem: replay stores one receipt row', Number(rows.n) === 1);
  const bal = await call('/gold/balance?playerId=' + player, { ip: IP + '6c' });
  check('redeem: balance is 340 after replay', bal.status === 200 && bal.data.gold === 340, JSON.stringify(bal.data));

  // A second different session for the same player adds gold plus bonus.
  paidSession('cs_test_paid_000002', 'gold-pack-chest', player);
  const third = await call('/gold/redeem', { method: 'POST', ip, body: { packId: 'gold-pack-chest', receipt: 'cs_test_paid_000002' } });
  check('redeem: second paid session adds 960 (800 + 160 bonus) -> total 1300, player from Stripe metadata',
    third.status === 200 && third.data.gold === 960 && third.data.totalGold === 1300 &&
    third.data.duplicate === false && third.data.playerId === player, JSON.stringify(third.data));

  // A replay of the first session after another purchase still never doubles.
  const fourth = await call('/gold/redeem', { method: 'POST', ip, body: { packId: 'gold-pack-bucket', receipt: 'cs_test_paid_000001' } });
  check('redeem: old replay after a second purchase -> duplicate, total stays 1300',
    fourth.status === 200 && fourth.data.duplicate === true && fourth.data.totalGold === 1300,
    JSON.stringify(fourth.data));
}

// 7. Signed record and restore on a new device. ------------------------------
{
  const player = 'RestorePlayer0123456789ab';
  paidSession('cs_test_paid_000003', 'gold-pack-trunk', player);
  const r = await call('/gold/redeem', { method: 'POST', ip: IP + '7', body: { packId: 'gold-pack-trunk', receipt: 'cs_test_paid_000003' } });
  check('restore: redeem returns a signed record', r.status === 200 && typeof r.data.record === 'string' && r.data.record.startsWith('v1.'));
  check('restore: trunk credits 2500 gold (2000 + 500 bonus)', r.status === 200 && r.data.gold === 2500, JSON.stringify(r.data));
  const record = r.data.record;

  const byId = await call('/gold/restore', { method: 'POST', ip: IP + '7b', body: { playerId: player } });
  check('restore: by player id returns 2500 gold and one purchase',
    byId.status === 200 && byId.data.ok === true && byId.data.gold === 2500 &&
    byId.data.purchases.length === 1 && byId.data.purchases[0].packId === 'gold-pack-trunk',
    JSON.stringify(byId.data));
  const byRecord = await call('/gold/restore', { method: 'POST', ip: IP + '7c', body: { record } });
  check('restore: by signed record returns 2500 gold', byRecord.status === 200 && byRecord.data.gold === 2500, JSON.stringify(byRecord.data));
  const tampered = record.slice(0, -2) + (record.endsWith('AA') ? 'BB' : 'AA');
  const bad = await call('/gold/restore', { method: 'POST', ip: IP + '7d', body: { record: tampered } });
  check('restore: tampered record -> HTTP 400 bad_record', bad.status === 400 && bad.data.error === 'bad_record', JSON.stringify(bad.data));
  const fakeRecord = 'v1.' + Buffer.from(JSON.stringify({ v: 1, playerId: player, gold: 999999 })).toString('base64url') + '.AAAA';
  const fake = await call('/gold/restore', { method: 'POST', ip: IP + '7e', body: { record: fakeRecord } });
  check('restore: forged record -> HTTP 400 bad_record', fake.status === 400 && fake.data.error === 'bad_record', JSON.stringify(fake.data));
}

// 8. Validation on gold endpoints. -------------------------------------------
{
  const ip = IP + '8';
  const badPack = await call('/gold/checkout', { method: 'POST', ip, body: { packId: 'nope', playerId: PLAYER } });
  check('validate: checkout unknown pack -> unknown_pack', badPack.status === 400 && badPack.data.error === 'unknown_pack');
  const oldPack = await call('/gold/checkout', { method: 'POST', ip, body: { packId: 'gold-pack-legacy', playerId: PLAYER } });
  check('validate: unknown legacy pack id -> unknown_pack', oldPack.status === 400 && oldPack.data.error === 'unknown_pack');
  const badPlayer = await call('/gold/checkout', { method: 'POST', ip, body: { packId: 'gold-pack-pouch', playerId: 'short' } });
  check('validate: checkout bad player id -> bad_player', badPlayer.status === 400 && badPlayer.data.error === 'bad_player');
  const badReceipt = await call('/gold/redeem', { method: 'POST', ip, body: { packId: 'gold-pack-pouch', receipt: 'not-a-session', playerId: PLAYER } });
  check('validate: redeem bad receipt -> bad_receipt', badReceipt.status === 400 && badReceipt.data.error === 'bad_receipt');
  const missingPlayer = await call('/gold/balance', { ip, headers: {} });
  check('validate: balance without player id -> bad_player', missingPlayer.status === 400 && missingPlayer.data.error === 'bad_player');
  const badJson = await call('/gold/redeem', { method: 'POST', ip, body: '{oops' });
  check('validate: bad JSON -> bad_json', badJson.status === 400 && badJson.data.error === 'bad_json');
  const notFound = await call('/gold/nope', { ip });
  check('validate: unknown route -> 404 not_found', notFound.status === 404 && notFound.data.error === 'not_found');
  const noKeyEnv = { ...env, STRIPE_SECRET_KEY: '' };
  const noKey = await worker.fetch(new Request('https://worker.test/gold/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': ip },
    body: JSON.stringify({ packId: 'gold-pack-pouch', playerId: PLAYER }),
  }), noKeyEnv);
  const noKeyData = await noKey.json();
  check('validate: missing Stripe key -> HTTP 503 gold_not_configured', noKey.status === 503 && noKeyData.error === 'gold_not_configured', JSON.stringify(noKeyData));
}

// 9. Rate limit on gold endpoints. -------------------------------------------
{
  const ip = IP + '9';
  let last = null;
  for (let i = 0; i < 10; i += 1) {
    last = await call('/gold/checkout', { method: 'POST', ip, body: { packId: 'gold-pack-pouch', playerId: PLAYER } });
  }
  check('rate limit: 10 checkout calls in one minute are allowed', last.status === 200 && last.data.ok === true, JSON.stringify(last.data));
  const over = await call('/gold/checkout', { method: 'POST', ip, body: { packId: 'gold-pack-pouch', playerId: PLAYER } });
  check('rate limit: 11th checkout call -> HTTP 429 rate_limited with Retry-After',
    over.status === 429 && over.data.ok === false && over.data.error === 'rate_limited' &&
    Number(over.data.retryAfter) >= 1 && Number(over.headers.get('Retry-After')) >= 1,
    JSON.stringify(over.data));
  const otherIp = await call('/gold/checkout', { method: 'POST', ip: IP + '9b', body: { packId: 'gold-pack-pouch', playerId: PLAYER } });
  check('rate limit: another caller is not blocked', otherIp.status === 200 && otherIp.data.ok === true, JSON.stringify(otherIp.data));

  // Invalid calls count too, and unwired player id falls back to IP.
  const ip2 = IP + '9c';
  for (let i = 0; i < 10; i += 1) {
    await call('/gold/checkout', { method: 'POST', ip: ip2, body: { packId: 'nope', playerId: PLAYER } });
  }
  const over2 = await call('/gold/checkout', { method: 'POST', ip: ip2, body: { packId: 'gold-pack-pouch', playerId: PLAYER } });
  check('rate limit: rejected calls count toward the limit', over2.status === 429 && over2.data.error === 'rate_limited', JSON.stringify(over2.data));
}

console.log('');
console.log(`gold tests: ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
