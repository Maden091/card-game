/**
 * Ember Duel — Offline WebAudio synthesizer for tabletop feedback.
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

  #arpeggio(notes, stepSec, opts = {}) {
    notes.forEach((hz, idx) => {
      this.#voice(hz, {
        ...opts,
        offset: idx * stepSec,
        len: (opts.len || 0.18) + idx * 0.025,
      });
    });
  }

  cardSnap() {
    this.#voice(255, { glideTo: 425, len: 0.09, vol: 0.1 });
    this.#voice(138, { glideTo: 84, wave: 'sine', len: 0.1, vol: 0.13, offset: 0.022 });
  }

  castWhoosh() {
    this.#voice(355, { glideTo: 745, wave: 'sine', len: 0.16, vol: 0.095 });
    this.#voice(530, { glideTo: 1010, len: 0.15, vol: 0.075, offset: 0.04 });
  }

  tapClick() {
    this.#voice(535, { glideTo: 645, wave: 'sine', len: 0.05, vol: 0.065 });
  }

  chainChime(level = 1) {
    const scales = {
      1: [523.25, 659.25, 783.99],
      2: [587.33, 739.99, 880.0, 1174.66],
      3: [659.25, 830.61, 987.77, 1318.51, 1567.98],
    };
    this.#arpeggio(scales[level] || scales[1], 0.05, {
      len: 0.17,
      vol: 0.095 + Math.min(0.045, level * 0.014),
    });
  }

  furyFanfare() {
    [220.0, 329.63, 440.0, 659.25].forEach((hz, idx) => {
      this.#voice(hz, {
        glideTo: hz * 1.06,
        wave: idx === 0 ? 'sawtooth' : 'triangle',
        len: 0.25,
        vol: idx === 0 ? 0.085 : 0.11,
        offset: idx * 0.06,
      });
    });
  }

  clashSwing() {
    this.#voice(275, { glideTo: 105, wave: 'sawtooth', len: 0.125, vol: 0.085 });
  }

  impactThud(big = false) {
    this.#voice(big ? 155 : 215, {
      glideTo: big ? 42 : 78,
      len: big ? 0.24 : 0.14,
      vol: big ? 0.19 : 0.125,
    });
    if (big) {
      this.#voice(90, { glideTo: 35, wave: 'sine', len: 0.25, vol: 0.17, offset: 0.02 });
    }
  }

  mendChord() {
    this.#arpeggio([392.0, 493.88], 0.07, { wave: 'sine', len: 0.15, vol: 0.09 });
  }

  turnBell() {
    this.#voice(330, { glideTo: 260, len: 0.13, vol: 0.09 });
  }

  victoryTheme() {
    this.#arpeggio([392.0, 493.88, 587.33, 783.99, 987.77], 0.085, { len: 0.23, vol: 0.11 });
  }

  defeatTheme() {
    this.#arpeggio([349.23, 311.13, 261.63, 220.0], 0.11, { len: 0.24, vol: 0.1 });
  }
}
