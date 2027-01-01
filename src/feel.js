/*R14F00*/

/*R14F01*/

/*R14F02*/

/*R14F03*/

/*R14F04*/

/*R14F05*/

/*R14F06*/

/*R14F07*/

    o.fillStyle = 'rgba(255,255,255,0.93)'; ell(46, 38, 13.5, 6.6, -0.6);
    white(64, 64, 5.8, 0.85); white(82, 82, 3.6, 0.5);
  } else if (kind === 2) {
    // wrapped sweet
    cast(64, 64, 48);
    const fin = (k) => {
      o.fillStyle = rgba(whitec(l, 0.12), 1); o.beginPath(); o.moveTo(64 + 25 * k, 64); o.lineTo(64 + 46 * k, 44); o.lineTo(64 + 43 * k, 64); o.lineTo(64 + 46 * k, 84); o.closePath(); o.fill();
      o.lineWidth = 3.2; o.strokeStyle = edge(); o.stroke();
    };
    fin(-1); fin(1);
    const body = () => { o.save(); o.translate(64, 64); o.scale(1, 0.84); o.beginPath(); o.arc(0, 0, 30.5, 0, TAU); o.restore(); };
    o.fillStyle = rad(52, 48, 42); body(); o.fill();
    o.lineWidth = 4.2; o.strokeStyle = edge(); body(); o.stroke();
    o.lineWidth = 1.8; o.strokeStyle = rgba(whitec(l, 0.5), 0.55); o.beginPath(); o.arc(64, 64, 26, -2.5, -1.7); o.stroke();
    o.fillStyle = 'rgba(255,255,255,0.5)';
    o.beginPath(); o.moveTo(50, 44); o.lineTo(58, 40); o.lineTo(75, 84); o.lineTo(67, 88); o.closePath(); o.fill();
    o.beginPath(); o.moveTo(66, 40); o.lineTo(72, 40); o.lineTo(88, 78); o.lineTo(82, 82); o.closePath(); o.fill();
    o.fillStyle = 'rgba(255,255,255,0.92)'; ell(50, 50, 14.5, 7.4, -0.6); white(79, 79, 4.2, 0.55);
  } else if (kind === 3) {
    // frosted star with sprinkles
    cast(64, 64, 48);
    o.save(); o.translate(64, 65); o.rotate(-Math.PI / 2); o.beginPath();
    for (let t = 0; t < 10; t++) {
      const e = t * Math.PI / 5, a = t % 2 ? 23 : 44;
      if (t) o.lineTo(Math.cos(e) * a, Math.sin(e) * a); else o.moveTo(Math.cos(e) * a, Math.sin(e) * a);
    }
    o.closePath(); o.restore();
    o.fillStyle = rad(52, 50, 52); o.fill();
    o.lineWidth = 4.2; o.strokeStyle = edge(); o.stroke();
    o.lineWidth = 1.8; o.strokeStyle = rgba(whitec(l, 0.55), 0.5); o.beginPath(); o.arc(64, 64, 38, -2.45, -1.75); o.stroke();
    o.fillStyle = 'rgba(255,255,255,0.85)'; ell(51, 46, 12.5, 6.4, -0.6);
    const spr = [[58, 52, 4.6, '#ff5c8a'], [76, 58, 4.2, '#6ee7ff'], [66, 70, 4.6, '#8dff6a'], [50, 70, 3.8, '#ff9a3c'], [74, 82, 4.2, '#c08bff'], [58, 88, 4, '#ff5c8a'], [82, 74, 3.2, '#6ee7ff']];
    for (let e = 0; e < spr.length; e++) {
      o.fillStyle = 'rgba(40,20,6,0.32)'; o.beginPath(); o.arc(spr[e][0] + 0.8, spr[e][1] + 1, spr[e][2], 0, TAU); o.fill();
      o.fillStyle = spr[e][3]; o.beginPath(); o.arc(spr[e][0], spr[e][1], spr[e][2], 0, TAU); o.fill();
      white(spr[e][0] - 1.2, spr[e][1] - 1.4, 1.3, 0.65);
    }
  } else {
    // glossy cherry
    cast(64, 68, 42);
    o.strokeStyle = '#3fbf5e'; o.lineWidth = 5; o.beginPath(); o.moveTo(51, 62); o.quadraticCurveTo(57, 32, 69, 24); o.stroke();
    o.beginPath(); o.moveTo(85, 60); o.quadraticCurveTo(77, 34, 69, 24); o.stroke();
    const leaf = (x, y, a) => { o.save(); o.translate(x, y); o.rotate(a); o.scale(1, 0.55); o.beginPath(); o.arc(0, 0, 15, 0, TAU); o.restore(); };
    o.fillStyle = '#63e07c'; leaf(82, 33, 0.45); o.fill();
    o.lineWidth = 3; o.strokeStyle = 'rgba(30,120,60,0.7)'; leaf(82, 33, 0.45); o.stroke();
    const berry = (x, y, a) => {
      const g = o.createRadialGradient(x - 0.36 * a, y - 0.4 * a, 0.1 * a, x, y, a);
      g.addColorStop(0, rgba(whitec(l, 0.6), 1)); g.addColorStop(0.26, rgba(l, 1)); g.addColorStop(0.5, rgba(m, 1)); g.addColorStop(0.82, rgba(mulc(m, 0.86), 1)); g.addColorStop(1, rgba(d, 1));
      o.fillStyle = g; o.beginPath(); o.arc(x, y, a, 0, TAU); o.fill();
      o.lineWidth = 4.2; o.strokeStyle = edge(); o.beginPath(); o.arc(x, y, a, 0, TAU); o.stroke();
      white(x - 0.34 * a, y - 0.4 * a, 0.32 * a, 0.92); white(x + 0.32 * a, y + 0.3 * a, 0.13 * a, 0.5);
      o.fillStyle = 'rgba(255,255,255,0.85)'; ell(x - 0.36 * a, y - 0.06 * a, 0.36 * a, 0.17 * a, -0.6);
    };
    berry(49, 85, 23.5); berry(85, 80, 19);
  }
  o.restore();
  grainOverlay(o, 0, 0, 128, 128, 0.6);
  return s;
}

