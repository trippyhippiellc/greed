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

/*R14F16*/

/*R14F17*/

/*R14F18*/

/*R14F19*/

/*R14F20*/

/*R14F21*/

/*R14F22*/

/*R14F23*/

/*R14F24*/

