/*R14F00*/

/*R14F01*/

/*R14F02*/

/*R14F03*/

/*R14F04*/

  g.addColorStop(0, rgba(br.e, 1)); g.addColorStop(0.16, rgba(br.d, 1)); g.addColorStop(0.38, rgba(br.m, 1)); g.addColorStop(0.52, rgba(br.l, 1));
  g.addColorStop(0.72, rgba(br.m, 1)); g.addColorStop(0.92, rgba(br.d, 1)); g.addColorStop(1, rgba(br.e, 1));
  c.fillStyle = g;
  c.beginPath(); c.ellipse(cx, base + 0.5, foot, 2.3, 0, 0, TAU); c.fill();
  c.fillRect(cx - foot, base - 1.0, foot * 2, 1.5);
  c.beginPath(); c.ellipse(cx, base - 1.0, foot, 2.3, 0, 0, TAU); c.fill();
  g = c.createLinearGradient(cx - foot, 0, cx + foot, 0);
  g.addColorStop(0, rgba(br.m, 1)); g.addColorStop(0.18, rgba(br.l, 1)); g.addColorStop(0.34, rgba(br.hi, 1)); g.addColorStop(0.58, rgba(br.l, 1));
  g.addColorStop(0.84, rgba(br.d, 1)); g.addColorStop(1, rgba(br.e, 1));
  c.fillStyle = g; c.beginPath(); c.ellipse(cx, base - 1.0, foot - 0.5, 2.2, 0, 0, TAU); c.fill();
  c.lineWidth = 0.55; c.strokeStyle = rgba(br.e, 0.92); c.beginPath(); c.ellipse(cx, base - 1.0, foot, 2.3, 0, 0, TAU); c.stroke();
  c.lineCap = 'round'; c.lineWidth = 0.6; c.strokeStyle = 'rgba(255,248,222,0.72)'; c.beginPath(); c.ellipse(cx, base - 1.0, foot - 1.1, 1.65, 0, 3.4, 5.5); c.stroke(); c.lineCap = 'butt';
  // stem with a turned knop
  g = c.createLinearGradient(cx - 3.1, 0, cx + 3.1, 0);
  g.addColorStop(0, rgba(br.e, 1)); g.addColorStop(0.22, rgba(br.d, 1)); g.addColorStop(0.44, rgba(br.m, 1)); g.addColorStop(0.56, rgba(br.hi, 1));
  g.addColorStop(0.72, rgba(br.l, 1)); g.addColorStop(0.9, rgba(br.d, 1)); g.addColorStop(1, rgba(br.e, 1));
  c.fillStyle = g;
  c.beginPath(); c.moveTo(cx - 3.1, base - 1.4);
  c.bezierCurveTo(cx - 1.5, base - 2.2, cx - 1.3, base - 3.4, cx - 3.0, base - 4.5);
  c.lineTo(cx + 3.0, base - 4.5);
  c.bezierCurveTo(cx + 1.3, base - 3.4, cx + 1.5, base - 2.2, cx + 3.1, base - 1.4);
  c.closePath(); c.fill();
  g = c.createRadialGradient(cx - 0.9, base - 3.0, 0.2, cx, base - 2.9, 3.2);
  g.addColorStop(0, rgba(br.hi, 1)); g.addColorStop(0.5, rgba(br.l, 1)); g.addColorStop(1, rgba(br.d, 1));
  c.fillStyle = g; c.beginPath(); c.ellipse(cx, base - 2.9, 2.9, 1.35, 0, 0, TAU); c.fill();
  // cup that holds the candle
  g = c.createLinearGradient(cx - 6.1, 0, cx + 6.1, 0);
  g.addColorStop(0, rgba(br.e, 1)); g.addColorStop(0.18, rgba(br.d, 1)); g.addColorStop(0.4, rgba(br.m, 1)); g.addColorStop(0.54, rgba(br.l, 1));
  g.addColorStop(0.72, rgba(br.m, 1)); g.addColorStop(0.92, rgba(br.d, 1)); g.addColorStop(1, rgba(br.e, 1));
  c.fillStyle = g;
  c.beginPath(); c.moveTo(cx - 3.0, base - 4.5);
  c.quadraticCurveTo(cx - 5.0, base - 5.2, cx - 6.1, base - 5.9);
  c.lineTo(cx + 6.1, base - 5.9);
  c.quadraticCurveTo(cx + 5.0, base - 5.2, cx + 3.0, base - 4.5);
  c.closePath(); c.fill();
  g = c.createLinearGradient(cx - 6.3, 0, cx + 6.3, 0);
  g.addColorStop(0, rgba(br.m, 1)); g.addColorStop(0.2, rgba(br.l, 1)); g.addColorStop(0.36, rgba(br.hi, 1)); g.addColorStop(0.6, rgba(br.l, 1));
  g.addColorStop(0.84, rgba(br.d, 1)); g.addColorStop(1, rgba(br.e, 1));
  c.fillStyle = g; c.beginPath(); c.ellipse(cx, base - 5.9, 6.3, 2.15, 0, 0, TAU); c.fill();
  c.lineWidth = 0.55; c.strokeStyle = rgba(br.e, 0.9); c.beginPath(); c.ellipse(cx, base - 5.9, 6.3, 2.15, 0, 0, TAU); c.stroke();
  c.lineCap = 'round'; c.lineWidth = 0.55; c.strokeStyle = 'rgba(255,248,222,0.68)'; c.beginPath(); c.ellipse(cx, base - 5.9, 5.4, 1.6, 0, 3.45, 5.5); c.stroke(); c.lineCap = 'butt';
  c.fillStyle = 'rgba(16,9,5,0.78)'; c.beginPath(); c.ellipse(cx, base - 5.7, hw + 1.3, 1.55, 0, 0, TAU); c.fill();
  // wax column
  g = c.createLinearGradient(cx - hw, 0, cx + hw, 0);
  g.addColorStop(0, wc ? wc[0] : '#fff7e0'); g.addColorStop(0.16, wc ? wc[1] : '#fbe8c2'); g.addColorStop(0.42, wc ? wc[2] : '#f0d09c');
  g.addColorStop(0.68, wc ? wc[3] : '#d7a878'); g.addColorStop(0.86, wc ? wc[4] : '#b98a5c'); g.addColorStop(1, wc ? wc[5] : '#96704a');
  c.fillStyle = g; roundRectPath(c, cx - hw, top, hw * 2, yb - top + 0.6, 2.0); c.fill();
  // warm translucent wax near the flame + bounce on the right
  g = c.createRadialGradient(cx, top + 2, 0.4, cx, top + 2, 8.5);
  g.addColorStop(0, 'rgba(255,240,200,0.5)'); g.addColorStop(1, 'rgba(255,224,160,0)');
  c.save(); roundRectPath(c, cx - hw, top, hw * 2, yb - top + 0.6, 2.0); c.clip();
  c.fillStyle = g; c.fillRect(cx - hw - 1, top - 1, hw * 2 + 2, 12);
  g = c.createLinearGradient(cx + 1.8, 0, cx + hw, 0);
  g.addColorStop(0, 'rgba(255,206,140,0)'); g.addColorStop(1, 'rgba(255,206,140,0.3)');
  c.fillStyle = g; c.fillRect(cx + 1.8, top, hw, yb - top + 0.8);
  c.restore();
  // drips
  const drips = [[cx - 3.1, top + 2.0, 2.3, 7.4], [cx - 0.3, top + 1.4, 2.0, 4.8], [cx + 2.6, top + 2.4, 2.1, 6.4], [cx + 4.0, top + 4.0, 1.3, 3.6]];
  for (let d = 0; d < drips.length; d++) {
    const dx = drips[d][0], dy = drips[d][1], dw = drips[d][2], dl = drips[d][3];
    c.fillStyle = 'rgba(46,24,8,0.22)'; roundRectPath(c, dx + 0.45, dy + 0.4, dw, dl, dw / 2); c.fill();
    g = c.createLinearGradient(dx, 0, dx + dw, 0);
    g.addColorStop(0, dc ? dc[0] : '#fff8e4'); g.addColorStop(0.5, dc ? dc[1] : '#f6dcae'); g.addColorStop(1, dc ? dc[2] : '#cf9f70');
    c.fillStyle = g; roundRectPath(c, dx, dy, dw, dl, dw / 2); c.fill();
    const bx = dx + dw / 2, byy = dy + dl - dw / 2;
    g = c.createRadialGradient(bx - dw * 0.2, byy - dw * 0.2, 0.2, bx, byy, dw * 0.68);
    g.addColorStop(0, bc ? bc[0] : '#fff9e8'); g.addColorStop(0.6, bc ? bc[1] : '#f3d6a6'); g.addColorStop(1, bc ? bc[2] : '#c8986a');
    c.fillStyle = g; c.beginPath(); c.arc(bx, byy, dw * 0.56, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.5)'; c.beginPath(); c.arc(bx - dw * 0.18, byy - dw * 0.22, dw * 0.14, 0, TAU); c.fill();
  }
  c.fillStyle = 'rgba(255,255,255,0.5)'; roundRectPath(c, cx - hw + 1.0, top + 2.6, 1.25, yb - top - 5.4, 0.6); c.fill();
  g = c.createLinearGradient(0, yb - 2.2, 0, yb + 0.6);
  g.addColorStop(0, 'rgba(20,10,4,0)'); g.addColorStop(1, 'rgba(16,8,3,0.42)');
  c.fillStyle = g; c.fillRect(cx - hw, yb - 2.2, hw * 2, 2.8);
  // uneven melted top
  g = c.createLinearGradient(cx - hw, 0, cx + hw, 0);
  g.addColorStop(0, tc ? tc[0] : '#fffbea'); g.addColorStop(0.45, tc ? tc[1] : '#fbe8be'); g.addColorStop(0.8, tc ? tc[2] : '#e3bd88'); g.addColorStop(1, tc ? tc[3] : '#c99a6a');
  c.fillStyle = g; c.beginPath();
  for (let k = 0; k < 12; k++) {
    const a = k * TAU / 12, wob = 0.32 * Math.sin(k * 2.3 + 1.1) + 0.22 * Math.sin(k * 3.7);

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

/*R14F22*/

/*R14F23*/

/*R14F24*/

