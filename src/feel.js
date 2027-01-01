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

