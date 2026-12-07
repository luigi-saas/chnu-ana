// Lightweight synthesized Moroccan chimes & percussion via Web Audio API (no external mp3 required)
class SoundManager {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playTone(freq, duration = 0.14, type = 'triangle', volume = 0.12, delay = 0) {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch {
      // Ignore autoplay restrictions
    }
  }

  playPop() {
    this.playTone(520, 0.09, 'sine', 0.1);
  }

  playTurn() {
    // Hijaz / Andalusian inspired warm two-note chime
    this.playTone(440, 0.14, 'triangle', 0.12, 0);
    this.playTone(554.37, 0.22, 'triangle', 0.14, 0.1);
  }

  playVote() {
    this.playTone(660, 0.08, 'sine', 0.08);
  }

  playWrong() {
    this.playTone(240, 0.16, 'sawtooth', 0.08, 0);
    this.playTone(195, 0.22, 'sawtooth', 0.08, 0.12);
  }

  playWin() {
    // Festive celebratory arpeggio
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.24, 'triangle', 0.15, idx * 0.09);
    });
  }
}

export const sounds = new SoundManager();
