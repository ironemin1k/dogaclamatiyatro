/**
 * Uygulamanın standart, hafif ve temiz arayüz sesleri.
 * Arka plan ortam sesi yoktur.
 */
class StandardSoundEffects {
  private ctx: AudioContext | null = null;
  private muted = false;

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private ensureCtx(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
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

  private tone(
    freq: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'sine',
    delay = 0,
    freqEnd?: number
  ): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  /** Kart geçişinde hafif temiz tık/pop */
  public playCard(): void {
    this.tone(520, 0.075, 0.09, 'triangle', 0, 680);
  }

  /** Geri dönüşte yumuşak tık */
  public playBack(): void {
    this.tone(420, 0.07, 0.07, 'triangle', 0, 320);
  }

  /** Sahne başlarken iki notalı temiz başlangıç sesi */
  public playStart(): void {
    this.tone(440, 0.14, 0.1, 'sine', 0);
    this.tone(660, 0.2, 0.11, 'sine', 0.09);
  }

  /** Radyo modunda 3–15 sn arası sıra değiştiğinde duyulan net frekans/yayın zili */
  public playRadioZap(): void {
    this.tone(760, 0.055, 0.12, 'sawtooth', 0, 340);
    this.tone(880, 0.16, 0.14, 'triangle', 0.06);
  }

  /** Janra değişimi geldiğinde klaket / geçiş tonu */
  public playGenre(): void {
    this.tone(523.25, 0.12, 0.1, 'triangle', 0);
    this.tone(659.25, 0.12, 0.1, 'triangle', 0.08);
    this.tone(783.99, 0.22, 0.11, 'triangle', 0.16);
  }

  /** Tur bitişinde sıcak kapanış akoru */
  public playFinish(): void {
    this.tone(523.25, 0.26, 0.09, 'sine', 0);
    this.tone(659.25, 0.26, 0.08, 'sine', 0.06);
    this.tone(783.99, 0.34, 0.08, 'sine', 0.12);
  }
}

export const soundFx = new StandardSoundEffects();
