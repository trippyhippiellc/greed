# GREED

Grab coins, dodge the bars, bank the pot before the fuse runs out. One daily arena for everyone.

Live: https://trippyhippiellc.github.io/greed/

## Run it locally

No build step and no dependencies. The game uses ES modules, so serve the folder over HTTP (opening `index.html` from `file://` does not load modules):

```bash
python3 -m http.server 8080
# or: npx serve -l 8080 .
```

Then open http://localhost:8080/ in a browser. On a phone, open it from the deployed Pages link.

## Controls

- Touch: drag anywhere to steer. Tap BANK (bottom right) to bank the pot. Bank & quit (bottom left) banks the pot and ends the run.
- Desktop: move the mouse to steer. Press Space or click BANK to bank. Enter in the name field starts a run.

## Files in the shell (owner: agent 4)

- `index.html`, `app.js`: menu, play screen, end screen, input, game loop wiring. Class names match `styles.css` (agent 3).
- `manifest.webmanifest`, `sw.js`, `icons/`: installable app, offline cache, icons. `python3 icons/make_icons.py` regenerates the three PNGs with the Python standard library only.
- Offline: after the first load the service worker caches the shell and all local files. Bump `CACHE` in `sw.js` when a cached file must be replaced for every player.
- Daily board: optional. Deploy `worker/` (see `worker/README.md`) and set `window.GREED_BOARD_URL` in the small script block in `index.html`.

Game modules owned by other agents: `src/core.js`, `src/arena.js`, `src/feel.js`, `src/boards.js`, `styles.css`, `SPEC.md`.
