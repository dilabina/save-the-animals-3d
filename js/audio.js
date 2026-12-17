/**
 * Save The Animals - 3D Puzzle Adventure
 * Procedural Web Audio Synthesizer (BGM & SFX)
 * 100% self-contained, no external audio file dependencies.
 */

class SoundManager {
  constructor() {
    this.ctx = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.masterGain = null;
    this.isMusicPlaying = false;
    this.bgmTimer = null;
    this.settings = {
      music: true,
      sfx: true,
      musicVolume: 0.6,
      sfxVolume: 0.8
    };
    this.currentNoteIndex = 0;
    this.melodySequence = [
      // Cheerful, uplifting pastel forest tune in C Pentatonic / Major
      { note: 'C4', dur: 0.35, delay: 0.4 },
      { note: 'E4', dur: 0.35, delay: 0.4 },
      { note: 'G4', dur: 0.35, delay: 0.4 },
      { note: 'A4', dur: 0.35, delay: 0.4 },
      { note: 'G4', dur: 0.6, delay: 0.8 },
      { note: 'E4', dur: 0.35, delay: 0.4 },
      { note: 'C4', dur: 0.35, delay: 0.4 },
      { note: 'D4', dur: 0.6, delay: 0.8 },
      
      { note: 'E4', dur: 0.35, delay: 0.4 },
      { note: 'G4', dur: 0.35, delay: 0.4 },
      { note: 'C5', dur: 0.35, delay: 0.4 },
      { note: 'B4', dur: 0.35, delay: 0.4 },
      { note: 'A4', dur: 0.6, delay: 0.8 },
      { note: 'G4', dur: 0.35, delay: 0.4 },
      { note: 'E4', dur: 0.35, delay: 0.4 },
      { note: 'C4', dur: 0.8, delay: 1.0 }
    ];
    this.bassSequence = [
      { note: 'C3', dur: 0.5, delay: 0.8 },
      { note: 'G3', dur: 0.5, delay: 0.8 },
      { note: 'A2', dur: 0.5, delay: 0.8 },
      { note: 'F3', dur: 0.5, delay: 0.8 },
      { note: 'C3', dur: 0.5, delay: 0.8 },
      { note: 'G3', dur: 0.5, delay: 0.8 },
      { note: 'F3', dur: 0.5, delay: 0.8 },
      { note: 'G3', dur: 0.5, delay: 0.8 }
    ];
  }

