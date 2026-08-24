/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * High-clarity, audible sound engine for cozy café music, chimes, and kitten purrs.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMusicPlaying = false;
  private musicInterval: any = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private currentVolume = 0.85; // Strong default volume for clear audibility
  private isMuted = false;
  private hasPlayedWelcomeChime = false;
  private listeners: ((playing: boolean) => void)[] = [];

  constructor() {
    // Lazy init on first user interaction
  }

  public initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();

        // Dynamics compressor to boost perceived loudness and prevent clipping
        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.setValueAtTime(-20, this.ctx.currentTime);
        this.compressor.knee.setValueAtTime(30, this.ctx.currentTime);
        this.compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
        this.compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
        this.compressor.release.setValueAtTime(0.25, this.ctx.currentTime);

        // Master gain
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.currentVolume, this.ctx.currentTime);

        this.compressor.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public subscribe(listener: (playing: boolean) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach((l) => l(this.isMusicPlaying));
  }

  public getIsPlaying(): boolean {
    return this.isMusicPlaying;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public getVolume(): number {
    return this.currentVolume;
  }

  public setVolume(val: number) {
    this.currentVolume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.setTargetAtTime(this.currentVolume, this.ctx.currentTime, 0.05);
    }
  }

  public toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : this.currentVolume, this.ctx.currentTime, 0.05);
    }
  }

  /**
   * Plays a loud, clear, and sparkling welcome chime (C-major pentatonic arpeggio)
   */
  public playWelcomeChime() {
    this.initCtx();
    if (!this.ctx || !this.compressor) return;

    // Sparkling, joyful sequence: C5 (523Hz), E5 (659Hz), G5 (784Hz), B5 (988Hz), C6 (1046.5Hz), E6 (1318.5Hz)
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.50, 1318.51];
    const startTime = this.ctx.currentTime + 0.05;

    notes.forEach((freq, i) => {
      const noteTime = startTime + i * 0.12;
      this.playClearBell(freq, noteTime, 0.9, 0.7);
    });

    this.hasPlayedWelcomeChime = true;
  }

  /**
   * Clear, resonant bell tone with rich acoustic presence
   */
  private playClearBell(freq: number, time: number, duration: number, volume = 0.5) {
    if (!this.ctx || !this.compressor) return;

    // Fundamental Sine
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();

    // Warm Triangle 2nd Harmonic
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();

    // Sparkle 3rd Harmonic
    const osc3 = this.ctx.createOscillator();
    const gain3 = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, time);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2.01, time);

    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3.02, time);

    // Envelopes
    gain1.gain.setValueAtTime(0, time);
    gain1.gain.linearRampToValueAtTime(volume, time + 0.015);
    gain1.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    gain2.gain.setValueAtTime(0, time);
    gain2.gain.linearRampToValueAtTime(volume * 0.45, time + 0.01);
    gain2.gain.exponentialRampToValueAtTime(0.0001, time + duration * 0.7);

    gain3.gain.setValueAtTime(0, time);
    gain3.gain.linearRampToValueAtTime(volume * 0.25, time + 0.01);
    gain3.gain.exponentialRampToValueAtTime(0.0001, time + duration * 0.4);

    osc1.connect(gain1);
    osc2.connect(gain2);
    osc3.connect(gain3);

    gain1.connect(this.compressor);
    gain2.connect(this.compressor);
    gain3.connect(this.compressor);

    osc1.start(time);
    osc2.start(time);
    osc3.start(time);

    osc1.stop(time + duration + 0.1);
    osc2.stop(time + duration + 0.1);
    osc3.stop(time + duration + 0.1);
  }

  /**
   * Plays a loud, distinct purr and cute cheerful "meow"
   */
  public playPurrSound() {
    this.initCtx();
    if (!this.ctx || !this.compressor) return;

    const t = this.ctx.currentTime;

    // Cat Purr motor vibration
    const purrOsc = this.ctx.createOscillator();
    const purrGain = this.ctx.createGain();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    purrOsc.type = 'sawtooth';
    purrOsc.frequency.setValueAtTime(60, t);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(220, t);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(26, t);
    lfoGain.gain.setValueAtTime(0.35, t);
    lfo.connect(lfoGain);
    lfoGain.connect(purrGain.gain);

    purrGain.gain.setValueAtTime(0.01, t);
    purrGain.gain.linearRampToValueAtTime(0.6, t + 0.1);
    purrGain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);

    purrOsc.connect(filter);
    filter.connect(purrGain);
    purrGain.connect(this.compressor);

    lfo.start(t);
    purrOsc.start(t);
    lfo.stop(t + 1.3);
    purrOsc.stop(t + 1.3);

    // Cute clear meow chirp
    const meowT = t + 0.08;
    const meowOsc = this.ctx.createOscillator();
    const meowGain = this.ctx.createGain();

    meowOsc.type = 'sine';
    meowOsc.frequency.setValueAtTime(580, meowT);
    meowOsc.frequency.exponentialRampToValueAtTime(950, meowT + 0.15);
    meowOsc.frequency.exponentialRampToValueAtTime(700, meowT + 0.35);

    meowGain.gain.setValueAtTime(0, meowT);
    meowGain.gain.linearRampToValueAtTime(0.5, meowT + 0.04);
    meowGain.gain.exponentialRampToValueAtTime(0.001, meowT + 0.4);

    meowOsc.connect(meowGain);
    meowGain.connect(this.compressor);

    meowOsc.start(meowT);
    meowOsc.stop(meowT + 0.45);
  }

  /**
   * Calm, audible, beautiful Lo-Fi Music Box / Piano Café BGM
   * Rich chords + warm bass + peaceful acoustic melody in C Major & A Minor
   */
  public startCalmMusic() {
    this.initCtx();
    if (this.isMusicPlaying) return;
    this.isMusicPlaying = true;
    this.notify();

    // Chords with rich frequencies:
    // Cmaj7 -> Am7 -> Fmaj7 -> Gsus4 -> G
    const chords = [
      { bass: 130.81, name: 'C', notes: [261.63, 329.63, 392.00, 493.88, 523.25] },   // C4, E4, G4, B4, C5
      { bass: 110.00, name: 'Am', notes: [220.00, 261.63, 329.63, 392.00, 440.00] },  // A3, C4, E4, G4, A4
      { bass: 87.31, name: 'F', notes: [174.61, 261.63, 329.63, 440.00, 523.25] },   // F3, C4, E4, A4, C5
      { bass: 98.00, name: 'G', notes: [196.00, 293.66, 392.00, 493.88, 587.33] }    // G3, D4, G4, B4, D5
    ];

    let chordIdx = 0;
    let step = 0;

    const playBeat = () => {
      if (!this.isMusicPlaying || !this.ctx || !this.compressor) return;

      const t = this.ctx.currentTime;
      const curChord = chords[chordIdx];

      // Step 0: Downbeat piano chord + warm acoustic bass
      if (step === 0) {
        this.playPianoBass(curChord.bass, t, 3.5, 0.55);
        
        // Strummed warm piano chord
        curChord.notes.forEach((freq, idx) => {
          this.playPianoTone(freq, t + idx * 0.035, 2.8, 0.45);
        });
      }

      // Steps 1, 2, 4, 6: Sweet music-box / kalimba melody notes
      if (step === 1 || step === 2 || step === 4 || step === 6) {
        const randNote = curChord.notes[Math.floor(Math.random() * curChord.notes.length)];
        const melodyFreq = Math.random() > 0.35 ? randNote * 2 : randNote;
        this.playClearBell(melodyFreq, t, 1.6, 0.4);
      }

      // Step 3 & 7: Soft rhythmic tap
      if (step === 3 || step === 7) {
        this.playSoftPercussion(t);
      }

      step++;
      if (step >= 8) {
        step = 0;
        chordIdx = (chordIdx + 1) % chords.length;
      }
    };

    // Play first bar immediately
    playBeat();

    // 500ms per step = 60 BPM cozy tempo
    this.musicInterval = setInterval(playBeat, 500);
  }

  private playPianoBass(freq: number, time: number, duration: number, volume: number) {
    if (!this.ctx || !this.compressor) return;

    const osc = this.ctx.createOscillator();
    const oscTri = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);

    oscTri.type = 'triangle';
    oscTri.frequency.setValueAtTime(freq * 0.5, time); // Sub-bass

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(280, time);

    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(filter);
    oscTri.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);

    osc.start(time);
    oscTri.start(time);
    osc.stop(time + duration + 0.1);
    oscTri.stop(time + duration + 0.1);
  }

  private playPianoTone(freq: number, time: number, duration: number, volume: number) {
    if (!this.ctx || !this.compressor) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, time);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 1.002, time); // Slight chorus detune

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, time);
    filter.frequency.exponentialRampToValueAtTime(300, time + duration);

    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + duration + 0.1);
    osc2.stop(time + duration + 0.1);
  }

  private playSoftPercussion(time: number) {
    if (!this.ctx || !this.compressor) return;

    // Soft cozy shaker / tap
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'square';
    osc.frequency.setValueAtTime(1800, time);

    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1200, time);

    gain.gain.setValueAtTime(0.08, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.06);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);

    osc.start(time);
    osc.stop(time + 0.07);
  }

  public stopCalmMusic() {
    this.isMusicPlaying = false;
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
    this.notify();
  }

  public toggleMusic() {
    this.initCtx();
    if (this.isMusicPlaying) {
      this.stopCalmMusic();
    } else {
      this.startCalmMusic();
    }
  }

  public handleFirstInteraction() {
    this.initCtx();
    if (!this.hasPlayedWelcomeChime) {
      this.playWelcomeChime();
      setTimeout(() => {
        if (!this.isMusicPlaying) {
          this.startCalmMusic();
        }
      }, 750);
    }
  }
}

export const soundEngine = new SoundEngine();
