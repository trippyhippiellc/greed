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

/*R14A01*/

/*R14A02*/

/*R14A03*/

/*R14A04*/

