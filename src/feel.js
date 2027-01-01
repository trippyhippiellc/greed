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

        bloom.addColorStop(.3, 'rgba(255,96,24,' + (.05 + .03 * pulse).toFixed(3) + ')');
        bloom.addColorStop(.5, 'rgba(255,150,60,' + (.10 + .05 * pulse).toFixed(3) + ')');
        bloom.addColorStop(.7, 'rgba(255,96,24,' + (.05 + .03 * pulse).toFixed(3) + ')');
        bloom.addColorStop(1, 'rgba(255,90,20,0)');
        c.fillStyle = bloom; roundRectPath(c, bx0, -BAR_H * 1.1, bl, BAR_H * 2.2, BAR_H * 1.0); c.fill();
        c.fillStyle = 'rgba(255,206,120,' + (.22 + .14 * pulse).toFixed(3) + ')';
        roundRectPath(c, bx0 + 1, -BAR_H * .15, Math.max(0, bl - 2), BAR_H * .3, BAR_H * .15); c.fill();
        c.fillStyle = 'rgba(255,248,224,' + (.26 + .18 * pulse).toFixed(3) + ')';
        roundRectPath(c, bx0 + 4, -BAR_H * .07, Math.max(0, bl - 8), BAR_H * .14, BAR_H * .07); c.fill();
      }
      for (let e = 0; e < 2; e++) {
        const ex = e ? r1 - 8.5 : r0 + 8.5, er = BAR_H * (1.3 + .22 * pulse);
        const g = c.createRadialGradient(ex, 0, 0, ex, 0, er);
        g.addColorStop(0, 'rgba(255,190,100,' + (.20 + .1 * pulse).toFixed(3) + ')');
        g.addColorStop(.45, 'rgba(255,100,30,' + (.09 + .05 * pulse).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(255,80,20,0)');
        c.fillStyle = g; c.beginPath(); c.arc(ex, 0, er, 0, TAU); c.fill();
      }
      if (nearGlow > 0) {
        c.fillStyle = 'rgba(255,248,224,' + (.34 * nearGlow).toFixed(3) + ')';
        roundRectPath(c, r0 + 5, -BAR_H * .3, len - 10, BAR_H * .6, BAR_H * .3); c.fill();
      }
      c.restore();
    }
  }

  // ------------------------------------------------------------ scatter coins on the field
  function drawScatterCoins(c, st, tAnim) {
    const list = st.coins;
    if (!list || !list.length) return;
    const tState = Number(st.timeSec) || 0;
    for (let i = 0; i < list.length; i++) {
      const s = list[i];
      if (!s || !Number.isFinite(s.x) || !Number.isFinite(s.y)) continue;
      const age = tState - (Number(s.born) || 0), left = 4 - age;
      if (age < -.05 || left <= -.05) continue;
      let pop = 1, alpha = 1;
      if (age < .24) {
        const k = clamp(age / .24, 0, 1);
        pop = .58 + .42 * easeOutBack(k); alpha = Math.min(1, 2.0 * k);
      }
      if (left < .95) { const k = clamp(left / .95, 0, 1); pop *= .55 + .45 * k; alpha *= .3 + .7 * k; }
      const bob = Math.sin(2.3 * tAnim + i * 1.7) * .6;
      const rad = COIN_VIS * pop * (1 + .04 * Math.sin(5 * tAnim + 1.9 * i));
      const y = s.y + bob;
      if (coinGlow) {
        c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .34 * alpha;
        const hr = rad * 2.1;
        c.drawImage(coinGlow, s.x - hr, y - hr, hr * 2, hr * 2);
        c.restore();
      }
      const glint = Math.pow(Math.max(0, Math.sin(2.6 * tAnim + i * 2.3)), 12);
      drawCoin(c, s.x, y, .24 * Math.sin(2.2 * tAnim + 1.7 * i), rad, alpha, glint, 1 - .11 * Math.abs(Math.sin(3 * tAnim + i)), true);
    }
  }

  // ------------------------------------------------------------ particles
  function drawParts(c) {
    for (let i = 0; i < parts.length; i++) {
      const a = parts[i], o = clamp(a.l / a.m, 0, 1), age = 1 - o;
      if (a.k === 5) {
        const alpha = a.age < .05 ? a.age / .05 : 1;
        drawCoin(c, a.x, a.y, a.rot || 0, a.z * (.72 + .28 * Math.min(1, 8 * a.age)), alpha, 0, 1, true);
        continue;
      }
      if (a.k === 7) {
        const e = Math.max(.4, a.z * (.5 + .85 * (1 - o))), al = Math.min(.42, .36 * o * o);
        c.fillStyle = rgba(a.rgb, al); c.beginPath(); c.arc(a.x, a.y, e, 0, TAU); c.fill();
        c.fillStyle = 'rgba(255,255,255,' + (.1 * o).toFixed(3) + ')'; c.beginPath(); c.arc(a.x - .25 * e, a.y - .3 * e, .5 * e, 0, TAU); c.fill();
        continue;
      }
      if (a.k === 9) {
        // hot ember spark: bright head with a short glowing tail, additive
        const r = Math.max(.25, a.z * (.35 + .65 * o));
        c.save(); c.globalCompositeOperation = 'lighter';
        const tx = a.x - a.vx * .03, ty = a.y - a.vy * .03;
        const lg = c.createLinearGradient(a.x, a.y, tx, ty);
        lg.addColorStop(0, rgba(whitec(a.rgb, .45), .95 * o)); lg.addColorStop(.45, rgba(a.rgb, .7 * o)); lg.addColorStop(1, rgba(a.rgb, 0));
        c.strokeStyle = lg; c.lineWidth = r * .9; c.lineCap = 'round';
        c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(tx, ty); c.stroke();
        c.fillStyle = rgba(whitec(a.rgb, .6), o); c.beginPath(); c.arc(a.x, a.y, r * .62, 0, TAU); c.fill();
        c.restore();
        continue;
      }
      if (a.k === 10) {
        // gold shard: spinning diamond with a bright edge
        const l = Math.max(.3, a.z * (.4 + .6 * Math.sqrt(o)));
        c.save(); c.globalAlpha = Math.min(1, o * 1.4); c.translate(a.x, a.y); c.rotate(a.rot || 0); c.scale(1, .62 + .3 * Math.abs(Math.sin((a.rot || 0) * 1.3)));
        const g = c.createLinearGradient(-l, -l, l, l);
        g.addColorStop(0, rgba(whitec(a.rgb, .75), 1)); g.addColorStop(.45, rgba(a.rgb, 1)); g.addColorStop(1, rgba(mulc(a.rgb, .7), 1));
        c.fillStyle = g; c.beginPath(); c.moveTo(0, -l * 1.25); c.lineTo(l * .8, 0); c.lineTo(0, l * 1.25); c.lineTo(-l * .8, 0); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(255,252,230,' + (.7 * o).toFixed(3) + ')'; c.lineWidth = Math.max(.12, l * .12); c.lineCap = 'round';
        c.beginPath(); c.moveTo(-l * .35, -l * .4); c.lineTo(-l * .1, -l * .7); c.stroke();
        c.restore();
        c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rgba(a.rgb, .28 * o);
        c.beginPath(); c.arc(a.x, a.y, l * 1.5, 0, TAU); c.fill(); c.restore();
        continue;
      }
      if (a.k === 11) {
        // twinkle star
        const l = Math.max(.25, a.z * (.35 + .65 * o)), al = Math.min(1, o * 1.25), rot = (a.rot || 0) + age * 1.6;
        c.save(); c.translate(a.x, a.y); c.rotate(rot); c.globalCompositeOperation = 'lighter';
        c.strokeStyle = rgba(whitec(a.rgb, .4), al * .95); c.lineCap = 'round';
        c.lineWidth = Math.max(.16, l * .26);
        c.beginPath(); c.moveTo(-l * 1.3, 0); c.lineTo(l * 1.3, 0); c.moveTo(0, -l * 1.3); c.lineTo(0, l * 1.3); c.stroke();
        c.fillStyle = rgba(whitec(a.rgb, .7), al); c.beginPath(); c.arc(0, 0, l * .36, 0, TAU); c.fill();
        c.restore();
        continue;
      }
      if (a.k === 12) {
        // ember chunk: dark crust with a cooling glow

        const l = Math.max(.5, a.z * (.45 + .55 * o));
        c.save(); c.translate(a.x, a.y); c.rotate(a.rot || 0);
        const heat = Math.pow(o, 2.2);
        c.fillStyle = rgba(mixc([38, 20, 14], [150, 44, 14], heat), .96);
        c.beginPath(); c.moveTo(-l, -.55 * l); c.lineTo(.35 * l, -.95 * l); c.lineTo(l, .2 * l); c.lineTo(.15 * l, l); c.lineTo(-.8 * l, .55 * l); c.closePath(); c.fill();
        if (heat > .08) {
          c.globalCompositeOperation = 'lighter';
          c.fillStyle = rgba([255, 150, 60], .7 * heat);
          c.beginPath(); c.moveTo(-l * .55, -.2 * l); c.lineTo(.3 * l, -.55 * l); c.lineTo(.5 * l, .1 * l); c.lineTo(-.2 * l, .5 * l); c.closePath(); c.fill();
        }
        c.restore();
        continue;
      }
      if (a.k === 13) {
        // air streak for near misses
        const v = Math.hypot(a.vx, a.vy) || 1, len = Math.max(1.5, a.z * (2.2 + .05 * v));
        c.save(); c.globalCompositeOperation = 'lighter';
        c.strokeStyle = rgba(a.rgb, .5 * o * o); c.lineWidth = Math.max(.25, a.z * .3); c.lineCap = 'round';
        c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(a.x - a.vx / v * len, a.y - a.vy / v * len); c.stroke();
        c.restore();
        continue;
      }
      const l = Math.max(.2, a.z * (.35 + .65 * o));
      if (a.k === 1) {
        // sugar crystal star
        c.save(); c.translate(a.x, a.y); c.rotate((a.rot || 0) + age * 2.4 * ((i % 2) ? 1 : -1));
        c.fillStyle = rgba(a.rgb, Math.min(1, o * 1.3)); c.beginPath();
        for (let k = 0; k < 8; k++) {
          const ang = k * Math.PI / 4, rr = k % 2 ? .32 * l : l;
          if (k) c.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr); else c.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
        }
        c.closePath(); c.fill();
        c.restore();
      } else if (a.k === 2) {
        c.fillStyle = rgba(a.rgb, .72 * o); c.beginPath(); c.arc(a.x, a.y, l, 0, TAU); c.fill();
        c.fillStyle = 'rgba(255,255,255,' + (.42 * o).toFixed(3) + ')'; c.beginPath(); c.arc(a.x - .28 * l, a.y - .32 * l, .3 * l, 0, TAU); c.fill();
      } else if (a.k === 3) {
        c.fillStyle = rgba(a.rgb, .14 * o); c.beginPath(); c.arc(a.x, a.y, l, 0, TAU); c.fill();
        c.strokeStyle = rgba(a.rgb, .85 * o); c.lineWidth = .32; c.beginPath(); c.arc(a.x, a.y, l, 0, TAU); c.stroke();
        c.fillStyle = 'rgba(255,255,255,' + (.8 * o).toFixed(3) + ')'; c.beginPath(); c.arc(a.x - .32 * l, a.y - .34 * l, .24 * l, 0, TAU); c.fill();
      } else {
        c.fillStyle = rgba(a.rgb, o * o); c.beginPath(); c.arc(a.x, a.y, l, 0, TAU); c.fill();
      }
    }
  }

  // ------------------------------------------------------------ the gummy
  function drawPlayer(c, st, tAnim) {
    const pl = st.player;
    if (!pl || !Number.isFinite(pl.x) || !Number.isFinite(pl.y)) return;
    const x = DOT_R * (spr.dotSc || 1), chew = clamp(dotLook.chew, 0, 1);
    const g = st.status === 'ready' ? 2.2 : 1;
    const wob = (.045 * Math.sin(5.2 * tAnim) + .025 * Math.sin(3.3 * tAnim + 1)) * g * (.35 + .65 * chew);
    const flag = dotLook.flag, ghost = flag === 2;
    const col = flag === 1 ? hsl2rgb((.14 * tAnim) % 1, .94, .62) : dotLook.m;
    const sx = clamp(1 - .2 * turnP - .36 * rimBump + .5 * wob - .15 * coinPulse, .55, 1.5);
    const sy = clamp(1 + .24 * turnP + .32 * rimBump - .45 * wob + .13 * coinPulse, .55, 1.5);
    const glow = flag === 1 ? accentGlow : dotGlow;
    const P = 2.35 * x * (1 + .06 * Math.sin(6.5 * tAnim)) * (g > 1 ? 1.08 : 1) * (1 + .3 * coinPulse);
    if (glow) {
      c.save(); c.globalAlpha = ghost ? .28 : .5;
      c.drawImage(glow, pl.x - P, pl.y - P, 2 * P, 2 * P);
      c.restore();
    }
    // speed trail beads
    if (st.status === 'playing' && !ghost) {
      const last = trailPts.length ? trailPts[trailPts.length - 1] : null;
      if (!last || Math.hypot(pl.x - last.x, pl.y - last.y) > .55) {
        trailPts.push({ x: pl.x, y: pl.y });
        if (trailPts.length > 12) trailPts.shift();
      }
      while (trailPts.length > 1 && Math.hypot(pl.x - trailPts[0].x, pl.y - trailPts[0].y) > 2.6 * x) trailPts.shift();
      c.save();
      for (let i = 0; i < trailPts.length; i++) {
        const a = trailPts[i], o = (i + 1) / trailPts.length;
        c.globalAlpha = .2 * Math.pow(o, 1.5);
        c.fillStyle = rgba(mixc(col, dotLook.l, .35), 1);
        c.beginPath(); c.arc(a.x, a.y, x * (.4 + .5 * o), 0, TAU); c.fill();
      }
      c.restore();
    }
    // contact shadow
    c.fillStyle = 'rgba(6,3,1,0.46)';
    c.save(); c.translate(pl.x + .1 * x, pl.y + .42 * x); c.scale(1, .5);
    c.beginPath(); c.arc(0, 0, x * 1.04, 0, TAU); c.fill(); c.restore();
    // body
    c.save();
    if (ghost) c.globalAlpha = .84;
    c.translate(pl.x, pl.y); c.rotate(smAngle === null ? 0 : smAngle); c.scale(sx, sy);
    const k = spr.dotSc || 1;
    let sp = spr.gummy;
    if (flag === 1 && spr.rainbows && spr.rainbows.length) sp = spr.rainbows[Math.floor((((.14 * tAnim) % 1 + 1) % 1) * spr.rainbows.length) % spr.rainbows.length];
    if (sp) {
      const bx = sp.box * k;
      c.drawImage(sp.cv, -bx, -bx, 2 * bx, 2 * bx);
    } else {
      c.fillStyle = rgba(mixc(col, [28, 14, 8], .12), .96); c.beginPath(); c.arc(0, 0, x + 1.25, 0, TAU); c.fill();
      c.lineWidth = .5; c.strokeStyle = 'rgba(18,9,4,0.6)'; c.beginPath(); c.arc(0, 0, x + 1.5, 0, TAU); c.stroke();
      const gr = c.createRadialGradient(-.34 * x, -.4 * x, .04 * x, 0, 0, 1.06 * x);
      gr.addColorStop(0, '#ffffff'); gr.addColorStop(.14, rgba(mixc(col, dotLook.l, .8), 1)); gr.addColorStop(.46, rgba(mixc(col, dotLook.l, .18), 1));
      gr.addColorStop(.8, rgba(col, 1)); gr.addColorStop(.93, rgba(mixc(col, [28, 14, 8], .1), 1)); gr.addColorStop(1, rgba(mulc(col, .8), 1));
      c.fillStyle = gr; c.beginPath(); c.arc(0, 0, x, 0, TAU); c.fill();
    }
    // eyes
    const ew = .02 * -x, er = .44 * x, eW = .4 * x, eA = .43 * x;
    for (let e = -1; e <= 1; e += 2) {
      c.fillStyle = 'rgba(34,16,10,0.97)';
      c.save(); c.translate(ew, e * er); c.scale(1, eA / eW); c.beginPath(); c.arc(0, 0, eW, 0, TAU); c.fill(); c.restore();
      c.fillStyle = 'rgba(255,255,255,0.97)'; c.beginPath(); c.arc(ew - .3 * eW, e * er - .34 * eA, .46 * eW, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.74)'; c.beginPath(); c.arc(ew + .36 * eW, e * er + .32 * eA, .2 * eW, 0, TAU); c.fill();
    }

    // mouth: opens while eating, grins wider with the pot
    const open = clamp(.16 + .84 * turnP + .22 * munch + .25 * coinPulse, 0, 1.18);
    const F = .68 * x, Bw = x * (.15 + .09 * open), G = x * (.055 + .33 * open);
    c.save(); c.translate(F, 0);
    c.fillStyle = 'rgba(30,12,8,0.97)';
    c.save(); c.scale(1, G / Bw); c.beginPath(); c.arc(0, 0, Bw, 0, TAU); c.fill(); c.restore();
    if (open > .42) {
      c.fillStyle = 'rgba(224,86,106,0.92)';
      c.save(); c.translate(.1, .42 * G); c.scale(1, .62); c.beginPath(); c.arc(0, 0, .62 * Bw, 0, TAU); c.fill(); c.restore();
      c.strokeStyle = rgba(whitec(dotLook.l, .4), .5); c.lineWidth = .45; c.lineCap = 'round';
      c.beginPath(); c.arc(0, 0, Bw, .5, 1.3); c.stroke();
    }
    c.restore();
    c.restore();
    // bank grace pop + shield
    const o = whitec(accent, .55), r = whitec(accent, .82);
    if (gracePop > 0) {
      const e = clamp(gracePop / .24, 0, 1), a2 = e * e, rad = x + 2.5 + 15 * (1 - e);
      c.save();
      const gr = c.createRadialGradient(graceX, graceY, 0, graceX, graceY, rad);
      gr.addColorStop(0, 'rgba(255,252,244,' + (.8 * a2).toFixed(3) + ')'); gr.addColorStop(.55, rgba(r, .45 * a2)); gr.addColorStop(1, rgba(r, 0));
      c.fillStyle = gr; c.beginPath(); c.arc(graceX, graceY, rad, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(255,252,244,' + (.9 * e).toFixed(3) + ')'; c.lineWidth = 1.2 + 1.4 * e;
      c.beginPath(); c.arc(graceX, graceY, x + 1.6 + 8 * (1 - e), 0, TAU); c.stroke();
      c.restore();
    }
    if (graceT > 0) {
      const i = clamp(graceT / graceMax, 0, 1), s = clamp((1 - i) / .06, 0, 1) * clamp((i - .03) / .24, 0, 1);
      if (s > .01) {
        const d = x, f = d + 4.4 + .35 * Math.sin(7 * tAnim);
        c.save(); c.translate(pl.x, pl.y);
        const h = c.createRadialGradient(0, 0, .55 * d, 0, 0, 1.06 * f);
        h.addColorStop(0, rgba(r, .08 * s)); h.addColorStop(.78, rgba(r, .28 * s)); h.addColorStop(.94, rgba(whitec(accent, .75), .55 * s)); h.addColorStop(1, rgba(r, 0));
        c.fillStyle = h; c.beginPath(); c.arc(0, 0, 1.06 * f, 0, TAU); c.fill();
        c.strokeStyle = rgba(accentStrong, .2 * s); c.lineWidth = 6.4; c.beginPath(); c.arc(0, 0, f, 0, TAU); c.stroke();
        c.strokeStyle = rgba(o, .92 * s + .04); c.lineWidth = 2.6; c.beginPath(); c.arc(0, 0, f, 0, TAU); c.stroke();
        c.strokeStyle = 'rgba(255,252,244,' + (.95 * s + .03).toFixed(3) + ')'; c.lineWidth = 1; c.beginPath(); c.arc(0, 0, f, 0, TAU); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,' + (.9 * s).toFixed(3) + ')'; c.lineWidth = .9; c.lineCap = 'round';
        c.beginPath(); c.arc(0, 0, .74 * f, -2.55, -1.65); c.stroke(); c.beginPath(); c.arc(0, 0, .74 * f, -1.42, -1.22); c.stroke();
        c.fillStyle = 'rgba(255,255,255,' + (.7 * s).toFixed(3) + ')'; c.beginPath(); c.arc(.48 * -f, .56 * -f, .8, 0, TAU); c.fill();
        c.restore();
      }
    }
  }

  // ------------------------------------------------------------ candle flame (and fuse-out smoke)
  function drawFlame(c, tAnim, ratio, out, fuseVal) {
    const P = themeP;
    const wx = CANDLE.x + .3, wy = CANDLE.y - CANDLE.h - 3.1;
    if (out) {
      c.save();
      const g2 = c.createLinearGradient(0, wy, 0, wy - 27);
      g2.addColorStop(0, 'rgba(232,224,214,0.75)'); g2.addColorStop(.55, 'rgba(214,206,196,0.4)'); g2.addColorStop(1, 'rgba(210,202,192,0)');
      c.strokeStyle = g2; c.lineWidth = 1.15; c.lineCap = 'round'; c.beginPath();
      for (let i = 0; i <= 16; i++) {
        const yk = i / 16, py = wy - 27 * yk, px = wx + Math.sin(1.6 * tAnim + yk * 5 - .4) * (.35 + 2.9 * yk) + .7 * yk * Math.sin(2.7 * tAnim - 2.2 * yk);
        if (i) c.lineTo(px, py); else c.moveTo(px, py);
      }
      c.stroke();
      c.fillStyle = 'rgba(255,120,36,' + clamp(.34 + .2 * Math.sin(5 * tAnim), 0, 1).toFixed(3) + ')';
      c.beginPath(); c.arc(wx, wy + .4, .85, 0, TAU); c.fill();
      c.fillStyle = 'rgba(120,104,92,0.5)'; c.beginPath(); c.arc(wx, wy, .55, 0, TAU); c.fill();
      c.restore();
      return;
    }
    const fp = P.flame || { top: [255, 182, 69], topD: [224, 96, 26], mid: [255, 138, 42], midD: [204, 72, 20], deep: [244, 89, 28], deepD: [172, 42, 18], inn: [255, 232, 140], innD: [255, 170, 74] };
    const fg1 = P.flame ? mixc(P.glow, [255, 255, 255], .25) : [255, 176, 86], fg2 = P.flame ? P.glow : [255, 150, 60];
    const f = clamp(ratio, 0, 1), rd = clamp(1 - f, 0, 1);
    const w = fuseVal > 0 ? clamp(1 - fuseVal / 2, 0, 1) : clamp((.25 - f) / .25, 0, 1);
    const h = (.3 + .7 * Math.pow(f, .8)) * (1 - .16 * w), dim = .42 + .58 * f;
    const uu = clamp((.34 - f) / .34, 0, 1);
    const gA = .5 + .5 * Math.sin(12.7 * tAnim + 1.4 * Math.sin(5.3 * tAnim));
    const G2 = .5 + .5 * Math.sin(29 * tAnim + 2.4 * Math.sin(7.1 * tAnim));
    const gb = 1 - .38 * w * G2 * G2;
    const b = 11.2 * h * (.86 + .14 * gA) * gb;
    const y = (.14 * Math.sin(6.4 * tAnim) + .36 * uu * Math.sin(14.7 * tAnim) + w * (.6 * Math.sin(22.3 * tAnim) + .4 * Math.sin(33.1 * tAnim + 1.3))) * h;
    const p = 3.3 * h * (.92 + .08 * gA) * (1 - .22 * w * G2);
    if (spr.halo) {
      const hr = 15 * h + 7;
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.globalAlpha = clamp(.26 + .42 * f + .06 * gA, 0, .9);
      c.drawImage(spr.halo, wx - hr, wy - .42 * b - hr, hr * 2, hr * 2);
      c.restore();
    }
    const m = c.createRadialGradient(wx, wy - .42 * b, 0, wx, wy - .42 * b, 19 * h + 4);
    m.addColorStop(0, rgba(fg1, .08 + .18 * f + .05 * gA * f));
    m.addColorStop(.5, rgba(fg2, .04 + .08 * f));
    m.addColorStop(1, rgba(fg2, 0));
    c.save(); c.globalCompositeOperation = 'lighter';
    c.fillStyle = m; c.beginPath(); c.arc(wx, wy - .42 * b, 19 * h + 4, 0, TAU); c.fill();
    c.restore();
    c.save(); c.translate(wx, wy);
    // blue base of the flame
    c.fillStyle = 'rgba(130,180,255,' + (.2 + .35 * dim).toFixed(3) + ')';
    c.save(); c.scale(1, .6); c.beginPath(); c.arc(0, -.9, .52 * p, 0, TAU); c.fill(); c.restore();
    const S = 5.2 * y, M = -b;
    c.beginPath(); c.moveTo(S, M); c.bezierCurveTo(.95 * p + 2.2 * y, .6 * -b, 1.12 * p, .26 * -b, .52 * p, .07 * -b);
    c.quadraticCurveTo(0, 1.6, .52 * -p, .07 * -b); c.bezierCurveTo(1.12 * -p, .26 * -b, .95 * -p + 2.2 * y, .6 * -b, S, M);
    c.closePath();
    const v = c.createLinearGradient(0, 0, 0, M);

    v.addColorStop(0, rgba(mixc(fp.top, fp.topD, rd), dim));
    v.addColorStop(.55, rgba(mixc(fp.mid, fp.midD, rd), dim));
    v.addColorStop(1, rgba(mixc(fp.deep, fp.deepD, rd), dim));
    c.fillStyle = v; c.fill();
    // inner flame
    c.beginPath(); c.moveTo(.5 * S, .56 * M); c.bezierCurveTo(.55 * p, .34 * -b, .62 * p, .16 * -b, .3 * p, .05 * -b);
    c.quadraticCurveTo(0, 1, .3 * -p, .05 * -b); c.bezierCurveTo(.62 * -p, .16 * -b, .55 * -p, .34 * -b, .5 * S, .56 * M);
    c.closePath(); c.fillStyle = rgba(mixc(fp.inn, fp.innD, rd), (.5 + .5 * f) * .96); c.fill();
    // bright hot core
    c.fillStyle = rgba(P.flame ? mixc([255, 252, 236], fp.top, .35) : [255, 250, 220], .32 + .58 * f);
    c.save(); c.scale(1, .8); c.beginPath(); c.arc(0, .16 * -b, .28 * p, 0, TAU); c.fill(); c.restore();
    c.fillStyle = 'rgba(255,255,246,' + (.3 + .5 * f).toFixed(3) + ')';
    c.save(); c.scale(1, .9); c.beginPath(); c.arc(-.06 * p, .28 * -b, .13 * p, 0, TAU); c.fill(); c.restore();
    // small smoke wisps when the fuse is in its last 2 seconds
    if (w > .01) {
      const ty = -b - 2;
      for (let k = 0; k < 3; k++) {
        const ph = (tAnim * (.62 + .14 * k) + k * .37) % 1, px = y * 1.4 + Math.sin(5 * tAnim + k * 2.1) * 2.6 * ph + ph * ph * 2.6, py = ty - ph * (12 + 4 * k), rr = 1 + 2.5 * ph, al = Math.min(.4, w * ph * (1 - ph) * 1.9);
        if (al <= .008) continue;
        c.fillStyle = 'rgba(216,206,194,' + al.toFixed(3) + ')'; c.beginPath(); c.arc(px, py, rr, 0, TAU); c.fill();
      }
    }
    c.restore();
  }
  // ------------------------------------------------------------ fuse HUD (burning ember fuse)
  let lowPulse = 0, lastState = null;

  function drawFuseHud(c, st, tAnim, ratio, out, dt) {
    const W = B.w, ui = B.ui, ss = B.ss;
    const left = ss.left + 18 * ui, right = W - ss.right - 18 * ui, mid = (left + right) / 2;
    const colText = 'rgba(255,236,208,0.95)', colDim = 'rgba(255,226,192,0.8)';
    const status = String(st.status || '');
    c.save();
    if (status === 'over') c.globalAlpha = .45;
    let y = B.hudY;
    if (!hasHudDom()) {
      const a0 = ss.top + 10 * ui, f1 = Math.round(11 * ui), f2 = Math.round(26 * ui), f3 = Math.round(1.35 * f2);
      c.textBaseline = 'top'; c.font = '800 ' + f1 + 'px ' + FONT; c.fillStyle = colDim;
      c.textAlign = 'left'; c.fillText('SCORE', left, a0);
      c.textAlign = 'center'; c.fillText('POT', mid, a0);
      c.textAlign = 'right'; c.fillText('TIER', right, a0);
      const gy = a0 + f1 + 5 * ui;
      c.save(); c.translate(left, gy + f2 / 2); c.scale(1 + .14 * scorePulse, 1 + .14 * scorePulse);
      c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = '900 ' + f2 + 'px ' + FONT; c.fillStyle = colText;
      c.fillText(String(Math.round(hudScore)), 0, 0); c.restore();
      c.save(); c.translate(mid, gy + f3 / 2); c.scale(1 + .16 * potPulse, 1 + .16 * potPulse);
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 ' + f3 + 'px ' + FONT;
      c.fillStyle = rgba(whitec(accent, .35), pileAmt < .5 ? .6 : 1); c.fillText(String(Math.round(hudPot)), 0, 0); c.restore();
      c.textAlign = 'right'; c.textBaseline = 'middle'; c.font = '900 ' + f2 + 'px ' + FONT; c.fillStyle = rgba(whitec(accent, .35), 1);
      c.fillText(String(Math.max(0, Math.floor(Number(st.tier) || 0))), right, gy + f2 / 2);
      y = gy + f3 + 8 * ui;
    }
    const fv = Math.max(0, Number(st.fuse) || 0);
    const danger = ratio <= .3 && status === 'playing' || (ratio <= .3 && status !== 'over' && ratio > 0);
    const warn = !danger && ratio <= .55;
    const fcol = danger ? [255, 88, 64] : warn ? [255, 164, 60] : accent;
    const wave = Math.sin(TAU * lowBeat);
    const beat = danger ? (.74 + .26 * wave) : 1;
    const xw = Math.min(right - left, 430 * ui), x0 = mid - xw / 2;
    const TH = Math.max(16, Math.round(18 * ui)), top = y, cy = top + TH / 2, cordH = TH * .58;
    const bx0 = x0 + 9 * ui, bx1 = x0 + xw - 9 * ui, bl = Math.max(1, bx1 - bx0);
    const tipX = bx0 + bl * clamp(ratio, 0, 1);
    // danger glow around the trough (pulses with the beat)
    if (danger) {
      c.save(); c.globalCompositeOperation = 'lighter';
      const g = c.createRadialGradient(mid, cy, xw * .16, mid, cy, xw * .66);
      g.addColorStop(0, rgba([255, 70, 46], 0));
      g.addColorStop(.58, rgba([255, 70, 46], (.10 + .22 * lowPulse) * beat));
      g.addColorStop(1, rgba([255, 70, 46], 0));
      c.fillStyle = g; roundRectPath(c, x0 - 34 * ui, top - 30 * ui, xw + 68 * ui, TH + 60 * ui, (TH + 60 * ui) / 2); c.fill();
      c.restore();
    }
    // brass gutter trough
    let g = c.createLinearGradient(0, top, 0, top + TH);
    g.addColorStop(0, 'rgba(10,6,3,0.94)'); g.addColorStop(.32, 'rgba(40,23,12,0.95)'); g.addColorStop(.7, 'rgba(72,46,24,0.95)'); g.addColorStop(1, 'rgba(20,11,6,0.96)');
    c.fillStyle = g; roundRectPath(c, x0, top, xw, TH, TH / 2); c.fill();
    g = c.createLinearGradient(0, top - 1, 0, top + TH + 1);
    g.addColorStop(0, 'rgba(255,228,164,0.8)'); g.addColorStop(.2, 'rgba(198,142,64,0.66)'); g.addColorStop(.55, 'rgba(94,58,24,0.62)'); g.addColorStop(.86, 'rgba(28,15,6,0.78)'); g.addColorStop(1, 'rgba(8,4,2,0.94)');
    c.lineWidth = Math.max(1.2, 1.5 * ui); c.strokeStyle = danger ? rgba(mixc([196, 96, 60], [255, 130, 96], .5 + .5 * wave), .8 + .2 * beat) : g;
    roundRectPath(c, x0, top, xw, TH, TH / 2); c.stroke();
    // inside the trough: ash cord, live braided cord, ember tip, sparks
    c.save();
    roundRectPath(c, x0 + 2.2, top + 2.2, xw - 4.4, TH - 4.4, (TH - 4.4) / 2); c.clip();
    g = c.createLinearGradient(0, top, 0, top + 5 * ui);
    g.addColorStop(0, 'rgba(0,0,0,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.fillRect(x0, top, xw, 5 * ui);
    // spent ash cord (right of the burning tip)
    if (bx1 - tipX > .6) {
      const ay = cy - cordH * .36, ah = cordH * .72;
      g = c.createLinearGradient(0, ay, 0, ay + ah);
      g.addColorStop(0, '#928880'); g.addColorStop(.35, '#655d55'); g.addColorStop(.8, '#3c3630'); g.addColorStop(1, '#221d19');
      c.fillStyle = g; roundRectPath(c, tipX, ay, bx1 - tipX, ah, ah / 2); c.fill();
      c.fillStyle = 'rgba(224,216,206,0.5)';
      const stp = Math.max(7 * ui, 8);
      for (let fx = tipX + stp * .7, n = 0; fx < bx1 - 3 * ui && n < 40; fx += stp, n++) {
        const fy = ay + ah * (.18 + .5 * (((n * 5) % 7) / 7));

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

