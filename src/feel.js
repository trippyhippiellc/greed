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

/*R14F22*/

/*R14F23*/

/*R14F24*/

