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

        c.fillRect(fx, fy, Math.min(stp * .6, bx1 - fx - 1), Math.max(.8, 1.2 * ui));
      }
    }
    // live cord (left of the tip)
    if (tipX - bx0 > .6) {
      const ly = cy - cordH * .5, lh = cordH;
      g = c.createLinearGradient(0, ly, 0, ly + lh);
      g.addColorStop(0, '#2a1408'); g.addColorStop(.28, '#7e4016'); g.addColorStop(.5, '#b45c1e'); g.addColorStop(.74, '#6a3210'); g.addColorStop(1, '#1c0d06');
      c.fillStyle = g; roundRectPath(c, bx0, ly, tipX - bx0, lh, cordH * .42); c.fill();
      c.lineCap = 'round';
      const stp = Math.max(4.6, 5.4 * ui);
      for (let p = bx0 + stp * .6; p < tipX + stp * .2; p += stp) {
        c.strokeStyle = 'rgba(18,8,4,0.6)'; c.lineWidth = Math.max(.8, 1.05 * ui);
        c.beginPath(); c.moveTo(p - stp * .18, ly + lh * .86); c.lineTo(p + stp * .26, ly + lh * .14); c.stroke();
        c.strokeStyle = 'rgba(255,188,110,0.22)'; c.lineWidth = Math.max(.5, .6 * ui);
        c.beginPath(); c.moveTo(p - stp * .02, ly + lh * .84); c.lineTo(p + stp * .4, ly + lh * .14); c.stroke();
      }
      // scorched zone just behind the ember
      const sc = Math.min(28 * ui, tipX - bx0);
      if (sc > 1.5) {
        g = c.createLinearGradient(tipX - sc, 0, tipX, 0);
        g.addColorStop(0, 'rgba(10,4,2,0)'); g.addColorStop(.55, 'rgba(10,4,2,0.55)'); g.addColorStop(1, 'rgba(8,3,1,0.9)');
        c.fillStyle = g; c.fillRect(tipX - sc, ly - 1, sc, lh + 2);
      }
      // low-fuse heat wave running down the cord
      if (danger) {
        c.save(); c.globalCompositeOperation = 'lighter';
        g = c.createLinearGradient(bx0, 0, tipX, 0);
        const aa = .10 + .18 * lowPulse;
        g.addColorStop(0, rgba([255, 70, 40], 0)); g.addColorStop(.62, rgba([255, 84, 44], aa * .55)); g.addColorStop(1, rgba([255, 130, 66], aa * 1.7));
        c.fillStyle = g; roundRectPath(c, bx0 + 1, ly + lh * .12, Math.max(0, tipX - bx0 - 2), lh * .76, lh * .38); c.fill();
        c.restore();
      }
    }
    // burning tip: ember glow, white-hot core, flying sparks
    if (ratio > 0.001) {
      c.save(); c.globalCompositeOperation = 'lighter';
      const tr = cordH * (1.5 + .25 * Math.sin(17 * tAnim));
      let rg = c.createRadialGradient(tipX, cy, 0, tipX, cy, tr * 2.3);
      rg.addColorStop(0, 'rgba(255,246,214,0.95)'); rg.addColorStop(.2, 'rgba(255,196,96,0.82)'); rg.addColorStop(.5, 'rgba(255,96,32,0.42)'); rg.addColorStop(1, 'rgba(255,60,20,0)');
      c.fillStyle = rg; c.beginPath(); c.arc(tipX, cy, tr * 2.3, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,252,236,' + (.72 + .28 * Math.sin(21 * tAnim)).toFixed(3) + ')';
      c.beginPath(); c.arc(tipX - .6 * ui, cy + .3 * ui, Math.max(1.4, cordH * .24), 0, TAU); c.fill();
      c.restore();
      for (let k = 0; k < 5; k++) {
        const ph = (tAnim * (1.5 + .33 * k) + k * .29) % 1;
        const sx = tipX + ph * (13 + 8 * k) * ui + Math.sin(8 * tAnim + k * 2) * 2 * ui;
        const sy = cy - 2 * ui - ph * (8 + 4 * (k % 3)) * ui + 3 * ui * ph * ph;
        const al = (1 - ph) * (danger ? 1 : .8);
        if (al <= .02) continue;
        c.fillStyle = 'rgba(255,' + Math.round(150 + 44 * (1 - ph)) + ',70,' + al.toFixed(3) + ')';
        c.beginPath(); c.arc(sx, sy, (1.7 - 1.1 * ph) * ui, 0, TAU); c.fill();
      }
    }
    c.restore();
    // brass clamps at both ends
    for (let e = 0; e < 2; e++) {
      const cxp = e ? x0 + xw - 8 * ui : x0 + .8 * ui, cg = c.createLinearGradient(cxp, 0, cxp + 7.2 * ui, 0);
      cg.addColorStop(0, '#3a2008'); cg.addColorStop(.35, '#f0c060'); cg.addColorStop(.6, '#a86e22'); cg.addColorStop(1, '#42240a');
      c.fillStyle = cg; roundRectPath(c, cxp, top - 1.6 * ui, 7.2 * ui, TH + 3.2 * ui, 2.4 * ui); c.fill();
      c.fillStyle = 'rgba(255,246,206,0.9)'; c.beginPath(); c.arc(cxp + 3.6 * ui, cy - TH * .2, Math.max(.8, 1.05 * ui), 0, TAU); c.fill();
      c.fillStyle = 'rgba(38,20,8,0.85)'; c.beginPath(); c.arc(cxp + 3.6 * ui, cy + TH * .2, Math.max(.8, 1.05 * ui), 0, TAU); c.fill();
    }
    // wisps of smoke: light when low, heavy when burnt out
    if (danger || out) {
      for (let k = 0; k < 3; k++) {
        const ph = (tAnim * (.5 + .12 * k) + k * .31) % 1;
        const sx = (out || ratio <= .001 ? bx1 - 6 * ui : tipX) + Math.sin(5 * tAnim + k * 2) * 4 * ui * ph + ph * ph * 10 * ui;
        const sy = top - 2 * ui - ph * 17 * ui;
        const al = Math.min(.34, (out ? .55 : lowFuse * .7) * ph * (1 - ph) * 2.2);
        if (al <= .012) continue;
        c.fillStyle = 'rgba(214,204,192,' + al.toFixed(3) + ')'; c.beginPath(); c.arc(sx, sy, (1.2 + 2.6 * ph) * ui, 0, TAU); c.fill();
      }
    }
    // labels
    const fs = Math.max(11, Math.round(11.5 * ui)), ly2 = top + TH + 7 * ui + fs / 2;
    c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = '900 ' + fs + 'px ' + FONT;
    c.fillStyle = danger ? rgba([255, 132, 110], .78 + .22 * beat) : (warn ? rgba([255, 186, 120], .92) : colDim);
    c.fillText('FUSE', x0, ly2);
    c.textAlign = 'right'; c.font = '900 ' + Math.round(1.1 * fs) + 'px ' + FONT;
    c.fillStyle = danger ? rgba([255, 150, 124], .88 + .12 * beat) : colText;
    c.fillText(fv.toFixed(1) + 's', x0 + xw, ly2);
    c.restore();
  }

  // ------------------------------------------------------------ game-over spill (coins pour out of the tray)
  function spillAnchor(rot) {
    const s = SPILL_SRC, ax = -s.x, ay = -92 - s.y, cs = Math.cos(rot), sn = Math.sin(rot);
    return { x: s.x + ax * cs - ay * sn, y: s.y + ax * sn + ay * cs };
  }
  function spillFloor() {
    if (!B) return 110;
    if (B.h > .95 * B.w) { const t = (.4 * B.h - 12 - B.oy - B.cy) / B.s; if (t > -96 && t < 100) return t; }
    return clamp((B.h - 10 * B.ui - B.oy - B.cy) / B.s - 4, 104, 116);
  }
  function startSpill(wasFuse) {
    if (spill) return;
    const coins = [];
    for (let i = 0; i < pile.length; i++) {
      const s = pileSlot(i);
      coins.push({ x: s.x, y: s.y, vx: 0, vy: 0, rot: rand(-1, 1), vr: 0, rel: .1 + rand(0, .42), on: false, rest: false, z: rand(.84, 1.08) });
    }
    spill = { t: 0, coins: coins, wasFuse: !!wasFuse, tip: 0, done: false };
    pile.length = 0; lifts.length = 0;
    hideSpillOverlay();
    if (!spillTimer && typeof setTimeout === 'function' && typeof document !== 'undefined') {
      try { spillTimer = setTimeout(spillProbe, 230); } catch (err) { spillTimer = 0; }
    }
  }
  function spillStep(dt) {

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

