import type { RecordingResult } from '../types/game';

const PREFERRED_MIME_TYPES = [
  'audio/mp4',
  'audio/aac',
  'audio/webm;codecs=opus',
  'audio/webm',
];

function pickSupportedMimeType(): string | undefined {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return undefined;
  }
  return PREFERRED_MIME_TYPES.find((mime) => {
    try {
      return MediaRecorder.isTypeSupported(mime);
    } catch {
      return false;
    }
  });
}

class MicRecorderService {
  private stream: MediaStream | null = null;
  private meterCtx: AudioContext | null = null;
  private recorder: MediaRecorder | null = null;
  private chunks: Blob[] = [];
  private lastUrl: string | null = null;
  private analyser: AnalyserNode | null = null;
  private sourceNode: MediaStreamAudioSourceNode | null = null;
  private rafId: number | null = null;
  private onLevel: ((percent: number) => void) | null = null;

  public async requestAccess(): Promise<{ ok: boolean; error?: string }> {
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== 'function'
    ) {
      return {
        ok: false,
        error:
          'Bu tarayıcıda mikrofon erişimi desteklenmiyor veya HTTPS bağlantısı gerekiyor. Kayıtsız devam edebilirsin.',
      };
    }

    if (this.stream && this.stream.active) {
      return { ok: true };
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      return { ok: true };
    } catch {
      return {
        ok: false,
        error:
          'Mikrofon izni alınamadı. Tarayıcı ayarlarından izin verebilir veya kayıtsız oynamaya devam edebilirsin.',
      };
    }
  }

  public async startRecording(onLevel?: (percent: number) => void): Promise<{ ok: boolean; error?: string }> {
    const access = await this.requestAccess();
    if (!access.ok || !this.stream) {
      return access;
    }

    this.chunks = [];
    if (this.lastUrl) {
      URL.revokeObjectURL(this.lastUrl);
      this.lastUrl = null;
    }

    if (typeof MediaRecorder === 'undefined') {
      return {
        ok: false,
        error: 'Bu cihazda ses kaydı özelliği kullanılamıyor.',
      };
    }

    try {
      const mimeType = pickSupportedMimeType();
      this.recorder = mimeType
        ? new MediaRecorder(this.stream, { mimeType })
        : new MediaRecorder(this.stream);
    } catch {
      try {
        this.recorder = new MediaRecorder(this.stream);
      } catch {
        return { ok: false, error: 'Ses kaydı başlatılamadı.' };
      }
    }

    this.recorder.ondataavailable = (e: BlobEvent) => {
      if (e.data && e.data.size > 0) {
        this.chunks.push(e.data);
      }
    };

    try {
      this.recorder.start();
    } catch {
      return { ok: false, error: 'Ses kaydı başlatılamadı.' };
    }

    this.onLevel = onLevel ?? null;
    this.startMeter();
    return { ok: true };
  }

  private startMeter(): void {
    this.stopMeter();
    if (!this.stream) return;
    try {
      if (!this.meterCtx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        this.meterCtx = new AudioCtx();
      }
      if (this.meterCtx.state === 'suspended') {
        void this.meterCtx.resume();
      }
      const ctx = this.meterCtx;
      this.sourceNode = ctx.createMediaStreamSource(this.stream);
      this.analyser = ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.sourceNode.connect(this.analyser);
      const data = new Uint8Array(this.analyser.frequencyBinCount);

      const draw = () => {
        if (!this.analyser) return;
        this.analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const pct = Math.min(100, Math.round((sum / data.length) * 1.45));
        this.onLevel?.(pct);
        this.rafId = window.requestAnimationFrame(draw);
      };
      draw();
    } catch {
      // Ignore analyser errors gracefully on restricted audio routes
    }
  }

  private stopMeter(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.sourceNode) {
      try {
        this.sourceNode.disconnect();
      } catch {
        // Already disconnected
      }
      this.sourceNode = null;
    }
    this.analyser = null;
    this.onLevel?.(0);
    this.onLevel = null;
  }

  public stopRecording(): Promise<RecordingResult | null> {
    this.stopMeter();
    return new Promise((resolve) => {
      if (!this.recorder || this.recorder.state === 'inactive') {
        resolve(null);
        return;
      }

      const activeRecorder = this.recorder;
      activeRecorder.onstop = () => {
        const mimeType =
          (this.chunks[0] && this.chunks[0].type) || activeRecorder.mimeType || 'audio/webm';
        if (this.chunks.length === 0) {
          resolve(null);
          return;
        }
        const blob = new Blob(this.chunks, { type: mimeType });
        const url = URL.createObjectURL(blob);
        this.lastUrl = url;
        const ext: 'm4a' | 'webm' =
          mimeType.includes('mp4') || mimeType.includes('aac') ? 'm4a' : 'webm';
        resolve({ url, ext });
      };

      try {
        activeRecorder.stop();
      } catch {
        resolve(null);
      }
    });
  }

  public revokeLastUrl(): void {
    if (this.lastUrl) {
      URL.revokeObjectURL(this.lastUrl);
      this.lastUrl = null;
    }
  }
}

export const micRecorder = new MicRecorderService();
