// Friendly Moroccan-flavoured game audio — everything is synthesized live with the
// Web Audio API so the game needs zero audio downloads and stays light.
//
// Sound design notes:
//  • Melodies use the Hijaz / Andalusian scale that gives Moroccan music its character.
//  • Timbres are warm and soft (sine, triangle, gently filtered plucks) — friendly, never harsh.
//  • Percussion imitates bendir (doum), darbuka (tek) and qraqeb (metal shakers).
//  • A gentle generative "majlis" loop plays under the game if the player keeps music on.

// D Hijaz — the classic Moroccan / Middle-Eastern colour.
const HIJAZ = [293.66, 311.13, 369.99, 392.0, 440.0, 466.16, 523.25, 587.33, 622.25, 739.99];
const D_MINOR_PENTA = [293.66, 349.23, 392.0, 440.0, 523.25, 587.33];

const NOTE = {
  D3: 146.83,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  C4: 261.63,
  D4: 293.66,
  Eb4: 311.13,
  Fs4: 369.99,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
};

class SoundManager {
  constructor() {
    this.enabled = true; // sound effects
    this.musicEnabled = true; // ambient music
    this.ctx = null;
    this.master = null;
    this.sfxBus = null;
    this.musicBus = null;
    this.wetBus = null;
    this.noiseBuffer = null;
    this.musicTimer = null;
    this.nextBarTime = 0;
    this.barIndex = 0;
    this.droneNodes = [];
    this.unlocked = false;

    if (typeof document !== 'undefined') {
      const unlock = () => {
        this.init();
        if (this.musicEnabled) this.startMusic();
        document.removeEventListener('pointerdown', unlock);
        document.removeEventListener('keydown', unlock);
      };
      document.addEventListener('pointerdown', unlock, { once: true });
      document.addEventListener('keydown', unlock, { once: true });
    }
  }

  // ---------------------------------------------------------------- core audio

  init() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      // Master with a soft limiter-ish gain so stacked notes never clip.
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.9;
      this.master.connect(this.ctx.destination);

      // A tiny wandering delay gives the "riad courtyard" warmth.
      this.wetBus = this.ctx.createGain();
      this.wetBus.gain.value = 0.16;
      const delay = this.ctx.createDelay(0.6);
      delay.delayTime.value = 0.19;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.24;
      const damp = this.ctx.createBiquadFilter();
      damp.type = 'lowpass';
      damp.frequency.value = 2200;
      this.wetBus.connect(delay);
      delay.connect(damp);
      damp.connect(feedback);
      feedback.connect(delay);
      delay.connect(this.master);

      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = 0.5;
      this.sfxBus.connect(this.master);
      this.sfxBus.connect(this.wetBus);

      this.musicBus = this.ctx.createGain();
      this.musicBus.gain.value = 0.0;
      this.musicBus.connect(this.master);
      this.musicBus.connect(this.wetBus);

