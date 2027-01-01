/*R14A00*/

/*R14A01*/

    // sizzle run-up
    c.noise(0, { dur: 0.5, amp: 0.34, type: 'hp', f0: 3400, f1: 2400, q: 0.9, att: 0.03, tau: 0.26, seed: 41 });
    c.noise(0.02, { dur: 0.46, amp: 0.2, type: 'bp', f0: 6200, f1: 3800, q: 0.5, att: 0.02, tau: 0.2, seed: 42 });
    const rnd = rng(4343);
    for (let k = 0; k < 9; k++) {
      const t0 = 0.03 + k * 0.045 + rnd() * 0.012;
      c.noise(t0, { dur: 0.02, amp: 0.14 + rnd() * 0.08, type: 'hp', f0: 5200, q: 0.6, att: 0.0006, tau: 0.004 });
    }
    // boom
    const bt = 0.46;
    c.tone(bt, { f: 128, f1: 34, dur: 1.25, amp: 0.85, att: 0.004, tau: 0.3, warm: 0.4 });
    c.tone(bt, { f: 58, f1: 30, dur: 1.1, amp: 0.5, att: 0.01, tau: 0.45 });
    c.noise(bt, { dur: 0.9, amp: 0.55, type: 'lp', f0: 780, f1: 90, q: 0.8, att: 0.004, tau: 0.15, seed: 43 });
    c.noise(bt, { dur: 0.08, amp: 0.22, type: 'bp', f0: 1900, f1: 420, q: 0.6, att: 0.001, tau: 0.02, seed: 44 });
    // debris crackles after the boom
    for (let k = 0; k < 8; k++) {
      const t0 = bt + 0.08 + k * 0.075 + rnd() * 0.03;
      c.noise(t0, { dur: 0.05, amp: 0.1 * (1 - k / 10), type: 'bp', f0: 1600 + rnd() * 1400, q: 0.8, att: 0.001, tau: 0.012 });
    }
    c.echo([{ dt: 0.13, gain: 0.14 }]);
    c.soften(8500);
  },

  // Hit a sweeper: hard explosion, metallic ring and a low rumble tail.
  hit(c) {
    c.noise(0, { dur: 0.06, amp: 0.5, type: 'hp', f0: 1900, f1: 900, q: 0.7, att: 0.0008, tau: 0.015, seed: 51 });
    c.tone(0, { f: 132, f1: 33, dur: 1.2, amp: 0.88, att: 0.003, tau: 0.26, warm: 0.45 });
    c.tone(0, { f: 62, f1: 30, dur: 1.1, amp: 0.5, att: 0.008, tau: 0.42 });
    c.noise(0, { dur: 0.85, amp: 0.62, type: 'lp', f0: 2300, f1: 130, q: 0.8, att: 0.002, tau: 0.11, seed: 52 });
    // the bar rings as it takes the hit
    c.tone(0.02, { f: 1460, f1: 310, dur: 0.5, amp: 0.13, att: 0.002, tau: 0.12, fm: 1.6, fmRatio: 1.41, fmTau: 0.05 });
    // spitting debris
    const rnd = rng(5252);
    for (let k = 0; k < 9; k++) {
      const t0 = 0.06 + k * 0.06 + rnd() * 0.025;
      c.noise(t0, { dur: 0.05, amp: 0.12 * (1 - k / 11), type: 'bp', f0: 1500 + rnd() * 1700, q: 0.7, att: 0.001, tau: 0.012 });
    }
    c.noise(0.2, { dur: 1.2, amp: 0.22, type: 'lp', f0: 170, f1: 90, q: 0.9, att: 0.08, tau: 0.5, seed: 53 });
    c.echo([{ dt: 0.12, gain: 0.16 }]);
    c.soften(8500);
  },

  // A sweeper passing close: air torn by a fast bandpass sweep.
  whoosh(c) {
    c.noise(0, { dur: 0.26, amp: 0.4, type: 'bp', f0: 240, f1: 1500, q: 0.42, att: 0.08, tau: 0.13, seed: 61 });
    c.noise(0.13, { dur: 0.36, amp: 0.34, type: 'bp', f0: 1500, f1: 310, q: 0.42, att: 0.03, tau: 0.12, seed: 62 });
    c.tone(0, { f: 170, f1: 330, dur: 0.42, amp: 0.06, att: 0.1, tau: 0.16 });
    c.noise(0.05, { dur: 0.36, amp: 0.1, type: 'lp', f0: 460, f1: 210, q: 0.9, att: 0.06, tau: 0.13, seed: 63 });
  },

  // Soft warm shimmer when bank grace starts.
  grace(c) {
    c.tone(0, { f: 659.3, f1: 1318.5, dur: 0.5, amp: 0.13, att: 0.06, tau: 0.16 });
    c.tone(0.03, { f: 1318.5, dur: 0.42, amp: 0.07, att: 0.02, tau: 0.14 });
    c.tone(0.03, { f: 1975.5, dur: 0.32, amp: 0.04, att: 0.02, tau: 0.1 });
    c.noise(0, { dur: 0.5, amp: 0.11, type: 'bp', f0: 900, f1: 3800, q: 0.6, att: 0.1, tau: 0.18, seed: 71 });
  },

  // Soft roll-off when the gummy starts moving.
  start(c) {
    c.tone(0, { f: 196, f1: 392, dur: 0.5, amp: 0.2, att: 0.03, tau: 0.14, warm: 0.2 });
    c.tone(0.05, { f: 784, dur: 0.45, amp: 0.085, att: 0.01, tau: 0.15 });
    c.tone(0.05, { f: 1176, dur: 0.35, amp: 0.04, att: 0.01, tau: 0.1 });
    c.noise(0, { dur: 0.45, amp: 0.1, type: 'lp', f0: 280, f1: 1300, q: 0.9, att: 0.06, tau: 0.14, seed: 81 });
  },

  // Game over sting: a falling minor phrase over a low boom.
  gameover(c) {
    const notes = [329.63, 261.63, 220.0, 164.81];
    const starts = [0, 0.2, 0.4, 0.66];
    for (let k = 0; k < notes.length; k++) {
      const f = notes[k];
      c.tone(starts[k], { f, dur: 0.95, amp: 0.26, att: 0.012, tau: 0.28, warm: 0.22, vib: 0.004 });
      c.tone(starts[k], { f: f * 2, dur: 0.6, amp: 0.08, att: 0.012, tau: 0.16 });
      c.tone(starts[k], { f: f * 0.5, dur: 0.9, amp: 0.12, att: 0.02, tau: 0.3 });
      c.tone(starts[k], { f: f * 1.5, dur: 0.5, amp: 0.045, att: 0.02, tau: 0.14 });
    }
    c.tone(0.62, { f: 72, f1: 40, dur: 0.95, amp: 0.45, att: 0.012, tau: 0.34 });
    c.noise(0.6, { dur: 1.0, amp: 0.16, type: 'lp', f0: 300, f1: 120, q: 0.9, att: 0.08, tau: 0.4, seed: 101 });
    c.echo([{ dt: 0.16, gain: 0.16 }]);
    c.soften(6500);
  },

  // Soft wooden button tap.
  click(c) {
    c.noise(0, { dur: 0.02, amp: 0.22, type: 'bp', f0: 2600, f1: 2000, q: 0.5, att: 0.0005, tau: 0.004, seed: 111 });
    c.tone(0, { f: 960, f1: 700, dur: 0.06, amp: 0.13, att: 0.001, tau: 0.011 });
    c.tone(0, { f: 235, dur: 0.07, amp: 0.11, att: 0.002, tau: 0.018 });
  }
};

