// GREED audio engine (round 14). Plain ES module, no dependencies.
//
// Every sound is rendered offline in plain JavaScript into a Float32 sample buffer: layered
// sine/modal partials with FM and vibrato, filtered noise through a state-variable filter,
// envelopes with soft attacks and decay tails, feedback echoes, then soft-clipped. The buffers
// play through WebAudio buffer sources (pitch by playbackRate), into a master gain and a
// compressor. No raw square or saw beeps.
//
// Mute: kept in localStorage under both 'greed.muted' and 'greed-sound-muted'. The shell
// (src/run.js) finds setMuted(bool) with one argument, stores its own copy and shows the
// Sound: on/off button. window.greedSetMuted(bool) and the 'greed-mute' event stay for older
// callers.
//
// iOS Safari: the AudioContext is created and resumed on the first pointerdown, touchstart,
// mousedown, keydown or click. A one-sample buffer source is started inside that gesture so
// the context leaves the suspended state. The context is resumed again when the tab wakes.

export const SR = 44100;

// Live fuse state, written by the renderer every frame and read by the fuse tick scheduler.
export const audioLink = { status: '', fuse: 8, fuseMax: 8, t: 0 };

// Fuse tick tempo: calm when the fuse is long, fast and urgent as it gets near zero.
export function fuseTickInterval(fuseSec) {
  const f = Math.max(0, Math.min(8, Number(fuseSec) || 0));
  return 0.115 + 0.085 * f; // 8 s -> 0.80 s, 4 s -> 0.46 s, 1 s -> 0.20 s, 0.2 s -> 0.13 s
}

// ---------------------------------------------------------------- mute state (shared)

let muted = false;
let muteLoaded = false;

function loadMute() {
  if (muteLoaded) return;
  muteLoaded = true;
  try {
    if (typeof localStorage !== 'undefined') {
      muted = localStorage.getItem('greed.muted') === '1' || localStorage.getItem('greed-sound-muted') === '1';
    }
  } catch (err) { muted = false; }
}

function saveMute() {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('greed.muted', muted ? '1' : '0');
      localStorage.setItem('greed-sound-muted', muted ? '1' : '0');
    }
  } catch (err) { /* private mode */ }
  try {
    if (typeof document !== 'undefined' && document.documentElement && document.documentElement.classList) {
      document.documentElement.classList.toggle('is-muted', muted);
    }
  } catch (err) { /* no doc */ }
}

function announceMute() {
  try {
    if (typeof window !== 'undefined' && window.dispatchEvent && typeof CustomEvent === 'function') {
      window.dispatchEvent(new CustomEvent('greed-mute', { detail: { muted } }));
    }
  } catch (err) { /* ignore */ }
}

/** Set the mute state and remember it. Returns the new state. */
export function setMuted(v) {
  loadMute();
  muted = typeof v === 'boolean' ? v : !muted;
  saveMute();
  announceMute();
  return muted;
}

export function isMuted() {
  loadMute();
  return muted;
}

export function toggleMute() {
  return setMuted(!isMuted());
}

try {
  loadMute();
  saveMute();
  if (typeof window !== 'undefined') window.greedSetMuted = setMuted;
} catch (err) { /* ignore */ }

// ---------------------------------------------------------------- DSP toolkit

function rng(seed) {
  let s = (seed >>> 0) || 1;
  return function () {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return (s / 4294967296) * 2 - 1;
  };
}

function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

class Clip {
  constructor(sec) {
    this.n = Math.max(1, Math.ceil(sec * SR));
    this.d = new Float32Array(this.n);
  }

