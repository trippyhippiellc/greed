/* GREED menu tray hook (round 16).
   The tray is the painted image img/tray.jpg, drawn by src/feel.js (drawMenuTray15). No canvas
   code paints the tray any more. This small file keeps the hook names for older cached modules
   and forwards every call to the painted-tray painter installed by src/feel.js. */
(function () {
  function lookFromDom() {
    var root = document.documentElement;
    var theme = (root && root.getAttribute('data-gold-theme')) || '';
    if (theme && theme.indexOf('gold-theme-') === 0) theme = 'gold-theme-' + theme.slice(10);
    var jar = (root && root.getAttribute('data-gold-jar')) || '';
    var finish = '';
    if (jar === 'gilded' || jar === 'gold-jar-gilded') finish = 'gilded';
    else if (jar === 'obsidian' || jar === 'gold-jar-obsidian') finish = 'obsidian';
    return { theme: theme || 'theme-candy', finish: finish };
  }
  function paint() {
    var f = window.GREED_PAINT_MENU_JAR;
    if (typeof f === 'function' && f !== paint) { try { f(); } catch (err) { /* ignore */ } }
  }
  function drawTray(ctx, opts) {
    var f = window.GREED_DRAW_TRAY;
    if (typeof f === 'function' && f !== drawTray) { try { return f(ctx, opts); } catch (err) { /* ignore */ } }
  }
  window.GREED_MENU_ART = 'tray-v1';
  window.GREED_MENU_LOOK = lookFromDom;
  window.GREED_DRAW_TRAY = drawTray;
  window.GREED_PAINT_MENU_JAR = paint;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paint);
  else paint();
})();
