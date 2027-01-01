/*R14A00*/

/*R14A01*/

/*R14A02*/

          comp.attack.value = 0.004; comp.release.value = 0.18;
          master.connect(comp); tail = comp;
        } catch (err) { tail = master; }
      }
      tail.connect(ctx.destination);
    } catch (err) { ctx = null; master = null; }
    return ctx;
  }

  function applyVolume() {
    if (!master || !ctx) return;
    try {
      if (master.gain.cancelScheduledValues) master.gain.cancelScheduledValues(ctx.currentTime);
      if (master.gain.setTargetAtTime) master.gain.setTargetAtTime(gainVal(), ctx.currentTime, 0.02);
      else master.gain.value = gainVal();
    } catch (err) { try { master.gain.value = gainVal(); } catch (e2) { /* ignore */ } }
  }

  function resumeCtx() {
    if (!ctx) return;
    try {
      if (ctx.state === 'suspended' && ctx.resume) {
        const p = ctx.resume();
        if (p && p.catch) p.catch(function () {});
      }
    } catch (err) { /* ignore */ }
  }

  function bufferFor(name) {
    if (bufs[name]) return bufs[name];
    if (!ctx) return null;
    try {
      const pcm = renderSound(name);
      if (!pcm) return null;
      const b = ctx.createBuffer(1, pcm.length, SR);
      if (!b) return null;
      b.getChannelData(0).set(pcm);
      bufs[name] = b;
      return b;
    } catch (err) { return null; }
  }

  function shot(name, rate, vol, delay) {
    if (muted || !ctx) return;
    if (ctx.state === 'suspended') resumeCtx();
    const b = bufferFor(name);
    if (!b) return;
    try {
      const s = ctx.createBufferSource();
      s.buffer = b;
      const r = Math.max(0.25, Math.min(4, rate == null ? 1 : rate));
      if (s.playbackRate) s.playbackRate.value = r;
      const g = ctx.createGain();
      g.gain.value = vol == null ? 1 : vol;
      s.connect(g); g.connect(master);
      const t = ctx.currentTime + 0.004 + (delay || 0);
      s.start(t);
    } catch (err) { /* audio must never stop play */ }
  }

  function tickLoop() {
    try {
      if (!ctx || !ready || muted || ctx.state !== 'running') return;
      const L = audioLink;
      if (L.status !== 'playing' || !(L.fuse > 0)) { nextTick = 0; return; }
      const now = ctx.currentTime;
      if (!nextTick || nextTick < now - 0.2 || nextTick > now + 0.7) nextTick = now + 0.06;
      let guard = 0;
      while (nextTick < now + 0.17 && guard++ < 5) {
        const ahead = Math.max(0, nextTick - now);
        const fuseNow = Math.max(0, L.fuse - ahead);
        const urgency = 1 - Math.min(1, fuseNow / 3);
        shot('tick', 0.92 + 0.2 * urgency, 0.46 + 0.4 * urgency, ahead);
        nextTick += fuseTickInterval(fuseNow);
      }
    } catch (err) { /* ignore */ }
  }

  function startScheduler() {
    if (schedTimer) return;
    if (typeof setInterval !== 'function') return;
    try {
      schedTimer = setInterval(tickLoop, 36);
      if (schedTimer && typeof schedTimer === 'object' && schedTimer.unref) schedTimer.unref();
    } catch (err) { schedTimer = 0; }
  }

  function onGesture() { unlock(); }

  function attachListeners() {
    if (listenersOn) return;
    listenersOn = true;
    if (win && win.addEventListener) {
      const evs = ['pointerdown', 'touchstart', 'mousedown', 'keydown', 'click'];
      for (let k = 0; k < evs.length; k++) {
        try { win.addEventListener(evs[k], onGesture, { passive: true, capture: true }); }
        catch (err) { try { win.addEventListener(evs[k], onGesture, true); } catch (e2) { /* ignore */ } }
      }
      // Soft wooden tap for every button press (menu, shop, bank, back...).
      try {
        win.addEventListener('click', function (e) {
          try {
            const t = e && e.target;
            if (t && t.closest && t.closest('button')) play('click', null);
          } catch (err) { /* ignore */ }
        }, true);
      } catch (err) { /* ignore */ }
    }
    try {
      if (typeof document !== 'undefined' && document.addEventListener) {
        document.addEventListener('visibilitychange', function () {
          if (!document.hidden) resumeCtx();
        });
      }
    } catch (err) { /* ignore */ }
  }

  function unlock() {
    loadMute();
    attachListeners();
    const c = ensure();
    if (!c) return;
    ready = true;
    resumeCtx();
    try {
      // Silent one-sample source inside the gesture: the iOS Safari unlock trick.
      const s = c.createBufferSource();
      const b = c.createBuffer(1, 1, 22050);
      s.buffer = b;
      s.connect(master);
      s.start(0);
    } catch (err) { /* ignore */ }
    // Warm the sounds that are needed at once, so the first pickup never lags.
    bufferFor('coin'); bufferFor('tick'); bufferFor('bounce'); bufferFor('click'); bufferFor('whoosh');
    applyVolume();
    startScheduler();
  }

  function play(name, data) {
    try {
      loadMute();
      if (muted) return;
      if (!ctx) unlock();
      if (!ctx || ctx.state === 'closed') return;
      resumeCtx();
      const d = data && typeof data === 'object' ? data : {};
      const now = ctx.currentTime;
      if (name === 'coin') {
        if (now - lastCoinAt > 0.95) streak = 0;
        else streak = Math.min(14, streak + 1);
        lastCoinAt = now;
        shot('coin', Math.pow(2, (streak * 1.3) / 12), 0.74 - 0.02 * streak);
        if (streak >= 2 && streak % 3 === 0) shot('clink', 1 + 0.05 * (streak % 5), 0.17, 0.03);
      } else if (name === 'clink') {
        shot('clink', 1, 0.6);
      } else if (name === 'bounce') {
        shot('bounce', 0.94 + Math.random() * 0.12, 0.92);
      } else if (name === 'bank') {
        streak = 0;
        shot('bank', 1, 0.96);
      } else if (name === 'tierup') {
        const tier = Math.max(0, Math.floor(Number(d.value) || 0));
        shot('fanfare', 1 + 0.025 * Math.min(12, tier), 0.9, 0.1);
      } else if (name === 'grace') {
        shot('grace', 1, 0.55);
      } else if (name === 'hit') {
        streak = 0;
        shot('hit', 1, 1);
        shot('gameover', 0.96, 0.62, 0.34);
      } else if (name === 'fuseout') {
        streak = 0;
        shot('fuseout', 1, 1);
        shot('gameover', 0.9, 0.6, 0.82);
      } else if (name === 'whoosh') {
        const near = clamp(Number(d.near) || 0, 0, 1);
        shot('whoosh', 0.88 + 0.34 * near, 0.42 + 0.4 * near);
      } else if (name === 'tick') {
        shot('tick', 1, 0.62);
      } else if (name === 'start') {
        shot('start', 1, 0.66);
      } else if (name === 'gameover') {

/*R14A04*/