  // Layered partial: sine with FM, glide, vibrato, soft attack, exponential decay and a short
  // release at the end so nothing clicks.
  tone(t0, o) {
    const f0 = Math.max(8, o.f);
    const f1 = o.f1 == null ? f0 : Math.max(8, o.f1);
    const dur = o.dur == null ? 0.5 : o.dur;
    const amp = o.amp == null ? 0.3 : o.amp;
    const att = o.att == null ? 0.004 : o.att;
    const tau = o.tau == null ? dur / 3 : o.tau;
    const vib = o.vib || 0, vibRate = o.vibRate || 5.4;
    const fm = o.fm || 0, fmRatio = o.fmRatio || 1, fmTau = o.fmTau || 0.1;
    const warm = o.warm || 0;
    const rel = o.rel == null ? Math.min(0.02, dur * 0.2) : o.rel;
    const i0 = Math.max(0, Math.floor(t0 * SR));
    const i1 = Math.min(this.n, Math.floor((t0 + dur) * SR));
    let ph = o.phase || 0;
    for (let i = i0; i < i1; i++) {
      const tt = (i - i0) / SR;
      let f = f1 === f0 ? f0 : f0 * Math.pow(f1 / f0, tt / dur);
      if (vib) f *= 1 + vib * Math.sin(2 * Math.PI * vibRate * tt);
      ph += (2 * Math.PI * f) / SR;
      let s;
      if (fm) s = Math.sin(ph + fm * Math.exp(-tt / fmTau) * Math.sin(ph * fmRatio));
      else s = Math.sin(ph);
      if (warm) s = Math.tanh(s * (1 + warm * 2)) / Math.tanh(1 + warm * 2);
      let e = Math.exp(-tt / tau);
      if (att > 0 && tt < att) e *= tt / att;
      const left = dur - tt;
      if (left < rel) e *= left / rel;
      this.d[i] += amp * e * s;
    }
  }

  // Filtered noise through a Chamberlin state-variable filter with a moving cutoff.
  // type: 'lp' | 'bp' | 'hp'. q is damping (lower = more resonant).
  noise(t0, o) {
    const dur = o.dur == null ? 0.25 : o.dur;
    const amp = o.amp == null ? 0.2 : o.amp;
    const att = o.att == null ? 0.003 : o.att;
    const tau = o.tau == null ? dur / 3 : o.tau;
    const type = o.type || 'bp';
    const f0 = o.f0 == null ? 1000 : o.f0;
    const f1 = o.f1 == null ? f0 : o.f1;
    const q = o.q == null ? 1.1 : o.q;
    const rel = o.rel == null ? Math.min(0.02, dur * 0.2) : o.rel;
    const rnd = o.rnd || rng(o.seed || ((t0 * 1000 + f0 * 7 + dur * 977) | 0) || 7);
    const i0 = Math.max(0, Math.floor(t0 * SR));
    const i1 = Math.min(this.n, Math.floor((t0 + dur) * SR));
    let low = 0, band = 0;
    for (let i = i0; i < i1; i++) {
      const tt = (i - i0) / SR;
      const x = rnd();
      const cut = f1 === f0 ? f0 : f0 * Math.pow(f1 / f0, tt / dur);
      const fc = 2 * Math.sin(Math.PI * Math.min(cut, SR / 6.5) / SR);
      low += fc * band;
      const high = x - low - q * band;
      band += fc * high;
      const y = type === 'lp' ? low : type === 'hp' ? high : band;
      let e = Math.exp(-tt / tau);
      if (att > 0 && tt < att) e *= tt / att;
      const left = dur - tt;
      if (left < rel) e *= left / rel;

      this.d[i] += amp * e * y;
    }
  }

  // Feedback echo taps, applied in place (backwards so each tap feeds the next).
  echo(taps) {
    for (let k = 0; k < taps.length; k++) {
      const d = Math.max(1, Math.round(taps[k].dt * SR));
      const g = taps[k].gain;
      for (let i = this.n - 1; i >= d; i--) this.d[i] += this.d[i - d] * g;
    }
  }

  // One-pole lowpass over the whole clip (softening harsh edges).
  soften(cut) {
    const k = 1 - Math.exp((-2 * Math.PI * cut) / SR);
    let y = 0;
    for (let i = 0; i < this.n; i++) { y += k * (this.d[i] - y); this.d[i] = y; }
  }

  // Normalise to a peak and fade the edges.
  done(peak) {
    const p = peak == null ? 0.9 : peak;
    let m = 0;
    for (let i = 0; i < this.n; i++) { const v = Math.abs(this.d[i]); if (v > m) m = v; }
    const g = m > 1e-6 ? p / m : 1;
    const fin = Math.min(this.n >> 1, Math.round(0.0015 * SR));
    const fout = Math.min(this.n >> 1, Math.round(0.02 * SR));
    for (let i = 0; i < this.n; i++) {
      let s = this.d[i] * g;
      if (i < fin) s *= i / fin;
      if (i > this.n - fout) s *= (this.n - i) / fout;
      if (s > 1) s = 1; else if (s < -1) s = -1;
      this.d[i] = s;
    }
    return this.d;
  }
}

