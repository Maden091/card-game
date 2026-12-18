/**
 * Ember Duel — Pure WebAudio oscillator synthesizer (zero external audio files).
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
    this.tone({ freq: 240, endFreq: 390, type: 'triangle', duration: 0.11, gain: 0.11 });
    this.tone({ freq: 140, endFreq: 90, type: 'sine', duration: 0.09, gain: 0.13, delay: 0.02 });
  }

  select() {
    this.tone({ freq: 520, endFreq: 610, type: 'sine', duration: 0.06, gain: 0.07 });
  }

  kindle() {
    this.tone({ freq: 523.25, type: 'triangle', duration: 0.14, gain: 0.1 });
    this.tone({ freq: 659.25, type: 'triangle', duration: 0.16, gain: 0.1, delay: 0.06 });
    this.tone({ freq: 783.99, type: 'sine', duration: 0.22, gain: 0.09, delay: 0.12 });
  }

  attack() {
    this.tone({ freq: 260, endFreq: 110, type: 'sawtooth', duration: 0.13, gain: 0.08 });
  }

  hit(heavy = false) {
    this.tone({
      freq: heavy ? 155 : 210,
      endFreq: heavy ? 46 : 78,
      type: 'triangle',
      duration: heavy ? 0.22 : 0.14,
      gain: heavy ? 0.19 : 0.13,
    });
    if (heavy) {
      this.tone({ freq: 95, endFreq: 38, type: 'sine', duration: 0.24, gain: 0.18, delay: 0.02 });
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
    const notes = [392.0, 493.88, 587.33, 783.99];
    notes.forEach((f, i) => {
      this.tone({ freq: f, type: 'triangle', duration: 0.24, gain: 0.11, delay: i * 0.09 });
    });
  }

  lose() {
    const notes = [349.23, 311.13, 261.63, 220.0];
    notes.forEach((f, i) => {
      this.tone({ freq: f, type: 'triangle', duration: 0.26, gain: 0.1, delay: i * 0.11 });
    });
  }
}
