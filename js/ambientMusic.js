// RELA — Zero-Dependency Calm Ambient Welcome Chime & Soft Music Engine (Web Audio API, 100% Offline)
// Gently plays a soothing 4-second acoustic piano/pad melody when opening a new page,
// and immediately fades out whenever Barzan speaks or any media/audio plays!

class AmbientMusicEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.activeGain = null;
    this.activeNodes = [];
    this.lastPlayedAt = 0;

    // Gentle, calm pentatonic/major-7th harmonic progressions per section
    this.palettes = {
      dashboard:   [261.63, 329.63, 392.00, 493.88, 523.25], // Cmaj7 warm welcome
      reading:     [293.66, 369.99, 440.00, 554.37, 587.33], // Dmaj7 calm study
      coursebook:  [246.94, 329.63, 392.00, 493.88, 587.33], // Em9 / Gmaj7 airy
      smartboard:  [261.63, 293.66, 392.00, 440.00, 523.25], // C6 bright focus
      audio:       [220.00, 261.63, 329.63, 392.00, 440.00], // Am7 soothing
      grammar:     [293.66, 349.23, 440.00, 523.25, 587.33], // Dm9 gentle
      vocabulary:  [261.63, 329.63, 392.00, 440.00, 659.25], // C pentatonic sparkle
      speaking:    [329.63, 392.00, 493.88, 587.33, 659.25], // Em7 encouraging
      flashcards:  [261.63, 349.23, 440.00, 523.25, 659.25], // Fmaj7 calm memory
      extra:       [293.66, 369.99, 440.00, 523.25, 587.33], // D gentle
      assessments: [220.00, 293.66, 349.23, 440.00, 523.25], // Calm focus
    };
  }

  setEnabled(flag) {
    this.enabled = Boolean(flag);
    if (!this.enabled) this.stop();
  }

  _ensureCtx() {
    if (typeof window === 'undefined') return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!this.ctx) this.ctx = new AC();
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  stop() {
    try {
      if (this.activeGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.activeGain.gain.cancelScheduledValues(now);
        this.activeGain.gain.setValueAtTime(this.activeGain.gain.value || 0.001, now);
        this.activeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      }
      const nodes = this.activeNodes.slice();
      this.activeNodes = [];
      setTimeout(() => {
        nodes.forEach(n => { try { n.stop(); n.disconnect(); } catch {} });
      }, 220);
    } catch {}
  }

  playPageChime(route = 'dashboard') {
    if (!this.enabled) return;
    const nowMs = Date.now();
    if (nowMs - this.lastPlayedAt < 600) return;
    this.lastPlayedAt = nowMs;

    const ctx = this._ensureCtx();
    if (!ctx) return;

    this.stop();

    try {
      const now = ctx.currentTime + 0.04;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(0.11, now + 0.35);
      master.gain.setValueAtTime(0.11, now + 2.4);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);

      // Warm low-pass filter so tones sound like a soft felt piano & warm pad
      const lpf = ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(1450, now);
      master.connect(lpf);
      lpf.connect(ctx.destination);

      this.activeGain = master;
      const notes = this.palettes[route] || this.palettes.dashboard;
      const created = [];

      // Soft warm underlying pad chord
      [notes[0] / 2, notes[2] / 2].forEach(freq => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.22, now + 0.8);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 4.3);
        osc.connect(g);
        g.connect(master);
        osc.start(now);
        osc.stop(now + 4.4);
        created.push(osc);
      });

      // Gentle staggered arpeggio notes (like a calm Duolingo/headspace piano chime)
      notes.forEach((freq, idx) => {
        const t0 = now + idx * 0.34;
        const osc = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const g = ctx.createGain();

        osc.type = 'sine';
        osc2.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t0);
        osc2.frequency.setValueAtTime(freq * 2, t0);

        const g2 = ctx.createGain();
        g2.gain.setValueAtTime(0.08, t0);

        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.32, t0 + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.85);

        osc.connect(g);
        osc2.connect(g2);
        g2.connect(g);
        g.connect(master);

        osc.start(t0);
        osc2.start(t0);
        osc.stop(t0 + 1.95);
        osc2.stop(t0 + 1.95);
        created.push(osc, osc2);
      });

      this.activeNodes = created;
    } catch {}
  }
}

export const ambientMusic = new AmbientMusicEngine();