// ---------------------------------------------------------------- sound designs

const SOUNDS = {
  // Short bright golden chime. Played pitched up along a coin streak.
  coin(c) {
    const b = 1046.5; // C6
    c.tone(0, { f: b, f1: b * 0.998, dur: 0.6, amp: 0.34, att: 0.004, tau: 0.16 });
    c.tone(0, { f: b * 2.01, dur: 0.46, amp: 0.2, att: 0.003, tau: 0.1 });
    c.tone(0, { f: b * 3.0, dur: 0.36, amp: 0.11, att: 0.002, tau: 0.062 });
    c.tone(0, { f: b * 4.18, dur: 0.26, amp: 0.06, att: 0.002, tau: 0.042 });
    c.tone(0, { f: b * 1.5, dur: 0.34, amp: 0.075, att: 0.005, tau: 0.085 });
    c.tone(0, { f: b * 0.5, dur: 0.3, amp: 0.05, att: 0.006, tau: 0.07 });
    c.noise(0, { dur: 0.03, amp: 0.17, type: 'bp', f0: 5200, f1: 4200, q: 0.35, att: 0.001, tau: 0.006 });
    c.noise(0.015, { dur: 0.36, amp: 0.04, type: 'hp', f0: 6500, q: 0.8, att: 0.02, tau: 0.09 });
    c.echo([{ dt: 0.047, gain: 0.17 }, { dt: 0.094, gain: 0.07 }]);
  },

  // Tiny metallic tinkle for the pile and cascades.
  clink(c) {
    const b = 2350;
    c.tone(0, { f: b, dur: 0.28, amp: 0.2, tau: 0.055 });
    c.tone(0, { f: b * 1.51, dur: 0.22, amp: 0.12, tau: 0.042 });
    c.tone(0, { f: b * 2.33, dur: 0.18, amp: 0.07, tau: 0.028 });
    c.noise(0, { dur: 0.02, amp: 0.09, type: 'hp', f0: 6000, q: 0.6, att: 0.0008, tau: 0.004 });
  },

  // Dull wooden thud: knuckle body, low air knock and a short hollow rim note.
  bounce(c) {
    c.tone(0, { f: 120, f1: 60, dur: 0.36, amp: 0.5, att: 0.003, tau: 0.075 });
    c.tone(0, { f: 198, f1: 118, dur: 0.22, amp: 0.22, att: 0.002, tau: 0.04 });
    c.noise(0, { dur: 0.17, amp: 0.3, type: 'lp', f0: 540, f1: 170, q: 0.75, att: 0.002, tau: 0.034, seed: 91 });
    c.noise(0, { dur: 0.05, amp: 0.1, type: 'bp', f0: 900, f1: 480, q: 0.6, att: 0.001, tau: 0.012, seed: 92 });
    c.tone(0.004, { f: 330, f1: 244, dur: 0.26, amp: 0.075, att: 0.004, tau: 0.05, vib: 0.004 });
  },

  // Cash drawer slam, then a bright cascade of coins pouring out.
  bank(c) {
    c.tone(0, { f: 95, f1: 45, dur: 0.55, amp: 0.78, att: 0.002, tau: 0.12, warm: 0.35 });
    c.tone(0.005, { f: 185, f1: 88, dur: 0.32, amp: 0.3, att: 0.002, tau: 0.055 });
    c.noise(0, { dur: 0.32, amp: 0.46, type: 'lp', f0: 950, f1: 140, q: 0.8, att: 0.002, tau: 0.058, seed: 11 });
    c.noise(0, { dur: 0.07, amp: 0.24, type: 'bp', f0: 2500, f1: 900, q: 0.55, att: 0.001, tau: 0.018, seed: 12 });
    // drawer bell clunk (inharmonic, brassy)
    c.tone(0.012, { f: 523, dur: 0.55, amp: 0.1, tau: 0.1, fm: 1.3, fmRatio: 2.76, fmTau: 0.05 });
    c.tone(0.012, { f: 1279, dur: 0.42, amp: 0.065, tau: 0.07, fm: 0.8, fmRatio: 1.41, fmTau: 0.04 });
    // coin cascade
    const rnd = rng(4242);
    for (let k = 0; k < 16; k++) {
      const t0 = 0.12 + k * 0.05 + rnd() * 0.03;
      const f = 1900 + (rnd() + 1) * 1300 + (k % 4) * 190;
      c.tone(t0, { f, dur: 0.27, amp: 0.1 + rnd() * 0.05, att: 0.001, tau: 0.03 + rnd() * 0.03 });
      c.tone(t0, { f: f * 1.52, dur: 0.18, amp: 0.05, att: 0.001, tau: 0.018 });
      c.noise(t0, { dur: 0.018, amp: 0.05, type: 'hp', f0: 5600, q: 0.7, att: 0.0006, tau: 0.004 });
    }
    c.noise(0.12, { dur: 1.15, amp: 0.075, type: 'bp', f0: 2600, f1: 7200, q: 0.55, att: 0.12, tau: 0.42, seed: 13 });
    c.tone(0.14, { f: 1568, dur: 0.95, amp: 0.05, att: 0.03, tau: 0.3 });
    c.tone(0.14, { f: 2093, dur: 0.8, amp: 0.035, att: 0.03, tau: 0.24 });
    c.echo([{ dt: 0.11, gain: 0.15 }]);
    c.soften(9000);
  },

  // Tier-up fanfare: a warm rising four-note call with shimmer and echo.
  fanfare(c) {
    const notes = [392.0, 493.88, 587.33, 783.99, 987.77];
    const starts = [0, 0.085, 0.17, 0.285, 0.4];
    const lens = [0.5, 0.5, 0.55, 0.8, 0.85];
    const amps = [0.26, 0.28, 0.3, 0.34, 0.22];
    for (let k = 0; k < notes.length; k++) {
      const f = notes[k], t0 = starts[k], d = lens[k];
      c.tone(t0, { f, dur: d, amp: amps[k], att: 0.012, tau: 0.22, vib: 0.005, vibRate: 5.6, warm: 0.25 });
      c.tone(t0, { f: f * 2, dur: d * 0.8, amp: amps[k] * 0.34, att: 0.012, tau: 0.15 });
      c.tone(t0, { f: f * 3, dur: d * 0.6, amp: amps[k] * 0.13, att: 0.01, tau: 0.09 });
      c.tone(t0, { f: f * 0.5, dur: d * 0.9, amp: amps[k] * 0.22, att: 0.015, tau: 0.2 });
    }
    // shimmer swell and soft bell on the top note
    c.noise(0.12, { dur: 0.95, amp: 0.05, type: 'hp', f0: 4200, f1: 9000, q: 0.8, att: 0.18, tau: 0.4, seed: 21 });
    c.tone(0.4, { f: 1568, dur: 0.75, amp: 0.09, att: 0.006, tau: 0.26 });
    c.tone(0.4, { f: 2349, dur: 0.55, amp: 0.045, att: 0.005, tau: 0.16 });
    c.echo([{ dt: 0.085, gain: 0.18 }, { dt: 0.17, gain: 0.08 }]);
    c.soften(8500);
  },

  // Low urgent fuse tick: woody knock with a soft low thump.
  tick(c) {
    c.tone(0, { f: 172, f1: 112, dur: 0.1, amp: 0.55, att: 0.0015, tau: 0.022 });
    c.tone(0, { f: 338, f1: 236, dur: 0.07, amp: 0.16, att: 0.0012, tau: 0.016 });
    c.noise(0, { dur: 0.06, amp: 0.32, type: 'lp', f0: 720, f1: 260, q: 0.7, att: 0.0015, tau: 0.012, seed: 31 });
    c.tone(0, { f: 88, dur: 0.09, amp: 0.2, att: 0.004, tau: 0.03 });
  },

  // Fuse out: a sputtering sizzle that drops into a heavy boom with debris.
  fuseout(c) {

/*R14A02*/

/*R14A03*/

/*R14A04*/

