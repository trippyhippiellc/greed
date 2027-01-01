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

/*R14F11*/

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

    if (!spill) return;
    spill.t += dt;
    const a = spill.t, o = clamp(a / .42, 0, 1);
    spill.tip = 1 - Math.pow(1 - o, 3);
    const rot = .24 * spill.tip, floorY = spillFloor();
    const rightX = B ? (.5 * B.w - 10 * B.ui - B.ox) / B.s : 140;
    for (let i = 0; i < spill.coins.length; i++) {
      const c = spill.coins[i];
      if (c.rest) continue;
      if (c.on) {
        c.vy += 460 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.vr * dt;
        if (c.x > rightX - 5) { c.x = rightX - 5; c.vx = -.4 * Math.abs(c.vx); c.vr *= .6; }
        if (c.x < 5 - rightX) { c.x = 5 - rightX; c.vx = .4 * Math.abs(c.vx); c.vr *= .6; }
        if (c.y > floorY) {
          c.y = floorY;
          if (Math.abs(c.vy) > 26) { c.vy = -.42 * c.vy; c.vx *= .72; c.vr = .12 * c.vx + rand(-3, 3); }
          else {
            c.vy = 0; c.vx *= Math.max(0, 1 - 5.5 * dt); c.vr *= Math.max(0, 1 - 6 * dt);
            if (Math.abs(c.vx) < 2.2) { c.vx = 0; c.rest = true; }
          }
        }
      } else if (a >= c.rel) {
        c.on = true;
        const sp = spillAnchor(rot);
        c.x = sp.x + rand(-5, 5); c.y = sp.y + rand(-5, 5); c.vx = rand(-95, 60); c.vy = rand(-150, -30); c.vr = rand(-9, 9);
      }
    }
    if (a > 4.2) spill.done = true;
  }
  function drawSpillScene(c, tAnim, out) {
    const rot = .24 * spill.tip, s = SPILL_SRC;
    c.save(); c.translate(s.x, s.y); c.rotate(rot); c.translate(-s.x, -s.y);
    drawFloor(c); drawTraySprite(c); drawCandleSprite(c);
    drawFlame(c, tAnim, 1, !!out, 0);
    c.restore();
    drawRings(c);
  }
  function drawSpillCoins(c) {
    for (let i = 0; i < spill.coins.length; i++) {
      const a = spill.coins[i];
      if (a.on) drawCoin(c, a.x, a.y, a.rot, COIN_VIS * a.z, 1, 0, 1, true);
    }
  }
  function ensureSpillOverlay() {
    if (spillOverlay) return true;
    if (typeof document === 'undefined' || !document.createElement || !document.body) return false;
    try {
      spillOverlay = document.createElement('canvas');
      spillOverlay.id = 'greed-spill';
      spillOverlay.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:none;pointer-events:none;z-index:25';
      const host = (document.getElementById && document.getElementById('app')) || document.body;
      host.appendChild(spillOverlay);
      spillCtx = spillOverlay.getContext('2d');
      if (!spillCtx) { spillOverlay = null; return false; }
      return true;
    } catch (err) { spillOverlay = null; spillCtx = null; return false; }
  }
  function hideSpillOverlay() {
    spillShown = false;
    if (spillOverlay) { try { spillOverlay.style.display = 'none'; } catch (err) { /* ignore */ } }
  }
  function showSpillOverlay() {
    if (!spillOverlay && !ensureSpillOverlay()) return false;
    if (!spillOverlay || !spillCtx || !B) return false;
    const w = Math.max(1, Math.round(B.w * B.dpr)), h = Math.max(1, Math.round(B.h * B.dpr));
    if (spillOverlay.width !== w) spillOverlay.width = w;
    if (spillOverlay.height !== h) spillOverlay.height = h;
    try { spillOverlay.style.display = 'block'; } catch (err) { /* ignore */ }
    spillShown = true;
    return true;
  }
  function endScreenVisible() {
    try {
      const t = typeof document !== 'undefined' && document.getElementById ? document.getElementById('screen-end') : null;
      return !!(t && t.hidden === false && t.getBoundingClientRect);
    } catch (err) { return false; }
  }
  function spillProbe() {
    spillTimer = 0;
    if (!spill || spill.done || !lastState) { endHold = false; return; }
    if (endScreenVisible()) {
      endHold = true;
      if (!showSpillOverlay()) { endHold = false; return; }
      startSpillLoop();
      return;
    }
    if (++spillTries < 24 && typeof setTimeout === 'function') {
      try { spillTimer = setTimeout(spillProbe, 80); } catch (err) { spillTimer = 0; }
    } else { endHold = false; }
  }
  function startSpillLoop() {
    if (typeof requestAnimationFrame !== 'function' || spillRaf) return;
    spillLast = 0;
    spillRaf = requestAnimationFrame(spillFrame);
  }
  function stopSpillLoop() {
    if (spillRaf && typeof cancelAnimationFrame === 'function') { try { cancelAnimationFrame(spillRaf); } catch (err) { /* ignore */ } }
    spillRaf = 0; endHold = false;
    if (spillTimer) { try { clearTimeout(spillTimer); } catch (err) { /* ignore */ } spillTimer = 0; }
  }
  let spillOverlayStep = 0;
  function spillFrame(ts) {
    spillRaf = 0;
    if (!(spill && lastState && B && endScreenVisible())) { endHold = false; hideSpillOverlay(); return; }
    const now = Number.isFinite(ts) ? ts : 0;
    const dt = spillLast ? clamp((now - spillLast) / 1000, 0, .05) : .016;
    spillLast = now;
    if (!spill.done) {
      spillOverlayStep += dt;
      if (spillCtx && spillShown) {
        const W = B.w, H = B.h;
        try {
          spillCtx.setTransform(B.dpr, 0, 0, B.dpr, 0, 0);
          spillCtx.globalAlpha = 1; spillCtx.globalCompositeOperation = 'source-over'; spillCtx.shadowBlur = 0;
          spillCtx.clearRect(0, 0, W, H);
          if (tableCv) spillCtx.drawImage(tableCv, 0, 0, W, H);
          spillCtx.save(); spillCtx.translate(B.cx, B.cy); spillCtx.scale(B.s, B.s);
          spillStep(dt);
          drawSpillScene(spillCtx, spillOverlayStep, spill.wasFuse);
          drawSpillCoins(spillCtx);
          drawParts(spillCtx);
          spillCtx.restore();
        } catch (err) { /* ignore overlay errors */ }
      }
    }
    spillRaf = requestAnimationFrame(spillFrame);
  }

  // ------------------------------------------------------------ composed frames
  function paintWorld(c, st, dt, tAnim, status, ratio, out, fuseVal) {
    drawFloor(c);
    drawTraySprite(c);
    drawCandleLight(c, tAnim);
    drawTrayFlash(c);
    if (lowFuse > 0) {
      c.save(); c.beginPath(); c.arc(0, 0, 99.3, 0, TAU); c.clip();
      const g = c.createRadialGradient(30, -64, 4, 30, -54, 150);
      const a = lowFuse * (.13 + .10 * lowPulse);
      g.addColorStop(0, rgba([255, 80, 50], a)); g.addColorStop(.5, rgba([255, 70, 44], a * .5)); g.addColorStop(1, rgba([255, 70, 44], 0));
      c.fillStyle = g; c.fillRect(-100, -100, 200, 200);
      c.restore();
    }
    drawPile(c, dt);
    drawRings(c);
    drawHazards(c, st.hazards, dt, tAnim, status);
    drawScatterCoins(c, st, tAnim);
    drawPlayer(c, st, tAnim);
    drawParts(c);
    if (lowFuse > 0) {

/*R14F24*/

