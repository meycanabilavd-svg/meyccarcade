// Procedural Retro-Comic Sound Effects Engine using Web Audio API (No external assets)

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  public setMuted(muted: boolean) {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  /** Crisp comic pop for UI button presses */
  public playPop() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.06);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  /** Comic card swipe whoosh */
  public playSwipe(direction: 'left' | 'right') {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Short filtered noise burst + subtle pitch sweep
    const bufferSize = Math.floor(ctx.sampleRate * 0.14);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.8;
    const startFreq = direction === 'right' ? 450 : 950;
    const endFreq = direction === 'right' ? 1400 : 380;
    filter.frequency.setValueAtTime(startFreq, now);
    filter.frequency.exponentialRampToValueAtTime(endFreq, now + 0.13);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.22, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);

    // Subtle tonal comic swoosh
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(direction === 'right' ? 280 : 380, now);
    osc.frequency.exponentialRampToValueAtTime(direction === 'right' ? 520 : 210, now + 0.11);

    oscGain.gain.setValueAtTime(0.09, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  /** Retro power-up chime when using an Emergency Item */
  public playItemUse() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      const t = now + idx * 0.06;
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.09, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.13);
    });
  }

  /** Urgent retro double-beep warning when any stat is <= 15% or >= 85% */
  public playWarning() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    [0, 0.13].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      const t = now + offset;
      osc.frequency.setValueAtTime(740, t);
      osc.frequency.setValueAtTime(580, t + 0.05);

      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.11);
    });
  }

  /** Comedic descending trombone/wah-wah synth for Game Over */
  public playGameOver() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [
      { freq: 392, start: 0, dur: 0.22 },
      { freq: 369.99, start: 0.24, dur: 0.22 },
      { freq: 349.23, start: 0.48, dur: 0.22 },
      { freq: 311.13, start: 0.72, dur: 0.55, slideTo: 265 },
    ];

    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1100, now + n.start);

      osc.frequency.setValueAtTime(n.freq, now + n.start);
      if (n.slideTo) {
        osc.frequency.exponentialRampToValueAtTime(n.slideTo, now + n.start + n.dur);
      }

      gain.gain.setValueAtTime(0.12, now + n.start);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.02);
    });
  }

  /** Celebratory retro chiptune victory fanfare */
  public playVictory() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const melody = [
      { freq: 523.25, start: 0, dur: 0.12 },
      { freq: 659.25, start: 0.13, dur: 0.12 },
      { freq: 783.99, start: 0.26, dur: 0.12 },
      { freq: 1046.5, start: 0.4, dur: 0.38 },
      { freq: 783.99, start: 0.55, dur: 0.12 },
      { freq: 1046.5, start: 0.7, dur: 0.5 },
    ];

    melody.forEach((m) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(m.freq, now + m.start);

      gain.gain.setValueAtTime(0.18, now + m.start);
      gain.gain.exponentialRampToValueAtTime(0.001, now + m.start + m.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + m.start);
      osc.stop(now + m.start + m.dur + 0.02);
    });
  }
}

export const soundEngine = new SoundEngine();
