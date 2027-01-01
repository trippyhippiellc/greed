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

/*R14F17*/

/*R14F18*/

/*R14F19*/

/*R14F20*/

/*R14F21*/

/*R14F22*/

/*R14F23*/

/*R14F24*/

