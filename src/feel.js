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

    t = Math.max(0, Math.min(PILE_MAX - 1, Math.floor(t)));
    let row = 0;
    while (row < PILE_ROWS.length - 1 && t >= PILE_START[row + 1]) row++;
    const a = t - PILE_START[row], C = PILE_ROWS[row], rnd = rngNum(7919 * t + 101), y = 86 - 6.35 * row;
    let r = 0;
    if (C % 2 === 0) r = 9.8 * ((a % 2) ? -(.5 + Math.floor(a / 2)) : .5 + Math.floor(a / 2));
    else r = a === 0 ? 0 : 9.8 * ((a % 2) ? -1 : 1) * Math.ceil(a / 2);
    return { x: r + (rnd() - .5), y: y + .8 * (rnd() - .5) };
  }
  function scoreTarget() {
    if (B && typeof document !== 'undefined') {
      try {
        const t = (document.getElementById && document.getElementById('hud-score')) || (document.querySelector && document.querySelector('.hud-cell--left'));
        if (t && t.getBoundingClientRect) {
          const r = t.getBoundingClientRect();
          if (r && r.width > 0 && r.height > 4) {
            return { x: (r.left + .5 * r.width - B.ox - B.cx) / B.s, y: (r.top + .5 * r.height - B.oy - B.cy) / B.s };
          }
        }
      } catch (err) { /* ignore */ }
    }
    return B ? { x: .7 * -B.R / B.s, y: -(B.R + 26 * B.ui) / B.s } : { x: -60, y: -110 };
  }

  // ------------------------------------------------------------ events
  function playerXY(st, ev) {
    const pl = (st && st.player) || {};
    return {
      x: Number.isFinite(ev.x) ? ev.x : (Number(pl.x) || 0),
      y: Number.isFinite(ev.y) ? ev.y : (Number(pl.y) || 0)
    };
  }

  function onEvent(ev, st, t) {
    if (!ev || !ev.type) return;
    const pos = playerXY(st, ev), px = pos.x, py = pos.y, type = ev.type;
    if (type === 'coin') {
      addRing(px, py, 2.4, COIN_VIS * 2.7, .38, coinLook.glow, 1.9);
      addRing(px, py, 1.4, COIN_VIS * 1.5, .27, accent, 1.1, .03);
      addParts(px, py, 9, 20, 86, .3, .62, 1.2, 2.6, mixc(coinLook.m, [255, 240, 180], .35), .9, 10, { g: 150, spin: 1 });
      addParts(px, py, 5, 8, 36, .22, .42, 1.0, 2.0, [255, 246, 204], .92, 11);
      const potV = Math.max(Number(st && st.pot) || 0, 0);
      const target = potV > 0 ? Math.min(PILE_MAX, Math.ceil(PILE_MAX * Math.pow(Math.min(1, potV / 200), .9))) : Math.min(PILE_MAX, pile.length + 1);
      const add = Math.min(8, Math.max(0, target - pile.length));
      for (let f = 0; f < add; f++) {
        const s = pile.length, a = pileSlot(s);
        pile.push({ set: false, rot: .6 * rand(-1, 1) });
        lifts.push({ sx: px, sy: py, tx: a.x, ty: a.y, age: 0, dl: .03 + .05 * Math.min(f, 6), dur: rand(.26, .36), slot: s });
      }
      coinPulse = 1; munch = 1; potPulse = Math.max(potPulse, .35);
    } else if (type === 'bank') {
      shake(15, .46);
      bankBeat = BANK_BEAT; bankFlash = 1; trayFlash = 1; scorePulse = 1; potPulse = 1;
      addParts(px, py, 22, 26, 128, .34, .86, 1.2, 2.8, accent, .9, 11);
      addParts(px, py, 14, 30, 120, .3, .62, 1.4, 2.8, [255, 214, 96], .9, 10, { g: 140, spin: 1 });
      addParts(px, py, 10, 16, 70, .26, .55, 1.0, 2.2, whitec(accent, .55), .9, 9, { g: 40 });
      addRing(px, py, 4, 46, .46, accent, 2.6);
      addRing(px, py, 3, 28, .34, whitec(accent, .5), 1.3, .03);
      addRing(0, 0, 14, 114, .52, accent, 3.4);
      addRing(0, 0, 8, 88, .4, [255, 238, 176], 1.8, .05);
      const tgt = scoreTarget(), e = pile.length, n = Math.min(e, 12);
      for (let o = 0; o < n; o++) {
        const slot = Math.floor(o * (e - 1) / Math.max(1, n - 1)), s = pileSlot(slot);
        const tx = tgt.x + rand(-3, 3), ty = tgt.y + rand(-2.6, 2.6), dx = tx - s.x, dy = ty - s.y, dd = Math.hypot(dx, dy) || 1;
        let nx = -dy / dd, ny = dx / dd;
        if (ny > 0) { nx = -nx; ny = -ny; }
        const bend = .16 * dd;
        addPart({
          x: s.x, y: s.y, vx: 0, vy: 0, l: 1, m: 1, z: COIN_VIS * rand(.82, 1.0), rgb: [255, 214, 94], d: .95, k: 5,
          rot: rand(-1, 1), vr: rand(-9, 9), sx: s.x, sy: s.y, tx: tx, ty: ty,
          bx: (s.x + tx) / 2 + nx * bend, by: (s.y + ty) / 2 + ny * bend, dl: .03 * o, dur: rand(.42, .58), age: 0
        });
      }
      pile.length = 0; lifts.length = 0; munch = 0;
    } else if (type === 'tierup') {
      tierFlash = 1; tierPulse = 1; scorePulse = 1; trayFlash = Math.max(trayFlash, .85); potPulse = Math.max(potPulse, .8);
      addRing(0, 0, 8, 104, .66, accent, 2.8);
      addRing(0, 0, 4, 76, .52, whitec(accent, .45), 1.4, .07);
      addRing(0, 0, 30, 116, .58, [255, 240, 180], 2.2, .12);
      for (let k = 0; k < 18; k++) {
        const a = k * TAU / 18 + rand(-.12, .12), rr = rand(52, 96);
        addPart({ x: Math.cos(a) * rr, y: Math.sin(a) * rr, vx: Math.cos(a) * rand(4, 16), vy: Math.sin(a) * rand(4, 16) - 6, l: rand(.5, .95), m: 0, z: rand(1.2, 2.6), rgb: k % 3 ? accent : [255, 244, 196], d: .92, k: 11, g: 0, rot: rand(0, TAU), vr: rand(-4, 4), age: 0 });
      }
      addParts(0, -98, 16, 12, 58, .32, .68, 1.0, 2.2, accent, .9, 11);
    } else if (type === 'bounce') {
      shake(11, .26); rimBump = 1;
      let tx = px, ty = py;
      const rr = Math.hypot(px, py);
      if (rr > 1) { tx = 98 * px / rr; ty = 98 * py / rr; }
      const out = Math.atan2(ty, tx);
      for (let k = 0; k < 6; k++) {
        const a = out + Math.PI + rand(-.75, .75), v = rand(7, 24);
        addPart({ x: tx, y: ty, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, l: rand(.3, .55), m: 0, z: rand(1.2, 2.4), rgb: [200, 182, 162], d: .9, k: 7, g: -6, rot: 0, vr: 0, age: 0 });
      }
      for (let k = 0; k < 5; k++) {
        const a = out + Math.PI + rand(-.7, .7), v = rand(8, 26);
        addPart({ x: tx, y: ty, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 8, l: rand(.5, .8), m: 0, z: rand(1.8, 3.0), rgb: k % 2 ? [214, 202, 190] : [164, 148, 134], d: .93, k: 12, g: 150, rot: rand(0, TAU), vr: rand(-8, 8), age: 0 });
      }
      addRing(tx, ty, 3, 14, .24, [236, 226, 210], 1.1);
    } else if (type === 'grace') {
      let ms = Number(ev.ms);
      if (!Number.isFinite(ms) || ms <= 0) ms = 1400;
      graceT = clamp(ms > 25 ? ms / 1e3 : ms, .2, 12);
      graceMax = graceT; gracePop = Math.min(.24, .45 * graceT); graceX = px; graceY = py;
    } else if (type === 'hit') {
      shake(22, .4); hitFlash = .95; rimBump = 0;
      addParts(px, py, 26, 24, 140, .16, .34, 1.2, 3.2, [255, 150, 60], .9, 9, { g: -18 });
      addParts(px, py, 10, 12, 76, .12, .3, 1.0, 2.4, [255, 236, 190], .9, 9, { g: -18 });

      addParts(px, py, 8, 16, 64, .3, .52, 2.0, 3.8, dotLook.m, .92, 2, { g: 140 });
      addParts(px, py, 7, 10, 42, .42, .8, 2.2, 3.8, [92, 74, 64], .92, 7, { g: -10 });
      addRing(px, py, 5, 48, .28, [255, 170, 90], 2.0);
      startSpill(false);
    } else if (type === 'fuseout') {
      shake(16, .34); fuseOut = 1; hitFlash = Math.max(hitFlash, .6); trayFlash = Math.max(trayFlash, .55);
      const wx = CANDLE.x + .3, wy = CANDLE.y - CANDLE.h - 3.1;
      for (let k = 0; k < 12; k++) {
        addPart({ x: wx + rand(-1, 1), y: wy + rand(-1.5, 1.5), vx: rand(-6, 9), vy: rand(-24, -8), l: rand(.7, 1.4), m: 0, z: rand(2.8, 5.2), rgb: k % 2 ? [232, 222, 210] : [186, 174, 162], d: .96, k: 7, g: -8, rot: 0, vr: 0, age: 0 });
      }
      addParts(wx, wy, 8, 10, 44, .2, .4, 1.0, 2.2, [255, 150, 60], .9, 9, { g: -20 });
      startSpill(true);
    }
  }

  // ------------------------------------------------------------ run reset
  function resetRun(st, status) {
    begun = true;
    parts.length = 0; rings.length = 0;
    hitFlash = 0; potPulse = 0; scorePulse = 0; coinPulse = 0; munch = 0;
    shakeMag = 0; shakeT = 0; shakeDur = 0;
    trailClock = 0; turnP = 0; rimBump = 0; smAngle = null; hasPrev = false; trailPts.length = 0;
    graceT = 0; graceMax = 0; gracePop = 0; tierFlash = 0; tierPulse = 0; nearGlow = 0; nearCool = 0;
    bankBeat = 0; bankFlash = 0; trayFlash = 0; fuseGlow = 0;
    hudScore = Number(st.score) || 0; hudPot = Number(st.pot) || 0;
    if (status !== 'over') {
      pile.length = 0; lifts.length = 0; fuseOut = 0; spill = null; endHold = false; pileAmt = 0;
      hideSpillOverlay(); stopSpillLoop();
      if (spillTimer) { try { clearTimeout(spillTimer); } catch (err) { /* ignore */ } spillTimer = 0; }
    }
  }

  // ------------------------------------------------------------ ambient sparks and trails
  let ambClock = 0;
  function emitAmbient(dt, st, status) {
    const hz = st.hazards;
    if (!Array.isArray(hz) || !hz.length) return;
    ambClock += dt * (status === 'playing' ? 2.4 : 3.0);
    while (ambClock > 1) {
      ambClock -= 1;
      const h = hz[Math.floor(Math.random() * hz.length)];
      if (!h) continue;
      let gs = clamp(Number.isFinite(h.gapStart) ? h.gapStart : 0, 0, ARENA), ge = clamp(Number.isFinite(h.gapEnd) ? h.gapEnd : ARENA, 0, ARENA);
      if (ge < gs) { const tmp = gs; gs = ge; ge = tmp; }
      if (ge - gs < 1) continue;
      const ang = Number(h.angle) || 0, ca = Math.cos(ang), sa = Math.sin(ang), along = rand(gs + 3, ge - 3);
      addPart({
        x: ca * along + rand(-.4, .4), y: sa * along + rand(-.5, .5), vx: ca * rand(-6, 6) + rand(-3, 3), vy: sa * rand(-6, 6) - rand(4, 16),
        l: rand(.45, .95), m: 0, z: rand(.8, 1.8), rgb: Math.random() < .5 ? [255, 170, 70] : [255, 110, 40], d: .95, k: 9, g: -14, rot: 0, vr: 0, age: 0
      });
    }
  }

  function emitTrail(dt, st) {
    const mode = trailLook.mode;
    if (!mode || st.status !== 'playing') return;
    const pl = st.player || {};
    if (!Number.isFinite(pl.x) || !Number.isFinite(pl.y)) return;
    const x = pl.x, y = pl.y, d = unitDir(pl);
    trailClock += dt;
    if (mode === 1) {
      while (trailClock >= .05) {
        trailClock -= .05;
        const r = Math.random();
        addPart({ x: x - 1.6 * d.x + rand(-.9, .9), y: y - 1.6 * d.y + rand(-.9, .9), vx: -6 * d.x + rand(-9, 9), vy: -6 * d.y + rand(-9, 9), l: rand(.45, .8), m: 0, z: rand(1.6, 3.1), rgb: r < .45 ? trailLook.l : r < .75 ? trailLook.g : trailLook.m, d: .92, k: 1, g: 0, rot: 0, vr: 0, age: 0 });
      }
    } else if (mode === 2) {
      while (trailClock >= .085) {
        trailClock -= .085;
        addParts(x - 1.4 * d.x + rand(-.6, .6), y - 1.4 * d.y + rand(-.6, .6), 1, 1, 4, .8, 1.3, 1.7, 2.7, Math.random() < .3 ? trailLook.l : trailLook.m, .9, 2);
      }
    } else if (mode === 3) {
      while (trailClock >= .075) {
        trailClock -= .075;
        addPart({ x: x + rand(-1.2, 1.2), y: y + rand(-1.2, 1.2), vx: rand(-5, 5), vy: rand(-13, -7), l: rand(.55, .9), m: 0, z: rand(1.4, 2.8), rgb: Math.random() < .5 ? trailLook.l : trailLook.m, d: .95, k: 3, g: -14, rot: 0, vr: 0, age: 0 });
      }
    } else if (mode === 4) {
      while (trailClock >= .028) {
        trailClock -= .028;
        for (let i = 0; i < 2; i++) {
          const a = Math.random() * TAU, v = rand(18, 48);
          addPart({ x: x - 1.2 * d.x, y: y - 1.2 * d.y, vx: Math.cos(a) * v - 14 * d.x, vy: Math.sin(a) * v - 14 * d.y, l: rand(.16, .32), m: 0, z: rand(.7, 1.5), rgb: Math.random() < .5 ? trailLook.l : trailLook.m, d: .86, k: 4, g: 0, rot: 0, vr: 0, age: 0 });
        }
      }
    }
    if (trailClock > .3) trailClock = 0;
  }

  // ------------------------------------------------------------ player motion state
  function updatePlayer(dt, st, t) {
    const pl = st.player;
    if (!pl || !Number.isFinite(pl.x) || !Number.isFinite(pl.y)) return;
    const d = unitDir(pl), ang = Math.atan2(d.y, d.x);
    if (smAngle === null) { smAngle = ang; hasPrev = false; }
    let da = ang - smAngle;
    while (da > Math.PI) da -= TAU;
    while (da < -Math.PI) da += TAU;
    smAngle += da * Math.min(1, 20 * dt);
    let turn = 0;
    if (hasPrev && st.status === 'playing') {
      const dot = clamp(d.x * prevDx + d.y * prevDy, -1, 1);
      turn = Math.abs(Math.atan2(prevDx * d.y - prevDy * d.x, dot));
      const rad = Math.hypot(Number(pl.x) || 0, Number(pl.y) || 0);
      if (dot < .25 && rad > 93 && rimBump < .2) rimBump = 1;
    }
    prevDx = d.x; prevDy = d.y; hasPrev = true;
    turn /= Math.max(.02, 9 * dt);
    turnP = Math.max(clamp(turn, 0, 1), Math.max(0, turnP - 5 * dt));
    rimBump = Math.max(0, rimBump - 4.4 * dt);
    if (st.status !== 'playing') trailPts.length = 0;
  }

  // ------------------------------------------------------------ near-miss whoosh
  function checkNearMiss(dt, st) {
    if (st.status !== 'playing' || nearCool > 0) return;
    const pl = st.player;
    if (!pl || !Number.isFinite(pl.x) || !Number.isFinite(pl.y)) return;
    const hz = st.hazards;
    if (!Array.isArray(hz) || !hz.length) return;
    for (let i = 0; i < hz.length; i++) {
      const h = hz[i];
      if (!h) continue;
      let gs = clamp(Number.isFinite(h.gapStart) ? h.gapStart : 0, 0, ARENA), ge = clamp(Number.isFinite(h.gapEnd) ? h.gapEnd : ARENA, 0, ARENA);

      if (ge < gs) { const tmp = gs; gs = ge; ge = tmp; }
      if (ge - gs < 1) continue;
      const ang = Number(h.angle) || 0, ca = Math.cos(ang), sa = Math.sin(ang);
      const seg = distToSeg(pl.x, pl.y, ca * gs, sa * gs, ca * ge, sa * ge);
      if (seg.d < HIT_R + 6.4) {
        const near = clamp(1 - (seg.d - HIT_R) / 6.4, 0, 1);
        nearCool = .55; nearGlow = 1;
        fireSound('whoosh', { near: near });
        for (let k = 0; k < 8; k++) {
          const u = Math.random(), along = gs + (ge - gs) * u, side = Math.random() < .5 ? 1 : -1, sp = rand(26, 58) * side;
          addPart({
            x: ca * along - sa * side * rand(0, 3), y: sa * along + ca * side * rand(0, 3),
            vx: -sa * sp + rand(-4, 4), vy: ca * sp + rand(-4, 4),
            l: rand(.16, .3), m: 0, z: rand(.8, 1.6), rgb: whitec(accent, .55), d: .88, k: 13, g: 0, rot: 0, vr: 0, age: 0
          });
        }
        addParts(seg.x, seg.y, 5, 14, 46, .18, .34, .8, 1.7, whitec(accent, .45), .9, 13, {});
        return;
      }
    }
  }
  // ------------------------------------------------------------ world drawing
  function drawFloor(c) {
    if (spr.floor) blit(c, spr.floor);
    else { c.fillStyle = rgba(themeP.innerTop, 1); c.beginPath(); c.arc(0, 0, 99.3, 0, TAU); c.fill(); }
  }
  function drawTraySprite(c) {
    if (spr.tray) blit(c, spr.tray);
  }
  function drawCandleSprite(c) {
    if (spr.candle) blit(c, spr.candle);
  }
  function drawCandleLight(c, tAnim) {
    const wx = CANDLE.x + .3, wy = CANDLE.y - CANDLE.h - 3.1;
    const f = .5 + .5 * Math.sin(12.7 * tAnim + 1.4 * Math.sin(5.3 * tAnim));
    const g2 = .5 + .5 * Math.sin(23.1 * tAnim + .7);
    const k = (0.86 + .1 * f + .04 * g2) * (fuseOut > 0 ? Math.max(0, 1 - (1 - fuseOut) * .55) : 1);
    c.save();
    c.globalCompositeOperation = 'lighter';
    let g = c.createRadialGradient(wx, wy, 0, wx, wy, 230);
    const a1 = .13 * k * (.6 + themeP.lampA);
    g.addColorStop(0, rgba(mixc(themeP.glow, [255, 244, 214], .35), a1 * 1.7));
    g.addColorStop(.3, rgba(themeP.glow, a1));
    g.addColorStop(.66, rgba(themeP.glow, a1 * .32));
    g.addColorStop(1, rgba(themeP.glow, 0));
    c.fillStyle = g; c.beginPath(); c.arc(wx, wy, 230, 0, TAU); c.fill();
    g = c.createRadialGradient(wx, wy, 0, wx, wy, 84);
    g.addColorStop(0, rgba(mixc(themeP.glow, [255, 250, 232], .5), .22 * k));
    g.addColorStop(.45, rgba(themeP.glow, .08 * k));
    g.addColorStop(1, rgba(themeP.glow, 0));
    c.fillStyle = g; c.beginPath(); c.arc(wx, wy, 84, 0, TAU); c.fill();
    c.restore();
  }

  function drawTrayFlash(c) {
    const fl = Math.max(trayFlash, bankFlash * .7);
    if (fl <= .01) return;
    c.save();
    c.beginPath(); c.arc(0, 0, 98.6, 0, TAU); c.clip();
    c.globalCompositeOperation = 'lighter';
    let g = c.createRadialGradient(0, 0, 12, 0, 0, 102);
    g.addColorStop(0, rgba([255, 222, 140], .16 * fl));
    g.addColorStop(.55, rgba([255, 208, 100], .12 * fl));
    g.addColorStop(.86, rgba([255, 226, 150], .36 * fl));
    g.addColorStop(.97, rgba([255, 244, 200], .62 * fl));
    g.addColorStop(1, rgba([255, 216, 120], .1 * fl));
    c.fillStyle = g; c.fillRect(-100, -100, 200, 200);
    // turning golden rays fanning out from the centre
    c.save(); c.translate(0, 0); c.rotate(clock * 1.1);
    for (let k = 0; k < 10; k++) {
      c.rotate(TAU / 10);
      const a0 = -.11, a1 = .11;
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 99, a0, a1); c.closePath();
      const rg = c.createRadialGradient(0, 0, 10, 0, 0, 99);
      rg.addColorStop(0, rgba([255, 240, 190], .05 * fl)); rg.addColorStop(.55, rgba([255, 224, 140], .17 * fl)); rg.addColorStop(1, rgba([255, 236, 170], 0));
      c.fillStyle = rg; c.fill();
    }
    c.restore();
    c.restore();
    // hot rim ring
    c.save();
    c.globalCompositeOperation = 'lighter';
    c.strokeStyle = rgba([255, 216, 120], .7 * fl); c.lineWidth = 4.2;
    c.beginPath(); c.arc(0, 0, 100.8, 0, TAU); c.stroke();
    c.strokeStyle = rgba([255, 246, 214], .9 * fl); c.lineWidth = 1.4;
    c.beginPath(); c.arc(0, 0, 100.8, 0, TAU); c.stroke();
    c.strokeStyle = rgba([255, 232, 160], .5 * fl); c.lineWidth = 1.6;
    c.beginPath(); c.arc(0, 0, 96.4, 0, TAU); c.stroke();
    c.restore();
  }

  function drawRings(c) {
    for (let i = 0; i < rings.length; i++) {
      const a = rings[i];
      if (a.d > 0) continue;
      const o = 1 - a.l / a.m, k = 1 - Math.pow(1 - o, 3);
      c.strokeStyle = rgba(a.rgb, .8 * (1 - o));
      c.lineWidth = a.w * (1 - .55 * o);
      c.beginPath(); c.arc(a.x, a.y, a.r0 + (a.r1 - a.r0) * k, 0, TAU); c.stroke();
    }
  }

  function drawTierFlash(c) {
    const e = tierFlash * tierFlash, tp = tierPulse;
    if (e <= .005 && tp <= .005) return;
    c.save();
    c.globalCompositeOperation = 'lighter';
    if (e > .005) {
      c.strokeStyle = rgba(accent, .8 * e); c.lineWidth = 8;
      c.beginPath(); c.arc(0, 0, 101.8, 0, TAU); c.stroke();
      c.strokeStyle = rgba(whitec(accent, .55), .9 * e); c.lineWidth = 2.4;
      c.beginPath(); c.arc(0, 0, 101.8, 0, TAU); c.stroke();
      const g = c.createRadialGradient(0, 0, 24, 0, 0, 102);
      g.addColorStop(0, rgba(accent, .05 * e)); g.addColorStop(.7, rgba(accent, .12 * e)); g.addColorStop(1, rgba(whitec(accent, .4), .38 * e));
      c.save(); c.beginPath(); c.arc(0, 0, 98.4, 0, TAU); c.clip(); c.fillStyle = g; c.fillRect(-100, -100, 200, 200); c.restore();
    }
    if (tp > .005) {
      c.strokeStyle = rgba(whitec(accent, .3), .5 * tp); c.lineWidth = 1.6 + 3.2 * tp;
      c.beginPath(); c.arc(0, 0, 103 + 10 * (1 - tp), 0, TAU); c.stroke();
    }
    c.restore();
  }

  // Coin: visible face radius `radius` (world units). Sprite is 2.56 x the face radius.
  function drawCoin(c, x, y, rot, radius, alpha, glint, squashX, shadow) {
    if (!(radius > .2)) return;
    const o = alpha == null ? 1 : clamp(alpha, 0, 1);
    if (o <= .01) return;
    const sq = squashX == null ? 1 : squashX;
    c.save();
    c.globalAlpha = o;
    if (shadow !== false) {
      c.fillStyle = 'rgba(6,3,1,' + (0.44 * o).toFixed(3) + ')';
      c.save(); c.translate(x + radius * .12, y + radius * .33); c.scale(1, .4);
      c.beginPath(); c.arc(0, 0, radius * .98, 0, TAU); c.fill(); c.restore();
    }
    c.translate(x, y); c.rotate(rot || 0); c.scale(sq, 1);
    const sprite = spr.coin;
    if (sprite) {
      const half = radius * 1.28;

      c.drawImage(sprite.cv, -half, -half, half * 2, half * 2);
    } else {
      const g = c.createRadialGradient(-.3 * radius, -.34 * radius, radius * .05, 0, 0, radius * 1.05);
      g.addColorStop(0, '#fffbe0'); g.addColorStop(.35, rgba(coinLook.m, 1)); g.addColorStop(.85, rgba(coinLook.d, 1)); g.addColorStop(1, rgba(mulc(coinLook.d, .7), 1));
      c.fillStyle = g; c.beginPath(); c.arc(0, 0, radius, 0, TAU); c.fill();
      c.lineWidth = Math.max(.3, radius * .08); c.strokeStyle = 'rgba(80,40,6,0.85)'; c.beginPath(); c.arc(0, 0, radius - .1, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.arc(-.32 * radius, -.36 * radius, .22 * radius, 0, TAU); c.fill();
    }
    if (glint && glint > .03) {
      const gx = -radius * .36, gy = -radius * .4, gr = radius * (.35 + .55 * glint);
      c.globalCompositeOperation = 'lighter';
      const g = c.createRadialGradient(gx, gy, 0, gx, gy, gr);
      g.addColorStop(0, 'rgba(255,255,246,' + (.95 * glint).toFixed(3) + ')');
      g.addColorStop(.35, 'rgba(255,238,170,' + (.5 * glint).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(255,220,120,0)');
      c.fillStyle = g; c.beginPath(); c.arc(gx, gy, gr, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(255,255,250,' + (.9 * glint).toFixed(3) + ')'; c.lineCap = 'round';
      c.lineWidth = Math.max(.14, radius * .07);
      c.beginPath(); c.moveTo(gx - gr * 1.25, gy); c.lineTo(gx + gr * 1.25, gy); c.moveTo(gx, gy - gr * 1.25); c.lineTo(gx, gy + gr * 1.25); c.stroke();
    }
    c.restore();
  }

  function drawPile(c, dt) {
    if (pile.length) {
      c.save();
      c.beginPath(); c.arc(0, 0, 98.6, 0, TAU); c.clip();
      for (let i = pile.length - 1; i >= 0; i--) {
        const a = pile[i];
        if (!a.set) continue;
        const o = pileSlot(i), rad = COIN_VIS * (.95 + .1 * (((i * 7) % 5) / 4));
        drawCoin(c, o.x, o.y, a.rot, rad, 1, 0, 1, true);
      }
      c.restore();
    }
    for (let i = lifts.length - 1; i >= 0; i--) {
      const o = lifts[i];
      o.age += dt;
      if (o.age < o.dl) continue;
      const l = clamp((o.age - o.dl) / o.dur, 0, 1), n = l * l * (3 - 2 * l), s = 1 - n;
      const mx = (o.sx + o.tx) / 2, my = Math.min(o.sy, o.ty) - 16;
      const x = s * s * o.sx + 2 * s * n * mx + n * n * o.tx, y = s * s * o.sy + 2 * s * n * my + n * n * o.ty;
      if (l >= 1) {
        if (pile[o.slot]) pile[o.slot].set = true;
        addParts(o.tx, o.ty, 2, 4, 16, .12, .24, .8, 1.4, [255, 236, 170], .9, 11);
        scorePulse = Math.max(scorePulse, .5);
        lifts.splice(i, 1);
      } else {
        const rad = COIN_VIS * (1 + .25 * Math.sin(Math.PI * l));
        drawCoin(c, x, y, 9 * o.age, rad, .96, 0, 1, true);
      }
    }
  }

  // ------------------------------------------------------------ ember-iron sweeper bars
  function blitRod(c, x0, x1) {
    const L = x1 - x0;
    if (!(L > .2)) return;
    const s = spr.ember;
    if (!s) {
      const g = c.createLinearGradient(0, -BAR_H / 2, 0, BAR_H / 2);
      g.addColorStop(0, '#1a0c08'); g.addColorStop(.35, '#8a2c0c'); g.addColorStop(.5, '#ff8a2a'); g.addColorStop(.65, '#8a2c0c'); g.addColorStop(1, '#140a08');
      c.fillStyle = g; roundRectPath(c, x0, -BAR_H / 2, L, BAR_H, BAR_H * .42); c.fill();
      return;
    }
    const sw = s.cv.width, sh = s.cv.height, dh = s.h, ppu = s.ppu || spr.ppu;
    const cap = Math.min(L / 2, 5.8);
    if (L <= cap * 2 + .2) { c.drawImage(s.cv, 0, 0, sw, sh, x0, -dh / 2, L, dh); return; }
    const srcCap = Math.max(1, Math.round(cap * ppu));
    c.drawImage(s.cv, 0, 0, srcCap, sh, x0, -dh / 2, cap, dh);
    c.drawImage(s.cv, srcCap, 0, Math.max(1, sw - srcCap * 2), sh, x0 + cap, -dh / 2, L - cap * 2, dh);
    c.drawImage(s.cv, sw - srcCap, 0, srcCap, sh, x1 - cap, -dh / 2, cap, dh);
  }
  function barShadow(c, angle, r0, r1) {
    const ca = Math.cos(angle), sa = Math.sin(angle), N = 6;
    for (let k = 0; k < N; k++) {
      const u = k / (N - 1), dx = 2.0 - 1.2 * u, dy = 3.2 - 1.3 * u, w = BAR_H + 3.4 - 3.0 * u, al = .10 + .12 * u + .28 * u * u;
      c.strokeStyle = 'rgba(3,4,6,' + al.toFixed(3) + ')';
      c.lineWidth = Math.max(.8, w); c.lineCap = 'round';
      c.beginPath(); c.moveTo(ca * r0 + dx, sa * r0 + dy); c.lineTo(ca * r1 + dx, sa * r1 + dy); c.stroke();
    }
  }
  const hzAngles = [];
  function drawHazards(c, hazards, dt, tAnim, status) {
    if (!Array.isArray(hazards) || !hazards.length) return;
    for (let idx = 0; idx < hazards.length; idx++) {
      const h = hazards[idx];
      if (!h) continue;
      let gs = clamp(Number.isFinite(h.gapStart) ? h.gapStart : 0, 0, ARENA), ge = clamp(Number.isFinite(h.gapEnd) ? h.gapEnd : ARENA, 0, ARENA);
      if (ge < gs) { const tmp = gs; gs = ge; ge = tmp; }
      const ang = Number(h.angle) || 0;
      if (ge - gs < 1.2) { hzAngles[idx] = ang; continue; }
      const r0 = gs - HIT_R, r1 = ge + HIT_R, len = r1 - r0;
      // angular speed from the last frame, for the motion trail
      let omega = 0;
      if (Number.isFinite(hzAngles[idx]) && dt > 0) {
        let da = ang - hzAngles[idx];
        while (da > Math.PI) da -= TAU;
        while (da < -Math.PI) da += TAU;
        omega = clamp(da / Math.max(dt, .004), -14, 14);
      }
      hzAngles[idx] = ang;
      const pulse = .5 + .5 * Math.sin(9 * tAnim + idx * 1.7);
      // fading fire trail behind the moving bar
      if (Math.abs(omega) > .25) {
        c.save();
        c.globalCompositeOperation = 'lighter';
        for (let g = 1; g <= 5; g++) {
          const ghost = ang - omega * g * .042, al = .40 * (1 - g / 6.5) * Math.min(1, Math.abs(omega) / 1.1);
          c.save(); c.rotate(ghost);
          c.fillStyle = 'rgba(255,' + Math.round(104 + 16 * g) + ',36,' + al.toFixed(3) + ')';
          roundRectPath(c, r0 + 9, -BAR_H * .34, Math.max(2, len - 18), BAR_H * .68, BAR_H * .34); c.fill();
          c.restore();
        }
        c.restore();
      }
      barShadow(c, ang, r0, r1);
      c.save();
      c.rotate(ang);
      blitRod(c, r0, r1);
      // heat: additive bloom, molten core line and hot end radiance
      c.globalCompositeOperation = 'lighter';
      const bx0 = r0 + 9.5, bx1 = r1 - 9.5, bl = bx1 - bx0;
      if (bl > 1.5) {
        const bloom = c.createLinearGradient(0, -BAR_H * 1.1, 0, BAR_H * 1.1);
        bloom.addColorStop(0, 'rgba(255,90,20,0)');

/*R14F18*/

/*R14F19*/

/*R14F20*/

/*R14F21*/

/*R14F22*/

/*R14F23*/

/*R14F24*/