const DURATION = {
  coin: 0.62, clink: 0.3, bounce: 0.42, bank: 1.9, fanfare: 1.45, tick: 0.11,
  fuseout: 1.9, hit: 1.7, whoosh: 0.5, grace: 0.55, start: 0.5, gameover: 1.9, click: 0.09
};

const PEAK = {
  tick: 0.72, click: 0.5, coin: 0.8, clink: 0.62, bounce: 0.86, whoosh: 0.8, grace: 0.6,
  start: 0.72, bank: 0.94, fanfare: 0.86, fuseout: 0.96, hit: 0.97, gameover: 0.86
};

// Render one sound to a Float32Array (also used by the offline tests).
export function renderSound(name) {
  const fn = SOUNDS[name];
  if (typeof fn !== 'function') return null;
  const c = new Clip(DURATION[name] || 0.5);
  fn(c);
  return c.done(PEAK[name]);
}

export const SOUND_NAMES = Object.keys(SOUNDS);

// ---------------------------------------------------------------- engine

export function createAudio() {
  loadMute();
  let ctx = null, master = null, ready = false, schedTimer = 0, listenersOn = false;
  const bufs = {};
  let streak = 0, lastCoinAt = -9, nextTick = 0;
  const win = typeof window !== 'undefined' ? window : null;
  const AC = win && (win.AudioContext || win.webkitAudioContext);

  function gainVal() { return muted ? 0 : 0.82; }

  function ensure() {
    if (ctx || !AC) return ctx;
    try {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = gainVal();
      let tail = master;
      if (typeof ctx.createDynamicsCompressor === 'function') {
        try {
          const comp = ctx.createDynamicsCompressor();
          comp.threshold.value = -15; comp.knee.value = 22; comp.ratio.value = 6;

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

