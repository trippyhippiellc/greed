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

