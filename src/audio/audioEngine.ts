import type { BeatItem } from '../types/game';

class BeatAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private step = 0;
  private volume = 0.4;
  private onStateChange: ((playing: boolean) => void) | null = null;

  public subscribe(listener: (playing: boolean) => void): () => void {
    this.onStateChange = listener;
    return () => {
      if (this.onStateChange === listener) this.onStateChange = null;
    };
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
  }

  public ensureCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    vol = 0.2,
    delay = 0
  ): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    const targetVol = Math.max(0.001, vol * this.volume);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(targetVol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  private playKick(vol = 0.35): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
    const targetVol = Math.max(0.001, vol * this.volume);
    gain.gain.setValueAtTime(targetVol, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.21);
  }

  private playHat(vol = 0.09): void {
    if (!this.ctx) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.04);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 6500;
    const gain = this.ctx.createGain();
    const targetVol = Math.max(0.001, vol * this.volume);
    gain.gain.setValueAtTime(targetVol, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.04);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start();
  }

  public start(beat: BeatItem | undefined): void {
    this.stop();
    if (!beat || beat.type === 'silent' || beat.bpm === 0) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;

    this.isPlaying = true;
    this.step = 0;

    const sixteenthMs = (60 / beat.bpm / 4) * 1000;
    const tick = () => {
      if (!this.isPlaying) return;
      const s = this.step % 16;

      if (beat.type === 'lofi') {
        if (s === 0 || s === 10) this.playKick(0.32);
        if (s === 4 || s === 12) this.playTone(190, 0.08, 'triangle', 0.14);
        if (s % 2 === 0) this.playHat(0.06);
        if (s === 0) {
          this.playTone(261.6, 0.9, 'sine', 0.11);
          this.playTone(329.6, 0.9, 'sine', 0.09);
          this.playTone(392.0, 0.9, 'sine', 0.08);
        }
        if (s === 8) {
          this.playTone(220.0, 0.9, 'sine', 0.11);
          this.playTone(261.6, 0.9, 'sine', 0.09);
          this.playTone(329.6, 0.9, 'sine', 0.08);
        }
      } else if (beat.type === 'metronome') {
        if (s === 0) this.playTone(740, 0.09, 'sine', 0.24);
        else if (s === 4 || s === 8 || s === 12) this.playTone(520, 0.07, 'sine', 0.16);
      } else if (beat.type === 'breath') {
        if (s === 0) {
          this.playTone(220, 1.8, 'sine', 0.14);
          this.playTone(330, 1.8, 'sine', 0.09);
        }
        if (s === 8) this.playTone(246.9, 1.8, 'sine', 0.12);
      } else if (beat.type === 'funk') {
        if (s === 0 || s === 6 || s === 10) this.playKick(0.36);
        if (s === 4 || s === 12) this.playHat(0.18);
        if (s % 2 === 1) this.playHat(0.06);
        const bassNotes = [110, 0, 110, 130.8, 0, 146.8, 0, 164.8, 110, 0, 130.8, 0, 146.8, 130.8, 110, 0];
        if (bassNotes[s]) this.playTone(bassNotes[s], 0.15, 'triangle', 0.2);
      } else if (beat.type === 'ambient') {
        if (s === 0) {
          this.playTone(196, 2.2, 'sine', 0.12);
          this.playTone(293.6, 2.2, 'sine', 0.09);
          this.playTone(392, 2.2, 'sine', 0.07);
        }
      }

      this.step++;
    };

    tick();
    this.timerId = window.setInterval(tick, sixteenthMs);
    this.onStateChange?.(true);
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.onStateChange?.(false);
  }

  public playCue(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const tempVol = Math.max(0.25, this.volume);
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.14 * tempVol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }
}

export const audioEngine = new BeatAudioEngine();
