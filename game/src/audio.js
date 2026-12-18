/**
 * Ember Duel v3 — Pure WebAudio tabletop sound synthesizer (100% offline).
 * Synthesizes tactile card snaps, ascending Kindle Chain chimes, Hearth Fury surge, and combat impacts.
 */

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  tone({ freq = 440, endFreq = null, type = 'triangle', duration = 0.12, gain = 0.12, delay = 0 }) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.linearRampToValueAtTime(gain, now + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playCard() {
    this.tone({ freq: 250, endFreq: 420, type: 'triangle', duration: 0.095, gain: 0.11 });
    this.tone({ freq: 140, endFreq: 86, type: 'sine', duration: 0.1, gain: 0.14, delay: 0.024 });
  }

  spellCast() {
    this.tone({ freq: 350, endFreq: 740, type: 'sine', duration: 0.17, gain: 0.1 });
    this.tone({ freq: 525, endFreq: 1020, type: 'triangle', duration: 0.16, gain: 0.08, delay: 0.04 });
  }

  select() {
    this.tone({ freq: 530, endFreq: 640, type: 'sine', duration: 0.05, gain: 0.065 });
  }

  kindle(chain = 1) {
    const chords = {
      1: [523.25, 659.25, 783.99],
      2: [587.33, 739.99, 880.0, 1174.66],
      3: [659.25, 830.61, 987.77, 1318.51, 1567.98],
    };
    const notes = chords[chain] || chords[1];
    notes.forEach((f, idx) => {
      this.tone({
        freq: f,
        type: idx === notes.length - 1 ? 'sine' : 'triangle',
        duration: 0.17 + idx * 0.03,
        gain: 0.095 + Math.min(0.045, chain * 0.014),
        delay: idx * 0.05,
      });
    });
  }

  hearthFury() {
    const notes = [220.0, 329.63, 440.0, 659.25];
    notes.forEach((f, idx) => {
      this.tone({
        freq: f,
        endFreq: f * 1.06,
        type: idx === 0 ? 'sawtooth' : 'triangle',
        duration: 0.26,
        gain: idx === 0 ? 0.09 : 0.11,
        delay: idx * 0.06,
      });
    });
  }

  attack() {
    this.tone({ freq: 275, endFreq: 105, type: 'sawtooth', duration: 0.125, gain: 0.085 });
  }

  hit(heavy = false) {
    this.tone({
      freq: heavy ? 155 : 215,
      endFreq: heavy ? 42 : 78,
      type: 'triangle',
      duration: heavy ? 0.24 : 0.14,
      gain: heavy ? 0.2 : 0.13,
    });
    if (heavy) {
      this.tone({ freq: 90, endFreq: 35, type: 'sine', duration: 0.26, gain: 0.18, delay: 0.02 });
    }
  }

  heal() {
    this.tone({ freq: 392, type: 'sine', duration: 0.15, gain: 0.09 });
    this.tone({ freq: 493.88, type: 'sine', duration: 0.19, gain: 0.09, delay: 0.07 });
  }

  endTurn() {
    this.tone({ freq: 330, endFreq: 260, type: 'triangle', duration: 0.13, gain: 0.09 });
  }

  win() {
    const notes = [392.0, 493.88, 587.33, 783.99, 987.77];
    notes.forEach((f, i) => {
      this.tone({ freq: f, type: 'triangle', duration: 0.25, gain: 0.11, delay: i * 0.085 });
    });
  }

  lose() {
    const notes = [349.23, 311.13, 261.63, 220.0];
    notes.forEach((f, i) => {
      this.tone({ freq: f, type: 'triangle', duration: 0.26, gain: 0.1, delay: i * 0.11 });
    });
  }
}
