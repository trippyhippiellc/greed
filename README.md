# GREED

Tap to roll, grab coins, dodge the bars, bank the pot before the fuse runs out. Earn gummies and spend them on gummy looks. One daily arena for everyone.

Live: https://trippyhippiellc.github.io/greed/

## Run it locally

No build step and no dependencies. The game uses ES modules, so serve the folder over HTTP (opening `index.html` from `file://` does not load modules):

```bash
python3 -m http.server 8080
# or: npx serve -l 8080 .
```

Then open http://localhost:8080/ in a browser. To check the phone layout, open the developer tools and pick a 390 x 844 viewport.

## Menu, challenge links and share

- Menu: the title sits over the glass jar, one line of play text, then one row of flat warm buttons: Play, Shop, Achievements. The name field, gummies pill and sound switch sit in one small row under the controls. The daily board is one small line: it shows the top three names or "Daily board: off. Your best stays on this phone." when no board is set.
- Challenge link: `?beat=<score>&d=<YYYY-MM-DD>&n=<name>` shows one line on the menu, for example "Austin scored 120 in this arena. Beat it." Play starts that day. After one run the menu and Play go back to today's arena, and the share text is the normal one from `buildShareText`.
- Share: Share on the end screen uses the phone share sheet when the browser has one, with the share line and the link. Otherwise it copies the same text and link.
- End screen: score, coins, tier, gummies earned, then the Share button (the biggest button), Play again, and small Shop and Menu links.

## Controls

- Play: press Play to show the circle. The clock is stopped and the fuse is full. One line under the circle tells you what to do: tap the circle to roll, bank before the timer ends. Every later tap steers the dot toward the tap point. A tap outside the circle starts nothing and shows a hint.
- Sound: the menu has a small sound button next to the gummies pill. It turns all sounds on or off and saves the choice on this device. The button stays hidden until the audio module in `src/feel.js` has a mute function (`setMuted(muted)`, `setMute(muted)` or `toggleMute()`).
- Bank: press BANK (bottom right) or Space to bank the pot. Bank & quit (bottom left) banks the pot and ends the run.
- Desktop: a mouse click steers the dot. Enter in the name field starts a run.

## Gummies, shop and achievements

- Gummies: every finished run pays at least 1 gummy. Gummies also pay for unlocked achievements. The wallet pill shows the total on the menu, shop and achievements screens. No energy, no timers, no forced waits.
- Shop: open Shop from the menu or from the end screen. Tabs: Dots, Sweepers, Coins, Themes, Trails. The equipped item is first in each tab. Buy with gummies, then press Equip; the look changes at once. Locked items show the achievement they need instead of a Buy button. When the wallet is short, the Buy button is disabled and says how many more gummies are needed. Cosmetics change looks only.
- Achievements: open Achievements from the menu to see every badge with its status and gummy reward.
- Saves: the wallet, owned items, equipped items, name and best scores stay in localStorage on this device.

## Gold packs, payment layer and dev purchase tester (round 14)

- Gold packs: Pouch (80 gold, $1.99), Bucket (300 gold + 40 bonus, $4.99), Chest (800 gold + 160 bonus, $9.99), Trunk (2,000 gold + 500 bonus, $24.99) and Vault (6,000 gold + 1,800 bonus, $49.99). Names, store product ids and gold amounts live in `src/products.js`. Prices come from the payment layer (`src/payments.js`) or the worker, never from `index.html` or the Coin Shop screen.
- Payment providers: `src/payments.js` is one adapter with `listProducts()`, `buy(packId)` and `verifyReceipt(packId, receipt)`. Set `window.GREED_PAYMENT_PROVIDER` to `web` (default: worker + Stripe Checkout), `apple` (StoreKit stub) or `google` (Play Billing stub). You can also add `?provider=apple` or `?provider=google` to try a stub. Store modes show the price string the store returns.
- Dev purchase tester: open `https://trippyhippiellc.github.io/greed/?dev=1` on a phone. Each pack gets a Test purchase button. It opens a fake checkout sheet with Approve, Cancel and Decline. Approve credits gold through the same redeem code as a real purchase; Cancel and Decline show the real messages and credit nothing. Reset test data clears gold, gold items and the equipped look. The tester is hidden without `?dev=1`, and test purchases never call the worker or Stripe. The old dev gold switch no longer adds gold.

## Files in the shell (owner: agent 4)

- `index.html`, `app.js`: screens (menu, play, shop, achievements, end), input, game loop wiring. Class names match `styles.css` (agent 3).
- `src/shell.js`, `src/run.js`, `src/shop.js`, `src/ui.js`, `src/preview.js`: shell modules (menu, run flow, shop, UI helpers, shop previews).
- `src/coin_shop.js`, `src/payments.js`, `src/products.js`, `src/dev_tester.js`: Coin Shop, gold payment adapter (web / apple / google), pack store product ids and gold amounts, and the `?dev=1` purchase tester.
- `shell.css`: small shell-only layout fixes on top of `styles.css`.
- `manifest.webmanifest`, `sw.js`, `icons/`: installable app, offline cache, icons. `python3 icons/make_icons.py` regenerates the three PNGs with the Python standard library only.
- Offline: after the first load the service worker caches the shell and all local files. Bump `CACHE` in `sw.js` when a cached file must be replaced for every player.
- Daily board: optional. Deploy `worker/` (see `worker/README.md`) and set `window.GREED_BOARD_URL` in the small script block in `index.html`.

Game modules owned by other agents: `src/core.js`, `src/arena.js`, `src/feel.js`, `src/boards.js`, `src/cosmetics.js`, `styles.css`, `SPEC.md`.
