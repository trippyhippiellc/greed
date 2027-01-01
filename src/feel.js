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

/*R14F19*/

/*R14F20*/

/*R14F21*/

/*R14F22*/

/*R14F23*/

/*R14F24*/

