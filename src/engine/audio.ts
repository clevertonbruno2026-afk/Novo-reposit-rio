/**
 * Subtle synthesized stadium & UI sound effects via Web Audio API.
 */
class SoundManager {
  private ctx: AudioContext | null = null;
  public muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AC) {
        this.ctx = new AC();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public playClick(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + 0.04);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  }

  public playWhistle(double = false): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const blow = (startOffset: number, dur: number) => {
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(2880, ctx.currentTime + startOffset);
      lfo.frequency.setValueAtTime(42, ctx.currentTime + startOffset);
      lfoGain.gain.setValueAtTime(110, ctx.currentTime + startOffset);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      gain.gain.setValueAtTime(0.001, ctx.currentTime + startOffset);
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + startOffset + 0.02);
      gain.gain.setValueAtTime(0.055, ctx.currentTime + startOffset + dur - 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + startOffset);
      lfo.start(ctx.currentTime + startOffset);
      osc.stop(ctx.currentTime + startOffset + dur + 0.02);
      lfo.stop(ctx.currentTime + startOffset + dur + 0.02);
    };

    blow(0, 0.28);
    if (double) blow(0.36, 0.42);
  }

  public playGoalCheer(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Warm brass-like chord + filtered stadium noise swell
    const bufferSize = ctx.sampleRate * 1.4;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.45;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(650, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.35);
    filter.frequency.exponentialRampToValueAtTime(480, ctx.currentTime + 1.35);
    filter.Q.setValueAtTime(0.9, ctx.currentTime);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.001, ctx.currentTime);
    nGain.gain.linearRampToValueAtTime(0.11, ctx.currentTime + 0.14);
    nGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.35);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start();
    noise.stop(ctx.currentTime + 1.4);

    // Subtle triumphant chime
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.06);
      g.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.06);
      g.gain.linearRampToValueAtTime(0.045, ctx.currentTime + idx * 0.06 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.85);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.06);
      osc.stop(ctx.currentTime + 0.9);
    });
  }
}

export const sound = new SoundManager();
