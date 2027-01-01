/*R14F00*/

/*R14F01*/

/*R14F02*/

/*R14F03*/

/*R14F04*/

/*R14F05*/

/*R14F06*/

/*R14F07*/

/*R14F08*/

/*R14F09*/

/*R14F10*/

  c.fillStyle = g; c.fillRect(0, 0, W * 0.12, H);
  g = c.createLinearGradient(W, 0, W * 0.88, 0);
  g.addColorStop(0, 'rgba(6,3,1,0.32)'); g.addColorStop(1, 'rgba(6,3,1,0)');
  c.fillStyle = g; c.fillRect(W * 0.88, 0, W * 0.12, H);
  // warm pool of candle light on the planks around the holder + wide soft falloff
  const cwx = CX + CANDLE.x * SC, cwy = CY + (CANDLE.y - 1.5) * SC, cr = Math.max(64, RR * 0.46);
  g = c.createRadialGradient(cwx, cwy, 0, cwx, cwy, cr * 2.1);
  g.addColorStop(0, rgba(P.glow, 0.24 * (0.55 + P.lampA))); g.addColorStop(0.4, rgba(P.glow, 0.085 * (0.55 + P.lampA))); g.addColorStop(1, rgba(P.glow, 0));
  c.fillStyle = g; c.beginPath(); c.arc(cwx, cwy, cr * 2.1, 0, TAU); c.fill();
  g = c.createRadialGradient(cwx, cwy, 0, cwx, cwy, cr);
  g.addColorStop(0, rgba(mixc(P.glow, [255, 226, 170], 0.35), 0.5 * (0.55 + P.lampA)));
  g.addColorStop(0.3, rgba(P.glow, 0.38 * (0.55 + P.lampA)));
  g.addColorStop(0.62, rgba(P.glow, 0.15 * (0.55 + P.lampA)));
  g.addColorStop(1, rgba(P.glow, 0));
  c.fillStyle = g; c.beginPath(); c.arc(cwx, cwy, cr, 0, TAU); c.fill();
  g = c.createRadialGradient(cwx, cwy - 6 * SC, 0, cwx, cwy - 6 * SC, cr * 0.46);
  g.addColorStop(0, rgba(mixc(P.glow, [255, 240, 200], 0.5), 0.5 * (0.55 + P.lampA)));
  g.addColorStop(1, rgba(P.glow, 0));
  c.fillStyle = g; c.beginPath(); c.arc(cwx, cwy - 6 * SC, cr * 0.46, 0, TAU); c.fill();
  // coin tray shadows on the planks: soft cast shadow lower-right + tight contact shade
  const TR = 106.6 * SC;
  c.save(); c.translate(CX + 8.5 * SC, CY + 11.0 * SC);
  g = c.createRadialGradient(0, 0, TR - 2.0 * SC, 0, 0, TR + 6.5 * SC);
  g.addColorStop(0, 'rgba(5,3,1,0.68)'); g.addColorStop(0.5, 'rgba(5,3,1,0.6)'); g.addColorStop(0.74, 'rgba(5,3,1,0.42)'); g.addColorStop(0.9, 'rgba(5,3,1,0.16)'); g.addColorStop(1, 'rgba(5,3,1,0)');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, TR + 6.5 * SC, 0, TAU); c.fill(); c.restore();
  c.save(); c.translate(CX + 0.7 * SC, CY + 1.0 * SC);
  g = c.createRadialGradient(0, 0, TR - 0.8 * SC, 0, 0, TR + 3.2 * SC);
  g.addColorStop(0, 'rgba(5,3,1,0.66)'); g.addColorStop(0.5, 'rgba(5,3,1,0.52)'); g.addColorStop(0.82, 'rgba(5,3,1,0.2)'); g.addColorStop(1, 'rgba(5,3,1,0)');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, TR + 3.2 * SC, 0, TAU); c.fill(); c.restore();
  // fine grain over the whole table
  grainOverlay(c, 0, 0, W, H, 0.75);
}
// ---------------------------------------------------------------- renderer (round 14)