  init() {
    if (this.ctx) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
      
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(1.0, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.setValueAtTime(this.settings.music ? this.settings.musicVolume : 0, this.ctx.currentTime);
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.setValueAtTime(this.settings.sfx ? this.settings.sfxVolume : 0, this.ctx.currentTime);
      this.sfxGain.connect(this.masterGain);

      if (this.settings.music) {
        this.startBGM();
      }
    } catch (e) {
      console.warn('AudioContext not supported or blocked:', e);
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setSettings(newSettings) {
    this.settings = { ...this.settings, ...newSettings };
    if (this.musicGain && this.ctx) {
      const vol = this.settings.music ? this.settings.musicVolume : 0;
      this.musicGain.gain.setTargetAtTime(vol, this.ctx.currentTime, 0.05);
    }
    if (this.sfxGain && this.ctx) {
      const vol = this.settings.sfx ? this.settings.sfxVolume : 0;
      this.sfxGain.gain.setTargetAtTime(vol, this.ctx.currentTime, 0.05);
    }
    if (this.settings.music && !this.isMusicPlaying) {
      this.startBGM();
    } else if (!this.settings.music && this.isMusicPlaying) {
      this.stopBGM();
    }
  }

  noteToFreq(note) {
    const notes = {
      'C2': 65.41, 'D2': 73.42, 'E2': 82.41, 'F2': 87.31, 'G2': 98.00, 'A2': 110.00, 'B2': 123.47,
      'C3': 130.81, 'D3': 146.83, 'E3': 164.81, 'F3': 174.61, 'G3': 196.00, 'A3': 220.00, 'B3': 246.94,
      'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23, 'G4': 392.00, 'A4': 440.00, 'B4': 493.88,
      'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'F5': 698.46, 'G5': 783.99, 'A5': 880.00, 'B5': 987.77,
      'C6': 1046.50
    };
    return notes[note] || 440;
  }

  startBGM() {
    if (!this.settings.music) return;
    this.isMusicPlaying = true;
    let melodyIndex = 0;
    let bassIndex = 0;

    const playMelodyLoop = () => {
      if (!this.isMusicPlaying) return;
      const item = this.melodySequence[melodyIndex];
      melodyIndex = (melodyIndex + 1) % this.melodySequence.length;

      this.playChime(item.note, item.dur, 0.25, 'triangle');
      this.bgmTimer = setTimeout(playMelodyLoop, item.delay * 1000);
    };

    const playBassLoop = () => {
      if (!this.isMusicPlaying) return;
      const item = this.bassSequence[bassIndex];
      bassIndex = (bassIndex + 1) % this.bassSequence.length;

      this.playBassNote(item.note, item.dur, 0.18);
      setTimeout(playBassLoop, item.delay * 1000);
    };

    playMelodyLoop();
    playBassLoop();
  }

  stopBGM() {
    this.isMusicPlaying = false;
    if (this.bgmTimer) {
      clearTimeout(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  playChime(note, duration = 0.3, volume = 0.25, type = 'sine') {
    if (!this.ctx || !this.settings.music) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(this.noteToFreq(note), now);

    // Warm marimba/music box envelope
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.musicGain);

    osc.start(now);
    osc.stop(now + duration);
  }

  playBassNote(note, duration = 0.4, volume = 0.2) {
    if (!this.ctx || !this.settings.music) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(this.noteToFreq(note), now);

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.musicGain);

    osc.start(now);
    osc.stop(now + duration);
  }

  // SOUND EFFECTS
  playPinPull() {
    if (!this.ctx || !this.settings.sfx) return;
    this.resume();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.15);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.2);

    // Metallic click
    setTimeout(() => {
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(1200, t);
      osc2.frequency.exponentialRampToValueAtTime(400, t + 0.08);
      gain2.gain.setValueAtTime(0.2, t);
      gain2.gain.exponentialRampToValueAtTime(0.01, t + 0.08);
      osc2.connect(gain2);
      gain2.connect(this.sfxGain);
      osc2.start(t);
      osc2.stop(t + 0.08);
    }, 120);
  }

  playWaterSplash() {
    if (!this.ctx || !this.settings.sfx) return;
    this.resume();
    const now = this.ctx.currentTime;
    
    // Bubble noise effect
    for (let i = 0; i < 3; i++) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const start = now + i * 0.06;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400 + i * 150, start);
      osc.frequency.exponentialRampToValueAtTime(800 + i * 200, start + 0.09);
      gain.gain.setValueAtTime(0.2, start);
      gain.gain.exponentialRampToValueAtTime(0.01, start + 0.09);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(start);
      osc.stop(start + 0.09);
    }
  }

  playLavaSizzle() {
    if (!this.ctx || !this.settings.sfx) return;
    this.resume();
    const now = this.ctx.currentTime;

    // White noise buffer for sizzling steam
    const bufferSize = this.ctx.sampleRate * 0.4;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.Q.setValueAtTime(3, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    whiteNoise.start(now);
    whiteNoise.stop(now + 0.4);
  }

  playBoulderRoll() {
    if (!this.ctx || !this.settings.sfx) return;
    this.resume();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(80, now);
    osc.frequency.linearRampToValueAtTime(110, now + 0.25);

    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.35);
  }

  playBoulderCrush() {
    if (!this.ctx || !this.settings.sfx) return;
    this.resume();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(30, now + 0.25);

    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.25);
  }

  playAnimalCheer(animalType = 'cat') {
    if (!this.ctx || !this.settings.sfx) return;
    this.resume();
    const now = this.ctx.currentTime;
    const pitches = {
      cat: [600, 900, 1200],
      rabbit: [700, 1050, 1400],
      panda: [350, 500, 700],
      dog: [450, 650, 900],
      bear: [250, 380, 520],
      fox: [550, 850, 1150],
      penguin: [600, 800, 1000],
      koala: [320, 480, 640],
      hamster: [900, 1300, 1700],
      deer: [420, 620, 860]
    };
    const seq = pitches[animalType] || pitches.cat;

    seq.forEach((pitch, i) => {
      const t = now + i * 0.1;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitch, t);
      osc.frequency.exponentialRampToValueAtTime(pitch * 1.25, t + 0.08);

      gain.gain.setValueAtTime(0.25, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.08);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(t);
      osc.stop(t + 0.09);
    });
  }

  playAnimalHurt() {
    if (!this.ctx || !this.settings.sfx) return;
    this.resume();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(500, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.3);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.3);
  }

  playWinFanfare() {
    if (!this.ctx || !this.settings.sfx) return;
    this.resume();
    const notes = [
      { f: 523.25, d: 0.12 }, // C5
      { f: 659.25, d: 0.12 }, // E5
      { f: 783.99, d: 0.12 }, // G5
      { f: 1046.50, d: 0.4 }  // C6
    ];
    let offset = 0;
    notes.forEach(n => {
      setTimeout(() => {
        if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(n.f, t);

        gain.gain.setValueAtTime(0.35, t);
        gain.gain.exponentialRampToValueAtTime(0.01, t + n.d);

        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + n.d);
      }, offset * 1000);
      offset += n.d * 0.9;
    });
  }

  playFailSound() {
    if (!this.ctx || !this.settings.sfx) return;
    this.resume();
    const notes = [440, 392, 349.2, 293.7];
    notes.forEach((freq, i) => {
      setTimeout(() => {
        if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.25, t);
        gain.gain.exponentialRampToValueAtTime(0.01, t + 0.18);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.18);
      }, i * 150);
    });
  }

  playCoin() {
    if (!this.ctx || !this.settings.sfx) return;
    this.resume();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(987.77, now); // B5
    osc.frequency.setValueAtTime(1318.51, now + 0.07); // E6

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.25);
  }

  playStarSound(starIndex = 1) {
    if (!this.ctx || !this.settings.sfx) return;
    this.resume();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    const freqs = [659.25, 783.99, 1046.50];
    const freq = freqs[starIndex - 1] || 880;

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.35);
  }

  playClick() {
    if (!this.ctx || !this.settings.sfx) return;
    this.resume();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.05);
  }
}

// Global instance
window.soundManager = new SoundManager();
