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

/*R14F23*/

/*R14F24*/

