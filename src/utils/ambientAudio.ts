/**
 * Procedural deep ambient cinema drone using the browser Web Audio API.
 * Strictly user-initiated: never constructs or resumes AudioContext until toggled.
 */
class CinemaAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private lfoOsc: OscillatorNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private isPlaying = false;

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    await this.start();
    return true;
  }

  public async start(): Promise<void> {
    if (typeof window === 'undefined') return;
    if (this.isPlaying) return;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.buildGraph(this.ctx);
    }

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.085, now + 1.4);
    }

    this.isPlaying = true;
  }

  public stop(): void {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.9);
    this.isPlaying = false;

    window.setTimeout(() => {
      if (!this.isPlaying && this.ctx && this.ctx.state === 'running') {
        void this.ctx.suspend();
      }
    }, 950);
  }

  public dispose(): void {
    this.oscillators.forEach((osc) => {
      try {
        osc.stop();
      } catch {
        // Ignore already-stopped oscillators
      }
    });
    if (this.lfoOsc) {
      try {
        this.lfoOsc.stop();
      } catch {
        // Ignore
      }
    }
    if (this.ctx) {
      void this.ctx.close();
    }
    this.oscillators = [];
    this.lfoOsc = null;
    this.masterGain = null;
    this.ctx = null;
    this.isPlaying = false;
  }

  private buildGraph(ctx: AudioContext): void {
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(240, ctx.currentTime);
    lowpass.Q.setValueAtTime(1.2, ctx.currentTime);

    // Slow breathing LFO modulating filter cutoff
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.065, ctx.currentTime);
    lfoGain.gain.setValueAtTime(85, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(lowpass.frequency);
    lfo.start();
    this.lfoOsc = lfo;

    // Deep cinematic D1 / A1 / D2 / F#2 muted harmonic bed
    const voices: Array<{ freq: number; type: OscillatorType; gain: number; detune: number }> = [
      { freq: 55.0, type: 'sine', gain: 0.45, detune: -3 },
      { freq: 55.0, type: 'triangle', gain: 0.12, detune: 4 },
      { freq: 82.41, type: 'sine', gain: 0.25, detune: 2 },
      { freq: 110.0, type: 'sine', gain: 0.18, detune: -5 },
      { freq: 164.81, type: 'sine', gain: 0.08, detune: 6 },
    ];

    voices.forEach((voice) => {
      const osc = ctx.createOscillator();
      const voiceGain = ctx.createGain();
      osc.type = voice.type;
      osc.frequency.setValueAtTime(voice.freq, ctx.currentTime);
      osc.detune.setValueAtTime(voice.detune, ctx.currentTime);
      voiceGain.gain.setValueAtTime(voice.gain, ctx.currentTime);
      osc.connect(voiceGain);
      voiceGain.connect(lowpass);
      osc.start();
      this.oscillators.push(osc);
    });

    lowpass.connect(masterGain);
    masterGain.connect(ctx.destination);
    this.masterGain = masterGain;
  }
}

export const cinemaAudio = new CinemaAudioEngine();
