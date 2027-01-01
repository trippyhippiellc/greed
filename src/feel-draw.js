// GREED feel-draw.js (round 15): pure drawing helpers split out of createRenderer
// (fuse trough HUD, gummy player dot, coin/particles, flame). State comes in through E getters.
import { TAU, DOT_R, SLAB_FONT, LABEL_FONT, CANDLE, clamp, rgba, mixc, mulc, whitec, hsl2rgb, roundRectPath } from './feel-base.js';
import { R15_CREAM, R15_HI, R15_EMBER_HOT, R15_EMBER_L, R15_EMBER_D } from './feel-art.js';

export function makeDrawHelpers(E) {
  function drawFlame(c, tAnim, ratio, out, fuseVal) {
    const P = E.themeP;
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
    c.strokeStyle = 'rgba(24,11,6,0.5)'; c.lineWidth = 0.42; c.lineJoin = 'round'; c.stroke();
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

  function drawParts(c) {
    for (let i = 0; i < E.parts.length; i++) {
      const a = E.parts[i], o = clamp(a.l / a.m, 0, 1), age = 1 - o;
      if (a.k === 5) {
        const alpha = a.age < .05 ? a.age / .05 : 1;
        E.drawCoin(c, a.x, a.y, a.rot || 0, a.z * (.72 + .28 * Math.min(1, 8 * a.age)), alpha, 0, 1, true);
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

  function drawPlayer(c, st, tAnim) {
    const pl = st.player;
    if (!pl || !Number.isFinite(pl.x) || !Number.isFinite(pl.y)) return;
    const x = DOT_R * (E.spr.dotSc || 1), chew = clamp(E.dotLook.chew, 0, 1);
    const g = st.status === 'ready' ? 2.2 : 1;
    const wob = (.045 * Math.sin(5.2 * tAnim) + .025 * Math.sin(3.3 * tAnim + 1)) * g * (.35 + .65 * chew);
    const flag = E.dotLook.flag, ghost = flag === 2;
    const col = flag === 1 ? hsl2rgb((.14 * tAnim) % 1, .94, .62) : E.dotLook.m;
    const sx = clamp(1 - .2 * E.turnP - .36 * E.rimBump + .5 * wob - .15 * E.coinPulse, .55, 1.5);
    const sy = clamp(1 + .24 * E.turnP + .32 * E.rimBump - .45 * wob + .13 * E.coinPulse, .55, 1.5);
    // speed trail beads
    if (st.status === 'playing' && !ghost) {
      const last = E.trailPts.length ? E.trailPts[E.trailPts.length - 1] : null;
      if (!last || Math.hypot(pl.x - last.x, pl.y - last.y) > .55) {
        E.trailPts.push({ x: pl.x, y: pl.y });
        if (E.trailPts.length > 12) E.trailPts.shift();
      }
      while (E.trailPts.length > 1 && Math.hypot(pl.x - E.trailPts[0].x, pl.y - E.trailPts[0].y) > 2.6 * x) E.trailPts.shift();
      c.save();
      for (let i = 0; i < E.trailPts.length; i++) {
        const a = E.trailPts[i], o = (i + 1) / E.trailPts.length;
        c.globalAlpha = .2 * Math.pow(o, 1.5);
        c.fillStyle = rgba(mixc(col, E.dotLook.l, .35), 1);
        c.beginPath(); c.arc(a.x, a.y, x * (.4 + .5 * o), 0, TAU); c.fill();
      }
      c.restore();
    }
    // contact shadow
    c.fillStyle = 'rgba(6,3,1,0.46)';
    c.save(); c.translate(pl.x - .26 * x, pl.y + .4 * x); c.scale(1, .5);
    c.beginPath(); c.arc(0, 0, x * 1.04, 0, TAU); c.fill(); c.restore();
    // body
    c.save();
    if (ghost) c.globalAlpha = .84;
    c.translate(pl.x, pl.y); c.rotate(E.smAngle === null ? 0 : E.smAngle); c.scale(sx, sy);
    const k = E.spr.dotSc || 1;
    let sp = E.spr.gummy;
    if (flag === 1 && E.spr.rainbows && E.spr.rainbows.length) sp = E.spr.rainbows[Math.floor((((.14 * tAnim) % 1 + 1) % 1) * E.spr.rainbows.length) % E.spr.rainbows.length];
    if (sp) {
      const bx = sp.box * k;
      c.drawImage(sp.cv, -bx, -bx, 2 * bx, 2 * bx);
    } else {
      c.fillStyle = rgba(mixc(col, [28, 14, 8], .12), .96); c.beginPath(); c.arc(0, 0, x + 1.25, 0, TAU); c.fill();
      c.lineWidth = .5; c.strokeStyle = 'rgba(18,9,4,0.6)'; c.beginPath(); c.arc(0, 0, x + 1.5, 0, TAU); c.stroke();
      const gr = c.createRadialGradient(-.34 * x, -.4 * x, .04 * x, 0, 0, 1.06 * x);
      gr.addColorStop(0, '#ffffff'); gr.addColorStop(.14, rgba(mixc(col, E.dotLook.l, .8), 1)); gr.addColorStop(.46, rgba(mixc(col, E.dotLook.l, .18), 1));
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
    const open = clamp(.16 + .84 * E.turnP + .22 * E.munch + .25 * E.coinPulse, 0, 1.18);
    const F = .68 * x, Bw = x * (.15 + .09 * open), G = x * (.055 + .33 * open);
    c.save(); c.translate(F, 0);
    c.fillStyle = 'rgba(30,12,8,0.97)';
    c.save(); c.scale(1, G / Bw); c.beginPath(); c.arc(0, 0, Bw, 0, TAU); c.fill(); c.restore();
    if (open > .42) {
      c.fillStyle = 'rgba(224,86,106,0.92)';
      c.save(); c.translate(.1, .42 * G); c.scale(1, .62); c.beginPath(); c.arc(0, 0, .62 * Bw, 0, TAU); c.fill(); c.restore();
      c.strokeStyle = rgba(whitec(E.dotLook.l, .4), .5); c.lineWidth = .45; c.lineCap = 'round';
      c.beginPath(); c.arc(0, 0, Bw, .5, 1.3); c.stroke();
    }
    c.restore();
    c.restore();
    // bank grace pop + shield
    const o = whitec(E.accent, .55), r = whitec(E.accent, .82);
    if (E.gracePop > 0) {
      const e = clamp(E.gracePop / .24, 0, 1), a2 = e * e, rad = x + 2.5 + 15 * (1 - e);
      c.save();
      const gr = c.createRadialGradient(E.graceX, E.graceY, 0, E.graceX, E.graceY, rad);
      gr.addColorStop(0, 'rgba(255,252,244,' + (.8 * a2).toFixed(3) + ')'); gr.addColorStop(.55, rgba(r, .45 * a2)); gr.addColorStop(1, rgba(r, 0));
      c.fillStyle = gr; c.beginPath(); c.arc(E.graceX, E.graceY, rad, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(255,252,244,' + (.9 * e).toFixed(3) + ')'; c.lineWidth = 1.2 + 1.4 * e;
      c.beginPath(); c.arc(E.graceX, E.graceY, x + 1.6 + 8 * (1 - e), 0, TAU); c.stroke();
      c.restore();
    }
    if (E.graceT > 0) {
      const i = clamp(E.graceT / E.graceMax, 0, 1), s = clamp((1 - i) / .06, 0, 1) * clamp((i - .03) / .24, 0, 1);
      if (s > .01) {
        const d = x, f = d + 4.4 + .35 * Math.sin(7 * tAnim);
        c.save(); c.translate(pl.x, pl.y);
        const h = c.createRadialGradient(0, 0, .55 * d, 0, 0, 1.06 * f);
        h.addColorStop(0, rgba(r, .08 * s)); h.addColorStop(.78, rgba(r, .28 * s)); h.addColorStop(.94, rgba(whitec(E.accent, .75), .55 * s)); h.addColorStop(1, rgba(r, 0));
        c.fillStyle = h; c.beginPath(); c.arc(0, 0, 1.06 * f, 0, TAU); c.fill();
        c.strokeStyle = rgba(E.accentStrong, .2 * s); c.lineWidth = 6.4; c.beginPath(); c.arc(0, 0, f, 0, TAU); c.stroke();
        c.strokeStyle = rgba(o, .92 * s + .04); c.lineWidth = 2.6; c.beginPath(); c.arc(0, 0, f, 0, TAU); c.stroke();
        c.strokeStyle = 'rgba(255,252,244,' + (.95 * s + .03).toFixed(3) + ')'; c.lineWidth = 1; c.beginPath(); c.arc(0, 0, f, 0, TAU); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,' + (.9 * s).toFixed(3) + ')'; c.lineWidth = .9; c.lineCap = 'round';
        c.beginPath(); c.arc(0, 0, .74 * f, -2.55, -1.65); c.stroke(); c.beginPath(); c.arc(0, 0, .74 * f, -1.42, -1.22); c.stroke();
        c.fillStyle = 'rgba(255,255,255,' + (.7 * s).toFixed(3) + ')'; c.beginPath(); c.arc(.48 * -f, .56 * -f, .8, 0, TAU); c.fill();
        c.restore();
      }
    }
  }

  function drawFuseHud(c, st, tAnim, ratio, out, dt) {
    const W = E.B.w, ui = E.B.ui, ss = E.B.ss;
    const left = ss.left + 18 * ui, right = W - ss.right - 18 * ui, mid = (left + right) / 2;
    const colText = rgba(R15_CREAM, 0.96), colDim = rgba(R15_CREAM, 0.74);
    const status = String(st.status || '');
    c.save();
    if (status === 'over') c.globalAlpha = .45;
    let y = E.B.hudY;
    if (!E.hasHudDom()) {
      // canvas fallback (no HUD DOM): the same hand-made plate in slab type
      const a0 = ss.top + 10 * ui, f1 = Math.round(11 * ui), f2 = Math.round(26 * ui), f3 = Math.round(1.35 * f2);
      c.textBaseline = 'top'; c.font = '400 ' + f1 + 'px ' + SLAB_FONT; c.fillStyle = colDim;
      c.textAlign = 'left'; c.fillText('SCORE', left, a0);
      c.textAlign = 'center'; c.fillText('POT', mid, a0);
      c.textAlign = 'right'; c.fillText('TIER', right, a0);
      const gy = a0 + f1 + 5 * ui;
      c.save(); c.translate(left, gy + f2 / 2); c.scale(1 + .14 * E.scorePulse, 1 + .14 * E.scorePulse);
      c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = '400 ' + f2 + 'px ' + SLAB_FONT; c.fillStyle = colText;
      c.fillText(String(Math.round(E.hudScore)), 0, 0); c.restore();
      c.save(); c.translate(mid, gy + f3 / 2); c.scale(1 + .16 * E.potPulse, 1 + .16 * E.potPulse);
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '400 ' + f3 + 'px ' + SLAB_FONT;
      c.fillStyle = rgba(R15_HI, E.pileAmt < .5 ? .6 : 1); c.fillText(String(Math.round(E.hudPot)), 0, 0); c.restore();
      c.textAlign = 'right'; c.textBaseline = 'middle'; c.font = '400 ' + f2 + 'px ' + SLAB_FONT; c.fillStyle = rgba(R15_HI, 1);
      c.fillText(String(Math.max(0, Math.floor(Number(st.tier) || 0))), right, gy + f2 / 2);
      y = gy + f3 + 8 * ui;
    }
    const fv = Math.max(0, Number(st.fuse) || 0);
    const danger = (ratio <= .3 && status === 'playing') || (ratio <= .3 && status !== 'over' && ratio > 0);
    const warn = !danger && ratio <= .55;
    const wave = Math.sin(TAU * E.lowBeat);
    const beat = danger ? (.72 + .28 * wave) : 1;
    const xw = Math.min(right - left, 430 * ui), x0 = mid - xw / 2;
    const TH = Math.max(16, Math.round(18 * ui)), top = y, cy = top + TH / 2, cordH = TH * .56;
    const bx0 = x0 + 10 * ui, bx1 = x0 + xw - 10 * ui, bl = Math.max(1, bx1 - bx0);
    const tipX = bx0 + bl * clamp(ratio, 0, 1);

    // Aged brass trough: dark cavity, heavy ink edge, a stamped tick every eighth.
    let g = c.createLinearGradient(0, top, 0, top + TH);
    g.addColorStop(0, 'rgba(10,6,3,0.95)'); g.addColorStop(.34, 'rgba(32,18,10,0.96)'); g.addColorStop(.72, 'rgba(58,36,18,0.96)'); g.addColorStop(1, 'rgba(16,9,5,0.97)');
    c.fillStyle = g; roundRectPath(c, x0, top, xw, TH, Math.min(7 * ui, TH / 2)); c.fill();
    g = c.createLinearGradient(0, top - 1, 0, top + TH + 1);
    g.addColorStop(0, rgba(R15_HI, 0.84)); g.addColorStop(.22, rgba([186, 136, 66], 0.7)); g.addColorStop(.58, rgba([92, 62, 28], 0.7)); g.addColorStop(.88, rgba([26, 14, 7], 0.84)); g.addColorStop(1, rgba([8, 4, 2], 0.95));
    c.lineWidth = Math.max(1.4, 1.7 * ui); c.strokeStyle = g;
    roundRectPath(c, x0, top, xw, TH, Math.min(7 * ui, TH / 2)); c.stroke();
    c.lineWidth = Math.max(0.8, 0.9 * ui); c.strokeStyle = 'rgba(8,4,2,0.9)';
    roundRectPath(c, x0 - 1.2, top - 1.2, xw + 2.4, TH + 2.4, Math.min(8.4 * ui, TH / 2 + 1.2)); c.stroke();
    c.save();
    roundRectPath(c, x0 + 2.2, top + 2.2, xw - 4.4, TH - 4.4, Math.max(2, Math.min(5 * ui, TH / 2 - 2.2))); c.clip();
    g = c.createLinearGradient(0, top, 0, top + 5 * ui);
    g.addColorStop(0, 'rgba(0,0,0,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.fillRect(x0, top, xw, 5 * ui);
    // stamped eighth marks on the trough floor
    for (let k = 1; k < 8; k++) {
      const mx = bx0 + bl * (k / 8);
      c.strokeStyle = 'rgba(222, 190, 130, 0.2)'; c.lineWidth = Math.max(0.8, ui);
      c.beginPath(); c.moveTo(mx, top + 2.5 * ui); c.lineTo(mx, top + 5.6 * ui); c.stroke();
    }
    // spent ash twine (right of the burning tip)
    if (bx1 - tipX > .6) {
      const ay = cy - cordH * .34, ah = cordH * .68;
      g = c.createLinearGradient(0, ay, 0, ay + ah);
      g.addColorStop(0, '#cfc2a8'); g.addColorStop(.4, '#9c8f78'); g.addColorStop(.82, '#5f5646'); g.addColorStop(1, '#3a3329');
      c.fillStyle = g; roundRectPath(c, tipX, ay, bx1 - tipX, ah, ah / 2); c.fill();
      c.strokeStyle = 'rgba(30, 22, 14, 0.5)'; c.lineCap = 'round';
      const stp = Math.max(5.5 * ui, 7);
      for (let fx = tipX + stp * .7, n = 0; fx < bx1 - 3 * ui && n < 46; fx += stp, n++) {
        c.lineWidth = Math.max(0.7, 0.9 * ui);
        c.beginPath(); c.moveTo(fx - stp * .22, ay + ah * .82); c.lineTo(fx + stp * .22, ay + ah * .18); c.stroke();
      }
      c.strokeStyle = 'rgba(246,236,214,0.4)'; c.lineWidth = Math.max(0.45, 0.5 * ui);
      c.beginPath(); c.moveTo(tipX + 1.5, ay + 0.5); c.lineTo(Math.max(tipX + 2, bx1 - 2), ay + 0.5); c.stroke();
    }
    // live twine (left of the tip): cream cord with an oxblood thread wound through it
    if (tipX - bx0 > .6) {
      const ly = cy - cordH * .46, lh = cordH * .92;
      g = c.createLinearGradient(0, ly, 0, ly + lh);
      g.addColorStop(0, '#3a2614'); g.addColorStop(.26, '#b98c56'); g.addColorStop(.5, '#e6c690'); g.addColorStop(.76, '#966a3c'); g.addColorStop(1, '#2a1a0e');
      c.fillStyle = g; roundRectPath(c, bx0, ly, tipX - bx0, lh, cordH * .42); c.fill();
      c.lineCap = 'round';
      const stp = Math.max(4.4, 5.2 * ui);
      for (let p = bx0 + stp * .6; p < tipX + stp * .2; p += stp) {
        c.strokeStyle = 'rgba(92, 20, 22, 0.72)'; c.lineWidth = Math.max(0.9, 1.15 * ui);
        c.beginPath(); c.moveTo(p - stp * .2, ly + lh * .88); c.lineTo(p + stp * .28, ly + lh * .12); c.stroke();
        c.strokeStyle = 'rgba(255, 232, 184, 0.3)'; c.lineWidth = Math.max(0.45, 0.55 * ui);
        c.beginPath(); c.moveTo(p + stp * .02, ly + lh * .84); c.lineTo(p + stp * .46, ly + lh * .14); c.stroke();
      }
      const sc = Math.min(26 * ui, tipX - bx0);
      if (sc > 1.5) {
        g = c.createLinearGradient(tipX - sc, 0, tipX, 0);
        g.addColorStop(0, 'rgba(16, 8, 4, 0)'); g.addColorStop(.5, 'rgba(16, 8, 4, 0.55)'); g.addColorStop(1, 'rgba(12, 5, 2, 0.92)');
        c.fillStyle = g; c.fillRect(tipX - sc, ly - 1, sc, lh + 2);
      }
    }
    // burning tip: a small cracked ember chunk, cream-hot centre, a few sparks (no haze)
    if (ratio > 0.001) {
      const jig = Math.sin(19 * tAnim) * 0.6 * ui;
      const er = Math.max(2.0, cordH * .34);
      c.fillStyle = 'rgba(20, 10, 6, 0.95)';
      c.beginPath(); c.moveTo(tipX - er * 2.2, cy - er * 1.15); c.lineTo(tipX + er * 1.4, cy - er * 1.4); c.lineTo(tipX + er * 2.0 + jig, cy - er * 0.2); c.lineTo(tipX + er * 1.2, cy + er * 1.35); c.lineTo(tipX - er * 2.2, cy + er * 1.1); c.closePath(); c.fill();
      c.fillStyle = rgba(R15_EMBER_D, 0.95);
      c.beginPath(); c.moveTo(tipX - er * 1.5, cy - er * 0.8); c.lineTo(tipX + er * 0.7, cy - er * 1.0); c.lineTo(tipX + er * 1.3 + jig, cy); c.lineTo(tipX + er * 0.5, cy + er * 0.95); c.lineTo(tipX - er * 1.5, cy + er * 0.75); c.closePath(); c.fill();
      c.fillStyle = rgba(R15_EMBER_L, 0.96);
      c.beginPath(); c.moveTo(tipX - er * 1.0, cy - er * 0.5); c.lineTo(tipX + er * 0.45, cy - er * 0.62); c.lineTo(tipX + er * 0.86 + jig, cy + er * 0.05); c.lineTo(tipX + er * 0.3, cy + er * 0.62); c.lineTo(tipX - er * 1.0, cy + er * 0.48); c.closePath(); c.fill();
      c.fillStyle = rgba(R15_EMBER_HOT, 0.88 + 0.12 * Math.sin(21 * tAnim));
      c.beginPath(); c.ellipse(tipX - er * 0.08, cy + er * 0.05, er * 0.6, er * 0.52, 0.2, 0, TAU); c.fill();
      // a small hand-drawn flame when the fuse is in danger
      if (danger) {
        const fh = (er * 2.2) * (.6 + .4 * (1 - ratio / .3)) * (0.9 + 0.1 * Math.sin(27 * tAnim));
        c.fillStyle = rgba(R15_EMBER_L, 0.92);
        c.beginPath(); c.moveTo(tipX - er * 0.4, cy - er * 0.6); c.quadraticCurveTo(tipX - er * 1.2, cy - er * 0.6 - fh * 0.6, tipX + jig, cy - er * 0.4 - fh); c.quadraticCurveTo(tipX + er * 0.9, cy - er * 0.6 - fh * 0.4, tipX + er * 0.4, cy - er * 0.6); c.closePath(); c.fill();
        c.fillStyle = rgba(R15_EMBER_HOT, 0.9);
        c.beginPath(); c.moveTo(tipX - er * 0.1, cy - er * 0.5); c.quadraticCurveTo(tipX - er * 0.2, cy - er * 0.5 - fh * 0.5, tipX + jig * 0.5, cy - er * 0.3 - fh * 0.62); c.quadraticCurveTo(tipX + er * 0.3, cy - er * 0.5 - fh * 0.3, tipX + er * 0.2, cy - er * 0.5); c.closePath(); c.fill();
      }
      // sparks: short cream-amber dots
      for (let k = 0; k < 5; k++) {
        const ph = (tAnim * (1.5 + .33 * k) + k * .29) % 1;
        const sx = tipX + ph * (13 + 8 * k) * ui + Math.sin(8 * tAnim + k * 2) * 2 * ui;
        const sy = cy - 2 * ui - ph * (8 + 4 * (k % 3)) * ui + 3 * ui * ph * ph;
        const al = (1 - ph) * (danger ? 1 : .8);
        if (al <= .02) continue;
        c.fillStyle = rgba(k % 2 ? R15_EMBER_HOT : R15_EMBER_L, al);
        c.beginPath(); c.arc(sx, sy, (1.5 - 0.9 * ph) * ui, 0, TAU); c.fill();
      }
    }
    c.restore();
    // brass end clamps with ink edges and rivets
    for (let e = 0; e < 2; e++) {
      const cxp = e ? x0 + xw - 8.4 * ui : x0 + .4 * ui, cg = c.createLinearGradient(cxp, 0, cxp + 7.6 * ui, 0);
      cg.addColorStop(0, '#3a2008'); cg.addColorStop(.32, '#e2b25a'); cg.addColorStop(.56, '#96631f'); cg.addColorStop(1, '#3a1f09');
      c.fillStyle = cg; roundRectPath(c, cxp, top - 1.6 * ui, 7.6 * ui, TH + 3.2 * ui, 2.2 * ui); c.fill();
      c.strokeStyle = 'rgba(10,5,2,0.9)'; c.lineWidth = Math.max(0.8, 0.9 * ui); roundRectPath(c, cxp, top - 1.6 * ui, 7.6 * ui, TH + 3.2 * ui, 2.2 * ui); c.stroke();
      c.fillStyle = 'rgba(255,238,190,0.9)'; c.beginPath(); c.arc(cxp + 3.8 * ui, cy - TH * .2, Math.max(.8, 1.05 * ui), 0, TAU); c.fill();
      c.fillStyle = 'rgba(34,18,7,0.85)'; c.beginPath(); c.arc(cxp + 3.8 * ui, cy + TH * .2, Math.max(.8, 1.05 * ui), 0, TAU); c.fill();
    }
    // smoke wisps: thin grey curls when low or burnt out
    if (danger || out) {
      for (let k = 0; k < 3; k++) {
        const ph = (tAnim * (.5 + .12 * k) + k * .31) % 1;
        const sx = (out || ratio <= .001 ? bx1 - 6 * ui : tipX) + Math.sin(5 * tAnim + k * 2) * 4 * ui * ph + ph * ph * 10 * ui;
        const sy = top - 2 * ui - ph * 17 * ui;
        const al = Math.min(.34, (out ? .55 : E.lowFuse * .7) * ph * (1 - ph) * 2.2);
        if (al <= .012) continue;
        c.fillStyle = 'rgba(206,196,180,' + al.toFixed(3) + ')'; c.beginPath(); c.arc(sx, sy, (1.2 + 2.6 * ph) * ui, 0, TAU); c.fill();
      }
    }
    // labels: small spaced caps, crisp; time in slab type
    const fs = Math.max(10.5, Math.round(11 * ui)), ly2 = top + TH + 7 * ui + fs / 2;
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.font = '800 ' + fs + 'px ' + LABEL_FONT;
    c.fillStyle = danger ? rgba([255, 150, 122], .8 + .2 * beat) : (warn ? rgba(R15_EMBER_L, .96) : colDim);
    c.fillText('F U S E', x0, ly2);
    c.textAlign = 'right';
    c.font = Math.round(1.28 * fs) + 'px ' + SLAB_FONT;
    c.fillStyle = danger ? rgba([255, 150, 122], .9 + .1 * beat) : (warn ? rgba(R15_HI, .98) : colText);
    c.fillText(fv.toFixed(1) + 's', x0 + xw, ly2 + 0.5);
    c.restore();
  }

  return { drawFlame: drawFlame, drawParts: drawParts, drawPlayer: drawPlayer, drawFuseHud: drawFuseHud };
}
