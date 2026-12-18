/**
 * Ember Duel v2 — Pure WebAudio tactile tabletop synthesizer (zero external audio files).
 * Supports ascending Kindle Chain chimes (x1 / x2 / x3), spell bursts, and combat impacts.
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
    this.tone({ freq: 245, endFreq: 410, type: 'triangle', duration: 0.1, gain: 0.11 });
    this.tone({ freq: 135, endFreq: 84, type: 'sine', duration: 0.1, gain: 0.14, delay: 0.025 });
  }

  spellCast() {
    this.tone({ freq: 340, endFreq: 720, type: 'sine', duration: 0.18, gain: 0.1 });
    this.tone({ freq: 510, endFreq: 980, type: 'triangle', duration: 0.16, gain: 0.08, delay: 0.04 });
  }

  select() {
    this.tone({ freq: 520, endFreq: 620, type: 'sine', duration: 0.055, gain: 0.07 });
  }

  kindle(chain = 1) {
    const base = chain === 1 ? [523.25, 659.25, 783.99] : chain === 2 ? [587.33, 739.99, 880.0, 1174.66] : [659.25, 830.61, 987.77, 1318.51];
    base.forEach((f, idx) => {
      this.tone({
        freq: f,
        type: idx === base.length - 1 ? 'sine' : 'triangle',
        duration: 0.18 + idx * 0.03,
        gain: 0.1 + Math.min(0.04, chain * 0.012),
        delay: idx * 0.055,
      });
    });
  }

  attack() {
    this.tone({ freq: 270, endFreq: 108, type: 'sawtooth', duration: 0.13, gain: 0.085 });
  }

  hit(heavy = false) {
    this.tone({
      freq: heavy ? 160 : 215,
      endFreq: heavy ? 44 : 78,
      type: 'triangle',
      duration: heavy ? 0.24 : 0.14,
      gain: heavy ? 0.2 : 0.13,
    });
    if (heavy) {
      this.tone({ freq: 92, endFreq: 36, type: 'sine', duration: 0.26, gain: 0.18, delay: 0.02 });
    }
  }

  heal() {
    this.tone({ freq: 392, type: 'sine', duration: 0.16, gain: 0.09 });
    this.tone({ freq: 493.88, type: 'sine', duration: 0.2, gain: 0.09, delay: 0.07 });
  }

  endTurn() {
    this.tone({ freq: 330, endFreq: 260, type: 'triangle', duration: 0.14, gain: 0.09 });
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
