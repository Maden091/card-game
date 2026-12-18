/**
 * Ember Duel — Offline WebAudio tabletop foley & musical chime synth.
 * Pure procedural synthesis; safe when muted or without AudioContext.
 */

export class AudioRig {
  constructor() {
    this._ctx = null;
    this._muted = false;
  }

  get muted() {
    return this._muted;
  }

  toggle() {
    this._muted = !this._muted;
    return this._muted;
  }

  _context() {
    if (this._muted || typeof window === 'undefined') return null;
    if (!this._ctx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioCtor) this._ctx = new AudioCtor();
    }
    if (this._ctx && this._ctx.state === 'suspended') {
      this._ctx.resume().catch(() => {});
    }
    return this._ctx;
  }

  _tone(startHz, endHz, duration, gainPeak, type = 'triangle', delay = 0) {
    const ctx = this._context();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startHz, now);
    if (endHz && endHz !== startHz) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(28, endHz), now + duration);
    }
    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.linearRampToValueAtTime(gainPeak, now + 0.01);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  _crackle(duration = 0.08, gainPeak = 0.05, cutoff = 1400, delay = 0) {
    const ctx = this._context();
    if (!ctx) return;
    const len = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i += 1) {
      const falloff = 1 - i / len;
      ch[i] = (Math.random() * 2 - 1) * falloff * falloff;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = cutoff;
    const amp = ctx.createGain();
    const now = ctx.currentTime + delay;
    amp.gain.setValueAtTime(gainPeak, now);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(hp);
    hp.connect(amp);
    amp.connect(ctx.destination);
    src.start(now);
    src.stop(now + duration + 0.015);
  }

  _sequence(freqs, gap, duration, peak, type = 'triangle', leadDelay = 0) {
    freqs.forEach((hz, idx) => {
      this._tone(hz, hz * 1.008, duration + idx * 0.02, peak, type, leadDelay + idx * gap);
    });
  }

  playHover() {
    this._tone(660, 740, 0.03, 0.028, 'sine');
  }

  playSelect() {
    this._tone(520, 650, 0.045, 0.06, 'sine');
  }

  playCardSlam() {
    this._tone(270, 460, 0.08, 0.1, 'triangle');
    this._tone(136, 78, 0.11, 0.13, 'sine', 0.018);
    this._crackle(0.055, 0.045, 1900);
  }

  playSpellCast() {
    this._tone(340, 780, 0.15, 0.09, 'sine');
    this._tone(510, 1020, 0.14, 0.07, 'triangle', 0.035);
    this._crackle(0.1, 0.05, 1500, 0.02);
  }

  playChain(tier = 1) {
    const chords = {
      1: [523.25, 659.25, 783.99],
      2: [587.33, 739.99, 880.0, 1174.66],
      3: [659.25, 830.61, 987.77, 1318.51, 1567.98],
    };
    const notes = chords[tier] || chords[1];
    this._sequence(notes, 0.046, 0.16, 0.095 + Math.min(0.045, tier * 0.014), 'triangle');
    if (tier >= 3) {
      this._tone(190, 92, 0.24, 0.095, 'sawtooth', 0.08);
      this._crackle(0.16, 0.075, 950, 0.1);
    }
  }

  playShift() {
    this._sequence([293.66, 440.0, 587.33, 739.99], 0.052, 0.2, 0.09, 'triangle');
    this._crackle(0.13, 0.055, 1700, 0.04);
  }

  playFury() {
    const ladder = [220.0, 329.63, 440.0, 659.25];
    ladder.forEach((hz, i) => {
      this._tone(hz, hz * 1.05, 0.24, i === 0 ? 0.085 : 0.105, i === 0 ? 'sawtooth' : 'triangle', i * 0.055);
    });
    this._crackle(0.14, 0.06, 1150, 0.05);
  }

  playSwing() {
    this._tone(290, 98, 0.12, 0.082, 'sawtooth');
  }

  playHit(heavy = false) {
    this._tone(heavy ? 148 : 210, heavy ? 38 : 74, heavy ? 0.24 : 0.135, heavy ? 0.19 : 0.12, 'triangle');
    if (heavy) {
      this._tone(86, 32, 0.25, 0.17, 'sine', 0.018);
      this._crackle(0.12, 0.075, 720);
    }
  }

  playHeal() {
    this._sequence([392.0, 493.88, 587.33], 0.058, 0.14, 0.082, 'sine');
  }

  playTurnBell() {
    this._tone(336, 258, 0.125, 0.085, 'triangle');
  }

  playTaunt() {
    this._tone(430, 505, 0.06, 0.042, 'triangle');
  }

  playVictory() {
    this._sequence([392.0, 493.88, 587.33, 783.99, 987.77, 1174.66], 0.072, 0.22, 0.105, 'triangle');
    this._crackle(0.18, 0.058, 1950, 0.18);
  }

  playDefeat() {
    this._sequence([349.23, 311.13, 261.63, 220.0], 0.105, 0.22, 0.095, 'triangle');
  }
}
