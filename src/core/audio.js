(function (global) {
  "use strict";

  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.sfxGain = null;
      this.bgmGain = null;
      this.muted = false;
      this.bgmVolume = 0.65;
      this.sfxVolume = 0.80;

      this.musicMode = "off"; // off | chill | boss
      this._musicTimer = null;
      this._step = 0;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.sfxGain = this.ctx.createGain();
        this.bgmGain = this.ctx.createGain();

        this.sfxGain.connect(this.masterGain);
        this.bgmGain.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);
        this._syncGains();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(function () {});
      }
    }

    _syncGains() {
      if (!this.ctx || !this.masterGain) return;
      const t = this.ctx.currentTime;
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : 1, t);
      this.sfxGain.gain.setValueAtTime(this.sfxVolume * 0.52, t);
      this.bgmGain.gain.setValueAtTime(this.bgmVolume * 0.34, t);
    }

    setMuted(muted) {
      this.muted = Boolean(muted);
      this._syncGains();
    }

    setBgmVolume(vol) {
      this.bgmVolume = Math.max(0, Math.min(1, vol));
      this._syncGains();
    }

    setSfxVolume(vol) {
      this.sfxVolume = Math.max(0, Math.min(1, vol));
      this._syncGains();
    }

    startMusic(mode) {
      if (this.musicMode === mode && this._musicTimer) return;
      this.stopMusic();
      this.musicMode = mode;
      if (mode === "off") return;

      this.init();
      const bpm = mode === "boss" ? 140 : 88;
      const stepMs = Math.round((60 / bpm / 4) * 1000); // 16th-note pulse
      this._step = 0;
      this._musicTimer = global.setInterval(() => {
        if (!this.ctx || this.ctx.state !== "running" || this.muted || this.bgmVolume <= 0.01) {
          this._step = (this._step + 1) % 32;
          return;
        }
        if (this.musicMode === "boss") {
          this._tickBossStep(this._step);
        } else if (this.musicMode === "chill") {
          this._tickChillStep(this._step);
        }
        this._step = (this._step + 1) % 32;
      }, stepMs);
    }

    stopMusic() {
      if (this._musicTimer) {
        global.clearInterval(this._musicTimer);
        this._musicTimer = null;
      }
      this.musicMode = "off";
    }

    _bgmNote(freq, dur, type, vol, cutoff) {
      if (!this.ctx || !this.bgmGain) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type || "triangle";
      osc.frequency.setValueAtTime(freq, t);

      let target = gain;
      if (cutoff) {
        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(cutoff, t);
        osc.connect(filter);
        filter.connect(gain);
      } else {
        osc.connect(gain);
      }

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(vol || 0.16, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      target.connect(this.bgmGain);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }

    _bgmDrum(isKick) {
      if (!this.ctx || !this.bgmGain) return;
      const t = this.ctx.currentTime;
      if (isKick) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(115, t);
        osc.frequency.exponentialRampToValueAtTime(36, t + 0.13);
        gain.gain.setValueAtTime(0.45, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
        osc.connect(gain);
        gain.connect(this.bgmGain);
        osc.start(t);
        osc.stop(t + 0.16);
      } else {
        // Crisp noise hi-hat / snare tick
        const src = this.ctx.createBufferSource();
        src.buffer = this._noiseBuffer(0.06);
        const filter = this.ctx.createBiquadFilter();
        filter.type = "highpass";
        filter.frequency.value = 3400;
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.14, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.bgmGain);
        src.start(t);
      }
    }

    _tickChillStep(step) {
      // Relaxed 88 BPM lo-fi chill synth groove (Am7 -> Fmaj7 -> Cmaj7 -> G6)
      const chords = [
        [220.0, 261.63, 329.63, 392.0],
        [174.61, 220.0, 261.63, 329.63],
        [261.63, 329.63, 392.0, 493.88],
        [196.0, 246.94, 293.66, 329.63]
      ];
      const bar = Math.floor(step / 8);
      const local = step % 8;

      if (local === 0) {
        // Warm filtered lo-fi pad chord
        chords[bar].forEach((f) => this._bgmNote(f, 1.15, "triangle", 0.08, 950));
        this._bgmNote(chords[bar][0] * 0.5, 0.9, "sine", 0.24);
      }
      if (local === 0 || local === 5) this._bgmDrum(true);
      if (local === 2 || local === 4 || local === 6) this._bgmDrum(false);
      if (local === 3 || local === 7) {
        const arp = chords[bar][local % 4] * 1.5;
        this._bgmNote(arp, 0.35, "sine", 0.085, 1400);
      }
    }

    _tickBossStep(step) {
      // Intense 140 BPM serious dark-synth boss theme (E minor / Phrygian drive)
      const bassRoots = [82.41, 82.41, 98.0, 73.42]; // E2, E2, G2, D2
      const arpScale = [329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 349.23, 329.63];
      const bar = Math.floor(step / 8);
      const local = step % 8;

      // Driving 8th-note dark saw bass
      if (step % 2 === 0) {
        this._bgmNote(bassRoots[bar], 0.16, "sawtooth", 0.18, 620);
      }
      // Heavy 4-on-the-floor kick & driving hats
      if (local === 0 || local === 4 || local === 6) this._bgmDrum(true);
      if (local === 2 || local === 6 || step % 2 === 1) this._bgmDrum(false);
      // Sharp menacing arpeggio lead
      const lead = arpScale[local] * (bar === 3 ? 0.94 : 1.0);
      this._bgmNote(lead, 0.14, "square", 0.075, 1800);
    }

    _canPlaySfx() {
      if (this.muted || this.sfxVolume <= 0.01) return false;
      this.init();
      return Boolean(this.ctx && this.sfxGain);
    }

    _noiseBuffer(duration) {
      const sampleRate = this.ctx.sampleRate;
      const length = Math.max(1, Math.floor(sampleRate * duration));
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
      return buffer;
    }

    _tone(freqStart, freqEnd, duration, type, volume, delay) {
      if (!this._canPlaySfx()) return;
      const t = this.ctx.currentTime + (delay || 0);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type || "triangle";
      osc.frequency.setValueAtTime(freqStart, t);
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + duration);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(volume || 0.25, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + duration + 0.02);
    }

    whoosh(pitchMul, intensity) {
      if (!this._canPlaySfx()) return;
      const t = this.ctx.currentTime;
      const dur = 0.13;
      const src = this.ctx.createBufferSource();
      src.buffer = this._noiseBuffer(dur);
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      const base = 420 * (pitchMul || 1);
      filter.frequency.setValueAtTime(base * 1.8, t);
      filter.frequency.exponentialRampToValueAtTime(base * 0.45, t + dur);
      filter.Q.value = 1.6;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.28 * (intensity || 1), t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      src.start(t);
    }

    hit(heavy, crit) {
      if (!this._canPlaySfx()) return;
      this._tone(heavy ? 180 : 260, 48, heavy ? 0.16 : 0.1, "sawtooth", heavy ? 0.36 : 0.24);
      if (crit) this._tone(980, 1480, 0.12, "triangle", 0.22);
      this._tone(heavy ? 640 : 880, heavy ? 310 : 440, 0.09, "square", 0.12);
    }

    shieldBlock() {
      if (!this._canPlaySfx()) return;
      this._tone(720, 460, 0.13, "square", 0.22);
      this._tone(1240, 920, 0.1, "sine", 0.15, 0.02);
    }

    playerHurt() {
      if (!this._canPlaySfx()) return;
      this._tone(210, 72, 0.18, "sawtooth", 0.32);
    }

    jump(isDouble) {
      if (!this._canPlaySfx()) return;
      this._tone(isDouble ? 340 : 220, isDouble ? 720 : 520, 0.11, "sine", 0.16);
    }

    fastFall() {
      this.whoosh(0.75, 0.8);
    }

    dash() {
      this.whoosh(1.6, 1.15);
      this._tone(520, 210, 0.1, "triangle", 0.14);
    }

    potionDrink() {
      if (!this._canPlaySfx()) return;
      this._tone(440, 660, 0.12, "sine", 0.22);
      this._tone(660, 990, 0.18, "triangle", 0.22, 0.09);
    }

    enchantedApple() {
      if (!this._canPlaySfx()) return;
      [587.33, 739.99, 880, 1174.66].forEach((f, i) => {
        this._tone(f, f * 1.04, 0.28, "triangle", 0.24, i * 0.07);
      });
    }

    specialCast(tier) {
      if (!this._canPlaySfx()) return;
      const base = 260 + tier * 75;
      this._tone(base, base * 2.1, 0.22, "sawtooth", 0.26);
      this._tone(base * 1.5, base * 0.7, 0.3, "triangle", 0.22, 0.06);
      this.whoosh(1.4, 1.3);
    }

    ultimateBurst(tier) {
      if (!this._canPlaySfx()) return;
      const t = tier || 1;
      this._tone(70 + t * 9, 30, 0.7, "sawtooth", 0.42);
      this._tone(220 + t * 90, 900 + t * 220, 0.45, "square", 0.16, 0.03);
      this._tone(1200 + t * 180, 260, 0.55, "triangle", 0.16, 0.08);
      this.whoosh(0.55 + t * 0.1, 1.7);
      this._tone(1760 + t * 90, 1760 + t * 90, 0.18, "sine", 0.1, 0.16);
    }

    bossRoar() {
      if (!this._canPlaySfx()) return;
      this._tone(115, 42, 0.65, "sawtooth", 0.42);
      this._tone(165, 58, 0.6, "square", 0.22, 0.04);
      this.whoosh(0.45, 1.5);
    }

    bossSlam() {
      if (!this._canPlaySfx()) return;
      this._tone(130, 30, 0.38, "sawtooth", 0.5);
      const t = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this._noiseBuffer(0.32);
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(340, t);
      filter.frequency.exponentialRampToValueAtTime(65, t + 0.32);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.45, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      src.start(t);
    }

    padlockBreak() {
      if (!this._canPlaySfx()) return;
      this._tone(520, 920, 0.08, "square", 0.22);
      this._tone(980, 1520, 0.16, "triangle", 0.26, 0.08);
    }

    doorOpen() {
      if (!this._canPlaySfx()) return;
      this._tone(190, 320, 0.26, "triangle", 0.24);
      this._tone(380, 560, 0.22, "sine", 0.18, 0.1);
    }

    royalGateOpen() {
      this._tone(110, 82, 0.55, "sawtooth", 0.28);
      this.royalFanfare();
    }

    royalFanfare() {
      if (!this._canPlaySfx()) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        this._tone(f, f * 1.01, 0.32, "triangle", 0.24, idx * 0.11);
      });
    }

    upgradeChime() {
      if (!this._canPlaySfx()) return;
      this._tone(587.33, 880, 0.14, "sine", 0.22);
      this._tone(880, 1174.66, 0.18, "triangle", 0.2, 0.08);
    }

    evolutionFanfare() {
      if (!this._canPlaySfx()) return;
      [440, 554.37, 659.25, 880, 1108.73, 1318.5].forEach((f, idx) => {
        this._tone(f, f * 1.02, 0.35, "triangle", 0.25, idx * 0.09);
      });
    }

    coinPickup() {
      if (!this._canPlaySfx()) return;
      this._tone(1046, 1568, 0.08, "sine", 0.14);
    }

    uiClick() {
      if (!this._canPlaySfx()) return;
      this._tone(620, 820, 0.05, "sine", 0.12);
    }
  }

  global.StickmanApp = global.StickmanApp || {};
  global.StickmanApp.Audio = new SoundEngine();
})(window);
