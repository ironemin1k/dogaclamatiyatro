import { AMBIENCE_META } from '../data/gameData';
import type { AmbienceType } from '../types/game';

/**
 * %100 GERÇEK saha kaydı ortam sesi oynatıcısı (Sonniss GDC & Internet Archive).
 * Kesinlikle sentetik osilatör, gürültü üretici veya yapay bip sesi KULLANILMAZ.
 */
class RealAmbienceEngine {
  private audioEl: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;
  private isPlaying = false;
  private isMuted = false;
  private volume = 0.32;
  private currentAmbience: AmbienceType | null = null;
  private onStateChange: ((playing: boolean, ambience: AmbienceType | null) => void) | null = null;

  public subscribe(
    listener: (playing: boolean, ambience: AmbienceType | null) => void
  ): () => void {
    this.onStateChange = listener;
    return () => {
      if (this.onStateChange === listener) this.onStateChange = null;
    };
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getCurrentAmbience(): AmbienceType | null {
    return this.currentAmbience;
  }

  private clearFade(): void {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  private fadeTo(el: HTMLAudioElement, targetVol: number, durationMs: number, onDone?: () => void): void {
    this.clearFade();
    const startVol = el.volume;
    const clampedTarget = Math.max(0, Math.min(1, targetVol));
    const steps = Math.max(1, Math.round(durationMs / 40));
    let step = 0;

    this.fadeTimer = window.setInterval(() => {
      step++;
      const t = Math.min(1, step / steps);
      try {
        el.volume = Math.max(0, Math.min(1, startVol + (clampedTarget - startVol) * t));
      } catch {
        this.clearFade();
        onDone?.();
        return;
      }
      if (t >= 1) {
        this.clearFade();
        onDone?.();
      }
    }, 40);
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.audioEl && this.isPlaying && !this.isMuted) {
      this.fadeTo(this.audioEl, this.volume, 180);
    }
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (!this.audioEl) return;
    if (muted) {
      this.fadeTo(this.audioEl, 0, 220);
    } else if (this.isPlaying) {
      this.fadeTo(this.audioEl, this.volume, 320);
    }
  }

  /** Tarayıcı otomatik oynatma kilidini açmak için kullanıcı etkileşiminde çağrılır. Sentetik ses üretmez. */
  public ensureCtx(): void {
    // Gerçek <audio> oynatımı doğrudan kullanıcı tıklamasıyla start() içinde başlar.
  }

  public start(ambience: AmbienceType): void {
    const meta = AMBIENCE_META[ambience];
    if (!meta) return;

    // Aynı ses zaten çalıyorsa tekrar başlatma
    if (this.isPlaying && this.currentAmbience === ambience && this.audioEl) {
      this.fadeTo(this.audioEl, this.isMuted ? 0 : this.volume, 500);
      return;
    }

    this.stop(true);

    const el = new Audio(meta.file);
    el.loop = true;
    el.preload = 'auto';
    el.volume = 0;

    this.audioEl = el;
    this.currentAmbience = ambience;
    this.isPlaying = true;

    const target = this.isMuted ? 0 : this.volume;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (this.audioEl === el && this.isPlaying) {
            this.fadeTo(el, target, 1200);
          }
        })
        .catch(() => {
          // Tarayıcı engelledi veya dosya bulunamadıysa sessizce dur (asla sentetik ses üretme!)
          if (this.audioEl === el) {
            this.isPlaying = false;
            this.currentAmbience = null;
            this.onStateChange?.(false, null);
          }
        });
    } else {
      this.fadeTo(el, target, 1200);
    }

    this.onStateChange?.(true, ambience);
  }

  public stop(quick = false): void {
    const el = this.audioEl;
    this.isPlaying = false;
    this.currentAmbience = null;
    this.audioEl = null;

    if (!el) {
      if (!quick) this.onStateChange?.(false, null);
      return;
    }

    const fadeMs = quick ? 220 : 650;
    this.fadeTo(el, 0, fadeMs, () => {
      try {
        el.pause();
        el.src = '';
      } catch {
        // Ignore
      }
    });

    if (!quick) {
      this.onStateChange?.(false, null);
    }
  }

  /** Sentetik bip/tık sesi tamamen devre dışı bırakıldı. */
  public playCue(): void {
    // No synthetic sound allowed.
  }
}

export const audioEngine = new RealAmbienceEngine();
