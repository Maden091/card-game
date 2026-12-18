/**
 * Ember Duel v4 — Offline WebAudio synthesizer for tactile tabletop feedback.
 * 100% mute-safe, zero external assets.
 */

export class HearthSynth {
  #ctx = null;
  #muted = false;

  get isMuted() {
    return this.#muted;
  }

  flipMute() {
    this.#muted = !this.#muted;
    return this.#muted;
  }

  #readyContext() {
    if (this.#muted || typeof window === 'undefined') return null;
    if (!this.#ctx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (Ctor) this.#ctx = new Ctor();
    }
    if (this.#ctx && this.#ctx.state === 'suspended') {
      this.#ctx.resume().catch(() => {});
    }
    return this.#ctx;
  }

  #voice(hz, { glideTo = null, wave = 'triangle', len = 0.12, vol = 0.11, offset = 0 } = {}) {
    const ctx = this.#readyContext();
    if (!ctx) return;
    const t0 = ctx.currentTime + offset;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(hz, t0);
    if (glideTo !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(24, glideTo), t0 + len);
    }
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(vol, t0 + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
    osc.connect(env);
    env.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + len + 0.02);
  }

  #sparkNoise({ len = 0.09, vol = 0.06, highpass = 1200, offset = 0 } = {}) {
    const ctx = this.#readyContext();
    if (!ctx) return;
    const sampleRate = ctx.sampleRate;
    const frames = Math.max(1, Math.floor(sampleRate * len));
    const buffer = ctx.createBuffer(1, frames, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frames; i += 1) {
      const decay = 1 - i / frames;
      data[i] = (Math.random() * 2 - 1) * decay * decay;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = highpass;
    const env = ctx.createGain();
    const t0 = ctx.currentTime + offset;
    env.gain.setValueAtTime(vol, t0);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
    src.connect(filter);
    filter.connect(env);
    env.connect(ctx.destination);
    src.start(t0);
    src.stop(t0 + len + 0.01);
  }

  #arpeggio(notes, stepSec, opts = {}) {
    notes.forEach((hz, idx) => {
      this.#voice(hz, {
        ...opts,
        offset: (opts.offset || 0) + idx * stepSec,
        len: (opts.len || 0.18) + idx * 0.025,
      });
    });
  }

  hoverTick() {
    this.#voice(640, { glideTo: 720, wave: 'sine', len: 0.032, vol: 0.03 });
  }

  cardSnap() {
    this.#voice(265, { glideTo: 450, len: 0.085, vol: 0.105 });
    this.#voice(142, { glideTo: 82, wave: 'sine', len: 0.11, vol: 0.135, offset: 0.02 });
    this.#sparkNoise({ len: 0.05, vol: 0.045, highpass: 1800 });
  }

  castWhoosh() {
    this.#voice(355, { glideTo: 760, wave: 'sine', len: 0.16, vol: 0.095 });
    this.#voice(530, { glideTo: 1040, len: 0.15, vol: 0.075, offset: 0.038 });
    this.#sparkNoise({ len: 0.11, vol: 0.05, highpass: 1400, offset: 0.02 });
  }

  tapClick() {
    this.#voice(540, { glideTo: 660, wave: 'sine', len: 0.048, vol: 0.065 });
  }

  chainChime(level = 1) {
    const scales = {
      1: [523.25, 659.25, 783.99],
      2: [587.33, 739.99, 880.0, 1174.66],
      3: [659.25, 830.61, 987.77, 1318.51, 1567.98],
    };
    this.#arpeggio(scales[level] || scales[1], 0.048, {
      len: 0.17,
      vol: 0.095 + Math.min(0.05, level * 0.015),
    });
    if (level >= 3) {
      this.#sparkNoise({ len: 0.16, vol: 0.075, highpass: 900, offset: 0.1 });
      this.#voice(196, { glideTo: 98, wave: 'sawtooth', len: 0.24, vol: 0.09, offset: 0.08 });
    }
  }

  hearthShiftCue() {
    this.#arpeggio([293.66, 440.0, 587.33, 739.99], 0.055, {
      wave: 'triangle',
      len: 0.22,
      vol: 0.095,
    });
    this.#sparkNoise({ len: 0.14, vol: 0.055, highpass: 1600, offset: 0.04 });
  }

  furyFanfare() {
    [220.0, 329.63, 440.0, 659.25].forEach((hz, idx) => {
      this.#voice(hz, {
        glideTo: hz * 1.06,
        wave: idx === 0 ? 'sawtooth' : 'triangle',
        len: 0.25,
        vol: idx === 0 ? 0.085 : 0.11,
        offset: idx * 0.058,
      });
    });
    this.#sparkNoise({ len: 0.15, vol: 0.065, highpass: 1100, offset: 0.06 });
  }

  clashSwing() {
    this.#voice(280, { glideTo: 102, wave: 'sawtooth', len: 0.125, vol: 0.085 });
  }

  impactThud(big = false) {
    this.#voice(big ? 150 : 215, {
      glideTo: big ? 40 : 76,
      len: big ? 0.25 : 0.14,
      vol: big ? 0.2 : 0.125,
    });
    if (big) {
      this.#voice(88, { glideTo: 34, wave: 'sine', len: 0.26, vol: 0.175, offset: 0.02 });
      this.#sparkNoise({ len: 0.12, vol: 0.08, highpass: 700 });
    }
  }

  mendChord() {
    this.#arpeggio([392.0, 493.88, 587.33], 0.06, { wave: 'sine', len: 0.15, vol: 0.085 });
  }

  turnBell() {
    this.#voice(330, { glideTo: 262, len: 0.13, vol: 0.088 });
  }

  tauntPip() {
    this.#voice(420, { glideTo: 495, wave: 'triangle', len: 0.065, vol: 0.045 });
  }

  victoryTheme() {
    this.#arpeggio([392.0, 493.88, 587.33, 783.99, 987.77, 1174.66], 0.075, {
      len: 0.24,
      vol: 0.11,
    });
    this.#sparkNoise({ len: 0.18, vol: 0.06, highpass: 1900, offset: 0.18 });
  }

  defeatTheme() {
    this.#arpeggio([349.23, 311.13, 261.63, 220.0], 0.11, { len: 0.24, vol: 0.1 });
  }
}