export function createRenderer(canvas) {
  if (!canvas || typeof canvas.getContext !== 'function') throw new Error('createRenderer(canvas): canvas required');
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('createRenderer(canvas): no 2d context');
  try { canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none'; } catch (err) { /* ignore */ }

  // ------------------------------------------------------------ live state
  const eq = { dot: DEFAULTS.dot, sweeper: DEFAULTS.sweeper, coin: DEFAULTS.coin, theme: DEFAULTS.theme, trail: DEFAULTS.trail };
  let themeP = themePalette(eq.theme);
  let dotLook = { kind: 0, m: DOT_DEFAULT.m, l: DOT_DEFAULT.l, d: DOT_DEFAULT.d, g: DOT_DEFAULT.g, chew: DOT_DEFAULT.chew, gloss: DOT_DEFAULT.gloss, grain: DOT_DEFAULT.grain, flag: 0 };
  let sweeperLook = { kind: 0, mat: 0, m: [110, 110, 110], l: [210, 210, 210], d: [40, 40, 40], gloss: 0.8 };
  let coinLook = { kind: 0, m: COIN_DEFAULT.m, l: COIN_DEFAULT.l, d: COIN_DEFAULT.d, glow: COIN_DEFAULT.g };
  let trailLook = { mode: 0, m: TRAIL_DEFAULT.m, l: TRAIL_DEFAULT.l, g: TRAIL_DEFAULT.g };
  let accent = themeP.accent, accentStrong = themeP.accentStrong, accentGlow = null, dotGlow = null, coinGlow = null;
  const spr = { floor: null, tray: null, candle: null, halo: null, coin: null, gummy: null, rainbows: null, ember: null, dotSc: 1, ppu: 2 };

  let B = null, tableCv = null, lastTier = -1, clock = 0, lastTime = 0, lastStatus = '', begun = false;
  // timers
  let shakeMag = 0, shakeT = 0, shakeDur = 0;
  let hitFlash = 0, fuseOut = 0, tierFlash = 0, tierPulse = 0, potPulse = 0, scorePulse = 0, coinPulse = 0, munch = 0;
  let graceT = 0, graceMax = 0, gracePop = 0, graceX = 0, graceY = 0;
  let rimBump = 0, turnP = 0, smAngle = null, hasPrev = false, prevDx = 1, prevDy = 0;
  let bankBeat = 0, bankFlash = 0, trayFlash = 0, lowFuse = 0, lowBeat = 0, fuseGlow = 0;
  let hudScore = 0, hudPot = 0, pileAmt = 0;
  let trailClock = 0, nearCool = 0, nearGlow = 0;
  // particle + pile state
  const parts = [], rings = [], lifts = [], pile = [], trailPts = [];
  // spill overlay (game over)
  let spill = null, spillT = 0, spillTimer = 0, spillOverlay = null, spillCtx = null, spillRaf = 0, spillTries = 0, spillShown = false, spillLast = 0, endHold = false;
  let resizeQueued = false;

  // ------------------------------------------------------------ DOM probes
  let hudDom = null, hudCacheAt = -1;
  function hasHudDom() {
    const now = clock;
    if (hudDom !== null && now - hudCacheAt > 0 && now - hudCacheAt < 2.5) return hudDom;
    hudCacheAt = now;
    try { hudDom = !!(typeof document !== 'undefined' && document.getElementById && document.getElementById('hud-pot')); }
    catch (err) { hudDom = false; }
    return hudDom;
  }
  function readSafeArea() {
    const out = { top: 0, right: 0, bottom: 0, left: 0 };
    if (typeof document === 'undefined' || !document.body) return out;
    try {
      const probe = document.createElement('div');
      probe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);';
      document.body.appendChild(probe);
      const cs = typeof getComputedStyle === 'function' ? getComputedStyle(probe) : null;
      const res = {
        top: parseFloat(cs && cs.paddingTop) || 0, right: parseFloat(cs && cs.paddingRight) || 0,
        bottom: parseFloat(cs && cs.paddingBottom) || 0, left: parseFloat(cs && cs.paddingLeft) || 0
      };
      if (probe.parentNode) probe.parentNode.removeChild(probe);
      return res;
    } catch (err) { return out; }
  }
  function hudBottom() {
    try {
      if (typeof document === 'undefined') return 0;

/*R14F12*/

/*R14F13*/

/*R14F14*/

/*R14F15*/

/*R14F16*/

/*R14F17*/

/*R14F18*/

/*R14F19*/

/*R14F20*/

/*R14F21*/

/*R14F22*/

/*R14F23*/

/*R14F24*/