      // Pre-render a short noise buffer for shakers and drum skins.
      const noiseLen = Math.floor(this.ctx.sampleRate * 0.5);
      this.noiseBuffer = this.ctx.createBuffer(1, noiseLen, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < noiseLen; i++) data[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  get now() {
    return this.ctx ? this.ctx.currentTime : 0;
  }

  _tone({ freq, dur = 0.2, type = 'sine', vol = 0.16, delay = 0, attack = 0.01, glideTo = null, bus = 'sfx', detune = 0 }) {
    if (!this.ctx) return;
    const t = this.now + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (glideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, glideTo), t + dur);
    if (detune) osc.detune.value = detune;

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(gain);
    gain.connect(bus === 'music' ? this.musicBus : this.sfxBus);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  // Warm plucked-string (oud / guembri flavoured) note.
  _pluck(freq, { dur = 0.42, vol = 0.14, delay = 0, bus = 'sfx', bright = 2400 } = {}) {
    if (!this.ctx) return;
    const t = this.now + delay;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc2.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    osc2.frequency.setValueAtTime(freq * 2.002, t);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(bright, t);
    filter.frequency.exponentialRampToValueAtTime(600, t + dur);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(bus === 'music' ? this.musicBus : this.sfxBus);
    osc.start(t);
    osc2.start(t);
    osc.stop(t + dur);
    osc2.stop(t + dur);
  }

  // Bell / music-box tone used for friendly UI feedback.
  _bell(freq, { dur = 0.5, vol = 0.1, delay = 0, bus = 'sfx' } = {}) {
    this._tone({ freq, dur, type: 'sine', vol, delay, attack: 0.006, bus });
    this._tone({ freq: freq * 2.01, dur: dur * 0.7, type: 'sine', vol: vol * 0.35, delay, bus });
    this._tone({ freq: freq * 3.02, dur: dur * 0.45, type: 'sine', vol: vol * 0.16, delay, bus });
  }

  _noise({ dur = 0.06, vol = 0.1, delay = 0, freq = 5000, q = 1.4, type = 'bandpass', bus = 'sfx' }) {
    if (!this.ctx || !this.noiseBuffer) return;
    const t = this.now + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(bus === 'music' ? this.musicBus : this.sfxBus);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  // Bendir / darbuka low "doum".
  _doum(delay = 0, vol = 0.3, bus = 'sfx') {
    if (!this.ctx) return;
    const t = this.now + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(58, t + 0.17);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    osc.connect(gain);
    gain.connect(bus === 'music' ? this.musicBus : this.sfxBus);
    osc.start(t);
    osc.stop(t + 0.36);
    this._noise({ dur: 0.045, vol: vol * 0.35, delay, freq: 380, q: 0.8, type: 'lowpass', bus });
  }

  // Crisp hand-drum "tek".
  _tek(delay = 0, vol = 0.1, bus = 'sfx') {
    this._noise({ dur: 0.05, vol, delay, freq: 2400, q: 1.8, bus });
    this._tone({ freq: 620, dur: 0.05, type: 'triangle', vol: vol * 0.5, delay, bus });
  }

  // Metallic qraqeb shaker.
  _qraqeb(delay = 0, vol = 0.07, bus = 'sfx') {
    this._noise({ dur: 0.035, vol, delay, freq: 7200, q: 2.2, bus });
    this._noise({ dur: 0.03, vol: vol * 0.7, delay: delay + 0.035, freq: 8200, q: 2.6, bus });
  }

  _qraqebFlourish(delay = 0, vol = 0.06) {
    for (let i = 0; i < 5; i++) this._qraqeb(delay + i * 0.045, vol * (1 - i * 0.1));
  }

  // ---------------------------------------------------------------- game sounds

  /** Soft marimba-ish tap for buttons, toggles and generic clicks. */
  playPop() {
    if (!this.enabled) return;
    this.init();
    this._pluck(NOTE.A4, { dur: 0.2, vol: 0.11, bright: 3200 });
    this._bell(NOTE.A4 * 2, { dur: 0.16, vol: 0.045, delay: 0.01 });
  }

  /** Turning over a card / opening a panel. */
  playFlip() {
    if (!this.enabled) return;
    this.init();
    this._noise({ dur: 0.09, vol: 0.05, freq: 1800, q: 0.9, type: 'bandpass' });
    this._pluck(NOTE.G4, { dur: 0.18, vol: 0.09, delay: 0.05 });
  }

  /** It's your turn — friendly three-note Hijaz welcome. */
  playTurn() {
    if (!this.enabled) return;
    this.init();
    [NOTE.D4, NOTE.Fs4, NOTE.A4].forEach((f, i) => {
      this._pluck(f, { dur: 0.5, vol: 0.12, delay: i * 0.1 });
    });
    this._qraqebFlourish(0.02, 0.045);
    this._bell(NOTE.D5, { dur: 0.7, vol: 0.06, delay: 0.3 });
  }

  /** Someone asked a question — a curious little rising phrase. */
  playQuestion() {
    if (!this.enabled) return;
    this.init();
    this._pluck(NOTE.A4, { dur: 0.28, vol: 0.1 });
    this._pluck(NOTE.C5, { dur: 0.34, vol: 0.09, delay: 0.12 });
    this._bell(NOTE.Eb4 * 2, { dur: 0.4, vol: 0.045, delay: 0.24 });
  }

  /** Voting yes/no — a warm wooden tick with a smile. */
  playVote() {
    if (!this.enabled) return;
    this.init();
    this._tek(0, 0.11);
    this._bell(NOTE.G4, { dur: 0.3, vol: 0.055, delay: 0.02 });
  }

  /** A new clue is revealed — magical shimmer with qraqeb sparkle. */
  playClue() {
    if (!this.enabled) return;
    this.init();
    [NOTE.D4, NOTE.Fs4, NOTE.A4, NOTE.D5].forEach((f, i) => {
      this._bell(f, { dur: 0.55, vol: 0.075, delay: i * 0.075 });
    });
    this._qraqebFlourish(0.1, 0.04);
  }

  /** Correct guess — festive but friendly Moroccan celebration. */
  playWin() {
    if (!this.enabled) return;
    this.init();
    const melody = [NOTE.D4, NOTE.Fs4, NOTE.A4, NOTE.C5, NOTE.D5];
    melody.forEach((f, i) => {
      this._pluck(f, { dur: 0.55, vol: 0.13, delay: i * 0.095 });
      this._bell(f, { dur: 0.6, vol: 0.05, delay: i * 0.095 });
    });
    this._qraqebFlourish(0, 0.055);
    this._doum(0, 0.28);
    this._doum(0.28, 0.18);
    this._doum(0.52, 0.22);
    this._bell(NOTE.D5 * 2, { dur: 1.1, vol: 0.07, delay: 0.5 });
  }

  /** Wrong guess — a gentle, sympathetic "aww", never harsh. */
  playWrong() {
    if (!this.enabled) return;
    this.init();
    this._pluck(NOTE.A3, { dur: 0.34, vol: 0.09, bright: 1400 });
    this._pluck(NOTE.Fs4, { dur: 0.42, vol: 0.075, delay: 0.13, bright: 1200, });
    this._tone({ freq: NOTE.Eb4, dur: 0.6, type: 'sine', vol: 0.05, delay: 0.24, glideTo: NOTE.D4 });
  }

  /** "So close!" — encouraging upward bend. */
  playClose() {
    if (!this.enabled) return;
    this.init();
    this._pluck(NOTE.G4, { dur: 0.3, vol: 0.1 });
    this._tone({ freq: NOTE.A4, dur: 0.45, type: 'sine', vol: 0.08, delay: 0.12, glideTo: NOTE.D5 });
    this._qraqeb(0.2, 0.045);
  }

  /** A round begins — bendir groove + welcoming melody. */
  playRoundStart() {
    if (!this.enabled) return;
    this.init();
    this._doum(0, 0.26);
    this._doum(0.3, 0.16);
    this._tek(0.45, 0.09);
    this._doum(0.6, 0.2);
    [NOTE.D4, NOTE.A4, NOTE.C5].forEach((f, i) => {
      this._pluck(f, { dur: 0.5, vol: 0.1, delay: 0.05 + i * 0.14 });
    });
  }

  /** Round is over — soft resolution, ready for the next one. */
  playRoundEnd() {
    if (!this.enabled) return;
    this.init();
    this._doum(0, 0.24);
    this._doum(0.32, 0.15);
    [NOTE.C5, NOTE.A4, NOTE.Fs4, NOTE.D4].forEach((f, i) => {
      this._pluck(f, { dur: 0.55, vol: 0.1, delay: i * 0.12 });
    });
  }

  /** Final game over — a longer, happy fanfare. */
  playGameOver() {
    if (!this.enabled) return;
    this.init();
    const melody = [NOTE.D4, NOTE.Fs4, NOTE.A4, NOTE.D5, NOTE.C5, NOTE.A4, NOTE.D5];
    melody.forEach((f, i) => {
      this._pluck(f, { dur: 0.6, vol: 0.115, delay: i * 0.14 });
      this._bell(f, { dur: 0.7, vol: 0.042, delay: i * 0.14 });
    });
    [0, 0.28, 0.56, 0.98, 1.26].forEach((d, i) => this._doum(d, 0.22 - i * 0.01));
    this._qraqebFlourish(0.6, 0.05);
    this._qraqebFlourish(1.1, 0.05);
  }

  /** Someone joined the majlis. */
  playJoin() {
    if (!this.enabled) return;
    this.init();
    [NOTE.A4, NOTE.C5, NOTE.D5].forEach((f, i) => this._bell(f, { dur: 0.35, vol: 0.06, delay: i * 0.08 }));
  }

  /** Chat message — barely-there blip so it never gets annoying. */
  playChat() {
    if (!this.enabled) return;
    this.init();
    this._tone({ freq: NOTE.C5, dur: 0.09, type: 'sine', vol: 0.035 });
  }

  /** Turn timer tick. `urgent` is used for the final seconds. */
  playTick(urgent = false) {
    if (!this.enabled) return;
    this.init();
    if (urgent) {
      this._tek(0, 0.09);
      this._tone({ freq: NOTE.A4, dur: 0.08, type: 'triangle', vol: 0.05 });
    } else {
      this._noise({ dur: 0.025, vol: 0.022, freq: 3200, q: 1.2 });
    }
  }

  /** Copying an invite link. */
  playCopy() {
    if (!this.enabled) return;
    this.init();
    this._bell(NOTE.G4, { dur: 0.24, vol: 0.055 });
    this._bell(NOTE.D5, { dur: 0.28, vol: 0.045, delay: 0.07 });
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
    if (this.enabled) this.init();
  }

  // ---------------------------------------------------------------- ambient music

  setMusicEnabled(value) {
    this.musicEnabled = Boolean(value);
    if (this.musicEnabled) this.startMusic();
    else this.stopMusic();
  }

  startMusic() {
    if (typeof window === 'undefined') return;
    this.init();
    if (!this.ctx || this.musicTimer) return;

    // Browsers keep the context suspended until a real gesture. We retry shortly
    // instead of scheduling everything into the past (which would burst on resume).
    if (this.ctx.state !== 'running') {
      if (!this._musicRetry) {
        this._musicRetry = setTimeout(() => {
          this._musicRetry = null;
          if (this.musicEnabled) this.startMusic();
        }, 150);
      }
      return;
    }

    this.musicBus.gain.cancelScheduledValues(this.now);
    this.musicBus.gain.setValueAtTime(Math.max(0.0001, this.musicBus.gain.value), this.now);
    this.musicBus.gain.linearRampToValueAtTime(0.5, this.now + 1.5);

    this.barIndex = 0;
    this.nextBarTime = this.now + 0.15;
    this._scheduleMusic();
    this.musicTimer = setInterval(() => this._scheduleMusic(), 600);
  }

  stopMusic() {
    if (this._musicRetry) {
      clearTimeout(this._musicRetry);
      this._musicRetry = null;
    }
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (this.ctx && this.musicBus) {
      this.musicBus.gain.cancelScheduledValues(this.now);
      this.musicBus.gain.setValueAtTime(Math.max(0.0001, this.musicBus.gain.value), this.now);
      this.musicBus.gain.linearRampToValueAtTime(0.0001, this.now + 0.6);
    }
    this.droneNodes.forEach(({ osc, gain }) => {
      try {
        gain.gain.cancelScheduledValues(this.now);
        gain.gain.setTargetAtTime(0.0001, this.now, 0.2);
        osc.stop(this.now + 1);
      } catch {
        /* already stopped */
      }
    });
    this.droneNodes = [];
  }

  // 4/4 at 82 BPM, softly swung — a lazy afternoon in a riad courtyard.
  _scheduleMusic() {
    if (!this.ctx || !this.musicEnabled) return;
    const BEAT = 60 / 82;
    const BAR = BEAT * 4;

    while (this.nextBarTime < this.now + 1.6) {
      const bar = this.barIndex;
      const start = this.nextBarTime - this.now;

      // Soft drone every other bar (D + A) for warmth.
      if (bar % 2 === 0) {
        [NOTE.D3, NOTE.A3 * 0.999].forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = i === 0 ? freq : freq / 2;
          gain.gain.setValueAtTime(0.0001, this.now + start);
          gain.gain.linearRampToValueAtTime(0.035, this.now + start + 0.8);
          gain.gain.linearRampToValueAtTime(0.0001, this.now + start + BAR * 2);
          osc.connect(gain);
          gain.connect(this.musicBus);
          osc.start(this.now + start);
          osc.stop(this.now + start + BAR * 2 + 0.1);
          this.droneNodes.push({ osc, gain, endsAt: this.now + start + BAR * 2 });
          if (this.droneNodes.length > 12) {
            this.droneNodes = this.droneNodes.filter((d) => d.endsAt > this.now - 0.5);
          }
        });
      }

      // Gentle oud-like melody, deterministic but with a light humanising lift.
      const phrases = [
        [0, 2, 4, 3, 2, 4, 5, 4],
        [0, 3, 2, 4, 5, 4, 2, 1],
        [4, 3, 2, 3, 4, 5, 7, 4],
        [2, 4, 3, 5, 4, 3, 1, 0],
      ];
      const phrase = phrases[bar % phrases.length];
      phrase.forEach((step, i) => {
        if (i % 4 === 3 && bar % 3 === 1) return; // leave a little breathing space
        const freq = HIJAZ[step] / 2;
        this._pluck(freq, {
          dur: 0.55,
          vol: 0.05,
          delay: start + i * (BEAT / 2),
          bus: 'music',
          bright: 1600,
        });
      });

      // Bendir pulse: doum on 1 and 3, tek on the "and" of 2 and 4.
      this._doum(start, 0.11, 'music');
      this._doum(start + BEAT * 2, 0.085, 'music');
      this._tek(start + BEAT * 1.5, 0.03, 'music');
      this._tek(start + BEAT * 3.5, 0.028, 'music');
      if (bar % 2 === 1) this._qraqeb(start + BEAT * 3.75, 0.02, 'music');

      this.barIndex += 1;
      this.nextBarTime += BAR;
    }
  }
}

export const sounds = new SoundManager();
export { HIJAZ, NOTE };
