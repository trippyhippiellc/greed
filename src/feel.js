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