// ---------------------------------------------------------------- hot ember-iron sweeper bar

// World sprite box: x -50..50, y -(BAR_H/2 + 1) .. (BAR_H/2 + 1). Painted charred iron with a
// molten orange-red core, cold dark steel end caps, rivets and pitted texture. The visual bar
// thickness stays 2 * HAZARD_HIT_R (minus the same tiny inset as before) so the hit radius and
// the look agree.
function paintEmberBar(c, P) {
  const hh = BAR_H / 2, pad = 0.55, rr = BAR_H * 0.42;
  const x0 = -50 + pad, x1 = 50 - pad, y0 = -hh + pad * 0.5, y1 = hh - pad * 0.5;
  const rnd = rngNum(66114);
  const rrect = () => roundRectPath(c, x0, y0, x1 - x0, y1 - y0, rr);
  c.save(); rrect(); c.clip();
  // charred iron body
  let g = c.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, '#0b0706'); g.addColorStop(0.1, '#1d1210'); g.addColorStop(0.22, '#331b16');
  g.addColorStop(0.36, '#4a1e10'); g.addColorStop(0.5, '#6e260a'); g.addColorStop(0.64, '#451a0d');
  g.addColorStop(0.8, '#28130f'); g.addColorStop(0.92, '#170b09'); g.addColorStop(1, '#060404');
  c.fillStyle = g; c.fillRect(x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2);
  // pitted metal texture on the cooler edges
  for (let k = 0; k < 150; k++) {
    const px = x0 + rnd() * (x1 - x0), py = rnd() < 0.5 ? y0 + rnd() * (y1 - y0) * 0.3 : y1 - rnd() * (y1 - y0) * 0.3;
    c.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,' + (0.12 + 0.2 * rnd()).toFixed(3) + ')' : 'rgba(255,170,110,' + (0.05 + 0.1 * rnd()).toFixed(3) + ')';
    c.beginPath(); c.arc(px, py, 0.08 + 0.2 * rnd(), 0, TAU); c.fill();
  }
  // molten core band along the centre
  g = c.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0.18, 'rgba(255,80,10,0)');
  g.addColorStop(0.3, 'rgba(170,44,8,0.42)');
  g.addColorStop(0.4, 'rgba(240,88,16,0.86)');
  g.addColorStop(0.47, 'rgba(255,156,40,1)');
  g.addColorStop(0.5, 'rgba(255,236,170,1)');
  g.addColorStop(0.53, 'rgba(255,156,40,1)');
  g.addColorStop(0.6, 'rgba(240,88,16,0.86)');
  g.addColorStop(0.7, 'rgba(170,44,8,0.42)');
  g.addColorStop(0.82, 'rgba(255,80,10,0)');
  c.fillStyle = g; c.fillRect(x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2);
  // molten mottling: bright hot pools
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 30; k++) {
    const px = x0 + 8 + rnd() * (x1 - x0 - 16), py = (rnd() - 0.5) * BAR_H * 0.28, rd = 0.5 + rnd() * 1.4;
    const hg = c.createRadialGradient(px, py, 0, px, py, rd);
    hg.addColorStop(0, 'rgba(255,246,196,' + (0.3 + 0.45 * rnd()).toFixed(3) + ')');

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

/*R14F22*/

/*R14F23*/

/*R14F24*/

