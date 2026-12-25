// Gentle Web Audio API synthesizer for UI sound effects & looping lofi chimes

const CHORD_PROGRESSION: number[][] = [
  [261.63, 329.63, 392.0], // C major
  [220.0, 261.63, 329.63], // A minor
  [174.61, 220.0, 261.63], // F major
  [196.0, 246.94, 293.66], // G major
];

class WarmAudioEngine {
  private ctx: AudioContext | null = null;
  private bgmTimer: number | null = null;
  private chordIdx = 0;
  private bgmPlaying = false;
  private sfxMuted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setSfxMuted(muted: boolean) {
    this.sfxMuted = muted;
  }

  public playPop(
    freq = 587.33,
    type: OscillatorType = 'sine',
    duration = 0.15,
    ignoreMute = false
  ) {
    if (this.sfxMuted && !ignoreMute) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(
        freq * 1.5,
        ctx.currentTime + duration
      );

      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  public playNoBoop() {
    if (this.sfxMuted) return;
    this.playPop(330, 'sawtooth', 0.18);
  }

  public playChimeChord() {
    if (this.sfxMuted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      window.setTimeout(() => {
        this.playPop(freq, 'triangle', 0.3);
      }, idx * 80);
    });
  }

  public playCelebrationFanfare() {
    if (this.sfxMuted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, idx) => {
      window.setTimeout(() => {
        this.playPop(freq, 'triangle', 0.36);
      }, idx * 75);
    });
  }

  private playBgmStep() {
    if (!this.bgmPlaying) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const chord = CHORD_PROGRESSION[this.chordIdx % CHORD_PROGRESSION.length];
      chord.forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        gain.gain.setValueAtTime(0.028, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.85);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 1.85);
      });
      this.chordIdx += 1;
    } catch {
      // Ignore audio errors
    }
  }

  public startBgm() {
    if (this.bgmPlaying) return;
    this.bgmPlaying = true;
    this.ensureContext();
    this.playBgmStep();
    this.bgmTimer = window.setInterval(() => this.playBgmStep(), 2000);
    this.playPop(880, 'sine', 0.16, true);
  }

  public stopBgm() {
    this.bgmPlaying = false;
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    this.playPop(660, 'sine', 0.14, true);
  }

  public dispose() {
    this.bgmPlaying = false;
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }
}

export const soundEngine = new WarmAudioEngine();
