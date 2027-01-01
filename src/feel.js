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

/*R14F20*/

/*R14F21*/

/*R14F22*/

/*R14F23*/

/*R14F24*/

