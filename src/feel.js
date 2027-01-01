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

/*R14F22*/

/*R14F23*/

/*R14F24*/

