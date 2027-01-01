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

/*R14F23*/

      c.save(); c.globalCompositeOperation = 'lighter';
      c.strokeStyle = rgba([255, 84, 56], (.18 + .3 * lowPulse) * lowFuse); c.lineWidth = 2.6;
      c.beginPath(); c.arc(0, 0, 101.2, 0, TAU); c.stroke();
      c.restore();
    }
    drawTierFlash(c);
    drawCandleSprite(c);
    drawFlame(c, tAnim, ratio, out, fuseVal);
  }

  function paintAll(st, dt, tAnim, status, ratio, out, fuseVal) {
    const c = ctx, W = B.w, H = B.h;
    c.setTransform(B.dpr, 0, 0, B.dpr, 0, 0);
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.shadowBlur = 0; c.shadowColor = 'transparent';
    if (tableCv) c.drawImage(tableCv, 0, 0, W, H);
    else { c.fillStyle = '#22130a'; c.fillRect(0, 0, W, H); }
    let shx = 0, shy = 0;
    if (shakeDur > 0) {
      const k = 1 - shakeT / shakeDur, amp = shakeMag * k * k, a = Math.random() * TAU;
      shx = Math.cos(a) * amp; shy = Math.sin(a) * amp;
    }
    let zoom = 1;
    if (bankBeat > 0) { const k = 1 - bankBeat / BANK_BEAT; zoom = 1 + .03 * Math.sin(Math.PI * k); }
    c.save();
    c.translate(B.cx + shx, B.cy + shy);
    c.scale(B.s * zoom, B.s * zoom);
    if (spill && status === 'over') {
      drawSpillScene(c, tAnim, spill.wasFuse);
      drawSpillCoins(c);
      drawParts(c);
    } else {
      paintWorld(c, st, dt, tAnim, status, ratio, out, fuseVal);
    }
    c.restore();
    // golden flash around the edges when a bank lands
    if (bankFlash > 0) {
      c.save(); c.globalCompositeOperation = 'lighter';
      const g = c.createRadialGradient(W / 2, H * .46, Math.min(W, H) * .2, W / 2, H * .5, Math.max(W, H) * .74);
      g.addColorStop(0, 'rgba(255,222,140,' + (.07 * bankFlash).toFixed(3) + ')');
      g.addColorStop(.62, 'rgba(255,214,110,' + (.16 * bankFlash).toFixed(3) + ')');
      g.addColorStop(.86, 'rgba(255,228,160,' + (.42 * bankFlash).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(255,242,204,' + (.72 * bankFlash).toFixed(3) + ')');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.restore();
    }
    // low fuse danger frame: pulsing red edges and a red wash from the top
    if (lowFuse > 0) {
      const t = lowFuse * (.5 + .5 * lowPulse);
      let g = c.createRadialGradient(W / 2, H / 2, .4 * Math.min(W, H), W / 2, H / 2, .78 * Math.max(W, H));
      g.addColorStop(0, 'rgba(236,76,64,0)'); g.addColorStop(1, 'rgba(236,76,64,' + (.2 * t).toFixed(3) + ')');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      g = c.createLinearGradient(0, 0, 0, Math.min(H * .24, 210 * B.ui));
      g.addColorStop(0, 'rgba(255,70,50,' + (.14 * t).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,70,50,0)');
      c.fillStyle = g; c.fillRect(0, 0, W, Math.min(H * .24, 210 * B.ui));
    }
    if (hitFlash > .01) {
      c.fillStyle = 'rgba(232,62,60,' + Math.min(.5, .24 * hitFlash).toFixed(3) + ')';
      c.fillRect(0, 0, W, H);
    }
    drawFuseHud(c, st, tAnim, ratio, out, dt);
  }

  // ------------------------------------------------------------ frame entry
  function draw(st, dt, events) {
    if (!st) return;
    dt = clamp(Number(dt) || 0, 0, .05);
    if (!B) { try { layout(); } catch (err) { /* ignore */ } }
    if (!B) return;
    if (!tableCv) tableCv = buildTable();
    clock += dt;
    const tAnim = clock, tState = Number(st.timeSec) || 0;
    const status = String(st.status || '');
    lastState = st;
    audioLink.status = status;
    audioLink.fuse = Math.max(0, Number(st.fuse) || 0);
    audioLink.fuseMax = Math.max(.001, Number(st.fuseMax) || 8);
    audioLink.t = tState;
    const tier = Math.max(0, Math.floor(Number(st.tier) || 0));
    if (tier !== lastTier) { lastTier = tier; refreshAccent(tier); }
    if (status === 'playing' && lastStatus !== 'playing') fireSound('start', null);
    lastStatus = status;
    if (!begun || tState + .25 < lastTime || (status !== 'over' && spill)) resetRun(st, status);
    lastTime = tState;
    if (Array.isArray(events)) for (let i = 0; i < events.length; i++) { if (events[i] && events[i].type) onEvent(events[i], st, tAnim); }
    stepTimers(dt);
    stepParticles(dt);
    stepRings(dt);
    // bank slow-motion beat: the world zoom breathes in paintAll while bankBeat runs
    const sc = Number(st.score) || 0, po = Number(st.pot) || 0;
    hudScore += (sc - hudScore) * Math.min(1, 12 * dt); if (Math.abs(sc - hudScore) < .4) hudScore = sc;
    hudPot += (po - hudPot) * Math.min(1, 14 * dt); if (Math.abs(po - hudPot) < .4) hudPot = po;
    const pT = clamp(po / 150, 0, 1);
    pileAmt += (pT - pileAmt) * Math.min(1, 6 * dt);
    const fmax = Number(st.fuseMax) > 0 ? Number(st.fuseMax) : 8;
    const fuseVal = Math.max(0, Number(st.fuse) || 0);
    const ratio = clamp(fuseVal / fmax, 0, 1);
    lowFuse = status === 'playing' && ratio < .3 ? clamp((.3 - ratio) / .22, .12, 1) : 0;
    const dangerOn = status === 'playing' && ratio <= .3;
    lowBeat = dangerOn ? (lowBeat + dt * (3.4 + 6.4 * lowFuse)) % 1 : 0;
    lowPulse = dangerOn ? Math.pow(.5 + .5 * Math.sin(TAU * lowBeat), 1.6) : 0;
    updatePlayer(dt, st, tAnim);
    checkNearMiss(dt, st);
    emitAmbient(dt, st, status);
    emitTrail(dt, st);
    if (spill && status === 'over' && !spillRaf) spillStep(dt);
    const out = fuseOut > 0;
    paintAll(st, dt, tAnim, status, ratio, out, fuseVal);
  }

  parseLooks();
  refreshAccent(0);
  return {
    resize: function () { layout(); },
    draw: draw,
    screenToWorld: function (x, y) {
      if (!B) layout();
      return { x: (x - B.ox - B.cx) / B.s, y: (y - B.oy - B.cy) / B.s };
    },
    setCosmetics: function (ids) {
      const a = ids && typeof ids === 'object' ? ids : {};
      for (const cat in eq) {
        const v = a[cat], id = typeof v === 'string' ? v : v && typeof v.id === 'string' ? v.id : null;
        const it = id ? getCosmetic(id) : null;
        if (it && it.category === cat) eq[cat] = it.id;
        else if (cat === 'theme' && themeKnown(id)) eq[cat] = id;
        else eq[cat] = DEFAULTS[cat];
      }
      applyCosmetics();
    }
  };
}

